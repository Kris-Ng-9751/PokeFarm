/* 我的宝可梦牧场 · 战斗：扣血、大招、换人、胜负、获得经验；制作、携带道具
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('11-battle-result#1',function(){
function fxTint(type,dur){ const host=document.querySelector('#battle .garena'); if(!host) return; host.querySelectorAll('.fx-tint').forEach(x=>x.remove());
  const d=document.createElement('div'); d.className='fx-tint'; d.style.cssText=`position:absolute;inset:0;z-index:0;pointer-events:none;background:${FXTINT[type]||FXTINT.一般};opacity:0`; host.appendChild(d);
  const kf=type==='电'?[{opacity:0},{opacity:1,offset:.1},{opacity:.2,offset:.2},{opacity:1,offset:.3},{opacity:.3,offset:.4},{opacity:.9,offset:.55},{opacity:.9,offset:.8},{opacity:0}]:[{opacity:0},{opacity:1,offset:.14},{opacity:1,offset:.8},{opacity:0}];
  d.animate(kf,{duration:Math.max(300,dur),easing:'steps(3,end)',fill:'forwards'}).onfinish=()=>d.remove(); }
/* ---------- 战斗反馈（Kris 2026-12-19）：扣血那一刻在宝可梦头上弹出伤害数字；效果拔群橙红、效果不好 / 没有效果灰色、击中要害金色；回复弹绿色 + 数字 ---------- */
function dmgPop(sp,amt,mm,crit){ if(!sp||!amt||typeof fxOn==='function'&&!fxOn()) return; const host=sp.closest('.garena'); if(!host) return; const hr=host.getBoundingClientRect(), r=(sp.querySelector('img')||sp).getBoundingClientRect(); if(!r.width) return;
  const el=document.createElement('div'); el.className='dpop'+(amt<0?' heal':'')+(mm>1?' se':mm>0&&mm<1?' nve':'')+(crit?' crit':''); el.setAttribute('aria-hidden','true');
  el.innerHTML=`<b>${amt<0?'+'+(-amt):'-'+amt}</b>${crit?'<small class="c">要害！</small>':''}${amt>0&&mm>1?'<small>效果拔群！</small>':amt>0&&mm>0&&mm<1?'<small>效果不好…</small>':''}`;
  el.style.left=(r.left-hr.left+r.width/2)+'px'; el.style.top=(r.top-hr.top+r.height*.25)+'px'; host.appendChild(el);
  el.animate([{transform:'translate(-50%,8px) scale(.6)',opacity:0},{transform:'translate(-50%,-6px) scale(1.15)',opacity:1,offset:.18},{transform:'translate(-50%,-14px) scale(1)',opacity:1,offset:.7},{transform:'translate(-50%,-34px) scale(1)',opacity:0}],{duration:1250,easing:'ease-out',fill:'forwards'}).onfinish=()=>el.remove(); }
const dpCrit=(log,a,b)=>{ for(let j=Math.max(0,a);j<b&&j<log.length;j++) if(/要害/.test(log[j])) return true; return false; };
function dmgPopS(b,e,pm0,pf0,mh,fh){ const s0=b.__dpN!=null?b.__dpN:Math.max(0,e.n-3); b.__dpN=e.n; const crit=dpCrit(b.log,s0,e.n);
  if(fh!==pf0) dmgPop(document.querySelector('#battle .gsp.foe'),pf0-fh,e.who==='me'?e.mm:1,e.who==='me'&&crit);
  if(mh!==pm0) dmgPop(document.querySelector('#battle .gsp.me'),pm0-mh,e.who!=='me'?e.mm:1,e.who!=='me'&&crit); }
function dmgPopD(d,e,hp0,pre,P0){ const S0=P0||e, tg=e.tgs&&e.tgs.length?e.tgs:[[e.ds,e.dsl,e.mm]], crit=tg.length===1&&dpCrit(d.log,pre&&pre.n!=null?pre.n:Math.max(0,e.n-3),e.n);
  const mmOf=(s,sl)=>{ const t=tg.find(x=>x[0]===s&&x[1]===sl); return t?t[2]:1; };
  (S0.my||[]).forEach((pi,sl)=>{ if(pi<0||hp0.pm[pi]==null||e.pm[pi]==null||hp0.pm[pi]===e.pm[pi]) return; dmgPop(document.querySelector(`#battle .gsp.dm${sl}`),hp0.pm[pi]-e.pm[pi],mmOf('m',sl),crit&&tg[0][0]==='m'); });
  (S0.fo||[]).forEach((fi,sl)=>{ if(fi<0||hp0.fh[fi]==null||e.fh[fi]==null||hp0.fh[fi]===e.fh[fi]) return; dmgPop(document.querySelector(`#battle .gsp.df${sl}`),hp0.fh[fi]-e.fh[fi],mmOf('f',sl),crit&&tg[0][0]==='f'); }); }
/* 命中后对手闪几下，看属性克制（Kris 2026-10-28）：没命中 / 没有效果不闪，效果不好 1 下，普通 2 下，效果拔群 4 下 */
const blinkN=m=>m===0?0:m<1?1:m>1?4:2;
function blink(sel,times){ const el=document.querySelector(sel); if(!el||!times) return; let n=0; const iv=setInterval(()=>{ n++; el.style.visibility=n%2?'hidden':''; if(n>=times*2){ clearInterval(iv); el.style.visibility=''; } },70); }   /* 闪完把 visibility 清掉，不留 inline visible（Kris 2026-11-19：留着会让倒下 / 收回的宝可梦藏不起来） */
function hitBy(att,def,sh,mine){
  const nm=(mine?'':'对方的 ')+SP[att.id][0]; B.curMv=sh.id; B.curZ=(sh.tag==='Z招式'||sh.tag==='极巨招式'||sh.tag==='超极巨招式')?sh.name:null;
  if(def.prot){ B.log.push(`${nm} 使用了 ${sh.name}，但是 ${(mine?'对方的 ':'')+SP[def.id][0]} 守住了`); beat(mine,0); return 0 }
  if(sh.acc<=100&&Math.random()*100>=sh.acc*(abOf(att)===14?1.3:1)*stgMul(att,'acc')/stgMul(def,'eva')){ B.log.push(`${nm} 使用了 ${sh.name}，但是没有命中`); beat(mine,0); return 0 }
  const r=dmg(att,def,sh); if(r.d&&gemHit(att,sh)){ r.d=Math.floor(r.d*1.3); B.log.push(`${ITEMS[att.gem][0]}的力量提高了 ${sh.name} 的威力！`); } { const dh=mine?B.fh:B.mh; if(def.endure&&r.d>=dh) r.d=Math.max(0,dh-1); if(typeof hdOn==='function'&&hdOn(def,'hd_sash')&&dh>=(mine?B.fx:B.mx)&&r.d>=dh&&dh>1){ r.d=dh-1; def.__used=def.held; delete def.held; B.log.push(`${(mine?'对方的 ':'')+SP[def.id][0]} 用气势披带撑住了！`); } if(abOf(def)===5&&dh>=(mine?B.fx:B.mx)&&r.d>=dh&&dh>1){ r.d=dh-1; B.log.push(`${(mine?'对方的 ':'')+SP[def.id][0]} 用结实撑住了！`); } } if(mine&&B.xatk) r.d=Math.floor(r.d*1.5); if(mine) B.lastMyM=r.m;   /* 记下最后一击是不是效果拔群（重赛星级评价用） */ if(!mine&&B.xdef) r.d=r.d?Math.max(1,Math.floor(r.d*.67)):0; B.log.push(`${nm} 使用了 ${sh.name}，造成 ${r.d} 点伤害`+(r.hits>1?`（连续命中 ${r.hits} 次）`:'')+(r.crit?'（击中要害！）':'')+(r.m>1?'（效果拔群！）':r.m===0?'（没有效果）':r.m<1?'（效果不好）':'')); /* 打中时的闪烁 / 音效交给回放（bReplay）在招式特效打中那一刻做；以前这里算回合时就先闪一下，换宝可梦时会先响命中音效（Kris 2026-11-19） */ B._lh=r.hits||1; beat(mine,r.d,sh.id,r.m); applySec(SC1,att,def,sh,r.d,(mine?B.fh:B.mh)-r.d>0); abAfterHit(SC1,att,def,sh,r,(mine?B.fh:B.mh)-r.d>0); return r.d;
}
/* 馆主和传奇训练家的特殊能力（Kris 2026-10-24）：Mega / 极巨化 / 太晶化 / Z 招式，按那个时代的游戏分配，在对方第一次出招时发动 */
function foeGim(){
  const b=B, f=b.foe, g=f.gm; if(!g||g.used) return; g.used=1; const nm=SP[f.id][0];
  if(g.k==='mega'){ const fs=MEGA[f.id]; if(!fs) return; const r=b.fh/b.fx; f.id=fs[Math.floor(Math.random()*fs.length)]; b.log.push(`对方的 ${nm} 的超级石在发光……Mega 进化成了 ${SP[f.id][0]}！`); wxEnter(f.id,false,f); b.fx=f.fx=maxhp(f); b.fh=f.fh=Math.max(1,Math.ceil(r*b.fx)); }   /* 先说变身，再说特性（始源之海等，Kris 2026-11-28） */
  else if(g.k==='dyn'){ f.dyn=3; b.fx=f.fx=Math.floor(b.fx*1.5); b.fh=f.fh=Math.floor(b.fh*1.5); b.log.push(`对方的 ${nm} ${GMX[f.id]?'超极巨化了':'巨大化了'}！HP 变成 1.5 倍，技能变成极巨招式（3 回合）`); }
  else if(g.k==='tera'){ f.tera=g.t||SP[f.id][2]; b.log.push(`对方的 ${nm} 太晶化了！变成 ${f.tera} 属性，${f.tera} 系技能威力 ×2`); }
  else if(g.k==='z'){ f.zNow=1; b.log.push(`对方的 ${nm} 摆出了 Z 力量的姿势！`); }
}
function foeAct(pre){
  const b=B, f=b.foe; foeGim(); let sh;
  if(b.cfg.foeItems&&b.cfg.foeItems.length&&b.fh>0&&b.fh<b.fx*.35){ const k=b.cfg.foeItems.shift(), it=BI.find(x=>x[0]===k); const a=it?(it[2]==='healp'?Math.ceil(b.fx*it[3]):it[3]>=9999?b.fx:it[3]||30):30; b.fh=f.fh=Math.min(b.fx,b.fh+a); const cure=healCure(k,f); b.log.push(`对方使用了${ITEMS[k]?ITEMS[k][0]:'伤药'}，${SP[f.id][0]} 回复了 HP${cure?`，${cure}也治好了`:''}`); healBeat(b,'f'); return; }
  if(f.zNow){ f.zNow=0; const best=b.fmv.map(plain).sort((x,y)=>y.pow-x.pow)[0]; sh={...best,name:ZN[best.type],pow:zPow(best.pow),acc:101}; b.log.push('对方全身充满了 Z 力量！'); }
  else { /* 难度第一期：对方 75% 的回合挑「预计伤害最大」的招式（算属性克制、命中率），其余随机，不再全凭运气；有变化招式时先看要不要用（foeChoose） */
    const base=pre||foeChoose();
    sh=f.dyn>0&&base.pow>0?{...base,name:gmxName(f.id,base.type),pow:gmxPow(f.id,base.type,base.pow),acc:101}:base; }
  window.__nx=sh; if(!canAct(SC1,f)) return;
  if(sh.pow===0&&MVS[sh.id]) useStatus(SC1,f,b.me,sh,false); else
  b.mh=Math.max(0,b.mh-hitBy(f,b.me,sh,false));
  if(f.dyn>0){ f.dyn--; if(f.dyn===0){ b.fDynMx=b.fx; b.fx=f.fx=maxhp(f); b.fh=f.fh=b.fh>0?Math.max(1,Math.min(b.fx,Math.ceil(b.fh/1.5))):0; if(b.bd) b.bd.f=b.fh; b.log.push('对方的极巨化结束了。'); b.fDynEndN=b.log.length; if(b.beats) b.beats.push({who:'foe',n:b.log.length,mh:b.bd?b.bd.m:b.mh,fh:b.bd?b.bd.f:b.fh,dynEnd:1}); } }
}
function bGimmick(m){
  const b=B; if(b.over||b.pick||b.shift) return; b.menu='fight'; const nm=SP[b.me.id][0];
  if(m.startsWith('mega:')){ const f=+m.slice(5), st=FORM_STONE[f]; if(b.gu[b.mon.uid]||b.me.id!==(f===10301?10182:b.mon.id)||(st&&(b.mon.held!==st&&b.mon.ms!==st&&b.mon.sig!==st))||megaNeedMv(b.mon,f)) return; b.gu[b.mon.uid]='mega'; (S.megaSeen=S.megaSeen||{})[f]=1; b.zOn=false; b.me={...b.me,id:f}; wxEnter(f,true); b.mx=maxhp(b.me); b.mh=Math.min(b.mx,b.mh); b.log.push(f===10077||f===10078?`${nm} 的宝珠在发光……原始回归成了 ${SP[f][0]}！`:`${nm} 的超级石在发光……Mega 进化成了 ${SP[f][0]}！`); }
  else if(m==='dyn'){ if(!gimOK('dyn')||b.gu[b.mon.uid]) return; b.gu[b.mon.uid]='dyn'; b.dyn=3; b.mx=Math.floor(b.mx*1.5); b.mh=Math.floor(b.mh*1.5); b.log.push(`${nm} ${GMX[b.me.id]?'超极巨化了':'巨大化了'}！HP 变成 1.5 倍，技能变成极巨招式（3 回合）`); }
  else if(m==='tera'){ if(!gimOK('tera')||b.gu[b.mon.uid]) return; b.gu[b.mon.uid]='tera'; b.zOn=false; b.me.tera=b.mon.tera||SP[b.mon.id][2]; b.log.push(`${nm} 太晶化了！变成 ${b.me.tera} 属性，${b.me.tera} 系技能威力 ×2`); }
  else if(m==='z'){ if(b.gu[b.mon.uid]) return; b.zOn=!b.zOn; }
  bRender();
}
/* 测试对战（特效测试、必杀技特效测试、变身测试……标题有「测试」的）：我方 HP 无限，不会被打倒，方便把招式测完（Kris 2026-11-28） */
const isTestB=b=>!!(b&&b.cfg&&/测试/.test(b.cfg.title||''));
{ const _bt=bTurn; bTurn=function(){ const b=B; if(isTestB(b)&&!b.busy&&!b.over){ b.mh=b.mx; if(b.me) b.me.endure=1; } return _bt.apply(this,arguments); }; }
setInterval(()=>{ const b=typeof B!=='undefined'?B:null; if(!isTestB(b)||b.over||b.busy||(b.beats&&b.beats.length)||b.mh>=b.mx||$('#modal').hidden) return; b.mh=b.mx; saveActive(); bRender(); },400);   /* 回合放完就补满 */
{ const _pd=bPlayerDown; bPlayerDown=function(){ const b=B; if(isTestB(b)){ b.mh=b.mx; b.log.push('（测试对战：我方 HP 回满，不会倒下）'); saveActive(); return bRender(); } return _pd.apply(this,arguments); }; }
/* 单打：倒下后队伍里只剩一只能上场就直接派出，不用选（Kris 2026-11-28）；等倒下的回放放完才换 */
function pickOne(b){ if(!b||!b.pick||b.pivot) return null; const c=b.party.map((p,i)=>i).filter(i=>i!==b.cur&&b.party[i].mh>0); return c.length===1?c[0]:null; }
setInterval(()=>{ const b=typeof B!=='undefined'?B:null; if(!b||!b.pick||b.over||b.busy||b.pivot||(b.beats&&b.beats.length)) return; const k=pickOne(b); if(k!=null) bSwitch(k); },120);
function endDyn(){ const b=B; if(b.dyn>0){ b.mx=maxhp(b.me); b.mh=Math.min(b.mx,Math.ceil(b.mh/1.5)); b.dyn=0; } }
function bPlayerDown(){
  const b=B; b.dyn=0; b.zOn=false; b.mh=0; { const o=b.me; o.stg={}; o.sta=''; o.cnf=0; o.seed=0; o.prot=0; o.protLast=0; o.endure=0; } saveActive(); b.log.push(`${SP[b.me.id][0]} 倒下了。`);
  if(b.party.some((p,i)=>i!==b.cur&&p.mh>0)){ b.pick=true; if(b.party.filter((p,i)=>i!==b.cur&&p.mh>0).length>1) b.log.push('请选择下一只宝可梦。'); } else { b.log.push('队伍全部倒下了……眼前一片漆黑！'); b.over='end'; b.whiteout=1; if(b.cfg.onLose) b.cfg.onLose(); save(); }
  bRender();
}
const EVIDX=[4,5,6,8,9,7];   /* BASE6 的顺序（HP 攻 防 特攻 特防 速）对应的能力编号 */
const evHint=(id,lv)=>STN[topStat(id)]+' +'+(lv>=50?4:lv>=25?2:1);   /* 打倒它：努力值加在它最强的那项上（Kris 2026-11-03：显示出来方便刷努力值） */
const evAreas=id=>{ if(!wildOk(id)) return '野外不出现'; const L=WILD_AREAS.filter(a=>[SP[id][2],SP[id][8]].some(x=>x&&a.ty.includes(x))).map(a=>a.n); return L.length?L.join('、'):'野外不出现'; };
function topStat(id){ let bi=4,bv=-1; [4,5,6,7,8,9].forEach(i=>{ const v=i===4?Math.floor(SP[id][4]*2)+5:stat({id,lv:50},i); if(v>bv){ bv=v; bi=i; } }); return bi; }
function evGain(b){ const f=b.foe, i=topStat(f.id), g=f.lv>=50?4:f.lv>=25?2:1, got=[];   /* 出过场的宝可梦，在对手最强的那项上加努力值：Lv50 以上 +4，Lv25 以上 +2，其它 +1 */
  (b.party||[]).forEach(p=>{ const m=p.real; if(!b.part||!b.part.has(m.uid)) return; m.ev=m.ev||{}; const room=Math.min(252-(m.ev[i]||0),510-evTotal(m)); const add=Math.max(0,Math.min(g,room)); if(add>0){ m.ev[i]=(m.ev[i]||0)+add; got.push(`${SP[m.id][0]} ${STN[i]} +${add}`); } });
  if(got.length) b.log.push('努力值：'+got.join('，')); }
