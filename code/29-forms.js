/* 我的宝可梦牧场 · 基格尔德、奈克洛兹玛、太晶等形态变化；Boss 多阶段
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('29-forms#1',function(){
function zcDrop(k){ if(!zcOn()) return 0; const d=ZC_DROP[k]; if(!d||Math.random()>=d[0]) return 0; const n=d[1]+Math.floor(Math.random()*(d[2]-d[1]+1)); S.items.zcell=(S.items.zcell||0)+n; setTimeout(()=>toast(`得到 ${n} 个基格尔德细胞`),900); return n; }
/* 群聚变形以后 HP 补满（Kris 2026-11-25）：变身那一句显示出来、变身特效放完以后，血条从原来的 HP 慢慢涨到满，数字跟着跳 */
const ZYF=[];
function zyFillAdd(bt,sel,h,x0,x1,id0){ for(let i=ZYF.length-1;i>=0;i--) if(ZYF[i].bt===bt&&ZYF[i].sel===sel) ZYF.splice(i,1); ZYF.push({bt,sel,h:Math.max(0,h),x0,x1,n:bt.log.length,at:0,onm:SP[id0]&&SP[id0][0]}); }
function zyFillStop(bt){ for(let i=ZYF.length-1;i>=0;i--) if(ZYF[i].bt===bt) ZYF.splice(i,1); }
function zyFillTick(){ const now=performance.now();
  for(let i=ZYF.length-1;i>=0;i--){ const f=ZYF[i]; if(f.bt!==B&&f.bt!==D){ ZYF.splice(i,1); continue; } const sh=gfxShown(f.bt);
    if(sh<f.n){ /* 回放还没到变身那一句：血条和数字还按变身前的 HP 上限显示 */ const inf=document.querySelector('#battle '+f.sel), bar=inf&&inf.querySelector('.ghp i'), mt=inf&&inf.querySelector('.gn.small span:last-child'), m=mt&&/^(-?\d+) \/ (\d+)$/.exec(mt.textContent);
      const nb=inf&&inf.querySelector('.gn b'), tn=nb&&nb.firstChild; if(tn&&tn.nodeType===3&&f.onm&&tn.nodeValue!==f.onm) tn.nodeValue=f.onm; if(inf) inf.querySelectorAll('.tag').forEach(t=>{ if(t.textContent.trim()==='群聚变形') t.style.display='none'; });   /* 名字和「群聚变形」标签也先保持变身前的样子 */
      if(m&&+m[2]===f.x1){ const hv=Math.max(0,+m[1]), pc=Math.max(0,Math.round(100*hv/f.x0)); mt.textContent=`${hv} / ${f.x0}`; if(bar){ bar.style.width=pc+'%'; bar.className=pc>50?'g':pc>20?'y':'r'; } } continue; }
    if(!f.s) f.s=now; if(!f.at&&now>=Math.max(f.s+(fxOn()?400:80),GFXEND+250)) f.at=now;   /* 变身特效（GFXEND）放完才开始涨 */
    const inf=document.querySelector('#battle '+f.sel), bar=inf&&inf.querySelector('.ghp i'), mt=inf&&inf.querySelector('.gn.small span:last-child');
    const p=!f.at?0:Math.min(1,(now-f.at)/1200), e=1-Math.pow(1-p,2), pc=Math.round(100*(f.h/f.x0+(1-f.h/f.x0)*e)), v=Math.round(f.h+(f.x1-f.h)*e);
    if(bar){ bar.style.transition='none'; bar.style.width=pc+'%'; bar.className=pc>50?'g':pc>20?'y':'r'; }
    if(mt) mt.textContent=p>0?`${v} / ${f.x1}`:`${f.h} / ${f.x0}`;
    if(p>=1){ ZYF.splice(i,1); if(bar) setTimeout(()=>{ bar.style.transition=''; },50); if(!ZYF.some(g=>g.bt===f.bt)) setTimeout(()=>zyFree(f.bt),150); } }
  if(ZYF.length&&!window.__zyfR) window.__zyfR=requestAnimationFrame(()=>{ window.__zyfR=0; zyFillTick(); }); }
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ zyFillTick(); }catch(e){ console.error(e); } return r; }; }
/* 战斗里：HP 降到一半以下 → 群聚变形，变成完全体（只在这场战斗里；HP 上限变大，变身完 HP 补满）
   Kris 2026-11-25：要等「回合结束」才变身——这一回合的招式、天气 / 中毒等回合末伤害、回放和倒下动作全部放完，画面停下来以后才变；
   变身特效和补血进度条放完之前不能出招（b.busy），所以变身中不会再挨打。出场 / 换人进来的那一回合也一样等回合结束 */
const ZY_MSG=()=>`${SP[718][0]} 的群聚变形发动了！细胞们赶来支援，变成了完全体形态！`;
const zyIdle=x=>x&&!x.over&&!x.busy&&!x.stg&&!(x.beats&&x.beats.length)&&!x.pick&&!x.shift&&!x.__pendSend&&(typeof entWait!=='function'||entWait()<=0);
const zyNeed=b=>!!(b&&b.me&&zyIs(b.me.id)&&b.mh>0&&b.mh*2<=b.mx);
function zyBusy(x){ x.busy=true; clearTimeout(x.__zyT); x.__zyT=setTimeout(()=>zyFree(x),7000); }   /* 保险：最多锁 7 秒 */
function zyFree(x){ clearTimeout(x.__zyT); if(!x.busy||!x.__zyLock) return; x.__zyLock=0; x.busy=false; if(x===B) bRender(); else if(x===D) dRender(); }
function zyEndTurn(){ try{
  const b=typeof B!=='undefined'?B:null;
  if(b&&b.__zyChk&&zyIdle(b)&&document.querySelector('#bme')){ b.__zyChk=0;
    if(b.me&&zyIs(b.me.id)&&b.mh>0&&b.mh*2<=b.mx){
      const o=document.querySelector('#bme'), old=o&&o.getAttribute('src'), mx0=b.mx, h0=b.mh, id0=b.me.id; b.me.id=10182; b.me.pcOn=1; b.mx=maxhp(b.me); b.mh=b.mx; b.log.push(ZY_MSG());
      b.__zyLock=1; zyBusy(b); zyFillAdd(b,'.ginfo.m',h0,mx0,b.mx,id0); if(old&&fxOn()) GFXQ.push({k:'bond',id:10117,sel:'#bme',old}); saveActive(); bRender(); } }
  const d=typeof D!=='undefined'?D:null;
  if(d&&d.__zyChk&&zyIdle(d)&&document.querySelector('#battle .garena.dbl')){ d.__zyChk=0; let hit=0;
    (d.my||[]).forEach((pi,sl)=>{ const p=d.party[pi], att=p&&p.me; if(!att||!zyIs(att.id)||p.mh<=0||p.mh*2>p.mx) return;
      const sel=`.gsp.dm${sl} img`, o=document.querySelector('#battle '+sel), old=o&&o.getAttribute('src'), mx0=p.mx, h0=p.mh, id0=att.id; att.id=10182; att.pcOn=1; p.mx=maxhp(att); p.mh=p.mx; d.log.push(ZY_MSG());
      zyFillAdd(d,`.ginfo.dm${sl}`,h0,mx0,p.mx,id0); if(old&&fxOn()) GFXQ.push({k:'bond',id:10117,sel,old}); hit=1; });
    if(hit){ d.__zyLock=1; zyBusy(d); dRender(); } }
}catch(e){ console.error(e); } }
setInterval(zyEndTurn,60);
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); if((typeof B!=='undefined'&&B&&B.__zyChk)||(typeof D!=='undefined'&&D&&D.__zyChk)) setTimeout(zyEndTurn,0); return r; }; }   /* 回放一放完马上检查 */
/* 每次真的过了一回合（出招、用道具、换人）都记一下，等画面停下来再检查 */
{ const _bt=bTurn; bTurn=function(){ const b=B; if(b&&b.__zyChk&&zyNeed(b)){ zyEndTurn(); return; }   /* 上一回合结束要变身：先变身，这次点的不算 */
  zyFillStop(b); const r=_bt.apply(this,arguments); if(b&&B===b&&b.log.length) b.__zyChk=1; return r; }; }
if(typeof bSwitch==='function'){ const _bs=bSwitch; bSwitch=function(){ const b=B; if(b&&b.__zyChk&&zyNeed(b)&&!b.pick&&!b.shift){ zyEndTurn(); return; } const r=_bs.apply(this,arguments); if(b&&B===b) b.__zyChk=1; return r; }; }
{ const _dt=dTurn; dTurn=function(){ const d=D; const r=_dt.apply(this,arguments); if(d&&D===d) d.__zyChk=1; return r; }; }
/* 详情里的「基格尔德形态」：用细胞在 50% 和 10% 之间切换 */
function zyPanel(m,T1,T2){ const to=m.id===718?10181:718, n=S.items.zcell||0, busy=isBusy(m), can=n>=ZY_COST&&!busy;
  return `<section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>基格尔德形态</header><div class="pd-pb"><div class="muted">现在是 <b>${m.id===718?'50% 形态':'10% 形态'}</b>。用基格尔德细胞可以在 50% 形态和 10% 形态之间切换，每次消耗 ${ZY_COST} 个。战斗中 HP 降到一半以下时，会通过「群聚变形」变成完全体（只在这场战斗里）。</div>
    <div class="row" style="margin-top:8px;gap:8px;align-items:center">${iImg('zcell',28)}<b>基格尔德细胞 ×${n}</b><button class="btn ${can?'':'alt'}" data-zy="${m.uid}" ${can?'':'disabled'}>切换成 ${to===718?'50%':'10%'} 形态</button></div>
    ${busy?'<div class="muted" style="margin-top:6px">派遣中，召回后才能切换</div>':n<ZY_COST?`<div class="muted" style="margin-top:6px">细胞不够（要 ${ZY_COST} 个）。签到、探索、世界 Boss 时会掉落</div>`:''}</div></section>`; }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-zy]'); if(!b||b.disabled) return; const m=S.mons.find(x=>String(x.uid)===b.dataset.zy);
  if(!m||!zyIs(m.id)||isBusy(m)||(S.items.zcell||0)<ZY_COST) return; S.items.zcell-=ZY_COST; m.id=m.id===718?10181:718; if(m.hp!=null) m.hp=Math.min(m.hp,maxhp(m));
  toast(`切换成了 ${m.id===718?'50%':'10%'} 形态（消耗 ${ZY_COST} 个细胞）`); save(); showMon(m.uid); });
const bbIs=x=>!!(x&&x.bb&&(BB_LINE.includes(x.id)||x.id===10117));
/* 单打：自己的甲贺忍蛙打倒对手 → 对手倒下的消息之后变身 */
{ const _h=hitBy; hitBy=function(att,def,sh,mine){ const ash=att&&att.id===10117&&sh&&sh.id===594; if(ash) sh={...sh,pow:20}; window.__bbAsh=ash; let r;
    try{ r=_h.call(this,att,def,sh,mine); } finally{ window.__bbAsh=false; }
    return r; }; }
{ const _f=bFoeDown; bFoeDown=function(){ const b=B; let go=false;
    if(b&&b.me&&b.me.id===658&&abOf(b.me)===210&&!b.me.bbOn&&b.mh>0){ const L=b.log; let i=L.length-1; for(;i>=0;i--) if(/ 使用了 /.test(L[i])) break;   /* 最近一次出招是自己的甲贺忍蛙，而且之后没有回合末的扣血，才算「用招式打倒」 */
      go=i>=0&&L[i].startsWith(SP[658][0]+' 使用了 ')&&!L.slice(i+1).some(l=>/受到.*的伤害|伤害了/.test(l));
      if(b.cfg.kind==='wild'||b.fcur>=b.foes.length-1) go=false; } const r=_f.apply(this,arguments);   /* 打倒的是这场的最后一只（野外一定是）：战斗马上结束，不用变身（Kris 2026-11-07） */
    if(go&&B===b&&!b.over&&b.me&&b.me.id===658){ const o=document.querySelector('#bme'), old=o&&o.getAttribute('src'); b.me.id=10117; b.me.bbOn=1; b.mx=maxhp(b.me); b.mh=Math.min(b.mx,b.mh); b.log.push(`${SP[658][0]} 和训练家的羁绊增强了，发动了羁绊变身！`); if(old&&fxOn()) b.bbFx={n:b.log.length,old}; saveActive(); if(!b.beats) bRender(); }   /* 回合回放中不要自己重画（会提早开始回放） */
    return r; }; }
/* 双打 */
{ const _d=dHit; dHit=function(att,def,sh,mine,nm){ const ash=att&&att.id===10117&&sh&&sh.id===594; if(ash) sh={...sh,pow:20}; window.__bbAsh=ash; let r;
    try{ r=_d.call(this,att,def,sh,mine,nm); } finally{ window.__bbAsh=false; }
    if(mine&&D&&att&&att.id===658&&abOf(att)===210&&!att.bbOn&&def&&def.fh>0) (D.bbQ=D.bbQ||[]).push([att,def]);   /* 伤害是回来后才扣的：先记下，这回合结束再看对手倒下没有 */
    return r; }; }
{ const _t=dTurn; dTurn=function(){ const d=D; if(d){ d.bbQ=[]; d.hp0={pm:d.party.map(p=>p.mh),fh:d.foes.map(f=>f.fh)}; } const r=_t.apply(this,arguments);
    if(d&&D===d&&!d.over&&d.bbQ&&d.bbQ.length){ d.bbQ.forEach(([att,def])=>{ if(att.bbOn||att.id!==658||!(def.fh<=0)) return; const p=d.party.find(p=>p.me===att); if(!p||p.mh<=0) return;
      const pi=d.party.indexOf(p), sl=d.my.indexOf(pi), sel=`.gsp.dm${sl} img`, o=sl>=0&&document.querySelector('#battle '+sel), old=o&&o.getAttribute('src');
      att.id=10117; att.bbOn=1; p.mx=maxhp(att); p.mh=Math.min(p.mx,p.mh); d.log.push(`${SP[658][0]} 和训练家的羁绊增强了，发动了羁绊变身！`); if(old&&fxOn()) (d.bbFx=d.bbFx||[]).push({n:d.log.length,sel,old}); }); d.bbQ=[]; }
    return r; }; }
/* 抽到带「牵绊变身」的呱呱泡蛙时提示 */
{ const _p=pull; pull=function(){ window.__bbGot=0; const r=_p.apply(this,arguments); if(window.__bbGot) setTimeout(()=>toast(`超稀有！抽到了带「牵绊变身」特性的${SP[656][0]}！进化成${SP[658][0]}后，战斗中打倒对手就会变成小智版甲贺忍蛙`),400); return r; }; }
/* 之前卡池误出过小智版甲贺忍蛙（战斗形态）：换回带牵绊变身的呱呱泡蛙 */
setTimeout(()=>{ try{ let n=0; (S.mons||[]).forEach(m=>{ if(m.id===10117){ m.id=656; m.bb=1; m.g='M'; m.mv=null; getMoves(m); n++; } }); if(n){ save(); toast(`之前抽到的 ${n} 只小智版甲贺忍蛙已换成带「牵绊变身」的呱呱泡蛙`); } }catch(e){} },1200);
/* 「牵绊变身」是特别的特性：特性胶囊不能换掉（Kris 2026-11-04） */
{ const _ac=abCap; abCap=function(m){ if(m&&bbIs(m)) return toast(`${nameOf(m)} 的「${abName(210)}」是特别的特性，不能用特性胶囊更换`); return _ac.apply(this,arguments); }; }
{ const _ab=abBlock; abBlock=function(m){ if(!(m&&bbIs(m))) return _ab.apply(this,arguments);
  return `<div class="md-sec"><div class="md-h">特性</div><div class="abrow"><div style="min-width:0;flex:1"><b>${abName(210)}</b> <span class="tag r4">特别特性</span><div class="muted">${abDesc(210)}</div><div class="muted" style="margin-top:2px">特别的特性，不能用特性胶囊更换。</div></div><span class="muted">不能更换</span></div></div>`; }; }
{ const _ms=mdBattleSet; mdBattleSet=function(m){ const h=_ms.apply(this,arguments); if(!(m&&bbIs(m))) return h;   /* 详情的「特殊形态」：固定是羁绊变身，不能选别的 */
  return h.replace(/<select id="gm\d+" data-gm="\d+">[\s\S]*?<\/select><span class="gmk">[\s\S]*?<\/span>/,'<b>羁绊变身</b>'); }; }
{ const _bg=bGimmick; bGimmick=function(m){ if(B&&B.mon&&bbIs(B.mon)&&(String(m).startsWith('mega:')||m==='dyn'||m==='tera'||m==='z')) return toast('带「牵绊变身」的不能用其他特殊形态'); return _bg.apply(this,arguments); }; }
{ const _dg=dGimmick; dGimmick=function(m){ const c=D&&dCur(), p=c&&D.party[c[0]]; if(p&&bbIs(p.real)&&(String(m).startsWith('mega:')||m==='dyn'||m==='tera'||m==='z')) return toast('带「牵绊变身」的不能用其他特殊形态'); return _dg.apply(this,arguments); }; }
document.addEventListener('click',e=>{ const t=e.target.closest('[data-bbdev]'); if(!t) return; const m=mon(+t.dataset.bbdev); if(!m) return; m.bb=1; m.g='M'; save(); toast(`开发者：${nameOf(m)} 现在带「牵绊变身」特性`); render(); });

/* ---------- 牵绊变身的变身特效（Kris 2026-11-04）：和 Mega 一样「先放特效、再变身」——
   水流卷着原来的甲贺忍蛙往上冲 → 越转越快裹成一颗大水球 → 最亮那一下换成小智版 → 水球炸开、背上的巨大水手里剑转一圈亮出来 → 结尾光环。
   战斗回放里，说「牵绊增强了」那一行出现之前一直显示原来的样子 ---------- */
GFX_SWAP.bond=1050; GFX_COL.bond=['#4ab8ff','#d8f6ff','#1a5ab8'];
{ const _gp=gfxPlay; gfxPlay=function(q){ const r=_gp.apply(this,arguments); if(q.k!=='bond') return r;
  const host=document.querySelector('#battle .garena'), el=host&&host.querySelector(q.sel); if(!host||!el) return r; const img=el.tagName==='IMG'?el:el.querySelector('img');
  try{ img&&img.animate([{filter:'none'},{filter:'drop-shadow(0 0 10px #4ab8ff) brightness(1.3)',offset:.35},{filter:'brightness(4) saturate(0)',offset:.55},{filter:'brightness(4) saturate(0)',offset:.62},{filter:'drop-shadow(0 0 8px #4ab8ff)',offset:.8},{filter:'none'}],1900); }catch(e){}
  const R=gfxRect(host,el);
  fxRun(host,R,R,2000,c=>{ fxGapless(c); const X=fxGrabX(c,['#0a2a5a','#1a5ab8','#4ab8ff','#d8f6ff','#ffffff']), {tx,ty,th,tw,cw,ch}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), S=Math.max(tw,th),
      drops=Array.from({length:26},(_,i)=>({a:rn(0,6.283),v:rn(.9,1.6),s:rn(1.5,3)})), sparks=Array.from({length:12},()=>({x:rn(-.6,.6),y:rn(-.7,.4),d:rn(1150,1700)}));
    return t=>{ const dk=Math.min(ph(t,0,300),1-ph(t,1600,2000)); c.g.globalAlpha=.22*dk; c.g.fillStyle='#001a3a'; c.g.fillRect(0,0,cw,ch); c.g.globalAlpha=1;   /* 画面暗下来、染上蓝色 */
      const bot=ty+th*.45;
      if(t<1150){ const p=ph(t,0,900), sp=1+p*3;   /* ① 三股水流绕着身体往上卷，越转越快、越收越紧 */
        c.g.globalAlpha=.7*Math.min(1,t/250); c.ring(tx,bot,S*(.55-.15*p),2,'#4ab8ff',.25); c.ring(tx,bot,S*(.42-.12*p),1,'#d8f6ff',.25); c.g.globalAlpha=1;
        for(let k=0;k<3;k++) for(let i=0;i<34;i++){ const q=i/34; if(q>Math.min(1,p*1.4)) break; const a=q*6.283*2.2+k*2.094+t/1000*6.283*sp*.5, rr=S*(.6-.22*p)*(1-q*.25), x=tx+Math.cos(a)*rr, y=bot-q*th*1.25, front=Math.sin(a)>0;
          c.g.globalAlpha=front?1:.4; c.px(x,y,3,'#1a5ab8'); c.px(x,y,1.6,q>.8?'#ffffff':'#8fd6ff'); }
        c.g.globalAlpha=1;
        const b=ph(t,750,1050); if(b>0){ c.g.globalAlpha=.55*b; c.disc(tx,ty,S*(.25+.35*b),'#4ab8ff'); c.g.globalAlpha=.75*b; c.ring(tx,ty,S*(.25+.35*b),2,'#d8f6ff'); c.g.globalAlpha=1; }   /* ② 裹成一颗大水球 */
      }
      const f=ph(t,1000,1250); if(f>0&&f<1){ c.once(1020,t,()=>{ c.shake(); RtFxQuake(c,8,420); }); c.g.globalAlpha=1-f; c.disc(tx,ty,S*(.55+f*.5),'#d8f6ff'); c.disc(tx,ty,S*(.35+f*.35),'#ffffff'); c.g.globalAlpha=1; }   /* ③ 爆光，换成小智版 */
      const k=(t-1050)/70; if(k>0&&k<14) drops.forEach(o=>{ const x=tx+Math.cos(o.a)*o.v*k*5, y=ty+Math.sin(o.a)*o.v*k*4+k*k*.45; c.g.globalAlpha=Math.max(0,1-k/14); c.px(x,y,o.s,'#4ab8ff'); c.px(x,y,o.s*.5,'#ffffff'); c.g.globalAlpha=1; });   /* 水花四溅 */
      const sh=ph(t,1150,1450)*(1-ph(t,1650,2000)); if(sh>0){ const x=tx-tw*.05, y=ty-th*.05, s=S*.42*Math.min(1,sh*1.4), a=t/90;   /* ④ 背上的巨大水手里剑转出来 */
        c.g.globalAlpha=sh; for(let i=0;i<4;i++){ const an=a+i*1.5708; c.line(x,y,x+Math.cos(an)*s,y+Math.sin(an)*s*.9,4,'#1a5ab8'); c.line(x,y,x+Math.cos(an)*s,y+Math.sin(an)*s*.9,2,'#8fd6ff'); c.line(x+Math.cos(an+.2)*s*.25,y+Math.sin(an+.2)*s*.22,x+Math.cos(an)*s*.9,y+Math.sin(an)*s*.8,1,'#ffffff'); } c.disc(x,y,3,'#d8f6ff'); c.g.globalAlpha=1; }
      sparks.forEach(o=>{ const q=ph(t,o.d,o.d+260); if(q<=0||q>=1) return; c.g.globalAlpha=Math.sin(q*Math.PI); X.star(tx+o.x*tw,ty+o.y*th,2,'#ffffff'); c.g.globalAlpha=1; }); }; });
  return r; }; }
