/* 我的宝可梦牧场 · 双打战斗
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('18-doubles#1',function(){
function genDuos(){ S.duosDay=today(); S.duos=[]; for(let i=0;i<4;i++){ const n=2+Math.floor(Math.random()*3), team=[]; for(let j=0;j<n;j++){ const r=Math.random(), rar=r<.45?1:r<.8?2:r<.97?3:4, id=pickId(rar,S.tl||1); team.push({id,lv:rollLv(id,'npc')}); } const avg=Math.round(team.reduce((a,x)=>a+x.lv,0)/n); S.duos.push({n:`${pickNpc(NPC_FIRST)} & ${pickNpc(NPC_FIRST)}（双人组合）`,team,rating:teamRating(team),r:{coins:Math.floor(avg*14*n)+60,stars:Math.max(2,Math.floor(avg/3)*2)}}); } }
/* ---------- 对战 NPC / 2v2 双打（Kris 2026-12-18 改版）：上面挑战信息（今日已打 / 剩余 / 刷新费用）；训练家挑战卡（大图、段位和积分分开、阵容一格一只、奖励和难度在右边）；
   NPC 可以按段位 / 已挑战筛选、按积分 / 奖励 / 难度排序；2v2 用双人组合卡（两位训练家各自一张图，阵容标首发 / 后备）+ 规则面板 ---------- */
const RANKC={'青铜':'#b0703a','白银':'#7f8a9a','黄金':'#c9a020','铂金':'#3f9a96','钻石':'#4a7fd0','大师':'#8a4fc0','传说':'#d8473a'};
let arF={r:'all',sort:'def'};
const arAvg=t=>Math.round(t.reduce((a,x)=>a+x.lv,0)/t.length);
const arDiff=t=>{ const my=teamAvgLv(), d=arAvg(t)-my; return d<=-5?['低','#2f7a3a']:d<=3?['中','#b06a10']:['高','#c0392b']; };
function duoAvs(o){ const ks=Object.keys(NPCIMG); let h=0; for(const c of o.n) h=(h*31+c.charCodeAt(0))%9973; return [NPCIMG[ks[h%ks.length]],NPCIMG[ks[(h*7+3)%ks.length]]]; }
const arStats=(k,rk,lab)=>`<div class="lgov arov"><div><b>${ARN_DAY-arLeft(k)}<small> / ${ARN_DAY}</small></b><span>今日已挑战</span></div><div><b>${arLeft(k)}</b><span>剩余次数</span></div><div><b>${(cnt()[rk]||0)===0?'免费':REF_COST}</b><span>${(cnt()[rk]||0)===0?'刷新对手（第一次）':'刷新费用（金币）'}</span></div></div>`;
function rArena(){
  if(!S.npcs||S.npcsDay!==today()||!S.npcs[0].team||S.npcs[0].rating===undefined||S.npcsVer!==2) genNpcs();
  const left=arLeft('npc'), ranks=[...new Set(S.npcs.map(o=>rankInfo(o.rating).n))];
  let L=S.npcs.map((o,i)=>[o,i]).filter(([o])=>arF.r==='all'||(arF.r==='done'?o.done:rankInfo(o.rating).n===arF.r));
  if(arF.sort==='pt') L.sort((a,b)=>b[0].rating-a[0].rating); else if(arF.sort==='rw') L.sort((a,b)=>(b[0].r.coins||0)-(a[0].r.coins||0)); else if(arF.sort==='lv') L.sort((a,b)=>arAvg(a[0].team)-arAvg(b[0].team));
  const card=(o,i)=>{ const ri=rankInfo(o.rating), nm=o.n.replace(/（.*）$/,''), ti=(o.n.match(/（(.+)）/)||[])[1]||'', df=arDiff(o.team);
    return chCard({tier:'npc',ac:RANKC[ri.n]||'#3f8a4a',st:o.done?'done':left?'open':'lock',stTxt:o.done?'已击败':left?'可挑战':'今天打满了',k:`${ri.n}${ri.d?' '+ri.d:''}`,k2:'NPC 训练家',av:npcAv(o),name:nm,en:ti,
      tags:`<span class="chtag">${ri.n}${ri.d?' '+ri.d:''}</span>`,sub:`段位积分 <b>${o.rating}</b> · ${o.team.length} 只宝可梦 · 平均 Lv${arAvg(o.team)}`,
      team:chMons(o.team.map(x=>[x.id,x.lv,x.shiny?'<i class="chshx">✦</i>':''])),teamH:'队伍配置',teamN:`${o.team.length} 只`,
      side:`<div class="chrw"><b>胜利奖励</b><span>${rtextH(o.r)}</span><small>打赢还会加段位分</small></div><div class="ardf" style="--dc:${df[1]}"><small>预计难度</small><b>${df[0]}</b><small class="muted">对手平均 Lv${arAvg(o.team)} · 你 Lv${teamAvgLv()}</small></div>`,
      btn:`<button class="btn red" data-b="n${i}" ${left?'':'disabled'}>${left?'对战':'今天打满了'}</button>`}); };
  $('#main').innerHTML=`<section class="panel"><div class="card"><div class="row cbn" style="justify-content:space-between;--bg:url(${XART.arena})"><h2 style="margin:0">对战 NPC</h2><button class="btn alt" id="nref">刷新 NPC 对手（${refTxt('rn')}）</button></div><div class="muted" style="margin-top:6px">挑战各地训练家：打赢得金币、星尘和段位分。NPC 带的数量和你的队伍一样多（你现在带 ${S.team.length} 只）；每天 0 点刷新，对战和刷新次数也在 0 点重置。</div>${arStats('npc','rn')}
    <div class="row arfb"><span class="aucf">${[['all','全部'],...ranks.map(r=>[r,r]),['done','已挑战']].map(([k,n])=>`<button type="button" class="${arF.r===k?'on':''}" data-arf="${k}">${n} <small>${k==='all'?S.npcs.length:k==='done'?S.npcs.filter(o=>o.done).length:S.npcs.filter(o=>rankInfo(o.rating).n===k).length}</small></button>`).join('')}</span>
      <select class="bags" data-ars aria-label="排序"><option value="def">默认顺序</option><option value="pt">积分高→低</option><option value="rw">奖励高→低</option><option value="lv">难度低→高</option></select></div>
    <div class="chlist">${L.map(([o,i])=>card(o,i)).join('')||'<div class="muted">没有符合条件的对手。</div>'}</div></div>${duoCard()}</section>`;
  $('#main').querySelector('[data-ars]').value=arF.sort;
  $('#nref').onclick=()=>{ if(!refPay('rn')) return; genNpcs(); toast('NPC 对手已刷新'); render(); };
  bindDuo();
  document.querySelectorAll('[data-arf]').forEach(b=>b.onclick=()=>{ arF.r=b.dataset.arf; rArena(); });
  $('#main').querySelector('[data-ars]').onchange=e=>{ arF.sort=e.target.value; rArena(); };
  document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ const o=S.npcs[+b.dataset.b.slice(1)]; if(!o) return; if(!arLeft('npc')) return toast('今天的对战次数用完了，0 点刷新'); const ng=npcGm(o.team);
    startBattle({cnt:'npc',kind:'npc',foe:o.team[0],foes:o.team.map((x,i)=>({...x,gm:ng&&ng.ix===i?ng.gm:undefined})),reward:o.r,title:o.n,av:npcAv(o),onWin:()=>{ o.done=1; return npcRate(o.rating); }}); });
}
function duoCard(){
  if(S.tl<DUO_LV&&!DEVALL()) return `<div class="card"><div class="row cbn" style="--bg:url(${XART.arena})"><h2 style="margin:0">2v2 双打</h2></div><div class="muted">训练家 Lv${DUO_LV} 开放（你现在 Lv${S.tl}）。</div></div>`;
  if(!S.duos||S.duosDay!==today()||S.duos[0].rating===undefined||S.duosVer!==2) genDuos();
  const left=arLeft('duo'), nmin=Math.min(...S.duos.map(o=>o.team.length)), nmax=Math.max(...S.duos.map(o=>o.team.length));
  return `<div class="card duocard"><div class="row cbn" style="justify-content:space-between;--bg:url(${XART.arena})"><h2 style="margin:0">2v2 双打</h2><button class="btn alt" id="dref">刷新对手（${refTxt('rd')}）</button></div>
    ${arStats('duo','rd')}
    <div class="duorule"><b>2v2 双打规则</b><div class="duorn"><div><b>2 名</b><small>对方训练家</small></div><div><b>${nmin===nmax?nmin:nmin+'–'+nmax} 只</b><small>对方宝可梦</small></div><div><b>2 只</b><small>最少携带</small></div><div><b>6 只</b><small>队伍上限（全部能上场）</small></div></div><div class="muted">两边场上各 2 只，每回合给两只各选招式和目标；前 2 只先出场，倒下后换后备。</div></div>
    <div class="chlist">${S.duos.map((o,i)=>{ const [a1,a2]=duoAvs(o), nm=o.n.replace(/（.*）$/,''), [p1,p2]=nm.split(' & '), ri=rankInfo(o.rating), df=arDiff(o.team);
      return chCard({tier:'duo',ac:RANKC[ri.n]||'#3f8a4a',st:o.done?'done':left?'open':'lock',stTxt:o.done?'已击败':left?'可挑战':'今天打满了',k:`${ri.n}${ri.d?' '+ri.d:''} 组合`,k2:'双人组合',
        av:`<span class="duoav"><span>${avImg(a1,64)}<small>${p1||''}</small></span><i class="duoamp">&amp;</i><span>${avImg(a2,64)}<small>${p2||''}</small></span></span>`,name:nm,tags:`<span class="chtag">${ri.n}${ri.d?' '+ri.d:''}</span>`,
        sub:`2 名训练家 · ${o.team.length} 只宝可梦 · 平均 Lv${arAvg(o.team)} · 组合积分 <b>${o.rating}</b>`,
        team:o.team.map((x,j)=>chMon(x.id,x.lv,`<i class="chpos ${j<2?'lead':''}">${j<2?'首发':'后备'}</i>${x.shiny?'<i class="chshx">✦</i>':''}`)).join(''),teamH:'出战阵容',teamN:`前 2 只首发`,
        side:`<div class="chrw"><b>胜利奖励</b><span>${rtextH(o.r)}</span><small>打赢还会加段位分</small></div><div class="ardf" style="--dc:${df[1]}"><small>预计难度</small><b>${df[0]}</b><small class="muted">对手平均 Lv${arAvg(o.team)} · 你 Lv${teamAvgLv()}</small></div>`,
        btn:`<button class="btn red" data-duo="${i}" ${left?'':'disabled'}>${left?'双打对战':'今天打满了'}</button>`}); }).join('')}</div></div>`;
}
function bindDuo(){ const r=$('#dref'); if(r) r.onclick=()=>{ if(!refPay('rd')) return; genDuos(); render(); }; document.querySelectorAll('[data-duo]').forEach(b=>b.onclick=()=>{ const o=S.duos[+b.dataset.duo]; if(!arLeft('duo')) return toast('今天的对战次数用完了，0 点刷新'); const ng=npcGm(o.team);
  startDouble(o.n,o.team,o.r,o.rating,()=>{ o.done=1; },undefined,'duo',{gm:o.gm,items:o.items,gk:ng&&ng.gm.k,gt:ng&&ng.gm.t,av:npcAv(o)}); }); }
function startDouble(title,team,reward,rating,onWin,onLose,ckey,opts){
  fixTeam(); const pm=opts&&opts.partyMons, mine=pm||S.team.map(mon).filter(m=>m&&!isBusy(m)&&!isFnt(m)).slice(0,6);   /* 真人对战（opts.partyMons）：用指定的那几只（复制品），全部回满 */   /* 双打队伍 6 只全部可以上场（Kris 2026-11-29） */ if(mine.length<2) return toast(S.team.map(mon).some(m=>m&&isFnt(m))?'2v2 需要至少 2 只能上场的宝可梦：倒下的先到「培养 → 宝可梦中心」治疗':'2v2 需要队伍里至少 2 只宝可梦（到「队伍」里再加）');
  if(ckey) cnt()[ckey]=(cnt()[ckey]||0)+1;
  D={title,reward,rate:rating,onWin,onLose,party:mine.map(real=>{ gOf(real); const mvs=getMoves(real).slice(); const me={...real}; delete me.tera; return {real,me,mh:pm?maxhp(real):Math.max(1,Math.round(maxhp(real)*monHpR(real))),mx:maxhp(real),mvs,pp:mvs.map(i=>pm?ppMax(real,i):ppLeft(real,i))}; }),foes:team.map(f=>({...f,g:gRoll(f.id),fx:maxhp(f),fh:maxhp(f),fmv:f.mv?f.mv.filter(x=>MV[x]).slice(0,4):initMoves(f.id,f.lv)})),   /* 双打也认指定招式（Kris 2026-11-29） */
    my:[0,1],fo:[0,1],nm:2,nf:2,log:[`${title} 想要对战！`],over:null,sel:[],pm:null,part:new Set([0,1]),xp:0,turns:0,av:(opts&&opts.av)||null};   /* av：对方训练家的人物图（开场进场、打赢后走出来，和单打一样） */
  D.used={}; D.gu={}; D.foeItems=opts&&opts.items?opts.items.slice():null;
  if(opts&&opts.gk){ const fs=D.foes; let ix=-1; for(let i=fs.length-1;i>=0;i--){ if((opts.gk!=='mega'||MEGA[fs[i].id])&&(opts.gk!=='dyn'||!NODYN.has(fs[i].id))){ ix=i; break; } } if(ix>=0) fs[ix].gm={k:opts.gk,t:opts.gk==='tera'&&opts.gt&&CHART[opts.gt]?opts.gt:null}; }
  else if(opts&&opts.gm) D.foes[D.foes.length-1].gm={k:opts.gm};
  D.foes.forEach(f=>{ S.seen=S.seen||{}; S.seen[f.id]=1; }); B=null; D.__wxStart=1; D.fo.forEach(i=>wxEnter(D.foes[i].id,false,D.foes[i])); D.log.push(`就决定是你了！${D.my.filter(i=>i>=0).map(i=>SP[D.party[i].me.id][0]).join('、')}！`); D.my.forEach(i=>wxEnter(D.party[i].me.id,true,D.party[i].me)); D.__wxStart=0; if(opts&&opts.init) try{ opts.init(D); }catch(e){ console.error(e); }   /* 开战前的设定：出战队伍选完、真的开打时才跑（Kris 2026-11-27） */
  { const L=D.log, j=L.findIndex(t=>/^就决定是你了/.test(t)); if(j>=0){ const isWx=t=>/天气|下起|大雨|阳光|日照|沙暴|冰雹|下雪|场地|乱流|雾|风/.test(t), before=L.slice(0,j), after=L.slice(j+1);
      const fld=after.filter(t=>/^对方的 .+ (召来了|展开了)/.test(t)), ab=before.filter(t=>/^对方的 .+ 的特性：/.test(t)&&!isWx(t));
      D.log=[...before.filter(t=>!ab.includes(t)),...fld,L[j],...ab,...after.filter(t=>!fld.includes(t))]; } }   /* 开场顺序（Kris 2026-11-30）：出现 → 场地 / 天气 → 就决定是你了 → 对方的特性 */ $('#modal').hidden=false; dRender(); }
