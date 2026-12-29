/* 我的宝可梦牧场 · NPC、道馆、四天王、传奇训练家
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('14-gym#1',function(){
function bindTrTabs(fn){ document.querySelectorAll('[data-trr]').forEach(b=>b.onclick=()=>{ const [k,i]=b.dataset.trr.split(':'); trTab[k]=+i; fn(); }); }
function tmFor(g){ const ks=Object.keys(TMS).map(Number); let n=ks.find(k=>MV[TMS[k]][0]===g.tm_zh); if(!n){ const c=ks.filter(k=>MV[TMS[k]][1]===g.type_zh); const p=c.length?c:ks; n=p[Math.floor(Math.random()*p.length)]; } return n; }
const bImg=(ri,gi,sz)=>BADGEIMG[ri+'-'+gi]?`<img src="data:image/png;base64,${BADGEIMG[ri+'-'+gi]}" alt="" style="width:${sz}px;height:${sz}px;vertical-align:middle;object-fit:contain"> `:'';
function badgeIcon(g,on,ri,gi){ if(BADGEIMG[ri+'-'+gi]) return `<span class="bdg ${on?'on':''}" title="${g.badge_zh||''}${on?'':'（未获得）'}"><img src="data:image/png;base64,${BADGEIMG[ri+'-'+gi]}" alt="${g.badge_zh||''}"></span>`; return `<span class="badge ${on?'on':''}" style="--c:${TYC[g.type_zh]||'#888'}" title="${g.badge_zh||''}">${on?(g.badge_zh||'徽').slice(0,2):'？'}</span>`; }
const GMN={mega:'Mega 进化',dyn:'极巨化',tera:'太晶化',z:'Z 招式'};
const GMR={5:'mega',6:'z',7:'dyn',8:'tera'};   /* 卡洛斯 Mega、阿罗拉 Z、伽勒尔 极巨化、帕底亚 太晶化；丰缘只有冠军大吾会 Mega */
const GM_LEGEND={Red:'mega','Steven Stone':'mega',Blue:'mega',Cynthia:'mega',Diantha:'mega',Alain:'mega',Leon:'dyn',Iris:'dyn',Lance:'mega',Geeta:'tera',Nemona:'tera',Ash:'z'};
/* 训练家 Lv50 以后，对战 NPC 和 2v2 对手也会用特殊形态（Kris 2026-10-27）：每个对手 60% 的概率带一个，整场只用一次，给队伍里等级最高的那只（有 Mega 形态的偏向 Mega，其余极巨化或太晶化），和馆主一样在第一次出招时发动 */
const NPC_GM_LV=50;
function npcGm(team){ if((S.tl||1)<NPC_GM_LV||!team||!team.length||Math.random()>=.6) return null; let ix=0; team.forEach((f,i)=>{ if(f.lv>=team[ix].lv) ix=i; }); const f=team[ix], pool=[...(MEGA[f.id]?['mega','mega']:[]),...(NODYN.has(f.id)?[]:['dyn']),'tera'], k=pool[Math.floor(Math.random()*pool.length)]; return {ix,gm:{k,t:k==='tera'?TYPES[Math.floor(Math.random()*TYPES.length)]:null}}; }
function startTrainer(tag,title,team,reward,onWin,onLose,gk,gtype,extra){ const foes=team.map(([id,lv])=>({id,lv}));
  if(gk){ let idx=-1; for(let i=foes.length-1;i>=0;i--){ if((gk!=='mega'||MEGA[foes[i].id])&&(gk!=='dyn'||!NODYN.has(foes[i].id))){ idx=i; break; } } if(idx>=0) foes[idx].gm={k:gk,t:gk==='tera'&&gtype&&CHART[gtype]?gtype:null}; } startBattle({kind:'npc',tag,foe:foes[0],foes,reward,title,onWin,onLose,...(extra||{}),av:(extra&&extra.av)||window.__trAvNext||null}); window.__trAvNext=null; }   /* av：训练家的人物图，打赢后上场（Kris 2026-11-18） */

/* ---------- 挑战卡片（Kris 2026-12-18）：道馆、四天王、冠军、传奇训练家、讨伐战共用一套卡片，按等级换颜色（道馆绿、四天王蓝紫、冠军金、传奇训练家红、讨伐战跟组织颜色）
   左：大立绘 + 编号；中：名字、标签、说明、解锁条件、阵容（每只独立一格，名字 + 等级）；右：徽章 / 奖励 + 按钮；右上角状态 ---------- */
const CH_ST={done:['已通关','ok'],beat:['已击败','ok'],open:['可挑战','go'],next:['下一个挑战','go'],cur:['当前挑战','go'],wait:['等待挑战','wt'],lock:['未解锁','lk'],champ:['已是冠军','ok'],off:['今天没出现','lk']};
const chMon=(id,lv,extra)=>`<span class="chm" title="${SP[id][0]} Lv${lv}"><img src="${SPR[id]}" alt="" loading="lazy">${extra||''}<b>${SP[id][0]}</b><small>Lv ${lv}</small></span>`;
const chMons=t=>t.map(([id,lv,x])=>chMon(id,lv,x)).join('');
const chTy=t=>t?`<span class="chty" style="--tc:${TYC[t]||'#999'}">${t}系</span>`:'';
function chCard(o){ const st=CH_ST[o.st]||CH_ST.open;
  return `<div class="chc chc-${o.tier||'gym'} st-${o.st}${o.cls?' '+o.cls:''}"${o.ac?` style="--ac:${o.ac}"`:''}${o.id?` id="${o.id}"`:''}>
    <span class="chst ${st[1]}">${o.stTxt||st[0]}</span>
    <div class="chav"><span class="chk">${o.k||''}</span><div class="chimg">${o.av||''}</div>${o.k2?`<small class="chk2">${o.k2}</small>`:''}</div>
    <div class="chm0"><div class="chh"><b>${o.name}</b>${o.en?`<span class="chen">${o.en}</span>`:''}${o.tags||''}</div>${o.sub?`<div class="chsub">${o.sub}</div>`:''}${o.cond||''}
      ${o.team?`<div class="chtmh"><span>${o.teamH||'阵容'}</span>${o.teamN?`<small>${o.teamN}</small>`:''}</div><div class="chtm">${o.team}</div>`:''}</div>
    <div class="chr">${o.side||''}<div class="chbtn">${o.btn||''}</div></div></div>`; }
/* 解锁条件逐条：[[文字, 完成?, 进度]] */
const chCond=L=>`<ul class="chcond">${L.map(([t,ok,pg])=>`<li class="${ok?'ok':'no'}"><i aria-hidden="true">${ok?'✓':'✗'}</i>${t}${pg?`<small>${pg}</small>`:''}</li>`).join('')}</ul>`;
/* 连战路线：[{k:'第一战', av, name, sub, mons:[[id,lv]], boss}] */
const chRoute=L=>`<div class="chroute">${L.map((s,i)=>`${i?'<span class="charr" aria-hidden="true">›</span>':''}<div class="chstep${s.boss?' boss':''}"><span class="chsk">${s.k}</span><div class="chsav">${s.av}</div><b>${s.name}</b><small>${s.sub||''}</small><div class="chsm">${s.mons.map(([id,lv])=>`<span title="${SP[id][0]} Lv${lv}"><img src="${SPR[id]}" alt=""><small>Lv${lv}</small></span>`).join('')}</div></div>`).join('')}</div>`;
const chRules=L=>`<div class="chrules"><b>挑战规则</b><ul>${L.map(t=>`<li>${t}</li>`).join('')}</ul></div>`;

/* gyms */
/* 道馆重赛（Kris 2026-11-25）：不再单独一张「道馆重赛」卡片；集齐这个地区全部徽章后，「道馆」标题旁边出现「重赛」按钮，
   点了以后每位馆主那一行的「挑战」换成 普通 / 困难 / 地狱 三个难度（再点一次回到普通挑战） */
