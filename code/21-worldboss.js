/* 我的宝可梦牧场 · 野外与世界 Boss、训练家卡片
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('21-worldboss#1',function(){
function shCap(){ const open=S.bossShare.filter(x=>!x.c).sort((a,b)=>(b.at||0)-(a.at||0)), drop=new Set(open.slice(SH_MAX)); if(drop.size) S.bossShare=S.bossShare.filter(x=>!drop.has(x)); return drop.size; }
const shHalf=b=>Math.max(1,Math.floor(BOSS_TRIES/2));
const shReward=lv=>({coins:Math.round((800+lv*40)/2),stars:Math.round((40+lv)/2),items:{m_xp2:1}});
const bossShareOpen=()=>{ const now=Date.now(); return (S.bossShare||[]).filter(x=>!x.c&&x.expire>now&&!(S.bossGone&&S.bossGone[x.key])&&!S.bosses.some(b=>b.key===x.key&&b.def)).length; };
function bossShareCard(){ const now=Date.now(), L=(S.bossShare||[]).map((x,i)=>[x,i]).filter(([x])=>!x.c&&x.expire>now&&!(S.bossGone&&S.bossGone[x.key])&&!S.bosses.some(b=>b.key===x.key&&b.def)); if(!L.length) return '';
  return `<div class="card"><h2>全员奖励</h2><div class="muted" style="margin-bottom:8px">别的成员击败了世界 Boss，没参与的人也有份，但<b>奖励减半、捕捉机会减半</b>（${shHalf()} 次）。从打败起留 <b>24 小时</b>才消失，最多留 ${SH_MAX} 只，超过会挤掉最旧的。现在 ${L.length}/${SH_MAX}。</div><div class="list">${L.map(([x,i])=>{ const lock=x.kind==='p0'&&tcStars().n<1; return `<div class="item"><div class="l"><img src="${spf(bossSp(x),x.shiny)}" alt="" style="width:64px;height:64px;image-rendering:pixelated;flex:none"><div style="min-width:0"><b>${SP[bossSp(x)][0]}</b> Lv${x.lv} ${x.kind==='p0'?'<span class="tag r4">传说 Boss</span>':'<span class="tag r3">世界 Boss</span>'} <span class="tag">${x.by} 的队伍击败</span><div class="muted">${x.src}</div><div class="muted">全员奖励（减半）：${rtextH(shReward(x.lv))} · 捕捉机会 ${shHalf()} 次</div><div class="muted" data-bl="${x.expire}">还剩 ${fmtT(x.expire-now)}</div></div></div><button class="btn" data-bsh="${i}" ${lock?'disabled':''}>${lock?'要 1 星训练家':'领取'}</button></div>`; }).join('')}</div></div>`; }
/* 全员奖励接后端（只在 Console 里）：别的账号完成的委托 / 击败的世界 Boss 从 /shared 读下来，放进 S.cm.team / S.bossShare；
   自己完成时上报，领取先问服务器（每人每条一次，不能领自己的）。原型里这两个列表由开发者按钮模拟。 */
let SH={at:0,loading:false};
const sharedPost=(op,body)=>fetch(window.__POKEFARM_SYNC.url.replace(/save$/,'shared/'+op),{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify(body)}).then(async r=>({ok:r.ok,status:r.status,j:await r.json().catch(()=>({}))}));
const sharedErr=r=>toast(r.status===404?'这条已经过期或不存在了':r.status===409?'已经领过了':r.status===403?(r.j&&r.j.error==='no save'?'要先开始游戏':'自己完成的不用领'):'领取失败（'+r.status+'）');
function sharedMerge(rows){ cmFor(); const sig=()=>JSON.stringify([S.cm.team.map(x=>x.key+x.c),S.bossShare.map(x=>x.key+x.c)]), before=sig();
  S.cm.team=[...S.cm.team.filter(x=>x.c),...rows.filter(r=>r.kind==='cm'&&!S.cm.team.some(x=>x.c&&x.key===r.key)).map(r=>({key:r.key,kind:r.snap.kind,k:r.snap.k,t:r.snap.t,r:r.snap.r,cl:r.snap.cl,by:r.byName,c:0}))];
  S.bossShare=[...S.bossShare.filter(x=>x.expire>Date.now()),...rows.filter(r=>r.kind==='boss'&&!S.bossShare.some(x=>x.key===r.key)).map(r=>({key:r.key,by:r.byName,id:r.snap.id,lv:r.snap.lv,kind:r.snap.kind,src:r.snap.src,shiny:r.snap.shiny,g:r.snap.g,form:r.snap.form,at:Date.now(),expire:Math.max(r.expire*1000,shExp(Date.now())),c:0}))]; shCap();
  const ch=sig()!==before; if(ch) save(); return ch; }
function sharedLoad(force){ const Y=window.__POKEFARM_SYNC; if(!Y||SH.loading) return; if(!force&&Date.now()-SH.at<15000) return; SH.loading=true; let ch=false;
  fetch(Y.url.replace(/save$/,'shared'),{credentials:'same-origin'}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{ SH.at=Date.now(); ch=sharedMerge(j.items||[]); }).catch(()=>{}).finally(()=>{ SH.loading=false; if(ch){ if(tab==='cm') rCM(); else if(tab==='boss'&&!B) rBoss(); else renderShell(); } }); }
function bossShareClaim(i){ const x=S.bossShare[i]; if(!x||x.c||x.expire<=Date.now()) return; if(x.kind==='p0'&&tcStars().n<1) return toast('传说 Boss 要训练家卡片至少 1 星');
  if(LIVE()) return sharedPost('claim',{kind:'boss',key:x.key}).then(r=>{ if(!r.ok&&r.status!==404){ sharedLoad(true); return sharedErr(r); } bossShareDo(x); });   /* 404：服务器那边已经过了 1 小时删掉了，本地还留到隔天，照样发 */
  bossShareDo(x); }
function bossShareDo(x){ if(x.c) return;
  const r=shReward(x.lv); x.c=1; let b=S.bosses.find(y=>y.key===x.key);
  if(!b){ b={bid:Date.now()+Math.floor(Math.random()*999),id:x.id,lv:x.lv,kind:x.kind,src:x.src,key:x.key,expire:x.expire,def:false,tries:0,shiny:x.shiny,g:x.g}; if(x.form) b.form=x.form; if(x.armor) b.armor=1; S.bosses.push(b); }
  b.def=true; b.defAt=x.at||Date.now(); b.tries=shHalf(); defNorm(); rwRun('领取全员奖励（减半）',()=>{ give(r); return `${rtext(r)}；${SP[bossSp(b)][0]} 可以投球了（${b.tries} 次机会）；`+tgain(Math.round((x.lv+20)/2)); }); save(); render(); }
const bossPool=(p0)=>Object.keys(SP).map(Number).filter(id=>id<=1025&&(p0?SP[id][10]>=2:(SP[id][10]<2&&SP[id][3]===3))).concat(p0?[10169,10170,10171]:[]);
const BOSS_ALERTS=[['a1','告警：CPU 使用率过高','alert'],['a2','告警：接口超时','alert'],['a3','告警：磁盘空间不足','alert'],['a4','告警：队列积压','alert'],['p1','P0 工单：Slot 掉线','p0'],['p2','P0 工单：支付失败','p0'],['p3','P0 工单：登录异常','p0']];
S.bossCd=S.bossCd||{}; S.bossTeam=S.bossTeam||[];
/* P0 世界 Boss（神兽）全服每天只会刷新一只（SGT 0 点重置，Kris 2026-10-27）。联机时由服务器决定（bosses.py：当天只登记第一条 P0 工单），这里的 p0Day 只管原型里的“模拟触发” */
const p0Used=()=>S.p0Day===today();
/* 世界 Boss（单机）：每小时整点刷新一只超稀有以上（稀有度 3、4）的宝可梦，比例看 WB_ODDS；传说 / 幻兽算神兽 Boss（卡片要 1 星）。联机（Console）时仍按真实告警，这里不动 */
const bossPoolH=()=>Object.keys(SP).map(Number).filter(id=>id<=1025&&SP[id][3]>=3).concat([10169,10170,10171].filter(id=>SP[id]));
const bossIsLeg=id=>id>1025||SP[id][10]>=2;
/* 每小时刷新的种类（Kris 2026-12-19 调低神兽）：神兽 5%、幻兽 5%、超稀有 90%，同一类里每只机会一样。伽勒尔三圣鸟算神兽 */
const WB_ODDS=[['legend',.05],['myth',.05],['sr',.90]];
const bossCat=id=>id>1025||SP[id][10]===2?'legend':SP[id][10]>=3?'myth':'sr';
function bossRollH(rnd=Math.random){ const P=bossPoolH(); let r=rnd(), c='sr'; for(const [k,p] of WB_ODDS){ if(r<p){ c=k; break; } r-=p; } const L=P.filter(id=>bossCat(id)===c), A=L.length?L:P; return A[Math.floor(rnd()*A.length)]; }
function bossRefresh(){ if(LIVE()||!S.chosen) return false; const slot=Math.floor(Date.now()/HOUR); if(S.bossSlot===slot) return false; S.bossSlot=slot; const id=bossRollH(), b=spawnBoss(bossIsLeg(id)?'p0':'alert','h'+slot,'每小时刷新',Math.random,id); b.expire=(slot+1)*HOUR; return true; }
function triggerAlert(key){ const A=BOSS_ALERTS.find(x=>x[0]===key); if(!A) return null; const left=(S.bossCd[key]||0)-Date.now(); if(left>0||S.bosses.some(b=>b.key===key)) return {cd:Math.max(left,0)}; if(A[2]==='p0'&&p0Used()) return {limit:1}; S.bossCd[key]=Date.now()+3600000; const b=spawnBoss(A[2],key,A[1]); if(A[2]==='p0') S.p0Day=today(); return {boss:b}; }
function spawnBoss(kind,key,srcName,rnd=Math.random,forceId){ const pool=bossPool(kind==='p0'), id=forceId!=null?forceId:pool[Math.floor(rnd()*pool.length)], L=S.tl||1, lv=kind==='p0'?Math.max(legendLv(id),Math.min(100,L+10)):Math.min(100,Math.max(minLv(id),L+8));
  const src=srcName||(kind==='p0'?'P0 工单':'告警');
  const b={bid:Date.now()+Math.floor(Math.random()*999),id,lv,kind,src,key,expire:Date.now()+3600000,def:false,tries:BOSS_TRIES,shiny:Math.random()<.05,g:gRoll(id)}; { const pl=[...(MEGA[id]?['mega','mega']:[]),...(NODYN.has(id)?[]:['dyn','dyn']),'tera','tera','none']; const k=pl[Math.floor(Math.random()*pl.length)]; if(k==='mega'){ const fs=MEGA[id]; b.form={k,f:fs[Math.floor(Math.random()*fs.length)]}; } else if(k==='dyn') b.form={k}; else if(k==='tera') b.form={k,t:TYPES[Math.floor(Math.random()*TYPES.length)]}; } if(id===150&&Math.random()<.5){ b.armor=1; delete b.form; }   /* 超梦 Boss 一半机会是盔甲超梦（不会再变身） */ normBoss(b); S.bosses.push(b); return b; }
const formTag=b=>!b.form?'':b.form.k==='etm'?'<span class="tag r4">无极巨化</span>':b.form.k==='mega'?'<span class="tag r4">Mega 形态</span>':b.form.k==='dyn'?'<span class="tag r4">极巨化</span>':`<span class="tag r4">${teraIc(b.form.t,14)}太晶 ${b.form.t}</span>`;
const bossSp=b=>b.armor?ARMOR_ID:b.form&&b.form.k==='mega'?b.form.f:b.form&&b.form.k==='etm'?10190:b.id;
setInterval(()=>{ if(!S.bosses) return; S.bosses.forEach(normBoss); (S.bossShare||[]).forEach(normBoss); const sn=(S.bossShare||[]).length; S.bossShare=(S.bossShare||[]).filter(x=>x.expire>Date.now()); shCap(); const n=S.bosses.length+sn-(S.bossShare||[]).length; defNorm(); S.bosses.forEach(b=>{ if(b.def&&(b.tries<=0||b.expire<=Date.now())&&b.key) (S.bossGone=S.bossGone||{})[b.key]=1; }); S.bosses=S.bosses.filter(b=>b.expire>Date.now()&&(!b.def||b.tries>0)); const spn=bossRefresh(); if(spn||S.bosses.length!==n){ if(tab==='boss') rBoss(); else renderShell(); save(); } if(tab==='boss'){ document.querySelectorAll('[data-bl]').forEach(e=>e.textContent='还剩 '+fmtT(+e.dataset.bl-Date.now())); } },1000);
const bossBase=b=>(b.kind==='p0'?.07:[0,.3,.22,.16,.1][SP[b.id][3]]||.2)*(1+.1*Math.min(3,b.tb||0));   /* tb：组队打赢的队友人数，捕捉率每位 +10%（Kris 2026-12-18） */
/* ---------- 世界 Boss 接真实告警 + 真实组队（只在 Console 里；原型版仍用示例触发） ----------
   监控里有严重告警 / 未恢复的 P0 工单，每一条就是一只 Boss，所有训练家看到同一只（种类按告警编号定死，等级跟自己的训练家等级）；告警恢复它就走。
   组队：队长邀请最多 2 位训练家，等他们点「加入」，再开打；打赢后队员各自领奖励。 */