function bFoeDown(){
  const b=B; b.xp+=Math.floor(b.foe.lv*9+10); b.log.push(b.cfg.evo&&b.fcur<b.foes.length-1?`${SP[b.foe.id][0]} 撑不住了……`:`${SP[b.foe.id][0]} 倒下了！`); evGain(b);
  if(b.cfg.kind==='wild'||b.fcur>=b.foes.length-1) return bWin();
  saveActive();
  const nx=b.foes[b.fcur+1];
  if(b.cfg.evo) return bSendNext();   /* 驯兽师：伙伴被打倒就进化成下一阶段，不换人、不问要不要换（Kris 2026-11-30） */
  if(b.party.some((p,i)=>i!==b.cur&&p.mh>0)){ b.shift=true; b.menu='main'; b.log.push(`对方要派出 ${SP[nx.id][0]} Lv${nx.lv}！`); return bRender(); }
  bSendNext();
}
/* 对方派出下一只（玩家选了不换、或者换好了宝可梦之后） */
function bSendNext(){ const b=B; saveActive(); b.shift=false; b.menu='main';
  if(b.cfg.evo){ const im=fcImg('#bfoe'), old=im&&(im.dataset.osrc||im.getAttribute('src')), a=SP[b.foe.id][0]; const oid=b.foe.id, ofx=b.fx; b.fcur++; loadActive(); b.log.push(`${a} 进化——${SP[b.foe.id][0]}！`); b.__evoIn=b.fcur; b.__evoNm={n:b.log.length,id:oid,nid:b.foe.id,ofx};
    if(old&&fxOn()) FCQ.push({st:b,n:b.log.length,sel:'#bfoe',old,id:b.foe.id,o:b.foe,col:TYC[SP[b.foe.id][2]]||'#cfe8ff',dg:1}); wxEnter(b.foe.id,false,b.foe); return bRender(); }
  b.fcur++; loadActive(); b.log.push(/^(世界 Boss|传说宝可梦挑战)/.test(b.cfg.tag||'')?`${SP[b.foe.id][0]} 出现了！`:`对方派出了 ${SP[b.foe.id][0]} Lv${b.foe.lv}！`); wxEnter(b.foe.id,false,b.foe); bRender(); }
/* 驯兽师进化（Kris 2026-11-30）：状态栏的名字等记录放到「进化——」那一句才换，之前还是进化前的名字 */
setInterval(()=>{ const b=typeof B!=='undefined'?B:null; if(!b||!b.__evoNm) return; const q=b.__evoNm, el=document.querySelector('#battle .ginfo.f .gnm'); if(!el) return;
  const shown=b.stg?b.stg.n:b.log.length, tn=[...el.childNodes].find(x=>x.nodeType===3); if(!tn) return;
  const want=SP[shown<q.n?q.id:q.nid][0]; if(tn.textContent!==want) tn.textContent=want; if(shown>=q.n&&!b.busy&&!(b.beats&&b.beats.length)) b.__evoNm=null; },30);
function shiftPop(b){ const f=b.foes[b.fcur+1], s=SP[f.id], ty=[s[2],s[8]].filter(Boolean);
  return `<div class="shiftpop" role="dialog" aria-modal="true"><div class="shiftcard"><div class="muted">${b.cfg.title||'对方'} 要派出下一只宝可梦</div><img src="${spfM(f,f.shiny)}" alt=""><div><b>${s[0]}${gSym(f.g)}</b> <span class="muted">Lv${f.lv}</span></div><div class="tys">${ty.map(x=>`<i style="background:${TYC[x]||'#aaa'}">${x}</i>`).join('')}</div><div class="shifttxt">要更换宝可梦应对吗？<small>现在上场的是 ${SP[b.me.id][0]}（HP ${b.mh}/${b.mx}）。换人不会被对方攻击。</small></div><div class="row" style="justify-content:center"><button class="btn" data-m="shift:yes">更换宝可梦</button><button class="btn alt" data-m="shift:no">不换，继续</button></div></div></div>`; }
/* 快速折返（Kris 2026-10-30）：打中后出招的宝可梦回来，玩家选一只换上；对方还没出手的话，换上来的那只挨这一下，然后照常结束这个回合 */
const PIVOT=new Set([812,369,521]);   /* 快速折返、急速折返、伏特替换（Kris 2026-11-04 补齐） */
function bPivotAsk(fb){ const b=B; b.pivotGo=0; b.pivot={fb}; b.pick=true; b.log.push(`${SP[b.me.id][0]} 回来了！请选择要换上的宝可梦。`); bRender(); }
function bTurnTail(){ const b=B; dynTick(b);
  if(b.cfg.team&&b.fh>0&&!b.over){ b.cfg.team.forEach(t=>{ const d=Math.max(1,Math.round(b.fx*(.015+.0007*t.tl)*(.7+Math.random()*.6))); b.fh=Math.max(0,b.fh-d); b.log.push(`队友 ${t.n} 的宝可梦对 Boss 造成了 ${d} 点伤害`); }); b.hit=1; }
  if(!b.over){ wxEnd(); wxTick(b); statEnd1(); }
  if(b.fh<=0) return bFoeDown(); if(b.mh<=0) return bPlayerDown();
  saveActive(); bRender(); }