const dAlive=side=>(side==='m'?D.my:D.fo).map((i,s)=>[i,s]).filter(([i])=>i>=0&&(side==='m'?D.party[i].mh:D.foes[i].fh)>0);
function dCur(){ return dAlive('m').find(([i,s])=>!D.sel.some(x=>x.slot===s)); }
function dRender(){
  const d=D, cur=!d.over&&!d.shift&&dCur(), pickT=cur&&d.pm!==null, actSlot=cur?cur[1]:-1, actPi=cur?cur[0]:-1;
  d.__last=d.__last||{}; const mon_=(side,slot)=>{ let i=(side==='m'?d.my:d.fo)[slot]; if(i>=0) d.__last[side+slot]=i; else if(!d.raid&&d.__last[side+slot]!=null){ i=d.__last[side+slot]; const o0=side==='m'?d.party[i]:d.foes[i]; if(!o0||(side==='m'?o0.mh:o0.fh)>0) return null; } else return null;   /* 倒下了、没有替补：状态栏变灰留着（Kris 2026-12-23） */ const o=side==='m'?d.party[i]:d.foes[i], hp=side==='m'?o.mh:o.fh, mx=side==='m'?o.mx:o.fx, id=side==='m'?o.me.id:o.id, lv=side==='m'?o.me.lv:o.lv, sh=side==='m'?o.real.shiny:o.shiny, g=side==='m'?o.real.g:o.g; return {o,i,hp,mx,id,lv,sh,g,dy:o.dyn||0,te:side==='m'?o.me.tera:o.tera,q:Math.max(0,Math.round(100*hp/mx))}; };
  const ord=d.raid?{}:dOrder(d), foc=pickT?dFocus(d):{}, am=pickT&&!d.raid?dAllyMv(d):'', pSlot=am?dPartnerSlot(d):-1, allyT=!!am&&pSlot>=0, pickF=pickT&&am!=='ally';   /* 帮助这类招式只能选队友；治愈波动、花疗队友对手都能选 */
  const sprite=(side,slot)=>{ const m=mon_(side,slot); if(!m) return ''; const back=side==='m'?spb(m.id,m.sh):null, tgp=pickF&&side==='f'&&m.hp>0, tga=allyT&&side==='m'&&slot===pSlot&&m.hp>0, act=!d.raid&&side==='m'&&slot===actSlot&&m.hp>0; return `<div class="gsp d${side}${slot} ${side==='m'&&d.raid&&typeof RD!=='undefined'&&RD.slot===slot?'rdme':''} ${m.hp<=0?'dn':''} ${m.dy>0?'dyn':''} ${m.te?'tera':''} ${tgp||tga?'tgpick':''} ${tga?'tgally':''} ${act?'act':''} ${(side==='m'?m.o.me:m.o).prot?'prot':''} ${tgp&&foc[slot]?'focus':''}" ${tgp?`data-d="tg:${slot}" role="button" aria-label="攻击 ${SP[m.id][0]}"`:tga?`data-d="tga" role="button" aria-label="对队友 ${SP[m.id][0]} 使用"`:''}>${d.raid?'':`<span class="gslot ${side} ${side}${slot}" aria-hidden="true">${side==='f'?'对方':'我方'}${slot+1}</span>`}${tgp?`<span class="gtgl ${side}${slot}" aria-hidden="true">目标 ${slot+1}</span>`:tga?'<span class="gtgl ally" aria-hidden="true">队友</span>':act&&!pickT?'<span class="gtgl act" aria-hidden="true">行动中</span>':''}<i class="gshd" aria-hidden="true"></i><img class="gs ${side==='m'&&!back?'flip':''}" data-k="${side==='m'?2.0:1.4}" src="${back||spf(m.id,m.sh)}" alt=""></div>`; };
  const info=(side,slot)=>{ const m=mon_(side,slot); if(!m) return ''; const canPick=side==='f'&&pickF&&m.hp>0, canAlly=allyT&&side==='m'&&slot===pSlot&&m.hp>0; const tagH=`${m.hp<=0&&!d.raid?'<span class="tag dntag">倒下</span>':''}${stTags(side==='m'?m.o.me:m.o)}${m.dy>0?`<span class="tag r4">${GMX[m.id]?'超极巨':'极巨'}</span>`:''}${m.te&&!OGTF.has(m.id)?`<span class="tag r3">${teraIc(m.te,14)}太晶 ${m.te}</span>`:''}${(side==='m'&&m.o.me.id!==m.o.real.id)||(side==='f'&&m.o.gm&&m.o.gm.used&&m.o.gm.k==='mega')?`<span class="tag r3">${(side==='m'&&fcTag(m.o.me.id))||(side==='m'&&m.o.me.id===10117?'羁绊变身':side==='m'&&m.o.me.id===10182?'群聚变形':side==='m'&&(m.o.me.id===10022||m.o.me.id===10023||m.o.me.id===10155||m.o.me.id===10156)?'合体':side==='m'&&m.o.me.id===10157?'究极爆发':side==='m'&&m.o.me.id===10190?'无极巨化':side==='m'&&m.o.me.id===10276?'太晶形态':side==='m'&&m.o.me.id===10277?teraIc('星晶',14)+'星晶形态':'Mega')}</span>`:''}`;
    return `<div class="ginfo d${side}${slot} ${m.hp<=0?'dn':''} ${side==='m'&&slot===actSlot&&!pickT?'act':''} ${side==='m'&&slot===actSlot&&pickT?'act':''} ${canPick||canAlly?'pickable':''}" ${canPick?`data-d="tg:${slot}" role="button" tabindex="0" aria-label="攻击 ${SP[m.id][0]}"`:canAlly?`data-d="tga" role="button" tabindex="0" aria-label="对队友 ${SP[m.id][0]} 使用"`:''}>${side==='m'&&d.raid&&d.raid.names?`<span class="rdwho ${typeof RD!=='undefined'&&RD.slot===slot?'me':''}">${typeof RD!=='undefined'&&RD.slot===slot?'你':pvlEscH(d.raid.names[slot]||'')}</span>`:''}<div class="gn"><b>${SP[m.id][0]}${gSym(m.g)}</b>${d.raid&&side==='f'?`<span class="rdty">${[SP[m.id][2],SP[m.id][8]].filter(Boolean).map(t=>`<i class="gty" style="background:${TYC[t]||'#888'}">${t}</i>`).join('')}</span>`:''}${d.raid?'':`<i class="dslot ${side} ${side}${slot}">${side==='f'?'对方':'我方'}${slot+1}</i>`}${ord[side+slot]&&m.hp>0?`<i class="dord" title="行动顺序：第 ${ord[side+slot]} 个出手（按速度算，先制招式会更早）">${'①②③④'[ord[side+slot]-1]}</i>`:''}<span>Lv${m.lv}</span></div><div class="gmi">${side==='f'&&pickF&&foc[slot]?'<span class="tag dfoc">集中攻击</span>':''}${tagH}</div>${side==='m'?`<div class="ghr"><span class="hpl">HP</span><div class="ghp"><i class="${m.q>50?'g':m.q>20?'y':'r'}" style="width:${m.q}%"></i></div><span class="gn small"><span></span><span>${Math.max(0,m.hp)} / ${m.mx}</span></span></div>`:d.raid?`<div class="ghp"><i class="${m.q>50?'g':m.q>20?'y':'r'}" style="width:${m.q}%"></i></div>`:`<div class="ghr"><span class="hpl">HP</span><div class="ghp"><i class="${m.q>50?'g':m.q>20?'y':'r'}" style="width:${m.q}%"></i></div><span class="ghpv">${m.q}%</span></div>`}${side==='m'?'':`${d.raid?`<div class="rdbhp"><b>${m.q}%</b><span>${gFmt(Math.max(0,m.hp))} / ${gFmt(m.mx)}</span><small>全队共享 HP</small></div><div class="rdbst">${rdDots(d)}<span>第 <b>${d.turns||0}</b> 回合</span>${d.wx?`<span class="wxtag" title="${WXN[d.wx][2]}">天气：${WXN[d.wx][0]}${d.wxT?` · 剩 ${d.wxT} 回合`:''}</span>`:''}</div>`:''}`}</div>`; };
  let right='', dAsk='', dLeft='', dPop=''; topUp();
  const dPopBox=(title,body)=>`<div class="plpop bpop" data-dpx="1"><div class="plbox"><div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">${title}</b><button class="btn alt" data-d="menu:main">关闭</button></div>${body}</div></div>`;   /* 双打的背包、宝可梦也改成弹窗（和单打一样，Kris 2026-10-31） */
  const D_RUNI='<svg class="gbi" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1v14" stroke="#1f2a1c" stroke-width="2"/><path d="M5 2h8l-2 3 2 3H5z" fill="#fff" stroke="#1f2a1c" stroke-width="1.5"/></svg>';
  const dMain=on=>`<div class="gmenu gmain"><button class="gb ${on==='fight'?'on':''}" data-d="menu:${on==='fight'?'main':'fight'}"><span class="gbi tri">${on==='fight'?'◀':'▶'}</span><span>${on==='fight'?'返回':'战斗'}</span></button><button class="gb ${on==='bag'?'on':''}" data-d="menu:bag"><span class="gbi">${pxIcon('items')}</span><span>背包</span></button><button class="gb ${on==='party'?'on':''}" data-d="menu:party"><span class="gbi">${iImg('ball',20)}</span><span>宝可梦</span></button><button class="gb" data-d="run">${D_RUNI}<span>认输</span></button></div>`; const menu=d.menu||'main', has=k=>(S.items[k]||0)>0;
  if(d.over) right=`<div class="gmenu"><button class="gb" data-d="close">关闭</button></div>`;
  else if(cur&&d.pm===null&&menu==='main'){ dAsk=`${SP[d.party[cur[0]].me.id][0]} 要做什么？${d.raid?'':`（第 ${actSlot+1} 只）`}`; right=dMain('main'); }
  else if(cur&&d.pm===null&&menu==='bag'){ const DI=['heal','healp','revive','pp','pp1','g2c','xatk','xdef','xspd']; dAsk=`${SP[d.party[cur[0]].me.id][0]} 要用什么道具？${d.raid?'':`（第 ${actSlot+1} 只）`}`; right=dMain('bag'); dPop=dPopBox('背包',`<div class="gmoves bag">${BI.map(([k,,t])=>{ const ok=biOK(k), n=S.items[k]||0, sup=DI.includes(t); return `<button class="gb mv" data-d="i:${k}" ${(ok&&n>0&&sup)?'':'disabled'}><b>${iImg(k,22)} ${ITEMS[k][0]} ×${n}</b><small>${!ok?biNeed(k):sup?ITEMS[k][1]:'双打里暂时不能用'}</small></button>`; }).join('')}</div>`); }
  else if(cur&&d.pm===null&&menu==='party'){ dAsk=`${SP[d.party[cur[0]].me.id][0]} 要换成哪一只？${d.raid?'':`（第 ${actSlot+1} 只）`}`; right=dMain('party'); dPop=dPopBox('宝可梦',`<div class="gparty">${d.party.map((p,i)=>{ const q=Math.max(0,Math.round(100*p.mh/p.mx)), on=d.my.includes(i); return `<button class="gpm ${on?'cur':''} ${p.mh<=0?'down':''}" data-d="sw:${i}" ${(on||p.mh<=0)?'disabled':''}><img src="${spfM(p.me,p.real.shiny)}" alt=""><span><span class="gpn"><b>${SP[p.me.id][0]}</b><em>Lv${p.me.lv}${on?' · 出战中':''}</em></span><span class="ghp s"><i class="${q>50?'g':q>20?'y':'r'}" style="width:${q}%"></i></span><small>${Math.max(0,p.mh)}/${p.mx}</small></span></button>`; }).join('')}</div><div class="muted" style="margin-top:6px">换人会用掉这只的这回合</div>`); }
  else if(cur){ const [pi]=cur, p=d.party[pi];
    if(d.pm===null){ dAsk=`${SP[p.me.id][0]} 用什么招式？${d.raid?'':`（第 ${actSlot+1} 只）`}`; dLeft=`<div class="gleft"><div class="gmoves">${p.mvs.map((id,i)=>{ const s=dShown(p,i,p.zOn); return mvBtn({...s,__me:p.me},id,p.pp[i],`data-d="mv:${i}"`,(r=>`<span class="mvr r-${r[0]}">${r[1]}</span>`)(s.tag?['one','单体']:mvRange(s.id))); }).join('')}</div><div class="gim">${dGimHtml(p)}</div></div>`; right=dMain('fight'); }
    else if(am==='ally'&&allyT){ const q=d.party[d.my[pSlot]]; dAsk=`选择队友：点场上发光的 ${SP[q.me.id][0]}、它的状态卡片，或右边的按钮`; right=`<div class="gmenu gmain dtgm"><button class="gb mv dtgb" data-d="tga"><b><i class="dslot m m${pSlot}">我方${pSlot+1}</i>${SP[q.me.id][0]}</b><small>队友 · HP ${Math.max(0,Math.round(100*q.mh/q.mx))}%</small></button><button class="gb" data-d="back"><span class="gbi tri">◀</span><span>重选招式</span></button></div>`; }
    else { const fc=dFocus(d); dAsk=allyT?'选择目标：点场上发光的对手或队友、状态卡片，或右边的按钮':'选择攻击目标：点场上发光的对手、状态卡片，或右边的按钮'; right=`<div class="gmenu gmain dtgm">${dAlive('f').map(([fi,fs])=>`<button class="gb mv dtgb" data-d="tg:${fs}"><b><i class="dslot f f${fs}">对方${fs+1}</i>${SP[d.foes[fi].id][0]}</b><small>HP ${Math.max(0,Math.round(100*d.foes[fi].fh/d.foes[fi].fx))}%${fc[fs]?' · <em class="dfoc">集中攻击</em>':''}</small></button>`).join('')}${allyT?(q=>`<button class="gb mv dtgb" data-d="tga"><b><i class="dslot m m${pSlot}">我方${pSlot+1}</i>${SP[q.me.id][0]}</b><small>队友 · HP ${Math.max(0,Math.round(100*q.mh/q.mx))}%</small></button>`)(d.party[d.my[pSlot]]):''}<button class="gb" data-d="back"><span class="gbi tri">◀</span><span>重选招式</span></button></div>`; } }
  if(!cur&&!d.over) right=`<div class="muted">……</div>`;
  const dots=d.raid?rdDots(d):`<span class="muted" style="font-size:12px">对方还剩 ${d.foes.filter(f=>f.fh>0).length} 只 · 我方还剩 ${d.party.filter(x=>x.mh>0).length} 只</span>`;
  $('#battle').innerHTML=`<div class="row ${d.raid?'rdtopr':''}" style="justify-content:space-between"><b style="font:16px var(--pix)">${d.title}</b><span class="row" style="gap:8px">${dots}<span class="tag">${d.raid?`组队 ${d.raid.n} 人`:'2v2 双打'}${d.turns?' · 第 '+d.turns+' 回合':''}</span>${d.wx?`<span class="tag r3 wxtag" title="${WXN[d.wx][2]}">天气：${WXN[d.wx][0]}${d.wxT?` · 剩 ${d.wxT} 回合`:''}</span>`:''}</span></div>
  <div class="garena dbl bg-${d.bgk||'arena'} ${d.wx?'wx-'+d.wx:''} ${d.raid?'raid rn'+d.my.length:''} ${pickT&&!d.raid?'picking':''}">${d.raid||d.over?'':dOrdBar(d,ord,mon_)}${d.fo.map((x,s)=>`<div class="gplat df${s}"></div>`).join('')}${d.my.map((x,s)=>`<div class="gplat dm${s}"></div>`).join('')}${d.fo.map((x,s)=>sprite('f',s)).join('')}${d.my.map((x,s)=>sprite('m',s)).join('')}${d.fo.map((x,s)=>info('f',s)).join('')}${d.my.map((x,s)=>info('m',s)).join('')}${d.raid?rdTeamHtml(d):''}</div>
  <div class="gpanel sg">${dLeft||`<div class="gtext" id="dlog"><div class="gsc">${d.raid?rdLogHtml(d):d.log.map(l=>`<div>${colorLog(l)}</div>`).join('')}${dAsk?`<div class="dask">${dAsk}</div>`:''}</div></div>`}<div class="gright" ${d.busy?'style="opacity:.5;pointer-events:none"':''}>${right}</div></div>${d.shift&&!d.over?dShiftPop(d):''}${dPop}`;
  fitLog($('#dlog')); sizeSprites(); }
