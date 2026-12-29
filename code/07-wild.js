/* 我的宝可梦牧场 · 野外、遭遇；战斗里的天气和特性加成
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('07-wild#1',function(){
function pickWild(rar,cap){ for(let i=0;i<30;i++){ const id=pickId(rar,cap); if(wildOk(id)) return id; } return pickId(1,cap); }
function pickIdArea(rar,cap,area){ const ty=wildArea(area).ty; for(let r=rar;r>=1;r--){ const q=POOL[r].filter(id=>wildOk(id)&&okSp(id,cap)&&[SP[id][2],SP[id][8]].some(x=>x&&ty.includes(x))); for(let i=0;q.length&&i<20;i++){ const id=formRoll(q[Math.floor(Math.random()*q.length)],cap); if(wildOk(id)) return id; } } return pickWild(rar,cap); }
const wildSlot=()=>Math.floor((Date.now()+8*3600e3)/WILD_SLOT), wildEnd=()=>(wildSlot()+1)*WILD_SLOT-8*3600e3;
/* 矿洞和钓鱼池遇到的宝可梦（src 是 mine / fish）只放在矿洞和钓鱼池页面下面的框里，不算进「野外」，也不进野外的数量（Kris 2026-10-27） */
const wildField=()=>(S.wild||[]).filter(w=>w.src!=='mine'&&w.src!=='fish');
(S.wild||[]).forEach(w=>{ if(w&&w.ar==='grass') w.ar='forest'; });
/* 野外遇到的稀有度统一（Kris 2026-10-28）：野外每小时刷新、探索、矿洞、钓鱼、诱饵都是 普通 70% · 稀有 22% · 超稀有 8%，和抽卡一样，不出传说档 */
const wildRar=()=>{ const r=Math.random()*100; return r<8?3:r<30?2:1; };
function wildBatch(){ const now=Date.now(), end=wildEnd(), cnt={}; S.wild=S.wild.filter(w=>(w.src==='mine'||w.src==='fish')&&w.exp>now);
  /* 每一批只有 4–6 个区域有宝可梦，其余区域这一小时是空的（Kris 2026-10-26） */
  const act=WILD_AREAS.map(a=>[Math.random(),a]).sort((x,y)=>x[0]-y[0]).slice(0,4+Math.floor(Math.random()*3)).map(x=>x[1]);
  for(let i=0;i<WILD_N;i++){ const open=act.filter(a=>(cnt[a.k]||0)<WILD_ROW), ar=open[Math.floor(Math.random()*open.length)].k; cnt[ar]=(cnt[ar]||0)+1;
    const rar=wildRar(); const id=pickIdArea(rar,S.tl||1,ar); S.wild.push({wid:now*10+i,ar,shiny:rollShiny(),g:gRoll(id),id,lv:rollLv(id,'wild'),exp:end}); }
  S.wildSlot=wildSlot(); S.nextSpawn=end; }
function wildTick(){
  if(!S.chosen) return;
  const now=Date.now(); if(S.wildSlot!==wildSlot()){ wildBatch(); if(tab==='wild'&&!B) rWild(); else renderShell(); save(); }
  S.wild=S.wild.filter(w=>w.exp>now);
  if(tab==='wild'){ const b=$('#wnext'); if(b) b.textContent=fmtT(Math.max(0,S.nextSpawn-now)); document.querySelectorAll('[data-left]').forEach(e=>e.textContent='还剩 '+fmtT(Math.max(0,+e.dataset.left-now))); }
}
setInterval(wildTick,1000);
/* 野外 / 世界 Boss 的「战斗」：先选个人 / 组队；组队进组队大厅邀请（原型里队友是示例训练家，邀请后过一会儿自动“加入”）。
   T = {sub:标题, note:大厅说明, ok:()=>目标还在不在, solo:()=>个人开打, team:(队友[])=>组队开打} */
let WL=null;
const wTitle=w=>(w.shiny?'异色的 ':'野生的 ')+SP[w.id][0];
function wlClose(){ if(WL) WL.t.forEach(clearTimeout); WL=null; const e=document.getElementById('wlobby'); if(e) e.remove(); }
function wlShell(html){ let e=document.getElementById('wlobby'); if(!e){ e=document.createElement('div'); e.id='wlobby'; e.className='modal'; e.style.zIndex=25; document.body.appendChild(e); }
  /* 点「邀请 / 准备」会整块重画：把大厅和里面各个滚动框滚到的位置记下来，重画后放回去，不跳回顶部 */
  const SC='.battle,.list,.scroll', keep=[e.scrollTop,...[...e.querySelectorAll(SC)].map(x=>x.scrollTop)];
  e.innerHTML=`<div class="battle" style="width:min(560px,100%)">${html}</div>`;
  e.scrollTop=keep[0]; [...e.querySelectorAll(SC)].forEach((x,i)=>{ if(keep[i+1]) x.scrollTop=keep[i+1]; }); return e; }
/* Console 里的组队：大厅里选最多 2 位真实训练家，发出邀请；等他们加入后在「组队大厅」卡片里开始 */
function partyInvite(boss,us){ if(TEAM_OFF) return toast('组队暂时关闭'); if(PARTY.mine&&PARTY.mine.state!=='done'){ wlClose(); return plOpen('mine'); }
  partyPost('create',{boss,invite:us}).then(r=>{ if(!r.ok) return toast(r.status===400?'要先选择至少 1 位别的训练家':'邀请失败（'+r.status+'）'); wlClose(); toast('邀请已发出，等其他训练家加入…'); plOpen('mine'); }); }
function wildT(w){ return {sub:`${wTitle(w)} Lv${w.lv}`,note:'最多邀请 9 位队友（共 10 人），所有人准备好才能开打：队友一起造成伤害，捕捉仍由你投球。',ok:()=>S.wild.some(q=>q.wid===w.wid),
  solo:()=>startBattle({kind:'wild',foe:{id:w.id,lv:w.lv,shiny:w.shiny,g:w.g},wid:w.wid,title:wTitle(w)}),
  invite:us=>partyInvite({id:w.id,lv:w.lv,kind:'wild',src:'野外',key:'wild:'+w.wid},us),
  team:tm=>startBattle({kind:'wild',tag:`野外 · 组队（${tm.length+1} 人）`,foe:{id:w.id,lv:w.lv,shiny:w.shiny,g:w.g},wid:w.wid,team:tm,title:wTitle(w),onWin:()=>'队友帮了大忙！（原型：不发队友奖励）'}) }; }
