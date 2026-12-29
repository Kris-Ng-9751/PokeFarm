/* 我的宝可梦牧场 · 选初始宝可梦、签到、抽宝可梦
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('06-daily-gacha#1',function(){
/* 选初始宝可梦页（Kris 2026-12-25 改版 2）：博士介绍（步骤跟着走）+ 世代切换 + 三只宝可梦；点卡片 = 选中，
   底部固定「当前选择」栏：查看详情（弹精简面板）/ 确认选择 → 直接开始 */
function stStep(){ return !stSel?1:(starterMode&&!$('#modal').hidden)?3:2; }
function rStarter(){
  if(stSel&&STARTER_ALL.includes(stSel)&&stFade!==2) stGen=[25,133].includes(stSel)?9:Math.floor(STARTERS.indexOf(stSel)/3);
  const gens=[...REGIONS.map((r,g)=>[g,`第${g+1}世代`,r,3]),[9,'特别','搭档',2]], step=stStep();
  const card=(id,k)=>{ const on=id===stSel; return `<button class="stc${on?' on':''}" data-st="${id}" aria-pressed="${on}" style="--c1:${TYC[SP[id][2]]||'#7ac74c'};--c2:${TYC[SP[id][8]||SP[id][2]]||'#7ac74c'};--d:${k*70}ms"><span class="stno">#${String(id).padStart(3,'0')}</span>${on?'<span class="stchk">✓</span>':''}<span class="stimg"><img src="${SPR[id]}" alt=""></span><b>${SP[id][0]}</b><span class="sttys">${stTys(id)}</span><small class="stsel">${on?'✓ 已选择':'点击选择'}</small></button>`; };
  const g=stGen, gn=g===9?'特别的搭档':`第${g+1}世代 · ${REGIONS[g]}`;
  const stp=(n,t)=>`<span class="${n<step?'done':n===step?'on':''}"><i>${n<step?'✓':'0'+n}</i>${t}</span>`, arr='<b class="starr" aria-hidden="true"></b>';
  const bar=stSel?`<div class="stbar on"><div class="stbar-l"><span class="stbar-k">当前选择</span><img src="${SPR[stSel]}" alt=""><div><b>${SP[stSel][0]}</b><small>#${String(stSel).padStart(3,'0')} · ${[SP[stSel][2],SP[stSel][8]].filter(Boolean).join(' / ')} · Lv.5</small></div></div>
      <div class="stbar-r"><button class="btn alt" id="stview">查看详情</button><span class="stbar-n">确认后开始你的冒险</span><button class="btn red" id="stgo">确认选择 →</button></div></div>`
    :`<div class="stbar"><div class="stbar-l"><span class="stbar-k">当前选择</span><span class="muted">还没选择，点一只宝可梦</span></div><div class="stbar-r"><button class="btn red" disabled>确认选择 →</button></div></div>`;
  $('#main').innerHTML=`<section class="panel stpage"><div class="card stoak"><img class="stoak-img" src="${OAK_IMG}" alt="大木博士"><div class="stoak-say"><div class="stoak-nm">大木博士</div><h2>选择你的第一只宝可梦</h2><div class="muted">欢迎来到宝可梦的世界！从九个世代中选择你喜欢的初始伙伴，选定的宝可梦从 Lv5 开始。</div>
    <div class="ststeps">${stp(1,'选择宝可梦')}${arr}${stp(2,'查看详情')}${arr}${stp(3,'确认出发')}</div></div></div>
  <div class="card"><h2>选择世代</h2><div class="stgens" role="tablist">${gens.map(([k,a,r,n])=>`<button role="tab" class="${k===9?'stsp':''}" data-stg="${k}" aria-selected="${k===g}"><b>${k===9?'★ ':''}${a}</b><span>${r}</span><small>${n} 只</small></button>`).join('')}</div></div>
  <div class="card"><h2>选择初始宝可梦 <span class="muted">· ${gn}</span></h2><div class="stcards${stFade?' fade':''}">${stGenIds(g).map(card).join('')}</div>
    <div class="muted stnote">只能选一只开始培养，其他的以后可以抽宝可梦、野外捕捉或在培育中心孵化得到。</div></div>${bar}</section>`;
  stFade=0;
  document.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{ stSel=+b.dataset.st; stId=stSel; rStarter(); });
  document.querySelectorAll('[data-stg]').forEach(b=>b.onclick=()=>{ if(+b.dataset.stg===stGen) return; stGen=+b.dataset.stg; stFade=2; rStarter(); });
  const v=$('#stview'); if(v) v.onclick=()=>{ starterDetail(stSel); rStarterSteps(); };
  const go=$('#stgo'); if(go) go.onclick=()=>chooseStarter(stSel);
}
function rStarterSteps(){ const el=document.querySelector('.ststeps'); if(!el) return; const step=stStep(); [...el.querySelectorAll('span')].forEach((x,i)=>{ const n=i+1; x.className=n<step?'done':n===step?'on':''; x.querySelector('i').textContent=n<step?'✓':'0'+n; }); }
function chooseStarter(id){ starterMode=false; S.mons=[{uid:1,id,lv:5,exp:0,g:gRoll(id)}]; S.team=[1]; S.lead=1; S.partner=1; S.nuid=2; S.chosen=true; stId=null; tab='ranch'; $('#modal').hidden=true; toast(`${SP[id][0]} 成为了你的搭档！`); render(); }
/* 推荐培养：看最终进化的种族值（伊布看自己） */
function stAdvice(id){ const ch=chainOf(id), fin=ch.filter(([i])=>!(EVO[i]||[]).length), f=id===133||fin.length!==1?id:fin[0][0], b=BASE6[f]||[0,0,0,0,0,0], [hp,at,df,sa,sd,sp]=b, fast=sp>=80;
  const role=at-sa>=15?'物理攻击手':sa-at>=15?'特殊攻击手':'双刀（物理、特殊都能打）', main=at-sa>=15?'攻击':sa-at>=15?'特攻':(at>=sa?'攻击':'特攻');
  const nat=at-sa>=15?(fast?'爽朗（+速度 −特攻）':'固执（+攻击 −特攻）'):sa-at>=15?(fast?'胆小（+速度 −攻击）':'内敛（+特攻 −攻击）'):(fast?'天真（+速度 −特防）':'马虎（+特攻 −特防）');
  const tank=df+sd>=200?'，耐久也不错':'';
  return `<ul class="stadv"><li><b>参考形态</b>${f===id?SP[id][0]+(id===133?'（有 8 种进化，看你想走哪个属性）':''):`最终进化 ${SP[f][0]}`} · 种族值合计 ${b.reduce((x,y)=>x+y,0)}</li><li><b>定位</b>${role}${fast?'，速度快':''}${tank}</li><li><b>推荐性格</b>${nat}</li><li><b>努力值优先</b>${main} + ${fast?'速度':'HP'}</li></ul>`; }
/* 初始宝可梦的详情（Kris 2026-12-25 改成精简面板）：名称编号、属性、特性、Lv5、种族值、进化、推荐培养；左右切换在 29 只里，底下「返回选择 / 确认选择」 */
let starterMode=false;
function starterDetail(id){ stId=id; stSel=id; starterMode=true; const L=STARTER_ALL, i=L.indexOf(id), T1=TYC[SP[id][2]]||'#7ac74c', T2=TYC[SP[id][8]||SP[id][2]]||T1, b=BASE6[id]||[];
  const abs=abList(id).map(a=>`<div><b>${abName(a)}</b><div class="muted">${abDesc(a)}</div></div>`).join('')||'<span class="muted">—</span>';
  $('#battle').innerHTML=`<div class="md-head"><div class="md-nav"><button class="btn alt" data-m="sn:prev" aria-label="上一只">◀</button><button class="btn alt" data-m="sn:next" aria-label="下一只">▶</button><span class="muted">${i+1}/${L.length}</span></div>
    <div class="muted" style="text-align:center">选择你的第一只宝可梦</div><div class="md-hact"><button class="btn alt" data-m="monclose">关闭</button></div></div>
  <div class="md-body stp">
    <div class="stp-top"><div class="stp-art" style="--c1:${T1};--c2:${T2}"><img src="${SPR[id]}" alt=""></div>
      <div class="stp-id"><div class="muted">#${String(id).padStart(3,'0')} · ${SP[id][1]} · 第${SP[id][9]}代</div><h2>${SP[id][0]}</h2><div class="sttys">${stTys(id,1)}</div><div class="stp-lv"><span>Lv.5</span>初始宝可梦</div></div></div>
    <div class="stp-grid">
      <section class="stp-s"><header>特性</header>${abs}</section>
      <section class="stp-s"><header>种族值 <span class="muted">合计 ${b.reduce((x,y)=>x+y,0)}</span></header>${baseBars(id,false)}</section>
      <section class="stp-s"><header>进化路线</header>${pdChain(id)}</section>
      <section class="stp-s"><header>推荐培养</header>${stAdvice(id)}</section>
    </div></div>
  <div class="md-foot stp-foot"><button class="btn alt" data-m="monclose">返回选择</button><button class="btn red" data-m="stgo:${id}">确认选择 ${SP[id][0]}</button></div>`;
  $('#battle').querySelectorAll('.pd-en[data-m]').forEach(x=>{ x.removeAttribute('data-m'); x.style.cursor='default'; });   /* 进化路线只看，不能点进图鉴 */
  $('#modal').hidden=false; trimImgs('.stp-art>img,.pd-en img');
}
/* ---------- 委托任务（Kris 2026-10-25）：今天有新的 TO（Status = Ongoing Task / Ongoing Email）就随机生成一条；难度不超过训练家等级，等级固定混合，生成后不能改、不能重抽 ---------- */
const CM_MAX=6, CMV={rows:null,at:0,loading:false,err:''};
function cmFor(){ if(!S.cm||S.cm.day!==today()) S.cm={day:today(),list:[],seen:{},team:[]}; if(!S.cm.team) S.cm.team=[]; }
/* 全员奖励：任何一位成员完成某条委托，所有成员都能领到这条委托的奖励（每人每条一次）。S.cm.team = 别的成员完成、我还没领的 {key,by,t,r,cl,kind,c}；
   原型里用开发者工具模拟，Console 里要后端存「谁完成了、谁领了」。我自己完成的那条不会再在这里出现。 */