/* 回放还没放到「牵绊增强了」那一行时，画面上先保持原来的样子；放到那一行就排进变身特效 */
{ const _ss=sizeSprites; sizeSprites=function(){
  try{ if(B&&B.bbFx&&document.querySelector('#bme')){ const f=B.bbFx, shown=B.stg?B.stg.n:B.log.length, img=document.querySelector('#bme');
      if(img){ if(shown<f.n){ if(img.getAttribute('src')!==f.old){ if(!img.dataset.osrc) img.dataset.osrc=img.getAttribute('src'); img.dataset.tr=''; img.src=f.old; } } else { B.bbFx=null; if(img.dataset.osrc&&img.getAttribute('src')!==img.dataset.osrc){ img.dataset.tr=''; img.src=img.dataset.osrc; } delete img.dataset.osrc; GFXQ.push({k:'bond',id:10117,sel:'#bme',old:f.old}); } } }
    if(D&&D.bbFx&&D.bbFx.length&&document.querySelector('#battle .garena.dbl')){ D.bbFx=D.bbFx.filter(f=>{ const img=document.querySelector(f.sel); if(!img) return true; if(D.log.length<f.n){ if(img.getAttribute('src')!==f.old){ if(!img.dataset.osrc) img.dataset.osrc=img.getAttribute('src'); img.dataset.tr=''; img.src=f.old; } return true; } if(img.dataset.osrc&&img.getAttribute('src')!==img.dataset.osrc){ img.dataset.tr=''; img.src=img.dataset.osrc; } delete img.dataset.osrc; GFXQ.push({k:'bond',id:10117,sel:f.sel,old:f.old}); return false; }); } }catch(e){}
  return _ss.apply(this,arguments); }; }

/* ---------- 传奇训练家：小智（卡洛斯）（Kris 2026-11-04）：动画 XY&Z 卡洛斯联盟的队伍，王牌是甲贺忍蛙，一出场就羁绊变身 ---------- */
(function(){ const K='Ash-Kalos';
  TR.legend.push({en:K,zh:'小智（卡洛斯）',type_zh:'',city_zh:'',badge_zh:'',tm_zh:'',team:[[25,100],[663,100],[701,100],[706,100],[715,100],[658,100]],game:'Anime: Pokémon XY&Z, Kalos League final vs Alain (Ash-Greninja)'});
  if(TRIMG.Ash) TRIMG[K]=TRIMG.Ash; LEG_REG[K]='动画';
  LEGC[K]={t:'成为卡洛斯冠军，并击败传奇训练家艾岚',ok:()=>!!S.champ[5]&&!!S.legendBeat['Alain'],pg:()=>`${S.champ[5]?'已是卡洛斯冠军':'还不是卡洛斯冠军'} · ${S.legendBeat['Alain']?'已击败艾岚':'还没击败艾岚'}`};
})();
/* ---------- 传奇训练家：每个地区的小智（Kris 2026-12-05）：动画里小智在各地区联盟用的队伍（按那一季最后的阵容 / 样子），全员 Lv100；
   卡洛斯（甲贺忍蛙羁绊变身）在上面；原来的「小智」是世界锦标赛（伽勒尔）那一队。帕底亚、洗翠的动画小智没去过，所以没有。
   解锁：拿下那个地区的冠军；橘子群岛（动画才有的地区）要先打赢小智（关都）。阿罗拉那一队会用 Z 招式（小智在阿罗拉拿到 Z 手环）；鬃岩狼人游戏里还没有黄昏的样子，先用一般的 ---------- */
(function(){ const L=[
   ['Ash-Kanto','小智（关都）',[[25,100],[18,100],[12,100],[1,100],[7,100],[6,100]],'Anime: Indigo League (Kanto)',0,''],
   ['Ash-Orange','小智（橘子群岛）',[[25,100],[1,100],[7,100],[131,100],[128,100],[6,100]],'Anime: Orange League final vs Drake',-1,''],
   ['Ash-Johto','小智（城都）',[[25,100],[153,100],[156,100],[158,100],[214,100],[6,100]],'Anime: Silver Conference (Johto)',1,''],
   ['Ash-Hoenn','小智（丰缘）',[[25,100],[277,100],[341,100],[324,100],[362,100],[254,100]],'Anime: Ever Grande Conference / Battle Frontier (Hoenn)',2,''],
   ['Ash-Sinnoh','小智（神奥）',[[25,100],[398,100],[418,100],[472,100],[392,100],[389,100]],'Anime: Lily of the Valley Conference (Sinnoh)',3,''],
   ['Ash-Unova','小智（合众）',[[25,100],[521,100],[495,100],[501,100],[553,100],[499,100]],'Anime: Vertress Conference (Unova)',4,''],
   ['Ash-Alola','小智（阿罗拉）',[[25,100],[722,100],[745,100],[804,100],[809,100],[727,100]],'Anime: Manalo Conference champion (Alola)',6,'z']];
  const RZ=['关都','城都','丰缘','神奥','合众','卡洛斯','阿罗拉','伽勒尔','帕底亚'];
  L.forEach(([K,zh,team,game,ri,gk])=>{ if(TR.legend.some(o=>o.en===K)) return;
    const o={en:K,zh,type_zh:'',city_zh:'',badge_zh:'',tm_zh:'',team,game};
    TR.legend.push(o);
    if(TRIMG.Ash) TRIMG[K]=TRIMG.Ash; LEG_REG[K]='动画'; if(gk) GM_LEGEND[K]=gk;
    LEGC[K]=ri<0?{t:'打赢传奇训练家小智（关都）',ok:()=>!!S.legendBeat['Ash-Kanto'],pg:()=>S.legendBeat['Ash-Kanto']?'已击败小智（关都）':'还没击败小智（关都）'}
      :{t:`成为${RZ[ri]}冠军`,ok:()=>!!S.champ[ri],pg:()=>S.champ[ri]?`已是${RZ[ri]}冠军`:`还不是${RZ[ri]}冠军`}; });
  const w=TR.legend.find(o=>o.en==='Ash'); if(w) w.zh='小智（世界锦标赛）';
  /* 「动画」那一组按地区顺序排：关都 → 橘子群岛 → 城都 → 丰缘 → 神奥 → 合众 → 卡洛斯 → 阿罗拉 → 世界锦标赛 */
  const ORD=['Ash-Kanto','Ash-Orange','Ash-Johto','Ash-Hoenn','Ash-Sinnoh','Ash-Unova','Ash-Kalos','Ash-Alola','Ash'], pos=[];
  TR.legend.forEach((o,i)=>{ if(ORD.includes(o.en)) pos.push(i); }); const ash=pos.map(i=>TR.legend[i]).sort((a,b)=>ORD.indexOf(a.en)-ORD.indexOf(b.en)); pos.forEach((i,k)=>{ TR.legend[i]=ash[k]; });
})();
{ const _sb=startBattle; startBattle=function(cfg){   /* 出战前会先弹队伍确认窗，战斗是之后才开的：所以在战斗设定上就标好（Kris 2026-11-04） */
    if(cfg&&cfg.title===`传奇训练家 · 小智（卡洛斯）`&&cfg.foes) cfg.foes.forEach(f=>{ if(f.id===658){ f.bb=1; f.g='M'; f.bbFoe=1; } });
    const b0=B, r=_sb.apply(this,arguments); if(B&&B!==b0&&B.foe&&B.foe.bbFoe) bbFoeIn(B); return r; }; }
/* 对方的羁绊甲贺忍蛙出场：马上变身（一场一次），先显示原来的样子，再放变身特效 */
function bbFoeIn(b){ const f=b&&b.foe; if(!f||!f.bbFoe||f.id!==658||f.bbOn) return; f.id=10117; f.bbOn=1; f.fx=maxhp(f); b.fx=f.fx;
  b.log.push(`对方的 ${SP[658][0]} 和训练家的羁绊增强了，发动了羁绊变身！`); if(fxOn()) b.bbFoeFx={n:b.log.length,old:spf(658,f.shiny)}; }
{ const _sn=bSendNext; bSendNext=function(){ const r=_sn.apply(this,arguments); try{ const b=B; if(b&&b.foe&&b.foe.bbFoe&&!b.foe.bbOn){ bbFoeIn(b); if(!b.beats) bRender(); } }catch(e){} return r; }; }   /* 「对方派出了 甲贺忍蛙」之后马上变身 */
{ const _ss=sizeSprites; sizeSprites=function(){
  try{ const b=B, f=b&&b.bbFoeFx, img=f&&document.querySelector('#bfoe');
    if(img){ const shown=b.stg?b.stg.n:b.log.length, wait=typeof entWait==='function'?entWait():0;
      if(shown<f.n||wait>0){ if(img.getAttribute('src')!==f.old){ if(!img.dataset.osrc) img.dataset.osrc=img.getAttribute('src'); img.dataset.tr=''; img.src=f.old; } if(shown>=f.n&&!f.t) f.t=setTimeout(()=>{ f.t=0; if(B===b) sizeSprites(); },wait+60); }   /* 还在从精灵球出场：等它出来再变身 */
      else { b.bbFoeFx=null; if(img.dataset.osrc&&img.getAttribute('src')!==img.dataset.osrc){ img.dataset.tr=''; img.src=img.dataset.osrc; } delete img.dataset.osrc; GFXQ.push({k:'bond',id:10117,sel:'#bfoe',old:f.old}); } } }catch(e){}
  return _ss.apply(this,arguments); }; }


/* ---------- 专属道具的形态（Kris 2026-11-05）：带上专属道具就变身，取下就变回原来的样子（照原作）。
   金刚玉 → 帝牙卢卡起源形态、白玉 → 帕路奇亚起源形态、白金玉 → 骑拉帝纳起源形态、葛拉西蒂亚花 → 谢米天空形态、
   现形镜 → 龙卷云 / 雷电云 / 土地云 / 眷恋云灵兽形态、解放壶 → 胡帕解放、朽烂的剑 → 苍响剑之王（铁头变巨兽斩）、朽烂的盾 → 藏玛然特盾之王（铁头变巨兽弹）。
   形态只换样子、属性、能力值，等级 / 招式 / 性格 / 努力值都不变；野外、抽卡、图鉴里不会单独出现。 ---------- */
const SGFORM={}, SGBASE={};

});
__PART('29-forms#2',function(){
/* ---------- 盔甲超梦（Kris 2026-11-27）：超梦的一种形态，只在 Boss 战出现（传说宝可梦挑战的关都大 Boss、世界 Boss 刷出超梦时有一半机会），玩家抓不到也拿不到。
   超能力系，特性压迫感；种族值照 Pokémon GO 的比例：HP 106 / 攻击 150 / 防御 140 / 特攻 110 / 特防 130 / 速度 110；努力值物理攻击和速度拉满（各 252）。
   盔甲挡着不能 Mega，所以不会再变身。图是 Kris 发的像素图 ---------- */
const ARMOR_ID=10400, ARMOR_EV={5:252,7:252};

});
__PART('29-forms#3',function(){
const armorFoe=(lv,extra)=>({id:ARMOR_ID,lv,ev:{...ARMOR_EV},...(extra||{})});
/* ---------- 厄诡椪的三种面具（Kris 2026-11-25）：水井面具（草＋水 / 储水）、火灶面具（草＋火 / 破格）、础石面具（草＋岩石 / 结实）。
   面具是厄诡椪的专属道具：带上就变成对应的面具形态（形态图来自 PokeAPI 的像素图，和厄诡椪本来的图同一套），取下变回碧草面具。
   面具不能直接领：厄诡椪当活动卡池的那一周，珍宝阁会有「活动 · 道具（面具）」卡池可以抽（2026-12-10 起不再有常驻的面具卡池）。 ---------- */
const MASKS={};
(function(){ const P='data:image/png;base64,', B0=SP[1017]; if(!B0) return;
  [[10273,'水井面具','Wellspring Mask','sg_wellspring','水井面具','水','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'],
   [10274,'火灶面具','Hearthflame Mask','sg_hearthflame','火灶面具','火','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'],
   [10275,'础石面具','Cornerstone Mask','sg_cornerstone','础石面具','岩石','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']].forEach(([f,suf,en,k,nm,t2,ic,fr,frs,bk,bks])=>{
    SIGN[k]={n:nm,sp:[1017,f],img:ic}; MASKS[k]=f; IMG[k]=ic;
    ITEMS[k]=[nm,`${B0[0]}的专属道具（传说道具，不能卖、不能拍卖、不能交换）。带上以后变成${B0[0]}（${suf}），草＋${t2}属性；自己属性的攻击招式威力 ×1.2。取下就变回来`];
    const st=BASE6[1017]; SP[f]=[`${B0[0]}（${suf}）`,B0[1]+' '+en,'草',B0[3],st[0],st[1],st[2],st[5],t2,B0[9],B0[10]]; BASE6[f]=st.slice(); BST[f]=st.reduce((a,x)=>a+x,0); GR[f]=GR[1017]; WT[f]=WT[1017]; if(typeof WKG!=='undefined') WKG[f]=WKG[1017]; LS[f]=LS[1017];
    SPR[f]=P+fr; SPRS[f]=P+frs; SPB[f]=P+bk; SPBS[f]=P+bks; if(typeof TMC!=='undefined'&&TMC.d&&TMC.d[1017]&&!TMC.d[f]) TMC.d[f]=TMC.d[1017];
    (SGFORM[k]=SGFORM[k]||{})[1017]=f; SGBASE[f]=1017; });
  const all=[1017,...Object.values(MASKS)]; Object.keys(MASKS).forEach(k=>{ SIGN[k].sp=all.slice(); });   /* 戴着一个面具也能直接换另一个 */
})();
/* 常驻 · 道具（面具）卡池已移除（Kris 2026-12-10）：面具只在厄诡椪当活动卡池的那一周，从「活动 · 道具（面具）」抽（就是专属道具卡池） */ delete S.mkpity; delete S.mkt;
const SGMV={10188:[442,781],10189:[442,782]};   /* 剑之王 / 盾之王：铁头 ↔ 巨兽斩 / 巨兽弹 */
function sgFormSync(m){ if(!m) return 0; const base=SGBASE[m.id]||m.id, want=m.sig&&SGFORM[m.sig]&&SGFORM[m.sig][base]; const to=want||base; if(to===m.id) return 0;
  const from=m.id; m.id=to; const sw=(a,b)=>{ if(m.mv) m.mv=m.mv.map(x=>x===a?b:x); };
  if(SGMV[from]) sw(SGMV[from][1],SGMV[from][0]); if(SGMV[to]) sw(SGMV[to][0],SGMV[to][1]); return to===base?-1:1; }
function sgFormAll(){ let n=0; try{ (S.mons||[]).forEach(m=>{ if(sgFormSync(m)) n++; }); }catch(e){} return n; }
{ const _rs=renderShell; renderShell=function(){ try{ const m=typeof sel!=='undefined'&&mon(sel), from=m&&m.id, n=sgFormAll(); if(n){ save(); if(m&&m.id!==from) toast(SGBASE[m.id]?`${SP[SGBASE[m.id]][0]} 变成了${SP[m.id][0].replace(/^.*（|）$/g,'')}！`:`${SP[m.id][0]} 变回了原来的样子`); } }catch(e){} return _rs.apply(this,arguments); }; }
setTimeout(()=>{ if(sgFormAll()) save(); },1300);
Object.keys(SGFORM).forEach(k=>{ if(ITEMS[k]) ITEMS[k][1]=ITEMS[k][1].replace('（形态、战斗变身和获取方式以后再加）','；带上就会变成'+Object.values(SGFORM[k]).map(f=>SP[f][0]).join(' / ')+'，取下就变回来'); });

/* ---------- 洛托姆的形态 + 洛托姆目录（Kris 2026-11-27）：洛托姆带上「洛托姆目录」就能选家电形态（加热 / 清洗 / 结冰 / 旋转 / 切割），取下变回原来的样子。
   形态专属招式照原作：过热 / 水炮 / 暴风雪 / 空气斩 / 飞叶风暴，换形态时换掉上一个形态的招式；变回原来的样子时换成电击。第一次得到洛托姆就送目录 ---------- */
const RCF={}, RCF_MV={}, RCF_MV_SET=new Set([315,56,59,403,437]);

});
__PART('29-forms#4',function(){
/* 换形态：目录本身不对应形态，用 m.rcf 记住选了哪个（没选过就是加热） */
{ const _s=sgFormSync; sgFormSync=function(m){ if(!m||m.sig!=='sg_rcat') return _s.apply(this,arguments); const id0=m.id; m.sig='sg_rcat_'+(RCF[m.rcf]?m.rcf:'h'); let r; try{ r=_s.call(this,m); } finally{ m.sig='sg_rcat'; } if(m.id!==id0) rcfMv(m,id0); return r; };
  const _s2=sgFormSync; sgFormSync=function(m){ const id0=m&&m.id, r=_s2.apply(this,arguments); if(m&&m.id!==id0&&(RCF_MV[id0]||RCF_MV[m.id])&&!m.__rcfDone) rcfMv(m,id0); if(m) delete m.__rcfDone; return r; }; }
function rcfMv(m,from){ m.__rcfDone=1; if(!m.mv) return; const all=new Set([...Object.values(RCF_MV),84]), want=RCF_MV[m.id]||84, i=m.mv.findIndex(x=>all.has(x)&&x!==want);
  if(m.mv.includes(want)){ if(want!==84){ const L=m.mv.filter(x=>x===want||!RCF_MV_SET.has(x)); if(L.length) m.mv=L; } return; } if(i>=0) m.mv[i]=want; else if(m.mv.length<4) m.mv.push(want); }
if(typeof sigLock==='function'){ const _l=sigLock; sigLock=function(m){ if(m&&m.sig==='sg_rcat'){ const f=RCF[m.rcf]||RCF.h; return {k:'',t:SP[f][0].replace(/^.*（|）$/g,'')}; } return _l.apply(this,arguments); }; }
/* 专属道具框里加形态按钮 */
{ const _p=sgPanel; sgPanel=function(m,T1,T2,canX){ let h=_p.apply(this,arguments); if(!h||!m||(SGBASE[m.id]||m.id)!==479) return h; const on=m.sig==='sg_rcat', cur=on?(RCF[m.rcf]?m.rcf:'h'):'';
    const row=`<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${[['','原来的样子',479],...Object.entries(RCF).map(([k,f])=>[k,SP[f][0].replace(/^.*（|）$/g,''),f])].map(([k,nm,f])=>`<button class="btn ${cur===k?'':'alt'}" style="padding:3px 8px;font-size:12px;display:inline-flex;align-items:center;gap:4px" data-rcf="${k}" ${cur===k||(k&&!sgOwned('sg_rcat'))?'disabled':''}><img src="${spf(f,false)}" alt="" style="width:26px;height:26px;object-fit:contain;image-rendering:pixelated">${nm}${k?' · '+typeStr(f).split('/').pop():''}</button>`).join('')}</div>`;
    return h.replace(/<\/div>\s*<\/section>$/,row+'</div></section>'); }; }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-rcf]'); if(!b||b.disabled) return; const m=mon(sel); if(!m) return; const k=b.dataset.rcf;
  if(k){ if(!sgOwned('sg_rcat')) return; S.items.sg_rcat=Math.max(1,S.items.sg_rcat||0); m.sig='sg_rcat'; m.rcf=k; } else { if(m.sig==='sg_rcat') delete m.sig; }
  sgFormSync(m); save(); toast(k?`${SP[479][0]} 变成了${SP[m.id][0].replace(/^.*（|）$/g,'')}！`:`${SP[479][0]} 变回了原来的样子`); refresh(); });

/* ---------- 战斗中的形态变化 + 道具 / 招式形态（Kris 2026-11-27）----------
   特性自动变身（单打、双打、我方、对方都有）：
   阴晴不定（飘浮泡泡）、花之礼（樱花儿）跟着天气变；达摩模式（达摩狒狒，隐藏特性）、鱼群（弱丁鱼）、界限盾壳（小陨星）看 HP，回合结束时变；
   饱了又饿（莫鲁贝可）每回合结束换花纹；战斗切换（坚盾剑怪）用攻击招式变刀剑、用王者盾牌变回盾牌；画皮（谜拟丘）第一次被攻击打中时代替承受、只扣 1/8；
   结冻头（冰砌鹅）挡下第一次物理招式、冰雹 / 下雪时恢复；一口导弹（古月鸟）用冲浪 / 潜水叼鱼，被打中时吐出去反击；全能变身（海豚侠）一上场就变全能形态（Kris 2026-12-18，原来是换下场再上场才变）；
   古老之歌（美洛耶塔）打中后在歌声 / 舞步形态之间切换；面影辉映（厄诡椪）太晶化后变太晶形态、能力提升。
   换下场再上场会变回原来的样子（画皮、结冻头、全能形态除外，照原作）。变身特效等那一行战斗记录回放到了、宝可梦站在场上才放。
   道具 / 招式形态：陨石（代欧奇希斯选形态）、神秘之剑（凯路迪欧觉悟的样子）、牵绊缰绳（蕾冠王和雪暴马 / 灵幽马合体）；武道熊师的连击流由熊徒弟用水之挂轴进化（Kris 2026-12-18，原来是水之卷轴），可以超极巨化。
   新形态的图来自 PokeAPI（厄诡椪太晶形态来自 smogon/sprites），只换样子、属性、能力值 ---------- */