/* 双打也一样：每个人出招记一拍（日志到哪一行、全场 HP 和站位），回合算完后一拍一拍放出来 */
const _dRender=dRender;
dRender=function(){ const d=D; if(d&&d.beats&&d.beats.length&&!d.busy){ const bs=d.beats; d.beats=null; return dReplay(d,bs); } if(d&&!d.busy) d.beats=null; return _dRender.apply(this,arguments); };
function dHealBeat(s,sl){ const d=D; if(!d.beats) return; d.beats.push({heal:[s,sl],sv:dSemiNow(),wx:d.wx,ter:d.ter,n:d.log.length,pm:d.party.map(p=>p.mh),fh:d.foes.map(f=>f.fh),my:[...d.my],fo:[...d.fo]}); }   /* 双打用回复道具：也是一拍（Kris 2026-11-20） */
function dBeat(as,asl,ds,dsl){ const d=D; if(!d.beats) return; d.beats.push({as,asl,ds,dsl,sv:dSemiNow(),wx:d.wx,ter:d.ter,n:d.log.length,pm:d.party.map(p=>p.mh),fh:d.foes.map(f=>f.fh),my:[...d.my],fo:[...d.fo]}); }
/* 特效程序里写死的「#battle .gsp.me / .gsp.foe / #bme / #bfoe」，双打放特效时暂时改指到这一拍的两只精灵 */
function dMapSet(M){ window.__dmap=M||null; }
/* 双打特效（Kris 2026-11-18）：特效里很多是过一会儿才去找精灵（setTimeout / requestAnimationFrame / 动画结束事件）。
   范围招式对每只目标各放一次，以前找精灵时对应已经换成最后一只，结果特效全挤在同一只身上、另一只没有。
   现在每次放特效都记住「这一次对应的是哪两只」，之后的计时器、动画事件里也照这个对应去找。 */
let DZM=null;
function dZone(M,fn){ const z0=DZM, p0=window.__dmap; DZM=M; window.__dmap=M; try{ return fn(); } finally{ DZM=z0; window.__dmap=z0||p0; } }
(function(){ const wrap=(cb,M)=>function(){ const z0=DZM, p0=window.__dmap; DZM=M; window.__dmap=M; try{ return cb.apply(this,arguments); } finally{ DZM=z0; window.__dmap=z0||p0; } };
  const st=window.setTimeout, raf=window.requestAnimationFrame, ael=EventTarget.prototype.addEventListener;
  window.setTimeout=function(cb,...a){ return st.call(window,(DZM&&typeof cb==='function')?wrap(cb,DZM):cb,...a); };
  window.requestAnimationFrame=function(cb){ return raf.call(window,(DZM&&typeof cb==='function')?wrap(cb,DZM):cb); };
  EventTarget.prototype.addEventListener=function(t,cb,o){ return ael.call(this,t,(DZM&&typeof cb==='function')?wrap(cb,DZM):cb,o); }; })();
