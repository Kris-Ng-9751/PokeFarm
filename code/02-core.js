/* 我的宝可梦牧场 · 存档、队伍、经验、每日任务生成、道具掉落
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('02-core#1',function(){
function ensureTeams(){ if(!Array.isArray(S.teams)||!S.teams.length) S.teams=[{n:'队伍 1',u:(S.team||[]).slice()}];
  S.tn=Math.max(TEAM_START,Math.min(TEAM_MAX,Math.max(S.tn||0,S.teams.length)));
  while(S.teams.length<S.tn) S.teams.push({n:'队伍 '+(S.teams.length+1),u:[]});
  S.ti=Math.max(0,Math.min(S.teams.length-1,S.ti||0)); }
ensureTeams(); S.team=S.teams[S.ti].u;
const teamMin=()=>S.ti===0?1:0;   /* 队伍 1 至少留一只（出战的默认队伍）；其他队伍可以是空的 */
const inAnyTeam=u=>S.teams.some(t=>t.u.includes(u));
function fixTeam(){ ensureTeams(); const ok=(u,i,a)=>mon(u)&&a.indexOf(u)===i; S.team=(S.team||[]).filter(ok).slice(0,6); if(!S.team.length&&S.mons.length&&S.ti===0) S.team=[S.mons[0].uid]; S.teams[S.ti].u=S.team; S.teams.forEach((t,i)=>{ if(i!==S.ti) t.u=t.u.filter(ok).slice(0,6); }); S.lead=S.team[0]||S.lead; }
const save=()=>{try{ S.ci=cardInfo(); }catch(e){} try{ if(window.__pubSnap&&S.chosen) S.pub=__pubSnap(); }catch(e){}topUp();try{walletSync()}catch(e){}fixTeam();diaryScan();S.badges=S.badges||{};S.champ=S.champ||{};S.e4=S.e4||{};S.legendBeat=S.legendBeat||{};S.hall=S.hall||[];S.dexS=S.dexS||{};S.mons.forEach(m=>{ if(m.shiny) S.dexS[m.id]=1 });S.dex=S.dex||{};S.tm=S.tm||{};S.mons.forEach(m=>S.dex[m.id]=1);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  if(window.__POKEFARM_SYNC) syncSoon(); };
/* ---------- 跨设备存档（只在 Console 里开，页面头部会放 window.__POKEFARM_SYNC；平时没有这个对象，什么都不做） ----------
   存档放在服务器上，一个账号一份。每次推送带上自己拿到的版本号（rev），服务器发现版本不是最新的（别的设备先存了）就回 409，这里直接重新载入、用服务器上的那份。 */
let syncTm=0, syncBusy=false, syncLast='', syncDirty=false;
function syncStatus(t){ const e=document.getElementById('syncst'); if(e) e.textContent=t; const e2=document.getElementById('tbsync'); if(e2) e2.textContent=t; const e3=document.getElementById('mnsync'); if(e3) e3.textContent=t; }
function syncSoon(){ if(!syncTm) syncTm=setTimeout(()=>{ syncTm=0; syncPush(); },3000); }
async function syncPush(){ const Y=window.__POKEFARM_SYNC; if(!Y) return; if(syncBusy){ syncSoon(); return; }
  const key=JSON.stringify(S,(k,v)=>(k==='wild'||k==='nextSpawn'||k==='play')?undefined:v); if(key===syncLast&&!syncDirty) return; const body=JSON.stringify({baseRev:Y.rev(),data:S});
  syncBusy=true; try{ const r=await fetch(Y.url,{method:'PUT',credentials:'same-origin',headers:{'content-type':'application/json'},body});
    if(r.status===409){ syncStatus('别的设备更新了存档，重新载入…'); setTimeout(()=>location.reload(),600); return; }
    if(!r.ok) throw new Error(r.status); const j=await r.json(); Y.setRev(j.rev); syncLast=key; syncDirty=false; syncStatus('存档已同步 '+new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})); }
  catch(e){ syncDirty=true; syncStatus('存档同步失败，稍后再试'); setTimeout(syncSoon,15000); } finally{ syncBusy=false; } }
document.addEventListener('visibilitychange',async()=>{ const Y=window.__POKEFARM_SYNC; if(!Y) return;
  if(document.visibilityState==='hidden'){ clearTimeout(syncTm); syncTm=0; syncPush(); return; }
  try{ const r=await fetch(Y.url+'?meta=1',{credentials:'same-origin'}); if(r.ok){ const j=await r.json(); if(j.rev!==Y.rev()&&!syncBusy){ syncStatus('别的设备更新了存档，重新载入…'); setTimeout(()=>location.reload(),600); } } }catch(e){} });