var FCN={10178:10177};   /* 新形态 id → 原本的 id（伽勒尔的达摩模式 → 伽勒尔的达摩狒狒） */

});
__PART('29-forms#5',function(){
function fcTag(id){ const b=FCN&&FCN[id]; return b&&SP[id]?SP[id][0].replace(/^.*（|）$/g,''):''; }

/* ---- 在哪里、HP 多少 ---- */
function fcWhere(o){ if(!o) return null;
  if(typeof B!=='undefined'&&B){ if(o===B.me) return {st:B,C:SC1,sel:'#bme',mine:true}; if(o===B.foe) return {st:B,C:SC1,sel:'#bfoe',mine:false}; return null; }
  if(typeof D!=='undefined'&&D&&D.party){ const pi=D.party.findIndex(p=>p.me===o); if(pi>=0){ const sl=D.my.indexOf(pi); return sl<0?null:{st:D,C:SC2,sel:`.gsp.dm${sl} img`,mine:true}; }
    const fi=D.foes.indexOf(o); if(fi>=0){ const sl=D.fo.indexOf(fi); return sl<0?null:{st:D,C:SC2,sel:`.gsp.df${sl} img`,mine:false}; } } return null; }
function fcHp(o){ try{ if(typeof B!=='undefined'&&B){ if(o===B.me) return [B.mh,B.mx]; if(o===B.foe) return [B.fh,B.fx]; const p=(B.party||[]).find(p=>p.me===o); if(p) return [p.mh,p.mx]; if(o.fx) return [o.fh,o.fx]; }
    if(typeof D!=='undefined'&&D&&D.party){ const p=D.party.find(p=>p.me===o); if(p) return [p.mh,p.mx]; if(D.foes.includes(o)) return [o.fh,o.fx]; } }catch(e){} return [1,1]; }
const fcMine=o=>{ if(typeof B!=='undefined'&&B) return o===B.me||(B.party||[]).some(p=>p.me===o); return !!(typeof D!=='undefined'&&D&&D.party&&D.party.some(p=>p.me===o)); };
const fcNm=o=>(fcMine(o)?'':'对方的 ')+SP[o.id][0];
const fcSt=()=>typeof B!=='undefined'&&B?B:(typeof D!=='undefined'&&D&&D.party?D:null);
const fcImg=sel=>{ const e=document.querySelector('#battle .garena '+sel); return e&&(e.tagName==='IMG'?e:e.querySelector('img')); };
function fcShiny(o){ try{ if(typeof B!=='undefined'&&B){ if(o===B.me) return !!(B.mon&&B.mon.shiny); return !!o.shiny; } const p=D.party.find(p=>p.me===o); return p?!!(p.real&&p.real.shiny):!!o.shiny; }catch(e){ return false; } }

/* ---- 变身：改 id、HP 按比例、写记录、排特效（等回放到这一行、宝可梦站在场上才放） ---- */
const FCQ=[];
const fcNameId=(st,o,sel)=>{ const sh=st.stg?st.stg.n:st.log.length, q=FCQ.find(q=>q.st===st&&q.o===o&&q.sel===sel&&q.from&&sh<q.n); return q?q.from:o.id; };   /* 变身那一句还没显示：名字也先用变身前的（Kris 2026-11-30） */
function fcTo(o,to,msg,quiet){ if(!o||o.id===to||!SP[to]) return false; const from=o.id, w=fcWhere(o), st=w?w.st:fcSt();
  let old=null; if(w&&!quiet){ const pend=FCQ.filter(q=>q.o===o).pop(); if(pend||window.__fcEnt===o) old=(w.mine?(fcShiny(o)?SPBS:SPB):(fcShiny(o)?SPRS:SPR))[from]; else { const im=fcImg(w.sel); old=im&&(im.dataset.osrc||im.getAttribute('src')); } }
  o.id=to; try{ tpgHp(o); }catch(e){} if(msg&&st) st.log.push(msg);
  if(old&&st&&!quiet&&fxOn()) FCQ.push({st,n:st.log.length,sel:w.sel,old,id:to,o,from,col:TYC[SP[to][2]]||'#cfe8ff'});
  return true; }
function fcTick(){ if(!FCQ.length) return; const cur=fcSt();
  for(let i=0;i<FCQ.length;i++){ const q=FCQ[i]; if(q.st!==cur||q.st.over&&!document.querySelector('#battle .garena')){ FCQ.splice(i--,1); continue; }
    const im=fcImg(q.sel); if(!im) continue;
    const shown=q.st.stg?q.st.stg.n:q.st.log.length, earlier=FCQ.slice(0,i).some(x=>x.sel===q.sel&&x.st===q.st);
    const wait=earlier||shown<q.n||entWait()>0||window.__opening||window.__openHold||document.body.classList.contains('btwait')||(typeof GFXEND==='number'&&performance.now()<GFXEND);
    if(wait){ if(!earlier&&im.getAttribute('src')!==q.old){ if(!im.dataset.osrc) im.dataset.osrc=im.getAttribute('src'); im.dataset.tr=''; im.src=q.old; } continue; }
    FCQ.splice(i--,1); if(im.dataset.osrc&&im.getAttribute('src')!==im.dataset.osrc){ im.dataset.tr=''; im.src=im.dataset.osrc; } delete im.dataset.osrc;
    GFXQ.push({k:q.dg?'dgevo':'kyu',id:q.id,col:[q.col,'#ffffff',q.col],sel:'#battle '+q.sel,old:q.old}); } }
{ const _ss=sizeSprites; sizeSprites=function(){ try{ fcTick(); }catch(e){ console.warn(e); } return _ss.apply(this,arguments); }; }
setInterval(()=>{ if(FCQ.length) try{ sizeSprites(); }catch(e){} },150);

/* ---- 各个特性 ---- */
/* 只在战斗里出现的样子：抓到 / 存档里都要变回原本的样子（Kris 2026-12-19：在下雨的野外抓到的飘浮泡泡变成了「雨水的样子」） */
const fcBase=id=>FC_BASE[id]||id;   /* FC_BASE 在下面 */
const FC_REV={10026:681,10017:555,10178:10177,10187:877,10402:845,10403:845,10018:648,10013:351,10014:351,10015:351,10408:421,10127:746,10136:774,10137:774,10138:774,10139:774,10140:774,10141:774,10142:774};   /* 换下场再上场就变回来 */
const FC_BASE={...FC_REV,10143:778,10185:875,10256:964,10404:1017,10405:10273,10406:10274,10407:10275};
{ let n=0; S.mons.forEach(m=>{ const b=FC_BASE[m.id]; if(b){ m.id=b; n++; } }); if(n) save(); }
{ let n=0; S.mons.forEach(m=>{ const x=SIG_FIX[m.id]; if(!x) return; ['mv','pend','lnew','pf'].forEach(k=>{ if(Array.isArray(m[k])&&m[k].includes(x)){ m[k]=m[k].filter(v=>v!==x); n++; } }); if(Array.isArray(m.mv)&&!m.mv.length) delete m.mv; }); if(n) save(); }   /* 拿掉误学的专属招式（招式全空就照等级重新配） */
const fcCore=o=>10136+((o.__mc!=null?o.__mc:(o.__mc=Math.floor(Math.random()*7)))%7);
function fcWx(o){ const st=fcSt(); if(!st||!o) return; const w=st.wx, a=abOf(o), b=FCN[o.id]||o.id;
  if(b===351&&a===59){ const to=w==='sun'||w==='hsun'?10013:w==='rain'||w==='hrain'?10014:w==='hail'||w==='snow'?10015:351; if(to!==o.id) fcTo(o,to,`${fcNm(o)} 的特性：阴晴不定！${to===351?'变回了普通的样子':'变成了'+fcTag(to)}！`); }
  if(b===421&&a===122){ const to=w==='sun'||w==='hsun'?10408:421; if(to!==o.id) fcTo(o,to,`${fcNm(o)} 的特性：花之礼！${to===421?'花瓣合起来了':'在阳光下绽放了！'}`); }
  if(o.id===10185&&(w==='hail'||w==='snow')&&abOf(o)===248) fcTo(o,875,`${fcNm(o)} 的特性：结冻头！冰头恢复了！`); }
function fcActive(){ const st=fcSt(); if(!st) return []; if(st===B) return [B.me,B.foe].filter(o=>o&&fcHp(o)[0]>0);
  return [...dAlive('m').map(([pi])=>D.party[pi].me),...dAlive('f').map(([fi])=>D.foes[fi])]; }
const fcWxAll=()=>fcActive().forEach(o=>{ try{ fcWx(o); }catch(e){ console.warn(e); } });
function fcHpForm(o,enter){ const [h,x]=fcHp(o), a=abOf(o), b=FCN[o.id]||o.id; if(h<=0) return;
  if(b===555&&a===161){ const to=h*2<=x?10017:555; if(to!==o.id) fcTo(o,to,to===10017?`${fcNm(o)} 的特性：达摩模式！变成了达摩模式！`:`${fcNm(o)} 的达摩模式结束了，变回了普通的样子`); }
  if(b===10177&&a===161){ const to=h*2<=x?10178:10177; if(to!==o.id) fcTo(o,to,to===10178?`${fcNm(o)} 的特性：达摩模式！变成了达摩模式！`:`${fcNm(o)} 的达摩模式结束了，变回了普通的样子`); }   /* 伽勒尔的达摩狒狒 */
  if(b===746&&a===208){ const to=(o.lv||1)>=20&&h*4>x?10127:746; if(to!==o.id) fcTo(o,to,to===10127?`${fcNm(o)} 的特性：鱼群！聚集成了鱼群！`:`${fcNm(o)} 的鱼群散开了……`); }
  if(b===774&&a===197){ const to=h*2<=x?fcCore(o):774; if(to!==o.id&&!(to!==774&&FC_REV[o.id]===774&&o.id!==774)) fcTo(o,to,to===774?`${fcNm(o)} 的特性：界限盾壳！外壳恢复了！`:`${fcNm(o)} 的特性：界限盾壳！外壳碎掉了，露出了核心！`); } }
/* 出场：先悄悄变回原来的样子，再看出场就会发动的（鱼群、界限盾壳、全能变身、天气） */
{ const _we=wxEnter; wxEnter=function(id,mine,o){ if(o&&FC_REV[o.id]){ o.id=FC_REV[o.id]; id=o.id; try{ tpgHp(o); }catch(e){} }
    const r=_we.call(this,id,mine,o);
    if(o) try{ window.__fcEnt=o; if(o.id===964&&abOf(o)===278) fcTo(o,10256,`${fcNm(o)} 的特性：全能变身！变成了全能形态！`); o.__fcSeen=1; fcHpForm(o,true); fcWxAll(); }catch(e){ console.warn(e); } finally{ window.__fcEnt=null; }
    return r; }; }
/* 海豚侠（Kris 2026-12-18）：战斗里一上场就变成全能形态；图鉴、我的宝可梦、抽卡……所有地方的图都用全能形态。平凡形态的图只留在图鉴详情的形态卡片里 */
{ window.__palZ=[SPR[964],SPRS[964]]; if(SPR[10256]){ SPR[964]=SPR[10256]; if(SPRS[10256]) SPRS[964]=SPRS[10256]; if(SPB[10256]) SPB[964]=SPB[10256]; if(SPBS[10256]) SPBS[964]=SPBS[10256]; } }
/* 回合结束：达摩模式、鱼群、界限盾壳、饱了又饿、结冻头恢复、天气 */
function fcEnd(){ fcActive().forEach(o=>{ try{ fcHpForm(o); if(abOf(o)===258&&(o.id===877||o.id===10187)) fcTo(o,o.id===877?10187:877,o.id===877?`${fcNm(o)} 的特性：饱了又饿！肚子饿了，变成了空腹花纹！`:`${fcNm(o)} 的特性：饱了又饿！吃饱了，变成了满腹花纹！`); }catch(e){ console.warn(e); } }); fcWxAll(); }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over) fcEnd(); }catch(e){ console.warn(e); } return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) fcEnd(); }catch(e){ console.warn(e); } return r; }; }
/* 出招前：战斗切换、气场轮的属性；被打中前：画皮、结冻头；打中后：一口导弹、古老之歌 */
function fcPre(att,sh){ if(att.id===681&&sh.pow>0&&abOf(att)===176) fcTo(att,10026,`${fcNm(att)} 的特性：战斗切换！变成了刀剑形态！`);
  if(sh.id===783&&att.id===10187) sh={...sh,type:'恶'}; return sh; }
function fcBlock(att,def,sh){ if(!(sh.pow>0)||def.prot) return null; const da=abOf(def);
  if(def.id===778&&da===209) return 'dis'; if(def.id===875&&da===248&&!SPECIAL.has(sh.id)) return 'ice'; return null; }
function fcPost(C,att,def,sh,dd){
  if((def.id===10402||def.id===10403)&&dd>0&&C.hp(att)>0&&abOf(def)===241){ const x=Math.max(1,Math.floor(C.mx(att)/4)), g=def.id===10402; C.set(att,Math.max(0,C.hp(att)-x)); C.beat(att,x);
    C.log(`${fcNm(def)} 的特性：一口导弹！把叼着的${g?'鱼':'皮卡丘'}吐向了 ${fcNm(att)}（-${x}）`); if(C.hp(att)>0){ const t=g?stgText(C,att,{def:-1}):ailApply(C,att,'par'); if(t) C.log(t); } fcTo(def,845,null); }
  if((sh.id===57||sh.id===291)&&att.id===845&&abOf(att)===241){ const [h,x]=fcHp(att), to=h*2>x?10402:10403; fcTo(att,to,`${fcNm(att)} 的特性：一口导弹！叼来了${to===10402?'一条鱼':'一只皮卡丘'}！`); }
  if(sh.id===547&&dd>0&&(att.id===648||att.id===10018)&&fcHp(att)[0]>0) fcTo(att,att.id===648?10018:648,`${fcNm(att)} 唱起了古老之歌……变成了${att.id===648?'舞步形态':'歌声形态'}！`);
  fcWxAll(); }
{ const _h=hitBy; hitBy=function(att,def,sh,mine){ sh=fcPre(att,sh); const k=fcBlock(att,def,sh);
    if(k){ if(sh.acc<=100&&Math.random()*100>=sh.acc*(abOf(att)===14?1.3:1)*stgMul(att,'acc')/stgMul(def,'eva')) return _h.call(this,att,def,{...sh,acc:0},mine);
      const nm=(mine?'':'对方的 ')+SP[att.id][0], dn=(mine?'对方的 ':'')+SP[def.id][0]; B.curMv=sh.id; const x=k==='dis'?Math.max(1,Math.floor((mine?B.fx:B.mx)/8)):0;
      B.log.push(`${nm} 使用了 ${sh.name}，但是 ${dn} 的${k==='dis'?'画皮':'冰头'}代替它承受了攻击！`); beat(mine,x,sh.id,1);
      fcTo(def,k==='dis'?10143:10185,k==='dis'?`${dn} 的画皮被拆穿了！（-${x}）`:`${dn} 的冰头碎掉了！`); return x; }
    const d=_h.call(this,att,def,sh,mine); try{ fcPost(SC1,att,def,sh,d); }catch(e){ console.warn(e); } return d; }; }
{ const _h=dHit; dHit=function(att,def,sh,mine,nm){ sh=fcPre(att,sh); const k=fcBlock(att,def,sh);
    if(k){ if(sh.acc<=100&&Math.random()*100>=sh.acc*(abOf(att)===14?1.3:1)*stgMul(att,'acc')/stgMul(def,'eva')) return _h.call(this,att,def,{...sh,acc:0},mine,nm);
      const dn=fcNm(def), x=k==='dis'?Math.max(1,Math.floor(SC2.mx(def)/8)):0; if(D.__hl) D.__hl.push([def,1]);
      D.log.push(`${nm} 使用了 ${sh.name}，但是 ${dn} 的${k==='dis'?'画皮':'冰头'}代替它承受了攻击！`); fcTo(def,k==='dis'?10143:10185,k==='dis'?`${dn} 的画皮被拆穿了！（-${x}）`:`${dn} 的冰头碎掉了！`); return x; }
    const d=_h.call(this,att,def,sh,mine,nm); try{ fcPost(SC2,att,def,sh,d); }catch(e){ console.warn(e); } return d; }; }
{ const _u=useStatus; useStatus=function(C,A,T,sh,mine){ if(sh&&sh.id===588&&A.id===10026&&abOf(A)===176) fcTo(A,681,`${fcNm(A)} 的特性：战斗切换！变成了盾牌形态！`); const r=_u.apply(this,arguments); try{ fcWxAll(); }catch(e){} return r; }; }
/* 面影辉映：厄诡椪太晶化（属性跟着面具）→ 太晶形态，能力提升 */
const OGT={1017:[10404,'草','spe'],10273:[10405,'水','spd'],10274:[10406,'火','atk'],10275:[10407,'岩石','def']};
/* 厄诡椪的太晶不当成一般的太晶化（Kris 2026-12-19）：不显示「太晶 火」标签、不弹太晶化特效 / 头上的太晶图标，只用专属形态「火灶面具 · 太晶」；变身特效只放一次（面影辉映） */
const OGTF=new Set(Object.values(OGT).map(g=>g[0]));
const ogFormNm=id=>{ const b=+(Object.keys(OGT).find(k=>OGT[k][0]===id||+k===id)||0); return b?(b===1017?'碧草面具':ITEMS[Object.keys(MASKS).find(k=>MASKS[k]===b)][0])+' · 太晶':''; };
const ogIsT=o=>!!(o&&OGTF.has(o.id));
/* 厄诡椪太晶形态没有背面图（smogon 的「背面」其实也是正面）：背面借用同一个面具的普通形态背面，不再用左右翻转的正面（Kris 2026-12-19） */
Object.keys(OGT).forEach(b=>{ const f=OGT[b][0]; if(SPB[b]) SPB[f]=SPB[b]; if(SPBS[b]) SPBS[f]=SPBS[b]; });
/* 能力变化的标签（「攻击▲1」）等箭头放出来才显示（Kris 2026-12-28：面影辉映一按太晶标签就先出来，比箭头早 2 秒）。
   o.__stH 记着还没放箭头的变化量；放箭头（abfxStat）时清掉、重画信息栏；万一没放箭头（关了特效等），8 秒后也会显示 */
function stHold(o,k,d){ o.__stH=o.__stH||{}; o.__stH[k]=(o.__stH[k]||0)+d; clearTimeout(o.__stHT); o.__stHT=setTimeout(()=>stRelease(o),8000); }
function stRelease(o){ if(!o||!o.__stH) return; delete o.__stH; clearTimeout(o.__stHT); try{ if(typeof D!=='undefined'&&D&&!D.over) dRender(); else if(B&&!B.over) bRender(); }catch(e){} }
function stImgOwner(img){ try{ if(typeof B!=='undefined'&&B){ if(img.id==='bme') return B.me; if(img.id==='bfoe') return B.foe; }
  if(typeof D!=='undefined'&&D){ const sp=img.closest('.gsp'), c=sp&&[...sp.classList].find(x=>/^d[mf]\d$/.test(x)); if(c){ const i=+c[2]; if(c[1]==='m'){ const pi=D.my[i]; return pi>=0?D.party[pi].me:null; } const fi=D.fo[i]; return fi>=0?D.foes[fi]:null; } } }catch(e){} return null; }
{ const _as=abfxStat; abfxStat=function(img,up,n){ const r=_as.apply(this,arguments); try{ const o=img&&stImgOwner(img); if(o&&o.__stH) setTimeout(()=>stRelease(o),150); }catch(e){} return r; }; }
function ogTera(o,C){ const g=o&&OGT[o.id]; if(!g||!o.tera) return; o.tera=g[1]; const nm=fcNm(o), L=(C===SC1?B:D).log; for(let i=L.length-1;i>=0;i--) if(/太晶化了！变成 .* 属性/.test(L[i])){ L.splice(i,1); break; } let up=''; try{ const s0=(o.stg&&o.stg[g[2]])||0; up=stgText(C,o,{[g[2]]:1}); const d=((o.stg&&o.stg[g[2]])||0)-s0; if(d) stHold(o,g[2],d); }catch(e){} fcTo(o,g[0],`${nm} 的特性：面影辉映！变成了「${ogFormNm(o.id)}」，${g[1]} 系技能威力 ×2${up?'。'+up:''}`); }   /* 能力提升写在同一句（跟威吓等特性一样），特性标签和提升箭头一起放（Kris 2026-12-28） */
const ogPre=o=>{ const g=o&&OGT[o.id]; return g?g[1]:null; };
{ const _bg=bGimmick; bGimmick=function(m){ const b=B; if(m==='tera'&&b&&b.mon&&OGT[b.me.id]) b.mon.__ogT=b.mon.tera, b.mon.tera=ogPre(b.me); const r=_bg.apply(this,arguments); try{ if(m==='tera'&&B&&B.mon&&'__ogT' in B.mon){ B.mon.tera=B.mon.__ogT; delete B.mon.__ogT; ogTera(B.me,SC1); saveActive(); bRender(); if(B.menu==='fight'&&B.me.tera) ogFxNow(B); } }catch(e){ console.warn(e); } return r; }; }
/* 在招式画面按太晶：招式画面照样留着（和其他变身一样），面影辉映的「特性」标签和攻击提升箭头直接放（Kris 2026-12-28）。
   这些平常是看战斗记录那一句才放的；选招式时战斗记录没显示，所以直接排进去，回到主画面时那一句就不再重放 */
function ogFxNow(b){ const line=[...b.log].reverse().find(t=>/的特性：面影辉映！/.test(t)); if(!line) return; const acts=abfxLine(line); if(!acts.length) return;
  const Q=ABFX.q.get(b)||[]; ABFX.q.set(b,Q); const set=ABFX.shown.get(b)||new Set(); ABFX.shown.set(b,set);
  acts.forEach(([ty,a],ai)=>{ let show=true; if(ty==='ban'){ const key=`${a.foe?'f':'m'}|${a.name}|${a.ab}`; if(set.has(key)) show=false; else set.add(key); } Q.push({ty,a,show,wx:false,li:-1,first:false}); });
  (b.__abSkip=b.__abSkip||[]).push(line); abfxPump(b); }
{ const _dg=dGimmick; dGimmick=function(m){ const pre=m==='tera'&&D?D.party.filter(p=>OGT[p.me.id]&&!p.me.tera):[]; pre.forEach(p=>{ p.real.__ogT=p.real.tera; p.real.tera=ogPre(p.me); }); const r=_dg.apply(this,arguments);
    try{ pre.forEach(p=>{ p.real.tera=p.real.__ogT; delete p.real.__ogT; if(p.me.tera) ogTera(p.me,SC2); }); if(pre.length) dRender(); }catch(e){ console.warn(e); } return r; }; }
{ const _fg=foeGim; foeGim=function(){ const f=B&&B.foe, g=f&&f.gm; if(g&&!g.used&&g.k==='tera'&&OGT[f.id]) g.t=ogPre(f); const r=_fg.apply(this,arguments); try{ if(g&&g.k==='tera'&&f&&f.tera&&OGT[f.id]) ogTera(f,SC1); }catch(e){} return r; }; }
{ const _dfg=dFoeGim; dFoeGim=function(f){ const g=f&&f.gm; if(g&&!g.used&&g.k==='tera'&&OGT[f.id]) g.t=ogPre(f); const r=_dfg.apply(this,arguments); try{ if(g&&g.k==='tera'&&f.tera&&OGT[f.id]) ogTera(f,SC2); }catch(e){} return r; }; }

/* ---- 道具 / 招式形态（战斗外） ---- */
/* 凯路迪欧：学会神秘之剑就是觉悟的样子；陨石选代欧奇希斯的形态；牵绊缰绳和马合体 */
const MET_F={a:10001,d:10002,s:10003}, REIN_F={i:[10193,896,824],s:[10194,897,825]};
{ const _s=sgFormSync; sgFormSync=function(m){ if(!m) return _s.apply(this,arguments);
    if(m.sig==='sg_meteor'){ m.sig='sg_meteor_'+(MET_F[m.mf]?m.mf:'a'); try{ return _s.call(this,m); } finally{ m.sig='sg_meteor'; } }
    if(m.sig==='sg_reins'){ const fz=m.fuse&&REIN_F[m.fuse.k]&&S.mons.some(x=>x.uid===m.fuse.uid)?m.fuse.k:null; if(!fz&&m.fuse) reinSplit(m); m.sig=fz?'sg_reins_'+fz:'sg_reins'; try{ return _s.call(this,m); } finally{ m.sig='sg_reins'; } }
    if(m.fuse&&m.sig!=='sg_reins') reinSplit(m);
    const r=_s.apply(this,arguments); const b=SGBASE[m.id]||m.id;
    if(b===647){ const to=(m.mv||[]).includes(548)?10024:647; if(to!==m.id){ m.id=to; return to===647?-1:1; } }
    return r; }; }