let gymRM=false;
/* 重赛模式下每位馆主显示「现在的难度」：已开放里还没通关的那个；全部通关就显示地狱 */
const gymCurDk=(ri,gi)=>GRK.find(dk=>grOK(ri,gi,dk)&&!(grGet(ri+'-'+gi)[dk]||{}).c)||GRK[GRK.length-1];
function rGym(){
  const ri=trTab.gym, R=TR.regions[ri], got=R.gyms.filter((g,i)=>S.badges[ri+'-'+i]).length, best=myBest(), reOK=DEVALL()||got===R.gyms.length, RM=gymRM&&reOK;
  const nextI=R.gyms.findIndex((g,i)=>!S.badges[ri+'-'+i]&&!gymSeqLock(ri,i)&&!gate(g.team,ri));
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh trh4"><div class="xart" style="background-image:url(${XART.gym})"></div><h2 class="xt" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">道馆${reOK?`<button class="btn ${RM?'':'alt'}" id="gymrm" aria-pressed="${RM}" style="font-size:14px;padding:4px 14px">${RM?'重赛中 · 返回':'重赛'}</button>`:''}</h2><div class="muted">${RM?`道馆重赛：普通 → 困难 → 地狱，通关前一个难度才开放下一个。`:`每个地区 ${R.gyms.length} 座道馆，按顺序挑战。`}</div>${trTabs('gym')}
  <div class="muted">${R.region_zh}（${R.games}）· 已获得徽章 ${got}/${R.gyms.length}${regOpen(ri)?'':` · <b style="color:var(--red)">未开放：要先成为${TR.regions[ri-1].region_zh}冠军</b>`}</div><div class="row" style="margin-top:6px">${R.gyms.map((g,i)=>badgeIcon(g,S.badges[ri+'-'+i],ri,i)).join('')}</div></div>
  <div class="chlist">${R.gyms.map((g,i)=>{ const done=!!S.badges[ri+'-'+i], ace=g.team[g.team.length-1][0], seq=gymSeqLock(ri,i), gt=gate(g.team,ri), dbl=g.en.includes('&'), no=String(i+1).padStart(2,'0');
    const first={coins:500+200*i,stars:20+10*i}, again=rpR({coins:80+30*i,stars:3});
    const tags=chTy(g.type_zh)+(dbl?'<span class="tag r3" title="双打：场上两边各 2 只，队伍至少要 2 只">双打</span>':'');
    const badge=`<div class="chbadge${done?' on':''}">${bImg(ri,i,46)||badgeIcon(g,done,ri,i)}<b>${g.badge_zh||'徽章'}</b><small>${done?'已获得':'未获得'}</small></div>`;
    if(RM){ const dk=gymCurDk(ri,i), P=grPlan(ri,i,dk), D0=GRD[dk], st=grGet(ri+'-'+i);
      return chCard({tier:'gym',st:GRK.some(k=>(st[k]||{}).c)?'done':'open',stTxt:`重赛 · ${D0.nm}`,k:`GYM · ${no}`,k2:`第 ${i+1} 道馆`,av:trAv(g,ace),name:g.zh,en:g.en,tags,sub:`${g.city_zh} · 重赛天气：<b>${WXN[P.wx][0]}</b>（${WXN[P.wx][1]}） · 现在的难度：<b>${D0.nm}</b> Lv${D0.lv}`,
        team:chMons(P.lead.map(id=>[id,D0.lv])),teamH:'馆主阵容（重赛）',side:badge,btn:`<div class="row grbtns">${GRK.map(k=>grBtns(grOK(ri,i,k),st[k]||{},k,`pv:${ri}:${i}:${k}`,'Lv'+GRD[k].lv)).join('')}</div>`}); }
    const lock=!!(seq||gt), stt=done?'done':lock?'lock':i===nextI?'next':'open';
    const cond=done?'':chCond([...(regOpen(ri)?[]:[[`先成为${TR.regions[ri-1].region_zh}冠军`,false,'']]),...(i>0?[[`打赢第 ${i} 道馆（${R.gyms[i-1].zh}）`,!seq,'']]:[]),[`训练家 Lv${reqLv(g.team)}`,DEVALL()||S.tl>=reqLv(g.team),`现在 Lv${S.tl||1}`],[`队伍平均 Lv${needTeam(g.team)}`,DEVALL()||teamAvgLv()>=needTeam(g.team),`现在 Lv${teamAvgLv()}`]]);
    return chCard({tier:'gym',st:stt,k:`GYM · ${no}`,k2:`第 ${i+1} 道馆`,av:trAv(g,ace),name:g.zh,en:g.en,tags,sub:`${g.city_zh} · 道馆馆主 · 平均 Lv${avgLv(g.team)} · ${g.type_zh}系专精`,cond,
      team:chMons(g.team),teamH:'馆主阵容',teamN:`${g.team.length} 只${dbl?'':` · 另有 ${gymStaff(ri,i).length} 位馆员`}`,
      side:badge+`<div class="chrw"><b>${done?'再次挑战':'首次奖励'}</b><span>${done?rtext(again):`徽章${g.tm_zh?` · TM「${g.tm_zh}」`:''} · ${rtext(first)}`}</span>${done?'<small>首次奖励已领取</small>':''}</div>`,
      btn:`<button class="btn red" data-gfight="${i}" ${lock?'disabled':''} title="${seq?`要先打赢第 ${i} 道馆`:gt}">${lock?(seq?'未解锁':!regOpen(ri)?'地区未开放':'等级不够'):(done?'再次挑战':'挑战')}</button>`}); }).join('')}</div></section>`;
  bindTrTabs(rGym); { const t=$('#gymrm'); if(t) t.onclick=()=>{ gymRM=!gymRM; rGym(); }; }
  document.querySelectorAll('[data-gfight]').forEach(b=>b.onclick=()=>fightGym(ri,+b.dataset.gfight));
}
/* 道馆按顺序解锁（Kris 2026-12-18）：前一座还没打赢就不能第一次挑战这一座；打赢过的随时可以再挑战；开发者模式不锁 */
const gymSeqLock=(ri,gi)=>!DEVALL()&&gi>0&&!S.badges[ri+'-'+gi]&&!S.badges[ri+'-'+(gi-1)];
function fightGym(ri,gi,go){ const R=TR.regions[ri], g=R.gyms[gi], key=ri+'-'+gi, first=!S.badges[key]; { const gt=gate(g.team,ri); if(gt) return toast(gt); } if(gymSeqLock(ri,gi)) return toast(`要先打赢第 ${gi} 道馆（${R.gyms[gi-1].zh}）`);
  const rw=first?{coins:500+200*gi,stars:20+10*gi}:rpR({coins:80+30*gi,stars:3});
  const onw=()=>{ if(!first) return ''; S.badges[key]=1; const n=tmFor(g); S.tm[n]=1; return `获得 ${g.badge_zh||'徽章'}！还得到了 TM${String(n).padStart(2,'0')} ${MV[TMS[n]][0]}；`+tgain(60+gi*10); };
  if(g.en.includes('&')){ startDouble(`${R.region_zh}道馆 · ${g.zh}（双打）`,g.team.map(([id,lv])=>({id,lv})),rw,undefined,onw,undefined,undefined,{gk:GMR[ri],gt:g.type_zh,av:trAv(g,g.team[g.team.length-1][0]),vs:1}); return; }
  if(!go) return gymPreview(ri,gi,rw,first);   /* 点「挑战」先看全部资讯，再开始（Kris 2026-11-04） */
  const st=gymStaff(ri,gi), avg=avgLv(g.team);   /* 先连战 2 位馆员，再挑战馆主；中间 HP 不回复（Kris 2026-11-04） */
  const fights=[...st.map(o=>({name:o.cls,team:o.foes.map(x=>x.id),foes:o.foes,lv:o.lv,tag:'道馆馆员',av:grNpc(o.cls,80)})),{name:'馆主 '+g.zh,team:g.team.map(x=>x[0]),foes:g.team.map(([id,lv])=>({id,lv})),lv:avg,gk:GMR[ri],tt:g.type_zh,av:trAv(g,g.team[g.team.length-1][0])}];
  chnStart({tag:'道馆挑战',label:`${R.region_zh}道馆 · ${g.zh}`,fights,finish:b=>{ give(rw); const t=onw(); save(); return `打败了馆主 ${g.zh}！获得 ${rtext(rw)}`+(t?'；'+t:''); }}); }
function gymPreview(ri,gi,rw,first){ const R=TR.regions[ri], g=R.gyms[gi], st=gymStaff(ri,gi), ace=g.team[g.team.length-1][0], gk=GMR[ri], n=tmFor(g); B=null; D=null;
  const KN=['第一战','第二战','第三战','第四战'];
  const steps=[...st.map((o,k)=>({k:KN[k],av:grNpc(o.cls,72),name:'馆员 · '+o.cls,sub:`${o.foes.length} 只 · Lv${o.lv}`,mons:o.foes.map(f=>[f.id,f.lv])})),{k:'最终战',boss:1,av:trAv(g,ace),name:'馆主 '+g.zh,sub:`${g.team.length} 只 · 平均 Lv${avgLv(g.team)}`,mons:g.team}];
  $('#battle').innerHTML=`<div class="grpv chpv chpv-gym"><div class="chpvh"><div><small class="chk">GYM · ${String(gi+1).padStart(2,'0')} · ${R.region_zh}</small><h2>${R.region_zh}道馆 · ${g.zh} ${chTy(g.type_zh)}</h2><div class="muted">${g.city_zh} · 第 ${gi+1} 道馆 · 挑战路线：${steps.length} 连战</div></div><button class="btn alt" id="gpvx">关闭</button></div>
    ${chRoute(steps)}
    <div class="chpvg">${chRules([`依次击败 ${st.length} 位馆员，最后挑战馆主`,'连续战斗期间 HP 不会自动恢复','倒下的宝可梦不能再上场；中间可以调整出场顺序',gk?`馆主的王牌会${GKN(gk,g.type_zh)}`:'',first?'胜利后获得徽章和首次奖励':'已经通关过：胜利后给少量金币和星尘'].filter(Boolean))}
      <div class="chrwbox"><b>奖励</b>${first?`<div class="chrwl">${bImg(ri,gi,26)}<span>${g.badge_zh||'徽章'}</span></div><div class="chrwl">${iImg('tm_'+MV[TMS[n]][1],22)}<span>TM${String(n).padStart(2,'0')}「${MV[TMS[n]][0]}」</span></div>`:'<div class="muted">首次奖励已领取</div>'}<div class="chrwl">${coinIcon(18)}<span>${rtext(rw)}</span></div><div class="muted">打赢馆员：训练家经验</div></div></div>
    ${chTeamEd(false)}
    <div class="chgo"><button class="btn big" id="gpvgo" data-chgo="开始挑战" ${chTeOK(false).usable?'':'disabled'}>开始挑战</button></div></div>`;
  $('#modal').hidden=false;
  $('#gpvx').onclick=()=>{ $('#modal').hidden=true; render(); };
  $('#gpvgo').onclick=()=>{ $('#modal').hidden=true; chTeSel=null; window.__tpOnce=1; fightGym(ri,gi,true); window.__tpOnce=0; }; }
/* 道馆馆员：每个道馆固定 2 位（同一个道馆每次阵容一样），用道馆属性、当地（这个地区）的宝可梦、这个等级野外会出现的形态；等级是馆主队伍平均等级的 85%，前面的道馆 2 只，后面的 3 只 */
const GS_NO=new Set([793,794,795,796,797,798,799,803,804,805,806,984,985,986,987,988,989,990,991,992,993,994,995,1005,1006,1009,1010,1020,1021,1022,1023]);   /* 究极异兽、悖谬宝可梦不当馆员的宝可梦 */
const REGNAT=[[1,151],[152,251],[252,386],[387,493],[494,649],[650,721],[722,809],[810,898],[906,1025]];   /* 各地区的宝可梦（全国图鉴编号）：关都、城都、丰缘、神奥、合众、卡洛斯、阿罗拉、伽勒尔、帕底亚 */
function gymStaff(ri,gi){ const g=TR.regions[ri].gyms[gi], t=g.type_zh, rnd=grRng(grHash('gs'+ri+'-'+gi)), lv=Math.max(5,Math.round(avgLv(g.team)*.85)), n=gi<4?2:3;
  /* 馆员用当地的宝可梦（Kris 2026-11-19）：关都馆员用关都（第一世代）的、城都用第二世代……；当地不够才放宽到以前的世代，再不够才用全部 */
  const [lo,hi]=REGNAT[ri]||[1,1025], typ=id=>id<=1025&&!GS_NO.has(id)&&(SP[id][2]===t||SP[id][8]===t)&&!SP[id][10], lvOK=id=>{ const r=wildLvRange(id); return lv>=r[0]&&lv<=r[1]; }, all=Object.keys(SP).map(Number).filter(typ);
  const loc=id=>id>=lo&&id<=hi; let pool=all.filter(id=>loc(id)&&lvOK(id));
  if(pool.length<3) pool=all.filter(id=>loc(id)&&minLv(id)<=lv+8);   /* 当地不够：等级放宽一点（例如关都电系 Lv18 也能有皮卡丘） */
  if(pool.length<2) pool=all.filter(id=>loc(id)&&minLv(id)<=lv+20);
  if(pool.length<2) pool=all.filter(id=>id<=hi&&minLv(id)<=lv);
  if(pool.length<2) pool=all.filter(id=>minLv(id)<=lv);
  const used=new Set(g.team.map(x=>x[0])), pick=()=>{ for(let k=0;k<60;k++){ const id=pool[Math.floor(rnd()*pool.length)]; if(id&&!used.has(id)){ used.add(id); return id; } } return pool[Math.floor(rnd()*pool.length)]||g.team[0][0]; };
  return [0,1].map(k=>{ const cls=k===0&&GNPC[t]?GNPC[t]:GNPC2[(grHash(g.en)+k)%GNPC2.length]; return {cls,lv,foes:Array.from({length:n},(_,j)=>({id:pick(),lv:Math.max(5,lv-1+j)}))}; }); }

/* ---------- 道馆重赛 / 四天王重赛（Kris 2026-10-29）
   道馆：集齐地区全部徽章后，道馆页标题旁的「重赛」按钮打开（Kris 2026-11-25）。普通（全员 Lv60，馆员 2 位 × 3 只）、困难（Lv80，2 位 × 4 只）、地狱（Lv100，3 位 × 5 只）；先连战馆员再打馆主。
   四天王：成为该地区冠军后开放。四天王 普通 Lv75 / 困难 Lv85 / 地狱 Lv100，冠军 Lv80 / Lv90 / Lv100；连续打四天王和冠军。
   都是：中间 HP 不回复；每位都带 6 只，王牌会 Mega / 太晶 / 极巨化，会用回复道具；每场开场有天气特性；通关前一个难度才开放下一个。
   星级评价：① 打完还剩 3 只以上没倒下 ② 最后一击用效果拔群的招式 ③ 队伍里有 3 只以上克制对手属性的宝可梦（道馆看道馆属性，四天王看冠军王牌的属性）。不给徽章加成（Kris：要更难些） ---------- */
const GRD={n:{nm:'普通',lv:60,staff:2,sn:3,first:{coins:1500,stars:60},daily:{coins:300,stars:5},star:10,items:['m_hyper','m_hyper']},
  h:{nm:'困难',lv:80,staff:2,sn:4,first:{coins:3000,stars:120},daily:{coins:600,stars:10},star:20,items:['m_hyper','m_hyper','m_max']},
  x:{nm:'地狱',lv:100,staff:3,sn:5,first:{coins:6000,stars:240},daily:{coins:1200,stars:15},star:40,items:['m_max','m_max','m_full','m_full']}};
const E4D={n:{lv:75,ch:80,first:{coins:4000,stars:160},daily:{coins:800,stars:8},star:20},h:{lv:85,ch:90,first:{coins:8000,stars:320},daily:{coins:1600,stars:15},star:40},x:{lv:100,ch:100,first:{coins:15000,stars:600},daily:{coins:3000,stars:25},star:80}};
const GRK=['n','h','x'];
const GWX={火:'sun',草:'sun',虫:'sun',一般:'sun',妖精:'sun',水:'rain',电:'rain',毒:'rain',幽灵:'rain',恶:'rain',岩石:'sand',地面:'sand',钢:'sand',格斗:'sand',冰:'hail',飞行:'wind',龙:'wind',超能力:'wind'};   /* 每个属性的开场天气 */
const GNPC={格斗:'空手道家',超能力:'超能力者',龙:'龙之使者',虫:'虫捕少年',水:'钓鱼老手',草:'野餐女孩',地面:'冒险家',岩石:'冒险家',钢:'科学家',电:'科学家',毒:'科学家',冰:'露营者',火:'露营者',幽灵:'绅士',恶:'短裤小子',妖精:'野餐女孩',飞行:'路人训练家',一般:'短裤小子'};
const GNPC2=['路人训练家','短裤小子','露营者','野餐女孩','绅士','冒险家'];
const grGet=k=>(S.gymR||{})[k]||{}, e4Get=ri=>(S.e4R||{})[ri]||{};
const grHash=s=>{ let h=2166136261; for(const ch of s){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619); } return h>>>0; };
const grRng=seed=>{ let a=seed>>>0; return ()=>{ a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; };   /* 固定种子：同一个对手同一个难度，每次阵容都一样 */
const grFinal=id=>{ let k=0; while(EVO[id]&&EVO[id].length&&k<4){ const to=EVO[id][0].to; if(!SP[to]) break; id=to; k++; } return id; };
const GRPOOL={};
const grPool=t=>{ if(GRPOOL[t]) return GRPOOL[t]; const base=Object.keys(SP).map(Number).filter(id=>id<=1025&&(SP[id][2]===t||SP[id][8]===t)&&!SP[id][10]&&!(EVO[id]&&EVO[id].length)); let L=base.filter(id=>bstOf(id)>=420); if(L.length<12) L=base; return GRPOOL[t]=L.sort((a,b)=>bstOf(b)-bstOf(a)); };
/* 按原作队伍做一支 6 只的队伍：原作的进化到最终形态，不够的从 pool 里补；王牌放最后 */
function grSix(team,pool,rnd,used){ const top=pool.slice(0,Math.max(12,Math.min(40,pool.length)));
  const pick=n=>{ const out=[]; let guard=0; while(out.length<n&&guard++<300){ const id=top[Math.floor(rnd()*top.length)]; if(used.has(id)) continue; used.add(id); out.push(id); } let i=0; while(out.length<n&&i<pool.length*2){ const id=pool[i++%pool.length]; if(!out.includes(id)&&!used.has(id)){ used.add(id); out.push(id); } } return out; };
  if(!team){ return {pick}; }
  const ace=grFinal(team[team.length-1][0]), orig=[...new Set(team.map(([id])=>grFinal(id)))].filter(i=>i!==ace); used.add(ace); orig.forEach(i=>used.add(i));
  const o5=orig.slice(0,5); return {six:[...pick(5-o5.length),...o5,ace],pick}; }
const grGk=(ace,rnd)=>MEGA[ace]?'mega':(rnd()<.5?'tera':'dyn');
function grPlan(ri,gi,dk){ const g=TR.regions[ri].gyms[gi], D0=GRD[dk], t=g.type_zh, rnd=grRng(grHash(ri+'-'+gi+dk)), used=new Set(), {six,pick}=grSix(g.team,grPool(t),rnd,used);
  const staff=[]; for(let k=0;k<D0.staff;k++){ const cls=k===0&&GNPC[t]?GNPC[t]:GNPC2[(grHash(g.en)+k)%GNPC2.length]; staff.push({cls,team:pick(D0.sn)}); }
  return {g,t,staff,lead:six,lv:D0.lv,wx:GWX[t]||'sun',gk:grGk(six[5],rnd)}; }
function e4Plan(ri,dk){ const R=TR.regions[ri], E=E4D[dk], it=GRD[dk].items, out=[];
  (R.elite4||[]).forEach((o,i)=>{ const t=o.type_zh||SP[o.team[o.team.length-1][0]][2], rnd=grRng(grHash('e4'+ri+'-'+i+dk)), {six}=grSix(o.team,grPool(t),rnd,new Set()); out.push({o,t,team:six,lv:E.lv,wx:GWX[t]||'sun',gk:grGk(six[5],rnd),items:it,name:`四天王 ${o.zh}`}); });
  const c=R.champion, rnd=grRng(grHash('ch'+ri+dk)), ts=[...new Set(c.team.flatMap(([id])=>[SP[grFinal(id)][2],SP[grFinal(id)][8]]).filter(Boolean))], pool=[...new Set(ts.flatMap(grPool))].filter(id=>bstOf(id)>=480).sort((a,b)=>bstOf(b)-bstOf(a)), {six}=grSix(c.team,pool.length>=12?pool:[...new Set(ts.flatMap(grPool))],rnd,new Set()), at=SP[six[5]][2];
  out.push({o:c,t:at,team:six,lv:E.ch,wx:GWX[at]||'sun',gk:grGk(six[5],rnd),items:it,name:`冠军 ${c.zh}`,champ:1});
  return out; }
const grOK=(ri,gi,dk)=>{ if(DEVALL()) return true; const key=ri+'-'+gi, i=GRK.indexOf(dk); return !!S.badges[key]&&(i===0||!!(grGet(key)[GRK[i-1]]||{}).c); };
const e4OK=(ri,dk)=>{ if(DEVALL()) return true; const i=GRK.indexOf(dk); return !!S.champ[ri]&&(i===0||!!(e4Get(ri)[GRK[i-1]]||{}).c); };
/* 通用连战：fights=[{name,team,lv,wx,gk,tt,items,av}]，赢一场接下一场，HP 不回复 */
let CHN=null;
function chnStart(o){ CHN={...o,step:0,carry:null}; chnStep(); }
function chnStep(){ const R=CHN; if(!R) return; const f=R.fights[R.step], last=R.step===R.fights.length-1;
  const foes=f.foes?f.foes.map(x=>({...x})):f.team.map(id=>({id,lv:f.lv})); if(/重赛$/.test(R.tag||'')) foes.forEach(x=>{ if(x.ab==null&&abHid(x.id)) x.ab=2; });   /* 重赛的对手有隐藏特性的都用隐藏特性（Kris 2026-11-26） */ if(f.foes&&f.gk){ for(let i=foes.length-1;i>=0;i--){ if((f.gk!=='mega'||MEGA[foes[i].id])&&(f.gk!=='dyn'||!NODYN.has(foes[i].id))){ foes[i].gm={k:f.gk,t:f.gk==='tera'&&f.tt&&CHART[f.tt]?f.tt:null}; break; } } } else if(f.gk) foes[foes.length-1].gm={k:f.gk==='dyn'&&NODYN.has(foes[foes.length-1].id)?'tera':f.gk,t:f.gk==='tera'?f.tt:null};
  startBattle({kind:'npc',tag:f.tag||R.tag,gimNow:!!R.gimNow,av:f.av||null,logo:R.logo||null,title:`${R.label} · ${f.name}（${R.step+1}/${R.fights.length}）`,foe:foes[0],foes,reward:null,carry:R.carry,noPop:R.step>0,wx:f.wx,foeItems:f.items?f.items.slice():null,
    onWin:()=>{ const b=B; R.carry=R.carry||{}; b.party.forEach(p=>{ R.carry[p.real.uid]=Math.max(0,p.mh); }); if(!last){ R.step++; b.cfg.next=chnInter; return `打败了${f.name}！还要再赢 ${R.fights.length-R.step} 场，中间 HP 不会回复`; } CHN=null; return R.finish(b); },
    onLose:()=>{ CHN=null; } }); }
function chnInter(){ const R=CHN; if(!R){ $('#modal').hidden=true; return render(); } const f=R.fights[R.step];
  /* 连战中间可以调整出场顺序（Kris 2026-11-19），但不能换别的宝可梦进来：只在 S.team 里上下移动 */
  const TM=S.team.filter(u=>mon(u)), lead=TM.find(u=>!R.carry||R.carry[u]==null||R.carry[u]>0);
  const party=TM.map((u,i)=>{ const m=mon(u), mx=maxhp(m), h=R.carry&&R.carry[m.uid]!=null?R.carry[m.uid]:mx; return `<div class="grhp grdr ${h?'':'ko'}" data-gri="${i}"><img src="${spfM(m,m.shiny)}" alt="" draggable="false"><div><b>${SP[m.id][0]}</b>${u===lead?' <span class="tag r4" style="white-space:nowrap;font-size:10.5px;padding:0 5px">首发</span>':''}<div class="bar"><i style="width:${Math.round(h/mx*100)}%;background:${h>mx*.5?'var(--leaf)':h>mx*.2?'var(--sun)':'var(--red)'}"></i></div><small class="muted">${h} / ${mx}</small></div><span class="grdh" aria-hidden="true">⠿</span></div>`; }).join('');
  $('#battle').innerHTML=`<div class="grpv"><h2 style="margin:0 0 6px">下一位对手（${R.step+1}/${R.fights.length}）</h2><div class="grst big">${f.av}<div><b>${f.name}</b><div class="muted">${f.team.length} 只 · Lv${f.lv}${f.wx?` · 天气：${WXN[f.wx][0]}`:''}</div>${grMons(f.team,f.lv,40)}</div></div>
    <div class="muted" style="margin:10px 0 4px">你的队伍：按住拖动可以调整出场顺序，不能换别的宝可梦（HP 不会回复，倒下的不能再上场）</div><div class="grparty">${party}</div>
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-gr="go">继续挑战</button><button class="btn alt" data-gr="quit">放弃</button></div></div>`;
  $('#modal').hidden=false; grDrag(); }
/* 连战中间按住拖动调整出场顺序（Kris 2026-11-19，手机、电脑都能拖）：拖到哪一格就插到那里
   2026-12-24 修：浏览器中途收回拖动（在窗口外放开、触控板 / 手势打断、切走分页）时不会有 pointerup，拖着的那张卡就一直浮在画面上。
   现在任何一种结束方式（放开、取消、失去捕获、窗口失焦、按 Esc、画面重画）都会收掉；放开时才按最后指到的格子换位置 */
let GRDRAG=null;
function grDragEnd(drop){ const d=GRDRAG; GRDRAG=null; document.querySelectorAll('.grghost').forEach(g=>g.remove()); document.querySelectorAll('.grdr').forEach(x=>x.classList.remove('grover','grsrc'));
  window.removeEventListener('blur',grDragAbort); document.removeEventListener('keydown',grDragKey); document.removeEventListener('visibilitychange',grDragAbort);
  if(drop&&d&&d.ghost&&d.to!=null&&d.to!==d.from){ const TM=S.team.filter(u=>mon(u)), [m]=TM.splice(d.from,1); TM.splice(d.to,0,m); S.team=TM; save(); chnInter(); } }
function grDragAbort(){ if(GRDRAG) grDragEnd(false); }
function grDragKey(e){ if(e.key==='Escape') grDragAbort(); }
function grDrag(){ grDragEnd(false); const box=document.querySelector('.grparty'); if(!box) return;
  box.querySelectorAll('.grdr').forEach(el=>{ el.onpointerdown=e=>{ if(e.button>0||GRDRAG) return; e.preventDefault(); const r=el.getBoundingClientRect(); GRDRAG={el,id:e.pointerId,from:+el.dataset.gri,dx:e.clientX-r.left,dy:e.clientY-r.top,ghost:null,to:null,x0:e.clientX,y0:e.clientY}; try{ el.setPointerCapture(e.pointerId); }catch(_){}
      window.addEventListener('blur',grDragAbort); document.addEventListener('keydown',grDragKey); document.addEventListener('visibilitychange',grDragAbort); };
    el.onpointermove=e=>{ const d=GRDRAG; if(!d||d.el!==el||e.pointerId!==d.id) return; if(!el.isConnected) return grDragAbort();
      if(!d.ghost){ if(Math.hypot(e.clientX-d.x0,e.clientY-d.y0)<6) return; const g=el.cloneNode(true), r=el.getBoundingClientRect(); g.classList.add('grghost'); g.style.width=r.width+'px'; document.body.appendChild(g); d.ghost=g; el.classList.add('grsrc'); }
      d.ghost.style.left=(e.clientX-d.dx)+'px'; d.ghost.style.top=(e.clientY-d.dy)+'px';
      const t=document.elementFromPoint(e.clientX,e.clientY), over=t&&t.closest('.grparty .grdr');   /* 影子本身 pointer-events:none，不用先藏起来 */
      box.querySelectorAll('.grdr').forEach(x=>x.classList.toggle('grover',x===over&&x!==el)); d.to=over?+over.dataset.gri:null; };
    el.onpointerup=e=>{ if(GRDRAG&&GRDRAG.el===el) grDragEnd(true); };
    el.onpointercancel=el.onlostpointercapture=e=>{ if(GRDRAG&&GRDRAG.el===el) grDragEnd(false); }; }); }
/* 结算：奖励 + 星级评价，rec 是这个难度的记录 {c 通关, st 最佳星数, d 今天领过} */
function grSettle(rec,b,t,first,daily,star){ const team=S.team.map(mon).filter(Boolean), ts=Array.isArray(t)?t:[t], anti=m=>[SP[m.id][2],SP[m.id][8]].filter(Boolean).some(x=>ts.some(tt=>((CHART[x]||{})[tt]||1)>1));
  const s1=b.party.filter(p=>p.mh>0).length>=3, s2=(b.lastMyM||0)>1, s3=team.filter(anti).length>=3, n=[s1,s2,s3].filter(Boolean).length, old=rec.st||0, msgs=[];
  if(!rec.c){ give(first); msgs.push('首次通关！奖励：'+rtext(first)); rec.d=today(); } else if(rec.d!==today()){ daily=rpR(daily); give(daily); rec.d=today(); msgs.push('今日重赛奖励：'+rtext(daily)); } else msgs.push('今天这个难度的重赛奖励已经领过了');
  rec.c=1; const ss='★'.repeat(n)+'☆'.repeat(3-n), why=`（剩 3 只没倒下${s1?'✓':'✗'} · 效果拔群收尾${s2?'✓':'✗'} · 3 只克制属性${s3?'✓':'✗'}）`;
  if(n>old){ const g2={stars:(n-old)*star}; give(g2); rec.st=n; msgs.push(`星级评价 ${ss}${why}，新纪录！星尘 +${g2.stars}`); } else msgs.push(`星级评价 ${ss}${why}`);
  save(); return msgs.join('；'); }
const grMons=(ids,lv,sz=40)=>`<div class="row" style="gap:2px;flex-wrap:wrap">${ids.map(id=>`<img src="${SPR[id]}" alt="${SP[id][0]}" title="${SP[id][0]} Lv${lv}" style="width:${sz}px;height:${sz}px;image-rendering:pixelated">`).join('')}</div>`;
const grNpc=(cls,sz=64)=>avImg(NPCIMG[NPC_AV[cls]]||NPCIMG.acetrainer,sz);
const GKN=(k,t)=>({mega:'Mega 进化',tera:`太晶化（${t}）`,dyn:'极巨化'})[k];
function grStart(ri,gi,dk){ if(!grOK(ri,gi,dk)) return toast('还没开放'); const P=grPlan(ri,gi,dk), D0=GRD[dk], reg=TR.regions[ri];
  const fights=[...P.staff.map(o=>({name:o.cls,team:o.team,lv:P.lv,wx:P.wx,av:grNpc(o.cls,80)})),{name:'馆主 '+P.g.zh,team:P.lead,lv:P.lv,wx:P.wx,gk:P.gk,tt:P.t,items:D0.items,av:trAv(P.g,P.lead[5])}];
  chnStart({tag:'道馆重赛',gimNow:dk==='x',label:`${reg.region_zh}${P.g.zh}道馆 · ${D0.nm}`,fights,finish:b=>{ const key=ri+'-'+gi; S.gymR=S.gymR||{}; const st=S.gymR[key]=S.gymR[key]||{}, rec=st[dk]=st[dk]||{}; let msg=grSettle(rec,b,P.t,D0.first,D0.daily,D0.star); const tot=GRK.reduce((a,k)=>a+((st[k]||{}).st||0),0); if(tot>=9&&!st.mochi){ st.mochi=1; S.mochiPick=(S.mochiPick||0)+1; save(); msg+=`；${P.g.zh}三个难度合计 9 星！可以领 1 个粘糕（到道馆页面选）`; } return msg; }}); }
function e4Start(ri,dk){ if(!e4OK(ri,dk)) return toast('还没开放'); const L=e4Plan(ri,dk), E=E4D[dk], reg=TR.regions[ri], ch=L[L.length-1];
  const fights=L.map(f=>({name:f.name,team:f.team,lv:f.lv,wx:f.wx,gk:f.gk,tt:f.t,items:f.items,av:trAv(f.o,f.team[5])}));
  chnStart({tag:'四天王重赛',gimNow:dk==='x',label:`${reg.region_zh}四天王 · ${GRD[dk].nm}`,fights,finish:b=>{ S.e4R=S.e4R||{}; const st=S.e4R[ri]=S.e4R[ri]||{}, rec=st[dk]=st[dk]||{}; return grSettle(rec,b,[SP[ch.team[5]][2],SP[ch.team[5]][8]].filter(Boolean),E.first,E.daily,E.star); }}); }
const grStarsTxt=r=>'★'.repeat(r.st||0)+'☆'.repeat(3-(r.st||0));
function grPreview(ri,gi,dk){ const P=grPlan(ri,gi,dk), D0=GRD[dk], reg=TR.regions[ri], rec=grGet(ri+'-'+gi)[dk]||{}; B=null; D=null;
  $('#battle').innerHTML=`<div class="grpv"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${reg.region_zh} · ${P.g.zh}道馆重赛 · <span class="grd grd-${dk}">${D0.nm}</span></h2><button class="btn alt" data-gr="close">关闭</button></div>
    <div class="muted" style="margin:6px 0">全员固定 Lv${D0.lv} · 开场天气：<b>${WXN[P.wx][0]}</b>（${WXN[P.wx][1]}）· 先连战 ${P.staff.length} 位馆员，再挑战馆主，<b>中间 HP 不回复</b>。</div>
    <div class="grchain">${P.staff.map((o,i)=>`<div class="grst">${grNpc(o.cls,56)}<div><b>${i+1}. ${o.cls}</b><div class="muted">${o.team.length} 只</div>${grMons(o.team,D0.lv,36)}</div></div>`).join('<span class="grarr">›</span>')}<span class="grarr">›</span><div class="grst ldr">${trAv(P.g,P.lead[5])}<div><b>馆主 ${P.g.zh}</b><div class="muted">6 只 · 王牌会 ${GKN(P.gk,P.t)} · 带 ${D0.items.length} 个回复道具</div>${grMons(P.lead,D0.lv,36)}</div></div></div>
    <div class="grinfo"><div><b>奖励</b><div class="muted">首次通关：${rtext(D0.first)}<br>之后每天第一次通关：${rtext(rpR(D0.daily))}<br>星级评价每多 1 颗星：星尘 +${D0.star}<br>这位馆主三个难度合计 9 星：粘糕 1 个（自选）</div></div>
    <div><b>星级评价</b> <span class="grstars">${grStarsTxt(rec)}</span><div class="muted">① 打完还剩 3 只以上没倒下<br>② 最后一击用效果拔群的招式<br>③ 队伍里有 3 只以上克制${P.t}系的宝可梦</div></div></div>
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-gr="start:${ri}:${gi}:${dk}">开始挑战</button></div></div>`;
  $('#modal').hidden=false; }
function e4Preview(ri,dk){ const L=e4Plan(ri,dk), E=E4D[dk], reg=TR.regions[ri], rec=e4Get(ri)[dk]||{}, ch=L[L.length-1], ct=[SP[ch.team[5]][2],SP[ch.team[5]][8]].filter(Boolean).join(' / '); B=null; D=null;
  $('#battle').innerHTML=`<div class="grpv"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${reg.region_zh} · 四天王重赛 · <span class="grd grd-${dk}">${GRD[dk].nm}</span></h2><button class="btn alt" data-gr="close">关闭</button></div>
    <div class="muted" style="margin:6px 0">${L.length>1?`四天王 Lv${E.lv}，`:''}冠军 Lv${E.ch} · 每位 6 只、王牌会特殊能力、带 ${GRD[dk].items.length} 个回复道具 · 开场有各自属性的天气 · <b>连续 ${L.length} 场，中间 HP 不回复</b>。</div>
    <div class="grchain">${L.map((f,i)=>`<div class="grst ${f.champ?'ldr':''}">${trAv(f.o,f.team[5])}<div><b>${f.name}</b><div class="muted">Lv${f.lv} · ${WXN[f.wx][0]} · 王牌会 ${GKN(f.gk,f.t)}</div>${grMons(f.team,f.lv,32)}</div></div>`).join('<span class="grarr">›</span>')}</div>
    <div class="grinfo"><div><b>奖励</b><div class="muted">首次通关：${rtext(E.first)}<br>之后每天第一次通关：${rtext(rpR(E.daily))}<br>星级评价每多 1 颗星：星尘 +${E.star}</div></div>
    <div><b>星级评价</b> <span class="grstars">${grStarsTxt(rec)}</span><div class="muted">① 打完还剩 3 只以上没倒下<br>② 最后一击用效果拔群的招式<br>③ 队伍里有 3 只以上克制冠军王牌（${ct}系）的宝可梦</div></div></div>
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-gr="e4start:${ri}:${dk}">开始挑战</button></div></div>`;
  $('#modal').hidden=false; }
document.addEventListener('click',e=>{ const x=e.target.closest('[data-gr]'); if(!x||x.disabled) return; const a=x.dataset.gr;
  if(a==='close'){ $('#modal').hidden=true; return render(); } if(a==='go') return chnStep(); if(a==='quit'){ CHN=null; $('#modal').hidden=true; toast('放弃了这次重赛'); return render(); }
  if(a.startsWith('pv:')){ const [,ri,gi,dk]=a.split(':'); return grPreview(+ri,+gi,dk); }
  if(a.startsWith('e4pv:')){ const [,ri,dk]=a.split(':'); return e4Preview(+ri,dk); }
  if(a.startsWith('lgpv:')){ const [,i,dk]=a.split(':'); return lgPreview(+i,dk); }
  if(a.startsWith('lgstart:')){ const [,i,dk]=a.split(':'); $('#modal').hidden=true; return lgStart(+i,dk); }
  if(a.startsWith('start:')){ const [,ri,gi,dk]=a.split(':'); $('#modal').hidden=true; return grStart(+ri,+gi,dk); }   /* 先关掉预览，选队伍的弹窗才不会被挡住 */
  if(a.startsWith('e4start:')){ const [,ri,dk]=a.split(':'); $('#modal').hidden=true; return e4Start(+ri,dk); } });
const grBtns=(ok,r,dk,attr,lv)=>`<button class="btn ${r.c?'':'alt'} grb grb-${dk}" data-gr="${attr}" ${ok?'':'disabled'}>${GRD[dk].nm}<small>${r.c?grStarsTxt(r):ok?lv:'🔒'}</small></button>`;
function mochiPickCard(){ Object.values(S.gymR||{}).forEach(st=>{ if(!st.mochi&&GRK.reduce((a,k)=>a+((st[k]||{}).st||0),0)>=9){ st.mochi=1; S.mochiPick=(S.mochiPick||0)+1; save(); } });   /* 以前已经拿满 9 星的也补发 */
  const n=S.mochiPick||0; if(!n) return '';
  return `<div class="card mochipick"><h2>领取粘糕 <span class="muted" style="font-weight:400">还可以领 ${n} 个</span></h2><div class="muted" style="margin-bottom:8px">馆主三个难度合计 9 星的奖励，选一个：</div><div class="row" style="gap:6px;flex-wrap:wrap">${Object.keys(MOCHI).map(k=>`<button class="btn alt" data-mpick="${k}" title="${ITEMS[k][1]}">${iImg(k,24)} ${ITEMS[k][0]}</button>`).join('')}</div></div>`; }
document.addEventListener('click',e=>{ const x=e.target.closest('[data-mpick]'); if(!x||!(S.mochiPick>0)) return; const k=x.dataset.mpick; S.mochiPick--; S.items[k]=(S.items[k]||0)+1; save(); toast(`领取了 ${ITEMS[k][0]}！在宝可梦详情里使用`); render(); });
function rE4RM(ri,R,seq,got,need){ const dk=e4CurDk(ri), L=e4Plan(ri,dk), D0=GRD[dk], E=E4D[dk], st=e4Get(ri);
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh trh4"><div class="xart" style="background-image:url(${XART.gym})"></div><h2 class="xt" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">四天王<button class="btn" id="e4rm" aria-pressed="true" style="font-size:14px;padding:4px 14px">重赛中 · 返回</button></h2><div class="muted">四天王重赛：从第一位连战到冠军，<b>中间 HP 不回复</b>。四天王 普通 Lv${E4D.n.lv} / 困难 Lv${E4D.h.lv} / 地狱 Lv${E4D.x.lv}，冠军 Lv${E4D.n.ch} / Lv${E4D.h.ch} / Lv${E4D.x.ch}；通关前一个难度才开放下一个。每位带 6 只，王牌会特殊能力，带回复道具，开场有各自属性的天气。点难度看对手阵容。</div>${trTabs('e4')}
  <div class="muted">${R.region_zh}（${R.games}）· 徽章 ${got}/${need} · 已是冠军</div><div class="row" style="margin-top:6px">${R.gyms.map((g,i)=>badgeIcon(g,S.badges[ri+'-'+i],ri,i)).join('')}</div></div>
  <div class="chlist">${L.map((f,i)=>{ const o=f.o, isC=!!f.champ, CN=['一','二','三','四'];
    return chCard({tier:isC?'ch':'e4',cls:isC?'chbig':'',st:i===0?((st[dk]||{}).c?'done':'open'):'wait',stTxt:i===0?`重赛 · ${D0.nm}`:`连战第 ${i+1} / ${L.length} 位`,k:isC?'FINAL CHAMPION':`ELITE FOUR · 0${i+1}`,k2:isC?`${R.region_zh}冠军`:`第${CN[i]}席`,av:trAv(o,f.team[5]),name:o.zh,en:o.en,tags:chTy(f.t),
      sub:`重赛天气：<b>${WXN[f.wx][0]}</b>（${WXN[f.wx][1]}） · 现在的难度：<b>${D0.nm}</b> Lv${f.lv}`,team:chMons(f.team.map(id=>[id,f.lv])),teamH:isC?'冠军宝可梦队伍（重赛）':'对手阵容（重赛）',
      btn:i===0?`<div class="row grbtns">${GRK.map(k=>grBtns(e4OK(ri,k),st[k]||{},k,`e4pv:${ri}:${k}`,'Lv'+E4D[k].lv+'/'+E4D[k].ch)).join('')}</div>`:''}); }).join('')}</div></section>`;
  bindTrTabs(rE4); { const t=$('#e4rm'); if(t) t.onclick=()=>{ e4RM=false; rE4(); }; } }
{ const _rGym=rGym; rGym=function(){ _rGym(); const sec=$('#main section.panel'), h=sec&&sec.querySelector('.xhero'); if(h) h.insertAdjacentHTML('afterend',mochiPickCard()); }; }   /* 粘糕领取卡还是放在道馆页（以前跟着重赛卡） */