const cmTeamOpen=()=>((S.cm&&S.cm.team)||[]).filter(x=>!x.c).length;
function genCm(e){
  const cl=pickLv('cm'), t=Math.floor(cl/10), L=S.tl||1, R=(c,st,it)=>({coins:Math.round(c*(1+cl/25)),stars:Math.round(st*(1+cl/25)),...(it?{items:it}:{})});
  const pool=[{k:'won',n:1+t*2+(cl>=5?1:0),t:'赢得战斗',r:R(120,6,{candy:1+t})},{k:'fed',n:3+t*2,t:'给宝可梦喂食',r:R(100,5,{m_xp1:1+Math.floor(t/2)})},{k:'caught',n:1+t,t:'捕捉野生宝可梦',r:R(140,6,{b_great:2+t})}];
  if(L>=8) pool.push({k:'harvest',n:1+t,t:'在农场收获',r:R(130,6,{br_sitrus:2+t})});
  if(L>=10) pool.push({k:'mine',n:2+t*2,t:'在矿洞挖掘',r:R(150,8,{i80:1})});
  if(L>=12) pool.push({k:'explore',n:1+Math.floor(t/2),t:'完成地图探索',r:R(180,8,{m_xp2:1+Math.floor(t/3)})});
  if(L>=15) pool.push({k:'boss',n:1,t:'击败世界 Boss',r:R(300,15,{m_xp3:1})});
  const q=pool[Math.floor(Math.random()*pool.length)];
  return {key:e.key,kind:e.kind,k:q.k,n:q.n,h:0,c:0,cl,t:`${q.t} ${q.n} 次`,r:q.r}; }
/* 单机版：每天 SGT 0、4、8、12、16、20 点各来一条委托（任务 / 邮件交替），一天最多 6 条，0 点清空；联机（Console）时仍按真实的 TO 来 */
function cmLocal(){ if(LIVE()||!S.chosen) return false; cmFor(); const h=new Date(Date.now()+8*3600e3).getUTCHours(), due=Math.min(CM_MAX,Math.floor(h/4)+1); let ch=false;
  for(let i=0;i<due;i++){ const key='L'+S.cm.day+'-'+i; if(S.cm.seen[key]) continue; S.cm.seen[key]=1; S.cm.list.push(genCm({key,kind:i%2?'email':'task'})); ch=true; }
  return ch; }
setInterval(()=>{ try{ if(S&&S.chosen&&cmLocal()){ save(); if(tab==='cm') rCM(); else renderShell(); } }catch(e){} },4000);
function cmSync(){ if(!LIVE()||dayShift||CMV.rows===null) return false; cmFor(); let ch=false;
  CMV.rows.forEach(e=>{ if(S.cm.seen[e.key]) return; S.cm.seen[e.key]=1; ch=true; if(S.cm.list.length<CM_MAX) S.cm.list.push(genCm(e)); });
  return ch; }
function cmLoad(force){ const Y=window.__POKEFARM_SYNC; if(!Y||CMV.loading) return; if(!force&&CMV.rows&&Date.now()-CMV.at<60000) return; CMV.loading=true;
  fetch(Y.url.replace(/save$/,'commissions'),{credentials:'same-origin'}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{ CMV.rows=j.items||[]; CMV.at=Date.now(); CMV.err=''; }).catch(e=>{ CMV.err='读取失败（'+e+'）'; if(CMV.rows===null) CMV.rows=[]; }).finally(()=>{ CMV.loading=false; const ch=cmSync(); if(ch) save(); if(tab==='cm') rCM(); else if(ch) renderShell(); }); }
let CMF={k:'',s:''};   /* 委托板的筛选（类型）和排序（rw = 奖励高到低） */
function rCM(){
  cmFor(); if(LIVE()) cmLoad(); else cmLocal(); const L=S.cm.list, n=Object.keys(S.cm.seen).length;
  const CMD={won:'在战斗中取得胜利，证明你的实力。',fed:'给宝可梦喂食，让它们保持好状态。',caught:'在野外捕捉宝可梦，为联盟补充图鉴。',harvest:'在农场里完成作物收获，为联盟提供农场数据。',mine:'在矿洞里挖掘，为联盟找来矿石。',explore:'完成地图探索，为联盟带回新情报。',boss:'击败世界 Boss，保护联盟的安全。'};
  /* 委托板改版（Kris 2026-12-23）：上面统计（今日委托 / 进行中 / 待领取 / 累计完成），卡片变紧凑、状态用颜色边和标签分（可领取金色、进行中绿色、已领取灰色），
     可领取排最前、已领取折叠到下面；可按类型筛选、按奖励排序；进行中的有「前往」直接到对应玩法 */
  const CMN={won:'战斗',fed:'喂食',caught:'捕捉',harvest:'农场',mine:'矿洞',explore:'探索',boss:'世界 Boss'}, CMGO={won:'wild',fed:'ranch',caught:'wild',harvest:'farm',mine:'mine',explore:'explore',boss:'boss'};
  const rwv=r=>(r.coins||0)+(r.stars||0)*25+Object.values(r.items||{}).reduce((a,x)=>a+x*150,0);
  const stOf=(q,team)=>q.c?'done':team?'ready':q.h>=q.n?'ready':'run';
  /* 委托卡片改成和紧急任务一样的框架（Kris 2026-12-26）：左边彩色边 + 图标，类型标签 + 标题 + 说明，下面「进度 / 来源 / 等级 / 奖励」，右边按钮 */
  const CMK={won:'#d8473a',fed:'#5aa64a',caught:'#3a8fe0',harvest:'#8a9a2a',mine:'#8a6a4a',explore:'#1f9a8a',boss:'#7b5ba8'};
  const cmIc=k=>{ try{ return questIcon(k)||iImg('ball',44); }catch(e){ return iImg('ball',44); } };
  const cmRow=(q,i,team)=>{ const pr=Math.min(100,Math.round(100*q.h/q.n)), st=stOf(q,team), stl={ready:'可领取',run:'进行中',done:'已领取'}[st];
    const btn=st==='done'?'<span class="ugok">✓ 已领取</span>'
      :st==='ready'?`<button class="btn ugamb" ${team?`data-cmt="${i}"`:`data-cm="${i}"`}>领取奖励</button>`:`<button class="btn alt" data-cmgo="${CMGO[q.k]||'ranch'}">前往${CMN[q.k]?' · '+CMN[q.k]:''} ›</button>`;
    const rows=team?`<div><span>完成</span><b>${q.by}</b></div><div><span>等级</span><b>委托 Lv${q.cl}</b></div>`
      :`<div class="cmpg"><span>进度</span><b class="cmpb"><i class="ugpb"><i style="width:${pr}%"></i></i><em>${Math.min(q.h,q.n)} / ${q.n}</em></b></div><div><span>来源</span><b>${q.kind==='email'?'邮件委托':'任务委托'} · Lv${q.cl}</b></div>`;
    return `<div class="ugc2 cmc3 ${st==='done'?'done':''} st-${st}" style="--c:${CMK[q.k]||'#6a8a5a'}"><div class="ugi">${cmIc(q.k)}</div><div class="ugb"><div class="ugh"><span class="ugk">${CMN[q.k]||'委托'}</span><b>${q.t}</b><span class="cmst ${st}">${stl}</span></div><div class="muted ugd">${CMD[q.k]||'完成联盟的委托。'}</div>
      <div class="ugn2">${rows}<div><span>${team?'全员':'奖励'}</span><b class="ugrw2">${rtext(q.r).replace(/^道具：/,'')}</b></div></div></div><div class="ugr2">${btn}</div></div>`; };
  const ks=[...new Set([...S.cm.list,...S.cm.team].map(q=>q.k))], F=CMF.k&&ks.includes(CMF.k)?CMF.k:'';
  const all=[...S.cm.list.map((q,i)=>({q,i,team:false})),...S.cm.team.map((q,i)=>({q,i,team:true}))].filter(x=>!F||x.q.k===F);
  const ord={ready:0,run:1,done:2}, srt=(x,y)=>ord[stOf(x.q,x.team)]-ord[stOf(y.q,y.team)]||(CMF.s==='rw'?rwv(y.q.r)-rwv(x.q.r):0);
  const open=all.filter(x=>stOf(x.q,x.team)!=='done').sort(srt), done=all.filter(x=>stOf(x.q,x.team)==='done');
  const nReady=[...S.cm.list.map(q=>stOf(q,false)),...S.cm.team.map(q=>stOf(q,true))].filter(x=>x==='ready').length, nRun=S.cm.list.filter(q=>stOf(q,false)==='run').length, nDoneToday=S.cm.list.filter(q=>q.c).length;
  $('#main').innerHTML=`<section class="panel"><div class="card xhero ckh"><div class="xart" style="background-image:url(${XART.daily})"></div><div class="xin"><h2 class="xt"><span class="xi">${iImg('b_great',30)}</span>联盟委托板</h2><div class="muted">接受联盟委托，完成后领奖励。</div></div></div>
  <div class="card"><div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><span class="chip">今天完成 <b>${nDoneToday} / ${L.length}</b></span><span class="chip">进行中 <b>${nRun}</b></span><span class="chip ${nReady?'cmrdy':''}">待领取 <b>${nReady}</b></span><span class="chip">累计完成 <b>${(S.life&&S.life.cm)||0}</b></span><span class="muted">${LIVE()?`每有一条新的 TO 就来一条委托，一天最多 ${CM_MAX} 条，0 点清空。今天已出现 ${n} 条。`:`每 4 小时来一条，一天最多 ${CM_MAX} 条，0 点清空。`}${CMV.err?` <span class="tag r2">${CMV.err}</span>`:''}</span>${(()=>{ const k=S.cm.list.filter(q=>stOf(q,false)==='ready').length; return `<button class="btn ugamb ugall" id="cmall" ${k?'':'disabled'}>一键领取${k?`（${k}）`:''}</button>`; })()}</div><div class="bar" style="margin-top:8px"><i style="width:${L.length?nDoneToday/L.length*100:0}%"></i></div>${LIVE()?`<div class="muted" style="font-size:12.5px;margin-top:6px">全局奖励：任何一位成员完成某条委托，所有成员都能领到（每人每条一次）。</div>`:''}</div>
  ${ks.length>1?`<div class="cmbar"><div class="cmfil">${[['','全部'],...ks.map(k=>[k,CMN[k]||k])].map(([k,l])=>`<button class="bchip ${F===k?'on':''}" data-cmf="${k}">${l}</button>`).join('')}</div><div class="cmsort"><span class="muted">排序</span><button class="bchip ${CMF.s!=='rw'?'on':''}" data-cms="">默认</button><button class="bchip ${CMF.s==='rw'?'on':''}" data-cms="rw">奖励高 → 低</button></div></div>`:''}
  ${open.length?`<div class="ugl">${open.map(x=>cmRow(x.q,x.i,x.team)).join('')}</div>`:`<div class="card"><div class="muted">${all.length?'都领完了！下一条委托来了再看看。':!LIVE()?'下一条委托马上就来。':CMV.rows===null?'读取中…':'今天还没有新的 TO。'}</div></div>`}
  ${done.length?`<details class="pz-fold cmfold"><summary>已领取 ${done.length} 条</summary><div class="ugl">${done.map(x=>cmRow(x.q,x.i,x.team)).join('')}</div></details>`:''}</section>`;
  document.querySelectorAll('[data-cmf]').forEach(b=>b.onclick=()=>{ CMF.k=b.dataset.cmf; rCM(); });
  document.querySelectorAll('[data-cms]').forEach(b=>b.onclick=()=>{ CMF.s=b.dataset.cms; rCM(); });
  document.querySelectorAll('[data-cmgo]').forEach(b=>b.onclick=()=>go(b.dataset.cmgo));
  const cmClaim=q=>{ q.c=1; lifeAdd('cm'); S.cm.team.forEach(x=>{ if(x.key===q.key) x.c=1; }); if(LIVE()) sharedPost('complete',{kind:'cm',key:q.key,snap:{k:q.k,n:q.n,t:q.t,r:q.r,cl:q.cl,kind:q.kind}}).then(()=>sharedLoad(true)); give(q.r); return tgain(15+5*Math.floor(q.cl/10)); };
  document.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>{ const q=S.cm.list[b.dataset.cm]; if(!q||q.c||q.h<q.n) return; rwRun('领取委托奖励',()=>{ const t=cmClaim(q); return '委托奖励：'+rtext(q.r)+(LIVE()?'；全体成员也都能领到这份奖励；':'；')+t; }); render(); });
  { const a=$('#cmall'); if(a) a.onclick=()=>{ const Q=S.cm.list.filter(q=>!q.c&&q.h>=q.n); if(!Q.length) return; rwRun(`一键领取 ${Q.length} 条委托`,()=>{ const t=Q.map(cmClaim); return `委托 ${Q.length} 条：`+Q.map(q=>rtext(q.r)).join('；')+(LIVE()?'；全体成员也都能领到这些奖励；':'；')+t.join('；'); }); render(); }; }
  document.querySelectorAll('[data-cmt]').forEach(b=>b.onclick=()=>{ const x=S.cm.team[b.dataset.cmt]; if(!x||x.c) return;
    const go2=()=>{ if(x.c) return; x.c=1; S.cm.list.forEach(q=>{ if(q.key===x.key) q.c=1; }); rwRun('领取全员委托奖励',()=>{ give(x.r); return `${x.by} 完成的委托奖励：`+rtext(x.r)+'；'+tgain(10+5*Math.floor(x.cl/10)); }); render(); };
    if(LIVE()) return sharedPost('claim',{kind:'cm',key:x.key}).then(r=>{ if(!r.ok){ sharedLoad(true); return sharedErr(r); } go2(); });
    go2(); });
}
/* ---------- daily ---------- */
const CHECK_R=[{coins:50,stars:3},{coins:60,stars:3,items:{berry:2}},{coins:80,stars:5},{stars:8,items:{ball:2}},{coins:100,stars:5,items:{berry:3}},{stars:10},{stars:18,items:{candy:2},chest:1}];   /* 每天都有星尘（Kris 2026-12-28） */
/* 签到奖励随训练家等级变多（Kris 2026-11-06）：每升 1 级多 10%，Lv50 约 ×5.9；连续第 14 天送超稀有宝箱，第 30 天送传说宝箱，之后每 30 天循环 */
const chkMul=()=>1+Math.max(0,(S.tl||1)-1)*.1;
function chkR(i){ const r=CHECK_R[i], m=chkMul(), o={}; if(r.coins) o.coins=Math.round(r.coins*m/10)*10; if(r.stars) o.stars=Math.round(r.stars*m); if(r.items){ o.items={}; for(const k in r.items) o.items[k]=Math.max(r.items[k],Math.round(r.items[k]*Math.sqrt(m))); } if(r.chest) o.chest=r.chest; return o; }
const chkBig=st=>{ const d=((st-1)%30)+1; return d===30?4:d===14?3:0; };
/* 签到页统一一键领取（Kris 2026-12-25）：签到、每日任务、每周 / 每月任务、全部完成奖励一次领完；领每日任务会推进每周 / 每月进度，所以领到没有新的可领为止 */
function dlyCheckin(){ const y=sgtDate(dayShift-1); S.checkin.streak=(S.checkin.last===y?S.checkin.streak:0)+1; S.checkin.last=today(); progP('checkin'); const r=chkR((S.checkin.streak-1)%7), big=chkBig(S.checkin.streak);
  give(r); zcDrop('sign'); if(r.chest) S.chests[2]++; if(big) S.chests[big]=(S.chests[big]||0)+1; if(RWACC&&(r.chest||big)){ const cs={}; if(r.chest) cs[2]=1; if(big) cs[big]=1; RWACC.push({chests:cs}); } return rtext(r)+(r.chest?'，稀有宝箱 ×1':'')+(big?`，连续签到 ${S.checkin.streak} 天：${CHESTN[big]} ×1`:'')+'；'+tgain(big?150:r.chest?60:20); }