function reinSplit(m){ const k=m.fuse&&m.fuse.k, h=S.mons.find(x=>m.fuse&&x.uid===m.fuse.uid); if(h) delete h.fzBy; if(k&&REIN_F[k]&&m.mv){ const i=m.mv.indexOf(REIN_F[k][2]); if(i>=0) m.mv[i]=93; } delete m.fuse; }
function reinHeld(m){ return !!(m&&m.fzBy&&S.mons.some(x=>x.uid===m.fzBy&&x.fuse&&x.fuse.uid===m.uid)); }   /* 和蕾冠王合体中的马：不能上场、不能派遣（isBusy 里用） */
{ const _l=sigLock; sigLock=function(m){ if(m&&(m.sig==='sg_meteor'||m.sig==='sg_reins'&&m.fuse)&&SGBASE[m.id]) return {k:'',t:SP[m.id][0].replace(/^.*（|）$/g,'')}; return _l.apply(this,arguments); }; }
{ const _p=sgPanel; sgPanel=function(m,T1,T2,canX){ let h=_p.apply(this,arguments); if(!h||!m) return h; const b=SGBASE[m.id]||m.id; let row='';
    const btn=(on,dis,attr,id,nm,sub)=>`<button class="btn ${on?'':'alt'}" style="padding:3px 8px;font-size:12px;display:inline-flex;align-items:center;gap:4px" ${attr} ${on||dis?'disabled':''}><img src="${spf(id,false)}" alt="" style="width:26px;height:26px;object-fit:contain;image-rendering:pixelated">${nm}${sub?' · '+sub:''}</button>`;
    if(b===386){ const on=m.sig==='sg_meteor', cur=on?(MET_F[m.mf]?m.mf:'a'):''; row=[['','普通形态',386],['a','攻击形态',10001],['d','防御形态',10002],['s','速度形态',10003]].map(([k,nm,id])=>btn(cur===k,k&&!sgOwned('sg_meteor'),`data-metf="${k}"`,id,nm)).join(''); }
    if(b===898){ const cur=m.sig==='sg_reins'&&m.fuse?m.fuse.k:''; row=[['','分开',898,0],['i','骑白马',10193,896],['s','骑黑马',10194,897]].map(([k,nm,id,hs])=>{ const has=!k||S.mons.some(x=>x.id===hs&&(!isBusy(x)||x.fzBy===m.uid));
        return btn(cur===k,k&&(!sgOwned('sg_reins')||!has),`data-reinf="${k}"`,id,nm,k&&!has?`要有${SP[hs][0]}`:''); }).join(''); }
    if(!row) return h; return h.replace(/<\/div>\s*<\/section>$/,`<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${row}</div></div></section>`); }; }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-metf],[data-reinf]'); if(!b||b.disabled) return; const m=mon(sel); if(!m) return;
  if(b.dataset.metf!==undefined){ const k=b.dataset.metf; if(k){ if(!sgOwned('sg_meteor')) return; S.items.sg_meteor=Math.max(1,S.items.sg_meteor||0); m.sig='sg_meteor'; m.mf=k; } else if(m.sig==='sg_meteor') delete m.sig;
    sgFormSync(m); save(); toast(`${SP[386][0]} 变成了${SP[m.id][0].replace(/^.*（|）$/g,'')||'普通形态'}！`.replace('变成了代欧奇希斯','变回了普通形态')); return refresh(); }
  const k=b.dataset.reinf; if(m.fuse) reinSplit(m);
  if(k){ if(!sgOwned('sg_reins')) return; const R=REIN_F[k], h=S.mons.find(x=>x.id===R[1]&&!isBusy(x)); if(!h) return toast(`要有一只可以用的${SP[R[1]][0]}`);
    S.items.sg_reins=Math.max(1,S.items.sg_reins||0); m.sig='sg_reins'; m.fuse={k,uid:h.uid}; h.fzBy=m.uid; S.team=S.team.filter(u=>u!==h.uid);
    if(m.mv&&!m.mv.includes(R[2])){ const i=m.mv.indexOf(93); if(i>=0) m.mv[i]=R[2]; else if(m.mv.length<4) m.mv.push(R[2]); } }
  else if(m.sig==='sg_reins') delete m.sig;
  sgFormSync(m); save(); toast(k?`${SP[898][0]} 和${SP[REIN_F[k][1]][0]}合体了……变成了${SP[m.id][0]}！`:`${SP[898][0]} 和马分开了`); refresh(); });
/* ---- 开发者变身测试：补上特性变身、面影辉映 ---- */
(function(){ const sel=typeof DEVP1!=='undefined'&&DEVP1.querySelector('#dgk'); if(!sel) return;
  const L=[['fc351','阴晴不定（飘浮泡泡，晴天）',351],['fc421','花之礼（樱花儿，晴天）',421],['fc555','达摩模式（达摩狒狒）',555],['fc648','古老之歌（美洛耶塔）',648],['fc681','战斗切换（坚盾剑怪）',681],['fc746','鱼群（弱丁鱼）',746],['fc774','界限盾壳（小陨星）',774],
    ['fc778','画皮（谜拟丘）',778],['fc845','一口导弹（古月鸟）',845],['fc875','结冻头（冰砌鹅）',875],['fc877','饱了又饿（莫鲁贝可）',877],['fc964','全能变身（海豚侠）',964],['ogt1017','面影辉映（厄诡椪 · 碧草面具）',1017],['ogt10273','面影辉映（厄诡椪 · 水井面具）',10273],['ogt10274','面影辉映（厄诡椪 · 火灶面具）',10274],['ogt10275','面影辉映（厄诡椪 · 础石面具）',10275]];
  sel.insertAdjacentHTML('beforeend',L.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')); L.forEach(([k,,id])=>{ DEV_FIX[k]=id; }); })();
function devFcPrep(k,m){ const b=SGBASE[m.id]; if(b){ const sk=Object.keys(SGFORM).find(x=>SIGN[x]&&SGFORM[x][b]===m.id); if(sk){ m.sig=sk; if(m.held===sk) m.held=''; } }
  if(!/^(fc|ogt)/.test(k)) return; const id=DEV_FIX[k], mv=m.mv;
  if(id===555) m.ab=2; if(id===648) mv[0]=547; if(id===845) mv[0]=57; if(id===681){ mv[0]=442; mv[3]=588; } }
function devFcGo(k,b,go){ const id=DEV_FIX[k], me=b.me;
  if(k.startsWith('ogt')){ const o=document.querySelector('#bme'), old=o&&o.getAttribute('src'); b.gu[b.mon.uid]='tera'; me.tera=OGT[me.id]?OGT[me.id][1]:'草'; b.log.push(`${SP[me.id][0]} 太晶化了！变成 ${me.tera} 属性`); ogTera(me,SC1); saveActive(); return bRender(); }
  if(id===351||id===421){ b.wx='sun'; b.wxT=5; b.log.push('（测试）阳光变得强烈了！'); fcWxAll(); saveActive(); return bRender(); }
  if(id===555||id===774){ b.mh=Math.max(1,Math.floor(b.mx/2)); b.log.push(`（测试）${SP[me.id][0]} 的 HP 降到一半了`); fcEnd(); saveActive(); return bRender(); }
  if(id===746){ b.mh=Math.max(1,Math.floor(b.mx/4)); b.log.push(`（测试）${SP[me.id][0]} 的 HP 降到 1/4 了`); fcEnd(); saveActive(); return bRender(); }
  if(id===877){ b.log.push('（测试）回合结束了'); fcEnd(); saveActive(); return bRender(); }
  if(id===778||id===875){ beatsOn(); b.mh=Math.max(0,b.mh-hitBy(b.foe,b.me,plain(33),false)); saveActive(); return bRender(); }
  if(id===648||id===845||id===681) return bTurn(0);
  if(id===964){ const j=b.party.findIndex((p,i)=>i!==b.cur&&p.mh>0); if(j<0) return toast('队伍里要有别的宝可梦才能换下场'); bSwitch(j); const t0=performance.now(), it=setInterval(()=>{ if(B!==b||b.over||performance.now()-t0>20000) return clearInterval(it); if(b.cur!==j||b.busy||b.stg||(b.beats&&b.beats.length)||entWait()>0||GFXQ.length||FCQ.length||performance.now()<GFXEND) return; clearInterval(it); bSwitch(0); },150); } }   /* 换下来的那只被打倒也照样换回来（这时是选下一只） */
/* ---------- 无防守、电气制造者（Kris 2026-11-28）：超级雷丘 X = 电气制造者，超级雷丘 Y = 无防守 ----------
   无防守：自己或对手有这个特性时，双方的招式都必定命中。
   电气制造者：出场（或 Mega 进化）时展开电气场地 5 回合（用游戏原本的场地：地面上的宝可梦电属性招式威力 ×1.3、不会睡着，回合到了自己消失） */
const abNoGuard=(a,d)=>abOf(a)===99||(d&&abOf(d)===99);
function terSet(o,mine,late){ const f=XF(), b=fcSt(); if(!f||!b||!o||abOf(o)!==226) return; f.ter='ele'; f.terT=5; const msg=`${mine?'':'对方的 '}${SP[o.id][0]} 的特性：电气制造者！脚下电光飞驰！电属性招式威力提高，不会睡着（5 回合）`;
  if(!late) return b.log.push(msg);
  /* Mega 进化时：「Mega 进化成了……」那一行是之后才写的，特性的字要排在它后面 */
  const L=b.log; L.push=function(...x){ delete L.push; const r=L.push(...x); L.push(msg); return r; }; setTimeout(()=>{ if(Object.prototype.hasOwnProperty.call(L,'push')){ delete L.push; L.push(msg); } },0); }
{ const _we=wxEnter; wxEnter=function(id,mine,o){ const r=_we.apply(this,arguments);
    try{ let x=o; if(!x){ const b=fcSt(); if(b===B&&B) x=mine?B.me:B.foe; else if(b) x=[...b.party.map(p=>p.me),...b.foes].find(z=>z&&z.id===id&&fcMine(z)===!!mine); } if(x&&x.id===id) terSet(x,mine,!o); }catch(e){ console.warn(e); } return r; }; }
const terSh=(att,def,sh)=>sh&&abNoGuard(att,def)&&sh.acc<=100?{...sh,acc:101}:sh;
{ const _h=hitBy; hitBy=function(att,def,sh,mine){ return _h.call(this,att,def,terSh(att,def,sh),mine); }; }
{ const _h=dHit; dHit=function(att,def,sh,mine,nm){ return _h.call(this,att,def,terSh(att,def,sh),mine,nm); }; }
{ const _u=useStatus; useStatus=function(C,A,T,sh,mine){ const a=[...arguments]; if(sh&&abNoGuard(A,T)&&sh.acc<=100) a[3]={...sh,acc:101}; return _u.apply(this,a); }; }
/* 宝可梦详情：会 Mega 进化的，写出 Mega 进化后的特性 */
{ const _ab=abBlock; abBlock=function(m){ const h=_ab.apply(this,arguments); const L=(MEGA[m.id]||[]).filter(f=>SP[f]&&PAB[f]&&PAB[f][0]); if(!L.length) return h;
    const x=`<div class="muted" style="margin-top:6px">Mega 进化后：${L.map(f=>`${SP[f][0]} <b>${abName(PAB[f][0])}</b>（${abDesc(PAB[f][0])}）`).join('；')}</div>`; return h.replace(/<\/div><\/div>$/,x+'</div></div>'); }; }
/* 图鉴：看变身的样子时，属性和特性也换成变身后的 */
function abDexTf(f){ const a=(PAB[f]||[])[0]; return a?`<div class="abdex"><div><b>特性（变身后）：${abName(a)}</b><div class="muted">${abDesc(a)}</div></div></div>`:''; }
/* ---------- Mega 进化的特性补全（Kris 2026-11-28）：Mega 进化后才有、原本在战斗里没效果的特性都补上 ----------
   魔法镜（反弹对手的变化招式）、复制（出场复制对手的特性）、飞出的内在物（被打倒时，打倒它的宝可梦受到它剩下 HP 的伤害）、硬壳盔甲（不会被击中要害）、
   踩影（出场后对手不能逃走、不能换下场；幽灵属性不受影响）、亲子爱（攻击招式打两次，第二次 1/4 威力）、破格（无视对手的特性）、不屈之心（畏缩时速度提升）、
   超级日光（自己的招式当作大晴天：火 ×1.5、水 ×0.5）、龙皮肤（一般招式变龙属性、威力 ×1.2）、连续攻击（2～5 次的招式一定打 5 次）、恶作剧之心（变化招式先制 +1）、
   锋锐（切割招式 ×1.5）、唱反调（能力变化反过来）、胆量（一般 / 格斗招式打得到幽灵属性）、气场护盾（受到的接触招式伤害减半）、贯穿钻（接触招式穿过守住，造成 1/4 伤害）、
   治愈之心（双打：每回合 30% 治好同伴的异常状态）、升电鳗（飘浮：地面招式打不中；打倒对手时最高的那项能力提升）、无形拳（接触招式无视守住）、防弹（球和弹类招式无效）、
   变幻自如（出招前变成招式的属性）、火鬃（火属性招式 ×1.5）、妖精气场（场上妖精属性招式 ×4/3）、辣椒喷发（受到招式伤害时让对手灼伤）、热交换（被火属性招式打中攻击提升、不会灼伤）。
   超级冰鬼护：降雪（原本没接上天气）。还没公布特性的 Mega（超级席多蓝恩、超级达克莱伊、超级玛机雅娜、超级捷拉奥拉、超级米立龙）先沿用原本的特性 ---------- */
SKIN[309]='龙';   /* 龙皮肤 */
AB_IMM[312]='地面';   /* 升电鳗：飘浮 */
if(typeof WXAB!=='undefined'&&!WXAB[10285]) WXAB[10285]='hail';   /* 超级雪妖女：降雪 */
Object.keys(MEGA).forEach(b=>MEGA[b].forEach(f=>{ if(SP[f]&&!(PAB[f]&&PAB[f][0])&&PAB[b]) PAB[f]=PAB[b].slice(); }));
const SLICE=new Set([15,75,163,210,314,332,348,400,403,404,427,440,533,534,548,669,781,830,845,860,869,875,891,895,910,911]);   /* 锋锐：切割类招式 */
const BULLET=new Set([121,140,188,190,192,247,296,301,311,331,350,360,396,402,411,412,426,439,443,486,491,545,676,690,780,903]);   /* 防弹：球和弹类招式 */
const abMoveTy=sh=>sh.type||(MV[sh.id]&&MV[sh.id][1]);
/* 伤害倍率 */
{ const _am=abMul; abMul=function(a,d,sh,sp,m){ let f=_am.apply(this,arguments); if(!f) return f; const aa=abOf(a), da=sh&&sh.id===713?0:abOf(d), ty=sh.type;
    if(da===171&&BULLET.has(sh.id)) return 0;
    if(aa===310){ const w=(B||D||{}).wx; if(w!=='sun'&&w!=='hsun'){ const cur=wxMult(ty)||1; f*=(ty==='火'?1.5:ty==='水'?.5:1)/cur; } }
    if(aa===292&&SLICE.has(sh.id)) f*=1.5;
    if(aa===313&&ty==='火') f*=1.5;
    { const au={妖精:187,恶:186}[ty]; if(au&&(aa===au||da===au||fcActive().some(o=>abOf(o)===au))) f*=(aa===188||da===188||fcActive().some(o=>abOf(o)===188))?3/4:4/3; }   /* 妖精气场、暗黑气场；气场破坏反过来 */
    if(da===314&&abContact(sh,sp)) f*=.5;
    return f; }; }
/* 算伤害：破格、胆量、硬壳盔甲、亲子爱、连续攻击 */
{ const _dm=dmg; dmg=function(a,d,sh){ if(!sh||!a||!d||sh._ab3) return _dm.apply(this,arguments); const aa=abOf(a); let s2={...sh,_ab3:1};
    if(abOf(d)===75||abOf(d)===4){ s2._c=1; s2._hc=1; }   /* 硬壳盔甲（战斗盔甲也一样） */
    let mb=null, ty=null; if([104,163,164].includes(aa)&&!('__mb' in d)){   /* 涡轮火焰、兆级电压 = 破格 */ mb={has:'abO' in d,v:d.abO}; d.abO=0; }
    if((aa===113||aa===299)&&!d.tera&&(s2.type==='一般'||s2.type==='格斗')&&hasTy(d,'幽灵'))   /* 心眼（299）也一样 */{ const ts=monTypes(d).filter(t=>t!=='幽灵'); if(ts.length){ ty={has:'tyO' in d,v:d.tyO}; d.tyO=ts; } }
    const h=MHIT[sh.id], sl=aa===92&&h&&h[1]===5; if(sl) MHIT[sh.id]=[5,5];
    try{ let r=_dm.call(this,a,d,s2);
      if(aa===185&&sh.pow>0&&!sh._1&&!(h||MULTIHIT[sh.id])&&r.d>0&&!r.ohko&&!r.gamble){ const r2=_dm.call(this,a,d,{...s2,_1:1}); r={...r,d:r.d+Math.max(1,Math.floor(r2.d/4)),hits:2}; }
      return r; }
    finally{ if(sl) MHIT[sh.id]=h; if(mb){ if(mb.has) d.abO=mb.v; else delete d.abO; } if(ty){ if(ty.has) d.tyO=ty.v; else delete d.tyO; } } }; }
/* 出招前：变幻自如；无形拳 / 贯穿钻穿过守住 */
function ab3Pre(C,att,def,sh,nm){ const aa=abOf(att), ty=abMoveTy(sh);
  if((aa===168||aa===236)&&ty&&!att.tera&&!(monTypes(att).length===1&&monTypes(att)[0]===ty)){ att.tyO=[ty]; delete att.tyAdd; C.log(`${nm} 的特性：变幻自如！变成了${ty}属性！`); }
  if(def&&def.prot&&sh.pow>0&&(aa===260||aa===308)&&abContact(sh,SPECIAL.has(sh.id))){ C.log(`${nm} 的特性：${abName(aa)}！穿过了对手的守护！`); return {pierce:true,sh:aa===308?{...sh,pow:Math.max(1,Math.floor(sh.pow/4))}:sh}; }
  return {sh}; }
{ const _h=hitBy; hitBy=function(att,def,sh,mine){ if(!sh||!att) return _h.apply(this,arguments); const p=ab3Pre(SC1,att,def,sh,(mine?'':'对方的 ')+SP[att.id][0]);
    if(!p.pierce) return _h.call(this,att,def,p.sh,mine); const pv=def.prot; def.prot=0; try{ return _h.call(this,att,def,p.sh,mine); } finally{ def.prot=pv; } }; }
{ const _h=dHit; dHit=function(att,def,sh,mine,nm){ if(!sh||!att) return _h.apply(this,arguments); const p=ab3Pre(SC2,att,def,sh,nm);
    if(!p.pierce) return _h.call(this,att,def,p.sh,mine,nm); const pv=def.prot; def.prot=0; try{ return _h.call(this,att,def,p.sh,mine,nm); } finally{ def.prot=pv; } }; }
/* 被打中之后：辣椒喷发、热交换、飞出的内在物、升电鳗 */
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah.apply(this,arguments); if(!sh||!r||!(r.d>0)) return; const da=abOf(def), aa=abOf(att), ty=abMoveTy(sh);
    if(da===311&&C.hp(att)>0){ const t=ailApply(C,att,'brn'); if(!/已经|没有效果|不会/.test(t)) abSay(C,def,t); }
    if(da===270&&alive&&ty==='火') abUp(C,def,{atk:1});
    if(da===215&&!alive&&C.hp(att)>0){ const x=Math.max(1,Math.min(C.hp(att),r.d)); C.set(att,Math.max(0,C.hp(att)-x)); C.beat(att,x); abSay(C,def,`${abNm(C,att)} 受到了伤害（-${x}）`); }
    if(aa===312&&!alive&&C.hp(att)>0){ const K=['atk','def','spa','spd','spe'], st=BASE6[att.id]||[0,0,0,0,0,0], k=K[[1,2,3,4,5].reduce((b,i)=>st[i]>st[b]?i:b,1)-1]; abUp(C,att,{[k]:1}); } }; }
/* 热交换：不会灼伤 */
{ const _ai=ailApply; ailApply=function(C,o,k){ if(k==='brn'&&o&&abOf(o)===270) return `${(C.mine(o)?'':'对方的 ')+SP[o.id][0]} 的热交换让它不会灼伤`; return _ai.apply(this,arguments); }; }
/* 不屈之心：畏缩时速度提升 */
{ const _ca=canAct; canAct=function(C,o){ const fl=o&&o.fl&&!o.rech; const r=_ca.apply(this,arguments); if(fl&&!r&&abOf(o)===80) abUp(C,o,{spe:1}); return r; }; }
/* 唱反调：能力变化反过来 */
{ const _st=stgText; stgText=function(C,o,sm){ if(o&&sm&&abOf(o)===126&&!sm.__ct){ const x={}; Object.keys(sm).forEach(k=>{ x[k]=-sm[k]; }); Object.defineProperty(x,'__ct',{value:1}); return _st.call(this,C,o,x); } return _st.apply(this,arguments); }; }
/* 魔法镜：对手的变化招式反弹回去 */
{ const _u=useStatus; useStatus=function(C,A,T,sh,mine){ const e=sh&&MVS[sh.id];
    if(e&&T&&T!==A&&!sh._mb&&(e.w===1||e.k==='ail')&&abOf(T)===156&&abOf(A)!==104&&C.hp(T)>0){ C.log(`${abNm(C,T)} 的特性：魔法镜！把 ${sh.name} 反弹回去了！`); return _u.call(this,C,T,A,{...sh,_mb:1},C.mine(T)); }
    return _u.apply(this,arguments); }; }
/* 出场：复制、踩影 */
const AB_NOCOPY=new Set([36,211,208,176,209,225,248,241,258,278,213,161,197,149,59,122,210]);
function ab3Enter(o,mine){ const b=fcSt(); if(!b||!o) return; const a=abOf(o), C=b===B?SC1:SC2;
  const opp=b===B?[mine?B.foe:B.me].filter(Boolean):(mine?dAlive('f').map(([fi])=>D.foes[fi]):dAlive('m').map(([pi])=>D.party[pi].me));
  if(a===36){ const L=opp.filter(t=>abOf(t)&&!AB_NOCOPY.has(abOf(t))); if(L.length){ const t=L[Math.floor(Math.random()*L.length)], x=abOf(t); o.abO=x; b.log.push(`${abNm(C,o)} 的特性：复制！复制了 ${abNm(C,t)} 的${abName(x)}`); } }
  if(a===23){ const L=opp.filter(t=>!hasTy(t,'幽灵')&&abOf(t)!==23); if(L.length){ L.forEach(t=>{ t.trap=99; }); b.log.push(`${abNm(C,o)} 的特性：踩影！${L.map(t=>abNm(C,t)).join('、')} 不能逃走了`); } } }
{ const _we=wxEnter; wxEnter=function(id,mine,o){ const r=_we.apply(this,arguments);
    try{ let x=o; if(!x){ const b=fcSt(); if(b===B&&B) x=mine?B.me:B.foe; else if(b) x=[...b.party.map(p=>p.me),...b.foes].find(z=>z&&z.id===id&&fcMine(z)===!!mine); } if(x&&x.id===id&&[36,23].includes(abOf(x))) ab3Enter(x,mine); }catch(e){ console.warn(e); } return r; }; }
/* 恶作剧之心：变化招式先制 +1（这回合开始前把带这个特性的宝可梦的变化招式先制度加 1，回合结束还原） */
function prankOn(list){ const add=[]; list.forEach(([o,mv])=>{ if(!o||abOf(o)!==158) return; (mv||[]).forEach(id=>{ if(MV[id]&&!MV[id][2]&&!add.includes(id)) add.push(id); }); }); const old={}; add.forEach(id=>{ old[id]=PRIO[id]; PRIO[id]=(PRIO[id]||0)+1; }); return ()=>add.forEach(id=>{ if(old[id]===undefined) delete PRIO[id]; else PRIO[id]=old[id]; }); }
{ const _bt=bTurn; bTurn=function(){ const b=B; const undo=b?prankOn([[b.me,b.mvs],[b.foe,b.fmv]]):()=>{}; try{ return _bt.apply(this,arguments); } finally{ undo(); } }; }
{ const _dt=dTurn; dTurn=function(){ const d=D; const undo=d&&d.party?prankOn([...d.party.map(p=>[p.me,p.mvs]),...d.foes.map(f=>[f,f.fmv])]):()=>{}; try{ return _dt.apply(this,arguments); } finally{ undo(); } }; }
/* 治愈之心（双打）：每回合结束 30% 治好同伴的异常状态 */
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over){ const side=L=>{ L.forEach(o=>{ if(abOf(o)!==131) return; L.filter(x=>x!==o&&x.sta).forEach(x=>{ if(Math.random()<.3){ const t=x.sta; x.sta=''; abSay(SC2,o,`治好了 ${abNm(SC2,x)} 的${{slp:'睡眠',par:'麻痹',brn:'灼伤',psn:'中毒',tox:'剧毒',frz:'冰冻'}[t]||'异常状态'}`); } }); }); };
      side(dAlive('m').map(([pi])=>D.party[pi].me)); side(dAlive('f').map(([fi])=>D.foes[fi])); } }catch(e){ console.warn(e); } return r; }; }