/* elite four */
/* 四天王重赛（Kris 2026-11-25，和道馆一样）：成为这个地区的冠军后，「四天王」标题旁边出现「重赛」按钮；点了以后每一位显示重赛天气和现在难度的阵容，
   第一位那一行是 普通 / 困难 / 地狱 三个难度（重赛是从第一位连战到冠军）；以前单独的「四天王重赛」卡片拿掉了 */
let e4RM=false;
const e4CurDk=ri=>GRK.find(dk=>e4OK(ri,dk)&&!(e4Get(ri)[dk]||{}).c)||GRK[GRK.length-1];
function rE4(){
  const ri=trTab.e4, R=TR.regions[ri], need=R.gyms.length, got=R.gyms.filter((g,i)=>S.badges[ri+'-'+i]).length, seq=[...R.elite4,R.champion], prog=S.e4[ri]||0, ok=DEVALL()||got>=need, reOK=DEVALL()||!!S.champ[ri], RM=e4RM&&reOK;
  if(RM) return rE4RM(ri,R,seq,got,need);
  const isCh=!!S.champ[ri], CN=['一','二','三','四','五'], last=seq.length-1;
  const stOf=i=>!ok?'lock':i<prog?'beat':i===prog?'cur':'wait';
  const nowO=seq[Math.min(prog,last)];
  const btn=i=>{ const o=seq[i], st=stOf(i), en=ok&&(st==='cur'||DEVALL())&&!gate(o.team,ri); return `<button class="btn red" data-e4="${i}" ${en?'':'disabled'} title="${st==='cur'?gate(o.team,ri):''}">${st==='beat'?'已击败':st==='cur'?(i===0?'开始挑战':i===last?'挑战冠军':'继续挑战'):!ok?'未解锁':'等待挑战'}</button>`; };
  const nodes=seq.map((o,i)=>{ const st=stOf(i); return `<div class="e4n ${st}${i===last?' ch':''}"><span class="e4na">${trAv(o,o.team[o.team.length-1][0])}</span><b>${o.zh}</b><small>${i===last?'冠军':'第'+CN[i]+'席'} · ${({beat:'已击败',cur:'当前挑战',wait:'等待挑战',lock:'未解锁'})[st]}</small></div>`; }).join('<i class="e4arr" aria-hidden="true">›</i>');
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh"><div class="xart" style="background-image:url(${XART.gym})"></div><h2 class="xt" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">四天王${reOK?'<button class="btn alt" id="e4rm" aria-pressed="false" style="font-size:14px;padding:4px 14px">重赛</button>':''}</h2><div class="muted">连续打败${R.elite4.length?'四天王和':''}冠军，成为地区冠军。</div>${trTabs('e4')}
  <div class="muted">${R.region_zh}（${R.games}）· 徽章 ${got}/${need}${isCh?' · 已是冠军':''}</div><div class="row" style="margin-top:6px">${R.gyms.map((g,i)=>badgeIcon(g,S.badges[ri+'-'+i],ri,i)).join('')}</div></div>
  <div class="card e4top"><div class="e4pg"><div class="e4pgl"><small>${R.region_zh}${R.elite4.length?'四天王':'冠军'}挑战</small><b>${Math.min(prog,seq.length)} / ${seq.length}</b><span>${!ok?'集齐这个地区的全部徽章后开放':prog===0?`从${R.elite4.length?'第一席':'冠军'}开始，中途输了要从头再来`:prog<last?`已击败 ${prog} 位，下一位：${nowO.zh}`:'已击败全部四天王，只差冠军一步！'}</span></div>
    ${chCond([[`${R.region_zh}全部徽章`,ok,`${got}/${need}`],[`训练家 Lv${reqLv(nowO.team)}`,DEVALL()||S.tl>=reqLv(nowO.team),`现在 Lv${S.tl||1}`],[`队伍平均 Lv${needTeam(nowO.team)}`,DEVALL()||teamAvgLv()>=needTeam(nowO.team),`现在 Lv${teamAvgLv()}`],['冠军挑战',prog>=last||isCh,isCh?'已是冠军':prog>=last?'已解锁':'击败四天王后解锁']])}</div>
    <div class="e4rt">${nodes}</div>
    ${chRules(['必须拥有这个地区全部道馆徽章，训练家等级也要够',`按顺序连续击败${R.elite4.length?'四天王和':''}冠军`,'中途输了或放弃，要从第一位重新挑战','每一场之后宝可梦的 HP 和状态会带到下一场','首次获胜成为冠军并入选殿堂，之后再挑战奖励较少'])}</div>
  <div class="chlist">${R.elite4.map((o,i)=>{ const st=stOf(i), ace=o.team[o.team.length-1][0];
    return chCard({tier:'e4',st,k:`ELITE FOUR · 0${i+1}`,k2:`第${CN[i]}席`,av:trAv(o,ace),name:o.zh,en:o.en,tags:chTy(o.type_zh),sub:`四天王第${CN[i]}席 · 平均 Lv${avgLv(o.team)}${o.type_zh?` · ${o.type_zh}系专精`:''}`,
      team:chMons(o.team),teamH:'对手阵容',teamN:`${o.team.length} 只`,side:`<div class="chrw"><b>击败奖励</b><span>${rtext({coins:800+200*i,stars:isCh?20:40})}</span><small>连战中，之后不能回复</small></div>`,btn:btn(i)}); }).join('')}
  ${(()=>{ const o=R.champion, i=last, st=isCh&&prog===0?'champ':stOf(i), ace=o.team[o.team.length-1][0];
    return chCard({tier:'ch',cls:'chbig',st,k:'FINAL CHAMPION',k2:`${R.region_zh}冠军`,av:trAv(o,ace),name:o.zh,en:o.en,tags:chTy(o.type_zh)+'<span class="chtag gold">最终试炼</span>',sub:`${R.region_zh}地区冠军 · 平均 Lv${avgLv(o.team)} · ${R.elite4.length?'击败四天王后解锁最终冠军挑战':'这个地区直接挑战冠军'}`,
      team:chMons(o.team),teamH:'冠军宝可梦队伍',teamN:`${o.team.length} 只`,side:`<div class="chrw gold"><b>冠军挑战奖励</b><span>${rtext({coins:5000,stars:isCh?100:200})} · 神奇糖果 ×5</span><small>${isCh?'已是冠军 · 再次夺冠也会入选殿堂':'成为冠军、入选殿堂，解锁更多传奇训练家'}</small></div>`,btn:btn(i)}); })()}</div>
  ${prog>0?`<div class="row"><button class="btn alt" id="e4reset">放弃本轮，重新开始</button></div>`:''}</section>`;
  bindTrTabs(rE4); { const t=$('#e4rm'); if(t) t.onclick=()=>{ e4RM=true; rE4(); }; }
  const rs=$('#e4reset'); if(rs) rs.onclick=()=>{ S.e4[ri]=0; rE4(); };
  document.querySelectorAll('[data-e4]').forEach(b=>b.onclick=()=>fightE4(ri,+b.dataset.e4));
}
function fightE4(ri,i){ const R=TR.regions[ri], seq=[...R.elite4,R.champion], o=seq[i], isC=i===seq.length-1; { const gt=gate(o.team,ri); if(gt) return toast(gt); } window.__trAvNext=trAv(o,o.team[o.team.length-1][0]);
  startTrainer(isC?'冠军战':'四天王',`${R.region_zh}${isC?'冠军':'四天王'} · ${o.zh}`,o.team,isC?{coins:5000,stars:S.champ[ri]?100:200}:{coins:800+200*i,stars:S.champ[ri]?20:40},
   ()=>{ S.e4[ri]=i+1; if(!isC) return `击败了 ${o.zh}，下一位在等你（回到「四天王」页继续）；`+tgain(40); S.e4[ri]=0; const first=!S.champ[ri]; S.champ[ri]=1; S.hall.push({r:ri,at:today()}); give({items:{candy:5}}); return `你成为了${R.region_zh}的冠军！已记入殿堂（第 ${S.hall.length} 次）${first?'，解锁了更多传奇训练家':''}；`+tgain(first?200:60); },
   ()=>{ S.e4[ri]=0; },ri===2?(isC?'mega':null):GMR[ri],o.type_zh); }



/* legendary trainers */
const LEG_REG={'Red':'关都','Blue':'关都','Lance':'城都','Steven Stone':'丰缘','Cynthia':'神奥','Iris':'合众','Diantha':'卡洛斯','Alain':'卡洛斯','Leon':'伽勒尔','Geeta':'帕底亚','Nemona':'帕底亚','Ash':'动画'};
function legGroups(){ const order=[...REGIONS,'动画'], g={}; TR.legend.forEach((o,i)=>{ const r=LEG_REG[o.en]||'其他'; (g[r]=g[r]||[]).push([o,i]); }); return Object.keys(g).sort((a,b)=>{ const x=order.indexOf(a), y=order.indexOf(b); return (x<0?99:x)-(y<0?99:y); }).map(r=>[r,g[r]]); }
/* ---------- 传奇训练家重赛（Kris 2026-11-26）：打赢过这一位才开放；三个难度全员 Lv100，能力值不一样：
   普通 努力值每项 25%（63）+ 粘糕每项 +10，困难 50%（126）+ 粘糕 +20，地狱 100%（252）+ 粘糕 +30；每只都带自己最强招式属性的宝石。
   通关前一个难度才开放下一个；奖励、星级评价照道馆 / 四天王重赛（金额按四天王重赛）。对手出招和其他重赛一样灵活 ---------- */
let lgRM=false;
const LGD={n:{ev:25,bp:10},h:{ev:50,bp:20},x:{ev:100,bp:30}};
const lgGet=o=>(S.lgR||{})[o.en]||{};
const lgOK=(o,dk)=>{ if(DEVALL()) return true;   /* 开发者模式：传奇训练家全部开放（Kris 2026-11-28） */ const i=GRK.indexOf(dk); return !!S.legendBeat[o.en]&&(i===0||!!(lgGet(o)[GRK[i-1]]||{}).c); };
const lgCurDk=o=>GRK.find(dk=>lgOK(o,dk)&&!(lgGet(o)[dk]||{}).c)||(lgOK(o,GRK[0])?GRK[GRK.length-1]:GRK[0]);
const GEM_OF=Object.fromEntries(Object.entries(GEMS).map(([k,t])=>[t,k]));
function lgGem(id){ if(typeof LG_GEMX!=='undefined'&&LG_GEMX[id]) return LG_GEMX[id]; let best=null; try{ (initMoves(id,100)||[]).forEach(m=>{ const v=MV[m]; if(!v||!(v[2]>0)) return; if(!best||v[2]>best[2]) best=v; }); }catch(e){} const t=(best&&best[1])||SP[id][2]; return GEM_OF[t]||GEM_OF[SP[id][2]]||'gm_0'; }   /* 威力最高的攻击招式是什么属性，就带那种宝石 */
function lgTeam(o,dk){ const D0=LGD[dk], e=Math.round(252*D0.ev/100), ev={}, bp={}; [4,5,6,7,8,9].forEach(k=>{ ev[k]=e; bp[k]=D0.bp; });
  return o.team.map(([id])=>({id,lv:100,ev:{...ev},bp:{...bp},gem:lgGem(id)})); }
function lgPreview(i,dk){ const o=TR.legend[i], L=lgTeam(o,dk), D0=LGD[dk], E=E4D[dk], rec=lgGet(o)[dk]||{}, ace=L[L.length-1], at=[SP[ace.id][2],SP[ace.id][8]].filter(Boolean); B=null; D=null;
  $('#battle').innerHTML=`<div class="grpv"><div class="row" style="justify-content:space-between"><h2 style="margin:0">传奇训练家重赛 · ${o.zh} · <span class="grd grd-${dk}">${GRD[dk].nm}</span></h2><button class="btn alt" data-gr="close">关闭</button></div>
    <div class="muted" style="margin:6px 0">全员 Lv100 · 努力值每项 ${D0.ev}%（${Math.round(252*D0.ev/100)}） · 粘糕每项 +${D0.bp} · 每只带宝石${GM_LEGEND[o.en]?` · 王牌会${GKN(GM_LEGEND[o.en],SP[ace.id][2])}`:''}</div>
    <div class="grchain"><div class="grst ldr">${trAv(o,ace.id)}<div><b>${o.zh}</b><div class="muted">${L.length} 只</div><div class="row" style="gap:6px;flex-wrap:wrap">${L.map(f=>`<span style="display:inline-flex;flex-direction:column;align-items:center"><img src="${SPR[f.id]}" alt="${SP[f.id][0]}" style="width:44px;height:44px;image-rendering:pixelated"><small class="muted">${SP[f.id][0]}</small><small class="muted">${iImg(f.gem,14)}${ITEMS[f.gem][0]}</small></span>`).join('')}</div></div></div></div>
    <div class="grinfo"><div><b>奖励</b><div class="muted">首次通关：${rtext(E.first)}<br>之后每天第一次通关：${rtext(rpR(E.daily))}<br>星级评价每多 1 颗星：星尘 +${E.star}</div></div>
    <div><b>星级评价</b> <span class="grstars">${grStarsTxt(rec)}</span><div class="muted">① 打完还剩 3 只以上没倒下<br>② 最后一击用效果拔群的招式<br>③ 队伍里有 3 只以上克制王牌（${at.join(' / ')}系）的宝可梦</div></div></div>
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-gr="lgstart:${i}:${dk}">开始挑战</button></div></div>`;
  $('#modal').hidden=false; }
function lgStart(i,dk){ const o=TR.legend[i]; if(!lgOK(o,dk)) return toast('还没开放'); const L=lgTeam(o,dk), E=E4D[dk], ace=L[L.length-1];
  chnStart({tag:'传奇训练家重赛',gimNow:dk==='x',label:`传奇训练家重赛 · ${GRD[dk].nm}`,fights:[{name:o.zh,team:L.map(f=>f.id),foes:L,lv:100,gk:GM_LEGEND[o.en]||null,tt:SP[ace.id][2],av:trAv(o,ace.id)}],
    finish:b=>{ S.lgR=S.lgR||{}; const st=S.lgR[o.en]=S.lgR[o.en]||{}, rec=st[dk]=st[dk]||{}; return `打败了传奇训练家 ${o.zh}（${GRD[dk].nm}）！`+grSettle(rec,b,[SP[ace.id][2],SP[ace.id][8]].filter(Boolean),E.first,E.daily,E.star); }}); }
/* 传奇训练家页（Kris 2026-12-18 改版）：上面总览；点地区只显示那个地区的训练家（动画单独一类）；卡片放大人物，标出训练家类型，解锁条件逐条打勾 */
let lgReg=null;
const LG_KIND={Red:'传奇训练家',Blue:'前任冠军',Lance:'地区冠军','Steven Stone':'地区冠军',Cynthia:'地区冠军',Iris:'地区冠军',Diantha:'地区冠军',Leon:'地区冠军',Geeta:'地区冠军',Nemona:'冠军级训练家',Alain:'动画训练家'};
const lgKind=o=>/^Ash/.test(o.en)?'动画训练家':LG_KIND[o.en]||'传奇训练家';
/* 条件拆成一条一条：条件文字按「，」拆、进度按「 · 」拆，两边对得上就逐条显示，对不上就整条显示 */
function lgParts(o){ const c=legC(o), T=c.t.split('，').map(s=>s.replace(/^并/,'')), P=String(c.pg()).split(' · ');
  if(T.length!==P.length) return [[c.t,c.ok(),c.pg()]];
  return T.map((t,i)=>{ const p=P[i].trim(), m=p.match(/(\d+)\s*\/\s*(\d+)/); return [t,m?+m[1]>=+m[2]:/^已/.test(p),m?`${m[1]}/${m[2]}`:'']; }); }
function rLegend(){
  const reOK=DEVALL()||TR.legend.some(o=>S.legendBeat[o.en]), RM=lgRM&&reOK, G=legGroups(), tot=TR.legend.length, beat=TR.legend.filter(o=>S.legendBeat[o.en]).length;
  const isOpen=o=>(DEVALL()||legC(o).ok())&&(DEVALL()||S.tl>=reqLv(o.team));
  if(!lgReg||!G.some(([r])=>r===lgReg)) lgReg=(G.find(([r,a])=>a.some(([o])=>!S.legendBeat[o.en]&&isOpen(o)))||G[0])[0];
  const arr=(G.find(([r])=>r===lgReg)||G[0])[1], rmN=TR.legend.reduce((a,o)=>a+GRK.filter(k=>(lgGet(o)[k]||{}).c).length,0);
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh trh4"><div class="xart" style="background-image:url(${XART.gym})"></div><h2 class="xt" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">传奇训练家${reOK?`<button class="btn ${RM?'':'alt'}" id="lgrm" aria-pressed="${RM}" style="font-size:14px;padding:4px 14px">${RM?'重赛中 · 返回':'重赛'}</button>`:''}</h2><div class="muted">${RM?`传奇训练家重赛：全员 Lv100，通关前一个难度才开放下一个。`:`挑战各地区最强的训练家，每位都有挑战条件。`}</div>
    <div class="lgov"><div><b>${beat}<small> / ${tot}</small></b><span>已击败训练家</span></div><div><b>${TR.legend.filter(isOpen).length}</b><span>已开放挑战</span></div><div><b>${G.length}</b><span>挑战地区</span></div><div><b>${rmN}<small> / ${tot*3}</small></b><span>重赛通关</span></div>
      <div class="lgovb"><span>传奇挑战完成度</span><span class="chbar"><i style="width:${Math.round(100*beat/tot)}%"></i></span><b>${Math.round(100*beat/tot)}%</b></div></div></div>
  <div class="lgregs" role="tablist" aria-label="选择挑战地区">${G.map(([r,a])=>{ const b=a.filter(([o])=>S.legendBeat[o.en]).length; return `<button type="button" role="tab" class="lgreg${r===lgReg?' on':''}${b===a.length?' full':''}" data-lgreg="${r}" aria-selected="${r===lgReg}"><b>${r}</b><small>${b}/${a.length} 已击败</small></button>`; }).join('')}</div>
  <div class="reghead"><b>${lgReg}</b><span class="muted">已击败 ${arr.filter(([o])=>S.legendBeat[o.en]).length}/${arr.length}</span></div>
  <div class="chlist">${arr.map(([o,i],k)=>{ const lc=legC(o), cok=DEVALL()||lc.ok(), lvok=DEVALL()||S.tl>=reqLv(o.team), open=cok&&lvok, done=!!S.legendBeat[o.en], ace=o.team[o.team.length-1][0], kind=lgKind(o);
    const base={tier:'lg',k:`${lgReg} · 传奇 ${String(k+1).padStart(2,'0')}`,k2:kind,av:trAv(o,ace),name:o.zh,en:o.en,tags:`<span class="chtag kind">${kind}</span>`+(GM_LEGEND[o.en]?`<span class="chtag">${GMN[GM_LEGEND[o.en]]}</span>`:'')};
    if(RM){ const dk=lgCurDk(o), L=lgTeam(o,dk), st=lgGet(o);
      return chCard({...base,st:done||DEVALL()?(GRK.some(x=>(st[x]||{}).c)?'done':'open'):'lock',stTxt:done||DEVALL()?`重赛 · ${GRD[dk].nm}`:'先打赢才能重赛',sub:done||DEVALL()?`现在的难度：<b>${GRD[dk].nm}</b> · Lv100 · 努力值 ${LGD[dk].ev}% · 粘糕 +${LGD[dk].bp} · 带宝石`:'<b style="color:var(--red)">先打赢这一位才能重赛</b>',
        team:L.map(f=>chMon(f.id,100,`<i class="chgem" title="带${ITEMS[f.gem][0]}">${iImg(f.gem,14)}</i>`)).join(''),teamH:'对手阵容（重赛）',btn:`<div class="row grbtns">${GRK.map(dk=>grBtns(lgOK(o,dk),st[dk]||{},dk,`lgpv:${i}:${dk}`,'Lv100')).join('')}</div>`}); }
    return chCard({...base,st:done?'beat':open?'open':'lock',sub:`${String(o.game||'').replace(/\s*\(.*$/,'')||'—'} · 平均 Lv${avgLv(o.team)}`,
      cond:done?'':chCond([...lgParts(o),[`训练家 Lv${reqLv(o.team)}`,lvok,`现在 Lv${S.tl||1}`]]),
      team:chMons(o.team),teamH:'对手宝可梦阵容',teamN:`${o.team.length} / 6`,
      side:`<div class="chrw"><b>${done?'再次挑战':'首次挑战奖励'}</b><span>${done?rtext(rpR({coins:300,stars:3})):`${rtext({coins:3000,stars:100})} · 神奇糖果 ×10`}</span>${done?'<small>首次奖励已领取</small>':''}</div>`,
      btn:`<button class="btn red" data-lg="${i}" ${open?'':'disabled'}>${!open?'未解锁':done?'再次挑战':'挑战'}</button>`}); }).join('')}</div></section>`;
  document.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>fightLegend(+b.dataset.lg)); { const t=$('#lgrm'); if(t) t.onclick=()=>{ lgRM=!lgRM; rLegend(); }; }
  document.querySelectorAll('[data-lgreg]').forEach(b=>b.onclick=()=>{ lgReg=b.dataset.lgreg; rLegend(); });
}
function fightLegend(i){ const o=TR.legend[i], first=!S.legendBeat[o.en]; if(!DEVALL()&&S.tl<reqLv(o.team)) return toast(`训练家等级不够，需要 Lv${reqLv(o.team)}`); if(!DEVALL()&&!legC(o).ok()) return toast('还没达成特定条件：'+legC(o).t); window.__trAvNext=trAv(o,o.team[o.team.length-1][0]);
  startTrainer('传奇训练家',`传奇训练家 · ${o.zh}`,o.team,first?{coins:3000,stars:100,items:{candy:10}}:rpR({coins:300,stars:3}),()=>{ if(first){ S.legendBeat[o.en]=1; return `击败了传奇训练家 ${o.zh}！`+tgain(150); } return ''; },null,GM_LEGEND[o.en]); }