const LIVE=()=>!!window.__POKEFARM_SYNC;
let BEV={rows:null,at:0,loading:false,err:''}, PARTY={mine:null,invites:[],joined:[],sig:''};
const seedRnd=str=>{ let h=2166136261; for(const c of str){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return ()=>{ h+=0x6D2B79F5; let t=h; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; };
function bossSync(){ if(!LIVE()||BEV.rows===null) return; S.bossGone=S.bossGone||{}; const n=S.bosses.length, now=Date.now(), byKey=new Map(BEV.rows.map(e=>[e.key,e]));
  /* 世界 Boss 从服务器第一次看到那条告警起存在 1 小时，告警恢复了也不会走；旧版本存下来的「跟着告警走」的 Boss 也改成 1 小时 */
  S.bosses=S.bosses.filter(b=>{ if(!b.live) return true; const e=byKey.get(b.key); if(!e) return false; b.expire=e.until*1000; delete b.live; return true; });
  Object.keys(S.bossGone).forEach(k=>{ if(!byKey.has(k)) delete S.bossGone[k]; });
  BEV.rows.forEach(e=>{ if(e.until*1000<=now||S.bossGone[e.key]||S.bosses.some(b=>b.key===e.key)) return; const b=spawnBoss(e.kind,e.key,(e.kind==='p0'?'P0 工单：':'告警：')+e.title,seedRnd(e.key)); b.expire=e.until*1000; });
  return S.bosses.length!==n; }
function bevLoad(force){ const Y=window.__POKEFARM_SYNC; if(!Y||BEV.loading) return; if(!force&&BEV.rows&&Date.now()-BEV.at<20000) return; BEV.loading=true;
  fetch(Y.url.replace(/save$/,'boss'),{credentials:'same-origin'}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{ BEV.rows=j.events||[]; BEV.at=Date.now(); BEV.err=''; }).catch(e=>{ BEV.err='读取失败（'+e+'）'; if(BEV.rows===null) BEV.rows=[]; }).finally(()=>{ BEV.loading=false; const ch=bossSync(); save(); if(tab==='boss') rBoss(); else if(ch) renderShell(); }); }
/* Console 里的组队大厅：和原型同一个画面（10 个位置、已加入 / 已准备、准备按钮、全员准备才能开始），数据来自服务器上的真实队伍 */
let PL_OPEN=null;
const plErr=r=>r.status===404?'这个队伍已经没有了':r.status===409?(r.j.error==='claimed'?'已经领过了':r.j.error==='not ready'?'要等所有人都准备好':'还没有人加入'):r.status===403?'现在不能这样操作':'操作失败（'+r.status+'）';
function plOpen(pid){ if(TEAM_OFF) return toast('组队暂时关闭'); PL_OPEN={pid,tries:0}; if(WL){ WL.t.forEach(clearTimeout); WL=null; } plRender(); partyLoad(); }
function plClose(){ PL_OPEN=null; const e=document.getElementById('wlobby'); if(e) e.remove(); }
function plRender(){
  if(!PL_OPEN||!LIVE()) return;
  const all=[PARTY.mine,...(PARTY.joined||[])].filter(Boolean), P=PL_OPEN.pid==='mine'?PARTY.mine:all.find(p=>p.id===PL_OPEN.pid);
  if(!P||P.state==='cancel'){ if(PL_OPEN.tries++<6){ wlShell('<h2 style="margin:0">组队大厅</h2><div class="muted">正在读取队伍…</div>'); return; } plClose(); return toast('队伍已经解散了'); }
  const host=!!PARTY.mine&&PARTY.mine.id===P.id, joinedL=P.invited.filter(i=>i.s==='joined'), allr=joinedL.length>0&&P.hostReady&&joinedL.every(i=>i.r), st=P.state;
  const seats=[{n:host?'你':P.hostName,c:P.hostReady?'rdy':'on'},...joinedL.map(i=>({n:i.n,c:i.r?'rdy':'on'})),...P.invited.filter(i=>i.s==='wait').map(i=>({n:i.n,c:'wt'}))];
  const slotsH=`<div class="wlslots">${Array.from({length:10},(_,n)=>seats[n]?`<span class="wls ${seats[n].c}" title="${seats[n].n}">${seats[n].n.slice(0,2)}</span>`:'<span class="wls"></span>').join('')}</div>`;
  const tag=i=>i.s==='joined'?(i.r?'<span class="tag r4">已准备</span>':'<span class="tag">已加入</span>'):i.s==='declined'?'<span class="muted">已拒绝</span>':'<span class="muted">等待中…</span>';
  const info=u=>{ const o=OTHERS.find(x=>x.u===u); return o?`<div class="muted">Lv${o.tl} · ${rankInfo(o.rating).n}</div>`:''; };
  const rows=`<div class="item"><div class="l"><div><b>${host?'你':P.hostName}（队长）</b></div></div><div class="row">${P.hostReady?'<span class="tag r4">已准备</span>':'<span class="tag">未准备</span>'}</div></div>`+P.invited.map(i=>`<div class="item"><div class="l"><div><b>${i.n}</b>${info(i.u)}</div></div><div class="row">${tag(i)}</div></div>`).join('');
  let btns;
  if(st==='wait') btns=`<button class="btn alt" data-pl="${host?'cancel':'leave'}">${host?'取消队伍':'离开队伍'}</button><button class="btn ${P.ready?'':'alt'}" data-pl="rdy">${P.ready?'取消准备':'准备'}</button>`+(host?`<button class="btn red" data-pl="start" ${allr?'':'disabled'} title="${joinedL.length?(allr?'':'要等所有人都准备好'):'还没有人加入'}">开始战斗${joinedL.length?'（'+(joinedL.length+1)+' 人'+(allr?'':'，等准备')+'）':''}</button>`:'');
  else if(st==='go') btns=host?`<button class="btn alt" data-pl="cancel">放弃</button><button class="btn red" data-pl="go">进入战斗</button>`:`<button class="btn alt" data-pl="close">关闭</button>`;
  else btns=`<button class="btn alt" data-pl="close">关闭</button>`;
  const msg=st==='go'?(host?'队伍已出发，点「进入战斗」。':'队伍已出发，打赢后回页面领奖励。'):st==='done'?(P.win?'组队挑战赢了！回页面领奖励。':'组队挑战失败了。'):`最多再等 ${Math.max(1,Math.ceil(P.left/60))} 分钟 · ${host?'所有人准备好才能开始':'点「准备」，所有人准备好队长才能开始'}`;
  const e=wlShell(`<h2 style="margin:0">组队大厅</h2><div class="muted">${P.boss.kind==='wild'?'野外':'世界 Boss'} · ${SP[P.boss.id][0]} Lv${P.boss.lv}（${P.boss.src}）</div><div class="muted">${msg}</div>${slotsH}<div class="list" style="max-height:44vh;overflow:auto">${rows}</div><div class="row" style="justify-content:flex-end">${btns}</div>`);
  e.querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>{ const k=b.dataset.pl;
    if(k==='close') return plClose();
    if(k==='rdy') return partyPost('ready',{id:P.id,ready:!P.ready}).then(r=>{ if(!r.ok) toast(plErr(r)); partyLoad(); });
    if(k==='cancel') return partyPost('cancel',{id:P.id}).then(()=>{ plClose(); partyLoad(); });
    if(k==='leave') return partyPost('decline',{id:P.id}).then(()=>{ plClose(); partyLoad(); });
    if(k==='start'){ const bb=S.bosses.find(x=>x.key===P.boss.key), need=bb?BOSS_TIER[bossTier(bb)].need:1, nj=P.invited.filter(x=>x.s==='joined').length+1; if(nj<need) return toast(`${BOSS_TIER[bossTier(bb)].n} Boss 要至少 ${need} 位训练家（现在 ${nj} 位）`); }
    if(k==='start') return partyPost('start',{id:P.id}).then(r=>{ if(!r.ok){ toast(plErr(r)); return partyLoad(); } plClose(); partyLoad(); bossFightParty(r.j.party); });
    if(k==='go'){ plClose(); if(PARTY.mine) bossFightParty(PARTY.mine); } }); }
function partyLoad(){ const Y=window.__POKEFARM_SYNC; if(!Y) return; fetch(Y.url.replace(/save$/,'party'),{credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(j=>{ if(!j) return; const sig=JSON.stringify(j,(k,v)=>k==='left'?undefined:v); if(sig===PARTY.sig) return; PARTY={...j,sig}; renderShell(); if(tab==='boss'&&!B) rBoss(); else if(tab==='wild'&&!B) rWild(); plRender(); }).catch(()=>{}); }
function partyPost(op,body){ return fetch(window.__POKEFARM_SYNC.url.replace(/save$/,'party/'+op),{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify(body)}).then(async r=>({ok:r.ok,status:r.status,j:await r.json().catch(()=>({}))})); }
setInterval(()=>{ if(!LIVE()||document.hidden) return; bevLoad(); cmLoad(); sharedLoad(); if(tab==='boss'||tab==='wild'||PARTY.sig===''||PL_OPEN) partyLoad(); },4000);
setInterval(()=>{ if(LIVE()&&PL_OPEN&&!document.hidden) partyLoad(); },1500);
const TEAM_BONUS_MAX=3, tbk=k=>Math.min(k,TEAM_BONUS_MAX);   /* 组队加成最多算 3 位队友，人再多奖励和捕捉次数也不再增加（Kris 2026-10-26） */
const partyRm=k=>1+.35*tbk(k), partyReward=(lv,k,kind)=>kind==='wild'?{coins:Math.round((lv*10+30)*partyRm(k)),stars:Math.max(2,Math.round(lv/6*partyRm(k))),items:{berry:1+tbk(k)}}:{coins:Math.round((800+lv*40)*partyRm(k)),stars:Math.round((40+lv|0)*partyRm(k)),items:{m_xp2:1+tbk(k)}};
const partyExp=(lv,k,kind)=>kind==='wild'?Math.round((lv+10)*partyRm(k)*.6):Math.round((lv+20)*partyRm(k));
function wildTeamRow(){ if(TEAM_OFF) return ''; return `<div class="row" style="margin-top:8px"><b>组队队友：</b>${!OTHERS.length?`<span class="muted">${PL.rows===null&&!PL.err?'正在读取队友…':PL.err||'还没有别的账号可以组队。'}</span>`:OTHERS.map(o=>`<label class="row" style="gap:4px;border:1px solid var(--line);border-radius:8px;padding:4px 8px"><input type="checkbox" data-bt2="${o.u}" ${S.bossTeam.includes(o.u)?'checked':''}> ${o.n} <span class="muted">Lv${o.tl} · ${rankInfo(o.rating).n}</span></label>`).join('')}</div><div class="muted" style="margin-top:4px">勾选最多 2 位训练家，点野生宝可梦上的「组队」发出邀请，等他们点「加入」再开打：队友会一起造成伤害，打赢后各自领奖励；捕捉仍由你来投球。</div>`; }
function bindTeamPick(redraw){ document.querySelectorAll('[data-bt2]').forEach(c=>c.onchange=()=>{ const i=c.dataset.bt2; if(c.checked){ if(S.bossTeam.length>=2){ c.checked=false; return toast('最多 2 位队友'); } S.bossTeam.push(i); } else S.bossTeam=S.bossTeam.filter(x=>x!==i); save(); redraw(); }); }
function partyCard(){ if(!LIVE()||TEAM_OFF) return '';
  const row=(h,btns)=>`<div class="item"><div style="min-width:0">${h}</div><div class="row">${btns||''}</div></div>`, bn=p=>`${SP[p.boss.id][0]} Lv${p.boss.lv}（${p.boss.src}）`, mins=p=>Math.max(1,Math.ceil(p.left/60));
  const out=[]; const m=PARTY.mine;
  if(m){ const st=m.invited.map(i=>`${i.n}：${i.s==='joined'?(i.r?'<b>已准备</b>':'<b>已加入</b>'):i.s==='declined'?'拒绝了':'等待中…'}`).join('　'), any=m.invited.some(i=>i.s==='joined'), allr=any&&m.hostReady&&m.invited.filter(i=>i.s==='joined').every(i=>i.r);
    if(m.state==='wait') out.push(row(`<b>你的队伍在等其他训练家</b> <span class="tag r3">${bn(m)}</span><div class="muted">${st}　· 最多再等 ${mins(m)} 分钟</div>`,`<button class="btn alt" data-plopen="mine">打开大厅</button><button class="btn ${m.hostReady?'':'alt'}" data-pready="${m.id}" data-pr="${m.hostReady?0:1}">${m.hostReady?'取消准备':'准备'}</button><button class="btn red" data-pstart="${m.id}" ${allr?'':'disabled'} title="${any?(allr?'':'要等所有人都准备好'):'还没有人加入'}">开始挑战</button><button class="btn alt" data-pcancel="${m.id}">取消</button>`));
    else if(m.state==='go') out.push(row(`<b>队伍已出发</b> <span class="tag r3">${bn(m)}</span><div class="muted">${st}</div>`,`<button class="btn red" data-pgo="${m.id}">进入战斗</button><button class="btn alt" data-pcancel="${m.id}">放弃</button>`));
    else out.push(row(`<b>${m.win?'组队挑战赢了！':'组队挑战失败了'}</b> <span class="tag r3">${bn(m)}</span><div class="muted">${m.win?'队友可以领自己的奖励了。':'没有奖励，再组一次吧。'}</div>`,`<button class="btn alt" data-pcancel="${m.id}">知道了</button>`)); }
  PARTY.invites.forEach(p=>out.push(row(`<b>${p.hostName} 邀请你组队挑战 Boss</b> <span class="tag r3">${bn(p)}</span><div class="muted">最多再等 ${mins(p)} 分钟 · 打赢后你也有奖励</div>`,`<button class="btn" data-pjoin="${p.id}">加入</button><button class="btn alt" data-pdecl="${p.id}">拒绝</button>`)));
  PARTY.joined.filter(p=>!(p.state==='done'&&(p.claimed||!p.win))).forEach(p=>out.push(p.state==='done'?row(`<b>${p.hostName} 的队伍赢了 Boss！</b> <span class="tag r3">${bn(p)}</span><div class="muted">领取你的组队奖励。</div>`,`<button class="btn" data-pclaim="${p.id}">领取奖励</button>`):row(`<b>你加入了 ${p.hostName} 的队伍</b> <span class="tag r3">${bn(p)}</span><div class="muted">${p.state==='wait'?(p.ready?'你已准备，等队长开始…':'点「准备」，所有人准备好队长才能开始'):'队伍正在挑战 Boss，打赢后回来领奖励。'}</div>`,p.state==='wait'?`<button class="btn alt" data-plopen="${p.id}">打开大厅</button><button class="btn ${p.ready?'':'alt'}" data-pready="${p.id}" data-pr="${p.ready?0:1}">${p.ready?'取消准备':'准备'}</button>`:'')));
  return out.length?`<div class="card"><h2>组队大厅</h2><div class="list">${out.join('')}</div></div>`:''; }
function bindParty(){
  const done=(r,okMsg)=>{ if(!r.ok) toast(r.status===404?'这个队伍已经没有了':r.status===409?(r.j.error==='claimed'?'已经领过了':r.j.error==='not ready'?'要等所有人都准备好':'还没有人加入'):r.status===403?'现在不能这样操作':'操作失败（'+r.status+'）'); else if(okMsg) toast(okMsg); partyLoad(); };
  document.querySelectorAll('[data-pjoin]').forEach(x=>x.onclick=()=>partyPost('join',{id:x.dataset.pjoin}).then(r=>{ done(r,'已加入，等队长开始'); if(r.ok) plOpen(x.dataset.pjoin); }));
  document.querySelectorAll('[data-plopen]').forEach(x=>x.onclick=()=>plOpen(x.dataset.plopen));
  document.querySelectorAll('[data-pready]').forEach(x=>x.onclick=()=>partyPost('ready',{id:x.dataset.pready,ready:x.dataset.pr==='1'}).then(r=>done(r)));
  document.querySelectorAll('[data-pdecl]').forEach(x=>x.onclick=()=>partyPost('decline',{id:x.dataset.pdecl}).then(r=>done(r)));
  document.querySelectorAll('[data-pcancel]').forEach(x=>x.onclick=()=>partyPost('cancel',{id:x.dataset.pcancel}).then(r=>done(r)));
  document.querySelectorAll('[data-pstart]').forEach(x=>x.onclick=()=>partyPost('start',{id:x.dataset.pstart}).then(r=>{ done(r); if(r.ok) bossFightParty(r.j.party); }));
  document.querySelectorAll('[data-pgo]').forEach(x=>x.onclick=()=>{ if(PARTY.mine) bossFightParty(PARTY.mine); });
  document.querySelectorAll('[data-pclaim]').forEach(x=>x.onclick=()=>{ const p=PARTY.joined.find(q=>q.id===x.dataset.pclaim); if(!p) return; partyPost('claim',{id:p.id}).then(r=>{ if(!r.ok) return done(r); const k=p.invited.filter(i=>i.s==='joined').length, rw=partyReward(p.boss.lv,k,p.boss.kind), xp=partyExp(p.boss.lv,k,p.boss.kind); rwRun('领取组队奖励',()=>{ const te=teamExp(xp); give(rw); return `组队奖励：金币 +${rw.coins}，星尘 +${rw.stars}；`+te.txt; }); save(); partyLoad(); renderShell(); }); }); }
function wildFightParty(p){ if(TEAM_OFF) return toast('组队暂时关闭'); const w=S.wild.find(q=>'wild:'+q.wid===p.boss.key); if(!w) return toast('这只野生宝可梦已经走了'); const tm=p.invited.filter(x=>x.s==='joined').map(x=>OTHERS.find(o=>o.u===x.u)||{u:x.u,n:x.n,tl:1});
  startBattle({kind:'wild',tag:`野外 · 组队（${tm.length+1} 人）`,foe:{id:w.id,lv:w.lv,shiny:w.shiny,g:w.g},wid:w.wid,team:tm,title:(w.shiny?'异色的 ':'野生的 ')+SP[w.id][0],onWin:()=>{ partyPost('finish',{id:p.id,win:true}).then(()=>partyLoad()); return '队友帮了大忙，他们回去领奖励。'; },onLose:()=>{ partyPost('finish',{id:p.id,win:false}).then(()=>partyLoad()); }}); }
function bossFightParty(p){ if(TEAM_OFF) return toast('组队暂时关闭'); if(p.boss.kind==='wild') return wildFightParty(p); const i=S.bosses.findIndex(b=>b.key===p.boss.key); if(i<0) return toast('这只 Boss 已经不在了（告警恢复了）'); const tm=p.invited.filter(x=>x.s==='joined').map(x=>OTHERS.find(o=>o.u===x.u)||{u:x.u,n:x.n,tl:1}); bossFight(i,true,{tm,pid:p.id}); }
function bossFight(i,team,party){ if((team||party)&&TEAM_OFF) return toast('组队暂时关闭'); const b=normBoss(S.bosses[i]); if(!b||b.expire<Date.now()) return; if(b.kind==='p0'&&tcStars().n<1) return toast('传说 Boss 要训练家卡片至少 1 星');
  const tm=party?party.tm:team?S.bossTeam.map(j=>typeof j==='string'?OTHERS.find(o=>o.u===j):OTHERS[j]).filter(Boolean):[], k=tm.length, TI=BOSS_TIER[bossTier(b)];
  if(k+1<TI.need) return toast(`${TI.n} Boss 要至少 ${TI.need} 位训练家一起打（现在 ${k+1} 位），去「组队」邀请队友`);
  const hp=(b.kind==='p0'?P0_HP:BOSS_HP)*TI.hp*(1+.8*k), rm=(1+.35*tbk(k))*TI.rw;
  const fm=b.armor?null:b.form, fo={id:b.armor?ARMOR_ID:b.id,lv:b.lv,shiny:b.armor?false:b.shiny,g:b.g,hpm:hp,sm:(b.kind==='p0'?P0_STAT:BOSS_STAT)*TI.st*(1+.1*k),...(b.armor?{ev:{...ARMOR_EV}}:{})};   /* 盔甲超梦：努力值攻击、速度拉满；打赢后投球抓到的是普通超梦 */   /* 会变身的 Boss 先用原本的样子进场，进场后才变身（bossGim） */
  startBattle({kind:'npc',tag:k?`世界 Boss · 组队（${k+1} 人）`:'世界 Boss',foe:{id:fo.id,lv:b.lv},foes:[fo],bossFm:fm||null,title:`世界 Boss · ${SP[fo.id][0]}`,team:k?tm:null,reward:{coins:Math.round((800+b.lv*40)*rm),stars:Math.round((40+b.lv|0)*rm),items:{m_xp2:1+tbk(k)}},onLose:party?()=>{ partyPost('finish',{id:party.pid,win:false}).then(()=>partyLoad()); }:undefined,onWin:()=>{ if(party) partyPost('finish',{id:party.pid,win:true}).then(()=>partyLoad()); b.def=true; if(!b.defAt){ b.defAt=Date.now(); } b.tries+=2*tbk(k); defNorm(); prog('boss'); zcDrop('boss'); if(LIVE()&&b.key) sharedPost('complete',{kind:'boss',key:b.key,snap:{id:b.id,lv:b.lv,kind:b.kind,src:b.src,shiny:b.shiny,g:b.g,form:b.form}}); return `Boss 被击败了！回到「世界 Boss」页，你有 ${b.tries} 次捕捉机会；`+tgain(Math.round((b.lv+20)*rm)); }}); }
/* 世界 Boss 变身（Kris 2026-11-20）：Mega、极巨化、无极巨化、太晶化都等 Boss 进场、叫完（开场流程结束）才变，放变身特效和音效；之后整场维持 */
function bossGimGo(b,fm){ if(B!==b||!b.foe||b.over) return; if(b.busy){ b.__bossGim=0; return; } b.__gimDone=1;   /* 正在回放：等一下再变 */ const f=b.foe, nm=SP[f.id][0], o=document.querySelector('#bfoe'), old=o&&o.src; let k='mega'; b.__gimN=null;
  if(fm.k==='mega'||fm.k==='etm'){ const ab0=abOf(f); f.id=fm.k==='etm'?10190:fm.f; const abNew=abOf(f)!==ab0;   /* 特性变了才再报一次（超级喷火龙 Y 的日照等），放在变身那句后面 */ const r=b.fh/b.fx; b.fx=f.fx=Math.round(maxhp(f)*(f.hpm||1)); b.fh=f.fh=Math.max(1,Math.round(r*b.fx)); S.seen=S.seen||{}; S.seen[f.id]=1;
    if(fm.k==='etm'){ k='dyn'; b.log.push(`Boss ${nm} 无极巨化了！一直维持到战斗结束`); } else { k=gfxKind(f.id,'mega'); b.log.push(`Boss ${nm} 的超级石在发光……Mega 进化成了 ${SP[f.id][0]}！`); } b.__gimN=b.log.length-1; if(abNew) wxEnter(f.id,false,f); }
  else if(fm.k==='dyn'){ k='dyn'; f.dyn=9999; f.hpm=(f.hpm||1)*1.5; b.fx=f.fx=Math.floor(b.fx*1.5); b.fh=f.fh=Math.floor(b.fh*1.5); b.log.push(`Boss ${nm} ${GMX[f.id]?'超极巨化了':'巨大化了'}！HP 更多，技能是极巨招式（整场不会结束）`); }
  else if(fm.k==='tera'){ k='tera'; f.tera=fm.t; b.log.push(`Boss ${nm} 太晶化了！变成 ${fm.t} 属性，${fm.t} 系技能威力 ×2`); }
  else return;
  GFXQ.push({k,id:f.id,t:f.tera,sel:'#bfoe',old,n:b.__gimN!=null?b.__gimN:b.log.length-1,bt:b,info:'.ginfo.f',onm:nm}); bRender(); }
setInterval(()=>{ const b=typeof B!=='undefined'?B:null; if(!b||!b.cfg||!b.cfg.bossFm||b.__bossGim||b.over||b.busy) return; if(window.__opening||window.__openHold||document.body.classList.contains('btwait')||$('#modal').hidden||!document.querySelector('#bfoe')) return;
  b.__bossGim=1; setTimeout(()=>{ try{ bossGimGo(b,b.cfg.bossFm); }catch(e){ console.warn(e); } },300); },120);
/* 每回合开始记下战斗记录到哪一行：这回合的「xx 倒下了」从这里往后找（Kris 2026-11-20） */
{ const _bt=bTurn; bTurn=function(){ if(B&&!B.busy) B.__fntRev=B.log.length; return _bt.apply(this,arguments); }; }
/* Boss 变身之前不能出招（Kris 2026-11-20）：开场结束到变身那 0.3 秒里点了招式，会变成 Boss 先打一下才变身。
   这时点的招式先记着，等变身特效放完再自动出招 */
{ const _bt=bTurn; bTurn=function(m){ const b=B; if(b&&b.cfg&&b.cfg.bossFm&&!b.__gimDone&&!b.over&&m!=='run'){ b.__gimQ=m; return; } return _bt.apply(this,arguments); }; }
setInterval(()=>{ const b=typeof B!=='undefined'?B:null; if(!b||b.__gimQ==null||!b.__gimDone) return; if(b.over||b.pick||b.shift){ b.__gimQ=null; return; } if(b.busy||(b.beats&&b.beats.length)||entWait()>0) return; const m=b.__gimQ; b.__gimQ=null; bTurn(m); },150);
/* 地狱难度的重赛（道馆 / 四天王 / 传奇训练家，Kris 2026-11-26）：王牌一出场就变身（Mega / 太晶 / 极巨化），不用等它第一次出招。
   画面停下来（开场、换人动画都放完）马上变；变身特效放完之前点的招式先记着，放完再出（Z 招式不算变身，照旧出招时才用） */
const gimNowPend=b=>!!(b&&b.cfg&&b.cfg.gimNow&&b.foe&&b.foe.gm&&!b.foe.gm.used&&b.foe.gm.k!=='z'&&b.fh>0&&(!b.cfg.gimLate||b.foe.__lateOK));   /* gimLate：上场后第二回合才变身 */
setInterval(()=>{ const b=typeof B!=='undefined'?B:null; if(!b||b.over) return;
  if(gimNowPend(b)){ if(b.busy||b.stg||(b.beats&&b.beats.length)||b.pick||entWait()>0) return; if(window.__opening||window.__openHold||document.body.classList.contains('btwait')||$('#modal').hidden||!document.querySelector('#bfoe')) return;
    try{ foeGim(); saveActive(); bRender(); b.__gimUntil=Math.max(GFXEND,performance.now()+300); }catch(e){ console.warn(e); } return; }
  if(b.__gimQ2!=null&&!gimNowPend(b)&&performance.now()>=(b.__gimUntil||0)){ if(b.pick||b.shift){ b.__gimQ2=null; return; } if(b.busy||(b.beats&&b.beats.length)||entWait()>0) return; const m=b.__gimQ2; b.__gimQ2=null; bTurn(m); } },120);
{ const _bt=bTurn; bTurn=function(m){ const b=B; if(b&&!b.over&&m!=='run'&&(gimNowPend(b)||performance.now()<(b.__gimUntil||0))){ b.__gimQ2=m; return; } return _bt.apply(this,arguments); }; }
/* 世界 Boss 捕捉成功弹窗（Kris 2026-12-18）：大立绘卡片（属性色边框、左下稀有度、右下纪念球）、精灵球打开 → 宝可梦弹出来 → 标签 → 经验数字跳上去；
   右边写首次捕获 / 图鉴 NEW / 重复、异色、用了几球，奖励单独一块；按钮「查看这只宝可梦」「返回世界 Boss」。异色多一圈星星 */
/* 野外捕捉成功弹窗（Kris 2026-12-24）：用世界 Boss 那个捕捉弹窗，球换成实际丢的球；「继续」= 结束这场对战 */
const WCP_ST=window.setTimeout.bind(window);
function wildCatchPop(P){ const m=P.nm, f={id:m.id,lv:m.lv,g:m.g,shiny:!!m.shiny,thr:P.thr};
  const fin=()=>{ const d=document.querySelector('#battle [data-m="done"]'); if(d) d.click(); };
  wbCatchPop(f,m,{owned:P.c0.owned,nw:P.c0.nw,snw:P.c0.snw,up:(S.tl||1)>P.c0.tl,title:'野外 · 捕捉成功',ball:P.key,exp:5,stars:P.stars,back:'继续',onBack:fin,onView:fin}); }
function wbCatchPop(b,m,o){ const id=b.id, lg=SP[id][10]>=2, rar=lg?'传说':RARN[Math.min(3,SP[id][3])], rq=lg?'L':Math.min(3,SP[id][3]), T=[SP[id][2],SP[id][8]].filter(Boolean);
  const pill=t=>`<span class="gty" style="background:${TYC[t]||'#888'}"><span style="display:inline-flex">${tyIcon(t,14)}</span>${t}</span>`, gN={M:'♂ 雄性',F:'♀ 雌性',N:'无性别'}[b.g]||'';
  /* 2026-12-23 改版：状态标签只显示符合的（首次收服 / 重复收服 / 异色收服 / 特殊形态）；卡片首次金边、重复银边；等级和性别同一行，底下纪念球和用了几球；
     奖励分两块（训练家经验 / 入队）；标题金色、卡片金色光环、星光，首次收服多一阵彩带 */
  const first=!o.owned||o.nw||o.snw, spc=!!(b.form||(typeof REGFORM!=='undefined'&&REGFORM[id]));
  /* 普通和异色分开算（Kris 2026-12-29） */
  const tags=[first?[(b.shiny?'首次异色收服':'首次收服')+(o.nw||o.snw?' · 图鉴 NEW':''),'nw']:['重复收服','dup'],b.shiny&&!first?['✦ 异色收服','sh']:null,spc?['特殊形态','fm']:null].filter(Boolean);
  const spark=[...Array(first?14:8)].map((_,k)=>`<i class="wbst" style="--x:${(k*37)%100}%;--y:${(k*53)%90}%;--d:${(k%5)*.35+.9}s;--s:${8+(k*7)%10}px">✦</i>`).join('');
  const conf=first?[...Array(18)].map((_,k)=>`<i class="wbcf2" style="--x:${(k*29)%100}%;--r:${(k*47)%360}deg;--c:${['#f2b632','#e8564a','#4aa3df','#5fc36a','#b47cf0'][k%5]};--d:${1.2+(k%6)*.12}s"></i>`).join(''):'';
  showRes({title:o.title||'世界 Boss · 捕捉成功',body:`<div class="wbcp v2 ${b.shiny?'sh':''} ${first?'first':'dup'} q${rq}"><div class="wbfx" aria-hidden="true">${spark}${conf}</div>
    <div class="pulls fixed wbcl"><div class="pull dc rv tf wbcc q${rq}" style="--i:0;${tyFrame(id)}"><span class="wbhalo" aria-hidden="true"></span><span class="wbcb">${iImg(o.ball||'b_premier',64)}</span><span class="wbcf"></span>${b.shiny?'<span class="wbsp s1">✦</span><span class="wbsp s2">✦</span><span class="wbsp s3">✦</span>':''}
      <span class="wbcr gcq">${rar}</span><img class="wbci" src="${spf(id,b.shiny)}" alt="${SP[id][0]}"><div class="wbcn"><b>${SP[id][0]}</b></div><div class="wbcm">Lv${b.lv}${gN?` · ${gN}`:''}</div><div class="wbct">${T.map(pill).join('')}</div>
      <div class="wbcfoot">${iImg(o.ball||'b_premier',20)}<span>${ITEMS[o.ball||'b_premier'][0]} · 用了 <b>${b.thr||1}</b> 球</span></div></div></div>
    <div class="wbcx"><div class="wbch">捕捉成功！</div><div class="wbcs">${SP[id][0]} 加入了你的牧场${b.shiny?'，而且是<b>异色</b>的！':'！'}</div>
      <div class="wbcg">${tags.map(([t,c])=>`<span class="wbcst ${c}">${t}</span>`).join('')}</div>
      <div class="wbrh">获得奖励</div><div class="wbcr2"><div class="wbrb"><i class="wbtx">EXP</i><b data-wbexp="${o.exp!=null?o.exp:b.lv}">+0</b><small>训练家经验${o.stars?` · 星尘 +${o.stars}`:''}</small></div><div class="wbrb"><img src="${spf(id,b.shiny)}" alt=""><b>${SP[id][0]} · Lv${b.lv}</b><small>入队 · 已加入牧场</small></div></div>${o.up?`<div class="wbcup">🎉 训练家升到 Lv${S.tl}！（每升 1 级送 100 金币、5 星尘）</div>`:''}</div></div>`,
    actions:[['查看这只宝可梦',()=>{ $('#gpop').hidden=true; if(o.onView) o.onView(); go('box'); setTimeout(()=>{ try{ sel=m.uid; showMon(m.uid); }catch(e){} },80); },'wbgo1'],[o.back||'返回世界 Boss',()=>{ $('#gpop').hidden=true; if(o.onBack) o.onBack(); },'alt']],
    noX:1, onDismiss:()=>{ $('#gpop').hidden=true; if(o.onBack) o.onBack(); }});   /* 不放「关闭」：点外面 / Esc 等于「继续」（返回），不会卡在对战画面（Kris 2026-12-27） */
  /* 经验数字跳上去 */
  const el=document.querySelector('#gpop [data-wbexp]'); if(el){ const n=+el.dataset.wbexp, t0=performance.now()+1500, f=()=>{ if(!el.isConnected) return; const r=Math.max(0,Math.min(1,(performance.now()-t0)/700)); el.textContent='+'+Math.round(n*r); if(r<1) requestAnimationFrame(f); }; requestAnimationFrame(f); } }
/* ===== 世界 Boss 改版（Kris 2026-12-18）：Boss 卡片三栏（立绘 / 战斗资料 / 状态、奖励和按钮），背景按 Boss 属性换，神兽金色、幻兽紫色；
   上面状态栏（当前 Boss、下次刷新、挑战资格、捕捉机会），长段规则收进「刷新规则」弹窗；打败奖励和捕捉分开写 ===== */
const WB_BG={火:['#ffcf9e','#e8552d','#7a1f0e'],水:['#bfe6ff','#3f8fd8','#14466e'],草:['#d4f0b0','#5aa64a','#1f5a2a'],电:['#fff3a6','#f2c230','#7a5a0a'],冰:['#eafaff','#8fd3ee','#3d7c9c'],龙:['#d8ccff','#6a4fd8','#251a5a'],
  超能力:['#ffd6ec','#e0559a','#6a1f48'],幽灵:['#e0d4f4','#7a5aa8','#2a1a48'],恶:['#d8cfc8','#5a4a40','#1f1814'],妖精:['#ffe0f0','#ea8ac0','#8a3a6a'],格斗:['#ffd8c8','#c0472f','#5a1a10'],毒:['#ecd4f4','#a24ac0','#4a1a5a'],
  地面:['#f4e4bc','#c9a050','#6a4a1a'],岩石:['#ece0c4','#b0a070','#5a4a2a'],钢:['#e8ecf2','#9aa6b8','#3a4454'],虫:['#e8f4b8','#98b830','#3a4a10'],飞行:['#e4ecff','#8aa8ee','#34488a'],一般:['#f4f0e4','#b8ae94','#5a5444']};
const wbTypes=b=>{ const sid=bossSp(b); return b.form&&b.form.k==='tera'?[b.form.t]:[SP[sid][2],SP[sid][8]].filter(Boolean); };
const wbMul=(t,D)=>D.reduce((m,d)=>{ const f=(CHART[t]||{})[d]; return m*(f===undefined?1:f); },1);
const wbPill=t=>`<span class="gty" style="background:${TYC[t]||'#888'}"><span style="display:inline-flex">${tyIcon(t,14)}</span>${t}</span>`;
const wbRw=b=>{ const rm=BOSS_TIER[bossTier(b)].rw; return {coins:Math.round((800+b.lv*40)*rm),stars:Math.round((40+b.lv|0)*rm),xp:Math.round((b.lv+20)*rm)}; };
function bossCard(b,i,st,now){ const leg=b.kind==='p0', lock=leg&&st<1, sid=bossSp(b), myth=SP[b.id][10]===3, TI=BOSS_TIER[bossTier(b)], p=Math.round(bossBase(b)*(S.cb?1.5:1)*100), pct=b.def?100:Math.max(0,Math.min(100,(b.expire-now)/HOUR*100));
  const D=wbTypes(b), bg=WB_BG[D[0]]||WB_BG['一般'], cls=myth?'myth':leg?'leg':'rare', RW=wbRw(b), rar=SP[b.id][10]>=2?'传说':RARN[Math.min(3,SP[b.id][3])];
  const T=Object.keys(TYC).filter(t=>CHART[t]!==undefined), wk=T.map(t=>[t,wbMul(t,D)]).filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1]), im=T.filter(t=>wbMul(t,D)===0), rs=T.map(t=>[t,wbMul(t,D)]).filter(x=>x[1]>0&&x[1]<1);
  const tile=(k,v)=>`<div class="wbt"><small>${k}</small><b>${v}</b></div>`;
  const state=b.def?`<div class="wbs def"><span class="wbsd"></span><div><b>已击败 · 可以捕捉</b><small>还剩 <span data-bl2="${b.expire}">${fmtT(b.expire-now)}</span> 会离开（捉到或机会用完也会离开）</small></div></div>
      <div class="gpr"><div class="gprh"><span>剩余捕捉机会</span><b>${b.tries} / ${Math.max(BOSS_TRIES,b.tries)}</b></div><div class="bar"><i style="width:${Math.min(100,b.tries/Math.max(BOSS_TRIES,b.tries)*100)}%;background:#3f9a4a"></i></div><small>每次投球成功率约 <b>${p}%</b>${S.cb?'（已用捕捉加成 ×1.5）':''}</small></div>
      <button class="btn big wbgo" data-bcatch="${i}" ${lock?'disabled':''}>${iImg('b_premier',22)} 投球（剩 ${b.tries} 次）</button>`
    :`<div class="wbs ${lock?'lock':'ok'}"><span class="wbsd"></span><div><b>${lock?'还不能挑战':'可以挑战'}</b><small>${lock?'需要训练家卡片 ★1':'打败后才能投球捕捉'}</small></div></div>
      <div class="wbleft"><span>离开倒计时</span><b data-bl2="${b.expire}">${fmtT(b.expire-now)}</b></div>
      <button class="btn red big wbgo" data-bfight="${i}" ${lock?'disabled':''}>${lock?'🔒 要 1 星训练家':'挑战 Boss'}</button>${DEVALL()&&!lock?`<button class="btn alt wbgo" data-rdhost="${i}">👥 组队挑战（最多 4 人）</button>`:''}`;
  const rw=b.def?`<div class="wbrw"><div class="wbrh">捕捉 <small>进行中</small></div><div class="wbcap">${iImg('b_premier',18)} 打败奖励已经拿到了。现在每次投球约 <b>${p}%</b> 成功，捉到会用纪念球装进牧场，${b.shiny?'是<b>异色</b>的！':`和 Boss 一样 Lv${b.lv}。`}<br>捉到或 ${b.tries} 次机会用完，这只 Boss 就离开。</div></div>`:`<div class="wbrw"><div class="wbrh">打败奖励 <small>每次打赢都有</small></div><div class="wbri"><span>${coinIcon(20)}<b>${gFmt(RW.coins)}</b><small>金币</small></span><span>${starIcon(20)}<b>${RW.stars}</b><small>星尘</small></span><span>${iImg('m_xp2',20)}<b>×1</b><small>经验糖果 M</small></span><span><i class="wbtx">EXP</i><b>+${RW.xp}</b><small>训练家经验</small></span>${zcOn()?`<span>${iImg('zcell',20)}<b>×3</b><small>基格尔德细胞</small></span>`:''}</div>
    <div class="wbrh" style="margin-top:8px">捕捉 <small>打败后才开放</small></div><div class="wbcap">${iImg('b_premier',18)} 打败后有 <b>${BOSS_TRIES} 次</b>投球机会，每次约 <b>${p}%</b>；捉到用纪念球，${b.shiny?'是<b>异色</b>的！':'和 Boss 同等级'}。捉到或机会用完，这只 Boss 就离开。</div></div>`;
  return `<div class="bosshero wbk ${cls}${lock?' locked':''}${b.def?' isdef':''}" style="--b1:${bg[0]};--b2:${bg[1]};--b3:${bg[2]}">
    <div class="wb-art"><div class="bh-ring" ${b.def?'':`data-ring="${b.expire}"`} style="--p:${pct}"><img src="${spf(sid,b.shiny)}" alt="${SP[sid][0]}"></div>${b.shiny?'<span class="wbsh">✦ 异色</span>':''}</div>
    <div class="wb-info"><div class="bh-tags">${leg?`<span class="tag r4">传说 Boss</span>`:'<span class="tag r3">世界 Boss</span>'} ${bossTierTag(b)} ${formTag(b)}</div><h2>${SP[sid][0]}${gSym(b.g)} <small>Lv${b.lv}</small></h2><div class="muted">${b.src} · ${typeStr(b.id)}</div>
      <div class="wbts">${tile('属性',D.map(wbPill).join(''))}${tile('稀有度',rar)}${tile('HP 强化','×'+(leg?P0_HP:BOSS_HP)*TI.hp)}${tile('其他能力值','×'+((leg?P0_STAT:BOSS_STAT)*TI.st).toFixed(2).replace(/\.?0+$/,''))}</div>
      <div class="wbtip"><b>战斗提示</b>${b.form&&b.form.k==='tera'?`<small>（太晶化后只剩 ${b.form.t} 属性）</small>`:''}<div><span class="wbk2">效果绝佳</span>${wk.map(([t,x])=>`<span class="wbw ${x>=4?'x4':''}">${wbPill(t)}${x>=4?'<em>×4</em>':''}</span>`).join('')||'<span class="muted">没有</span>'}</div>${im.length?`<div><span class="wbk2">没有效果</span>${im.map(wbPill).join('')}</div>`:''}<div><span class="wbk2">效果不好</span>${rs.map(x=>wbPill(x[0])).join('')||'<span class="muted">没有</span>'}</div>${b.form&&b.form.k!=='tera'?`<small class="muted">开场后会${b.form.k==='mega'?'Mega 进化':b.form.k==='etm'?'无极巨化':'极巨化'}，整场维持。</small>`:''}</div></div>
    <div class="wb-side">${state}${rw}</div></div>`; }
/* 这一小时的 Boss 捉到了 / 逃走了：只记最后一次，世界 Boss 页的状态栏用（挑战记录 Kris 2026-12-19 移除） */
function wbGone(o){ S.bossLast={t:Date.now(),...o}; }
function wbRules(){ showRes({title:'世界 Boss · 刷新规则',body:`<ul class="gpul">${LIVE()?`<li>监控有<b>严重告警</b>时出现一只<b>超稀有</b>的世界 Boss；没恢复的 <b>P0 工单</b>会出现<b>传说</b> Boss（训练家卡片要 1 星）。</li><li>每只停留 1 小时（告警恢复了也不会走），同一个告警只出一只。</li>`:`<li><b>每小时整点</b>刷新一只世界 Boss：<b>超稀有 90%</b>、<b>传说 10%</b>。</li><li>传说 Boss 要<b>训练家卡片至少 1 星</b>才能挑战。</li><li>Boss 停留到<b>下一个整点</b>，没打败就换新的。</li>`}<li>Boss 的 HP 是普通宝可梦的 ${BOSS_HP} 倍（传说 ${P0_HP} 倍），其他能力值 ×${BOSS_STAT}（传说 ×${P0_STAT}）。有的 Boss 开场会 Mega 进化、极巨化或太晶化。</li><li><b>打败奖励</b>：每次打赢都给金币、星尘、经验糖果 M 和训练家经验${zcOn()?'，还有基格尔德细胞':''}。输了可以再挑战，Boss 还在就行。</li><li><b>捕捉</b>：打败后有 <b>${BOSS_TRIES} 次</b>投球机会，从打败起<b>留 24 小时</b>（就算过了整点），最多留 ${DEF_MAX} 只；捉到、机会用完或 24 小时到了，这只 Boss 就离开。</li></ul>`,actions:[]}); }
document.addEventListener('click',e=>{ if(e.target.closest('[data-wbrule]')) wbRules(); });
function rBoss(){
  plLoad(); if(LIVE()){ bevLoad(); partyLoad(); bossSync(); }
  const st=tcStars().n, now=Date.now(), cur=S.bosses.filter(b=>!b.def), dfd=S.bosses.filter(b=>b.def), nxt=(Math.floor(now/HOUR)+1)*HOUR, slot=Math.floor(now/HOUR);
  const last=S.bossLast, gone=!LIVE()&&!cur.length&&last&&Math.floor(last.t/HOUR)===slot?last:null;   /* 这一小时的 Boss 已经捉到 / 逃走了 */
  const cell=(k,v,sm,c)=>`<div class="wbc ${c||''}"><small>${k}</small><b>${v}</b>${sm?`<span>${sm}</span>`:''}</div>`;
  const bar=`<div class="card wbbar">${cell('当前 Boss',cur.length?cur.map(b=>`${SP[bossSp(b)][0]} <i>Lv${b.lv}</i>`).join('、'):gone?(gone.r==='catch'?'已捕捉':'已逃走'):'没有',cur.length?(cur.every(b=>b.kind==='p0'&&st<1)?'未击败 · 要卡片 ★1':'未击败 · 可以挑战'):'等下次刷新',cur.length?(cur.every(b=>b.kind==='p0'&&st<1)?'warn':'ok'):'')}
    ${LIVE()?cell('出现方式','监控告警','严重告警 / P0 工单'):cell('下次刷新',`<span data-bl2="${nxt}">${fmtT(nxt-now)}</span>`,'每小时整点')}
    ${cell('挑战资格',st>=1?'全部可挑战':'超稀有可挑战',st>=1?`训练家卡片 ★${st}`:'传说宝可梦要卡片 ★1',st>=1?'ok':'warn')}
    ${cell('捕捉机会',dfd.length?dfd.map(b=>`${b.tries} 次`).join('、'):`打败后 ${BOSS_TRIES} 次`,dfd.length?dfd.map(b=>SP[b.id][0]).join('、')+' 已击败，可以投球':'',dfd.length?'ok':'')}
    <div class="wbbtns"><button class="btn alt wbrule" data-wbrule>刷新规则</button>${DEVALL()?'<button class="btn alt wbrule" data-rdjoin>👥 加入组队</button>':''}</div></div>`;
  const empty=`<div class="card wbempty">${gone?`<img src="${spf(gone.id,!!gone.sh)}" alt=""><div><b>${gone.r==='catch'?`这一小时的 ${SP[gone.id][0]} 已经被你捉到了！`:`${SP[gone.id][0]} 的捕捉机会用完，逃走了`}</b><div class="muted">下一只 Boss 会在 <span data-bl2="${nxt}">${fmtT(nxt-now)}</span> 后（下个整点）刷新。</div></div>`:`<div><b>现在没有正在刷新的世界 Boss</b><div class="muted">${LIVE()?'监控有告警的时候会出现。':`下个整点会刷新新的（还剩 <span data-bl2="${nxt}">${fmtT(nxt-now)}</span>）。`}</div></div>`}</div>`;
  $('#main').innerHTML=`<section class="panel"><div class="card xhero ckh"><div class="xart bsart"></div><div class="xin"><h2 class="xt"><span class="xi">${iImg('ball',30)}</span>世界 Boss</h2><div class="muted">${LIVE()?'监控出现告警时来袭':'每小时整点刷新'}，打败后有 ${BOSS_TRIES} 次机会捕捉。</div></div></div>${bar}${partyCard()}${bossShareCard()}
  <div class="list">${cur.length?S.bosses.map((b,i)=>b.def?'':bossCard(b,i,st,now)).join(''):empty}</div>
  ${dfd.length?`<div class="card"><h2>已击败 · 等你捕捉</h2><div class="muted" style="margin-bottom:8px">打败后的 Boss 留 <b>24 小时</b>，最多留 ${DEF_MAX} 只（超过会挤掉最旧的）；捉到它或者捕捉机会用完也会离开。</div><div class="list">${S.bosses.map((b,i)=>b.def?bossCard(b,i,st,now):'').join('')}</div></div>`:''}</section>`;
  bindParty();
  document.querySelectorAll('[data-bsh]').forEach(x=>x.onclick=()=>bossShareClaim(+x.dataset.bsh));
  document.querySelectorAll('[data-bfight]').forEach(x=>x.onclick=()=>{ const b=S.bosses[+x.dataset.bfight]; if(b) fightChoose(bossT(b)); });
  document.querySelectorAll('[data-bcatch]').forEach(x=>x.onclick=()=>{ const b=S.bosses[+x.dataset.bcatch]; if(!b||!b.def||b.tries<=0) return; if(monCnt()>=monCap()) return toast(capMsg()); b.tries--; b.thr=(b.thr||0)+1; lifeAdd('ball'); const p=bossBase(b)*(S.cb?1.5:1); S.cb=0;
    if(Math.random()<p){ const nw=!(S.dex&&S.dex[b.id]), snw=b.shiny&&!(S.dexS&&S.dexS[b.id]), owned=S.mons.some(x=>x.id===b.id&&!!x.shiny===!!b.shiny);   /* 抓之前看：图鉴有没有、盒子里有没有 */
      const m={uid:S.nuid++,id:b.id,lv:b.lv,exp:0,shiny:b.shiny,g:b.g,ball:'b_premier'}; S.mons.push(m); S.stats.caught++; prog('caught'); wbGone({id:b.id,sh:b.shiny?1:0,r:'catch'}); (S.bossGone=S.bossGone||{})[b.key]=1; S.bosses=S.bosses.filter(y=>y!==b); const tl0=S.tl||1, tg=tgain(b.lv), up=(S.tl||1)-tl0;
      wbCatchPop(b,m,{nw,snw,owned,tg,up}); }
    else if(b.tries<=0){ wbGone({id:b.id,sh:b.shiny?1:0,r:'flee'}); (S.bossGone=S.bossGone||{})[b.key]=1; S.bosses=S.bosses.filter(y=>y!==b); toast(`机会用完了，${SP[b.id][0]} 逃走了……`); } else toast(`它挣脱了！还剩 ${b.tries} 次机会`);
    save(); rBoss(); renderShell(); });
}
/* ---------- 训练家卡片（可以看别人的） ---------- */
const OTHERS=[{rating:1180,n:'Kwang Ming',hero:'brendan',tl:42,tx:300,coins:15230,stars:3200,seen:412,caught:287,play:187*3600+1500,start:'2026-10-24',reg:[8,8,6,3,0,0,0,0,0],champ:2,legend:0,shiny:6,ace:{id:94,lv:62},ci:{farm:{n:8,max:10,soil:21},mine:{depth:6,crews:3,dug:171},ex:{maps:8,total:8,teams:4},owned:312,teams:5}},
 {rating:240,n:'Ops 同事 A',hero:'may',tl:18,tx:120,coins:4210,stars:560,seen:141,caught:96,play:42*3600,start:'2026-10-25',reg:[5,2,0,0,0,0,0,0,0],champ:0,legend:0,shiny:1,ace:{id:143,lv:24},ci:{farm:{n:4,max:10,soil:6},mine:{depth:2,crews:1,dug:40},ex:{maps:3,total:8,teams:1},owned:96,teams:2}},
 {rating:1720,n:'Dev 同事 B',hero:'lucas',tl:63,tx:900,coins:42100,stars:9800,seen:881,caught:702,play:402*3600+900,start:'2026-10-24',reg:[8,8,8,8,8,8,4,8,3],champ:6,legend:5,shiny:42,ace:{id:150,lv:88,shiny:true},ci:{farm:{n:10,max:10,soil:46},mine:{depth:12,crews:6,dug:340},ex:{maps:8,total:8,teams:6},owned:720,teams:12}},
 {rating:30,n:'Bot 同事 C',hero:'dawn',tl:9,tx:40,coins:1520,stars:120,seen:53,caught:31,play:9*3600,start:'2026-10-26',reg:[2,0,0,0,0,0,0,0,0],champ:0,legend:0,shiny:0,ace:{id:133,lv:12},ci:{farm:{n:3,max:10,soil:3},mine:{depth:1,crews:1,dug:6},ex:{maps:1,total:8,teams:1},owned:31,teams:1}}];
let cardView='me';
const pStr=sec=>{ const m=Math.floor(sec/60); return `${Math.floor(m/60)} 小时 ${String(m%60).padStart(2,'0')} 分`; };
function starsOf(d){ const gyms=TR.regions.reduce((a,r)=>a+r.gyms.length,0); const c=[d.champ>=1,d.caught>=1025,d.badgeN>=gyms,d.legend>=TR.legend.length,d.shiny>=100]; return Math.min(5,c.filter(Boolean).length+(d.dbg||0)); }
/* ---------- 训练家卡片改成两页（Kris 2026-11-19，参考他给的图）：上面切换「正面 / 背面」
   正面：主角和伙伴（王牌宝可梦）、名字、称号、训练家等级、图鉴完成度、基本资料、队伍、各地区徽章
   背面：各地区图鉴进度、战斗统计、收藏统计、牧场（农场 / 矿洞 / 探索）
   战斗次数、扔出的球、捕获、Boss 战、进化、孵化、交换以前没有记录，从这一版开始记在 S.life；胜利（S.wins）一直都有 ---------- */
const REGDEX=[[1,151],[152,251],[252,386],[387,493],[494,649],[650,721],[722,809],[810,905],[906,1025]], REGC=['#e0484a','#e0b43a','#4caf6a','#6c74e0','#9aa0b8','#3f96e0','#ee8a3a','#b45cd0','#d8487a'];
const LEGN=(()=>{ let n=0; for(let i=1;i<=1025;i++) if(SP[i]&&SP[i][10]>=2&&!LG_MERGED.has(i)) n++; return n; })();   /* 传说 + 幻之宝可梦的种数 */
function lifeAdd(k,n){ const l=S.life=S.life||{}; l[k]=(l[k]||0)+(n||1); }
if(!S.life) S.life=S.chosen?{bt:S.wins||0,since:today()}:{};   /* 旧存档：战斗次数先按胜利次数算，其余从今天开始记 */
/* 卡片要的统计：自己的现算；存档时也放进公开资料（S.pub.card），别人看你的卡片时读这份 */
function cardX(){ const dex=Object.keys(S.dex||{}).map(Number).filter(i=>i<=1025), top=(()=>{ const tot=m=>{ try{ return maxhp(m)+[5,6,8,9,7].reduce((t,i)=>t+stat(m,i),0); }catch(e){ return 0; } }, ok=S.mons.filter(m=>m&&SP[m.id]), mx=Math.max(0,...ok.map(m=>m.lv)); let best=null, bt=-1; ok.filter(m=>m.lv===mx).forEach(m=>{ const t=tot(m); if(t>bt){ bt=t; best=m; } }); return best; })();   /* 最高等级：从箱子里所有宝可梦挑等级最高的（一般就是 Lv100），同等级里挑实际能力值总和最高的（Kris 2026-11-29） */
  return {life:{...S.life,win:S.wins||0},team:(S.team||[]).map(mon).filter(Boolean).slice(0,6).map(m=>({id:m.id,lv:m.lv,shiny:!!m.shiny})),rdex:REGDEX.map(([a,b])=>dex.filter(i=>i>=a&&i<=b).length),
    front:S.cardFront==='mon'?'mon':'hero',mons:S.mons.length,shOwn:S.mons.filter(m=>m.shiny).length,leg:new Set(dex.filter(i=>SP[i]&&SP[i][10]>=2).map(i=>{ const b=Object.keys(LG_MERGE).find(k=>LG_MERGE[k]===+i); return b?+b:+i; })).size,top:top?{id:top.id,lv:top.lv,shiny:!!top.shiny}:null,...(window.__cardXX?__cardXX():{})}; }
let tcSide='f';   /* 自己的卡片记住看到哪一面；别人的卡片每次从正面开始 */
/* 训练家卡片改版（Kris 2026-12-18）：正面＝身份（形象、称号、等级、图鉴、队伍、徽章），背面＝成就（地区图鉴、战斗、收藏、牧场）；正反面切换照以前（Kris 2026-12-18 要求改回）：卡片翻一下，高度跟着那一面 */
let tcBdOpen=true;   /* 正面的徽章：默认全部展开；可以收起成只看各地区进度 */
const tcNB=v=>{ if(v==null) return '—'; v=Number(v)||0; const a=Math.abs(v), f=(x,u)=>(x>=100?x.toFixed(0):x>=10?x.toFixed(1):x.toFixed(2))+u; return a>=999.5e6?f(v/1e9,'B'):a>=999.5e3?f(v/1e6,'M'):a>=1e5?f(v/1e3,'K'):v.toLocaleString(); };   /* 999,999,999 要显示 1.00B，不是 1000M */   /* 大数字缩写：1,023,881,072 → 1.02B */
function tcBase(d){ const h=HEROES.find(x=>x[0]===d.hero)||HEROES[0], c=d.card||{}, a=(d.me?[d.ace]:[d.ace,c.team&&c.team[0]]).find(x=>x&&SP[x.id])||null;   /* 自己的卡片只用自己选的伙伴，不自动补（Kris 2026-12-26） */
  const E=t=>String(t==null?'':t).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
  return {h,c,a,E,st:starsOf(d),pct:Math.floor(100*Math.min(1025,d.caught||0)/1025),ttl:d.ttl&&typeof titleTag==='function'?titleTag(d.ttl,d.ttlN,1):'',gyms:TR.regions.reduce((s,r)=>s+r.gyms.length,0),
    hr:`<span class="tc-hr" title="${h[2]}${h[1]}主角"><i class="${h[1]==='男'?'m':'f'}">${h[1]==='男'?'♂':'♀'}</i>${h[2]}${h[1]}主角</span>`,
    stage:(btn)=>`<div class="tc-stage" data-front="${a&&c.front==='mon'?'mon':'hero'}">${a?`<img class="tc-pt" src="${spf(a.id,a.shiny)}" alt="">`:''}<img class="tc-hero" src="data:image/png;base64,${TCIMG[h[0]]}" alt="${h[2]}${h[1]}主角"></div>`,
    hd:(st,extra)=>`<div class="tc-hd"><b class="tc-t">TRAINER CARD</b><span class="tcstars" aria-label="${st} 颗星">${[0,1,2,3,4].map(i=>`<span class="${i<st?'on':''}">★</span>`).join('')}</span>${extra||''}</div>`}; }
function cardHtml(d){
  const B=tcBase(d), {h,c,a,E,st,pct,ttl,gyms}=B, ci=d.ci, L=new Proxy(c.life||{},{get:(o,k)=>o[k]!=null?o[k]:d.card?0:null}),   /* 有卡片资料时没记到的算 0；旧版本的别人显示「—」 */ side=d.me?tcSide:'f';
  const N=v=>v==null?'—':Number(v).toLocaleString();
  const tile=(ic,k,v,id,full)=>`<div class="tc-tl"><span class="tc-tli">${ic}</span><div><small>${k}</small><b${id?` id="${id}"`:''}${full?` title="${full}"`:''}>${v}</b></div></div>`;
  const num=(ic,k,v,sub,note)=>`<div class="tc-c"><b>${v}${sub?`<em>${sub}</em>`:''}</b><small><span class="tc-ci">${ic}</span>${k}</small>${note?`<small class="tc-sn">${note}</small>`:''}</div>`;
  const xp=d.tl>=100?100:Math.round(100*(d.tx||0)/tneed(d.tl));
  const tm=c.team||[], fav=a?tm.map((m,i)=>m&&m.id===a.id&&m.lv===a.lv?i:-1).filter(i=>i>=0).pop():-1;
  const team=Array.from({length:6},(_,i)=>{ const m=tm[i]; if(!(m&&SP[m.id])) return '<div class="tc-m e" aria-hidden="true"></div>';
    return `<div class="tc-m${i===0?' lead':''}" title="${E(SP[m.id][0])} Lv${m.lv}${i===0?'（首发）':''}${i===fav?'（伙伴）':''}${m.shiny?'（异色）':''}">${i===0?'<i class="tc-ld">首发</i>':''}<span class="tc-mk">${i===fav?'<i class="tc-fv" aria-label="伙伴">♥</i>':''}${m.shiny?'<i class="tc-sh" aria-label="异色">✦</i>':''}</span><img src="${spf(m.id,m.shiny)}" alt=""><b class="tc-mn">${E(SP[m.id][0])}</b><small>Lv ${m.lv}</small></div>`; }).join('');
  const regB=TR.regions.map((r,ri)=>({r,ri,got:r.gyms.filter((g,i)=>d.has(ri+'-'+i)).length}));
  const bsum=regB.map(x=>{ const n=x.r.gyms.length; return `<div class="tc-bs${x.got>=n?' full':x.got?'':' none'}"><b>${x.r.region_zh}</b><span class="tc-rb"><i style="width:${Math.round(100*x.got/n)}%"></i></span><small>${x.got}/${n}</small></div>`; }).join('');
  const badges=regB.map(({r,ri,got})=>`<div class="tc-rg${got>=r.gyms.length?' full':''}"><div class="tc-rgh"><b>${r.region_zh}</b><span>${got} / ${r.gyms.length}</span></div><div class="tc-bd">${r.gyms.map((g,i)=>badgeIcon(g,d.has(ri+'-'+i),ri,i)).join('')}</div></div>`).join('');
  const regs=REGDEX.map((g,i)=>{ const tot=g[1]-g[0]+1, n=c.rdex?c.rdex[i]:null, done=n!=null&&n>=tot, p=n?Math.floor(100*n/tot):0;
    return `<${d.me?'button type="button"':'div'} class="tc-rd${done?' done':''}"${d.me?` data-tcreg="${i}" title="看${TR.regions[i]?TR.regions[i].region_zh:''}的收集情况"`:''} style="--rc:${REGC[i]}"><div class="tc-rgh"><b>${TR.regions[i]?TR.regions[i].region_zh:''}</b>${n==null?'':done?'<em class="ok">✓ 完成</em>':`<em>${p}%</em>`}</div><div class="tc-rn"><b>${n==null?'—':n}</b> / ${tot}</div><span class="tc-rb"><i style="width:${p}%"></i></span></${d.me?'button':'div'}>`; }).join('');
  const win=L.win!=null?L.win:null, bt=L.bt!=null?Math.max(L.bt,win||0):null, top=c.top&&SP[c.top.id]?c.top:null;
  const pin=s=>`<img class="tc-pi" src="${spf(s.id,s.shiny)}" alt="">`, trophy=(z=30)=>`<svg viewBox="0 0 16 16" width="${z}" height="${z}" aria-hidden="true" shape-rendering="crispEdges"><path fill="#f6c84a" d="M4 2h8v1h2v3h-1v1h-1v1h-1v1H9v2h2v1h1v2H4v-2h1v-1h2V9H5V8H4V7H3V6H2V3h2z"/><path fill="#fff2b0" d="M5 3h1v4H5z"/><path fill="#b8862a" d="M3 4h1v1H3zM12 4h1v1h-1zM5 12h6v1H5z"/></svg>`;
  const old=!d.me&&!d.card, rem=1025-Math.min(1025,d.caught||0);
  const front=`<div class="tc-top">
      <div class="tc-por">${B.stage()}
        <div class="tc-ptn${a&&SP[a.id][0].length>5?' lg':''}">${a?`${iImg('ball',16)}<span class="tcpl">伙伴：</span><b title="${E(SP[a.id][0])}">${a.shiny?'✦':''}${E(SP[a.id][0])}</b><small>Lv ${a.lv}</small>`:'<span>还没有伙伴宝可梦</span>'}</div>
        ${d.me?`<div class="tc-pbtn">${a?'<button type="button" data-tcfront title="主角和伙伴谁站前面">⇄ 换站位</button>':''}<button type="button" data-tcpt title="更换伙伴宝可梦">换伙伴</button><button type="button" data-tchero title="更换主角形象">换形象</button></div>`:''}</div>
      <div class="tc-info"><div class="tc-nm"><b>${E(d.n)}</b>${d.me?'<button type="button" class="tc-rn" data-tcrename title="改训练家名字">✏ 改名</button>':''}</div>
        <div class="tc-idr">${ttl||''}${B.hr}</div>
        <div class="tc-lv"><span class="tc-lvb">训练家 Lv ${d.tl}</span><span class="tc-xp"><i style="width:${xp}%"></i></span><small>${d.tl>=100?'已满级':`${N(d.tx||0)} / ${N(tneed(d.tl))}`}</small></div>
        <div class="tc-dex"><span class="tc-ring" style="--p:${pct}"><b>${pct}%</b></span><div class="tc-dxm"><small>全国图鉴（已捕获）</small><b class="tc-dn"><em>${N(d.caught)}</em> / 1,025</b><span class="tc-dsub">${d.caught==null?'':rem?`还差 ${rem.toLocaleString()} 种`:'已完成全部图鉴收集！'}</span></div>
          <div class="tc-dx2"><div><small><i class="tc-sx">✦</i>异色收集</small><b>${N(d.shiny)}<em>种</em></b></div><div><small>已见过</small><b>${N(d.seen)}<em>种</em></b></div></div></div></div></div>
    <div class="tc-tls">${tile(iImg('b_premier',26),'冒险开始',E(d.start))}${tile(iImg('b_timer',26),'游戏时间',d.me?playStr():pStr(d.play),d.me?'tcplay':'')}${tile(trophy(24),'对战段位',(r=>r.n+(r.d?' '+r.d:''))(rankInfo(d.rating||0)),'',rankText(d.rating||0))}${tile(iImg('b_luxury',26),'地区冠军',`${N(d.champ)} / ${TR.regions.length}`)}${tile(coinIcon(22),'金钱',`₱ ${tcNB(d.coins)}`,'',`₱ ${N(d.coins)}`)}${tile(starIcon(22),'星尘',tcNB(d.stars),'',N(d.stars))}</div>
    <div class="tc-h"><b>队伍</b><span>${tm.length} / 6</span></div><div class="tc-team">${team}</div>
    <div class="tc-h"><b>徽章</b><span>${d.badgeN} / ${gyms}</span></div>
    <div class="tc-bwrap${tcBdOpen?' open':''}"><div class="tc-bsum">${bsum}</div><div class="tc-bw">${badges}</div></div>
    <button type="button" class="tc-more" data-tcbd aria-expanded="${tcBdOpen}">${tcBdOpen?'收起徽章 ▴':'查看全部徽章 ▾'}</button>`;
  const back=`<div class="tc-h"><b>各地区图鉴</b><span>${d.me?'点地区看收集情况 · ':''}${N(d.caught)} / 1,025</span></div><div class="tc-rds">${regs}</div>
    <div class="tc-h"><b>战斗记录</b></div><div class="tc-cs">
      ${num('<i class="tc-vs">VS</i>','总战斗',N(bt))}${num(trophy(18),'胜利',N(win))}${num(iImg('b_quick',18),'胜率',bt&&win!=null?Math.round(100*win/bt):'—',bt&&win!=null?'%':'')}
      ${num(iImg('b_ultra',18),'捕获',N(L.cat))}${num(iImg('b_beast',18),'Boss 胜利',N(L.bossW),L.boss!=null?`/ ${N(L.boss)}`:'')}${num(top?pin(top):iImg('candy',18),'最高等级',top?`Lv ${top.lv}`:'—','',top?E(SP[top.id][0]):'')}</div>
    <details class="tc-mo"><summary>更多战斗记录</summary><div class="tc-cs">
      ${num(iImg('ball',18),'扔出的球',N(L.ball))}${num(iImg('b_master',18),'传说宝可梦挑战',c.lgcT?N(c.lgc):'—',c.lgcT?`/ ${c.lgcT}`:'')}${num(iImg('b_dusk',18),'霸主宝可梦挑战',c.ttmT?N(c.ttm):'—',c.ttmT?`/ ${c.ttmT}`:'')}
      ${num(iImg('b_great',18),'传奇训练家',N(d.legend),`/ ${TR.legend.length}`)}</div></details>
    <div class="tc-h"><b>收藏记录</b></div><div class="tc-cs">
      ${num(iImg('b_premier',18),'宝可梦',N(c.mons),'只')}${num('<i class="tc-sx">✦</i>','异色宝可梦',N(c.shOwn),'只')}${num(iImg('b_master',18),'传说',N(c.leg),`/ ${LEGN}`)}
      ${num(iImg('i83',18),'进化',N(L.evo),'次')}${num(`<img src="${EGGIMG}" alt="" width="18" height="18" style="image-rendering:pixelated">`,'孵化的蛋',N(L.egg),'个')}${num(iImg('link',18),'交换',N(L.trade),'次')}</div>
    ${ci?`<div class="tc-h"><b>牧场经营</b></div><div class="tc-rch">
      <div><div class="tc-rchh">${iImg('br_oran',26)}<b>农场</b></div><dl><dt>土地</dt><dd>${ci.farm.n} / ${ci.farm.max} 块</dd><dt>累计收获</dt><dd>${N(L.p_harvest)} 次</dd><dt>地力合计</dt><dd>${ci.farm.soil}</dd></dl></div>
      <div><div class="tc-rchh">${iImg('i81',26)}<b>矿洞</b></div><dl><dt>当前层数</dt><dd>第 ${ci.mine.depth} 层</dd><dt>累计挖矿</dt><dd>${N(ci.mine.dug)} 次</dd><dt>矿工队</dt><dd>${ci.mine.crews} 支</dd></dl></div>
      <div><div class="tc-rchh">${iImg('b_dive',26)}<b>探索</b></div><dl><dt>地图</dt><dd>${ci.ex.maps} / ${ci.ex.total} 张</dd><dt>探索队</dt><dd>${ci.ex.teams} 支</dd><dt>宝可梦</dt><dd>${N(ci.owned)} 只</dd></dl></div></div>`:''}
    ${d.me&&L.since?`<p class="tc-note">战斗、扔出的球、捕获、Boss 战、进化、孵化、交换、收获从 ${E(L.since)} 开始记录（以前的游戏没有记这些）；胜利是全部的。</p>`:old?'<p class="tc-note">这位训练家还没更新到新版本，显示「—」的资料要等他再玩一次才有。</p>':''}`;
  return `<div class="tcard s${st}" data-side="${side}"${d.me?' data-me="1"':''}>${B.hd(st,`<span class="tc-seg" role="group" aria-label="切换卡片的面"><button type="button" data-tcs="f" aria-pressed="${side==='f'}">正面</button><button type="button" data-tcs="b" aria-pressed="${side==='b'}">背面</button></span>`)}
    <div class="tc-pgs"><div class="tc-pg tc-f"${side==='f'?'':' hidden'}>${front}</div><div class="tc-pg tc-b"${side==='b'?'':' hidden'}>${back}</div></div></div>`; }
/* 排行榜点开的缩略卡片：形象、称号、等级、图鉴、段位、徽章、队伍；可以再点开完整卡片 */
function cardMini(d){ const B=tcBase(d), {c,a,E,st,pct,ttl,gyms}=B, tm=(c.team||[]).filter(m=>m&&SP[m.id]), r=rankInfo(d.rating||0);
  return `<div class="tcard tcmini s${st}">${B.hd(st)}<div class="tcm-b"><div class="tcm-l">${B.stage()}<div class="tc-ptn">${a?`<span class="tcpl">伙伴：</span><b title="${E(SP[a.id][0])}">${a.shiny?'✦':''}${E(SP[a.id][0])}</b>`:'<span>还没有伙伴</span>'}</div></div>
    <div class="tcm-i"><div class="tc-nm"><b>${E(d.n)}</b></div><div class="tc-idr">${ttl||''}${B.hr}</div>
      <div class="tcm-g"><span><small>训练家</small><b>Lv ${d.tl}</b></span><span><small>全国图鉴</small><b>${pct}%</b></span><span><small>对战段位</small><b>${r.n}${r.d?' '+r.d:''}</b></span><span><small>徽章</small><b>${d.badgeN} / ${gyms}</b></span></div>
      <div class="tcm-t">${tm.length?tm.slice(0,6).map((m,i)=>`<span class="${i===0?'lead':''}" title="${E(SP[m.id][0])} Lv${m.lv}">${m.shiny?'<i>✦</i>':''}<img src="${spf(m.id,m.shiny)}" alt="${E(SP[m.id][0])}"></span>`).join(''):'<small class="muted">还没有队伍资料</small>'}</div></div></div></div>`; }
/* 更换伙伴（Kris 2026-12-26）：从所有宝可梦里选一只 */
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-tcpt]'); if(!b) return;
  const cur=(S.partner&&mon(S.partner))?S.partner:null, L=S.mons.slice().sort((a,b)=>(a.uid===cur?-1:b.uid===cur?1:0)||(b.fav?1:0)-(a.fav?1:0)||b.lv-a.lv);
  monPop(L,'选择训练家卡片上的伙伴',u=>{ const m=mon(u); if(!m) return; S.partner=u; save(); toast(`${nameOf(m)} 成为了你的伙伴！`); render(); },m=>m.uid===cur?'当前伙伴':''); });