/* 传说宝可梦挑战的盔甲超梦（Kris 2026-11-28）：打倒后盔甲碎掉，变回普通超梦、HP 回满，接着随机 Mega 进化成 X 或 Y，再打一次才算赢 */
{ const _fd=bFoeDown; bFoeDown=function(){ const b=B, f=b&&b.foe;
    if(f&&f.id===ARMOR_ID&&!f.__p2&&/^传说宝可梦挑战/.test(b.cfg.tag||b.cfg.title||'')){ f.__p2=1; const nm=SP[ARMOR_ID][0];
      b.log.push(`对方的 ${nm} 的盔甲碎掉了！`); fcTo(f,150,`对方的 ${SP[150][0]} 露出了原本的样子！`); f.stg={}; delete f.sta;
      b.fx=f.fx=maxhp(f); b.fh=f.fh=b.fx; b.log.push(`对方的 ${SP[150][0]} 的 HP 回满了！`); f.gm={k:'mega'}; f.__p2T=0; saveActive(); return bRender(); }   /* Mega 先不变：等变回普通超梦的特效放完、看得到原本的样子，再 Mega（Kris 2026-11-28） */
    return _fd.apply(this,arguments); }; }

setInterval(()=>{ const b=typeof B!=='undefined'?B:null, f=b&&b.foe; if(!f||!f.__p2||!f.gm||f.gm.used||b.over||b.busy||(b.beats&&b.beats.length)||b.pick||$('#modal').hidden) return;
  if(FCQ.some(q=>q.o===f)||entWait()>0||(typeof GFXEND==='number'&&performance.now()<GFXEND)){ f.__p2T=0; return; }
  if(!f.__p2T){ f.__p2T=performance.now(); return; } if(performance.now()-f.__p2T<1100) return;   /* 普通超梦站一下，再 Mega */
  try{ foeGim(); saveActive(); bRender(); }catch(e){ console.warn(e); } },150);
/* ---------- 梦魇难度：分阶段 + 每回合自动强化（Kris 2026-11-29）----------
   地区大 Boss 单挑的梦魇、以及梦魇组合里有别的形态的传说宝可梦：倒下后变成下一个形态、HP 回满再打（阶段之间招式保留，换上新形态的专属招式）。
   梦魇里的对手每回合结束都会自动强化一次（不占回合）：大 Boss 按表；组合里的其他传说宝可梦按能力，特攻高的冥想、攻击高的健美。 */
const NM_BO={宇宙力量:{def:1,spd:1},冥想:{spa:1,spd:1},健美:{atk:1,def:1},龙之舞:{atk:1,spe:1},剑舞:{atk:2}};
const NM_TY=['火','水','草','电','冰','格斗','毒','地面','飞行','超能力','虫','岩石','幽灵','龙','恶','钢','妖精'];
const NM_PH={150:[ARMOR_ID,150,10044],250:[250,250,250],249:[249,249,249],384:[384,384,10079],493:[493,493,493],646:[646,10023,10022],718:[10181,10182,10301],800:[10155,10156,10157],890:[890,10190],1024:[1024,10276,10277],
  382:[382,10077],383:[383,10078],380:[380,10062],381:[381,10063],485:[485,10311],491:[491,10312],719:[719,10075],801:[801,10317],807:[807,10319],386:[386,10001,10002,10003],647:[647,10024],648:[648,10018],
  892:[892,10191],898:[898,10193,10194],492:[492,10006],487:[487,10007],483:[483,10245],484:[484,10246],641:[641,10019],642:[642,10020],645:[645,10021],905:[905,10249],720:[720,10086],888:[888,10188],889:[889,10189]};
const NM_BOSS_BO={150:'冥想',250:'健美',384:'龙之舞',493:'剑舞',646:'冥想',718:'龙之舞',800:'冥想',890:'冥想',1024:'宇宙力量'};   /* 太乐巴戈斯：宇宙力量（Kris 2026-11-30 说冥想要改） */
Object.assign(LEG_SIGX,{10022:[553],10023:[554],10155:[713],10156:[714],10157:[722],10182:[687,614],10190:[795],10276:[906],10277:[906],10007:[467],10245:[459],10246:[460],10086:[621],10188:[781],10189:[782],10193:[824],10194:[825],10019:[846],10020:[847],10021:[848],10249:[831],10006:[465],10001:[354],10003:[354],10024:[548],10018:[547],10191:[818],10077:[618],10078:[619],10079:[620],10062:[296],10063:[295]});
function nmSetup(f,id){ const ph=(NM_PH[id]||[f.id]).slice(); f.nmPh=ph; f.nmI=0; if(ph[0]!==f.id){ f.id=ph[0]; const sg=legSig(ph[0]); if(sg.length&&f.mv) f.mv=[...sg,...f.mv.filter(m=>!sg.includes(m))].slice(0,4); } if(id===150){ f.__p2=1; }   /* 盔甲超梦：关掉原本的「盔甲碎掉→变回超梦→Mega」，改成三个阶段 */
  if(id===493){ f.nmTy=[null,1,1]; }
  if(id===250) f.nmGm=[null,{k:'tera',t:'火'},{k:'dyn'}];
  if(id===249) f.nmGm=[null,{k:'tera',t:'超能力'},{k:'dyn'}];   /* 洛奇亚：和凤王一样，普通 → 太晶（超能力）→ 巨大化（Kris 2026-12-10） */   /* 凤王：普通 → 太晶（火）→ 极巨化（Kris 2026-11-30） */
  if(id===384){ f.nmGm=[null,{k:'tera',t:'妖精'},null]; f.nmShiny=[0,1,1]; }   /* 烈空坐：普通 → 闪光 + 太晶（妖精，Kris 2026-12-02）→ 闪光 Mega */
  if(id===718) f.nmZy=1;   /* 基格尔德：10%（半血群聚变形成 50%）→ 100% → Mega */
  f.nmBo=NM_BOSS_BO[id]||(stat(f,8)>=stat(f,5)?'冥想':'健美'); if(ph.length>1) delete f.gm; return f; }
/* 地狱（Kris 2026-12-09）：也有自动强化，每两回合一次（回合结束时），强化的招式和梦魇一样 */
function hellBo(f,id){ f.nmBo=NM_BOSS_BO[id]||(stat(f,8)>=stat(f,5)?'冥想':'健美'); f.nmEvery=2; return f; }
/* 进入下一阶段：换形态、HP 回满、能力变化和异常状态清掉 */
function nmNext(f,C,mine){ const i=++f.nmI, to=f.nmPh[i], old=SP[f.id][0], n=f.nmPh.length; C.log(`对方的 ${old} 又站了起来！（第 ${i+1}/${n} 阶段）`);
  if(f.tera||f.dyn>0){ delete f.tera; f.dyn=0; if(B&&B.foe===f){ B.fDynMx=0; } }   /* 新阶段：上一阶段的太晶 / 极巨化结束 */
  { const sh=!!(f.nmShiny&&f.nmShiny[i]); if(sh!==!!f.shiny){ const w=fcWhere(f), im=w&&fcImg(w.sel), o0=im&&(im.dataset.osrc||im.getAttribute('src')); f.shiny=sh; if(to===f.id&&o0&&fxOn()){ C.log(`对方的 ${old} 闪闪发光！`); FCQ.push({st:w.st,n:w.st.log.length,sel:w.sel,old:o0,id:to,o:f,col:'#ffe680'}); } } }
  if(to!==f.id) fcTo(f,to,`对方的 ${old} ${f.nmEvo?'进化成了':'变成了'} ${SP[to][0]}！`); f.stg={}; delete f.sta; f.cnf=0; f.seed=0; f.rech=0; f._chg=0; f._semi=0; f.fl=0;   /* 新阶段：休息回合（破坏光线、棱镜镭射……）、蓄力、畏缩不带过去（Kris 2026-11-30） */
  if(f.nmTy&&f.nmTy[i]){ arcCounter(f,C,true); }   /* 阿尔宙斯：进入第 2 / 3 阶段时切换成克制对手的属性 */
  const sig=legSig(to).filter(m=>MV[m]); if(sig.length){ const cur=(B&&B.foe===f?B.fmv:f.fmv)||[]; const L=[...sig,...cur.filter(m=>!sig.includes(m))].slice(0,4); if(B&&B.foe===f){ B.fmv=L; } f.fmv=L; }
  if(f.nmGm&&f.nmGm[i]){ f.gm={...f.nmGm[i]}; f.__p2=1; f.__p2T=0; }
  return maxhp(f); }
/* 单打：最后一个阶段之前倒下，就进入下一阶段 */
{ const _fd=bFoeDown; bFoeDown=function(){ const b=B, f=b&&b.foe;
    if(f&&f.nmPh&&f.nmI<f.nmPh.length-1){ const mx=nmNext(f,SC1,false); b.fx=f.fx=mx; b.fh=f.fh=mx; b.log.push(`对方的 ${SP[f.id][0]} 的 HP 回满了！`); saveActive(); return bRender(); }
    return _fd.apply(this,arguments); }; }
/* 双打：HP 掉到 0 的那一下直接接住，换成下一阶段（各种扣血的地方都走 fh，所以用 getter / setter 接） */
function nmArm2(f){ if(!f||!f.nmPh||f.nmPh.length<2||f.__nmArm) return; f.__nmArm=1; let hp=f.fh;
  Object.defineProperty(f,'fh',{configurable:true,enumerable:true,get:()=>hp,set:v=>{ if(v<=0&&f.nmI<f.nmPh.length-1&&D&&!D.busy){   /* 回放（busy）时只是把血量摆回那一拍，不要再换阶段 */ const mx=nmNext(f,SC2,false); f.fx=mx; hp=mx; f.__nmLock=1; D.log.push(`对方的 ${SP[f.id][0]} 的 HP 回满了！`); return; } hp=v; }}); }
/* 每回合结束自动强化（不占回合） */
function nmBoost(C,f){ if(!f||!f.nmBo||C.hp(f)<=0) return; f.__nmC=(f.__nmC||0)+1; if(f.__nmC<2||(f.nmEvery&&f.__nmC%f.nmEvery)) return; { const st=f.stg||{}; if(Object.keys(NM_BO[f.nmBo]).every(k=>(st[k]||0)>=6)) return; }   /* 要提升的能力都 +6 了就不再发动（Kris 2026-12-09） */   /* 梦魇：第 2 回合起每回合；地狱：每两回合（第 2、4、6……回合结束，Kris 2026-12-09） */   /* 第一回合不自动强化，从第二回合开始（Kris 2026-12-01） */ const t=stgText(C,f,NM_BO[f.nmBo]); C.log(`对方的 ${SP[f.id][0]} 自动使出了 ${f.nmBo}！${t}`); return true; }
/* 阿尔宙斯（梦魇，Kris 2026-11-30）：第 2 阶段起按对手的宝可梦换成克制它的属性（换石板，审判跟着变）；第 3 阶段每回合自动剑舞后再看一次对手，换属性不算回合 */
function arcFoesOf(f){ if(typeof B!=='undefined'&&B&&B.foe===f) return B.mh>0?[B.me]:[]; if(typeof D!=='undefined'&&D&&D.party) return D.my.filter(i=>i>=0&&D.party[i]&&D.party[i].mh>0).map(i=>D.party[i].me); return []; }
function arcCounter(f,C,force){ const opp=arcFoesOf(f); if(!opp.length) return; const sc=t=>opp.reduce((a,o)=>a+typeMultM(t,o),0), best=Math.max(...NM_TY.map(sc)), L=NM_TY.filter(t=>sc(t)===best);
  const cur=f.tyO&&f.tyO[0]; if(!force&&L.includes(cur)) return; const t=L.includes(cur)?cur:L[Math.floor(Math.random()*L.length)], pk=Object.keys(PLATES).find(k=>PLATES[k]===t&&k.startsWith('pl_'));
  if(t===cur) return; f.tyO=[t]; if(pk) f.plate=pk; C.log(`对方的 ${SP[f.id][0]} 切换成了${t}属性！`); }
const nmMvId=n=>{ for(const k in MV){ if(+k<1000&&MV[k][0]===n) return +k; } return 0; };
/* 梦魇的自动强化放在回合一开始、双方出招之前，带招式特效（Kris 2026-11-30：自动冥想完才轮到我方） */
function nmBoostStart1(b){ return;   /* 2026-12-09：自动强化改成双方都出完招、回合结束时才发动（不在回合一开始） */ if(!b||b.over||!(b.fh>0)||!b.foe||!b.foe.nmBo) return; const id=nmMvId(b.foe.nmBo); b.curMv=id||null; b.actWho='foe'; if(nmBoost(SC1,b.foe)){ beat(false,0); if(b.foe.nmTy&&b.foe.nmI>=2){ const n0=b.log.length; arcCounter(b.foe,SC1,false); if(b.log.length>n0) beat(false,0); } } else { b.curMv=null; b.actWho=null; } b.__nmDone=1; }
function nmBoostStart2(d,f,fs){ return; if(!f||!f.nmBo||!(f.fh>0)) return; const ok=nmBoost(SC2,f); f.__nmDone=1; if(!ok) return;   /* 第一回合不强化，回合结束也不补 */ dBeat('f',fs,'f',fs); const e=d.beats&&d.beats[d.beats.length-1], id=nmMvId(f.nmBo); if(e&&id){ e.mv=id; e.cat='st'; e.tgs=[['f',fs,1]]; } if(f.nmTy&&f.nmI>=2){ const n0=d.log.length; arcCounter(f,SC2,false); if(d.log.length>n0) dBeat('f',fs,'f',fs); } }
function nmZyChk(C,f,hp,mx){ if(!f||!f.nmZy||f.nmI!==0||f.id!==10181||!(hp>0)||hp*2>mx) return false; const r=hp/mx; fcTo(f,718,`对方的 ${SP[10181][0]} 的群聚变形发动了！细胞们赶来支援，变成了 ${SP[718][0]}！`); return r; }   /* 梦魇基格尔德：第 1 阶段 10% 形态半血以下，回合结束变成 50% 形态（HP 比例不变） */
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ const b=B; if(b&&!b.over&&b.foe){ const q=nmZyChk(SC1,b.foe,b.fh,b.fx); if(q){ b.fx=b.foe.fx=maxhp(b.foe); b.fh=b.foe.fh=Math.max(1,Math.round(q*b.fx)); if(b.bd) b.bd.f=b.fh; if(b.beats) healBeat(b,'f'); } } }catch(e){ console.warn(e); } return r; }; }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over&&!B.__nmDone) nmBoost(SC1,B.foe); if(B) B.__nmDone=0; }catch(e){ console.warn(e); } return r; }; }   /* 换宝可梦、用道具的回合：回合结束时才强化 */
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) dAlive('f').forEach(([fi,fs])=>{ const f=D.foes[fi], q=nmZyChk(SC2,f,f.fh,f.fx); if(q){ f.fx=maxhp(f); f.fh=Math.max(1,Math.round(q*f.fx)); dHealBeat('f',fs); } }); }catch(e){ console.warn(e); } return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) dAlive('f').forEach(([fi])=>{ const f=D.foes[fi]; if(!f.__nmDone) nmBoost(SC2,f); }); if(D) D.foes.forEach(f=>{ if(f) f.__nmDone=0; }); }catch(e){ console.warn(e); } if(D) D.foes.forEach(f=>{ if(f) f.__nmLock=0; }); return r; }; }
{ const _dh=dHit; dHit=function(att,def){ if(def&&def.__nmLock&&D&&D.foes.includes(def)) return 0; return _dh.apply(this,arguments); }; }   /* 范围招式也打不到刚变身的 */
/* ---------- 黑暗石 / 光明石 / 基因之楔（Kris 2026-11-05）
   黑暗石：捷克罗姆、酋雷姆的专属道具；光明石：莱希拉姆、酋雷姆的专属道具；基因之楔：酋雷姆的专属道具。带上以后自己属性的攻击招式威力 ×1.2（捷克罗姆、莱希拉姆不变身）。
   获取：第一次得到捷克罗姆送黑暗石、第一次得到莱希拉姆送光明石、第一次得到酋雷姆送基因之楔。
   酋雷姆带黑暗石 / 光明石：战斗中可以合体成闇黑酋雷姆 / 焰白酋雷姆（不花回合，一场一次，变了就不能变回）。
   酋雷姆带基因之楔：战斗中可以在酋雷姆 / 闇黑酋雷姆 / 焰白酋雷姆之间自由切换，每次切换要花一回合（这回合不能出招）。
   合体后：冰封世界 → 冰冻伏特 / 极寒冷焰，鬼面 → 交错闪电 / 交错火焰（照原作；战斗结束变回来）。 ---------- */
const KYU={10022:{n:'闇黑酋雷姆',st:'sg_dstone',ty:'black'},10023:{n:'焰白酋雷姆',st:'sg_lstone',ty:'white'}}, KYUMV={10022:[[549,553],[184,559]],10023:[[549,554],[184,558]]};

});
__PART('29-forms#6',function(){

/* ---------- 究极奈克洛Ｚ（Kris 2026-11-05）：奈克洛兹玛自带，不用携带（商场不卖）；Z 招式可以和合体 / 究极爆发一起用。
   带奈克洛索尔合体器、已经是黄昏之鬃 / 拂晓之翼时，可以「究极爆发」变成究极奈克洛兹玛（花一回合，这场不能再变回） ---------- */
function zcOf(m){ return m&&m.ms&&ZC[m.ms]?m.ms:m&&m.held&&ZC[m.held]?m.held:(m&&(m.id===800||m.id===10155||m.id===10156||m.id===10157)?'zc_ultranecrozium-z':m&&m.held); }
if(ZC['zc_ultranecrozium-z']){ ZC['zc_ultranecrozium-z'].sp=[800,10155,10156,10157]; if(ITEMS['zc_ultranecrozium-z']) ITEMS['zc_ultranecrozium-z'][1]='奈克洛兹玛自带的专属 Z 纯晶，不用携带：超能力招式变成「焚天灭世炽光爆」。商场不卖'; }

});
__PART('29-forms#7',function(){
/* 第一次得到就送道具 */
function kyuGift(){ try{ S.sgGift=S.sgGift||{}; const has=id=>S.mons.some(m=>m.id===id||(typeof FUSEB==='function'&&FUSEB(m.id)===id));
  [[644,'sg_dstone'],[643,'sg_lstone'],[646,'sg_dna'],[800,'sg_nsol'],[791,'sg_sunflute'],[792,'sg_moonflute'],[479,'sg_rcat'],[386,'sg_meteor'],[898,'sg_reins']].forEach(([id,k])=>{ if(S.sgGift[k]||!has(id)) return; S.sgGift[k]=1; S.items[k]=(S.items[k]||0)+1; save(); setTimeout(()=>toast(`第一次得到${SP[id][0]}，收到了专属道具「${ITEMS[k][0]}」！`),300); }); }catch(e){} }
{ const _rs=renderShell; renderShell=function(){ kyuGift(); return _rs.apply(this,arguments); }; }
/* 战斗里的合体 */
const FUSE={646:{dna:'sg_dna',f:[10022,10023]},800:{dna:'sg_nsol',f:[10155,10156]}}, FUSEB=id=>FUSE[id]?id:+Object.keys(FUSE).find(k=>FUSE[k].f.includes(id))||0;   /* 酋雷姆、奈克洛兹玛（Kris 2026-11-05） */
const kyuMode=mon=>!mon||!mon.sig?'':mon.id===800?(mon.sig==='sg_nsol'?'dna':''):mon.id===646?(mon.sig==='sg_dna'?'dna':KYU[10022].st===mon.sig?'black':KYU[10023].st===mon.sig?'white':''):'';
function kyuApply(o,mvs,to,pp){ const from=o.id; o.id=to; const sw=(a,c)=>{ for(let i=0;i<mvs.length;i++) if(mvs[i]===a){ mvs[i]=c; if(pp) pp[i]=Math.min(pp[i],MV[c][4]); } };
  if(KYUMV[from]) KYUMV[from].forEach(([a,c])=>sw(c,a)); if(KYUMV[to]) KYUMV[to].forEach(([a,c])=>sw(a,c)); }
const kyuMsg=(nm,to,st)=>to===10157?`${nm} 的究极爆发！耀眼的光芒……变成了 ${SP[10157][0]}！`:to===800?`${nm} 分离了，变回了 ${SP[800][0]}！`:(to===10155||to===10156)?`${nm} 和${to===10155?'索尔迦雷欧':'露奈雅拉'}合体了……变成了 ${SP[to][0]}！`:to===646?`${nm} 的基因之楔分开了，变回了 ${SP[646][0]}！`:`${nm} 和${st==='sg_dna'?(to===10022?'黑暗石':'光明石')+'的力量':ITEMS[st][0]}合体了……变成了 ${SP[to][0]}！`;
function kyuBtns(mon,me,used){ const md=kyuMode(mon); if(!md) return '';
  if(md==='dna'){ const bs=FUSEB(mon.id); if(me.id===10157) return ''; const zu=typeof zUsedBy==='function'&&zUsedBy(mon), ok=(me.id===10155||me.id===10156)&&!zu; const ub=bs===800?`<button class="btn g" data-ub="1" ${ok?'':'disabled'} title="${zu?'这场已经用过 Z 招式了':ok?'究极爆发（Z 招式）：变成究极奈克洛兹玛，下一个超能力招式变成焚天灭世炽光爆；不花回合，这场不能再变回':'要先合体成黄昏之鬃或拂晓之翼'}">究极爆发</button>`:''; return ub+[bs,...FUSE[bs].f].filter(f=>f!==me.id).map(f=>`<button class="btn g" data-kyu="${f}" title="切换要花一回合（这回合不能出招）">${f===bs?'分离':f===10155?'黄昏之鬃':f===10156?'拂晓之翼':SP[f][0].slice(0,2)}</button>`).join(''); }
  const to=md==='black'?10022:10023; return `<button class="btn g" data-kyu="${to}" ${used||me.id!==646?'disabled':''} title="合体成${SP[to][0]}（不花回合，一场一次）">${SP[to][0].slice(0,2)}合体</button>`; }
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ const bt=document.getElementById('battle'), host=bt&&bt.querySelector('.garena'); if(!host) return r;
    const dbl=host.classList.contains('dbl'); let mon, me, used, slot=0;
    if(dbl){ if(!D||D.over||D.shift) return r; const c=dCur(); if(!c) return r; const p=D.party[c[0]]; mon=p.real; me=p.me; used=p.kyuU; slot=c[1]; }
    else { if(!B||B.over||B.pick||B.shift||B.busy||B.menu!=='fight') return r; mon=B.mon; me=B.me; used=B.kyuU&&B.kyuU[mon.uid]; }
    const h=kyuBtns(mon,me,used); if(!h||host.querySelector('.kyufl')) return r;
    let box=host.querySelector('.gimfl'); if(!box){ box=document.createElement('div'); box.className='gimfl'; box.innerHTML='<small>战斗设定</small>'; host.appendChild(box);
      const hud=host.querySelector(dbl?`.ginfo.dm${slot}`:'.ginfo.m'); if(hud){ const hr=host.getBoundingClientRect(), rr=hud.getBoundingClientRect(); box.style.right=Math.max(4,hr.right-rr.left+8)+'px'; box.style.bottom=Math.max(4,hr.bottom-rr.bottom)+'px'; } }
    box.querySelectorAll('button[disabled]').forEach(x=>{ if(x.textContent.trim()==='不使用') x.remove(); });   /* 有合体按钮就不用再显示「不使用」（Kris 2026-11-05） */
    box.insertAdjacentHTML('beforeend',`<span class="kyufl" style="display:contents">${h}</span>`); }catch(e){} return r; }; }