/* ---------- 传说宝可梦挑战（Kris 2026-11-26，冒险）：每个地区的神兽 / 幻兽都能挑战，只拿奖励、不能捕获；每个地区有一只大 Boss（关都是超梦……）。
   成为这个地区的冠军后开放。难度先简单定：一般 Lv70、大 Boss Lv80，以后再补。第一次打赢给大奖励；奖励只能领一次（Kris 2026-11-29 取消每天的金币） ---------- */
const LGC_BOSS=[150,250,384,493,646,718,800,890,1024];   /* 关都 超梦、城都 凤王、丰缘 烈空坐、神奥 阿尔宙斯、合众 酋雷姆、卡洛斯 基格尔德、阿罗拉 奈克洛兹、伽勒尔 无极汰那、帕底亚 太乐巴戈斯 */
const LGC_LV={n:70,b:80}, LGC_RW={n:{first:{coins:3000,stars:120}},b:{first:{coins:8000,stars:300,items:{candy:5}}}};   /* 奖励只能领一次（Kris 2026-11-29） */
let lgcTab=0;
const lgcShow=id=>id===150?ARMOR_ID:id;   /* 列表里关都大 Boss 显示成盔甲超梦 */
/* 传说宝可梦挑战：一定会自己的专属招式（Kris 2026-11-29）。专属招式用 SIG 资料，资料不对 / 没有的在 LEG_SIGX 补：
   伽勒尔三鸟的专属招式不给关都三鸟；酋雷姆、胡帕、奈克洛兹玛、蕾冠王只给原本样子会的；苍响、藏玛然特、湖之三神、雷吉奇卡斯、克雷色利亚、萨戮德、灾祸四宝、凤王、代欧奇希斯、达克莱伊、哲尔尼亚斯、剑之圣者、卡璞补上 */