/* 主角 / 伙伴谁站前面（只有自己的卡片能换；存进存档，别人看你的卡片也是这样） */
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-tcfront]'); if(!b) return; const cd=b.closest('.tcard'), st=cd&&cd.querySelector('.tc-stage'); if(!st) return;
  S.cardFront=st.dataset.front==='mon'?'hero':'mon'; st.dataset.front=S.cardFront; save(); });
/* 切换正面 / 背面：卡片翻一下（减少动态效果时直接换） */
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-tcs]'); if(!b) return; const cd=b.closest('.tcard'), s=b.dataset.tcs; if(!cd||cd.dataset.side===s) return;
  cd.dataset.side=s; if(cd.dataset.me) tcSide=s; cd.querySelectorAll('[data-tcs]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.tcs===s)));
  const pg=cd.querySelector('.tc-pgs'), swap=()=>{ cd.querySelector('.tc-f').hidden=s!=='f'; cd.querySelector('.tc-b').hidden=s!=='b'; };
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return swap();
  pg.classList.remove('flip'); void pg.offsetWidth; pg.classList.add('flip'); clearTimeout(cd.__ft); cd.__ft=setTimeout(swap,170); setTimeout(()=>pg.classList.remove('flip'),380); });
/* 徽章展开 / 收起；更换形象（跳到「选择主角」）；点地区图鉴看那个地区的收集情况 */
document.addEventListener('click',e=>{ const t=e.target.closest&&e.target.closest('[data-tcbd],[data-tchero],[data-tcreg]'); if(!t) return;
  if(t.dataset.tcbd!=null){ tcBdOpen=!tcBdOpen; const w=t.closest('.tcard').querySelector('.tc-bwrap'); w.classList.toggle('open',tcBdOpen); t.setAttribute('aria-expanded',String(tcBdOpen)); t.textContent=tcBdOpen?'收起徽章 ▴':'查看全部徽章 ▾'; return; }
  if(t.dataset.tchero!=null){ heroPop(); return; }   /* 更换形象改成弹窗（Kris 2026-12-24） */
  const i=+t.dataset.tcreg, g=REGDEX[i]; if(!g) return; const ids=[]; for(let k=g[0];k<=g[1];k++) ids.push(k); const dx=S.dex||{}, dS=S.dexS||{}, sn=S.seen||{}, n=ids.filter(k=>dx[k]).length, ns=ids.filter(k=>dS[k]).length;
  showRes({title:`${TR.regions[i].region_zh} 图鉴`,body:`<div class="tcrg-h"><span>已捕获 <b>${n}</b> / ${ids.length}</span><span><i class="tc-sx">✦</i> 异色 <b>${ns}</b> 种</span><span class="muted">灰色剪影是还没捉到的</span></div>
    <div class="tcrg">${ids.map(k=>{ const on=!!dx[k], kn=on||sn[k]; return `<span class="tcrg-c${on?' on':''}${dS[k]?' sh':''}" title="#${k} ${kn?SP[k][0]:'？？？'}${on?'':kn?'（见过，还没捉到）':'（还没见过）'}"><img loading="lazy" src="${spf(k,!!dS[k])}" alt=""><small>${kn?SP[k][0]:'#'+k}</small></span>`; }).join('')}</div>`,actions:[['关闭',()=>{ $('#gpop').hidden=true; },'alt']]}); });