const dlyQReady=()=>S.quests.filter(q=>q.h>=q.n&&!q.c), dlyPReady=k=>(k==='w'?S.wq:S.mq).list.filter(q=>q.h>=q.n&&!q.c), dlyBReady=k=>{ const P=k==='w'?S.wq:S.mq; return !P.b&&P.list.every(q=>q.c); };
function dlyReady(){ questsFor(); periodFor(); return (S.checkin.last!==today()?1:0)+dlyQReady().length+dlyPReady('w').length+dlyPReady('m').length+(dlyBReady('w')?1:0)+(dlyBReady('m')?1:0); }
function dlyClaimAll(){ if(!dlyReady()) return; let n=0;
  rwRun('一键领取全部',()=>{ const out=[]; if(S.checkin.last!==today()){ out.push('签到：'+dlyCheckin()); n++; }
    for(let pass=0;pass<5;pass++){ let got=0;
      const Q=dlyQReady(); if(Q.length){ Q.forEach(q=>{ q.c=1; }); progP('qdone',Q.length); give(mergeR(Q.map(q=>q.r))); Q.forEach(q=>out.push('每日 · '+q.t+'：'+rtext(q.r))); out.push(tgain(Q.reduce((a,q)=>a+(q.easy?10:20+5*Math.floor((S.tl||1)/10)),0))); got+=Q.length; }
      ['w','m'].forEach(k=>{ const L=dlyPReady(k); if(L.length){ out.push(...pClaimMsgs(k,L).map((x,i)=>i<L.length?(k==='w'?'每周 · ':'每月 · ')+x:x)); got+=L.length; } if(dlyBReady(k)){ out.push((k==='w'?'每周':'每月')+'全部完成：'+pBonusMsg(k)); got++; } });
      n+=got; if(!got) break; }
    return out; });
  save(); render(); }
function rDaily(){
  questsFor(); const done=S.checkin.last===today(); const st=S.checkin.streak;
  const ckc=((done||S.checkin.last===sgtDate(dayShift-1)?st:0)%30)+1;
  const chkLines=r=>{ const o=[]; if(r.coins) o.push(`<span class="rw">${coinIcon(20)} <b>${r.coins}</b></span>`); if(r.stars) o.push(`<span class="rw">${starIcon(20)} <b>${r.stars}</b></span>`); Object.keys(r.items||{}).forEach(k=>o.push(`<span class="rw">${iImg(k,22)} ${(ITEMS[k]&&ITEMS[k][0])||k} ×${r.items[k]}</span>`)); if(r.chest) o.push(`<span class="rw">${chestIcon(22,2)} 稀有宝箱 ×${r.chest}</span>`); return o.join(''); };
  const tiles=CHECK_R.map((r0,i)=>{ const r=chkR(i), dn=done?((st-1)%7)>=i:(st%7)>i, now=!done&&(st%7)===i; return `<div class="ckd ${dn?'done':''} ${now?'now':''} ${i===6?'big':''}" ${now?'data-ckgo="1"':''}><div class="ckt">第 ${i+1} 天</div><div class="ckr">${chkLines(r)}</div><span class="ckc">${dn?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg>':''}</span></div>`; }).join('');
  const days=CHECK_R.map((r0,i)=>{const r=chkR(i);const cls=i<(done?st:st)%7||(done&&st%7===0&&st>0)?'':'';const dn=done?((st-1)%7)>=i:(st%7)>i; const now=!done&&(st%7)===i; return `<div class="day ${dn?'done':''} ${now?'now':''}"><b>${i+1}</b>${rtextH(r).replace(/ <span/g,'<br><span')}</div>`}).join('');
  $('#main').innerHTML=`<section class="panel"><div class="card xhero ckh"><div class="xart" style="background-image:url(${XART.daily})"></div><div class="xin"><h2 class="xt"><span class="xi">${iImg('ball',30)}</span>签到 / 每日任务</h2><div class="muted">完成日常训练，领取奖励。</div></div></div>
  <div class="card cks"><div class="row" style="gap:10px;margin-bottom:12px"><span style="display:inline-flex"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#2f7d3a" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3" fill="#e3f1d8"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="9" cy="15" r="1.600" fill="#2f7d3a"/><circle cx="15" cy="15" r="1.600" fill="#e0526e"/></svg></span><h2 style="margin:0">每日签到</h2><span class="muted">连续签到 ${st} 天 · 断签从第 1 天重新算，第 7 天送稀有宝箱</span></div><div class="ckrow">${tiles}</div><div class="row ckft"><button class="btn" id="chk" ${done?'disabled':''}>${done?'今天已签到':'签到'}</button><span class="chip">奖励 ×${chkMul().toFixed(1)}（随训练家等级）</span><span class="chip">再 ${(14-ckc+30)%30+1} 天 超稀有宝箱</span><span class="chip">再 ${30-ckc+1} 天 传说宝箱</span>${(()=>{ const n=dlyReady(); return `<button class="btn dlyall" id="dlyall" ${n?'':'disabled'}>${n?`一键领取全部（${n} 项）`:'目前没有可以领的'}</button>`; })()}</div></div>
  <div class="card"><div class="row" style="justify-content:space-between;margin-bottom:8px"><h2 style="margin:0">每日任务</h2></div><div class="list">${S.quests.map((q,i)=>`<div class="item"><div class="l">${questIcon(q.k)}<div style="min-width:0"><b>${q.t}</b> ${q.easy?'<span class="tag">保底</span>':'<span class="tag r2">进阶</span>'} <span class="muted">${q.h}/${q.n}</span><div class="muted">奖励：${rtextH(q.r)}</div></div></div><button class="btn ${q.c?'alt':''}" data-q="${i}" ${q.h<q.n||q.c?'disabled':''}>${q.c?'已领取':'领取'}</button></div>`).join('')}</div><div class="muted" style="margin-top:8px">任务每天 0 点刷新：前 3 条是保底的简单任务（不管等级多高都有），后面 3 条是随训练家等级变难的任务，次数和奖励都会增加。</div></div></section>`;
  $('#main section.panel').insertAdjacentHTML('beforeend',periodCard('w')+periodCard('m'));
  document.querySelectorAll('[data-ckgo]').forEach(t=>t.onclick=()=>$('#chk').click());
  $('#chk').onclick=()=>{ if(S.checkin.last===today()) return; rwRun('签到成功',dlyCheckin); render(); };
  $('#dlyall').onclick=dlyClaimAll;
  document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ const q=S.quests[b.dataset.q]; q.c=1; progP('qdone'); rwRun('领取任务奖励',()=>{ give(q.r); return q.t+'：'+rtext(q.r)+'；'+tgain(q.easy?10:20+5*Math.floor((S.tl||1)/10)); }); render(); });
}