const LEG_SIGX={250:[221],386:[354],491:[464],716:[601],638:[533],639:[533],640:[533],785:[717],786:[717],787:[717],788:[717],144:[],145:[],146:[],10169:[821],10170:[823],10171:[822],646:[549],720:[593],800:[711],718:[614,687],898:[],892:[817],888:[781],889:[782],480:[832],481:[832],482:[832],486:[462],488:[849],893:[816],1001:[877],1002:[877],1003:[877],1004:[877]};
const legSig=id=>(LEG_SIGX[id]||Object.keys(SIG).filter(m=>SIG[m].includes(id)).map(Number)).filter(m=>MV[m]).slice(0,2);
/* 传说宝可梦挑战带专属招式属性的宝石（Kris 2026-12-02）：招式里第一个有威力的专属招式；没有攻击型专属招式的才照原来（威力最高的招式） */
const lgSigGem=(id,mv)=>{ if(LG_GEMX[id]) return LG_GEMX[id]; const sg=legSig(id).filter(m=>MV[m][2]>0&&(!mv||mv.includes(m))); return sg.length&&GEM_OF[MV[sg[0]][1]]||lgGem(id); };
const LEG_MVFIX={384:[620,406,245,434]};   /* 指定招式（Kris 2026-11-30）：烈空坐 画龙点睛、龙之波动、神速、流星群（2026-12-06 破坏光线换成神速：破坏光线要休息一回合，太弱） */
const LEG_MVSWAP={150:{54:421,247:421,133:101,97:396}};   /* 超梦（关都大 Boss，Kris 2026-12-09）：白雾 → 暗影爪（原本暗影球，Kris 同日改暗影爪）、瞬间失忆 → 黑夜魔影、高速移动 → 波导弹 */
const LEG_MVSWAP100={150:{347:421,396:105}};   /* 超梦 地狱 / 梦魇（Lv100，Kris 2026-12-10）：冥想 → 暗影爪、波导弹 → 自我再生 */
let legMoves=(id,lv)=>{ const sw=LEG_MVSWAP[id]; if(sw){ const s2=lv>=100&&LEG_MVSWAP100[id]||{}; return legMoves0(id,lv).map(m=>sw[m]||m).map(m=>s2[m]||m).filter((m,i,a)=>a.indexOf(m)===i); } return legMoves0(id,lv); };
const legMoves0=(id,lv)=>{ if(LEG_MVFIX[id]) return LEG_MVFIX[id].filter(m=>MV[m]); const sig=legSig(id), base=initMoves(id,lv).filter(m=>!sig.includes(m)), atk=base.filter(m=>MV[m][2]>0), st=base.filter(m=>!(MV[m][2]>0)); return [...sig,...atk,...st].slice(0,4); };   /* 专属招式先放，其余攻击招式优先 */
const lgcFoe=(id,lv)=>({id,lv,mv:legMoves(id,lv),...(abHid(id)?{ab:2}:{})});   /* 有隐藏特性的默认用隐藏特性（Kris 2026-11-26） */

});