document.addEventListener('click',e=>{ const t=e.target.closest('[data-kyu]'); if(!t||t.disabled) return; const to=+t.dataset.kyu;
  const dbl=document.querySelector('#battle .garena.dbl');
  if(dbl){ const d=D, c=d&&dCur(); if(!c) return; const p=d.party[c[0]], md=kyuMode(p.real); if(!md) return;
    if(md==='dna'){ d.sel.push({slot:c[1],kyu:to}); d.menu='main'; d.pm=null; if(dCur()) return dRender(); return dTurn(); }
    if(p.kyuU||p.me.id!==646) return; p.kyuU=1; const nm=SP[p.me.id][0], old=(document.querySelector(`#battle .gsp.dm${c[1]} img`)||{}).src; kyuApply(p.me,p.mvs,to,p.pp); p.mx=maxhp(p.me); p.mh=Math.min(p.mx,p.mh); d.log.push(kyuMsg(nm,to,p.real.sig)); if(old&&fxOn()) GFXQ.push({k:'kyu',id:to,sel:`.gsp.dm${c[1]} img`,old}); return dRender(); }
  const b=B; if(!b||b.over||b.pick||b.shift||b.busy) return; const md=kyuMode(b.mon); if(!md) return;
  if(md==='dna') return bTurn('kyu:'+to);
  b.kyuU=b.kyuU||{}; if(b.kyuU[b.mon.uid]||b.me.id!==646) return; b.kyuU[b.mon.uid]=1; const nm=SP[b.me.id][0], o=document.querySelector('#bme'), old=o&&o.getAttribute('src');
  b.me={...b.me}; kyuApply(b.me,b.mvs,to,b.pp); b.mx=maxhp(b.me); b.mh=Math.min(b.mx,b.mh); b.log.push(kyuMsg(nm,to,b.mon.sig)); saveActive(); if(old&&fxOn()) GFXQ.push({k:'kyu',id:to,sel:'#bme',old}); bRender(); });
/* 基因之楔：切换花一回合 */
{ const _bt=bTurn; bTurn=function(m){ if(!(typeof m==='string'&&m.startsWith('kyu:'))) return _bt.apply(this,arguments);
  const b=B; if(b.over||b.pick||b.shift||b.busy) return; const to=+m.slice(4); if(kyuMode(b.mon)!=='dna'||b.me.id===to||b.me.id===10157||(to===10157&&b.me.id!==10155&&b.me.id!==10156)) return bRender();
  b.menu='main'; beatsOn(); b.turns=(b.turns||0)+1; const nm=SP[b.me.id][0], o=document.querySelector('#bme'), old=o&&o.getAttribute('src');
  b.me={...b.me}; kyuApply(b.me,b.mvs,to,b.pp); { const r0=b.mh/b.mx; b.mx=maxhp(b.me); b.mh=Math.max(1,Math.min(b.mx,Math.round(r0*b.mx))); } b.log.push(kyuMsg(nm,to,b.mon.sig)); if(old&&fxOn()) b.kyFx={n:b.log.length,old,id:to};
  if(b.mh>0) foeAct(); return bTurnTail(); }; }
{ const _dt=dTurn; dTurn=function(){ const d=D; if(d&&d.sel&&d.sel.some(x=>x.kyu)){ d.sel=d.sel.filter(x=>{ if(!x.kyu) return true; const p=d.party[d.my[x.slot]]; if(!p||p.mh<=0||p.me.id===x.kyu||p.me.id===10157||(x.kyu===10157&&p.me.id!==10155&&p.me.id!==10156)) return false;
      const nm=SP[p.me.id][0], o=document.querySelector(`#battle .gsp.dm${x.slot} img`), old=o&&o.getAttribute('src'); kyuApply(p.me,p.mvs,x.kyu,p.pp); p.mx=maxhp(p.me); p.mh=Math.min(p.mx,p.mh); d.log.push(kyuMsg(nm,x.kyu,p.real.sig)); if(old&&fxOn()) (d.kyFx=d.kyFx||[]).push({n:d.log.length,old,id:x.kyu,sel:`.gsp.dm${x.slot} img`}); return false; }); }
    return _dt.apply(this,arguments); }; }
/* 回放时：先显示合体前的样子，放到合体那一行再放特效 */
{ const _ss=sizeSprites; sizeSprites=function(){
  try{ const b=B, f=b&&b.kyFx, img=f&&document.querySelector('#bme');
    if(img){ const shown=b.stg?b.stg.n:b.log.length; if(shown<f.n){ if(img.getAttribute('src')!==f.old){ if(!img.dataset.osrc) img.dataset.osrc=img.getAttribute('src'); img.dataset.tr=''; img.src=f.old; } } else { b.kyFx=null; if(img.dataset.osrc&&img.getAttribute('src')!==img.dataset.osrc){ img.dataset.tr=''; img.src=img.dataset.osrc; } delete img.dataset.osrc; GFXQ.push({k:'kyu',id:f.id,col:f.col,sel:'#bme',old:f.old}); } }
    if(D&&D.kyFx&&D.kyFx.length&&document.querySelector('#battle .garena.dbl')){ D.kyFx=D.kyFx.filter(f=>{ const img=document.querySelector('#battle '+f.sel); if(!img) return true; if(D.log.length<f.n){ if(img.getAttribute('src')!==f.old){ if(!img.dataset.osrc) img.dataset.osrc=img.getAttribute('src'); img.dataset.tr=''; img.src=f.old; } return true; } if(img.dataset.osrc&&img.getAttribute('src')!==img.dataset.osrc){ img.dataset.tr=''; img.src=img.dataset.osrc; } delete img.dataset.osrc; GFXQ.push({k:'kyu',id:f.id,sel:'#battle '+f.sel,old:f.old}); return false; }); } }catch(e){}
  return _ss.apply(this,arguments); }; }
/* 合体特效：冰晶从四周聚过来 → 闪光 → 黑（蓝黄电光）/ 白（红橙火光）的光爆 */
GFX_SWAP.kyu=950; GFX_COL.kyu=['#7ad8ff','#e8fbff','#2a6ab8'];
{ const _gp=gfxPlay; gfxPlay=function(q){ const r=_gp.apply(this,arguments); if(q.k!=='kyu') return r;
  const host=document.querySelector('#battle .garena'), el=host&&host.querySelector(q.sel.replace(/^#battle /,'')); if(!host||!el) return r; const img=el.tagName==='IMG'?el:el.querySelector('img');
  const C=q.col?q.col:q.id===10190?['#2a0018','#c8143a','#ff6a8a','#ffe0e8']:q.id===10157?['#5a4a00','#ffd84a','#fff4a8','#ffffff']:q.id===10155?['#5a2a00','#ff9a1a','#ffd84a','#fff8d0']:q.id===10156?['#1a0a4a','#6a4ae8','#c8a8ff','#f0e8ff']:q.id===800?['#0a0a1a','#3a3a5a','#b8c8e8','#ffffff']:q.id===10022?['#1a2a6a','#3a7ae8','#ffe14a','#fff8c0']:q.id===10023?['#7a1a0a','#ff5a1a','#ffb84a','#fff0c8']:['#1a3a6a','#7ad8ff','#c8f0ff','#ffffff'];
  try{ img&&img.animate([{filter:'none'},{filter:`drop-shadow(0 0 10px ${C[1]}) brightness(1.3)`,offset:.4},{filter:'brightness(4) saturate(0)',offset:.5},{filter:`drop-shadow(0 0 8px ${C[2]})`,offset:.75},{filter:'none'}],1900); }catch(e){}
  const R=gfxRect(host,el);
  fxRun(host,R,R,1900,c=>{ fxGapless(c); const X=fxGrabX(c,[C[0],C[1],C[2],C[3],'#ffffff']), {tx,ty,th,tw,cw,ch}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), S=Math.max(tw,th),
      sh=Array.from({length:22},()=>({a:rn(0,6.283),d:rn(.9,1.5),s:rn(2,4)})), bolts=Array.from({length:7},()=>({a:rn(0,6.283),l:rn(.5,.9)}));
    return t=>{ const dk=Math.min(ph(t,0,250),1-ph(t,1500,1900)); c.g.globalAlpha=.25*dk; c.g.fillStyle='#000814'; c.g.fillRect(0,0,cw,ch); c.g.globalAlpha=1;
      const p=ph(t,0,900); if(t<1000) sh.forEach(o=>{ const r=S*o.d*(1-p)+S*.18, x=tx+Math.cos(o.a+p*1.5)*r, y=ty+Math.sin(o.a+p*1.5)*r*.8; c.px(x,y,o.s+1,'#2a6ab8'); c.px(x,y,o.s,'#c8f0ff'); c.px(x,y,1,'#ffffff'); });   /* 冰晶聚拢 */
      const f=ph(t,900,1200); if(f>0&&f<1){ c.once(950,t,()=>{ c.shake(); RtFxQuake(c,7,380); }); c.g.globalAlpha=1-f; c.disc(tx,ty,S*(.5+f*.6),C[3]); c.disc(tx,ty,S*(.3+f*.4),'#ffffff'); c.g.globalAlpha=1; }   /* 闪光 */
      const g=ph(t,1000,1700); if(g>0&&g<1){ c.g.globalAlpha=1-g; c.ring(tx,ty,S*(.3+g*.9),3,C[1],.8); c.ring(tx,ty,S*(.2+g*.7),1,C[2],.8);
        bolts.forEach(o=>{ const L=S*o.l*(.6+g*.6); let x=tx,y=ty; for(let i=1;i<=5;i++){ const nx=tx+Math.cos(o.a)*L*i/5+rn(-4,4), ny=ty+Math.sin(o.a)*L*i/5*.8+rn(-4,4); c.line(x,y,nx,ny,3,C[1]); c.line(x,y,nx,ny,1,C[3]); x=nx; y=ny; } }); c.g.globalAlpha=1; }
    }; });
  return r; }; }


/* ---------- 数码宝贝进化特效（Kris 2026-11-30）：身体变成白色剪影，四周升起数据码和数据光环，最亮那一下换成进化后的样子，再放出光环 ---------- */
{ const _gp=gfxPlay; gfxPlay=function(q){ const r=_gp.apply(this,arguments); if(q.k!=='dgevo') return r;
  const host=document.querySelector('#battle .garena'), el=host&&host.querySelector(q.sel.replace(/^#battle /,'')); if(!host||!el) return r; const img=el.tagName==='IMG'?el:el.querySelector('img');
  const tc=(q.col&&q.col[0])||'#7ad8ff';
  try{ img&&img.animate([{filter:'none'},{filter:'brightness(0) invert(1) drop-shadow(0 0 6px #7affc8)',offset:.18},{filter:'brightness(0) invert(1) drop-shadow(0 0 10px #3ae8ff)',offset:.6},{filter:'brightness(0) invert(1) drop-shadow(0 0 14px #ffffff)',offset:.66},{filter:`brightness(1.6) drop-shadow(0 0 10px ${tc})`,offset:.8},{filter:'none'}],2100); }catch(e){}
  const R=gfxRect(host,el);
  fxRun(host,R,R,2100,c=>{ fxGapless(c); const X=fxGrabX(c,['#0a2a3a','#1ab88a','#7affc8','#e8fff4','#ffffff']), {tx,ty,th,tw,cw,ch}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), S=Math.max(tw,th),
      cols=Array.from({length:16},(_,i)=>({x:(i/15-.5)*S*1.5+rn(-4,4),v:rn(.7,1.3),o:rn(0,1),n:5+Math.floor(rn(0,5))})),
      sp=Array.from({length:18},()=>({a:rn(0,6.283),v:rn(.8,1.4)}));
    return t=>{ const dk=Math.min(ph(t,0,300),1-ph(t,1700,2100)); c.g.globalAlpha=.42*dk; c.g.fillStyle='#020a14'; c.g.fillRect(0,0,cw,ch); c.g.globalAlpha=1;
      const a=ph(t,0,1300); if(t<1350){ cols.forEach(o=>{ const top=ty+S*.75-((a*o.v*1.6+o.o)%1)*S*1.6; for(let k=0;k<o.n;k++){ const y=top+k*7, f=1-k/o.n; c.g.globalAlpha=Math.min(1,a*3)*f*(1-ph(t,1150,1350)); c.px(tx+o.x,y,3,k?'#1ab88a':'#e8fff4'); } }); c.g.globalAlpha=1; }   /* 数据码往上流 */
      if(t>150&&t<1300){ const p=ph(t,150,1300); for(let r=0;r<3;r++){ const yy=ty+S*.55-((p+r/3)%1)*S*1.2, rw=S*.62, rh=S*.12; c.g.globalAlpha=.9*(1-ph(t,1150,1300)); for(let i=0;i<20;i++){ const an=i/20*6.283+p*9+r, x=tx+Math.cos(an)*rw, y=yy+Math.sin(an)*rh; c.px(x,y,Math.sin(an)>0?3:2,Math.sin(an)>0?'#7affc8':'#1a7ab8'); } } c.g.globalAlpha=1; }   /* 数据光环绕着身体往上转 */
      const f=ph(t,1120,1420); if(f>0&&f<1){ c.once(1200,t,()=>{ c.shake(); }); c.g.globalAlpha=1-f; c.disc(tx,ty,S*(.35+f*.9),'#e8fff4'); c.disc(tx,ty,S*(.2+f*.6),'#ffffff'); c.g.globalAlpha=1; }   /* 闪光：这时换成进化后的样子 */
      const g=ph(t,1250,2000); if(g>0&&g<1){ c.g.globalAlpha=1-g; c.ring(tx,ty,S*(.3+g*1.1),3,tc,.8); c.ring(tx,ty,S*(.22+g*.8),1.5,'#ffffff',.8);
        sp.forEach(o=>{ const rr=S*(.3+g*o.v); X.star(tx+Math.cos(o.a)*rr,ty+Math.sin(o.a)*rr*.8,g<.5?3:2,g<.4?'#ffffff':'#7affc8'); }); c.g.globalAlpha=1; }   /* 光环和星光往外散 */
    }; });
  return r; }; }

});
__PART('29-forms#8',function(){
/* HP 跟着形态变：按原来的血量比例换算 */
function tpgHp(o){ try{ if(B&&B.me===o){ const r=B.mh/B.mx; B.mx=maxhp(o); B.mh=B.mh>0?Math.max(1,Math.round(r*B.mx)):0; const p=B.party&&B.party[B.cur]; if(p&&p.me===o){ p.mx=B.mx; p.mh=B.mh; } return; }
    if(B&&B.foe===o){ const r=B.fh/B.fx; B.fx=o.fx=maxhp(o); B.fh=o.fh=B.fh>0?Math.max(1,Math.round(r*B.fx)):0; return; }
    if(B&&B.foes&&B.foes.includes(o)){ if(o.fx){ const r=o.fh/o.fx; o.fx=maxhp(o); o.fh=o.fh>0?Math.max(1,Math.round(r*o.fx)):0; } return; }
    if(D){ const p=D.party.find(p=>p.me===o); if(p){ const r=p.mh/p.mx; p.mx=maxhp(o); p.mh=p.mh>0?Math.max(1,Math.round(r*p.mx)):0; return; } if(D.foes.includes(o)&&o.fx){ const r=o.fh/o.fx; o.fx=maxhp(o); o.fh=o.fh>0?Math.max(1,Math.round(r*o.fx)):0; } } }catch(e){} }
{ const _we=wxEnter; wxEnter=function(id,mine,o){ if(o&&o.id===1024&&!(o.nmPh&&o.nmI===0&&o.nmPh[1]===10276)){   /* 梦魇第 1 阶段保持原本的样子（Kris 2026-11-30） */ const L=(B||D).log, nm=`${mine?'':'对方的 '}${SP[1024][0]}`; o.id=10276; L.push(`${nm} 的特性：太晶变形！变成了太晶形态！`);
      id=10276; tpgHp(o); }   /* 出场只变太晶形态；要太晶化后才变星晶形态（Kris 2026-11-05） */
    return _we.call(this,id,mine,o); }; }
function tpgStellar(o,mine,L){ if(!o||o.id!==10276||!o.tera) return; o.id=10277; delete o.tera; o.stellar=1; tpgHp(o);
  for(let i=L.length-1;i>=0;i--) if(/太晶化了！变成 .* 属性/.test(L[i])){ L.splice(i,1); break; }
  L.push(`${mine?'':'对方的 '}${SP[1024][0]} 太晶化了！变成了星晶形态！全部攻击招式威力 ×1.2`);
  const b=B||D; if(b&&b.wx){ b.wx=null; b.wxT=0; L.push(`${mine?'':'对方的 '}${SP[1024][0]} 的特性：归零化境！场上的天气消失了`); } }
{ const _bg=bGimmick; bGimmick=function(m){ const b=B, o=b&&b.me, was=o&&o.id; const r=_bg.apply(this,arguments); if(m==='tera'&&B&&B.me&&B.me.id===10276&&B.me.tera){ tpgStellar(B.me,true,B.log); saveActive(); bRender(); } return r; }; }
{ const _dg=dGimmick; dGimmick=function(m){ const r=_dg.apply(this,arguments); if(m==='tera'&&D){ D.party.forEach(p=>{ if(p.me.id===10276&&p.me.tera) tpgStellar(p.me,true,D.log); }); dRender(); } return r; }; }
{ const _fg=foeGim; foeGim=function(){ const r=_fg.apply(this,arguments); try{ if(B&&B.foe&&B.foe.id===10276&&B.foe.tera) tpgStellar(B.foe,false,B.log); }catch(e){} return r; }; }
{ const _dfg=dFoeGim; dFoeGim=function(f){ const r=_dfg.apply(this,arguments); try{ if(f&&f.id===10276&&f.tera) tpgStellar(f,false,D.log); }catch(e){} return r; }; }
{ const _dm=dmg; dmg=function(a,d,sh){ if(a&&a.stellar&&sh&&sh.pow>0&&!sh._stl){ const r=_dm.call(this,a,d,{...sh,_stl:1}); return r&&r.d!=null?{...r,d:Math.floor(r.d*1.2)}:r; } return _dm.apply(this,arguments); }; }


/* ---------- 会变身的神兽带了专属道具：战斗设定的「特殊形态」不能再选（Kris 2026-11-05）
   起源 / 天空 / 灵兽 / 解放 / 剑之王 / 盾之王（带道具就变身）、酋雷姆带黑暗石 / 光明石 / 基因之楔（战斗中合体）：Mega、极巨化、太晶化都不能用；
   盖欧卡 / 固拉多带宝珠：固定是原始回归 ---------- */
function sigLock(m){ if(!m||!m.sig) return null; const k=m.sig, base=(typeof SGBASE!=='undefined'&&SGBASE[m.id])||m.id;
  if(typeof SGFORM!=='undefined'&&SGFORM[k]&&SGFORM[k][base]) return {k:'',t:SP[SGFORM[k][base]][0].replace(/^.*（|）$/g,'')};
  if(m.id===800&&k==='sg_nsol') return {k:'',t:'黄昏之鬃 / 拂晓之翼'};
  if(m.id===646&&(k==='sg_dstone'||k==='sg_lstone'||k==='sg_dna')) return {k:'',t:k==='sg_dna'?'闇黑酋雷姆 / 焰白酋雷姆':`${k==='sg_dstone'?'闇黑':'焰白'}酋雷姆`};
  if((k==='ms_blue-orb'&&m.id===382)||(k==='ms_red-orb'&&m.id===383)) return {k:'mega',t:'原始回归'};
  return null; }
{ const _ms=mdBattleSet; mdBattleSet=function(m){ let h=_ms.apply(this,arguments); const L=sigLock(m); if(!L) return h; if(m.id===1024||(typeof OGT!=='undefined'&&OGT[m.id])) h=h.replace(/<label class="k" for="tt\d+">(?:太晶属性|太晶|特殊道具)<\/label><div class="v">[\s\S]*?<\/select>[\s\S]*?<\/div>/,'');
  return h.replace(/<select id="gm\d+" data-gm="\d+">[\s\S]*?<\/select><span class="gmk">[\s\S]*?<\/span>/,`<b>${L.t}</b>`); }; }


/* ---------- 太晶属性图标（Kris 2026-11-05 提供）：战斗里太晶化后，宝可梦头上顶着太晶图标；状态栏标签、详情的太晶属性也带图标。还没有图的属性就只显示文字 ---------- */
const teraIc=(t,sz,cls)=>TERAIC[t]?`<img class="${cls||'tic'}" src="data:image/png;base64,${TERAIC[t]}" alt="" title="太晶 ${t}" style="width:${sz}px;height:${sz}px;vertical-align:-3px;margin-right:2px">`:(cls==='ttic'?`<img class="ttic" alt="" style="display:none;width:${sz}px;height:${sz}px;vertical-align:-3px">`:'');
document.addEventListener('change',e=>{ const s=e.target.closest('[data-tera]'); if(!s) return; const im=s.parentElement&&s.parentElement.querySelector('.ttic'); if(!im) return; const b=TERAIC[s.value]; if(b){ im.src='data:image/png;base64,'+b; im.style.display=''; } else im.style.display='none'; });
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ const host=document.querySelector('#battle .garena'); if(!host) return r;
    const put=(sel,t)=>{ const g=host.querySelector(sel); if(!g) return; let ic=g.querySelector('.teraic'); if(!t||!TERAIC[t]){ if(ic) ic.remove(); return; }
      if(!ic){ ic=document.createElement('img'); ic.className='teraic'; ic.alt=''; g.appendChild(ic); } const src='data:image/png;base64,'+TERAIC[t]; if(ic.getAttribute('src')!==src) ic.src=src;
      ic.style.top=''; const hr=host.getBoundingClientRect(), r=ic.getBoundingClientRect(); if(r.width&&r.top<hr.top+4) ic.style.top=(parseFloat(getComputedStyle(ic).top)+hr.top+4-r.top)+'px'; };   /* 宝可梦太高（顶到画面上缘）时图标往下移，不要被切掉 */
    if(host.classList.contains('dbl')){ if(D){ D.my.forEach((pi,sl)=>{ const p=D.party[pi]; put(`.gsp.dm${sl}`,p&&p.mh>0&&!ogIsT(p.me)&&(p.me.tera||(p.me.stellar&&'星晶'))); }); D.fo.forEach((fi,sl)=>{ const f=D.foes[fi]; put(`.gsp.df${sl}`,f&&f.fh>0&&!ogIsT(f)&&(f.tera||(f.stellar&&'星晶'))); }); } }
    else if(B){ put('.gsp.me',B.me&&B.mh>0&&!ogIsT(B.me)&&(B.me.tera||(B.me.stellar&&'星晶'))); put('.gsp.foe',B.foe&&B.fh>0&&!ogIsT(B.foe)&&(B.foe.tera||(B.foe.stellar&&'星晶'))); } }catch(e){} return r; }; }