function bSwitch(i){
  const b=B; if(b.over) return; const p=b.party[i]; if(i===b.cur||p.mh<=0) return; const pv=b.pivot, forced=(b.pick&&!pv)||!!b.shift; const old=SP[b.me.id][0];
  b.menu='main'; endDyn(); b.zOn=false; { const o=b.me, ab=abOf(o); if(b.mh>0&&ab===144&&b.mh<b.mx){ const g=Math.min(b.mx-b.mh,Math.floor(b.mx/3)); b.mh+=g; b.log.push(`${SP[o.id][0]} 的再生力，回复了 ${g} HP`); } if(ab===30&&o.sta){ o.sta=''; b.log.push(`${SP[o.id][0]} 的自然回复，异常状态治好了`); } o.stg={}; o.cnf=0; o.inf=0; o.seed=0; o.prot=0; o.protLast=0; o.endure=0; } saveActive(); b.cur=i; b.part.add(p.real.uid); loadActive(); b.pick=false;
  b.log.push(forced?`去吧，${SP[b.me.id][0]}！`:`回来吧，${old}！去吧，${SP[b.me.id][0]}！`); wxEnter(b.me.id,true,b.me);   /* 先喊「去吧」，出场特性（天气、全能变身……）的字在后面（Kris 2026-11-27） */
  if(pv){ b.pivot=null; beatsOn(); if(pv.fb&&b.fh>0&&b.mh>0) foeAct(pv.fb); return bTurnTail(); }
  if(b.shift) return bSendNext();
  if(!forced){ beatsOn(); foeAct(); if(b.mh<=0) return bPlayerDown(); saveActive(); }
  bRender();
}
function bTurn(m){
  const b=B; if(b.over||b.pick||b.shift||b.busy) return; b.menu='main'; beatsOn();
  if(m==='run'){ b.log.push(b.cfg.kind==='wild'?'顺利逃跑了。':'你认输了。'); b.over='end'; if(b.cfg.kind!=='wild') b.__resign=1; if(b.cfg.kind!=='wild'&&b.cfg.onLose) b.cfg.onLose(); return bRender(); }
  if(typeof m==='string'&&m.startsWith('pl:')){ const k=m.slice(3); if(b.me.id!==493||(k&&!plOwned(k))||(b.me.plate||'')===k) return bRender(); b.plPop=false; const _o=document.querySelector('#bme'), _old=_o&&_o.getAttribute('src'), _t0=arcT(b.me); b.me={...b.me,plate:k||undefined}; b.turns=(b.turns||0)+1; b.log.push(k?`阿尔宙斯换上了${ITEMS[k][0]}，${PLATES[k]==='legend'?'全身充满了传说石板的力量！':'变成了 '+PLATES[k]+' 属性！'+PLATES[k]+'属性招式威力 ×1.2'}`:'阿尔宙斯放下了石板，变回一般属性。'); if(_old&&fxOn()&&arcT(b.me)!==_t0){ const t=arcT(b.me)||'一般', c=TYC[t]||'#ccc'; b.kyFx={n:b.log.length,old:_old,id:493,col:['#1a1a1a',c,c,'#ffffff']}; } if(b.mh>0) foeAct(); }
  else if(typeof m==='string'&&m.startsWith('i:')){ const k=m.slice(2), it=BI.find(x=>x[0]===k); if(!it||!biOK(k)||!(S.items[k]>0)) return bRender(); const nm=SP[b.me.id][0], t=it[2], v=it[3];
    if(t==='heal'||t==='healp'){ if(b.mh<=0) return; const a=t==='heal'?(v>=9999?b.mx:v):Math.ceil(b.mx*v), cure=healCure(k,b.me); b.mh=Math.min(b.mx,b.mh+a); b.log.push(`使用了${ITEMS[k][0]}，${nm} 回复了 ${a>=b.mx?'全部':a} HP${cure?`，${cure}也治好了`:''}`); healBeat(b,'m'); }
    else if(t==='revive'){ const i=b.party.findIndex((p,j)=>j!==b.cur&&p.mh<=0); if(i<0){ b.log.push('没有倒下的宝可梦。'); return bRender(); } const p=b.party[i]; p.mh=Math.max(1,Math.ceil(p.mx*v)); b.log.push(`使用了${ITEMS[k][0]}，${SP[p.me.id][0]} 复活了！`); }
    else if(t==='pp'){ b.pp=b.pp.map((x,j)=>Math.min(ppMax(b.mon,b.mvs[j]),x+v)); b.log.push(`使用了${ITEMS[k][0]}，技能的 PP 回复了`); }
    else if(t==='g2c'){ const c=g2Cure(k,b.me); b.log.push(`使用了${ITEMS[k][0]}，`+(c?`${nm} 的${c}治好了`:'但是没有效果')); }
    else if(t==='pp1'){ const j=window.__ppj!=null?window.__ppj:0; window.__ppj=null; if(!b.mvs[j]) return bRender(); b.pp=b.pp.slice(); b.pp[j]=Math.min(ppMax(b.mon,b.mvs[j]),b.pp[j]+v); b.log.push(`使用了${ITEMS[k][0]}，${MV[b.mvs[j]][0]} 的 PP 回复了`); }
    else if(t==='xatk'){ b.xatk=1; b.log.push(`使用了${ITEMS[k][0]}，${nm} 的攻击提升了！`); }
    else if(t==='xdef'){ b.xdef=1; b.log.push(`使用了${ITEMS[k][0]}，${nm} 的防御提升了！`); }
    else if(t==='xspd'){ b.xspd=1; b.log.push(`使用了${ITEMS[k][0]}，${nm} 的速度提升了！`); }
    S.items[k]--; if(b.mh>0) foeAct(); }
  else { const sh=m==='s'?plain(33):shown(b,m); if(m!=='s'&&!isDgMv(b.mvs[m])&&!(b.me&&b.me._chg)){ if(b.pp[m]<=0) return; b.pp[m]--; if(abOf(b.foe)===46&&b.pp[m]>0) b.pp[m]--; }   /* 压迫感 */ b.turns=(b.turns||0)+1;
    if(b.fh>0) foeGim(); nmBoostStart1(b);   /* 对方的 Mega / 极巨化 / 太晶化在回合一开始、双方出招之前就发动（照原作；Kris 2026-11-29：极巨化背景先出来、对手还没变身就先挨了我方的攻击） */
    const fb=foeChoose(), pM=prioOf(sh), pF=prioOf(fb), first=pM!==pF?pM>pF:(b.xspd||effSpd(b.me)>=effSpd(b.foe)); const mine=()=>{ window.__nx=sh; if(!canAct(SC1,b.me)) return; if(b.zOn){ b.zOn=false; if(sh.tag==='Z招式'){ b.gu[b.mon.uid]='z'; b.log.push(`${SP[b.me.id][0]} 全身充满了 Z 力量！`); } } if(sh.pow===0&&MVS[sh.id]) useStatus(SC1,b.me,b.foe,sh,true); else { const dd=hitBy(b.me,b.foe,sh,true); b.fh=Math.max(0,b.fh-dd); if(PIVOT.has(sh.id)&&dd>0&&b.fh>0&&b.mh>0&&b.party.some((p,i)=>i!==b.cur&&p.mh>0)) b.pivotGo=1; } };   /* 快速折返：打中后要换人 */
    if(first){ mine(); dynTick(b); if(b.pivotGo) return bPivotAsk(fb); if(b.fh>0&&b.mh>0&&!b.over) foeAct(fb); } else { foeAct(fb); if(b.mh>0&&!b.over) mine(); dynTick(b); if(b.pivotGo) return bPivotAsk(null); } }
  if(b.cfg.team&&b.fh>0&&!b.over){ b.cfg.team.forEach(t=>{ const d=Math.max(1,Math.round(b.fx*(.015+.0007*t.tl)*(.7+Math.random()*.6))); b.fh=Math.max(0,b.fh-d); b.log.push(`队友 ${t.n} 的宝可梦对 Boss 造成了 ${d} 点伤害`); }); b.hit=1; }
  if(!b.over&&typeof m!=='undefined'&&m!=='run'){ wxEnd(); wxTick(b); statEnd1(); }
  if(b.fh<=0) return bFoeDown(); if(b.mh<=0) return bPlayerDown();
  saveActive(); bRender();
}
/* 捕捉动画（Kris 2026-10-30）：精灵球沿弧线转着飞过去 → 白光一闪、宝可梦被吸进球里 → 球掉到地上 → 摇几下 → 成功：“咔”一声、冒出星星；失败：白光一闪、宝可梦跳出来 */
function catchAnim(key,ok,done){ const host=document.querySelector('#battle .garena'), foe=host&&host.querySelector('#bfoe'), me=host&&host.querySelector('#bme'); if(!host||!foe||!fxOn()) return done();
  const hr=host.getBoundingClientRect(), fr=foe.getBoundingClientRect(), mr=me?me.getBoundingClientRect():{left:hr.left+hr.width*.15,top:hr.top+hr.height*.6,width:60,height:60}, Z=44;
  const mk=(html,css)=>{ const d=document.createElement('div'); d.innerHTML=html; const e=d.firstElementChild||d; e.style.cssText='position:absolute;left:0;top:0;pointer-events:none;z-index:8;'+css; host.appendChild(e); return e; };
  const ball=mk(iImg(key,Z),`width:${Z}px;height:${Z}px;image-rendering:pixelated`), x0=mr.left-hr.left+mr.width*.65-Z/2, y0=mr.top-hr.top+mr.height*.25-Z/2, x1=fr.left-hr.left+fr.width/2-Z/2, y1=fr.top-hr.top+fr.height*.3-Z/2, gy=fr.top-hr.top+fr.height*.8-Z/2;
  const at=(x,y,r,sc)=>`translate(${x}px,${y}px) rotate(${r||0}deg) scale(${sc||1})`, T=(ms,f)=>setTimeout(()=>{ try{ f(); }catch(e){} },ms), an=(el,k,o)=>{ try{ return el.animate(k,o); }catch(e){ return null; } };
  const flash=(x,y)=>{ const f=mk('<div></div>',`width:16px;height:16px;border-radius:50%;background:radial-gradient(circle,#fff 0,#fff 40%,rgba(255,255,255,0) 70%)`); an(f,[{transform:`translate(${x+Z/2-8}px,${y+Z/2-8}px) scale(.5)`,opacity:1},{transform:`translate(${x+Z/2-8}px,${y+Z/2-8}px) scale(7)`,opacity:0}],{duration:420,fill:'forwards'}); T(450,()=>f.remove()); };
  const arc=[]; for(let i=0;i<=12;i++){ const q=i/12; arc.push({transform:at(x0+(x1-x0)*q,y0+(y1-y0)*q-Math.sin(q*Math.PI)*90,q*900)}); }
  an(ball,arc,{duration:650,fill:'forwards'});   /* ① 转着飞过去 */
  /* 大师球 / 起源球专属动画（Kris 2026-12-23）：紫色光芒、拖尾光点，命中时一圈紫色冲击波 + 光柱，不摇晃直接收服 */
  const MB=key==='b_master'||key==='b_origin';
  if(MB){ ball.style.filter='drop-shadow(0 0 6px #d58cff) drop-shadow(0 0 14px #8a2be2)';
    for(let i=1;i<12;i++) T(i*52,()=>{ const q=i/12, px=x0+(x1-x0)*q+Z/2, py=y0+(y1-y0)*q-Math.sin(q*Math.PI)*90+Z/2, d=mk('<div></div>',`width:10px;height:10px;border-radius:50%;background:radial-gradient(circle,#fff 0,#e3b4ff 40%,rgba(160,80,255,0) 70%)`); an(d,[{transform:`translate(${px-5}px,${py-5}px) scale(1.2)`,opacity:.95},{transform:`translate(${px-5}px,${py+8}px) scale(.2)`,opacity:0}],{duration:520,fill:'forwards'}); T(560,()=>d.remove()); });
    T(650,()=>{ const cx=x1+Z/2, cy=y1+Z/2, rg=mk('<div></div>','width:40px;height:40px;border-radius:50%;border:4px solid #c77dff;box-shadow:0 0 18px #a64dff,inset 0 0 12px #e0b0ff');
      an(rg,[{transform:`translate(${cx-20}px,${cy-20}px) scale(.3)`,opacity:1},{transform:`translate(${cx-20}px,${cy-20}px) scale(5)`,opacity:0}],{duration:700,fill:'forwards'}); T(720,()=>rg.remove());
      const col=mk('<div></div>',`width:60px;height:${Math.max(120,gy-y1+140)}px;background:linear-gradient(to top,rgba(200,120,255,.0),rgba(214,150,255,.75),rgba(255,255,255,.0))`);
      an(col,[{transform:`translate(${cx-30}px,${cy-140}px) scaleX(.2)`,opacity:0},{transform:`translate(${cx-30}px,${cy-140}px) scaleX(1)`,opacity:1,offset:.35},{transform:`translate(${cx-30}px,${cy-140}px) scaleX(.1)`,opacity:0}],{duration:900,fill:'forwards'}); T(920,()=>col.remove()); }); }
  T(650,()=>{ flash(x1,y1); an(foe,[{transform:'none',filter:'none',opacity:1},{transform:'scale(.15) translateY(30%)',filter:'brightness(4)',opacity:0}],{duration:380,fill:'forwards'}); an(ball,[{transform:at(x1,y1,0)},{transform:at(x1,y1-10,0,1.15),offset:.5},{transform:at(x1,y1,0)}],{duration:380,fill:'forwards'}); });   /* ② 白光一闪，宝可梦被吸进球里 */
  T(1050,()=>an(ball,[{transform:at(x1,y1)},{transform:at(x1,gy),offset:.55},{transform:at(x1,gy-16),offset:.75},{transform:at(x1,gy),offset:.9},{transform:at(x1,gy-4),offset:.95},{transform:at(x1,gy)}],{duration:520,fill:'forwards'}));   /* ③ 掉到地上弹两下 */
  const n=MB&&ok?1:ok?3:1+Math.floor(Math.random()*2);
  for(let i=0;i<n;i++) T(1750+i*700,()=>an(ball,[{transform:at(x1,gy,0)},{transform:at(x1-5,gy,-28),offset:.25},{transform:at(x1+5,gy,28),offset:.6},{transform:at(x1,gy,0)}],{duration:480,fill:'forwards'}));   /* ④ 摇几下 */
  const tE=1750+n*700;
  T(tE,()=>{ if(ok){ ball.style.filter='brightness(.75)'; for(let i=0;i<5;i++){ const st=mk('<div></div>',MB?'width:8px;height:8px;background:#e3b4ff;border:1px solid #7a2bc2;box-shadow:0 0 6px #c77dff':'width:7px;height:7px;background:#ffd34a;border:1px solid #8a6a00'), a=-Math.PI/2+(i-2)*.5; an(st,[{transform:`translate(${x1+Z/2}px,${gy}px) rotate(45deg) scale(.4)`,opacity:1},{transform:`translate(${x1+Z/2+Math.cos(a)*34}px,${gy+Math.sin(a)*34}px) rotate(45deg) scale(1)`,opacity:0}],{duration:650,fill:'forwards'}); T(680,()=>st.remove()); } }   /* ⑤ 成功：咔、冒星星 */
    else { flash(x1,gy); ball.remove(); an(foe,[{transform:'scale(.15) translateY(30%)',filter:'brightness(4)',opacity:0},{transform:'none',filter:'none',opacity:1}],{duration:380,fill:'forwards'}); } });   /* 失败：宝可梦跳出来 */
  T(tE+(ok?800:450),()=>{ ball.remove(); done(); }); }
/* 单打对战背景（Kris 2026-10-30）：8 张像素背景图，按野外区域选：森林、山洞、沙漠、水边、雪山、废墟、火山；矿洞里遇到的用月见山。其他单打（NPC、道馆、四天王……）用森林；世界 Boss 保持原来的夜空。
   BG_POS：图里两块平台的中心（宽、高的百分比），宝可梦就站在上面 */
