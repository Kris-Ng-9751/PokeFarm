/* 我的宝可梦牧场 · 农场、地图探索
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('17-farm#1',function(){
function rFarm(){
  S.farm.lv=S.farm.lv||[]; S.farm.p.length=Math.max(S.farm.p.length,FARM_MAX); const now=Date.now(), n=nPlots(), L=S.tl||1, en=farmEn();
  const seeds=['berry',...Object.keys(BERRY)].filter(k=>(S.items[k]||0)>0);
  if(!seeds.includes(farmSel)) farmSel=seeds[0]||'';
  const growMs=(k,i)=>berryMs(k,i);
  /* 新版面（Kris 2026-11-06 给的图）：每块地是一张带篱笆的泥土卡片，编号、树果、地力、植物、进度、倒计时、浇水 / 收获按钮 */
  const cards=Array.from({length:FARM_MAX},(_,i)=>{
    if(i>=n){ const pr=FARM_BUY[i-FARM_BASE], next=i===n; return `<div class="fp lock"><i class="fpn">${i+1}</i><div class="fpd"><span class="fpl">${next?'用金币购买':'先买前一块地'}</span>${plantSvg(3)}<button class="fpb" data-pbuy="${i}" ${next?'':'disabled'}>${coinIcon(14)} ${pr.toLocaleString()} 购买</button></div></div>`; }
    const pl=S.farm.p[i], lv=plv(i), up=lv<5?`<button class="fpl up" data-pup="${i}" title="地力升级：成熟快 8%、每次多收 1 个">地力 Lv${lv}/5 ⬆ ${PLV_COST[lv+1].toLocaleString()}</button>`:`<span class="fpl">地力 Lv${lv}/5</span>`;
    if(!pl) return `<div class="fp"><i class="fpn">${i+1}</i><div class="fpd">${up}${plantSvg(3)}<button class="fpb" data-plant="${i}" ${farmSel?'':'disabled'}>🌱 种植</button></div></div>`;
    const total=growMs(pl.k,i), left=pl.ready-now, rd=left<=0;
    return `<div class="fp ${rd?'ready':''}"><i class="fpn">${i+1}</i><div class="fpd"><b class="fpt">${iImg(pl.k,24)} ${ITEMS[pl.k][0]}</b>${up}${btHtml(pl.k,pl.ready,total)}<div class="fpbar"><i style="width:${Math.min(100,Math.round(100*(1-left/total)))}%" data-xbr="${pl.ready}" data-xbd="${total}"></i></div><div class="fptm">⌛ <span data-fl="${pl.ready}">${rd?'成熟了！':'还要 '+fmtT(left)}</span></div>${rd?`<button class="fpb go" data-harv="${i}">🧺 收获（${2+lv-1+farmBonus()}–${4+lv-1+(pl.w?1:0)+farmBonus()} 个）</button>`:`<button class="fpb" data-water="${i}" ${pl.w?'disabled':''}>💧 ${pl.w?'已浇水':'浇水（少等 25%）'}</button>`}</div></div>`; }).join('');
  const bulk=(k)=>L>=FARM_BULK[k]?'':`（Lv${FARM_BULK[k]} 开放）`;
  const growing=S.farm.p.slice(0,n).filter(x=>x&&x.ready>now&&!x.w).length, H=mon(S.farm.helper);
  $('#main').innerHTML=`<section class="panel"><div class="card xhero xh6 frmh"><div class="xart" style="background-image:url(${XART.farm})"></div><div class="xin"><h2 class="xt"><span class="xi">🌱</span>农场</h2><div class="muted">种树果、浇水、收获。</div>
    <div class="xrow"><b>现有树果</b>${seeds.length?`<button type="button" class="fsel fselb" id="fselb" aria-haspopup="dialog" aria-label="选择要种的树果">${farmSel?iImg(farmSel,26):''}<b>${ITEMS[farmSel][0]}</b><small>×${(S.items[farmSel]||0).toLocaleString()}${BERRY[farmSel]?' · '+BERRY_H[farmSel]+' 小时':''}</small><span class="fdd" aria-hidden="true">▾</span></button>`:'<span class="fsel"><b>没有树果</b></span>'}<span class="muted">${farmSel&&BERRY[farmSel]?BERRY[farmSel].d:farmSel==='berry'?'随机长出橙橙、樱子、零余、桃桃、莓莓':''}</span></div>
    <div class="xrow"><span class="xchip">🟫 地块 ${n} / ${FARM_MAX}</span><button class="btn ${S.farm.autoOn?'':'alt'}" id="fauto2" aria-pressed="${!!S.farm.autoOn}">${S.farm.autoOn?'自动种植：开':'自动种植：关'}</button><span class="muted">${S.farm.autoOn?`自动种 <b>${ITEMS[S.farm.autoK]?ITEMS[S.farm.autoK][0]:'—'}</b>`:''}</span></div>
    <div class="xrow"><span class="muted">帮手</span>${xHelp(H,'fhelpb2',farmMatch,'+1')}<button class="btn alt" id="hall" ${L>=FARM_BULK.harv?'':'disabled'}>全部收获${bulk('harv')}</button><button class="btn alt" id="pall" ${L>=FARM_BULK.plant?'':'disabled'}>全部种上${bulk('plant')}</button><button class="btn alt" id="wall" ${L>=FARM_BULK.water?(growing?'':'disabled'):'disabled'}>全部浇水${bulk('water')||`（${growing} 块）`}</button></div></div></div>
  <div class="card"><div class="fps">${cards}</div><div class="muted" style="margin-top:8px">草系 / 虫系的帮手：每次收获多 1 个。地力升级：成熟快 8%、每次多收 1 个。</div></div>
</section>`;
  $('#fauto2').onclick=()=>{ S.farm.autoOn=!S.farm.autoOn; if(S.farm.autoOn){ S.farm.autoK=farmSel||'berry'; const c=farmAutoRun(); toast(`自动种植已打开${c?`（刚刚处理了 ${c} 块地）`:''}`); } else toast('自动种植已关闭'); save(); rFarm(); };
  const plant=(i,q)=>{ if(!farmSel||!(S.items[farmSel]>0)||S.farm.p[i]||i>=nPlots()) return false; farmLow=false; const k=farmSel==='berry'?plainSeed():farmSel; S.items[farmSel]--; S.farm.p[i]={k,ready:Date.now()+growMs(k,i),w:0}; if(!q) dlog('reward',`农场种植：${ITEMS[k][0]}（土地 ${i+1}）`); return true; };
  document.querySelectorAll('[data-plant]').forEach(b=>b.onclick=()=>{ plant(+b.dataset.plant); render(); });
  $('#fhelpb2').onclick=()=>monPop(S.mons.filter(canHelp).sort((a,b)=>Number(farmMatch(b))-Number(farmMatch(a))||b.lv-a.lv),'选农场的帮手（草 / 虫系每次多收 1 个）',u=>{ S.farm.helper=u||null; save(); rFarm(); },m=>farmMatch(m)?'属性对路 +1':'');
  $('#pall').onclick=()=>{ if(L<FARM_BULK.plant) return; let c=0; farmLow=false; for(let i=0;i<n;i++) if(!S.farm.p[i]&&plant(i,1)) c++; if(c) dlog('reward',`农场种植：一共种了 ${c} 块地`); toast(c?`种了 ${c} 块地`+(farmLow?'（体力不够，剩下的没种）':''):(farmLow?`体力不够，每块地要 ${FARM_COST} 点`:'没有空地或没有树果')); render(); };
  const harv=i=>{ const pl=S.farm.p[i]; if(!pl||pl.ready>Date.now()) return 0; const q=2+Math.floor(Math.random()*3)+(pl.w?1:0)+(plv(i)-1)+farmBonus(); S.items[pl.k]=(S.items[pl.k]||0)+q; S.farm.p[i]=null; prog('harvest'); dlog('reward',`农场收获：${ITEMS[pl.k][0]} ×${q}`); return [pl.k,q]; };
  document.querySelectorAll('[data-harv]').forEach(b=>b.onclick=()=>{ const r=harv(+b.dataset.harv); if(r) toast(`收获了 ${ITEMS[r[0]][0]} ×${r[1]}；`+tgain(3)); render(); });
  $('#hall').onclick=()=>{ if(L<FARM_BULK.harv) return; const got={}; let c=0; for(let i=0;i<n;i++){ const r=harv(i); if(r){ got[r[0]]=(got[r[0]]||0)+r[1]; c++; } } toast(c?`收获 ${c} 块地：`+Object.entries(got).map(([k,v])=>ITEMS[k][0]+' ×'+v).join('，')+'；'+tgain(3*c):'还没有成熟的树果'); render(); };
  const water=(pl,i,q)=>{ if(!pl||pl.w||pl.ready<=Date.now()) return false; pl.w=1; pl.ready=Date.now()+Math.floor((pl.ready-Date.now())*.75); if(!q) dlog('reward',`农场浇水：${ITEMS[pl.k][0]}（土地 ${i+1}），成熟时间少 25%`); return true; };
  document.querySelectorAll('[data-water]').forEach(b=>b.onclick=()=>{ if(water(S.farm.p[+b.dataset.water],+b.dataset.water)) toast('浇了水，成熟时间少了 25%'); rFarm(); });
  $('#wall').onclick=()=>{ if(L<FARM_BULK.water) return; let c=0; for(let i=0;i<n;i++) if(water(S.farm.p[i],i,1)) c++; if(c) dlog('reward',`农场浇水：一共浇了 ${c} 块地，成熟时间各少 25%`); toast(c?`浇了 ${c} 块地，成熟时间各少 25%`:'没有需要浇水的地'); rFarm(); };
  document.querySelectorAll('[data-pbuy]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.pbuy; if(i!==nPlots()||i>=FARM_MAX) return; const pr=FARM_BUY[i-FARM_BASE]; if(!pay(pr)) return; S.farm.bought=(S.farm.bought||0)+1; dlog('reward',`农场扩地：买下土地 ${i+1}（金币 ${pr}）`); toast(`买下了土地 ${i+1}（金币 -${pr}）`); save(); rFarm(); });
  document.querySelectorAll('[data-pup]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.pup, lv=plv(i); if(lv>=5) return; if(L<PLV_NEED[lv+1]) return toast(`训练家 Lv${PLV_NEED[lv+1]} 才能升级`); if(!pay(PLV_COST[lv+1])) return; S.farm.lv[i]=lv+1; dlog('reward',`农场地力升级：土地 ${i+1} 升到 Lv${lv+1}（花费 金币 ${PLV_COST[lv+1]}）`); toast(`土地 ${i+1} 地力升到 Lv${lv+1}`); rFarm(); });
}
/* 自动种植（Kris 2026-10-30）：成熟的自动收获，空地自动种上选好的树果；不用体力，离开农场页面也照样跑 */
function farmAutoRun(){ const F=S.farm; if(!F||!F.autoOn) return 0; const n=nPlots(), now=Date.now(); let c=0, got={};
  for(let i=0;i<n;i++){ const pl=F.p[i]; if(pl&&pl.ready<=now){ const q=2+Math.floor(Math.random()*3)+(pl.w?1:0)+(plv(i)-1)+farmBonus(); S.items[pl.k]=(S.items[pl.k]||0)+q; got[pl.k]=(got[pl.k]||0)+q; F.p[i]=null; prog('harvest'); c++; }
    if(!F.p[i]){ const sk=F.autoK; if(sk&&(S.items[sk]||0)>0){ const k=sk==='berry'?plainSeed():sk; S.items[sk]--; F.p[i]={k,ready:now+berryMs(k,i),w:0}; c++; } } }
  if(Object.keys(got).length) dlog('reward','自动种植收获：'+Object.entries(got).map(([k,v])=>ITEMS[k][0]+' ×'+v).join('，'));
  return c; }
setInterval(()=>{ if(!S.farm||!S.farm.autoOn) return; const c=farmAutoRun(); if(c){ save(); if(tab==='farm') rFarm(); } },5000);
setInterval(()=>{ if(tab!=='farm') return; const now=Date.now(); let re=false; document.querySelectorAll('[data-fl]').forEach(e=>{ const l=+e.dataset.fl-now; if(l<=0) re=true; else e.textContent='还要 '+fmtT(l); }); if(re) rFarm(); },1000);

/* ---------- 第三批（Kris 2026-10-24）：2v2、地图探索 ---------- */
S.ex=S.ex||{slots:[],log:[]}; S.pvp={rating:(S.pvp&&S.pvp.rating)||0};   /* 对战玩家（异步）和「我的对战阵容」已移除（Kris 2026-12-11），只留段位分 */ S.duosDay=S.duosDay||null;
const isBusy=m=>!!((typeof reinHeld==='function'&&reinHeld(m))||(S.nur&&S.nur.slots.some(sl=>sl&&(sl.a===m.uid||sl.b===m.uid)))||(S.nur&&(S.nur.nslots||[]).some(sl=>sl&&sl.m===m.uid))||(S.nur&&S.nur.xp&&S.nur.xp.mons.includes(m.uid))||(S.ex&&S.ex.slots.some(sl=>sl&&sl.mons.includes(m.uid)))||(S.mine&&S.mine.miners.some(sl=>sl&&sl.mons.includes(m.uid)))||(S.fish&&S.fish.crews.some(sl=>sl&&sl.mons.includes(m.uid)))||(S.urg&&S.urg.v===2&&(S.urg.list||[]).some(q=>q.st==='going'&&(q.mons||[]).includes(m.uid))));
/* --- 地图探索 --- */
const EXA=[
 {k:'forest',n:'常磐森林',lv:12,min:10,ty:['虫','草'],c:200,pool:['br_oran','br_cheri','br_chesto','br_pecha','berry','candy','br_persim'],d:'树木茂密，常能找到树果。'},
 {k:'cave',n:'月见山',lv:18,min:20,ty:['岩石','地面','妖精'],c:350,pool:['i81','i80','m_xp1','br_sitrus','b_great'],d:'洞穴深处有月之石和经验糖果。'},
 {k:'sea',n:'双子岛',lv:25,min:30,ty:['水','冰'],c:500,pool:['b_dive','b_net','br_liechi','br_ganlon','m_xp2','i84'],d:'海边的洞窟，能捞到特殊的球和树果。'},
 {k:'volcano',n:'烟囱山',lv:32,min:45,ty:['火','岩石'],c:700,pool:['i82','m_super','m_xatk','br_salac','m_ether','b_ultra'],d:'火山口热气腾腾，能找到火之石和药品。'},
 {k:'ruins',n:'古代遗迹',lv:40,min:60,ty:['超能力','幽灵','恶'],c:900,pool:['ms','zc','m_xp2','br_mago','i108','i109'],d:'遗迹里埋着超级石和 Z 纯晶。'},
 {k:'tower',n:'电塔',lv:50,min:75,ty:['电','钢'],c:1200,pool:['m_hyper','m_xp3','br_aguav','i83','m_elixir','m_xspd'],d:'高压电塔里有高级药品。'},
 {k:'road',n:'冠军之路',lv:60,min:90,ty:['格斗','龙','飞行'],c:1600,pool:['ms','zc','m_revive','m_xp3','br_lum','m_max'],d:'通往冠军的险路，奖励丰厚。'},
 {k:'void',n:'究极空间',lv:80,min:120,ty:[],c:2400,pool:['zc','ms','m_maxrevive','m_xp4','br_starf','b_beast','br_lansat'],d:'异次元的空间，稀有的东西很多。'}];
/* 探索队最多 6 支：第 1、2 支靠训练家等级，第 3 支起用金币购买（Kris 2026-10-25）。旧存档里 Lv45 / Lv60 开放过的队伍算已购买 */
const EX_SLOT_LV=[12,30], EX_BUY=[3000,8000,18000,35000];
const exLvSlots=()=>EX_SLOT_LV.filter(l=>(S.tl||1)>=l).length;
if(S.ex.bought===undefined) S.ex.bought=Math.max(0,[12,30,45,60].filter(l=>(S.tl||1)>=l).length-2);
const exSlots=()=>exLvSlots()+Math.min(EX_BUY.length,S.ex.bought||0);
function exLockedHtml(){ const lv=exLvSlots(), b=Math.min(EX_BUY.length,S.ex.bought||0), out=[];
  EX_SLOT_LV.slice(lv).forEach((l,j)=>out.push(xLock({th:XART['et'+((lv+j+1)%8)],t:`探索队 ${lv+j+1}`,txt:`训练家 Lv${l} 开放`})));
  for(let k=b;k<EX_BUY.length;k++){ const can=k===b&&lv>=EX_SLOT_LV.length; out.push(xLock({th:XART['et'+((EX_SLOT_LV.length+k)%8)],t:`探索队 ${EX_SLOT_LV.length+k+1}`,can,txt:lv<EX_SLOT_LV.length?'先开放前 2 支探索队':'用金币购买',btn:`<button class="btn" data-exbuy="1" ${can?'':'disabled'}>${coinIcon(14)} ${EX_BUY[k].toLocaleString()} 购买</button>`})); }
  return out.join(''); }
const exPick=a0=>{ const a=a0.filter(k=>!BICOND[k]||biOK(k)); const k=a[Math.floor(Math.random()*a.length)]; if(k==='ms') return Object.keys(STONES)[Math.floor(Math.random()*Object.keys(STONES).length)]; if(k==='zc') return Object.keys(ZC)[Math.floor(Math.random()*Object.keys(ZC).length)]; return k; };
function exScore(A,mons){ const avg=mons.reduce((a,m)=>a+m.lv,0)/mons.length, match=mons.filter(m=>A.ty.length===0||A.ty.includes(SP[m.id][2])||A.ty.includes(SP[m.id][8])).length/mons.length; return avg/A.lv+.3*match; }
function exStars(sc){ return sc>=1.5?3:sc>=1.1?2:sc>=.8?1:0; }
const exNeed=m=>inAnyTeam(m.uid)?.25:0;
/* 宝可梦的状态（Kris 2026-11-19）：战斗完不再重置。HP（按比例存在 m.hpr，没有 = 满血，0 = 倒下）、异常状态（m.sta / m.slpT）、招式 PP（m.pp，招式编号 → 剩几次）都带到下一场；到「宝可梦中心」免费治好。以前的「战败休息 10 分钟 / 花金币治疗」拿掉了 */ const monHpR=m=>m&&m.hpr!=null?m.hpr:1, isFnt=m=>!!m&&m.hpr===0, curHp=m=>isFnt(m)?0:Math.max(1,Math.round(maxhp(m)*monHpR(m))); const ppUps=(m,id)=>Math.min(3,Math.max(0,(m&&m.ppu&&m.ppu[id])||0)), ppMax=(m,id)=>MV[id][4]+Math.floor(MV[id][4]/5)*ppUps(m,id);   /* PP 上限（Kris 2026-12-06）：点数强化每个 +原本的 1/5，最多 3 次（照原作） */ const ppLeft=(m,id)=>m&&m.pp&&m.pp[id]!=null?Math.min(m.pp[id],ppMax(m,id)):ppMax(m,id); const needHeal=m=>!!m&&(monHpR(m)<1||!!m.sta||!!(m.pp&&Object.keys(m.pp).length)); function healMon(m){ delete m.hpr; delete m.sta; delete m.slpT; delete m.toxN; delete m.pp; } const STA_TAG={psn:['中毒','#a040a0'],tox:['剧毒','#7a2e7a'],par:['麻痹','#d8b020'],brn:['灼伤','#e05a2a'],slp:['睡眠','#7a8aa0'],frz:['冰冻','#4aa8d8']}; const hpTag=m=>{ if(!m) return ''; if(isFnt(m)) return '<span class="tag r4" title="倒下了，到「宝可梦中心」治疗">倒下</span>'; const r=monHpR(m), t=m.sta&&STA_TAG[m.sta]; return (r<1?`<span class="hpmini" title="HP ${curHp(m)}/${maxhp(m)}"><i style="width:${Math.max(4,Math.round(r*100))}%;background:${r>.5?'#4caf50':r>.2?'#f2b01e':'#e04a3a'}"></i></span>`:'')+(t?`<span class="tag" style="background:${t[1]};color:#fff;border-color:${t[1]}">${t[0]}</span>`:''); }; const canHelp=m=>!isBusy(m)&&!inAnyTeam(m.uid), isLeg=m=>SP[m.id][10]>=2, canSend=m=>canHelp(m)&&!isLeg(m);   /* 派遣（探索 / 矿洞 / 钓鱼 / 紧急任务）的名单、推荐、自动派遣都不选带「队伍」标签的和传说宝可梦（Kris 2026-12-29）；帮手（canHelp）不算派遣，传说照样能选 */
/* 推荐派谁（Kris 2026-12-23）：满级（Lv100）的排最后，全部都满级才会选到；其余属性对路的优先，再选等级低的，让别的宝可梦多升级 */
const xMax=m=>m.lv>=100?1:0;
function exBest(A,n=3,skip=[]){ const free=S.mons.filter(m=>canSend(m)&&!skip.includes(m.uid)), ok=m=>A.ty.length===0||A.ty.includes(SP[m.id][2])||A.ty.includes(SP[m.id][8])?1:0; return free.sort((x,y)=>xMax(x)-xMax(y)||ok(y)-ok(x)||exNeed(x)-exNeed(y)||x.lv-y.lv||(y.shiny?1:0)-(x.shiny?1:0)).slice(0,n); }
const exStarStr=n=>n?'★'.repeat(n):'☆';
function exStart(i,A,ms){ cnt().ex++; S.ex.slots[i]={area:A.k,mons:ms.map(m=>m.uid),ready:Date.now()+A.min*60000,start:Date.now()}; }
function exCollect(i){ const sl=S.ex.slots[i], A=EXA.find(x=>x.k===sl.area), ms=sl.mons.map(mon).filter(Boolean);
  const sc=ms.length?exScore(A,ms):0, st=exStars(sc), mult=[.5,1,1.5,2][st], rolls=1+st;
  const loot=mergeR([{coins:Math.round(A.c*mult*(.8+Math.random()*.4)),stars:Math.round(A.lv/4*mult)},...Array.from({length:rolls},()=>({items:{[exPick(A.pool)]:1+Math.floor(Math.random()*2)}})),...(st>=2?[dropItem()]:[])]);
  give(loot); if(st>=1) zcDrop('ex'); const xp=Math.round(A.lv*8*mult); const xs=[...ms,...(S.team||[]).map(mon).filter(m=>m&&!ms.includes(m))]; xs.forEach(m=>addExp(m,xp));   /* 探索的宝可梦 + 队伍里的宝可梦各得一份（Kris 2026-10-27） */
  let found=''; if(wildField().length<WILD_N&&Math.random()<.25+.1*st){ const rr=Math.random(), rar=wildRar(), id=pickWild(rar,S.tl||1), now=Date.now(); S.wild.push({wid:now+Math.floor(Math.random()*999),shiny:rollShiny(),g:gRoll(id),id,lv:rollLv(id,'wild'),exp:wildEnd()}); found=`，路上遇到了野生的 ${SP[id][0]}（到野外看看）`; }
  let chestMsg=''; if(Math.random()<.3+.15*st){ const ct=rollChest(st); S.chests[ct]=(S.chests[ct]||0)+1; chestMsg=`，得到${CHESTN[ct]}`; }
  const msg=`${A.n}：${exStarStr(st)} ${rtext(loot)}；探索的和队伍里的每只各 +${xp} 经验${found}${chestMsg}；${tgain(Math.round(A.lv*.6*mult)+3)}`; S.ex.log.push(msg); S.ex.log=S.ex.log.slice(-8); S.ex.slots[i]=null; prog('explore'); return msg; }
const exTopArea=()=>EXA.filter(A=>S.tl>=A.lv).slice(-1)[0];
function exAutoFill(){ let n=0; for(let i=0;i<exSlots();i++){ if(S.ex.slots[i]) continue; if(!exCan()) break; const A=exTopArea(); if(!A) break; const ms=exBest(A,3); if(!ms.length) break; exStart(i,A,ms); n++; } return n; }
let exBusy=false;
function exAuto(){ if(!S.chosen||!S.ex.auto||exBusy) return; exBusy=true; try{ let ch=0; const now=Date.now(); for(let i=0;i<exSlots();i++){ const sl=S.ex.slots[i]; if(sl&&sl.ready<=now){ const A0=EXA.find(x=>x.k===sl.area); exCollect(i); ch++; const A=(A0&&S.tl>=A0.lv)?exTopArea():exTopArea(); if(A&&exCan()){ const ms=exBest(A,3); if(ms.length) exStart(i,A,ms); } } } if(exAutoIdle()) ch++; if(ch){ save(); if(tab==='explore') rExplore(); else renderShell(); } } finally{ exBusy=false; } }
const exAutoIdle=()=>exAutoFill()>0;
function rExplore(){
  const n=exSlots(), now=Date.now(); S.ex.slots.length=Math.max(S.ex.slots.length,n);
  const ath=A=>XART['et'+Math.max(0,EXA.indexOf(A))];
  const idles=Array.from({length:n},(_,i)=>i).filter(i=>!S.ex.slots[i]), idle=idles.length, rdy=S.ex.slots.filter(sl=>sl&&sl.ready<=now).length;
  const slotCard=i=>{ const sl=S.ex.slots[i];
    if(sl){ const A=EXA.find(x=>x.k===sl.area), ms=sl.mons.map(mon).filter(Boolean), rd=sl.ready<=now;
      return xTeam({th:ath(A),t:`探索队 ${i+1} · ${A.n}`,tag:rd?'回来了':'探索中',rd,nm:`${xNames(ms)} · 预计 ${exStarStr(exStars(exScore(A,ms)))}`,ms,tattr:'data-xl',ready:sl.ready,dur:sl.ready-(sl.start||sl.ready-A.min*60000),rdTxt:'可以领取奖励',btn:rd?`<button class="btn" data-xcol="${i}">领取奖励</button>`:`<button class="btn alt" data-xrec="${i}" title="召回：没有奖励">召回</button>`}); }
    return xIdle({th:XART.et0,t:`探索队 ${i+1}`,txt:'在下面的地图点「派遣」出发'}); };
  const stars=k=>`<span class="st">${'★'.repeat(k)}<i>${'★'.repeat(3-k)}</i></span>`;
  const mapCard=A=>{ const open=S.tl>=A.lv, ms=open?exBest(A,3):[], st=ms.length?exStars(exScore(A,ms)):0;
    return `<div class="xmap ${open?'':'off'}"><div class="th" style="background-image:url(${ath(A)})"></div><div style="min-width:0;display:flex;flex-direction:column;gap:2px"><div class="hd"><b>${A.n}</b><span class="muted">Lv${A.lv} · ${A.min} 分钟</span><span class="ty">${A.ty.join(' / ')||'全属性'}</span></div><div class="ds">${A.d}</div>${open?stars(st):`<span class="muted">训练家 Lv${A.lv} 开放</span>`}
      <div class="ft">${open?`<span class="muted">推荐：</span>${ms.map(m=>`<img src="${spfM(m,m.shiny)}" alt="" title="${SP[m.id][0]} Lv${m.lv}">`).join('')||'<span class="muted">没有空闲的宝可梦</span>'}`:''}<button class="btn alt" data-xmap="${A.k}" ${open&&idle&&exCan()?'':'disabled'} title="${!open?'还没开放':!idle?'没有空闲的探索队':!exCan()?'今天的派遣次数用完了':'选宝可梦出发（推荐的已经选好）'}">派遣</button></div></div></div>`; };
  const maps=EXA.filter(A=>!S.ex.onlyOk||S.tl>=A.lv);
  $('#main').innerHTML=`<section class="panel"><div class="card xhero ckh"><div class="xart" style="background-image:url(${XART.ex})"></div><div class="xin"><h2 class="xt"><span class="xi">🧭</span>地图探索</h2><div class="muted">派宝可梦去探索，时间到了领奖励。</div></div></div>
  <div class="card xsec"><div class="xtools" style="margin:0"><span class="xchip">📅 今日派遣 ${Math.max(0,EX_DAY()-cnt().ex)} / ${EX_DAY()}</span><button class="btn" id="xall" ${rdy?'':'disabled'}>一键领取（${rdy} 支回来了）</button><button class="btn" id="xauto" ${idle&&exCan()?'':'disabled'} title="自动派遣用最高的已开放地图">自动派遣（${idle} 支空闲队伍）</button><label><input type="checkbox" id="xloop" ${S.ex.auto?'checked':''}> 自动领取并重新派遣</label><label><input type="checkbox" id="xonly" ${S.ex.onlyOk?'checked':''}> 只显示可派遣的地图</label></div>
  <h2 style="margin-top:14px"><span class="xi">🏕️</span>探索队</h2><div class="muted" style="margin-bottom:8px">探索队跟着训练家等级开放（Lv12 / 30），第 3 支起用金币购买，现在 ${n} 支。“自动领取”打开后，探索队回来会自动领奖并再派出去（页面开着才运行）。</div>
  <div class="xteams">${Array.from({length:n},(_,i)=>slotCard(i)).join('')}${exLockedHtml()}</div>
  <h2 style="margin-top:16px"><span class="xi">🗺️</span>地图</h2><div class="xmaps">${maps.map(mapCard).join('')}</div></div>
</section>`;
  document.querySelectorAll('[data-xmap]').forEach(b=>b.onclick=()=>{ const A=EXA.find(x=>x.k===b.dataset.xmap); if(!A||S.tl<A.lv) return toast('这张地图还没开放'); if(!exCan()) return toast('今天的探索次数用完了，明天 0 点刷新');
    const sorted=exBest(A,999); xPick(`派去 ${A.n}（最多 3 只，推荐的已经选好）`,sorted,sorted.slice(0,3),m=>(A.ty.length===0||A.ty.includes(SP[m.id][2])||A.ty.includes(SP[m.id][8]))?'属性对路':'',ms=>{ const i=Array.from({length:exSlots()},(_,k)=>k).find(k=>!S.ex.slots[k]); if(i==null) return toast('没有空闲的探索队'); if(!exCan()) return toast('今天的探索次数用完了'); exStart(i,A,ms); toast(`探索队 ${i+1} 出发去 ${A.n} 了`); save(); render(); }); });
  document.querySelectorAll('[data-xrec]').forEach(b=>b.onclick=()=>{ S.ex.slots[+b.dataset.xrec]=null; toast('已召回'); render(); });
  document.querySelectorAll('[data-exbuy]').forEach(b=>b.onclick=()=>{ const k=Math.min(EX_BUY.length,S.ex.bought||0); if(k>=EX_BUY.length||exLvSlots()<EX_SLOT_LV.length) return; if(!pay(EX_BUY[k])) return; S.ex.bought=k+1; toast(`买下了探索队 ${EX_SLOT_LV.length+k+1}（金币 -${EX_BUY[k]}）`); save(); render(); });
  document.querySelectorAll('[data-xcol]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.xcol, sl=S.ex.slots[i]; if(!sl||sl.ready>Date.now()) return; rwRun('领取探索奖励',()=>exCollect(i)); render(); });
  $('#xall').onclick=()=>{ const n=S.ex.slots.filter(sl=>sl&&sl.ready<=Date.now()).length; if(!n) return; rwRun(`一键领取 ${n} 支探索队`,()=>{ const ms=[]; S.ex.slots.forEach((sl,i)=>{ if(sl&&sl.ready<=Date.now()) ms.push(exCollect(i)); }); return ms; }); save(); render(); };
  $('#xauto').onclick=()=>{ const c=exAutoFill(); toast(c?`自动派出了 ${c} 支探索队`:'没有可派的探索队或宝可梦'); render(); };
  $('#xloop').onchange=e=>{ S.ex.auto=e.target.checked; toast(S.ex.auto?'已开启自动领取并重新派遣':'已关闭自动派遣'); save(); if(S.ex.auto) exAuto(); };
  $('#xonly').onchange=e=>{ S.ex.onlyOk=e.target.checked; save(); rExplore(); };
}
setInterval(exAuto,1500);
setInterval(()=>{ if(tab!=='explore') return; const now=Date.now(); let re=false; document.querySelectorAll('[data-xl]').forEach(e=>{ const l=+e.dataset.xl-now; if(l<=0) re=true; else e.textContent='还要 '+fmtT(l); }); if(re) rExplore(); },1000);
/* --- 2v2 双打 --- */
let D=null;

});