/* ---------- 太乐巴戈斯：默认太晶化（星晶），战斗中可以自由切换成任何太晶属性（18 种 + 星晶），一回合只能切换一次，不花回合（Kris 2026-11-05） ---------- */
const TPG_T=[...TYPES,'星晶'];
function tpgSet(o,t,L,nm){ if(t==='星晶'){ delete o.tera; o.stellar=1; L.push(`${nm} 的太晶属性变成了 星晶！全部攻击招式威力 ×1.2`); } else { o.tera=t; o.stellar=0; L.push(`${nm} 的太晶属性变成了 ${t}！${t} 系技能威力 ×2`); } }
{ const _sl=sigLock; sigLock=function(m){ if(m&&m.id===1024) return {k:'tera',t:'太晶化'}; return _sl.apply(this,arguments); }; }
/* 厄诡椪戴面具：战斗特殊形态固定是「x 面具 · 太晶」（属性跟着面具：水井→水、火灶→火、础石→岩石），不能 Mega / 极巨化（Kris 2026-12-19） */
{ const _sl=sigLock; sigLock=function(m){ if(m&&m.sig&&typeof MASKS!=='undefined'&&MASKS[m.sig]&&typeof OGT!=='undefined'){ const g=OGT[MASKS[m.sig]]; if(g) return gimOK('tera')?{k:'tera',t:ogFormNm(g[0])}:{k:'',t:`${ogFormNm(g[0])} · 还没开放`}; } return _sl.apply(this,arguments); }; }
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ const host=document.querySelector('#battle .garena'); if(!host||host.querySelector('.tpgfl')) return r;
    const dbl=host.classList.contains('dbl'); let o, done, slot=0;
    if(dbl){ if(!D||D.over||D.shift) return r; const c=dCur(); if(!c) return r; const p=D.party[c[0]]; o=p.me; done=p.tpgT===D.turns; slot=c[1]; }
    else { if(!B||B.over||B.pick||B.shift||B.busy||B.menu!=='fight') return r; o=B.me; done=B.tpgT===(B.turns||0); }
    if(!o||o.id!==10277) return r;
    let box=host.querySelector('.gimfl'); if(!box){ box=document.createElement('div'); box.className='gimfl'; box.innerHTML='<small>战斗设定</small>'; host.appendChild(box);
      const hud=host.querySelector(dbl?`.ginfo.dm${slot}`:'.ginfo.m'); if(hud){ const hr=host.getBoundingClientRect(), rr=hud.getBoundingClientRect(); box.style.right=Math.max(4,hr.right-rr.left+8)+'px'; box.style.bottom=Math.max(4,hr.bottom-rr.bottom)+'px'; } }
    box.querySelectorAll('button[disabled]').forEach(x=>{ if(x.textContent.trim()==='不使用') x.remove(); });
    const cur=o.tera||'星晶';
    box.insertAdjacentHTML('beforeend',`<span class="tpgfl" style="display:contents"><button class="btn g" data-tpgopen="1" ${done?'disabled title="这回合已经切换过了"':'title="切换太晶属性（不花回合，一回合一次）"'}>${teraIc(cur,16)}太晶切换</button></span>`); }catch(e){} return r; }; }
document.addEventListener('click',e=>{ const op=e.target.closest('[data-tpgopen]'); const pk=e.target.closest('[data-tpg]'); const host=document.querySelector('#battle .garena');
  if(op&&host){ let pop=host.querySelector('.tpgpop'); if(pop){ pop.remove(); return; } const dbl=host.classList.contains('dbl'); const o=dbl?(D&&dCur()&&D.party[dCur()[0]].me):(B&&B.me); if(!o) return; const cur=o.tera||'星晶';
    pop=document.createElement('div'); pop.className='tpgpop'; pop.setAttribute('role','dialog'); pop.setAttribute('aria-label','选择太晶属性');
    pop.innerHTML=`<div class="tpgh"><b>切换太晶属性</b><button class="btn alt" data-tpgx="1" aria-label="关闭">×</button></div><div class="tpgg">${TPG_T.map(t=>`<button class="tpgb ${t===cur?'on':''}" data-tpg="${t}" ${t===cur?'disabled':''}>${teraIc(t,28)}<span>${t}</span></button>`).join('')}</div>`;
    host.appendChild(pop); return; }
  if(e.target.closest('[data-tpgx]')){ const p=document.querySelector('.tpgpop'); if(p) p.remove(); return; }
  if(pk&&host){ const t=pk.dataset.tpg, dbl=host.classList.contains('dbl'); const pop=host.querySelector('.tpgpop'); if(pop) pop.remove();
    if(dbl){ const d=D, c=d&&dCur(); if(!c) return; const p=d.party[c[0]]; if(p.me.id!==10277||p.tpgT===d.turns) return; p.tpgT=d.turns; tpgSet(p.me,t,d.log,SP[1024][0]); return dRender(); }
    const b=B; if(!b||b.me.id!==10277||b.tpgT===(b.turns||0)) return; b.tpgT=b.turns||0; tpgSet(b.me,t,b.log,SP[1024][0]); saveActive(); return bRender(); } });


/* ---------- 奈克洛兹玛：Z 招式 = 究极爆发（Kris 2026-11-05）：不再单独显示「Z 招式」按钮；按「究极爆发」就变成究极奈克洛兹玛并开启 Z 招式（不花回合，一场一次） ---------- */
function zUsedBy(mon){ const dbl=document.querySelector('#battle .garena.dbl'); return dbl?!!(D&&D.gu&&D.gu[mon.uid]==='z'):!!(B&&B.gu&&B.gu[mon.uid]==='z'); }
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ const host=document.querySelector('#battle .garena'); if(!host) return r; const dbl=host.classList.contains('dbl');
    const mon=dbl?(D&&dCur()&&D.party[dCur()[0]].real):(B&&B.mon); if(mon&&FUSEB(mon.id)===800) host.querySelectorAll('.gimfl [data-m="z"], .gimfl [data-d="z"]').forEach(x=>x.remove()); if(mon&&FUSEB(mon.id)===800) host.querySelectorAll('.gimfl').forEach(bx=>{ if(!bx.querySelector('button')) bx.remove(); }); }catch(e){} return r; }; }
document.addEventListener('click',e=>{ const t=e.target.closest('[data-ub]'); if(!t||t.disabled) return; const dbl=document.querySelector('#battle .garena.dbl');
  if(dbl){ const d=D, c=d&&dCur(); if(!c) return; const p=d.party[c[0]]; if(p.me.id!==10155&&p.me.id!==10156) return; if(d.gu[p.real.uid]==='z') return;
    const nm=SP[p.me.id][0], o=document.querySelector(`#battle .gsp.dm${c[1]} img`), old=o&&o.getAttribute('src'); kyuApply(p.me,p.mvs,10157,p.pp); p.mx=maxhp(p.me); p.mh=Math.min(p.mx,p.mh); p.zOn=true;
    d.log.push(kyuMsg(nm,10157)); d.log.push(`${SP[10157][0]} 全身充满了 Z 力量！下一个超能力招式会变成焚天灭世炽光爆`); if(old&&fxOn()) GFXQ.push({k:'kyu',id:10157,sel:`.gsp.dm${c[1]} img`,old}); return dRender(); }
  const b=B; if(!b||b.over||b.pick||b.shift||b.busy) return; if(b.me.id!==10155&&b.me.id!==10156) return; if(b.gu[b.mon.uid]==='z') return;
  const nm=SP[b.me.id][0], o=document.querySelector('#bme'), old=o&&o.getAttribute('src'); b.me={...b.me}; kyuApply(b.me,b.mvs,10157,b.pp); { const r0=b.mh/b.mx; b.mx=maxhp(b.me); b.mh=Math.max(1,Math.min(b.mx,Math.round(r0*b.mx))); } b.zOn=true; b.menu='fight';
  b.log.push(kyuMsg(nm,10157)); b.log.push(`${SP[10157][0]} 全身充满了 Z 力量！下一个超能力招式会变成焚天灭世炽光爆`); saveActive(); if(old&&fxOn()) GFXQ.push({k:'kyu',id:10157,sel:'#bme',old}); bRender(); });


{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ const host=document.querySelector('#battle .garena'); if(!host) return r; const dbl=host.classList.contains('dbl');
    const o=dbl?(D&&dCur()&&D.party[dCur()[0]].me):(B&&B.me); if(o&&o.id===10276) host.querySelectorAll('.gimfl [data-m="tera"], .gimfl [data-d="tera"]').forEach(x=>{ x.innerHTML=`${teraIc('星晶',16)}太晶：星晶`; x.title='太晶化：变成星晶形态（之后每回合可以切换一次太晶属性）'; }); }catch(e){} return r; }; }   /* 太乐巴戈斯的太晶化按钮显示星晶 */

});
__PART('29-forms#9',function(){
const etmMsg=nm=>`${nm} 释放出无尽的极巨能量……无极巨化了！`;
{ const _bg=bGimmick; bGimmick=function(m){ const b=B; if(m==='dyn'&&b&&b.mon&&b.mon.id===890){ if(b.over||b.pick||b.shift||b.gu[b.mon.uid]||!gimOK('dyn')||!(S.items.dynaband>0)||b.me.id!==890) return; b.menu='fight';
      const o=document.querySelector('#bme'), old=o&&o.getAttribute('src'); b.gu[b.mon.uid]='dyn'; b.zOn=false; b.me={...b.me,id:10190}; const r0=b.mh/b.mx; b.mx=maxhp(b.me); b.mh=Math.max(1,Math.round(r0*b.mx));
      b.log.push(etmMsg(SP[890][0])); saveActive(); if(old&&fxOn()) GFXQ.push({k:'kyu',id:10190,sel:'#bme',old}); return bRender(); }
    return _bg.apply(this,arguments); }; }
{ const _dg=dGimmick; dGimmick=function(m){ const d=D, c=d&&dCur(), p=c&&d.party[c[0]]; if(m==='dyn'&&p&&p.real.id===890){ if(d.over||d.shift||d.gu[p.real.uid]||!gimOK('dyn')||!(S.items.dynaband>0)||p.me.id!==890) return; d.menu='fight';
      const o=document.querySelector(`#battle .gsp.dm${c[1]} img`), old=o&&o.getAttribute('src'); d.gu[p.real.uid]='dyn'; p.zOn=false; p.me={...p.me,id:10190}; const r0=p.mh/p.mx; p.mx=maxhp(p.me); p.mh=Math.max(1,Math.round(r0*p.mx));
      d.log.push(etmMsg(SP[890][0])); if(old&&fxOn()) GFXQ.push({k:'kyu',id:10190,sel:`.gsp.dm${c[1]} img`,old}); return dRender(); }
    return _dg.apply(this,arguments); }; }
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ const host=document.querySelector('#battle .garena'); if(!host) return r; const dbl=host.classList.contains('dbl');
    const mon=dbl?(D&&dCur()&&D.party[dCur()[0]].real):(B&&B.mon); if(mon&&mon.id===890) host.querySelectorAll('.gimfl [data-m="dyn"], .gimfl [data-d="dyn"]').forEach(x=>{ x.textContent='无极巨化'; x.title='无极巨化：变成无极巨化形态，一直维持到战斗结束'; }); else if(mon&&GMX[mon.id]) host.querySelectorAll('.gimfl [data-m="dyn"], .gimfl [data-d="dyn"]').forEach(x=>{ if(x.textContent.trim()==='极巨') x.textContent='超极巨'; }); }catch(e){} return r; }; }

/* ---------- 特殊形态固定的（带会变身的专属道具 / 原始回归 / 太乐巴戈斯 / 羁绊变身）也不能用 Z 招式（Kris 2026-11-05）：
   携带道具里不列 Z 纯晶，已经带着的自动取下；战斗中不给 Z。奈克洛索尔自带的究极奈克洛Ｚ（＝究极爆发）照旧 ---------- */
const fixLock=m=>!!(m&&((typeof sigLock==='function'&&sigLock(m))||(typeof bbIs==='function'&&bbIs(m))));
const NECZ=[800,10155,10156,10157];
{ const _ho=heldOpts; heldOpts=function(m){ const r=_ho.apply(this,arguments); return fixLock(m)?r.filter(k=>!k.startsWith('zc_')):r; }; }
{ const _zc=zcOf; zcOf=function(m){ if(fixLock(m)){ if(NECZ.includes(m.id)) return 'zc_ultranecrozium-z'; return m.held&&ZC[m.held]?null:m.held; } return _zc.apply(this,arguments); }; }
{ const _ms=mdBattleSet; mdBattleSet=function(m){ msFix(); if(fixLock(m)&&m.ms&&String(m.ms).startsWith('zc_')){ equipMS(m,null); save(); } return _ms.apply(this,arguments); }; }
/* ---------- 「Z纯晶 / 超级石」单独一格（Kris 2026-11-05）：和携带道具分开（m.ms），两种只能带一个；战斗里 Mega 和 Z 招式一场只能用一个。
   以前带在「携带道具」里的超级石 / Z 纯晶自动搬过来 ---------- */
const isMS=k=>!!(k&&(STONES[k]||ZC[k]));
function msOpts(m){ return Object.keys(ITEMS).filter(k=>(k.startsWith('ms_')&&STONES[k]&&STONES[k].sp===m.id)||(k.startsWith('zc_')&&ZC[k]&&(!ZC[k].sp||ZC[k].sp.includes(m.id))&&!fixLock(m))).filter(k=>(S.items[k]||0)>0||m.ms===k); }
function equipMS(m,k){ if(m.ms){ S.items[m.ms]=(S.items[m.ms]||0)+1; delete m.ms; } if(k){ S.items[k]=Math.max(0,(S.items[k]||0)-1); m.ms=k; } save(); }
function msFix(){ try{ (S.mons||[]).forEach(m=>{ if(isMS(m.held)){ const k=m.held; delete m.held; if(!m.ms) m.ms=k; else S.items[k]=(S.items[k]||0)+1; } }); }catch(e){} }
{ const _ho=heldOpts; heldOpts=function(m){ return _ho.apply(this,arguments).filter(k=>!isMS(k)); }; }
{ const _eq=equip; equip=function(m,k){ if(isMS(k)) return equipMS(m,k); return _eq.apply(this,arguments); }; }
{ const _sb=startBattle; startBattle=function(){ msFix(); return _sb.apply(this,arguments); }; }
{ const _sd=startDouble; startDouble=function(){ msFix(); return _sd.apply(this,arguments); }; }
setTimeout(msFix,1200);
document.addEventListener('change',e=>{ const s=e.target.closest('[data-msel]'); if(!s) return; const m=mon(+s.dataset.msel); if(!m) return; equipMS(m,s.value||null); toast(m.ms?`${SP[m.id][0]} 携带了 ${ITEMS[m.ms][0]}`:'已取下'); showMon(m.uid); });
/* ---------- 「携带道具」跟着特殊形态变（Kris 2026-11-05）：Mega → 超级石、Z 招式 → Z 纯晶、太晶化 → 太晶（选太晶属性）、
   极巨化 / 不使用 → 普通携带道具（不含超级石、Z 纯晶）。2026-12-09 起 Mega / Z / 太晶化的放在「特殊道具」一行，也能同时带普通携带道具。特殊形态固定的（专属道具变身、羁绊变身）照常带普通道具 ---------- */
const slotMode=m=>fixLock(m)?'held':(()=>{ const g=gimSel(m); return g==='mega'||g==='z'||g==='tera'?g:'held'; })();
/* 2026-12-09：Mega / Z 招式 / 太晶化也能同时带普通携带道具——超级石 / Z 纯晶 / 太晶属性放在「特殊道具」这一行，下面照常有「携带道具」 */
const heldRow=(m,ho)=>`<label class="k" for="hd${m.uid}">携带道具</label><div class="v"><select id="hd${m.uid}" data-held="${m.uid}"><option value="">（没有）</option>${(ho||heldOpts(m)).map(k=>`<option value="${k}" ${m.held===k?'selected':''}>${ITEMS[k][0]}</option>`).join('')}</select>${m.held?iImg(m.held,22):''}</div>`;
function slotHtml(m,g,ho){ const md=slotMode(m); return md==='held'?heldRow(m,ho):slotSpHtml(m,md)+heldRow(m,ho); }
function slotSpHtml(m,md){
  if(md==='tera'){ const t=m.tera||SP[m.id][2]; return `<label class="k" for="tt${m.uid}">特殊道具</label><div class="v"><select id="tt${m.uid}" data-tera="${m.uid}">${TYPES.map(x=>`<option ${x===t?'selected':''}>${x}</option>`).join('')}</select>${teraIc(t,22,'ttic')}</div>`; }
  if(md==='mega'||md==='z'){ const L=msOpts(m).filter(k=>md==='mega'?k.startsWith('ms_'):k.startsWith('zc_')), nm=md==='mega'?'超级石':'Z纯晶';
    return `<label class="k" for="zs${m.uid}">特殊道具</label><div class="v"><select id="zs${m.uid}" data-msel="${m.uid}"><option value="">（没有${nm}）</option>${L.map(k=>`<option value="${k}" ${m.ms===k?'selected':''}>${ITEMS[k][0]}</option>`).join('')}</select>${m.ms?iImg(m.ms,22):''}${L.length?'':`<span class="muted">还没有${nm}</span>`}</div>`; }
  return ''; }
/* 按特殊形态整理：不该带的放回背包 */
function slotFix(m){ const back=k=>{ if(k) S.items[k]=(S.items[k]||0)+1; };
  const md=slotMode(m);
  if(m.ms&&!(md==='mega'&&STONES[m.ms]||md==='z'&&ZC[m.ms])){ back(m.ms); delete m.ms; } }
/* 旧存档只整理一次：超级石 / Z 纯晶原来带在携带道具里、特殊形态是「不使用」的，自动改成 Mega / Z 招式。之后玩家选「不使用」就照选的来 */
{ const _mf=msFix; msFix=function(){ _mf.apply(this,arguments); try{ if(!S.slotMig){ (S.mons||[]).forEach(m=>{ if(!fixLock(m)&&!m.gimmick&&m.ms){ if(ZC[m.ms]) m.gimmick='z'; else if(STONES[m.ms]&&MEGA[m.id]) m.gimmick='mega'; } }); S.slotMig=1; save(); } (S.mons||[]).forEach(slotFix); }catch(e){} }; }
{ const _em=equipMS; equipMS=function(m,k){ if(k&&!fixLock(m)) m.gimmick=ZC[k]?'z':'mega'; const r=_em.apply(this,arguments); slotFix(m); save(); return r; }; }
{ const _zu=zUsable; zUsable=function(b){ if(!b||!b.mon) return false; if(!NECZ.includes(b.mon.id)&&gimSel(b.mon)!=='z') return false; return _zu.apply(this,arguments); }; }
/* 战斗设定「特殊形态」右边：换成对应的关键道具图（超级手环 / Z 手环 / 极巨腕带 / 太晶珠），还没有的变灰（Kris 2026-11-05） */
function gimKeyIc(g){ const k={mega:'megaring',z:'zring',dyn:'dynaband',tera:'teraorb'}[g]; if(!k||!ITEMS[k]) return ''; const own=(S.items[k]||0)>0;
  return `<span title="${own?'':'还没有'}${ITEMS[k][0]}" style="display:inline-flex;${own?'':'opacity:.35;filter:grayscale(1)'}">${iImg(k,26)}</span>`; }
/* 有了净空石板，阿尔宙斯没设石板就默认净空石板（Kris 2026-11-05） */
function arcDef(){ try{ if(!plOwned('pl_blank')) return; (S.mons||[]).forEach(m=>{ if(m.id===493&&!(m.plate&&PLATES[m.plate]&&plOwned(m.plate))) m.plate='pl_blank'; }); }catch(e){} }
{ const _mf=msFix; msFix=function(){ const r=_mf.apply(this,arguments); arcDef(); return r; }; }
{ const _sm=showMon; showMon=function(){ arcDef(); return _sm.apply(this,arguments); }; }
/* ---------- 世界 Boss 阿尔宙斯（Kris 2026-11-05）：可以用全部石板，每回合出招前随机换一块（不花回合）；打败后抓到的阿尔宙斯不带石板 ---------- */
{ const _bf=bossFight; bossFight=function(i){ const bb=S.bosses&&S.bosses[i]; const r=_bf.apply(this,arguments); try{ if(B&&bb&&bb.id===493&&B.foe&&B.foe.id===493){ B.arcBoss=1; const k=PL_ORDER[Math.floor(Math.random()*PL_ORDER.length)]; B.foe={...B.foe,plate:k}; B.log.push(`Boss 阿尔宙斯可以使用全部石板！一开始用的是${ITEMS[k][0]}`); bRender(); } }catch(e){} return r; }; }
{ const _fa=foeAct; foeAct=function(){ const b=B; try{ if(b&&b.arcBoss&&b.foe&&b.foe.id===493&&b.fh>0&&!b.over){ const cur=b.foe.plate, L=PL_ORDER.filter(k=>k!==cur), k=L[Math.floor(Math.random()*L.length)], o=document.querySelector('#bfoe'), old=o&&o.getAttribute('src'), t0=arcT(b.foe);
      b.foe={...b.foe,plate:k}; b.log.push(`对方的阿尔宙斯换上了${ITEMS[k][0]}，${PLATES[k]==='legend'?'全身充满了传说石板的力量！':'变成了 '+PLATES[k]+' 属性！'}`);
      if(old&&fxOn()&&arcT(b.foe)!==t0){ const t=arcT(b.foe)||'一般', c=TYC[t]||'#ccc'; b.afFx={n:b.log.length,old,col:['#1a1a1a',c,c,'#ffffff']}; } } }catch(e){} return _fa.apply(this,arguments); }; }