const myCard=()=>({me:1,n:CONSOLE_USER.name,hero:S.hero,tl:S.tl||1,tx:S.tx||0,coins:S.coins,stars:S.stars,seen:new Set([...Object.keys(S.seen||{}),...Object.keys(S.dex||{})].filter(i=>+i<=1025)).size,caught:Object.keys(S.dex||{}).filter(i=>+i<=1025).length,play:S.play,start:S.start,rating:(S.pvp&&S.pvp.rating)||0,has:k=>!!S.badges[k],badgeN:Object.keys(S.badges||{}).length,champ:champCount(),legend:Object.keys(S.legendBeat||{}).length,shiny:Object.keys(S.dexS||{}).filter(i=>+i<=1025).length,dbg:S.dbgStar||0,ci:cardInfo(),ace:myAce(),card:cardX(),...(window.__cardX?__cardX():{})});
/* 卡片上的伙伴：只用自己选的那只（S.partner，Kris 2026-12-26：完全不要自动）；选的那只不在了就是「还没有伙伴」，等玩家自己再选 */
try{ if(S&&S.partner===undefined){ const ms=(S.team||[]).map(mon).filter(Boolean); S.partner=ms.length?ms[ms.length-1].uid:null; } }catch(e){}   /* 旧存档第一次：把原本卡片上那只（队伍最后一只）设成伙伴，只做这一次 */
const myAce=()=>{ const m=S.partner&&mon(S.partner); return m?{id:m.id,lv:m.lv,shiny:m.shiny}:null; };
const otherCard=o=>({...o,ace:o.ace||(o.team&&o.team.length?o.team[o.team.length-1]:null),has:k=>{ const [ri,gi]=k.split('-').map(Number); return gi<o.reg[ri]; },badgeN:o.reg.reduce((a,b)=>a+b,0),...(window.__ocX?__ocX(o):{})});
/* 训练家卡片上的农场 / 矿洞 / 探索资料：自己的卡片现算；存档里也存一份（S.ci），别人看你的卡片时读这份 */
function cardInfo(){ const L=S.tl||1, n=nPlots(), soil=Array.from({length:n},(_,i)=>plv(i)).reduce((a,b)=>a+b,0);
  return {farm:{n,max:FARM_MAX,soil},mine:{depth:mineDepth(),crews:mineSlots(),dug:(S.mine&&S.mine.dug)||0},ex:{maps:L<FEAT.explore?0:EXA.filter(a=>L>=a.lv).length,total:EXA.length,teams:exSlots()},owned:S.mons.length,teams:S.tn||1}; }