/* ---------- gacha ---------- */
let lastPull=[], lastEv=false;
/* 回收重复宝可梦（Kris 2026-12-28，取代 2026-11-05 那套不能关的「种类、性别、性格都一样才转」）：卡池标题旁的开关 S.gaDup，默认关。
   打开后，抽到的种类在「我的宝可梦」里已经有了，就不放进箱子，直接换成星尘；数量按稀有度（和兑换一样：普通 2 / 稀有 6 / 超稀有 20）。神兽 / 幻兽、异色、牵绊变身不回收 */
const autoStarOn=()=>!!S.gaDup;
const autoStarVal=id=>XCH[Math.min(4,SP[id][3]||1)].stars;
const autoStarDup=c=>S.mons.some(x=>!x.test&&!x.shiny&&x.id===c.id);   /* 普通和异色分开：只有异色的，抽到普通的不算重复（Kris 2026-12-29） */

const LEGEND_PULLS=300;   /* 抽宝可梦：第 300 抽必出神兽或幻兽，抽到后累计清 0 重新开始；平时抽不到神兽（Kris 2026-10-26） */
/* 珍宝阁每周活动卡池（Kris 2026-10-26）：每周一 0 点（SGT）换一只活动神兽，轮换表写在这里。
   活动卡池和常驻卡池分开：各有各的保底，互不影响；活动卡池里累计 EVENT_PITY 抽必出本周神兽（每周重置） */
const EVENT_PITY=150, EVENT_START='2026-10-26', EVENT_LIST=[150,[144,145,146],[243,244,245],249,250,[377,378,379,894,895],[380,381],382,383,384,[480,481,482],483,484,485,486,487,488,[638,639,640],[641,642,645,905],643,644,646,716,717,718,772,[785,786,787,788],789,800,888,889,890,891,[10169,10170,10171],[898,896,897],[1001,1002,1003,1004],1007,1008,[1014,1015,1016],1017,1024],
  EVENT_MYTH=[151,251,385,386,489,491,492,493,494,647,648,649,719,720,721,801,802,807,808,893,1025];
/* 2026-12-25（Kris）：活动神兽补齐全部神兽，同一组的（三圣鸟、三神兽、卡璞……）一起一期，保底随机给组里的一只；
   有进化的只放第一形态（科斯莫古、熊徒弟、属性：空、霏欧纳、美录坦），进化后的形态不单独出现。
   2026-12-25 晚：两个表都按地区（图鉴编号）排，从 12/25 这一期起两边都从关都重新开始（神兽超梦、幻兽梦幻；关都里超梦排在三圣鸟前面，Kris 要的）；EV_OFF 就是 12/25 那一期的期数 */
const EV_OFF={1:20,2:20}, EV_GNAME={144:'三圣鸟',243:'三神兽',377:'雷吉家族',380:'拉帝兄妹',480:'湖之三神',638:'正义三剑士',641:'云之化身',785:'守护神卡璞',898:'蕾冠王与爱马',1001:'灾祸四宝',1014:'宝伴三兽',10169:'伽勒尔三圣鸟'};   /* 伽勒尔三圣鸟自己一期，排在伽勒尔地区（Kris 2026-12-28） */
const evGrp=eid=>{ for(const x of [...EVENT_LIST,...EVENT_MYTH]) if(Array.isArray(x)&&x.includes(eid)) return x; return [eid]; };
const evGNm=eid=>{ const g=evGrp(eid); return g.length>1?(EV_GNAME[g[0]]||g.map(i=>SP[i][0]).join('、')):SP[eid][0]; };
/* 一组一期：玩家可以自己选保底给哪一只（Kris 2026-12-25），记在 S.evPick[卡池] = {key:这一期, id}；换期就失效；没选就随机 */
const evPick=(k,E)=>{ const p=(S.evPick||{})[k]; return E&&E.ids.length>1&&p&&p.key===E.key&&E.ids.includes(p.id)?p.id:0; };
const evTgt=(k,E)=>{ if(!E||E.ids.length<2) return E?E.nm:''; const id=evPick(k,E); return id?SP[id][0]:E.nm+'（随机一只）'; };
document.addEventListener('click',e=>{ const b=e.target.closest('[data-evpk]'); if(!b) return; const [k,id]=b.dataset.evpk.split(':').map(Number), E=eventNow(k); if(!E.ids.includes(id)) return;
  S.evPick=S.evPick||{}; const cur=evPick(k,E); if(cur===id) delete S.evPick[k]; else S.evPick[k]={key:E.key,id}; save(); toast(cur===id?'已取消，保底随机给组里一只':`保底目标：${SP[id][0]}`); render(); });
const evArt=(eid,cls)=>evGrp(eid).map(i=>`<img src="${spf(i,false)}" alt="" title="${SP[i][0]}"${cls?` class="${cls}"`:''}>`).join('');
/* 两个活动卡池各有各的保底：1 = 活动·神兽，2 = 活动·幻兽 */
const EVP={1:{name:'活动·神兽',kind:'神兽',list:EVENT_LIST,pity:'epity',cnt:'apulls'},2:{name:'活动·幻兽',kind:'幻兽',list:EVENT_MYTH,pity:'mpity',cnt:'mpulls'}};
/* 活动卡池每 3 天轮换一次（Kris 2026-11-05，原来是每周）：从 EVENT_START 起算，每期 3 天，key 是这一期的第一天 */
const EV_DAYS=3;
function evPeriod(){ const t=Date.parse(today()+'T00:00:00Z'), d=Math.floor((t-Date.parse(EVENT_START+'T00:00:00Z'))/864e5), p=Math.floor(d/EV_DAYS), st=Date.parse(EVENT_START+'T00:00:00Z')+p*EV_DAYS*864e5; return {p,key:new Date(st).toISOString().slice(0,10),left:EV_DAYS-(d-p*EV_DAYS)}; }
function eventNow(k){ k=k||1; const L=EVP[k].list, w=evPeriod(), n=L.length, wk=w.p-(EV_OFF[k]||0), i=((wk%n)+n)%n, g=[].concat(L[i]); return {id:g[0],ids:g,nm:evGNm(g[0]),next:[].concat(L[(i+1)%n])[0],left:w.left,key:w.key}; }
/* 活动卡池只出本周神兽 / 幻兽的属性（第一属性）的宝可梦：超梦周全是超能力系，烈空坐周全是龙系（Kris 2026-10-28）。出的是第一形态，所以按第一形态的属性挑 */
const evType=eid=>SP[eid][2], evTypes=eid=>[...new Set(evGrp(eid).flatMap(i=>[SP[i][2],SP[i][8]]).filter(Boolean))];   /* 一组一期：组里全部的属性 */   /* 双属性的神兽 / 幻兽：卡池里两种属性的宝可梦都有（Kris 2026-10-30） */
/* 战斗中 / 带专属道具才会变的形态（Kris 2026-12-28）：不会单独出现在卡池，抽到过的变回原本的样子。值 = 原本的样子 */
const BTLF={10013:351,10014:351,10015:351,10017:555,10178:10177,10026:681,10127:746,10136:774,10137:774,10138:774,10139:774,10140:774,10141:774,10142:774,10143:778,10185:875,10187:877,10256:964,10402:845,10403:845,10408:421};
const poolForm=i=>i<=1025||(typeof REGFORM!=='undefined'?!!REGFORM[i]:/（(阿罗拉|伽勒尔|洗翠|帕底亚|白条纹)的样子/.test(SP[i][0]));   /* 卡池只放一般的样子和地区的样子（阿罗拉等）；洛托姆的家电、小陨星的核心、刀剑形态等都不放 */
const evRoots=Ts=>{ Ts=[].concat(Ts); const k='_evr'+Ts.join('/'); if(!evRoots[k]){ const m={}; Object.keys(SP).forEach(i=>{ i=+i; if(SP[i][10]>=2||!poolForm(i)) return; const r=rootOf(i); if(!m[r]&&[SP[r][2],SP[r][8]].some(x=>x&&Ts.includes(x))&&SP[r][10]<2&&SP[r][3]<4&&!UB.includes(r)) m[r]=1;   /* 稀有度 4 是传说档，超级进化（超级超梦 X、超级烈空坐……）也在里面，都不要 */ }); evRoots[k]=Object.keys(m).map(Number); } return evRoots[k]; };
function evRoll(eid,forceHigh){ const T=evTypes(eid); let r=Math.random()*100, rar=r<8?3:r<30?2:1; if(forceHigh&&rar<3) rar=3;
  const all=evRoots(T); for(let q=rar;q>=1;q--){ const c=all.filter(i=>Math.min(3,SP[i][3])===q); if(c.length) return c[Math.floor(Math.random()*c.length)]; } return all.length?all[Math.floor(Math.random()*all.length)]:rollMon(forceHigh); }