const BG_POS={arena:{f:[71,47],m:[30,82]},forest:{f:[72,50],m:[28,86]},cave:{f:[73,43],m:[29,84]},desert:{f:[73,43],m:[30,84]},volcano:{f:[75,40],m:[32,84]},ruins:{f:[71,40],m:[30,84]},water:{f:[77,41],m:[30,84]},moon:{f:[77,47],m:[26,84]},snow:{f:[72,40],m:[30,84]}};   /* 我方宝可梦站低一点，贴近画面下方（Kris 2026-10-31） */

});
__PART('11-battle-result#2',function(){
const BG_AREA={forest:'forest',cave:'cave',desert:'desert',water:'water',snow:'snow',ruins:'ruins',volcano:'volcano'};
function battleBg(b){ if(b&&b._bg) return b._bg; const r=battleBg0(b); if(b) b._bg=r; return r; }   /* 记住第一次算出来的背景：捕捉成功后野外怪物已从 S.wild 移除，不记住就会变成草丛（Kris 2026-10-30） */
/* 传说宝可梦挑战、霸主宝可梦挑战：按对手（第一只）的属性配背景（Kris 2026-11-29） */
const LG_BG_TY={火:'volcano',水:'water',冰:'snow',岩石:'desert',地面:'desert',超能力:'ruins',幽灵:'ruins',恶:'ruins',龙:'ruins',草:'forest',虫:'forest',妖精:'forest'};
const lgBgOf=id=>{ const s=SP[id]; if(!s) return 'arena'; for(const t of [s[2],s[8]]) if(t&&LG_BG_TY[t]) return LG_BG_TY[t]; return 'moon'; };
function battleBg0(b){ const c=b.cfg||{}; if(c.bg) return c.bg; if(c.tag==='传说宝可梦挑战'&&c.foe) return lgBgOf(c.foe.id); if(c.kind&&c.kind!=='wild') return 'arena';   /* 道馆、四天王、传奇训练家、对战 NPC：对战场（Kris 2026-10-30） */ const w=c.wid&&(S.wild||[]).find(x=>x.wid===c.wid); if(w){ if(w.src==='mine') return 'moon'; if(w.src==='fish') return 'water'; if(BG_AREA[w.ar]) return BG_AREA[w.ar]; } if(/山洞|矿洞/.test(c.title||'')) return 'cave'; return 'forest'; }
{ const st=document.createElement('style'); let css='', mob=''; const s0=.375*.53*100, vis=62.5;
  Object.keys(BG_IMG).forEach(k=>{ const P=BG_POS[k], g=`.garena.bg-${k}`; css+=`${g}{background:url(${BG_IMG[k]}) center/100% 100% no-repeat}${g} .gplat.f,${g} .gplat.m{display:none}${g} .gsp.foe{right:${(100-P.f[0]-15).toFixed(1)}%;bottom:${(100-P.f[1]-2).toFixed(1)}%;width:30%}${g} .gsp.me{left:${(P.m[0]-18).toFixed(1)}%;bottom:${(100-P.m[1]).toFixed(1)}%;width:36%}\n`;
    const fx=(P.f[0]-s0)/vis*100, mx=(P.m[0]-s0)/vis*100; mob+=`${g}{background-size:160% 100%;background-position:53% 50%}${g} .gsp.foe{right:${Math.max(3,100-fx-14).toFixed(1)}%;bottom:${(100-P.f[1]-2).toFixed(1)}%;width:28%}${g} .gsp.me{left:${Math.max(9,mx-16).toFixed(1)}%;bottom:${(100-P.m[1]+1).toFixed(1)}%;width:32%}\n`; });
  /* 双打站位（Kris 2026-11-29）：每张背景各自一套，对方两只、我方两只都站在图里的地面、平台上。[x 中心 %, 脚底离顶部 %] */
  const BG_POS2={arena:{f:[[62,48],[84,56]],m:[[16,96],[42,88]]},forest:{f:[[60,46],[83,53]],m:[[16,96],[42,88]]},cave:{f:[[64,47],[86,52]],m:[[17,92],[43,84]]},desert:{f:[[60,44],[79,50]],m:[[17,94],[43,86]]},volcano:{f:[[63,41],[84,45]],m:[[16,86],[42,78]]},ruins:{f:[[66,40],[87,43]],m:[[17,92],[43,84]]},water:{f:[[68,46],[89,49]],m:[[17,86],[42,80]]},moon:{f:[[67,49],[85,51]],m:[[17,88],[42,80]]},snow:{f:[[64,41],[81,43]],m:[[17,92],[43,84]]},boss:{f:[[62,52],[84,58]],m:[[16,96],[42,88]]}};
  Object.keys(BG_POS2).forEach(k=>{ if(!BG_IMG[k]) return; const P=BG_POS2[k], g=`.garena.dbl.bg-${k}`, fw=20, mw=[26,24];
    P.f.forEach(([x,y],i)=>{ css+=`${g} .gsp.df${i}{right:${(100-x-fw/2).toFixed(1)}%;bottom:${(100-y).toFixed(1)}%;width:${fw}%}`; mob+=`${g} .gsp.df${i}{right:${Math.max(1,100-x-14).toFixed(1)}%;bottom:${(100-y).toFixed(1)}%;width:28%}`; });
    P.m.forEach(([x,y],i)=>{ css+=`${g} .gsp.dm${i}{left:${Math.max(0,x-mw[i]/2).toFixed(1)}%;bottom:${(100-y).toFixed(1)}%;width:${mw[i]}%}`; mob+=`${g} .gsp.dm${i}{left:${Math.max(1,x-15).toFixed(1)}%;bottom:${(100-y).toFixed(1)}%;width:30%}`; }); css+='\n'; });
  st.textContent=css+`@media(max-width:560px){${mob}}`+`.garena.dbl[class*=" bg-"] .gplat{display:none}.garena.dbl[class*=" bg-"]{background-size:100% 100%}`; document.head.appendChild(st); }

/* 下雪（Kris 2026-11-02）：用画布画随机的雪花，每一片的位置、大小、下落速度、左右飘的幅度和节奏都不同，一直随机生成，不会看出重复的画面；大的近、快、亮，小的远、慢、淡；风向会缓慢变化 */
(()=>{ let fl=[], last=0, wind=0;
  /* 画得快一点（Kris 2026-11-02：下雪会卡）：雪花先画成几种大小的小图，每帧只贴图，不再每片雪花算阴影 / 光晕；数量也少一些 */
  const SP=[]; for(let k=0;k<6;k++){ const r=.9+k*.62, n=Math.ceil(r*2+8), cv=document.createElement('canvas'); cv.width=cv.height=n; const c=cv.getContext('2d'), h=n/2;
    const gl=c.createRadialGradient(h,h,0,h,h,h); gl.addColorStop(0,'rgba(255,255,255,.9)'); gl.addColorStop(r/h*.8,'rgba(255,255,255,.55)'); gl.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=gl; c.beginPath(); c.arc(h,h,h,0,6.283); c.fill();
    c.fillStyle='#fff'; c.shadowColor='rgba(90,120,180,.6)'; c.shadowBlur=2; c.beginPath(); c.arc(h,h,r,0,6.283); c.fill(); SP.push(cv); }
  const mk=(W,H,top)=>{ const z=Math.random(); return {x:Math.random()*W*1.1-W*.05,y:top?-Math.random()*40-4:Math.random()*H,z,k:Math.min(5,Math.floor(z*z*6)),v:.018+z*.05+Math.random()*.012,a:5+Math.random()*20,ph:Math.random()*6.28,f:.0005+Math.random()*.0012}; };
  const tick=now=>{ requestAnimationFrame(tick); const g=document.querySelector('#battle .garena.wx-snow');
    if(!g){ fl.length=0; return; }
    let cv=g.querySelector(':scope>canvas.wxsn'); if(!cv){ cv=document.createElement('canvas'); cv.className='wxcv wxsn'; g.insertBefore(cv,g.firstChild); }
    const W=g.clientWidth, H=g.clientHeight; if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
    const dt=Math.min(50,last?now-last:16); last=now;
    const want=Math.min(260,Math.round(W*H/3000)); while(fl.length<want) fl.push(mk(W,H,false)); if(fl.length>want) fl.length=want;
    wind=Math.sin(now/7000)*.012+Math.sin(now/2300+1)*.006;                  /* 风向缓慢变化，一阵一阵的 */
    const c=cv.getContext('2d'); c.clearRect(0,0,W,H);
    fl.forEach((d,i)=>{ d.y+=d.v*dt; d.x+=wind*dt*(.4+d.z); const sx=Math.sin(now*d.f+d.ph)*d.a;
      if(d.y>H+8||d.x<-30||d.x>W+30){ fl[i]=mk(W,H,true); return; }
      const im=SP[d.k]; c.globalAlpha=.45+d.z*.5; c.drawImage(im,d.x+sx-im.width/2|0,d.y-im.height/2|0); });
    c.globalAlpha=1; };
  requestAnimationFrame(tick); })();

/* 冰雹（Kris 2026-11-02）：用画布画随机的冰粒，大小、速度、落点都不同，斜着砸下来，落在地面上弹起一小圈碎冰，一直随机生成，不会看出重复的画面 */
(()=>{ let hs=[], im=[], last=0;
  const SP=[]; for(let k=0;k<5;k++){ const r=1.6+k*.7, n=Math.ceil(r*2+8), cv=document.createElement('canvas'); cv.width=cv.height=n; const c=cv.getContext('2d'), h=n/2;
    c.fillStyle='#f4fbff'; c.shadowColor='rgba(80,120,190,.6)'; c.shadowBlur=2; c.beginPath(); c.arc(h,h,r,0,6.283); c.fill(); SP.push(cv); }   /* 冰粒也先画成小图，每帧只贴图（下雪会卡的同一个原因） */
  const mk=(W,H,init)=>{ const z=Math.random(); return {x:Math.random()*W*1.15-W*.1,y:init?Math.random()*H:-Math.random()*60-6,z,r:1.6+z*2.8,k:Math.min(4,Math.floor(z*5)),v:.7+z*.6+Math.random()*.2,gy:H*(.5+Math.random()*.5)}; };
  const tick=now=>{ requestAnimationFrame(tick); const g=document.querySelector('#battle .garena.wx-hail');
    if(!g){ hs.length=0; im.length=0; return; }
    let cv=g.querySelector(':scope>canvas.wxhl'); if(!cv){ cv=document.createElement('canvas'); cv.className='wxcv wxhl'; g.insertBefore(cv,g.firstChild); }
    const W=g.clientWidth, H=g.clientHeight; if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
    const dt=Math.min(50,last?now-last:16); last=now; const slant=.22;
    const want=Math.min(200,Math.round(W*H/4200)); while(hs.length<want) hs.push(mk(W,H,true)); if(hs.length>want) hs.length=want;
    const c=cv.getContext('2d'); c.clearRect(0,0,W,H); c.lineCap='round'; c.strokeStyle='rgba(235,246,255,.7)';
    hs.forEach((d,i)=>{ d.y+=d.v*dt; d.x+=d.v*dt*slant;
      if(d.y>=d.gy||d.x>W+30){ if(d.y>=d.gy&&im.length<30) im.push({x:d.x,y:d.gy,t:now,r:d.r}); hs[i]=mk(W,H,false); return; }
      c.globalAlpha=.5+d.z*.4; c.lineWidth=d.r*.7; c.beginPath(); c.moveTo(d.x-d.v*slant*9,d.y-d.v*9); c.lineTo(d.x,d.y); c.stroke();   /* 一小段拖影 */
      const p=SP[d.k]; c.globalAlpha=.75+d.z*.25; c.drawImage(p,d.x-p.width/2|0,d.y-p.height/2|0); });
    im=im.filter(o=>now-o.t<260); c.fillStyle='#f4fbff'; c.lineWidth=1.2; im.forEach(o=>{ const k=(now-o.t)/260; c.globalAlpha=.7*(1-k); c.beginPath(); c.arc(o.x,o.y,o.r*.8+k*9,Math.PI*1.1,Math.PI*1.9); c.stroke(); c.beginPath(); c.arc(o.x-3-k*7,o.y-k*7,1.1,0,6.283); c.arc(o.x+3+k*7,o.y-k*8,1.1,0,6.283); c.fill(); });   /* 落地：一圈弹起的冰花和两粒碎冰 */
    c.globalAlpha=1; };
  requestAnimationFrame(tick); })();

/* 乱流 / 三角气流（Kris 2026-11-06）：原来是固定的三缕气流循环，看得出一直重复。改用画布随机画：每一缕气流的高度、长短、粗细、速度、弯曲的波形都不同，
   一阵一阵地吹（风势时强时弱），偶尔卷起一个小旋涡，一直随机生成，不会看出重复 */
(()=>{ let ws=[], cu=[], last=0;
  const mk=(W,H,init)=>{ const z=Math.random(); return {x:init?Math.random()*W*1.4-W*.2:W+20+Math.random()*W*.4,y:H*(.06+Math.random()*.8),z,l:40+z*170+Math.random()*60,v:.35+z*.75+Math.random()*.2,w:.8+z*2.2,a:3+Math.random()*10,f:.008+Math.random()*.018,ph:Math.random()*6.28,c:Math.random()<.55?'255,255,255':Math.random()<.5?'228,255,242':'198,246,224'}; };
  const tick=now=>{ requestAnimationFrame(tick); const g=document.querySelector('#battle .garena.wx-wind');
    if(!g){ ws.length=0; cu.length=0; return; }
    let cv=g.querySelector(':scope>canvas.wxwd'); if(!cv){ cv=document.createElement('canvas'); cv.className='wxcv wxwd'; g.insertBefore(cv,g.firstChild); }
    const W=g.clientWidth, H=g.clientHeight; if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
    const dt=Math.min(50,last?now-last:16); last=now;
    const gust=.75+.35*Math.sin(now/1900)+.2*Math.sin(now/730+2);              /* 风势一阵强一阵弱 */
    const want=Math.round(Math.min(60,W*H/9000)*(.7+gust*.4)); while(ws.length<want) ws.push(mk(W,H,ws.length<want*.5&&!last)); if(ws.length>want+6) ws.length=want;
    if(Math.random()<dt/2600&&cu.length<2) cu.push({x:W*(.15+Math.random()*.7),y:H*(.2+Math.random()*.55),r:14+Math.random()*26,t:now,d:1400+Math.random()*900,s:Math.random()<.5?1:-1});   /* 偶尔卷起小旋涡 */
    const c=cv.getContext('2d'); c.clearRect(0,0,W,H); c.lineCap='round';
    ws.forEach((d,i)=>{ d.x-=d.v*dt*gust; if(d.x+d.l<-20){ ws[i]=mk(W,H,false); return; }
      const n=10, al=.35+d.z*.6; c.lineWidth=d.w;
      for(let k=0;k<n;k++){ const p0=k/n, p1=(k+1)/n, x0=d.x+d.l*p0, x1=d.x+d.l*p1, y0=d.y+Math.sin(x0*d.f+d.ph+now/600)*d.a, y1=d.y+Math.sin(x1*d.f+d.ph+now/600)*d.a;
        c.strokeStyle=`rgba(${d.c},${al*Math.sin(Math.PI*(p0+.05))})`; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); } });   /* 头尾淡、中间亮 */
    cu=cu.filter(o=>now-o.t<o.d); cu.forEach(o=>{ const q=(now-o.t)/o.d, a=Math.sin(Math.PI*q)*.45; c.strokeStyle=`rgba(232,255,244,${a})`; c.lineWidth=1.6;
      for(let k=0;k<3;k++){ const r=o.r*(.45+k*.3)*(.7+q*.5), st=o.s*(now/260)+k*2.1; c.beginPath(); c.arc(o.x-q*60,o.y,r,st,st+3.6); c.stroke(); } });
    c.globalAlpha=1; };
  requestAnimationFrame(tick); })();

/* 雨天（Kris 2026-10-31）：用画布画随机的雨滴，每一滴的位置、长短、速度都不同，一直随机生成，不会看出重复的画面。强烈的大雨更密、更大、更快 */
(()=>{ let drops=[], last=0;
  const tick=now=>{ requestAnimationFrame(tick); const g=document.querySelector('#battle .garena.wx-rain,#battle .garena.wx-hrain');
    if(!g){ drops.length=0; return; }
    let cv=g.querySelector(':scope>canvas.wxcv'); if(!cv){ cv=document.createElement('canvas'); cv.className='wxcv'; g.insertBefore(cv,g.firstChild); }
    const W=g.clientWidth, H=g.clientHeight; if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
    const heavy=g.classList.contains('wx-hrain'), dt=Math.min(50,last?now-last:16); last=now;
    const want=Math.round(W*H/(heavy?700:1400)), wind=heavy?.26:.18;
    while(drops.length<want){ const z=Math.random(); drops.push({x:Math.random()*W*1.2,y:Math.random()*H-H,z,l:6+z*(heavy?20:14),v:.55+z*(heavy?1.1:.8),w:z>.6?2.2:1.4}); }
    if(drops.length>want) drops.length=want;
    const c=cv.getContext('2d'); c.clearRect(0,0,W,H); c.lineCap='round';
    drops.forEach(d=>{ d.y+=d.v*dt; d.x-=d.v*dt*wind; if(d.y-d.l>H||d.x<-20){ d.y=-Math.random()*40; d.x=Math.random()*W*1.2; d.z=Math.random(); d.l=6+d.z*(heavy?20:14); d.v=.55+d.z*(heavy?1.1:.8); d.w=d.z>.6?2.2:1.4; }
      c.strokeStyle=`rgba(${225+d.z*30|0},${238+d.z*17|0},255,${.55+d.z*.4})`; c.lineWidth=d.w; c.beginPath(); c.moveTo(d.x,d.y); c.lineTo(d.x+d.l*wind,d.y-d.l); c.stroke(); }); };
  requestAnimationFrame(tick); })();
/* 经验条滑动：战斗记录显示出「X 获得 N 经验」后才动（见 bWin 的 __xp0） */
setInterval(()=>{ try{ const b=typeof B!=='undefined'?B:null; if(!b||!b.__xp0||b.__xpAnim) return; const x0=b.__xp0, lg=document.querySelector('#blog .gsc'); if(!lg) return;
  const row=[...lg.children].find(d=>!d.classList.contains('gfxwait')&&!d.classList.contains('wxpend')&&d.textContent.startsWith(x0.nm+' 获得 ')&&/ 经验/.test(d.textContent)); if(!row) return;
  b.__xpAnim=1; const r=b.mon, to=r.lv>=100?100:Math.round(100*r.exp/need(r.lv)), ups=r.lv-x0.lv, bar=document.querySelector('#battle .ginfo .gxp i'), lvEl=document.querySelector('#battle .gmlv');
  const fin=()=>{ if(b.__xp0===x0){ b.__xp0=null; b.__xpAnim=0; } if(lvEl&&lvEl.isConnected) lvEl.textContent='Lv'+r.lv; };
  if(!bar){ fin(); return; }
  const seg=(a,z,ms,last)=>new Promise(res=>{ bar.parentElement.classList.add('xpgo'); const k=bar.animate([{width:a+'%'},{width:z+'%'}],{duration:ms,easing:last?'cubic-bezier(.2,.7,.3,1)':'cubic-bezier(.45,.05,.7,.95)',fill:'forwards'}); k.onfinish=()=>{ bar.parentElement.classList.remove('xpgo'); res(); }; k.oncancel=res; });   /* 缓动、末端光点（.xpgo） */
  (async()=>{ let cur=x0.pct, lv=x0.lv; for(let i=0;i<ups&&i<5;i++){ await seg(cur,100,Math.max(300,(100-cur)*10)); lv++; xpFlash(bar.parentElement); if(lvEl&&lvEl.isConnected){ lvEl.textContent='Lv'+lv; xpFlip(lvEl); } if(i===0){ const sp=document.querySelector('#bme'); if(sp) lvUpFx(sp); } await new Promise(r=>setTimeout(r,ups>1?220:420)); cur=0; }
    if(ups>5&&lvEl&&lvEl.isConnected) lvEl.textContent='Lv'+r.lv; await seg(cur,to,Math.max(400,(to-cur)*12),1); bar.style.width=to+'%'; fin(); })(); }catch(e){} },120);
/* ===== 升级反馈（Kris 2026-12-25）：对战画面里经验条填满闪金光、等级数字翻转、宝可梦身上冒金色粒子 + 「LEVEL UP!」（结算画面 Kris 说不要，已拿掉） ===== */
function xpFlash(el){ try{ el.animate([{boxShadow:'0 0 0 0 #ffd84a00',filter:'none'},{boxShadow:'0 0 14px 4px #ffd84acc',filter:'brightness(1.6)'},{boxShadow:'0 0 0 0 #ffd84a00',filter:'none'}],{duration:420}); }catch(e){} }
function xpFlip(el){ try{ el.animate([{transform:'rotateX(0)'},{transform:'rotateX(90deg)',offset:.45},{transform:'rotateX(-90deg)',offset:.55},{transform:'rotateX(0)'}],{duration:380}); el.animate([{color:'#e0a000'},{color:''}],{duration:900}); }catch(e){} }
/* 金色粒子往上飘（盖在 el 上面一层 canvas） */
function goldBurst(el,n,big){ const r=el.getBoundingClientRect(); if(!r.width) return; const W=Math.round(r.width*1.6), H=Math.round(r.height*1.7), cv=document.createElement('canvas'); cv.width=W; cv.height=H; cv.className='fxov';
  cv.style.cssText=`position:fixed;left:${r.left+r.width/2-W/2}px;top:${r.top+r.height/2-H*.6}px;width:${W}px;height:${H}px;pointer-events:none;z-index:70`; document.body.appendChild(cv);
  const g=cv.getContext('2d'), P=Array.from({length:n||36},()=>({x:W/2+(Math.random()-.5)*r.width*.9,y:H*.62+(Math.random()-.2)*r.height*.45,vy:-(.6+Math.random()*1.6)*(big?1.4:1),vx:(Math.random()-.5)*.6,s:1+Math.random()*(big?3:2),d:Math.random()*300})), t0=performance.now(), T=1300;
  const f=now=>{ const t=now-t0; g.clearRect(0,0,W,H); if(t>T){ cv.remove(); return; } P.forEach(p=>{ const k=Math.max(0,t-p.d); if(!k) return; const q=k/(T-p.d), x=p.x+p.vx*k*.06+Math.sin(k/120+p.d)*3, y=p.y+p.vy*k*.09; g.globalAlpha=Math.max(0,1-q); const tw=(Math.floor(k/90)%2)?1:.6;
      g.fillStyle=q<.3?'#fff6c0':'#ffd23a'; g.fillRect(x-p.s,y-p.s*tw,p.s*2,p.s*2*tw); g.fillStyle='#fff'; if(p.s>2) g.fillRect(x-.5,y-p.s*1.8,1,p.s*3.6); }); g.globalAlpha=1; requestAnimationFrame(f); }; requestAnimationFrame(f); }
/* 对战画面里我方那只升级：金光 + 粒子 + 头上「LEVEL UP!」 */
function lvUpFx(img){ goldBurst(img,40,1); try{ img.animate([{filter:'none'},{filter:'drop-shadow(0 0 10px #ffd84a) brightness(1.35)',offset:.3},{filter:'none'}],{duration:1000}); }catch(e){}
  const r=img.getBoundingClientRect(), t=document.createElement('div'); t.className='lvupx'; t.textContent='LEVEL UP!'; t.style.left=(r.left+r.width/2)+'px'; t.style.top=(r.top+r.height*.1)+'px'; document.body.appendChild(t); setTimeout(()=>t.remove(),1500); window.__lvFxEnd=performance.now()+1550; }   /* __lvFxEnd：升级特效播到什么时候，打赢后收回宝可梦要等它播完 */
function bWin(){
  const b=B, c=b.cfg; saveActive(); b.log.push('胜利！');
  const parts=[...b.part].map(mon).filter(Boolean), each=Math.max(1,Math.floor(b.xp/Math.max(1,parts.length)));
  /* 经验条（Kris 2026-12-25）：先停在打之前的位置，等战斗记录显示「获得 N 经验」那句才滑过去（升级的话先滑满、再从 0 滑到新位置） */
  { const r=b.mon; if(r&&parts.includes(r)) b.__xp0={lv:r.lv,pct:r.lv>=100?100:Math.round(100*r.exp/need(r.lv)),nm:SP[r.id][0]}; }
  parts.forEach(m=>{ const lv0=m.lv, s0=lvStats(m), up=addExp(m,each); bond(m,3); b.log.push(`${SP[m.id][0]} 获得 ${each} 经验`+(up?`，升到 Lv${m.lv}！`:'')); if(up&&c.kind==='wild'&&typeof lvUpPop==='function') lvUpPop(m,lv0,s0); });
  /* 升级后，对战画面里那只（对战用的复制品）也跟着换成新等级、新最大 HP（多出来的 HP 直接加上）——以前要等这场打完才更新（Kris 2026-12-24） */
  (b.party||[]).forEach((p,i)=>{ const r=p&&p.real; if(!r||!p.me||p.me.lv===r.lv) return; const ox=p.mx; p.me.lv=r.lv; p.me.exp=r.exp; const nx=maxhp(p.me); if(!(nx>0)) return; p.mx=nx; if(p.mh>0) p.mh=Math.max(1,Math.min(nx,p.mh+(nx-ox))); if(i===b.cur){ b.me=p.me; b.mx=p.mx; b.mh=p.mh; } });
  S.stats.won++; S.wins++; prog('won'); { const al=b.foes.reduce((a,f)=>a+f.lv,0)/b.foes.length; b.log.push(tgain(Math.max(2,Math.round(al*.5+3))*(c.kind==='wild'?1:2))); } if(learnMsgs.length){ b.log.push(learnMsgs.join('，')); learnMsgs=[]; }
  if(c.kind==='wild'){ const v=wildStar(1); if(v) b.log.push(`星尘 +${v}`); }
  if(c.reward){ give(c.reward); b.log.push('奖励：'+rtext(c.reward)); }
  if(c.onWin){ const x=c.onWin(); if(x) b.log.push(x); }
  if(c.kind==='wild'){ b.log.push(`${SP[b.foe.id][0]} 虚弱了，可以尝试捕捉。`); b.over='catch'; } else b.over='end';
  bRender();
}
$('#battle').addEventListener('click',e=>{ if(e.target.matches&&e.target.matches('.bpop[data-dpx]')&&typeof D!=='undefined'&&D&&!D.busy){ D.menu='main'; return dRender(); } if(e.target.matches&&e.target.matches('.bpop[data-bpx]')&&B&&!B.busy){ B.menu='main'; return bRender(); }   /* 点弹窗外面关掉 */
  const x=e.target.closest('[data-m]'); if(!x) return; const m=x.dataset.m;
  
  if(m==='monclose'){ dexOpen=false; monOpen=false; starterMode=false; xchConfirm=''; $('#modal').hidden=true; return render(); }
  if(m.startsWith('dn:')){ navDex(m==='dn:next'?1:-1); return; }
  if(m==='nurok'){ $('#modal').hidden=true; B=null; render(); return; }
  if(m==='lall'){ S.mons.forEach(x=>{ x.lnew=[]; x.pf=[]; }); save(); learnDone(sel); return; }   /* 一键关闭：所有宝可梦的学习提示都不再弹，没处理的「想学会」还留在宝可梦详情里 */
  if(m.startsWith('lrep:')){ const [,u,i,id]=m.split(':').map(Number), mm=mon(u); if(mm){ toast(`${SP[mm.id][0]} 忘记了 ${MV[mm.mv[i]][0]}，学会了 ${MV[id][0]}`); mm.mv[i]=id; mm.pend=(mm.pend||[]).filter(x=>x!==id); mm.pf=(mm.pf||[]).filter(x=>x!==id); save(); } learnPop(u); return; }
  if(m.startsWith('lskip:')){ const [,u,id]=m.split(':').map(Number), mm=mon(u); if(mm){ mm.pend=(mm.pend||[]).filter(x=>x!==id); mm.pf=(mm.pf||[]).filter(x=>x!==id); save(); } learnPop(u); return; }
  if(m.startsWith('sigpop:')){ sigPop(+m.split(':')[1]); return; }
  if(m.startsWith('sigback:')){ sigPopFor=null; showMon(+m.split(':')[1]); return; }
  if(m.startsWith('tmpop:')){ tmLF={q:'',t:'',c:''}; tmPop(+m.split(':')[1]); return; }
  if(m.startsWith('tmback:')){ tmPopFor=null; showMon(+m.split(':')[1]); return; }
  if(m.startsWith('evoask:')){ evoAsk(+m.split(':')[1]); return; }
  if(m.startsWith('evoback:')){ showMon(+m.split(':')[1]); return; }
  if(m.startsWith('evoyes:')){ const [,u,to]=m.split(':'); evoAsking=null; const mm=mon(+u); if(mm) evolve(mm,+to); else { $('#modal').hidden=true; } return; }
  if(m.startsWith('evono:')){ const mm=mon(+m.split(':')[1]); evoAsking=null; if(mm){ mm.evoSkip=mm.lv; save(); } $('#modal').hidden=true; B=null; render(); return; }
  if(m.startsWith('dg:')){ dexForm=0; dexDetail(+m.slice(3)); return; }
  if(m==='evoclose'){ dexOpen=false; { const eu=evoLearnUid; evoLearnUid=null; if(eu&&mon(eu)){ render(); return learnPop(eu); } } { const g0=$('#dgrid'), dy=g0?g0.scrollTop:0; render(); const g1=$('#dgrid'); if(g1&&dy) g1.scrollTop=dy; }   /* 关掉图鉴详情：图鉴列表停在原来的位置，不跳回顶部（Kris 2026-12-23） */ if(monOpen&&mon(sel)&&!B) return showMon(sel); $('#modal').hidden=true; return; }
  if(m==='evodebug'){ const id=+x.dataset.id, ov=+(($('#dlv')||{}).value||0), lv=ov?Math.max(1,Math.min(100,ov)):rollLv(id,'pull'); S.mons.push({uid:S.nuid++,id,lv,exp:0,fr:0,shiny:!!x.dataset.shiny,g:gRoll(id)}); toast((x.dataset.shiny?'异色 ':'')+SP[id][0]+` Lv${lv} 加入了牧场`); save(); return; }
  if(m.startsWith('stgo:')){ chooseStarter(+m.slice(5)); return; }
  if(m.startsWith('sn:')){ const L=STARTER_ALL, k=L.indexOf(stId); starterDetail(L[(k+(m==='sn:next'?1:-1)+L.length)%L.length]); return; }
  if(!B) return;
  if(B.busy) return;
  if(m.startsWith('bsel:')){ const k=m.slice(5); if(B.over==='catch'&&S.items[k]>0){ B.ball=k; B.menu='main'; bRender(); } return; }
  if(m.startsWith('bsort:')){ B_SORT=m.slice(6); bRender(); return; }
  if(m==='done'){ S.mons=S.mons.filter(x=>!x.test); if(B.cfg.kind==='wild'&&(B.over==='catch'||(B.over==='end'&&B.fh<=0))) S.wild=S.wild.filter(w=>w.wid!==B.cfg.wid); const nx=B.over==='end'&&B.fh<=0?B.cfg.next:null; B=null; $('#modal').hidden=true; if(nx) return nx(); return render(); }   /* 连战：赢了就接下一场 */
  if(m==='ball'){ const key=B.ball||'ball'; if(monCnt()>=monCap()) return toast(capMsg()); if(!(S.items[key]>0)) return; S.items[key]--; lifeAdd('ball'); B.thr=(B.thr||0)+1; const bn=ITEMS[key][0]; const p=catchP(B,key); S.cb=0; const ok=Math.random()<p, b0=B; B.busy=true;
    return catchAnim(key,ok,()=>{ if(B!==b0) return; B.busy=false;
    if(ok){ const f=B.foe; const cid=fcBase(f._oid||f.id), c0={owned:S.mons.some(x=>x.id===cid&&!!x.shiny===!!f.shiny),nw:!(S.dex&&S.dex[cid]),snw:!!f.shiny&&!(S.dexS&&S.dexS[cid]),tl:S.tl||1}; const nm={uid:S.nuid++,id:fcBase(f._oid||f.id),lv:f.lv,exp:0,shiny:!!f.shiny,g:f.g,ball:key}; if(key==='b_friend') nm.fr=200; if(key==='b_luxury') nm.fr=20; if(key!=='b_heal'){ const r=B.fx>0?B.fh/B.fx:1; if(r<1) nm.hpr=Math.max(.01,r); if(f.sta) nm.sta=f.sta==='tox'?'psn':f.sta; }   /* 抓到的时候剩多少 HP、什么异常状态就带过来（治愈球回满） */ S.mons.push(nm); S.stats.caught++; prog('caught'); const wst=wildStar(catchStar()); B.log.push(tgain(5)); B.log.push(`${key==='b_master'||key==='b_origin'?`${bn}发出紫色的光芒……`:`${bn}摇了三下……`}捕捉成功！${SP[nm.id][0]} 加入了牧场。`); S.wild=S.wild.filter(w=>w.wid!==B.cfg.wid); B.over='end'; B.caughtOK=1; if(wst) B.log.push(`星尘 +${wst}`); B.catchPop={nm,c0,key,thr:B.thr||1,stars:wst}; } else { B.log.push(`${bn}打开了，它挣脱了！`); if(Math.random()<fleeP(B)){ B.log.push(`${SP[B.foe.id][0]} 逃走了……`); S.wild=S.wild.filter(w=>w.wid!==B.cfg.wid); B.over='end'; B.fled=1; } } bRender(); if(B&&B.caughtOK){ const f=document.querySelector('#bfoe'); if(f) f.style.visibility='hidden'; }
    if(B&&B.catchPop){ const P=B.catchPop; B.catchPop=null; WCP_ST(()=>wildCatchPop(P),450); }   /* 用载入时的 setTimeout：这时可能正在放特效，特效会临时换掉 setTimeout 改时间 */
    if(B&&B.fled){ const f=document.querySelector('#bfoe'); if(f){ try{ f.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(-8%) translateY(-6%)',opacity:1,offset:.2},{transform:'translateX(60%)',opacity:0}],{duration:700,fill:'forwards',composite:'add'}); }catch(e){} setTimeout(()=>{ if(f) f.style.visibility='hidden'; },700); } } }); }   /* 逃走：往后一跳、跑出画面 */
  if(m==='shift:yes'){ if(B&&B.shift){ B.menu='party'; bRender(); } return; }
  if(m==='shift:no'){ if(B&&B.shift) bSendNext(); return; }
  if(m==='plpop'){ if(e&&e.target&&e.target.closest('.plbox')&&!e.target.closest('button[data-m="plpop"]')) return; B.plPop=!B.plPop; return bRender(); }
  if(m.startsWith('menu:')){ B.menu=m.slice(5); return bRender(); }
  if(m.startsWith('sw:')) return bSwitch(+m.slice(3));
  if(m.startsWith('mega:')||m==='dyn'||m==='tera'||m==='z') return bGimmick(m);
  bTurn(m==='run'||m==='s'||m.startsWith('i:')||m.startsWith('pl:')?m:+m);
});

/* ---------- bag ---------- */
let bagTab='items', tmF={q:'',t:'',c:'',n:40};
const BAGTABS=[['items','道具'],['berry','树果'],['med','药品'],['hold','携带道具'],['mega','超级石'],['gem','宝石'],['sig','专属道具'],['mint','性格薄荷'],['mochi','粘糕'],['ball','精灵球'],['evo','进化道具'],['tm','技能机器 TM'],['key','手环 / 腕带']];
/* 背包大类（Kris 2026-12-24）：左边只放 6 个大类，点进去上面再切小分页 */
const BAGCAT=[['use','道具',['items','med','mochi','mint']],['ball','精灵球',['ball']],['evo','进化',['evo','mega','gem','sig','key']],['hold','携带',['hold']],['mat','材料',['berry']],['tm','招式学习器',['tm']]];
const bagCatOf=t=>BAGCAT.find(c=>c[2].includes(t))||BAGCAT[0];
const evoFor=(m,k)=>(EVO[m.id]||[]).find(x=>(x.k==='item'&&'i'+x.item===k)||(x.k==='trade'&&k==='link'));

});
__PART('11-battle-result#3',function(){
/* 变化招式（Kris 2026-10-28）：防御 / 辅助招式。数据来自 PokeAPI：121 个变化招式（能力提升 / 降低、回复、异常状态、守住、天气、反射壁 / 光墙），升级学会，和 49 个 TM（编号 301 起）。 */
const MVN={"14":["剑舞","一般",0,101,20],"28":["泼沙","地面",0,100,15],"39":["摇尾巴","一般",0,100,30],"43":["瞪眼","一般",0,100,30],"45":["叫声","一般",0,100,40],"47":["唱歌","一般",0,55,15],"48":["超音波","一般",0,55,20],"73":["寄生种子","草",0,90,10],"74":["生长","一般",0,101,20],"77":["毒粉","毒",0,75,35],"78":["麻痹粉","草",0,75,30],"79":["催眠粉","草",0,75,15],"81":["吐丝","虫",0,95,40],"86":["电磁波","电",0,90,20],"92":["剧毒","毒",0,90,10],"95":["催眠术","超能力",0,60,20],"96":["瑜伽姿势","超能力",0,101,40],"97":["高速移动","超能力",0,101,30],"103":["刺耳声","一般",0,85,40],"104":["影子分身","一般",0,101,15],"105":["自我再生","一般",0,101,5],"106":["变硬","一般",0,101,30],"107":["变小","一般",0,101,10],"108":["烟幕","一般",0,100,20],"109":["奇异之光","幽灵",0,100,10],"110":["缩入壳中","水",0,101,40],"111":["变圆","一般",0,101,40],"112":["屏障","超能力",0,101,20],"113":["光墙","超能力",0,101,30],"114":["黑雾","冰",0,101,30],"115":["反射壁","超能力",0,101,20],"133":["瞬间失忆","超能力",0,101,20],"134":["折弯汤匙","超能力",0,80,15],"135":["生蛋","一般",0,101,5],"137":["大蛇瞪眼","一般",0,100,30],"139":["毒瓦斯","毒",0,90,40],"142":["恶魔之吻","一般",0,75,10],"147":["蘑菇孢子","草",0,100,15],"148":["闪光","一般",0,100,20],"151":["溶化","毒",0,101,20],"156":["睡觉","超能力",0,101,5],"159":["棱角化","一般",0,101,30],"178":["棉孢子","草",0,100,40],"182":["守住","一般",0,101,10],"184":["鬼面","一般",0,100,10],"186":["天使之吻","妖精",0,75,10],"187":["腹鼓","一般",0,101,10],"197":["看穿","格斗",0,101,5],"201":["沙暴","岩石",0,101,10],"203":["挺住","一般",0,101,10],"204":["撒娇","妖精",0,100,20],"207":["虚张声势","一般",0,85,15],"208":["喝牛奶","一般",0,101,5],"230":["甜甜香气","一般",0,100,20],"234":["晨光","一般",0,101,5],"235":["光合作用","草",0,101,5],"236":["月光","妖精",0,101,5],"240":["求雨","水",0,101,5],"241":["大晴天","火",0,101,5],"254":["蓄力","一般",0,101,20],"258":["冰雹","冰",0,101,10],"260":["吹捧","恶",0,100,15],"261":["鬼火","火",0,85,15],"268":["充电","电",0,101,20],"294":["萤火","虫",0,101,20],"297":["羽毛舞","飞行",0,100,15],"298":["摇晃舞","一般",0,100,20],"303":["偷懒","一般",0,101,5],"313":["假哭","恶",0,100,20],"319":["金属音","钢",0,85,40],"320":["草笛","草",0,55,15],"321":["挠痒","一般",0,100,20],"322":["宇宙力量","超能力",0,101,20],"334":["铁壁","钢",0,101,15],"336":["长嚎","一般",0,101,40],"339":["健美","格斗",0,101,20],"347":["冥想","超能力",0,101,20],"349":["龙之舞","龙",0,101,20],"355":["羽栖","飞行",0,101,5],"397":["岩石打磨","岩石",0,101,20],"417":["诡计","恶",0,101,20],"445":["诱惑","一般",0,100,20],"455":["防御指令","虫",0,101,10],"456":["回复指令","虫",0,101,10],"464":["暗黑洞","恶",0,50,10],"468":["磨爪","恶",0,101,15],"475":["身体轻量化","钢",0,101,15],"483":["蝶舞","虫",0,101,20],"489":["盘蜷","毒",0,101,20],"504":["破壳","一般",0,101,15],"508":["换档","钢",0,101,10],"526":["自我激励","一般",0,101,30],"538":["棉花防守","草",0,101,10],"568":["战吼","一般",0,100,30],"575":["抛下狠话","恶",0,100,20],"588":["王者盾牌","钢",0,101,10],"589":["和睦相处","一般",0,101,20],"590":["密语","一般",0,101,20],"596":["尖刺防守","草",0,101,10],"598":["怪异电波","电",0,100,15],"599":["毒液陷阱","毒",0,100,20],"601":["大地掌控","妖精",0,101,10],"602":["磁场操控","电",0,101,20],"608":["圆瞳","妖精",0,100,30],"659":["集沙","地面",0,101,5],"661":["碉堡","毒",0,101,10],"672":["毒丝","毒",0,100,20],"674":["辅助齿轮","钢",0,101,20],"694":["极光幕","冰",0,101,20],"715":["泪眼汪汪","一般",0,101,20],"747":["大快朵颐","一般",0,101,10],"748":["背水一战","格斗",0,101,5],"749":["沥青射击","岩石",0,100,15],"775":["魂舞烈音爆","龙",0,101,5],"792":["拦堵","恶",0,101,10],"811":["指导","格斗",0,101,10],"852":["线阱","虫",0,101,10],"868":["甩肉","一般",0,101,10],"882":["大扫除","一般",0,101,10],"883":["雪景","冰",0,101,10],"908":["火焰守护","火",0,101,10]};
Object.assign(MV,MVN);
const MVS={"14":{"k":"stat","w":0,"s":{"atk":2}},"28":{"k":"stat","w":1,"s":{"acc":-1}},"39":{"k":"stat","w":1,"s":{"def":-1}},"43":{"k":"stat","w":1,"s":{"def":-1}},"45":{"k":"stat","w":1,"s":{"atk":-1}},"47":{"k":"ail","a":"slp"},"48":{"k":"ail","a":"cnf"},"73":{"k":"ail","a":"seed"},"74":{"k":"stat","w":0,"s":{"atk":1,"spa":1}},"77":{"k":"ail","a":"psn"},"78":{"k":"ail","a":"par"},"79":{"k":"ail","a":"slp"},"81":{"k":"stat","w":1,"s":{"spe":-2}},"86":{"k":"ail","a":"par"},"92":{"k":"ail","a":"tox"},"95":{"k":"ail","a":"slp"},"96":{"k":"stat","w":0,"s":{"atk":1}},"97":{"k":"stat","w":0,"s":{"spe":2}},"103":{"k":"stat","w":1,"s":{"def":-2}},"104":{"k":"stat","w":0,"s":{"eva":1}},"105":{"k":"heal","p":0.5},"106":{"k":"stat","w":0,"s":{"def":1}},"107":{"k":"stat","w":0,"s":{"eva":2}},"108":{"k":"stat","w":1,"s":{"acc":-1}},"109":{"k":"ail","a":"cnf"},"110":{"k":"stat","w":0,"s":{"def":1}},"111":{"k":"stat","w":0,"s":{"def":1}},"112":{"k":"stat","w":0,"s":{"def":2}},"113":{"k":"scr","t":"spec"},"114":{"k":"haze"},"115":{"k":"scr","t":"phys"},"133":{"k":"stat","w":0,"s":{"spd":2}},"134":{"k":"stat","w":1,"s":{"acc":-1}},"135":{"k":"heal","p":0.5},"137":{"k":"ail","a":"par"},"139":{"k":"ail","a":"psn"},"142":{"k":"ail","a":"slp"},"147":{"k":"ail","a":"slp"},"148":{"k":"stat","w":1,"s":{"acc":-1}},"151":{"k":"stat","w":0,"s":{"def":2}},"156":{"k":"rest"},"159":{"k":"stat","w":0,"s":{"atk":1}},"178":{"k":"stat","w":1,"s":{"spe":-2}},"182":{"k":"prot"},"184":{"k":"stat","w":1,"s":{"spe":-2}},"186":{"k":"ail","a":"cnf"},"187":{"k":"cost","p":0.5,"s":{"atk":6}},"197":{"k":"prot"},"201":{"k":"wx","w":"sand"},"203":{"k":"endure"},"204":{"k":"stat","w":1,"s":{"atk":-2}},"207":{"k":"swag","s":{"atk":2}},"208":{"k":"heal","p":0.5},"230":{"k":"stat","w":1,"s":{"eva":-2}},"234":{"k":"heal","p":0.5},"235":{"k":"heal","p":0.5},"236":{"k":"heal","p":0.5},"240":{"k":"wx","w":"rain"},"241":{"k":"wx","w":"sun"},"254":{"k":"stat","w":0,"s":{"def":1,"spd":1}},"258":{"k":"wx","w":"hail"},"260":{"k":"swag","s":{"spa":1}},"261":{"k":"ail","a":"brn"},"268":{"k":"stat","w":0,"s":{"spd":1}},"294":{"k":"stat","w":0,"s":{"spa":3}},"297":{"k":"stat","w":1,"s":{"atk":-2}},"298":{"k":"ail","a":"cnf"},"303":{"k":"heal","p":0.5},"313":{"k":"stat","w":1,"s":{"spd":-2}},"319":{"k":"stat","w":1,"s":{"spd":-2}},"320":{"k":"ail","a":"slp"},"321":{"k":"stat","w":1,"s":{"atk":-1,"def":-1}},"322":{"k":"stat","w":0,"s":{"def":1,"spd":1}},"334":{"k":"stat","w":0,"s":{"def":2}},"336":{"k":"stat","w":0,"s":{"atk":1}},"339":{"k":"stat","w":0,"s":{"atk":1,"def":1}},"347":{"k":"stat","w":0,"s":{"spa":1,"spd":1}},"349":{"k":"stat","w":0,"s":{"atk":1,"spe":1}},"355":{"k":"heal","p":0.5},"397":{"k":"stat","w":0,"s":{"spe":2}},"417":{"k":"stat","w":0,"s":{"spa":2}},"445":{"k":"stat","w":1,"s":{"spa":-2}},"455":{"k":"stat","w":0,"s":{"def":1,"spd":1}},"456":{"k":"heal","p":0.5},"464":{"k":"ail","a":"slp"},"468":{"k":"stat","w":0,"s":{"atk":1,"acc":1}},"475":{"k":"stat","w":0,"s":{"spe":2}},"483":{"k":"stat","w":0,"s":{"spa":1,"spd":1,"spe":1}},"489":{"k":"stat","w":0,"s":{"atk":1,"def":1,"acc":1}},"504":{"k":"stat","w":0,"s":{"def":-1,"spd":-1,"atk":2,"spa":2,"spe":2}},"508":{"k":"stat","w":0,"s":{"atk":1,"spe":2}},"526":{"k":"stat","w":0,"s":{"atk":1,"spa":1}},"538":{"k":"stat","w":0,"s":{"def":3}},"568":{"k":"stat","w":1,"s":{"atk":-1,"spa":-1}},"575":{"k":"stat","w":1,"s":{"atk":-1,"spa":-1}},"588":{"k":"prot"},"589":{"k":"stat","w":1,"s":{"atk":-1}},"590":{"k":"stat","w":1,"s":{"spa":-1}},"596":{"k":"prot"},"598":{"k":"stat","w":1,"s":{"spa":-2}},"599":{"k":"stat","w":1,"s":{"atk":-1,"spa":-1,"spe":-1}},"601":{"k":"stat","w":0,"s":{"spa":2,"spd":2,"spe":2}},"602":{"k":"stat","w":0,"s":{"def":1,"spd":1}},"608":{"k":"stat","w":1,"s":{"atk":-1}},"659":{"k":"heal","p":0.5},"661":{"k":"prot"},"672":{"k":"stat","w":1,"s":{"spe":-1}},"674":{"k":"stat","w":0,"s":{"atk":1,"spa":1}},"694":{"k":"scr","t":"both"},"715":{"k":"stat","w":1,"s":{"atk":-1,"spa":-1}},"747":{"k":"stat","w":0,"s":{"def":2}},"748":{"k":"stat","w":0,"s":{"atk":1,"def":1,"spa":1,"spd":1,"spe":1}},"749":{"k":"stat","w":1,"s":{"spe":-1}},"775":{"k":"cost","p":0.33,"s":{"atk":1,"def":1,"spa":1,"spd":1,"spe":1}},"792":{"k":"prot"},"811":{"k":"stat","w":0,"s":{"atk":1,"def":1}},"852":{"k":"prot"},"868":{"k":"cost","p":0.5,"s":{"atk":2,"spa":2,"spe":2}},"882":{"k":"stat","w":0,"s":{"atk":1,"spe":1}},"883":{"k":"wx","w":"hail"},"908":{"k":"prot"}};

});
__PART('11-battle-result#4',function(){
const TMX={"301":14,"302":47,"303":86,"304":92,"305":97,"306":103,"307":104,"308":109,"309":111,"310":113,"311":114,"312":115,"313":133,"314":135,"315":148,"316":156,"317":182,"318":184,"319":197,"320":201,"321":203,"322":204,"323":207,"324":230,"325":240,"326":241,"327":258,"328":261,"329":268,"330":297,"331":313,"332":319,"333":322,"334":334,"335":339,"336":347,"337":349,"338":355,"339":397,"340":417,"341":445,"342":468,"343":526,"344":590,"345":598,"346":599,"347":694,"348":811,"349":883};
Object.assign(TMS,TMX);
/* TM 编号改成和原作（朱 / 紫）一样（Kris 2026-11-03）：原作有这个 TM 的招式用原作编号；原作没有 TM 的（变化招式等）排在 301 起。旧存档里已有的 TM 按招式换成新编号（S.tmv=2 只换一次） */
(function(){ const OLD=Object.assign({},TMS), NEW={"1":36,"2":204,"3":313,"4":97,"5":189,"6":184,"7":182,"8":424,"9":422,"10":423,"11":352,"13":491,"14":512,"15":522,"16":60,"17":109,"18":168,"19":574,"20":885,"21":884,"22":886,"23":451,"24":83,"25":263,"26":342,"27":332,"28":523,"29":506,"30":555,"31":232,"32":129,"33":345,"34":196,"35":341,"36":317,"37":577,"38":488,"39":490,"40":314,"41":500,"44":525,"45":474,"46":419,"47":203,"48":521,"49":241,"50":240,"51":201,"52":883,"53":684,"54":473,"55":91,"56":331,"57":206,"58":280,"59":428,"60":369,"61":421,"62":492,"63":706,"64":339,"65":403,"66":34,"67":7,"68":9,"69":8,"71":402,"73":409,"74":115,"75":113,"76":350,"77":127,"78":337,"79":605,"82":86,"83":398,"84":707,"85":156,"86":157,"88":14,"89":776,"93":430,"94":399,"95":141,"96":598,"97":19,"99":442,"100":349,"101":408,"102":441,"104":334,"105":404,"106":529,"107":261,"108":242,"110":710,"111":202,"112":396,"114":247,"115":406,"117":304,"118":257,"119":412,"120":94,"123":57,"124":861,"125":53,"126":85,"127":583,"128":133,"129":347,"131":676,"133":414,"135":58,"140":417,"141":126,"142":56,"143":59,"147":528,"148":188,"149":89,"150":444,"151":566,"152":416,"153":307,"154":308,"155":338,"156":200,"157":315,"158":411,"159":437,"160":542,"162":405,"163":63,"164":413,"165":394,"166":87,"167":370,"168":76,"169":434,"170":796,"171":851,"173":268,"174":114,"175":92,"176":328,"179":479,"181":282,"182":450,"184":410,"185":679,"186":667,"187":333,"188":503,"190":669,"191":253,"192":264,"193":311,"194":803,"195":807,"196":812,"197":814,"198":809,"199":808,"200":799,"201":802,"204":38,"206":572,"207":915,"208":250,"209":330,"210":916,"211":527,"212":813,"213":811,"214":482,"215":815,"216":297,"217":248,"218":797,"219":806,"220":800,"221":675,"222":784,"223":319,"227":914,"228":917,"229":918,"301":42,"302":120,"303":279,"304":340,"305":371,"306":440,"307":595,"308":4,"309":6,"310":318,"311":325,"312":466,"313":246,"314":305,"315":443,"316":138,"317":509,"318":458,"319":299,"320":530,"321":480,"322":524,"323":276,"324":252,"325":660,"326":13,"327":130,"328":161,"329":80,"330":143,"331":438,"332":47,"333":103,"334":104,"335":111,"336":135,"337":148,"338":197,"339":207,"340":230,"341":258,"342":322,"343":355,"344":397,"345":445,"346":468,"347":526,"348":590,"349":599,"350":694,"351":245}; for(const k in TMS) delete TMS[k]; Object.assign(TMS,NEW);
  if((S.tmv||1)<2){ const by={}; for(const n in NEW) by[NEW[n]]=n; const o=S.tm||{}, nt={}; for(const k in o){ const mv=OLD[k]; if(mv&&by[mv]) nt[by[mv]]=1; } S.tm=nt; S.tmv=2; } })();
/* 升级 / 蛋招式 / 教招式学到的招式也做成 TM（Kris 2026-11-05）：编号 401 起，共 220 张。只有一系宝可梦能学的专属招式（按官方资料）、挣扎不做。2026-12-09 起照官方资料限制谁能学（见 tmOK）；取得方式和价钱跟现有 TM 一样 */
const TMY={"401": 1, "402": 3, "403": 5, "404": 10, "405": 11, "406": 15, "407": 16, "408": 17, "409": 20, "410": 21, "411": 22, "412": 23, "413": 24, "414": 25, "415": 28, "416": 29, "417": 30, "418": 31, "419": 33, "420": 35, "421": 37, "422": 39, "423": 40, "424": 41, "425": 43, "426": 44, "427": 45, "428": 48, "429": 51, "430": 52, "431": 55, "432": 61, "433": 62, "434": 64, "435": 65, "436": 66, "437": 70, "438": 71, "439": 72, "440": 73, "441": 74, "442": 75, "443": 77, "444": 78, "445": 79, "446": 81, "447": 84, "448": 88, "449": 93, "450": 95, "451": 96, "452": 98, "453": 99, "454": 105, "455": 106, "456": 107, "457": 108, "458": 110, "459": 112, "460": 122, "461": 123, "462": 124, "463": 128, "464": 136, "465": 137, "466": 139, "467": 144, "468": 146, "469": 147, "470": 151, "471": 152, "472": 153, "473": 154, "474": 158, "475": 159, "476": 163, "477": 167, "478": 172, "479": 173, "480": 178, "481": 181, "482": 183, "483": 185, "484": 186, "485": 187, "486": 190, "487": 192, "488": 198, "489": 205, "490": 208, "491": 209, "492": 210, "493": 211, "495": 223, "496": 224, "497": 225, "498": 228, "499": 229, "500": 231, "501": 233, "502": 234, "503": 235, "504": 236, "505": 237, "506": 238, "507": 239, "508": 249, "509": 254, "510": 260, "511": 284, "512": 291, "513": 292, "514": 294, "515": 298, "516": 303, "517": 306, "518": 309, "519": 310, "520": 320, "521": 321, "522": 323, "523": 326, "524": 336, "525": 343, "526": 348, "527": 351, "529": 358, "530": 359, "531": 362, "532": 364, "533": 365, "534": 372, "535": 387, "536": 389, "537": 395, "538": 400, "539": 401, "540": 407, "541": 418, "542": 420, "543": 425, "544": 427, "545": 435, "546": 436, "547": 439, "548": 452, "549": 453, "550": 457, "551": 475, "552": 481, "553": 483, "554": 485, "555": 489, "556": 496, "557": 497, "558": 499, "559": 504, "560": 508, "561": 510, "562": 514, "563": 517, "564": 532, "565": 533, "566": 534, "567": 536, "568": 538, "569": 539, "570": 541, "571": 552, "572": 556, "575": 560, "576": 562, "577": 565, "578": 568, "579": 570, "580": 573, "581": 575, "582": 576, "583": 582, "584": 584, "585": 585, "586": 586, "587": 589, "588": 594, "589": 596, "590": 602, "591": 608, "592": 609, "593": 611, "594": 612, "595": 663, "596": 664, "597": 665, "598": 670, "599": 674, "600": 680, "601": 681, "602": 682, "603": 692, "604": 693, "605": 715, "606": 716, "608": 746, "609": 747, "610": 754, "611": 755, "612": 785, "613": 789, "614": 798, "615": 804, "616": 805, "618": 833, "619": 834, "620": 838, "621": 853, "622": 854, "623": 863, "625": 882, "626": 894, "627": 895};
Object.assign(TMS,TMY);
/* 只有神兽 / 幻兽能学的招式也不做 TM（神圣之火、精神突进、交错火焰、交错闪电、自然之怒、神秘之力、大灾难；Kris 2026-11-05）。已经拿到的这几张从存档里拿掉 */
{ const _cl=()=>{ try{ if(S&&S.tm) for(const k in S.tm) if(!TMS[k]) delete S.tm[k]; }catch(e){} }; _cl(); setTimeout(_cl,800); }

});
__PART('11-battle-result#5',function(){
 const TMBIT=(()=>{ const o={}; TMC.m.forEach((id,i)=>o[id]=i); return o; })(), TMCACHE={};
function tmBits(sid){ if(TMCACHE[sid]!==undefined) return TMCACHE[sid]; const s=TMC.d[sid]; if(!s) return TMCACHE[sid]=null; const bin=atob(s), a=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) a[i]=bin.charCodeAt(i); return TMCACHE[sid]=a; }
/* 能学哪些 TM（Kris 2026-12-09：以前「升级 / 蛋 / 教招式做成的 TM」所有宝可梦都能学，小火龙能学水枪不合理）：
   改成照官方资料（PokeAPI，历代任何方式——升级、蛋招式、教招式、招式学习器——学得到的才算）。没有资料的特殊形态照原本的宝可梦；以前已经学会的招式不会被拿掉 */
const tmlBits=sid=>{ if(TMLC[sid]!==undefined) return TMLC[sid]; const k=TML.r[sid]||sid, s=TML.d[k]; if(!s) return TMLC[sid]=null; const bin=atob(s), a=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) a[i]=bin.charCodeAt(i); return TMLC[sid]=a; };
const tmOK=(m,id)=>{ if(isDgId(m.id)) return false; if(window.WKS_&&window.WKS_[id]) return window.WKS_[id](m);
  const b=tmlBits(m.id)||(typeof FCN!=='undefined'&&FCN[m.id]&&tmlBits(FCN[m.id]))||(MEGABASE&&MEGABASE[m.id]&&tmlBits(MEGABASE[m.id])), i=TMLI[+id]; if(b&&i!==undefined) return !!(b[i>>3]&(1<<(i&7)));
  const bits=tmBits(m.id), bi=TMBIT[id]; if(bits&&bi!==undefined) return !!(bits[bi>>3]&(1<<(bi&7))); if(!MV[id][2]) return false; const ty=MV[id][1]; return ty===SP[m.id][2]||ty===SP[m.id][8]; };
let evoSel=null;
function heldOpts(m){ return Object.keys(ITEMS).filter(k=>(typeof HOLDI!=='undefined'&&HOLDI[k])||(typeof HDBR!=='undefined'&&HDBR[k])||(k.startsWith('ms_')&&STONES[k]&&STONES[k].sp===m.id)||(k.startsWith('zc_')&&(!ZC[k].sp||ZC[k].sp.includes(m.id)))).filter(k=>(S.items[k]||0)>0||m.held===k).sort((a,b)=>(typeof HOLDI!=='undefined'?(HOLDI[b]?1:0)-(HOLDI[a]?1:0):0)); }
function equip(m,k){ if(m.held){ S.items[m.held]=(S.items[m.held]||0)+1; delete m.held; } if(k){ S.items[k]=Math.max(0,(S.items[k]||0)-1); m.held=k; } save(); }
/* ---------- 制作（Kris 2026-10-30）：用背包里的材料合成道具。配方按分类放在 RECIPES 里，以后要加新配方往里加就行 ---------- */
const RECIPES=[
  {cat:'粘糕',out:'mc_hp',mat:{br_oran:900}},
  {cat:'粘糕',out:'mc_atk',mat:{br_cheri:900}},
  {cat:'粘糕',out:'mc_def',mat:{br_rawst:450,br_pecha:450}},
  {cat:'粘糕',out:'mc_spa',mat:{br_chesto:900}},
  {cat:'粘糕',out:'mc_spd',mat:{br_sitrus:900}},
  {cat:'粘糕',out:'mc_spe',mat:{br_lum:900}},
  {cat:'粘糕',out:'mc_clear',mat:Object.fromEntries(Object.keys(BERRY).filter(k=>!['br_oran','br_cheri','br_rawst','br_pecha','br_chesto','br_sitrus','br_lum'].includes(k)).map(k=>[k,200]))}   /* 净空粘糕：不用做其他粘糕的那 7 种树果 */];
const craftMax=r=>Math.min(...Object.entries(r.mat).map(([k,n])=>Math.floor((S.items[k]||0)/n)));
let craftCat='粘糕';
/* 制作页（Kris 2026-12-18 改版）：左边配方清单（可制作 / 材料不足筛选），右边选中配方的详情：材料进度、制作数量（− / + / 最多），按「制作」 */
let craftSel=0, craftF='all', craftN=1;
function rCraft(){
  const cats=[...new Set(RECIPES.map(r=>r.cat))], L=RECIPES.map((r,i)=>[r,i]).filter(([r])=>r.cat===craftCat), F=L.filter(([r])=>craftF==='all'||(craftF==='ok')===(craftMax(r)>0));
  if(!L.some(([r,i])=>i===craftSel)) craftSel=(L.find(([r])=>craftMax(r)>0)||L[0]||[null,0])[1];
  const R=RECIPES[craftSel], mx=R?craftMax(R):0; craftN=Math.max(1,Math.min(craftN,Math.max(1,mx)));
  const mat=(k,n,x)=>{ const h=S.items[k]||0, ok=h>=n*x; return `<div class="crm ${ok?'ok':'no'}">${iImg(k,30)}<div><b>${ITEMS[k][0]}</b><small>需要 ${(n*x).toLocaleString()} 个${x>1?`（每个 ${n}）`:''}</small><span class="crb"><i style="width:${Math.min(100,Math.round(100*h/(n*x)))}%"></i></span></div><span class="crh">${h>9999?'9999+':h.toLocaleString()} / ${(n*x).toLocaleString()}</span></div>`; };
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh"><div class="xart" style="background-image:url(${XART.bag})"></div><h2 class="xt">制作</h2><div class="muted">用材料合成道具。</div>${cats.length>1?`<div class="row" style="margin-top:10px">${cats.map(c=>`<button class="btn fchip ${craftCat===c?'on':'alt'}" data-ccat="${c}">${c}</button>`).join('')}</div>`:''}</div>
  <div class="crx"><div class="card crl"><div class="row" style="justify-content:space-between;margin-bottom:8px"><h2 style="margin:0">${craftCat}配方</h2><span class="crf">${[['all','全部'],['ok','可制作'],['no','材料不足']].map(([k,n])=>`<button type="button" class="${craftF===k?'on':''}" data-crf="${k}">${n}</button>`).join('')}</span></div>
    <div class="crlist">${F.map(([r,i])=>{ const m=craftMax(r); return `<button type="button" class="crr${i===craftSel?' on':''}${m?'':' no'}" data-crs="${i}">${iImg(r.out,34)}<span><b>${ITEMS[r.out][0]}</b><small>持有 ${S.items[r.out]||0}</small></span><em class="${m?'ok':'no'}">${m?`可做 ${m>999?'999+':m}`:'材料不足'}</em></button>`; }).join('')||'<div class="muted">没有符合条件的配方。</div>'}</div></div>
  ${R?`<div class="card crd"><div class="crdh">${iImg(R.out,64)}<div><h2 style="margin:0">${ITEMS[R.out][0]}</h2><span class="tag ${mx?'r4':''}">${mx?`可制作 · 最多 ${mx}`:'材料不足'}</span> <span class="muted">持有 ${S.items[R.out]||0}</span><div class="muted" style="margin-top:4px">${ITEMS[R.out][1]}</div></div></div>
    <div class="crh2">所需材料${Object.keys(R.mat).length>1?`（${Object.keys(R.mat).length} 种）`:''}</div><div class="crms">${Object.entries(R.mat).map(([k,n])=>mat(k,n,mx?craftN:1)).join('')}</div>
    <div class="crgo"><span class="muted">制作数量</span><span class="crstep"><button type="button" data-crn="-1" ${craftN<=1||!mx?'disabled':''} aria-label="减少">−</button><input type="number" min="1" max="${Math.max(1,mx)}" value="${craftN}" data-crv aria-label="制作数量" ${mx?'':'disabled'}><button type="button" data-crn="1" ${craftN>=mx?'disabled':''} aria-label="增加">＋</button><button type="button" data-crn="max" ${mx>1&&craftN<mx?'':'disabled'}>最多</button></span><button class="btn big" data-crgo ${mx?'':'disabled'}>制作 ×${craftN}</button></div></div>`:''}</div></section>`;
  document.querySelectorAll('[data-ccat]').forEach(b=>b.onclick=()=>{ craftCat=b.dataset.ccat; rCraft(); });
}
$('#main').addEventListener('click',e=>{ const t=e.target.closest('[data-crs],[data-crf],[data-crn],[data-crgo]'); if(!t||tab!=='craft') return;
  if(t.dataset.crs){ craftSel=+t.dataset.crs; craftN=1; return rCraft(); } if(t.dataset.crf){ craftF=t.dataset.crf; return rCraft(); }
  const R=RECIPES[craftSel], mx=R?craftMax(R):0;
  if(t.dataset.crn){ craftN=t.dataset.crn==='max'?mx:Math.max(1,Math.min(mx,craftN+(+t.dataset.crn))); return rCraft(); }
  if(t.dataset.crgo!=null){ if(mx<1) return toast('材料不够'); const n=Math.max(1,Math.min(mx,craftN)); Object.entries(R.mat).forEach(([k,m])=>{ S.items[k]-=m*n; }); S.items[R.out]=(S.items[R.out]||0)+n; save();
    const box=document.querySelector('.crd .crdh'); if(box){ box.classList.remove('crok'); void box.offsetWidth; box.classList.add('crok'); } toast(`制作了 ${ITEMS[R.out][0]} ×${n}`); craftN=1; setTimeout(()=>{ if(tab==='craft') rCraft(); },450); } });
$('#main').addEventListener('change',e=>{ const v=e.target.closest&&e.target.closest('[data-crv]'); if(!v) return; const R=RECIPES[craftSel], mx=R?craftMax(R):1; craftN=Math.max(1,Math.min(mx,Math.floor(+v.value||1))); rCraft(); });

/* 背包（Kris 2026-11-28 改）：拿掉上面的「使用对象」，按「使用 / 携带」以后弹窗选宝可梦（只列出用得上的）；TM 选好宝可梦后用学技能弹窗选忘记哪一个 */
const bagSort=L=>L.slice().sort((a,b)=>(S.team.includes(b.uid)?1:0)-(S.team.includes(a.uid)?1:0)||(b.fav?1:0)-(a.fav?1:0)||b.lv-a.lv);
/* ---------- ＰＰ提升剂 / ＰＰ极限提升剂（Kris 2026-12-06）：提高 1 个招式的 PP 上限（照原作）。
   ＰＰ提升剂：+原本的 1/5（20%），每个招式最多 3 次；ＰＰ极限提升剂：直接加满 3 次（+60%）。
   同时加了 ＰＰ单项小补剂 / ＰＰ单项全补剂（战斗中选 1 个招式回复），原本的 PP 补剂 / PP 全补剂改名 ＰＰ多项小补剂 / ＰＰ多项全补剂。记在 m.ppu（招式编号 → 次数）。
   背包「药品」里按「使用」→ 选宝可梦 → 选招式；商场「药品」可以买。真人对战用的是另外组的队伍，不受影响 ---------- */
ITEMS.pp_up=['ＰＰ提升剂','让 1 个招式的 PP 最大值提高原本的 20%（每个招式最多用 3 次，最多 +60%）'];
ITEMS.pp_max=['ＰＰ极限提升剂','让 1 个招式的 PP 最大值直接提到最高（原本的 +60%）'];
const PPU_K=['pp_up','pp_max'];

});