/* 主角：选好后可以锁定，锁定后想换要花金币（Kris 2026-10-26） */
const HERO_COST=1000;

/* 更换形象弹窗（Kris 2026-12-24）：选主角、锁定；锁定后再换要花金币，在同一个弹窗里确认 */
function heroPop(pend){ const close=()=>{ $('#gpop').hidden=true; }, h=pend&&HEROES.find(x=>x[0]===pend);
  const body=h?`<div class="row" style="gap:14px;align-items:center"><img alt="" src="data:image/png;base64,${TCIMG[pend]}" style="width:96px;height:96px;object-fit:contain;image-rendering:pixelated"><div>主角已经锁定了。换成 <b>${h[2]}${h[1]}主角</b> 要花 <b>${HERO_COST} 金币</b>（你现在有 ${S.coins.toLocaleString()}）。换完仍然是锁定状态。</div></div>`
    :`<div class="muted" style="margin-bottom:10px">参考游戏里的男 / 女主角，选一个当你的人物图（也决定性别显示）。${S.heroLock?`已锁定，想换要花 ${HERO_COST} 金币。`:'选好后可以锁定；锁定之后再换要花 '+HERO_COST+' 金币。'}</div><div class="heroes hpop">${HEROES.map(x=>`<button type="button" data-heropk="${x[0]}" aria-pressed="${x[0]===S.hero}"><img alt="" src="data:image/png;base64,${TCIMG[x[0]]}"><small>${x[2]}</small>${x[1]}主角${x[0]===S.hero?'<i>使用中</i>':''}</button>`).join('')}</div>`;
  const acts=h?[[`确认更换（${HERO_COST} 金币）`,()=>{ if(!pay(HERO_COST)) return; S.hero=pend; toast('已更换主角'); save(); render(); heroPop(); },'',S.coins<HERO_COST],['返回',()=>heroPop(),'alt']]
    :[...(S.heroLock?[]:[['🔒 锁定主角',()=>{ S.heroLock=1; toast(`主角已锁定，之后再换要花 ${HERO_COST} 金币`); save(); render(); heroPop(); },'alt']]),['完成',close,'']];
  showRes({title:'更换形象'+(S.heroLock?' <span class="tag r4" style="font:600 12px var(--sans)">🔒 已锁定</span>':''),body,actions:acts});
  document.querySelectorAll('#gpop [data-heropk]').forEach(b=>b.onclick=()=>{ const k=b.dataset.heropk; if(k===S.hero) return; if(!S.heroLock){ S.hero=k; save(); render(); return heroPop(); } heroPop(k); }); }