function rollMon(forceHigh){
  let r=Math.random()*100; let rar= r<8?3: r<30?2:1; if(forceHigh&&rar<3) rar=3;
  return pickId(rar,S.tl||1);
}
function pull(n,ev){
  { const g=monGuard(); if(g) return toast(g); }
  if(monCnt()+(n||1)>monCap()) return toast(monCnt()>=monCap()?capMsg():`箱子只剩 ${monCap()-monCnt()} 个位置（上限 ${monCap()} 只），不够抽 ${n||1} 次`);
  if(S.stars>=n*10) progP('pull',n);
  const cost=n*10; if(S.stars<cost) return toast('星尘不够'); S.stars-=cost; lastPull=[]; lastEv=ev||0; window.__pkGot=[];
  const P=ev?EVP[ev]:null, E=ev?eventNow(ev):null; if(S.aweek!==evPeriod().key){ S.aweek=evPeriod().key; S.apulls=0; S.mpulls=0; }
  const seen=new Set();   /* NEW：抽之前图鉴里没有、这一次召唤里第一次出现（Kris 2026-12-18） */
  for(let i=0;i<n;i++){ let id, ft=0, pv=0;
    if(ev){ S[P.pity]=(S[P.pity]||0)+1; S[P.cnt]=(S[P.cnt]||0)+1;
      if(S[P.cnt]>=EVENT_PITY){ const g=evPick(ev,E)||E.ids[Math.floor(Math.random()*E.ids.length)]; id=g; ft=1;   /* 活动保底就给这一期的那只，不再随机变成伽勒尔的样子（伽勒尔三圣鸟另外一期，Kris 2026-12-28） */ pv=1; S[P.cnt]=0; } else { if(S[P.pity]>=30) pv=1; id=evRoll(E.id,S[P.pity]>=30); if(E.ids.some(x=>rootOf(x)===rootOf(id))){ ft=1; S[P.cnt]=0; } }
      if(SP[id][3]>=3) S[P.pity]=0; }
    else { S.pity++; S.pulls=(S.pulls||0)+1; S.pkc=(S.pkc||0)+1; if(S.pkc>=300){ S.pkc=0; pkTrig(); }   /* 自选券改成每累计 300 抽送一次，和传说保底无关（Kris 2026-11-17） */   /* 只有传说保底（第 300 抽）才送自选券（Kris 2026-11-04） */   /* 常驻卡池每次触发保底（超稀有 30 抽 / 传说 300 抽）送自选券，5 次一轮（Kris 2026-11-04） */
      if(S.pulls>=LEGEND_PULLS||Math.random()<0.01){ if(S.pulls>=LEGEND_PULLS) pv=1; const q=gStdList().L; id=formRoll(q[Math.floor(Math.random()*q.length)],100); S.pulls=0; }   /* 第 300 抽必出神兽 / 幻兽，不看训练家等级（Kris 2026-10-28） */ else { if(S.pity>=30) pv=1; id=rollMon(S.pity>=30); }
      if(SP[id][3]>=3) S.pity=0; if(SP[id][10]>=2) S.pulls=0; }   /* 提前出神兽 / 幻兽也清 0 */
    /* 抽卡改版（Kris 2026-10-28）：普通宝可梦只能抽到第一形态，有进化的 Lv5、没有进化的 Lv10；神兽 / 幻兽不受影响（还是原来的等级） */
    if(SP[id][10]<2) id=rootOf(id);
    let bbHit=0; if(typeof bbRoll==='function'&&bbRoll(id,ev&&E?E.id:0)){ id=656; bbHit=1; }   /* 超稀有档有几率换成带「牵绊变身」的呱呱泡蛙（Kris 2026-11-04） */
    /* 活动传说的异色（Kris 2026-12-28）：两个活动卡池各算各的，每次保底没出异色就 +1%，出了异色归零；换期不清。隐藏的，画面上不写 */
    let sh=rollShiny(); if(ev&&ft){ const e=S.evsh=S.evsh||{}; sh=Math.random()<SHINY_RATE+(e[ev]||0)*.01; e[ev]=sh?0:(e[ev]||0)+1; }
    const lv=SP[id][10]>=2?rollLv(id,'pull'):(EVO[id]&&EVO[id].length?5:10), g=gRoll(id); let cv=0; { const cand={uid:S.nuid,id,lv,exp:0,shiny:sh,g,ball:rarBall(id,Math.min(3,bbHit?3:SP[id][3])),src:'pull'};   /* 记下抽卡动画里那颗球（2026-12-24） */ if(autoStarOn()&&!sh&&!bbHit&&SP[id][10]<2&&autoStarDup(cand)){ cv=autoStarVal(id); S.stars+=cv; } else { S.nuid++; S.mons.push(cand); } } if(bbHit){ const mm=S.mons[S.mons.length-1]; mm.bb=1; mm.g='M'; window.__bbGot=(window.__bbGot||0)+1; } const nw=!cv&&!(S.dex&&S.dex[id])&&!seen.has(id), snw=!cv&&sh&&!(S.dexS&&S.dexS[id])&&!seen.has('s'+id); seen.add(id); if(sh) seen.add('s'+id);
    const mgs=nw&&SP[id][10]>=2?lgMegaGift(id):null;
    lastPull.push({id,sh,lv,g:bbHit?'M':g,ft,bb:bbHit,cv,pv,nw,snw,mgs,uid:cv?null:S.nuid-1}); }
  gLog(ev?(ev===2?'ev2':'ev1'):'std',ev?E.nm:'',n,lastPull.map(gLogMon));
  render(); gachaMonPop();
}
const tyFrame=id=>`--c1:${TYC[SP[id][2]]||'#aaa'};--c2:${TYC[SP[id][8]||SP[id][2]]||'#aaa'}`;   /* 抽宝可梦的框：边框用宝可梦的属性颜色，双属性是两种颜色渐变 */
/* ===== 珍宝阁改版（Kris 2026-12-18）：五个卡池同一套布局——上面卡池横幅（按卡池换主题色），左边「召唤中心」（余额、保底进度、召唤按钮显示消耗和剩余），
   右边「奖池内容」；抽卡结果卡片边框保留属性色，稀有度改用左上角标签 + 边框粗细 / 光效，异色是右上角闪光；有 NEW / 重复；神兽、幻兽、异色先单独登场；
   召唤记录（最近 100 次）、概率详情弹窗 ===== */
const gFmt=n=>Math.floor(+n||0).toLocaleString('en-US');
const gCur=c=>c==='coins'?{ic:coinIcon,n:'金币',v:S.coins||0}:{ic:starIcon,n:'星尘',v:S.stars||0};
/* 按稀有度给球：神兽 / 幻兽 = 高级球，超稀有 = 超级球，其他 = 精灵球（抽卡动画、宝可梦中心治疗机都用这个） */
const rarBall=(id,q)=>SP[id]&&SP[id][10]>=2?'b_ultra':(q!=null?q:SP[id]&&SP[id][3])>=3?'b_great':'ball';
const monBall=m=>m.ball||rarBall(m.id);   /* 自己捉的用捉它的那颗球，没有记录（抽卡、孵化、送的……）按稀有度 */
const GQC={1:'#8f9c7d',2:'#4a8fd0',3:'#a45fd8',L:'#e0a020'}, GQN={1:'普通',2:'稀有',3:'超稀有',L:'传说'};
function gBal(c){ const C=gCur(c); return `<div class="gbal">${C.ic(20)}<span>${C.n}余额</span><b>${gFmt(C.v)}</b></div>`; }
/* 召唤按钮：显示这次扣多少、抽完剩多少；不够时按钮变灰，写还差多少 */
function gBtns(c,a1,a10,c1,c10,s10){ const C=gCur(c), b=(a,cost,lab,pri,sm)=>`<button class="gbt ${pri}" ${a} ${C.v<cost?'disabled':''}><b>${lab}</b><span>${C.ic(16)} 消耗 ${gFmt(cost)}</span><small class="${C.v<cost?'no':''}">${C.v>=cost?'剩余 '+gFmt(C.v-cost):'还差 '+gFmt(cost-C.v)+' '+C.n}</small><em>${sm}</em></button>`;
  return `<div class="ghbt">${b(a1,c1,'召唤 ×1','','单次召唤')}${b(a10,c10,'召唤 ×10','pri',s10||'十连 = 连抽 10 次')}</div>`; }
/* 保底进度条：[名字, 现在, 上限, 颜色, 说明（不写就是「还差 N 抽触发保底」）] */
function gPit(rows){ return `<div class="gpit">${rows.map(([t,v,m,c,nt])=>`<div class="gpr"><div class="gprh"><span>${t}</span><b>${gFmt(v)} / ${gFmt(m)}</b></div><div class="bar"><i style="width:${Math.min(100,v/m*100)}%;${c?'background:'+c:''}"></i></div><small>${nt||`还差 ${gFmt(Math.max(1,m-v))} 抽触发保底`}</small></div>`).join('')}</div>`; }
const gSpr=(ids,max)=>`<div class="gsprs">${ids.slice(0,max||ids.length).map(id=>`<img src="${spf(id,false)}" alt="${SP[id][0]}" title="${SP[id][0]}" loading="lazy">`).join('')}${max&&ids.length>max?`<span>+${ids.length-max}</span>`:''}</div>`;
/* 概率分布条：[名字, 百分比, 颜色, 种数] */
function gDist(rows){ return `<div class="gdist">${rows.map(([n,p,c])=>`<i style="flex:${p} 1 0;background:${c}" title="${n} ${p}%"></i>`).join('')}</div><div class="gdl">${rows.map(([n,p,c,k])=>`<span><i style="background:${c}"></i>${n} <b>${typeof p==='number'?p+'%':p}</b>${k!=null?`<small>${k} 种</small>`:''}</span>`).join('')}</div>`; }
/* 卡池里能抽到的宝可梦 */
const gEvList=eid=>{ const L={1:[],2:[],3:[]}; evRoots(evTypes(eid)).forEach(i=>L[Math.min(3,SP[i][3])].push(i)); for(const k in L) L[k].sort((a,b)=>a-b); return L; };
const gStdList=()=>{ const cap=S.tl||1, L={1:[],2:[],3:[]}; [1,2,3].forEach(r=>{ L[r]=POOL[r].filter(id=>id<=1025&&rootOf(id)===id&&okSp(id,cap)&&SP[id][10]<2); }); L.L=POOL[4].filter(x=>SP[x][10]>=2&&x<=1025&&rootOf(x)===x); return L; };   /* 神兽 / 幻兽也只出第一形态（Kris 2026-12-25）：科斯莫古、熊徒弟、属性：空、霏欧纳、美录坦，进化后的不单独出 */
const gStdP={1:69.3,2:21.8,3:7.9,L:1};   /* 先 1% 神兽 / 幻兽，剩下 99% 再按 70 / 22 / 8 分 */
const GIT=[['普通',70,'#8f9c7d',[['br_sitrus','树果',35],['potion','战斗道具',27],['ball','精灵球 / 超级球',20],['$c','金币',18]]],['稀有',22,'#4a8fd0',[['i83','进化道具',28],['m_xp2','经验糖果 S / M',22],['$tm','招式学习器',20],['b_ultra','高级球',15],['$s','星尘',15]]],['超稀有',8,'#a45fd8',[['zc_electrium-z','Z 纯晶',50],['hd_flame','携带道具（宝珠、红线……）',25],['m_xp3','经验糖果 L',25]]],['传说','第 300 抽','#e0a020',[['b_master','大师球'],['m_xp4','经验糖果 XL'],['candy','神奇糖果'],['b_beast','究极球'],['b_origin','起源球'],['mc_hp','粘糕'],['gm_3','宝石'],['ms_venusaurite','超级石']]]];
const gIIc=(k,sz)=>k==='$c'?coinIcon(sz):k==='$s'?starIcon(sz):k==='$tm'?iImg('tm_一般',sz):iImg(k,sz);

