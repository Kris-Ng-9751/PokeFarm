/* 我的宝可梦牧场 · 招式特效（七）：水、草、超能力、一般系、Z 招式、极巨招式
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('33-movefx-g#1',function(){
/* ===== 第十三阶段 · 火系结束 ===== */
/* ===== 第十三阶段 · 水系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const WT=PAL.水;                                             /* 描边 / 深蓝 / 浅蓝 / 白 */
 const DEEP=['#06143a','#1840a0','#4a90e8','#c0e8ff'];        /* 盖欧卡：深海 */
 const ORI=['#0a2a5a','#2a80ff','#80e0ff','#ffffff'];         /* 根源纹路 */
 const STM=['#5a6a7a','#c8d8e8','#f0f8ff','#ffffff'];         /* 蒸汽 */
 const HOT=['#5a1000','#e04010','#ffa060','#fff0d0'];         /* 波尔凯尼恩的火 */
 const PINK=['#5a1838','#f06090','#ffb0d0','#fff0f8'];        /* 泡影 */
 const A={};
 const drop=(c,x,y,s,P=WT)=>c.spr('drop',x,y,P,s);
 /* 水柱：从 a 到 b 的一条粗水流，带白色水花 */
 const jet=(c,t,t0,t1,x0,y0,x1,y1,P=WT,W=10)=>{ if(t<t0||t>t1) return; const q=cl((t-t0)/220), w=t>t1-150?(t1-t)/150:1, xe=x0+(x1-x0)*q, ye=y0+(y1-y0)*q; c.line(x0,y0,xe,ye,Math.max(2,W*w),P[0]); c.line(x0,y0,xe,ye,Math.max(1,W*.75*w),P[1]); c.line(x0,y0,xe,ye,Math.max(1,W*.4*w),P[2]); for(let i=0;i<6;i++){ const p=((t/120)+i/6)%1*q; c.dot(x0+(x1-x0)*p+rr(-W*.3,W*.3),y0+(y1-y0)*p+rr(-W*.3,W*.3),3,P[3]); } };
 /* 打中后水花四溅 */
 const splash=(c,t,t0,x,y,R,P=WT,n=10)=>{ const q=(t-t0)/500; if(q<0||q>1) return; for(let i=0;i<n;i++){ const a=-Math.PI+i/(n-1)*Math.PI, r=6+q*R; drop(c,x+Math.cos(a)*r,y+Math.sin(a)*r*.8+q*q*R*.8,2.2-q,P); } };
 /* 浪：一排浪头 */
 const wave=(c,x,y,w,h,P=WT,t=0)=>{ const g=c.g, n=24, top=i=>{ const k=i/n*2-1; return y-h*(.25+.75*Math.pow(Math.cos(k*Math.PI/2),1.4))*(.92+Math.sin(t/70+i*.7)*.08); }; const X=i=>x+(i/n*2-1)*w/2;
   g.save(); g.globalAlpha=.72; g.fillStyle=P[1]; g.beginPath(); g.moveTo(X(0),y); for(let i=0;i<=n;i++) g.lineTo(X(i),top(i)); g.lineTo(X(n),y); g.closePath(); g.fill();
   g.globalAlpha=.8; g.fillStyle=P[2]; g.beginPath(); g.moveTo(X(0),top(0)); for(let i=0;i<=n;i++) g.lineTo(X(i),top(i)); for(let i=n;i>=0;i--) g.lineTo(X(i),top(i)+Math.max(3,h*.18)); g.closePath(); g.fill(); g.restore();
   for(let i=0;i<=n;i++){ c.dot(X(i),top(i),3,P[3]); if(i%3===0) c.dot(X(i)+Math.sin(t/50+i)*3,top(i)-5,3,P[3]); } for(let i=0;i<4;i++) c.line(X(3+i*5),y-h*.15,X(5+i*5),y-h*.3,2,P[2]); };
 const bub=(c,x,y,r,P=WT)=>{ c.ring(x,y,r,P[1],2); c.ring(x,y,r-2,P[2],1); c.dot(x-r*.4,y-r*.4,Math.max(2,r*.3),P[3]); };
 const mist=(c,t,t0,t1,x,y,w,h,P=STM)=>{ if(t<t0||t>t1) return; for(let i=0;i<8;i++){ const q=((t-t0)/600+i/8)%1; c.g.save(); c.g.globalAlpha=.55*(1-q); c.disc(x+Math.cos(i*1.7)*w*.4,y+h*.2-q*h,6+q*10,P[1]); c.g.restore(); } };

 A[55]={hit:420,total:1100,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{ jet(c,t,80,620,fx,fy,tx,ty,WT,7); splash(c,t,420,tx,ty,30); impact(c,tx,ty,WT,t,420,1); c.once(420,t,()=>jolt(!c.fromMe,4,3,260)); }; }};
 A[56]={hit:700,total:1600,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1500,.35,'4,14,40'); L.charge(c,t,0,500,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.6,WT); jet(c,t,450,1350,fx+c.ux*fw*.08,fy+c.uy*fw*.08,tx,ty,WT,22); splash(c,t,700,tx,ty,tw*.7,WT,14); impact(c,tx,ty,WT,t,700,2); c.once(700,t,()=>{ jolt(!c.fromMe,8,10,700); c.shake(); }); }; }};
 A[57]={hit:800,total:1700,f:c=>{ const {fx,fy,fh,tx,ty,tw,th,cw}=c; return t=>{ L.dim(c,t,0,1600,.35,'4,14,40'); if(t>100&&t<1550){ const q=ease(cl((t-100)/900)), x=fx+(tx-fx)*q*1.15, y=fy+fh*.45+(ty+th*.5-fy-fh*.45)*Math.min(1,q*1.15), f=t>1350?(1550-t)/200:1; wave(c,x,y,cw*.35,th*1.6*f,WT,t); } splash(c,t,800,tx,ty,tw*.8,WT,12); impact(c,tx,ty,WT,t,800,1.8); c.once(800,t,()=>{ jolt(!c.fromMe,6,10,700); c.shake(); }); }; }};
 A[61]={hit:600,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{ for(let k=0;k<14;k++){ const s0=40+k*35, q=cl((t-s0)/450); if(q<=0||q>=1) continue; const w=Math.sin(k*1.7)*14*q; bub(c,fx+(tx-fx)*q+nx*w,fy+(ty-fy)*q+ny*w,4+(k%3)*2); } if(t>600&&t<1100) for(let i=0;i<6;i++){ const q=(t-600)/500; bub(c,tx+Math.cos(i)*q*tw*.5,ty+Math.sin(i*1.3)*q*th*.4,5*(1-q)+2); } impact(c,tx,ty,WT,t,600,1.3); L.down(c,t,700,tx,ty,tw,th,WT); c.once(600,t,()=>jolt(!c.fromMe,4,6,400)); }; }};
 A[110]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c, SH=['#3a1a2a','#c07090','#f0b0c8','#fff']; return t=>{ if(t<1250&&!(t>1100&&fl(t))){ const g=ease(cl(t/350)); c.arc(fx,fy,fw*.32,Math.PI*(1-g*.5),Math.PI*(1+g*.5)+Math.PI,SH[0],8); c.arc(fx,fy,fw*.32,Math.PI*(1-g*.5),Math.PI*(1+g*.5)+Math.PI,SH[1],5); } L.up(c,t,600,fx,fy,fw,fh,WT); c.once(600,t,()=>glow(c.fromMe,WT[2],2,500)); }; }};
 A[127]={hit:620,total:1300,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ if(t>100&&t<700){ const q=ease(cl((t-100)/500)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.r(x-12,y-fh*.2,24,fh*.9,WT[1]); c.r(x-8,y-fh*.2,16,fh*.9,WT[2]); for(let i=0;i<5;i++) c.dot(x+rr(-10,10),y-fh*.2+((t/2+i*20)%(fh*.9)),3,WT[3]); } splash(c,t,620,tx,ty,tw*.6); impact(c,tx,ty,WT,t,620,1.7); c.once(620,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(-20px)',offset:.4},{transform:'translateY(0)'}],{duration:500,composite:'add'}); }catch(e){} c.shake(); }); }; }};
 A[128]={hit:480,total:1300,f:c=>{ const {tx,ty,tw,th}=c, SH=['#3a1a2a','#c07090','#f0b0c8','#fff']; return t=>{ if(t>150&&t<1250&&!(t>1100&&fl(t))){ const q=ease(cl((t-150)/300)), gap=th*(.6-q*.35); c.arc(tx,ty-gap,tw*.35,Math.PI,Math.PI*2,SH[0],7); c.arc(tx,ty-gap,tw*.35,Math.PI,Math.PI*2,SH[1],4); c.arc(tx,ty+gap,tw*.35,0,Math.PI,SH[0],7); c.arc(tx,ty+gap,tw*.35,0,Math.PI,SH[1],4); } impact(c,tx,ty,WT,t,480,1.1); c.once(480,t,()=>jolt(!c.fromMe,3,10,700)); }; }};
 A[145]={hit:520,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{ for(let k=0;k<10;k++){ const s0=40+k*45, q=cl((t-s0)/480); if(q<=0||q>=1) continue; const w=Math.sin(k*2.1+q*5)*16; bub(c,fx+(tx-fx)*q+nx*w,fy+(ty-fy)*q+ny*w,5+(k%3)*2); } if(t>520&&t<1100) for(let i=0;i<6;i++){ const q=(t-520)/580; c.ring(tx+Math.cos(i)*tw*.3,ty+Math.sin(i*1.3)*th*.3,4+q*8,WT[2],1); } impact(c,tx,ty,WT,t,520,1.1); c.once(520,t,()=>jolt(!c.fromMe,4,4,300)); }; }};
 A[152]={hit:520,total:1250,f:c=>{ const {tx,ty,tw,th}=c, CR=['#3a0a00','#d04020','#ff9060','#fff0e0']; return t=>{ if(t>150&&t<620){ const q=t<380?ease(cl((t-150)/230))*.3:.3+ease(cl((t-380)/140))*.7, y=ty-th*1.1+th*1.0*q; c.spr('claw',tx,y,CR,5); for(let i=0;i<4;i++) drop(c,tx+rr(-14,14),y+rr(-10,10),1.8); } splash(c,t,520,tx,ty,tw*.6); impact(c,tx,ty,WT,t,520,1.8); c.once(520,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 A[190]={hit:560,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, INK=['#0a0a14','#2a2a40','#505070','#9090b0']; return t=>{ L.shot(c,t,60,500,INK,0,10,(x,y)=>{ c.disc(x,y,10,INK[1]); c.disc(x-3,y-3,4,INK[3]); }); if(t>560&&t<1250&&!(t>1100&&fl(t))) for(let i=0;i<8;i++){ const a=i*.785, r=tw*.3*cl((t-560)/150); c.disc(tx+Math.cos(a)*r,ty+Math.sin(a)*r*.7,5,INK[1]); } impact(c,tx,ty,WT,t,560,1.3); L.down(c,t,700,tx,ty,tw,th,INK); c.once(560,t,()=>jolt(!c.fromMe,4,4,300)); }; }};
 A[240]={hit:700,total:1600,self:1,f:c=>{ const {cw,ch}=c, d=c.fromMe?1:-1, rn=Array.from({length:60},(_,i)=>({x:rr(0,1)*cw,d:i*18,s:rr(.8,1.3)})); return t=>{ L.dim(c,t,0,1500,.45,'10,20,40'); if(t<1550){ for(let i=0;i<8;i++){ const x=cw*i/7; c.disc(x,4,24,'#3a4250'); c.disc(x+10,0,18,'#4a5260'); } rn.forEach(p=>{ const q=((t*p.s-p.d)%500)/500; if(t<p.d) return; const x=p.x+d*q*20, y=q*ch; c.line(x,y,x+d*4,y+12,2,WT[2]); if(q>.95) c.ring(x,ch*.85,4,WT[2],1,.3); }); } c.once(700,t,()=>glow(c.fromMe,WT[2],2,400)); }; }};
 A[250]={hit:600,total:1500,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ jet(c,t,60,500,fx,fy,tx,ty,WT,8); if(t>500&&t<1450&&!(t>1300&&fl(t))){ const g=cl((t-500)/300); for(let j=0;j<7;j++){ const y=ty+th*.5-j*th*.17, r=tw*(.3+j*.05)*g, a=t/45+j; c.ring(tx,y,r,j%2?WT[1]:WT[2],3,.28); drop(c,tx+Math.cos(a)*r,y+Math.sin(a)*r*.28,1.6); } } impact(c,tx,ty,WT,t,600,1.1); c.once(600,t,()=>jolt(!c.fromMe,3,12,800)); }; }};
 A[291]={hit:800,total:1400,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ if(t<500){ const q=t/500; c.ring(fx,fy+fh*.45,fw*(.3+q*.4),WT[2],3,.3); splash(c,t,0,fx,fy+fh*.4,fw*.6); } if(t>=650&&t<1100){ const q=(t-650)/450; c.r(tx-tw*.25,ty+th*.5-q*th*1.4,tw*.5,q*th*1.4,WT[1]); c.r(tx-tw*.15,ty+th*.5-q*th*1.4,tw*.3,q*th*1.4,WT[2]); } splash(c,t,800,tx,ty,tw*.7,WT,12); impact(c,tx,ty,WT,t,800,1.7); c.once(800,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); c.once(50,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(30px)',opacity:0,offset:.3},{transform:'translateY(30px)',opacity:0,offset:.8},{transform:'translateY(0)',opacity:1}],{duration:1200,composite:'add'}); }catch(e){} }); }; }};
 A[308]={hit:900,total:1800,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1700,.45,'4,14,40'); for(let s=-1;s<=1;s+=2) L.charge(c,t,0,700,fx+s*fw*.3,fy-fh*.35,fw*.4,WT); for(let s=-1;s<=1;s+=2) jet(c,t,650,1600,fx+s*fw*.3,fy-fh*.35,tx+s*6,ty,WT,18); splash(c,t,900,tx,ty,tw*.8,WT,14); impact(c,tx,ty,WT,t,900,2.1); c.once(900,t,()=>{ jolt(!c.fromMe,9,10,800); c.shake(); }); c.once(1200,t,()=>jolt(c.fromMe,3,4,300)); }; }};
 A[323]={hit:800,total:1700,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1600,.4,'4,14,40'); if(t<900){ const q=cl(t/500); c.r(fx-10,fy-fh*.4-q*fh*1.2,20,q*fh*1.2,WT[1]); c.r(fx-6,fy-fh*.4-q*fh*1.2,12,q*fh*1.2,WT[2]); } for(let k=0;k<16;k++){ const s0=500+k*30, q=cl((t-s0)/400); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+Math.sin(k*2)*20, y=fy-fh*1.6+(ty-fy+fh*1.6)*q; drop(c,x,y,3); } splash(c,t,800,tx,ty,tw*.8,WT,14); impact(c,tx,ty,WT,t,800,2); c.once(800,t,()=>{ jolt(!c.fromMe,8,8,600); c.shake(); }); }; }};
 A[330]={hit:700,total:1600,f:c=>{ const {fx,fy,fh,tx,ty,tw,th,cw}=c, MUD=['#1a1408','#5a4a28','#8a7a50','#c8b890']; return t=>{ L.dim(c,t,0,1500,.4,'20,14,4'); if(t>100&&t<1450){ const q=ease(cl((t-100)/800)), x=fx+(tx-fx)*q*1.15, y=fy+fh*.45+(ty+th*.5-fy-fh*.45)*Math.min(1,q*1.15), f=t>1250?(1450-t)/200:1; wave(c,x,y,cw*.35,th*1.4*f,MUD,t); } splash(c,t,700,tx,ty,tw*.7,MUD,10); impact(c,tx,ty,WT,t,700,1.7); L.down(c,t,800,tx,ty,tw,th,WT); c.once(700,t,()=>{ jolt(!c.fromMe,6,8,600); c.shake(); }); }; }};
 A[346]={hit:700,total:1500,self:1,f:c=>{ const {fx,fy,fw,fh,cw}=c; return t=>{ for(let i=0;i<16;i++){ const q=cl((t-i*40)/600); if(q<=0||q>=1) continue; const a=-Math.PI*(.1+((i*37)%10)/12), r=q*cw*.35; drop(c,fx+Math.cos(a)*r,fy+fh*.4+Math.sin(a)*r*.6+q*q*fh,2.4); } c.once(700,t,()=>glow(c.fromMe,WT[2],2,400)); }; }};
 A[352]={hit:600,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ for(let k=0;k<5;k++){ const s0=60+k*90, q=cl((t-s0)/450); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.ring(x,y,6+q*th*.35,WT[0],5,.9); c.ring(x,y,6+q*th*.35,k%2?WT[1]:WT[2],3,.9); } splash(c,t,600,tx,ty,tw*.5); impact(c,tx,ty,WT,t,600,1.4); c.once(600,t,()=>jolt(!c.fromMe,4,8,500)); }; }};
 A[362]={hit:500,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, SALT=['#3a4a5a','#a0b8c8','#e8f0f8','#ffffff']; return t=>{ jet(c,t,80,700,fx,fy,tx,ty,WT,10); if(t>500&&t<1200) for(let i=0;i<8;i++){ const q=((t-500)/400+i/8)%1; c.r(tx+(i-3.5)*tw*.12-2,ty-th*.3+q*th*.7,4,4,SALT[2]); } splash(c,t,500,tx,ty,tw*.5); impact(c,tx,ty,WT,t,500,1.4); c.once(500,t,()=>jolt(!c.fromMe,5,5,400)); }; }};
 A[392]={hit:700,total:1500,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<1450&&!(t>1300&&fl(t))){ const g=ease(cl(t/400)); for(let j=0;j<3;j++){ const a0=t/200+j*2.1; c.ring(fx,fy-fh*.1+j*fh*.25,fw*.5*g,WT[1],4,.3); for(let i=0;i<3;i++){ const a=a0+i*2.1; drop(c,fx+Math.cos(a)*fw*.5*g,fy-fh*.1+j*fh*.25+Math.sin(a)*fw*.15,1.8); } } } L.heal(c,t,700,fx,fy,fw,fh,5); c.once(700,t,()=>glow(c.fromMe,WT[2],2,500)); }; }};
 A[401]={hit:520,total:1200,f:c=>{ const {tx,ty,tw}=c; return t=>{ if(t>150&&t<750){ const q=ease(cl((t-150)/320)), a0=-2.6, a=a0+2.9*q, r=tw*.45; c.arc(tx,ty,r,a0,a,WT[0],14); c.arc(tx,ty,r,a0,a,WT[1],10); c.arc(tx,ty,r,Math.max(a0,a-.6),a,WT[2],5); for(let i=0;i<4;i++) drop(c,tx+Math.cos(a-i*.2)*r+rr(-6,6),ty+Math.sin(a-i*.2)*r+rr(-6,6),1.8); } splash(c,t,520,tx,ty,tw*.6); impact(c,tx,ty,WT,t,520,1.6); c.once(520,t,()=>{ jolt(!c.fromMe,7,4,380); c.shake(); }); }; }};
 A[453]={hit:340,total:1050,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy,nx,ny}=c; return t=>{ if(t<360){ const q=ease(cl((t-40)/300)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; L.orb(c,x,y,12,WT); for(let i=1;i<6;i++) drop(c,x-ux*i*10+nx*rr(-6,6),y-uy*i*10+ny*rr(-6,6),2); } splash(c,t,340,tx,ty,c.tw*.5); impact(c,tx,ty,WT,t,340,1.3); c.once(340,t,()=>jolt(!c.fromMe,5,4,280)); }; }};
 A[487]={hit:600,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ for(let i=0;i<14;i++){ const q=cl((t-100-i*30)/400); if(q<=0||q>=1) continue; drop(c,tx+(i-6.5)*tw*.08,ty-th*.9+q*th*1.2,2.4); } if(t>600&&t<1250){ c.g.save(); c.g.globalAlpha=.35; c.disc(tx,ty,tw*.45,WT[2]); c.g.restore(); } c.once(600,t,()=>glow(!c.fromMe,WT[2],3,500)); }; }};
 A[503]={hit:520,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ jet(c,t,80,750,fx,fy,tx,ty,WT,11); mist(c,t,100,1250,tx,ty,tw,th); splash(c,t,520,tx,ty,tw*.5); impact(c,tx,ty,WT,t,520,1.4); c.once(520,t,()=>{ jolt(!c.fromMe,5,5,400); glow(!c.fromMe,HOT[2],2,400); }); }; }};
 A[518]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ for(let k=0;k<3;k++){ const s0=100+k*120; if(t>s0) jet(c,t,s0,s0+500,fx+(k-1)*fw*.3,fy-fh*.4,tx+(k-1)*10,ty-th*.3,WT,6); } if(t>600&&t<1300){ c.g.save(); c.g.globalAlpha=.4; for(let i=0;i<6;i++) c.disc(tx+(i-2.5)*tw*.25,ty+th*.45,8,WT[2]); c.g.restore(); } splash(c,t,600,tx,ty,tw*.6); impact(c,tx,ty,WT,t,600,1.5); c.once(600,t,()=>{ jolt(!c.fromMe,5,6,500); c.shake(); }); }; }};
 A[534]={hit:480,total:1150,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>280&&t<800&&!(t>680&&fl(t))) L.slash(c,tx+tw*.5,ty-th*.5,tx-tw*.5,ty+th*.5,cl((t-280)/100),WT,12); splash(c,t,480,tx,ty,tw*.5); impact(c,tx,ty,WT,t,480,1.4); L.down(c,t,600,tx,ty,tw,th,WT); c.once(480,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 A[594]={hit:300,total:1300,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{ for(let k=0;k<4;k++){ const o=(k-1.5)*10, s0=60+k*160; L.shot(c,t,s0,240,WT,0,10,(x,y)=>{ c.g.save(); c.g.translate(x+nx*o,y+ny*o); c.g.rotate(t/30); c.spr('star',0,0,WT,2.6); c.g.restore(); }); impact(c,tx+nx*o*.4,ty+ny*o*.4,WT,t,s0+240,.7); c.once(s0+240,t,()=>jolt(!c.fromMe,3,2,150)); } }; }};
 A[664]={hit:700,total:1500,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ if(t<1300){ for(let i=0;i<4;i++) c.line(fx-16+i*10,fy-fh*.4,fx-16+i*10,fy+fh*.2,1,PINK[2]); } for(let k=0;k<10;k++){ const s0=80+k*55, q=cl((t-s0)/500); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+Math.sin(k*1.7+q*6)*14, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*20; bub(c,x,y,6+(k%3)*2,k%2?PINK:WT); if(k%3===0) c.spr('note',x,y-12,PINK,1.8); } if(t>700&&t<1200) for(let i=0;i<8;i++){ const q=(t-700)/500; bub(c,tx+Math.cos(i*.785)*q*tw*.6,ty+Math.sin(i*.785)*q*th*.5,6*(1-q)+2,PINK); } impact(c,tx,ty,PINK,t,700,1.5); c.once(700,t,()=>jolt(!c.fromMe,5,6,500)); }; }};
 A[710]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1250,.35,'4,14,40'); L.charge(c,t,0,350,fx,fy,fw*.5,WT); if(t>300&&t<900){ const q=ease(cl((t-300)/300)); for(let s=-1;s<=1;s+=2) L.slash(c,fx,fy,tx+s*tw*.3,ty+s*th*.3,q,WT,11); } splash(c,t,600,tx,ty,tw*.6,WT,12); impact(c,tx,ty,WT,t,600,1.7); L.down(c,t,750,tx,ty,tw,th,WT); c.once(600,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 A[755]={hit:520,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.bite(c,t,150,WT,6); splash(c,t,520,tx,ty,tw*.6,WT,12); impact(c,tx,ty,WT,t,520,1.6); c.once(520,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 A[791]={hit:700,total:1400,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<800){ const q=ease(cl((t-100)/500)); drop(c,fx,fy-fh*1.2+q*fh*.7,4); } if(t>600&&t<1100){ const q=(t-600)/500; c.ring(fx,fy,fw*(.2+q*.5),WT[2],3,.6); } L.heal(c,t,700,fx,fy,fw,fh); c.once(700,t,()=>glow(c.fromMe,WT[2],2,500)); }; }};
 A[812]={hit:300,total:1200,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{ L.ram(c,t,60,240,WT,12); splash(c,t,300,tx,ty,c.tw*.5); impact(c,tx,ty,WT,t,300,1.3); if(t>450&&t<900){ const q=ease(cl((t-450)/400)); L.orb(c,tx+(fx-tx)*q,ty+(fy-ty)*q-Math.sin(q*Math.PI)*30,9,WT); } c.once(300,t,()=>jolt(!c.fromMe,5,4,280)); }; }};
 A[834]={hit:640,total:1300,f:c=>{ const {fx,fy,fw,tx,ty,tw,th,ux,uy,nx,ny}=c; return t=>{ L.dim(c,t,0,1200,.35,'4,14,40'); if(t>150&&t<660){ const q=ease(cl((t-150)/480)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; L.orb(c,x,y,18,WT); for(let i=0;i<10;i++){ const a=i*.63+t/50; drop(c,x+Math.cos(a)*22,y+Math.sin(a)*22,1.8); } L.speed(c,x,y,ux,uy,nx,ny,6,40,WT); } splash(c,t,640,tx,ty,tw*.8,WT,14); impact(c,tx,ty,WT,t,640,2); c.once(640,t,()=>{ jolt(!c.fromMe,9,6,500); c.shake(); }); c.once(100,t,()=>L.lunge(c,.75,700)); }; }};
 A[886]={hit:520,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ for(let i=0;i<12;i++){ const q=cl((t-100-i*25)/380); if(q<=0||q>=1) continue; drop(c,tx+(i-5.5)*tw*.08,ty-th*.9+q*th*1.1,2.6); } splash(c,t,520,tx,ty,tw*.5); impact(c,tx,ty,WT,t,520,1.3); L.down(c,t,650,tx,ty,tw,th,WT); c.once(520,t,()=>jolt(!c.fromMe,5,4,320)); }; }};
 A[895]={hit:480,total:1150,f:c=>{ const {fx,fy,tx,ty,th,ux,uy}=c; return t=>{ const a=Math.atan2(uy,ux); if(t>80&&t<540){ const q=ease(cl((t-80)/420)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.arc(x,y,th*.4,a-1.1,a+1.1,WT[0],8); c.arc(x,y,th*.4,a-1,a+1,WT[1],5); c.arc(x,y,th*.4+1,a-.6,a+.6,WT[3],2); } splash(c,t,480,tx,ty,c.tw*.5); impact(c,tx,ty,WT,t,480,1.5); c.once(480,t,()=>{ jolt(!c.fromMe,6,4,350); c.shake(); }); }; }};
 /* 专属（非神兽） */
 A[730]={hit:900,total:1700,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw}=c; return t=>{ L.dim(c,t,0,1600,.4,'4,14,40'); if(t>100&&t<1550){ const q=ease(cl((t-100)/950)), x=fx+(tx-fx)*q*1.1, y=fy+fh*.45+(ty+th*.5-fy-fh*.45)*Math.min(1,q*1.1), f=t>1350?(1550-t)/200:1; wave(c,x,y,cw*.4,th*1.8*f,WT,t); c.spr('star',x,y-th*1.8*f*.7,['#5a4300','#e0b000','#ffe840','#fff'],2); } splash(c,t,900,tx,ty,tw*.8,WT,14); impact(c,tx,ty,WT,t,900,1.9); c.once(900,t,()=>{ jolt(!c.fromMe,7,10,700); c.shake(); }); }; }};
 A[733]={hit:600,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, EL=PAL.电; return t=>{ for(let k=0;k<8;k++) L.shot(c,t,60+k*50,450,WT,0,10+k*4,(x,y)=>{ bub(c,x+(k-3.5)*4,y,7); c.spr('bolt',x+(k-3.5)*4,y,EL,1.2); }); if(t>600&&t<1300) for(let i=0;i<5;i++){ const a=rr(0,6.28); c.spr('bolt',tx+Math.cos(a)*tw*.4,ty+Math.sin(a)*th*.35,EL,1.6); } splash(c,t,600,tx,ty,tw*.5); impact(c,tx,ty,WT,t,600,1.4); c.once(600,t,()=>jolt(!c.fromMe,5,8,500)); }; }};
 A[745]={hit:600,total:1430,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1350,.4,'4,14,40'); if(t<600){ const g=cl(t/500); c.ring(tx,ty,tw*(.8-g*.5),'#e02020',2); c.line(tx-tw*.6,ty,tx+tw*.6,ty,1,'#e02020'); c.line(tx,ty-th*.6,tx,ty+th*.6,1,'#e02020'); } jet(c,t,500,1100,fx+c.ux*fw*.08,fy+c.uy*fw*.08,tx,ty,WT,8); splash(c,t,600,tx,ty,tw*.6); impact(c,tx,ty,WT,t,600,1.6); c.once(600,t,()=>{ jolt(!c.fromMe,7,4,380); c.shake(); }); }; }};
 A[857]={hit:300,total:1000,f:c=>{ const {tx,ty}=c; return t=>{ L.hit(c,t,40,250,'fist',WT,4.5); splash(c,t,300,tx,ty,c.tw*.5); impact(c,tx,ty,WT,t,300,1.3); c.once(300,t,()=>jolt(!c.fromMe,5,3,260)); }; }};
 A[865]={hit:300,total:1350,f:c=>{ const {fx,fy,tx,ty,ux,uy}=c; return t=>{ for(let k=0;k<3;k++){ const s0=60+k*320; if(t>s0&&t<s0+300){ const q=ease(cl((t-s0)/240)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.spr('drill',x,y,WT,4,ux<0); for(let i=1;i<4;i++) drop(c,x-ux*i*10,y-uy*i*10,1.6); } impact(c,tx,ty,WT,t,s0+240,.8+k*.25); c.once(s0+240,t,()=>jolt(!c.fromMe,4+k,3,200)); } }; }};
 A[872]={hit:600,total:1450,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ if(t<1300) for(let i=0;i<10;i++){ const a=i*.63+t/150; drop(c,fx+Math.cos(a)*fw*.6,fy+Math.sin(a)*fh*.3,2.2); } jet(c,t,300,1000,fx,fy,tx,ty,WT,9); splash(c,t,600,tx,ty,tw*.6); impact(c,tx,ty,WT,t,600,1.5); L.up(c,t,800,fx,fy,fw,fh,WT,2); c.once(600,t,()=>{ jolt(!c.fromMe,5,6,500); c.shake(); }); }; }};
 A[876]={hit:600,total:1400,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1300,.3,'30,30,40'); for(let k=0;k<12;k++){ const s0=40+k*35, q=cl((t-s0)/480); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+Math.sin(k*2)*16*q, y=fy+(ty-fy)*q+Math.cos(k*1.7)*12*q; c.g.save(); c.g.globalAlpha=.75; c.disc(x,y,6+q*9,STM[1]); c.disc(x-2,y-2,3+q*5,STM[2]); c.g.restore(); } mist(c,t,600,1350,tx,ty,tw,th); impact(c,tx,ty,WT,t,600,1.5); c.once(600,t,()=>{ jolt(!c.fromMe,5,6,500); glow(!c.fromMe,HOT[2],2,400); }); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 蒸汽爆炸（波尔凯尼恩）：背上的炮台喷出滚烫的水与火，合成一大团蒸汽炸开 */
 A[592]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.55,'30,20,20');
   if(t<1700){ const g=cl(t/1400); L.charge(c,t,0,1600,fx-fw*.3,fy-fh*.6,fw*.4,WT); L.charge(c,t,0,1600,fx+fw*.3,fy-fh*.6,fw*.4,HOT); }
   jet(c,t,1500,2400,fx-fw*.3,fy-fh*.6,tx,ty,WT,14); jet(c,t,1550,2400,fx+fw*.3,fy-fh*.6,tx,ty,HOT,14);
   if(t>2100&&t<3350){ const q=(t-2100)/1250; for(let i=0;i<16;i++){ const a=i*.393, r=10+ease(Math.min(1,q*1.5))*tw*1.1, f=t>3100?(3350-t)/250:1; c.g.save(); c.g.globalAlpha=.8*f; c.disc(tx+Math.cos(a)*r,ty+Math.sin(a)*r*.7-q*20,(14+(i%3)*4)*f,STM[1]); c.disc(tx+Math.cos(a)*r-3,ty+Math.sin(a)*r*.7-q*20-3,(7+(i%3)*2)*f,STM[2]); c.g.restore(); } }
   L.flash(c,t,2200,'240,245,255',.22); impact(c,tx,ty,STM,t,2200,2.3); impact(c,tx,ty,HOT,t,2600,1.4); impact(c,tx,ty,WT,t,2900,1.3);
   c.once(100,t,()=>glow(c.fromMe,HOT[2],5,1500)); c.once(2200,t,()=>{ jolt(!c.fromMe,10,12,1000); c.shake(); }); c.once(2700,t,()=>c.shake()); }; }};
 /* 根源波动（盖欧卡）：身上的根源纹路发出光，海水凝成无数光弹从天而降，再化作巨浪 */
 A[618]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.65,'2,8,30');
   if(t<1500){ const g=cl(t/1200); for(let i=0;i<8;i++){ const a=i*.785; c.line(fx,fy,fx+Math.cos(a)*fw*.5*g,fy+Math.sin(a)*fh*.4*g,3,fl(t+i*40)?ORI[2]:ORI[1]); c.dot(fx+Math.cos(a)*fw*.5*g,fy+Math.sin(a)*fh*.4*g,4,ORI[3]); } c.ring(fx,fy,fw*(.3+g*.25)+fl(t)*2,ORI[2],2); }
   if(t>1200&&t<2200) for(let i=0;i<10;i++){ const x=cw*((i*37)%10)/10+10, q=cl((t-1200-i*40)/300); L.orb(c,x,10+q*20,4+q*3,ORI); }
   for(let k=0;k<10;k++){ const s0=1700+k*55, q=cl((t-s0)/350); if(q<=0||q>=1) continue; const sx=cw*((k*37)%10)/10+10, x=sx+(tx+((k*23)%7-3)*tw*.12-sx)*q, y=30+(ty-30)*q; L.orb(c,x,y,7,ORI); c.line(x,y-6,x-(tx-sx)*.05,y-20,3,ORI[2]); }
   if(t>2300&&t<3350){ const q=(t-2300)/1050, f=t>3150?(3350-t)/200:1; wave(c,tx,ty+th*.5,tw*2.2,th*(1.4+q*.6)*f,DEEP,t); }
   L.flash(c,t,2300,'180,220,255',.45); impact(c,tx,ty,ORI,t,2300,2.3); impact(c,tx,ty,WT,t,2800,1.5);
   c.once(100,t,()=>glow(c.fromMe,ORI[2],5,1600)); c.once(2300,t,()=>{ jolt(!c.fromMe,10,14,1100); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};
 /* 水流连打（武道熊师·连击流）：拳头带着水流，如流水般连打三下，最后一下必中要害 */
 A[818]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy,nx,ny}=c; return t=>{ L.dim(c,t,0,3400,.6,'4,10,30');
   if(t<1700){ const g=cl(t/1400); for(let i=0;i<12;i++){ const a=i*.524+t/150, r=fw*(.4+g*.2); drop(c,fx+Math.cos(a)*r,fy+Math.sin(a)*r*.6,1.8); } c.ring(fx,fy,fw*(.3+g*.15)+fl(t)*2,WT[2],2); if(t>1200) c.spr('fist',fx+ux*fw*.4,fy+uy*fw*.4,WT,4+fl(t),ux<0); }
   for(let k=0;k<3;k++){ const s0=1700+k*260; if(t>s0&&t<s0+300){ const q=ease(cl((t-s0)/200)), x=fx+(tx-fx)*q+nx*(k-1)*14, y=fy+(ty-fy)*q+ny*(k-1)*14; for(let i=1;i<8;i++) c.disc(x-ux*i*8,y-uy*i*8,Math.max(2,10-i),i%2?WT[1]:WT[2]); c.spr('fist',x,y,WT,5+k*.5,ux<0); } impact(c,tx+nx*(k-1)*10,ty+ny*(k-1)*10,WT,t,s0+200,1.2+k*.4); splash(c,t,s0+200,tx,ty,tw*(.5+k*.2),WT,10); c.once(s0+200,t,()=>{ jolt(!c.fromMe,5+k*3,4,260); c.shake(); }); }
   if(t>2420&&t<3300) c.spr('star',tx+tw*.4,ty-th*.45,['#5a4300','#e0b000','#ffe840','#fff'],fl(t)?3.5:2.5);
   L.flash(c,t,2420,'200,230,255',.4);
   c.once(100,t,()=>glow(c.fromMe,WT[2],5,1600)); }; }};

 L.reg(A,'水');
})();
/* ===== 第十三阶段 · 水系结束 ===== */
/* ===== 第十三阶段 · 草系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const GR=PAL.草;                                             /* 描边 / 深绿 / 草绿 / 浅黄绿 */
 const VINE=['#143a10','#2a7a20','#60b040','#c0f090'];
 const PET=['#5a1838','#f06090','#ffb0d0','#fff0f8'];
 const SUN=['#5a4300','#f0c020','#fff080','#ffffff'];
 const SEED=['#3a2808','#8a6020','#c09040','#f0e0b0'];
 const PWD=['#3a3a08','#c0c020','#f0f070','#ffffd0'];         /* 麻痹粉：黄 */
 const SLP=['#1a3a40','#40a0b0','#a0e0e8','#ffffff'];         /* 催眠粉：青 */
 const SPR=['#2a3a10','#80a030','#c0e080','#f0ffd0'];         /* 蘑菇孢子 */
 const SHAY=['#1a4a1a','#60d060','#d0ffd0','#ffffff'];        /* 谢米：亮绿白 */
 const OGR=['#0a2a10','#1a7a30','#60e070','#e0ffe0'];         /* 厄诡椪 */
 const A={};
 const leaf=(c,x,y,s,P=GR,fl2=false)=>c.spr('leaf',x,y,P,s,fl2);
 /* 藤蔓：从 (x0,y0) 弯弯地伸到 (x1,y1)，q 为伸出比例 */
 const vine=(c,x0,y0,x1,y1,q,P=VINE,w=5,bend=20,ph=0)=>{ const nx=-(y1-y0), ny=x1-x0, Ln=Math.hypot(nx,ny)||1; let px=x0, py=y0; const n=16, m=Math.round(n*q); for(let i=1;i<=m;i++){ const p=i/n, b=Math.sin(p*Math.PI+ph)*bend, x=x0+(x1-x0)*p+nx/Ln*b, y=y0+(y1-y0)*p+ny/Ln*b; c.line(px,py,x,y,w+2,P[0]); c.line(px,py,x,y,w,P[1]); c.line(px,py,x,y,Math.max(1,w-3),P[2]); if(i%4===2) leaf(c,x,y-4,1.6,GR,i%8===2); px=x; py=y; } return [px,py]; };
 /* 吸取：绿色光点从对手飞回自己 */
 const drain=(c,t,t0,n,P=GR)=>{ const {fx,fy,tx,ty}=c; for(let i=0;i<n;i++){ const s0=t0+i*60, q=cl((t-s0)/420); if(q<=0||q>=1) continue; L.orb(c,tx+(fx-tx)*q,ty+(fy-ty)*q-Math.sin(q*Math.PI)*(14+i*3),4,P); } };
 /* 粉末：从上面洒下来 */
 const powder=(c,t,t0,x,y,w,h,P,n=36)=>{ for(let i=0;i<n;i++){ const s0=t0+(i*37)%400, q=cl((t-s0)/600); if(q<=0||q>=1) continue; c.disc(x+((i*53)%20/10-1)*w*.55+Math.sin(q*8+i)*4,y-h*.8+q*h*1.2,(i%3)+2.5,fl(t+i*30)?P[2]:P[1]); } };
 /* 飞叶：一片片叶子旋转着飞 */
 const blade=(c,t,s0,dur,x0,y0,x1,y1,P=GR,s=2.6,arc=0)=>{ const q=cl((t-s0)/dur); if(t<s0||q>=1) return; const x=x0+(x1-x0)*q, y=y0+(y1-y0)*q-Math.sin(q*Math.PI)*arc; c.g.save(); c.g.translate(x,y); c.g.rotate(t/40+s0); c.spr('leaf',0,0,P,s); c.g.restore(); };
 /* 从地面冒出来的根 / 荆棘 */
 const spikes=(c,x,y,w,h,q,P=VINE,n=5)=>{ for(let i=0;i<n;i++){ const xx=x+(i-(n-1)/2)*w/n, hh=h*(1-Math.abs(i-(n-1)/2)/n)*q; c.tri(xx-6,y,xx+6,y,xx+(i%2?3:-3),y-hh,P[0]); c.tri(xx-4,y,xx+4,y,xx+(i%2?3:-3),y-hh+3,P[1]); c.line(xx,y-2,xx+(i%2?2:-2),y-hh*.7,1,P[2]); } };

 A[22]={hit:480,total:1150,f:c=>{ const {fx,fy,tx,ty,tw}=c; return t=>{ if(t>80&&t<800){ const q=t<480?ease(cl((t-80)/360)):1-ease(cl((t-560)/240)); const [x,y]=vine(c,fx,fy,tx,ty,q,VINE,4,22); } if(t>420&&t<640) L.slash(c,tx-tw*.4,ty-10,tx+tw*.4,ty+10,cl((t-420)/80),VINE,6); impact(c,tx,ty,GR,t,480,1.2); c.once(480,t,()=>jolt(!c.fromMe,5,4,300)); }; }};
 A[71]={hit:400,total:1250,f:c=>{ const {tx,ty}=c; return t=>{ if(t>100&&t<450){ const q=(t-100)/350; c.ring(tx,ty,c.tw*.4*(1-q)+4,GR[2],2); } drain(c,t,450,5); impact(c,tx,ty,GR,t,400,.9); c.once(400,t,()=>jolt(!c.fromMe,3,3,240)); c.once(1000,t,()=>glow(c.fromMe,GR[2],2,400)); }; }};
 A[72]={hit:420,total:1350,f:c=>{ const {tx,ty,tw}=c; return t=>{ if(t>100&&t<480){ const q=(t-100)/380; for(let k=0;k<2;k++) c.ring(tx,ty,tw*.5*(1-q)+4+k*6,GR[2-k],2); } drain(c,t,450,8); impact(c,tx,ty,GR,t,420,1.1); c.once(420,t,()=>jolt(!c.fromMe,4,3,260)); c.once(1100,t,()=>glow(c.fromMe,GR[2],2,400)); }; }};
 A[73]={hit:700,total:1500,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ for(let k=0;k<3;k++) L.shot(c,t,60+k*60,450,SEED,0,40,(x,y)=>{ c.disc(x+(k-1)*6,y,4,SEED[1]); c.dot(x+(k-1)*6-1,y-1,2,SEED[3]); }); if(t>600&&t<1450){ const g=cl((t-600)/400); for(let i=0;i<4;i++){ const a=i*1.57+.4; vine(c,tx+Math.cos(a)*tw*.35,ty+th*.45,tx+Math.cos(a)*tw*.2,ty-th*.3,g,VINE,2,8,i); } } drain(c,t,1000,4); c.once(700,t,()=>glow(!c.fromMe,GR[2],2,400)); }; }};
 A[75]={hit:440,total:1150,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{ for(let k=0;k<6;k++){ const o=((k*37)%5-2)*8; blade(c,t,40+k*50,340,fx+nx*o,fy+ny*o,tx+nx*o*.5,ty+ny*o*.5,GR,2.8,12); } for(let k=0;k<4;k++) impact(c,tx+rr(-8,8),ty+rr(-8,8),GR,t,380+k*70,.7); c.once(440,t,()=>jolt(!c.fromMe,5,5,360)); }; }};
 A[76]={hit:1100,total:1900,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1800,.4,'20,30,0'); if(t<1000){ const g=cl(t/900); for(let i=0;i<14;i++){ const a=i*.449, r=fw*1.1*(1-((t/700+i/14)%1)); c.dot(fx+Math.cos(a)*r,fy-fh*.3+Math.sin(a)*r*.7,4,i%2?SUN[2]:SUN[3]); } L.orb(c,fx,fy-fh*.3,4+g*12,SUN); } L.beam(c,t,950,1750,fx,fy-fh*.3,tx,ty,SUN,26); L.flash(c,t,1100,'255,250,190',.3); impact(c,tx,ty,SUN,t,1100,2.1); impact(c,tx,ty,GR,t,1400,1.3); c.once(1100,t,()=>{ jolt(!c.fromMe,7,12,700); c.shake(); }); }; }};
 A[78]={hit:700,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ powder(c,t,100,tx,ty,tw,th,PWD); if(t>700&&t<1300) for(let i=0;i<3;i++){ const a=rr(0,6.28); c.spr('bolt',tx+Math.cos(a)*tw*.4,ty+Math.sin(a)*th*.3,PAL.电,1.4); } c.once(700,t,()=>{ glow(!c.fromMe,PWD[2],2,400); jolt(!c.fromMe,2,8,500); }); }; }};
 A[79]={hit:700,total:1450,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ powder(c,t,100,tx,ty,tw,th,SLP); if(t>800&&t<1400) for(let i=0;i<3;i++){ const q=((t-800)/600+i/3)%1; c.spr('z',tx+tw*.3+q*12,ty-th*.6-q*20,SLP,2+q); } c.once(700,t,()=>glow(!c.fromMe,SLP[2],2,400)); }; }};
 A[80]={hit:600,total:1600,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ if(t<1500) for(let i=0;i<14;i++){ const s0=i*45, q=cl((t-s0)/700); if(q<=0||q>=1) continue; const a=i*.449+q*6, r=fw*.6*(1-q)+20*q; const x=fx+(tx-fx)*q+Math.cos(a)*r, y=fy+(ty-fy)*q+Math.sin(a)*r*.6; leaf(c,x,y,2.4,PET,i%2); } for(let k=0;k<5;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),PET,t,600+k*150,.9); c.once(600,t,()=>{ jolt(!c.fromMe,5,10,800); c.shake(); }); }; }};
 A[147]={hit:700,total:1450,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ powder(c,t,100,tx,ty,tw,th,SPR,44); if(t>800&&t<1400) for(let i=0;i<3;i++){ const q=((t-800)/600+i/3)%1; c.spr('z',tx+tw*.3+q*12,ty-th*.6-q*20,SPR,2+q); } c.once(700,t,()=>glow(!c.fromMe,SPR[2],3,500)); }; }};
 A[178]={hit:700,total:1450,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, CT=['#8a8a90','#e8e8f0','#ffffff','#ffffff']; return t=>{ for(let k=0;k<8;k++){ const q=cl((t-40-k*50)/600); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+Math.sin(q*6+k)*14, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*24; c.disc(x,y,6,CT[0]); c.disc(x,y,5,CT[1]); c.dot(x-2,y-2,2,CT[3]); } if(t>700&&t<1400) for(let i=0;i<6;i++){ const a=i*1.05+t/600; c.disc(tx+Math.cos(a)*tw*.4,ty+Math.sin(a)*th*.3,5,CT[1]); } L.down(c,t,800,tx,ty,tw,th,GR); c.once(700,t,()=>jolt(!c.fromMe,2,6,500)); }; }};
 A[202]={hit:500,total:1500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1400,.4,'10,24,4'); if(t>100&&t<550){ const q=(t-100)/450; for(let k=0;k<3;k++) c.ring(tx,ty,tw*.65*(1-q)+4+k*8,GR[2-k%2],3); } drain(c,t,500,12); impact(c,tx,ty,GR,t,500,1.4); L.heal(c,t,1100,fx,fy,fw,fh,5); c.once(500,t,()=>jolt(!c.fromMe,5,4,320)); c.once(1150,t,()=>glow(c.fromMe,GR[2],3,500)); }; }};
 A[235]={hit:800,total:1600,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ L.dim(c,t,0,1500,.35,'20,30,0'); if(t<1500){ const w=fw*.6*cl(t/300)*(t>1300?(1500-t)/200:1); c.g.save(); c.g.globalAlpha=.3; c.r(fx-w/2,0,w,fy+fh*.45,SUN[2]); c.g.restore(); for(let i=0;i<8;i++){ const q=((t/500)+i/8)%1; c.dot(fx+(i-3.5)*fw*.12,q*(fy+fh*.4),3,SUN[3]); } } for(let i=0;i<6;i++){ const g=cl((t-300-i*60)/300); if(g>0&&t<1450) leaf(c,fx+Math.cos(i*1.05)*fw*.45,fy+fh*.35,2*g,GR,i%2); } L.heal(c,t,800,fx,fy,fw,fh); c.once(800,t,()=>glow(c.fromMe,SUN[2],3,600)); }; }};
 A[275]={hit:700,total:1500,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<1450&&!(t>1300&&fl(t))){ const g=ease(cl(t/600)); for(let i=0;i<6;i++){ const a=Math.PI*(.15+i*.14); vine(c,fx+(i-2.5)*fw*.1,fy+fh*.4,fx+Math.cos(a)*fw*.7*(i<3?-1:1),fy+fh*.55+Math.sin(a)*8,g,['#3a2408','#7a5020','#a07040','#e0c090'],3,6,i); } } L.heal(c,t,800,fx,fy,fw,fh,5); c.once(700,t,()=>glow(c.fromMe,GR[2],2,500)); }; }};
 A[302]={hit:500,total:1150,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.hit(c,t,120,380,'fist',VINE,4.5); if(t>500&&t<900) for(let i=0;i<6;i++){ const a=i*1.05; c.tri(tx,ty,tx+Math.cos(a-.2)*tw*.2,ty+Math.sin(a-.2)*th*.2,tx+Math.cos(a)*tw*.45,ty+Math.sin(a)*th*.4,VINE[1]); } impact(c,tx,ty,GR,t,500,1.4); c.once(500,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 A[312]={hit:700,total:1500,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ for(let i=0;i<10;i++){ const q=((t/700)+i/10)%1; if(t>1400) continue; c.spr('flower',fx+Math.cos(i*1.7)*fw*.5,fy+fh*.3-q*fh,PET,1.8); } L.heal(c,t,700,fx,fy,fw,fh); c.once(700,t,()=>glow(c.fromMe,PET[2],2,500)); }; }};
 A[320]={hit:700,total:1450,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ if(t<800) leaf(c,fx,fy-fh*.5,3,GR); for(let k=0;k<6;k++) L.shot(c,t,100+k*90,500,GR,0,15,(x,y)=>c.spr('note',x,y-10+Math.sin(t/80+k)*6,GR,2.2)); if(t>800&&t<1400) for(let i=0;i<3;i++){ const q=((t-800)/600+i/3)%1; c.spr('z',tx+tw*.3+q*12,ty-th*.6-q*20,GR,2+q); } c.once(700,t,()=>glow(!c.fromMe,GR[2],2,400)); }; }};
 A[331]={hit:300,total:1300,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{ for(let k=0;k<10;k++){ const o=((k*37)%5-2)*6, s0=40+k*80; L.shot(c,t,s0,220,SEED,0,4,(x,y)=>{ c.disc(x+nx*o,y+ny*o,4,SEED[1]); c.dot(x+nx*o-1,y+ny*o-1,2,SEED[3]); }); if(k%2===0){ impact(c,tx+nx*o*.4,ty+ny*o*.4,SEED,t,s0+220,.6); c.once(s0+220,t,()=>jolt(!c.fromMe,3,2,120)); } } }; }};
 A[338]={hit:900,total:1800,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1700,.5,'10,24,4'); for(let k=0;k<5;k++){ const s0=200+k*90, q=ease(cl((t-s0)/600)); if(q<=0||t>1600) continue; vine(c,fx+(k-2)*fw*.25,fy+fh*.45,tx+(k-2)*tw*.2,ty+th*.2,q,VINE,8,30+k*8,k); } if(t>800&&t<1600) spikes(c,tx,ty+th*.55,tw*1.4,th*1.3,cl((t-800)/200),VINE,7); impact(c,tx,ty,GR,t,900,2.1); c.once(900,t,()=>{ jolt(!c.fromMe,9,8,700); c.shake(); }); }; }};
 A[345]={hit:520,total:1250,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{ for(let k=0;k<5;k++){ const s0=40+k*60, q=ease(cl((t-s0)/460)); if(q<=0||q>=1) continue; const b=Math.sin(q*Math.PI)*(k-2)*30, x=fx+(tx-fx)*q+nx*b, y=fy+(ty-fy)*q+ny*b; c.g.save(); c.g.translate(x,y); c.g.rotate(t/40); c.spr('leaf',0,0,['#3a1a40','#a040c0','#e0a0ff','#fff'],2.6); c.g.restore(); } for(let k=0;k<4;k++) impact(c,tx+rr(-8,8),ty+rr(-8,8),GR,t,460+k*50,.7); c.once(520,t,()=>jolt(!c.fromMe,5,4,320)); }; }};
 A[348]={hit:480,total:1150,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>150&&t<450){ const g=(t-150)/300; leaf(c,tx+tw*.6,ty-th*.6,3+g*2); } if(t>380&&t<850&&!(t>720&&fl(t))) L.slash(c,tx+tw*.6,ty-th*.6,tx-tw*.6,ty+th*.5,cl((t-380)/90),GR,12); impact(c,tx,ty,GR,t,480,1.5); c.once(480,t,()=>{ jolt(!c.fromMe,7,4,380); c.shake(); }); }; }};
 A[388]={hit:600,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.shot(c,t,60,480,SEED,0,40,(x,y)=>{ c.disc(x,y,5,SEED[1]); c.dot(x-1,y-1,2,SEED[3]); }); if(t>600&&t<1300){ const g=cl((t-600)/300); vine(c,tx,ty-th*.2,tx,ty-th*.8,g,VINE,2,6); c.spr('excl',tx+tw*.3,ty-th*.6,GR,2.5); } c.once(600,t,()=>glow(!c.fromMe,GR[2],2,400)); }; }};
 A[402]={hit:560,total:1250,f:c=>{ const {tx,ty,tw}=c; return t=>{ L.shot(c,t,60,500,SEED,0,50,(x,y)=>{ c.disc(x,y,8,SEED[0]); c.disc(x,y,7,SEED[1]); c.dot(x-2,y-2,3,SEED[3]); }); if(t>=560&&t<1050){ const q=(t-560)/490; for(let i=0;i<8;i++){ const a=i*.785; leaf(c,tx+Math.cos(a)*(8+q*tw*.6),ty+Math.sin(a)*(8+q*tw*.4),2.2-q,GR,i%2); } } impact(c,tx,ty,SEED,t,560,1.6); c.once(560,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[412]={hit:620,total:1300,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{ L.charge(c,t,0,400,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.6,GR); L.shot(c,t,380,240,GR,14); impact(c,tx,ty,GR,t,620,1.6); burst(c,tx,ty,GR,'leaf',t,640,10,1.3); c.once(620,t,()=>{ jolt(!c.fromMe,6,6,450); c.shake(); }); }; }};
 A[437]={hit:700,total:1700,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1600,.4,'10,24,4'); for(let i=0;i<30;i++){ const s0=(i*47)%600, q=cl((t-s0)/700); if(q<=0||q>=1) continue; const a=i*.7+q*5, r=fw*.5*(1-q)+tw*.5*q; leaf(c,fx+(tx-fx)*q+Math.cos(a)*r,fy+(ty-fy)*q+Math.sin(a)*r*.6,2.4,GR,i%2); } for(let k=0;k<5;k++) impact(c,tx+rr(-12,12),ty+rr(-10,10),GR,t,700+k*120,1); L.down(c,t,1100,fx,fy,fw,fh,GR); c.once(700,t,()=>{ jolt(!c.fromMe,6,12,800); c.shake(); }); }; }};
 A[438]={hit:600,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1200,.4,'10,24,4'); if(t>100&&t<1000){ const q=t<600?ease(cl((t-100)/500)):1-ease(cl((t-700)/300)); vine(c,fx,fy,tx,ty,q,VINE,9,40); } if(t>540&&t<800) L.slash(c,tx-tw*.5,ty-th*.3,tx+tw*.5,ty+th*.3,cl((t-540)/80),VINE,11); impact(c,tx,ty,GR,t,600,1.9); c.once(600,t,()=>{ jolt(!c.fromMe,8,5,450); c.shake(); }); }; }};
 A[447]={hit:600,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>100&&t<1000){ const q=ease(cl((t-100)/400)); for(let s=-1;s<=1;s+=2) vine(c,tx+s*tw*.6,ty+th*.5,tx-s*tw*.1,ty+th*.3,q,VINE,4,10,s); } impact(c,tx,ty+th*.3,GR,t,600,1.6); c.once(600,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'rotate(0)'},{transform:'rotate(-25deg)',offset:.4},{transform:'rotate(0)'}],{duration:500,composite:'add'}); }catch(e){} c.shake(); }); }; }};
 A[452]={hit:620,total:1300,f:c=>{ const {tx,ty,tw,th}=c, WD=['#3a2408','#8a5a28','#c08a50','#f0d8b0']; return t=>{ if(t>100&&t<640){ const q=t<400?ease(cl((t-100)/300))*.25:.25+ease(cl((t-400)/220))*.75, y=ty-th*1.3+th*1.15*q; c.r(tx-tw*.35,y-th*.2,tw*.7,th*.35,WD[0]); c.r(tx-tw*.35+2,y-th*.2+2,tw*.7-4,th*.35-4,WD[1]); for(let i=0;i<3;i++) c.r(tx-tw*.3,y-th*.12+i*th*.08,tw*.6,1,WD[2]); leaf(c,tx+tw*.3,y-th*.25,2); } if(t>620&&t<1000){ const q=(t-620)/380; c.ring(tx,ty+th*.45,tw*(.4+q*.6),GR[2],4,.3); } impact(c,tx,ty,GR,t,620,2); c.once(620,t,()=>{ L.shake(!c.fromMe,10,5,500); c.shake(); }); c.once(900,t,()=>jolt(c.fromMe,3,3,240)); }; }};
 A[520]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ for(let k=0;k<3;k++){ const s0=100+k*120, q=ease(cl((t-s0)/450)); if(q<=0||t>1300) continue; vine(c,fx+(k-1)*fw*.3,fy+fh*.4,tx+(k-1)*10,ty,q,VINE,4,16,k); } if(t>600&&t<1300) spikes(c,tx,ty+th*.55,tw*1.2,th*.5,cl((t-600)/200),VINE,7); impact(c,tx,ty,GR,t,600,1.5); c.once(600,t,()=>{ jolt(!c.fromMe,5,6,500); c.shake(); }); }; }};
 A[532]={hit:540,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th,ux,uy,nx,ny}=c; return t=>{ if(t>150&&t<560){ const q=ease(cl((t-150)/370)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, Lg=50; c.tri(x-ux*Lg+nx*12,y-uy*Lg+ny*12,x-ux*Lg-nx*12,y-uy*Lg-ny*12,x+ux*8,y+uy*8,'#3a2408'); c.tri(x-ux*(Lg-4)+nx*8,y-uy*(Lg-4)+ny*8,x-ux*(Lg-4)-nx*8,y-uy*(Lg-4)-ny*8,x+ux*4,y+uy*4,'#a07040'); leaf(c,x-ux*Lg*.5,y-uy*Lg*.5-8,2); } impact(c,tx,ty,GR,t,540,1.5); drain(c,t,650,5); c.once(540,t,()=>{ jolt(!c.fromMe,6,4,350); c.shake(); }); }; }};
 A[536]={hit:600,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.shot(c,t,60,400,GR,0,10,(x,y)=>{ for(let i=0;i<6;i++){ const a=t/30+i*1.05; leaf(c,x+Math.cos(a)*12,y+Math.sin(a)*12,1.8); } }); if(t>450&&t<1300&&!(t>1150&&fl(t))){ const g=cl((t-450)/300); for(let j=0;j<6;j++){ const y=ty+th*.5-j*th*.2, r=tw*(.3+j*.06)*g; for(let i=0;i<3;i++){ const a=t/40+j+i*2.1; leaf(c,tx+Math.cos(a)*r,y+Math.sin(a)*r*.3,2,GR,i%2); } } } impact(c,tx,ty,GR,t,600,1.4); c.once(600,t,()=>jolt(!c.fromMe,4,10,700)); }; }};
 A[538]={hit:600,total:1350,self:1,f:c=>{ const {fx,fy,fw,fh}=c, CT=['#8a8a90','#e8e8f0','#ffffff','#ffffff']; return t=>{ if(t<1300&&!(t>1150&&fl(t))) for(let i=0;i<12;i++){ const g=ease(cl((t-i*30)/400)), a=i*.524+t/900; c.disc(fx+Math.cos(a)*fw*.45*g,fy+Math.sin(a)*fh*.4*g,8,CT[1]); c.dot(fx+Math.cos(a)*fw*.45*g-2,fy+Math.sin(a)*fh*.4*g-2,3,CT[3]); } L.up(c,t,600,fx,fy,fw,fh,GR,4); c.once(600,t,()=>glow(c.fromMe,CT[1],2,500)); }; }};
 A[571]={hit:700,total:1500,f:c=>{ const {tx,ty,tw,th}=c, DK=['#0a1a08','#1a4a10','#407a30','#a0c080']; return t=>{ L.dim(c,t,0,1400,.45,'4,14,4'); if(t>200&&t<1450&&!(t>1300&&fl(t))){ const g=cl((t-200)/500); for(let i=0;i<5;i++) vine(c,tx+(i-2)*tw*.3,ty+th*.55,tx+(i-2)*tw*.1,ty-th*.4,g,DK,3,10,i); } c.once(700,t,()=>glow(!c.fromMe,GR[2],3,600)); }; }};
 A[572]={hit:700,total:1600,f:c=>{ const {cw,ch,tx,ty,tw,th}=c, d=c.fromMe?1:-1, ps=Array.from({length:40},(_,i)=>({y:ch*rr(.15,.85),d:i*25,sp:rr(.7,1.3)})); return t=>{ L.dim(c,t,0,1500,.35,'30,10,20'); ps.forEach((p,i)=>{ const q=((t-p.d)*p.sp/900); if(q<0||q>1) return; const x=d>0?-20+q*(cw+40):cw+20-q*(cw+40); leaf(c,x,p.y+Math.sin(q*8+i)*12,2.4,PET,i%2); }); for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),PET,t,700+k*160,1); c.once(700,t,()=>{ jolt(!c.fromMe,5,10,700); c.shake(); }); }; }};
 A[580]={hit:700,total:1500,self:1,f:c=>{ const {cw,ch,fy,fh,ty,th}=c; return t=>{ if(t<1450&&!(t>1300&&fl(t))){ const g=ease(cl(t/600)), gy=(fy+fh*.45+ty+th*.45)/2; for(let i=0;i<30;i++){ const x=cw*((i*37)%30)/30+4, y=gy+((i*53)%10-5)*ch*.03, h=(6+(i%4)*3)*g; c.line(x,y,x-2,y-h,2,GR[1]); c.line(x+3,y,x+4,y-h*.8,2,GR[2]); } for(let i=0;i<8;i++){ const q=((t/600)+i/8)%1; c.dot(cw*((i*41)%8)/8+10,gy-q*40,3,GR[3]); } } c.once(700,t,()=>glow(c.fromMe,GR[2],2,400)); }; }};
 A[596]={hit:500,total:1300,self:1,f:c=>{ const {fx,fy,fw}=c; return t=>{ L.dome(c,t,50,1250,fx,fy,fw*.55,VINE); if(t<1250&&!(t>1100&&fl(t))) for(let i=0;i<12;i++){ const a=i*.524+t/400, R=fw*.55; c.tri(fx+Math.cos(a-.12)*R,fy+Math.sin(a-.12)*R,fx+Math.cos(a+.12)*R,fy+Math.sin(a+.12)*R,fx+Math.cos(a)*(R+12),fy+Math.sin(a)*(R+12),VINE[1]); } c.once(400,t,()=>glow(c.fromMe,GR[2],2,500)); }; }};
 A[668]={hit:600,total:1500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ if(t>100&&t<700){ const g=cl((t-100)/300); for(let i=0;i<3;i++) vine(c,tx+(i-1)*tw*.3,ty+th*.5,tx+(i-1)*tw*.15,ty-th*.2,g,VINE,2,6,i); } drain(c,t,650,7,['#3a0a00','#e04020','#ff9060','#fff']); L.down(c,t,700,tx,ty,tw,th,GR); L.heal(c,t,1100,fx,fy,fw,fh,4); c.once(600,t,()=>glow(!c.fromMe,GR[2],2,400)); }; }};
 A[669]={hit:1000,total:1800,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1700,.4,'20,30,0'); if(t<950){ for(let i=0;i<12;i++){ const a=i*.524, r=fw*(1-((t/600+i/12)%1)); c.dot(fx+Math.cos(a)*r,fy-fh*.5+Math.sin(a)*r*.6,4,SUN[2]); } const g=cl(t/900); c.line(fx,fy-fh*.2,fx+fw*.2,fy-fh*(.4+g*.8),10,SUN[0]); c.line(fx,fy-fh*.2,fx+fw*.2,fy-fh*(.4+g*.8),6,SUN[2]); c.line(fx,fy-fh*.2,fx+fw*.2,fy-fh*(.4+g*.8),2,SUN[3]); } if(t>900&&t<1500&&!(t>1350&&fl(t))) L.slash(c,tx+tw*.7,ty-th*.8,tx-tw*.7,ty+th*.6,cl((t-900)/120),SUN,18); L.flash(c,t,1000,'255,250,190',.3); impact(c,tx,ty,SUN,t,1000,2.1); c.once(1000,t,()=>{ jolt(!c.fromMe,9,6,600); c.shake(); }); }; }};
 A[670]={hit:400,total:1050,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{ for(let k=0;k<3;k++){ const o=(k-1)*10; blade(c,t,40+k*60,320,fx+nx*o,fy+ny*o,tx+nx*o*.4,ty+ny*o*.4,GR,2.6,16); } impact(c,tx,ty,GR,t,400,1); c.once(400,t,()=>jolt(!c.fromMe,4,3,240)); }; }};
 A[785]={hit:300,total:1000,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{ if(t>40&&t<320){ const q=ease(cl((t-40)/260)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.line(x-ux*40,y-uy*40,x,y,6,'#3a2408'); c.line(x-ux*40,y-uy*40,x,y,3,'#a07040'); leaf(c,x-ux*24+nx*6,y-uy*24+ny*6,1.6); } impact(c,tx,ty,GR,t,300,1.2); c.once(300,t,()=>jolt(!c.fromMe,4,3,240)); }; }};
 A[803]={hit:300,total:1050,f:c=>{ const {fx,fy,fh,tx,ty,th,cw}=c; return t=>{ if(t<400){ const q=t/400, gy=fy+fh*.45+(ty+th*.45-fy-fh*.45)*q; for(let i=0;i<10;i++){ const p=i/9*q, x=fx+(tx-fx)*p, y=fy+fh*.45+(ty+th*.45-fy-fh*.45)*p; c.line(x,y,x-2,y-8,2,GR[1]); c.line(x+3,y,x+4,y-6,2,GR[2]); } } L.ram(c,t,40,260,GR,12); impact(c,tx,ty,GR,t,300,1.3); c.once(300,t,()=>jolt(!c.fromMe,5,3,260)); }; }};
 A[816]={hit:700,total:1500,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ for(let i=0;i<12;i++){ const q=((t/700)+i/12)%1; if(t>1400) continue; leaf(c,fx+Math.cos(i*1.7)*fw*.6,fy+fh*.3-q*fh,2,GR,i%2); } L.heal(c,t,700,fx,fy,fw,fh); c.once(700,t,()=>glow(c.fromMe,GR[2],3,500)); }; }};
 A[885]={hit:500,total:1200,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ for(let k=0;k<8;k++) blade(c,t,40+k*30,360,fx,fy,tx+((k*37)%5-2)*8,ty+((k*23)%5-2)*8,GR,2.2,10+k*3); impact(c,tx,ty,GR,t,500,1.2); c.once(500,t,()=>jolt(!c.fromMe,4,6,400)); }; }};
 /* 专属（非神兽） */
 A[688]={hit:600,total:1250,f:c=>{ const {fx,fy,fh,tx,ty,tw,th,ux}=c, TR=['#3a2a00','#e0a020','#ffe060','#fff']; return t=>{ if(t>100&&t<620){ const q=ease(cl((t-100)/500)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*fh*.8; c.spr('foot',x,y,TR,5,ux<0); for(let i=1;i<4;i++) leaf(c,x-c.ux*i*12,y-c.uy*i*12,2,GR); } impact(c,tx,ty,TR,t,600,1.6); L.down(c,t,700,tx,ty,tw,th,GR); c.once(600,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 A[738]={hit:700,total:1500,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.shot(c,t,60,600,SEED,0,80,(x,y)=>{ c.disc(x,y,10,SEED[0]); c.disc(x,y,9,SEED[1]); c.dot(x-3,y-3,3,SEED[3]); leaf(c,x,y-12,2); }); if(t>=700&&t<1300){ const q=(t-700)/600; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+q*.7)-k*8,GR[k+1],5-k); for(let i=0;i<8;i++) leaf(c,tx+Math.cos(i*.785)*q*tw*.8,ty+Math.sin(i*.785)*q*th*.6,2.4-q,GR,i%2); } impact(c,tx,ty,GR,t,700,1.9); c.once(700,t,()=>{ jolt(!c.fromMe,7,6,450); c.shake(); }); }; }};
 A[778]={hit:600,total:1450,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ if(t<1300){ for(let k=0;k<4;k++){ const q=((t/300)+k/4)%1; c.ring(fx,fy+fh*.2,fw*(.2+q*.4),k%2?GR[1]:GR[2],2,.6); } } for(let k=0;k<4;k++){ const s0=200+k*150; vine(c,tx+(k-1.5)*tw*.35,ty+th*.55,tx+(k-1.5)*tw*.1,ty,ease(cl((t-s0)/250))*(t<1300?1:0),VINE,4,8,k); impact(c,tx,ty,GR,t,s0+250,.9); c.once(s0+250,t,()=>jolt(!c.fromMe,4,3,180)); } L.down(c,t,800,tx,ty,tw,th,GR); }; }};
 A[779]={hit:600,total:1450,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>150&&t<1400&&!(t>1250&&fl(t))){ const q=ease(cl((t-150)/300)), gap=th*(.7-q*.45); for(let s=-1;s<=1;s+=2){ for(let i=0;i<6;i++){ const x=tx+(i-2.5)*tw*.18; c.tri(x-5,ty+s*gap,x+5,ty+s*gap,x,ty+s*(gap-14),VINE[1]); } c.r(tx-tw*.55,ty+s*gap-2,tw*1.1,4,VINE[0]); } } impact(c,tx,ty,GR,t,600,1.3); c.once(600,t,()=>jolt(!c.fromMe,3,12,800)); }; }};
 A[787]={hit:560,total:1250,f:c=>{ const {tx,ty,tw,th}=c, AP=['#3a0808','#c02020','#ff8080','#fff']; return t=>{ L.shot(c,t,60,500,AP,0,40,(x,y)=>{ c.disc(x,y,9,AP[0]); c.disc(x,y,8,AP[1]); c.dot(x-3,y-3,3,AP[3]); c.r(x-1,y-12,2,4,'#3a2408'); leaf(c,x+4,y-12,1.4); }); if(t>560&&t<1150) for(let i=0;i<8;i++){ const q=(t-560)/590; c.disc(tx+Math.cos(i)*q*tw*.5,ty+Math.sin(i*1.3)*q*th*.4+q*q*20,4*(1-q)+1,PWD[2]); } impact(c,tx,ty,AP,t,560,1.5); L.down(c,t,700,tx,ty,tw,th,GR); c.once(560,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[788]={hit:700,total:1400,f:c=>{ const {tx,ty,tw,th}=c, AP=['#3a0808','#c02020','#ff8080','#fff']; return t=>{ if(t>100&&t<720){ const q=t<400?ease(cl((t-100)/300))*.15:.15+ease(cl((t-400)/300))*.85, y=-20+(ty-th*.2+20)*q; c.disc(tx,y,tw*.35,AP[0]); c.disc(tx,y,tw*.33,AP[1]); c.disc(tx-tw*.1,y-tw*.1,tw*.1,AP[3]); c.r(tx-2,y-tw*.4,4,10,'#3a2408'); leaf(c,tx+6,y-tw*.38,2.4); } if(t>700&&t<1100){ const q=(t-700)/400; c.ring(tx,ty+th*.45,tw*(.4+q*.6),AP[2],4,.3); } impact(c,tx,ty,AP,t,700,2); L.down(c,t,800,tx,ty,tw,th,GR); c.once(700,t,()=>{ L.shake(!c.fromMe,10,5,500); c.shake(); }); }; }};
 A[835]={hit:900,total:1800,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1700,.5,'10,24,4'); L.charge(c,t,0,700,fx,fy-fh*.5,fw*.6,GR); L.shot(c,t,650,250,GR,18); if(t>900&&t<1600){ const q=(t-900)/700; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+q*.9)-k*8,GR[k+1],6-k); for(let i=0;i<12;i++) leaf(c,tx+Math.cos(i*.524)*q*tw*1,ty+Math.sin(i*.524)*q*th*.7,2.6-q,GR,i%2); } L.flash(c,t,900,'210,255,190',.3); impact(c,tx,ty,GR,t,900,2.2); c.once(900,t,()=>{ jolt(!c.fromMe,9,8,700); c.shake(); }); c.once(1100,t,()=>jolt(c.fromMe,4,4,300)); }; }};
 A[858]={hit:600,total:1350,self:1,f:c=>{ const {fx,fy,fw,fh}=c, RED=['#3a0808','#e03020','#ff9060','#fff']; return t=>{ if(t<1300) for(let i=0;i<8;i++){ const q=((t/450)+i/8)%1; c.spr('flame',fx+(i-3.5)*fw*.13,fy+fh*.3-q*fh,RED,1.8); } L.up(c,t,500,fx,fy,fw,fh,RED,3); L.down(c,t,800,fx,fy,fw,fh,GR); c.once(600,t,()=>glow(c.fromMe,RED[2],3,500)); }; }};
 A[870]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ for(let k=0;k<6;k++) L.shot(c,t,60+k*60,480,PET,0,10+k*6,(x,y)=>{ c.g.save(); c.g.translate(x+(k-2.5)*4,y); c.g.rotate(t/80); c.spr('flower',0,0,k%2?PET:PWD,2.2); c.g.restore(); }); impact(c,tx,ty,PET,t,600,1.4); L.heal(c,t,800,fx,fy,fw,fh,4); c.once(600,t,()=>jolt(!c.fromMe,5,6,400)); }; }};
 A[902]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c, TEA=['#2a3a08','#7a9a20','#c0e060','#f0ffd0']; return t=>{ L.charge(c,t,0,300,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.5,TEA); for(let k=0;k<12;k++){ const s0=280+k*25, q=cl((t-s0)/320); if(q<=0||q>=1) continue; c.disc(fx+(tx-fx)*q+rr(-4,4),fy+(ty-fy)*q+rr(-4,4),5,TEA[k%2?1:2]); } impact(c,tx,ty,TEA,t,600,1.5); L.heal(c,t,800,fx,c.fy,fw,c.fh,4); c.once(600,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[903]={hit:600,total:1450,f:c=>{ const {tx,ty,tw,th}=c, SY=['#4a2000','#c07020','#f0b060','#fff0d0']; return t=>{ L.shot(c,t,60,500,SY,0,50,(x,y)=>{ c.disc(x,y,9,SY[0]); c.disc(x,y,8,SY[1]); c.dot(x-3,y-3,3,SY[3]); }); if(t>600&&t<1400&&!(t>1250&&fl(t))) for(let i=0;i<6;i++){ const x=tx+(i-2.5)*tw*.16, L2=th*.7*cl((t-600-i*40)/400); c.r(x-3,ty-th*.4,6,L2,SY[1]); c.r(x-1,ty-th*.4,2,L2,SY[2]); c.disc(x,ty-th*.4+L2,4,SY[1]); } impact(c,tx,ty,SY,t,600,1.4); L.down(c,t,800,tx,ty,tw,th,SY); c.once(600,t,()=>jolt(!c.fromMe,5,5,400)); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 种子闪光（谢米·天空形态）：身体聚满阳光与花粉，一口气放出耀眼的绿色闪光冲击波 */
 A[465]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.6,'4,20,4');
   if(t<1900){ const g=cl(t/1600); for(let i=0;i<14;i++){ const a=i*.449, r=fw*1.3*(1-((t/700+i/14)%1)); c.spr(i%2?'flower':'sparkle',fx+Math.cos(a)*r,fy+Math.sin(a)*r*.7,i%2?['#5a1838','#f06090','#ffb0d0','#fff']:SHAY,1.8); } L.orb(c,fx,fy,6+g*18,SHAY); c.ring(fx,fy,fw*(.3+g*.3)+fl(t)*3,SHAY[2],3); }
   if(t>1850&&t<3200){ const q=(t-1850)/1350; for(let k=0;k<3;k++){ const R=fw*.3+((q*1.2+k*.25)%1)*Math.hypot(tx-fx,ty-fy)*.75; c.ring(fx,fy,R,SHAY[k%2?1:2],5-k,.7); } for(let i=0;i<16;i++){ const a=i*.393+q, R=q*Math.hypot(tx-fx,ty-fy)*.8; c.spr('sparkle',fx+Math.cos(a)*R,fy+Math.sin(a)*R*.75,SHAY,2); } }
   if(t>2200&&t<3300) for(let i=0;i<8;i++){ const a=i*.785+t/300; c.spr('flower',tx+Math.cos(a)*tw*.6,ty+Math.sin(a)*th*.45,PET,2.2); }
   L.flash(c,t,2200,'220,255,220',.25); impact(c,tx,ty,SHAY,t,2200,2.2); impact(c,tx,ty,GR,t,2700,1.5);
   c.once(100,t,()=>glow(c.fromMe,SHAY[2],5,1700)); c.once(2200,t,()=>{ jolt(!c.fromMe,8,12,1000); c.shake(); }); c.once(2700,t,()=>c.shake()); }; }};
 /* 棘藤棒（厄诡椪）：挥起长满荆棘的大棒，地面冒出荆棘，一棒狠狠砸下 */
 A[904]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, WD=['#2a1a08','#6a4a20','#a07040','#e0c090']; return t=>{ L.dim(c,t,0,3400,.6,'4,16,6');
   if(t<1800){ const g=ease(cl(t/1400)), x=fx+fw*.3, y=fy-fh*.2, a=-1.2-g*.8, Lg=fh*(.6+g*.5), ex=x+Math.cos(a)*Lg, ey=y+Math.sin(a)*Lg; c.line(x,y,ex,ey,12,WD[0]); c.line(x,y,ex,ey,8,WD[1]); c.line(x,y,ex,ey,3,WD[2]); for(let i=1;i<6;i++){ const px=x+(ex-x)*i/6, py=y+(ey-y)*i/6; c.tri(px-4,py,px+4,py,px+(i%2?8:-8),py-8,OGR[1]); } for(let i=0;i<8;i++){ const q=((t/500)+i/8)%1; leaf(c,fx+(i-3.5)*fw*.15,fy+fh*.4-q*fh*.8,1.8,OGR,i%2); } }
   if(t>1300&&t<3300&&!(t>3150&&fl(t))) spikes(c,tx,ty+th*.55,tw*1.8,th*(.6+cl((t-1300)/600)*.7),cl((t-1300)/300),OGR,9);
   if(t>=1900&&t<2400){ const q=t<2100?ease(cl((t-1900)/200))*.2:.2+ease(cl((t-2100)/200))*.8, y=ty-th*1.5+th*1.4*q; c.line(tx,y-th*.9,tx,y,14,WD[0]); c.line(tx,y-th*.9,tx,y,10,WD[1]); for(let i=0;i<6;i++){ const py=y-th*.9+i*th*.18; c.tri(tx-6,py,tx+6,py,tx+(i%2?12:-12),py-6,OGR[1]); } c.disc(tx,y,14,WD[0]); c.disc(tx,y,11,WD[1]); }
   if(t>2300&&t<3200){ const q=(t-2300)/900; c.ring(tx,ty+th*.45,tw*(.4+q*.9),OGR[2],4,.3); for(let i=0;i<10;i++) leaf(c,tx+Math.cos(i*.63)*q*tw,ty+th*.2+Math.sin(i*.63)*q*th*.5,2.4-q,OGR,i%2); }
   L.flash(c,t,2300,'200,255,200',.4); impact(c,tx,ty,OGR,t,2300,2.3); impact(c,tx,ty,GR,t,2800,1.5);
   c.once(100,t,()=>glow(c.fromMe,OGR[2],5,1700)); c.once(2300,t,()=>{ L.shake(!c.fromMe,12,6,700); jolt(!c.fromMe,8,6,600); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};

 L.reg(A,'草');
})();
/* ===== 第十三阶段 · 草系结束 ===== */
/* ===== 第十三阶段 · 超能力系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒；超能力色 #ff9ae8 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const PS=['#4a0c48','#d03898','#ff9ae8','#ffe4f4'];          /* 超能力：#ff9ae8 */
 const BLU=['#102050','#4070e0','#a0c8ff','#ffffff'];         /* 屏障 / 光墙 */
 const GLD=['#4a3400','#c89a20','#ffe060','#fffbe0'];
 const RB=['#ff8080','#ffd060','#80ff90','#60d0ff','#c080ff'];
 const LAT=['#3a1030','#e05080','#ffb0d0','#ffffff'];         /* 拉帝亚斯：红 */
 const LAO=['#102050','#3060d0','#90c0ff','#ffffff'];         /* 拉帝欧斯：蓝 */
 const MEW=['#2a1040','#8040c0','#d0a0ff','#ffffff'];         /* 超梦 */
 const HOO=['#3a2a00','#c09020','#ffd860','#fff8d0'];         /* 胡帕金环 */
 const VOID=['#08000c','#2a0a3a','#7030a0','#e0b0ff'];
 const NEC=['#1a1a2a','#e0e0f0','#ffffff','#ffffff'];         /* 奈克洛兹玛：白光 */
 const ICE=['#1c4a80','#58a8e0','#a8e8ff','#ffffff'];         /* 急冻鸟（伽勒尔） */
 const A={};
 /* 念力波：一圈圈粉色波纹 */
 const waves=(c,t,t0,x,y,R,P=PS,n=3,dur=600)=>{ for(let k=0;k<n;k++){ const q=cl((t-t0-k*dur/n)/dur); if(q<=0||q>=1) continue; c.ring(x,y,R*q,P[k%2?1:2],3,.8); c.ring(x,y,R*q-3,P[3],1,.8); } };
 /* 被念力抓住：对手身边粉色光晕 + 本体浮起抖动 */
 const grip=(c,t,t0,t1,P=PS)=>{ const {tx,ty,tw,th}=c; if(t<t0||t>t1||(t>t1-150&&fl(t))) return; for(let k=0;k<3;k++){ const q=((t-t0)/500+k/3)%1; c.ring(tx,ty,tw*(.5-q*.25),P[k%2?1:2],2,.85); } for(let i=0;i<6;i++){ const a=t/150+i*1.05; c.dot(tx+Math.cos(a)*tw*.5,ty+Math.sin(a)*th*.4,3,P[3]); } };
 const lift=(c,me,dur=700,h=16)=>{ const im=spEl(me); if(!im||!im.animate) return; try{ im.animate([{transform:'translateY(0)'},{transform:`translateY(${-h}px)`,offset:.35},{transform:`translate(3px,${-h}px)`,offset:.45},{transform:`translate(-3px,${-h}px)`,offset:.55},{transform:`translateY(${-h}px)`,offset:.65},{transform:'translateY(0)'}],{duration:dur,composite:'add'}); }catch(e){} };
 /* 眼睛发光 */
 const eyes=(c,t,t0,t1,x,y,P=PS,s=2)=>{ if(t<t0||t>t1) return; c.spr('eye',x-8,y,P,s); c.spr('eye',x+8,y,P,s); };
 /* 墙：一面半透明的墙 */
 const wall=(c,t,t0,t1,P,label)=>{ const {fx,fy,fw,fh}=c; if(t<t0||t>t1||(t>t1-150&&fl(t))) return; const g=ease(cl((t-t0)/300)), x=fx+(c.fromMe?1:-1)*fw*.6, h=fh*1.3*g, W=fw*.4; c.g.save(); c.g.globalAlpha=.4; c.r(x-W/2,fy+fh*.5-h,W,h,P[2]); c.g.restore(); c.r(x-W/2,fy+fh*.5-h,3,h,P[3]); c.r(x+W/2-3,fy+fh*.5-h,3,h,P[3]); c.r(x-W/2,fy+fh*.5-h,W,3,P[3]); c.r(x-W/2,fy+fh*.5-2,W,2,P[1]); const s=((t-t0)/4)%h; c.line(x-W/2+3,fy+fh*.5-h+s,x+W/2-3,fy+fh*.5-h+s-10,3,'#ffffff'); };
 /* 能力交换：两个光球交叉飞过 */
 const swap=(c,t,t0,P1=PS,P2=BLU)=>{ const {fx,fy,tx,ty}=c; if(t<t0||t>t0+800) return; const q=ease(cl((t-t0)/700)); L.orb(c,fx+(tx-fx)*q,fy+(ty-fy)*q-Math.sin(q*Math.PI)*30,12,P1); L.orb(c,tx+(fx-tx)*q,ty+(fy-ty)*q+Math.sin(q*Math.PI)*30,12,P2); };
 /* 空间：整个画面上的扭曲方格 */
 const space=(c,t,t0,t1,P,warp=1)=>{ const {cw,ch}=c; if(t<t0||t>t1||(t>t1-150&&fl(t))) return; const g=ease(cl((t-t0)/500)); c.g.save(); c.g.globalAlpha=.5*g; for(let i=0;i<=8;i++){ const x=cw*i/8; for(let j=0;j<16;j++){ const y=ch*j/16, o=Math.sin(t/200+j*.6+i)*8*warp; c.dot(x+o,y,2,P[2]); } } for(let j=0;j<=6;j++){ const y=ch*j/6; for(let i=0;i<20;i++){ const x=cw*i/20, o=Math.cos(t/200+i*.6+j)*6*warp; c.dot(x,y+o,2,P[1]); } } c.g.restore(); };
 const self=(id,hit,tot,draw)=>{ A[id]={hit,total:tot,self:1,f:c=>t=>{ draw(c,t); c.once(hit,t,()=>glow(c.fromMe,PS[2],2,500)); }}; };

 /* ===== 攻击招式 ===== */
 A[60]={hit:560,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{ for(let k=0;k<8;k++){ const s0=40+k*45, q=cl((t-s0)/420); if(q<=0||q>=1) continue; const w=Math.sin(q*10+k)*10, x=fx+(tx-fx)*q+nx*w, y=fy+(ty-fy)*q+ny*w; c.ring(x,y,6+(k%3)*2,RB[k%5],2); } if(t>600&&t<1250) for(let i=0;i<3;i++){ const a=t/150+i*2.1; c.spr('star',tx+Math.cos(a)*tw*.35,ty-th*.55+Math.sin(a)*5,GLD,1.5); } impact(c,tx,ty,PS,t,560,1.2); c.once(560,t,()=>jolt(!c.fromMe,4,6,400)); }; }};
 A[93]={hit:500,total:1250,f:c=>{ const {tx,ty,tw}=c; return t=>{ eyes(c,t,0,400,c.fx,c.fy-c.fh*.5); waves(c,t,100,tx,ty,tw*.6); grip(c,t,300,1150); impact(c,tx,ty,PS,t,500,1.1); c.once(300,t,()=>lift(c,!c.fromMe,800,10)); }; }};
 A[94]={hit:700,total:1550,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1450,.45,'30,6,30'); eyes(c,t,0,600,fx,fy-fh*.5,PS,2.5); waves(c,t,0,fx,fy,fw*.42,PS,3,500); grip(c,t,400,1450); L.flash(c,t,700,'255,180,240',.18); impact(c,tx,ty,PS,t,700,1.8); c.once(400,t,()=>lift(c,!c.fromMe,1000,20)); c.once(900,t,()=>c.shake()); }; }};
 A[138]={hit:700,total:1600,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1500,.5,'10,4,30'); for(let i=0;i<3;i++){ const q=((t/600)+i/3)%1; if(t<500) c.spr('z',tx+tw*.3+q*12,ty-th*.6-q*20,PS,2+q); } if(t>300&&t<1300){ const q=cl((t-300)/700); for(let i=0;i<10;i++){ const p=Math.max(0,q-i*.06); L.orb(c,tx+(fx-tx)*p,ty+(fy-ty)*p-Math.sin(p*Math.PI)*30,5-i*.3,PS); } } impact(c,tx,ty,PS,t,700,1.3); L.heal(c,t,1100,fx,fy,c.fw,c.fh,5); c.once(700,t,()=>jolt(!c.fromMe,4,6,400)); }; }};
 A[149]={hit:600,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{ if(t>60&&t<800){ const q=cl((t-60)/500), n=Math.round(40*q); for(let i=0;i<n;i++){ const p=i/40, w=Math.sin(p*18-t/30)*12; c.dot(fx+(tx-fx)*p+nx*w,fy+(ty-fy)*p+ny*w,4,i%2?PS[2]:PS[1]); } } impact(c,tx,ty,PS,t,600,1.3); c.once(600,t,()=>jolt(!c.fromMe,4,8,500)); }; }};
 A[243]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c; return t=>{ if(t<500){ const g=t/500; c.r(fx-fw*.3,fy-fh*.4,fw*.6*g,fh*.8,'rgba(255,200,240,0.4)'); c.line(fx-fw*.3,fy-fh*.4,fx-fw*.3+fw*.6*g,fy+fh*.4,2,PS[3]); } L.beam(c,t,400,1000,fx,fy,tx,ty,PS,14); L.flash(c,t,600,'255,200,240',.25); impact(c,tx,ty,PS,t,600,1.7); c.once(600,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 A[248]={hit:900,total:1700,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1600,.45,'20,4,30'); if(t<700){ L.charge(c,t,0,600,fx,fy-fh*.6,fw*.5,PS); } L.shot(c,t,550,250,PS,0,0,(x,y)=>{ const yy=fy-fh*.6-(t-550)/250*(fy); L.orb(c,fx,yy,10,PS); }); if(t>850&&t<1300){ const q=(t-850)/450, y=-20+(ty+20)*ease(q); L.orb(c,tx,y,14,PS); for(let i=1;i<5;i++) c.disc(tx,y-i*12,10-i*2,PS[1]); } L.flash(c,t,1300,'255,190,240',.2); impact(c,tx,ty,PS,t,1300,2); c.once(1300,t,()=>{ jolt(!c.fromMe,8,6,450); c.shake(); }); }; }};
 A[326]={hit:520,total:1250,f:c=>{ const {tx,ty,tw}=c; return t=>{ eyes(c,t,0,400,c.fx,c.fy-c.fh*.5); if(t>200&&t<900){ const q=(t-200)/700; for(let i=0;i<8;i++){ const a=i*.785+q*3; c.dot(tx+Math.cos(a)*tw*.6*(1-q),ty+Math.sin(a)*tw*.5*(1-q),5,PS[2]); } } impact(c,tx,ty,PS,t,520,1.4); grip(c,t,520,1150); c.once(520,t,()=>{ jolt(!c.fromMe,5,5,380); c.shake(); }); }; }};
 A[354]={hit:900,total:1800,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1700,.55,'20,4,30'); eyes(c,t,0,800,fx,fy-fh*.5,PS,3); L.charge(c,t,0,700,fx,fy-c.fh*.7,fw*.5,PS); L.beam(c,t,650,1600,fx,fy-c.fh*.7,tx,ty,PS,28); if(t>900&&t<1600) for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((t/300+k/3)%1)*.6),PS[2],2); L.flash(c,t,900,'255,180,240',.35); impact(c,tx,ty,PS,t,900,2.2); L.down(c,t,1200,fx,fy,fw,fh,PS); c.once(900,t,()=>{ jolt(!c.fromMe,8,12,800); c.shake(); }); }; }};
 A[427]={hit:480,total:1150,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>150&&t<450){ const g=(t-150)/300; c.spr('sword',tx+tw*.6,ty-th*.6,PS,3+g*2); } if(t>380&&t<850&&!(t>720&&fl(t))) L.slash(c,tx+tw*.6,ty-th*.6,tx-tw*.6,ty+th*.5,cl((t-380)/90),PS,12); impact(c,tx,ty,PS,t,480,1.5); c.once(480,t,()=>{ jolt(!c.fromMe,7,4,380); c.shake(); }); }; }};
 A[428]={hit:560,total:1250,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c; return t=>{ waves(c,t,0,fx,fy-fh*.4,fw*.6,PS,2,300); L.ram(c,t,200,360,PS,15); impact(c,tx,ty,PS,t,560,1.7); c.once(560,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 A[473]={hit:560,total:1300,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{ for(let k=0;k<5;k++) L.shot(c,t,60+k*60,450,PS,0,0,(x,y)=>{ c.g.save(); c.g.translate(x+((k*37)%5-2)*6,y+((k*23)%5-2)*6); c.g.rotate(t/40+k); c.r(-5,-5,10,10,PS[1]); c.r(-3,-3,6,6,PS[2]); c.g.restore(); }); impact(c,tx,ty,PS,t,560,1.5); c.once(560,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[485]={hit:700,total:1500,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1400,.4,'20,4,30'); for(let k=0;k<4;k++){ const q=cl((t-k*120)/800); if(q<=0||q>=1) continue; const R=fw*.3+q*Math.hypot(tx-fx,ty-fy)*.85; c.ring(fx,fy,R,PS[k%2?1:2],5,.75); } impact(c,tx,ty,PS,t,700,1.9); c.once(700,t,()=>{ jolt(!c.fromMe,8,10,700); c.shake(); }); }; }};
 A[500]={hit:500,total:1250,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c; return t=>{ L.up(c,t,0,fx,fy,fw,fh,PS,3); L.shot(c,t,300,250,PS,10); impact(c,tx,ty,PS,t,550,1.4); c.once(550,t,()=>jolt(!c.fromMe,5,5,380)); }; }};
 A[531]={hit:500,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.shot(c,t,60,400,PS,0,20,(x,y)=>c.spr('heart',x,y,['#5a0a28','#f04080','#ff9ac0','#fff'],4)); if(t>460&&t<1150) c.spr('heart',tx,ty,['#5a0a28','#f04080','#ff9ac0','#fff'],5+fl(t)); impact(c,tx,ty,PS,t,500,1.3); c.once(500,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 A[706]={hit:520,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.bite(c,t,150,PS,6); grip(c,t,520,1250); impact(c,tx,ty,PS,t,520,1.5); c.once(520,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 A[797]={hit:600,total:1400,f:c=>{ const {fx,fy,fw,tx,ty,tw,th,cw}=c; return t=>{ L.dim(c,t,0,1300,.4,'20,4,30'); L.field(c,t,0,600,PS); for(let k=0;k<4;k++){ const q=cl((t-150-k*80)/450); if(q<=0||q>=1) continue; c.ring(fx+(tx-fx)*q,fy+(ty-fy)*q,10+q*th*.5,PS[k%2?1:2],4,.8); } impact(c,tx,ty,PS,t,600,1.7); c.once(600,t,()=>{ jolt(!c.fromMe,7,8,600); c.shake(); }); }; }};
 A[832]={hit:560,total:1300,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.charge(c,t,0,350,fx,fy,fw*.5,PS); L.shot(c,t,320,240,PS,0,0,(x,y)=>{ for(let i=0;i<5;i++){ const a=t/60+i*1.26; c.spr('star',x+Math.cos(a)*12,y+Math.sin(a)*12,PS,1.6); } L.orb(c,x,y,8,PS); }); impact(c,tx,ty,PS,t,560,1.5); L.up(c,t,800,fx,fy,fw,c.fh,PS,2); c.once(560,t,()=>jolt(!c.fromMe,6,5,400)); }; }};
 A[917]={hit:600,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.waves(c,t,60,7,60,PS,4); for(let k=0;k<4;k++) L.shot(c,t,80+k*90,450,PS,0,0,(x,y)=>c.spr('note',x+(k-1.5)*6,y-12,PS,2)); impact(c,tx,ty,PS,t,600,1.4); c.once(600,t,()=>jolt(!c.fromMe,5,8,500)); }; }};
 /* 专属（非神兽） */
 A[736]={hit:520,total:1300,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{ waves(c,t,0,fx,fy,fw*.8,PS,2,400); L.shot(c,t,300,220,PS,0,0,(x,y)=>{ L.orb(c,x,y,10,PS); c.spr('sparkle',x,y,PS,2); }); impact(c,tx,ty,PS,t,520,1.5); c.once(520,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[826]={hit:700,total:1450,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1350,.45,'20,4,30'); if(t<900){ for(let i=0;i<5;i++){ const q=((t/300)+i/5)%1; c.spr('note',fx+(i-2)*10,fy-fh*.6-q*24,PS,2); } } waves(c,t,300,tx,ty,tw*.8,PS,3,500); impact(c,tx,ty,PS,t,700,1.6); L.down(c,t,900,tx,ty,tw,th,PS); c.once(700,t,()=>{ jolt(!c.fromMe,5,8,600); c.shake(); }); }; }};
 A[828]={hit:600,total:1430,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c; return t=>{ if(t<600) wall(c,t,0,600,BLU); L.ram(c,t,350,250,BLU,16); impact(c,tx,ty,BLU,t,600,1.7); c.once(600,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 A[840]={hit:600,total:1430,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c; return t=>{ for(let s=-1;s<=1;s+=2) if(t<700){ const g=ease(cl(t/400)); for(let j=0;j<5;j++){ const a=-Math.PI/2+s*(.4+j*.25)*g; c.line(fx,fy-fh*.1,fx+s*Math.abs(Math.cos(a))*fw*.7,fy-fh*.1+Math.sin(a)*fw*.7,4,PS[j%2?1:2]); } } L.shot(c,t,500,250,PS,0,0,(x,y)=>{ L.orb(c,x,y,9,PS); for(let s=-1;s<=1;s+=2) c.spr('wingL',x+s*12,y,PS,2,s>0); }); impact(c,tx,ty,PS,t,750,1.6); c.once(750,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[855]={hit:600,total:1430,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c, GL=['#2a1040','#8060e0','#d0c0ff','#ffffff']; return t=>{ L.dim(c,t,0,1350,.45,'10,4,30'); L.charge(c,t,0,350,fx,fy-fh*.4,fw*.5,GL); for(let k=0;k<6;k++){ const s0=300+k*40; L.shot(c,t,s0,280,GL,0,0,(x,y)=>{ c.g.save(); c.g.translate(x+((k*37)%5-2)*8,y+((k*23)%5-2)*8); c.g.rotate(.8); c.r(-4,-8,8,16,GL[1]); c.r(-2,-6,4,12,GL[2]); c.g.restore(); }); } impact(c,tx,ty,GL,t,600,1.7); L.up(c,t,800,fx,fy,fw,fh,GL,2); c.once(600,t,()=>{ jolt(!c.fromMe,6,6,450); c.shake(); }); }; }};
 A[875]={hit:520,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1150,.35,'20,4,30'); if(t>150&&t<450){ const g=(t-150)/300; c.spr('sword',tx+tw*.6,ty-th*.6,PS,3+g*2.5); } for(let k=0;k<2;k++){ const s0=400+k*150; if(t>s0&&t<s0+400&&!(t>s0+300&&fl(t))) L.slash(c,tx+(k?-1:1)*tw*.6,ty-th*.6,tx-(k?-1:1)*tw*.6,ty+th*.5,cl((t-s0)/90),PS,13); } impact(c,tx,ty,PS,t,520,1.7); c.once(520,t,()=>{ jolt(!c.fromMe,8,5,420); c.shake(); }); }; }};
 A[888]={hit:500,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c; return t=>{ for(let k=0;k<2;k++){ const s0=150+k*400; L.beam(c,t,s0,s0+350,fx+(k?6:-6),fy-fh*.3,tx+(k?6:-6),ty,PS,10); impact(c,tx,ty,PS,t,s0+250,1.1+k*.3); c.once(s0+250,t,()=>jolt(!c.fromMe,4+k*2,3,240)); } }; }};

 /* ===== 变化招式 ===== */
 A[95]={hit:700,total:1450,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ eyes(c,t,0,800,fx,fy-fh*.5,PS,2.5); L.waves(c,t,100,5,90,PS,3); if(t>700&&t<1400) for(let i=0;i<3;i++){ const q=((t-700)/600+i/3)%1; c.spr('z',tx+tw*.3+q*12,ty-th*.6-q*20,PS,2+q); } c.once(700,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 self(96,600,1300,(c,t)=>{ const {fx,fy,fw,fh}=c; waves(c,t,0,fx,fy,fw*.7,PS,3,500); L.up(c,t,500,fx,fy,fw,fh,PS); });
 self(97,500,1200,(c,t)=>{ const {fx,fy,fw,fh}=c; if(t<1000) for(let i=0;i<5;i++){ const y=fy-fh*.4+i*fh*.2, x=fx-(c.fromMe?1:-1)*(fw*.4+((t/2+i*20)%50)); c.line(x,y,x-(c.fromMe?1:-1)*24,y,3,PS[i%2?1:2]); } L.up(c,t,500,fx,fy,fw,fh,PS,2); });
 self(100,500,1200,(c,t)=>{ const {fx,fy,fw,fh}=c; if(t<900){ const q=t/900; for(let k=0;k<3;k++) c.ring(fx,fy,fw*(.6-q*.5)+k*6,PS[k%2?1:2],2); } });
 self(112,500,1300,(c,t)=>{ wall(c,t,50,1250,BLU); });
 self(113,500,1300,(c,t)=>{ wall(c,t,50,1250,GLD); });
 self(115,500,1300,(c,t)=>{ wall(c,t,50,1250,BLU); const {fx,fy,fw,fh}=c; if(t>200&&t<1250){ const x=fx+(c.fromMe?1:-1)*fw*.55; for(let i=0;i<3;i++) c.line(x-fw*.06,fy-fh*.3+i*fh*.3,x+fw*.06,fy-fh*.4+i*fh*.3,2,'#ffffff'); } });
 self(133,600,1300,(c,t)=>{ const {fx,fy,fw,fh}=c; if(t<1200) for(let i=0;i<6;i++){ const q=((t/500)+i/6)%1; c.dot(fx+Math.cos(i*1.05+t/200)*fw*.4,fy-fh*.5-q*20,3,PS[2]); } c.spr('excl',fx,fy-fh*.8,PS,t<600?3:2); L.up(c,t,600,fx,fy,fw,fh,PS); });
 A[134]={hit:600,total:1300,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ if(t<900){ const b=cl(t/600); c.line(fx+8,fy-fh*.6,fx+8,fy-fh*.6-14,3,'#c0c0c8'); c.line(fx+8,fy-fh*.6-14,fx+8+b*8,fy-fh*.6-22+b*2,3,'#c0c0c8'); c.disc(fx+8+b*8,fy-fh*.6-24,3,'#e0e0e8'); } L.down(c,t,600,tx,ty,tw,th,PS); c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 self(156,700,1600,(c,t)=>{ const {fx,fy,fw,fh}=c; for(let i=0;i<3;i++){ const q=((t/600)+i/3)%1; if(t<1500) c.spr('z',fx+fw*.3+q*12,fy-fh*.6-q*20,PS,2+q); } L.heal(c,t,700,fx,fy,fw,fh); });
 A[271]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,GLD,PS); c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 A[272]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,PS,PS); c.once(600,t,()=>glow(c.fromMe,PS[2],2,400)); }; }};
 self(277,500,1300,(c,t)=>{ L.dome(c,t,50,1250,c.fx,c.fy,c.fw*.55,PS); });
 A[285]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,PS,MEW); c.once(600,t,()=>{ glow(c.fromMe,PS[2],2,400); glow(!c.fromMe,PS[2],2,400); }); }; }};
 A[286]={hit:600,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>200&&t<1300&&!(t>1150&&fl(t))){ const g=ease(cl((t-200)/250)); c.r(tx-tw*.45*g,ty-6,tw*.9*g,12,PS[0]); c.r(tx-tw*.45*g+2,ty-4,tw*.9*g-4,8,PS[1]); c.r(tx-tw*.45*g+2,ty-4,tw*.9*g-4,2,PS[2]); } c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 self(322,700,1500,(c,t)=>{ const {fx,fy,fw,fh}=c; L.dim(c,t,0,1400,.45,'6,4,24'); for(let i=0;i<14;i++){ const a=i*.449, r=fw*1.1*(1-((t/700+i/14)%1)); c.spr('star',fx+Math.cos(a)*r,fy+Math.sin(a)*r*.7,i%2?GLD:PS,1.5); } L.up(c,t,700,fx,fy,fw,fh,PS,4); });
 self(347,600,1400,(c,t)=>{ const {fx,fy,fw,fh}=c; L.dim(c,t,0,1300,.35,'10,4,30'); if(t<1300) for(let k=0;k<3;k++){ const q=((t/700)+k/3)%1; c.ring(fx,fy-fh*.5,8+q*fw*.6,PS[k%2?1:2],2,.7); } L.up(c,t,600,fx,fy,fw,fh,PS,4); });
 self(356,700,1500,(c,t)=>{ const {cw,ch}=c; L.dim(c,t,0,1400,.4,'10,4,20'); if(t<1450) for(let i=0;i<10;i++){ const x=cw*((i*37)%10)/10+10, q=((t/500)+i/10)%1; c.line(x,q*ch,x,q*ch+20,2,PS[2]); c.tri(x-4,q*ch+20,x+4,q*ch+20,x,q*ch+28,PS[2]); } });
 A[357]={hit:600,total:1300,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ eyes(c,t,0,900,fx,fy-fh*.5,PS,3); if(t>400&&t<1250){ const g=ease(cl((t-400)/250)); c.ring(tx,ty,tw*.55*g,PS[2],2); c.line(tx-tw*.55*g,ty,tx+tw*.55*g,ty,1,PS[2]); c.line(tx,ty-th*.55*g,tx,ty+th*.55*g,1,PS[2]); } c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 A[361]={hit:900,total:1700,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ L.dim(c,t,0,1600,.45,'20,4,30'); if(t<1200){ for(let i=0;i<10;i++){ const q=((t/500)+i/10)%1; c.spr('sparkle',fx+Math.cos(i*1.7)*fw*.4,fy+fh*.3-q*fh*1.4,PS,1.8); } } c.once(200,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{opacity:1},{opacity:.1,offset:.7},{opacity:1}],{duration:1400}); }catch(e){} }); L.heal(c,t,900,fx,fy,fw,fh); }; }};
 A[375]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,['#3a0a00','#e04010','#ffa060','#fff'],PS); c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 A[377]={hit:600,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>200&&t<1250&&!(t>1100&&fl(t))){ c.spr('plus',tx,ty-th*.3,['#1a5a1a','#60d060','#c0ffc0','#fff'],4); c.line(tx-14,ty-th*.3-14,tx+14,ty-th*.3+14,3,'#e02020'); } c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 self(379,600,1300,(c,t)=>{ const {fx,fy,fw,fh}=c; if(t<1100){ const q=ease(cl(t/800)); L.orb(c,fx+Math.cos(q*Math.PI)*fw*.4,fy-fh*.3,7,['#3a0a00','#e04010','#ffa060','#fff']); L.orb(c,fx-Math.cos(q*Math.PI)*fw*.4,fy-fh*.3,7,BLU); } });
 A[384]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,['#3a0a00','#e04010','#ffa060','#fff'],['#3a0a00','#e04010','#ffa060','#fff']); c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 A[385]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,BLU,BLU); c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 A[391]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,PS,GLD); c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 A[470]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,BLU,BLU); c.once(600,t,()=>{ glow(c.fromMe,BLU[2],2,400); glow(!c.fromMe,BLU[2],2,400); }); }; }};
 A[471]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,['#3a0a00','#e04010','#ffa060','#fff'],['#3a0a00','#e04010','#ffa060','#fff']); c.once(600,t,()=>{ glow(c.fromMe,PS[2],2,400); glow(!c.fromMe,PS[2],2,400); }); }; }};
 A[683]={hit:600,total:1300,f:c=>{ return t=>{ swap(c,t,100,['#5a4300','#e0b000','#ffe840','#fff'],['#5a4300','#e0b000','#ffe840','#fff']); c.once(600,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 self(433,700,1600,(c,t)=>{ L.dim(c,t,0,1500,.35,'20,4,30'); space(c,t,0,1550,PS,1.5); });
 self(472,700,1600,(c,t)=>{ L.dim(c,t,0,1500,.35,'10,10,40'); space(c,t,0,1550,BLU,1.5); });
 self(478,700,1600,(c,t)=>{ L.dim(c,t,0,1500,.35,'30,20,0'); space(c,t,0,1550,GLD,1.5); });
 self(461,900,1700,(c,t)=>{ const {fx,fy,fw,fh}=c; L.dim(c,t,0,1600,.5,'6,4,24'); if(t<1500){ const g=cl(t/500); c.disc(fx,fy-fh*1.1,12*g,PS[2]); c.disc(fx+5,fy-fh*1.1-3,10*g,'#1a1030'); for(let i=0;i<8;i++){ const a=t/200+i*.785; c.spr('sparkle',fx+Math.cos(a)*fw*.5,fy+Math.sin(a)*fh*.35,PS,1.6); } } });
 self(849,900,1700,(c,t)=>{ const {fx,fy,fw,fh}=c; L.dim(c,t,0,1600,.5,'6,4,24'); if(t<1500){ const g=cl(t/500); c.disc(fx,fy-fh*1.1,12*g,PS[2]); c.disc(fx+5,fy-fh*1.1-3,10*g,'#1a1030'); } L.heal(c,t,700,fx,fy,fw,fh); });
 A[477]={hit:600,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ eyes(c,t,0,700,c.fx,c.fy-c.fh*.5); grip(c,t,200,1300); c.once(300,t,()=>lift(c,!c.fromMe,1000,24)); }; }};
 self(502,600,1300,(c,t)=>{ const {fx,fy,tx,ty}=c; if(t<1000){ const q=ease(cl(t/700)); L.orb(c,fx+(tx-fx)*q,fy+(ty-fy)*q,8,PS); L.orb(c,tx+(fx-tx)*q,ty+(fy-ty)*q,8,BLU); } });
 A[505]={hit:700,total:1500,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ waves(c,t,100,tx,ty,tw*.7,PS,3,600); L.heal(c,t,700,tx,ty,tw,th); c.once(700,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 self(678,700,1500,(c,t)=>{ L.field(c,t,100,1450,PS); });
 self(689,600,1300,(c,t)=>{ const {fx,fy,fh}=c; c.spr('excl',fx,fy-fh*.8,PS,t<600?3.5:2.5); L.waves(c,t,100,4,100,PS,3); });
 A[750]={hit:700,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ for(let i=0;i<30;i++){ const s0=(i*37)%400, q=cl((t-100-s0)/600); if(q<=0||q>=1) continue; c.disc(tx+((i*53)%20/10-1)*tw*.55+Math.sin(q*8+i)*4,ty-th*.8+q*th*1.2,3,fl(t+i*30)?PS[2]:PS[1]); } c.once(700,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 self(850,700,1500,(c,t)=>{ const {fx,fy,fw,fh}=c; L.dim(c,t,0,1400,.35,'20,4,30'); for(let i=0;i<6;i++){ const a=t/250+i*1.05; c.spr('sword',fx+Math.cos(a)*fw*.5,fy+Math.sin(a)*fh*.3,PS,2); } L.up(c,t,600,fx,fy,fw,fh,PS,3); });

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 洁净光芒（拉帝欧斯）：聚出纯白的光，射出一道洁净的光线 */
 A[295]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,3400,.6,'4,10,40');
   L.charge(c,t,0,1800,fx+c.ux*fw*.08,fy-fh*.3,fw*.8,LAO); if(t<1800) for(let i=0;i<8;i++){ const a=t/150+i*.785; c.spr('sparkle',fx+Math.cos(a)*fw*.6,fy+Math.sin(a)*fh*.4,LAO,1.6); }
   L.beam(c,t,1700,3200,fx+c.ux*fw*.08,fy-fh*.3,tx,ty,LAO,22); if(t>2000&&t<3200) for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((t/300+k/3)%1)*.4),LAO[2],2);
   L.flash(c,t,2200,'210,230,255',.2); impact(c,tx,ty,LAO,t,2200,2.1); impact(c,tx,ty,PS,t,2800,1.4);
   c.once(100,t,()=>glow(c.fromMe,LAO[2],5,1600)); c.once(2200,t,()=>{ jolt(!c.fromMe,7,14,1000); c.shake(); }); }; }};
 /* 薄雾球（拉帝亚斯）：羽毛一样的白雾聚成光球，飘过去包住对手 */
 A[296]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,3400,.55,'30,6,20');
   if(t<1800){ const g=cl(t/1500); for(let i=0;i<12;i++){ const a=i*.524, r=fw*1.1*(1-((t/700+i/12)%1)); c.spr('feather',fx+Math.cos(a)*r,fy-fh*.3+Math.sin(a)*r*.6,LAT,1.8); } L.orb(c,fx,fy-fh*.3,6+g*16,LAT); }
   L.shot(c,t,1800,500,LAT,0,40,(x,y)=>{ L.orb(c,x,y,20,LAT); c.g.save(); c.g.globalAlpha=.5; c.disc(x,y,28,LAT[2]); c.g.restore(); });
   if(t>2300&&t<3300){ const q=(t-2300)/1000; c.g.save(); c.g.globalAlpha=.55*(1-q*.6); for(let i=0;i<10;i++){ const a=i*.63; c.disc(tx+Math.cos(a)*q*tw*.7,ty+Math.sin(a)*q*th*.5,14-q*6,LAT[2]); } c.g.restore(); }
   L.flash(c,t,2300,'255,200,230',.35); impact(c,tx,ty,LAT,t,2300,2.1); L.down(c,t,2600,tx,ty,tw,th,PS);
   c.once(100,t,()=>glow(c.fromMe,LAT[2],5,1600)); c.once(2300,t,()=>{ jolt(!c.fromMe,8,10,900); c.shake(); }); }; }};
 /* 精神击破（超梦）：浮起一颗巨大的精神能量球，压缩后砸向对手 */
 A[540]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,3400,.65,'10,4,24'); eyes(c,t,0,1900,fx,fy-fh*.5,MEW,3);
   if(t<2000){ const g=cl(t/1300), sq=t>1500?1-cl((t-1500)/400)*.4:1, x=fx, y=fy-fh*1.1; for(let i=0;i<12;i++){ const a=i*.524, r=fw*1.2*(1-((t/600+i/12)%1)); c.dot(x+Math.cos(a)*r,y+Math.sin(a)*r*.7,4,MEW[2]); } L.orb(c,x,y,(6+g*24)*sq,MEW); c.ring(x,y,(10+g*28)*sq+fl(t)*3,PS[2],2); }
   L.shot(c,t,1950,350,MEW,0,40,(x,y)=>{ L.orb(c,x,y,18,MEW); c.ring(x,y,24,PS[2],2); });
   if(t>2300&&t<3300){ const q=(t-2300)/1000; for(let k=0;k<4;k++) c.ring(tx,ty,tw*(.2+((q+k*.25)%1)*.5),k%2?MEW[2]:PS[2],4,.85); }
   L.flash(c,t,2300,'220,190,255',.4); impact(c,tx,ty,MEW,t,2300,2.3); impact(c,tx,ty,PS,t,2800,1.5);
   c.once(100,t,()=>glow(c.fromMe,MEW[2],5,1800)); c.once(2300,t,()=>{ jolt(!c.fromMe,10,12,1000); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};
 /* 异次元洞（胡帕·惩戒）：对手身后打开金色圆环，从异次元里伸出来偷袭 */
 A[593]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,3400,.6,'10,0,20');
   if(t<1300){ const g=cl(t/1000); for(let i=0;i<3;i++){ const a=t/300+i*2.1; c.ring(fx+Math.cos(a)*fw*.5,fy-fh*.6+Math.sin(a)*8,10*g,HOO[2],3); } }
   if(t>1000&&t<3300&&!(t>3150&&fl(t))){ const g=ease(cl((t-1000)/400)), rx=tx+tw*.5, ry=ty-th*.2; c.ring(rx,ry,th*.6*g,HOO[0],8,1); c.ring(rx,ry,th*.6*g,HOO[2],4,1); c.g.save(); c.g.globalAlpha=.9; c.disc(rx,ry,th*.5*g,VOID[0]); c.g.restore(); for(let i=0;i<6;i++){ const a=t/200+i*1.05; c.dot(rx+Math.cos(a)*th*.4*g,ry+Math.sin(a)*th*.4*g,3,VOID[3]); }
     if(t>1900&&t<2400){ const q=ease(cl((t-1900)/250))*(t>2300?(2400-t)/100:1); c.line(rx,ry,rx+(tx-rx)*q,ry+(ty-ry)*q,12,VOID[1]); c.spr('fist',rx+(tx-rx)*q,ry+(ty-ry)*q,VOID,4.5,true); } }
   L.flash(c,t,2200,'230,190,255',.2); impact(c,tx,ty,VOID,t,2200,2.1); burst(c,tx,ty,HOO,'star',t,2250,10,1.4);
   c.once(100,t,()=>glow(c.fromMe,HOO[2],5,1200)); c.once(2200,t,()=>{ jolt(!c.fromMe,9,8,800); c.shake(); }); }; }};
 /* 棱镜镭射（奈克洛兹玛）：身体的棱镜折射出七彩的光，汇成一道巨大的镭射 */
 A[711]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,3400,.7,'4,4,14');
   if(t<1800){ const g=cl(t/1400); for(let i=0;i<5;i++){ const a=-Math.PI/2+(i-2)*.35; c.line(fx,fy-fh*.3,fx+Math.cos(a)*fw*1.2*g,fy-fh*.3+Math.sin(a)*fh*1.2*g,4,RB[i]); } c.tri(fx-12,fy-fh*.1,fx+12,fy-fh*.1,fx,fy-fh*.6,NEC[1]); L.orb(c,fx,fy-fh*.3,4+g*10,NEC); }
   if(t>=1700&&t<3200){ const q=cl((t-1700)/250), w=t>3000?(3200-t)/200:1; for(let i=0;i<5;i++){ const o=(i-2)*5*w, nx=c.nx, ny=c.ny; c.line(fx+nx*o,fy-fh*.3+ny*o,fx+(tx-fx)*q+nx*o,fy-fh*.3+(ty-fy+fh*.3)*q+ny*o,Math.max(1,5*w),RB[(i+(t/80|0))%5]); } c.line(fx,fy-fh*.3,fx+(tx-fx)*q,fy-fh*.3+(ty-fy+fh*.3)*q,Math.max(1,6*w),'#ffffff'); }
   L.flash(c,t,2200,'255,255,255',.22); impact(c,tx,ty,NEC,t,2200,2.3); impact(c,tx,ty,PS,t,2800,1.5);
   c.once(100,t,()=>glow(c.fromMe,NEC[2],5,1600)); c.once(2200,t,()=>{ jolt(!c.fromMe,8,16,1100); c.shake(); }); c.once(3100,t,()=>jolt(c.fromMe,3,4,300)); }; }};
 /* 光子喷涌（奈克洛兹玛）：在对手头上聚起一个光柱，从上方轰下来 */
 A[722]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw}=c; return t=>{ L.dim(c,t,0,3400,.7,'4,4,14');
   if(t<1500){ const g=cl(t/1200); L.orb(c,fx,fy-fh*.3,4+g*12,NEC); for(let i=0;i<12;i++){ const a=i*.524+t/200; c.dot(fx+Math.cos(a)*fw*.6,fy+Math.sin(a)*fh*.4,3,NEC[2]); } }
   if(t>1200&&t<2300){ const q=ease(cl((t-1200)/700)); L.orb(c,tx,16,4+q*18,NEC); for(let i=0;i<10;i++){ const a=i*.63+t/100; c.dot(tx+Math.cos(a)*(30-q*10),16+Math.sin(a)*(30-q*10),3,GLD[2]); } }
   if(t>=2200&&t<3200){ const w=tw*.6*cl((t-2200)/100)*(t>3000?(3200-t)/200:1); c.g.save(); c.g.globalAlpha=.55; c.r(tx-w/2,0,w,ty+th*.5,NEC[1]); c.g.globalAlpha=.8; c.r(tx-w/5,0,w*.4,ty+th*.5,'#ffffff'); c.g.restore(); c.g.save(); for(let i=0;i<10;i++){ const yy=((t/2+i*30)%(ty+th*.5)); c.dot(tx+(i%2?1:-1)*w*.45,yy,3,GLD[2]); } c.g.restore(); }
   L.flash(c,t,2300,'255,255,240',.22); impact(c,tx,ty,NEC,t,2300,2.3); impact(c,tx,ty,GLD,t,2800,1.5);
   c.once(100,t,()=>glow(c.fromMe,NEC[2],5,1600)); c.once(2300,t,()=>{ L.shake(!c.fromMe,12,8,800); c.shake(); }); }; }};
 /* 冰冷视线（伽勒尔急冻鸟）：眼睛射出冰冷的精神光线 */
 A[821]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,3400,.65,'10,6,30');
   eyes(c,t,0,3300,fx,fy-fh*.5,['#2a1040','#8040c0','#e0a0ff','#ffffff'],2.5+(t>1500&&t<2200?fl(t):0));
   if(t<1800) for(let i=0;i<10;i++){ const a=i*.63+t/250; c.spr('feather',fx+Math.cos(a)*fw*.6,fy+Math.sin(a)*fh*.4,MEW,1.6); }
   for(let s=-1;s<=1;s+=2) L.beam(c,t,1700,3100,fx+s*8,fy-fh*.5,tx,ty,MEW,10);
   if(t>2200&&t<3200){ for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((t/300+k/3)%1)*.4),MEW[2],2); }
   L.flash(c,t,2200,'220,190,255',.2); impact(c,tx,ty,MEW,t,2200,2.1); impact(c,tx,ty,PS,t,2800,1.4);
   c.once(100,t,()=>glow(c.fromMe,MEW[2],5,1600)); c.once(2200,t,()=>{ jolt(!c.fromMe,6,14,1000); c.shake(); }); }; }};

 L.reg(A,'超能力');
})();
/* ===== 第十三阶段 · 超能力系结束 ===== */
/* ===== 第十三阶段 · 一般系（Kris 2026-11-05）：194 招按动作分类画，代表招式单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const NM=PAL.一般;                                           /* 描边 / 灰 / 浅灰 / 白 */
 const WH=['#5a5a68','#d0d4e0','#f4f6fa','#ffffff'];
 const GLD=['#4a3400','#c89a20','#ffe060','#fffbe0'];
 const RED=['#3a0808','#d03030','#ff8080','#ffffff'];
 const PNK=['#5a1838','#f06090','#ffb0d0','#fff0f8'];
 const SKY=['#203e78','#6898e0','#c0dcff','#ffffff'];
 const HLG=['#1a5a1a','#60d060','#c0ffc0','#ffffff'];
 const RB=['#ff8080','#ffd060','#80ff90','#60d0ff','#c080ff'];
 Object.assign(SPR,{
  hand:['..kk.kk..','.kbbkbbk.','.kbbkbbkk','kkbbbbbbk','kbbbbbbbk','kbbbbbbak','.kbbbbak.','..kaaak..','...kkk...'],
  hornN:['k.......','kbk.....','kabbk...','kaabbbk.','kaabbbbk','kaabbk..','kaak....','kk......'],
  egg:['..kkk..','.kwbbk.','kwbbbak','kbbbbak','kbbbaak','.kbaak.','..kkk..'],
  milk:['.kkk.','.kwk.','kwbbk','kbbbk','kbbak','kbbak','.kkk.']
 });
 const A={};
 const hit=(c,t,s0,P=NM,big=1)=>{ impact(c,c.tx+rr(-6,6),c.ty+rr(-6,6),P,t,s0,big); c.once(s0,t,()=>{ jolt(!c.fromMe,3+big*3,3,200+big*100); if(big>=1.4) c.shake(); }); };
 const claw=(c,t,t0,P=NM,w=7,d=1)=>{ const {tx,ty,tw,th}=c; if(t<t0||t>t0+400||(t>t0+300&&fl(t))) return; for(let j=-1;j<=1;j++) L.slash(c,tx+d*tw*.4+j*10,ty-th*.45,tx-d*tw*.3+j*10,ty+th*.45,cl((t-t0)/90),P,w); };
 const slash1=(c,t,t0,P=NM,w=10,d=1)=>{ const {tx,ty,tw,th}=c; if(t<t0||t>t0+400||(t>t0+300&&fl(t))) return; L.slash(c,tx+d*tw*.55,ty-th*.55,tx-d*tw*.55,ty+th*.5,cl((t-t0)/90),P,w); };
 const wrapT=(c,t,t0,t1,P=NM,n=4)=>{ const {tx,ty,tw,th}=c; if(t<t0||t>t1||(t>t1-150&&fl(t))) return; const g=ease(cl((t-t0)/300)); for(let j=0;j<n;j++){ const y=ty-th*.35+j*th*.7/(n-1), r=tw*(.65-g*.15); c.ring(tx,y,r,P[0],5,.3); c.ring(tx,y,r,P[1],3,.3); } };
 const notes=(c,t,t0,n,P=NM,sym='note')=>{ for(let k=0;k<n;k++) L.shot(c,t,t0+k*80,480,P,0,0,(x,y)=>c.spr(sym,x+((k*37)%5-2)*6,y-12+Math.sin(t/80+k)*6,P,2.2)); };
 const zzz=(c,t,t0,t1,x,y,P=NM)=>{ if(t<t0||t>t1) return; for(let i=0;i<3;i++){ const q=((t-t0)/600+i/3)%1; c.spr('z',x+q*12,y-q*20,P,2+q); } };
 const conf=(c,t,t0,t1)=>{ const {tx,ty,tw,th}=c; if(t<t0||t>t1) return; for(let i=0;i<3;i++){ const a=t/150+i*2.1; c.spr('star',tx+Math.cos(a)*tw*.35,ty-th*.55+Math.sin(a)*5,GLD,1.6); } };
 const hearts=(c,t,t0,t1,x,y,w)=>{ if(t<t0||t>t1) return; for(let i=0;i<4;i++){ const q=((t-t0)/600+i/4)%1; c.spr('heart',x+(i-1.5)*w*.25,y-q*30,PNK,2); } };
 const eyesG=(c,t,t0,t1,P=RED)=>{ const {fx,fy,fh}=c; if(t<t0||t>t1) return; c.spr('eye',fx-8,fy-fh*.5,P,2.4); c.spr('eye',fx+8,fy-fh*.5,P,2.4); };
 const boom=(c,t,t0,x,y,R,P=GLD,n=3)=>{ const q=(t-t0)/700; if(q<0||q>1) return; for(let k=0;k<n;k++) c.ring(x,y,R*(.15+q*(1-k*.2)),[P[1],P[2],RED[1]][k%3],7-k*2); for(let i=0;i<12;i++){ const a=i*.524; c.spr('flame',x+Math.cos(a)*R*q,y+Math.sin(a)*R*q*.8,PAL.火,2.6-q*1.6); } };

 /* ---------- 模板：按动作分类 ---------- */
 const T={
  punch:(n=1,P=NM,sc=4.5)=>({hit:420,total:600+n*260,f:c=>t=>{ for(let k=0;k<n;k++){ const s0=100+k*240; L.hit(c,t,s0,220,'fist',P,sc); hit(c,t,s0+220,P,k===n-1?1.3:.8); } }}),
  kick:(n=1,P=NM,sc=4.5)=>({hit:420,total:600+n*260,f:c=>t=>{ for(let k=0;k<n;k++){ const s0=100+k*240; L.hit(c,t,s0,220,'foot',P,sc); hit(c,t,s0+220,P,k===n-1?1.4:.8); } }}),
  slap:(n=1,P=NM)=>({hit:380,total:600+n*240,f:c=>t=>{ const {tx,ty,tw,th}=c; for(let k=0;k<n;k++){ const s0=150+k*220, d=k%2?1:-1; if(t>s0&&t<s0+200){ const q=ease(cl((t-s0)/120)); c.spr('hand',tx+d*tw*(.6-q*.35),ty-th*.1,P,3.5,d>0); } hit(c,t,s0+120,P,k===n-1?1.2:.7); } }}),
  claw:(n=1,P=NM)=>({hit:420,total:700+n*200,f:c=>t=>{ for(let k=0;k<n;k++){ const s0=300+k*180; claw(c,t,s0,P,7,k%2?-1:1); hit(c,t,s0+90,P,k===n-1?1.2:.7); } }}),
  slash:(n=1,P=NM,w=11)=>({hit:440,total:700+n*200,f:c=>t=>{ for(let k=0;k<n;k++){ const s0=320+k*180; slash1(c,t,s0,P,w,k%2?-1:1); hit(c,t,s0+90,P,k===n-1?1.4:.8); } }}),
  bite:(P=NM,sc=5.5)=>({hit:520,total:1200,f:c=>t=>{ L.bite(c,t,150,P,sc); hit(c,t,520,P,1.4); }}),
  ram:(r=14,P=NM,big=1.5,lunge=0)=>({hit:520,total:1200,f:c=>t=>{ L.ram(c,t,150,370,P,r); hit(c,t,520,P,big); if(lunge) c.once(100,t,()=>L.lunge(c,.75,650)); }}),
  horn:(P=NM,n=1)=>({hit:460,total:700+n*300,f:c=>t=>{ const {fx,fy,tx,ty,ux}=c; for(let k=0;k<n;k++){ const s0=100+k*300; if(t>s0&&t<s0+380){ const q=ease(cl((t-s0)/280)); c.spr('hornN',fx+(tx-fx)*q-ux*16,fy+(ty-fy)*q-c.uy*16,P,5,ux<0); } hit(c,t,s0+280,P,1.2); } }}),
  wrap:(P=NM,n=4)=>({hit:520,total:1350,f:c=>t=>{ wrapT(c,t,300,1300,P,n); hit(c,t,520,P,.9); c.once(520,t,()=>jolt(!c.fromMe,3,10,700)); }}),
  multi:(n=5,P=NM,spr='fist')=>({hit:300,total:300+n*190,f:c=>t=>{ const {tx,ty,tw,th}=c; for(let k=0;k<n;k++){ const s0=80+k*170, d=k%2?1:-1; if(t>s0&&t<s0+150) c.spr(spr,tx+d*tw*.3,ty-th*.2+((k*37)%5-2)*th*.1,P,3.5,d>0); hit(c,t,s0+80,P,.6); } }}),
  beam:(P=NM,W=16,big=1.6)=>({hit:700,total:1500,f:c=>t=>{ const {fx,fy,fw}=c; L.dim(c,t,0,1400,.4); L.charge(c,t,0,450,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.6,P); L.beam(c,t,400,1300,fx+c.ux*fw*.08,fy+c.uy*fw*.08,c.tx,c.ty,P,W); hit(c,t,700,P,big); }}),
  shot:(P=NM,r=10,arc=20)=>({hit:520,total:1200,f:c=>t=>{ L.shot(c,t,60,460,P,r,arc); hit(c,t,520,P,1.2); }}),
  sound:(P=NM,n=5,sym='note',dmg=1)=>({hit:600,total:1350,f:c=>t=>{ L.waves(c,t,60,n,70,P,3); notes(c,t,80,4,P,sym); if(dmg) hit(c,t,600,P,dmg); else c.once(600,t,()=>jolt(!c.fromMe,3,8,500)); }}),
  up:(P=NM,n=3,extra)=>({hit:600,total:1350,self:1,f:c=>t=>{ const {fx,fy,fw,fh}=c; if(extra) extra(c,t); L.up(c,t,400,fx,fy,fw,fh,P,n); c.once(600,t,()=>glow(c.fromMe,P[2],2,500)); }}),
  down:(P=NM,extra)=>({hit:600,total:1300,f:c=>t=>{ const {tx,ty,tw,th}=c; if(extra) extra(c,t); L.down(c,t,500,tx,ty,tw,th,P); c.once(600,t,()=>jolt(!c.fromMe,2,6,500)); }}),
  heal:(P=HLG,extra)=>({hit:700,total:1450,self:1,f:c=>t=>{ const {fx,fy,fw,fh}=c; if(extra) extra(c,t); L.heal(c,t,500,fx,fy,fw,fh); c.once(700,t,()=>glow(c.fromMe,P[2],2,500)); }}),
  guard:(P=WH)=>({hit:500,total:1300,self:1,f:c=>t=>{ L.dome(c,t,50,1250,c.fx,c.fy,c.fw*.55,P); c.once(400,t,()=>glow(c.fromMe,P[2],2,500)); }}),
  swapT:(P1=NM,P2=WH)=>({hit:600,total:1300,f:c=>t=>{ const {fx,fy,tx,ty}=c; if(t>100&&t<900){ const q=ease(cl((t-100)/700)); L.orb(c,fx+(tx-fx)*q,fy+(ty-fy)*q-Math.sin(q*Math.PI)*30,11,P1); L.orb(c,tx+(fx-tx)*q,ty+(fy-ty)*q+Math.sin(q*Math.PI)*30,11,P2); } c.once(600,t,()=>glow(!c.fromMe,P1[2],2,400)); }}),
  status:(draw,P=NM)=>({hit:600,total:1350,f:c=>t=>{ draw(c,t); c.once(600,t,()=>glow(!c.fromMe,P[2],2,400)); }}),
  selfFx:(draw,P=NM,tot=1350)=>({hit:600,total:tot,self:1,f:c=>t=>{ draw(c,t); c.once(600,t,()=>glow(c.fromMe,P[2],2,500)); }}),
  crash:(P=NM,r=18,recoil=1)=>({hit:620,total:1350,f:c=>t=>{ L.dim(c,t,0,1250,.35); L.ram(c,t,200,400,P,r); hit(c,t,620,P,2); c.once(100,t,()=>L.lunge(c,.8,700)); if(recoil) c.once(850,t,()=>jolt(c.fromMe,3,4,300)); }})
 };
 const set=(ids,tpl)=>ids.forEach(id=>{ A[id]=tpl; });

 /* ---------- 打击 ---------- */
 A[1]=T.slap(1); A[3]=T.slap(5); A[4]=T.punch(3); A[5]=T.punch(1,NM,6); A[146]=T.punch(1,PNK,5); A[263]=T.punch(1,RED,5); A[265]=T.slap(1,GLD);
 A[25]=T.kick(1,NM,6.5); A[23]=T.kick(1,NM,5); A[10]=T.claw(1); A[154]=T.claw(4); A[306]=T.claw(1,NM); A[163]=T.slash(1); A[15]=T.slash(1,WH,12); A[13]=T.slash(2,WH,9);
 A[11]=T.bite(NM,5); A[158]=T.bite(WH,6); A[162]=T.bite(NM,6); A[44]=A[44];
 A[29]=T.ram(12,NM,1.4); A[33]=T.ram(11,NM,1.1); A[36]=T.ram(16,NM,1.7,1); A[38]=T.crash(NM,18,1); A[416]=T.crash(GLD,20,1); A[283]=T.ram(14,RED,1.5); A[514]=T.ram(15,RED,1.6);
 A[30]=T.horn(); A[31]=T.horn(NM,3); A[158]=T.bite(WH,6); A[229]=T.ram(12,WH,1.2); A[541]=T.multi(5,NM,'hand'); A[458]=T.multi(2,NM,'fist'); A[3]=T.slap(5);
 A[32]={hit:700,total:1400,f:c=>t=>{ const {fx,fy,tx,ty,ux,uy}=c; L.dim(c,t,0,1300,.5); if(t>150&&t<720){ const q=ease(cl((t-150)/500)), x=fx+(tx-fx)*q-ux*20, y=fy+(ty-fy)*q-uy*20; c.spr('drill',x,y,WH,6,ux<0); for(let i=0;i<4;i++){ const a=t/20+i*1.57; c.dot(x+Math.cos(a)*16,y+Math.sin(a)*16,3,WH[3]); } } L.flash(c,t,700,'255,255,255',.3); hit(c,t,700,WH,2.2); }};
 A[12]={hit:620,total:1400,f:c=>t=>{ const {tx,ty,tw,th}=c; L.dim(c,t,0,1300,.5); if(t>150&&t<900){ const q=ease(cl((t-150)/400)), gap=tw*(.8-q*.75); for(let s=-1;s<=1;s+=2){ c.tri(tx+s*gap,ty-12,tx+s*gap,ty+12,tx+s*(gap-24),ty,RED[0]); c.tri(tx+s*gap,ty-9,tx+s*gap,ty+9,tx+s*(gap-20),ty,NM[2]); } } L.flash(c,t,620,'255,255,255',.3); hit(c,t,620,NM,2.2); }};
 A[21]={hit:520,total:1250,f:c=>t=>{ const {tx,ty,tw}=c; if(t>150&&t<750){ const q=ease(cl((t-150)/320)), a0=-2.6, a=a0+2.9*q, r=tw*.45; c.arc(tx,ty,r,a0,a,NM[0],12); c.arc(tx,ty,r,a0,a,NM[1],8); c.arc(tx,ty,r,Math.max(a0,a-.6),a,NM[3],3); } hit(c,t,520,NM,1.5); }};
 A[34]={hit:640,total:1300,f:c=>t=>{ const {fx,fy,fh,tx,ty,tw,th}=c; if(t>150&&t<640){ const q=ease(cl((t-150)/470)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*fh*.9; L.orb(c,x,y,20,NM); } if(t>=640&&t<1050){ const q=(t-640)/410; c.ring(tx,ty+th*.45,tw*(.4+q*.6),NM[2],4,.3); } hit(c,t,640,NM,1.9); c.once(640,t,()=>L.shake(!c.fromMe,10,5,500)); }};
 A[37]={hit:300,total:1500,f:c=>t=>{ const {tx,ty,tw,th}=c; L.dim(c,t,0,1400,.3,'30,0,0'); for(let k=0;k<6;k++){ const s0=80+k*190, d=k%2?1:-1; if(t>s0&&t<s0+160) c.spr(k%3===2?'foot':'fist',tx+d*tw*.3,ty-th*.2+((k*37)%5-2)*th*.12,NM,4,d>0); hit(c,t,s0+80,NM,.8); } if(t>1200) conf(c,t,1200,1500); }};
 A[70]={hit:560,total:1250,f:c=>t=>{ const {fx,fy,fw,fh}=c; L.hit(c,t,180,380,'fist',NM,6); hit(c,t,560,NM,1.6); if(t<200) for(let i=0;i<4;i++) c.line(fx-fw*.4+i*fw*.25,fy+fh*.2,fx-fw*.4+i*fw*.25,fy-fh*.1,2,NM[3]); }};
 A[98]={hit:280,total:900,f:c=>t=>{ const {fx,fy,tx,ty}=c; if(t>40&&t<280){ const q=(t-40)/240; c.line(fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,4,NM[3]); c.line(fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,1,WH[2]); } hit(c,t,280,NM,1.1); }};
 A[245]={hit:260,total:900,f:c=>t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; if(t>20&&t<260){ const q=(t-20)/240, x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; L.speed(c,x,y,ux,uy,nx,ny,6,60,WH); L.orb(c,x,y,8,WH); } L.flash(c,t,260,'255,255,255',.2); hit(c,t,260,WH,1.4); }};
 A[252]={hit:300,total:950,f:c=>t=>{ const {tx,ty,tw,th}=c; if(t>100&&t<500) for(let s=-1;s<=1;s+=2){ const q=ease(cl((t-100)/200)); c.spr('hand',tx+s*tw*(.7-q*.35),ty-th*.1,NM,3.5,s>0); } if(t>300&&t<700) c.spr('excl',tx+tw*.3,ty-th*.6,RED,3); hit(c,t,300,NM,1.1); }};
 A[99]=T.ram(12,RED,1.1); A[117]={hit:700,total:1500,f:c=>t=>{ const {fx,fy,fw,fh,tx,ty}=c; if(t<600){ L.dome(c,t,0,600,fx,fy,fw*.5,RED); } L.beam(c,t,500,1200,fx,fy,tx,ty,RED,16); hit(c,t,700,RED,1.8); }};
 A[130]={hit:900,total:1600,f:c=>t=>{ const {fx,fy,fw,fh,tx,ty}=c; if(t<600){ const g=cl(t/500); c.spr('shield',fx,fy-fh*.3,['#3a2a10','#a08040','#e0c070','#fff'],3+g*2); } L.ram(c,t,550,350,NM,18); hit(c,t,900,NM,2); c.once(500,t,()=>L.lunge(c,.8,700)); }};
 A[175]=T.multi(4,RED,'fist'); A[218]=T.ram(14,RED,1.5); A[216]=T.ram(14,PNK,1.5); A[217]={hit:600,total:1300,f:c=>t=>{ L.shot(c,t,60,500,NM,0,40,(x,y)=>{ c.r(x-9,y-9,18,18,RED[1]); c.r(x-2,y-9,4,18,GLD[2]); c.r(x-9,y-2,18,4,GLD[2]); }); hit(c,t,600,GLD,1.4); }};
 A[165]={hit:520,total:1250,f:c=>t=>{ L.ram(c,t,150,370,NM,13); hit(c,t,520,NM,1.3); c.once(800,t,()=>jolt(c.fromMe,4,4,300)); }};
 A[173]=T.sound(NM,4,'z',1); A[206]=T.ram(11,WH,1); A[610]=T.ram(11,WH,1); A[290]=T.ram(13,NM,1.4); A[343]=T.claw(1,GLD); A[364]=T.ram(11,NM,1.1); A[376]=T.shot(GLD,10,20); A[378]=T.wrap(NM,5); A[431]=T.ram(15,NM,1.6,1); A[462]=T.wrap(RED,3); A[498]=T.ram(13,NM,1.4); A[805]=T.shot(NM,10,0); A[741]=T.ram(16,GLD,1.7,1); A[851]=T.beam(['#204060','#80c0e0','#f0ffff','#ffffff'],14,1.7); A[237]=T.shot(RB.length?['#303038','#c080ff','#ffd060','#ffffff']:NM,10,10); A[363]=T.shot(['#3a0808','#e04040','#ff9090','#fff'],9,30); A[311]=T.shot(SKY,12,30); A[255]=T.shot(NM,16,0);
 A[20]=T.wrap(NM,4); A[35]=T.wrap(NM,5); A[132]=T.wrap(NM,3); A[161]={hit:600,total:1350,f:c=>t=>{ const P3=[PAL.火,PAL.电,PAL.冰]; for(let k=0;k<3;k++) L.shot(c,t,60+k*80,450,P3[k],0,20+k*10,(x,y)=>L.orb(c,x+(k-1)*8,y,8,P3[k])); hit(c,t,600,NM,1.5); }};
 A[120]={hit:500,total:1500,f:c=>t=>{ const {fx,fy,fw}=c; L.dim(c,t,0,1400,.5,'40,10,0'); L.charge(c,t,0,450,fx,fy,fw*.6,GLD); boom(c,t,450,fx,fy,fw*1.6); L.flash(c,t,500,'255,230,160',.45); hit(c,t,500,GLD,1.8); c.once(500,t,()=>{ jolt(c.fromMe,8,8,600); c.shake(); }); }};
 A[153]={hit:550,total:1700,f:c=>t=>{ const {fx,fy,fw,cw}=c; L.dim(c,t,0,1600,.6,'40,10,0'); L.charge(c,t,0,500,fx,fy,fw*.8,GLD); boom(c,t,500,fx,fy,cw*.7,GLD,3); L.flash(c,t,550,'255,230,160',.55); hit(c,t,550,GLD,2.2); c.once(550,t,()=>{ jolt(c.fromMe,10,10,800); c.shake(); }); c.once(900,t,()=>c.shake()); }};
 A[121]={hit:560,total:1300,f:c=>t=>{ const {tx,ty,tw}=c; L.shot(c,t,60,500,NM,0,50,(x,y)=>c.spr('egg',x,y,WH,4)); boom(c,t,560,tx,ty,tw*.8,GLD,2); hit(c,t,560,GLD,1.7); }};
 A[129]={hit:520,total:1250,f:c=>t=>{ const {fx,fy,tx,ty,nx,ny}=c; for(let k=0;k<5;k++){ const s0=40+k*60, q=ease(cl((t-s0)/440)); if(q<=0||q>=1) continue; const b=Math.sin(q*Math.PI)*(k-2)*24, x=fx+(tx-fx)*q+nx*b, y=fy+(ty-fy)*q+ny*b; c.g.save(); c.g.translate(x,y); c.g.rotate(t/60); c.spr('star',0,0,GLD,2.8); c.g.restore(); } for(let k=0;k<3;k++) impact(c,tx+rr(-8,8),ty+rr(-8,8),GLD,t,460+k*60,.8); c.once(520,t,()=>jolt(!c.fromMe,4,5,360)); }};
 A[131]=T.multi(5,WH,'shard'); A[140]={hit:300,total:1300,f:c=>t=>{ const {fx,fy,tx,ty}=c; for(let k=0;k<4;k++){ const s0=60+k*200; L.shot(c,t,s0,240,NM,0,30,(x,y)=>{ c.disc(x,y,7,RED[0]); c.r(x-7,y-1,14,2,NM[0]); c.disc(x,y-2,6,RED[1]); c.disc(x,y+3,5,NM[3]); c.disc(x,y,2,NM[0]); }); hit(c,t,s0+240,NM,.7); } }};
 A[6]={hit:500,total:1250,f:c=>t=>{ L.ram(c,t,120,380,NM,12); hit(c,t,500,NM,1.2); for(let i=0;i<6;i++){ const q=cl((t-520-i*40)/500); if(q>0&&q<1) c.spr('coin',c.tx+(i-2.5)*10,c.ty-Math.sin(q*Math.PI)*40+q*20,GLD,2.4); } }};
 A[18]={hit:600,total:1300,f:c=>t=>{ const {cw,ch,tx,ty,th}=c, d=c.fromMe?1:-1; for(let i=0;i<10;i++){ const y=ty-th*.5+i*th*.12, x=d>0?(t/900)*cw*1.2-40:cw+40-(t/900)*cw*1.2; if(t<1100) c.line(x,y,x-d*40,y,3,WH[2]); } c.once(600,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'translateX(0)',opacity:1},{transform:`translateX(${d*60}px)`,opacity:0,offset:.5},{transform:'translateX(0)',opacity:1}],{duration:700,composite:'add'}); }catch(e){} }); }};

 /* ---------- 光线 / 声音 ---------- */
 A[63]={hit:900,total:1800,f:c=>t=>{ const {fx,fy,fw,tx,ty,tw}=c; L.dim(c,t,0,1700,.5); L.charge(c,t,0,700,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.9,GLD); L.beam(c,t,650,1600,fx+c.ux*fw*.08,fy+c.uy*fw*.08,tx,ty,GLD,26); if(t>900&&t<1600) for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((t/300+k/3)%1)*.4),GLD[2],2); L.flash(c,t,900,'255,240,190',.25); hit(c,t,900,GLD,2.2); }};
 A[49]=T.sound(WH,6,'note',1.2); A[304]=T.sound(NM,7,'note',1.6); A[253]=T.sound(NM,6,'note',1.3); A[496]=T.sound(SKY,5,'note',1.2); A[497]=T.sound(SKY,5,'note',1.1); A[586]={hit:700,total:1500,f:c=>t=>{ L.dim(c,t,0,1400,.4); L.waves(c,t,60,9,60,NM,6); hit(c,t,700,NM,2); c.once(700,t,()=>jolt(!c.fromMe,6,12,700)); }};
 A[45]=T.sound(NM,4,'note',0); A[47]=T.status((c,t)=>{ notes(c,t,80,5,PNK); zzz(c,t,700,1300,c.tx+c.tw*.3,c.ty-c.th*.6,NM); },PNK); A[48]=T.status((c,t)=>{ L.waves(c,t,60,6,60,WH,2); conf(c,t,600,1300); }); A[103]=T.down(NM,(c,t)=>L.waves(c,t,60,7,50,WH,2)); A[46]=T.status((c,t)=>{ L.waves(c,t,60,5,80,NM,4); }); A[336]=T.up(NM,3,(c,t)=>L.waves(c,t,60,4,90,NM,3));
 A[195]=T.status((c,t)=>{ const {cw,ch}=c; L.dim(c,t,0,1300,.45,'10,0,20'); for(let i=0;i<8;i++){ const q=((t/700)+i/8)%1; c.spr('note',cw*((i*37)%8)/8+10,ch*.8-q*ch*.6,['#1a0a20','#6a3a8a','#c090e0','#fff'],2.2); } c.spr('skull',c.tx,c.ty-c.th*.7,['#1a0a20','#6a3a8a','#c090e0','#fff'],2.5); });
 A[215]=T.heal(GLD,(c,t)=>{ for(let i=0;i<4;i++){ const q=((t/500)+i/4)%1; c.spr('note',c.fx+(i-1.5)*14,c.fy-c.fh*.5-q*20,GLD,2); } });
 A[547]={hit:2200,total:3500,f:c=>t=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, MEL=['#1a3a2a','#40c080','#c0ffd8','#ffffff']; L.dim(c,t,0,3400,.55,'6,20,14');
   if(t<3300) for(let i=0;i<14;i++){ const s0=i*120, q=((t-s0)/1400); if(q<0||q>1) continue; const x=fx+(tx-fx)*q+Math.sin(q*8+i)*24, y=fy-fh*.4+(ty-fy+fh*.4)*q-Math.sin(q*Math.PI)*40; c.spr('note',x,y,i%2?MEL:PNK,2.6); }
   if(t<1800){ for(let i=0;i<5;i++) c.line(fx-24+i*12,fy-fh*.6,fx-24+i*12,fy+fh*.1,1,MEL[2]); }
   if(t>2200&&t<3300){ L.waves(c,t,2000,8,80,MEL,4); for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((t/300+k/3)%1)*.4),MEL[2],2); zzz(c,t,2500,3300,tx+tw*.3,ty-th*.6,MEL); }
   L.flash(c,t,2200,'200,255,220',.2); impact(c,tx,ty,MEL,t,2200,2.1); impact(c,tx,ty,NM,t,2800,1.4);
   c.once(100,t,()=>glow(c.fromMe,MEL[2],5,1600)); c.once(2200,t,()=>{ jolt(!c.fromMe,6,14,1000); c.shake(); }); }};

 /* ---------- 变化：自己 ---------- */
 A[14]=T.selfFx((c,t)=>{ const {fx,fy,fw,fh}=c; if(t<1250) for(let i=0;i<6;i++){ const a=t/150+i*1.05; c.spr('sword',fx+Math.cos(a)*fw*.55,fy+Math.sin(a)*fh*.35,WH,2.4); } L.up(c,t,600,fx,fy,fw,fh,RED,4); },WH);
 A[74]=T.up(HLG,3,(c,t)=>{ for(let i=0;i<6;i++){ const g=cl((t-i*60)/400); if(g>0&&t<1300) c.spr('leaf',c.fx+Math.cos(i*1.05)*c.fw*.45,c.fy+c.fh*.35-g*10,PAL.草,2); } });
 A[96]=T.up(NM,3); A[104]=T.selfFx((c,t)=>{ const im=spEl(c.fromMe); c.once(50,t,()=>{ try{ im&&im.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(-14px)',opacity:.4,offset:.2},{transform:'translateX(14px)',opacity:.4,offset:.4},{transform:'translateX(-10px)',opacity:.6,offset:.6},{transform:'translateX(0)',opacity:1}],{duration:900,composite:'add'}); }catch(e){} }); L.up(c,t,600,c.fx,c.fy,c.fw,c.fh,NM,2); });
 A[105]=T.heal(); A[106]=T.up(WH,3,(c,t)=>{ const {fx,fy,fw,fh}=c; if(t<900){ const g=t/900; c.line(fx-fw*.5+g*fw,fy-fh*.45,fx-fw*.5+g*fw-20,fy+fh*.45,4,WH[3]); } });
 A[107]=T.selfFx((c,t)=>{ const im=spEl(c.fromMe); c.once(50,t,()=>{ try{ im&&im.animate([{transform:'scale(1)'},{transform:'scale(.5)',offset:.5},{transform:'scale(.5)',offset:.8},{transform:'scale(1)'}],{duration:1100,composite:'add'}); }catch(e){} }); L.up(c,t,600,c.fx,c.fy,c.fw,c.fh,NM,2); });
 A[111]=T.up(NM,2,(c,t)=>{ if(t<1000) c.ring(c.fx,c.fy,c.fw*.45,NM[2],3); });
 A[116]=T.up(RED,4,(c,t)=>{ const {fx,fy,fw,fh}=c; if(t<1100) for(let i=0;i<10;i++){ const q=((t/400)+i/10)%1; c.line(fx+Math.cos(i*.63)*fw*.45,fy+fh*.4-q*fh,fx+Math.cos(i*.63)*fw*.45,fy+fh*.4-q*fh-10,2,RED[2]); } });
 A[150]=T.selfFx((c,t)=>{ c.once(50,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(-14px)',offset:.25},{transform:'translateY(0)',offset:.5},{transform:'translateY(-14px)',offset:.75},{transform:'translateY(0)'}],{duration:900,composite:'add'}); }catch(e){} }); if(t>500&&t<1200) c.spr('sweat',c.fx+14,c.fy-c.fh*.6,SKY,2); });
 A[159]=T.up(WH,2,(c,t)=>{ const {fx,fy,fw,fh}=c; if(t<1000) for(let i=0;i<4;i++){ const a=i*1.57+.78; c.tri(fx+Math.cos(a)*fw*.3,fy+Math.sin(a)*fh*.3,fx+Math.cos(a+.3)*fw*.3,fy+Math.sin(a+.3)*fh*.3,fx+Math.cos(a+.15)*fw*.5,fy+Math.sin(a+.15)*fh*.5,WH[2]); } });
 A[160]=T.selfFx((c,t)=>{ if(t<1200) for(let i=0;i<5;i++){ const q=((t/500)+i/5)%1; c.ring(c.fx,c.fy,c.fw*(.2+q*.4),RB[i],2); } });
 A[176]=A[160]; A[513]=A[160];
 A[164]=T.selfFx((c,t)=>{ const {fx,fy,fw,fh}=c; if(t>200&&t<1300&&!(t>1150&&fl(t))){ const x=fx+(c.fromMe?1:-1)*fw*.45, g=ease(cl((t-200)/300)); c.disc(x,fy+fh*.2,fw*.2*g,'#e0d0b0'); c.disc(x,fy-fh*.05,fw*.14*g,'#e0d0b0'); c.dot(x-4,fy-fh*.08,2,'#303030'); c.dot(x+4,fy-fh*.08,2,'#303030'); } },NM);
 A[170]=T.up(NM,2,(c,t)=>{ if(t<1000){ c.spr('eye',c.fx,c.fy-c.fh*.6,NM,3); } }); A[193]=A[170]; A[199]=A[170];
 A[182]=T.guard(WH); A[203]=T.guard(GLD); A[219]=T.guard(SKY); A[566]=T.guard(WH);
 A[187]=T.up(RED,4,(c,t)=>{ const {fx,fy,fw,fh}=c; for(let k=0;k<3;k++){ const s0=100+k*220; if(t>s0&&t<s0+180) c.spr('hand',fx+(k%2?1:-1)*fw*.2,fy,NM,3); } });
 A[208]=T.heal(HLG,(c,t)=>{ if(t<800) c.spr('milk',c.fx+c.fw*.3,c.fy-c.fh*.4,WH,3.5); }); A[234]=T.heal(GLD,(c,t)=>{ if(t<1300){ const w=c.fw*.6*cl(t/300)*(t>1100?(1300-t)/200:1); c.g.save(); c.g.globalAlpha=.3; c.r(c.fx-w/2,0,w,c.fy+c.fh*.45,GLD[2]); c.g.restore(); } });
 A[226]=T.selfFx((c,t)=>{ if(t<1000){ const q=ease(t/1000); L.orb(c,c.fx,c.fy-q*c.fh,10,GLD); } },GLD); A[244]=T.selfFx((c,t)=>{ if(t<1000) c.spr('eye',c.fx,c.fy-c.fh*.6,NM,3); L.up(c,t,500,c.fx,c.fy,c.fw,c.fh,NM,2); });
 A[254]=T.up(GLD,3,(c,t)=>L.charge(c,t,0,900,c.fx,c.fy,c.fw*.7,GLD)); A[256]=T.heal(); A[273]=T.heal(GLD,(c,t)=>{ if(t<1300) c.spr('star',c.fx,c.fy-c.fh*.9-Math.sin(t/200)*6,GLD,3); }); A[278]=T.selfFx((c,t)=>{ if(t<1200){ const a=t/200; for(let i=0;i<3;i++) c.spr('coin',c.fx+Math.cos(a+i*2.1)*c.fw*.4,c.fy+Math.sin(a+i*2.1)*c.fh*.3,GLD,2); } },GLD);
 A[287]=T.heal(WH); A[293]=A[160]; A[303]=T.heal(NM,(c,t)=>zzz(c,t,0,1300,c.fx+c.fw*.3,c.fy-c.fh*.6)); A[367]=T.up(RED,2,(c,t)=>{ const {fx,fy,fw,fh}=c; if(t<900) for(let i=0;i<5;i++) c.dot(fx+Math.cos(i*1.3)*fw*.3,fy+Math.sin(i*1.7)*fh*.3,3,RED[2]); });
 A[381]=T.selfFx((c,t)=>{ if(t<1300) for(let i=0;i<6;i++){ const a=t/250+i*1.05; c.spr('star',c.fx+Math.cos(a)*c.fw*.55,c.fy+Math.sin(a)*c.fh*.35,GLD,1.8); } },GLD);
 A[387]=T.ram(15,GLD,1.7); A[504]=T.up(RED,4,(c,t)=>{ const {fx,fy,fw,fh}=c; if(t<700) for(let i=0;i<8;i++){ const q=t/700, a=i*.785; c.r(fx+Math.cos(a)*q*fw*.7-3,fy+Math.sin(a)*q*fh*.6-3,6,6,WH[1]); } });
 A[526]=T.up(RED,3); A[568]=T.up(RED,3,(c,t)=>L.waves(c,t,60,3,100,RED,3)); A[606]=T.selfFx((c,t)=>{ const {fx,fy,fw,fh}=c; if(t<1300) for(let i=0;i<14;i++){ const q=((t/700)+i/14)%1; c.r(fx+Math.cos(i*1.7)*fw*.7,fy-fh*.6+q*fh*1.2,4,4,RB[i%5]); } },GLD);
 A[673]=T.up(NM,2,(c,t)=>{ const {fx,fy,fw}=c; if(t<900&&fl(t)) for(let i=0;i<4;i++) c.dot(fx+fw*.3+rr(-8,8),fy+rr(-8,8),3,GLD[2]); });
 A[747]=T.heal(RED,(c,t)=>{ if(t<800) c.disc(c.fx+c.fw*.3,c.fy-c.fh*.3,7,RED[1]); }); A[752]=T.heal(GLD,(c,t)=>{ if(t<1000) c.spr('milk',c.fx+c.fw*.35,c.fy-c.fh*.3,['#3a2408','#a07040','#e0c090','#fff'],3); });
 A[829]=T.selfFx((c,t)=>{ if(t<1000){ const q=ease(t/800); L.orb(c,c.fx-Math.cos(q*Math.PI)*c.fw*.4,c.fy-c.fh*.3,7,RED); L.orb(c,c.fx+Math.cos(q*Math.PI)*c.fw*.4,c.fy-c.fh*.3,7,SKY); } });
 A[863]=T.heal(GLD,(c,t)=>{ if(t<1300) for(let i=0;i<8;i++){ const q=((t/500)+i/8)%1; c.spr('sparkle',c.fx+Math.cos(i*1.7)*c.fw*.4,c.fy+c.fh*.3-q*c.fh*1.3,GLD,1.8); } });
 A[868]=T.up(RED,3,(c,t)=>{ if(t<600) for(let i=0;i<6;i++){ const q=t/600; c.disc(c.fx+Math.cos(i)*q*c.fw*.5,c.fy+Math.sin(i*1.3)*q*c.fh*.3,4,RED[1]); } });
 A[880]=T.selfFx((c,t)=>{ if(t<1000){ const q=t/1000; c.r(c.fx-c.fw*.5-q*20,c.fy+c.fh*.3,c.fw*.3,6,NM[1]); } L.down(c,t,500,c.fx,c.fy,c.fw,c.fh,NM); });
 A[882]=T.selfFx((c,t)=>{ const {cw,ch}=c, d=c.fromMe?1:-1; if(t<1300) for(let i=0;i<10;i++){ const y=ch*(.3+i*.06), x=d>0?(t/1300)*cw*1.2-40:cw+40-(t/1300)*cw*1.2; c.line(x,y,x-d*40,y,2,WH[3]); } });
 A[135]=T.heal(WH,(c,t)=>{ if(t<1000) c.spr('egg',c.fx+c.fw*.3,c.fy-c.fh*.3-Math.sin(t/150)*4,WH,3.5); });

 /* ---------- 变化：对手 ---------- */
 A[39]=T.down(NM,(c,t)=>{ if(t<800){ const a=Math.sin(t/60)*.5; c.line(c.fx+c.fw*.4,c.fy+c.fh*.2,c.fx+c.fw*.4+Math.cos(a-1.2)*20,c.fy+c.fh*.2+Math.sin(a-1.2)*20,4,NM[2]); } });
 A[43]=T.down(RED,(c,t)=>eyesG(c,t,0,800,RED)); A[137]=T.status((c,t)=>{ eyesG(c,t,0,900,['#2a2a08','#c0c020','#f0f070','#fff']); if(t>500) for(let i=0;i<3;i++){ const a=rr(0,6.28); c.spr('bolt',c.tx+Math.cos(a)*c.tw*.4,c.ty+Math.sin(a)*c.th*.3,PAL.电,1.4); } });
 A[184]=T.down(NM,(c,t)=>{ if(t>100&&t<900){ const g=ease(cl((t-100)/200)); c.spr('skull',c.tx,c.ty-c.th*.2,['#1a1a20','#5a5a6a','#d0d0e0','#fff'],5*g); } });
 A[50]=T.status((c,t)=>{ const {tx,ty,tw}=c; if(t>200&&t<1300){ c.ring(tx,ty,tw*.45,NM[1],3); c.line(tx-tw*.3,ty-tw*.3,tx+tw*.3,ty+tw*.3,3,RED[1]); } });
 A[102]=T.swapT(NM,NM); A[118]=T.selfFx((c,t)=>{ const {fx,fy,fh}=c; if(t<1200){ const a=Math.sin(t/80)*.6; c.line(fx,fy-fh*.2,fx+Math.sin(a)*24,fy-fh*.2-Math.cos(a)*24,4,NM[2]); c.disc(fx+Math.sin(a)*24,fy-fh*.2-Math.cos(a)*24,4,NM[3]); } },GLD); A[166]=A[102]; A[383]=A[102]; A[382]=T.status((c,t)=>{ L.ram(c,t,100,300,NM,8); }); A[867]=A[102];
 A[108]=T.status((c,t)=>{ const {fx,fy,tx,ty,tw,th}=c; for(let k=0;k<10;k++){ const q=cl((t-40-k*35)/480); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+Math.sin(k*2)*14*q, y=fy+(ty-fy)*q; c.disc(x,y,6+q*8,'#3a3a40'); c.disc(x-2,y-2,3+q*4,'#5a5a64'); } if(t>500&&t<1300){ c.g.save(); c.g.globalAlpha=.6; c.disc(tx,ty,tw*.5,'#2a2a30'); c.g.restore(); } });
 A[142]=T.status((c,t)=>{ L.shot(c,t,60,450,PNK,0,20,(x,y)=>c.spr('heart',x,y,PNK,3)); zzz(c,t,600,1300,c.tx+c.tw*.3,c.ty-c.th*.6,PNK); },PNK);
 A[144]=T.selfFx((c,t)=>{ const {fx,fy,fw,fh}=c; if(t<1100) for(let i=0;i<10;i++){ const q=((t/400)+i/10)%1; c.dot(fx+Math.cos(i*.63+t/100)*fw*.5,fy+fh*.4-q*fh,3,RB[i%5]); } c.once(500,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{filter:'none'},{filter:'brightness(3) saturate(0)'},{filter:'none'}],{duration:600}); }catch(e){} }); });
 A[148]=T.status((c,t)=>{ L.flash(c,t,300,'255,255,255',.5); if(t>300&&t<900) for(let i=0;i<8;i++){ const a=i*.785; c.line(c.fx,c.fy,c.fx+Math.cos(a)*c.fw*(t-300)/300,c.fy+Math.sin(a)*c.fw*(t-300)/300,2,WH[3]); } });
 A[186]=A[142]; A[207]=T.status((c,t)=>{ conf(c,t,500,1300); L.up(c,t,400,c.tx,c.ty,c.tw,c.th,RED,2); }); A[212]=T.status((c,t)=>{ eyesG(c,t,0,1200,['#0a0a10','#30303a','#8080a0','#fff']); if(t>400&&t<1300) c.ring(c.tx,c.ty,c.tw*.5,'#30303a',3); });
 A[213]=T.down(PNK,(c,t)=>hearts(c,t,100,1100,c.fx,c.fy-c.fh*.5,c.fw)); A[214]=T.selfFx((c,t)=>zzz(c,t,0,1300,c.fx+c.fw*.3,c.fy-c.fh*.6)); A[220]=T.swapT(RED,HLG); A[227]=T.status((c,t)=>{ if(t>200&&t<1200) c.spr('excl',c.tx,c.ty-c.th*.6,NM,3); L.waves(c,t,60,3,90,NM,3); });
 A[230]=T.down(PNK,(c,t)=>{ for(let k=0;k<8;k++){ const q=cl((t-40-k*50)/500); if(q<=0||q>=1) continue; c.g.save(); c.g.globalAlpha=.5; c.disc(c.fx+(c.tx-c.fx)*q,c.fy+(c.ty-c.fy)*q,6+q*6,PNK[2]); c.g.restore(); } });
 A[266]=T.selfFx((c,t)=>{ if(t<1200) for(let i=0;i<4;i++){ const a=t/200+i*1.57; c.spr('excl',c.fx+Math.cos(a)*c.fw*.5,c.fy-c.fh*.6,RED,2); } });
 A[267]=T.shot(HLG,10,20); A[270]=T.up(GLD,2,(c,t)=>{ if(t<800) c.spr('hand',c.fx,c.fy-c.fh*.6,NM,3); }); A[274]=A[118];
 A[281]=T.status((c,t)=>{ L.shot(c,t,60,500,WH,0,0,(x,y)=>{ c.g.save(); c.g.globalAlpha=.6; c.disc(x,y,8,WH[1]); c.g.restore(); }); zzz(c,t,700,1300,c.tx+c.tw*.3,c.ty-c.th*.6); });
 A[298]=T.status((c,t)=>{ if(t<900) c.once(50,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{transform:'rotate(0)'},{transform:'rotate(-15deg)',offset:.25},{transform:'rotate(15deg)',offset:.75},{transform:'rotate(0)'}],{duration:450,iterations:2,composite:'add'}); }catch(e){} }); conf(c,t,600,1300); });
 A[316]=A[170]; A[321]=T.down(NM,(c,t)=>{ if(t>200&&t<900) c.spr('leaf',c.tx+Math.sin(t/60)*12,c.ty,PAL.草,2.4); }); A[335]=T.status((c,t)=>{ if(t>200&&t<1300){ const g=ease(cl((t-200)/300)); for(let i=0;i<3;i++) c.line(c.tx-c.tw*.6,c.ty-c.th*.2+i*c.th*.25,c.tx+c.tw*.6,c.ty-c.th*.2+i*c.th*.25,3,NM[1]); } });
 A[445]=T.down(PNK,(c,t)=>hearts(c,t,100,1200,c.tx,c.ty-c.th*.4,c.tw)); A[493]=T.status((c,t)=>{ L.waves(c,t,60,4,80,WH,3); }); A[494]=T.selfFx((c,t)=>L.waves(c,t,60,4,90,NM,3)); A[495]=T.status((c,t)=>{ if(t<1200) c.spr('hand',c.tx-c.tw*.4,c.ty,NM,3); }); A[516]=T.swapT(GLD,GLD);
 A[589]=T.down(PNK,(c,t)=>hearts(c,t,100,1200,(c.fx+c.tx)/2,(c.fy+c.ty)/2,c.tw)); A[590]=T.up(NM,2,(c,t)=>notes(c,t,80,2,NM)); A[603]=T.selfFx((c,t)=>{ for(let i=0;i<10;i++){ const q=((t/700)+i/10)%1; if(t<1300) c.r(c.cw*((i*37)%10)/10,q*c.ch,4,4,RB[i%5]); } },GLD); A[607]=T.selfFx((c,t)=>hearts(c,t,100,1200,c.fx,c.fy-c.fh*.4,c.fw),PNK);
 A[671]=T.status((c,t)=>{ if(t>100&&t<1300){ const w=c.tw*.7*cl((t-100)/200); c.g.save(); c.g.globalAlpha=.35; c.r(c.tx-w/2,0,w,c.ty+c.th*.5,GLD[2]); c.g.restore(); } },GLD);
 A[715]=T.down(SKY,(c,t)=>{ for(let i=0;i<4;i++){ const q=((t/500)+i/4)%1; if(t<1000) c.spr('drop',c.fx+(i%2?1:-1)*c.fw*.15,c.fy-c.fh*.3+q*c.fh*.6,PAL.水,2); } });
 A[756]=T.swapT(NM,WH); A[860]=T.multi(10,NM,'fist'); A[873]=T.horn(RED,1); A[887]={hit:520,total:1300,f:c=>t=>{ const {fx,fy,tx,ty,ux,uy}=c; if(t>100&&t<820){ const q=ease(cl((t-100)/420)), x=fx+(tx-fx)*q-ux*16, y=fy+(ty-fy)*q-uy*16; c.spr('drill',x,y,['#3a2a10','#c09040','#f0d080','#fff'],5,ux<0); } hit(c,t,520,NM,1.6); impact(c,tx,ty,NM,t,700,.9); }};
 A[543]={hit:600,total:1400,f:c=>t=>{ const {fx,fy,fh,tx,ty,tw,th}=c, AF=['#3a2408','#a07040','#e0c090','#fff8e0']; if(t<600) for(let i=0;i<10;i++){ const a=i*.63+t/100; c.disc(fx+Math.cos(a)*18,fy-fh*.5+Math.sin(a)*10,7,AF[1]); } L.ram(c,t,350,250,AF,18); hit(c,t,600,AF,1.9); c.once(850,t,()=>jolt(c.fromMe,4,4,300)); }};
 A[546]={hit:2300,total:3500,f:c=>t=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c, GN=['#2a1040','#a050e0','#ff90e0','#ffffff']; L.dim(c,t,0,3400,.6,'20,6,30'); const mx=fx+c.ux*fw*.1, my=fy-fh*.55;
   if(t<1900){ const g=cl(t/1500); c.r(mx-fw*.25,my-6,fw*.5,12,'#3a3a48'); c.r(mx-fw*.25,my-4,fw*.5,4,'#8a8aa0'); L.charge(c,t,300,1900,mx+c.ux*fw*.25,my,fw*.6,GN); for(let i=0;i<5;i++) c.r(mx-fw*.2+i*fw*.1,my+8,4,4,i%2?RB[(t/100|0)%5]:'#e0e0f0'); }
   L.beam(c,t,1800,3200,mx+c.ux*fw*.25,my,tx,ty,GN,22); if(t>2200&&t<3200) for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((t/300+k/3)%1)*.4),GN[2],2);
   L.flash(c,t,2300,'240,200,255',.22); impact(c,tx,ty,GN,t,2300,2.2); impact(c,tx,ty,NM,t,2800,1.4);
   c.once(100,t,()=>glow(c.fromMe,GN[2],5,1600)); c.once(2300,t,()=>{ jolt(!c.fromMe,8,14,1000); c.shake(); }); }};
 A[686]={hit:620,total:1500,f:c=>t=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; if(t<1100) for(let i=0;i<8;i++){ const a=t/150+i*.785; c.spr('flame',fx+Math.cos(a)*fw*.55,fy+Math.sin(a)*fh*.3,PAL.火,2); } L.waves(c,t,300,5,80,PAL.火,4); hit(c,t,620,PAL.火,1.6); c.once(50,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{transform:'rotate(0)'},{transform:'rotate(-12deg)',offset:.25},{transform:'rotate(12deg)',offset:.75},{transform:'rotate(0)'}],{duration:500,iterations:2,composite:'add'}); }catch(e){} }); }};
 A[901]={hit:900,total:1800,f:c=>t=>{ const {fx,fy,fw,fh,tx,ty,tw,cw}=c, BM=['#2a0008','#a01020','#ff4050','#ffd0d8']; L.dim(c,t,0,1700,.6,'30,0,6'); if(t<1100){ const g=cl(t/700); c.disc(fx,fy-fh*1.1,14*g,BM[1]); c.disc(fx-3,fy-fh*1.1-3,6*g,BM[2]); L.charge(c,t,300,1000,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.7,BM); } L.beam(c,t,900,1650,fx+c.ux*fw*.08,fy+c.uy*fw*.08,tx,ty,BM,24); L.flash(c,t,1000,'255,120,140',.22); hit(c,t,1000,BM,2.2); }};
 A[902]=A[902];

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 制裁光砾（阿尔宙斯）：头上聚出无数光砾，像流星雨一样从天而降砸满整个场地 */
 A[449]={hit:2200,total:3500,f:c=>t=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, JD=['#4a3400','#e0c040','#fff4a0','#ffffff']; L.dim(c,t,0,3400,.65,'10,10,20');
   if(t<1700){ const g=cl(t/1300); L.orb(c,fx,fy-fh*.9,6+g*18,JD); for(let i=0;i<12;i++){ const a=i*.524+t/200, r=fw*(.4+g*.4); c.spr('shard',fx+Math.cos(a)*r,fy-fh*.9+Math.sin(a)*r*.5,JD,1.8); } c.ring(fx,fy-fh*.9,fw*(.3+g*.3)+fl(t)*3,JD[2],2); }
   if(t>1400&&t<1900){ const q=(t-1400)/500; c.line(fx,fy-fh*.9,fx,fy-fh*.9-q*(fy+20),6,JD[2]); }
   for(let k=0;k<26;k++){ const s0=1800+k*45, q=cl((t-s0)/320); if(q<=0||q>=1) continue; const x=cw*((k*37)%26)/26+10, ex=x*.4+tx*.6+((k*23)%7-3)*8, y=-20+(ty+((k*13)%5-2)*10+20)*q; c.spr('shard',x+(ex-x)*q,y,JD,2.6); c.line(x+(ex-x)*q,y-6,x+(ex-x)*q-(ex-x)*.05,y-26,2,JD[2]); impact(c,ex,ty+((k*13)%5-2)*10,JD,t,s0+320,.7); }
   L.flash(c,t,2200,'255,250,210',.25); impact(c,tx,ty,JD,t,2200,2.1); impact(c,tx,ty,NM,t,2900,1.5);
   c.once(100,t,()=>glow(c.fromMe,JD[2],5,1600)); c.once(2200,t,()=>{ jolt(!c.fromMe,6,16,1200); c.shake(); }); c.once(2700,t,()=>c.shake()); }};
 /* 多属性攻击（银伴战兽）：记忆碟发光，变成对应属性的光，化作一道冲击撞过去 */
 A[718]={hit:2300,total:3500,f:c=>t=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy,nx,ny}=c, MV2=['#2a2a38','#a0a8c0','#e0e8ff','#ffffff']; L.dim(c,t,0,3400,.6,'10,10,20');
   if(t<1900){ const g=cl(t/1500); for(let i=0;i<5;i++){ const a=t/250+i*1.26; c.disc(fx+Math.cos(a)*fw*.55,fy+Math.sin(a)*fh*.35,6,RB[i]); c.dot(fx+Math.cos(a)*fw*.55-2,fy+Math.sin(a)*fh*.35-2,2,'#fff'); } c.ring(fx,fy,fw*(.3+g*.25)+fl(t)*3,RB[(t/150|0)%5],3); }
   if(t>=1900&&t<2320){ const q=ease(cl((t-1900)/400)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; for(let i=8;i>0;i--) c.disc(x-ux*i*9,y-uy*i*9,Math.max(2,16-i*1.6),RB[i%5]); L.orb(c,x,y,16,MV2); L.speed(c,x,y,ux,uy,nx,ny,8,60,MV2); }
   if(t>2300&&t<3300){ const q=(t-2300)/1000; for(let k=0;k<5;k++) c.ring(tx,ty,tw*(.2+((q+k*.2)%1)*.55),RB[k],3); }
   L.flash(c,t,2300,'240,240,255',.22); impact(c,tx,ty,MV2,t,2300,2.3); burst(c,tx,ty,MV2,'star',t,2340,12,1.5);
   c.once(100,t,()=>glow(c.fromMe,MV2[2],5,1700)); c.once(2300,t,()=>{ jolt(!c.fromMe,10,12,1000); c.shake(); }); c.once(1850,t,()=>L.lunge(c,.85,700)); }};
 /* 晶光星群（太乐巴戈斯·星晶）：甲壳化作巨大的晶体，射出七彩晶光 */
 A[906]={hit:2300,total:3500,f:c=>t=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw}=c; L.dim(c,t,0,3400,.65,'6,6,20');
   if(t<2000){ const g=ease(cl(t/1500)); for(let i=0;i<6;i++){ const a=i*1.047+t/700, r=fw*(.3+g*.3); c.tri(fx+Math.cos(a)*r*.5,fy+Math.sin(a)*r*.5,fx+Math.cos(a+.5)*r,fy+Math.sin(a+.5)*r,fx+Math.cos(a-.5)*r,fy+Math.sin(a-.5)*r,RB[i%5]); } L.orb(c,fx,fy,4+g*12,['#2a2a38','#c0d0ff','#f0f4ff','#fff']); }
   for(let i=0;i<5;i++){ const s0=1900+i*60; if(t>s0&&t<s0+1200){ const q=cl((t-s0)/250), w=t>s0+1000?(s0+1200-t)/200:1, o=(i-2)*6; c.line(fx+c.nx*o,fy+c.ny*o,fx+(tx-fx)*q+c.nx*o,fy+(ty-fy)*q+c.ny*o,Math.max(1,5*w),RB[i]); } }
   if(t>2300&&t<3300) for(let i=0;i<10;i++){ const a=i*.63+t/300; c.spr('shard',tx+Math.cos(a)*tw*.6,ty+Math.sin(a)*th*.45,['#2a2a38','#c0d0ff','#f0f4ff','#fff'],2.2); }
   L.flash(c,t,2300,'240,240,255',.25); impact(c,tx,ty,['#2a2a38','#c0d0ff','#f0f4ff','#fff'],t,2300,2.3); impact(c,tx,ty,NM,t,2800,1.5);
   c.once(100,t,()=>glow(c.fromMe,'#e0e8ff',5,1700)); c.once(2300,t,()=>{ jolt(!c.fromMe,8,14,1100); c.shake(); }); }};

 /* 没有单独指定的，用通用撞击/变化兜底 */
 const ids=(window.__NORM_IDS||[]);
 Object.keys(MV).map(Number).filter(id=>MV[id][1]==='一般'&&!A[id]).forEach(id=>{ A[id]=MV[id][2]>0?T.ram(13,NM,1.3):T.selfFx((c,t)=>L.up(c,t,400,c.fx,c.fy,c.fw,c.fh,NM,2)); });
 Object.keys(A).forEach(k=>{ if(!A[k]) delete A[k]; });
 L.reg(A,'一般');
})();
/* ===== 第十三阶段 · 一般系结束 ===== */
/* ===== 第十三阶段 · 拳 / 牙 用回原本的图（Kris 2026-11-05）：原本的拳头（四个指节 + 拇指）和原本的巨口（弯弯的牙龈 + 一排尖牙），改成 GBA/NDS 的配色和比例 ===== */
(function(){
 window.__SPRX=window.__SPRX||{};
 /* 原本的拳头：14×12 格，深色描边、四个指节、底下一条暗色、左边拇指；flip 时左右镜像 */
 window.__SPRX.fist=(c,x,y,P,s=4,flip=false)=>{ s=s*.8; const F=[P[0],P[1],P[2],P[3],'#ffffff'], m=flip?-1:1;
  const r=(dx,dy,w,h,col)=>c.r(m>0?x+dx*s:x-(dx+w)*s,y+dy*s,w*s,h*s,col);
  r(-7,-6,14,12,F[0]); r(-6,-5,12,10,F[2]); r(-6,-5,12,3,F[3]); r(-5,-5,10,1,F[4]); r(-6,2,12,3,F[1]);
  for(let i=0;i<3;i++) r(-3+i*3,-5,1,6,F[0]); r(-6,-1,12,1,F[0]); r(-7,0,4,4,F[0]); r(-6,1,2,2,F[3]); };
 /* 原本的巨口（上半）：牙龈是一条往两边翘的弧，下面一排尖三角牙朝嘴里；画下半时外面用 scale(1,-1) 翻过来 */
 const half=(c,x,y,P,s=5)=>{ const W=s*6.5, n=6, C=[P[0],P[1],'#f4eef0',P[2]], cur=k=>-(k*k)*W*.18;
  for(let i=-W;i<=W;i+=2){ const k=i/W, yy=y+cur(k)-4; c.r(x+i-1,yy-3,3,7,C[0]); }
  for(let i=-W;i<=W;i+=2){ const k=i/W, yy=y+cur(k)-4; c.r(x+i,yy-2,2,5,C[1]); }
  for(let t=0;t<n;t++){ const k=-.85+t/(n-1)*1.7, tx=x+k*W, ty=y+cur(k), h=W*(.36-Math.abs(k)*.12);
   for(let r=0;r<h;r+=1.5){ const q=r/h, w=Math.max(1,(W/n)*.95*(1-q)); c.r(tx-w/2-1,ty+r-1,w+2,2.5,C[0]); }
   for(let r=0;r<h;r+=1.5){ const q=r/h, w=Math.max(1,(W/n)*.95*(1-q)-1); c.r(tx-w/2,ty+r,w,2,q>.6?C[3]:C[2]); } } };
 ['fangX','fangP','fangI'].forEach(k=>{ window.__SPRX[k]=(c,x,y,P,s)=>half(c,x,y,P,s); });
})();

 /* 蓄力用回原本的样子：出招者身边几道弯弯的弧线绕圈收拢，前面一颗小光球慢慢变大，后半段外面一圈圈点状光环 */
 (function(){ const L=window.G13; if(!L) return; const cl=v=>Math.max(0,Math.min(1,v));
  L.charge=(c,t,t0,t1,x,y,R,P)=>{ if(t<t0||t>t1) return; const ox=c.fx, oy=c.fy; x=ox+(x-c.fx)*.15; y=oy+(y-c.fy)*.15; const g=cl((t-t0)/(t1-t0)), rr=c.fw*(.36-g*.1);
   for(let k=0;k<3;k++){ const a0=t/160+k*2.094, a1=a0+1.1; c.arc(ox,oy,rr,a0,a1,P[0],7); c.arc(ox,oy,rr,a0,a1,P[1],5); c.arc(ox,oy,rr,a0+.15,a1-.1,P[2],3); c.arc(ox,oy,rr,a0+.3,a1-.25,P[3],1); }
   for(let i=0;i<8;i++){ const a=i*.785+t/300, q=((t-t0)/500+i/8)%1, d=c.fw*.7*(1-q); c.dot(x+Math.cos(a)*d,y+Math.sin(a)*d*.8,2,i%2?P[2]:P[3]); }
   if(g>.45){ const q=(g-.45)/.55; for(let k=0;k<2;k++){ const r=8+q*14+k*7, n=Math.round(r*1.6); for(let i=0;i<n;i++) if(i%2===0){ const a=i/n*6.283+t/400*(k?-1:1); c.dot(x+Math.cos(a)*r,y+Math.sin(a)*r,2,k?P[2]:P[3]); } } }
   const r=3+g*Math.min(9,R*.18); c.disc(x,y,r+1,P[0]); c.disc(x,y,r,P[1]); c.disc(x-r*.2,y-r*.2,r*.65,P[2]); c.disc(x-r*.35,y-r*.35,Math.max(1,r*.3),P[3]); };
 })();

 /* 不要小光球（Kris 2026-11-05）：所有原来画成小光球的地方都换掉
    · 能量弹 / 吸取光点：改成四角星形的能量火花（中间菱形，四个尖角，一闪一闪）
    · 蓄力：只留绕身弧线、往里收的光点和光环，不再有中间的球
    · 冲撞：不再画一颗球冲过去，改成宝可梦本体冲过去，身后拖速度线、身边一圈光环 */
 (function(){ const L=window.G13; if(!L) return; const cl=v=>Math.max(0,Math.min(1,v)), fl=t=>(t/33|0)%2;
  L.orb=(c,x,y,r,P)=>{ r=Math.max(3,r); const k=fl(performance.now())?1:.8, a=r*1.7*k, b=r*.5;
   c.tri(x-b,y,x+b,y,x,y-a,P[0]); c.tri(x-b,y,x+b,y,x,y+a,P[0]); c.tri(x,y-b,x,y+b,x-a,y,P[0]); c.tri(x,y-b,x,y+b,x+a,y,P[0]);
   c.tri(x-b*.6,y,x+b*.6,y,x,y-a+2,P[2]); c.tri(x-b*.6,y,x+b*.6,y,x,y+a-2,P[2]); c.tri(x,y-b*.6,x,y+b*.6,x-a+2,y,P[2]); c.tri(x,y-b*.6,x,y+b*.6,x+a-2,y,P[2]);
   const d=r*.55; c.tri(x-d,y,x,y-d,x+d,y,P[1]); c.tri(x-d,y,x,y+d,x+d,y,P[1]); c.tri(x-d*.6,y,x,y-d*.6,x+d*.6,y,P[3]); c.tri(x-d*.6,y,x,y+d*.6,x+d*.6,y,P[3]);
   if(r>6){ const e=r*.9; c.line(x-e,y-e,x+e,y+e,1,P[3]); c.line(x-e,y+e,x+e,y-e,1,P[3]); } };
  L.charge=(c,t,t0,t1,x,y,R,P)=>{ if(t<t0||t>t1) return; const ox=c.fx, oy=c.fy; x=ox+(x-c.fx)*.15; y=oy+(y-c.fy)*.15; const g=cl((t-t0)/(t1-t0)), rr=c.fw*(.36-g*.1);
   for(let k=0;k<3;k++){ const a0=t/160+k*2.094, a1=a0+1.1; c.arc(ox,oy,rr,a0,a1,P[0],7); c.arc(ox,oy,rr,a0,a1,P[1],5); c.arc(ox,oy,rr,a0+.15,a1-.1,P[2],3); c.arc(ox,oy,rr,a0+.3,a1-.25,P[3],1); }
   for(let i=0;i<10;i++){ const a=i*.628+t/300, q=((t-t0)/450+i/10)%1, d=c.fw*.55*(1-q); c.r(x+Math.cos(a)*d-1,y+Math.sin(a)*d*.8-3,2,6,i%2?P[2]:P[3]); c.r(x+Math.cos(a)*d-3,y+Math.sin(a)*d*.8-1,6,2,i%2?P[2]:P[3]); }
   const q=g; for(let k=0;k<2;k++){ const r=c.fw*(.28-q*.16)+k*6, n=Math.round(r*1.6); for(let i=0;i<n;i++) if(i%2===0){ const a=i/n*6.283+t/400*(k?-1:1); c.dot(x+Math.cos(a)*r,y+Math.sin(a)*r,2,k?P[2]:P[3]); } }
   if(g>.8&&fl(t)){ const e=6+g*6; c.line(x-e,y,x+e,y,2,P[3]); c.line(x,y-e,x,y+e,2,P[3]); } };
  const lunge0=L.lunge; L.lunge=(c,frac,dur)=>{ if(c._lg) return; c._lg=1; lunge0(c,frac,dur); };
  L.ram=(c,t,t0,dur,P,r=14)=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,fw,fh}=c; c.once(t0,t,()=>L.lunge(c,.8,dur*1.9)); if(t<t0||t>t0+dur) return; const q=ease2(cl((t-t0)/dur)), x=fx+(tx-fx)*q*.8, y=fy+(ty-fy)*q*.8;
   c.ring(x,y,fw*.42,P[1],3,.85); c.ring(x,y,fw*.46+fl(t)*2,P[2],2,.85); L.speed(c,x-ux*fw*.3,y-uy*fw*.3,ux,uy,nx,ny,6,40,P); };
  window.__SPRX.orb=(c,x,y,P,s=2)=>L.orb(c,x,y,s*2.2,P);
  const ease2=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
 })();
/* ===== 第十三阶段 · 拳牙原图结束 ===== */
/* ===== 第十三阶段 · 断崖之剑 / 根源波动 用回原本的设计（Kris 2026-11-05）：按旧版的动作顺序，用 GBA/NDS 的像素画法重画，3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const LAVA=['#3a0600','#c02810','#ff8030','#fff0a0'];
 const GLD=['#4a2a00','#c08a20','#ffd060','#fff4c0'];          /* 地面裂缝的金光 */
 const STN=['#2a1a10','#6a4a30','#a07850','#e0c090'];          /* 岩石 */
 const SEA=['#06143a','#1850c0','#58a8ff','#e0f4ff'];          /* 根源 */
 const A={};

 /* 断崖之剑（固拉多）：
    ① 全身燃起熔岩、脚下碎石炸开
    ② 地面从脚下裂开，一道道金色裂缝像放射线一样扫向对手
    ③ 对手脚下猛地刺出一座巨大的尖岩
    ④ 尖岩碎裂，石块四散落下 */
 A[619]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw}=c, gx=fx, gy=fy+fh*.45, ty2=ty+th*.5,
   cr=Array.from({length:12},(_,i)=>{ const a=i*.5236+rr(-.15,.15), L2=fw*rr(1.1,1.8)*(Math.abs(Math.cos(a))*.6+.6), pts=[]; for(let k=0;k<=8;k++){ const p=k/8; pts.push([gx+Math.cos(a)*L2*p+rr(-4,4),gy+Math.sin(a)*L2*p*.4+rr(-2,2)]); } return pts; }).concat([0,1,2].map(j=>{ const pts=[]; for(let k=0;k<=8;k++){ const p=k/8; pts.push([gx+(tx-gx)*p+rr(-6,6)+(j-1)*8,gy+(ty2-gy)*p+rr(-4,4)]); } return pts; })), rk=Array.from({length:12},()=>({a:rr(-3,0),v:rr(20,45),s:rr(1.5,2.6)})), db=Array.from({length:18},()=>({ox:rr(-1,1)*tw*.5,vx:rr(-30,30),h:rr(30,80),s:rr(1.6,2.8),d:rr(0,250)}));
  return t=>{ L.dim(c,t,0,3400,.55,'40,6,0');
   /* ① 熔岩包住身体、碎石炸开 */
   if(t<1000){ const g=cl(t/600); for(let i=0;i<10;i++){ const a=i*.63+t/120, r=fw*(.32+g*.08); c.spr('flame',fx+Math.cos(a)*r,fy+Math.sin(a)*r*.8,LAVA,2.4); } c.ring(fx,gy,fw*(.3+g*.25),LAVA[2],3,.3);
    rk.forEach(k=>{ const q=cl((t-150)/700); if(q<=0||q>=1) return; c.spr('rock',fx+Math.cos(k.a)*k.v*q*1.5,gy-Math.sin(q*Math.PI)*k.v+Math.sin(k.a)*4,STN,k.s); }); }
   /* ② 金色裂缝一条条从脚下扫过去 */
   if(t>800&&t<2600){ const q=ease(cl((t-800)/700)), f=t>2300?cl((2600-t)/300):1; if(f>0){ c.ring(gx,gy,fw*(.4+q*.4),GLD[1],3,.3); cr.forEach((pts,j)=>{ const m=Math.max(1,Math.round(8*q)); for(let k=0;k<m;k++){ const [a,b]=pts[k],[d,e]=pts[k+1]; c.line(a,b,d,e,5,GLD[0]); c.line(a,b,d,e,3,fl(t+j*33)?GLD[2]:GLD[1]); c.line(a,b,d,e,1,GLD[3]); } }); } }
   /* ③ 对手脚下刺出巨大的尖岩 */
   if(t>=1600&&t<2900){ const q=ease(cl((t-1600)/260)), f=t>2650?1-cl((t-2650)/250)*.5:1, H=th*1.5*q, W=tw*.42*f; for(let k=-1;k<=1;k++){ const x=tx+k*tw*.32, h=H*(k?0.6:1), w=W*(k?.6:1); c.tri(x-w-2,ty2,x+w+2,ty2,x,ty2-h-3,STN[0]); c.tri(x-w,ty2,x+w,ty2,x,ty2-h,STN[1]); c.tri(x-w*.15,ty2,x+w*.7,ty2,x,ty2-h,STN[2]); c.line(x,ty2-h,x+w*.35,ty2-h*.5,1,STN[3]); } c.ring(tx,ty2,tw*(.4+q*.25),LAVA[2],3,.3); }
   /* ④ 尖岩碎裂，石块往四周落下 */
   db.forEach(d=>{ const q=cl((t-2700-d.d)/650); if(q<=0||q>=1) return; c.spr('rock',tx+d.ox+d.vx*q,ty-th*.5-Math.sin(q*Math.PI)*d.h+q*th,STN,d.s); });
   L.flash(c,t,1650,'255,190,110',.22); impact(c,tx,ty,LAVA,t,1650,1.9); impact(c,tx,ty,STN,t,2200,1.5); impact(c,tx,ty,LAVA,t,2750,1.2);
   c.once(100,t,()=>glow(c.fromMe,LAVA[2],5,1200)); c.once(850,t,()=>{ L.shake(c.fromMe,5,4,400); c.shake(); }); c.once(1650,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(-26px)',offset:.35},{transform:'translateY(-18px)',offset:.6},{transform:'translateY(0)'}],{duration:900,composite:'add'}); }catch(e){} c.shake(); }); c.once(2200,t,()=>jolt(!c.fromMe,8,8,600)); c.once(2750,t,()=>c.shake()); }; }};

 /* 根源波动（盖欧卡）：
    ① 出招者身上亮起光核，蓝色的螺旋水流从它身上向四周卷开、铺满画面
    ② 光核射出好几道光线扫向对手
    ③ 对手被罩进一个水球里，下面有光线往上射
    ④ 水球化成一圈水环绕着对手转，最后冒出水泡散开 */
 A[618]={hit:2100,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, fk=Array.from({length:22},()=>({a:rr(0,6.28),r:rr(.2,1),d:rr(0,1200)})), bb=Array.from({length:14},()=>({ox:rr(-1,1)*tw*.6,d:rr(0,500),s:rr(3,6)}));
  return t=>{ L.dim(c,t,0,3400,.6,'2,8,30');
   /* ① 螺旋水流 */
   if(t<1500){ const g=cl(t/600), f=t>1250?cl((1500-t)/250):1; if(f>0) for(let k=0;k<5;k++){ const a0=k*1.257+t/500; let px=fx, py=fy; for(let i=1;i<=40;i++){ const p=i/40, r=p*Math.max(cw,ch)*.7*g, a=a0+p*3.2, x=fx+Math.cos(a)*r, y=fy+Math.sin(a)*r*.75; c.line(px,py,x,y,Math.max(2,8*(1-p))*f+1,SEA[1]); c.line(px,py,x,y,Math.max(1,4*(1-p))*f,SEA[2]); if(i%3===0) c.dot(x,y,2,SEA[3]); px=x; py=y; } }
    fk.forEach(p=>{ const q=((t+p.d)%1200)/1200, r=p.r*Math.max(cw,ch)*.6*(1-q); c.spr('sparkle',fx+Math.cos(p.a+q*2)*r,fy+Math.sin(p.a+q*2)*r*.7,SEA,1.4); });
    const r=4+g*10+fl(t)*2; c.disc(fx,fy,r+3,SEA[1]); c.disc(fx,fy,r,SEA[2]); c.disc(fx,fy,r*.6,SEA[3]); c.disc(fx,fy,r*.3,'#ffffff'); }
   /* ② 光线扫向对手 */
   if(t>=1200&&t<2000) for(let k=0;k<5;k++){ const s0=1200+k*90, q=cl((t-s0)/220), f=t>1800?cl((2000-t)/200):1; if(q<=0||f<=0) continue; const a=(k-2)*.12, ex=fx+(tx-fx)*q+(k-2)*tw*.12, ey=fy+(ty-fy)*q+(k-2)*6; c.line(fx,fy,ex,ey,Math.max(1,6*f),SEA[1]); c.line(fx,fy,ex,ey,Math.max(1,3*f),SEA[3]); c.spr('sparkle',ex,ey,SEA,2); }
   /* ③ 水球罩住对手，下面光线往上射 */
   if(t>=1950&&t<2700){ const g=ease(cl((t-1950)/200)), R=Math.max(tw,th)*.62*g; c.g.save(); c.g.globalAlpha=.35; c.disc(tx,ty,R,SEA[2]); c.g.restore(); c.ring(tx,ty,R,SEA[0],4); c.ring(tx,ty,R-2,SEA[2],2); c.arc(tx,ty,R*.75,-2.6,-1.6,SEA[3],3);
    for(let i=0;i<5;i++){ const x=tx+(i-2)*tw*.18, h=th*(.9+((i*37)%5)*.12); c.line(x,ty+th*.6,x+(i-2)*4,ty+th*.6-h,3,SEA[1]); c.line(x,ty+th*.6,x+(i-2)*4,ty+th*.6-h,1,SEA[3]); }
    for(let i=0;i<7;i++) c.spr('sparkle',tx+(i-3)*tw*.12,ty+th*.15,SEA,1.6); }
   /* ④ 水环绕着对手转，水泡往上飘 */
   if(t>=2600&&t<3350&&!(t>3200&&fl(t))){ const g=cl((t-2600)/200); for(let j=0;j<3;j++){ const y=ty+th*(.3-j*.25), r=tw*(.65-j*.06)*g; c.ring(tx,y,r,SEA[0],5,.3); c.ring(tx,y,r,j%2?SEA[1]:SEA[2],3,.3); for(let i=0;i<3;i++){ const a=t/90+j+i*2.1; c.spr('drop',tx+Math.cos(a)*r,y+Math.sin(a)*r*.3,PAL.水,1.8); } } }
   bb.forEach(b=>{ const q=cl((t-2700-b.d)/700); if(q<=0||q>=1) return; c.ring(tx+b.ox+Math.sin(q*6+b.d)*4,ty+th*.3-q*th*1.3,b.s,SEA[2],2); c.dot(tx+b.ox-b.s*.4,ty+th*.3-q*th*1.3-b.s*.4,2,SEA[3]); });
   L.flash(c,t,2000,'190,225,255',.22); impact(c,tx,ty,SEA,t,2000,2); impact(c,tx,ty,SEA,t,2650,1.4);
   c.once(100,t,()=>glow(c.fromMe,SEA[2],5,1300)); c.once(2000,t,()=>{ jolt(!c.fromMe,8,10,800); c.shake(); }); c.once(2650,t,()=>{ jolt(!c.fromMe,4,12,700); c.shake(); }); }; }};

 L.reg(A,'神兽旧版');
})();
/* ===== 第十三阶段 · 断崖之剑根源波动旧版结束 ===== */
/* ===== 第十三阶段 · Z 招式特效（Kris 2026-11-06）：18 个通用 Z 招式 + 16 个专属 Z 招式，每个单独画，GBA/NDS 像素风，3.5 秒
   每招都是三段：① Z 力量 —— 出招者身上冒起金色 Z 气场、背后亮起一个大大的 Z 字；② 各自的招式动作；③ 命中：大爆发、闪屏、碎片四散，收尾用属性色 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const ZG=['#5a3a00','#e0a010','#ffe060','#fffbe0'];         /* Z 力量：金 */
 const WH=['#5a5a68','#d0d4e0','#f4f6fa','#ffffff'];
 const P=t=>PAL[t]||WH, RB=['#ff8080','#ffd060','#80ff90','#60d0ff','#c080ff'];
 const HIT=2300, TOT=3500;

 /* ---------- 共用：Z 力量开场（0 ~ 1100） ---------- */
 const zSign=(c,x,y,s,col,w)=>{ c.line(x-s,y-s,x+s,y-s,w,col); c.line(x+s,y-s,x-s,y+s,w,col); c.line(x-s,y+s,x+s,y+s,w,col); };
 function zIntro(c,t,TP){ const {fx,fy,fw,fh}=c; if(t>1150) return; const g=cl(t/500), f=t>950?cl((1150-t)/200):1;
  /* 背后的大 Z 字：先金色描边，再填属性色 */
  const s=fw*(.35+g*.15), zx=fx, zy=fy-fh*.15; zSign(c,zx,zy,s,ZG[0],9*f); zSign(c,zx,zy,s,fl(t)?ZG[2]:TP[2],5*f); zSign(c,zx,zy,s,ZG[3],2*f);
  /* 脚下往上冒的金色气场 */
  for(let i=0;i<12;i++){ const q=((t/450)+i/12)%1, x=fx+Math.cos(i*1.9)*fw*.42, y=fy+fh*.42-q*fh*1.2; c.r(x-2,y,4,10*(1-q)+3,i%3?ZG[2]:TP[2]); }
  for(let k=0;k<2;k++){ const q=((t/500)+k/2)%1; c.ring(fx,fy+fh*.42-q*fh*.9,fw*(.5-q*.12),k?ZG[1]:TP[1],2,.3); }
  c.once(80,t,()=>glow(c.fromMe,ZG[2],4,1000)); }
 /* ---------- 共用：命中大爆发 ---------- */
 function zHit(c,t,TP,big=2.2,rgb){ const {tx,ty,tw,th}=c; if(t>=HIT&&t<HIT+900){ const q=(t-HIT)/900; for(let k=0;k<2;k++) c.ring(tx,ty,tw*(.2+((q+k*.5)%1)*.45),k%2?TP[1]:TP[2],3-k); for(let i=0;i<12;i++){ const a=i*.524+.2, r1=tw*(.18+q*.2), r2=tw*(.32+q*.35); c.line(tx+Math.cos(a)*r1,ty+Math.sin(a)*r1*.8,tx+Math.cos(a)*r2,ty+Math.sin(a)*r2*.8,i%2?3:2,i%2?TP[2]:TP[3]); } }
  L.flash(c,t,HIT,rgb||'255,250,220',.2); impact(c,tx,ty,TP,t,HIT,big); impact(c,tx,ty,ZG,t,HIT+400,1.3); burst(c,tx,ty,TP,'star',t,HIT+40,8,1.1);
  c.once(HIT,t,()=>{ jolt(!c.fromMe,10,12,1000); c.shake(800); }); c.once(HIT+450,t,()=>c.shake(400)); }
 const mk=(draw,P0,rgb,lunge)=>({hit:HIT,total:TOT,f:c=>{ const TP=P0; return t=>{ L.dim(c,t,0,3400,.6,'8,6,16'); zIntro(c,t,TP); draw(c,t,TP); zHit(c,t,TP,2.2,rgb); if(lunge) c.once(lunge[0],t,()=>L.lunge(c,lunge[1]||.85,lunge[2]||700)); }; }});
 const zig=(c,x0,y0,x1,y1,P,w=3,n=6,amp=8)=>{ let px=x0, py=y0; const dx=x1-x0, dy=y1-y0, Ln=Math.hypot(dx,dy)||1, nx=-dy/Ln, ny=dx/Ln; for(let j=1;j<=n;j++){ const o=j<n?rr(-amp,amp):0, x=x0+dx*j/n+nx*o, y=y0+dy*j/n+ny*o; c.line(px,py,x,y,w+2,P[0]); c.line(px,py,x,y,w,P[1]); c.line(px,py,x,y,Math.max(1,w-2),P[3]); px=x; py=y; } };
 const twist=(c,x,y,h,w,t,P,n=9)=>{ for(let j=0;j<n;j++){ const yy=y-j*h/n, r=w*(.35+j/n*.65), a=t/40+j*.9; c.ring(x,yy,r,j%2?P[1]:P[2],3,.28); c.dot(x+Math.cos(a)*r,yy+Math.sin(a)*r*.28,4,P[3]); } };
 const sky=(c,x,y,t,t0,t1,s,P)=>{ if(t<t0||t>t1) return null; const q=ease(cl((t-t0)/(t1-t0))); return [x,-30+(y+30)*q,q]; };
 const Z={};

 /* ================= 通用 Z 招式 ================= */
 /* 一般：究极无敌大冲撞 —— 全身裹着白金色的光，像流星一样猛冲 */
 Z['一般']=mk((c,t,P)=>{ const {fx,fy,fw,tx,ty,ux,uy,nx,ny}=c; if(t>=1250&&t<2320){ const q=ease(cl((t-1250)/1050)), x=fx+(tx-fx)*q*.85, y=fy+(ty-fy)*q*.85; for(let i=10;i>0;i--) c.disc(x-ux*i*10,y-uy*i*10,Math.max(2,16-i*1.4),i%2?ZG[2]:WH[2]); c.ring(x,y,fw*.5,ZG[2],4,.85); c.ring(x,y,fw*.55+fl(t)*2,WH[3],2,.85); L.speed(c,x,y,ux,uy,nx,ny,8,70,WH); } },WH,null,[1250,.85,1300]);
 /* 火：超强极限爆焰弹 —— 头上聚出巨大火球，扔过去炸开 */
 Z['火']=mk((c,t,P)=>{ const {fx,fy,fh,tx,ty,tw}=c; if(t>=900&&t<1700){ const g=ease(cl((t-900)/700)), x=fx, y=fy-fh*.9, r=6+g*24; c.disc(x,y,r+3,P[0]); c.disc(x,y,r,P[1]); c.disc(x,y,r*.7,P[2]); c.disc(x-r*.3,y-r*.3,r*.3,P[3]); for(let i=0;i<10;i++){ const a=i*.63+t/90; c.spr('flame',x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8),P,2.2); } }
  if(t>=1700&&t<2320){ const q=ease(cl((t-1700)/600)), x=fx+(tx-fx)*q, y=fy-fh*.9+(ty-fy+fh*.9)*q-Math.sin(q*Math.PI)*30; c.disc(x,y,33,P[0]); c.disc(x,y,30,P[1]); c.disc(x,y,21,P[2]); c.disc(x-8,y-8,8,P[3]); for(let i=1;i<6;i++) c.spr('flame',x-(tx-fx)*.06*i,y-(ty-fy)*.06*i,P,3-i*.4); }
  if(t>=HIT&&t<3300) for(let i=0;i<14;i++){ const q=(t-HIT)/1000, a=i*.449; c.spr('flame',tx+Math.cos(a)*q*tw*1.1,ty+Math.sin(a)*q*tw*.7,P,3.2-q*1.8); } },P('火'),'255,200,120');
 /* 水：超级水流大漩涡 —— 对手脚下涌起巨大的漩涡，把它整个卷进去 */
 Z['水']=mk((c,t,P)=>{ const {fx,fy,tx,ty,tw,th}=c; if(t>=1000&&t<1500) for(let k=0;k<4;k++){ const q=cl((t-1000-k*60)/400); if(q>0&&q<1) L.orb(c,fx+(tx-fx)*q,fy+(ty-fy)*q-Math.sin(q*Math.PI)*30,9,P); }
  if(t>=1400&&t<3350&&!(t>3200&&fl(t))){ const g=cl((t-1400)/500); for(let j=0;j<12;j++){ const y=ty+th*.6-j*th*.17*g, r=tw*(.3+j*.06)*g, a=t/35+j*.8; c.ring(tx,y,r,P[0],5,.3); c.ring(tx,y,r,j%2?P[1]:P[2],3,.3); c.spr('drop',tx+Math.cos(a)*r,y+Math.sin(a)*r*.3,P,2); } } },P('水'),'190,225,255');
 /* 电：终极伏特狂雷闪 —— 全身蓄满电，化成一道闪电冲过去 */
 Z['电']=mk((c,t,P)=>{ const {fx,fy,fw,fh,tx,ty,ux,uy,nx,ny}=c; if(t>=900&&t<1700) for(let i=0;i<7;i++){ const a=t/70+i*.9; zig(c,fx,fy,fx+Math.cos(a)*fw*.75,fy+Math.sin(a)*fh*.6,P,2,4,6); }
  if(t>=1700&&t<2320){ const q=ease(cl((t-1700)/580)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; zig(c,fx,fy,x,y,P,7,10,18); zig(c,fx,fy,x,y,P,3,10,26); L.orb(c,x,y,16,P); L.speed(c,x,y,ux,uy,nx,ny,8,60,P); }
  if(t>=HIT&&t<3300) for(let i=0;i<8;i++){ const a=i*.785+t/150; zig(c,c.tx,c.ty,c.tx+Math.cos(a)*c.tw*.9,c.ty+Math.sin(a)*c.th*.7,P,2,4,6); } },P('电'),'255,250,180',[1700,.85,1100]);
 /* 草：绚烂缤纷花怒放 —— 对手脚下开出一朵巨大的花，花瓣狂风一样卷起来 */
 Z['草']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c, PET=['#5a1838','#f06090','#ffb0d0','#fff0f8'];
  if(t>=1100&&t<3300){ const g=ease(cl((t-1100)/700)), f=t>3050?cl((3300-t)/250):1, R=tw*.9*g*f; for(let i=0;i<8;i++){ const a=i*.785+t/900; c.tri(tx,ty+th*.45,tx+Math.cos(a-.35)*R,ty+th*.45+Math.sin(a-.35)*R*.35,tx+Math.cos(a+.35)*R,ty+th*.45+Math.sin(a+.35)*R*.35,PET[0]); c.tri(tx,ty+th*.45,tx+Math.cos(a-.28)*R*.92,ty+th*.45+Math.sin(a-.28)*R*.32,tx+Math.cos(a+.28)*R*.92,ty+th*.45+Math.sin(a+.28)*R*.32,i%2?PET[1]:PET[2]); } c.disc(tx,ty+th*.45,R*.18+2,'#e0c020'); }
  if(t>=1800&&t<3300) for(let i=0;i<18;i++){ const q=((t-1800)/700+i/18)%1, a=i*.35+q*6; c.spr('leaf',tx+Math.cos(a)*tw*(.3+q*.6),ty+th*.4-q*th*1.6,i%2?PET:P,2.3,i%2); } },P('草'),'230,255,200');
 /* 冰：激狂大地万里冰 —— 一排冰柱从脚下一路冲向对手，把它冻在里面 */
 Z['冰']=mk((c,t,P)=>{ const {fx,fy,fh,tx,ty,tw,th}=c; for(let k=0;k<9;k++){ const p=k/8, s0=1100+k*120, q=ease(cl((t-s0)/200)), f=t>3150?cl((3350-t)/200):1; if(q<=0||f<=0) continue; const x=fx+(tx-fx)*p, y=fy+fh*.45+(ty+th*.5-fy-fh*.45)*p, h=(14+p*th*1.1)*q*f, w=6+p*8; c.tri(x-w-2,y,x+w+2,y,x,y-h-3,P[0]); c.tri(x-w,y,x+w,y,x,y-h,P[1]); c.tri(x-w*.3,y,x+w*.5,y,x,y-h*.9,P[2]); c.line(x,y-h*.85,x+w*.3,y-h*.4,1,P[3]); }
  if(t>=HIT&&t<3200){ c.g.save(); c.g.globalAlpha=.4; c.r(tx-tw*.55,ty-th*.6,tw*1.1,th*1.15,P[2]); c.g.restore(); c.r(tx-tw*.55,ty-th*.6,tw*1.1,3,P[3]); } },P('冰'),'220,240,255');
 /* 格斗：全力无双激烈拳 —— 一大串拳头连打，最后一个巨大的拳头 */
 Z['格斗']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c; for(let k=0;k<8;k++){ const s0=1150+k*110, d=k%2?1:-1; if(t>s0&&t<s0+120) c.spr('fist',tx+d*tw*.35,ty+((k*37)%5-2)*th*.12,P,4,d>0); impact(c,tx+d*10,ty+((k*23)%5-2)*8,P,t,s0+60,.9); c.once(s0+60,t,()=>jolt(!c.fromMe,4,2,120)); }
  if(t>=2050&&t<2450){ const q=ease(cl((t-2050)/250)); c.spr('fist',tx-c.ux*80*(1-q),ty-c.uy*80*(1-q),P,9,c.ux<0); } },P('格斗'),'255,220,180');
 /* 毒：强酸剧毒灭绝雨 —— 对手头上聚起毒云，下起一大片毒雨 */
 Z['毒']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1000&&t<3300){ const g=cl((t-1000)/500), f=t>3050?cl((3300-t)/250):1; for(let i=0;i<7;i++){ const x=tx+(i-3)*tw*.28, y=ty-th*1.5+Math.sin(i*1.7)*6; c.disc(x,y,(16+i%2*6)*g*f,P[0]); c.disc(x,y-3,(13+i%2*5)*g*f,P[1]); c.disc(x-4,y-6,6*g*f,P[2]); } }
  if(t>=1500&&t<3300) for(let i=0;i<30;i++){ const q=((t-1500)/500+i/30)%1, x=tx+((i*37)%30/15-1)*tw*.9, y=ty-th*1.3+q*th*1.8; c.line(x,y,x,y+8,2,P[2]); if(q>.9) c.ring(x,ty+th*.55,4,P[2],1,.3); } },P('毒'),'230,180,255');
 /* 地面：地隆啸天大终结 —— 对手脚下的地面整块隆起，把它顶上天再砸下来 */
 Z['地面']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1100&&t<2400){ const q=ease(cl((t-1100)/500)); c.ring(tx,ty+th*.55,tw*(.4+q*.6),P[2],4,.3); for(let i=0;i<10;i++){ const a=i*.63; c.line(tx,ty+th*.55,tx+Math.cos(a)*tw*q,ty+th*.55+Math.sin(a)*tw*q*.35,3,P[0]); } }
  if(t>=1500&&t<2400){ const q=t<2000?ease(cl((t-1500)/400)):1-ease(cl((t-2000)/300)), h=th*1.3*q, y0=ty+th*.55; for(let k=-2;k<=2;k++){ const x=tx+k*tw*.24, hh=h*(1-Math.abs(k)*.18), w=tw*.16; c.tri(x-w-2,y0,x+w+2,y0,x+k*2,y0-hh-3,P[0]); c.tri(x-w,y0,x+w,y0,x+k*2,y0-hh,P[1]); c.tri(x-w*.2,y0,x+w*.6,y0,x+k*2,y0-hh*.9,P[2]); } }
  c.once(1500,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(-60px)',offset:.55},{transform:'translateY(-60px)',offset:.65},{transform:'translateY(0)'}],{duration:850,composite:'add'}); }catch(e){} });
  if(t>=HIT&&t<3300) for(let i=0;i<12;i++){ const q=(t-HIT)/900, a=-Math.PI*(.1+i*.07); c.spr('rock',tx+Math.cos(a)*q*tw*1.1,ty+th*.4+Math.sin(a)*q*th*1.2+q*q*th,PAL.岩石,2.4); } },P('地面'),'255,220,170');
 /* 飞行：极速俯冲轰烈撞 —— 飞上天，再从高空俯冲撞下来 */
 Z['飞行']=mk((c,t,P)=>{ const {fx,fy,fh,tx,ty,tw,th,ux,cw}=c; if(t>=1100&&t<1500){ const q=(t-1100)/400; c.g.save(); c.g.globalAlpha=.55; c.r(fx-10,0,20,fy*(1-q)+fh*.3,P[2]); c.g.restore(); }
  if(t>=1800&&t<2330){ const sx=tx-ux*cw*.25, q=ease(cl((t-1800)/500)), x=sx+(tx-sx)*q, y=-20+(ty+20)*q; for(let i=1;i<12;i++){ const bx=x-(tx-sx)*.05*i, by=y-(ty+20)*.05*i; c.disc(bx,by,Math.max(2,14-i),i%2?P[1]:P[2]); } c.ring(x,y,22,P[3],2); c.spr('wingL',x-20,y,P,6); c.spr('wingL',x+20,y,P,6,1); }
  c.once(1100,t,()=>{ const im=spEl(c.fromMe); if(!im||!im.animate) return; const DV=c.host.clientWidth/c.cw, up=-(fy+80)*DV, sx=(tx-ux*cw*.25-fx)*DV, sy=(-20-fy)*DV, dx=(tx-fx)*DV, dy=(ty-fy)*DV; try{ im.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(0,${up}px)`,opacity:1,offset:.25},{transform:`translate(0,${up}px)`,opacity:0,offset:.26},{transform:`translate(${sx}px,${sy}px)`,opacity:0,offset:.5},{transform:`translate(${sx}px,${sy}px)`,opacity:1,offset:.51},{transform:`translate(${dx*.9}px,${dy*.9}px)`,opacity:1,offset:.78},{transform:`translate(${dx*.9}px,${dy*.9}px)`,opacity:0,offset:.79},{transform:'translate(0,0)',opacity:0,offset:.9},{transform:'translate(0,0)',opacity:1}],{duration:1600,composite:'add'}); }catch(e){} }); },P('飞行'),'220,235,255');
 /* 超能力：至高精神破坏波 —— 对手四周浮起一圈精神光球，一起压缩爆开 */
 Z['超能力']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c, PS=['#4a0c48','#d03898','#ff9ae8','#ffe4f4']; if(t>=1000&&t<2350){ const g=cl((t-1000)/400), sq=t>1900?1-ease(cl((t-1900)/400)):1; for(let i=0;i<10;i++){ const a=i*.628+t/400, r=tw*1.1*sq; L.orb(c,tx+Math.cos(a)*r*g,ty+Math.sin(a)*r*.7*g,9,PS); } for(let k=0;k<2;k++) c.ring(tx,ty,tw*(1.1-k*.25)*sq*g,PS[k+1],2,.7); }
  if(t>=HIT&&t<3300){ const q=(t-HIT)/1000; for(let k=0;k<4;k++) c.ring(tx,ty,tw*(.2+((q+k*.25)%1)*.8),k%2?PS[1]:PS[2],4,.8); } },['#4a0c48','#d03898','#ff9ae8','#ffe4f4'],'255,190,240');
 /* 虫：绝对捕食回旋斩 —— 化成绿色的回旋刀光，一圈圈斩过去 */
 Z['虫']=mk((c,t,P)=>{ const {fx,fy,tx,ty,tw,th}=c; if(t>=1100&&t<2350){ const q=ease(cl((t-1100)/1200)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, a=t/30; for(let k=0;k<3;k++) c.arc(x,y,tw*(.35+k*.1),a+k*2.1,a+k*2.1+1.6,k%2?P[1]:P[2],5); }
  for(let k=0;k<4;k++){ const s0=2300+k*180; if(t>s0&&t<s0+300&&!(t>s0+220&&fl(t))) L.slash(c,tx+(k%2?1:-1)*tw*.6,ty-th*.6,tx-(k%2?1:-1)*tw*.6,ty+th*.5,cl((t-s0)/80),P,12); } },P('虫'),'230,255,180');
 /* 岩石：毁天灭地巨岩坠 —— 天上掉下一块巨大的岩石砸在对手身上 */
 Z['岩石']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1000&&t<2330){ const q=t<1600?ease(cl((t-1000)/600))*.2:.2+ease(cl((t-1600)/700))*.8, y=-tw*.8+(ty-th*.1+tw*.8)*q, R=tw*.85; c.disc(tx,y,R+3,P[0]); c.disc(tx,y,R,P[1]); c.disc(tx-R*.25,y-R*.25,R*.55,P[2]); c.disc(tx-R*.4,y-R*.4,R*.18,P[3]); for(let i=0;i<5;i++) c.line(tx-R*.6+i*R*.3,y-R*.2,tx-R*.5+i*R*.3,y+R*.3,2,P[0]); }
  if(t>=HIT&&t<3300) for(let i=0;i<16;i++){ const q=(t-HIT)/1000, a=-Math.PI*(.05+i*.058); c.spr('rock',tx+Math.cos(a)*q*tw*1.3,ty+th*.3+Math.sin(a)*q*th*1.4+q*q*th*1.2,P,2.6); } },P('岩石'),'255,230,190');
 /* 幽灵：无尽暗夜之诱惑 —— 对手脚下张开漆黑的洞，好几只影子手把它拖进去 */
 Z['幽灵']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1000&&t<3300){ const g=ease(cl((t-1000)/500)), R=tw*.9*g; c.g.save(); c.g.globalAlpha=.85; for(let yy=-R*.32;yy<=R*.32;yy++){ const w=R*Math.sqrt(1-(yy/(R*.32+.01))**2); c.r(tx-w,ty+th*.5+yy,w*2,1,'#08000c'); } c.g.restore(); c.ring(tx,ty+th*.5,R,P[2],3,.32);
   for(let i=0;i<6;i++){ const x=tx+(i-2.5)*tw*.22, h=th*(.6+((i*37)%5)*.12)*cl((t-1400-i*60)/300), sw=Math.sin(t/120+i)*6; if(h<=0) continue; c.line(x,ty+th*.5,x+sw,ty+th*.5-h,7,P[0]); c.line(x,ty+th*.5,x+sw,ty+th*.5-h,4,P[1]); c.disc(x+sw,ty+th*.5-h,6,P[1]); c.dot(x+sw,ty+th*.5-h-4,3,P[2]); } }
  c.once(2300,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(30px)',opacity:.3,offset:.5},{transform:'translateY(0)',opacity:1}],{duration:900,composite:'add'}); }catch(e){} }); },P('幽灵'),'200,170,255');
 /* 龙：究极巨龙震天地 —— 一条龙形的能量从身后盘旋而起，冲向对手 */
 Z['龙']=mk((c,t,P)=>{ const {fx,fy,fh,tx,ty}=c; if(t>=1000&&t<2400){ const q=ease(cl((t-1000)/1300)); for(let i=0;i<26;i++){ const p=Math.max(0,q-i*.025), x=fx+(tx-fx)*p, y=fy-fh*.6+(ty-fy+fh*.6)*p-Math.sin(p*Math.PI)*60+Math.sin(p*14+t/80)*14, r=Math.max(2,14-i*.45); c.disc(x,y,r+1,P[0]); c.disc(x,y,r,i%2?P[1]:P[2]); }
   const x=fx+(tx-fx)*q, y=fy-fh*.6+(ty-fy+fh*.6)*q-Math.sin(q*Math.PI)*60+Math.sin(q*14+t/80)*14; c.disc(x,y,18,P[0]); c.disc(x,y,16,P[1]); c.dot(x+5,y-4,4,P[3]); c.tri(x-6,y-12,x,y-28,x+4,y-12,P[2]); } },P('龙'),'200,210,255');
 /* 恶：黑洞吞噬万物灭 —— 对手前面打开一个黑洞，把周围的东西全吸进去 */
 Z['恶']=mk((c,t,P)=>{ const {tx,ty,tw,th,cw,ch}=c; if(t>=1000&&t<3300){ const g=ease(cl((t-1000)/600)), f=t>3050?cl((3300-t)/250):1, R=tw*.5*g*f, by=ty-c.th*.75; c.disc(tx,by,R+4,P[1]); c.disc(tx,by,R,'#05000a'); c.g.save(); c.g.globalAlpha=.35; c.disc(tx,ty,tw*.5*g*f,'#20003a'); c.g.restore(); for(let k=0;k<3;k++) c.arc(tx,by,R+6+k*6,t/150+k*2,t/150+k*2+2.2,k%2?P[2]:'#a070e0',2);
   for(let i=0;i<20;i++){ const q=((t-1000)/700+i/20)%1, a=i*.314+q*3, r=Math.max(cw,ch)*.5*(1-q)+R; c.dot(tx+Math.cos(a)*r,by+Math.sin(a)*r*.7,3,i%2?P[2]:'#c090ff'); } } },P('恶'),'200,160,255');
 /* 钢：超绝螺旋连击 —— 化身钢铁钻头，旋转着钻进去 */
 Z['钢']=mk((c,t,P)=>{ const {fx,fy,fw,tx,ty,ux,uy,nx,ny}=c; if(t>=1000&&t<2600){ const q=t<1500?0:ease(cl((t-1500)/800)), x=fx+(tx-fx)*q*.85, y=fy+(ty-fy)*q*.85, a=t/25, L2=fw*.9; c.tri(x+nx*fw*.4,y+ny*fw*.4,x-nx*fw*.4,y-ny*fw*.4,x+ux*L2,y+uy*L2,P[0]); c.tri(x+nx*fw*.34,y+ny*fw*.34,x-nx*fw*.34,y-ny*fw*.34,x+ux*(L2-6),y+uy*(L2-6),P[1]);
   for(let i=0;i<5;i++){ const p=((a/6+i/5)%1); c.line(x+ux*L2*p+nx*fw*.4*(1-p),y+uy*L2*p+ny*fw*.4*(1-p),x+ux*L2*(p+.1)-nx*fw*.4*(1-p),y+uy*L2*(p+.1)-ny*fw*.4*(1-p),2,P[3]); } if(q>0) L.speed(c,x,y,ux,uy,nx,ny,8,60,P); }
  if(t>=HIT&&t<2900) for(let i=0;i<8;i++){ const a=t/30+i*.785; c.dot(tx+Math.cos(a)*24,ty+Math.sin(a)*24,4,P[3]); } },P('钢'),'240,245,255',[1500,.85,1300]);
 /* 妖精：可爱星星飞天撞 —— 踩着粉色的星星飘上天，再带着爱心撞下来 */
 Z['妖精']=mk((c,t,P)=>{ const {fx,fy,fh,tx,ty,tw,th,ux,cw}=c, HT=['#5a0a28','#f04080','#ff9ac0','#ffffff']; if(t>=1000&&t<1600) for(let i=0;i<6;i++){ const q=((t-1000)/400+i/6)%1; c.spr('star',fx+(i-2.5)*14,fy+fh*.3-q*fh*1.5,P,2.4); }
  if(t>=1800&&t<2330){ const sx=tx-ux*cw*.25, q=ease(cl((t-1800)/500)), x=sx+(tx-sx)*q, y=-20+(ty+20)*q; for(let i=1;i<7;i++) c.spr(i%2?'star':'heart',x-(tx-sx)*.05*i,y-(ty+20)*.05*i,i%2?P:HT,2.6-i*.25); }
  if(t>=HIT&&t<3300) for(let i=0;i<10;i++){ const q=(t-HIT)/1000, a=i*.63; c.spr(i%2?'heart':'star',tx+Math.cos(a)*q*tw,ty+Math.sin(a)*q*th*.8,i%2?HT:P,2.6-q); }
  c.once(1000,t,()=>{ const im=spEl(c.fromMe); if(!im||!im.animate) return; const DV=c.host.clientWidth/c.cw, up=-(fy+80)*DV, sx=(tx-ux*cw*.25-fx)*DV, sy=(-20-fy)*DV, dx=(tx-fx)*DV, dy=(ty-fy)*DV; try{ im.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(0,${up}px)`,opacity:1,offset:.32},{transform:`translate(0,${up}px)`,opacity:0,offset:.33},{transform:`translate(${sx}px,${sy}px)`,opacity:0,offset:.47},{transform:`translate(${sx}px,${sy}px)`,opacity:1,offset:.48},{transform:`translate(${dx*.9}px,${dy*.9}px)`,opacity:1,offset:.77},{transform:`translate(${dx*.9}px,${dy*.9}px)`,opacity:0,offset:.78},{transform:'translate(0,0)',opacity:0,offset:.9},{transform:'translate(0,0)',opacity:1}],{duration:1700,composite:'add'}); }catch(e){} }); },P('妖精'),'255,210,240');

 /* ================= 专属 Z 招式 ================= */
 const EL=P('电'), FR=P('火'), WT=P('水'), GH=P('幽灵'), RK=P('岩石'), DRG=P('龙'), FY=P('妖精'), ST=P('钢'), NM=P('一般'), DK=P('恶'), FT=P('格斗');
 const PSY=['#4a0c48','#d03898','#ff9ae8','#ffe4f4'];
 const X={};
 /* 皮卡皮卡必杀击（皮卡丘）：全身电光，之字形一路冲过去连撞 */
 X['皮卡皮卡必杀击']=mk((c,t,P)=>{ const {fx,fy,fw,tx,ty,nx,ny}=c; if(t>=900&&t<1400) for(let i=0;i<6;i++){ const a=t/60+i*1.05; zig(c,fx,fy,fx+Math.cos(a)*fw*.7,fy+Math.sin(a)*fw*.6,P,2,4,5); }
  if(t>=1400&&t<2330){ const pts=[[0,0],[.25,1],[.5,-1],[.75,1],[1,0]].map(([q,s])=>[fx+(tx-fx)*q+nx*s*40,fy+(ty-fy)*q+ny*s*40]), q=cl((t-1400)/900)*4, n=Math.min(3,Math.floor(q)), f=q-n, [a,b]=pts[n],[d,e]=pts[n+1], x=a+(d-a)*f, y=b+(e-b)*f; for(let i=0;i<n;i++) zig(c,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],P,4,4,6); zig(c,a,b,x,y,P,4,3,6); L.orb(c,x,y,15,P); c.ring(x,y,20+fl(t)*3,P[2],2); } },EL,'255,250,180',[1400,.85,1000]);
 /* 驾雷驭电戏冲浪（阿罗拉雷丘）：乘着带电的大浪冲浪撞过去 */
 X['驾雷驭电戏冲浪']=mk((c,t,P)=>{ const {fx,fy,fh,tx,ty,tw,th,cw}=c; if(t>=1000&&t<2600){ const q=ease(cl((t-1000)/1300)), x=fx+(tx-fx)*q, y=fy+fh*.45+(ty+th*.5-fy-fh*.45)*q; for(let i=-6;i<=6;i++){ const xx=x+i*tw*.12, h=th*(1.1-Math.abs(i)*.12)*(.9+Math.sin(t/60+i)*.1); c.disc(xx,y-h*.35,h*.32,WT[1]); c.disc(xx-2,y-h*.45,h*.16,WT[2]); } c.r(x-tw*.35,y-th*1.15,tw*.7,6,'#f0d020'); c.r(x-tw*.35,y-th*1.15,tw*.7,2,'#ffffa0'); for(let i=0;i<4;i++) zig(c,x-tw*.4+i*tw*.25,y-th*.4,x-tw*.35+i*tw*.25,y-th*1.1,P,2,4,6); } },EL,'255,250,200');
 /* 九彩升华齐聚顶（伊布）：八种进化的颜色化成八道光，一起汇聚到对手身上 */
 X['九彩升华齐聚顶']=mk((c,t,P)=>{ const {fx,fy,fw,fh,tx,ty}=c, CS=['#ff6a3a','#3a8aff','#ffd020','#e060ff','#202030','#60d060','#80d0ff','#ff9ad0']; if(t>=1000&&t<1800) CS.forEach((col,i)=>{ const a=i*.785+t/300, r=fw*.6; c.disc(fx+Math.cos(a)*r,fy-fh*.2+Math.sin(a)*r*.6,7,col); c.dot(fx+Math.cos(a)*r-2,fy-fh*.2+Math.sin(a)*r*.6-2,3,'#fff'); });
  if(t>=1800&&t<2400) CS.forEach((col,i)=>{ const a=i*.785, r=fw*.6, sx=fx+Math.cos(a)*r, sy=fy-fh*.2+Math.sin(a)*r*.6, q=ease(cl((t-1800)/450)); c.line(sx,sy,sx+(tx-sx)*q,sy+(ty-sy)*q,5,col); c.line(sx,sy,sx+(tx-sx)*q,sy+(ty-sy)*q,1,'#fff'); });
  if(t>=HIT&&t<3300){ const q=(t-HIT)/1000; CS.forEach((col,k)=>c.ring(tx,ty,c.tw*(.2+((q+k/8)%1)*.7),col,2,.85)); } },NM,'255,250,240');
 /* 认真起来大爆击（卡比兽）：高高跳起，整个身体压下来，地面震出巨大的冲击波 */
 X['认真起来大爆击']=mk((c,t,P)=>{ const {fx,fy,tx,ty,tw,th,cw}=c; if(t>=2280&&t<3300){ const q=(t-2280)/1000; for(let k=0;k<3;k++) c.ring(tx,ty+th*.5,tw*(.4+((q+k*.33)%1)*1.6),k%2?NM[1]:NM[2],5,.3); for(let i=0;i<10;i++) c.spr('rock',tx+(i-4.5)*tw*.3,ty+th*.5-Math.sin(q*Math.PI)*th*(.4+(i%3)*.2),RK,2.2); }
  c.once(1100,t,()=>{ const im=spEl(c.fromMe); if(!im||!im.animate) return; const DV=c.host.clientWidth/c.cw, dx=(tx-fx)*DV, dy=(ty-fy)*DV; try{ im.animate([{transform:'translate(0,0)'},{transform:`translate(${dx*.5}px,${-fy*DV-60}px)`,offset:.5},{transform:`translate(${dx*.9}px,${dy*.9-20}px) scaleY(.8)`,offset:.86},{transform:`translate(${dx*.9}px,${dy*.9-20}px)`,offset:.92},{transform:'translate(0,0)'}],{duration:1400,composite:'add'}); }catch(e){} }); },NM,'255,250,230');
 /* 起源超新星大爆炸（梦幻）：粉色光球升上天变成星星，炸成一片超新星 */
 X['起源超新星大爆炸']=mk((c,t,P)=>{ const {fx,fy,fh,tx,ty,cw,ch}=c; if(t>=1000&&t<1800){ const q=ease(cl((t-1000)/700)), y=fy-fh*.5-q*(fy-fh*.5-30); L.orb(c,fx+(cw/2-fx)*q,y,10+q*10,PSY); }
  if(t>=1600&&t<2300) for(let i=0;i<40;i++){ const x=((i*53)%40)/40*cw, y=((i*37)%40)/40*ch*.6; if(fl(t+i*33)) c.dot(x,y,2,'#fff'); }
  if(t>=1800&&t<2330){ const q=ease(cl((t-1800)/500)), x=cw/2+(tx-cw/2)*q, y=30+(ty-30)*q; L.orb(c,x,y,20,PSY); c.ring(x,y,26,PSY[2],2); }
  if(t>=HIT&&t<3300){ const q=(t-HIT)/1000; c.g.save(); c.g.globalAlpha=.6*(1-q); c.disc(tx,ty,c.tw*(.3+q*1.6),PSY[2]); c.g.restore(); for(let k=0;k<4;k++) c.ring(tx,ty,c.tw*(.3+q*(1.8-k*.3)),k%2?PSY[1]:'#ffffff',3,.85); } },PSY,'255,200,240');
 /* 遮天蔽日暗影箭（狙射树枭）：跳上天，射下一大片暗影箭雨 */
 X['遮天蔽日暗影箭']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1100&&t<1500) c.once(1100,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(-80px)',offset:.3},{transform:'translateY(-80px)',offset:.85},{transform:'translateY(0)'}],{duration:1500,composite:'add'}); }catch(e){} });
  for(let k=0;k<16;k++){ const s0=1400+k*55, q=cl((t-s0)/350); if(q<=0||q>=1) continue; const x=tx+((k*37)%9-4)*tw*.14, y=-20+(ty+th*.2+20)*q; c.line(x,y-28,x,y,4,GH[0]); c.line(x,y-28,x,y,2,GH[2]); c.tri(x-5,y-2,x+5,y-2,x,y+8,GH[1]); c.line(x-4,y-30,x,y-24,2,'#60c060'); c.line(x+4,y-30,x,y-24,2,'#60c060'); impact(c,x,ty+th*.2,GH,t,s0+350,.6); } },GH,'200,180,255');
 /* 极恶飞跃粉碎击（炽焰咆哮虎）：四周燃起擂台一样的火圈，飞跃起来狠狠压下 */
 X['极恶飞跃粉碎击']=mk((c,t,P)=>{ const {fx,fy,tx,ty,tw,th}=c; if(t>=1000&&t<3200){ const g=ease(cl((t-1000)/400)); for(let i=0;i<14;i++){ const a=i*.449; c.spr('flame',tx+Math.cos(a)*tw*1.2*g,ty+th*.45+Math.sin(a)*tw*.35*g,FR,2.6); } for(let k=0;k<4;k++) c.line(tx+(k<2?-1:1)*tw*1.2*g,ty-th*.6,tx+(k<2?-1:1)*tw*1.2*g,ty+th*.5,2,'#c0c0c8'); }
  c.once(1400,t,()=>{ const im=spEl(c.fromMe); if(!im||!im.animate) return; const DV=c.host.clientWidth/c.cw, dx=(tx-fx)*DV, dy=(ty-fy)*DV; try{ im.animate([{transform:'translate(0,0)'},{transform:`translate(${dx*.5}px,${-fy*DV-40}px)`,offset:.5},{transform:`translate(${dx*.85}px,${dy*.85}px)`,offset:.85},{transform:`translate(${dx*.85}px,${dy*.85}px)`,offset:.9},{transform:'translate(0,0)'}],{duration:1100,composite:'add'}); }catch(e){} }); },DK,'255,180,140');
 /* 海神庄严交响乐（西狮海壬）：唱出巨大的水球，载着音符砸向对手 */
 X['海神庄严交响乐']=mk((c,t,P)=>{ const {fx,fy,fh,tx,ty,tw}=c; if(t>=1000&&t<1800){ const g=ease(cl((t-1000)/700)), r=8+g*28; c.g.save(); c.g.globalAlpha=.55; c.disc(fx,fy-fh*.8,r,WT[2]); c.g.restore(); c.ring(fx,fy-fh*.8,r,WT[1],3); c.arc(fx,fy-fh*.8,r*.7,-2.5,-1.6,'#fff',3); for(let i=0;i<5;i++){ const a=t/200+i*1.26; c.spr('note',fx+Math.cos(a)*(r+12),fy-fh*.8+Math.sin(a)*(r+12),WT,2.2); } }
  if(t>=1800&&t<2330){ const q=ease(cl((t-1800)/500)), x=fx+(tx-fx)*q, y=fy-fh*.8+(ty-fy+fh*.8)*q-Math.sin(q*Math.PI)*30; c.g.save(); c.g.globalAlpha=.55; c.disc(x,y,36,WT[2]); c.g.restore(); c.ring(x,y,36,WT[1],3); c.arc(x,y,26,-2.5,-1.6,'#fff',3); }
  if(t>=HIT&&t<3300) for(let i=0;i<10;i++){ const q=(t-HIT)/1000, a=i*.63; c.spr(i%2?'note':'drop',tx+Math.cos(a)*q*tw,ty+Math.sin(a)*q*tw*.6,WT,2.6-q); } },WT,'200,230,255');
 /* 巨人卫士・阿罗拉（卡璞）：变成巨大的守护神外壳，从上面整个盖下来 */
 X['巨人卫士・阿罗拉']=mk((c,t,P)=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c, SH=['#3a2a10','#e0b030','#ffe080','#fff8d0']; const draw=(x,y,s)=>{ c.g.save(); c.g.globalAlpha=.5; c.tri(x,y-s*1.2,x-s,y-s*.2,x+s,y-s*.2,SH[0]); c.tri(x,y-s*1.1,x-s*.9,y-s*.25,x+s*.9,y-s*.25,SH[1]); c.r(x-s,y-s*.25,s*2,s*.9,SH[1]); c.r(x-s,y-s*.25,s*2,4,SH[2]); c.r(x-s*.15,y-s*.25,s*.3,s*.9,FY[1]); c.spr('eye',x-s*.45,y+s*.15,SH,2); c.spr('eye',x+s*.45,y+s*.15,SH,2); c.g.restore(); c.ring(x,y-s*.3,s*1.15,FY[2],2,.8); };
  if(t>=1000&&t<1700){ const g=ease(cl((t-1000)/600)); draw(fx,fy,fw*.5*g+4); }
  if(t>=1700&&t<2400){ const q=t<2000?ease(cl((t-1700)/300))*.3:.3+ease(cl((t-2000)/300))*.7, x=fx+(tx-fx)*Math.min(1,q*2), y=-tw*.8+(ty+tw*.3)*q; draw(x,y,tw*.6); } },FY,'255,240,190');
 /* 七星夺魂腿（玛夏多）：七颗星连成北斗，每一颗都踢一下，最后一脚踢飞 */
 X['七星夺魂腿']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c, MG=['#0a2a1a','#30a060','#90f0b0','#ffffff']; const st=[[-.8,-.6],[-.4,-.75],[0,-.6],[.35,-.4],[.25,0],[.7,.2],[.9,-.2]]; for(let k=0;k<7;k++){ const s0=1100+k*150, [ox,oy]=st[k], x=tx+ox*tw, y=ty+oy*th; if(t>s0&&t<3300){ c.spr('star',x,y,MG,2.4+(t<s0+120?1:0)); if(k) c.line(tx+st[k-1][0]*tw,ty+st[k-1][1]*th,x,y,1,MG[2]); } if(t>s0&&t<s0+130) c.spr(k%2?'foot':'fist',x,y,MG,3.5); impact(c,x,y,MG,t,s0+60,.7); c.once(s0+60,t,()=>jolt(!c.fromMe,4,2,120)); }
  if(t>=2150&&t<2400){ const q=ease(cl((t-2150)/200)); c.spr('foot',tx-c.ux*60*(1-q),ty-c.uy*60*(1-q),MG,7,c.ux<0); } },['#0a2a1a','#30a060','#90f0b0','#ffffff'],'200,255,220');
 /* 炽魂热舞烈音爆（杖尾鳞甲龙）：鳞片铿锵作响，放出一圈圈金色的声波 */
 X['炽魂热舞烈音爆']=mk((c,t,P)=>{ const {fx,fy,fw,fh,tx,ty}=c, GL=['#4a3400','#c8a020','#ffe060','#fffbe0']; if(t>=1000&&t<1800) for(let i=0;i<8;i++){ const a=i*.785; c.spr('shard',fx+Math.cos(a)*fw*.55,fy+Math.sin(a)*fh*.4,GL,2.4+(fl(t+i*33)?.6:0)); }
  for(let k=0;k<9;k++){ const s0=1400+k*100, q=cl((t-s0)/600); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, a=Math.atan2(ty-fy,tx-fx), r=10+q*60; c.arc(x,y,r,a-1,a+1,GL[0],7); c.arc(x,y,r,a-.9,a+.9,k%2?GL[1]:GL[2],4); } },DRG,'255,240,180');
 /* 日光回旋下苍穹（索尔迦雷欧）：天上升起一个太阳，射下一道巨大的光柱 */
 X['日光回旋下苍穹']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c, SN=['#5a2400','#f08020','#ffd860','#ffffff']; if(t>=1000&&t<3200){ const g=ease(cl((t-1000)/600)), r=10+g*22; for(let i=0;i<14;i++){ const a=i*.449+t/400; c.line(tx+Math.cos(a)*(r+4),24+Math.sin(a)*(r+4),tx+Math.cos(a)*(r+12+fl(t+i*33)*6),24+Math.sin(a)*(r+12+fl(t+i*33)*6),3,SN[i%2?1:2]); } c.disc(tx,24,r,SN[1]); c.disc(tx,24,r*.7,SN[2]); c.disc(tx-r*.2,20,r*.3,SN[3]); }
  if(t>=1900&&t<3200){ const w=tw*.8*cl((t-1900)/150)*(t>3000?(3200-t)/200:1); c.g.save(); c.g.globalAlpha=.5; c.r(tx-w/2,24,w,ty+th*.5-24,SN[2]); c.r(tx-w/5,24,w*.4,ty+th*.5-24,'#ffffff'); c.g.restore(); } },ST,'255,230,160');
 /* 月华飞溅落灵霄（露奈雅拉）：天上出现一轮新月，射下一道紫色的月光 */
 X['月华飞溅落灵霄']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c, MN=['#1a0a3a','#7040c0','#d0b0ff','#ffffff']; if(t>=1000&&t<3200){ const g=ease(cl((t-1000)/600)), r=10+g*22; c.disc(tx,24,r,MN[2]); c.disc(tx+r*.45,20,r*.85,'#0a0618'); for(let i=0;i<10;i++) if(fl(t+i*40)) c.dot(tx+((i*37)%10-5)*tw*.25,10+((i*23)%5)*12,2,'#fff'); }
  if(t>=1900&&t<3200){ const w=tw*.8*cl((t-1900)/150)*(t>3000?(3200-t)/200:1); c.g.save(); c.g.globalAlpha=.5; c.r(tx-w/2,24,w,ty+th*.5-24,MN[2]); c.r(tx-w/5,24,w*.4,ty+th*.5-24,'#ffffff'); c.g.restore(); } },GH,'220,200,255');
 /* 亲密无间大乱揍（谜拟Q）：把对手拖进披布底下，里面一阵乱揍、烟尘四起 */
 X['亲密无间大乱揍']=mk((c,t,P)=>{ const {tx,ty,tw,th}=c, CL=['#4a3a10','#e0c050','#fff0a0','#ffffff']; if(t>=1100&&t<3200){ const g=ease(cl((t-1100)/400)), f=t>3000?cl((3200-t)/200):1, w=tw*.7*g*f, h=th*.8*g*f; c.tri(tx-w,ty+th*.5,tx+w,ty+th*.5,tx,ty+th*.5-h*1.3,CL[0]); c.tri(tx-w+3,ty+th*.5,tx+w-3,ty+th*.5,tx,ty+th*.5-h*1.25,CL[1]); c.dot(tx-w*.25,ty+th*.5-h*.7,4,'#202020'); c.dot(tx+w*.25,ty+th*.5-h*.7,4,'#202020'); c.line(tx-w*.3,ty+th*.5-h*.45,tx+w*.3,ty+th*.5-h*.4,2,'#202020'); }
  if(t>=1500&&t<2400) for(let i=0;i<10;i++){ const q=((t-1500)/300+i/10)%1; c.disc(tx+Math.cos(i*1.7)*tw*(.5+q*.4),ty+th*.4-q*th*.4,5+q*6,'#b0a090'); if(fl(t+i*40)) c.spr('star',tx+Math.cos(i*2.3)*tw*.6,ty-th*.3+Math.sin(i)*10,CL,1.6); }
  for(let k=0;k<6;k++) c.once(1500+k*140,t,()=>jolt(!c.fromMe,4,2,120)); },FY,'255,240,200');
 /* 狼啸石牙飓风暴（鬃岩狼人）：一大圈岩石浮起来绕着转，然后一起砸向对手 */
 X['狼啸石牙飓风暴']=mk((c,t,P)=>{ const {fx,fy,fw,fh,tx,ty}=c; if(t>=1000&&t<2000){ const g=ease(cl((t-1000)/500)); for(let i=0;i<10;i++){ const a=i*.628+t/150, r=fw*(.6+g*.2); c.spr('rock',fx+Math.cos(a)*r,fy-fh*.1+Math.sin(a)*r*.5-g*20,RK,2.8); } }
  for(let i=0;i<10;i++){ const s0=1950+i*35, q=ease(cl((t-s0)/330)); if(q<=0||q>=1) continue; const a=i*.628+s0/150, r=fw*.8, sx=fx+Math.cos(a)*r, sy=fy-fh*.1+Math.sin(a)*r*.5-20; c.spr('rock',sx+(tx-sx)*q,sy+(ty-sy)*q,RK,3); } },RK,'255,230,190');
 /* 焚天灭世炽光爆（究极奈克洛兹玛）：全身的光聚成一点，射出一道把画面染白的光 */
 X['焚天灭世炽光爆']=mk((c,t,P)=>{ const {fx,fy,fw,fh,tx,ty,tw,cw,ch}=c, NC=['#3a3a48','#e0e0f0','#ffffff','#ffffff']; if(t>=1000&&t<1900){ const g=cl((t-1000)/800); for(let i=0;i<16;i++){ const a=i*.393, r=fw*1.4*(1-((t/600+i/16)%1)); c.line(fx+Math.cos(a)*r,fy+Math.sin(a)*r,fx+Math.cos(a)*(r+10),fy+Math.sin(a)*(r+10),2,'#fff'); } L.orb(c,fx,fy,4+g*14,['#5a4a00','#ffe060','#fffbd0','#ffffff']); }
  L.beam(c,t,1850,3200,fx,fy,tx,ty,NC,34); if(t>=1900&&t<3200) for(let i=0;i<5;i++){ const o=(i-2)*6; c.line(fx+c.nx*o,fy+c.ny*o,tx+c.nx*o,ty+c.ny*o,2,RB[(i+(t/80|0))%5]); }
  if(t>=HIT-60&&t<HIT+500){ const q=(t-HIT+60)/560; c.g.save(); c.g.globalAlpha=.5*(1-q); c.g.fillStyle='#fff'; c.g.fillRect(0,0,cw,ch); c.g.restore(); } },P('超能力'),'255,255,255');

 /* ---------- 注册：FXF['z:招式名'] ---------- */
 const reg=(name,a)=>{ const k='z:'+name; FXF[k]=(h,f,t)=>G.gRun(h,f,t,a.total,a.f); FXDUR[k]={hit:a.hit,total:a.total}; };
 Object.keys(Z).forEach(ty=>{ if(typeof ZN!=='undefined'&&ZN[ty]) reg(ZN[ty],Z[ty]); });
 Object.keys(X).forEach(n=>reg(n,X[n]));
 window.ZFX_COUNT=Object.keys(Z).length+Object.keys(X).length;
 console.info('[像素招式特效·第十三阶段] Z 招式',window.ZFX_COUNT,'个');
})();
/* ===== 第十三阶段 · Z招式结束 ===== */
/* ===== 第十三阶段 · 极巨招式特效（Kris 2026-11-06）：18 个极巨招式 + 32 个超极巨招式，每个单独画，GBA/NDS 像素风，3.5 秒
   每招三段：① 极巨能量 —— 天上压下红色的极巨云，出招者身上卷起红色能量；② 各自的招式：多半是在对手脚下 / 头上爆发的巨大自然现象；③ 命中：巨大的爆炸、闪屏、强震 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const DM=['#3a0010','#c01040','#ff4080','#ffd0e0'];          /* 极巨能量：红粉 */
 const WH=['#5a5a68','#d0d4e0','#f4f6fa','#ffffff'];
 const P=t=>t==='超能力'?['#4a0c48','#d03898','#ff9ae8','#ffe4f4']:(PAL[t]||WH);
 const GLD=['#4a3400','#c89a20','#ffe060','#fffbe0'], PNK=['#5a1838','#f06090','#ffb0d0','#fff0f8'], HT=['#5a0a28','#f04080','#ff9ac0','#ffffff'];
 const HIT=2300, TOT=3500;
 const zig=(c,x0,y0,x1,y1,P,w=3,n=6,amp=8)=>{ let px=x0, py=y0; const dx=x1-x0, dy=y1-y0, Ln=Math.hypot(dx,dy)||1, nx=-dy/Ln, ny=dx/Ln; for(let j=1;j<=n;j++){ const o=j<n?rr(-amp,amp):0, x=x0+dx*j/n+nx*o, y=y0+dy*j/n+ny*o; c.line(px,py,x,y,w+2,P[0]); c.line(px,py,x,y,w,P[1]); c.line(px,py,x,y,Math.max(1,w-2),P[3]); px=x; py=y; } };
 const twist=(c,x,y,h,w,t,P,n=10)=>{ for(let j=0;j<n;j++){ const yy=y-j*h/n, r=w*(.35+j/n*.65), a=t/40+j*.9; c.ring(x,yy,r,j%2?P[1]:P[2],3,.28); c.dot(x+Math.cos(a)*r,yy+Math.sin(a)*r*.28,4,P[3]); } };
 /* 对手脚下冲起的巨大柱子（半透明） */
 const pillar=(c,t,t0,t1,P,wk=.85)=>{ const {tx,ty,tw,th}=c; if(t<t0||t>t1) return; const q=ease(cl((t-t0)/220)), f=t>t1-250?cl((t1-t)/250):1, w=tw*wk*f, H=(ty+th*.55)*q; c.g.save(); c.g.globalAlpha=.6; c.r(tx-w/2,ty+th*.55-H,w,H,P[1]); c.g.globalAlpha=.75; c.r(tx-w/4,ty+th*.55-H,w/2,H,P[2]); c.g.restore(); c.r(tx-w/2,ty+th*.55-H,2,H,P[3]); c.r(tx+w/2-2,ty+th*.55-H,2,H,P[3]); c.ring(tx,ty+th*.55,w*.6,P[2],3,.3); };
 const ground=(c,t,t0,P)=>{ const {tx,ty,tw,th}=c; if(t<t0||t>t0+500) return; const q=(t-t0)/500; c.ring(tx,ty+th*.55,tw*(.3+q*.6),P[2],4,.3); for(let i=0;i<8;i++){ const a=i*.785; c.line(tx,ty+th*.55,tx+Math.cos(a)*tw*.7*q,ty+th*.55+Math.sin(a)*tw*.25*q,3,P[0]); } };
 const rain=(c,t,t0,t1,P,n=40,ang=.15)=>{ const {cw,ch}=c; if(t<t0||t>t1) return; for(let i=0;i<n;i++){ const q=((t-t0)/450+i/n)%1, x=((i*53)%n)/n*cw, y=q*ch; c.line(x,y,x+ang*12,y+12,2,P[2]); } };
 const spikes=(c,x,y,w,h,q,P,n=5)=>{ for(let i=0;i<n;i++){ const xx=x+(i-(n-1)/2)*w/n, hh=h*(1-Math.abs(i-(n-1)/2)/n*.8)*q, ww=w/n*.6; c.tri(xx-ww-2,y,xx+ww+2,y,xx,y-hh-3,P[0]); c.tri(xx-ww,y,xx+ww,y,xx,y-hh,P[1]); c.tri(xx-ww*.2,y,xx+ww*.6,y,xx,y-hh*.9,P[2]); } };

 /* ---------- 共用：极巨能量开场（0 ~ 1000） ---------- */
 function dIntro(c,t,TP){ const {fx,fy,fw,fh,cw}=c; if(t>2200) return; const g=cl(t/600), f=t>1900?cl((2200-t)/300):1;
  /* 天上的极巨云：一排红色的云团 */
  for(let i=0;i<9;i++){ const x=cw*i/8, y=6+Math.sin(i*1.7+t/400)*3; c.g.save(); c.g.globalAlpha=.75*g*f; c.disc(x,y,20,DM[0]); c.disc(x+8,y-3,15,DM[1]); c.disc(x-4,y+4,8,DM[2]); c.g.restore(); if(fl(t+i*60)&&i%3===0&&t>300) zig(c,x,18,x+rr(-10,10),40,DM,1,3,4); }
  if(t<1100){ for(let i=0;i<12;i++){ const q=((t/420)+i/12)%1, x=fx+Math.cos(i*1.9)*fw*.45, y=fy+fh*.45-q*fh*1.3; c.r(x-3,y,6,12*(1-q)+3,i%3?DM[2]:TP[2]); } for(let k=0;k<3;k++){ const a=t/150+k*2.1; c.arc(fx,fy,fw*.5,a,a+1.3,DM[1],5); c.arc(fx,fy,fw*.5,a+.15,a+1.15,DM[3],2); } }
  c.once(60,t,()=>glow(c.fromMe,DM[2],4,1000)); }
 /* ---------- 共用：命中 ---------- */
 function dHit(c,t,TP,rgb){ const {tx,ty,tw,th}=c; if(t>=HIT&&t<HIT+900){ const q=(t-HIT)/900; for(let k=0;k<2;k++) c.ring(tx,ty,tw*(.25+((q+k*.5)%1)*.55),k?DM[2]:TP[2],4-k); for(let i=0;i<12;i++){ const a=i*.524+.2, r1=tw*(.2+q*.2), r2=tw*(.35+q*.4); c.line(tx+Math.cos(a)*r1,ty+Math.sin(a)*r1*.8,tx+Math.cos(a)*r2,ty+Math.sin(a)*r2*.8,i%2?3:2,i%2?TP[2]:DM[3]); } }
  L.flash(c,t,HIT,rgb||'255,200,220',.22); impact(c,tx,ty,TP,t,HIT,2.4); impact(c,tx,ty,DM,t,HIT+450,1.4); burst(c,tx,ty,TP,'star',t,HIT+40,8,1.2);
  c.once(HIT,t,()=>{ L.shake(!c.fromMe,10,6,700); jolt(!c.fromMe,8,10,900); c.shake(800); }); c.once(HIT+450,t,()=>c.shake(400)); }
 const mk=(draw,TP,rgb)=>({hit:HIT,total:TOT,f:c=>t=>{ L.dim(c,t,0,3400,.55,'24,4,10'); dIntro(c,t,TP); draw(c,t,TP); dHit(c,t,TP,rgb); }});

 /* ---------- 18 个属性的基本画法（超极巨招式在这上面再加各自的特色） ---------- */
 const B={
  火:(c,t,P)=>{ const {tx,ty,tw,th,cw}=c; pillar(c,t,1500,3300,P); if(t>=1500&&t<3300) for(let i=0;i<10;i++){ const q=((t-1500)/450+i/10)%1; c.spr('flame',tx+(i-4.5)*tw*.1,ty+th*.5-q*(ty+th*.5),P,3-q*1.2); } if(t>=900&&t<3300){ const g=cl((t-900)/400); c.disc(cw-30,26,14*g,P[2]); c.disc(cw-30,26,10*g,P[3]); } ground(c,t,1400,P); },
  水:(c,t,P)=>{ const {tx,ty,tw,th}=c; pillar(c,t,1500,3300,P,.75); if(t>=1500&&t<3300) for(let i=0;i<12;i++){ const q=((t-1500)/500+i/12)%1, a=i*.52; c.spr('drop',tx+Math.cos(a)*tw*.5*q,ty+th*.5-q*(ty+th*.4),P,2.4); } rain(c,t,900,3300,P,36); ground(c,t,1400,P); },
  草:(c,t,P)=>{ const {tx,ty,tw,th,cw,ch}=c; if(t>=1400&&t<3300){ const q=ease(cl((t-1400)/500)), f=t>3050?cl((3300-t)/250):1; for(let k=0;k<7;k++){ const x=tx+(k-3)*tw*.22, h=th*(1.3-Math.abs(k-3)*.15)*q*f; let px=x, py=ty+th*.55; for(let i=1;i<=10;i++){ const p=i/10, nx2=x+Math.sin(p*5+k+t/200)*8, ny2=ty+th*.55-h*p; c.line(px,py,nx2,ny2,6-p*3,P[1]); c.line(px,py,nx2,ny2,2,P[2]); if(i%3===0) c.spr('leaf',nx2,ny2,P,2,k%2); px=nx2; py=ny2; } } } if(t>=900&&t<3300) for(let i=0;i<24;i++){ const x=cw*((i*37)%24)/24, y=ch*.75+((i*53)%10)*3; c.line(x,y,x-2,y-8,2,P[1]); c.line(x+3,y,x+4,y-6,2,P[2]); } ground(c,t,1400,P); },
  电:(c,t,P)=>{ const {tx,ty,tw,th,cw,ch}=c; for(let k=0;k<6;k++){ const s0=1400+k*150; if(t>s0&&t<s0+300) zig(c,tx+((k*37)%5-2)*tw*.2,10,tx+((k*23)%5-2)*tw*.1,ty+th*.3,P,k===5?8:5,9,16); } if(t>=1300&&t<3300) for(let i=0;i<10;i++){ const x=cw*((i*41)%10)/10+10; zig(c,x,ch*.75,x+20,ch*.8,P,1,3,4); } ground(c,t,1400,P); },
  冰:(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1400&&t<3300){ const q=ease(cl((t-1400)/500)), f=t>3050?cl((3300-t)/250):1; spikes(c,tx,ty+th*.55,tw*1.6,th*1.6*q*f,1,P,7); c.g.save(); c.g.globalAlpha=.35*q*f; c.r(tx-tw*.5,ty-th*.6,tw,th*1.15,P[2]); c.g.restore(); } if(t>=900&&t<3300) for(let i=0;i<20;i++){ const q=((t-900)/700+i/20)%1; c.disc(c.cw*((i*53)%20)/20,q*c.ch,3,P[3]); } },
  格斗:(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1300&&t<2400){ const q=t<1900?ease(cl((t-1300)/600))*.2:.2+ease(cl((t-1900)/400))*.8, y=-th*1.2+(ty+th*1.2)*q; c.spr('fist',tx,y,P,10); for(let i=1;i<6;i++) c.line(tx-20+i*8,y-th*.5-i*8,tx-20+i*8,y-th*.5-i*8-20,3,P[2]); } ground(c,t,2280,P); },
  毒:(c,t,P)=>{ const {tx,ty,tw,th}=c; pillar(c,t,1500,3300,P,.7); if(t>=1500&&t<3300) for(let i=0;i<10;i++){ const q=((t-1500)/550+i/10)%1; c.disc(tx+(i-4.5)*tw*.11+Math.sin(q*6+i)*4,ty+th*.5-q*(ty+th*.4),5+q*4,i%2?P[1]:P[2]); } ground(c,t,1400,P); },
  地面:(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1400&&t<3300){ const q=ease(cl((t-1400)/400)), f=t>3050?cl((3300-t)/250):1; spikes(c,tx,ty+th*.55,tw*1.8,th*1.5*q*f,1,P,7); } ground(c,t,1300,P); if(t>=1500&&t<3200) for(let i=0;i<12;i++){ const q=((t-1500)/600+i/12)%1; c.spr('rock',tx+(i-5.5)*tw*.16,ty+th*.5-Math.sin(q*Math.PI)*th*1.2,P,2.2); } },
  飞行:(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1300&&t<3300&&!(t>3150&&fl(t))){ const g=cl((t-1300)/400); twist(c,tx,ty+th*.6,(ty+th*.6)*g,tw*(.5+g*.4),t,P,14); for(let i=0;i<8;i++){ const a=t/50+i*.785; c.spr('feather',tx+Math.cos(a)*tw*.8,ty-((t/4+i*20)%(th*1.5))+th*.4,P,2); } } },
  超能力:(c,t,P)=>{ const {tx,ty,tw,th,cw,ch}=c; if(t>=1300&&t<3300){ const g=ease(cl((t-1300)/600)), f=t>3050?cl((3300-t)/250):1; c.g.save(); c.g.globalAlpha=.45*g*f; c.disc(tx,ty,tw*.7,P[2]); c.g.restore(); for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.7+k*.12)*g*f,P[k+1],2,.85); for(let i=0;i<8;i++){ const a=i*.785+t/300; c.spr('sparkle',tx+Math.cos(a)*tw*.85*g,ty+Math.sin(a)*th*.7*g,P,2); } } if(t>=900&&t<3300) for(let i=0;i<10;i++){ const q=((t-900)/800+i/10)%1; c.dot(cw*((i*37)%10)/10+8,ch*.8-q*20,3,P[2]); } },
  虫:(c,t,P)=>{ const {fx,fy,tx,ty,tw,th}=c; for(let i=0;i<26;i++){ const s0=1200+i*30, q=cl((t-s0)/700); if(q<=0||t>3300) continue; const a=i*.9+t/120, r=tw*(.35+(i%4)*.1), ex=tx+Math.cos(a)*r, ey=ty+Math.sin(a)*r*.7, x=fx+(ex-fx)*Math.min(1,q*1.3), y=fy+(ey-fy)*Math.min(1,q*1.3); c.disc(x,y,4,P[0]); c.disc(x,y,3,P[2]); c.dot(x-1,y-1,1,P[3]); } },
  岩石:(c,t,P)=>{ const {tx,ty,tw,th,cw,ch}=c; if(t>=1400&&t<3300){ const q=ease(cl((t-1400)/400)), f=t>3050?cl((3300-t)/250):1; spikes(c,tx,ty+th*.55,tw*1.7,th*1.7*q*f,1,P,5); } if(t>=900&&t<3300) for(let i=0;i<30;i++){ const q=((t-900)/600+i/30)%1, x=q*cw, y=ch*((i*37)%30)/30; c.dot(x,y,2,P[2]); } ground(c,t,1300,P); },
  幽灵:(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1300&&t<3300){ const g=ease(cl((t-1300)/600)), f=t>3050?cl((3300-t)/250):1, R=tw*.9*g*f, y=ty-th*.3; c.g.save(); c.g.globalAlpha=.6; c.disc(tx,y,R,P[0]); c.disc(tx,y+R*.6,R*.8,P[0]); c.g.restore(); c.disc(tx-R*.35,y-R*.1,R*.16,P[3]); c.disc(tx+R*.35,y-R*.1,R*.16,P[3]); c.disc(tx-R*.35,y-R*.1,R*.07,'#ff3050'); c.disc(tx+R*.35,y-R*.1,R*.07,'#ff3050'); for(let i=0;i<5;i++) c.tri(tx-R*.4+i*R*.2,y+R*.3,tx-R*.3+i*R*.2,y+R*.3,tx-R*.35+i*R*.2,y+R*.45,P[3]); } },
  龙:(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1300&&t<2400){ const q=ease(cl((t-1300)/1000)); for(let i=0;i<22;i++){ const p=Math.max(0,q-i*.03), x=tx+Math.sin(p*8)*tw*.5*(1-p), y=ty+th*.6-p*(ty+th*.9)+(p>.5?(p-.5)*2*(ty+th*.6):0), r=Math.max(3,16-i*.6); c.disc(x,y,r+1,P[0]); c.disc(x,y,r,i%2?P[1]:P[2]); } } ground(c,t,1300,P); },
  恶:(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1400&&t<3300){ const q=ease(cl((t-1400)/400)), f=t>3050?cl((3300-t)/250):1; for(let k=0;k<5;k++){ const x=tx+(k-2)*tw*.3, h=th*1.4*q*f*(1-Math.abs(k-2)*.15), y0=ty+th*.55; c.line(x,y0,x+(k-2)*6,y0-h,8,P[0]); c.line(x,y0,x+(k-2)*6,y0-h,4,P[1]); c.tri(x+(k-2)*6-6,y0-h,x+(k-2)*6+6,y0-h,x+(k-2)*12,y0-h-14,P[2]); } } ground(c,t,1300,P); },
  钢:(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1400&&t<3300){ const q=ease(cl((t-1400)/350)), f=t>3050?cl((3300-t)/250):1; for(let k=0;k<7;k++){ const a=-Math.PI/2+(k-3)*.32, L2=th*1.6*q*f, x0=tx, y0=ty+th*.55; c.tri(x0-5,y0,x0+5,y0,x0+Math.cos(a)*L2,y0+Math.sin(a)*L2,P[0]); c.tri(x0-3,y0,x0+3,y0,x0+Math.cos(a)*(L2-3),y0+Math.sin(a)*(L2-3),P[2]); } } ground(c,t,1300,P); },
  妖精:(c,t,P)=>{ const {tx,ty,tw,th,cw,ch}=c; pillar(c,t,1500,3300,P,.8); if(t>=1500&&t<3300) for(let i=0;i<12;i++){ const q=((t-1500)/600+i/12)%1; c.spr(i%2?'sparkle':'heart',tx+(i-5.5)*tw*.12,ty+th*.5-q*(ty+th*.4),i%2?P:HT,2.2); } if(t>=900&&t<3300){ c.g.save(); c.g.globalAlpha=.25; for(let i=0;i<8;i++) c.disc(cw*i/7,ch*.85,24,P[2]); c.g.restore(); } },
  一般:(c,t,P)=>{ const {fx,fy,tx,ty,tw,th}=c; L.beam(c,t,1300,2400,fx,fy,tx,ty,WH,28); if(t>=2300&&t<3300){ const q=(t-2300)/1000; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((q+k*.33)%1)*.6),k%2?WH[2]:DM[2],4,.85); } }
 };
 const Z={};
 Object.keys(B).forEach(ty=>{ Z[MX[ty]]=mk(B[ty],P(ty)); });

 /* ---------- 32 个超极巨招式：在属性的基本画法上，加上各自宝可梦的特色 ---------- */
 const gm=(ty,extra,TP,rgb)=>mk((c,t,P0)=>{ B[ty](c,t,P0); extra(c,t,P0); },TP||P(ty),rgb);
 const fall=(c,t,t0,n,draw,spread=1.2)=>{ const {tx,ty,tw,th}=c; for(let i=0;i<n;i++){ const s0=t0+i*45, q=cl((t-s0)/450); if(q<=0||q>=1) continue; draw(tx+((i*37)%n/n*2-1)*tw*spread,-20+(ty+th*.3+20)*q,i,q); } };
 const G2={
  '超极巨灰飞鞭':gm('草',(c,t,P)=>{ const {tx,ty,tw,th}=c; for(let k=0;k<4;k++){ const s0=1500+k*180; if(t>s0&&t<s0+300) L.slash(c,tx+(k%2?1:-1)*tw*.8,ty-th*.6,tx-(k%2?1:-1)*tw*.8,ty+th*.5,cl((t-s0)/100),P,12); } }),
  '超极巨地狱灭焰':gm('火',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1500&&t<3300) for(let i=0;i<14;i++){ const a=t/80+i*.449; c.spr('flame',tx+Math.cos(a)*tw*.9,ty+th*.3+Math.sin(a)*th*.3,P,3); } }),
  '超极巨炮水':gm('水',(c,t,P)=>{ const {fx,fy,fw,fh,tx,ty}=c; for(let k=0;k<4;k++){ const s0=1300+k*180; L.beam(c,t,s0,s0+500,fx+(k%2?1:-1)*fw*.3,fy-fh*.4,tx,ty,P,14); } }),
  '超极巨蝶影蛊惑':gm('虫',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1400&&t<3300) for(let i=0;i<36;i++){ const q=((t-1400)/700+i/36)%1; c.dot(tx+((i*53)%36/18-1)*tw*.8+Math.sin(q*8+i)*6,ty-th*.9+q*th*1.5,3,['#e060ff','#ffe060','#60d0ff'][i%3]); } c.spr('wingL',tx-tw*.6,ty-th*.6,['#3a1a4a','#a060e0','#e0b0ff','#fff'],6); c.spr('wingL',tx+tw*.6,ty-th*.6,['#3a1a4a','#a060e0','#e0b0ff','#fff'],6,1); }),
  '超极巨万雷轰顶':gm('电',(c,t,P)=>{ const {tx,ty,tw,cw}=c; for(let k=0;k<10;k++){ const s0=1500+k*70; if(t>s0&&t<s0+200) zig(c,cw*((k*37)%10)/10,10,tx+((k*23)%7-3)*tw*.15,c.ty+c.th*.4,P,4,8,14); } }),
  '超极巨换金术':gm('一般',(c,t,P)=>fall(c,t,1500,26,(x,y,i)=>c.spr('coin',x,y,GLD,3))),
  '超极巨会心一击':gm('格斗',(c,t,P)=>{ if(t>=2300&&t<3200) c.spr('star',c.tx+c.tw*.4,c.ty-c.th*.5,GLD,fl(t)?5:4); }),
  '超极巨幻影幽魂':gm('幽灵',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1800&&t<3300) for(let i=0;i<6;i++){ const a=i*1.05+t/400; c.line(tx+Math.cos(a)*tw*1.1,ty+Math.sin(a)*th*.8,tx+Math.cos(a)*tw*.4,ty+Math.sin(a)*th*.3,5,P[1]); c.disc(tx+Math.cos(a)*tw*.4,ty+Math.sin(a)*th*.3,5,P[2]); } }),
  '超极巨激漩泡涡':gm('水',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1500&&t<3300){ const g=cl((t-1500)/300); for(let j=0;j<10;j++) c.ring(tx,ty+th*.5-j*th*.15,tw*(.3+j*.07)*g,j%2?P[1]:P[2],3,.3); } }),
  '超极巨极光旋律':gm('冰',(c,t,P)=>{ const {tx,ty,tw,cw}=c, RB=['#80ffd0','#80d0ff','#d090ff','#ff90d0']; if(t>=1000&&t<3300){ c.g.save(); c.g.globalAlpha=.4; for(let i=0;i<24;i++){ const x=cw*i/24, h=40+Math.sin(i*.7+t/200)*14; c.r(x,10,cw/24+1,h,RB[(i+(t/120|0))%4]); } c.g.restore(); } }),
  '超极巨亲密接触':gm('一般',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1500&&t<3300) for(let i=0;i<10;i++){ const q=((t-1500)/700+i/10)%1, a=i*.63; c.spr('heart',tx+Math.cos(a)*tw*.7,ty+Math.sin(a)*th*.5-q*10,HT,2.6); } }),
  '超极巨资源再生':gm('一般',(c,t,P)=>fall(c,t,1500,20,(x,y,i)=>{ c.disc(x,y,7,'#5a0a2a'); c.disc(x,y,6,['#e04070','#f0c030','#60b0f0'][i%3]); c.r(x-1,y-11,2,4,'#3a8a20'); })),
  '超极巨臭气冲天':gm('毒',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1500&&t<3300) for(let i=0;i<10;i++){ const q=((t-1500)/800+i/10)%1; c.g.save(); c.g.globalAlpha=.6*(1-q); c.disc(tx+(i-4.5)*tw*.15,ty-q*th*1.2,10+q*10,'#7a6a40'); c.g.restore(); } }),
  '超极巨液金熔击':gm('钢',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1400&&t<3300) for(let i=0;i<8;i++){ const x=tx+(i-3.5)*tw*.18, L2=th*1.1*cl((t-1400-i*50)/500); c.r(x-4,ty-th*.7,8,L2,'#c08030'); c.r(x-2,ty-th*.7,4,L2,'#ffd080'); c.disc(x,ty-th*.7+L2,5,'#e0a040'); } }),
  '超极巨狂擂乱打':gm('草',(c,t,P)=>{ const {tx,ty,tw,th}=c; for(let k=0;k<6;k++){ const s0=1400+k*150, q=cl((t-s0)/150); if(q>0&&q<1) c.ring(tx,ty+th*.55,tw*(.4+q*.6),'#a06030',5,.3); c.once(s0,t,()=>jolt(!c.fromMe,4,2,120)); } if(t>=1300&&t<2400) c.spr('note',c.fx,c.fy-c.fh*.6-((t/4)%20),P,3); }),
  '超极巨破阵火球':gm('火',(c,t,P)=>{ const {fx,fy,tx,ty}=c; L.shot(c,t,1300,600,P,0,60,(x,y)=>{ c.disc(x,y,18,'#3a1a08'); c.disc(x,y,16,'#e04010'); c.disc(x-4,y-4,6,'#ffd060'); for(let i=0;i<6;i++) c.spr('flame',x+Math.cos(i+t/60)*20,y+Math.sin(i+t/60)*20,P,2); }); }),
  '超极巨狙击神射':gm('水',(c,t,P)=>{ const {fx,fy,tx,ty,tw}=c; if(t>=1000&&t<1800){ c.ring(tx,ty,tw*(.8-cl((t-1000)/700)*.5),'#e02020',2); c.line(tx-tw*.6,ty,tx+tw*.6,ty,1,'#e02020'); c.line(tx,ty-tw*.6,tx,ty+tw*.6,1,'#e02020'); } L.beam(c,t,1800,2400,fx,fy,tx,ty,P,8); }),
  '超极巨旋风袭卷':gm('飞行',(c,t,P)=>{ const {tx,ty,tw,th}=c; for(let k=-1;k<=1;k+=2) if(t>=1500&&t<3300) twist(c,tx+k*tw*.8,ty+th*.6,th*1.4,tw*.4,t+k*200,P,9); }),
  '超极巨星光引力':gm('超能力',(c,t,P)=>fall(c,t,1500,18,(x,y)=>c.spr('star',x,y,GLD,3))),
  '超极巨岩阵以待':gm('水',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1800&&t<3300) for(let i=0;i<10;i++){ const a=i*.628+t/500; c.spr('rock',tx+Math.cos(a)*tw*.7,ty+Math.sin(a)*th*.5,PAL.岩石,2.8); } },P('岩石')),
  '超极巨炎石喷发':gm('岩石',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1600&&t<3300) for(let i=0;i<12;i++){ const q=((t-1600)/700+i/12)%1, a=-Math.PI*(.15+i*.06); c.spr(i%2?'flame':'rock',tx+Math.cos(a)*q*tw,ty+th*.5+Math.sin(a)*q*th*1.6+q*q*th,i%2?PAL.火:P,2.6); } }),
  '超极巨酸不溜丢':gm('草',(c,t,P)=>fall(c,t,1500,14,(x,y)=>{ c.disc(x,y,8,'#3a0808'); c.disc(x,y,7,'#c02020'); c.dot(x-2,y-2,3,'#ff9090'); c.r(x-1,y-11,2,4,'#3a2408'); })),
  '超极巨蜜集大成':gm('草',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1500&&t<3300) for(let i=0;i<8;i++){ const x=tx+(i-3.5)*tw*.18, L2=th*cl((t-1500-i*50)/500); c.r(x-4,ty-th*.6,8,L2,'#c07020'); c.r(x-2,ty-th*.6,4,L2,'#f0b060'); c.disc(x,ty-th*.6+L2,5,'#e09030'); } }),
  '超极巨沙尘漫天':gm('地面',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1500&&t<3300) twist(c,tx,ty+th*.6,th*1.7,tw*.9,t,PAL.地面,12); }),
  '超极巨电击腐蚀':gm('电',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1600&&t<3300) for(let i=0;i<6;i++){ const q=((t-1600)/500+i/6)%1; c.ring(tx+(i-2.5)*tw*.18,ty+th*.1-q*th*.5,3+q*4,'#a0ff60',2); } }),
  '超极巨百火焚野':gm('火',(c,t,P)=>{ const {cw,ch}=c; if(t>=1600&&t<3300) for(let i=0;i<16;i++){ const q=((t-1600)/500+i/16)%1; c.spr('flame',cw*((i*37)%16)/16+10,ch*.85-q*20,P,2.6-q); } }),
  '超极巨天谴雷诛':gm('妖精',(c,t,P)=>{ const {tx,ty,tw,th}=c, PK=['#5a1838','#f060c0','#ffb0e8','#ffffff']; for(let k=0;k<5;k++){ const s0=1500+k*150; if(t>s0&&t<s0+250) zig(c,tx+(k-2)*tw*.25,10,tx+(k-2)*tw*.1,ty+th*.3,PK,6,9,14); } if(t>=1900&&t<2400){ const q=ease(cl((t-1900)/300)), y=-th+(ty-th*.2+th)*q; c.r(tx-tw*.3,y-th*.3,tw*.6,th*.3,'#c0a0b0'); c.r(tx-4,y,8,th*.4,'#806070'); } }),
  '超极巨睡魔降临':gm('恶',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1600&&t<3300) for(let i=0;i<3;i++){ const q=((t-1600)/600+i/3)%1; c.spr('z',tx+tw*.3+q*14,ty-th*.6-q*22,P,2.4+q); } }),
  '超极巨万众甜心':gm('妖精',(c,t,P)=>fall(c,t,1500,18,(x,y,i)=>{ c.disc(x,y,8,'#fff0f8'); c.disc(x,y-4,5,['#ff9ac0','#ffe060','#a0e0ff'][i%3]); c.dot(x,y-9,3,'#e02040'); })),
  '超极巨钢铁阵法':gm('钢',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=1800&&t<3300) for(let i=0;i<8;i++){ const x=tx+(i-3.5)*tw*.28; c.tri(x-5,ty+th*.6,x+5,ty+th*.6,x,ty+th*.6-16,P[2]); } }),
  '超极巨永劫轰击':gm('龙',(c,t,P)=>{ const {fx,fy,fw,fh,tx,ty}=c; L.beam(c,t,1400,2600,fx,fy-fh*.3,tx,ty,P,26); }),
  '超极巨夺命一击':gm('恶',(c,t,P)=>{ const {tx,ty,tw,th}=c; if(t>=2000&&t<2600&&!(t>2500&&fl(t))) L.slash(c,tx+tw*.8,ty-th*.8,tx-tw*.8,ty+th*.7,cl((t-2000)/150),P,18); })
 };
 Object.keys(G2).forEach(n=>{ Z[n]=G2[n]; });

 /* ---------- 注册 ---------- */
 Object.keys(Z).forEach(n=>{ const a=Z[n], k='z:'+n; FXF[k]=(h,f,t)=>G.gRun(h,f,t,a.total,a.f); FXDUR[k]={hit:a.hit,total:a.total}; });
 window.MAXFX_COUNT=Object.keys(Z).length;
 console.info('[像素招式特效·第十三阶段] 极巨招式',window.MAXFX_COUNT,'个');
})();
/* ===== 第十三阶段 · 极巨招式结束 ===== */
/* ===== 第十三阶段 · 两回合招式（Kris 2026-11-06）：飞翔、潜水、挖洞
   第 1 回合：飞上高空 / 潜入水中 / 钻进地底，身影消失，这回合对手的招式大多打不中（几个例外可以打中，还会伤害加倍）；
   第 2 回合：从对手头上俯冲下来 / 从对手脚下的水里 / 地里冲出来命中，再回到原位。
   画面：第 1 回合放「消失」的特效，之后身影一直藏着（.gsp.semi），直到第 2 回合的特效开始，宝可梦本身从天上 / 地下冲向对手 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,spEl,rr,cl,ease}=G, fl=L.fl;
 const FLY=PAL.飞行, GRD=PAL.地面, WAT=PAL.水, WND=['#5a7a6a','#c8f0e0','#f0fff8','#ffffff'], DIRT=['#2a1606','#6a4018','#a87838','#e0c080'];
 const SEMI={19:'fly',291:'dive',91:'dig'};
 window.SEMI_MV=SEMI;
 /* 第 1 回合的提示、哪些招式打得中、伤害加倍（照原作） */
 const MSG=window.SEMI_MSG={19:'飞上了高空！',291:'潜入了水中！',91:'钻进了地底！'}, WHERE=window.SEMI_WHERE={19:'在高空中',291:'在水中',91:'在地底下'};
 const CANHIT=window.SEMI_CANHIT={19:new Set([16,239,87,327,479,542,614]),291:new Set([57,250]),91:new Set([89,222,90])}, DBL=window.SEMI_DBL={19:new Set([16,239]),291:new Set([57,250]),91:new Set([89,222])};
 Object.keys(MSG).forEach(k=>{ TWOTURN[k]=MSG[k]; });

 /* ---- 身影：藏起来 / 露出来。semiVis 由特效控制（特效关掉时由回放直接设），渲染后套上 .semi ---- */
 const vis=(b,me,on)=>{ if(!b) return; b.semiVis=b.semiVis||{me:0,foe:0}; b.semiVis[me?'me':'foe']=on?1:0; semiApply(); };
 window.semiVis=vis;
 function semiApply(){ const b=B; if(!b) return; const s=b.semiVis||{};
  [['me',b.me],['foe',b.foe]].forEach(([k,o])=>{ const el=document.querySelector('#battle .gsp.'+k); if(!el) return; const on=!!s[k]&&(b.busy||!!(o&&SEMI[o._chg])); el.classList.toggle('semi',on); if(!on&&s[k]&&!b.busy) s[k]=0; }); }
 { const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ semiApply(); }catch(e){} return r; }; }
 const st=document.createElement('style'); st.textContent='#battle .garena .gsp.semi img.gs{opacity:0}'; document.head.appendChild(st);

 /* ---- 宝可梦本身的动作（Web Animations，叠加在原来的 transform 上；翻转 / 极巨化放大时换算位移） ---- */
 const anims=window.SEMI_ANIMS=window.SEMI_ANIMS||new WeakMap();   /* 和弹跳 / 暗影潜袭那段共用：第 2 回合要能清掉第 1 回合停在「消失」那一格的动画 */
 function sprAnim(me,frames,dur,keep){ const im=spEl(me); if(!im) return null; (anims.get(im)||[]).forEach(a=>{ try{ a.cancel(); }catch(e){} }); anims.set(im,[]);
  let sx=1, sy=1; try{ const tf=getComputedStyle(im).transform; if(tf&&tf!=='none'){ const m=new DOMMatrix(tf); sx=m.a||1; sy=m.d||1; } }catch(e){}
  const kf=frames.map(f=>({transform:`translate(${(f.x||0)/sx}px,${(f.y||0)/sy}px) scale(${f.sx||1},${f.sy||1})`,opacity:f.o==null?1:f.o,offset:f.k}));
  try{ const a=im.animate(kf,{duration:dur,composite:'add',fill:keep?'forwards':'none',easing:'linear'}); anims.get(im).push(a); return a; }catch(e){ return null; } }
 const rel=me=>{ const a=spEl(me), b=spEl(!me); if(!a||!b) return null; (anims.get(a)||[]).forEach(x=>{ try{ x.cancel(); }catch(e){} }); const r=a.getBoundingClientRect(), t=b.getBoundingClientRect(), h=document.querySelector('#battle .garena').getBoundingClientRect();
  return {cx:(t.left+t.width/2)-(r.left+r.width/2), cy:(t.top+t.height/2)-(r.top+r.height/2), by:t.bottom-r.bottom, up:r.bottom-h.top+20, h:r.height}; };

 const dirt=(c,x,y,t,t0,n,w,P=DIRT,up=1)=>{ if(t<t0||t>t0+700) return; const q=(t-t0)/700; for(let i=0;i<n;i++){ const a=-Math.PI*(.12+.76*((i*.618)%1)), v=w*(.6+((i*.37)%1)*.8), x2=x+Math.cos(a)*v*q, y2=y+Math.sin(a)*v*q*1.4*up+q*q*w*1.3; c.r(x2-2,y2-2,4+(i%2)*2,4,P[i%3+1]); } };
 const drops=(c,x,y,t,t0,n,w,P=WAT)=>{ if(t<t0||t>t0+650) return; const q=(t-t0)/650; for(let i=0;i<n;i++){ const a=-Math.PI*(.1+.8*((i*.618)%1)), v=w*(.5+((i*.41)%1)*.9), x2=x+Math.cos(a)*v*q, y2=y+Math.sin(a)*v*q*1.6+q*q*w*1.4; c.spr('drop',x2,y2,P,2); } };
 const hole=(c,x,y,w,q,P=DIRT)=>{ if(q<=0) return; const rx=w*q, ry=Math.max(2,w*.28*q); for(let yy=-ry;yy<=ry;yy++){ const xx=rx*Math.sqrt(1-(yy*yy)/(ry*ry)); c.r(x-xx-2,y+yy,xx*2+4,1,P[1]); c.r(x-xx,y+yy,xx*2,1,'#140a02'); } c.arc(x,y,rx+2,Math.PI*1.05,Math.PI*1.95,P[2],2); };
 const pool=(c,x,y,w,q,t)=>{ if(q<=0) return; for(let k=0;k<3;k++) c.ring(x,y,w*q*(.5+k*.25)+Math.sin(t/120+k)*2,k?WAT[2]:WAT[1],2,.28); };
 const spark=(c,x,y,t,t0,P)=>{ if(t<t0||t>t0+500) return; const q=(t-t0)/500; for(let i=0;i<6;i++){ const a=i*1.05+.3; c.spr('sparkle',x+Math.cos(a)*24*q,y+Math.sin(a)*18*q-q*10,P,2); } };

 const A={};
 /* ---------- 第 1 回合 ---------- */
 A['semi1:19']={hit:600,total:1000,f:c=>{ const {fx,fy,fw,fh,fromMe}=c, R=rel(fromMe);
   c.once(0,0,()=>{ if(R) sprAnim(fromMe,[{y:0,k:0},{y:8,sy:.85,k:.18},{y:-R.up*.15,sy:1.1,k:.32},{y:-R.up,sy:1.15,o:1,k:.62},{y:-R.up,o:0,k:1}],1000,true); });
   return t=>{ const g=fy+fh*.45;
    if(t<420){ const q=t/420; c.ring(fx,g,fw*(.25+q*.5),WND[1],3,.3); c.ring(fx,g,fw*(.15+q*.35),WND[2],2,.3); }
    dirt(c,fx,g,t,120,10,fw*.6,WND);
    if(t>=150&&t<720){ const q=ease(cl((t-150)/470)); for(let i=0;i<7;i++){ const x=fx+(i-3)*fw*.12, y=fy-q*(fy+20)+((i*29)%30); c.line(x,y+12,x,y+12+26+q*22,i%2?2:3,i%2?WND[1]:WND[2]); } for(let i=0;i<4;i++) c.spr('feather',fx+Math.sin(t/90+i*1.6)*fw*.4,g-((t-150)/2+i*25)%(fh*1.3),FLY,2); }
    if(t>=650&&t<1000){ const q=(t-650)/350; c.spr('sparkle',fx,Math.max(6,10+q*4),FLY,2+(fl(t)?1:0)); }   /* 天上一闪：飞到了高空 */
    c.once(700,t,()=>vis(B,fromMe,1)); }; }};
 A['semi1:291']={hit:600,total:1100,f:c=>{ const {fx,fy,fw,fh,fromMe}=c, R=rel(fromMe);
   c.once(0,0,()=>{ if(R) sprAnim(fromMe,[{y:0,k:0},{y:-R.h*.12,sy:1.08,k:.22},{y:R.h*.25,sy:.8,o:.8,k:.5},{y:R.h*.55,sy:.6,o:0,k:.68},{y:R.h*.55,o:0,k:1}],1100,true); });
   return t=>{ const g=fy+fh*.45;
    pool(c,fx,g,fw*.6,cl(t/250)*(t<950?1:cl((1100-t)/150)),t);
    if(t>=150&&t<650){ const q=cl((t-150)/200)*(t<450?1:cl((650-t)/200)); for(let k=-1;k<=1;k++){ const h=fh*(.7-Math.abs(k)*.25)*q; c.r(fx+k*fw*.28-5,g-h,10,h,WAT[1]); c.r(fx+k*fw*.28-2,g-h,4,h,WAT[2]); c.disc(fx+k*fw*.28,g-h,6*q,WAT[3]); } }
    drops(c,fx,g-fh*.3,t,250,12,fw*.7); drops(c,fx,g,t,620,8,fw*.5);
    if(t>=700&&t<1100) for(let i=0;i<4;i++){ const q=((t-700)/400+i/4)%1; c.ring(fx+(i-1.5)*fw*.18,g-q*fh*.4,2+q*2,WAT[3],1); }   /* 冒泡：潜在水里 */
    c.once(760,t,()=>vis(B,fromMe,1)); }; }};
 A['semi1:91']={hit:600,total:1100,f:c=>{ const {fx,fy,fw,fh,fromMe}=c, R=rel(fromMe);
   c.once(0,0,()=>{ if(R) sprAnim(fromMe,[{y:0,k:0},{x:-3,y:2,k:.08},{x:3,y:4,k:.16},{x:-3,y:8,k:.24},{y:R.h*.3,sy:.8,o:.9,k:.45},{y:R.h*.6,sy:.55,o:0,k:.66},{y:R.h*.6,o:0,k:1}],1100,true); });
   return t=>{ const g=fy+fh*.45;
    hole(c,fx,g,fw*.38,cl((t-80)/250)*(t<900?1:cl((1100-t)/200)));
    dirt(c,fx,g,t,180,14,fw*.7); dirt(c,fx,g,t,480,12,fw*.6); dirt(c,fx,g,t,720,6,fw*.4);
    c.once(180,t,()=>c.shake(200)); c.once(760,t,()=>vis(B,fromMe,1)); }; }};

 /* ---------- 第 2 回合：宝可梦本身冲出来命中，再回到原位 ---------- */
 const back=(R,k0)=>[{x:R.cx*.92,y:R.cy-R.h*.1,o:1,k:k0+.08},{x:R.cx*.5,y:-R.h*.35,k:k0+.28},{x:0,y:0,k:Math.min(1,k0+.5)}];
 A['semi2:19']={hit:560,total:1500,f:c=>{ const {tx,ty,tw,th,fromMe,ux}=c, R=rel(fromMe), HIT=560;
   c.once(0,0,()=>{ vis(B,fromMe,0); if(R) sprAnim(fromMe,[{x:R.cx-ux*20,y:-R.up,o:0,k:0},{x:R.cx-ux*20,y:-R.up,o:1,k:.06},{x:R.cx*.95,y:R.cy-R.h*.35,sy:1.12,k:.3},{x:R.cx*.92,y:R.cy-R.h*.05,sy:.92,k:.373},...back(R,.373)],1500); });
   return t=>{ if(t<HIT){ const q=ease(cl(t/HIT)), x=tx-ux*20, y=-20+(ty+20)*q; for(let i=1;i<7;i++){ const yy=y-i*16; c.line(x-14,yy,x-14,yy-12,2,WND[2]); c.line(x+14,yy,x+14,yy-12,2,WND[3]); c.line(x,yy-4,x,yy-14,3,FLY[2]); } }
    if(t>=HIT&&t<HIT+500){ const q=(t-HIT)/500; c.ring(tx,ty+th*.4,tw*(.3+q*.6),WND[2],3,.3); }
    impact(c,tx,ty,FLY,t,HIT,1.5); burst(c,tx,ty,FLY,'feather',t,HIT+20,8,1.2); spark(c,tx,ty-th*.2,t,HIT+500,FLY);
    c.once(HIT,t,()=>{ jolt(!fromMe,7,6,450); c.shake(300); }); }; }};
 A['semi2:291']={hit:620,total:1550,f:c=>{ const {tx,ty,tw,th,fromMe}=c, R=rel(fromMe), HIT=620, g=ty+th*.45;
   c.once(0,0,()=>{ vis(B,fromMe,0); if(R) sprAnim(fromMe,[{x:R.cx,y:R.by+R.h*.5,sy:.6,o:0,k:0},{x:R.cx,y:R.by+R.h*.4,sy:.6,o:0,k:.25},{x:R.cx,y:R.by-R.h*.05,sy:1.1,o:1,k:.36},{x:R.cx*.96,y:R.by-R.h*.45,k:.42},...back(R,.42)],1550); });
   return t=>{ pool(c,tx,g,tw*.6,cl(t/250)*(t<1300?1:cl((1550-t)/250)),t);
    if(t<HIT) for(let i=0;i<6;i++){ const q=((t/350)+i/6)%1; c.ring(tx+(i-2.5)*tw*.14,g-q*th*.5,2+q*3,WAT[3],1); }   /* 对手脚下冒水泡 */
    if(t>=HIT-60&&t<HIT+500){ const q=cl((t-HIT+60)/160)*(t<HIT+300?1:cl((HIT+500-t)/200)), h=th*1.5*q; c.g.save(); c.g.globalAlpha=.75; c.r(tx-tw*.3,g-h,tw*.6,h,WAT[1]); c.r(tx-tw*.16,g-h,tw*.32,h,WAT[2]); c.g.restore(); c.disc(tx,g-h,tw*.22*q,WAT[3]); }
    drops(c,tx,g-th*.6,t,HIT,16,tw*.9); impact(c,tx,ty,WAT,t,HIT,1.5); spark(c,tx,ty-th*.2,t,HIT+550,WAT);
    c.once(HIT,t,()=>{ jolt(!fromMe,7,6,450); c.shake(300); }); }; }};
 A['semi2:91']={hit:620,total:1550,f:c=>{ const {tx,ty,tw,th,fromMe}=c, R=rel(fromMe), HIT=620, g=ty+th*.45;
   c.once(0,0,()=>{ vis(B,fromMe,0); if(R) sprAnim(fromMe,[{x:R.cx,y:R.by+R.h*.5,sy:.6,o:0,k:0},{x:R.cx,y:R.by+R.h*.4,sy:.6,o:0,k:.25},{x:R.cx,y:R.by-R.h*.05,sy:1.1,o:1,k:.36},{x:R.cx*.96,y:R.by-R.h*.45,k:.42},...back(R,.42)],1550); });
   return t=>{ if(t>=150&&t<HIT){ const q=(t-150)/(HIT-150); for(let i=0;i<5;i++){ const a=i*1.26; c.line(tx,g,tx+Math.cos(a)*tw*.45*q,g+Math.sin(a)*tw*.12*q,2,DIRT[1]); } c.once(200,t,()=>jolt(!fromMe,3,2,300)); }   /* 对手脚下地面裂开、震动 */
    hole(c,tx,g,tw*.4,cl((t-HIT+80)/150)*(t<1300?1:cl((1550-t)/250)));
    dirt(c,tx,g,t,HIT-40,18,tw*.9); dirt(c,tx,g,t,HIT+250,10,tw*.6); impact(c,tx,ty,GRD,t,HIT,1.5); spark(c,tx,ty-th*.2,t,HIT+550,GRD);
    c.once(HIT,t,()=>{ jolt(!fromMe,8,5,450); c.shake(350); }); }; }};

 Object.keys(A).forEach(k=>{ const a=A[k]; FXF[k]=(h,f,t)=>G.gRun(h,f,t,a.total,a.f); FXDUR[k]={hit:a.hit,total:a.total}; });

 /* ---------- 战斗规则 ---------- */
 /* 蓄力那一回合 / 放出来那一回合，记下要放哪段特效（beat 读 b.curSemi） */
 { const _bt=beat; beat=function(){ const b=B, s=b&&b.curSemi; if(b) b.curSemi=null; const n0=b&&b.beats?b.beats.length:0; const r=_bt.apply(this,arguments); if(s&&b&&b.beats&&b.beats.length>n0) b.beats[b.beats.length-1].semi=s; return r; }; }
 const isGim=sh=>/Z招式|极巨/.test(sh&&sh.tag||'');
 { const _hb=hitBy; hitBy=function(att,def,sh,mine){ const b=B; if(!b) return _hb.apply(this,arguments);
    const nm=(mine?'':'对方的 ')+SP[att.id][0], dn=(mine?'对方的 ':'')+SP[def.id][0];
    /* 对手在天上 / 水里 / 地底：大多数招式打不中，几个例外打得中，有的伤害加倍 */
    const k=def._chg, real=att._chg&&MV[att._chg]?att._chg:sh.id;
    if(SEMI[k]&&CANHIT[k]&&sh.pow>0&&!(att===def)){ if(!CANHIT[k].has(real)&&!isGim(sh)){ b.curMv=null; b.log.push(`${nm} 使用了 ${MV[real]?MV[real][0]:sh.name}，但是 ${dn} ${WHERE[k]}，没有打中！`); if(att._chg===real) att._chg=0; beat(mine,0); return 0; }
      if(DBL[k]&&DBL[k].has(real)) sh={...sh,pow:sh.pow*2}; }
    if(SEMI[sh.id]&&!isGim(sh)&&att._chg!==sh.id&&!(att._chg&&MV[att._chg])) b.curSemi='semi1:'+sh.id;   /* 第 1 回合：消失 */
    else if(att._chg&&SEMI[att._chg]) b.curSemi='semi2:'+att._chg;                         /* 第 2 回合：冲出来 */
    const d=_hb.apply(this,[att,def,sh,mine]); b.curSemi=null; return d; }; }
 /* 换下场 / 倒下：两回合招式取消 */
 const clr=o=>{ if(o&&SEMI[o._chg]) o._chg=0; };
 if(typeof bSwitch==='function'){ const _s=bSwitch; bSwitch=function(){ if(B){ clr(B.me); if(B.semiVis) B.semiVis.me=0; } return _s.apply(this,arguments); }; }
 console.info('[像素招式特效·第十三阶段] 两回合招式：飞翔 / 潜水 / 挖洞');
 /* 双打里蓄力是「打自己」：出招点和目标是同一只，这时 c.tx 才是身体正中（c.fx 是往前挪过的出招点），蓄力特效都用它对准（Kris 2026-12-18） */
 window.chgSelf=c=>!!(window.__dmap&&window.__dmap.me===window.__dmap.foe);
 /* 日光束 / 日光刃 第 1 回合「吸收了光！」（Kris 2026-11-29）：天上射下几道阳光、光点从四周被吸进身体，身上的光越聚越亮，最后一闪 */
 { const SUN=['#7a5a10','#ffd84a','#fff2a8','#ffffff'], TOT=1250;
   const chg=c=>{ const {fw,fh}=c, fx=chgSelf(c)?c.tx:c.fx-(c.ux>=0?1:-1)*fw*.3, fy=c.fy+fh*.05, R=Math.max(fw,fh)*.55, P=[...Array(22)].map((_,i)=>({a:i*2.399,d:R*(1.1+((i*37)%10)/10),t0:(i*53)%520}));
     return t=>{ const g=c.g, q=cl(t/900), out=t>1050?cl((TOT-t)/200):1;
       g.save(); g.globalAlpha=.18*q*out; c.r(0,0,g.canvas.width,g.canvas.height,SUN[1]); g.restore();   /* 整个画面变得有点亮 */
       for(let i=0;i<4;i++){ const x=fx+(i-1.5)*fw*.22, w=3+((t/90+i)%3), a=(.35+.25*Math.sin(t/120+i))*q*out; g.save(); g.globalAlpha=a; c.line(x+(i-1.5)*14,0,x,fy,w+3,SUN[1]); c.line(x+(i-1.5)*14,0,x,fy,w,SUN[2]); g.restore(); }   /* 天上射下来的阳光 */
       P.forEach(p=>{ const k=((t-p.t0)/700); if(k<0||k>1||t>1000) return; const d=p.d*(1-ease(k)), x=fx+Math.cos(p.a)*d, y=fy+Math.sin(p.a)*d*.8; { const z=k>.7?2:3; c.r(x-z/2,y-z/2,z,z,k>.5?SUN[3]:SUN[2]); } });   /* 光点被吸进去 */
       const r=fw*.06+fw*.14*q, pul=1+.08*Math.sin(t/60); g.save(); g.globalAlpha=.22*out; c.disc(fx,fy,r*1.6*pul,SUN[1]); g.globalAlpha=.35*out; c.disc(fx,fy,r*pul,SUN[2]); g.globalAlpha=.7*out; c.disc(fx,fy,r*.35,SUN[3]); g.restore();   /* 身上越来越亮 */
       if(t>950&&t<1150){ const k=(t-950)/200; g.save(); g.globalAlpha=1-k; c.ring(fx,fy,fw*(.4+k*.6),SUN[3],3); g.restore(); } }; };
   [76,669].forEach(id=>{ FXF['chg:'+id]=(h,f,t)=>G.gRun(h,f,t,TOT,chg); FXDUR['chg:'+id]={hit:TOT-100,total:TOT}; }); }
/* 神鸟猛击 第 1 回合「被强烈的光芒包围了！」（Kris 2026-12-10）：身体四周冒出白金色的光芒，光柱一道道往外射、光点往上飘，光越来越强，最后一闪 */
 { const SKY=['#8a6a20','#ffe680','#fff6c8','#ffffff'], TOT=1300;
   const chg=c=>{ const {fw,fh}=c, fx=chgSelf(c)?c.tx:c.fx+(c.ux>=0?0:fw*.3), fy=c.fy+fh*.05, R=Math.max(fw,fh)*.55, P=[...Array(18)].map((_,i)=>({x:((i*41)%100)/100-.5,t0:(i*67)%800,s:2+(i%3)}));
     return t=>{ const g=c.g, q=cl(t/1000), out=t>1100?cl((TOT-t)/200):1;
       g.save(); g.globalAlpha=.22*q*out; c.r(0,0,g.canvas.width,g.canvas.height,SKY[2]); g.restore();   /* 画面被光照亮 */
       for(let i=0;i<10;i++){ const a=i*Math.PI/5+t/700, l=R*(.5+.7*q)*(1+.15*Math.sin(t/80+i)); g.save(); g.globalAlpha=(.25+.35*q)*out; c.line(fx+Math.cos(a)*R*.35,fy+Math.sin(a)*R*.3,fx+Math.cos(a)*l,fy+Math.sin(a)*l*.85,i%2?3:5,i%2?SKY[2]:SKY[1]); g.restore(); }   /* 往外射的光柱 */
       const r=R*(.45+.35*q), pul=1+.1*Math.sin(t/55); g.save(); g.globalAlpha=.25*out; c.disc(fx,fy,r*1.3*pul,SKY[1]); g.globalAlpha=.4*out; c.disc(fx,fy,r*.85*pul,SKY[2]); g.globalAlpha=.75*q*out; c.disc(fx,fy,r*.4,SKY[3]); g.restore();   /* 全身的光芒 */
       P.forEach(p=>{ const k=((t-p.t0)%800)/800; if(t<p.t0||t>1150) return; const x=fx+p.x*fw*1.1+Math.sin(k*6+p.t0)*4, y=fy+fh*.4-k*fh*1.2; g.save(); g.globalAlpha=(1-k)*out; c.r(x-p.s/2,y-p.s/2,p.s,p.s,k<.5?SKY[3]:SKY[2]); g.restore(); });   /* 光点往上飘 */
       if(t>1000&&t<1250){ const k=(t-1000)/250; g.save(); g.globalAlpha=1-k; c.ring(fx,fy,fw*(.45+k*.8),SKY[3],4); c.ring(fx,fy,fw*(.3+k*.6),SKY[1],2); g.restore(); } }; };
   FXF['chg:143']=(h,f,t)=>G.gRun(h,f,t,TOT,chg); FXDUR['chg:143']={hit:TOT-100,total:TOT}; }
})();
/* ===== 第十三阶段 · 两回合招式结束 ===== */
/* ===== 两回合招式 · 第 1 回合特效补齐（Kris 2026-12-18）：
   蓄力：冰冻伏特 / 极寒冷焰（酋雷姆，被冻结的空气包围）、旋风刀（制造出旋风）、火箭头锤（缩起头）、流星光束（充满宇宙之力）、电光束（把电力聚集起来）；
   消失：弹跳（高高跳起来）、自由落体（飞上高空）、暗影潜袭 / 潜灵奇袭（沉进影子里消失），第 2 回合也补上从天上 / 影子里冲出来的特效 ===== */
(function(){
 const G=window.GBAFX; if(!G||!FXF['semi2:19']) return;
 const {PAL,impact,burst,jolt,spEl,cl,ease}=G, vis=window.semiVis||(()=>{});
 const fl=t=>Math.floor(t/70)%2===0;
 const cx=c=>window.chgSelf&&chgSelf(c)?c.tx:c.fx-(c.ux>=0?1:-1)*c.fw*.3;   /* 蓄力特效对准宝可梦身体中间（和日光束同一个修正；双打打自己时用 c.tx） */
 /* 宝可梦本身的动作（和飞翔 / 挖洞同一套做法：叠加在原来的 transform 上） */
 const anims=window.SEMI_ANIMS=window.SEMI_ANIMS||new WeakMap();   /* 弹跳第 1 回合停在天上（看不见），第 2 回合的俯冲要先把它清掉，不然打完人就不见了（Kris 2026-12-19） */
 function sprAnim(me,frames,dur,keep){ const im=spEl(me); if(!im||!im.animate) return; (anims.get(im)||[]).forEach(a=>{ try{ a.cancel(); }catch(e){} }); anims.set(im,[]); let sx=1,sy=1; try{ const tf=getComputedStyle(im).transform; if(tf&&tf!=='none'){ const m=new DOMMatrix(tf); sx=m.a||1; sy=m.d||1; } }catch(e){}
  try{ anims.get(im).push(im.animate(frames.map(f=>({transform:`translate(${(f.x||0)/sx}px,${(f.y||0)/sy}px) scale(${f.sx||1},${f.sy||1})`,opacity:f.o==null?1:f.o,offset:f.k})),{duration:dur,composite:'add',fill:keep?'forwards':'none',easing:'linear'})); }catch(e){} }
 const upOf=me=>{ const a=spEl(me), h=document.querySelector('#battle .garena'); if(!a||!h) return 200; const r=a.getBoundingClientRect(); return r.bottom-h.getBoundingClientRect().top+20; };
 const A={};
 const fade=(t,TOT,d=200)=>t>TOT-d?cl((TOT-t)/d):1;
 /* ---- 冰冻伏特 / 极寒冷焰：身边冒出冷气、冰晶一片片结起来围住身体，里面噼啪放电 / 冒出青白色的火焰，最后一闪 ---- */
 const ICE=PAL.冰, ELE=PAL.电, BLUEF=['#102a6a','#3a7ae0','#9ad0ff','#ffffff'];
 const frost=(kind)=>c=>{ const {fw,fh}=c, fx=cx(c), fy=c.fy+fh*.05, R=Math.max(fw,fh)*.55, TOT=1400, M=[...Array(16)].map((_,i)=>({a:i*2.399,r:R*(.9+((i*37)%10)/12),t0:(i*61)%500}));
   return t=>{ const g=c.g, q=cl(t/900), out=fade(t,TOT);
    g.save(); g.globalAlpha=.16*q*out; c.r(0,0,g.canvas.width,g.canvas.height,ICE[2]); g.restore();   /* 画面变冷 */
    M.forEach(p=>{ if(t<p.t0) return; const k=((t-p.t0)%900)/900, a=p.a+t/650, d=p.r*(1-.25*k); g.save(); g.globalAlpha=(.25+.3*(1-k))*out; c.disc(fx+Math.cos(a)*d,fy+Math.sin(a)*d*.7,5+4*k,ICE[2]); g.restore(); });   /* 冷气在身边打转 */
    for(let i=0;i<8;i++){ const k=cl((t-120-i*80)/260); if(k<=0) continue; const a=i*Math.PI/4+.2, d=R*.78, x=fx+Math.cos(a)*d, y=fy+Math.sin(a)*d*.75; g.save(); g.globalAlpha=out; c.spr(i%2?'flake':'icic',x,y,ICE,1+Math.round(k)); g.restore(); }   /* 冰晶一片片结起来 */
    const r=R*(.35+.3*q); g.save(); g.globalAlpha=.25*out; c.disc(fx,fy,r*1.2,ICE[1]); g.globalAlpha=.3*out; c.disc(fx,fy,r*.8,ICE[2]); g.restore();
    if(kind==='ele'&&t>350&&t<1200&&fl(t)) for(let i=0;i<3;i++){ const a=(t/90+i*2.1), x0=fx+Math.cos(a)*R*.2, y0=fy+Math.sin(a)*R*.2, x1=fx+Math.cos(a+.6)*R*.6, y1=fy+Math.sin(a+.6)*R*.5; c.line(x0,y0,(x0+x1)/2+5,(y0+y1)/2-4,2,ELE[2]); c.line((x0+x1)/2+5,(y0+y1)/2-4,x1,y1,2,ELE[3]); }   /* 冰里面噼啪放电 */
    if(kind==='fire'&&t>350&&t<1250) for(let i=0;i<5;i++){ const k=((t/500)+i/5)%1, x=fx+(i-2)*fw*.13+Math.sin(t/80+i)*3, y=fy+fh*.25-k*fh*.55; g.save(); g.globalAlpha=(1-k)*.9*out; c.spr('flame',x,y,BLUEF,2); g.restore(); }   /* 青白色的冷焰往上窜 */
    if(t>1100&&t<1350){ const k=(t-1100)/250; g.save(); g.globalAlpha=1-k; c.ring(fx,fy,fw*(.4+k*.7),ICE[3],4); c.ring(fx,fy,fw*(.3+k*.5),kind==='ele'?ELE[2]:BLUEF[2],2); g.restore(); } }; };
 A['chg:553']={total:1400,f:frost('ele')}; A['chg:554']={total:1400,f:frost('fire')};
 /* ---- 旋风刀：身边卷起旋风，风一圈圈越转越快，叶子被卷上去 ---- */
 const WND=['#5a7a6a','#c8f0e0','#f0fff8','#ffffff'];
 A['chg:13']={total:1200,f:c=>{ const {fw,fh}=c, fx=cx(c), gy=c.fy+fh*.45;
   return t=>{ const q=cl(t/800), out=fade(t,1200), sp=t/(260-120*q);
    for(let k=0;k<6;k++){ const y=gy-k*fh*.2, rx=fw*(.22+k*.07)*(.5+.5*q); for(let i=0;i<3;i++){ const a0=sp+i*2.09+k*.5; c.g.save(); c.g.globalAlpha=(.5+.3*q)*out; c.arc(fx,y,rx,a0,a0+1.4,i%2?WND[2]:WND[1],2); c.g.restore(); } }   /* 一层层的旋风 */
    for(let i=0;i<5;i++){ const k=((t/700)+i/5)%1, a=sp*1.3+i*1.26; c.spr('leaf',fx+Math.cos(a)*fw*(.2+.25*k),gy-k*fh*1.1,PAL.草,2); }
    if(t>950&&t<1150){ const k=(t-950)/200; c.g.save(); c.g.globalAlpha=1-k; c.ring(fx,gy-fh*.5,fw*(.4+k*.5),WND[3],3,.5); c.g.restore(); } }; }};
 /* ---- 火箭头锤：缩起头蓄力，身上闪过一层硬壳的光 ---- */
 const STL=PAL.钢||['#2a3440','#7a8a9a','#c8d4e0','#ffffff'];
 A['chg:130']={total:1100,f:c=>{ const {fw,fh,fromMe}=c, fx=cx(c), fy=c.fy+fh*.05;
   c.once(0,0,()=>sprAnim(fromMe,[{k:0},{y:6,sy:.82,sx:1.08,k:.25},{y:6,sy:.82,sx:1.08,k:.8},{k:1}],1100));
   return t=>{ const out=fade(t,1100);
    if(t>200&&t<900){ const k=(t-200)/700, x=fx-fw*.45+fw*.9*k; c.g.save(); c.g.globalAlpha=.7*out; c.line(x-10,fy-fh*.35,x+10,fy+fh*.35,4,STL[3]); c.line(x-16,fy-fh*.35,x+4,fy+fh*.35,2,STL[2]); c.g.restore(); }   /* 一道光扫过：身体变硬 */
    if(t>250&&t<1000){ const k=cl((t-250)/300); c.g.save(); c.g.globalAlpha=.55*out; c.spr('shield',fx,fy-fh*.05,STL,2+Math.round(k)); c.g.restore(); }
    for(let i=0;i<4;i++) if(t>400+i*120&&t<700+i*120) c.spr('glint',fx+(i-1.5)*fw*.22,fy-fh*.2+(i%2)*fh*.2,STL,2); }; }};
 /* ---- 流星光束：画面暗下来，星星从四周被吸进身体，全身发出宇宙的光 ---- */
 const COS=['#1a0a3a','#6a3ac8','#c890ff','#ffffff'];
 A['chg:800']={total:1400,f:c=>{ const {fw,fh}=c, fx=cx(c), fy=c.fy+fh*.05, R=Math.max(fw,fh)*.6, S=[...Array(20)].map((_,i)=>({a:i*2.399,d:R*(1.1+((i*37)%10)/8),t0:(i*47)%600}));
   return t=>{ const g=c.g, q=cl(t/1000), out=fade(t,1400);
    g.save(); g.globalAlpha=.35*q*out; c.r(0,0,g.canvas.width,g.canvas.height,COS[0]); g.restore();   /* 画面暗下来，像夜空 */
    S.forEach(p=>{ const k=(t-p.t0)/750; if(k<0||k>1||t>1150) return; const d=p.d*(1-ease(k)), x=fx+Math.cos(p.a)*d, y=fy+Math.sin(p.a)*d*.8; c.spr('star',x,y,COS,k>.6?1:2); });   /* 星星被吸进去 */
    const r=R*(.2+.4*q), pul=1+.1*Math.sin(t/60); g.save(); g.globalAlpha=.3*out; c.disc(fx,fy,r*1.4*pul,COS[1]); g.globalAlpha=.45*out; c.disc(fx,fy,r*.8*pul,COS[2]); g.globalAlpha=.8*q*out; c.disc(fx,fy,r*.3,COS[3]); g.restore();
    if(t>1150&&t<1380){ const k=(t-1150)/230; g.save(); g.globalAlpha=1-k; c.ring(fx,fy,fw*(.4+k*.8),COS[3],4); c.ring(fx,fy,fw*(.3+k*.6),COS[2],2); g.restore(); } }; }};
 /* ---- 电光束：闪电从四周劈向身体，电力越聚越多，全身发亮 ---- */
 A['chg:905']={total:1300,f:c=>{ const {fw,fh}=c, fx=cx(c), fy=c.fy+fh*.05, R=Math.max(fw,fh)*.7;
   return t=>{ const g=c.g, q=cl(t/950), out=fade(t,1300);
    g.save(); g.globalAlpha=.15*q*out; c.r(0,0,g.canvas.width,g.canvas.height,ELE[2]); g.restore();
    if(t<1050&&fl(t)) for(let i=0;i<4;i++){ const a=i*1.57+Math.floor(t/140)*.9, x0=fx+Math.cos(a)*R, y0=fy+Math.sin(a)*R*.8; let px=x0, py=y0; for(let s=1;s<=4;s++){ const k=s/4, nx=x0+(fx-x0)*k+(s<4?((s*i*7)%9-4)*3:0), ny=y0+(fy-y0)*k+(s<4?((s*13+i)%9-4)*3:0); c.line(px,py,nx,ny,3,ELE[1]); c.line(px,py,nx,ny,1,ELE[3]); px=nx; py=ny; } }   /* 闪电劈进身体 */
    const r=R*(.15+.3*q), pul=1+.12*Math.sin(t/45); g.save(); g.globalAlpha=.3*out; c.disc(fx,fy,r*1.4*pul,ELE[1]); g.globalAlpha=.5*out; c.disc(fx,fy,r*.8*pul,ELE[2]); g.globalAlpha=.85*q*out; c.disc(fx,fy,r*.3,ELE[3]); g.restore();
    for(let i=0;i<5;i++) if(fl(t+i*40)&&t>300&&t<1100) c.spr('spark',fx+Math.cos(i*1.3+t/200)*r*1.3,fy+Math.sin(i*1.3+t/200)*r,ELE,2);
    if(t>1050&&t<1280){ const k=(t-1050)/230; g.save(); g.globalAlpha=1-k; c.ring(fx,fy,fw*(.4+k*.7),ELE[3],4); g.restore(); } }; }};
 /* ---- 弹跳：身体压扁，「咚」一下弹到高空 ---- */
 const FLY=PAL.飞行;
 A['semi1:340']={hit:600,total:1000,f:c=>{ const {fx,fy,fw,fh,fromMe}=c, up=upOf(fromMe);
   c.once(0,0,()=>sprAnim(fromMe,[{k:0},{y:10,sy:.7,sx:1.2,k:.2},{y:10,sy:.7,sx:1.2,k:.3},{y:-up*.2,sy:1.25,sx:.85,k:.42},{y:-up,sy:1.2,o:1,k:.68},{y:-up,o:0,k:1}],1000,true));
   return t=>{ const gy=fy+fh*.45;
    if(t>250&&t<650){ const k=(t-250)/400; for(let i=0;i<3;i++) c.ring(fx,gy,fw*(.2+k*.5+i*.08),i?FLY[2]:FLY[3],2,.25); }   /* 地上弹开的圈 */
    if(t>=300&&t<750){ const q=ease(cl((t-300)/450)); for(let i=0;i<5;i++){ const x=fx+(i-2)*fw*.12, y=gy-q*(gy+20)+((i*23)%25); c.line(x,y+10,x,y+30,i%2?2:3,FLY[2]); } }
    if(t>=650&&t<1000) c.spr('sparkle',fx,10+(t-650)/90,FLY,2+(fl(t)?1:0));
    c.once(700,t,()=>vis(B,fromMe,1)); }; }};
 /* ---- 暗影潜袭 / 潜灵奇袭：身体沉进脚下的影子里消失 ---- */
 const GH=PAL.幽灵||['#1c0c30','#5a3a9a','#a080e0','#f0e4ff'];
 const shade=(c,x,y,w,q,t)=>{ if(q<=0) return; c.g.save(); c.g.globalAlpha=.75*q; const rx=w*q, ry=Math.max(2,w*.25*q); for(let yy=-ry;yy<=ry;yy++){ const xx=rx*Math.sqrt(1-(yy*yy)/(ry*ry)); c.r(x-xx,y+yy,xx*2,1,yy%2?GH[0]:'#0a0414'); } c.g.restore(); for(let i=0;i<3;i++){ const k=((t/600)+i/3)%1; c.g.save(); c.g.globalAlpha=(1-k)*q*.8; c.spr('wisp',x+(i-1)*w*.5,y-k*w*.8,GH,2); c.g.restore(); } };
 const sink=id=>({hit:600,total:1100,f:c=>{ const {fx,fy,fw,fh,fromMe}=c, h=(spEl(fromMe)||{}).clientHeight||fh;
   c.once(0,0,()=>sprAnim(fromMe,[{k:0},{x:-3,k:.1},{x:3,k:.2},{y:h*.15,sy:.9,o:.8,k:.4},{y:h*.55,sy:.5,o:0,k:.7},{y:h*.55,o:0,k:1}],1100,true));
   return t=>{ const gy=fy+fh*.45; shade(c,fx,gy,fw*.45,cl((t-50)/250)*(t<900?1:cl((1100-t)/200)),t);
    if(t>300&&t<800){ const k=(t-300)/500; for(let i=0;i<6;i++){ const a=i*1.05+k*2; c.g.save(); c.g.globalAlpha=(1-k)*.8; c.spr('ghost',fx+Math.cos(a)*fw*.35*(1-k),gy-fh*.3+Math.sin(a)*fh*.25*(1-k),GH,1); c.g.restore(); } }
    c.once(760,t,()=>vis(B,fromMe,1)); }; }});
 A['semi1:467']=sink(467); A['semi1:566']=sink(566);
 /* 第 2 回合：从对手的影子里冲出来打中，再回到原位 */
 const rise=id=>({hit:620,total:1500,f:c=>{ const {tx,ty,tw,th,fromMe,ux}=c, HIT=620, gy=ty+th*.45;
   c.once(0,0,()=>{ vis(B,fromMe,0); const a=spEl(fromMe), b=spEl(!fromMe); if(a&&b){ const r=a.getBoundingClientRect(), s=b.getBoundingClientRect(), cx=(s.left+s.width/2)-(r.left+r.width/2)+ux*s.width*.35, cy=(s.top+s.height/2)-(r.top+r.height/2), by=s.bottom-r.bottom;
      sprAnim(fromMe,[{x:cx,y:by+r.height*.4,sy:.5,o:0,k:0},{x:cx,y:by+r.height*.3,sy:.5,o:0,k:.25},{x:cx,y:by-r.height*.1,sy:1.1,o:1,k:.38},{x:cx-ux*s.width*.3,y:cy,k:.42},{x:cx*.5,y:-r.height*.3,k:.7},{k:1}],1500); } });
   return t=>{ shade(c,tx+ux*tw*.35,gy,tw*.45,cl(t/250)*(t<1200?1:cl((1500-t)/300)),t);
    if(t<HIT) for(let i=0;i<4;i++){ const k=((t/400)+i/4)%1; c.g.save(); c.g.globalAlpha=(1-k)*.7; c.spr('wisp',tx+(i-1.5)*tw*.2,gy-k*th*.6,GH,2); c.g.restore(); }   /* 对手脚下的影子在动 */
    impact(c,tx,ty,GH,t,HIT,1.5); burst(c,tx,ty,GH,'ghost',t,HIT+20,6,1.1);
    c.once(HIT,t,()=>{ jolt(!fromMe,7,6,450); c.shake(300); }); }; }});
 A['semi2:467']=rise(467); A['semi2:566']=rise(566);
 Object.keys(A).forEach(k=>{ const a=A[k]; FXF[k]=(h,f,t)=>G.gRun(h,f,t,a.total,a.f); FXDUR[k]={hit:a.hit||a.total-100,total:a.total}; });
 /* 自由落体：和飞翔一样飞上去、俯冲下来；弹跳：从天上落下来踩中 */
 ['semi1:507','semi2:507','semi2:340'].forEach(k=>{ const s=k.replace(/\d+$/,'19'); FXF[k]=FXF[s]; FXDUR[k]=FXDUR[s]; });
})();

});
__PART('33-movefx-g#2',function(){
/* ===== 第十三阶段 · 阴晴不定结束 ===== */
/* ===== 第十三阶段 · 主页（Kris 2026-11-17）：牧场 + 全地图合成主页；左：训练家 / 今日目标 / 本周进度 / 联盟公告；中：综合控制台（运营状态 / 活动与挑战 / 任务与奖励，2026-12-24 拿掉地图）；右：队伍 / 待处理事项 / 快捷入口 ===== */
(function(){
  TABNAME.ranch='主页';
  const st=document.createElement('style'); st.textContent=`
.hm{display:grid;grid-template-columns:270px minmax(0,1fr) 310px;gap:16px;align-items:start}
.hm .card{margin:0}.hmc{display:flex;flex-direction:column;gap:14px;min-width:0}
.hmh{display:flex;align-items:center;gap:8px;margin:0 0 10px;font:400 18px var(--pix);letter-spacing:.05em}.hmh::before{content:"";width:4px;height:18px;border-radius:2px;background:var(--sun,#e8b84a)}.hmh small{margin-left:auto;font:600 13px var(--sans);color:var(--muted)}
.hmtr{display:flex;gap:12px;align-items:center;cursor:pointer;border:0;background:none;padding:0;font:inherit;color:inherit;text-align:left;width:100%}.hmtr img{width:72px;height:72px;border-radius:14px;background:#eef3e6;object-fit:contain;image-rendering:pixelated;flex:0 0 auto}
.hmtr b{display:block;font:400 18px var(--pix)}.hmtr .lv{font-size:13px;color:var(--ink2);margin:2px 0 4px}.hmtr .lv em{font-style:normal;font-weight:800;color:var(--leaf)}.hmtr .bar{height:7px}
.hmw{display:flex;gap:12px;margin-top:10px;font-weight:700;font-size:13.5px}.hmw span{display:inline-flex;align-items:center;gap:4px}
.hmq{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}.hmq li{display:flex;align-items:center;gap:8px;padding:6px 2px;font-size:13.5px;border-bottom:1px dashed var(--line)}.hmq li:last-child{border-bottom:0}
.hmq i{flex:0 0 auto;width:18px;height:18px;border-radius:50%;border:2px solid #c9cfbf;display:inline-flex;align-items:center;justify-content:center;font-style:normal;color:#fff;font-size:11px}.hmq li.ok i{background:#3f9a4a;border-color:#3f9a4a}.hmq li.ok span{color:var(--ink2)}.hmq em{margin-left:auto;font-style:normal;color:var(--muted);font-size:12px}
.hmwk{display:flex;align-items:center;gap:12px}.hmwk>.hmchest{width:52px;height:auto;flex:0 0 auto;image-rendering:pixelated}.hmwk>div{flex:1}.hmwk b{font:700 18px var(--sans)}.hmwk .bar{height:9px;margin-top:6px}
.hmnote{display:flex;flex-direction:column;gap:6px}.hmnr{display:flex;align-items:center;gap:10px;width:100%;border:1px solid var(--line);background:#fff;border-radius:12px;padding:6px 10px 6px 6px;cursor:pointer;text-align:left;font:inherit;color:inherit}.hmnr:hover{border-color:var(--leaf)}.hmnr .ic{flex:0 0 auto;width:40px;height:40px;border-radius:10px;background:#f3f1e6;display:inline-flex;align-items:center;justify-content:center;overflow:hidden}.hmnr .ic img{width:40px;height:40px;object-fit:contain;image-rendering:pixelated}.hmnr .tx{flex:1;min-width:0}.hmnr b{display:block;font-size:13.5px}.hmnr small{display:block;font-size:12px;color:var(--ink2);line-height:1.4}.hmnr .ar{color:var(--muted);font-size:18px;font-weight:700}.hmwarn{width:24px;height:24px;border-radius:50%;background:#d8473a;color:#fff;font-weight:800;display:inline-flex;align-items:center;justify-content:center}
.hmteam{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;border:1px solid var(--line);border-radius:12px;background:#fff;padding:6px}.hmteam button{border:0;background:none;padding:0;cursor:pointer;aspect-ratio:1;display:flex;align-items:center;justify-content:center}.hmteam img{width:100%;image-rendering:pixelated}.hmteam .e{opacity:.25;font-size:20px}
.hmts{display:flex;align-items:center;gap:10px;margin-top:10px;font-size:13px;color:var(--ink2)}.hmts b{color:var(--leaf);font-size:15px}.hmts .btn{margin-left:auto;padding:5px 14px;border-radius:999px}
.hmev{display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:14px;padding:8px 12px;cursor:pointer;background:linear-gradient(90deg,#fde3c8,#f6b98f);text-align:left;font:inherit;color:inherit}.hmev img{width:64px;height:64px;image-rendering:pixelated;flex:0 0 auto}.hmev b{display:block;font:800 15px var(--sans);color:#b8321f;line-height:1.3}.hmev small{color:#7a3a20}.hmev .ar{margin-left:auto;width:28px;height:28px;border-radius:50%;background:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;color:#b8321f}
.hmqk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.hmqk button{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;border:1px solid var(--line);background:#fff;border-radius:12px;padding:8px 2px;cursor:pointer;font:600 12.5px var(--sans);color:var(--ink)}.hmqk button:hover{border-color:var(--leaf)}.hmqk .im{width:40px;height:40px;border-radius:50%;background:center/cover no-repeat;box-shadow:0 0 0 2px #fff,0 0 0 3px var(--line)}.hmqk .nbadge{position:absolute;top:2px;right:4px}.hmqk button.lock{opacity:.45}
@media(min-width:861px){.wrap.shell{grid-template-columns:minmax(0,1fr)!important}aside.side{display:none!important}}
.hmtop{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:22px;margin:-24px -34px 0;padding:10px 34px;background:#fffdf6;border-bottom:1px solid var(--line);box-shadow:0 3px 12px #0000000d}.hmlogo{display:flex;align-items:center;gap:10px;flex:0 0 auto;border:0;background:none;padding:0;cursor:pointer;text-align:left;font:inherit;color:inherit}.hmlogo svg{width:44px;height:44px;flex:0 0 auto;filter:drop-shadow(0 2px 2px #0002)}.hmlogo b{display:block;font:800 21px var(--sans);color:var(--ink);letter-spacing:.02em;white-space:nowrap}.hmlogo small{display:block;font-size:12.5px;color:var(--ink2);margin-top:1px;white-space:nowrap}@media(max-width:1300px){.hmlogo span{display:none}.hmtop .hmnav button{padding:6px 9px;gap:4px}}@media(max-width:1200px){.hmtop .hmnav .ni{display:none}.hmtop{gap:10px}}@media(max-width:1500px){.hmlogo small{display:none}.hmlogo b{font-size:19px}.hmlogo svg{width:38px;height:38px}.hmtop{gap:14px}}.hmtop .hmnav{margin:0;flex:1;min-width:0;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;gap:6px;padding:2px}.hmtop .hmnav::-webkit-scrollbar{display:none}.hmtop .hmnav button{flex:0 0 auto;padding:8px 13px;font-size:14px;gap:6px}@media(max-width:1500px){.hmtop .hmnav button{padding:7px 10px;font-size:13.5px}.hmtop .hmnav .ni svg{width:18px;height:18px}}/* 2026-12-24 多了「牧场」「培养」两组：一排放得下，不再折成两行——先藏标题字，再缩小按钮，最后藏图标 */
@media(max-width:1600px){.hmtop .hmlogo>span{display:none}.hmtop .hmnav{gap:5px}.hmtop .hmnav button{padding:7px 9px;font-size:13.5px;gap:4px}}
@media(max-width:1300px){.hmtop .hmnav button{padding:6px 8px;font-size:13px}.hmtop .hmnav .ni svg{width:16px;height:16px}}


.hmtop[hidden]{display:none}@media(max-width:860px){aside.side{display:none!important}.content{padding:0 12px 24px}.hmtop{flex-wrap:wrap;gap:8px 10px;margin:0 -12px 12px;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px}.hmlogo span{display:block!important}.hmlogo small{display:none}.hmlogo b{font-size:17px}.hmlogo svg{width:32px;height:32px}.hmtop .tbsync{order:1}.hmtop .tbback{order:1;padding:4px 10px;font-size:12px}.hmtop .mnbtn{order:2;margin-left:auto}.hmtop .hmnav{order:3;flex:1 0 100%;margin:0 -12px;padding:2px 12px 2px;width:auto;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important}.hmtop .hmnav button{padding:7px 12px;font-size:13.5px}.hmtop .hmnav .ni{display:inline-flex!important}}   /* 手机版（Kris 2026-11-18）：拿掉底部图标和旧的深色训练家栏，跟电脑一样用顶部标题栏，大类按钮左右滑 */.tbsync{font-size:12px;color:var(--muted);white-space:nowrap}.tbsync:empty{display:none}.tbback{flex:0 0 auto;border:1px solid var(--line);border-radius:999px;padding:6px 12px;font:600 13px var(--sans);color:var(--ink2);text-decoration:none;background:#fff}.tbback[hidden]{display:none}
.hmnav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.hmnav button{position:relative;display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:#fff;border-radius:14px;padding:9px 16px;font:700 14.5px var(--sans);color:var(--ink);cursor:pointer;box-shadow:0 1px 3px #0001}.hmnav button:hover{border-color:var(--leaf)}.hmnav button[aria-selected=true]{background:var(--leaf);border-color:var(--leaf);color:#fff}.hmnav .ni svg{width:20px;height:20px}
@media(max-width:1250px){.hm{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.hm>.hmmid{grid-column:1/-1;order:-1}}
@media(max-width:760px){.hm{grid-template-columns:1fr}}
/* 主页优化 2026-12-24 */
/* 综合控制台 2026-12-24 */
.hmh .hmok,.hmh .hmok2{display:inline-flex;align-items:center;gap:5px}.hmh .hmok::before,.hmh .hmok2::before{content:"";width:8px;height:8px;border-radius:50%;background:#3f9a4a}.hmh .hmok2{color:#9a6200}.hmh .hmok2::before{background:#e0a020}
.hmmore2{border:0;background:none;color:var(--leaf);font:700 13px var(--sans);cursor:pointer;margin-left:auto;padding:0}.hmh small+.hmmore2{margin-left:12px}
.hmops4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.hmop{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:0;border:1px solid var(--line);background:#fff;border-radius:14px;padding:12px 14px;cursor:pointer;text-align:left;font:inherit;color:var(--ink);transition:border-color .15s,box-shadow .15s}.hmop:hover{border-color:var(--leaf);box-shadow:0 3px 10px #0000000f}
.hmop.hot{border-color:#e8c66d;background:linear-gradient(#fff8e2,#fff 60%)}.hmop.warn{border-color:#efb2a8;background:linear-gradient(#fdeeea,#fff 60%)}
.hmoph{display:flex;align-items:center;justify-content:space-between;width:100%;margin-bottom:4px}.hmopi{width:40px;height:40px;border-radius:12px;background:#f3f1e6;display:inline-flex;align-items:center;justify-content:center}.hmopi img{image-rendering:pixelated}.hmopi .im{width:40px;height:40px;border-radius:12px;background:center/cover no-repeat}
.hmops{font:700 11.5px var(--sans);border-radius:999px;padding:2px 8px}.hmops.gold{background:#fbe9b4;color:#8a5a00}.hmops.run{background:#e3f0e4;color:#2e6b3a}.hmops.idle{background:#efede4;color:#7b776a}.hmops.ok{background:#e3f4e4;color:#2e7d32}.hmops.amber{background:#fff1d6;color:#9a6200}.hmops.red{background:#fde4e0;color:#b8321f}
.hmopt{font:700 14px var(--sans)}.hmopn{font:800 24px var(--sans);color:var(--leaf);line-height:1.2;letter-spacing:.01em}.hmop.hot .hmopn{color:#b7791f}.hmop.warn .hmopn{color:#c0392b}.hmop small{font-size:12px;color:var(--ink2);min-height:2.6em;line-height:1.3}.hmopgo{margin-top:6px;font:700 12.5px var(--sans);color:var(--leaf)}
.hmopl{position:absolute;inset:0;border-radius:14px;background:#f5f2e7d9;display:flex;align-items:center;justify-content:center;font:700 12.5px var(--sans);color:var(--ink2);z-index:1}
.hmevs3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.hmevs3 .hmev{min-width:0}.hmevs3 .hmev span{min-width:0}.hmevs3 .hmev b{font-size:14px}.hmevs3 .hmev img{width:52px;height:52px}.hmev.leg{background:linear-gradient(90deg,#dcefdc,#b9dcb9)}.hmev.leg b{color:#245a33}.hmev.leg .hmwarn{width:40px;height:40px;flex:0 0 auto}
.hmtk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.hmtk button{display:flex;align-items:center;gap:10px;min-width:0;border:1px solid var(--line);background:#fff;border-radius:12px;padding:8px 12px;cursor:pointer;text-align:left;font:inherit;color:var(--ink)}.hmtk button:hover{border-color:var(--leaf)}
.hmtk .ic{flex:0 0 auto;width:34px;height:34px;border-radius:10px;background:#f3f1e6;display:inline-flex;align-items:center;justify-content:center;font-size:17px}.hmtk .tx{flex:1;min-width:0}.hmtk b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hmtk small{font-size:11.5px;color:var(--ink2)}.hmtk .bar{display:block;height:5px;margin-top:4px}
.hmtk .go{flex:0 0 auto;font:700 12px var(--sans);color:var(--ink2)}.hmtk .go.rd{background:#e8c66d;color:#5a3a00;border-radius:999px;padding:4px 12px}.hmtk button.rd{border-color:#e8c66d;background:linear-gradient(90deg,#fff8e2,#fff)}
.hmqk3{grid-template-columns:repeat(3,minmax(0,1fr))!important}.hmqk3 .qi{width:40px;height:40px;border-radius:12px;background:#f3f1e6;display:inline-flex;align-items:center;justify-content:center}.hmqk3 .qi svg{width:24px;height:24px}.hmqk3 .qi .im{width:40px;height:40px;border-radius:12px;box-shadow:none}
.hmtodo{display:flex;flex-direction:column;gap:6px}.hmtodo button{display:flex;align-items:center;gap:10px;width:100%;border:1px solid var(--line);background:#fff;border-radius:12px;padding:6px 10px;cursor:pointer;font:600 13px var(--sans);color:var(--ink);text-align:left}.hmtodo button:hover{border-color:var(--leaf)}.hmtodo .tx{flex:1;min-width:0}.hmtodo .hmwarn{width:28px;height:28px}
@media(max-width:1360px){.hmops4{grid-template-columns:repeat(2,minmax(0,1fr))}.hmevs3{grid-template-columns:1fr}}
@media(max-width:1250px){.hmops4{grid-template-columns:repeat(4,minmax(0,1fr))}.hmevs3{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:900px){.hmops4{grid-template-columns:repeat(2,minmax(0,1fr))}.hmevs3{grid-template-columns:1fr}}
@media(max-width:560px){.hmtk{grid-template-columns:1fr}.hmop{padding:10px}.hmopn{font-size:22px}}
.hmxp{margin-top:8px}.hmxp .bar{height:9px}.hmxp small{display:block;font-size:11.5px;color:var(--ink2);margin-top:3px}.hmtrc .hmtr .lv{margin-bottom:0}
.hmqd>summary{list-style:none;cursor:pointer}.hmqd>summary::-webkit-details-marker{display:none}.hmqd>summary .hmh{margin-bottom:6px}.hmqd>summary .hmh::after{content:"▾";margin-left:6px;font:700 13px var(--sans);color:var(--muted);transition:transform .15s}.hmqd:not([open])>summary .hmh::after{transform:rotate(-90deg)}.hmqb{display:block;height:7px}.hmqd[open] .hmq{margin-top:8px}.hmq li em{margin-left:auto;font-style:normal;color:var(--muted);font-weight:700}
.hmwkb{width:100%;border:1px solid var(--line);background:#fff;border-radius:12px;padding:6px 10px;cursor:pointer;font:inherit;color:inherit;text-align:left}.hmwkb:hover{border-color:var(--leaf)}.hmwkb .hmchest{width:40px!important}.hmwkt{font-size:13px}.hmwkt b{font:700 15px var(--sans)!important}.hmwkb .ar{color:var(--muted);font-weight:700;font-size:18px}
.hmteam2{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.hmteam2 button{display:flex;flex-direction:column;align-items:center;gap:1px;border:1px solid var(--line);background:#fff;border-radius:12px;padding:4px 4px 6px;cursor:pointer;font:inherit;color:var(--ink);min-width:0}.hmteam2 button:hover{border-color:var(--leaf)}.hmteam2 img{width:56px;height:56px;image-rendering:pixelated;object-fit:contain}.hmteam2 b{font-size:12px}
.hmteam2 .hmhp{width:80%;height:5px;border-radius:999px;background:#e6e1cf;overflow:hidden}.hmteam2 .hmhp i{display:block;height:100%}.hmhp i.g{background:#3f9a4a}.hmhp i.y{background:#e0a020}.hmhp i.r{background:#d8473a}
.hmteam2 .st{font-style:normal;font-size:10.5px;font-weight:700;border-radius:999px;padding:0 6px;margin-top:1px}.st.ok{background:#e3f4e4;color:#2e7d32}.st.h{background:#fff1d6;color:#9a6200}.st.d{background:#fde4e0;color:#b8321f}.st.b{background:#dcebfa;color:#2c6fb0}.st.s{background:#efe3f8;color:#7b3fa8}.hmteam2 .e{justify-content:center;color:var(--muted);font-size:22px;min-height:92px;border-style:dashed}
.hmevs{display:flex;flex-direction:column;gap:6px}.hmev.boss{background:linear-gradient(90deg,#e3d2f8,#c7a6ef)}.hmev.boss b{color:#5b2f9a}.hmev.boss small{color:#4a2f70}.hmev.boss .ar{color:#5b2f9a}.hmev.boss img{width:52px;height:52px}
.hmev.urg{background:linear-gradient(90deg,#fde4e0,#f6b3a8)}.hmev.urg .hmwarn{width:40px;height:40px;font-size:20px;flex:0 0 auto}.hmev.urg b{color:#b8321f}
.hmtodo .ic{flex:0 0 auto;width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center}.hmtodo .ic img{image-rendering:pixelated}.hmtodo .im{width:30px;height:30px;border-radius:50%;background:center/cover no-repeat}.hmempty{padding:6px 2px}
`;
  document.head.appendChild(st);

  const HM_CHEST='data:image/webp;base64,UklGRnYYAABXRUJQVlA4WAoAAAAQAAAAbwAAWAAAQUxQSBQJAAABAYhtG0mSIM0/48s/4Kvq7rsIIvo/AYw632xz9E8U2MeezooM/OxWnNevUT2SYvNkVh1wCqm/TRZascE2JqgWRIcUbuUrnFJu/cByCBTV71tCd60puZMVVCSyDshf+a/iVjG3XZ281zWRJBVwJelSD8AShoK2bRiPP+4/AhExAcRTjZsolaGSQyUQtG2b/edPe3eLIGICJsAbtm2Hm+3/t+3nOUl7pbps+37s23ps27Zt27Zt27Zt+zbaXk3mPPcXmUwySe/3ETEBc3QLP+oJi5r57G0xl4Rifn7bwvz8/HqjSwLJL/jZbRbx8qHbOOgSANi0u2Opt/UOrLIRhDWU4YJuso2nYl5dRm694G3TyTadgtVUvvvR0FZ3Kxqq+NUXog1uRWs8JOzG5DXfuPJKEVcuSxgG69ixbEyIYjzNGLZ6V7vehf+ZwdOFpWEU1txgbUhOLTwOUlzYx3n/aCjktUd2Y8nhIYdzGIaQ9i793am74c4dawxiuvq704fv3NQ1b7pnBRt6tzsVaRjg3zcllzN3mzeNi+Kq175z+fNHTKmZz12VlozBbTO8WHgF5JwZQ+XZd95lmeKsNYRGPnK8shCSTlwPGgbcu88jUyE3piIWe6d7U1FTL55vxSYu0/rBNhFEvPgOJ5cFQ0uOX7lSeRZNy2Xvum/rhFak2Nj+V68BmRd966JgICzd+VAOQ2HyvS/jY4TUSPDRhz/kwbuCIlL4LPdfQKMi6DEnfrvtBFq55fFJww1UphlOe9Gzj+8WAQiZqz91awMQ2Dn/x1umFOCsvUmjCILsZgoyZQKE0LLUYpSS3dcfb7d+3XI4dsZtHQaoTpMeEPnTpz7373YvC5cUP7hoGx5OZrDERRw4FMJUi4n9yg1v/eRvlgnIF/z4LWYEcmfX/y8g94GmygMn/+9CuoBAbs3bzgoYYxupL2BDCDYQl5cHmBDbH35yC5Q3/uSJRcxmWGnjU+/21OeJAdBuO7SPXYzpf9BTF2M2ERvjRAw2HhAxpLl3PGQAOOdw3nfOoZx6xXJIEkNK9vtuyGcevynGCiDTL6Y6sVUsP+ceKdJ0il+9PybifFYISvz9pi8NK39+KjExdMiHXnR8S8vdlyQ0AAko8k1eeqwj5qZQlatUz33YZIjqTT0vpwyUF07PnHtR7DG0ipnbv/L8GI6FL5x4uAYIZe78tm6BskXzljCibL9976E5yfr7Jz/7XWcNFfK+927tTAVy70M/fi+hRoi9659wtaunCBKqcA1hQOAB/aY/HVvzsFeHrC8DMiM4+s22g5RzeeuPZgbH7JlvXoFSVFb1G9FvELVEpVEu3v3YVlA0NsPL256+4eDmmVDmr608PHtAyHuefPQqDmFAkx4OU/aOL8mYkV/6HUd6Ye7VL8YDCva+9hr0ApVqBleIus7F899xWSnVkOxBis5fIv/vj5cOkZoveOTF7ch4jNKkIlz/M4lRK5YfytNfuD+J6la+2w1OWZCEEeNsVIHpFY/+8No6uzb+42wNIuSPrIlJLWp+54ReEEyS6fkuxArF/J5bP/hVRQ249Ib2PwgVonPXXXdbFwL9HiszCONyegpVAB+45QNezbeoDOz7bVEy6Ua4pHr2wKH5azz33VOrIJyrYMcvOsGTBkhVkZv9+GtXCaV6q9qdA5d9c2H6DRojDwWlRH8xW0ghX2BCvsrX2ohJHE5E94DMJ6529Z+e/ro32EBUyeSqhhAP/vaLEQb4gP/wE3RASJNSbQGI/SeeRH+I6aOR0DJydGBiVTW4m1wEAPnMvd/MXQMWq6KBEIsyicEejcmAJ8xg+lVypiuCshm5DZ4oM1DM3vHlAQGZkQuBwBMgqQpsBKDkHBlWAedaMdKvCRi2ArdaYSggU7dMXQFi0sVAaQh580nFUTQgcOhDL0tCrJbCDBnT1T86cxeiqsSOmx+vICZbVaY/5WHyme/sIGo6rbBaVmWGdSpaXbtGEYNWA1HTQ3hudxHWrm/XGF+jRqrVVzvInfdfJXZv+pE9FNIqogH9qpWhc7m5Hmv2HXZpryIeYADX2dKevuZcGW1f8U87t6+p0NhM5gc2zqyNktC6m37+qzcjsgrbtXZtKi0hifb2/QvU9BhYTXiAAQXXeWdx8OogO+usTzznBxhQX4MGBBg0EiOG1Mp/Up0nsf0ZMqR01vPPBeXxAqVMjn+98q2FB8XY3bx71g7FY2k5J2p6ZINHBs//1fnUzXKhvyad/b2NZDPuFo0pyHWM4lfeub717o8WSlQ7pTwmY5qyGTL6xm9rl4AHXPtz4FVCQEZDpZt/UGEJU5nZ85qNc6BVAcwIQ77s0zrbyVQb4JpF9iohIh6mWmkAqOhdnVU0MkIBpqYNXkU0ilEGrRLGpPE4tmi8GkAuV1BziR9c+lY9efKM20WLsez+7cdpwowAh9+++T19ijE0ozAjqj06o2YQpPDpe7xSBqeUmyFnmh8LUDEFYvbMG50amsEeoNGN6UqZIXC9j3/wGaDxGHejWiZhgPXp6FuFm2EyDajK2JElKi+cyXORRhUAT5Qhxe+dvK3oQuLjT2slNeMUzCQa0W/AWb/8NiBg8RwaVWhtOzwZRgwwEafpi1c+dx6g0IjM+re9OufJQH2mP61suW5r5gM/mYuyG2HHgzbunekmY9t9VpUBg+jl3lLRe/l175FMo9OdM97SnSGXzmbsDRU5G8pkxJpwzdtuRaOLXPk1rU5QwEgITUA2GQtkBVg8+QEv/s3jIH6oawllFEBUajwMYKeMDRIIEJEysviW1gwIAxKqAPVZ9awqg0x/NuRkWziAsNLULz94kMMlfjV38huTjO2cCaCKcTS552xsgEA0Tnl6+pPfpunZqy485NIrIeecIQRQn6osDKqyDDIyRjYZJEAiWA4znRd9cE+Rc0aGl95jsZgqu9kEFAHkqprCGFFpsMEIJAMKkfbfnlXuYgwVvX17bH34UgcIstJiX6VqgU2/MGADGMkCQ28pceF3SoqcGxv45yl+S4isu1JAFQL1CYSMjQBRIbAsC1Bv/nlvmT62UJB7jGUQkKjsPH4uO/UUbDv1EsV0QW+xSy7LEGyFnCSXSU5qu1fGFtbiPkpGCFZQOCA8DwAAMDsAnQEqcABZAD5JHIpEIqGhGqwHICgEhLYG4J9zCxAL8s7FdeJf2H8svYxrD93/rH6n9cfTb095TXMP/Q+7D4N+o787fqz8BH6j/rp6y3qT/qHoD/lf+A/7X+W9370Jf2n1Bv6d/pf/n7Vv/S9hH9nfYH/Y70wv2X+Db9sf23+A3+ff2T/4dYB6AHYV/yL6HfJ3/L+E/jU9d+4vrrZb+tzNd+Df1/m93++rH1CPYP+N+aP52n3nPP570CPXf63/q/7d40Gqb4W817/l8g99z/1/+09wL+Zf2v/key7/Zf+D/Mflp7hvz3/O/+H/R/AT/L/6n/y/XI9m37deyB+xjw1/QTWG6sZZrM7Cn0nGzjgn0RmCPH7r0nTt9JfTeQ4OFoDbEuQgPNZFVyJ4uQdMtFP7IX44fN6nLpCdx0Wj5gqWULRD/V+g0f2mOvvyLfdUbtiicZBFSh4+vRV08KfwlBVhbioOrKhoytrflF/+c8Wsgya/jSG+pSSU5hkdh5613deZ5iARsWNlgWDLHMuJV/89z/P+s3w69p10mHjAe2+ofVgsxTlhL4tDZRvvH1JLav3ZY5+z9qIEvyL+aUQAr/mKvcNuzY9wBBXExHhTDkfvM+FxslGF5Y1zCpV0Nd374QAA/v8NZj2497xajGAaSAnvaSXEA/+wFQZrlYP7IpTdmC/T3aeuidpsTjJNWWSaZVejEz9VkukRn8zNMrAVaBdPxa//wOlj5yRbfLfJH7pbziBA18Nuf6N8QM2blRMiwU22X6fpSxcONvA98tKR+xhLkM29eG9vb7dhfFgdiUorig5b4TCH/05/gvGerQ4ScibLrA7PwlRRLuGEpvys1F/WsRrZ1SoEiQUNZ7G0wm8kkksxpdekPdXGK/ZHlGE8NTcvaXVBFCmouEqxx07YyO3FQStZO+h5NBA6dQeOt68oaidDaF1n084XTDY5+joFftLHNyByNe/yTp8xfh6Y1eitf0Z//CJLXhMuzGf6eMwKoVO3kz41iP3//Iayy2pSg7x4/SixqkGcX5mYzSYdN7fMZEbkD1R1Z31ww1mtvBWw/FyPqyFdWNVu3FinHw6o/o+nbZ7jqTyoN/ydcoGvSjymq6c6f/+v3f/ur5d/1qeOTv2of6RYUzLHwWqv5SPMgXZ63xVOLFdWuhP8sdPxg3Oi7MmuaKF8v3Kzvl/8LEvcZHCBp4MxnMrBBc0cgSIIUrJ7PuuOtlrP8lcwGCaGEtkAFjujnrTF+KDF1sCzSVZvCYTCXuFYxfDtUQXm8lNCKTdoTlw8rByALxmIuS5/zVjfYGmhUPb7tWedHhF4xjOxHglVg4klxH7sODbdPc6MYk4EvgtuCL2Mlda1/oV36zdGGC8LUF/2WtY+OTxgSheaNX/0SotumL0y4OLSZtM8mRvOsZRrF+OACHacsXwf/DEj2pLc0hfFLb+zNajZc9AowiUbijMd+JzeonqkeWk9SW5/SaiGLYnnwCobvgr0A3pZ1Ry0+6x7S5PxeVvS0H5j+yVgtSQQzrZh97aSnw7XCsVaFcFlDfs/EgnO4WSvjd2pj2HA5+12taLezpVYPXnJN3C/VveRlV9CtK2aODiUZU0Qn+qn5Ng2heW7MvCOGuQu8BaUpqvqfEIV6F2vwe3ZNQ+9QszU3z4BlaLUdiMuGE8A99NCyErg7il5B8c1an3pza1dFT8gg6+e5imPnd0Oda2le/85SeJTpZT+h8UXi1pRmaYe6ivg9KDfzPeQc+mNUT/vLppUgyfqvJpcEK4HTTIhTvD3JbxGVPy+bTBJOIItqkNIV+ZQViR6qBDhcceQRMmXOeTIHk9JMvu8IRgt4yCv44WI83XVpuuVKqZUGv0EkDezLwUV7sp4GkuNDyrE6D3HBESnx3tmhvROfXtx/maRtFLEpkmjOQ/EtHu++8GPWeRZF0mT5sTYQ7X+yOfPkPYk3Y3N++65SmdtmVv/ywcpKUKhi3y9U61gkYrCGmneIQH9kdI+WBZkQp0etmA+C7back694ENy7ccD64ZXiZ86QJBakcuMJkMFr8S7We8qbvGVLcKksFH4ELM1iuSCjvNHb5tBiJL5bq0FB0/MGH0fng/ZHOQgJNBtNYHi2n+3n/ox4M32RNOZ2yYfo4DB+jd5yQVX0Nd9PbqPhDt0Tizd/fe2pTmfEv05/ZcZSB1psqhfAqX2crgCpMxCp1oDt9WPvUoX0416ceBxwO5wE6obXqlfvzK2Ics7f+py7hOObRSWtSgRnWPkG8C1ZsJu/FvJx2ssbw+DK1SfAMMPeIGbGmDJIj0P2ZeW9768Ig7riLhhOpFKZ53w4iqS8kGEVurIh1NrX/8+sQ3QmFLm3zpxCIN8zvTq3lP8vatE+hkWKn6j9c/FGE5O+YONXfBGWpCZwE60Ho9USD95M782Bm+vOlpY1hiT/iA+PqiaHU0K4aFHdaJfB9rhuRC6ErQamg2NiqbKiTzVRx1cPa0noUPZhH4IwPsCvOVBlQwgJJa4vkzxGmaKuhLLKSaN0c/20d2tL8Kkw/LrwYiwgFRZ7q//lJwmEsYavZ3KOP6xfXGoystiJcN7EPAweCSsvUGVyKmzrAerzKS7ymGFbjcIoCiE5FfW33TZqKFupbl6GNhG+Eqv0AqeXIjKKgIzbO1eYJK6VfAM16MV/gqE3+m9mW3/+ihRjnv6QflW174ROE65Ib4hVjdF+nm0P99UZNGdgqaCNXrW/3RMOH2CyjbQC5e7e6z+gW+ukPYv4Sx0dxXNk5HAZNE3PAANmBg4hXAvT9ZbihtZe3pf9s0oQRQhTft+p7PnE9Ks+KBnuJ+yYXXMA7ayZkSVH9v6I8bNFmdsrP83fK0lv7Nj8+8LYjVzG8hyBestY7gDs80lOfOyCDyuy35Cf0ApjLIMwfqEqO2RKhEqRopPmro8akCWbxCXbHUNdxTNsnSDLJEcefbR/iMk/+XTFr9i++wjRAdlQynmmgMmZLbdu3azjBywX8GQR87Vkh0tmi+V3UIEcIJTWtOD3vzRP3WpOj4Cy+QdLUP+GATkv51Sqv3IVMXyq3Jh17ieoKvyQIt62su8Bnf7iCsRv3EbiTJiRHDecfUbulNPuPeKt3MrLGWcvE/imeCpCs1ZspP5Bhm/hujkHIHpCZGDafiJT78OXY4C3GYpKjTlVYonNlzVB0jWT8DPF1KR/mdbEtN8JIHC9jf5/LwaP6s3nlSzbo1ckm/VqrxzCG77yS6voxPbhI/60AuGG8ZCpndMpCAedZPRj5Kja8Wd47ppTDqf0qPpDZ4O3xVx21qdx9GzgFgggYa5UWQN5xGfWCd7e/Hz/GTnJvhlconboFbB534TT8gzrgc8H15kfOmOTA223AFg/FgA2Y3YP5tz/bisml5kNoX7tgp4NcbD3ibJhwnXAg+uOtNq6px/ajc8OnCgMKz5OKZUTCnRefxnExgpAd2xk1snSrMXRL93xcu6tPdyezzHA7gEGtR3tcd9p9DWVVbZMxRzkeZnlK0/+O2st/HyWajkw31iMMF+JFP6OSfcuSXJiSWAiB+TyWKeUoRLdNKIsrt+MjYR3ZcaTfwbSLFoGE33ifUfhUPo2+oYX//9zJgRQJgIs/dSFXWpQWgnI8/v5Qnt9lZfHVdyo9IiUWvO+2NYwJe89gtJOgGF2mKoy4u9Nf1Rw+QtHp+UDc9LwrZqT1C/S+GECmNSu8wnKIP2JkSvzID1J92xba1O/+JlFRtUKf6nyGwEsKS8b11UtXn9YtKYt0hz7PtrOn6N6esC3uY7tCQuMGdb520Fjk/LPxUEZDF8r/oBVrY6O6j2mtHiqh/b7Ce+1eXFFx+up/mCmAT7RlZ2E7Z8aWtM83NvfB0byn+BbToSr1x2ZIcbLPUKmlkaqH1caUZRnT6w8l0pw/T2J4+kv8Fp6sGIeCKnWHDNr56zl2bDe/4urs8LABiU2hWf9K0pnj8k+h3Vjk5sEVcxhUgFyWdggpTeCE9dYJnUK5rRzC7D5A5vtLueFwkWqrNPmbCNvgyJKINxEDvdTYleM7iAPG1yAL4nTw11n1IMfW3zmKbBjqDzrqKW475q1FhTfnxJU1MPXlp7wAHl+hhcoHmESRO3yETztwZD3ErFOixe/IeYnoFcl/wGxSoFuzOAu0oIEkL/kyg6x0YIp/Yw70jU/AaPeNonNE/9tzGC2a/y93QnyWG5jtA7sqUYrzWHLBcNzTPkxqssv1HcwavfTwt0uIRVBCtQyHZWu7TmRu6CXTETtgVvmQq42uZ83BKu++/P9TInuImm0eCRabhcEZ+2v7z6aDsYhgarGSH3i+QEK12n1TECd5f/nGsmb2hILMKB7XfFwnnzTiLO96hqzj6I/iV5AZg16m2uh9S/cm0BBtFfHYxZE8yD1UMR3vHvuk9nxrLOLIS4LI0bnS/lIvrkOeW7popEpx/aJsuJlEhpsYBFxjjTghrIom0twxbFwVT4Ey5QXV1HVFBDkBsziEjpg9BtmAGap8tWQlWsTJu9I60GA5b2TRqN1YNnYeZRITvhOrxnQVvu1BNw6fgMgWVV6esEYvV1u6TtKpKAyiNRNNNrV1QfeiwYlTxcO+lcpmIhzsiJWL0WA9Q6NhtzjyhJBb1wKO7fAyR6GsnqM8mzJRrn5lTO+fk1G515FpfbTYGBkfCPIHYWQ6DPxixIFdJ3nDQIvXAbmZSQ+7ci9sa+Sujzgaf8k/wEGMZUBpNiionuipq0IW6z78+1BgWsfIJnAqMYTnQVq5hoEX75wcDWdjWjELEkwOXbvJqR1AclXK7W/o6xjI5HeYh86AvkPOxK1TupFWrOCq0NeqdHneEjIhKejRVUWK5y+iOXga0JCsANfCMnETcpjZnxnqmdsuWAGpWCccnLy3KRmxipt3iQ78vxHn2U9S8bW4CZ5/3p+lSCSqtdxW7ju+WfVy8UQslJLaLFdF9YqduI1NXrOeMVg+IMvhSOv75JKjMhombun31jJYo4scL5HdMxd4iT5syhQkCQ2GmkjK132+TN1W2sDt2f+k1fon8jgAg08TRNv0Ydmi4cFfkIbMqAMQiLy0PMeDFyYW+pdOj/UB05gG/PE0ej/zru19x6cijzA3Ohm/SGRQJBI/f+Kj6x+WYrjeWt/6ohPQqBeGrk3ICgvW3r4N55VpOOSMsunV2NKtUdhRNcijrBKBAnPRQ33Iid4OkLt++WAfQqgBF7ulneYQAA';   /* 本周进度的黄色宝箱（Kris 2026-11-17） */
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const L=()=>S.tl||1;
  function left(){
    questsFor(); try{ periodFor(); }catch(e){}
    const h=HEROES.find(x=>x[0]===S.hero)||HEROES[0], tl=L(), need=tl<100?tneed(tl):1, pct=tl<100?Math.min(100,(S.tx||0)/need*100):100;
    const qs=S.quests||[], qd=qs.filter(q=>q.c||q.h>=q.n).length, ck=S.checkin&&S.checkin.last===today();
    const QGO0={won:'wild',caught:'wild',fed:'team',harvest:'farm',mine:'mine',explore:'explore',fish:'fish',boss:'boss'};
    const rows=[[ck,'签到领取奖励','daily']].concat(qs.map(q=>[q.c||q.h>=q.n,q.t+(q.n>1?`（${Math.min(q.h,q.n)}/${q.n}）`:''),q.c||q.h>=q.n?'daily':(QGO0[q.k]||'daily')]));
    const W=S.wq||{list:[]}, wd=W.list.filter(q=>q.c||q.h>=q.n).length, wn=W.list.length;
    const wi=weekInfo(), sqs=(()=>{ try{ sqWeekly(); return sqVisible().week.filter(q=>sqState(q)!=='done'&&sqState(q)!=='lock'); }catch(e){ return []; } })();
    const sqT=q=>q.type==='defeat'?`讨伐 ${SP[q.sp][0]}（Lv${q.lv}）`:q.type==='bring'&&ITEMS[q.k]?`收集 ${ITEMS[q.k][0]} ×${q.n}`:'特别任务';
    const bs=(S.bosses||[]); const b=bs[0];
    const P0=pendingOf(), now0=Date.now(), notes=[];   /* 联盟公告：每一条各自点进对应的页面（Kris 2026-11-17） */
    const row=(go,ic,t,sub,n)=>`<button type="button" class="hmnr" data-hgo="${go}"><span class="ic">${ic}</span><span class="tx"><b>${t}</b><small>${sub}</small></span>${n?`<span class="nbadge">${n}</span>`:''}<span class="ar">›</span></button>`;
    if(sqs.length){ const q=sqs[0], ic=q.type==='defeat'?`<img src="${spf(q.sp,false)}" alt="">`:ITEMS[q.k]?iImg(q.k,30):'⭐'; notes.push(row('sq',ic,'本周特别任务',`${esc(sqT(q))}${sqs.length>1?` 等 ${sqs.length} 个`:''} · 剩余 ${wi.left} 天`,P0.sq)); }
    /* 世界 Boss、紧急事件搬到右边「进行中的活动」（Kris 2026-12-24），这里只放公告类：本周特别任务、委托、研究 */
    if(P0.cm) notes.push(row('cm',iImg('b_great',30),'联盟委托板',`有 ${P0.cm} 条委托可以领奖励`,P0.cm));
    if(!notes.length) notes.push('<div class="muted">暂时没有新公告。</div>');
    const QGO={won:'wild',caught:'wild',fed:'ranch',harvest:'farm',mine:'mine',explore:'explore',fish:'fish',boss:'boss'};
    const qAll=qs.length+1, qDone=qd+(ck?1:0), qOpen=(()=>{ try{ return localStorage.getItem('ose.ranch.hmq')!=='0'; }catch(e){ return true; } })();
    return `<div class="hmc">
      <div class="card hmtrc"><button class="hmtr" data-hgo="card"><img src="data:image/png;base64,${TCIMG[h[0]]}" alt=""><span style="flex:1;min-width:0"><b>${esc(CONSOLE_USER.name)}</b>${window.myTitleTag?'<div class="hmttl">'+myTitleTag()+'</div>':''}<div class="lv">训练家 Lv.<em>${tl}</em></div></span></button>
        <div class="hmxp"><div class="bar"><i style="width:${pct}%"></i></div><small>${tl<100?`EXP ${(S.tx||0).toLocaleString()} / ${need.toLocaleString()} · ${Math.floor(pct)}%`:'已满级'}</small></div>
        <div class="hmw"><span>${coinIcon(18)} ${(+S.coins).toLocaleString()}</span><span>${iImg('stardust',18)} ${(+S.stars).toLocaleString()}</span></div></div>
      <details class="card hmqd" ${qOpen?'open':''}><summary><h3 class="hmh">今日目标 <small>${qDone}/${qAll}</small></h3><span class="bar hmqb"><i style="width:${qAll?qDone/qAll*100:0}%"></i></span></summary><ul class="hmq">${rows.map(([ok,t,g])=>`<li class="${ok?'ok':''}" data-hgo="${g}" style="cursor:pointer" title="${ok?'已完成':'点一下前往'}"><i>${ok?'✓':''}</i><span>${esc(t)}</span>${ok?'':'<em>›</em>'}</li>`).join('')}</ul></details>
      <div class="card"><h3 class="hmh">本周与公告</h3><button type="button" class="hmwk hmwkb" data-hgo="daily"><img class="hmchest" src="${HM_CHEST}" alt=""><div><span class="hmwkt">本周挑战 <b>${wd}/${wn}</b></span><div class="bar"><i style="width:${wn?wd/wn*100:0}%;background:var(--sun)"></i></div></div><span class="ar">›</span></button><div class="hmnote" style="margin-top:8px">${notes.join('')}</div></div>
    </div>`; }
  function right(){
    const ms=(S.team||[]).map(mon).filter(Boolean), avg=ms.length?Math.round(ms.reduce((a,m)=>a+m.lv,0)/ms.length):0;
    const P=pendingOf(), ni=g=>{ const e=document.querySelector(`#nav [data-grp="${g}"] .ni`); return e?e.innerHTML:''; };
    const QK=[['dex','图鉴',`<span class="im" style="background-image:url(${XART.dex})"></span>`],['bag','背包',ni('items')],['arena','对战',ni('battle')],['rank','排行榜',ni('rank')],['gacha','珍宝阁',ni('gacha')],['shop','商场',ni('shop')]];
    const stOf=m=>isBusy(m)?['派遣中','b']:isFnt(m)?['倒下','d']:(m.sta&&STA_TAG[m.sta])?[STA_TAG[m.sta][0],'s']:monHpR(m)<1?['受伤','h']:['健康','ok'];
    const T=[['explore','探索队回来了',P.explore,XART.ex],['mine','矿洞有收获',P.mine,XART.mine],['fish','钓鱼池有收获',P.fish,XART.fish],['fossil','化石复原好了',P.fossil,XART.fos],['boss','世界 Boss 全员奖励',P.boss,null]].filter(x=>x[2]>0);
    return `<div class="hmc">
      <div class="card"><h3 class="hmh">我的队伍</h3><div class="hmteam2">${Array.from({length:6},(_,i)=>{ const m=ms[i]; if(!m) return `<button data-hgo="team" class="e" title="空位"><span>＋</span></button>`; const r=isFnt(m)?0:monHpR(m), st=stOf(m); return `<button data-hgo="team" title="${esc(nameOf(m))} Lv${m.lv} · ${st[0]}"><img src="${spm(m)}" alt=""><b>Lv${m.lv}</b><span class="hmhp"><i class="${r>.5?'g':r>.2?'y':'r'}" style="width:${Math.round(r*100)}%"></i></span><em class="st ${st[1]}">${st[0]}</em></button>`; }).join('')}</div>
        <div class="hmts"><span>平均 <b>Lv.${avg}</b> × ${ms.length}</span><button class="btn alt" data-hgo="team">编队 →</button></div></div>
      <div class="card"><h3 class="hmh">待处理事项 <small>${T.length?T.reduce((a,x)=>a+x[2],0)+' 项':''}</small></h3>${T.length?`<div class="hmtodo">${T.map(([k,t,n,img])=>`<button data-hgo="${k}"><span class="ic">${img?`<span class="im" style="background-image:url(${img})"></span>`:iImg('stardust',24)}</span><span class="tx">${t}</span><span class="nbadge">${n}</span></button>`).join('')}</div>`:'<div class="muted hmempty">✓ 都处理好了</div>'}</div>
      <div class="card"><h3 class="hmh">快捷入口</h3><div class="hmqk hmqk3">${QK.map(([k,n,ic])=>{ const lk=(FEAT[k]||0)>L(); return `<button data-hgo="${k}" class="${lk?'lock':''}" title="${lk?`训练家 Lv${FEAT[k]} 开放`:n}"><span class="qi">${ic}</span>${n}</button>`; }).join('')}</div></div>
    </div>`; }
  /* 中间 · 综合控制台（Kris 2026-12-24）：拿掉地图，改成 运营状态 → 活动中心 → 任务与奖励，全部读实际游戏数据 */
  function mid(){ return `<div class="hmc hmmid">${hmOps()}${hmEvents()}${hmTasks()}</div>`; }
  function hmOps(){ const now=Date.now(), tl=L(), st=(()=>{ try{ return nurStat(); }catch(e){ return {egg:{run:0,done:0,tot:0},xp:{run:0,done:0,lock:1}}; } })();
    const plots=((S.farm&&S.farm.p)||[]).slice(0,(()=>{ try{ return nPlots(); }catch(e){ return 0; } })()), fr=plots.filter(x=>x&&x.ready<=now).length, fg=plots.filter(x=>x&&x.ready>now), fNext=fg.length?Math.min(...fg.map(x=>x.ready)):0;
    const heal=S.mons.filter(m=>{ try{ return needHeal(m); }catch(e){ return false; } }), hTeam=heal.filter(m=>(S.team||[]).includes(m.uid)).length;
    const XF=(()=>{ try{ return natSt().xp; }catch(e){ return null; } })(), xEnd=XF?XF.start+XF.hrs*3600e3:0;
    const card=(o)=>`<button class="hmop ${o.cls||''}" ${o.attr}>${o.lock?`<span class="hmopl">🔒 训练家 Lv${o.lock} 开放</span>`:''}<span class="hmoph"><span class="hmopi">${o.ic}</span><span class="hmops ${o.sc}">${o.s}</span></span><b class="hmopt">${o.t}</b><span class="hmopn">${o.n}</span><small>${o.sub}</small><span class="hmopgo">${o.go} →</span></button>`;
    const eggLk=(FEAT.nursery||0)>tl, farmLk=(FEAT.farm||0)>tl;
    const C=[
      card({attr:'data-hnur="egg"',ic:`<span class="im" style="background-image:url(${XART.nue})"></span>`,t:'孵蛋培育',lock:eggLk&&FEAT.nursery,cls:st.egg.done?'hot':'',s:st.egg.done?'可领取':st.egg.run?'进行中':'空闲',sc:st.egg.done?'gold':st.egg.run?'run':'idle',n:`${st.egg.run+st.egg.done} / ${st.egg.tot}`,sub:st.egg.done?`${st.egg.done} 个蛋已经孵好`:st.egg.run?`${st.egg.run} 个培育栏正在孵化`:'培育栏都空着',go:'进入培育中心'}),
      card({attr:'data-hgo="farm"',ic:iImg('br_oran',30),t:'农场经营',lock:farmLk&&FEAT.farm,cls:fr?'hot':'',s:fr?'可收获':fg.length?'生长中':'空闲',sc:fr?'gold':fg.length?'run':'idle',n:fr?`${fr} 块`:`${fg.length} / ${plots.length}`,sub:fr?'作物已经成熟':fg.length?`下一块 <span data-bl2="${fNext}">${fmtT(Math.max(0,fNext-now))}</span> 后成熟`:'田地空着，去种点什么',go:'进入农场'}),
      card({attr:'data-hgo="pcenter"',ic:iImg('potion',30),t:'宝可梦健康',cls:hTeam?'warn':'',s:heal.length?'待治疗':'健康',sc:hTeam?'red':heal.length?'amber':'ok',n:`${heal.length} 只`,sub:heal.length?(hTeam?`队伍里有 ${hTeam} 只需要恢复`:'需要恢复状态'):'全部状态良好',go:'进入宝可梦中心'}),
      card({attr:'data-hnur="xp"',ic:iImg('m_xp2',30),t:'经验培育',lock:(eggLk&&FEAT.nursery)||(st.xp.lock?0:0),cls:st.xp.done?'hot':'',s:st.xp.lock?'未开放':st.xp.done?'可领取':st.xp.run?'进行中':'空闲',sc:st.xp.done?'gold':st.xp.run?'run':'idle',n:`${st.xp.done&&XF?XF.mons.length:st.xp.run} 只`,sub:st.xp.lock?'训练家 1 星开放':st.xp.done?'训练完成，可以领取':st.xp.run?`<span data-bl2="${xEnd}">${fmtT(Math.max(0,xEnd-now))}</span> 后完成`:'没有宝可梦在训练',go:'查看培育进度'})];
    return `<div class="card"><h3 class="hmh">综合运营中心 <small class="${C.some(c=>/hot|warn/.test(c.slice(0,30)))?'hmok2':'hmok'}">${C.some(c=>/hot|warn/.test(c.slice(0,30)))?'有事情要处理':'运营正常'}</small></h3><div class="hmops4">${C.join('')}</div></div>`; }
  function hmEvents(){ const now=Date.now(), tl=L();
    const ev=(()=>{ try{ return eventNow(1); }catch(e){ return null; } })(), b=(S.bosses||[]).find(x=>!x.def)||(S.bosses||[])[0], U=(()=>{ try{ return tl>=FEAT.urg?UG():null; }catch(e){ return null; } })(), uOpen=U?U.list.filter(q=>q.st!=='done').length:0, uEnd=(Math.floor((now+288e5)/864e5)+1)*864e5-288e5;
    const E=[];
    if(b) E.push(`<button class="hmev boss" data-hgo="boss"><img src="${spf(bossSp(b),b.shiny)}" alt=""><span><b>世界 Boss · ${SP[bossSp(b)][0]}</b><small>Lv${b.lv} · ${b.def?'已击败，':''}<span data-bl2="${b.expire}">${fmtT(Math.max(0,b.expire-now))}</span> 后离开</small></span><span class="ar">→</span></button>`);
    if(ev) E.push(`<button class="hmev" data-hev="1"><img src="${spf(ev.id,false)}" alt=""><span><b>传说活动 · ${ev.nm}</b><small>限时活动 · 还剩 ${ev.left} 天</small></span><span class="ar">→</span></button>`);
    if(uOpen) E.push(`<button class="hmev urg" data-hgo="urg"><span class="hmwarn">!</span><span><b>联盟紧急事件</b><small>还有 ${uOpen} 个 · <span data-bl2="${uEnd}">${fmtT(uEnd-now)}</span> 后刷新</small></span><span class="ar">→</span></button>`);
    /* 传说宝可梦挑战（2026-12-25 修：以前写「赢了有机会收服」、点了去传奇训练家）：成为任一地区冠军后显示，只拿奖励不能捕获，点了去「冒险 → 传说宝可梦挑战」 */
    if(E.length<3){ const lg=(()=>{ try{ const op=[0,1,2,3,4,5,6,7,8].filter(lgcOpen); if(!op.length) return null; const L=op.flatMap(ri=>[...lgcList(ri),LGC_BOSS[ri]].filter(Boolean)); return {n:L.length,w:L.filter(id=>((S.lgc||{})[id]||{}).c).length}; }catch(e){ return null; } })();
      if(lg) E.push(`<button class="hmev leg" data-hgo="lgc"><span class="hmwarn" style="background:#347447">★</span><span><b>传说宝可梦挑战</b><small>已打赢 ${lg.w} / ${lg.n} · 首次打赢有丰厚奖励（不能捕获）</small></span><span class="ar">→</span></button>`); }
    return `<div class="card"><h3 class="hmh">活动与挑战</h3>${E.length?`<div class="hmevs hmevs3">${E.slice(0,3).join('')}</div>`:'<div class="muted hmempty">现在没有进行中的活动。</div>'}</div>`; }
  function hmTasks(){ const P=pendingOf(), ck=!(S.checkin&&S.checkin.last===today()), QGO={won:'wild',caught:'wild',fed:'team',harvest:'farm',mine:'mine',explore:'explore',fish:'fish',boss:'boss'};
    const R=[]; if(ck) R.push({go:'daily',ic:'📅',t:'每日签到',sub:'连续签到有宝箱',ready:1});
    (S.quests||[]).forEach(q=>{ if(q.c) return; const ok=q.h>=q.n; R.push({go:ok?'daily':(QGO[q.k]||'daily'),ic:'✔',t:q.t,sub:'每日任务',ready:ok,h:Math.min(q.h,q.n),n:q.n}); });
    const wk=Math.max(0,(P.daily||0)-(ck?1:0)-(S.quests||[]).filter(q=>q.h>=q.n&&!q.c).length);
    if(wk) R.push({go:'daily',ic:'🗓',t:'每周 / 每月挑战奖励',sub:`${wk} 个可以领取`,ready:1});
    if(P.cm) R.push({go:'cm',ic:'📋',t:'委托任务奖励',sub:`${P.cm} 条委托可以领取`,ready:1});
    if(P.sq) R.push({go:'sq',ic:'⭐',t:'特别任务可提交',sub:`${P.sq} 个特别任务`,ready:1});
    if(P.ms) R.push({go:'ms',ic:'🏆',t:'成就奖励',sub:`${P.ms} 个成就可以领取`,ready:1});
    if(P.lab) R.push({go:'lab',ic:'🔬',t:'图鉴研究奖励',sub:`${P.lab} 个可以领取`,ready:1});
    R.sort((a,b)=>(b.ready?1:0)-(a.ready?1:0)); const nr=R.filter(x=>x.ready).length, show=R.slice(0,6);
    return `<div class="card"><h3 class="hmh">任务与奖励 <small>${nr?nr+' 项可领取':''}</small><button class="hmmore2" data-hgo="daily">查看全部任务 →</button></h3>${show.length?`<div class="hmtk">${show.map(x=>`<button class="${x.ready?'rd':''}" data-hgo="${x.go}"><span class="ic">${x.ic}</span><span class="tx"><b>${esc(x.t)}</b><small>${x.sub}</small>${x.n&&!x.ready?`<span class="bar"><i style="width:${x.h/x.n*100}%"></i></span>`:''}</span>${x.ready?'<span class="go rd">领取</span>':`<span class="go">${x.n?`${x.h}/${x.n}`:''} 前往 ›</span>`}</button>`).join('')}</div>`:'<div class="muted hmempty">今天的任务都完成了 🎉</div>'}</div>`; }

  function rHome(){
    try{ mapPopClose(); }catch(e){}
    $('#main').innerHTML=`<section class="panel"><div class="hm">${left()}${mid()}${right()}</div></section>`; hmNavSync();
    document.querySelectorAll('#main [data-hgo]').forEach(e=>e.onclick=ev=>{ ev.stopPropagation(); go(e.dataset.hgo); });
    document.querySelectorAll('#main [data-hnur]').forEach(e=>e.onclick=()=>{ NURPG=e.dataset.hnur; go('nursery'); });
    { const d=document.querySelector('#main .hmqd'); if(d) d.addEventListener('toggle',()=>{ try{ localStorage.setItem('ose.ranch.hmq',d.open?'1':'0'); }catch(e){} }); }
    document.querySelectorAll('#main [data-hev]').forEach(hv=>hv.onclick=()=>{ gTab='ev1'; go('gacha'); });
  }
  window.hmNavSync=function(){ let tb=document.getElementById('hmtop'); const ct=document.querySelector('.wrap.shell>.content'); if(!tb&&ct){ tb=document.createElement('div'); tb.id='hmtop'; tb.className='hmtop'; tb.innerHTML='<button type="button" class="hmlogo" title="回到主页"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#fff" stroke="#2a2a2a" stroke-width="3"/><path d="M3 24a21 21 0 0 1 42 0z" fill="#e5463b" stroke="#2a2a2a" stroke-width="3"/><path d="M3 24h42" stroke="#2a2a2a" stroke-width="3"/><circle cx="24" cy="24" r="7" fill="#fff" stroke="#2a2a2a" stroke-width="3"/><circle cx="24" cy="24" r="3" fill="#fff" stroke="#bbb" stroke-width="1.5"/><path d="M11 15a14 14 0 0 1 9-6" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/></svg><span><b>我的宝可梦牧场</b><small>训练家 · 冒险 · 收集 · 对战</small></span></button><nav class="hmnav" id="hmnav" aria-label="主选单"></nav><span class="tbsync" id="tbsync" aria-live="polite"></span><a class="tbback" id="tbback" href="/" target="_top" hidden>← 返回 Console</a>'; { const o=document.getElementById('syncst'); if(o) tb.querySelector('#tbsync').textContent=o.textContent; } ct.insertBefore(tb,ct.firstChild); tb.querySelector('.hmlogo').onclick=()=>{ if(S&&S.chosen) go('ranch'); }; }
    if(tb) tb.hidden=false; { const bl=document.getElementById('backlink'), tb2=document.getElementById('tbback'); if(bl&&tb2){ tb2.hidden=bl.hidden; tb2.href=bl.getAttribute('href')||'/'; } }
    const hn=document.getElementById('hmnav'), src=document.getElementById('nav'); if(!hn||!src) return; if(hn.childElementCount&&hn.__src===src.innerHTML) return; hn.__src=src.innerHTML; hn.innerHTML=src.innerHTML; pendPhase(hn); setTimeout(()=>{ const on=hn.querySelector('[aria-selected=true]'); if(on&&hn.scrollWidth>hn.clientWidth) hn.scrollLeft=Math.max(0,on.offsetLeft-hn.clientWidth/2+on.offsetWidth/2); },0); hn.querySelectorAll('[data-grp]').forEach(b=>{ b.removeAttribute('role'); b.onclick=()=>{ const o=document.querySelector('#nav [data-grp="'+b.dataset.grp+'"]'); if(o) o.click(); }; }); };
  { const _rd=render; render=function(){ const r=_rd.apply(this,arguments); document.body.classList.toggle('onhome',!!(S&&S.chosen)&&(tab==='ranch'||tab==='map')); return r; }; }
  setInterval(()=>{ try{ hmNavSync(); }catch(e){} },1000);
  addEventListener('resize',()=>{ try{ hmNavSync(); }catch(e){} });
  { const _rs=renderShell; renderShell=function(){ const r=_rs.apply(this,arguments); try{ hmNavSync(); }catch(e){} return r; }; }
  rRanch=function(){ rHome(); }; rMap=function(){ tab='ranch'; rHome(); };   /* 全地图从主页拿掉（Kris 2026-12-24），旧存档停在 map 也回主页 */
  if(typeof RENDER!=='undefined'){ if(RENDER.ranch) RENDER.ranch=rRanch; if(RENDER.map) RENDER.map=rMap; }
  setTimeout(()=>{ try{ if(typeof S!=='undefined'&&S&&S.chosen){ renderShell(); render(); } }catch(e){} },0);   /* 开页时第一次画面在这段代码之前就画好了，这里重画一次，主页和新标签才会出现 */
})();
/* ===== 第十三阶段 · 主页结束 ===== */
/* ===== 第十四阶段（Kris 2026-11-18）：称号 · 排行榜（对战塔 2026-12-18 移除） =====
   别的账号的资料来自 Console 后台：players 每一行带上存档里的 S.pub（公开资料）。
   后台还没加 pub 时，排行榜照样能用（看不到的那一栏显示「—」）。好友页面（拜访牧场、送礼物）已经拿掉（Kris 2026-11-19）。 */
(function(){
  const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const SYNC=()=>window.__POKEFARM_SYNC;

  /* ---------- 页面、分组 ---------- */
  TABNAME.rank='排行榜';

  /* ---------- 存档里的新资料 ---------- */
  try{ if(S.urg&&S.urg.wk) delete S.urg.wk; }catch(e){}   /* 排行榜移除「本周紧急任务」（Kris 2026-12-27）：不再记每周完成数 */

  /* ---------- 称号 ---------- */
  const caughtN=()=>Object.keys(S.dex||{}).filter(i=>+i<=1025).length, shinyN=()=>Object.keys(S.dexS||{}).filter(i=>+i<=1025).length, badgeN=()=>Object.keys(S.badges||{}).length;
  const GYMS=()=>TR.regions.reduce((a,r)=>a+r.gyms.length,0);
  const TITLES=[
    ['rookie','新人训练家','一开始就有',()=>true,1],
    ['lv50','资深训练家','训练家 Lv50',()=>(S.tl||1)>=50,2],
    ['lv100','传说训练家','训练家 Lv100',()=>(S.tl||1)>=100,4],
    ['dex200','图鉴收藏家','图鉴捉到 200 种',()=>caughtN()>=200,1],
    ['dex500','图鉴研究员','图鉴捉到 500 种',()=>caughtN()>=500,2],
    ['dex1025','图鉴大师','全国图鉴 1025 种全部捉到',()=>caughtN()>=1025,4],
    ['sh10','闪光猎人','异色图鉴 10 种',()=>shinyN()>=10,2],
    ['sh50','闪光收藏家','异色图鉴 50 种',()=>shinyN()>=50,3],
    ['sh100','闪耀之王','异色图鉴 100 种',()=>shinyN()>=100,4],
    ['bd16','徽章收集者','拿到 16 枚徽章',()=>badgeN()>=16,1],
    ['bdall','全国制霸','拿到全部地区的徽章',()=>badgeN()>=GYMS(),3],
    ['ch1','地区冠军','成为任何一个地区的冠军',()=>champCount()>=1,2],
    ['chall','九冠王','成为全部 9 个地区的冠军',()=>champCount()>=TR.regions.length,4],
    ['lg5','传奇挑战者','打败 5 位传奇训练家',()=>Object.keys(S.legendBeat||{}).length>=5,3],
    ['rk','段位大师','对战段位达到大师（1500 分）',()=>((S.pvp&&S.pvp.rating)||0)>=1500,3],
    ['ug50','救援先锋','紧急任务累计完成 50 个',()=>((S.urg&&S.urg.total)||0)>=50,2],
    ['mega','超级进化大师','超级进化挑战全部打赢',()=>{ try{ return !!S.mgcAll||mgcAllDone(); }catch(e){ return !!S.mgcAll; } },4],
    /* 传说宝可梦挑战 / 霸主宝可梦挑战 / 讨伐战的称号（Kris 2026-12-10） */
    ['lgc10','传说的见证者','传说宝可梦挑战打赢 10 只',()=>ttlLg().filter(id=>((S.lgc||{})[id]||{}).c).length>=10,1],
    ['lgcb','地区守护神','打赢任何一个地区的传说大 Boss',()=>LGC_BOSS.some(id=>((S.lgc||{})[id]||{}).c),2],
    ['lgcall','传说征服者','传说宝可梦挑战全部打赢（每一只和每个组合）',()=>ttlLg().every(id=>((S.lgc||{})[id]||{}).c)&&ttlGrp().every(k=>((S.lgcg||{})[k]||{}).c),3],
    ['lgcx','地狱行者','传说宝可梦挑战的地狱难度全部通关',()=>ttlLg().every(id=>(lgxRec('m'+id).x||{}).c)&&ttlGrp().every(k=>(lgxRec('g'+k).x||{}).c),4],
    ['lgcm','梦魇终结者','传说宝可梦挑战的梦魇难度全部通关',()=>ttlLg().filter(id=>LGC_BOSS.includes(id)||LGC_NM.has(id)||LGC_NMS.has(id)).every(id=>(lgxRec('m'+id).m||{}).c)&&ttlGrp().every(k=>(lgxRec('g'+k).m||{}).c),4],
    ['ttm6','试炼挑战者','打赢 6 只霸主宝可梦',()=>TTM.filter(t=>((S.ttm||{})[t[0]]||{}).c).length>=6,2],
    ['ttmall','岛之霸者','霸主宝可梦挑战 12 只全部打赢',()=>TTM.every(t=>((S.ttm||{})[t[0]]||{}).c),3],
    ['ev1','正义使者','讨伐战打赢任何一个组织',()=>EVORG.some(o=>evDone(o)),1],
    ['evall','邪恶克星','讨伐战全部组织都讨伐成功',()=>EVORG.every(o=>evDone(o)),3],
    ['evx','终极制裁者','讨伐战全部组织都讨伐成功 3 次以上',()=>EVORG.every(o=>evWins(o)>=3),4],
    /* 更多玩法的称号（Kris 2026-12-10）。以前没有记录的次数（收成、抽卡、签到、闪光孵化、委托、变身）从 v696 开始记 */
    ['boss10','Boss 讨伐队','累计参加 10 次世界 Boss',()=>ttlL('boss')>=10,2],
    ['boss50','Boss 杀手','累计打赢 50 次世界 Boss',()=>ttlL('bossW')>=50,3],
    ['e4all','四天王克星','全部地区的四天王重赛都打赢',()=>TR.regions.every((r,ri)=>Object.values((S.e4R||{})[ri]||{}).some(x=>x&&x.c)),3],
    ['fish100','钓鱼大师','钓鱼池累计钓 100 次',()=>((S.fish&&S.fish.cast)||0)>=100,1],
    ['mine100','矿工','矿洞累计挖 100 次',()=>((S.mine&&S.mine.dug)||0)>=100,1],
    ['fos','化石博士','全部 '+FOS_LIST.length+' 种化石宝可梦都复原过',()=>FOS_LIST.every(id=>((S.fos&&S.fos.rev)||{})[id]),2],
    ['harv100','农场主','农场累计收成 100 次',()=>ttlL('p_harvest')>=100,1],
    ['egg100','培育专家','培育中心累计孵出 100 只',()=>ttlL('egg')>=100,2],
    ['eggS','闪光培育家','培育中心孵出异色宝可梦',()=>ttlL('eggS')>=1,3],
    ['mlv100','百级训练家','有 1 只宝可梦达到 Lv100',()=>ttlF('lv100'),2],
    ['team100','顶尖队伍','队伍 6 只都是 Lv100',()=>ttlF('team100'),3],
    ['ev510','努力家','有 1 只宝可梦努力值练满 510',()=>ttlF('ev510'),2],
    ['pull100','寻宝人','珍宝阁累计抽 100 次（宝可梦、道具都算）',()=>ttlL('p_pull')>=100,1],
    ['rich','大富翁','持有 100 万金币',()=>ttlF('rich'),3],
    ['tmall','招式学习器收藏家','收集全部招式学习器',()=>ttlF('tmall'),4],
    ['gim4','全能训练家','Mega 进化、Z 招式、极巨化、太晶化都用过',()=>['mega','z','dyn','tera'].every(k=>((S.life||{}).gm||{})[k]),2],
    ['ck100','忠实玩家','累计签到 100 天',()=>Math.max(ttlL('p_checkin'),(S.checkin&&S.checkin.streak)||0)>=100,3],
    ['cm50','委托达人','委托任务和特别任务累计完成 50 个',()=>ttlL('cm')+ttlL('sq')>=50,2]];
  const ttlLg=()=>[...new Set(TR.regions.flatMap((r,ri)=>[LGC_BOSS[ri],...lgcList(ri)]).filter(Boolean))], ttlGrp=()=>LGC_GRP.flatMap((G,ri)=>(G||[]).map((g,gi)=>lgcGrpKey(ri,gi)));
  const TT={}; TITLES.forEach(t=>TT[t[0]]=t);
  /* 卡片背面「更多战斗记录」：传说宝可梦挑战、霸主宝可梦挑战打赢几只（也放进公开资料） */
  window.__cardXX=()=>{ try{ const lg=ttlLg(); return {lgc:lg.filter(id=>((S.lgc||{})[id]||{}).c).length,lgcT:lg.length,ttm:TTM.filter(t=>((S.ttm||{})[t[0]]||{}).c).length,ttmT:TTM.length}; }catch(e){ return {}; } };
  const TCOL=['','#6b8f5e','#3b82c4','#8a5ac0','#c9900f'];
  const titleOK=id=>{ const t=TT[id]; try{ return !!(t&&t[3]()); }catch(e){ return false; } };
  const myTitle=()=>S.title&&titleOK(S.title)?S.title:'rookie';
  window.titleTag=(id,name,small)=>{ const t=TT[id], n=t?t[1]:name; if(!n) return ''; const c=TCOL[t?t[4]:2]; return `<span class="ttl${small?' s':''}" style="--tc:${c}">${esc(n)}</span>`; };
  let ttlSeen=null;
  function titleCheck(){ const got=TITLES.filter(t=>titleOK(t[0])).map(t=>t[0]); S.titleGot=S.titleGot||null; if(!S.titleGot){ S.titleGot=got; return; } const nw=got.filter(k=>!S.titleGot.includes(k)); if(nw.length){ S.titleGot=got; const ta=S.titleAt=S.titleAt||{}; nw.forEach(k=>{ if(!ta[k]) ta[k]=Date.now(); }); toast('获得新称号：'+nw.map(k=>'「'+TT[k][1]+'」').join('、')+'，到训练家卡片里佩戴'); dlog('reward','获得称号 '+nw.map(k=>TT[k][1]).join('、')); } }

  /* ---------- 公开资料：别人在排行榜、训练家卡片里看到的（存档时一起更新） ---------- */
  function pubSnap(){ const id=myTitle(); return {v:1,title:id,titleN:TT[id][1],urgT:(S.urg&&S.urg.total)||0,dex:caughtN(),shiny:shinyN(),farm:cardInfo().farm,card:cardX()}; }
  window.__pubSnap=pubSnap;   /* save() 每次存档时调用 */
  const pubOf=o=>o&&o.pub&&typeof o.pub==='object'?o.pub:null;



  /* 不在 Console 里（单机预览）：示例训练家补上一份假的公开资料，页面才看得出样子 */
  function fakePub(o,i){ const r=grRng(grHash('pub'+o.n)), tl=o.tl||10;
    const tlist=TITLES.filter(t=>t[4]<=(tl>60?4:tl>40?3:tl>20?2:1)); const tt=tlist[Math.floor(r()*tlist.length)];
    return {v:1,title:tt[0],titleN:tt[1],dex:o.caught,shiny:o.shiny||0,card:fakeCard(o,r)}; }
  /* 示例训练家的卡片背面：按等级、图鉴数编一份看起来合理的统计 */
  function fakeCard(o,r){ const tl=o.tl||10, cg=o.caught||0, w=Math.round(tl*tl*1.6+r()*400), bt=Math.round(w*(1.05+r()*.15)), cat=Math.round(cg*(1.6+r()*1.4)), boss=Math.round(tl*(.8+r()));
    let left=cg; const rdex=REGDEX.map(([a,b])=>{ const n=Math.min(b-a+1,Math.round(left*(.55+r()*.25))); left-=n; return n; }); rdex[0]+=Math.min(151-rdex[0],left);
    const pool=[6,9,3,25,59,130,149,248,373,376,445,448,462,609,635,94,143,131,212,282,330,350,571,612,658,700,887,998], team=[]; if(o.ace) team.push({id:o.ace.id,lv:o.ace.lv,shiny:!!o.ace.shiny});
    while(team.length<Math.min(6,1+Math.floor(tl/8))) team.push({id:pool[Math.floor(r()*pool.length)],lv:Math.max(5,tl-Math.floor(r()*12)),shiny:r()<.04});
    const top=team.reduce((a,m)=>!a||m.lv>a.lv?m:a,null);
    const X=__cardXX(); return {life:{bt,win:w,ball:Math.round(cat*(1.5+r())),cat,boss,bossW:Math.round(boss*(.6+r()*.3)),evo:Math.round(cg*.35),egg:Math.round(tl*(1+r()*3)),trade:Math.round(r()*tl),p_harvest:Math.round(tl*(2+r()*4))},team,rdex,mons:Math.round(cg*1.3),shOwn:o.shiny||0,leg:Math.min(LEGN,(o.legend||0)*3+Math.floor(r()*4)),top,lgc:Math.min(X.lgcT||0,Math.floor(tl/6*r()*2)),lgcT:X.lgcT,ttm:Math.min(X.ttmT||12,Math.floor(tl/8)),ttmT:X.ttmT}; }
  if(typeof RANKERS!=='undefined') RANKERS.forEach((o,i)=>{ if(!o.pub) o.pub=fakePub(o,i); });
  OTHERS.forEach((o,i)=>{ if(!SYNC()&&!o.pub) o.pub=fakePub(o,i); });
  const people=()=>{ const L=SYNC()?OTHERS:RANKERS; return L.map(o=>({...otherCard(o),uid:o.u||o.n})); };

  /* 训练家卡片：称号（卡片本体在 cardHtml 里读 d.ttl） */
  window.__cardX=()=>({ttl:myTitle()});   /* myCard() / otherCard() 会把这些并进去 */
  window.__ocX=o=>{ const p=pubOf(o); return {ttl:p?p.title:null,ttlN:p?p.titleN:null,card:p&&p.card?p.card:null}; };
  window.myTitleTag=()=>titleTag(myTitle());
  /* 训练家卡片页：称号收藏（Kris 2026-12-18 改版）：上面是正在佩戴的称号；下面可以按状态 / 分类 / 稀有度筛选、搜索；点一个称号弹出详情再佩戴 */
  const TCAT=[['collect','收集',['dex200','dex500','dex1025','sh10','sh50','sh100','fos','tmall']],['battle','战斗',['rk','mlv100','team100','ev510','gim4','boss10','boss50']],
    ['region','地区',['bd16','bdall','ch1','chall','lg5','e4all']],['chal','挑战',['mega','lgc10','lgcb','lgcall','lgcx','lgcm','ttm6','ttmall','ev1','evall','evx','ug50']],
    ['ranch','牧场',['fish100','mine100','harv100','egg100','eggS','cm50']],['special','特殊',['rookie','lv50','lv100','ck100','rich','pull100']]];
  const TCATOF={}; TCAT.forEach(([k,n,l])=>l.forEach(id=>TCATOF[id]=k)); TITLES.forEach(t=>{ if(!TCATOF[t[0]]) TCATOF[t[0]]='special'; });
  const TRN=['','普通','稀有','超稀有','传说'];
  const ttF={st:'all',cat:'all',r:0,q:''};
  const ttList=()=>{ const q=ttF.q.trim().toLowerCase(); return [...TITLES].sort((a,b)=>titleOK(b[0])-titleOK(a[0])).filter(t=>{ const ok=titleOK(t[0]); return (ttF.st==='all'||(ttF.st==='got')===ok)&&(ttF.cat==='all'||TCATOF[t[0]]===ttF.cat)&&(!ttF.r||t[4]===ttF.r)&&(!q||(t[1]+t[2]).toLowerCase().includes(q)); }); };
  const ttCardH=(t,cur)=>{ const ok=titleOK(t[0]), on=t[0]===cur; return `<button type="button" class="ttlc r${t[4]} ${ok?'':'lock'} ${on?'on':''}" data-ttl="${t[0]}" style="--tc:${TCOL[t[4]]}" aria-label="${t[1]}，${TRN[t[4]]}，${on?'佩戴中':ok?'已获得':'未解锁'}"><span class="ttrr">${TRN[t[4]]}</span><b>${ok?'':'<i class="ttlk" aria-hidden="true">🔒</i>'}${t[1]}</b><small>${t[2]}</small><em class="${on?'on':ok?'got':'no'}">${on?'✓ 佩戴中':ok?'已获得':'未解锁'}</em></button>`; };
  function ttDraw(el){ const cur=myTitle(), L=ttList(), g=el.querySelector('.ttlg');
    g.innerHTML=L.length?L.map(t=>ttCardH(t,cur)).join(''):'<div class="ttno muted">没有符合条件的称号。</div>';
    el.querySelectorAll('[data-ttst]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ttst===ttF.st)));
    el.querySelectorAll('[data-ttcat]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ttcat===ttF.cat)));
    el.querySelector('.ttcnt').textContent=`显示 ${L.length} 个`; }
  function ttPop(k){ const t=TT[k]; if(!t) return; const ok=titleOK(k), on=myTitle()===k, at=(S.titleAt||{})[k], cat=(TCAT.find(c=>c[0]===TCATOF[k])||['','特殊'])[1];
    showRes({title:'称号详情',body:`<div class="ttpop" style="--tc:${TCOL[t[4]]}"><div class="ttph">${titleTag(k)}<span class="ttrr">${TRN[t[4]]}</span></div>
      <dl class="ttpd"><dt>获得条件</dt><dd>${t[2]}</dd><dt>分类</dt><dd>${cat}</dd><dt>稀有度</dt><dd>${TRN[t[4]]}</dd>
      <dt>状态</dt><dd>${on?'<b class="ttok">✓ 已获得 · 佩戴中</b>':ok?'<b class="ttok">✓ 已获得</b>':'<span class="muted">🔒 还没解锁</span>'}</dd>
      ${ok?`<dt>获得时间</dt><dd>${at?new Date(at).toLocaleString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'<span class="muted">以前就拿到了（那时还没记录时间）</span>'}</dd>`:''}
      <dt>佩戴效果</dt><dd>显示在训练家卡片、主页和排行榜，别人也看得到</dd></dl></div>`,
      actions:[[on?'已佩戴':ok?'佩戴这个称号':'还没解锁',()=>{ if(!titleOK(k)) return; S.title=k; save(); $('#gpop').hidden=true; toast('已佩戴称号「'+t[1]+'」'); render(); },'',!ok||on],['关闭',()=>{ $('#gpop').hidden=true; },'alt']]}); }
  { const _rc=rCard; rCard=function(){ _rc(); const host=document.querySelector('#main .panel'); if(!host) return; const cur=myTitle(), ct=TT[cur], got=TITLES.filter(t=>titleOK(t[0])).length;
      const el=document.createElement('div'); el.className='card ttbox';
      el.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:8px"><h2 style="margin:0">称号收藏</h2><span class="ttgot"><b>${got}</b> / ${TITLES.length}</span></div>
        <div class="ttcur" style="--tc:${TCOL[ct[4]]}"><div class="ttcl"><small>当前佩戴称号</small><div class="ttcn">${titleTag(cur)}</div><small class="muted">${ct[2]} · 佩戴后显示在训练家卡片、主页和排行榜</small></div><span class="ttrr">${TRN[ct[4]]}</span></div>
        <div class="ttbar"><span class="ttseg" role="group" aria-label="按状态筛选">${[['all','全部',TITLES.length],['got','已获得',got],['no','未获得',TITLES.length-got]].map(([k,n,c])=>`<button type="button" data-ttst="${k}" aria-pressed="${ttF.st===k}">${n} <small>${c}</small></button>`).join('')}</span>
          <input type="search" class="ttq" placeholder="搜索称号或条件" aria-label="搜索称号" value="${ttF.q.replace(/"/g,'&quot;')}">
          <select class="ttr" aria-label="按稀有度筛选"><option value="0">全部稀有度</option>${[1,2,3,4].map(r=>`<option value="${r}"${ttF.r===r?' selected':''}>${TRN[r]}</option>`).join('')}</select></div>
        <div class="ttcats" role="group" aria-label="按分类筛选"><button type="button" data-ttcat="all" aria-pressed="${ttF.cat==='all'}">全部</button>${TCAT.map(([k,n])=>{ const l=TITLES.filter(t=>TCATOF[t[0]]===k); return `<button type="button" data-ttcat="${k}" aria-pressed="${ttF.cat===k}">${n} <small>${l.filter(t=>titleOK(t[0])).length}/${l.length}</small></button>`; }).join('')}</div>
        <div class="ttleg"><span class="ttcnt"></span><span class="ttlegs">${[1,2,3,4].map(r=>`<i style="--tc:${TCOL[r]}">${TRN[r]}</i>`).join('')}</span></div>
        <div class="ttlg"></div>`;
      const first=host.children[1]; host.insertBefore(el,first||null); ttDraw(el);
      el.addEventListener('click',e=>{ const b=e.target.closest('[data-ttst],[data-ttcat],[data-ttl]'); if(!b) return;
        if(b.dataset.ttst){ ttF.st=b.dataset.ttst; return ttDraw(el); } if(b.dataset.ttcat){ ttF.cat=b.dataset.ttcat; return ttDraw(el); } ttPop(b.dataset.ttl); });
      el.querySelector('.ttq').addEventListener('input',e=>{ ttF.q=e.target.value; ttDraw(el); });
      el.querySelector('.ttr').addEventListener('change',e=>{ ttF.r=+e.target.value; ttDraw(el); }); }; }

  /* ---------- 排行榜：段位 / 图鉴 / 异色 ---------- */
  const RKT=[['rating','段位',d=>d.rating||0,d=>rankText(d.rating||0)],['dex','图鉴',d=>d.caught||0,d=>`${d.caught||0} 种`],['shiny','异色',d=>d.shiny||0,d=>`${d.shiny||0} 种`]];
  let rkTab=(()=>{ try{ const k=localStorage.getItem('ose.ranch.rk'); return RKT.some(t=>t[0]===k)?k:'rating'; }catch(e){ return 'rating'; } })(), rkQ='';   /* 以前选的分类被移除了（本周紧急任务，Kris 2026-12-27）就回到段位 */
  window.__rkReset=()=>{ rkTab='rating'; rkQ=''; };   /* 上面「排行榜」按钮回到段位 */
  /* 排行榜改版（Kris 2026-12-19）：上面概览（跟分类变）、前三名领奖台、第 4 名起双列卡片、底部固定「我的排名」；
     排名变化：每个分类记一份「昨天」的名次（过了 0 点那次打开时把今天的当成新的基准），↑ / ↓ / NEW 都是跟昨天比 */
  const RKU={rating:'分',dex:'种',shiny:'种'};
  const rkMove=(tk,all)=>{ let o={}; try{ o=JSON.parse(localStorage.getItem('ose.ranch.rkMv')||'{}')||{}; }catch(e){} const t=o[tk]||{}, now={}; all.forEach((d,i)=>now[d.mine?'@me':d.uid]=i+1);
    if(t.d!==today()){ t.base=t.cur||null; t.d=today(); } t.cur=now; o[tk]=t; try{ localStorage.setItem('ose.ranch.rkMv',JSON.stringify(o)); }catch(e){}
    const B=t.base; return d=>{ if(!B) return ''; const k=d.mine?'@me':d.uid, was=B[k], n=now[k]; if(was==null) return '<span class="rkmv new">NEW</span>'; return was>n?`<span class="rkmv up">↑${was-n}</span>`:was<n?`<span class="rkmv dn">↓${n-was}</span>`:'<span class="rkmv eq">–</span>'; }; };
  const rkTier=d=>{ const r=rankInfo(d.rating||0); return `<span class="rktier" style="--rc:${RANKC[r.n]||'#888'}">${r.n}${r.d?' '+r.d:''}</span>`; };
  const rkAux=(tk,d)=>{ const L=(d.card&&d.card.life)||{}; if(tk==='rating'){ const bt=L.bt||0, w=L.win||0; return bt?`胜 ${w} 场 · 胜率 ${Math.round(100*Math.min(w,bt)/bt)}%`:'还没有对战纪录'; }
    if(tk==='dex') return `完成率 ${((d.caught||0)/10.25).toFixed(1)}%`; return `异色完成率 ${((d.shiny||0)/10.25).toFixed(1)}%`; };
  const rkVal=(T,d)=>T[0]==='rating'?`${rkTier(d)}<b>${Math.max(0,d.rating||0)}</b><small>分</small>`:`<b>${T[2](d)}</b><small>${RKU[T[0]]}</small>`;
  window.rRank=function(){ plLoad(); const T=RKT.find(x=>x[0]===rkTab)||RKT[0], me={...myCard(),mine:1}, all=[...people().map(d=>({...d,mine:0})),me].sort((a,b)=>T[2](b)-T[2](a)), my=all.indexOf(me)+1;
    const mv=rkMove(T[0],all), q=rkQ.trim().toLowerCase(), hit=d=>!q||String(d.n).toLowerCase().includes(q)||(d.ttlN&&String(d.ttlN).toLowerCase().includes(q));
    const gap=i=>i>0?Math.max(0,T[2](all[i-1])-T[2](all[i])):0, img=d=>`data:image/png;base64,${TCIMG[d.hero]}`;
    const pod=(i,cls,medal,lab)=>{ const d=all[i]; if(!d) return '<div class="rkpd empty"></div>'; return `<button class="rkpd ${cls}${d.mine?' me':''}" data-rk="${i}"><span class="rkmd">${medal}</span><img src="${img(d)}" alt=""><b class="rkpn">${esc(d.n)}${d.mine?' <span class="tag r4">我</span>':''}</b>${d.ttl?`<span class="rkpt">${titleTag(d.ttl,d.ttlN,1)}</span>`:''}<div class="rkpv">${rkVal(T,d)}</div><small>${lab} · ${rkAux(T[0],d)}</small>${mv(d)}<span class="rkstep">${i+1}</span></button>`; };
    const card=(d,i)=>`<button class="rkc${d.mine?' me':''}" data-rk="${i}" ${d.mine?'id="rkme"':''}><span class="rkno">${String(i+1).padStart(2,'0')}${mv(d)}</span><img class="rk-h" alt="" src="${img(d)}"><div class="rkm"><div class="rkmh"><b>${esc(d.n)}</b>${d.mine?'<span class="tag r4">我</span>':''}${d.ttl?titleTag(d.ttl,d.ttlN,1):''}</div><small>训练家 Lv${d.tl} · 徽章 ${d.badgeN} · 图鉴 ${d.caught}</small><small class="rkaux">${rkAux(T[0],d)}</small></div><div class="rkv">${rkVal(T,d)}${i>0?`<small class="rkgap">距离上一名 ${gap(i)} ${RKU[T[0]]}</small>`:''}<span class="rkgo">查看卡片 →</span></div></button>`;
    const list=all.map((d,i)=>[d,i]).filter(([d,i])=>q?hit(d):i>=3);
    $('#main').innerHTML=`<section class="panel rkpage"><div class="card xhero bgh"><div class="xart" style="background-image:url(${XART.rank})"></div><small class="rkeng">TRAINER LEADERBOARD</small><h2 class="xt">排行榜</h2><div class="muted">点训练家看卡片；↑ / ↓ 是跟昨天比。${SYNC()?(PL.rows===null&&!PL.err?'正在读取…':'只列 Console 里已经开始玩的账号。'+(PL.err?' '+PL.err:'')):''}</div>
      <div class="rktabs" role="tablist">${RKT.map(x=>`<button role="tab" aria-selected="${x[0]===T[0]}" data-rkt="${x[0]}">${x[1]}</button>`).join('')}</div>
      <div class="lgov"><div><b>${all.length}</b><span>参与排名人数</span></div><div><b>${my}<small> / ${all.length}</small></b><span>我的当前名次</span></div><div><b>${T[0]==='rating'?Math.max(0,me.rating||0):T[2](me)}${T[0]==='rating'?`<small> ${rankInfo(me.rating||0).n}</small>`:''}</b><span>我的${T[0]==='rating'?'积分 · 段位':T[1]}</span></div><div><b class="rkauxb">${rkAux(T[0],me)}</b><span>${T[0]==='rating'?'胜场 / 胜率':'完成率'}</span></div></div></div>
      
      <div class="rksearch"><input type="search" id="rkq" placeholder="搜索训练家名字或称号" value="${esc(rkQ)}" aria-label="搜索训练家">${q?`<span class="muted">找到 ${list.length} 位</span>`:''}</div>
      ${q?'':`<div class="card rkpodc"><div class="rksh">🏆 顶尖训练家 <small class="muted">${T[1]}</small></div><div class="rkpod">${pod(1,'s2','🥈','第 2 名')}${pod(0,'s1','👑','冠军')}${pod(2,'s3','🥉','第 3 名')}</div></div>`}
      ${list.length?`${q?'':'<div class="rksh" style="margin:12px 0 6px">其他训练家</div>'}<div class="rkgrid">${list.map(([d,i])=>card(d,i)).join('')}</div>`:(q?'<div class="card muted">没有找到符合的训练家。</div>':'')}
      <button class="rkbar" id="rkbar" title="跳到我的位置"><span class="rkbk">我的排名</span><b class="rkbn">${my}</b><img src="${img(me)}" alt=""><span class="rkbm"><b>${esc(me.n)}</b><small>Lv${me.tl} · 徽章 ${me.badgeN} · 图鉴 ${me.caught}</small></span><span class="rkbv">${rkVal(T,me)}</span>${mv(me)}${my>1?`<small class="rkgap">距离上一名 ${gap(my-1)} ${RKU[T[0]]}</small>`:'<small class="rkgap">第一名！</small>'}</button></section>`;
    document.querySelectorAll('[data-rk]').forEach(b=>b.onclick=()=>{ rkPop=all[+b.dataset.rk]; showCardPop(rkPop); });
    document.querySelectorAll('[data-rkt]').forEach(b=>b.onclick=()=>{ rkTab=b.dataset.rkt; try{ localStorage.setItem('ose.ranch.rk',rkTab); }catch(e){} rRank(); });
    { const inp=$('#rkq'); let tm; inp.oninput=()=>{ clearTimeout(tm); tm=setTimeout(()=>{ rkQ=inp.value; rRank(); const n=$('#rkq'); if(n){ n.focus(); n.setSelectionRange(n.value.length,n.value.length); } },200); }; }
    $('#rkbar').onclick=()=>{ if(rkQ){ rkQ=''; rRank(); } const t=$('#rkme')||document.querySelector('.rkpd.me'); if(t){ t.scrollIntoView({behavior:'smooth',block:'center'}); t.classList.remove('rkflash'); void t.offsetWidth; t.classList.add('rkflash'); } }; };

  /* 页面路由：render 里那张表是写死的，这里补上新页面 */
  { const _r=render; render=function(){ if(tab==='tower'||tab==='wk') tab='arena';   /* 对战塔、周挑战已移除（Kris 2026-12-18） */ const r=_r.apply(this,arguments); try{ titleCheck(); }catch(e){} return r; }; }

  { const _g=GSEC.rank; GSEC.rank=()=>_g()+[
    gBox(gH('称号'),`<p>达成条件就会得到称号（图鉴、异色、徽章、冠军、段位、紧急任务……一共 ${TITLES.length} 个）。到<b>训练家卡片</b>里点一个佩戴，会显示在训练家卡片、主页，别人在排行榜里也看得到。</p>`),
    gBox(gH('排行榜','排行榜'),`<p>可以按<b>段位、图鉴、异色</b>排名。</p>`)].join(''); }   /* 原本的章节是字串，接在后面（Kris 2026-11-18：之前用 ... 展开把字拆成一个一个，指南变乱码） */
  const st=document.createElement('style'); st.textContent=`
.ttl{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:2px 10px;font:700 12.5px var(--sans);color:#fff;background:var(--tc);box-shadow:inset 0 -2px 0 #0002;white-space:nowrap;vertical-align:middle}.ttl::before{content:"★";font-size:11px;opacity:.85}.ttl.s{padding:1px 8px;font-size:11.5px}
.hmttl{margin:2px 0 3px}
.rktabs{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.rktabs button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 14px;font:700 13px var(--sans);color:var(--ink);cursor:pointer}.rktabs button[aria-selected=true]{background:var(--leaf);border-color:var(--leaf);color:#fff}`;
  document.head.appendChild(st);
  setTimeout(()=>{ try{ if(S&&S.chosen){ renderShell(); render(); } }catch(e){} },0);
})();

});