function bossT(b){ const ix=()=>S.bosses.indexOf(b); return {sub:`世界 Boss · ${SP[bossSp(b)][0]} Lv${b.lv}`,note:`最多邀请 9 位队友（共 10 人），所有人准备好才能开打：Boss 血量更多，奖励 +35%/人，捕捉机会 +2 次/人（加成最多算 ${TEAM_BONUS_MAX} 位队友）。`,ok:()=>ix()>=0&&b.expire>Date.now(),
  solo:()=>bossFight(ix(),false), invite:us=>{ if(b.kind==='p0'&&tcStars().n<1) return toast('传说 Boss 要训练家卡片至少 1 星'); partyInvite({id:b.id,lv:b.lv,kind:b.kind,src:b.src,key:b.key},us); }, team:tm=>{ S.bossTeam=tm.map(o=>OTHERS.indexOf(o)); save(); bossFight(ix(),true); } }; }
const TEAM_OFF=true;   /* 组队临时关闭（Kris 2026-11-02）：只留个人战，恢复组队时改成 false */
function fightChoose(T){
  const e=wlShell(`<h2 style="margin:0">${T.sub}</h2><div class="muted">选择战斗方式</div><div class="gmenu"><button class="gb" data-wc="solo"><b>个人</b><small>自己一个人战斗</small></button><button class="gb" data-wc="team" ${TEAM_OFF?'disabled':''}><b>组队</b><small>${TEAM_OFF?'暂时关闭':'进入组队大厅，邀请队友'}</small></button></div><div class="row" style="justify-content:flex-end"><button class="btn alt" data-wc="x">取消</button></div>`);
  e.querySelectorAll('[data-wc]').forEach(b=>b.onclick=()=>{ const k=b.dataset.wc; if(k==='x') return wlClose(); if(k==='solo'){ wlClose(); return T.solo(); } if(TEAM_OFF) return; WL={T,inv:{},rd:{},me:false,t:[]}; wlRender(); }); }