/* ---------- 召唤记录 ---------- */
const GH_MAX=100, GHP={ev1:'活动 · 神兽',ev2:'活动 · 幻兽',std:'常驻 · 宝可梦',item:'常驻 · 道具',gem:'常驻 · 道具（宝石）',mint:'常驻 · 道具（薄荷）',pl:'活动 · 道具（石板）'};
function gLog(p,sub,n,r){ S.ghist=S.ghist||[]; S.ghist.unshift({t:Date.now(),p,s:sub||'',n,r}); if(S.ghist.length>GH_MAX) S.ghist.length=GH_MAX; }
/* 珍宝阁第一次抽到神兽 / 幻兽，送它的超级石和专属道具（原始回归送宝珠；超梦两颗都送；烈空坐不用石头，没有）（Kris 2026-12-24）。
   这些神兽 / 幻兽不在超级进化挑战里，石头改从这里拿。S.lgMg 记已经送过的，不会重复送 */
function lgMegaGift(id){ S.lgMg=S.lgMg||{}; if(S.lgMg[id]) return null; const st=[...new Set([...(MEGA[id]||[]).map(f=>FORM_STONE[f]),...Object.keys(SIGN).filter(k=>SIGN[k].sp.includes(id)&&!(typeof MASKS!=='undefined'&&MASKS[k])&&!sgOwned(k))].filter(k=>k&&ITEMS[k]))]; if(!st.length) return null;   /* 也送它的专属道具（金刚玉、白玉、心之水滴……，Kris 2026-12-26） */ S.lgMg[id]=1; const items={}; st.forEach(k=>items[k]=1); give({items}); return st; }
const gLogMon=p=>{ const o={m:p.id,q:SP[p.id][10]>=2?'L':Math.min(3,p.bb?3:SP[p.id][3])}; if(p.sh) o.s=1; if(p.snw) o.w=2; else if(p.nw) o.w=1; if(p.pv) o.v=1; if(p.ft) o.u=1; if(p.cv) o.c=p.cv; return o; };
const gLogItem=(d,sp)=>{ const k=Object.keys(d.r.items||{})[0], o={x:rtext(d.r)||'什么也没有',q:d.tier}; if(k) o.k=k; if(sp) o.sp=sp; if(d.pv) o.v=1; return o; };
let GHF={p:'',hi:0};
function gHist(){ const all=S.ghist||[], grp=p=>p==='gem'||p==='mint'?'item':p==='pl'?'ev2':p;
  const hi=x=>x.m?(x.q==='L'||x.q===3||x.s):(x.q>=2||x.sp);
  const tot=all.reduce((a,h)=>a+h.n,0), cnt=f=>all.reduce((a,h)=>a+h.r.filter(f).length,0);
  const td=t=>{ const d=new Date(t), z=x=>String(x).padStart(2,'0'); return `${z(d.getMonth()+1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`; };
  const chip=x=>x.m?`<span class="ghc q${x.q}" title="${GQN[x.q]}${x.s?' · 异色':''}"><img src="${spf(x.m,!!x.s)}" alt="">${SP[x.m][0]}${x.s?'<i class="sh">✦</i>':''}${x.w?`<i class="nw">${x.w===2?'异色 NEW':'NEW'}</i>`:''}${x.v?'<em>保底</em>':''}${x.u?'<em>UP</em>':''}</span>`
    :`<span class="ghc q${x.q+1===4?'L':x.q+1}" title="${ITEM_TIERS[x.q]}">${x.k?iImg(x.k,22):''}${x.x}${x.sp?`<i class="nw">${x.sp}</i>`:''}${x.v?'<em>保底</em>':''}</span>`;
  const rows=all.filter(h=>!GHF.p||grp(h.p)===GHF.p).map(h=>{ const R=GHF.hi?h.r.filter(hi):h.r; if(!R.length) return ''; return `<div class="ghrow"><div class="ghmeta"><b>${td(h.t)}</b><span>${GHP[h.p]||h.p}${h.s?' · '+h.s:''}</span><span class="tag">${h.n===10?'十连召唤':'单次召唤'}</span></div><div class="ghits">${R.map(chip).join('')}</div></div>`; }).join('');
  const F=[['','全部'],['ev1','活动 · 神兽'],['ev2','活动 · 幻兽'],['std','常驻 · 宝可梦'],['item','常驻 · 道具']];
  showRes({title:'召唤记录',body:`<div class="ghsum"><span>共 <b>${gFmt(tot)}</b> 抽</span><span>传说 <b>${cnt(x=>x.m&&x.q==='L')}</b></span><span>异色 <b>${cnt(x=>x.s)}</b></span><span>保底触发 <b>${cnt(x=>x.v)}</b></span></div>
    <div class="ghf">${F.map(([k,n])=>`<button class="fch ${GHF.p===k?'on':''}" data-ghf="${k}" aria-pressed="${GHF.p===k}">${n}</button>`).join('')}<label class="ghhi"><input type="checkbox" data-ghhi ${GHF.hi?'checked':''}> 只看超稀有以上</label></div>
    <div class="ghlist">${rows||`<div class="muted ghnone">${all.length?'没有符合的记录':'还没有召唤记录。抽一次就会出现在这里'}</div>`}</div><div class="muted" style="margin-top:8px">只保留最近 ${GH_MAX} 次召唤（单抽、十连各算一次）。</div>`,actions:[]}); }
document.addEventListener('click',e=>{ const h=e.target.closest('[data-ghist]'); if(h){ GHF.p=h.dataset.ghist||''; GHF.hi=0; return gHist(); } const f=e.target.closest('#gpop [data-ghf]'); if(f){ GHF.p=f.dataset.ghf; gHist(); } });
document.addEventListener('change',e=>{ if(e.target.matches&&e.target.matches('#gpop [data-ghhi]')){ GHF.hi=e.target.checked?1:0; gHist(); } });

/* ---------- 概率详情 ---------- */
function gProb(T){ const sec=(h,b)=>`<div class="gpsec"><h4>${h}</h4>${b}</div>`, ul=a=>`<ul class="gpul">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  const tb=(head,rows)=>`<table class="gptb"><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const dot=(c,n)=>`<span class="gpd"><i style="background:${c}"></i>${n}</span>`;
  const own=new Set(); S.mons.forEach(m=>{ own.add(m.id); own.add(rootOf(m.id)); if(typeof dynBase==='function') own.add(dynBase(m.id)); });   /* 已经拥有的（盒子里有这一只或它的进化）标绿色 ✓（Kris 2026-12-18） */
  const monGrid=(ids,each)=>`<div class="gpown">已拥有 <b>${ids.filter(id=>own.has(id)).length}</b> / ${ids.length}<span class="gpkey"><i class="y"></i>已拥有<i></i>未拥有</span></div><div class="gpmons">${ids.map(id=>`<span class="${own.has(id)?'own':''}" title="${SP[id][0]}${own.has(id)?' · 已拥有':' · 未拥有'}${each?' · '+each:''}">${own.has(id)?'<em>✓</em>':''}<img src="${spf(id,false)}" alt="" loading="lazy"><small>${SP[id][0]}</small></span>`).join('')}</div>`;
  let title='', body='';
  if(T==='ev1'||T==='ev2'){ const k=T==='ev2'?2:1, P=EVP[k], ev=eventNow(k), eid=ev.id, L=gEvList(eid), pct={1:70,2:22,3:8}, ap=S.aweek===ev.key?(S[P.cnt]||0):0;
    title=`${P.name} · 概率详情`;
    body=sec('稀有度概率',tb(['稀有度','概率','种数','每只'],[1,2,3].map(r=>[dot(GQC[r],GQN[r]),pct[r]+'%',L[r].length,L[r].length?(pct[r]/L[r].length).toFixed(2)+'%':'—']).concat([[dot(GQC.L,'本期传说 · '+ev.nm),'只在活动保底出',String(ev.ids.length),'累计 '+EVENT_PITY+' 抽必出'+(ev.ids.length>1?(evPick(k,ev)?SP[evPick(k,ev)][0]:'其中一只'):'')]])))
      +sec('保底规则',ul([`<b>活动保底</b>：累计 ${EVENT_PITY} 抽必出${ev.nm}${ev.ids.length>1?`（${ev.ids.map(i=>SP[i][0]).join('、')}，可以在卡池页选保底给哪一只，没选就随机；${evPick(k,ev)?`现在选的是 ${SP[evPick(k,ev)][0]}`:'现在还没选'}）`:''}，出了清 0。<b>每 3 天换期时清 0，不带到下一期</b>（现在 ${ap}/${EVENT_PITY}，本期还剩 ${ev.left} 天）。`,`<b>超稀有保底</b>：连续 30 抽没出超稀有，第 30 抽必出超稀有；出了超稀有就清 0。换期<b>不清 0</b>。`,`活动 · 神兽、活动 · 幻兽、常驻 · 宝可梦三个卡池的保底<b>各算各的</b>，互不影响。`,`十连 = 连抽 10 次，每一抽都算进保底，没有额外加成。`,`活动卡池<b>不送</b>自选券（自选券只看「常驻 · 宝可梦」的累计抽数）。`]))
      +[3,2,1].map(r=>sec(`${GQN[r]}（${L[r].length} 种，每只 ${L[r].length?(pct[r]/L[r].length).toFixed(2):0}%）`,monGrid(L[r]))).join('')
      +(k===2&&plWeek()?sec('活动 · 道具（石板）',ul([`属性石板 10% · 净空石板 2% · 传说石板 0.5%，其余是普通 / 稀有道具（3 : 1）；重复的石板换成金币或星尘。`,`石板保底：${PL_PITY} 抽没出石板必出一块。传说石板保底：本周累计 ${PL_LEG} 抽必出（每周一清 0）。`])):'');
  } else if(T==='std'){ const L=gStdList(); title='常驻 · 宝可梦 · 概率详情';
    body=sec('稀有度概率',tb(['稀有度','概率','现在能抽到'],[1,2,3,'L'].map(r=>[dot(GQC[r],GQN[r]),gStdP[r]+'%',L[r].length+' 种']))+`<div class="muted">每抽先有 1% 出传说宝可梦；剩下的 99% 里普通 70% · 稀有 22% · 超稀有 8%（所以实际是 69.3% · 21.8% · 7.9%）。普通宝可梦只出第一形态，训练家等级越高，能抽到的种类越多。</div>`)
      +sec('保底规则',ul([`<b>超稀有保底</b>：连续 30 抽没出超稀有以上，第 30 抽必出超稀有；出了超稀有或传说宝可梦就清 0。`,`<b>传说保底</b>：连续 ${LEGEND_PULLS} 抽没出传说宝可梦，第 ${LEGEND_PULLS} 抽必出；提前出了也清 0。`,`两条保底<b>分开计数</b>，常驻卡池不换期，保底一直保留。和活动卡池、道具卡池<b>各算各的</b>。`,`十连 = 连抽 10 次，每一抽都算进保底，没有额外加成。`,`<b>每累计 300 抽</b>送一张自选券（5 次一轮），和保底无关。`]))
      +sec(`传说宝可梦（${L.L.length} 种，每只约 ${(1/L.L.length).toFixed(3)}%）`,monGrid(L.L));
  } else if(T==='item'){ title='常驻 · 道具 · 概率详情';
    body=sec('抽道具：稀有度概率',tb(['稀有度','概率','里面有'],GIT.map(([n,p,c,its])=>[dot(c,n),typeof p==='number'?p+'%':p,`<div class="gpits">${its.map(([k,nm,q])=>`<span>${gIIc(k,22)}${nm}${q?` <small>${q}%</small>`:''}</span>`).join('')}</div>`])))
      +sec('抽道具：保底规则',ul([`<b>超稀有保底</b>：连续 ${ITEM_PITY} 抽没出超稀有以上，第 ${ITEM_PITY} 抽必出超稀有；出了就清 0。`,`<b>传说保底</b>：平时抽不到传说道具，<b>第 ${ITEM_LEG} 抽必出</b>，出了清 0 重新累计。两条保底分开计数。`,`十连 18,000 金币（比单抽 10 次省 2,000），每一抽都算进保底，没有额外加成。`,`<b>每累计 300 抽</b>送一张自选道具券（5 次一轮）。`]))
      +sec('宝石卡池',ul([`每抽 ${GEM_P}% 出宝石（18 种随机一种），其余是普通 75% / 稀有 25% 的道具。`,`宝石保底：${GEM_PITY} 抽没出必出一种，出了清 0。和抽道具的保底各算各的，不送自选券。`]))
      +sec('薄荷卡池',ul([`每抽 ${MINT_P}% 出性格薄荷（25 种随机一种），其余是普通 75% / 稀有 25% 的道具。`,`薄荷保底：${MINT_PITY} 抽没出必出一种，出了清 0。和其他卡池的保底各算各的，不送自选券。`]));
  }
  showRes({title,body:`<div class="gprob">${body}</div>`,actions:[]}); }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-gdup]'); if(!b) return; S.gaDup=S.gaDup?0:1; save(); b.setAttribute('aria-checked',!!S.gaDup); toast(S.gaDup?'已打开：抽到重复的宝可梦直接换成星尘（传说宝可梦、异色不回收）':'已关闭：抽到重复的宝可梦照常放进箱子'); });