/* 卡片上直接改名（Kris 2026-12-24）：按 ✏ 名字变成输入框，Enter / ✓ 保存，Esc / ✕ 取消 */
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-tcrename]'); if(!b) return; const nm=b.closest('.tc-nm'); if(!nm||nm.querySelector('.tc-rnin')) return;
  const old=nm.innerHTML; nm.innerHTML=`<input class="tc-rnin" maxlength="12" value="${pvlEscH(CONSOLE_USER.name)}" aria-label="训练家名字"><button type="button" class="tc-rnb ok" data-rnok title="保存">✓</button><button type="button" class="tc-rnb" data-rnno title="取消">✕</button>${S.tname?'<button type="button" class="tc-rnb df" data-rndef title="恢复默认名字">恢复默认</button>':''}<small class="tc-rnmsg"></small>`;
  const inp=nm.querySelector('input'), msg=nm.querySelector('.tc-rnmsg'); inp.focus(); inp.select();
  const cancel=()=>{ nm.innerHTML=old; }, ok=()=>{ const v=inp.value.replace(/[<>"'`]/g,'').trim().slice(0,12); if(!v){ msg.textContent='名字不能是空的'; inp.focus(); return; } S.tname=v; CONSOLE_USER.name=v; save(); toast('训练家名字改成「'+v+'」'); nm.innerHTML=`<b>${pvlEscH(v)}</b><button type="button" class="tc-rn" data-tcrename title="改训练家名字">✏ 改名</button>`; render(); };
  inp.onkeydown=ev=>{ if(ev.key==='Enter') ok(); if(ev.key==='Escape'){ ev.stopPropagation(); cancel(); } };
  nm.querySelector('[data-rnok]').onclick=ok; nm.querySelector('[data-rnno]').onclick=cancel;
  const df=nm.querySelector('[data-rndef]'); if(df) df.onclick=()=>{ delete S.tname; CONSOLE_USER.name='训练家'; save(); toast('名字恢复成默认'); try{ fetch('/api/members/me',{credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(m=>{ if(m&&(m.name||m.username)&&!S.tname){ CONSOLE_USER.name=m.name||m.username; render(); } }).catch(()=>{}); }catch(err){} render(); }; });
function rCard(){
  const st=tcStars(), oi=-1, d=myCard();
  $('#main').innerHTML=`<section class="panel"><div class="card"><div class="row" style="justify-content:space-between;margin-bottom:6px"><h2 style="margin:0">训练家卡片</h2><button class="btn alt" id="cardback">← 返回</button></div>${cardHtml(d)}</div>
  ${oi<0?`<div class="card"><h2>星星条件</h2><ul class="stars-list">${st.list.map(c=>`<li><span class="k">${c[2]?'★':'☆'}</span><span class="${c[2]?'done':''}">${c[0]}：${c[1]}</span><span class="pg">${c[3]}</span></li>`).join('')}</ul></div>`:''}</section>`;
  $('#cardback').onclick=()=>go(cardFrom);

}
/* ---------- 拍卖 / 交换（Kris 2026-10-24）---------- */
S.auc=S.auc||{list:[],hist:[]}; S.trade=S.trade||{offers:[],mine:[],hist:[],day:null};
const NOSELL=['megaring','dynaband','teraorb','zring','tm'];
const LEGIT=k=>k==='abcap'||!!(GEMS[k]||PLATES[k]||MOCHI[k]||MINTS[k]||SIGN[k]);   /* 传说道具：特性胶囊、石板、宝石、粘糕，不能拍卖、不能交换（Kris 2026-10-29） */
const LEGTIER=['b_master','m_xp4','candy','b_beast','b_origin'];   /* 抽道具传说档的道具：拍卖 / 交换的参考价 25000，一口价上限跟着变成 125000 */
const itemVal=k=>{ if(NOSELL.includes(k)||LEGIT(k)) return 0; if(LEG25(k)) return 25000; const v=priceOf(k); return v&&isFinite(v)?v:100; };
const monVal=(id,lv)=>200*Math.pow(SP[id][3]||1,2)+lv*20+(SP[id][10]>=2?3000:0);
const RAR4=['普通','稀有','超稀有','传说'], CAPX=[2,3,4,5], RARC=['#6b6b6b','#2f6b34','#7a4fb5','#c9a020'];
/* 道具稀有度统一（Kris 2026-10-29）：和「抽道具」的四档一致——传说：超级石 / 宝珠、大师球、经验糖果 XL、神奇糖果、究极球、起源球、粘糕、宝石、石板、特性胶囊；
   超稀有：Z 纯晶、经验糖果 L；稀有：进化道具、连接绳、经验糖果 S / M、高级球、TM；普通：树果、战斗道具、精灵球、超级球……；其它没列到的才按价格分 */
const itemRar=k=>{ if(LEG25(k)||LEGIT(k)) return 3; if(ZC[k]||k==='m_xp3') return 2; if(EVOITEMS.includes(k)||k==='link'||k==='m_xp1'||k==='m_xp2'||k==='b_ultra'||k==='tm'||/^tm_/.test(k)) return 1; if(BERRY[k]||BI.some(b=>b[0]===k)||['ball','b_great','berry','potion'].includes(k)) return 0; const v=itemVal(k); return v<150?0:v<600?1:v<2000?2:3; };
const aucCap=(k,n)=>Math.max(1,Math.round(itemVal(k)*n*CAPX[itemRar(k)]));   /* 价格上限：参考价值 × 数量 × 稀有度倍数（2 / 3 / 4 / 5） */
const sellable=()=>Object.keys(ITEMS).filter(k=>itemVal(k)>0&&(S.items[k]||0)>0&&!ilocked(k));   /* 锁定的道具不能拍卖、交换（Kris 2026-12-18） */
const NPCN=window.__POKEFARM_SYNC?['Bot 同事 A','Bot 同事 B','Bot 同事 C']:['Kwang Ming','Ops 同事 A','Dev 同事 B','Bot 同事 C'];   /* Console 里真人是真账号，Bot 只做保底 */
const pickA=a=>a[Math.floor(Math.random()*a.length)];

});