(function(){ const R=s=>{ const M=window.__dmap; if(!M||typeof s!=='string'||!D) return s; return s.replace(/\.gsp\.me(?![\w-])/g,'.gsp.'+M.me).replace(/\.gsp\.foe(?![\w-])/g,'.gsp.'+M.foe).replace(/#bme(?![\w-])/g,'#battle .gsp.'+M.me).replace(/#bfoe(?![\w-])/g,'#battle .gsp.'+M.foe); };
  for(const P of [Document.prototype,Element.prototype]){ const q=P.querySelector, qa=P.querySelectorAll; P.querySelector=function(x){ return q.call(this,R(x)); }; P.querySelectorAll=function(x){ return qa.call(this,R(x)); }; } })();
{ const _dt=dTurn; dTurn=function(){ if(D) D.__slot0={my:[...D.my],fo:[...D.fo],n:D.log.length}; return _dt.apply(this,arguments); }; }   /* 记下这回合开始时场上是谁，回放第一拍用 */
/* 双打的倒下动作（Kris 2026-11-20，和单打一样）：一只一只叫一声，再往下沉、血条框收起 */
function dFaint(kos,done){ kos.forEach(([s,sl])=>{ document.querySelectorAll(`#battle .gsp.d${s}${sl},#battle .ginfo.d${s}${sl}`).forEach(x=>x.classList.remove('dn')); }); let k=0; const one=()=>{ if(k>=kos.length) return done(); const [s,sl,id]=kos[k++], sp=document.querySelector(`#battle .gsp.d${s}${sl}`), fi=document.querySelector(`#battle .ginfo.d${s}${sl}`);
    if(sp) sp.classList.remove('dn'); if(fi) fi.classList.remove('dn'); if(sp&&D) (s==='f'?(D.__frs=D.__frs||[]):(D.__mrs=D.__mrs||[]))[sl]={L:sp.offsetLeft,R:sp.offsetLeft+sp.offsetWidth,T:sp.offsetTop,B:sp.offsetTop+sp.offsetHeight};   /* 记下倒下的位置：战斗结束后训练家站这里（我方全倒输了也一样） */ let fin=false; const drop=()=>{ if(fin) return; fin=true; if(sp) sp.classList.add('fnt'); if(fi) fi.classList.add('fntinfo'); setTimeout(one,560); };
    (window.cryP?window.cryP(id):Promise.resolve()).then(()=>setTimeout(drop,120)); setTimeout(drop,3200); }; one(); }
/* 双打血条也要像单打一样慢慢扣（Kris 2026-11-20）：双打每一拍是整个重画，新的血条直接就是新宽度、没有扣血动画。
   重画前记下每个血条（同一个位置、同一只宝可梦）原来的宽度和 HP 数字，重画后从旧宽度滑到新宽度，数字跟着数 */
function dHpSnap(){ const o={}; document.querySelectorAll('#battle .ginfo').forEach(g=>{ const k=[...g.classList].find(c=>/^d[mf]\d$/.test(c)); const i=g.querySelector('.ghp i'), n=g.querySelector('.gn b'), t=g.querySelector('.gn.small span:last-child'); if(k&&i&&n) o[k]={w:parseFloat(i.style.width)||0,c:i.className,nm:n.textContent,hp:t?parseInt(t.textContent):null}; }); return o; }
function dHpTween(o){ document.querySelectorAll('#battle .ginfo').forEach(g=>{ const k=[...g.classList].find(c=>/^d[mf]\d$/.test(c)), p=k&&o[k], i=g.querySelector('.ghp i'), n=g.querySelector('.gn b'); if(!p||!i||!n||p.nm!==n.textContent) return;
  const w=parseFloat(i.style.width)||0, c=i.className; if(Math.abs(w-p.w)<.01) return; i.style.transition='none'; i.style.width=p.w+'%'; i.className=p.c; void i.offsetWidth; i.style.transition=''; i.style.width=w+'%'; setTimeout(()=>{ i.className=c; },300);
  const t=g.querySelector('.gn.small span:last-child'); if(t&&p.hp!=null){ const m=t.textContent.match(/^(-?\d+) \/ (\d+)$/); if(m&&+m[1]!==p.hp){ const a=p.hp, z=+m[1], mx=m[2], t0=performance.now(); const f=()=>{ if(!t.isConnected) return; const r=Math.min(1,(performance.now()-t0)/300); t.textContent=`${Math.round(a+(z-a)*r)} / ${mx}`; if(r<1) requestAnimationFrame(f); }; t.textContent=`${a} / ${mx}`; requestAnimationFrame(f); } } }); }
function dReplay(d,bs){ d.busy=true; let i=0; const st={over:d.over,shift:d.shift,menu:d.menu}; d.over=null; d.shift=null; d.menu='main';
  let prev=d.hp0||{pm:bs[0].pm,fh:bs[0].fh}; d.hp0=null;   /* 血条先保持出招前的样子，打中、闪完再扣（Kris 2026-11-04） */
  const show=(e,hp,pre)=>{ const r={pm:d.party.map(p=>p.mh),fh:d.foes.map(f=>f.fh),my:d.my,fo:d.fo,log:d.log,wx:d.wx,ter:d.ter}, sl=pre||e; if('wx' in e){ d.wx=e.wx; d.ter=e.ter; }   /* 回放时天气 / 场地也用那一拍当时的（Kris 2026-11-29：急冻鸟刚倒下、回合还没完，火焰鸟的大晴天就先出现了） */   /* pre：出招前场上是谁（被打倒的那只先留在场上挨完这一招、放完特效，才换下去） */
    d.party.forEach((p,k)=>p.mh=hp.pm[k]!=null?hp.pm[k]:e.pm[k]); d.foes.forEach((f,k)=>f.fh=hp.fh[k]!=null?hp.fh[k]:e.fh[k]); d.my=[...sl.my]; d.fo=[...sl.fo]; d.log=r.log.slice(0,e.n); d.__shownN=e.n;
    const hpS=dHpSnap(); _dRender(); dHpTween(hpS); dSemiPaint(e.sv); document.querySelectorAll('#dlog .dask').forEach(x=>x.style.display='none');   /* 回放时不显示「xx 要做什么？」（Kris 2026-11-19） */
    d.party.forEach((p,k)=>p.mh=r.pm[k]); d.foes.forEach((f,k)=>f.fh=r.fh[k]); d.my=r.my; d.fo=r.fo; d.log=r.log; d.wx=r.wx; d.ter=r.ter; };
  const step=()=>{ if(D!==d){ dMapSet(null); return; } if(i>=bs.length){ dMapSet(null); d.__shownN=null; d.__slot0=null; d.busy=false; Object.assign(d,st); return dRender(); }
    const e=bs[i++], hp0=prev, same=e.pm.every((v,k)=>v===hp0.pm[k])&&e.fh.every((v,k)=>v===hp0.fh[k]);
    const pre=i>=2?bs[i-2]:(d.__slot0||null);
    /* 这一拍被打倒的（Kris 2026-11-20）：先把血条扣完、留在场上，叫一声再往下沉，倒下了才换下一只 / 结束 */
    const P0=pre&&pre.my&&pre.fo?pre:e, kos=[]; P0.my.forEach((pi,sl)=>{ if(pi>=0&&hp0.pm[pi]>0&&e.pm[pi]<=0&&d.party[pi]) kos.push(['m',sl,d.party[pi].me.id]); }); P0.fo.forEach((fi,sl)=>{ if(fi>=0&&hp0.fh[fi]>0&&e.fh[fi]<=0&&d.foes[fi]) kos.push(['f',sl,d.foes[fi].id]); });
    /* 「xx 倒下了」那句（和后面的）等倒下动作放完才显示（Kris 2026-11-20） */
    const eH=(()=>{ if(!kos.length||!fxOn()) return e; const s0=pre&&pre.n!=null?pre.n:0; for(let j=s0;j<e.n;j++) if(/倒下了[！。]$/.test(d.log[j])) return {...e,n:j}; return e; })();
    const after=(T,stepT)=>{ if(kos.length&&fxOn()){ setTimeout(()=>{ if(D!==d||!d.busy) return; show(eH,{pm:e.pm,fh:e.fh},P0); try{ dmgPopD(d,e,hp0,pre,P0); }catch(x){} dFaint(kos,()=>{ if(D!==d) return; show(e,{pm:e.pm,fh:e.fh}); setTimeout(step,200); }); },T); return; }
      if(!same) setTimeout(()=>{ if(D===d&&d.busy){ show(e,{pm:e.pm,fh:e.fh}); try{ dmgPopD(d,e,hp0,pre); }catch(x){} } },T); setTimeout(step,stepT); }; show(eH,hp0,pre&&pre.my&&pre.fo?pre:null); { const w=entWait(); if(w>0&&e.as!=null){ logHoldTail('#dlog',pre&&pre.n!=null?pre.n:e.n,e.n); i--; return setTimeout(step,w); } }   /* 双打（Kris 2026-11-18）：以前一招打倒对手时，那只在特效放之前就从画面消失，特效找不到目标就整个没放 */
    if(e.heal){ const [hs,hsl]=e.heal, ix=hs==='m'?e.my[hsl]:e.fo[hsl], o=hs==='m'?d.party[ix]:d.foes[ix], h0=hs==='m'?hp0.pm[ix]:hp0.fh[ix], h1=hs==='m'?e.pm[ix]:e.fh[ix], mx=o?(hs==='m'?o.mx:o.fx):1, q=h=>Math.max(0,Math.round(100*h/mx));
      prev={pm:e.pm,fh:e.fh}; setTimeout(()=>{ if(D!==d||!d.busy) return; show(e,prev); healAnim(document.querySelector(`#battle .ginfo.d${hs}${hsl} .ghp i`),document.querySelector(`#battle .gsp.d${hs}${hsl}`),q(h0),q(h1)); },200);
      return setTimeout(step,fxOn()?1400:700); }   /* 回复：血条慢慢涨上去、发一下绿光，之后才出招 */
    prev={pm:e.pm,fh:e.fh};
    if(d.raid&&e.as==='f') (e.tgs||[[e.ds,e.dsl]]).forEach(([ts,tsl])=>{ if(ts!=='m') return; const x=document.querySelector(`#battle .gsp.dm${tsl}`); if(x) x.classList.add('rdtg'); });   /* 组队：Boss 打谁，那只头上出红色目标标记 */
    const a=document.querySelector(`#battle .gsp.d${e.as}${e.asl}`), fromMe=e.as==='m', tg=(e.tgs&&e.tgs.length?e.tgs:[[e.ds,e.dsl,1]]);
    /* 双打招式特效（Kris 2026-11-18）：和单打放同一套特效。特效程序找的是「我方 / 对方」精灵，这里把它们暂时对到这一拍出招和挨打的那两只（dMapSet）；范围招式对每只目标各放一次 */
    const fm=fxOn()?((e.semi&&FXF[e.semi]&&FXDUR[e.semi])?e.semi:e.mv!=null?((e.z&&FXF['z:'+e.z])?'z:'+e.z:(FXDUR[e.mv]?e.mv:null)):null):null, fd=fm&&FXDUR[fm];
    if(e.chg&&!fd){ if(a){ a.classList.remove('lunge','charge'); void a.offsetWidth; a.classList.add('charge'); } return setTimeout(step,900); }   /* 蓄力的那一回合：原地蓄力 */
    if(!fd){ if(a){ a.classList.remove('lunge'); void a.offsetWidth; a.classList.add('lunge'); }
      setTimeout(()=>{ if(D!==d) return; tg.forEach(([s,sl])=>{ const x=document.querySelector(`#battle .gsp.d${s}${sl}`); if(x){ x.classList.remove('hit'); void x.offsetWidth; x.classList.add('hit'); } }); },260);
      return after(560,same?860:1000); }
    const mvn=MV[e.mv]?MV[e.mv][0]:'', isMax=!!(e.z&&/^(超)?极巨/.test(e.z)), contact=!e.z&&((e.cat==='ph'&&!NOCONTACT.has(mvn))||(e.cat==='sp'&&SPCONTACT.has(mvn)));
    const mapOf=([s,sl])=>fromMe?{me:'dm'+e.asl,foe:'d'+s+sl}:{foe:'df'+e.asl,me:'d'+s+sl}, mapTo=t=>dMapSet(mapOf(t));
    mapTo(tg[0]);
    if(a){ a.classList.remove('lunge','charge'); void a.offsetWidth; if(contact&&!isMax) setTimeout(()=>{ if(D===d) dZone(mapOf(tg[0]),()=>fxDash(a,fromMe,Math.max(140,fd.hit-120),fd.hold||140)); },100); else a.classList.add(isMax||e.cat!=='ph'?'charge':'lunge'); }
    if(MV[e.mv]) fxTint(FXTY[e.mv]||MV[e.mv][1],fd.total);
    setTimeout(()=>{ if(D!==d) return; tg.forEach(t=>dZone(mapOf(t),()=>fxPlay(fm,fromMe))); mapTo(tg[0]); },180);   /* 每只目标各自记住对应，特效不会全挤到最后一只身上 */
    const bdur=e.cat==='st'?0:Math.max(0,...tg.map(t=>blinkN(t[2])*140));   /* 闪烁和命中音效等特效放完才来（Kris 2026-11-20）；闪完才扣血、换下倒下的（重画会把闪烁切掉） */
    setTimeout(()=>{ if(D!==d) return; tg.forEach(([s,sl,mm])=>{ const n=e.cat==='st'?0:blinkN(mm); if(n) blink(`#battle .gsp.d${s}${sl}`,n); }); },fd.total+180);
    after(fd.total+180+bdur,fd.total+420+bdur); };
  step(); }
/* 双打的天气特性：和单打一样，出场就改天气，沙暴 / 冰雹每回合结束时伤害场上所有不免疫的宝可梦 */
function dWxEnd(){ const d=D, w=d.wx; if(w!=='sand'&&w!=='hail') return; const imm=w==='sand'?['岩石','地面','钢']:['冰'], pn=WXN[w][0], hurt=o=>!isDgId(o.id)&&(o.tera?!imm.includes(o.tera):!imm.some(t=>hasTy(o,t))); let any=0;
  dAlive('m').forEach(([pi,sl])=>{ const p=d.party[pi]; if(!hurt(p.me)) return; const x=Math.max(1,Math.floor(p.mx/16)); p.mh=Math.max(0,p.mh-x); d.log.push(`${pn}伤害了 ${SP[p.me.id][0]}（-${x}）`); any=1;
    if(p.mh<=0){ p.me._chg=0; p.me._semi=0; d.log.push(`${SP[p.me.id][0]} 倒下了。`); dMyDown(sl); } });
  dAlive('f').forEach(([fi,fs])=>{ const f=d.foes[fi]; if(!hurt(f)) return; const x=Math.max(1,Math.floor(f.fx/16)); f.fh=Math.max(0,f.fh-x); d.log.push(`${pn}伤害了对方的 ${SP[f.id][0]}（-${x}）`); any=1;
    if(f.fh<=0){ d.log.push(`对方的 ${SP[f.id][0]} 倒下了！`); d.xp+=f.lv*9+10; d.fo[fs]=-1; d.need=d.need||[]; if(d.nf+d.need.length<d.foes.length) d.need.push(fs); } });
  if(any) dBeat(null,0,null,0);
  if(!dAlive('f').length&&d.nf>=d.foes.length) return dWin();   /* 对方还有没派出来的就还没赢（Kris 2026-11-20：两只同时被打倒、只剩一只没派时，以前直接算赢了） */
  if(!dAnyM()){ d.log.push('队伍全部倒下了……眼前一片漆黑！'); d.over='lose'; d.whiteout=1; if(d.onLose) d.onLose(); } }
/* 双打的变身 / Z 招式 / 道具 / 对方王牌特殊能力：和单打同一套规则（每只宝可梦各自可以变身一次、一只只能选一种：Mega、极巨化、太晶化、Z 招式；变身在选招前生效） */
function dRevertDyn(p){ if(p&&p.me){ p.me._chg=0; p.me._semi=0; } if(p.dyn>0){ p.dyn=0; p.mx=maxhp(p.me); p.mh=Math.min(p.mx,Math.ceil(p.mh/1.5)); } p.zOn=false; }
function dShown(p,i,z){ const base=ivyTy(plain(p.mvs[i]),p.me); if(p.dyn>0&&base.pow>0) return {...base,name:gmxName(p.me.id,base.type),pow:gmxPow(p.me.id,base.type,base.pow),acc:101,tag:gmxOn(p.me.id,base.type)?'超极巨招式':'极巨招式'};
  if(z&&base.pow>0){ const zc=ZC[zcOf(p.real)]; if(zc&&zc.t===base.type&&(!zc.sp||zc.sp.includes(p.real.id))) return zc.sp?{...base,name:zc.mv,pow:zc.pw,acc:101,tag:'Z招式'}:{...base,name:ZN[base.type],pow:zPow(base.pow),acc:101,tag:'Z招式'}; } return base; }
/* 变身按钮的字要短，详细说明放在鼠标悬停提示里（Kris 2026-10-27）：Mega、极巨、太晶：属性、Z 招式 */
const gimMegaLbl=(id,f)=>f===10077||f===10078?'原始':((MEGA[id]||[]).length>1?'Mega '+SP[f][0].slice(-1):'Mega');
const gimTt=t=>t?` title="${t}"`:'';
function dGimHtml(p){ const d=D, has=k=>(S.items[k]||0)>0, mon=p.real, zu=zUsable({mon,mvs:p.mvs});
  return [...(MEGA[mon.id]||[]).map(f=>{ const st=FORM_STONE[f], ok=(!st||(mon.held===st||mon.ms===st||mon.sig===st))&&!megaNeedMv(mon,f); return `<button class="btn g" data-d="mega:${f}" ${!d.gu[mon.uid]&&p.me.id===(f===10301?10182:mon.id)&&has('megaring')&&ok&&gimSel(mon)==='mega'?'':'disabled'}>${gimMegaLbl(mon.id,f)}</button>`.replace('<button ',`<button${gimTt(ok?`${f===10077||f===10078?'原始回归':'Mega 进化'} → ${SP[f][0]}`:(st?`要携带${ITEMS[st][0]}`:((mon.ms&&STONES[mon.ms]||mon.held&&STONES[mon.held])&&(getMoves(mon)||[]).includes(620)?'携带超级石时不能 Mega 进化，先拿下超级石':'要学会画龙点睛，而且不能携带超级石')))} `); }),
   `<button class="btn g" data-d="dyn" ${!d.gu[mon.uid]&&!p.zOn&&has('dynaband')&&gimOK('dyn')&&gimSel(mon)==='dyn'?'':'disabled'} ${gimTt(gimOK('dyn')?'极巨化：HP ×1.5，技能变成极巨招式（3 回合）':gimNeed('dyn'))}>极巨</button>`,
   `<button class="btn g" data-d="tera" ${!d.gu[mon.uid]&&has('teraorb')&&gimOK('tera')&&gimSel(mon)==='tera'?'':'disabled'} ${gimTt(gimOK('tera')?`${OGT[mon.id]?`变成「${ogFormNm(mon.id)}」：`:'太晶化：'}变成 ${teraOf(mon)} 属性，该属性技能 ×2`:gimNeed('tera'))}>${OGT[mon.id]?ogFormNm(mon.id):`太晶：${teraOf(mon)}`}</button>`,
   `<button class="btn g ${p.zOn?'':'alt'}" data-d="z" ${!d.gu[mon.uid]&&!(p.dyn>0)&&has('zring')&&zu&&!bbIs(mon)?'':'disabled'}${gimTt(d.gu[mon.uid]==='z'?'这场已经用过了':d.gu[mon.uid]?'这只已经变身了':!zu?'要携带对应 Z 纯晶':'开启后，下一个对应属性的招式变成 Z 招式')}>${d.gu[mon.uid]==='z'?'Z 已用':p.zOn?'Z 已开启':'Z 招式'}</button>`].join(''); }
function dGimmick(m){ const d=D, c=dCur(); if(!c||d.over||d.shift) return; const p=d.party[c[0]], nm=SP[p.me.id][0]; d.menu='fight';
  if(m.startsWith('mega:')){ const f=+m.slice(5), st=FORM_STONE[f]; if(d.gu[p.real.uid]||p.me.id!==(f===10301?10182:p.real.id)||(st&&(p.real.held!==st&&p.real.ms!==st&&p.real.sig!==st))||megaNeedMv(p.real,f)) return; d.gu[p.real.uid]='mega'; (S.megaSeen=S.megaSeen||{})[f]=1; p.zOn=false; p.me={...p.me,id:f}; wxEnter(f,true); p.mx=maxhp(p.me); p.mh=Math.min(p.mx,p.mh); d.log.push(f===10077||f===10078?`${nm} 的宝珠在发光……原始回归成了 ${SP[f][0]}！`:`${nm} 的超级石在发光……Mega 进化成了 ${SP[f][0]}！`); }
  else if(m==='dyn'){ if(!gimOK('dyn')||d.gu[p.real.uid]||p.zOn) return; d.gu[p.real.uid]='dyn'; p.dyn=3; p.mx=Math.floor(p.mx*1.5); p.mh=Math.floor(p.mh*1.5); d.log.push(`${nm} ${GMX[p.me.id]?'超极巨化了':'巨大化了'}！HP 变成 1.5 倍，技能变成极巨招式（3 回合）`); }
  else if(m==='tera'){ if(!gimOK('tera')||d.gu[p.real.uid]) return; d.gu[p.real.uid]='tera'; p.zOn=false; p.me.tera=p.real.tera||SP[p.real.id][2]; d.log.push(`${nm} 太晶化了！变成 ${p.me.tera} 属性，${p.me.tera} 系技能威力 ×2`); }
  else if(m==='z'){ if(d.gu[p.real.uid]||p.dyn>0) return; p.zOn=!p.zOn; }
  dRender(); }
function dFoeGim(f){ const d=D, g=f.gm; if(!g||g.used) return; g.used=1; const nm=SP[f.id][0];
  if(g.k==='mega'){ const fs=MEGA[f.id]; if(!fs) return; const r=f.fh/f.fx; f.id=fs[Math.floor(Math.random()*fs.length)]; d.log.push(`对方的 ${nm} 的超级石在发光……Mega 进化成了 ${SP[f.id][0]}！`); wxEnter(f.id,false,f); f.fx=maxhp(f); f.fh=Math.max(1,Math.ceil(r*f.fx)); }
  else if(g.k==='dyn'){ f.dyn=3; f.fx=Math.floor(f.fx*1.5); f.fh=Math.floor(f.fh*1.5); d.log.push(`对方的 ${nm} ${GMX[f.id]?'超极巨化了':'巨大化了'}！HP 变成 1.5 倍，技能变成极巨招式（3 回合）`); }
  else if(g.k==='tera'){ f.tera=g.t||SP[f.id][2]; d.log.push(`对方的 ${nm} 太晶化了！变成 ${f.tera} 属性，${f.tera} 系技能威力 ×2`); }
  else if(g.k==='z'){ f.zNow=1; d.log.push(`对方的 ${nm} 摆出了 Z 力量的姿势！`); } }
function dFoeSh(f,mv){ if(f.zNow){ f.zNow=0; const best=f.fmv.map(plain).sort((x,y)=>y.pow-x.pow)[0]; D.log.push('对方全身充满了 Z 力量！'); return {...best,name:ZN[best.type],pow:zPow(best.pow),acc:101,tag:'Z招式'}; }
  const base=plain(mv); return f.dyn>0&&base.pow>0?{...base,name:gmxName(f.id,base.type),pow:gmxPow(f.id,base.type,base.pow),acc:101,tag:gmxOn(f.id,base.type)?'超极巨招式':'极巨招式'}:base; }
/* 招式按钮（Kris 2026-12-19 对战画面改版）：属性颜色底、属性图标、物理 / 特殊 / 变化小标、威力在第二行、PP 在右下角 */
const mvBtn=(s,id,pp,attr,note)=>{ const t=s.type, cat=catName(s.id), pw=s.pow?((window.MVNOTE&&MVNOTE[s.id]&&!s.tag||s.id===447||s.id===67)?'—':s.pow):'', inf=isDgMv(id), mx=MV[id][4], low=!inf&&pp<=Math.max(1,Math.floor(mx/4));
  return `<button class="gb mv mvb" ${attr} ${pp>0?'':'disabled'} style="--tc:${TYC[t]||'#8a8a8a'}"><b>${s.name}${SIG[id]?' <span class="tag r4">专属</span>':''}${gemTag(s.__me,s)}</b><small class="mvs"><span class="mvty">${tyIcon(t,12)}${t}${!s.tag&&MV2[s.id]?'/'+MV2[s.id]:''}</span><span class="mvc ${cat==='物理'?'ph':cat==='特殊'?'sp':'st'}">${cat}</span>${pw!==''?`<span>威力 ${pw}</span>`:''}${s.tag?`<span>${s.tag}</span>`:''}${note||''}</small><span class="mvpp ${low?'low':''}">PP ${inf?'∞':`${pp}/${mx}`}</span></button>`; };
const gemTag=(me,s)=>me&&me.gem&&GEMS[me.gem]&&GEMS[me.gem]===s.type&&s.pow>0&&!me.gemUsed?` <span class="tag gemt" title="携带${ITEMS[me.gem][0]}：这场战斗第一次使出${s.type}属性的攻击招式，威力 ×1.3">${iImg(me.gem,14)}宝石 ×1.3</span>`:'';   /* 招式上标出宝石加成（Kris 2026-10-30） */
const gemHit=(att,sh)=>{ if(!att||att.gemUsed||!sh.pow||GEMS[att.gem]!==sh.type) return 0; att.gemUsed=1; return 1; };
/* 双打：躲起来的招式（第 1 回合提示、躲在哪里、哪些招式打得中、哪些伤害加倍；照原作，和单打一样） */
const DSEMI={19:['飞上了高空！','在高空中',new Set([16,239,87,327,479,542,614]),new Set([16,239])],291:['潜入了水中！','在水中',new Set([57,250]),new Set([57,250])],91:['钻进了地底！','在地底下',new Set([89,222,90]),new Set([89,222])]};
function dHit(att,def,sh,mine,nm){ if(def._semi&&DSEMI[def._semi]&&!DSEMI[def._semi][2].has(+sh.id)){ if(D.__hl) D.__hl.push([def,0]); D.log.push(`${nm} 使用了 ${sh.name}，但是 ${SP[def.id][0]} ${DSEMI[def._semi][1]}，没有打中`); return 0; } if(def.prot){ if(D.__hl) D.__hl.push([def,0]); D.log.push(`${nm} 使用了 ${sh.name}，但是对方守住了`); return 0; } if(sh.acc<=100&&Math.random()*100>=sh.acc*(abOf(att)===14?1.3:1)*stgMul(att,'acc')/stgMul(def,'eva')){ if(D.__hl) D.__hl.push([def,0]); D.log.push(`${nm} 使用了 ${sh.name}，但是没有命中`); return 0; } const r=dmg(att,def,sh); if(def._semi&&DSEMI[def._semi]&&DSEMI[def._semi][3].has(+sh.id)) r.d*=2; if(D.__hl) D.__hl.push([def,r.m]); if(r.d&&gemHit(att,sh)){ r.d=Math.floor(r.d*1.3); D.log.push(`${ITEMS[att.gem][0]}的力量提高了 ${sh.name} 的威力！`); } { const dh=SC2.hp(def); if(def.endure&&r.d>=dh) r.d=Math.max(0,dh-1); if(typeof hdOn==='function'&&hdOn(def,'hd_sash')&&dh>=SC2.mx(def)&&r.d>=dh&&dh>1){ r.d=dh-1; def.__used=def.held; delete def.held; D.log.push(`${(SC2.mine(def)?'':'对方的 ')+SP[def.id][0]} 用气势披带撑住了！`); } } if(mine&&D.xatk) r.d=Math.floor(r.d*1.5); if(!mine&&D.xdef) r.d=r.d?Math.max(1,Math.floor(r.d*.67)):0; D.log.push(`${nm} 使用了 ${sh.name}，造成 ${r.d} 点伤害`+(r.hits>1?`（连续命中 ${r.hits} 次）`:'')+(r.m>1?'（效果拔群！）':r.m===0?'（没有效果）':r.m<1?'（效果不好）':'')); applySec(SC2,att,def,sh,r.d,SC2.hp(def)-r.d>0); abAfterHit(SC2,att,def,sh,r,SC2.hp(def)-r.d>0); return r.d; }
function dTurn(){
  const d=D, acts=[]; d.turns++; d.beats=[];
  d.sel.forEach(x=>{ if(x.sw!==undefined){ const old=d.party[d.my[x.slot]], nw=d.party[x.sw]; if(!nw||nw.mh<=0||d.my.includes(x.sw)){ d.log.push('换人失败了。'); return; } dRevertDyn(old); d.my[x.slot]=x.sw; if(d.__slot0) d.__slot0.my[x.slot]=x.sw; d.part.add(x.sw); d.log.push(`${SP[old.me.id][0]}，回来！去吧，${SP[nw.me.id][0]}！`);   /* 换人在回合一开始就做完：回放第一拍场上已经是换上来的那只，先放它出场，再轮到别人出招（Kris 2026-11-19） */ wxEnter(nw.me.id,true,nw.me); }
    else if(x.item){ const k=x.item, it=BI.find(y=>y[0]===k), p=d.party[d.my[x.slot]]; if(!it||!(S.items[k]>0)||!biOK(k)) return; const t=it[2], v=it[3], nm=SP[p.me.id][0];
      if(t==='heal'||t==='healp'){ const a=t==='heal'?(v>=9999?p.mx:v):Math.ceil(p.mx*v), cure=healCure(k,p.me); p.mh=Math.min(p.mx,p.mh+a); d.log.push(`使用了${ITEMS[k][0]}，${nm} 回复了 ${a>=p.mx?'全部':a} HP${cure?`，${cure}也治好了`:''}`); dHealBeat('m',x.slot); }
      else if(t==='revive'){ const f=d.party.find(q=>q.mh<=0); if(!f){ d.log.push('没有倒下的宝可梦。'); return; } f.mh=Math.max(1,Math.ceil(f.mx*v)); d.log.push(`使用了${ITEMS[k][0]}，${SP[f.me.id][0]} 复活了！`); }
      else if(t==='pp'){ p.pp=p.pp.map((q,j)=>Math.min(ppMax(p.real,p.mvs[j]),q+v)); d.log.push(`使用了${ITEMS[k][0]}，${nm} 的 PP 回复了`); }
      else if(t==='g2c'){ const c=g2Cure(k,p.me); d.log.push(`使用了${ITEMS[k][0]}，`+(c?`${nm} 的${c}治好了`:'但是没有效果')); }
      else if(t==='pp1'){ const j=x.ppj||0; if(p.mvs[j]){ p.pp=p.pp.slice(); p.pp[j]=Math.min(ppMax(p.real,p.mvs[j]),p.pp[j]+v); d.log.push(`使用了${ITEMS[k][0]}，${nm} 的 ${MV[p.mvs[j]][0]} PP 回复了`); } }
      else if(t==='xatk'){ d.xatk=1; d.log.push(`使用了${ITEMS[k][0]}，我方的攻击提升了！`); }
      else if(t==='xdef'){ d.xdef=1; d.log.push(`使用了${ITEMS[k][0]}，我方的防御提升了！`); }
      else if(t==='xspd'){ d.xspd=1; d.log.push(`使用了${ITEMS[k][0]}，我方的速度提升了！`); }
      S.items[k]--; }
    else acts.push({side:'m',slot:x.slot,mv:x.mv,tg:x.tg,ta:x.ta,z:x.z,who:d.my[x.slot]}); });
  dAlive('f').forEach(([fi,fs])=>{ const al=dAlive('m'); if(!al.length) return; dFoeGim(d.foes[fi]); nmBoostStart2(d,d.foes[fi],fs);   /* 对方变身在回合一开始、出招之前；梦魇自动强化也在这时候 */ const c=dFoeChoose(d.foes[fi],al); acts.push({side:'f',slot:fs,who:fi,mv:c.mv,tg:c.tg,ta:c.ta,skip:c.skip}); });   /* skip：真人对战里对方这一只这回合换人了，不出招 */
  const spd=a=>{ const o=a.side==='m'?d.party[d.my[a.slot]].me:d.foes[d.fo[a.slot]]; return (a.side==='m'&&d.xspd)?1e9:effSpd(o); }, pri=a=>prioOf({id:a.mv});
  acts.sort((a,b)=>pri(b)-pri(a)||spd(b)-spd(a));
  for(const a of acts){ if(d.over) break;
    const ai=(a.side==='m'?d.my:d.fo)[a.slot]; if(ai<0) continue; if(a.who!=null&&a.who!==ai) continue;   /* 这回合倒下后换上来的宝可梦，不会接着用前一只选的招式（Kris 2026-11-28：盖欧卡倒下后烈空坐上来直接用了飞翔） */
    { const o=a.side==='m'?(d.party[ai]||{}).me:d.foes[ai]; if(o&&o._chg){ a.mv=o._chg; if(o._chgT!=null) a.tg=o._chgT; a.z=false; } }   /* 两回合招式的第 2 回合：一定放出蓄好的那招，打第 1 回合选的目标 */ const att=a.side==='m'?d.party[ai]:d.foes[ai], ahp=a.side==='m'?att.mh:att.fh; if(ahp<=0) continue;
    if(a.side==='f'&&(att.__nmLock||a.skip)) continue;   /* 刚变身的这回合不再行动 */
    if(a.side==='f'){ dFoeGim(att);
      if(d.foeItems&&d.foeItems.length&&att.fh>0&&att.fh<att.fx*.35){ const k=d.foeItems.shift(), it=BI.find(x=>x[0]===k); const hv=it?(it[2]==='healp'?Math.ceil(att.fx*it[3]):it[3]>=9999?att.fx:it[3]||30):30; att.fh=Math.min(att.fx,att.fh+hv); const cure=healCure(k,att); d.log.push(`对方使用了${ITEMS[k]?ITEMS[k][0]:'伤药'}，${SP[att.id][0]} 回复了 HP${cure?`，${cure}也治好了`:''}`); dHealBeat('f',a.slot); continue; } }
    const tside=a.ta?a.side:a.side==='m'?'f':'m'; let tgt=(tside==='m'?d.my:d.fo)[a.tg], thp=tgt>=0?(tside==='m'?d.party[tgt].mh:d.foes[tgt].fh):0; let tslot=a.tg;
    if(tside==='f'&&tgt>=0&&d.foes[tgt].__nmLock) thp=0;   /* 梦魇里刚变身（进入下一阶段）的对手，这回合剩下的攻击打不到它（Kris 2026-11-29） */
    if(thp<=0){ const al=dAlive(tside).filter(([i])=>!(tside==='f'&&d.foes[i].__nmLock)); if(!al.length){ if(tside==='f'&&dAlive('f').length&&a.side==='m') d.log.push(`${SP[att.me.id][0]} 使用了 ${MV[a.mv]?MV[a.mv][0]:'招式'}，但是对方正在变身，没有打中！`); continue; } [tgt,tslot]=al[0]; }
    const A=a.side==='m'?att.me:att, T=tside==='m'?d.party[tgt].me:d.foes[tgt], nm=(a.side==='m'?'':'对方的 ')+SP[A.id][0];
    if(a.side==='m'&&!A._chg){ const k=att.mvs.indexOf(a.mv); if(k>=0&&!isDgMv(a.mv)){ att.pp[k]--; if(D.fo.some(i=>D.foes[i]&&abOf(D.foes[i])===46)&&att.pp[k]>0) att.pp[k]--; } }
    let sh; if(a.side==='m'){ const k=att.mvs.indexOf(a.mv); sh=dShown(att,k<0?0:k,a.z); if(a.z&&sh.tag==='Z招式'){ d.gu[att.real.uid]='z'; d.log.push(`${SP[att.me.id][0]} 全身充满了 Z 力量！`); } } else sh=dFoeSh(att,a.mv);
    /* 双打的两回合招式（Kris 2026-11-18）：飞翔 / 潜水 / 挖洞第 1 回合躲起来（这回合大多打不中它）；冰冻伏特、极寒冷焰、日光束、日光刃第 1 回合蓄力（日光束、日光刃在晴天直接打）。Z 招式、极巨招式不算。第 1 回合没能行动（畏缩、麻痹等）就不算开始蓄力 */
    const two=!sh.tag&&(DSEMI[sh.id]||TWOTURN[sh.id])&&!(SOLARMV.has(sh.id)&&sunNow(d)), rel=A._chg; let chgNow=false;
    if(rel){ A.__semi2=A._semi?'semi2:'+rel:null; A._chg=0; A._semi=0; }
    let dm=0; window.__nx=sh; D.__hl=[]; D.__pos=new Map(); d.my.forEach((pi,s)=>{ if(pi>=0&&d.party[pi]) D.__pos.set(d.party[pi].me,['m',s]); }); d.fo.forEach((fi,s)=>{ if(fi>=0&&d.foes[fi]) D.__pos.set(d.foes[fi],['f',s]); }); const act=canAct(SC2,A);   /* __pos：出招前每只在哪个位置（被这一招打倒的，之后就不在场上了） */
    if(act){ if(!rel&&two){ chgNow=true; A._chg=sh.id; A._chgT=a.tg; if(DSEMI[sh.id]) A._semi=sh.id; d.log.push(`${nm} 使用了 ${sh.name}，${nm} ${DSEMI[sh.id]?DSEMI[sh.id][0]:TWOTURN[sh.id]}`); }
      else if(sh.pow===0&&MVS[sh.id]) useStatus(SC2,A,T,sh,a.side==='m'); else dm=dHit(A,T,sh,a.side==='m',nm); }
    if(tside==='f'){ const f=d.foes[tgt]; f.fh=Math.max(0,f.fh-dm); if(f.fh<=0){ d.log.push(`对方的 ${SP[f.id][0]} 倒下了！`); d.xp+=f.lv*9+10; d.fo[tslot]=-1; d.need=d.need||[]; if(d.nf+d.need.length<d.foes.length) d.need.push(tslot); } }
    else { const p=d.party[tgt]; p.mh=Math.max(0,p.mh-dm); if(p.mh<=0){ p.me._chg=0; p.me._semi=0; d.log.push(`${SP[p.me.id][0]} 倒下了。`); dMyDown(tslot); } }
    if(a.side==='f'&&att.dyn>0){ att.dyn--; if(att.dyn===0){ att.fx=maxhp(att); att.fh=att.fh>0?Math.max(1,Math.min(att.fx,Math.ceil(att.fh/1.5))):0; d.log.push('对方的极巨化结束了。'); } }
    dBeat(a.side,a.slot,tside,tslot); { const e=d.beats&&d.beats[d.beats.length-1];   /* 这一拍出的招式和打中的每一只，回放时放特效用（Kris 2026-11-18） */
      if(e&&chgNow){ e.mv=null; e.chg=sh.id; e.semi=DSEMI[sh.id]?'semi1:'+sh.id:FXF['chg:'+sh.id]?'chg:'+sh.id:null; if(!DSEMI[sh.id]){ e.cat='st'; e.tgs=[[e.as,e.asl,1]]; } }   /* 蓄力那一回合不打人：目标不闪、没有命中音效（Kris 2026-11-29） */
      else if(e&&act){ const where=o=>{ const pi=d.party.findIndex(p=>p.me===o); if(pi>=0) return ['m',d.my.indexOf(pi)]; const fi=d.foes.indexOf(o); return fi>=0?['f',d.fo.indexOf(fi)]:null; };
        const hl=(D.__hl||[]).map(([o,m])=>{ let w=where(o); if(!(w&&w[1]>=0)) w=D.__pos&&D.__pos.get(o); return w&&w[1]>=0?[w[0],w[1],m]:null; }).filter(Boolean);   /* 被打倒的也要算进打中的目标：才会闪、才有命中音效（Kris 2026-11-20：双打打倒对方时没有音效） */
        e.mv=sh.id; e.z=sh.tag?sh.name:null; e.semi=A.__semi2||null; e.cat=sh.pow>0?(SPECIAL.has(sh.id)?'sp':'ph'):'st'; e.tgs=hl.length?hl:[[tside,tslot,sh.pow>0?0:1]]; } A.__semi2=null; D.__hl=null; }
    if(!dAlive('f').length&&d.nf>=d.foes.length) { dWin(); break; }
    if(!dAnyM()){ d.log.push('队伍全部倒下了……眼前一片漆黑！'); d.over='lose'; d.whiteout=1; if(d.onLose) d.onLose(); break; } }
  d.party.forEach(p=>{ if(p.dyn>0){ p.dyn--; if(p.dyn===0){ p.mx=maxhp(p.me); p.mh=p.mh>0?Math.max(1,Math.min(p.mx,Math.ceil(p.mh/1.5))):0; d.log.push(`${SP[p.me.id][0]} 极巨化结束了，变回原来的大小。`); } } });
  if(!d.over){ dWxEnd(); wxTick(d); statEnd2(); }
  d.sel=[]; d.pm=null; d.menu='main';
  if(!d.over&&d.mneed&&d.mneed.length) return dMyFill();
  if(!d.over&&d.need&&d.need.length){ if(d.party.some((p,i)=>p.mh>0&&!d.my.includes(i))){ d.shift={step:0}; return dRender(); } return dSendFoes(); }
  dRender(); }
/* 双打：我方倒下后自己选下一只上场（Kris 2026-11-28）：回合结束才补上；队伍里只剩一只（或能上场的不比空位多）就直接派出 */
const dAnyM=()=>D.party.some(p=>p.mh>0);
function dMyDown(sl){ const d=D; d.my[sl]=-1; if(d.party.some((p,i)=>p.mh>0&&!d.my.includes(i))) (d.mneed=d.mneed||[]).includes(sl)||d.mneed.push(sl); }
function dMyGo(sl,ni){ const d=D, p=d.party[ni]; d.my[sl]=ni; d.part.add(ni); d.log.push(`去吧，${SP[p.me.id][0]}！`); wxEnter(p.me.id,true,p.me); d.mneed=(d.mneed||[]).filter(x=>x!==sl); }
function dMyFill(){ const d=D; d.mneed=(d.mneed||[]).filter(s=>d.my[s]<0); const cand=d.party.map((p,i)=>i).filter(i=>d.party[i].mh>0&&!d.my.includes(i));
  if(!d.mneed.length||!cand.length){ d.mneed=[]; return dAfterFill(); }
  if(cand.length<=d.mneed.length){ d.mneed.slice().forEach((sl,k)=>{ if(cand[k]!=null) dMyGo(sl,cand[k]); }); d.mneed=[]; return dAfterFill(); }
  d.shift={step:'f',slot:d.mneed[0]}; return dRender(); }
function dAfterFill(){ const d=D; d.shift=null; if(!d.over&&d.need&&d.need.length){ if(d.party.some((p,i)=>p.mh>0&&!d.my.includes(i))){ d.shift={step:0}; return dRender(); } return dSendFoes(); } dRender(); }
/* 双打：倒下的对手由下一批补上；补上之前先问要不要更换宝可梦应对 */
/* 双打对手的招式和目标（Kris 2026-11-29）：以前是随机选招式、随机选目标，会一直打不怕的那只。
   现在每个「招式 × 目标」算一个分数：威力 × 属性克制（含双属性必杀技）× 本系加成 × 命中率 × 剩余血量少的加一点，再乘一点随机；
   打不动（无效）的不选、效果不好的会改打别人。变化招式给一个固定的小分数，偶尔还是会用 */
function dFoeChoose(f,al){ const L=(f.fmv||[]).filter(m=>MV[m]); if(!L.length) return {mv:(f.fmv||[33])[0],tg:al[Math.floor(Math.random()*al.length)][1]}; let best=null;
  const stabOf=t=>{ try{ return stab(f,t)||1; }catch(e){ return 1; } };
  for(const m of L){ const sh=plain(m), atk=sh.pow>0;
    for(const [pi,sl] of al){ const p=D.party[pi], tgt=p.me; let sc;
      if(atk){ let eff=typeMultM(sh.type,tgt); if(MV2[m]) eff=mv2Mult(eff,typeMultM(MV2[m],tgt)); if(eff===0){ sc=0; } else { sc=Math.min(sh.pow,250)*eff*stabOf(sh.type)*Math.min(100,MV[m][3]||100)/100*(1+.35*(1-p.mh/Math.max(1,p.mx))); } }
      else sc=40;
      sc*= .85+Math.random()*.3;
      if(!best||sc>best.sc) best={sc,mv:m,tg:sl}; } }
  return best; }
function dSendFoes(){ const d=D; (d.need||[]).forEach(s=>{ if(d.nf<d.foes.length){ d.fo[s]=d.nf; d.log.push(d.wildEnt?`${SP[d.foes[d.nf].id][0]} 出现了！`:`对方派出了 ${SP[d.foes[d.nf].id][0]} Lv${d.foes[d.nf].lv}！`); wxEnter(d.foes[d.nf].id,false,d.foes[d.nf]); d.nf++; } }); d.need=[]; d.shift=null; d.sel=[]; d.pm=null; d.menu='main'; dRender(); }
function dShiftPop(d){ const st=d.shift.step, inc=d.foes.slice(d.nf,d.nf+(d.need||[]).length);
  const prev=inc.map(f=>{ const s=SP[f.id], ty=[s[2],s[8]].filter(Boolean); return `<div class="shiftmon"><img src="${spfM(f,f.shiny)}" alt=""><b>${s[0]}${gSym(f.g)}</b><span class="muted">Lv${f.lv}</span><div class="tys">${ty.map(x=>`<i style="background:${TYC[x]||'#aaa'}">${x}</i>`).join('')}</div></div>`; }).join('');
  let body;
  if(st==='f'){ body=`<div class="shifttxt">选择要派出的宝可梦${d.mneed&&d.mneed.length>1?`<small>还有 ${d.mneed.length} 个空位</small>`:''}</div><div class="gparty">${d.party.map((p,i)=>d.my.includes(i)?'':`<button class="gpm ${p.mh<=0?'down':''}" data-d="shift:f:${i}" ${p.mh<=0?'disabled':''}><img src="${spfM(p.me,p.real.shiny)}" alt=""><span><span class="gpn"><b>${SP[p.me.id][0]}</b><em>Lv${p.me.lv}</em></span><small>${Math.max(0,p.mh)}/${p.mx}</small></span></button>`).join('')}</div>`; return `<div class="shiftpop" role="dialog" aria-modal="true"><div class="shiftcard wide">${body}</div></div>`; }
  if(st===0) body=`<div class="muted">${d.title} 要派出下一${inc.length>1?'批':'只'}宝可梦</div><div class="shiftrow">${prev}</div><div class="shifttxt">要更换宝可梦应对吗？<small>换人不会被对方攻击。</small></div><div class="row" style="justify-content:center"><button class="btn" data-d="shift:yes">更换宝可梦</button><button class="btn alt" data-d="shift:no">不换，继续</button></div>`;
  else if(st===1) body=`<div class="shifttxt">选择要换下的宝可梦</div><div class="gparty">${d.my.map((pi,sl)=>pi<0?'':(p=>`<button class="gpm" data-d="shift:s:${sl}" ${p.mh<=0?'disabled':''}><img src="${spfM(p.me,p.real.shiny)}" alt=""><span><span class="gpn"><b>${SP[p.me.id][0]}</b><em>Lv${p.me.lv}</em></span><small>${Math.max(0,p.mh)}/${p.mx}</small></span></button>`)(d.party[pi])).join('')}</div><div class="row" style="justify-content:center"><button class="btn alt" data-d="shift:q">返回</button></div>`;
  else body=`<div class="shifttxt">选择要换上的宝可梦</div><div class="gparty">${d.party.map((p,i)=>d.my.includes(i)?'':`<button class="gpm ${p.mh<=0?'down':''}" data-d="shift:b:${i}" ${p.mh<=0?'disabled':''}><img src="${spfM(p.me,p.real.shiny)}" alt=""><span><span class="gpn"><b>${SP[p.me.id][0]}</b><em>Lv${p.me.lv}</em></span><small>${Math.max(0,p.mh)}/${p.mx}</small></span></button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn alt" data-d="shift:yes">返回</button></div>`;
  return `<div class="shiftpop" role="dialog" aria-modal="true"><div class="shiftcard wide">${body}</div></div>`; }
function dWin(){ const d=D; d.over='win'; d.log.push('胜利！'); const idx=[...d.part], each=Math.max(1,Math.floor(d.xp/idx.length)); idx.forEach(i=>{ const m=d.party[i].real, up=addExp(m,each); bond(m,3); d.log.push(`${SP[m.id][0]} 获得 ${each} 经验`+(up?`，升到 Lv${m.lv}！`:'')); });
  S.stats.won++; S.wins++; prog('won'); const al=d.foes.reduce((a,f)=>a+f.lv,0)/d.foes.length; d.log.push(tgain(Math.max(2,Math.round(al*.5+3))*2)); give(d.reward||{}); { const rt=rtext(d.reward||{}); if(rt) d.log.push('奖励：'+rt); }   /* 讨伐战三人组的奖励在 onWin 里给，这里是空的（Kris 2026-11-28） */ if(d.rate!==undefined) d.log.push(npcRate(d.rate)); if(d.onWin){ const x=d.onWin(); if(x) d.log.push(x); } if(learnMsgs.length){ d.log.push(learnMsgs.join('，')); learnMsgs=[]; } save(); }
$('#battle').addEventListener('click',e=>{ const df=e.target.closest('[data-dform]'); if(df&&dexOpen){ dexForm=+df.dataset.dform===dexCur?0:+df.dataset.dform; dexTf=0; dexDetail(dexCur); return; } const ds=e.target.closest('[data-dshiny]'); if(ds&&dexOpen){ dexShiny=!dexShiny; dexDetail(dexCur); return; } const dt=e.target.closest('[data-dtfi]'); if(dt&&dexOpen){ dexTf=+dt.dataset.dtfi; dexDetail(dexCur); return; } });
$('#battle').addEventListener('click',e=>{ if(!D) return; if(D.busy) return; const x=e.target.closest('[data-d]'); if(!x) return; const m=x.dataset.d;
  if(m==='close'){ D=null; $('#modal').hidden=true; return render(); }
  if(m==='run'){ D.log.push('你认输了。'); D.over='lose'; if(D.onLose) D.onLose(); return dRender(); }
  if(m.startsWith('shift:')){ const d=D; if(!d.shift) return; const a=m.split(':');
    if(a[1]==='f'){ const ni=+a[2], p=d.party[ni], sl=d.shift.slot; if(!p||p.mh<=0||d.my.includes(ni)||d.my[sl]>=0) return; dMyGo(sl,ni); d.shift=null; return dMyFill(); }
    if(a[1]==='no') return dSendFoes();
    if(a[1]==='yes'){ d.shift={step:1}; return dRender(); }
    if(a[1]==='q'){ d.shift={step:0}; return dRender(); }
    if(a[1]==='s'){ d.shift={step:2,slot:+a[2]}; return dRender(); }
    if(a[1]==='b'){ const sl=d.shift.slot, ni=+a[2], nw=d.party[ni], old=d.party[d.my[sl]]; if(!nw||nw.mh<=0||d.my.includes(ni)||!old) return; dRevertDyn(old); d.my[sl]=ni; d.part.add(ni); d.log.push(`${SP[old.me.id][0]}，回来！去吧，${SP[nw.me.id][0]}！`); wxEnter(nw.me.id,true,nw.me); return dSendFoes(); }
    return; }
  if(m.startsWith('mega:')||m==='dyn'||m==='tera'||m==='z') return dGimmick(m);
  if(m==='back'){ D.pm=null; return dRender(); }
  if(m.startsWith('menu:')){ D.menu=m.slice(5); D.pm=null; if(D.menu==='fight'){ D.menu='fight'; } return dRender(); }
  if(m.startsWith('sw:')||m.startsWith('i:')){ const c=dCur(); if(!c) return; D.sel.push(m.startsWith('sw:')?{slot:c[1],sw:+m.slice(3)}:{slot:c[1],item:m.slice(2),ppj:window.__ppj}); D.menu='main'; D.pm=null; if(dCur()) return dRender(); return dTurn(); }
  if(m==='tga'){ const ps=dPartnerSlot(D); if(D.pm!=null&&ps>=0) dPick(ps,true); return; }
  if(m.startsWith('mv:')){ D.pm=+m.slice(3); { const c=dCur(), p=c&&D.party[c[0]], sh=p&&dShown(p,D.pm,p.zOn); if(sh&&!sh.tag&&!D.raid&&dAllyMv(D)){ if(dPartnerSlot(D)>=0) return dRender(); if(dAllyMv(D)==='ally'&&dAlive('f').length) return dPick(dAlive('f')[0][1]); }   /* 帮助、治愈波动：要选队友（Kris 2026-12-23） */ if(sh&&!sh.tag&&(isSpread(sh.id)||['self','fld'].includes(mvRange(sh.id)[0]))&&dAlive('f').length) return dPick(dAlive('f')[0][1]); }   /* 自己 / 场地的变化招式也不用选目标（Kris 2026-12-19） */   /* 范围招式不用选目标，直接打全部（Kris 2026-11-18） */ if(dAlive('f').length===1) return dPick(dAlive('f')[0][1]); return dRender(); }
  if(m.startsWith('tg:')) dPick(+m.slice(3)); });
/* ---------- 双打改版（Kris 2026-12-19）：招式范围、行动顺序、集中攻击、目标光圈 ---------- */
/* 招式范围：单体 / 对方两只 / 全场 / 自己 / 场地；自己和场地的变化招式不用选目标 */
function mvRange(id){ id=+id; if(SPR_ALL.has(id)) return ['all','全场（含搭档）']; if(SPR_OPP.has(id)) return ['opp','对方两只']; if(MV[id]&&MV[id][2]>0) return ['one','单体'];
  const e=MVS[id]; if(!e) return ['one','单体']; if(e.k==='ail'||e.k==='swag'||(e.k==='stat'&&e.w)) return ['one','单体']; if(e.k==='wx'||e.k==='haze') return ['fld','场地']; return ['self','自己']; }
/* 行动顺序（按速度，同速随机；先制招式不算）：给状态卡片标 ①②③④ */
function dOrder(d){ const L=[]; const sp=o=>{ try{ return stat(o,7)*stgMul(o,'spe')*(o.sta==='par'?.5:1); }catch(e){ return 0; } };
  const pr=sl=>{ const x=(d.sel||[]).find(e=>e.slot===sl&&e.mv!=null&&e.sw==null&&!e.it); try{ return x?prioOf({id:x.mv}):0; }catch(e){ return 0; } };   /* 已经选好的先制招式（电光一闪、守住……）排前面 */
  d.my.forEach((pi,sl)=>{ const p=pi>=0&&d.party[pi]; if(p&&p.mh>0) L.push(['m'+sl,sp(p.me),pr(sl)]); }); d.fo.forEach((fi,sl)=>{ const f=fi>=0&&d.foes[fi]; if(f&&f.fh>0) L.push(['f'+sl,sp(f),0]); });
  L.sort((a,b)=>b[2]-a[2]||b[1]-a[1]); const o={}; L.forEach(([k],i)=>o[k]=i+1); return o; }
/* 集中攻击：搭档已经选好打哪一只（单体招式） */
const dFocus=d=>{ const o={}; (d.sel||[]).forEach(x=>{ if(x.mv!=null&&x.tg!=null&&mvRange(x.mv)[0]==='one') o[x.tg]=(o[x.tg]||0)+1; }); return o; };
/* 选队友的招式（Kris 2026-12-23）：帮助、芳香薄雾、牵手、龙声鼓舞只能对队友；治愈波动、花疗队友、对手都能选 */
const D_ALLYMV=new Set([270,597,607,913]), D_ANYMV=new Set([505,666]);
function dAllyMv(d){ const c=dCur(); if(!c||d.pm==null) return ''; const p=d.party[c[0]], sh=p&&dShown(p,d.pm,p.zOn); if(!sh||sh.tag) return ''; return D_ALLYMV.has(+sh.id)?'ally':D_ANYMV.has(+sh.id)?'any':''; }
function dPartnerSlot(d){ const c=dCur(); if(!c) return -1; const o=1-c[1], pi=d.my[o]; return pi>=0&&d.party[pi]&&d.party[pi].mh>0?o:-1; }
/* 顶部「本回合行动顺序」：按速度，选好的先制招式提前（对方的招式还不知道，只按速度） */
function dOrdBar(d,ord,mon_){ const L=Object.keys(ord).sort((a,b)=>ord[a]-ord[b]); if(L.length<2) return '';
  return `<div class="dordbar" aria-label="本回合行动顺序"><b>行动顺序</b>${L.map(k=>{ const m=mon_(k[0],+k[1]); if(!m) return ''; return `<span class="dob ${k}" title="${k[0]==='f'?'对方':'我方'}${+k[1]+1} ${SP[m.id][0]}"><i>${ord[k]}</i><img src="${spf(m.id,m.sh)}" alt=""><em>${SP[m.id][0]}</em></span>`; }).join('<s aria-hidden="true">›</s>')}</div>`; }
/* 双打的状态卡片两两叠在一起：按第一张的实际高度排第二张（字体随画面大小变，高度不固定） */
function dStack(){ const h=document.querySelector('#battle .garena.dbl:not(.raid)'); if(!h) return; { const ob=h.querySelector('.dordbar'), hd=document.querySelector('#battle>.row'); if(ob&&hd){ const t=hd.getBoundingClientRect().bottom-h.getBoundingClientRect().top+4; ob.style.top=Math.max(4,Math.round(t))+'px'; } }   /* 行动顺序条放在顶部那排资讯下面 */ const f0=h.querySelector('.ginfo.df0'), f1=h.querySelector('.ginfo.df1'), m0=h.querySelector('.ginfo.dm0'), m1=h.querySelector('.ginfo.dm1');
  const hr=h.getBoundingClientRect(); if(f0) h.style.setProperty('--df1t',Math.round(f0.getBoundingClientRect().bottom-hr.top+8)+'px'); if(m1) h.style.setProperty('--dm0b',Math.round(hr.bottom-m1.getBoundingClientRect().top+8)+'px'); }   /* 用 CSS 变量，不直接改卡片的 style（暗色主题会改写 inline 样式） */
/* 卡片高度会在画好之后才变（字体、标签、精灵图大小算完）：盯着卡片大小，一变就重排（Kris 2026-12-19：血量栏撞在一起） */
/* 招式会打到谁（Kris 2026-12-23）：滑到 / 选中招式按钮时，场上会被打到的宝可梦脚下亮圈（全体招式连队友一起亮） */
function dCovClear(){ document.querySelectorAll('#battle .gsp.cov,#battle .gsp.cov1').forEach(g=>g.classList.remove('cov','cov1')); const h=document.querySelector('#battle .garena.dbl'); if(h) h.classList.remove('covon'); }
function dCov(i){ dCovClear(); const d=D, c=d&&dCur(); if(!c||d.raid) return; const p=d.party[c[0]], sh=p&&dShown(p,i,p.zOn); if(!sh) return; const h=document.querySelector('#battle .garena.dbl'); if(!h) return;
  const r=sh.tag?'one':D_ALLYMV.has(+sh.id)?'ally':D_ANYMV.has(+sh.id)?'any':mvRange(sh.id)[0], me=c[1], ps=1-me, g=k=>h.querySelector('.gsp.'+k+':not(.dn)'), F=['df0','df1'].map(g).filter(Boolean), add=(el,k)=>el&&el.classList.add(k);
  if(r==='one') F.forEach(e=>add(e,'cov1')); else if(r==='opp') F.forEach(e=>add(e,'cov')); else if(r==='all'){ F.forEach(e=>add(e,'cov')); add(g('dm'+ps),'cov'); } else if(r==='self') add(g('dm'+me),'cov'); else if(r==='ally') add(g('dm'+ps),'cov'); else if(r==='any'){ F.forEach(e=>add(e,'cov1')); add(g('dm'+ps),'cov1'); } else if(r==='fld') [...F,g('dm0'),g('dm1')].forEach(e=>add(e,'cov1'));
  h.classList.add('covon'); }
['mouseover','focusin'].forEach(ev=>document.addEventListener(ev,e=>{ const b=e.target.closest&&e.target.closest('#battle .gleft [data-d^="mv:"]'); if(!b||!D||!document.querySelector('#battle .garena.dbl')) return; try{ dCov(+b.dataset.d.slice(3)); }catch(er){} }));
['mouseout','focusout'].forEach(ev=>document.addEventListener(ev,e=>{ const b=e.target.closest&&e.target.closest('#battle .gleft [data-d^="mv:"]'); if(!b) return; const to=e.relatedTarget; if(to&&to.closest&&to.closest('#battle .gleft [data-d^="mv:"]')) return; dCovClear(); }));
/* 站位不重叠（Kris 2026-12-23）：同一边两只靠太近、或者太高顶到上面，就把大的那只缩小一点（最多缩到 70%） */
function dFit(){ const h=document.querySelector('#battle .garena.dbl:not(.raid)'); if(!h||!h.clientHeight) return; const H=h.clientHeight, im=k=>h.querySelector('.gsp.'+k+' img.gs');
  /* 用版面位置量（不算进场动画的位移 / 缩放），进场动画播放中量也准 */
  const box=el=>{ let x=0,y=0,e=el; while(e&&e!==h){ x+=e.offsetLeft; y+=e.offsetTop; e=e.offsetParent; } return {left:x,top:y,width:el.offsetWidth,height:el.offsetHeight,right:x+el.offsetWidth,bottom:y+el.offsetHeight}; };
  const ok=el=>el&&el.naturalWidth&&el.offsetWidth, shrink=(el,f)=>{ f=Math.max(.7,f); if(f<.99) el.style.width=Math.round(el.offsetWidth*f)+'px'; };
  const ob=h.querySelector('.dordbar'), top=ob&&ob.offsetWidth?ob.offsetTop+ob.offsetHeight+4:4;
  const cap=(el,maxH,topMin)=>{ if(!ok(el)) return; const r=box(el); let f=1; if(r.height>maxH) f=Math.min(f,maxH/r.height); if(topMin!=null&&r.top<topMin) f=Math.min(f,(r.bottom-topMin)/r.height); shrink(el,f); };
  cap(im('df0'),H*.42,top); cap(im('df1'),H*.42,top); cap(im('dm0'),H*.62); cap(im('dm1'),H*.58);
  /* 不要碰到状态栏：对方的头顶到左上的卡片、我方的身体伸进右下的卡片，就缩小一点 */
  const card=k=>h.querySelector('.ginfo.'+k), hit=(r,c)=>c&&Math.min(r.right,c.right)-Math.max(r.left,c.left)>4&&Math.min(r.bottom,c.bottom)-Math.max(r.top,c.top)>4;
  ['df0','df1'].forEach(k=>{ const el=im(k); if(!ok(el)) return; const r=box(el), c=card('df1')||card('df0'); if(c&&hit(r,box(c))) shrink(el,(r.bottom-(box(c).bottom+6))/r.height); });
  ['dm0','dm1'].forEach(k=>{ const el=im(k); if(!ok(el)) return; const r=box(el), c=card('dm0'); if(c&&hit(r,box(c))) shrink(el,(box(c).left-6-r.left)/r.width); });
  [['dm0','dm1'],['df0','df1']].forEach(([a,b])=>{ const A=im(a), B=im(b); if(!ok(A)||!ok(B)) return; const ra=box(A), rb=box(B); const [L,Rr]=ra.left<=rb.left?[ra,rb]:[rb,ra]; const ov=L.right-Rr.left, allow=Math.min(ra.width,rb.width)*.12; if(ov<=allow) return;
    const big=ra.width*ra.height>=rb.width*rb.height?A:B, rbg=big===A?ra:rb; shrink(big,(rbg.width-(ov-allow))/rbg.width); });
  ['dm0','dm1'].forEach(mk=>{ const M=im(mk); if(!ok(M)) return; ['df0','df1'].forEach(fk=>{ const F=im(fk); if(!ok(F)) return; const rm=box(M), rf=box(F), hov=Math.min(rm.right,rf.right)-Math.max(rm.left,rf.left), lim=rf.bottom+8; if(hov<20||rm.top>=lim||rm.bottom<=lim) return; shrink(M,(rm.bottom-lim)/rm.height); }); });   /* 我方的头 / 翅膀伸进对方身上：我方那只缩小一点 */ }
let DSTK_RO=null; function dStackWatch(){ if(typeof ResizeObserver==='undefined') return; if(!DSTK_RO) DSTK_RO=new ResizeObserver(()=>{ try{ dStack(); }catch(e){} }); DSTK_RO.disconnect(); document.querySelectorAll('#battle .garena.dbl:not(.raid) .ginfo, #battle .garena.dbl:not(.raid)').forEach(x=>DSTK_RO.observe(x)); }
/* 对战画面每次重画都会换掉整个战场（有的地方直接调用原始的 dRender），所以盯着 #battle：换了就重排、重新盯卡片大小 */
{ let q=0; new MutationObserver(()=>{ if(q) return; q=requestAnimationFrame(()=>{ q=0; try{ if(document.querySelector('#battle .garena.dbl:not(.raid)')){ dStack(); dStackWatch(); } }catch(e){} }); }).observe($('#battle'),{childList:true}); }
addEventListener('resize',()=>{ try{ dStack(); }catch(e){} });
function dPick(tg,ta){ const [pi,slot]=dCur(), p=D.party[pi]; D.sel.push({slot,mv:p.mvs[D.pm],tg,z:!!p.zOn,...(ta?{ta:1}:{})}); p.zOn=false; D.pm=null; D.menu='main'; if(dCur()) dRender(); else dTurn(); }

/* 两回合招式在双打里：躲起来的宝可梦画面上先藏起来；蓄力中的我方宝可梦下一回合不用再选招式 */
function dSemiNow(){ const d=D, out=[]; if(!d) return out; d.my.forEach((i,s)=>{ const p=d.party[i]; if(p&&p.me&&p.me._semi) out.push('dm'+s); }); d.fo.forEach((i,s)=>{ const f=d.foes[i]; if(f&&f._semi) out.push('df'+s); }); return out; }
function dSemiPaint(sv){ const on=new Set(sv||dSemiNow()); ['dm0','dm1','df0','df1'].forEach(k=>{ const el=document.querySelector('#battle .gsp.'+k); if(el) el.classList.toggle('semi',on.has(k)); }); }
{ const _r=dRender; dRender=function(){ const d=D;
    if(d&&!d.busy&&!d.over&&!d.shift&&!(d.beats&&d.beats.length)){ let c, n=0; while((c=dCur())&&n++<3){ const p=d.party[c[0]]; if(!p||!p.me._chg) break; d.sel.push({slot:c[1],mv:p.me._chg,tg:p.me._chgT!=null?p.me._chgT:0,z:false}); } if(d.sel.length&&!dCur()&&dAlive('m').length) return dTurn(); }
    const r=_r.apply(this,arguments); if(D&&!D.busy) try{ dSemiPaint(); }catch(e){} return r; }; }
/* ---------- 特别任务 ---------- */
S.sq=S.sq||{};
const rootOf=id=>{ const par=Object.keys(EVO).find(k=>EVO[k].some(e=>e.to===id)); return par?rootOf(+par):id; };
const rareDrop=()=>{ const x=Math.random(); if(x<.3) return {[Object.keys(STONES)[Math.floor(Math.random()*Object.keys(STONES).length)]]:1}; if(x<.6) return {[Object.keys(ZC)[Math.floor(Math.random()*Object.keys(ZC).length)]]:1}; if(x<.75) return {b_beast:2}; if(x<.9) return {m_xp4:2}; return {b_master:1}; };
const SQ=[
 {id:'d6',type:'defeat',sp:6,lv:36,tl:10,r:{coins:800,items:{i82:1}}},{id:'d9',type:'defeat',sp:9,lv:36,tl:10,r:{coins:800,items:{i84:1}}},{id:'d3',type:'defeat',sp:3,lv:36,tl:10,r:{coins:800,items:{i85:1}}},
 {id:'d149',type:'defeat',sp:149,lv:55,tl:25,r:{coins:1500,items:{m_xp2:2}}},{id:'d373',type:'defeat',sp:373,lv:50,tl:30,r:{coins:1500,rare:1}},{id:'d445',type:'defeat',sp:445,lv:48,tl:30,r:{coins:1500,rare:1}},
 {id:'d248',type:'defeat',sp:248,lv:55,tl:35,r:{coins:2000,items:{m_xp3:1}}},{id:'d376',type:'defeat',sp:376,lv:60,tl:40,r:{coins:2500,rare:1}},{id:'d635',type:'defeat',sp:635,lv:64,tl:45,r:{coins:3000,rare:1}},
 {id:'d784',type:'defeat',sp:784,lv:68,tl:50,r:{coins:3500,rare:1}},{id:'d887',type:'defeat',sp:887,lv:75,tl:60,r:{coins:5000,rare:1,items:{m_xp4:1}}},
 {id:'b1',type:'bring',k:'br_oran',n:10,tl:10,t:'提交 10 个橙橙果',r:{items:{m_xp2:2}}},{id:'b2',type:'bring',k:'candy',n:10,tl:15,t:'提交 10 个神奇糖果',r:{rare:1}},{id:'b3',type:'bring',k:'i81',n:3,tl:20,t:'提交 3 个月之石',r:{rare:1}},{id:'b4',type:'bring',k:'br_lum',n:5,tl:25,t:'提交 5 个木子果',r:{rare:1}},
 {id:'m1',type:'lv',n:20,t:'训练家达到 Lv20',tl:1,r:{rare:1}},{id:'m2',type:'lv',n:40,t:'训练家达到 Lv40',tl:1,r:{rare:1,items:{b_beast:3}}},{id:'m3',type:'badge',n:16,t:'集齐 16 枚徽章',tl:1,r:{rare:1}},{id:'m4',type:'dex',n:200,t:'图鉴捉到 200 种',tl:1,r:{rare:1,items:{m_xp3:2}}}];
/* 每周随机：任务池变大，每星期一随机抽几个出来（Kris 2026-10-25） */
[[130,55],[143,50],[282,50],[350,48],[448,60],[461,58],[466,60],[467,60],[468,62],[530,50],[612,62],[706,62],[823,60],[212,50],[373,52],[598,55]].forEach(([sp,lv])=>{ if(SP[sp]&&!SQ.some(q=>q.sp===sp)) SQ.push({id:'dx'+sp,type:'defeat',sp,lv,tl:Math.round(lv*.55),r:lv>=60?{coins:800+lv*20,rare:1}:{coins:800+lv*20,items:{m_xp2:1}}}); });
[['br_sitrus',10,'提交 10 个文柚果',10,{items:{m_xp3:1}}],['m_xp1',5,'提交 5 个经验糖果 S',12,{items:{m_xp2:2}}],['b_great',10,'提交 10 个超级球',15,{items:{b_ultra:5}}],['i84',3,'提交 3 个水之石',18,{rare:1}],['i83',3,'提交 3 个雷之石',18,{rare:1}],['candy',20,'提交 20 个神奇糖果',20,{items:{m_xp3:2}}],['br_cheri',8,'提交 8 个樱子果',10,{items:{m_xp2:2}}],['br_figy',5,'提交 5 个勿花果',20,{rare:1}],['i82',3,'提交 3 个火之石',18,{rare:1}]].forEach(([k,n,t,tl,r])=>{ if(!SQ.some(q=>q.id==='bx'+k)) SQ.push({id:'bx'+k,type:'bring',k,n,t,tl,r}); });
/* 更多里程碑（Kris 2026-10-27）：等级、图鉴、徽章、冠军、传奇训练家、异色、捕捉、对战、喂食、矿洞、钓鱼、化石、宝可梦数量；每个只能领一次。f 类的进度由 SQ_G 算 */
const SQ_G={champ:()=>champCount(),legend:()=>Object.keys(S.legendBeat||{}).length,shiny:()=>Object.keys(S.dexS||{}).filter(i=>+i<=1025).length,caught:()=>(S.stats&&S.stats.caught)||0,won:()=>(S.stats&&S.stats.won)||0,fed:()=>(S.stats&&S.stats.fed)||0,mine:()=>mineDepth(),fish:()=>fishDepth(),fossil:()=>Object.keys((S.fos&&S.fos.rev)||{}).length,owned:()=>S.mons.length};
[['lv',10,'训练家达到 Lv10',{coins:500,items:{m_xp2:1}}],['lv',30,'训练家达到 Lv30',{coins:2000,rare:1}],['lv',50,'训练家达到 Lv50',{coins:4000,rare:2,items:{m_xp4:1}}],['lv',70,'训练家达到 Lv70',{coins:8000,rare:2}],['lv',100,'训练家达到 Lv100（满级）',{coins:30000,rare:5,items:{b_beast:5}}],
 ['dex',50,'图鉴捉到 50 种',{coins:1000,items:{candy:2}}],['dex',100,'图鉴捉到 100 种',{coins:2000,rare:1}],['dex',300,'图鉴捉到 300 种',{coins:4000,rare:2,items:{m_xp3:2}}],['dex',500,'图鉴捉到 500 种',{coins:8000,rare:3}],['dex',800,'图鉴捉到 800 种',{coins:15000,rare:4}],['dex',1025,'图鉴集齐 1025 种',{coins:60000,rare:8,items:{b_beast:10}}],
 ['badge',8,'集齐 8 枚徽章',{coins:1500,items:{b_great:5}}],['badge',32,'集齐 32 枚徽章',{coins:6000,rare:2}],['badge',68,'集齐全部 68 枚徽章',{coins:30000,rare:5}],
 ['f',1,'成为任意地区的冠军','champ',{coins:3000,rare:1}],['f',5,'成为 5 个地区的冠军','champ',{coins:10000,rare:3}],['f',9,'成为全部 9 个地区的冠军','champ',{coins:40000,rare:6}],
 ['f',1,'击败 1 位传奇训练家','legend',{coins:3000,rare:1}],['f',6,'击败 6 位传奇训练家','legend',{coins:10000,rare:3}],['f',12,'击败 12 位传奇训练家','legend',{coins:40000,rare:6}],
 ['f',1,'拥有 1 只异色宝可梦','shiny',{coins:5000,rare:2}],['f',10,'集齐 10 只异色','shiny',{coins:15000,rare:3}],['f',50,'集齐 50 只异色','shiny',{coins:40000,rare:5}],['f',100,'集齐 100 只异色','shiny',{coins:80000,rare:8}],
 ['f',50,'累计捕捉 50 只','caught',{coins:1000,items:{b_ultra:3}}],['f',200,'累计捕捉 200 只','caught',{coins:3000,rare:1}],['f',1000,'累计捕捉 1000 只','caught',{coins:15000,rare:3}],
 ['f',50,'累计赢 50 场战斗','won',{coins:1500,items:{m_xp2:2}}],['f',200,'累计赢 200 场战斗','won',{coins:4000,rare:1}],['f',1000,'累计赢 1000 场战斗','won',{coins:20000,rare:3}],
 ['f',100,'累计喂食 100 次','fed',{coins:800,items:{candy:1}}],['f',500,'累计喂食 500 次','fed',{coins:3000,items:{candy:3}}],
 ['f',10,'矿洞深度到第 10 层','mine',{coins:1500,items:{m_xp2:2}}],['f',50,'矿洞深度到第 50 层','mine',{coins:5000,rare:2}],['f',100,'矿洞深度到第 100 层','mine',{coins:12000,rare:3}],['f',200,'矿洞深度到最深的第 200 层','mine',{coins:30000,rare:6}],
 ['f',10,'钓点水深到第 10 层','fish',{coins:1500,items:{m_xp2:2}}],['f',50,'钓点水深到第 50 层','fish',{coins:5000,rare:2}],['f',100,'钓点水深到最深的第 100 层','fish',{coins:20000,rare:5}],
 ['f',1,'复原 1 种化石宝可梦','fossil',{coins:2000,rare:1}],['f',5,'复原 5 种化石宝可梦','fossil',{coins:6000,rare:2}],['f',11,'复原全部 11 种化石宝可梦','fossil',{coins:30000,rare:5}],
 ['f',50,'拥有 50 只宝可梦','owned',{coins:1500,items:{candy:2}}],['f',100,'拥有 100 只宝可梦','owned',{coins:4000,rare:1}],['f',200,'拥有 200 只宝可梦','owned',{coins:12000,rare:3}]
].forEach((a,i)=>{ const [type,n]=a; const q=type==='f'?{id:'mx'+i,type,g:a[3],n,t:a[2],tl:1,r:a[4]}:{id:'mx'+i,type,n,t:a[2],tl:1,r:a[3]}; if(!SQ.some(x=>x.id===q.id)) SQ.push(q); });
const sqMile=q=>q.type==='lv'||q.type==='badge'||q.type==='dex'||q.type==='f';
SQ.filter(sqMile).forEach(q=>{ if(q.r.stars===undefined) q.r={...q.r,stars:Math.round(5+(q.r.rare||0)*8+(q.r.coins||0)/500)}; });   /* 里程碑奖励也给星尘（Kris 2026-10-27）：5 + 稀有道具份数×8 + 金币÷500 */
const sqCur=q=>q.type==='lv'?S.tl:q.type==='badge'?Object.keys(S.badges||{}).length:q.type==='dex'?Object.keys(S.dex||{}).filter(i=>+i<=1025).length:q.type==='f'?SQ_G[q.g]():0;

});