document.addEventListener('click',e=>{ const b=e.target.closest('[data-gprob]'); if(b) gProb(b.dataset.gprob); });

/* ---------- 抽卡结果 ---------- */
function gMonCard(p,ix){ const id=p.id, lg=SP[id][10]>=2, q=lg?'L':Math.min(3,p.bb?3:SP[id][3]), lab=lg?'传说':GQN[q];
  const gift=p.mgs?`<span class="gcgift" title="首次获得送的道具：${p.mgs.map(k=>ITEMS[k][0]).join('、')}">赠${[...new Set(p.mgs.map(k=>k.replace(/-[xy]$/,'')))].map(k=>iImg(p.mgs.find(x=>x.replace(/-[xy]$/,'')===k),18)).join('')}</span>`:'';   /* 送的超级石 / 专属道具：右上角单独的角标（Kris 2026-12-26） */
  const st=(p.cv?`<span class="tag gdup">重复 → 星尘 +${p.cv}</span>`:p.snw?'<span class="tag gnew sh">异色 NEW</span>':p.nw?'<span class="tag gnew">NEW</span>':'<span class="tag gdup">重复</span>');
  return `<div class="pull dc rv tf gcd q${q}${p.sh?' sh':''}" style="--i:${ix};${tyFrame(id)}"><span class="gcq">${lab}${p.pv?' · 保底':''}</span>${p.sh?'<span class="gcs" title="异色">✦</span>':''}${gift}<img src="${spf(id,p.sh)}" alt=""><div class="nm"><b>${SP[id][0]}</b>${gSym(p.g)}</div><div class="muted">Lv${p.lv} · ${typeStr(id)}</div><div class="tg">${st}${p.ft?'<span class="tag r4">本期 UP</span>':''}${p.bb?'<span class="tag r4">牵绊变身</span>':''}</div></div>`; }
/* 道具卡片：稀有度标签放左上角；sp(d,ik) 返回特别标签（宝石、薄荷……） */
function gItemCards(ds,sp){ return `<div class="burst r${Math.max(...ds.map(d=>d.tier))+1}"></div><div class="pulls fixed">${ds.map((d,ix)=>{ const ik=Object.keys(d.r.items||{})[0], ic=ik?iImg(ik,56):(d.r.tm||d.r.tm===0)?iImg('tm_'+MV[TMS[d.r.tm]][1],56):d.r.stars?starIcon(56):coinIcon(56), s=sp?sp(d,ik):'';
  return `<div class="pull dc rv gci r${d.tier+1}" style="--i:${ix}"><span class="gcq">${ITEM_TIERS[d.tier]}${d.pv?' · 保底':''}</span>${ic}<div class="nm"><b>${rtext(d.r)||'什么也没有'}</b></div><div class="tg">${s}</div></div>`; }).join('')}</div>`; }
let gNoteNext='';   /* 结果弹窗的提示（重复转星尘、累计 300 抽送券、已收集……）放到底下按钮那一行，不再插在卡片上面撑高弹窗（Kris 2026-12-18） */
function gResHead(rows,c,note){ gNoteNext=note||'';
  /* 抽卡结果的保底（Kris 2026-12-26）：只显示数字和「还差 N 抽」 */
  const C=gCur(c);
  return `<div class="grh2">${rows.map(([t,v,m,cl])=>`<div class="grp2"><div class="grp2h"><small>${t}</small><b>${gFmt(v)} / ${gFmt(m)}</b></div><div class="bar"><i style="width:${Math.min(100,v/m*100)}%;${cl?'background:'+cl:''}"></i></div><em>还差 ${gFmt(Math.max(1,m-v))} 抽</em></div>`).join('')}<div class="grp2 bal"><small>${C.n}余额</small><b>${C.ic(18)}${gFmt(C.v)}</b></div></div>`; }
/* 神兽 / 幻兽 / 异色：先暗屏、精灵球打开，单独登场，再回到结果 */
function gCine(list){ if(!list.length) return; let i=0, el=$('#gcine');
  if(!el){ el=document.createElement('div'); el.id='gcine'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); document.body.appendChild(el);
    el.addEventListener('click',e=>{ const L=el._l||[]; if(e.target.closest('[data-gcn]')){ el._i++; if(el._i>=L.length) el.hidden=true; else el._show(); return; } if(e.target.closest('[data-gcs]')){ el.hidden=true; return; }
      const v=e.target.closest('[data-gcv]'); if(v){ el.hidden=true; const g=$('#gpop'); if(g) g.hidden=true; showMon(+v.dataset.gcv); } });
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!el.hidden){ e.stopImmediatePropagation(); el.hidden=true; } },true); }
  el._l=list; el._i=0;
  el._show=()=>{ const p=el._l[el._i], id=p.id, lg=SP[id][10]>=2, n=el._l.length;
    const gq=lg?'L':Math.min(3,p.bb?3:SP[id][3]), gbk=rarBall(id,gq==='L'?3:gq);
    const lab=lg?'传说':GQN[Math.min(3,SP[id][3])], st=p.snw?'异色 · 首次获得':p.nw?'首次获得':p.sh?'异色 · 重复获得':'重复获得';
    el.innerHTML=`<div class="gcn ${lg?'lg':''} ${p.sh?'sh':''}" style="${tyFrame(id)}"><div class="gcball">${iImg(gbk,84)}</div><div class="gcflash"></div>
      <div class="gcmon"><div class="gcaura"></div>${p.sh?'<span class="gcspk s1">✦</span><span class="gcspk s2">✦</span><span class="gcspk s3">✦</span>':''}<img src="${spf(id,p.sh)}" alt="${SP[id][0]}"></div>
      <div class="gcinfo"><div class="gcq2">${lab}${p.sh?' · 异色':''}</div><h3>${SP[id][0]}${gSym(p.g)}</h3><div class="gtys">${[SP[id][2],SP[id][8]].filter(Boolean).map(t=>`<span class="gty" style="background:${TYC[t]||'#888'}"><span style="display:inline-flex">${tyIcon(t,16)}</span>${t}</span>`).join('')}</div>
      <div class="gcst ${p.nw||p.snw?'nw':''}">Lv${p.lv} · ${st}</div>${p.mgs?`<div class="gcmgs">首次获得奖励：${p.mgs.map(k=>`<span>${iImg(k,22)}${ITEMS[k][0]}</span>`).join('')}</div>`:''}
      <div class="gcbtn">${p.uid!=null?`<button class="btn alt" data-gcv="${p.uid}">查看详情</button>`:''}<button class="btn" data-gcn>${el._i<n-1?`下一只（${el._i+2}/${n}）`:'继续'}</button></div>${n>1?'<button class="gcskip" data-gcs>跳过全部</button>':''}</div></div>`;
    el.hidden=false; const b=el.querySelector('[data-gcn]'); if(b) setTimeout(()=>{ try{ b.focus({preventScroll:true}); }catch(e){} },50); };
  el._show(); }