const today=()=>sgtDate(dayShift);
function toast(t){ if(learnMsgs.length){ t+=' · '+learnMsgs.join('，'); learnMsgs=[]; } const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,2200)}
const need=lv=>10*lv+20;
const mon=u=>S.mons.find(m=>m.uid===u);
const rndEvoItem=()=>Math.random()<.12?'link':EVOITEMS[Math.floor(Math.random()*EVOITEMS.length)];
const heartSvg=on=>`<svg class="hsv" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.8 6.2 4.8c2.1 0 3.8 1.2 5.8 3.4 2-2.2 3.7-3.4 5.8-3.4 3.5 0 5.3 3.6 3.8 7C19.5 16.4 12 21 12 21z" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
const TEST=true;
/* 开发者模式（Kris 2026-11-28）：只要是开发者模式，全部关卡、全部难度都能直接测试，不用先打赢前面的；同步版（正式数据）不算 */
const DEVALL=()=>TEST&&!window.__POKEFARM_SYNC;
const SHINY_RATE=0.05;  /* 异色概率固定 5%，不管测试模式（Kris 2026-11-05） */
const rollShiny=()=>Math.random()<SHINY_RATE;  /* test mode: every item and TM is unlimited, coins and stars stay topped up */
function topUp(){ if(!TEST) return; for(const k in MINTS) S.items[k]=Math.max(S.items[k]||0,99);   /* 测试：全部薄荷都开放（Kris 2026-11-03） */
  for(const k in SIGN) S.items[k]=Math.max(S.items[k]||0,1);   /* 测试：每种专属道具 1 个 */ for(const k in ITEMS) if(!PLATES[k]&&!GEMS[k]&&!MINTS[k]&&!SIGN[k]) S.items[k]=((typeof BICOND!=='undefined'&&BICOND[k]&&!biOK(k))||(typeof RARE!=='undefined'&&RARE[k]&&!rareOK(k)))?0:999; S.tm=S.tm||{}; for(const k in TMS) S.tm[k]=1; S.coins=Math.max(S.coins,999999999); S.stars=Math.max(S.stars,999999999);   /* 开发者模式：金币、星尘 999999999（Kris 2026-11-04） */  if(DEVALL()){ for(const k in ITEMS) S.items[k]=Math.max(S.items[k]||0,SIGN[k]?99:999); }   /* 开发者模式：宝石、石板、专属道具……所有道具全开（Kris 2026-12-10） */ }
let learnMsgs=[];
/* Mega 进化的样子没有自己的招式表（Kris 2026-11-20：世界 Boss 超级拉帝欧斯只会撞击）：用进化前那只的招式表 */
let MEGABASE=null; const lsOf=id=>{ const L=LS[id]; if(L&&L.length) return L; if(!MEGABASE){ MEGABASE={}; for(const b in MEGA) (MEGA[b]||[]).forEach(f=>MEGABASE[f]=+b); } const b=MEGABASE[id]; return b&&LS[b]?LS[b]:(L||[]); };
const initMoves=(id,lv)=>{ const all=[...new Set(lsOf(id).filter(x=>x[0]<=lv).map(x=>x[1]))], out=[]; let ns=0;   /* 最近学会的 4 个，变化招式最多带 2 个，其余用攻击招式 */
  for(let i=all.length-1;i>=0&&out.length<4;i--){ const m=all[i], st=!MV[m][2]; if(st&&ns>=2) continue; if(st) ns++; out.unshift(m); }
  if(!out.some(m=>MV[m][2]>0)){ if(out.length>=4) out.shift(); out.unshift(33); }
  return out.length?out:[33]; };
/* 可以重新学的招式（Kris 2026-10-29）：所有宝可梦都能随时学回自己招式表里、等级已经够了但还不会的招式（包括进化时学会的）。点「学会」直接学（有空格），满了就选要替换哪一个 */
const getMoves=m=>{ if(!m.mv) m.mv=initMoves(m.id,m.lv); return m.mv; };
function checkLearn(m,old){ getMoves(m); for(const [lv,id] of lsOf(m.id)){ if(lv>old&&lv<=m.lv&&!m.mv.includes(id)){ if(m.mv.length<4){ m.mv.push(id); m.lnew=(m.lnew||[]).concat(id); } else { m.pend=m.pend||[]; if(!m.pend.includes(id)) m.pend.push(id); } } } }   /* 招式满了：只记进「想学会」，不弹窗问（Kris 2026-12-25），以后在宝可梦详情的招式里自己换 */
const rndTM=()=>{ const ks=Object.keys(TMS); const nw=ks.filter(k=>!S.tm[k]); const p=nw.length?nw:ks; return +p[Math.floor(Math.random()*p.length)]; };
/* 双属性招式的克制倍率（Kris 2026-11-29）：两个都有效就相乘；一个无效（×0）另一个有效，就用有效那个的倍率再 ×2；两个都无效才是没有效果 */
function mv2Mult(a,b){ return a===0&&b===0?0:a===0?b*2:b===0?a*2:a*b; }
const mvLine=id=>`${MV[id][1]}${MV2[id]?'/'+MV2[id]:''} · ${catName(id)} · ${window.MVNOTE&&MVNOTE[id]?MVNOTE[id]+' · ':(id===447||id===67)?'威力看对手体重 · ':MV[id][2]?'威力'+MV[id][2]+' · ':''}${MV[id][3]>100?'必中':'命中'+MV[id][3]} · PP${MV[id][4]}${SIG[id]?' · 专属':''}`;
const bond=(m,n)=>{ if(m.ball==='b_luxury') n=Math.ceil(n*1.5); m.fr=Math.min(255,(m.fr||0)+n) };
const todNow=()=>{ const h=new Date(Date.now()+8*3600e3).getUTCHours(); return h>=6&&h<18?'day':'night' };
const todOK=e=>!e.tod||(e.tod==='night'?todNow()==='night':todNow()==='day');
/* 难度第三期（Kris 2026-10-27）进化条件：升级进化要有亲密度（普通 40，进化成稀有 / 传说的 80），进化成稀有（★3）要 100 星尘、传说 / 幻兽（★4）要 300 星尘；道具 / 交换进化不要亲密度，但同样要星尘 */
const evoFr=e=>(e.k==='lv'||e.k==='cond')?(SP[e.to][3]>=3?80:40):0, evoStars=e=>SP[e.to][3]>=4?300:SP[e.to][3]===3?100:0;
const evoOK=(m,e)=>(m.fr||0)>=evoFr(e)&&S.stars>=evoStars(e)&&evoOK0(m,e);
const evoOK0=(m,e)=>e.k==='lv'?m.lv>=e.lv&&todOK(e): e.k==='item'?(S.items['i'+e.item]||0)>0&&(!e.lv||m.lv>=e.lv): e.k==='trade'?(S.items.link||0)>0: e.k==='friend'?(m.fr||0)>=100&&todOK(e): m.lv>=e.lv;
const evoText=e=>{ const ex=(evoFr(e)?` · 亲密度 ${evoFr(e)}`:'')+(evoStars(e)?` · 星尘 ${evoStars(e)}`:''); return evoText0(e)+ex; };
const evoText0=e=>{ const td=e.tod?' · '+(e.tod==='night'?'夜晚':'白天'):''; return e.k==='lv'?'Lv'+e.lv+td: e.k==='item'?iImg('i'+e.item,20)+' '+ITEMS['i'+e.item][0]+' ×'+(S.items['i'+e.item]||0)+(e.lv?' · Lv'+e.lv:''): e.k==='trade'?iImg('link',20)+' 交换连接线 ×'+(S.items.link||0): e.k==='friend'?'亲密度 100'+td: '特殊条件，简化为 Lv'+e.lv };
const canEvo=m=>(EVO[m.id]||[]).some(e=>(e.k==='lv'||e.k==='friend'||e.k==='cond')&&evoOK(m,e));
function addExp(m,n){ let up=0; const oldLv=m.lv; getMoves(m); m.exp+=n; while(m.lv<100&&m.exp>=need(m.lv)){m.exp-=need(m.lv);m.lv++;up++} if(m.lv>=100)m.exp=0; if(up) checkLearn(m,oldLv); return up }
const nameOf=m=>SP[m.id][0];
const SPECIAL=new Set([13,16,49,51,52,53,55,56,57,58,59,60,61,62,63,71,72,76,80,82,83,84,85,87,93,94,101,123,124,126,129,138,145,149,161,173,177,181,188,189,190,192,196,202,225,237,239,243,246,247,248,250,253,255,257,284,295,296,304,307,308,311,314,315,318,323,324,326,329,330,338,341,345,351,352,353,354,362,376,378,396,399,403,405,406,408,410,411,412,414,426,429,430,434,435,436,437,447,448,449,451,459,460,463,465,466,473,474,481,482,485,486,491,496,497,499,500,503,506,510,515,517,518,519,520,521,522,524,527,536,539,540,542,545,546,547,548,549,551,552,554,555,558,562,570,573,574,577,584,585,586,592,593,594,595,605,611,613,617,618,623,625,627,629,631,633,635,637,639,641,643,645,647,649,651,653,655,657,664,676,682,686,687,691,697,698,700,703,704,705,711,714,717,719,720,722,723,725,728,730,732,733,734,736,737,739,740,744,745,786,787,790,795,796,797,800,801,802,804,805,807,815,819,820,821,822,825,826,831,832,835,840,841,844,846,847,848,851,855,871,874,876,877,879,886,888,890,901,902,903,905,906,907,909,911,914,917,919,795]);   /* 特殊招式的编号，其余都是物理招式 */
const catName=id=>!MV[id][2]?'变化':SPECIAL.has(id)?'特殊':'物理';
/* 性格和努力值（Kris 2026-10-27，难度第二期）：25 种性格，一项 +10%、一项 -10%（HP 不受影响）；努力值打赢战斗时加在对手最强的那项能力上，每项最多 252、总共 510，每 4 点 +1 级的加成（Lv100 时每项最多 +63） */
const NATS=[['勤奋'],['孤独',5,6],['勇敢',5,7],['固执',5,8],['调皮',5,9],['大胆',6,5],['坦率'],['悠闲',6,7],['淘气',6,8],['无虑',6,9],['胆小',7,5],['急躁',7,6],['认真'],['爽朗',7,8],['天真',7,9],['内敛',8,5],['慢吞吞',8,6],['冷静',8,7],['害羞'],['马虎',8,9],['沉着',9,5],['温顺',9,6],['狂妄',9,7],['慎重',9,8],['浮躁']];
const STN={4:'HP',5:'攻击',6:'防御',7:'速度',8:'特攻',9:'特防'};
/* 性格薄荷（Kris 2026-11-02，传说道具）：25 种性格各一种，用了直接把宝可梦的性格改成这一种；从珍宝阁「活动 · 道具（薄荷）」抽，每周换一种性格 */
const MINTS={}; NATS.forEach((n,i)=>{ MINTS['mt_'+i]=[i]; ITEMS['mt_'+i]=[n[0]+'薄荷',`放进培育中心的性格栏（性格培育），把宝可梦的性格改成「${n[0]}」（${n[1]?`${STN[n[1]]} +10%，${STN[n[2]]} −10%`:'没有加成，也没有减益'}）。放进去时用掉 1 个（传说道具，不能卖、不能交换）`]; });
const natOf=m=>m.nat!=null?m.nat:(m.uid!=null?((Math.imul(m.uid,2654435761)>>>0)%25):12);   /* 没有记性格的（老存档、对手）：按编号固定算出来，对手一律「认真」 */
const natLabel=m=>{ const n=NATS[natOf(m)]; return n[1]?`${n[0]}（${STN[n[1]]} +10%，${STN[n[2]]} -10%）`:`${n[0]}（没有加成）`; };
const evOf=(m,i)=>(m.ev&&m.ev[i])||0, evTotal=m=>m.ev?Object.keys(m.ev).reduce((a,k)=>a+(m.ev[k]||0),0):0;
const evBonus=(m,i)=>Math.floor(Math.floor(evOf(m,i)/4)*m.lv/100);
/* 粘糕（Kris 2026-10-29，传说道具）：一次性，每个让一项「基础点数」+10（每项最多 30），基础点数直接加在能力上（算完性格之后）；净空粘糕清空全部。
   入手：道馆重赛同一位馆主三个难度合计 9 星送 1 个（自己选），抽道具的传说档也会抽到 */
const MOCHI={mc_hp:[4,'#3aa0e0'],mc_atk:[5,'#e03a3a'],mc_def:[6,'#3a3a3a'],mc_spa:[8,'#7a3fc0'],mc_spd:[9,'#e8c820'],mc_spe:[7,'#2aa05a'],mc_clear:[0,'#f2f2f2']}, BPMAX=30, BPSTEP=10;   /* 每一种粘糕各自最多吃 3 个（6 种都能各吃 3 个，Kris 2026-10-29），一个 +10；净空粘糕清掉后可以再吃 */
const bpOf=(m,i)=>(m.bp&&m.bp[i])||0, bpTotal=m=>m.bp?Object.values(m.bp).reduce((a,x)=>a+(x||0),0):0;
const bpTag=(m,i)=>bpOf(m,i)?`<small class="bptag" title="粘糕的基础点数 +${bpOf(m,i)}">(+${bpOf(m,i)})</small> `:'';
function useMochi(m,k){ if((S.items[k]||0)<1) return toast('没有'+ITEMS[k][0]); const i=MOCHI[k][0];
  if(k==='mc_clear'){ if(!bpTotal(m)) return toast('这只宝可梦没有基础点数'); m.bp={}; } else { m.bp=m.bp||{}; if(bpOf(m,i)>=BPMAX) return toast(`${ITEMS[k][0]} 已经吃满 3 个了`); m.bp[i]=Math.min(BPMAX,bpOf(m,i)+BPSTEP); }
  S.items[k]--; save(); toast(k==='mc_clear'?`${nameOf(m)} 的基础点数全部消失了`:`${nameOf(m)} 吃了${ITEMS[k][0]}，${STN[i]} +${BPSTEP}（这种已吃 ${bpOf(m,i)/BPSTEP}/3 个）`); }

function mintBlock(m){ const own=Object.keys(MINTS).filter(k=>(S.items[k]||0)>0); if(!own.length) return '';
  return `<div class="md-sec"><div class="md-h">性格薄荷 <span class="muted">现在是「${NATS[natOf(m)][0]}」，薄荷要放进培育中心的性格栏才有用</span></div><div class="row" style="gap:6px;flex-wrap:wrap">${own.map(k=>`<span class="chip" title="${ITEMS[k][1]}">${iImg(k,20)} ${ITEMS[k][0]} ×${S.items[k]}</span>`).join('')}<button class="btn alt" data-gonat="1">去性格培育</button></div></div>`; }
const evTag=(m,i)=>evBonus(m,i)>0?`<small class="evtag" title="努力值 ${evOf(m,i)}，能力 +${evBonus(m,i)}">(+${evBonus(m,i)})</small> `:'';   /* 有努力值的能力，在数值前注明加了多少（Kris 2026-10-29） */
const stat=(m,i)=>{ const b6=BASE6[m.id], f=i===8?5:i===9?6:i; const b=b6?(i===5?b6[1]:i===6?b6[2]:i===7?b6[5]:i===8?b6[3]:i===9?b6[4]:SP[m.id][i]):SP[m.id][f]; let v=Math.floor(b*2*m.lv/50)+5+evBonus(m,i); const n=NATS[natOf(m)]; if(n[1]===i) v=Math.floor(v*1.1); else if(n[2]===i) v=Math.floor(v*.9); v+=bpOf(m,i); return m.sm?Math.floor(v*m.sm):v; };   /* m.sm：世界 Boss 的能力值倍数（攻击、防御、特攻、特防、速度；HP 另外用 hpm） */
const maxhp=m=>Math.floor(SP[m.id][4]*2*m.lv/50)+m.lv+10+evBonus(m,4)+bpOf(m,4);
function genQuests(){
  const L=S.tl||1, t=Math.floor(L/10), sc=1+t*.8, R=(c,st,it)=>({coins:Math.round(c*sc),stars:Math.round(st*sc),...(it?{items:it}:{})});
  const easy=[{k:'fed',t:'给宝可梦喂食 2 次',n:2,h:0,r:{coins:60,stars:8},c:0,easy:1},{k:'won',t:'赢得 1 场战斗',n:1,h:0,r:{stars:8},c:0,easy:1},{k:'caught',t:'捕捉 1 只野生宝可梦',n:1,h:0,r:{stars:8,items:{candy:1}},c:0,easy:1}];
  const pool=[{k:'won',t:`赢得 ${2+t*2} 场战斗`,n:2+t*2,r:R(120,8,{candy:1+t})},{k:'fed',t:`给宝可梦喂食 ${4+t*2} 次`,n:4+t*2,r:R(100,6,{m_xp1:1+Math.floor(t/2)})},{k:'caught',t:`捕捉 ${2+t} 只野生宝可梦`,n:2+t,r:R(140,8,{b_great:2+t})}];
  if(L>=8) pool.push({k:'harvest',t:`在农场收获 ${1+t} 次`,n:1+t,r:R(130,8,{br_sitrus:2+t})});
  if(L>=10) pool.push({k:'mine',t:`在矿洞挖掘 ${2+t*2} 次`,n:2+t*2,r:R(150,10,{i80:1})});
  if(L>=12) pool.push({k:'explore',t:`完成 ${1+Math.floor(t/2)} 次地图探索`,n:1+Math.floor(t/2),r:R(180,10,{m_xp2:1+Math.floor(t/3)})});
  if(L>=15) pool.push({k:'boss',t:'击败 1 只世界 Boss',n:1,r:R(300,20,{m_xp3:1})});
  const hard=[]; const src=pool.slice(); while(hard.length<3&&src.length){ hard.push(src.splice(Math.floor(Math.random()*src.length),1)[0]); }
  return [...easy,...hard.map(q=>({...q,h:0,c:0}))];
}
function questsFor(){ if(S.qday!==today()){ S.qday=today(); S.quests=genQuests(); S.stats={fed:0,won:0,caught:0}; S.qs922=1; }
  /* 星尘加多那天（Kris 2026-12-28）：已经发下来、还没领的每日 / 每周 / 每月任务也补上，只补一次 */
  if(!S.qs922){ S.qs922=1; (S.quests||[]).forEach(q=>{ if(!q.c&&q.r&&q.easy) q.r.stars=8; }); }
  [S.wq,S.mq].forEach(P=>{ if(P&&P.list&&!P.sx){ P.sx=1; P.list.forEach(q=>{ if(!q.c&&q.r&&q.r.stars) q.r.stars=Math.round(q.r.stars*1.1); }); } }); }
/* 野外和重复挑战的星尘（Kris 2026-12-28）：每天有上限，野外 = 捕捉一只的 10 倍、重复挑战（道馆、重赛、四天王重赛、传奇训练家、霸主、讨伐战）合计 30；满了奖励里就不写星尘 */
/* 捕捉的星尘跟训练家等级（Kris 2026-12-28）：2 起，每 10 级 +1（Lv100 = 12）；野外的每天上限跟着变，一直是捕捉一只的 10 倍 */
const catchStar=()=>2+Math.floor(Math.min(100,S.tl||1)/10);
const STARCAP={get w(){ return catchStar()*10; },r:30};
const starDay=()=>{ const t=today(); if(!S.dst||S.dst.d!==t) S.dst={d:t,w:0,r:0}; return S.dst; };
const starLeft=(k,n)=>Math.max(0,Math.min(n,STARCAP[k]-starDay()[k]));
const rpR=r=>{ const o={...r,rp:1}, n=starLeft('r',r.stars||0); if(n) o.stars=n; else delete o.stars; return o; };
function wildStar(n){ const v=starLeft('w',n); if(v){ starDay().w+=v; S.stars+=v; } return v; }

/* ---------- 每周任务 / 每月任务（Kris 2026-10-29）：每周一 0 点、每月 1 号 0 点（SGT）刷新。进度和每日任务共用同一套统计；全部完成再送一份大奖 ---------- */
const PGK={pull:'抽卡（宝可梦或道具）',qdone:'完成每日任务',checkin:'签到',wdone:'每周任务全部完成'};
function genPeriod(kind){ const L=S.tl||1, t=Math.floor(L/10), sc=1+t*.5, W=kind==='w', m=W?1:4, R=(c,st,it)=>({coins:Math.round(c*sc*(W?1:2.5)),stars:Math.round(st*sc*(W?1:2.5)*1.1),...(it?{items:it}:{})});
  const L0=[{k:'won',t:`赢得 ${15*m} 场战斗`,n:15*m,r:R(600,40,{m_xp2:W?2:5})},{k:'caught',t:`捕捉 ${10*m} 只野生宝可梦`,n:10*m,r:R(600,40,{b_ultra:W?5:15})},{k:'fed',t:`给宝可梦喂食 ${20*m} 次`,n:20*m,r:R(500,30,{br_sitrus:W?5:15})},
    {k:'qdone',t:`完成 ${15*m} 条每日任务`,n:15*m,r:R(800,50,{candy:W?1:3})},{k:'checkin',t:`签到 ${W?5:20} 天`,n:W?5:20,r:R(700,60,{m_xp3:W?1:3})},{k:'pull',t:`抽卡 ${20*m} 次`,n:20*m,r:R(500,80)}];
  if(L>=10) L0.push({k:'mine',t:`在矿洞挖掘 ${15*m} 次`,n:15*m,r:R(700,40,{i80:W?1:3})});
  if(L>=15) L0.push({k:'boss',t:`击败 ${W?3:10} 只世界 Boss`,n:W?3:10,r:R(1200,80,{m_xp3:W?2:5})});
  if(!W) L0.push({k:'wdone',t:'每周任务全部完成 3 次',n:3,r:R(2000,150,{m_xp4:1})});
  return L0.map(q=>({...q,h:0,c:0})); }
const PBONUS={w:()=>({coins:5000,stars:80,items:{candy:3,m_xp3:2}}),m:()=>({coins:20000,stars:300,items:{[Object.keys(MOCHI).filter(k=>k!=='mc_clear')[Math.floor(Math.random()*6)]]:1,m_xp4:2}})};   /* 全部完成的大奖：每月的送 1 个粘糕（传说道具） */
const monthKey=()=>today().slice(0,7);
function periodFor(){ const wk=weekInfo().key, mk=monthKey(); if(!S.wq||S.wq.key!==wk) S.wq={key:wk,list:genPeriod('w'),b:0,sx:1}; if(!S.mq||S.mq.key!==mk) S.mq={key:mk,list:genPeriod('m'),b:0,sx:1}; }
function progP(k,n){ periodFor(); [S.wq,S.mq].forEach(P=>P.list.forEach(q=>{ if(q.k===k) q.h=Math.min(q.n,q.h+(n||1)); })); }
const pLeft=k=>{ if(k==='w') return weekInfo().left+' 天'; const d=new Date(today()+'T00:00:00Z'), e=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1)); return Math.round((e-d)/864e5)+' 天'; };
function periodCard(kind){ periodFor(); const P=kind==='w'?S.wq:S.mq, nm=kind==='w'?'每周任务':'每月任务', all=P.list.every(q=>q.c), done=P.list.filter(q=>q.c).length;
  return `<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:8px"><h2 style="margin:0">${nm} <span class="muted" style="font-weight:400">还剩 ${pLeft(kind)} · 已完成 ${done}/${P.list.length}</span></h2></div>
  <div class="list">${P.list.map((q,i)=>`<div class="item"><div class="l">${questIcon(q.k)}<div style="min-width:0"><b>${q.t}</b> <span class="muted">${q.h}/${q.n}</span><div class="bar mbar" style="max-width:220px"><i style="width:${Math.round(q.h/q.n*100)}%"></i></div><div class="muted">奖励：${rtextH(q.r)}</div></div></div><button class="btn ${q.c?'alt':''}" data-pq="${kind}:${i}" ${q.h<q.n||q.c?'disabled':''}>${q.c?'已领取':'领取'}</button></div>`).join('')}
  <div class="item" style="border:2px solid #c9a020"><div class="l">${iImg(kind==='w'?'candy':'mc_hp',30)}<div><b>全部完成奖励</b> <span class="muted">${done}/${P.list.length}</span><div class="muted" style="white-space:normal;overflow:visible;display:block;-webkit-line-clamp:none">${kind==='w'?rtextH(PBONUS.w()):rtextH({coins:20000,stars:300,items:{m_xp4:2}})+' · 随机粘糕 ×1（传说道具）'}</div></div></div><button class="btn ${P.b?'alt':''}" data-pb="${kind}" ${all&&!P.b?'':'disabled'}>${P.b?'已领取':'领取'}</button></div></div>
  <div class="muted" style="margin-top:8px">${kind==='w'?'每周一 0 点（SGT）刷新。':'每月 1 号 0 点（SGT）刷新。'}进度和每日任务一起算：打赢战斗、捕捉、喂食、领每日任务、签到、抽卡、挖矿、世界 Boss 都会累计；数量会随训练家等级变多，奖励也会变多。</div></div>`; }
function pClaimMsgs(kind,L){ L.forEach(q=>{ q.c=1; }); give(mergeR(L.map(q=>q.r))); return [...L.map(q=>q.t+'：'+rtext(q.r)),tgain(L.length*(kind==='w'?40:120))]; }
function pClaim(kind,L){ rwRun(`${kind==='w'?'每周':'每月'}任务奖励`,()=>pClaimMsgs(kind,L)); save(); render(); }
function pBonusMsg(k){ const P=k==='w'?S.wq:S.mq; P.b=1; const r=PBONUS[k](); if(k==='w') progP('wdone'); give(r); return rtext(r)+'；'+tgain(k==='w'?150:500); }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-pq]'), c=e.target.closest('[data-pb]'); if(!b&&!c) return; periodFor();
  if(b){ const [k,i]=b.dataset.pq.split(':'), P=k==='w'?S.wq:S.mq, q=P.list[+i]; if(!q||q.c||q.h<q.n) return; return pClaim(k,[q]); }
  const k=c.dataset.pb, P=k==='w'?S.wq:S.mq; if(P.b||!P.list.every(q=>q.c)) return; rwRun(`${k==='w'?'每周':'每月'}任务全部完成！`,()=>pBonusMsg(k)); save(); render(); });
function prog(k){ progP(k); questsFor(); S.quests.forEach(q=>{ if(q.k===k) q.h=Math.min(q.n,q.h+1) }); cmFor(); S.cm.list.forEach(q=>{ if(q.k===k) q.h=Math.min(q.n,q.h+1) }); }
function give(r){ if(r.rp&&r.stars) starDay().r+=r.stars; if(r.items){ for(const k of Object.keys(r.items)){ if((typeof BICOND!=='undefined'&&BICOND[k]&&!biOK(k))||(typeof RARE!=='undefined'&&RARE[k]&&!rareOK(k))){ r.items.berry=(r.items.berry||0)+r.items[k]; delete r.items[k]; } } } if(r.tm) S.tm[r.tm]=1; (r.tms||[]).forEach(t=>S.tm[t]=1); if(r.coins) S.coins+=r.coins; if(r.stars) S.stars+=r.stars; for(const k in (r.items||{})) S.items[k]=(S.items[k]||0)+r.items[k]; if(typeof oneCap==='function') oneCap(); }
/* 训练家等级（Kris 2026-10-24）：签到、任务、对战、捕捉都给训练家经验；等级决定功能开放和野生/NPC/抽宝可梦的等级上限 */
const tneed=l=>50+l*20;
function tgain(n){ S.tl=S.tl||1; S.tx=(S.tx||0)+n; let up=0; while(S.tl<100&&S.tx>=tneed(S.tl)){ S.tx-=tneed(S.tl); S.tl++; up++; S.coins+=100; S.stars+=5; } if(S.tl>=100) S.tx=0; return `训练家 +${n} 经验`+(up?`，升到 Lv${S.tl}！（每升 1 级送 100 金币、5 星尘）`:''); }
const reqLv=team=>Math.max(1,Math.round(avgLv(team)*0.55));
/* 难度第二期（Kris 2026-10-27）：道馆 / 四天王 / 冠军除了训练家等级，还要「队伍平均等级 ≥ 对手平均等级 × 0.75」；下一个地区要先成为上一个地区的冠军 */
const teamAvgLv=()=>{ const ms=S.team.map(mon).filter(Boolean); return ms.length?Math.round(ms.reduce((a,m)=>a+m.lv,0)/ms.length):0; };
const needTeam=team=>Math.max(1,Math.ceil(avgLv(team)*.75));
const regOpen=ri=>DEVALL()||ri===0||!!(S.champ&&S.champ[ri-1]);
const gate=(team,ri)=>DEVALL()?'':!regOpen(ri)?`要先成为${TR.regions[ri-1].region_zh}冠军`:S.tl<reqLv(team)?`训练家等级不够，需要 Lv${reqLv(team)}`:teamAvgLv()<needTeam(team)?`队伍平均等级不够：需要 Lv${needTeam(team)}（现在 Lv${teamAvgLv()}）`:'';
const gateTxt=(team,ri)=>`<b style="color:${teamAvgLv()>=needTeam(team)?'var(--leaf)':'var(--red)'}">队伍平均需要 Lv${needTeam(team)}（现在 ${teamAvgLv()}）</b>`;
const FEAT={nursery:15,arena:3,gym:5,e4:15,legend:30,farm:8,explore:12,mine:10,fish:10,fossil:20,urg:5,sq:10,auction:15,trade:10};
/* 开发者模式下等级门槛当作 0：devZero(对象, 要改的键) 把那些数字改成「开发者模式回 0，不然回原本的值」 */
function devZero(o,keys){ if(!o) return; (keys||Object.keys(o)).forEach(k=>{ const d=Object.getOwnPropertyDescriptor(o,k); if(!d||d.get||typeof d.value!=='number') return; const v=d.value; Object.defineProperty(o,k,{get:()=>DEVALL()?0:v,enumerable:true,configurable:true}); }); }
function featDev(){ devZero(FEAT); try{ devZero(FARM_BULK); EXA.forEach(A=>devZero(A,['lv'])); SQ.forEach(q=>devZero(q,['tl'])); devZero(EX_SLOT_LV); }catch(e){} }
featDev(); setTimeout(()=>{ featDev(); if(DEVALL()) try{ render(); }catch(e){} },0);   /* 后面才定义的（农场一键、探索地图、支线任务）等脚本跑完再补一次 */   /* 开发者模式：所有功能都不看训练家等级（Kris 2026-11-28）；后面才加的功能等脚本跑完再补一次 */
const DUO_LV=20;
const okSp=(id,cap)=>{ const l=legendLv(id); return l?l<=cap:minLv(id)<=cap; };
function pickId(rar,cap){ for(let r=rar;r>=1;r--){ const q=POOL[r].filter(id=>okSp(id,cap)); if(q.length) return formRoll(q[Math.floor(Math.random()*q.length)],cap); } return 10; }
const rtext=r=>[r.tm&&`TM${r.tm} ${MV[TMS[r.tm]][0]}`,(r.tms&&r.tms.length)&&`TM ${r.tms.map(t=>t+' '+MV[TMS[t]][0]).join('、')}`,r.coins&&`金币 +${r.coins}`,r.stars&&`星尘 +${r.stars}`,...Object.entries(r.items||{}).map(([k,v])=>`${ITEMS[k][0]} ×${v}`)].filter(Boolean).join('，');

const STONES={"ms_gengarite": {"n": "耿鬼进化石", "sp": 94, "f": [10038]}, "ms_gardevoirite": {"n": "沙奈朵进化石", "sp": 282, "f": [10051]}, "ms_ampharosite": {"n": "电龙进化石", "sp": 181, "f": [10045]}, "ms_venusaurite": {"n": "妙蛙花进化石", "sp": 3, "f": [10033]}, "ms_charizardite-x": {"n": "喷火龙进化石Ｘ", "sp": 6, "f": [10034]}, "ms_blastoisinite": {"n": "水箭龟进化石", "sp": 9, "f": [10036]}, "ms_mewtwonite-x": {"n": "超梦进化石Ｘ", "sp": 150, "f": [10043]}, "ms_mewtwonite-y": {"n": "超梦进化石Ｙ", "sp": 150, "f": [10044]}, "ms_blazikenite": {"n": "火焰鸡进化石", "sp": 257, "f": [10050]}, "ms_medichamite": {"n": "恰雷姆进化石", "sp": 308, "f": [10054]}, "ms_houndoominite": {"n": "黑鲁加进化石", "sp": 229, "f": [10048]}, "ms_aggronite": {"n": "波士可多拉进化石", "sp": 306, "f": [10053]}, "ms_banettite": {"n": "诅咒娃娃进化石", "sp": 354, "f": [10056]}, "ms_tyranitarite": {"n": "班基拉斯进化石", "sp": 248, "f": [10049]}, "ms_scizorite": {"n": "巨钳螳螂进化石", "sp": 212, "f": [10046]}, "ms_pinsirite": {"n": "凯罗斯进化石", "sp": 127, "f": [10040]}, "ms_aerodactylite": {"n": "化石翼龙进化石", "sp": 142, "f": [10042]}, "ms_lucarionite": {"n": "路卡利欧进化石", "sp": 448, "f": [10059]}, "ms_abomasite": {"n": "暴雪王进化石", "sp": 460, "f": [10060]}, "ms_kangaskhanite": {"n": "袋兽进化石", "sp": 115, "f": [10039]}, "ms_gyaradosite": {"n": "暴鲤龙进化石", "sp": 130, "f": [10041]}, "ms_absolite": {"n": "阿勃梭鲁进化石", "sp": 359, "f": [10057]}, "ms_charizardite-y": {"n": "喷火龙进化石Ｙ", "sp": 6, "f": [10035]}, "ms_alakazite": {"n": "胡地进化石", "sp": 65, "f": [10037]}, "ms_heracronite": {"n": "赫拉克罗斯进化石", "sp": 214, "f": [10047]}, "ms_mawilite": {"n": "大嘴娃进化石", "sp": 303, "f": [10052]}, "ms_manectite": {"n": "雷电兽进化石", "sp": 310, "f": [10055]}, "ms_garchompite": {"n": "烈咬陆鲨进化石", "sp": 445, "f": [10058]}, "ms_latiasite": {"n": "拉帝亚斯进化石", "sp": 380, "f": [10062]}, "ms_latiosite": {"n": "拉帝欧斯进化石", "sp": 381, "f": [10063]}, "ms_swampertite": {"n": "巨沼怪进化石", "sp": 260, "f": [10064]}, "ms_sceptilite": {"n": "蜥蜴王进化石", "sp": 254, "f": [10065]}, "ms_sablenite": {"n": "勾魂眼进化石", "sp": 302, "f": [10066]}, "ms_altarianite": {"n": "七夕青鸟进化石", "sp": 334, "f": [10067]}, "ms_galladite": {"n": "艾路雷朵进化石", "sp": 475, "f": [10068]}, "ms_audinite": {"n": "差不多娃娃进化石", "sp": 531, "f": [10069]}, "ms_metagrossite": {"n": "巨金怪进化石", "sp": 376, "f": [10076]}, "ms_sharpedonite": {"n": "巨牙鲨进化石", "sp": 319, "f": [10070]}, "ms_slowbronite": {"n": "呆壳兽进化石", "sp": 80, "f": [10071]}, "ms_steelixite": {"n": "大钢蛇进化石", "sp": 208, "f": [10072]}, "ms_pidgeotite": {"n": "大比鸟进化石", "sp": 18, "f": [10073]}, "ms_glalitite": {"n": "冰鬼护进化石", "sp": 362, "f": [10074]}, "ms_diancite": {"n": "蒂安希进化石", "sp": 719, "f": [10075]}, "ms_cameruptite": {"n": "喷火驼进化石", "sp": 323, "f": [10087]}, "ms_lopunnite": {"n": "长耳兔进化石", "sp": 428, "f": [10088]}, "ms_salamencite": {"n": "暴飞龙进化石", "sp": 373, "f": [10089]}, "ms_beedrillite": {"n": "大针蜂进化石", "sp": 15, "f": [10090]}, "ms_clefablite": {"n": "皮可西进化石", "sp": 36, "f": [10278]}, "ms_victreebelite": {"n": "大食花进化石", "sp": 71, "f": [10279]}, "ms_starminite": {"n": "宝石海星进化石", "sp": 121, "f": [10280]}, "ms_dragoninite": {"n": "快龙进化石", "sp": 149, "f": [10281]}, "ms_meganiumite": {"n": "大竺葵进化石", "sp": 154, "f": [10282]}, "ms_feraligite": {"n": "大力鳄进化石", "sp": 160, "f": [10283]}, "ms_skarmorite": {"n": "盔甲鸟进化石", "sp": 227, "f": [10284]}, "ms_froslassite": {"n": "雪妖女进化石", "sp": 478, "f": [10285]}, "ms_heatranite": {"n": "席多蓝恩进化石", "sp": 485, "f": [10311]}, "ms_darkranite": {"n": "达克莱伊进化石", "sp": 491, "f": [10312]}, "ms_emboarite": {"n": "炎武王进化石", "sp": 500, "f": [10286]}, "ms_excadrite": {"n": "龙头地鼠进化石", "sp": 530, "f": [10287]}, "ms_scolipite": {"n": "蜈蚣王进化石", "sp": 545, "f": [10288]}, "ms_scraftinite": {"n": "头巾混混进化石", "sp": 560, "f": [10289]}, "ms_eelektrossite": {"n": "麻麻鳗鱼王进化石", "sp": 604, "f": [10290]}, "ms_chandelurite": {"n": "水晶灯火灵进化石", "sp": 609, "f": [10291]}, "ms_chesnaughtite": {"n": "布里卡隆进化石", "sp": 652, "f": [10292]}, "ms_delphoxite": {"n": "妖火红狐进化石", "sp": 655, "f": [10293]}, "ms_greninjite": {"n": "甲贺忍蛙进化石", "sp": 658, "f": [10294]}, "ms_pyroarite": {"n": "火炎狮进化石", "sp": 668, "f": [10295]}, "ms_floettite": {"n": "花叶蒂进化石", "sp": 670, "f": [10296]}, "ms_malamarite": {"n": "乌贼王进化石", "sp": 687, "f": [10297]}, "ms_barbaracite": {"n": "龟足巨铠进化石", "sp": 689, "f": [10298]}, "ms_dragalgite": {"n": "毒藻龙进化石", "sp": 691, "f": [10299]}, "ms_hawluchanite": {"n": "摔角鹰人进化石", "sp": 701, "f": [10300]}, "ms_drampanite": {"n": "老翁龙进化石", "sp": 780, "f": [10302]}, "ms_zeraorite": {"n": "捷拉奥拉进化石", "sp": 807, "f": [10319]}, "ms_falinksite": {"n": "列阵兵进化石", "sp": 870, "f": [10303]}, "ms_raichunite-x": {"n": "雷丘进化石X", "sp": 26, "f": [10304]}, "ms_raichunite-y": {"n": "雷丘进化石Y", "sp": 26, "f": [10305]}, "ms_chimechite": {"n": "风铃铃进化石", "sp": 358, "f": [10306]}, "ms_absolite-z": {"n": "阿勃梭鲁进化石Z", "sp": 359, "f": [10307]}, "ms_staraptite": {"n": "姆克鹰进化石", "sp": 398, "f": [10308]}, "ms_garchompite-z": {"n": "烈咬陆鲨进化石Z", "sp": 445, "f": [10309]}, "ms_lucarionite-z": {"n": "路卡利欧进化石Z", "sp": 448, "f": [10310]}, "ms_golurkite": {"n": "泥偶巨人进化石", "sp": 623, "f": [10313]}, "ms_meowsticite": {"n": "超能妙喵进化石", "sp": 678, "f": [10314, 10326]}, "ms_crabominite": {"n": "好胜毛蟹进化石", "sp": 740, "f": [10315]}, "ms_golisopite": {"n": "具甲武者进化石", "sp": 768, "f": [10316]}, "ms_magearnite": {"n": "玛机雅娜进化石", "sp": 801, "f": [10317, 10318]}, "ms_scovillainite": {"n": "狠辣椒进化石", "sp": 952, "f": [10320]}, "ms_baxcalibrite": {"n": "戟脊龙进化石", "sp": 998, "f": [10325]}, "ms_tatsugirinite": {"n": "米立龙进化石", "sp": 978, "f": [10322, 10323, 10324]}, "ms_glimmoranite": {"n": "晶光花进化石", "sp": 970, "f": [10321]}};
const FORM_STONE={"10038": "ms_gengarite", "10051": "ms_gardevoirite", "10045": "ms_ampharosite", "10033": "ms_venusaurite", "10034": "ms_charizardite-x", "10036": "ms_blastoisinite", "10043": "ms_mewtwonite-x", "10044": "ms_mewtwonite-y", "10050": "ms_blazikenite", "10054": "ms_medichamite", "10048": "ms_houndoominite", "10053": "ms_aggronite", "10056": "ms_banettite", "10049": "ms_tyranitarite", "10046": "ms_scizorite", "10040": "ms_pinsirite", "10042": "ms_aerodactylite", "10059": "ms_lucarionite", "10060": "ms_abomasite", "10039": "ms_kangaskhanite", "10041": "ms_gyaradosite", "10057": "ms_absolite", "10035": "ms_charizardite-y", "10037": "ms_alakazite", "10047": "ms_heracronite", "10052": "ms_mawilite", "10055": "ms_manectite", "10058": "ms_garchompite", "10062": "ms_latiasite", "10063": "ms_latiosite", "10064": "ms_swampertite", "10065": "ms_sceptilite", "10066": "ms_sablenite", "10067": "ms_altarianite", "10068": "ms_galladite", "10069": "ms_audinite", "10076": "ms_metagrossite", "10070": "ms_sharpedonite", "10071": "ms_slowbronite", "10072": "ms_steelixite", "10073": "ms_pidgeotite", "10074": "ms_glalitite", "10075": "ms_diancite", "10087": "ms_cameruptite", "10088": "ms_lopunnite", "10089": "ms_salamencite", "10090": "ms_beedrillite", "10278": "ms_clefablite", "10279": "ms_victreebelite", "10280": "ms_starminite", "10281": "ms_dragoninite", "10282": "ms_meganiumite", "10283": "ms_feraligite", "10284": "ms_skarmorite", "10285": "ms_froslassite", "10311": "ms_heatranite", "10312": "ms_darkranite", "10286": "ms_emboarite", "10287": "ms_excadrite", "10288": "ms_scolipite", "10289": "ms_scraftinite", "10290": "ms_eelektrossite", "10291": "ms_chandelurite", "10292": "ms_chesnaughtite", "10293": "ms_delphoxite", "10294": "ms_greninjite", "10295": "ms_pyroarite", "10296": "ms_floettite", "10297": "ms_malamarite", "10298": "ms_barbaracite", "10299": "ms_dragalgite", "10300": "ms_hawluchanite", "10302": "ms_drampanite", "10319": "ms_zeraorite", "10303": "ms_falinksite", "10304": "ms_raichunite-x", "10305": "ms_raichunite-y", "10306": "ms_chimechite", "10307": "ms_absolite-z", "10308": "ms_staraptite", "10309": "ms_garchompite-z", "10310": "ms_lucarionite-z", "10313": "ms_golurkite", "10314": "ms_meowsticite", "10326": "ms_meowsticite", "10315": "ms_crabominite", "10316": "ms_golisopite", "10317": "ms_magearnite", "10318": "ms_magearnite", "10320": "ms_scovillainite", "10325": "ms_baxcalibrite", "10322": "ms_tatsugirinite", "10323": "ms_tatsugirinite", "10324": "ms_tatsugirinite", "10321": "ms_glimmoranite"};
const ZC={"zc_normalium-z": {"n": "一般Ｚ", "t": "一般"}, "zc_firium-z": {"n": "火Ｚ", "t": "火"}, "zc_waterium-z": {"n": "水Ｚ", "t": "水"}, "zc_electrium-z": {"n": "电Ｚ", "t": "电"}, "zc_grassium-z": {"n": "草Ｚ", "t": "草"}, "zc_icium-z": {"n": "冰Ｚ", "t": "冰"}, "zc_fightinium-z": {"n": "格斗Ｚ", "t": "格斗"}, "zc_poisonium-z": {"n": "毒Ｚ", "t": "毒"}, "zc_groundium-z": {"n": "地面Ｚ", "t": "地面"}, "zc_flyinium-z": {"n": "飞行Ｚ", "t": "飞行"}, "zc_psychium-z": {"n": "超能力Ｚ", "t": "超能力"}, "zc_buginium-z": {"n": "虫Ｚ", "t": "虫"}, "zc_rockium-z": {"n": "岩石Ｚ", "t": "岩石"}, "zc_ghostium-z": {"n": "幽灵Ｚ", "t": "幽灵"}, "zc_dragonium-z": {"n": "龙Ｚ", "t": "龙"}, "zc_darkinium-z": {"n": "恶Ｚ", "t": "恶"}, "zc_steelium-z": {"n": "钢Ｚ", "t": "钢"}, "zc_fairium-z": {"n": "妖精Ｚ", "t": "妖精"}, "zc_pikanium-z": {"n": "皮卡丘Ｚ", "t": "电", "sp": [25], "mv": "皮卡皮卡必杀击", "pw": 210}, "zc_aloraichium-z": {"n": "阿罗雷Ｚ", "t": "电", "sp": [26], "mv": "驾雷驭电戏冲浪", "pw": 175}, "zc_eevium-z": {"n": "伊布Ｚ", "t": "一般", "sp": [133], "mv": "九彩升华齐聚顶", "pw": 200}, "zc_snorlium-z": {"n": "卡比兽Ｚ", "t": "一般", "sp": [143], "mv": "认真起来大爆击", "pw": 210}, "zc_mewnium-z": {"n": "梦幻Ｚ", "t": "超能力", "sp": [151], "mv": "起源超新星大爆炸", "pw": 185}, "zc_decidium-z": {"n": "狙射树枭Ｚ", "t": "幽灵", "sp": [724], "mv": "遮天蔽日暗影箭", "pw": 180}, "zc_incinium-z": {"n": "炽焰咆哮虎Ｚ", "t": "恶", "sp": [727], "mv": "极恶飞跃粉碎击", "pw": 180}, "zc_primarium-z": {"n": "西狮海壬Ｚ", "t": "水", "sp": [730], "mv": "海神庄严交响乐", "pw": 195}, "zc_tapunium-z": {"n": "卡璞Ｚ", "t": "妖精", "sp": [785, 786, 787, 788], "mv": "巨人卫士・阿罗拉", "pw": 100}, "zc_marshadium-z": {"n": "玛夏多Ｚ", "t": "幽灵", "sp": [802], "mv": "七星夺魂腿", "pw": 195}, "zc_kommonium-z": {"n": "杖尾鳞甲龙Ｚ", "t": "龙", "sp": [784], "mv": "炽魂热舞烈音爆", "pw": 185}, "zc_solganium-z": {"n": "索尔迦雷欧Ｚ", "t": "钢", "sp": [791], "mv": "日光回旋下苍穹", "pw": 200}, "zc_lunalium-z": {"n": "露奈雅拉Ｚ", "t": "幽灵", "sp": [792], "mv": "月华飞溅落灵霄", "pw": 200}, "zc_mimikium-z": {"n": "谜拟ＱＺ", "t": "妖精", "sp": [778], "mv": "亲密无间大乱揍", "pw": 190}, "zc_lycanium-z": {"n": "鬃岩狼人Ｚ", "t": "岩石", "sp": [745], "mv": "狼啸石牙飓风暴", "pw": 190}, "zc_ultranecrozium-z": {"n": "究极奈克洛Ｚ", "t": "超能力", "sp": [800], "mv": "焚天灭世炽光爆", "pw": 200}};
const BNAME={"br_pomeg":"榴石果","br_kelpsy":"藻根果","br_qualot":"比巴果","br_hondew":"哈密果","br_grepa":"萄葡果","br_tamato":"茄番果","m_super": "好伤药", "m_hyper": "厉害伤药", "m_max": "全满药", "m_full": "全复药", "m_revive": "活力碎片", "m_maxrevive": "活力块", "m_ether": "ＰＰ多项小补剂", "m_elixir": "ＰＰ多项全补剂", "m_xatk": "力量强化", "m_xdef": "防御强化", "m_xspd": "速度强化", "m_xp1": "经验糖果Ｓ", "m_xp2": "经验糖果Ｍ", "m_xp3": "经验糖果Ｌ", "m_xp4": "经验糖果ＸＬ", "br_oran": "橙橙果", "br_sitrus": "文柚果", "br_lum": "木子果", "br_cheri": "樱子果", "br_chesto": "零余果", "br_pecha": "桃桃果", "br_leppa": "苹野果", "br_persim": "柿仔果", "br_aspear": "利木果", "br_liechi": "枝荔果", "br_ganlon": "龙睛果", "br_salac": "沙鳞果", "br_starf": "星桃果", "br_rawst": "莓莓果", "br_figy": "勿花果", "br_wiki": "异奇果", "br_mago": "芒芒果", "br_aguav": "乐芭果", "br_iapapa": "芭亚果", "br_lansat": "兰萨果"};

/* ---------- 道具大扩充（Kris 2026-10-24）：药品、树果、超级石、Z 纯晶、图画 ---------- */
const BERRY={
 br_oran:{g:5,p:30,t:'exp',v:20,d:'喂食 +20 经验；战斗中回复 30 HP'},br_sitrus:{g:20,p:80,t:'exp',v:60,d:'喂食 +60 经验；战斗中回复 30% HP'},br_lum:{g:60,p:300,t:'exp',v:200,d:'喂食 +200 经验；战斗中复活一只倒下的宝可梦（HP 一半）'},
 br_rawst:{g:15,p:60,t:'exp',v:40,d:'喂食 +40 经验'},
 br_cheri:{g:10,p:50,t:'friend',v:15,d:'亲密度 +15（亲密度进化用）'},br_chesto:{g:15,p:80,t:'friend',v:30,d:'亲密度 +30'},br_pecha:{g:30,p:150,t:'friend',v:60,d:'亲密度 +60'},
 br_figy:{g:25,p:100,t:'team',v:30,d:'队伍里每只宝可梦 +30 经验'},br_wiki:{g:40,p:200,t:'team',v:60,d:'队伍里每只宝可梦 +60 经验'},br_mago:{g:60,p:400,t:'team',v:120,d:'队伍里每只宝可梦 +120 经验'},br_aguav:{g:90,p:800,t:'team',v:250,d:'队伍里每只宝可梦 +250 经验'},br_iapapa:{g:120,p:1500,t:'team',v:500,d:'队伍里每只宝可梦 +500 经验'},
 br_leppa:{g:20,p:100,t:'bat',d:'战斗中回复招式 PP（每个技能 +10）'},br_liechi:{g:45,p:200,t:'bat',d:'战斗中攻击 ×1.5（整场）'},br_ganlon:{g:45,p:200,t:'bat',d:'战斗中受到的伤害 ×0.67（整场）'},br_salac:{g:45,p:200,t:'bat',d:'战斗中先出手（整场）'},
 br_persim:{g:8,p:60,t:'lure',v:1,d:'放在野外当诱饵，立刻引来一只野生宝可梦'},br_aspear:{g:40,p:250,t:'lure',v:2,d:'引来一只更稀有的野生宝可梦（超稀有以上机率更高）'},
 br_lansat:{g:60,p:400,t:'cb',d:'下一次捕捉的成功率 ×1.5'},br_starf:{g:90,p:600,t:'star',v:30,d:'直接得到 30 星尘'},br_pomeg:{g:30,p:250,t:'evd',s:4,d:'亲密度 +10；降低HP的努力值 10 点（给一只宝可梦用，战斗里不能用）'},br_kelpsy:{g:30,p:250,t:'evd',s:5,d:'亲密度 +10；降低攻击的努力值 10 点（给一只宝可梦用，战斗里不能用）'},br_qualot:{g:30,p:250,t:'evd',s:6,d:'亲密度 +10；降低防御的努力值 10 点（给一只宝可梦用，战斗里不能用）'},br_hondew:{g:30,p:250,t:'evd',s:8,d:'亲密度 +10；降低特攻的努力值 10 点（给一只宝可梦用，战斗里不能用）'},br_grepa:{g:30,p:250,t:'evd',s:9,d:'亲密度 +10；降低特防的努力值 10 点（给一只宝可梦用，战斗里不能用）'},br_tamato:{g:30,p:250,t:'evd',s:7,d:'亲密度 +10；降低速度的努力值 10 点（给一只宝可梦用，战斗里不能用）'}};
const MED={m_super:['超级伤药','战斗中回复 100 HP',120,12,'heal',100],m_hyper:['厉害伤药','战斗中回复 200 HP',300,20,'heal',200],m_max:['全满药','战斗中完全回复 HP',600,30,'heal',9999],m_full:['全复药','战斗中完全回复 HP，还会治好中毒、麻痹、灼伤、睡眠、冰冻、混乱',900,35,'heal',9999],
 m_revive:['活力碎片','战斗中让倒下的宝可梦以一半 HP 复活',500,15,'revive',.5],m_maxrevive:['活力块','战斗中让倒下的宝可梦完全复活',1200,30,'revive',1],
 m_ether1:['ＰＰ单项小补剂','战斗中回复 1 个招式的 PP 10 点',100,10,'pp1',10],m_ether:['ＰＰ多项小补剂','战斗中回复全部招式的 PP 各 10 点',150,12,'pp',10],m_mether:['ＰＰ单项全补剂','战斗中完全回复 1 个招式的 PP',300,20,'pp1',99],m_elixir:['ＰＰ多项全补剂','战斗中完全回复全部招式的 PP',400,25,'pp',99],
 m_xatk:['力量强化','战斗中攻击 ×1.5（整场）',150,8,'xatk'],m_xdef:['防御强化','战斗中受到的伤害 ×0.67（整场）',150,8,'xdef'],m_xspd:['速度强化','战斗中先出手（整场）',150,10,'xspd'],
 m_xp1:['经验糖果 S','对一只宝可梦 +100 经验',150],m_xp2:['经验糖果 M','对一只宝可梦 +500 经验',500],m_xp3:['经验糖果 L','对一只宝可梦 +2000 经验',1500],m_xp4:['经验糖果 XL','对一只宝可梦 +8000 经验',5000]};
const PRICE2={}; 
for(const k in BERRY){ ITEMS[k]=[BNAME[k]||k,BERRY[k].d]; PRICE2[k]=BERRY[k].p; }
for(const k in MED){ const m=MED[k]; ITEMS[k]=[m[0],m[1]]; PRICE2[k]=m[2]; }
for(const k in STONES){ ITEMS[k]=[STONES[k].n,`${SP[STONES[k].sp][0]} 携带后，战斗中可以 Mega 进化`]; PRICE2[k]=2500; }
for(const k in ZC){ const z=ZC[k]; ITEMS[k]=[z.n,z.sp?`${z.sp.map(i=>SP[i][0]).join('、')} 携带后，战斗中 ${z.t}系技能变成专属 Z 招式「${z.mv}」`:`携带后，战斗中 ${z.t}系技能可以变成 Z 招式`]; PRICE2[k]=z.sp?3000:1500; }
ITEMS.tm=['技能机器','TM'];
const LEG25=k=>(typeof STONES!=='undefined'&&!!STONES[k])||(typeof SIGN!=='undefined'&&!!SIGN[k])||k==='ms_blue-orb'||k==='ms_red-orb'||['b_master','m_xp4','candy','b_beast','b_origin'].includes(k);   /* 传说道具（超级石、抽道具传说档）：商场、拍卖、交换都按 25000（Kris 2026-10-29） */
const priceBase=k=>LEG25(k)?25000:ITEMPRICE[k]||BALLPRICE[k]||PRICE2[k]||evoPrice(k);
/* 价格调整（Kris 2026-10-30）：特性胶囊 30000；Z 纯晶：属性纯晶 15000、专属纯晶 25000；精灵球 1500，其他球按原来的比例 ×50；药品、树果、进化道具 ×10；传说道具仍是 25000 */
const priceOf=k=>{ if(k==='abcap') return 20000; if(LEG25(k)) return 25000; if(typeof ZC!=='undefined'&&ZC[k]) return ZC[k].sp?25000:15000;
  if(typeof BALLPRICE!=='undefined'&&BALLPRICE[k]) return k==='ball'?1500:BALLPRICE[k]*50;
  const b=priceBase(k); if((typeof MED!=='undefined'&&MED[k])||(typeof BERRY!=='undefined'&&BERRY[k])||k==='berry'||k==='potion'||k==='link'||(typeof EVOITEMS!=='undefined'&&EVOITEMS.includes(k))) return b*10; return b; };
/* 战斗道具：[key, 开放的训练家等级, 效果, 数值] */
const BI=[['potion',5,'heal',40],['br_oran',5,'heal',30],['m_xatk',8,'xatk'],['m_xdef',8,'xdef'],['br_sitrus',8,'healp',.3],['m_super',12,'heal',100],['m_xspd',10,'xspd'],['br_leppa',10,'pp',10],['m_ether1',10,'pp1',10],['m_ether',12,'pp',10],['br_liechi',12,'xatk'],['br_ganlon',12,'xdef'],['br_salac',12,'xspd'],['m_revive',15,'revive',.5],['m_hyper',20,'heal',200],['br_lum',20,'revive',.5],['m_mether',20,'pp1',99],['m_elixir',25,'pp',99],['m_max',30,'heal',9999],['m_maxrevive',30,'revive',1],['m_full',35,'heal',9999]];
const biDesc=k=>ITEMS[k][1];
const NAMEKEY={}; let NK_N=0;
const BALLCOL={b_gigaton:'#334155',b_feather:'#7dd3fc',b_wing:'#38bdf8',b_jet:'#818cf8',b_origin:'#e5e7eb'};

});
__PART('02-core#2',function(){
for(const k in SIGN){ const g=SIGN[k]; ITEMS[k]=[g.n,`${g.sp.map(i=>SP[i]?SP[i][0]:i).join('、')}的专属道具（传说道具，不能卖、不能拍卖、不能交换）。带上以后，自己属性的攻击招式威力 ×1.2（形态、战斗变身和获取方式以后再加）`]; IMG[k]=g.img; }
function sgPanel(m,T1,T2,canX){ const L=Object.keys(SIGN).filter(k=>SIGN[k].sp.includes(m.id)); if(!L.length) return '';
  return `<section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>专属道具</header><div class="pd-pb">
    <div class="muted">带上后，自己属性的攻击招式威力 ×1.2${L.some(k=>/-orb$/.test(k))?'，宝珠还能在战斗中原始回归':L.some(k=>typeof SGFORM!=='undefined'&&SGFORM[k])?'，还会变成另一种形态':''}。${typeof MASKS!=='undefined'&&L.some(k=>MASKS[k])?'面具在珍宝阁「常驻 · 道具」的面具卡池抽，同种可以共用。':'拥有这只就能领，同种可以共用。'}</div>
    <div class="plgrid">${L.map(k=>{ const n=S.items[k]||0, on=m.sig===k, has=n>0||on, mk=typeof MASKS!=='undefined'&&MASKS[k], xc=!has&&canX&&!mk;
      return `<button class="plc ${has?'':'no'} ${on?'on':''} ${xc?'xc':''}" ${has?`data-sgh="${on?'':k}"`:xc?`data-sgx="${k}"`:'disabled'} title="${ITEMS[k][1]}">${iImg(k,28)}<span style="min-width:0"><b>${ITEMS[k][0]}</b><small>${on?'携带中 · 取下':xc?'领取':n?'携带':mk?'未获得（珍宝阁抽）':'未获得'}</small></span></button>`; }).join('')}</div>
  </div></section>`; }
document.addEventListener('click',e=>{ const h=e.target.closest('[data-sgh]'); if(!h) return; const m=mon(sel); if(!m) return; const k=h.dataset.sgh;
  if(k){ if(!sgOwned(k)) return refresh(); S.items[k]=Math.max(1,S.items[k]||0); m.sig=k; toast(`${nameOf(m)} 带上了 ${ITEMS[k][0]}`); } else { delete m.sig; toast('已取下专属道具'); }   /* 专属道具带上不消耗，同种的几只可以共用一个（Kris 2026-11-07） */
  save(); refresh(); });
/* 专属道具获取（Kris 2026-11-03）：和阿尔宙斯的石板一样——这只神兽 / 幻兽当活动卡池的那一周，珍宝阁多一个「活动 · 道具（专属）」卡池；
   重复的这只宝可梦可以兑换 1 个还没有的专属道具。每抽 100 金币：专属道具 10%，其余是普通 / 稀有道具；50 抽没出必出。优先给还没有的，全部都有了就换成金币或星尘 */
const SG_P=10, SG_PITY=50; let sgConfirm='';
const sgItems=id=>Object.keys(SIGN).filter(k=>SIGN[k].sp.includes(id));
const sgSpecies=()=>{ const out=[]; [eventNow(1).id,eventNow(2).id].forEach(id=>{ if(id&&!out.includes(id)&&sgItems(id).length) out.push(id); }); return out; };
const sgOwned=k=>(S.items[k]||0)>0||S.mons.some(x=>x.sig===k);
function sgGive(id){ const L=sgItems(id), nw=L.filter(k=>!sgOwned(k)); if(!nw.length){ const d=L[Math.floor(Math.random()*L.length)]; return Math.random()<.5?{coins:2000+Math.floor(Math.random()*11)*200,dup:d}:{stars:20+Math.floor(Math.random()*21),dup:d}; } return {items:{[nw[Math.floor(Math.random()*nw.length)]]:1}}; }
function sgDrawOnce(id){ S.sgpity=S.sgpity||{}; S.sgpity[id]=(S.sgpity[id]||0)+1; if(Math.random()*100<SG_P||S.sgpity[id]>=SG_PITY){ S.sgpity[id]=0; return {tier:3,r:sgGive(id)}; } const t=Math.random()<.75?0:1; return {tier:t,r:dropTier(t)}; }
function sgDraw(id,n){ if(!sgSpecies().includes(id)) return toast('这个卡池只在对应宝可梦的活动周开放'); const cost=n===10?900:100; if(S.coins<cost) return toast('金币不够'); S.coins-=cost;
  const ds=Array.from({length:n},()=>sgDrawOnce(id)); give(mergeR(ds.map(d=>d.r))); render(); const L=sgItems(id);
  showRes({title:(id===1017?'活动 · 道具（面具）· ':'活动 · 道具（专属）· ')+SP[id][0],sub:`专属道具保底 ${(S.sgpity||{})[id]||0}/${SG_PITY} · 已收集 ${L.filter(sgOwned).length}/${L.length} · 金币 ${S.coins}`,
    body:`<div class="burst r${Math.max(...ds.map(d=>d.tier))+1}"></div><div class="pulls fixed">${ds.map((d,ix)=>{ const ik=Object.keys(d.r.items||{})[0], ic=ik?iImg(ik,56):(d.r.tm||d.r.tm===0)?iImg('tm_'+MV[TMS[d.r.tm]][1],56):d.r.stars?starIcon(56):coinIcon(56); return `<div class="pull dc rv r${d.tier+1}" style="--i:${ix}">${ic}<div class="nm"><b>${rtext(d.r)||'什么也没有'}</b></div><div class="tg">${ik&&SIGN[ik]?'<span class="tag r4">专属道具</span>':d.r.dup?`<span class="tag">重复的${ITEMS[d.r.dup][0]}</span>`:`<span class="tag r${d.tier+1}">${ITEM_TIERS[d.tier]}</span>`}</div></div>`; }).join('')}</div>`,
    actions:[['单抽（100 金币）',()=>sgDraw(id,1),'',S.coins<100],['十连抽（900 金币）',()=>sgDraw(id,10),'alt',S.coins<900]]}); }
function sgCards(){ return sgSpecies().map(id=>{ const L=sgItems(id), ev=eventNow(1).id===id?eventNow(1):eventNow(2), p=(S.sgpity||{})[id]||0;
  return `<div class="gcards"><div class="card evc tf" style="--c1:#c9a020;--c2:#8a6fd0"><h2>${id===1017?'活动 · 道具（面具）':'活动 · 道具（专属）'}</h2><div class="evrow"><div class="row" style="gap:2px;flex-wrap:wrap;max-width:220px">${L.map(k=>`<span style="${sgOwned(k)?'':'filter:grayscale(1);opacity:.4'}">${iImg(k,28)}</span>`).join('')}</div><div style="min-width:0;flex:1"><div class="muted">和${SP[id][0]}活动卡池一起开放 · 还剩 ${ev.left} 天</div><b class="en">${SP[id][0]}的专属道具</b> <span class="muted">已收集 ${L.filter(sgOwned).length}/${L.length}</span><div class="muted" style="margin-top:6px">${L.map(k=>ITEMS[k][0]).join('、')}：携带后，自己属性的攻击招式威力 ×1.2。每抽 ${SG_P}% 出专属道具（优先给还没有的，都有了换成金币或星尘），${SG_PITY} 抽没出必出。</div></div></div>
    <div class="pity"><label>专属道具保底 <b>${p}/${SG_PITY}</b><div class="bar"><i style="width:${Math.min(100,p/SG_PITY*100)}%"></i></div></label></div>
    <div class="row gbtns"><button class="btn" data-sgd="${id}:1">单抽（100 金币）</button><button class="btn alt" data-sgd="${id}:10">十连抽（900 金币）</button></div></div></div>`; }).join(''); }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-sgd]'); if(b){ const [id,n]=b.dataset.sgd.split(':'); return sgDraw(+id,+n); }
  const x=e.target.closest('[data-sgx]'); if(!x) return; const m=mon(sel); if(!m) return; const k=x.dataset.sgx;
  if(!SIGN[k]||!SIGN[k].sp.includes(m.id)||sgOwned(k)||(typeof MASKS!=='undefined'&&MASKS[k])) return;
  S.items[k]=(S.items[k]||0)+1; save(); toast(`领取了 ${ITEMS[k][0]}`); refresh(); });   /* 专属道具不用抽了（Kris 2026-11-07）：拥有这只宝可梦就能在详情里直接领；阿尔宙斯的石板不变 */
function iImg(k,sz=28){ if(IMG[k]) return `<img class="ii" width="${sz}" height="${sz}" src="data:image/png;base64,${IMG[k]}" alt="" style="width:${sz}px;height:${sz}px">`;
  const c=BALLCOL[k]; if(c) return `<svg class="ii" width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="${c}" stroke="#222" stroke-width="2"/><path d="M3 16h26" stroke="#222" stroke-width="2"/><circle cx="16" cy="16" r="4" fill="#fff" stroke="#222" stroke-width="2"/></svg>`;
  if(GEMS[k]){ const c=TYC[GEMS[k]]||'#aaa'; return `<svg class="ii" width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-hidden="true"><path d="M9 6h14l6 8-13 15L3 14z" fill="${c}" stroke="#222" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 14h26M9 6l4 8 3 15M23 6l-4 8-3 15M13 14l3-8 3 8" fill="none" stroke="#fff" stroke-width="1" opacity=".55"/><path d="M10 8l-3 5" stroke="#fff" stroke-width="1.6" opacity=".8"/></svg>`; }
  if(PLATES[k]){ const t=PLATES[k], c=t==='legend'?'#bfbfbf':t==='一般'?'#f4f4f4':(TYC[t]||'#aaa'); return `<svg class="ii" width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="${t==='legend'||t==='一般'?'#d84a4a':'#1f8fc4'}" stroke="#0b3a5a" stroke-width="2"/><rect x="10" y="7" width="12" height="18" rx="2" transform="rotate(-12 16 16)" fill="${c}" stroke="#222" stroke-width="1.5"/>${t==='legend'?'<g transform="rotate(-12 16 16)" fill="#777"><circle cx="13" cy="11" r="1.3"/><circle cx="18" cy="13" r="1.3"/><circle cx="14" cy="17" r="1.3"/><circle cx="19" cy="20" r="1.3"/><circle cx="13" cy="22" r="1.3"/></g>':''}<path d="M12 10l5 -1" stroke="#fff" stroke-width="1.5" opacity=".6" transform="rotate(-12 16 16)"/></svg>`; }
  if(MINTS[k]){ const n=NATS[MINTS[k][0]], c=n[1]?['#999','#e8604a','#3a8fd8','#4aa860','#9a6ad8','#e8c030'][n[1]-4]:'#9aa59a'; return `<svg class="ii" width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#d9f2e0" stroke="#1f6b3a" stroke-width="2"/><path d="M16 27C8 22 7 12 16 5c9 7 8 17 0 22z" fill="${c}" stroke="#1f3a28" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 8v17" stroke="#fff" stroke-width="1.4" opacity=".7"/></svg>`; }
  if(MOCHI[k]) return `<svg class="ii" width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#1f8fc4" stroke="#0b4a6a" stroke-width="2"/><ellipse cx="16" cy="17" rx="8.5" ry="5.5" fill="${MOCHI[k][1]}" stroke="#222" stroke-width="1.5"/><ellipse cx="14" cy="15.5" rx="3" ry="1.3" fill="#fff" opacity=".55"/></svg>`;
  if(k==='abcap') return `<svg class="ii" width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-hidden="true"><g transform="rotate(-35 16 16)"><rect x="5" y="10" width="22" height="12" rx="6" fill="#f2c94c" stroke="#222" stroke-width="2"/><path d="M16 10v12" stroke="#222" stroke-width="2"/><path d="M5.8 13.5A6 6 0 0 1 11 10h5v12h-5a6 6 0 0 1-5.2-3z" fill="#e8562a"/><rect x="5" y="10" width="22" height="12" rx="6" fill="none" stroke="#222" stroke-width="2"/><path d="M19 13h5" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></g></svg>`;
  if(k==='link') return `<svg class="ii" width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 22c0-8 8-4 12-8s4-8 12-6" fill="none" stroke="#555" stroke-width="3"/><rect x="2" y="19" width="7" height="7" rx="1.5" fill="#888"/><rect x="23" y="5" width="7" height="7" rx="1.5" fill="#888"/></svg>`;
  return ''; }

});