function wlRender(){
  if(!WL) return; const T=WL.T; if(!T.ok()){ wlClose(); return toast('这个对手已经不在了'); }
  const CAP=9, keys=Object.keys(WL.inv), jk=keys.filter(i=>WL.inv[i]==='join'), joined=jk.length, full=keys.length>=CAP, allRdy=!!WL.me&&jk.every(i=>WL.rd[i]);
  const slotsH=`<div class="wlslots">${Array.from({length:10},(_,n)=>{ if(n===0) return `<span class="wls ${WL.me?'rdy':'on'}" title="你">你</span>`; const k=[...jk,...keys.filter(i=>WL.inv[i]==='wait'||WL.inv[i]==='sel')][n-1]; return k===undefined||!OTHERS[+k]?'<span class="wls"></span>':`<span class="wls ${WL.inv[k]==='wait'||WL.inv[k]==='sel'?'wt':WL.rd[k]?'rdy':'on'}" title="${OTHERS[+k].n}">${OTHERS[+k].n.slice(0,2)}</span>`; }).join('')}</div>`;
  const live=LIVE(); if(live) plLoad();
  const rows=OTHERS.map((o,i)=>{ const s=WL.inv[i]; if(live) return `<div class="item"><div class="l"><div><b>${o.n}</b><div class="muted">Lv${o.tl} · ${rankInfo(o.rating).n}</div></div></div><div class="row">${s?`<span class="tag">已选</span><button class="btn alt" data-wr="${i}">取消</button>`:`<button class="btn" data-wi="${i}" ${full?'disabled':''}>邀请</button>`}</div></div>`; return `<div class="item"><div class="l"><div><b>${o.n}</b><div class="muted">Lv${o.tl} · ${rankInfo(o.rating).n}</div></div></div><div class="row">${s==='join'?(WL.rd[i]?'<span class="tag r4">已准备</span>':'<span class="tag">已加入</span>'):s==='wait'?'<span class="muted">等待中…</span>':''}${s?`<button class="btn alt" data-wr="${i}">移除</button>`:`<button class="btn" data-wi="${i}" ${full?'disabled':''}>邀请</button>`}</div></div>`; }).join('')||'<div class="muted">还没有别的训练家可以邀请。</div>';
  const e=wlShell(`<h2 style="margin:0">组队大厅</h2><div class="muted">${T.sub} · ${T.note}</div>${slotsH}<div class="list" style="max-height:44vh;overflow:auto">${rows}</div><div class="row" style="justify-content:flex-end"><button class="btn alt" data-wl="back">返回</button>${live?`<button class="btn red" data-wl="inv" ${keys.length?'':'disabled'}>发出邀请${keys.length?'（'+keys.length+' 位）':''}</button>`:`<button class="btn ${WL.me?'':'alt'}" data-wl="rdy">${WL.me?'取消准备':'准备'}</button><button class="btn red" data-wl="go" ${joined&&allRdy?'':'disabled'} title="${joined?(allRdy?'':'要等所有人都准备好'):'先邀请队友'}">开始战斗${joined?'（'+(joined+1)+' 人'+(allRdy?'':'，等准备')+'）':''}</button>`}</div>`);
  e.querySelectorAll('[data-wi]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.wi; if(live){ WL.inv[i]='sel'; return wlRender(); } WL.inv[i]='wait'; wlRender(); WL.t.push(setTimeout(()=>{ if(WL&&WL.inv[i]==='wait'){ WL.inv[i]='join'; wlRender(); WL.t.push(setTimeout(()=>{ if(WL&&WL.inv[i]==='join'){ WL.rd[i]=1; wlRender(); } },700+Math.random()*1300)); } },900+Math.random()*900)); });
  e.querySelectorAll('[data-wr]').forEach(b=>b.onclick=()=>{ delete WL.inv[+b.dataset.wr]; delete WL.rd[+b.dataset.wr]; wlRender(); });
  e.querySelectorAll('[data-wl]').forEach(b=>b.onclick=()=>{ if(b.dataset.wl==='rdy'){ WL.me=!WL.me; return wlRender(); }
    if(b.dataset.wl==='back'){ const T0=WL.T; WL.t.forEach(clearTimeout); WL=null; return fightChoose(T0); }
    if(b.dataset.wl==='inv'){ const us=keys.map(i=>OTHERS[+i]&&OTHERS[+i].u).filter(Boolean); if(!us.length) return; return T.invite(us); }
    const tm=keys.filter(i=>WL.inv[i]==='join').map(i=>OTHERS[+i]).filter(Boolean); if(!tm.length) return; if(!allRdy) return toast('要等所有人都准备好'); wlClose(); T.team(tm); }); }
function wildCard(w){ return `<div class="wcard" data-wid="${w.wid}"><img src="${spf(w.id,w.shiny)}" alt="" onload="wcTrim(this)"><b>${SP[w.id][0]}${S.dex&&S.dex[w.id]?`<span class="cmark" title="已经捕获过">${iImg('ball',14)}</span>`:''}</b><div class="muted">${gSym(w.g)} Lv${w.lv} <span class="tag r${SP[w.id][3]}">${RARN[SP[w.id][3]]}</span> ${shTag(w.shiny)}</div><div><span class="tag evw" title="打倒它：出过场的宝可梦得到这些努力值">努力值 ${evHint(w.id,w.lv)}</span></div><div class="muted" data-left="${w.exp}">还剩 ${fmtT(Math.max(0,w.exp-Date.now()))}</div><div class="row" style="justify-content:center"><button class="btn red" data-fight="${w.wid}">战斗</button><button class="btn alt" data-skip="${w.wid}">无视</button></div></div>`; }
function rWild(){
  const by={}; wildField().forEach(w=>{ const k=w.ar||areaOf(w.id); (by[k]=by[k]||[]).push(w); });
  const empty=WILD_AREAS.filter(a=>!by[a.k]).map(a=>a.n).join('、');
  $('#main').innerHTML=`<section class="panel"><div class="card xhero ckh"><div class="xart" style="background-image:url(${XART.wild})"></div><div class="xin"><h2 class="xt"><span class="xi">🌿</span>野外</h2><div class="muted">每小时整点刷新一批。下一批还有 <b id="wnext">${fmtT(Math.max(0,(S.nextSpawn||Date.now())-Date.now()))}</b>。</div>${wildField().length?`<div class="row" style="margin-top:8px"><button class="btn alt" data-wskipall="1">一键无视（${wildField().length}）</button></div>`:''}</div></div>${LIVE()?partyCard():''}
  ${WILD_AREAS.filter(a=>by[a.k]).map(a=>`<div class="warea${AREA_BG[a.k]?' wbg':''}" data-ar="${a.k}" style="--ac:${a.c}${AREA_BG[a.k]?`;--wbg:url(${AREA_BG[a.k]})`:''}"><div class="whd"><b>${a.n}</b><span class="muted">${a.ty.join(' · ')}</span></div><div class="wgrid">${by[a.k].map(wildCard).join('')}</div></div>`).join('')||'<div class="card muted">现在野外没有宝可梦，过一会儿再来看看。</div>'}
  ${empty&&wildField().length?`<div class="muted" style="margin-top:8px">这一批没有宝可梦的区域：${empty}</div>`:''}</section>`;
  if(LIVE()){ plLoad(); partyLoad(); bindParty();
 }
  document.querySelectorAll('[data-skip]').forEach(b=>b.onclick=()=>{S.wild=S.wild.filter(w=>w.wid!=b.dataset.skip);toast('它自己走开了');render()});
  document.querySelectorAll('[data-fight]').forEach(b=>b.onclick=()=>{const w=S.wild.find(x=>x.wid==b.dataset.fight); if(w) wildT(w).solo()});   /* 野外不再选个人 / 组队，直接个人战（Kris 2026-11-06） */
  /* 一键无视（Kris 2026-12-27）：野外这一批全部走开（矿洞 / 钓鱼池遇到的不动）。里面有异色的，按钮先变成「有异色！再点一次」，再点才全部无视 */
  document.querySelectorAll('[data-wskipall]').forEach(b=>b.onclick=()=>{ const L=wildField(); if(!L.length) return render();
    const sh=L.filter(w=>w.shiny).length; if(sh&&!b.dataset.ok){ b.dataset.ok='1'; b.classList.remove('alt'); b.classList.add('red'); b.textContent=`有 ${sh} 只异色！再点一次全部无视`; setTimeout(()=>{ if(b.isConnected&&b.dataset.ok){ delete b.dataset.ok; b.classList.add('alt'); b.classList.remove('red'); b.textContent=`一键无视（${wildField().length}）`; } },4000); return; }
    const ids=new Set(L.map(w=>w.wid)); S.wild=S.wild.filter(w=>!ids.has(w.wid)); save(); toast(`${L.length} 只宝可梦都自己走开了`); render(); });
}

/* ---------- arena ---------- */
const NPC_FIRST=['阿明','小美','大伟','阿强','小红','阿杰','小玲','阿豪','小凯','阿珍','大壮','小雨','阿宝','小军','阿荣','小翠','阿文','小亮'];
const NPC_TITLE=['路人训练家','短裤小子','虫捕少年','露营者','野餐女孩','科学家','冒险家','龙之使者','超能力者','钓鱼老手','空手道家','绅士'];
const pickNpc=a=>a[Math.floor(Math.random()*a.length)];
function pickLv(kind){ const cap=Math.min(100,S.tl||1), mode='mix';   /* 野外、对战 NPC 的等级固定混合，不能改 */
  /* 难度第一期（Kris 2026-10-27）：NPC 不再有一半是「1 到训练家等级」的随机弱怪，等级 = 训练家等级 ~ +6。野外的等级见 rollLv（每个形态的最低等级）；抽卡 / 交换等其它来源还是原来的混合 */
  if(kind==='npc') return Math.min(100,Math.max(1,cap+Math.floor(Math.random()*7)));
  const rnd=()=>1+Math.floor(Math.random()*cap);
  const fol=()=>Math.max(1,cap-(kind==='wild'?4:3)+Math.floor(Math.random()*(kind==='wild'?5:4)));
  return mode==='random'?rnd():mode==='follow'?fol():(Math.random()<.5?rnd():fol()); }
const lvModeSel=()=>`<span class="row" style="gap:6px"><label class="muted" for="lvm">等级</label><select id="lvm" style="padding:5px;border-radius:6px;border:1px solid var(--line);font:inherit"><option value="mix" ${(S.lvMode||'mix')==='mix'?'selected':''}>混合（一半随机，一半跟随）</option><option value="random" ${S.lvMode==='random'?'selected':''}>随机（1 到训练家等级）</option><option value="follow" ${S.lvMode==='follow'?'selected':''}>跟随训练家等级</option></select></span>`;
function genNpcs(){ const n=Math.max(1,Math.min(6,S.team.length)); S.npcs=[]; S.npcsDay=today();
  for(let i=0;i<6;i++){ const team=[]; for(let j=0;j<n;j++){ const r=Math.random(); const rar=r<.45?1:r<.8?2:r<.97?3:4; { const id=pickId(rar,S.tl||1); team.push({id,lv:rollLv(id,'npc')}); }; }
    const avg=Math.round(team.reduce((a,x)=>a+x.lv,0)/n); S.npcs.push({n:`${pickNpc(NPC_FIRST)}（${pickNpc(NPC_TITLE)}）`,team,rating:teamRating(team),r:{coins:Math.floor(avg*10*n)+30,stars:Math.max(1,Math.floor(avg/4)*n)}}); } }

/* ---------- battle ---------- */
let B=null;
const RAR=['','普通','稀有','超稀有','传说'];
const stab=(a,type)=>a.tera===type?2:(a.noTy===type)?1:(plTy(a)&&plTy(a)!=='legend'&&!a.tera)?(plTy(a)===type?1.5:1):(a.tyO?a.tyO.includes(type):(SP[a.id][2]===type||SP[a.id][8]===type))?1.5:1;
const typeMultM=(atk,d)=>{ if(d&&isDgId(d.id)) return 1; if(d.tera){ const f=(CHART[atk]||{})[d.tera]; return f===undefined?1:f; } if(d.tyO||d.tyAdd){ let f=1; monTypes(d).forEach(t=>{ const x=(CHART[atk]||{})[t]; if(x!==undefined) f*=x; }); return f; } { const pt=plTy(d); if(pt&&pt!=='legend'){ const f=(CHART[atk]||{})[pt]; return f===undefined?1:f; } } return typeMult(atk,d.id); };
const maxPow=(type,p)=>{ const f=type==='格斗'||type==='毒'; return p<=40?(f?70:90):p<=50?(f?75:100):p<=60?(f?80:110):p<=70?(f?85:120):p<=100?(f?90:130):p<=140?(f?95:140):(f?100:150); };
const zPow=p=>p<=55?100:p<=65?120:p<=75?140:p<=85?160:p<=95?175:p<=100?180:p<=110?185:p<=125?190:195;
const plain=id=>({id,name:MV[id][0],type:MV[id][1],pow:MV[id][2],acc:MV[id][3]});
function shown(b,i){ const base=ivyTy(plain(b.mvs[i]),b.me); if(b.dyn>0&&base.pow>0) return {...base,name:gmxName(b.me.id,base.type),pow:gmxPow(b.me.id,base.type,base.pow),acc:101,tag:gmxOn(b.me.id,base.type)?'超极巨招式':'极巨招式'}; if(b.zOn&&base.pow>0){ const z=ZC[zcOf(b.mon)]; if(z&&z.t===base.type&&(!z.sp||z.sp.includes(b.mon.id))) return z.sp?{...base,name:z.mv,pow:z.pw,acc:101,tag:'Z招式'}:{...base,name:ZN[base.type],pow:zPow(base.pow),acc:101,tag:'Z招式'}; } return base; }
/* 多段攻击（Kris 2026-10-28）：这些招式打 2 次，每次各自算伤害（各自随机），加起来一次结算 */
const MULTIHIT={530:2};
/* 连续攻击（Kris 2026-10-29，资料来自 PokeAPI）：[最少, 最多] 次；2～5 次的按原作概率 35% / 35% / 15% / 15% */
const MHIT={"3": [2, 5], "4": [2, 5], "24": [2, 2], "31": [2, 5], "41": [2, 2], "42": [2, 5], "154": [2, 5], "155": [2, 2], "167": [3, 3], "198": [2, 5], "292": [2, 5], "331": [2, 5], "333": [2, 5], "350": [2, 5], "458": [2, 2], "530": [2, 2], "541": [2, 5], "544": [2, 2], "594": [2, 5], "742": [2, 2], "751": [2, 2], "799": [2, 5], "813": [3, 3], "814": [2, 2], "865": [3, 3], "860": [1, 10], "888": [2, 2], "818": [3, 3]};
const hitsOf=id=>{ if(id===594&&window.__bbAsh) return 3; const h=MHIT[id]; if(!h) return MULTIHIT[id]||0; if(h[0]===h[1]) return h[0]; if(h[0]===2&&h[1]===5){ const r=Math.random(); return r<.35?2:r<.7?3:r<.85?4:5; } return h[0]+Math.floor(Math.random()*(h[1]-h[0]+1)); };
const ALWAYSCRIT=new Set([818,817,870,524,480]);
const HICRIT=new Set([895]);   /* 水波刀：容易击中要害（1/8 的机会 ×1.5） */   /* 水流连打、暗冥强击、千变万花、冰息、山岚摔：一定击中要害（×1.5） */
const teraOf=m=>(typeof OGT!=='undefined'&&OGT[m.id]?OGT[m.id][1]:null)||m.tera||SP[m.id][2];   /* 厄诡椪：太晶属性固定跟着面具 */
const ivyTy=(sh,o)=>sh&&+sh.id===904&&o&&typeof IVY_T!=='undefined'&&IVY_T[o.id]?{...sh,type:IVY_T[o.id]}:sh;   /* 招式按钮上的属性也跟着面具 */
function dmg(a,d,sh){ if(sh.id===323&&!sh._w) sh={...sh,pow:Math.max(1,Math.floor(150*hpR(a))),_w:1};   /* 喷水：HP 越多威力越大 */
  if(sh.id===362&&!sh._w&&hpR(d)<=.5) sh={...sh,pow:sh.pow*2,_w:1};   /* 盐水：对手 HP 一半以下威力加倍 */
  if(sh.id===419&&!sh._w&&a._hitT!=null&&a._hitT===((B||D||{}).turns||0)) sh={...sh,pow:sh.pow*2,_w:1};   /* 雪崩：这回合被对手打过，威力加倍 */
  if(HICRIT.has(sh.id)&&!sh._c&&!sh._hc){ if(Math.random()<.125){ const r=dmg(a,d,{...sh,_c:1}); return {...r,d:Math.floor(r.d*1.5),crit:r.d>0}; } sh={...sh,_hc:1}; }
  if(ALWAYSCRIT.has(sh.id)&&!sh._c){ const r=dmg(a,d,{...sh,_c:1}); return {...r,d:Math.floor(r.d*1.5),crit:r.d>0}; }
  { const sk=SKIN[abOf(a)]; if(sk&&sh.type==='一般'&&sh.pow&&!sh._sk) sh={...sh,type:sk,_sk:1}; }
  const pt=plTy(a); let pm=1; if(pt&&!sh._p){ if(sh.id===449&&sh.pow) sh={...sh,type:pt==='legend'?plBest(d):pt,_p:1}; if(pt==='legend'?sh.id===449:sh.type===pt) pm=1.2; if(pt==='legend'&&sh.id===449&&!a.tera) pm*=1.5; if(pm>1){ const r=dmg(a,d,{...sh,_p:1}); return {...r,d:Math.floor(r.d*pm)}; } }
if(a.sig&&SIGN[a.sig]&&sh.pow>0&&!sh._sg&&(hasTyBase(a,sh.type)||a.tera===sh.type)){ const r=dmg(a,d,{...sh,_sg:1}); return {...r,d:Math.floor(r.d*1.2)}; }   /* 专属道具：自己属性的招式威力 ×1.2（Kris 2026-11-03） */   const nh=sh._1?0:hitsOf(sh.id); if(nh>1&&!sh._1){ let t=0, m=1; for(let i=0;i<nh;i++){ const r=dmg(a,d,{...sh,_1:1,...(sh.id===813?{pow:sh.pow*(i+1)}:{})});   /* 三旋击：20 → 40 → 60 */ t+=r.d; m=r.m; if(!r.m) break; } return {d:t,m,hits:t?nh:0}; }
  const sp=SPECIAL.has(sh.id), A=stat(a,sp?8:5)*stgMul(a,sp?'spa':'atk')*(a.sta==='brn'&&!sp?.5:1),D=stat(d,sp?9:6)*stgMul(d,sp?'spd':'def')*(!sp&&wxNow()==='snow'&&(d.tera?d.tera==='冰':hasTy(d,'冰'))?1.5:1);   /* 下雪：冰属性的防御 ×1.5 */ const base=Math.floor(((2*a.lv/5+2)*sh.pow*A/D)/50+2); let m=typeMultM(sh.type,d); if(MV2[sh.id]&&sh.type===MV[sh.id][1]) m=mv2Mult(m,typeMultM(MV2[sh.id],d));   /* 双属性必杀技：两个属性的克制倍率相乘；其中一个打不到就只算另一个 */ if(sh.id===573&&(d.tera?d.tera==='水':hasTy(d,'水'))) m*=4;   /* 冷冻干燥：对水属性也效果拔群 */ if(m>1&&(B||D||{}).wx==='wind'&&!d.tera&&hasTy(d,'飞行')&&['冰','电','岩石'].includes(sh.type)) m=1; const wm=sh.id===876&&['sun','hsun'].includes((B||D||{}).wx)?1.5:wxMult(sh.type);   /* 水蒸气：日照强烈时威力反而 ×1.5 */ if(wm===0) return {d:0,m:0}; const am=abMul(a,d,sh,sp,m); if(am===0) return {d:0,m:0,ab:abOf(d)}; return {d:m===0?0:Math.max(1,Math.floor(base*m*stab(a,sh.type)*wm*am*(.85+Math.random()*.15)*scrMult(d,sp))),m}; }
function loadActive(){ const b=B,p=b.party[b.cur]; b.mon=p.real; b.me=p.me; b.mh=p.mh; b.mx=p.mx; b.mvs=p.mvs; b.pp=p.pp; const f=b.foes[b.fcur]; b.foe=f; b.fh=f.fh; b.fx=f.fx; b.fmv=f.fmv; }
function saveActive(){ const b=B,p=b.party[b.cur]; p.me=b.me; p.mh=b.mh; p.mx=b.mx; p.pp=b.pp; b.foes[b.fcur].fh=b.fh; }

/* ---------- 天气（Kris 2026-10-25）：有天气特性的宝可梦出场就改变天气，参考 3–5 代的规则（特性天气不会自己结束，换别的天气才会盖掉） ---------- */
const WXN={hrain:['强烈的大雨','始源之海','强烈的大雨：水属性技能威力 ×1.5，火属性技能无效；一般的天气盖不掉'],hsun:['强烈的大日照','终结之地','强烈的大日照：火属性技能威力 ×1.5，水属性技能无效；一般的天气盖不掉'],rain:['大雨','降雨','天空下起了大雨！水属性技能威力 ×1.5，火属性 ×0.5'],sun:['大晴天','日照','阳光变得强烈了！火属性技能威力 ×1.5，水属性 ×0.5'],sand:['沙暴','扬沙','沙暴刮起来了！每回合伤害非岩石、地面、钢属性的宝可梦'],hail:['冰雹','降雪','天空下起了冰雹！每回合伤害非冰属性的宝可梦'],wind:['乱流','三角气流','神秘的乱流保护着飞行属性！飞行属性不怕冰、电、岩石的克制']};
const WXAB={382:'rain',186:'rain',279:'rain',383:'sun',10077:'hrain',10078:'hsun',38:'sun',324:'sun',10035:'sun',248:'sand',10049:'sand',449:'sand',450:'sand',526:'sand',460:'hail',10060:'hail',384:'wind',10079:'wind'};

});
__PART('07-wild#2',function(){
const WXID={rain:2,sun:70,sand:45,hail:117,hrain:189,hsun:190,wind:191};
function abList(id){ const p=PAB[id]; if(!p) return []; let L=[p[0],p[1]].filter(Boolean); const w=WXAB[id]; if(w&&!L.includes(WXID[w])) L=[WXID[w]]; return L; }
/* 隐藏特性（Kris 2026-11-03）：特性胶囊有 HID_P% 几率把特性变成隐藏特性（m.ab 记 2）；天气特性的宝可梦、隐藏特性和普通特性一样的不算 */
const HID_P=10;
function abHid(id){ const p=PAB[id]; if(!p||!p[2]||WXAB[id]) return 0; return abList(id).includes(p[2])?0:p[2]; }
function abSlot(x){ const L=abList(x.id); if(x.ab===2&&abHid(x.id)) return 2; if(L.length<2) return 0; if(x.ab!=null) return x.ab%2; const w=WXAB[x.id]; if(w){ const i=L.indexOf(WXID[w]); if(i>=0) return i; } return x.uid!=null?((Math.imul(x.uid,40503)>>>0)%2):0; }
const abOf=x=>{ if(window.__dgNoAb) return 0; if(x&&x.abO!==undefined) return x.abO; if(x&&x.bb&&[656,657,658,10117].includes(x.id)) return 210; const i=abSlot(x); return i===2?abHid(x.id):(abList(x.id)[i]||0); }, abName=a=>(ABN[a]||['—'])[0], abDesc=a=>(ABN[a]||['',''])[1];
function hpR(o){ if(B){ if(o===B.me) return B.mh/B.mx; if(o===B.foe) return B.fh/B.fx; } if(D){ const p=(D.party||[]).find(p=>p.me===o); if(p) return p.mh/p.mx; if(o.fx) return o.fh/o.fx; } return 1; }
const AB_IMM={26:'地面',10:'电',31:'电',78:'电',11:'水',114:'水',87:'水',18:'火',157:'草',297:'地面',273:'火'};
function abMul(a,d,sh,sp,m){ const aa=abOf(a), da=sh&&sh.id===713?0:abOf(d);   /* 流星闪冲：无视对手的特性 */ let f=1;
  if({65:'草',66:'火',67:'水',68:'虫'}[aa]===sh.type&&hpR(a)<=1/3) f*=1.5;
  if(aa===91&&stab(a,sh.type)===1.5) f*=4/3;
  if(aa===101&&sh.pow<=60) f*=1.5;
  if((aa===37||aa===74)&&!sp) f*=2;
  if(da===47&&(sh.type==='火'||sh.type==='冰')) f*=.5;
  if((da===136||da===231)&&hpR(d)>=1) f*=.5;
  /* 第二批特性（Kris 2026-10-29） */
  const ct=abContact(sh,sp), wx=(B||D||{}).wx, nmv=(MV[sh.id]||[''])[0], se=SEC[sh.id];
  if(aa===181&&ct) f*=1.3;   /* 硬爪 */
  if(aa===89&&/拳/.test(nmv)) f*=1.2;   /* 铁拳 */
  if(aa===173&&/牙|咬|嚼|颚/.test(nmv)) f*=1.5;   /* 强壮之颚 */
  if(aa===178&&/波动|波导|气场/.test(nmv)) f*=1.5;   /* 超级发射器 */
  if(aa===120&&se&&se.dr<0) f*=1.2;   /* 舍身 */
  if(aa===125&&sheerOn(se)) f*=1.3;   /* 强行 */
  if(aa===62&&a.sta&&!sp) f*=a.sta==='brn'?3:1.5;   /* 毅力（顺便抵消灼伤减半） */
  if(aa===94&&sp&&(wx==='sun'||wx==='hsun')) f*=1.5;   /* 太阳之力 */
  if(aa===159&&wx==='sand'&&['岩石','地面','钢'].includes(sh.type)) f*=1.3;   /* 沙之力 */
  if(aa===110&&m>0&&m<1) f*=2;   /* 有色眼镜 */
  if(sh._sk) f*=1.2;   /* 妖精皮肤等：一般招式变属性 ×1.2 */
  if(a.ff&&sh.type==='火') f*=1.5;   /* 引火发动后 */
  if([111,116,232].includes(da)&&m>1) f*=.75;   /* 过滤、坚硬岩石、棱镜装甲 */
  if(da===169&&!sp) f*=.5; if(da===246&&sp) f*=.5; if(da===85&&sh.type==='火') f*=.5; if(da===87&&sh.type==='火') f*=1.25;   /* 毛皮大衣、冰鳞粉、耐热、干燥皮肤 */
  if(AB_IMM[da]===sh.type) f=0; if(da===25&&m<=1) f=0;
  return f; }
const abContact=(sh,sp)=>{ const n=(MV[sh.id]||[''])[0]; return (!sp&&!NOCONTACT.has(n))||SPCONTACT.has(n); };
const sheerOn=e=>!!(e&&(e.a||e.fl||(e.s&&(!e.su||Object.values(e.s).some(v=>v>0)))));   /* 强行：有追加效果的招式 */
const SKIN={182:'妖精',174:'冰',184:'飞行',206:'电'};
const NO_DROP=[29,73,230];   /* 恒净之躯、白色烟雾、金属防护：对手降不了它的能力 */
const abNoDrop=(C,o,sm)=>NO_DROP.includes(abOf(o))&&Object.values(sm).some(v=>v<0)?`${(C.mine(o)?'':'对方的 ')+SP[o.id][0]} 的${abName(abOf(o))}，能力没有降低`:'';
const abNm=(C,o)=>(C.mine(o)?'':'对方的 ')+SP[o.id][0];
/* 被打中之后：吸收类特性回复 / 提升，接触类特性（静电、火焰之躯、毒刺、粗糙皮肤、铁刺），自信过度 */
function abAfterHit(C,att,def,sh,r,alive){ const da=abOf(def), aa=abOf(att), L=[];
  if(r.ab){ const mx=C.mx(def), hp=C.hp(def);
    if([10,11,87,297].includes(r.ab)){ const g=Math.min(mx-hp,Math.floor(mx/4)); if(g>0){ C.set(def,hp+g); C.beat(def,-g); } L.push(`${abNm(C,def)} 的${abName(r.ab)}，${g>0?`回复了 ${g} HP`:'没有受到伤害'}`); }
    else if(r.ab===18){ def.ff=1; L.push(`${abNm(C,def)} 的引火，火属性招式的威力提高了`); }
    else if({31:'spa',114:'spa',78:'spe',157:'atk',273:'def'}[r.ab]){ const k={31:'spa',114:'spa',78:'spe',157:'atk',273:'def'}[r.ab]; L.push(`${abName(r.ab)}：`+stgText(C,def,{[k]:r.ab===273?2:1})); }
    else L.push(`${abNm(C,def)} 的${abName(r.ab)}，招式没有效果`); }
  if(r.d>0&&abContact(sh,SPECIAL.has(sh.id))&&C.hp(att)>0){
    if({9:'par',49:'brn',38:'psn'}[da]&&Math.random()<.3){ const t=ailApply(C,att,{9:'par',49:'brn',38:'psn'}[da]); if(!/已经|没有效果/.test(t)) L.push(`${abNm(C,def)} 的${abName(da)}：${t}`); }
    if((da===24||da===160)&&aa!==98){ const x=Math.max(1,Math.floor(C.mx(att)/8)); C.set(att,Math.max(0,C.hp(att)-x)); C.beat(att,x); L.push(`${abNm(C,att)} 被${abName(da)}弄伤了（-${x}）`); } }
  if(r.d>0&&!alive&&aa===153) L.push(`自信过度：`+stgText(C,att,{atk:1}));
  L.forEach(x=>C.log(x)); }
function abEnter(o,mine){ if(!o) return; const b=B||D; if(!b) return; const ab0=abOf(o), on=`${mine?'':'对方的 '}${SP[o.id][0]}`;
  if(ab0===46) return b.log.push(`${on} 的特性：压迫感！对手的招式会多用 1 PP`);
  if(ab0===88){ o.stg=o.stg||{}; const k=Math.random()<.5?'atk':'spa'; o.stg[k]=Math.min(6,(o.stg[k]||0)+1); return b.log.push(`${on} 的特性：下载！${STG_N[k]}提升了`); }
  if(ab0!==22) return; const tg=B?(mine?B.foe:B.me):null; if(!tg||isDgId(tg.id)) return; if(NO_DROP.includes(abOf(tg))) return b.log.push(`${mine?'':'对方的 '}${SP[o.id][0]} 的特性：威吓！但是${mine?'对方的 ':''}${SP[tg.id][0]} 的${abName(abOf(tg))}让攻击没有降低`); tg.stg=tg.stg||{}; if((tg.stg.atk||0)<=-6) return; tg.stg.atk=(tg.stg.atk||0)-1; b.log.push(`${mine?'':'对方的 '}${SP[o.id][0]} 的特性：威吓！${mine?'对方的 ':''}${SP[tg.id][0]} 的攻击降低了`); }
/* 隐藏特性用胶囊前弹窗提醒（Kris 2026-11-03）：用了会变回普通特性 */
function abWarn(m){ const old=document.getElementById('abpop'); if(old) old.remove(); const e=document.createElement('div'); e.id='abpop'; e.className='plpop';
  e.innerHTML=`<div class="plbox" role="dialog" aria-label="特性胶囊提醒"><div class="row" style="gap:10px;align-items:center;margin-bottom:8px">${iImg('abcap',40)}<b>${nameOf(m)} 现在是隐藏特性</b></div><div style="margin-bottom:6px"><b>${abName(abOf(m))}</b><div class="muted">${abDesc(abOf(m))}</div></div><div class="muted" style="margin-bottom:12px">用特性胶囊会随机变回普通特性，隐藏特性就没有了（要再变回来得重新刷：${HID_P}% 起，每用一次 +1%）。确定要用吗？</div><div class="row" style="gap:8px;justify-content:flex-end"><button class="btn alt" data-abx="0">取消</button><button class="btn red" data-abx="1">确定使用</button></div></div>`;
  document.body.appendChild(e); const close=()=>{ e.remove(); document.removeEventListener('keydown',esc); }, esc=ev=>{ if(ev.key==='Escape') close(); }; document.addEventListener('keydown',esc);
  e.onclick=ev=>{ const x=ev.target.closest('[data-abx]'); if(x){ close(); if(x.dataset.abx==='1'){ abCap(m); refresh(); } } else if(ev.target===e) close(); }; }
const abChance=m=>Math.min(100,HID_P+(m.abn||0));   /* 变成隐藏特性的几率：HID_P% 起，每用一次没中就 +1%，中了清零（Kris 2026-11-04），每只宝可梦各自算 */
function abCap(m){ const L=abList(m.id), H=abHid(m.id); if(L.length<2&&!H) return toast(`${SP[m.id][0]} 只有 1 种特性，不能用特性胶囊`); if((S.items.abcap||0)<1) return toast('没有特性胶囊：到商场「药品」买'); const old=abOf(m), cur=abSlot(m);
  const nm=L.map((_,i)=>i).filter(i=>i!==cur); let to; if(cur===2) to=Math.floor(Math.random()*L.length); else if(H&&Math.random()*100<abChance(m)) to=2; else to=nm.length?nm[Math.floor(Math.random()*nm.length)]:cur;
  if(H&&cur!==2) m.abn=to===2?0:(m.abn||0)+1;
  S.items.abcap--; m.ab=to; save(); toast(to===cur?`${nameOf(m)} 的特性没有变化，还是「${abName(old)}」`:`${nameOf(m)} 的特性从「${abName(old)}」变成了「${abName(abOf(m))}」${to===2?'（隐藏特性！）':''}`); }
function abBlock(m){ const L=abList(m.id), H=abHid(m.id), a=abOf(m), cur=abSlot(m), n=S.items.abcap||0, can=L.length>1||H;
  return `<div class="md-sec"><div class="md-h">特性</div><div class="abrow"><div style="min-width:0;flex:1"><b>${abName(a)}</b>${cur===2?' <span class="tag r4">隐藏特性</span>':''}<div class="muted">${abDesc(a)}</div>${cur<2&&L.length>1?`<div class="muted" style="margin-top:2px">另一种：${abName(L[1-cur])}</div>`:''}${H&&cur<2?`<div class="muted" style="margin-top:2px">隐藏特性：${abName(H)}（用胶囊 ${abChance(m)}% 几率变成它，每用一次 +1%）</div>`:''}</div>${can?`<button class="btn alt" data-abcap="${m.uid}" ${n?'':'disabled'}>${iImg('abcap',20)} 用特性胶囊（持有 ${n}）</button>`:'<span class="muted">只有 1 种特性</span>'}</div></div>`; }
function abDex(id){ const p=PAB[id]||[], L=abList(id), h=p[2]&&!L.includes(p[2])?p[2]:0;
  return `<div class="abdex">${L.map((a,i)=>`<div><b>特性${L.length>1?' '+(i+1):''}：${abName(a)}</b><div class="muted">${abDesc(a)}</div></div>`).join('')}${h?`<div><b>隐藏特性：${abName(h)}</b> <span class="tag">${abHid(id)?`特性胶囊 ${HID_P}% 起，每用一次 +1%`:'暂时得不到'}</span><div class="muted">${abDesc(h)}</div></div>`:''}</div>`; }
/* 开战时场上有两只以上带天气特性的宝可梦（Kris 2026-11-18）：只发动第一只的（照出场顺序：对方先、我方后）；之后中途换上场的照常发动 */
/* 强烈天气（始源之海 / 终结之地 / 德尔塔气流）跟着开天气的那只走（Kris 2026-11-29，照原作）：它倒下或换下去，天气就结束；
   所以超古代宝可梦一只倒下、下一只出场时，会换成下一只的天气（盖欧卡 → 固拉多 → 烈空坐） */
const WX_STRONG=['hrain','hsun','wind'];
function wxStrongGone(b){ if(!b||!WX_STRONG.includes(b.wx)||!b.wxBy) return false; const hp=o=>B?(o===B.me?B.mh:o===B.foe?B.fh:0):((D.party.find(p=>p.me===o)||{}).mh??(D.foes.find(f=>f===o)||{}).fh??0), on=o=>!!o&&infActive(o)&&hp(o)>0;
  if(on(b.wxBy)) return false;
  /* 开天气的那只离场了，但场上还有同样特性的（双方都是烈空坐）：天气留着，改跟着那一只（Kris 2026-12-04，照原作） */
  const act=B?[B.me,B.foe]:[...dAlive('m').map(([pi])=>D.party[pi].me),...dAlive('f').map(([fi])=>D.foes[fi])], nx=act.find(c=>c!==b.wxBy&&on(c)&&abOf(c)===WXID[b.wx]);
  if(nx){ b.wxBy=nx; return false; } return true; }
function wxEnter(id,mine,o){ abEnter(o,mine); const w=WXAB[id], b=B||D; if(b&&wxStrongGone(b)&&!(w&&WX_STRONG.includes(w))){ b.log.push(WXOFF[b.wx]||'天气恢复了正常'); b.wx=null; b.wxBy=null; }
  if(!w||!b||b.wx===w) return; if(b.__wxStart&&b.__wxPk) return; if(o&&abOf(o)!==WXID[w]) return; if(WX_STRONG.includes(b.wx)&&!WX_STRONG.includes(w)&&!wxStrongGone(b)) return; b.wx=w; b.wxT=0; b.wxBy=o||null; if(b.__wxStart) b.__wxPk=1; b.log.push(`${mine?'':'对方的 '}${SP[id][0]} 的特性：${WXN[w][1]}！${WXN[w][2]}`); }
const wxMult=type=>{ const w=(B||D||{}).wx; if(w==='hrain') return type==='水'?1.5:type==='火'?0:1; if(w==='hsun') return type==='火'?1.5:type==='水'?0:1; if(w==='rain') return type==='水'?1.5:type==='火'?.5:1; if(w==='sun') return type==='火'?1.5:type==='水'?.5:1; return 1; };
const hasTyBase=(o,t)=>o.tyO?(o.tyO.includes(t)||o.tyAdd===t):(SP[o.id][2]===t||SP[o.id][8]===t||o.tyAdd===t);
/* 太晶化后属性只剩太晶属性（星晶太晶保持原本属性）：飞行系太晶成水就会落地、毒系太晶成别的就不能收毒菱……照原作（Kris 2026-12-09）。本系加成另外照原本属性算 */
const hasTy=(o,t)=>o&&o.tera&&o.tera!=='星晶'?o.tera===t:hasTyBase(o,t);
/* 招式开的天气（大晴天、求雨、沙暴、冰雹……）持续 5 回合（Kris 2026-10-29）；特性开的天气不限回合 */
const WXOFF={sun:'阳光恢复了正常',rain:'雨停了',sand:'沙暴停止了',hail:'冰雹停止了',wind:'乱流消失了',hrain:'强烈的大雨停了',hsun:'强烈的大日照消失了'};
function wxTick(b){ if(!b||!b.wx||!(b.wxT>0)) return; b.wxT--; if(b.wxT===0){ b.log.push(WXOFF[b.wx]||'天气恢复了正常'); b.wx=null; } }
function wxEnd(){ const b=B, w=b.wx; if(w!=='sand'&&w!=='hail') return; const imm=w==='sand'?['岩石','地面','钢']:['冰'], pn=WXN[w][0];
  const me=b.me, fo=b.foe; const hurt=o=>{ if(isDgId(o.id)) return false; const a=abOf(o); if(a===98||a===142||(o.held==='hd_goggles'&&a!==103)||(w==='sand'&&[8,146,159].includes(a))||(w==='hail'&&[81,115,202].includes(a))) return false; return o.tera?!imm.includes(o.tera):!imm.some(t=>hasTy(o,t)); };
  if(b.mh>0&&hurt(me)){ const d=Math.max(1,Math.floor(b.mx/16)); b.mh=Math.max(0,b.mh-d); b.log.push(`${pn}伤害了 ${SP[me.id][0]}（-${d}）`); }
  if(b.fh>0&&hurt(fo)){ const d=Math.max(1,Math.floor(b.fx/16)); b.fh=Math.max(0,b.fh-d); b.log.push(`${pn}伤害了对方的 ${SP[fo.id][0]}（-${d}）`); } }
function wxBlock(m){ const w=WXAB[m.id]; return w?`<div class="row"><b>天气特性：</b><span class="tag r3">${WXN[w][1]}</span><span class="muted">出场时开启${WXN[w][0]}。${WXN[w][2]}。</span></div>`:(MEGA[m.id]||[]).some(f=>WXAB[f])?`<div class="row"><b>天气特性：</b><span class="muted">Mega 进化后 ${(MEGA[m.id]||[]).filter(f=>WXAB[f]).map(f=>SP[f][0]+'：'+WXN[WXAB[f]][1]).join('、')}。</span></div>`:''; }
function startBattle(cfg){
  fixTeam(); monOpen=false; dexOpen=false;
  const avail=m=>m&&!isBusy(m)&&!isFnt(m)&&(!cfg.only||cfg.only(m))&&!(cfg.carry&&cfg.carry[m.uid]===0);   /* 连战：上一场倒下的不能再上 */
  if(!cfg.partyMons&&!S.team.map(mon).filter(avail).length){ const fn=S.team.map(mon).filter(m=>m&&!isBusy(m)&&isFnt(m)); return toast(fn.length?'队伍里能上场的宝可梦都倒下了，先到「培养 → 宝可梦中心」治疗':'队伍里的宝可梦都在探索中，先召回再来'); }
  if(cfg.cnt) cnt()[cfg.cnt]=(cnt()[cfg.cnt]||0)+1;
  const party=cfg.partyMons?cfg.partyMons.map(real=>{ gOf(real); const me={...real}; delete me.tera; const mvs=getMoves(real).slice(), mx=maxhp(me); return {real,me,mh:mx,mx,mvs,pp:mvs.map(i=>ppMax(real,i))}; }):S.team.map(mon).filter(avail).map(real=>{   /* 真人对战（cfg.partyMons）：用指定的那几只（复制品），全部回满（Kris 2026-12-04） */ gOf(real); const me={...real}; delete me.tera; const mvs=getMoves(real).slice(); return {real,me,mh:cfg.carry&&cfg.carry[real.uid]!=null?Math.min(maxhp(me),cfg.carry[real.uid]):Math.max(1,Math.round(maxhp(me)*monHpR(real))),mx:maxhp(me),mvs,pp:mvs.map(i=>ppLeft(real,i))}; });   /* HP / PP 接着上次（宝可梦的状态不再每场重置） */   /* 连战：HP 接着上一场 */
  const foes=(cfg.foes||[cfg.foe]).map(f=>({...f,g:f.g||gRoll(f.id),fx:Math.round(maxhp(f)*(f.hpm||1)),fh:Math.round(maxhp(f)*(f.hpm||1)),fmv:f.mv?f.mv.filter(x=>MV[x]).slice(0,4):initMoves(f.id,f.lv)})); foes.forEach(f=>{ S.seen=S.seen||{}; S.seen[f.id]=1; });   /* 对手可以指定招式（f.mv，Kris 2026-11-28：闪焰队照原作） */
  B={cfg,party,cur:0,foes,fcur:0,log:[cfg.intro||`${cfg.title} 出现了！`],over:null,used:{},gu:{},dyn:0,zOn:false,turns:0,ball:'ball',menu:'main',part:new Set([party[0].real.uid]),xp:0,pick:false};
  loadActive(); if(cfg.fld) lgFldApply(B,cfg.fld); if(cfg.fldAll) B.lgFldOn=1; if(cfg.wx&&WXN[cfg.wx]){ B.wx=cfg.wx; B.log.push(`对方的 ${SP[B.foe.id][0]} 的特性：${WXN[cfg.wx][1]}！${WXN[cfg.wx][2]}`); }   /* 道馆重赛：开场天气 */
  /* 野外对战的随机天气（Kris 2026-11-02）：每场有 WILD_WX_P 的几率出现天气，出现时按战斗背景（野外区域）抽；月见山 / 山洞没有天气。沙暴 / 冰雹每回合会伤害非免疫的宝可梦，双方一样。只管有野外怪物的战斗（特效测试、变身测试没有 wid，不算） */
  if(cfg.kind==='wild'&&cfg.wid&&!cfg.wx&&Math.random()<WILD_WX_P){ const L=WILD_WX[battleBg(B)]||[]; if(L.length){ const w=L[Math.floor(Math.random()*L.length)]; if(WXN[w]){ B.wx=w; B.log.push(`野外的天气：${WXN[w][0]}。${WXN[w][2]}`); } } }
  B.__wxStart=1; const __ab0=B.log.length; wxEnter(B.foe.id,false,B.foe); const __abL=[]; { const isWxLine=t=>/天气|下起|大雨|阳光|日照|沙暴|冰雹|下雪|场地|乱流|雾|风/.test(t); for(let j=B.log.length-1;j>=__ab0;j--){ const t=B.log[j]; if(/^对方的 .+ 的特性：/.test(t)&&!isWxLine(t)){ __abL.unshift(t); B.log.splice(j,1); } } }   /* 开场顺序（Kris 2026-11-30）：出现 → 场地 / 天气 → 就决定是你了 → 对方的特性（压迫感这类） */
  if(cfg.live) B.log.push(`对方派出了 ${SP[B.foe.id][0]}！`); else if(foes.length>1) B.log.push(cfg.evo?`伙伴是 ${SP[B.foe.id][0]}！被打倒会进化，进化 ${foes.length-1} 次之后再打倒才算赢。`:`对方带了 ${foes.length} 只${cfg.unit||'宝可梦'}，第一只是 ${SP[B.foe.id][0]}。`); B.log.push(`就决定是你了！${SP[B.me.id][0]}！`); B.log.push(...__abL); wxEnter(B.me.id,true,B.me); B.__wxStart=0;   /* 我方派出也有字（Kris 2026-11-19） */
  $('#modal').hidden=false; bRender();
}

});