let gTab='ev1';
function rGacha(){
  const T=gTab, isEv=T==='ev1'||T==='ev2', k=T==='ev2'?2:1;
  const TABS=[['ev1','活动 · 神兽'],['ev2','活动 · 幻兽'],['std','常驻 · 宝可梦'],['item','常驻 · 道具'],['pk','自选']];
  const tyPill=t=>`<span class="gty" style="background:${TYC[t]||'#888'}"><span style="display:inline-flex">${tyIcon(t,16)}</span>${t}</span>`;
  const clk=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
  const head=(n,p)=>`<div class="gsh2"><h2>${n}</h2><div class="glinks">${p==='std'||p==='ev1'||p==='ev2'?`<button type="button" class="gdupsw" role="switch" aria-checked="${!!S.gaDup}" data-gdup title="打开后，抽到「我的宝可梦」里已经有的种类，直接换成星尘（普通 2 / 稀有 6 / 超稀有 20）；传说宝可梦、异色不回收"><span>回收重复宝可梦</span><i></i></button>`:''}${p?`<button class="btn alt" data-gprob="${p}">概率详情</button>`:''}<button class="btn alt" data-ghist="${p||''}">召唤记录</button></div></div>`;
  const sumCard=(n,p,cur,pit,btns,info)=>`<div class="card gsum">${head(n,p)}<div class="gsg"><div class="gsgl">${gBal(cur)}${pit}</div>${btns}</div>${info?`<div class="muted gsinfo">${info}</div>`:''}</div>`;
  const qrow=(q,ids,note,max)=>`<div class="gqr"><div class="gqh"><span class="gpd"><i style="background:${GQC[q]}"></i>${GQN[q]}</span><small>${note}</small></div>${gSpr(ids,max||8)}</div>`;
  let art='', tag='', title='', types='', sub='', cards='', side='';
  if(isEv){ const P=EVP[k], ev=eventNow(k), eid=ev.id, ap=S.aweek===ev.key?(S[P.cnt]||0):0, tys=evTypes(eid), L=gEvList(eid), pct={1:70,2:22,3:8};
    art=ev.ids.length>1?`<div class="gevgrp n${ev.ids.length}">${evArt(eid)}</div>`:`<img src="${spf(eid,false)}" alt="">`; tag=`限定 · 传说`; title=`本期传说 · ${ev.nm}`; types=tys.map(tyPill).join(''); sub=`${clk} 活动剩余 ${ev.left} 天 · 每 3 天轮换 · 下一期：${evGNm(ev.next)}`;
    cards=sumCard(P.name,T,'stars',gPit([['活动保底',ap,EVENT_PITY,'#d8473a',`还差 ${EVENT_PITY-ap} 抽必出${evTgt(k,ev)}`],['超稀有保底',S[P.pity]||0,30,'']]),gBtns('stars',`id="e${k}1"`,`id="e${k}10"`,10,100),
      `本期卡池里只有 <b>${tys.join(' / ')}</b> 系的宝可梦。<b>累计 ${EVENT_PITY} 抽必出${evTgt(k,ev)}</b>${ev.ids.length>1?'（可以在右边选保底目标）':''}，每 3 天换期时清 0；和其他卡池的保底各算各的。`)+(k===2?(plWeek()?`<div class="gcards">${plCard()}</div>`:''):'');
    side=`<div class="gup">${ev.ids.length>1?`<div class="gupg">${evArt(eid)}</div>`:`<img src="${spf(eid,false)}" alt="">`}<div><span class="gtag">本期限定</span><b>${ev.nm}</b><small>传说 · 只在活动保底出 · 还差 ${EVENT_PITY-ap} 抽</small></div></div>
      ${ev.ids.length>1?`<div class="gpick"><div class="gpickh"><b>选择保底目标</b><small>${evPick(k,ev)?`保底必出 ${SP[evPick(k,ev)][0]} · 再点一下取消`:'还没选：保底随机给组里一只'}</small></div><div class="gpickl">${ev.ids.map(i=>`<button class="gpk${evPick(k,ev)===i?' on':''}" data-evpk="${k}:${i}" aria-pressed="${evPick(k,ev)===i}"><img src="${spf(i,false)}" alt=""><span>${SP[i][0]}</span>${evPick(k,ev)===i?'<i>✓</i>':''}</button>`).join('')}</div><div class="muted gpickn">只在这一期有效，换期后要重新选。</div></div>`:''}
      <h4 class="gsub">其他奖励 · ${tys.join(' / ')} 系</h4>${gDist([1,2,3].map(r=>[GQN[r],pct[r],GQC[r],L[r].length]))}
      ${[3,2,1].map(r=>qrow(r,L[r],`${L[r].length} 种 · 每只 ${L[r].length?(pct[r]/L[r].length).toFixed(2):0}%`)).join('')}`;
  } else if(T==='std'){ const L=gStdList();
    art=`<div class="gsp6">${[[25,0,'普通'],[58,0,'稀有'],[149,0,'超稀有'],[6,1,'异色'],[150,0,'传说'],[151,0,'传说']].map(([id,sh,n])=>`<span title="${SP[id][0]}"><img src="${sh?SPRS[id]:SPR[id]}" alt="${SP[id][0]}"></span>`).join('')}</div>`; tag='常驻'; title='抽宝可梦'; sub=`${clk} 常驻卡池 · 不换期，保底一直保留`;
    cards=sumCard('常驻 · 宝可梦','std','stars',gPit([['超稀有保底',S.pity||0,30,''],['传说保底',Math.min(S.pulls||0,LEGEND_PULLS),LEGEND_PULLS,'var(--sun)',`还差 ${LEGEND_PULLS-Math.min(S.pulls||0,LEGEND_PULLS)} 抽必出传说宝可梦`]]),gBtns('stars','id="p1"','id="p10"',10,100),
      `<b>每抽有 1% 出传说宝可梦</b>，连续 ${LEGEND_PULLS} 抽没出则第 ${LEGEND_PULLS} 抽必出；30 抽没出超稀有以上，第 30 抽必出。<b>每累计 300 抽</b>送自选券。`);
    side=`${gDist([1,2,3,'L'].map(r=>[GQN[r],gStdP[r],GQC[r],L[r].length]))}${['L',3,2,1].map(r=>qrow(r,L[r],`${gStdP[r]}% · 现在能抽到 ${L[r].length} 种`)).join('')}`;
  } else if(T==='item'){
    art=`<div class="gsp4">${['ball','br_sitrus','i83','m_xp2','ms_venusaurite','zc_electrium-z'].map(x=>iImg(x,52)).join('')}</div>`; tag='常驻'; title='抽道具'; sub=`${clk} 常驻卡池 · 还有宝石、薄荷卡池`;
    cards=sumCard('常驻 · 道具','item','coins',gPit([['超稀有保底',S.ipity||0,ITEM_PITY,''],['传说保底',S.ipulls||0,ITEM_LEG,'var(--sun)',`还差 ${ITEM_LEG-(S.ipulls||0)} 抽必出传说道具`]]),gBtns('coins','id="item"','id="item10"',2000,18000,'十连比单抽 10 次省 2,000'),
      `分普通 / 稀有 / 超稀有 / 传说四档。30 抽必出超稀有以上，<b>第 ${ITEM_LEG} 抽必出传说</b>，抽到后清 0 重新开始。<b>每累计 300 抽</b>送自选道具券。`)+`<div class="gcards">${gemCard()}${mintCard()}</div>`;
    side=`${gDist(GIT.slice(0,3).map(([n,p,c])=>[n,p,c]))}${GIT.map(([n,p,c,its])=>`<div class="gqr"><div class="gqh"><span class="gpd"><i style="background:${c}"></i>${n}</span><small>${typeof p==='number'?p+'%':p+'必出'}</small></div><div class="gits">${its.map(([k,nm])=>`<span title="${nm}">${gIIc(k,30)}<small>${nm}</small></span>`).join('')}</div></div>`).join('')}`;
  } else { title='自选'; tag='自选'; sub='用抽卡送的自选券，自己挑想要的'; cards=pkCard(); art=`<div class="gsp4 gpka">${[25,133].map(id=>`<img src="${SPR[id]}" alt="">`).join('')}${['i83','zc_electrium-z','m_xp3','hd_flame'].map(x=>iImg(x,44)).join('')}</div>`; }   /* 自选：宝可梦和道具都有图（Kris 2026-12-18） */
  $('#main').innerHTML=`<section class="panel">${monBar()}
  <div class="card gh gh3 gth-${T}"><div class="ghl3">${iImg('b_master',36)}<div><b>珍宝阁</b><small>抽奖中心</small></div></div><div class="gha">${art}</div><div class="ghi"><span class="gtag">${tag}</span><h3>${title}</h3>${types?`<div class="gtys">${types}</div>`:''}<div class="gclk">${sub}</div></div></div>
  <div class="gtabs" role="tablist">${TABS.map(([t,n])=>`<button role="tab" data-gtab="${t}" aria-selected="${t===T}">${n}</button>`).join('')}</div>
  <div class="gbody${side?'':' one'}"><div class="gleft">${cards}</div>${side?`<div class="card gside"><div class="gsh2"><h2>奖池内容</h2>${T!=='pk'?`<button class="btn alt" data-gprob="${T}">${isEv?'看全部':'概率详情'} →</button>`:''}</div>${side}</div>`:''}</div></section>`;
  document.querySelectorAll('[data-gtab]').forEach(b=>b.onclick=()=>{ gTab=b.dataset.gtab; rGacha(); });
  [1,2].forEach(kk=>{ if($('#e'+kk+'1')){ $('#e'+kk+'1').onclick=()=>pull(1,kk); $('#e'+kk+'10').onclick=()=>pull(10,kk); } });
  if($('#p1')){ $('#p1').onclick=()=>pull(1); $('#p10').onclick=()=>pull(10); } if($('#item')){ $('#item').onclick=()=>itemDraw(1); $('#item10').onclick=()=>itemDraw(10); }
}

/* ---------- wild ---------- */
const WILD_SLOT=60*60000, WILD_N=10, WILD_ROW=3;   /* 野外每 1 小时（SGT 整点）刷新一批，全部区域共 10 只，每区最多 3 只，到下一批就走（Kris 2026-10-26） */
const WILD_AREAS=[
  {k:'forest',n:'森林',ty:['虫','毒','飞行','妖精','草','一般','电'],c:'#2f7a4a'},   /* 草丛并进森林（Kris 2026-10-28） */
  {k:'cave',n:'山洞',ty:['岩石','地面','格斗','钢'],c:'#7a6a55'},
  {k:'desert',n:'沙漠',ty:['地面','火','恶','岩石'],c:'#c9962f'},
  {k:'water',n:'水边',ty:['水','电','冰'],c:'#2f7fc4'},
  {k:'snow',n:'雪山',ty:['冰','龙','飞行','超能力'],c:'#6aa7c9'},
  {k:'ruins',n:'废墟',ty:['幽灵','超能力','恶','妖精'],c:'#7b5ba8'},
  {k:'volcano',n:'火山',ty:['火','龙','钢','格斗'],c:'#c8472f'}];

});
__PART('06-daily-gacha#2',function(){
{ const st=document.createElement('style'); st.textContent=`.warea.wbg{border-left:5px solid var(--ac);padding-left:12px}.warea.wbg .whd b{font:400 20px var(--pix)}.warea.wbg .whd span{font-size:14px;color:var(--ink)}
.warea.wbg .wgrid{display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;min-height:250px;padding:16px;border-radius:14px;border:1px solid #e3dcbc;background:var(--wbg) right center/cover no-repeat;position:relative;overflow:hidden}
.warea.wbg .wcard{width:176px;background:#fffdf3e8;backdrop-filter:blur(2px);border-color:#ffffffaa;box-shadow:0 4px 14px #0002;position:relative}
.warea.wbg .wcard img{filter:drop-shadow(0 3px 0 #0002)}
@media(max-width:560px){.warea.wbg .wgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));background-position:70% center}.warea.wbg .wcard{width:auto}}`; document.head.appendChild(st); }
const wildArea=k=>WILD_AREAS.find(a=>a.k===k)||WILD_AREAS[0];
/* 旧数据、诱饵和探索引来的野生宝可梦没有 ar，按属性补一个区域 */
const areaOf=id=>{ for(const x of [SP[id][2],SP[id][8]]){ const a=x&&WILD_AREAS.find(a=>a.ty.includes(x)); if(a) return a.k; } return WILD_AREAS[0].k; };
/* 野外不会刷新神兽 / 幻兽（Kris 2026-10-26）：SP[id][10]>=2 是神兽 / 幻兽 */
const wildOk=id=>SP[id][10]<2;

});