/* 回放时：对方阿尔宙斯先保持换石板前的样子，播到那一行再放特效 */
{ const _ss=sizeSprites; sizeSprites=function(){ try{ const b=B, f=b&&b.afFx, img=f&&document.querySelector('#bfoe');
    if(img){ const shown=b.stg?b.stg.n:b.log.length; if(shown<f.n){ if(img.getAttribute('src')!==f.old){ if(!img.dataset.osrc) img.dataset.osrc=img.getAttribute('src'); img.dataset.tr=''; img.src=f.old; } } else { b.afFx=null; if(img.dataset.osrc&&img.getAttribute('src')!==img.dataset.osrc){ img.dataset.tr=''; img.src=img.dataset.osrc; } delete img.dataset.osrc; GFXQ.push({k:'kyu',id:493,col:f.col,sel:'#bfoe',old:f.old}); } } }catch(e){}
  return _ss.apply(this,arguments); }; }

});
__PART('29-forms#10',function(){
ENN.SP[10301]='Mega Zygarde'; ENN.IT.ms_zygardite='Zygardite';
function tyN(t){ return (window.__LANGEN&&ENN.TY[t])||t; }
const LANG=(()=>{ try{ return localStorage.getItem('ose.ranch.lang')==='en'?'en':'zh'; }catch(e){ return 'zh'; } })();
if(LANG==='en'){ try{
  window.__LANGEN=1; document.documentElement.lang='en';
  Object.keys(ENN.SP).forEach(k=>{ if(SP[k]) SP[k][0]=ENN.SP[k]; });
  Object.keys(ENN.MV).forEach(k=>{ if(MV[k]) MV[k][0]=ENN.MV[k]; });
  Object.keys(ENN.AB).forEach(k=>{ if(ABN[k]) ABN[k][0]=ENN.AB[k]; });
  Object.keys(ENN.IT).forEach(k=>{ if(ITEMS[k]) ITEMS[k][0]=ENN.IT[k]; });
  NATS.forEach((n,i)=>{ if(ENN.NAT[i]) n[0]=ENN.NAT[i]; });
  Object.keys(STN).forEach(k=>{ STN[k]=ENN.ST[STN[k]]||STN[k]; }); { const SH={'HP':'HP','攻击':'Atk','防御':'Def','特攻':'SpA','特防':'SpD','速度':'Spe'}; B6N.forEach((v,i)=>{ B6N[i]=SH[v]||v; }); }
  /* 属性名：画面上单独显示属性的地方（属性标签、太晶选单等）换成英文；选单没写 value 的，先把原本的中文记成 value，存档照旧 */
  const TYS=Object.keys(ENN.TY).sort((a,b)=>b.length-a.length).join('|'), RE=new RegExp('^(\\s*)('+TYS+')((?:\\s*[/·、]\\s*(?:'+TYS+'))*)(系|属性)?(\\s*)$');
  const fix=n=>{ const t=n.nodeValue; if(!t||t.length>24) return; const m=t.match(RE); if(!m) return; const par=n.parentNode; if(par&&par.tagName==='OPTION'&&!par.hasAttribute('value')) par.setAttribute('value',par.textContent);
    n.nodeValue=m[1]+(m[2]+m[3]).replace(new RegExp(TYS,'g'),x=>ENN.TY[x])+m[5]; };
  const walk=root=>{ if(root.nodeType===3) return fix(root); const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())) fix(n); };
  const ob=new MutationObserver(ms=>{ ms.forEach(m=>{ if(m.type==='characterData') fix(m.target); else m.addedNodes.forEach(walk); }); });
  const start=()=>{ walk(document.body); ob.observe(document.body,{childList:true,subtree:true,characterData:true}); };
  if(document.body) start(); else document.addEventListener('DOMContentLoaded',start);
  setTimeout(()=>{ try{ renderShell(); render(); }catch(e){} },0);
}catch(e){ console.error(e); } }
/* 切换语言：在右上角「菜单」里（p15，Kris 2026-11-19） */

/* ---------- 神兽专属招式的特效固定 3.5 秒（Kris 2026-10-29）：蓄力、结尾按同一个倍数放慢（或略收），命中那一下慢放停留约 0.3 秒。
   做法：播特效时把时间轴重新映射（特效里用 setTimeout 安排的击飞、震动也跟着换算），FXDUR 的命中 / 总长同步改，战斗里扣血、闪烁会对齐 ---------- */
const LEGSIG=new Set(Object.keys(SIG).filter(k=>SIG[k].some(i=>SP[i]&&SP[i][10]>=2)).map(Number));
let FX_ST=null;
const fxStMap=cfg=>{ const {H,a,hold,hs}=cfg, T1=H*a, T2=T1+hold, H2=H+hold*hs; return {map:T=>T<=T1?T/a:T<=T2?H+(T-T1)*hs:H2+(T-T2)/a, inv:d=>d<=H?d*a:d<=H2?T1+(d-H)/hs:T2+(d-H2)*a}; };
{ const _fxRun=fxRun; fxRun=function(host,from,to,total,setup){ const cfg=FX_ST; if(!cfg) return _fxRun(host,from,to,total,setup); FX_ST=null; const {map,inv}=fxStMap(cfg);
    return _fxRun(host,from,to,Math.round(inv(total)),c=>{ const st=window.setTimeout; window.setTimeout=(f,d,...r)=>st(f,inv(d||0),...r); let draw; try{ draw=setup(c); } finally{ window.setTimeout=st; } return T=>draw(map(T)); }); }; }
LEGSIG.forEach(id=>{ const f=FXF[id], d=FXDUR[id]; if(!f||!d||f._st) return; const hold=320, hs=.3, cfg={H:d.hit,a:(3500-hold)/Math.max(1,d.total-hold*hs),hold,hs}, {inv}=fxStMap(cfg);   /* 全部固定 3.5 秒（Kris 2026-10-29）：按原长度算出放慢倍数 */
  const g=(h,fr,to)=>{ FX_ST=cfg; try{ return f(h,fr,to); } finally{ FX_ST=null; } }; g._st=1; FXF[id]=g;
  FXDUR[id]={...d,hit:Math.round(d.hit*cfg.a+40),total:Math.round(inv(d.total))}; if(d.reach) FXDUR[id].reach=Math.round(d.reach*cfg.a); if(d.pre) FXDUR[id].pre=d.pre.map(x=>Math.round(inv(x))); });


/* ===== 经典招式尾段复用桥 · 直接调用原游戏已有的收尾特效与像素素材 =====
 * 仅提供给后加的 596 个通用招式及第二阶段的 50 个招式；原作者的 251 个 FXF 完全不变。
 * 同一招式的一次 canvas 播放只初始化一次粒子；按各招式的命中帧重新映射尾段时间轴。
 * 不新建 Canvas、不产生烟雾、不改战斗的伤害时刻或原有接触位移。
 */
const FX_LEGACY_ENDING_CACHE=new WeakMap();
const FX_LEGACY_PULSE_TYPES=new Set(['水','恶','格斗','草','超能力','一般','火','电','毒']);
const FX_LEGACY_USED=new Set();
function fxReuseLegacyEnding(c,id,t,hit,total,centerX,centerY){
  const type=MV[id]&&MV[id][1]; if(!type||t<hit+55||t>=total)return;
  let E=FX_LEGACY_ENDING_CACHE.get(c);
  if(!E){
    const origin=Object.create(c), px=centerX===undefined?c.tx:centerX, py=centerY===undefined?c.ty:centerY;
    origin.tx=px;origin.ty=py;
    origin.tw=Math.max(25,c.tw||35); origin.th=Math.max(28,c.th||38);
    origin.g=c.g;
    // 采用原作者的像素菱晶画法，供 finIce / finSteel / finDark 使用。
    const gem=(x,y,rx,ry,ang,P)=>{rx=Math.max(1,rx);ry=Math.max(1,ry);const cs=Math.cos(ang),sn=Math.sin(ang),m=Math.ceil(Math.max(rx,ry));
      for(let yy=-m;yy<=m;yy++)for(let xx=-m;xx<=m;xx++){
        const u=xx*cs+yy*sn,v=-xx*sn+yy*cs,d=Math.abs(u)/rx+Math.abs(v)/ry;
        if(d>1)continue;
        origin.rect(Math.round(x)+xx,Math.round(y)+yy,1,1,d>.72?P[0]:(v<0?(u>0?P[3]:P[2]):P[1]));
      }
    };
    const X={c:origin,tx:px,ty:py,tw:origin.tw,th:origin.th,rn:origin.rnd,
      ph:(q,a,b)=>Math.max(0,Math.min(1,(q-a)/(b-a))),star:(...args)=>origin.star(...args),gem};
    let draw, start=950, end=2100, source='pulse';
    if(FX_LEGACY_PULSE_TYPES.has(type)){
      // 原项目“波动 / 弹 / 球类招式的属性结尾”：水花、火苗、电弧等完整原作收尾。
      draw=fxPulseEnd(origin,type);
    }else{
      const ready={
        冰:()=>finIce(X), 钢:()=>finSteelX(X), 虫:()=>finBug(X),
        岩石:()=>q=>{
          fxGroundRing(X,q,1230,690,['#30291e','#75614a','#c29d65','#e9d1a4','#fff3d4']);
          if(q<1230||q>2080)return; const k=(q-1230)/80;
          for(let j=0;j<9;j++){const a=j*2.399,k2=k*.9, ox=Math.cos(a)*(4+k2*3),oy=Math.sin(a)*(2+k2*2);
            fxGrabRock(origin,px+ox,py+oy+k2*k2*.18,3+j%3,a+q/900);}
        },
        地面:()=>q=>{
          fxGroundRing(X,q,1230,730,['#382819','#87603a','#b58c55','#ead1a0','#fff4db']);
          if(q>1230&&q<1930)fxPillars(X,q,1230,1930,5,['#49341e','#80623b','#bd9964','#ecd6a7','#fff3d8']);
        },
        龙:()=>q=>{
          const k=(q-1230)/800; if(k<0||k>1)return;
          for(let j=0;j<3;j++)fxDRing(origin,px,py,5+(j+1)*11*k,origin.ux,origin.uy,origin.nx,origin.ny,2,j%2?'#6a5aff':'#c8c0ff',1-k);
          fxTwist(origin,px,py+origin.th*.35,Math.round(8+(1-k)*17),q,(1-k)*.75);
        },
        幽灵:()=>q=>{
          const k=(q-1230)/820;if(k<0||k>1)return;
          for(let j=0;j<3;j++)fxTwist(origin,px+Math.cos(j*2.094)*origin.tw*.2,py+origin.th*.2,Math.round(12+(1-k)*14),q+j*100,(1-k)*.7);
          if(k<.72)for(let j=0;j<3;j++)origin.ring(px,py,8+(j+k*3)*9,1,j%2?'#c09add':'#674096',.7);
        },
        飞行:()=>q=>{
          const k=(q-1230)/830;if(k<0||k>1)return;
          for(let j=0;j<3;j++)fxAeroRing(origin,px,py,origin.ux,origin.uy,origin.nx,origin.ny,7+(j+k*2)*10,(1-k)*.65);
          for(let j=0;j<6;j++){const a=j*1.37,rr=k*origin.tw*.65;
            fxFeather2(origin,px+Math.cos(a)*rr,py+Math.sin(a)*rr-9*k,2.7+j%2,a+k,1-k);}
        },
        妖精:()=>q=>{
          const k=(q-1230)/820;if(k<0||k>1)return;
          fxImpact(origin,px,py,Math.max(16,origin.tw*.58),['#654275','#bd79b4','#f2a4db','#ffe0f4','#ffffff'],Math.min(.99,k));
          for(let j=0;j<12;j++){const a=j*2.399,rr=5+k*(15+j%4*5);origin.star(px+Math.cos(a)*rr,py+Math.sin(a)*rr*.85,1+j%3,'#ffe2fa');}
        }
      };
      draw=(ready[type]||(()=>finNorm(X)))();start=1230;end=2150;source='original-fin';
    }
    E={draw,start,end,source,type}; FX_LEGACY_ENDING_CACHE.set(c,E);
    FX_LEGACY_USED.add(type);
  }
  // 原尾段长度约 1 秒，配合当前动画的剩余帧数缩放，而不是强行延长出招回合。
  const left=Math.max(1,total-hit-55),p=Math.min(1,(t-hit-55)/left);
  if(p<0||p>=1)return;
  E.draw(E.start+(E.end-E.start)*p);
  // 原作者个别收尾内部更改透明度，强制不泄漏给下一帧。
  if(c.g.globalAlpha!==1)c.g.globalAlpha=1;
}
window.PIXEL_FX_LEGACY_ENDINGS={get types(){return Array.from(FX_LEGACY_USED)},get count(){return FX_LEGACY_USED.size},mode:'原游戏收尾素材复用'};
/* ===== 经典招式尾段复用桥结束 ===== */

window._PHASE2_ORIGINAL_FX_IDS=Object.keys(FXF).map(Number);
/* ===== GBA/NDS 通用像素招式引擎：仅填补未制作 FXF 的招式 ===== */
(function(){
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const kinds={
  beam:/光线|光束|射线|激光|加农|炮|喷射|吐息|波动|电磁炮|闪光|火焰旋涡/,
  sound:/声音|声|歌|吼|叫|鸣|咆哮|音|轮唱|巨声|喧闹|回声/,
  slash:/斩|切|刃|刀|劈|爪|镰|裁|叶刃|十字剪|圣剑/,
  bite:/咬|牙|啃|嚼|吞|撕|吸血/,
  strike:/拳|踢|掌|拍|打|撞|冲|击|摔|踹|头锤|尾|猛扑|突进|猛攻|连环|重压/,
  field:/场地|撒菱|毒菱|隐形岩|黏黏网|戏法空间|魔法空间|奇妙空间|重力|顺风|光墙|反射壁/,
  area:/地震|震级|风暴|暴风|雪|雨|潮|海啸|冲浪|爆炸|大地|落石|岩崩|地裂|流沙|喷火|热风|冰雹|落英|花瓣|龙卷|群|散射|千箭|飞叶风暴/
 };
 function pick(id,m){const name=m[0],status=!(m[2]>0),e=typeof MVS!=='undefined'&&MVS[id];
  if(status){if(e){if(e.k==='stat'||e.k==='cost')return e.w?'debuff':'buff';if(e.k==='heal'||e.k==='rest')return 'heal';if(e.k==='prot'||e.k==='endure'||e.k==='scr')return 'shield';if(e.k==='wx'||e.k==='haze')return 'area';if(e.k==='ail'||e.k==='swag')return 'debuff';}if(kinds.field.test(name))return 'field';if(/回复|治愈|治|再生|羽栖|生蛋|吸取|祈愿/.test(name))return 'heal';if(/守住|防|壁|护|替身|反射/.test(name))return 'shield';if(/降低|瞪|吓|恐|挑衅|诅咒|催眠|麻痹|毒|鬼脸|泼沙|叫声/.test(name))return 'debuff';return 'buff';}
  if(kinds.sound.test(name))return 'sound';if(kinds.slash.test(name))return 'slash';if(kinds.bite.test(name))return 'bite';if(kinds.area.test(name))return 'area';if(kinds.beam.test(name))return 'beam';if(kinds.strike.test(name))return 'strike';return SPECIAL.has(+id)?'projectile':(!NOCONTACT.has(name)?'strike':'projectile'); }
 function setup(id,kind,pal){return c=>{
  const P=pal, rand=(n)=>Math.sin(n*78.233+id*1.713)*43758.545%1, rnd=n=>Math.abs(rand(n)), dots=Array.from({length:28},(_,i)=>({a:i*2.399+rnd(i)*.6,r:5+rnd(i+50)*18,v:.6+rnd(i+90)*1.5,delay:rnd(i+120)*210}));
  const target=['buff','heal','shield'].includes(kind)?[c.fx,c.fy]:[c.tx,c.ty], x=target[0],y=target[1], dur=kind==='strike'||kind==='slash'||kind==='bite'?1160:kind==='projectile'||kind==='beam'?1320:1500, hit=kind==='strike'||kind==='slash'||kind==='bite'?530:kind==='projectile'||kind==='beam'?760:780;
  function spark(px,py,r,i,alpha=1){const k=P[(i%3+3)%3]; if(alpha<=0)return; const w=Math.max(1,Math.round(r)); const type=MV[id][1];
   if(type==='电'){c.line(px-w,py,px,py-w,1,k);c.line(px,py-w,px+w,py,1,k);c.px(px,py,2,P[2]);}
   else if(type==='草'||type==='虫'){c.line(px-w,py+w,px+w,py-w,2,k);c.px(px+w,py-w,1,P[2]);}
   else if(type==='水'||type==='冰'){c.px(px,py,w+1,k);c.px(px,py-w,1,P[2]);}
   else if(type==='火'){c.px(px,py,w+1,k);c.px(px,py-w,Math.max(1,w-1),P[2]);}
   else if(type==='岩石'||type==='地面'||type==='钢'){c.rect(px-w/2,py-w/2,w+1,w,k);c.px(px-w/2,py-w/2,1,P[2]);}
   else {c.star(px,py,Math.max(1,w),k);} }
  const burst=(t,cx=x,cy=y)=>{let u=(t-hit)/580;if(u<0||u>.35)return;for(let i=0;i<dots.length;i++){let d=dots[i],rr=(4+u*(13+d.r))*d.v,xx=cx+Math.cos(d.a)*rr,yy=cy+Math.sin(d.a)*rr*(kind==='area'?.65:1);if(rnd(i+Math.floor(t/80)*7)>u*.65)spark(xx,yy,1+(1-u)*2,i);}if(u<.48)c.ring(cx,cy,3+u*36,Math.max(1,3-u*4),P[2],.8);};
  return t=>{const u=clamp(t/hit), fade=clamp((dur-t)/330), cyc=t/90;
   if(kind==='projectile'||kind==='beam'){
    if(t<hit+140){const q=clamp((t-170)/(hit-170)),trail=kind==='beam'?clamp((t-380)/230):clamp((t-530)/220),end=q*c.L;
     if(kind==='beam'){for(let d=trail*c.L;d<end;d+=2){let xx=c.fx+c.ux*d,yy=c.fy+c.uy*d,w=3+Math.sin(d*.3+cyc)*.8;c.px(xx,yy,w+3,P[0]);c.px(xx,yy,w+1,P[1]);c.px(xx,yy,Math.max(1,w-2),P[2]);}}
     else {for(let j=5;j>=0;j--){let v=clamp(q-j*.065),xx=c.fx+c.dx*v,yy=c.fy+c.dy*v+Math.sin(v*8+cyc)*1.3;spark(xx,yy,2+j*.25,j);}let xx=c.fx+c.dx*q,yy=c.fy+c.dy*q;c.disc(xx,yy,4,P[0]);c.disc(xx,yy,3,P[1]);c.px(xx,yy,2,P[2]);}
    }burst(t);
   }else if(kind==='strike'||kind==='slash'||kind==='bite'){
    if(t>230&&t<hit+260){let v=clamp((t-230)/240),z=clamp((hit+260-t)/260);if(kind==='slash'){
      for(let j=0;j<3;j++){let a=-1.1+j*.5;for(let i=0;i<18;i++){let q=i/17,xx=x+(q-.5)*30+Math.sin(q*Math.PI)*8*j,yy=y+(q-.5)*26*(j%2?-1:1);if(rnd(i+j*27+Math.floor(cyc))<z*.9)c.px(xx,yy,3+(j===1?1:0),i%4===0?P[2]:P[1]);}}
     }else if(kind==='bite'){
      for(let j=0;j<2;j++)for(let i=0;i<7;i++){let xx=x+(i-3)*4,yy=y+(j?1:-1)*(3+Math.abs(i-3)*1.7)*(1-v)+ (j?7:-7)*v;c.line(xx,yy,xx+(i-3)*.35,yy+(j?-5:5),2,i%2?P[2]:P[1]);}
     }else{for(let j=0;j<6;j++){let a=j*Math.PI/3,rr=(1-v)*18+v*6;c.line(x+Math.cos(a)*rr,y+Math.sin(a)*rr,x+Math.cos(a)*(rr+10*z),y+Math.sin(a)*(rr+10*z),2+j%2,P[j%3]);}c.disc(x,y,5*z,P[2]);}
    }burst(t);
   }else if(kind==='sound'){
    if(t<1000){for(let j=0;j<4;j++){let q=clamp((t-j*145)/620),xx=c.fx+c.dx*q,yy=c.fy+c.dy*q;for(let k=0;k<13;k++){let a=k*Math.PI*2/13,rr=3+q*13;c.px(xx+Math.cos(a)*rr*.55,yy+Math.sin(a)*rr,2,P[(j+k)%3]);}}}burst(t);
   }else if(kind==='area'||kind==='field'){
    if(t<1100){for(let j=0;j<18;j++){let xx=(j/17)*c.cw/c.K,yy=(.18+rnd(j+33)*.72)*c.ch/c.K;let w=Math.sin(cyc+j)*2; spark(xx+w,yy+(kind==='area'?Math.sin(cyc+j)*4:Math.sin(cyc*.5+j)*2),2,j);}for(let j=0;j<3;j++){let rr=6+clamp((t-j*190)/650)*Math.max(22,c.tw*.65);c.ring(x,y+8,rr,1+j%2,P[j%3],.34);}}burst(t);
   }else{const down=kind==='debuff',heal=kind==='heal',shield=kind==='shield';
    if(t<1180){for(let i=0;i<dots.length;i++){let d=dots[i],v=clamp((t-d.delay)/800),rr=down?6+v*18:22-v*17,xx=x+Math.cos(d.a+cyc*.08)*rr,yy=y+Math.sin(d.a+cyc*.08)*rr*.85+(down?v*9:-v*9);if(v>0&&v<1)spark(xx,yy,2,i);}if(shield){for(let j=0;j<3;j++)c.ring(x,y,13+j*5+Math.sin(cyc+j)*2,2,P[j],1.1);}if(heal){for(let j=0;j<4;j++){let xx=x+(j-1.5)*7,yy=y+12-((t/12+j*11)%35);c.star(xx,yy,2,P[(j+1)%3]);}}if(kind==='buff'||down){for(let j=0;j<5;j++){let yy=y+(down?-1:1)*((t/12+j*8)%36-18),xx=x+(j-2)*7;c.line(xx-2,yy+(down?-3:3),xx,yy,2,P[j%3]);c.line(xx+2,yy+(down?-3:3),xx,yy,2,P[j%3]);}}}if(t>hit-80&&t<hit+270)c.ring(x,y,5+(t-hit+80)*.065,2,P[2],.85);
   }
   if(t>hit&&t<dur&&kind!=='buff'&&kind!=='heal'&&kind!=='shield'&&kind!=='debuff'&&kind!=='area'&&kind!=='field')burst(t);
   fxReuseLegacyEnding(c,id,t,hit,dur,x,y);
  };
 };}
 let added=0, attacks=0, statuses=0;
 for(const [key,m] of Object.entries(MV)){
  const id=+key;if(!m||FXF[id]||FXDUR[id])continue;
  const kind=pick(id,m),pal=TCOL[m[1]]||TCOL['一般'];
  if(!(m[2]>0)&&['buff','heal','shield'].includes(kind)) FXSELF.add(id);
  const hit=['strike','slash','bite'].includes(kind)?530:['beam','projectile'].includes(kind)?760:780;
  const total=['strike','slash','bite'].includes(kind)?1260:['beam','projectile'].includes(kind)?1430:1600;
  FXF[id]=(host,from,to)=>fxRun(host,from,to,total,setup(id,kind,pal));
  FXDUR[id]={hit,total};added++;if(m[2]>0)attacks++;else statuses++;
 }
 window.PIXEL_FX_COVERAGE={added,attacks,statuses,total:Object.keys(MV).length,existing:Object.keys(MV).filter(k=>FXF[k]&&!FXDUR[k]).length};
 console.info('[像素招式特效] 通用动画补齐',window.PIXEL_FX_COVERAGE);
})();

});
