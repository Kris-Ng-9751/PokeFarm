/* 我的宝可梦牧场 · 宝可梦页：战斗配置、详情、盒子、回收中心
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('04-pokemon#1',function(){

function evoBlock(m){
  const o=EVO[m.id]; if(!o) return '<div class="muted" style="margin-bottom:12px">已经是最终形态。</div>';
  return `<div style="margin-bottom:12px"><div class="muted" style="margin-bottom:4px">进化</div><div class="row">`+o.map(e=>{ const ok=evoOK(m,e); return `<button class="btn ${ok?'red':'alt'}" data-evo="${e.to}" ${ok?'':'disabled'}><img src="${spf(e.to,m.shiny)}" alt="" style="width:22px;height:22px;vertical-align:middle;image-rendering:pixelated"> ${evNm(e.to)}（${evoText(e)}）</button>`}).join('')+`</div></div>`;
}
/* ---------- pokemon detail modal ---------- */
function refresh(){ const y=scrollY, x=scrollX, op=monOpen&&!$('#modal').hidden; render(); try{ subBarAdd(); }catch(e){} if(monOpen&&mon(sel)) showMon(sel);   /* 上面那排分页卡片马上补上（原本等下一刻才插进去，浏览器为了对齐会把页面往下推，后面的页面就一直移动） */
  if(op){ const fix=()=>{ if(scrollY!==y||scrollX!==x) scrollTo(x,y); }; fix(); requestAnimationFrame(fix); } }   /* 详情 / 培育开着时，后面的页面重画完留在原本的位置（Kris 2026-12-26） */

});
__PART('04-pokemon#2',function(){
const B6N=['HP','攻击','防御','特攻','特防','速度'];
const b6col=v=>v<60?'#d8473a':v<90?'#e2a03a':v<120?'#7ac74c':'#3b82c4';
function baseBars(id,ev=true){ const b=BASE6[id]; if(!b) return ''; const sum=b.reduce((a,x)=>a+x,0);
  const ts=topStat(id); return `<div class="md-stats" aria-label="种族值">${b.map((v,i)=>`<div class="md-st"><span${ev&&EVIDX[i]===ts?' class="md-evst" title="打倒它会加这项努力值"':''}>${B6N[i]}</span><i><b style="width:${Math.min(100,Math.round(v/180*100))}%;background:${b6col(v)}"></b></i><em>${v}</em></div>`).join('')}</div>${ev?`<div class="muted" style="margin-top:6px">刷努力值：打倒它，出场的宝可梦 <b class="md-evst">${STN[ts]}</b> 加努力值（Lv50 以上 +4，Lv25 以上 +2，其它 +1）。常见区域：${evAreas(id)}</div>`:''}`; }   /* 宝可梦详情里不显示这一行（ev=false），图鉴里显示（Kris 2026-11-04） */
const baseSec=id=>`<div class="md-sec"><div class="md-h">种族值 <span class="muted">合计 ${(BASE6[id]||[]).reduce((a,x)=>a+x,0)}</span></div>${baseBars(id)}</div>`;
const ctxLabel=()=>tab==='team'?'队伍':tab==='box'?'我的宝可梦':'全部宝可梦';
function mdStats(m){ const st=[['HP',maxhp(m)],['攻击',stat(m,5)],['防御',stat(m,6)],['特攻',stat(m,8)],['特防',stat(m,9)],['速度',stat(m,7)]], top=Math.max(...st.map(x=>x[1])), mx=top*1.08;
  return `<div class="md-stats" aria-label="能力值">${st.map(([n,v])=>`<div class="md-st"><span>${n}</span><i><b style="width:${Math.round(v/mx*100)}%" class="${v===top?'top':''}"></b></i><em>${v}</em></div>`).join('')}</div><div class="muted" style="margin-top:6px">性格：<b>${natLabel(m)}</b> · 努力值 ${evTotal(m)} / 510${evTotal(m)?`（${[4,5,6,8,9,7].filter(i=>evOf(m,i)).map(i=>`${STN[i]} ${evOf(m,i)}`).join('，')}）`:''}</div>`; }
/* 战斗设定（Kris 2026-10-27）：Mega 进化 / 极巨化 / 太晶化只能三选一，战斗里这只宝可梦只能用选中的这一种；携带道具（超级石、Z 纯晶）不影响这个选择 */
/* 真的有 Mega 形态（原始回归不算：盖欧卡 / 固拉多要带宝珠，带了就固定原始回归）Kris 2026-11-05 */
const PRIMALF=new Set([10077,10078]);   /* 原始盖欧卡、原始固拉多：原始回归，不是地区样子，也不叫 Mega（Kris 2026-11-18） */
const megaReal=id=>!!(MEGA[id]&&MEGA[id].some(f=>f!==10077&&f!==10078));
const GIMS=[['','不使用'],['mega','Mega 进化'],['z','Z 招式'],['dyn','极巨化'],['tera','太晶化']];
const gimSel=m=>{ if(m&&m.bb&&[656,657,658,10117].includes(m.id)) return ''; if(typeof sigLock==='function'){ const L=sigLock(m); if(L) return L.k; }   /* 带了会变身的专属道具：特殊形态固定（Kris 2026-11-05） */   /* 带「牵绊变身」的不能用别的特殊形态 */ const g=m&&m.gimmick; return (g==='mega'&&megaReal(m.id))||g==='z'||(g==='dyn'&&gimOK('dyn')&&(!NODYN.has(m.id)||m.id===890))||(g==='tera'&&gimOK('tera'))?g:''; };
/* 重置战斗 / 形态配置（Kris 2026-12-28）：特殊形态 → 不使用，超级石 / Z 纯晶、携带道具、宝石放回背包，太晶属性变回原本，专属道具 / 石板取下、形态变回原本的样子。
   基格尔德的 10% / 50% 要花细胞换，不在这里重置 */
const cfgPl=m=>m.id===493&&m.plate&&m.plate!=='pl_blank';
const cfgDirty=m=>!!(m.gimmick||m.ms||m.held||m.gem||m.sig||m.fuse||cfgPl(m)||(m.tera&&m.tera!==SP[m.id][2]));
function cfgReset(m){ const back=k=>{ if(k) S.items[k]=(S.items[k]||0)+1; }; back(m.ms); back(m.held); back(m.gem);
  if(m.fuse&&typeof reinSplit==='function') reinSplit(m); ['ms','held','gem','sig','gimmick','tera'].forEach(k=>delete m[k]);
  if(m.id===493){ if(plOwned('pl_blank')) m.plate='pl_blank'; else delete m.plate; } sgFormSync(m); save(); }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-cfgrs]'); if(!b||b.disabled) return; const m=mon(+b.dataset.cfgrs); if(!m) return; cfgReset(m); toast(`${nameOf(m)} 的战斗配置已重置，道具放回背包`); refresh(); });
function mdBattleSet(m){
  const ho=heldOpts(m), g=gimSel(m);
  const opts=GIMS.filter(([k])=>(k!=='mega'||megaReal(m.id))&&(k!=='dyn'||!NODYN.has(m.id)||m.id===890||(dynNF(m.id)&&dynEv(m.id)))).map(([k,n0])=>{ const n=k==='dyn'&&m.id===890?'无极巨化':k==='dyn'&&GMX[m.id]?'超极巨化':n0; const why=k==='mega'&&!MEGA[m.id]?'没有 Mega 形态':k==='dyn'&&NODYN.has(m.id)&&m.id!==890?(dynNF(m.id)?'进化到最终形态才能用':'这只不能极巨化'):(k==='dyn'||k==='tera')&&!gimOK(k)?'尚未开放':''; return `<option value="${k}" ${g===k?'selected':''} ${why?'disabled':''}>${n}${why?`（${why}）`:''}</option>`; }).join('');
  return `<div class="md-set">
    <label class="k" for="gm${m.uid}">特殊形态</label><div class="v"><select id="gm${m.uid}" data-gm="${m.uid}">${opts}</select><span class="gmk">${gimKeyIc(g)}</span></div>
    ${slotHtml(m,g,ho)}
    <label class="k" for="gs${m.uid}">携带宝石</label><div class="v"><select id="gs${m.uid}" data-gemsel="${m.uid}"><option value="">（没有）</option>${Object.keys(GEMS).filter(k=>(S.items[k]||0)>0||m.gem===k).map(k=>`<option value="${k}" ${m.gem===k?'selected':''}>${ITEMS[k][0]}${m.gem===k?'':' ×'+S.items[k]}</option>`).join('')}</select>${m.gem?iImg(m.gem,22):''}</div>
  </div>`;
}
/* 培育：喂食可以选树果（普通树果、喂经验的、加亲密度的），带果树和果实的小图；下面列出这只学得会、你已有的 TM */
const FEED_KEYS=['berry',...Object.keys(BERRY).filter(k=>BERRY[k].t==='exp'),...Object.keys(BERRY).filter(k=>BERRY[k].t==='friend')];
const feedDef=k=>k==='berry'?{t:'exp',v:18}:BERRY[k];
let feedSel='berry';
const feedKey=()=>(FEED_KEYS.includes(feedSel)&&(S.items[feedSel]||0)>0)?feedSel:(FEED_KEYS.find(k=>(S.items[k]||0)>0)||null);
const feedEff=k=>{ const d=feedDef(k); return d.t==='friend'?`亲密度 +${d.v}`:`经验 +${d.v}，亲密度 +8`; };
/* 可学习的 TM 加搜索 / 属性 / 物理·特殊·变化 分类（Kris 2026-11-28）：只重画列表，打字时输入框不会失焦 */
let tmLF={q:'',t:'',c:''};
const tmFilt=(n,F)=>{ const id=TMS[n], q=F.q.trim().toLowerCase(); return (!F.t||MV[id][1]===F.t)&&(!F.c||catName(id)===F.c)&&(!q||MV[id][0].toLowerCase().includes(q)||String(n)===q.replace(/^tm0*/,'')||('tm'+String(n).padStart(2,'0')).includes(q)); };
const tmFiltBar=(F,pre)=>`<div class="row tmfb" style="gap:6px;margin:6px 0;flex-wrap:wrap"><input id="${pre}q" type="search" placeholder="搜索招式名或 TM 编号" value="${F.q.replace(/"/g,'&quot;')}" style="flex:1;min-width:140px;padding:6px 8px;border-radius:6px;border:1px solid var(--line);font:inherit" aria-label="搜索 TM"><select id="${pre}t" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit" aria-label="属性"><option value="">全部属性</option>${TYPES.map(t=>`<option ${F.t===t?'selected':''}>${t}</option>`).join('')}</select>${['','物理','特殊','变化'].map(c=>`<button class="btn fchip ${F.c===c?'on':'alt'}" data-${pre}c="${c}" aria-pressed="${F.c===c}">${c||'全部'}</button>`).join('')}</div>`;
function tmBindBar(F,pre,redraw){ const qi=$('#'+pre+'q'); if(!qi) return; let comp=false;
  qi.addEventListener('compositionstart',()=>{ comp=true; }); qi.addEventListener('compositionend',e=>{ comp=false; F.q=e.target.value; redraw(); });
  qi.addEventListener('input',e=>{ if(comp||e.isComposing) return; F.q=e.target.value; redraw(); });
  $('#'+pre+'t').onchange=e=>{ F.t=e.target.value; redraw(); };
  document.querySelectorAll(`[data-${pre}c]`).forEach(b=>b.onclick=()=>{ F.c=b.getAttribute('data-'+pre+'c'); document.querySelectorAll(`[data-${pre}c]`).forEach(x=>{ const on=x===b; x.classList.toggle('on',on); x.classList.toggle('alt',!on); x.setAttribute('aria-pressed',on); }); redraw(); }); }
function tmLearnRows(m){ const mv=getMoves(m), own=Object.keys(S.tm||{}).map(Number).sort((a,b)=>a-b), ok=own.filter(n=>tmOK(m,TMS[n])&&!mv.includes(TMS[n])), L=ok.filter(n=>tmFilt(n,tmLF));
  return `${ok.length&&L.length<ok.length?`<div class="muted" style="margin-bottom:4px">符合条件 ${L.length} 个</div>`:''}${L.map(n=>{ const id=TMS[n], ty=MV[id][1]; return `<div class="md-tmr"><span class="tmi">${iImg('tm_'+ty,30)}</span><div style="min-width:0;flex:1"><b>TM${String(n).padStart(2,'0')} ${MV[id][0]}</b> <span class="ty" style="background:${TYC[ty]||'#aaa'}">${ty}</span><div class="muted">${mvLine(id).replace(/^[^·]+·\s*/,'')}${mvDescTg(id)}</div>${mvDescBox(id)}</div><button class="btn" data-tml="${n}">学习</button></div>`; }).join('')||`<div class="muted">${!own.length?'你还没有 TM：到商场买，或从道馆、探索、抽道具得到。':!ok.length?'你的 TM 里没有适合它、或它都已经会了。':'没有符合条件的 TM'}</div>`}`; }
function tmLearnList(m){ const mv=getMoves(m), own=Object.keys(S.tm||{}).map(Number), ok=own.filter(n=>tmOK(m,TMS[n])&&!mv.includes(TMS[n]));
  return `<div class="md-h">可学习的 TM <span class="muted">只列 ${SP[m.id][0]} 学得会、你已有的（共 ${own.length} 个，适合 ${ok.length} 个）</span></div>${ok.length?tmFiltBar(tmLF,'tml'):''}
    <div class="md-tm" id="tmlist">${tmLearnRows(m)}</div>`; }
/* 属性相克（宝可梦详情）：弱点 / 抵抗 / 无效 是别人的招式打它的倍数，克制是它自己的属性能打出效果拔群的属性 */
function mdMatch(m){ const T=Object.keys(TYC).filter(t=>CHART[t]!==undefined), w=[],r=[],n=[], pt=plTy(m)&&plTy(m)!=='legend'?plTy(m):null;
  T.forEach(t=>{ const x=pt?((CHART[t]||{})[pt]??1):typeMult(t,m.id); if(x===0) n.push([t]); else if(x>1) w.push([t,x]); else if(x<1) r.push([t,x]); });
  const own=(pt?[pt]:[SP[m.id][2],SP[m.id][8]]).filter(Boolean), strong=new Set(); own.forEach(t=>Object.keys(CHART[t]||{}).forEach(d=>{ if(CHART[t][d]>1) strong.add(d); }));
  /* 2026-12-18：×4 弱点单独一行特别标出来；每行写清楚是什么意思 */
  const row=(lab,cls,arr,sub)=>`<div class="pd-mr"><span class="pd-ml ${cls}">${lab}${sub?`<small>${sub}</small>`:''}</span><div class="pd-mt">${arr.length?arr.map(([t,x])=>`<span class="pd-ty" style="--c:${TYC[t]||'#888'}" title="${t}"><i>${t}</i>${x!==undefined?`<em>×${x}</em>`:''}</span>`).join(''):'<span class="muted">没有</span>'}</div></div>`;
  const w4=w.filter(([,x])=>x>=4), w2=w.filter(([,x])=>x<4); w2.sort((a,b)=>b[1]-a[1]); r.sort((a,b)=>a[1]-b[1]);
  return (w4.length?row('四倍弱点','w4',w4,'受到 ×4 伤害'):'')+row('弱点','w',w2,'受到 ×2 伤害')+row('抵抗','r',r,'伤害减半或更少')+row('无效','n',n,'完全不受伤害')+row('克制','s',[...strong].map(t=>[t]),'本系招式打它们 ×2'); }
/* 培育弹窗（Kris 2026-10-29）：详情左边「培育」按钮打开，喂树果 / 训练；每只宝可梦每天合计 10 次（SGT 换日） */
const BRMAX=10; let brOpen=null;
const brLeft=m=>BRMAX-((m.bd&&m.bd.d===today())?m.bd.n:0);
const brLvF=m=>m.lv>=100, brFrF=m=>(m.fr||0)>=100, brFull=m=>brLvF(m)&&brFrF(m);   /* 满级就不能再喂经验 / 训练，亲密度满了就不能再喂亲密度树果；两个都满了整个培育关闭 */
const brCan=(m,k)=>k==='train'?!brLvF(m):(k&&feedDef(k).t==='friend')?!brFrF(m):!brLvF(m);
const brUse=m=>{ if(!m.bd||m.bd.d!==today()) m.bd={d:today(),n:0}; m.bd.n++; };
/* 培育弹窗改版（Kris 2026-12-26）：上面宝可梦资料（经验条、亲密度爱心条、状态、今日次数）；「树果喂食」「训练」两张卡（选数量、喂食预览）；
   「能力成长」面板：六项能力各一行，努力值条 + 粘糕 / 增强剂 / 降努力值树果；做完有经验条滑动、+N、爱心跳、升级光效 */
let BRQ=1, BRQT=1, BRVQ=1, BRFX=null;   /* BRQ：喂食数量，BRQT：训练数量 */
const BRSTAT=[[4,'HP','mc_hp','vit_hp','br_pomeg'],[5,'攻击','mc_atk','vit_atk','br_kelpsy'],[6,'防御','mc_def','vit_def','br_qualot'],[8,'特攻','mc_spa','vit_spa','br_hondew'],[9,'特防','mc_spd','vit_spd','br_grepa'],[7,'速度','mc_spe','vit_spe','br_tamato']];
const expSim=(lv,exp,x)=>{ while(x>0&&lv<100){ const nd=need(lv)-exp; if(x>=nd){ x-=nd; lv++; exp=0; } else { exp+=x; x=0; } } if(lv>=100) exp=0; return {lv,exp}; };
const brFeedMax=(m,k)=>!k?0:Math.max(0,Math.min(S.items[k]||0,brLeft(m),feedDef(k).t==='friend'?Math.ceil((100-Math.min(100,m.fr||0))/feedDef(k).v):99));
const brTrainMax=m=>Math.max(0,Math.min(brLeft(m),Math.floor((S.coins||0)/20)));
function brPrev(m,k,n){ const d=feedDef(k); if(d.t==='friend') return {lv:m.lv,exp:m.exp,fr:Math.min(100,(m.fr||0)+d.v*n)}; const r=expSim(m.lv,m.exp,Math.round(d.v*expMult(m))*n); return {...r,fr:Math.min(100,(m.fr||0)+8*n)}; }
function brStatus(m){ const L=[]; if(canEvo(m)) L.push(['ok','可以进化了']); if(brLvF(m)) L.push(['mx','已满级']); if(brFrF(m)) L.push(['fr','亲密度满了']); else if((EVO[m.id]||[]).some(e=>e.k==='friend')) L.push(['lo','亲密度够了才会进化']); if(!L.length) L.push(['ok','状态良好']); return L.map(([c,t])=>`<span class="brst ${c}">${t}</span>`).join(''); }
function brPop(m){ const left=brLeft(m), x=need(m.lv), pct=m.lv>=100?100:Math.round(m.exp/x*100), fr=Math.min(100,m.fr||0), fk=feedKey(), fmx=brFeedMax(m,fk), tmx=brTrainMax(m);
  const fq=Math.max(1,Math.min(BRQ,fmx||1)), tq=Math.max(1,Math.min(BRQT,tmx||1)), pv=fk?brPrev(m,fk,fq):null, tx=Math.round(25*expMult(m));
  const step=(k,v,mx)=>`<span class="crstep brq"><button type="button" data-brq="-1" data-brk="${k}">−</button><b>${v}</b><button type="button" data-brq="1" data-brk="${k}">＋</button><button type="button" data-brq="max" data-brk="${k}" data-brm="${mx}">最多</button></span>`;
  const have=FEED_KEYS.filter(k=>(S.items[k]||0)>0);
  const feedCard=`<div class="brc"><div class="brch"><b>树果喂食</b><small>增加经验与亲密度</small></div>
    <div class="brfg">${have.map(k=>`<button class="brf ${k===fk?'on':''}" data-fsel="${k}" aria-pressed="${k===fk}" title="${ITEMS[k][0]}：${feedEff(k)}">${iImg(k,30)}<b>${ITEMS[k][0]}</b><small>${feedEff(k).replace('，亲密度 +8','')}</small><i>×${S.items[k]>999?'999+':S.items[k]}</i></button>`).join('')||'<span class="muted">没有可以喂的树果：到农场种，或到珍宝阁抽。</span>'}</div>
    ${pv?`<div class="brpv"><span>经验</span><b>${m.lv>=100?'满级':`Lv${m.lv} · ${m.exp}`}</b><em>→</em><b class="up">${pv.lv>=100?'满级':`Lv${pv.lv} · ${pv.exp}`}</b><span>亲密度</span><b>${fr}</b><em>→</em><b class="up">${pv.fr}</b></div>`:''}
    <div class="brca">${step('f',fq,fmx)}<button class="btn" data-a="feed" ${left&&fk&&fmx&&brCan(m,fk)?'':'disabled'}>喂食 ×${fq}</button></div></div>`;
  const trainCard=`<div class="brc"><div class="brch"><b>训练</b><small>每次 20 金币</small></div><div class="brbig">+${tx} <small>经验 / 次</small></div><div class="muted" style="font-size:12px">亲密度 +4 / 次 · 你有 ${(S.coins||0).toLocaleString()} 金币</div>
    <div class="brca">${step('t',tq,tmx)}<button class="btn alt" data-a="train" ${left&&tmx&&brCan(m,'train')?'':'disabled'}>训练 ×${tq}（${20*tq} 金币）</button></div></div>`;
  const vq=BRVQ, evt=evTotal(m);
  const statRows=BRSTAT.map(([i,n,mk,vk,bk])=>{ const ev=evOf(m,i), bp=bpOf(m,i)/BPSTEP, b=(k,lab,dis,tt)=>`<button class="brsb" data-brs="${k}" ${dis?'disabled':''} title="${tt}">${iImg(k,20)}<span>${lab}</span><small>×${(S.items[k]||0)>999?'999+':(S.items[k]||0)}</small></button>`;
    return `<div class="brsr" data-brrow="${i}"><b class="brsn">${n}</b><div class="brsev"><div class="brsbar"><i style="width:${ev/252*100}%"></i></div><small>努力值 <b>${ev}</b> / 252</small></div><span class="brsbp" title="粘糕（基础点数）">粘糕 ${bp}/3</span>
      <div class="brsbs">${b(mk,'+10',!(S.items[mk]>0)||bp>=3,ITEMS[mk][0]+'：'+n+' 基础点数 +10（最多 3 个）')}${b(vk,'+'+10*vq,!(S.items[vk]>0)||!vitRoom(m,vk),ITEMS[vk][0]+'：'+n+'努力值 +10')}${b(bk,'−'+10*vq,!(S.items[bk]>0)||(!ev&&fr>=100),ITEMS[bk][0]+'：'+n+'努力值 −10、亲密度 +10')}</div></div>`; }).join('');
  const statCard=`<div class="brc brcs"><div class="brch"><b>能力成长</b><small>努力值合计 <b>${evt}</b> / 510 · 粘糕不占培育次数</small><span class="brvq">每次用 ${[1,5,10].map(q=>`<button type="button" class="${vq===q?'on':''}" data-brvq="${q}">${q}</button>`).join('')} 个</span></div>${statRows}
    ${(S.items.mc_clear||0)>0?`<div class="brsfoot"><button class="btn alt" data-mochi="mc_clear" ${bpTotal(m)?'':'disabled'}>${iImg('mc_clear',18)} 净空粘糕：清掉全部基础点数 ×${S.items.mc_clear}</button></div>`:''}</div>`;
  return `<div class="brpop" data-bree="bg"><div class="brbox" role="dialog" aria-label="培育"><div class="row" style="justify-content:space-between"><h2 style="margin:0">培育 · ${nameOf(m)}</h2><button class="btn alt" data-bree="close">关闭</button></div>
    <div class="brtop"><img class="brimg" src="${spm(m)}" alt=""><div class="brinfo"><div class="brnm"><b>${nameOf(m)}</b><span class="brlv">Lv ${m.lv}</span></div>
      <div class="brbar exp"><i style="width:${pct}%"></i></div><small class="brsub">${m.lv>=100?'已满级':`经验 ${m.exp} / ${x}`}</small>
      <div class="brheart"><span class="brh">❤</span><div class="brbar fr"><i style="width:${fr}%"></i></div><small>亲密度 <b>${fr}</b> / 100</small></div>
      <div class="brsts">${brStatus(m)}<span class="brst ${left?'nt':'out'}">今日剩余培育 ${left} / ${BRMAX}</span></div></div></div>
    <div class="brcg">${feedCard}${trainCard}</div>${statCard}</div></div>`; }
function brSnap(m){ return {uid:m.uid,lv:m.lv,exp:m.exp,pct:m.lv>=100?100:Math.round(m.exp/need(m.lv)*100),fr:Math.min(100,m.fr||0),ev:{...(m.ev||{})},bp:{...(m.bp||{})}}; }
function brFloat(el,txt,cls){ if(!el) return; const r=el.getBoundingClientRect(), d=document.createElement('div'); d.className='brfloat '+(cls||''); d.textContent=txt; d.style.left=(r.left+r.width/2)+'px'; d.style.top=(r.top+r.height/2)+'px'; document.body.appendChild(d); setTimeout(()=>d.remove(),1300); }
function brFx(){ const o=BRFX; BRFX=null; if(!o) return; const m=mon(o.uid), box=document.querySelector('.brbox'); if(!m||!box) return; const n=brSnap(m), red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const eb=box.querySelector('.brbar.exp i'); if(eb&&!red&&(n.lv!==o.lv||n.pct!==o.pct)){ eb.style.transition='none'; eb.style.width=o.pct+'%'; void eb.offsetWidth; if(n.lv>o.lv){ eb.style.transition='width .45s ease-in'; eb.style.width='100%'; setTimeout(()=>{ eb.style.transition='none'; eb.style.width='0%'; void eb.offsetWidth; eb.style.transition='width .55s ease-out'; eb.style.width=n.pct+'%'; },470); } else { eb.style.transition='width .6s ease-out'; eb.style.width=n.pct+'%'; } }
  const dx=(n.lv>o.lv?0:0), gain=(()=>{ let x=0, lv=o.lv, e=o.exp; while(lv<n.lv){ x+=need(lv)-e; e=0; lv++; } return x+(n.exp-e); })(); if(gain>0) brFloat(box.querySelector('.brbar.exp'),'+'+gain+' EXP','xp');
  if(n.fr>o.fr){ const h=box.querySelector('.brh'); if(h){ h.classList.remove('beat'); void h.offsetWidth; h.classList.add('beat'); } brFloat(box.querySelector('.brbar.fr'),'❤ +'+(n.fr-o.fr),'fr'); }
  if(n.lv>o.lv){ const im=box.querySelector('.brimg'); if(im){ im.classList.remove('lvup'); void im.offsetWidth; im.classList.add('lvup'); } brFloat(box.querySelector('.brlv'),'Lv UP! → Lv'+n.lv,'lv'); if(canEvo(m)) setTimeout(()=>brFloat(box.querySelector('.brimg'),'可以进化了！','lv'),700); }
  BRSTAT.forEach(([i])=>{ const dEv=(n.ev[i]||0)-(o.ev[i]||0), dBp=(n.bp[i]||0)-(o.bp[i]||0), row=box.querySelector(`[data-brrow="${i}"]`); if(!row) return; if(dEv) brFloat(row.querySelector('.brsev'),(dEv>0?'+':'')+dEv+' 努力值',dEv>0?'up':'dn'); if(dBp) brFloat(row.querySelector('.brsbp'),(dBp>0?'+':'')+dBp,dBp>0?'up':'dn');
    if(dEv&&!red){ const bi=row.querySelector('.brsbar i'); if(bi){ bi.style.transition='none'; bi.style.width=(o.ev[i]||0)/252*100+'%'; void bi.offsetWidth; bi.style.transition='width .5s ease-out'; bi.style.width=(n.ev[i]||0)/252*100+'%'; } } }); }
document.addEventListener('click',e=>{ const q=e.target.closest('[data-brq]'); if(q){ e.stopPropagation(); const v=q.dataset.brq, k=q.dataset.brk, cur=k==='f'?BRQ:BRQT; let nv=v==='max'?Math.max(1,+q.dataset.brm||1):Math.max(1,cur+(+v)); try{ const m=mon(brOpen); if(m){ const mx=k==='f'?brFeedMax(m,feedKey()):brTrainMax(m); nv=Math.min(nv,Math.max(1,mx)); } }catch(_){} if(k==='f') BRQ=nv; else BRQT=nv; if(typeof showMon==='function'&&brOpen!=null) showMon(brOpen); return; }
  const vq=e.target.closest('[data-brvq]'); if(vq){ e.stopPropagation(); BRVQ=+vq.dataset.brvq; if(brOpen!=null) showMon(brOpen); return; }
  const sb=e.target.closest('[data-brs]'); if(sb){ e.stopPropagation(); const m=mon(brOpen); if(!m) return; const k=sb.dataset.brs; BRFX=brSnap(m);
    if(MOCHI[k]) useMochi(m,k);
    else if(VIT[k]){ let u=0; for(let j=0;j<BRVQ;j++){ const a=vitRoom(m,k); if(!a||!(S.items[k]>0)) break; const i=VIT[k][1]; m.ev=m.ev||{}; m.ev[i]=(m.ev[i]||0)+a; S.items[k]--; u++; } if(!u){ BRFX=null; return toast('这项努力值已经满了'); } save(); }
    else { const bv=BERRY[k]; let u=0; for(let j=0;j<BRVQ;j++){ if(!(S.items[k]>0)) break; m.ev=m.ev||{}; const ev=m.ev[bv.s]||0; if(!ev&&(m.fr||0)>=100) break; S.items[k]--; bond(m,10); if(ev>0) m.ev[bv.s]=Math.max(0,ev-10); u++; } if(!u){ BRFX=null; return toast('努力值已经是 0，亲密度也满了'); } save(); }
    showMon(brOpen); setTimeout(brFx,30); } },true);
   /* 粘糕也在这里喂（不占每天的培育次数，Kris 2026-11-04） */
/* 开发者模式：自由修改努力值（Kris 2026-11-30）。每项 0～252，总和照原作最多 510；改完马上存，能力值跟着变 */
const DEV_EV=[[4,'HP'],[5,'攻击'],[6,'防御'],[8,'特攻'],[9,'特防'],[7,'速度']];
function devEvPanel(m,T1,T2){ const tot=evTotal(m);
  return `<section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>努力值 <span class="tag r4" style="font-size:11px">开发者</span></header><div class="pd-pb">
    <div class="devev">${DEV_EV.map(([i,n])=>`<label class="devevr"><span>${n}</span><input type="range" min="0" max="252" step="4" value="${evOf(m,i)}" data-devevr="${i}" aria-label="${n}努力值"><input type="number" min="0" max="252" value="${evOf(m,i)}" data-devev="${i}" aria-label="${n}努力值"><em>${i===4?maxhp(m):stat(m,i)}</em></label>`).join('')}</div>
    <div class="muted" style="margin-top:6px">总和 <b style="color:${tot>510?'var(--red)':'inherit'}">${tot}</b> / 510</div>
    <div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap"><button class="btn alt" data-devevq="0">全部清零</button><button class="btn alt" data-devevq="atk">攻击 + 速度 252</button><button class="btn alt" data-devevq="spa">特攻 + 速度 252</button><button class="btn alt" data-devevq="bulk">HP + 防御 252</button><button class="btn alt" data-devevq="sbulk">HP + 特防 252</button></div></div></section>`; }
function devEvSet(m,i,v){ m.ev=m.ev||{}; v=Math.max(0,Math.min(252,Math.round(+v||0))); const other=evTotal(m)-(m.ev[i]||0); v=Math.min(v,Math.max(0,510-other)); if(v) m.ev[i]=v; else delete m.ev[i]; }
document.addEventListener('change',e=>{ const t=e.target; if(!t||!t.matches||!t.matches('[data-devev],[data-devevr]')||!DEVALL()) return; const m=sel&&mon(sel); if(!m) return; devEvSet(m,+(t.dataset.devev||t.dataset.devevr),t.value); save(); showMon(m.uid); });
document.addEventListener('input',e=>{ const t=e.target; if(!t||!t.matches||!t.matches('[data-devevr]')) return; const n=t.parentElement.querySelector('[data-devev]'); if(n) n.value=t.value; });
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-devevq]'); if(!b||!DEVALL()) return; const m=sel&&mon(sel); if(!m) return; const P={0:{},atk:{5:252,7:252,4:4},spa:{8:252,7:252,4:4},bulk:{4:252,6:252,9:4},sbulk:{4:252,9:252,6:4}}[b.dataset.devevq]; m.ev={...P}; save(); showMon(m.uid); toast('努力值已改好'); });
{ const st=document.createElement('style'); st.textContent=`.devev{display:grid;gap:6px}.devevr{display:grid;grid-template-columns:3.2em 1fr 4.2em 3em;gap:8px;align-items:center}.devevr input[type=number]{width:100%;padding:3px 4px;border:1px solid var(--line);border-radius:6px;font:inherit}.devevr input[type=range]{width:100%;min-width:0}.devevr em{font-style:normal;text-align:right;font-variant-numeric:tabular-nums}`; document.head.appendChild(st); }
/* 招式管理器（Kris 2026-12-18）：上面是现在的 4 个招式；下面分「待学 / 可重新学 / TM / 专属」标签，可以搜索、按物理 / 特殊 / 变化筛选。
   先点一个新招式，再点上面要换掉的那一格（不满 4 个就直接学会）。TM 不会用掉（跟原来一样） */
let MM={uid:null,tab:'',q:'',c:'',pick:0};
const mmLists=m=>{ const mv=getMoves(m), pend=(m.pend||[]).filter(id=>MV[id]&&!mv.includes(id));
  const re=[...new Set(lsOf(m.id).filter(x=>x[0]<=m.lv).map(x=>x[1]))].filter(id=>MV[id]&&!mv.includes(id)&&!pend.includes(id));
  const tm=[...new Set(Object.keys(S.tm||{}).filter(n=>S.tm[n]).map(n=>TMS[n]).filter(id=>id&&MV[id]&&tmOK(m,id)&&!mv.includes(id)))];
  const sg=(SIGBY[m.id]||[]).filter(id=>MV[id]&&!mv.includes(id));
  return [['pend','待学',pend],['re','可重新学',re],['tm','TM',tm],['sig','专属',sg]].filter(([k,,L])=>k==='re'||k==='tm'||L.length||(k==='sig'&&(SIGBY[m.id]||[]).length)); };
function mmRows(m){ const T=mmLists(m), cur=T.find(x=>x[0]===MM.tab)||T[0], q=MM.q.trim(), lvOf=id=>(lsOf(m.id).find(x=>x[1]===id)||[null])[0];
  const L=cur[2].filter(id=>(!q||MV[id][0].includes(q)||MV[id][1].includes(q))&&(!MM.c||catName(id)===MM.c));
  return L.map(id=>`<button class="mm-row ${MM.pick===id?'on':''}" data-mmpick="${id}" style="--tc:${TYC[MV[id][1]]||'#aaa'}"><i class="mm-ty">${MV[id][1]}</i><b>${MV[id][0]}</b><small>${cur[0]==='re'?(lvOf(id)?'Lv'+lvOf(id)+' · ':'进化时 · '):''}${catName(id)}${MV[id][2]?' · 威力 '+MV[id][2]:''} · ${MV[id][3]>100?'必中':'命中 '+MV[id][3]} · PP ${MV[id][4]}</small></button>`).join('')||`<div class="muted mm-none">${cur[2].length?'没有符合的招式':cur[0]==='tm'?'没有能学的 TM（背包里的 TM 它都学不会，或已经会了）':cur[0]==='sig'?'专属招式已经学会了':'没有可以重新学的招式'}</div>`; }
function mvMgr(m){ if(MM.uid!==m.uid) MM={uid:m.uid,tab:'',q:'',c:'',pick:0}; const mv=getMoves(m), T=mmLists(m); if(!T.some(x=>x[0]===MM.tab)) MM.tab=(T.find(x=>x[0]==='pend')||T[0])[0];
  const pk=MM.pick&&MV[MM.pick]&&!mv.includes(MM.pick)?MM.pick:0; if(!pk) MM.pick=0; const isPend=(m.pend||[]).includes(pk);
  const slot=i=>{ const id=mv[i]; if(!id) return `<${pk?'button':'div'} class="md-mv empty ${pk?'tgt':''}" ${pk?`data-mmslot="${i}"`:''}>${pk?`＋ 学到这一格`:'（空）'}</${pk?'button':'div'}>`;
    const t=id===904&&typeof IVY_T!=='undefined'&&IVY_T[m.id]?IVY_T[m.id]:MV[id][1]; return `<div class="md-mv ${pk?'tgt':''}" ${pk?`data-mmslot="${i}" role="button" tabindex="0"`:''}><div class="t"><b>${MV[id][0]}</b><span class="ty" style="background:${TYC[t]||'#aaa'}">${t}</span>${SIG[id]?'<span class="tag r4">专属</span>':''}</div><span class="muted">${mvLine(id).replace(/^[^·]+·\s*/,'').replace(' · 专属','')}${pk?'':mvDescTg(id)}</span>${pk?`<span class="mm-sw">换成 ${MV[pk][0]}</span>`:mvDescBox(id)}</div>`; };
  return `<div class="mm"><div class="md-h">当前招式 <span class="mm-n">${mv.length} / 4</span>${pk?`<span class="mm-hint">点要换掉的那一格</span>`:''}</div><div class="md-moves">${[0,1,2,3].map(slot).join('')}</div>
    ${pk?`<div class="mm-sel" style="--tc:${TYC[MV[pk][1]]||'#aaa'}"><div><b>${isPend?'想学会':'要学'} ${MV[pk][0]}</b> <span class="muted">${mvLine(pk)}</span></div>${MVDESC[pk]?`<div class="mm-desc">${MVDESC[pk]}</div>`:''}<div class="row" style="gap:6px;margin-top:6px">${mv.length<4?`<button class="btn" data-mmlearn="1">学会</button>`:'<span class="muted">↑ 点上面要换掉的招式</span>'}${isPend?`<button class="btn alt" data-mmskip="${pk}">放弃学这个</button>`:''}<button class="btn alt" data-mmx="1">取消</button></div></div>`:''}
    <div class="mm-tabs" role="tablist">${T.map(([k,n,L])=>`<button role="tab" class="${MM.tab===k?'on':''} ${k==='pend'?'hot':''}" data-mmtab="${k}" aria-selected="${MM.tab===k}">${n} <small>${L.length}</small></button>`).join('')}</div>
    <div class="mm-bar"><input id="mmq" placeholder="搜索招式 / 属性" value="${pvlEscH(MM.q)}" autocomplete="off"><span class="mm-cat">${['','物理','特殊','变化'].map(c=>`<button class="${MM.c===c?'on':''}" data-mmc="${c}">${c||'全部'}</button>`).join('')}</span></div>
    <div class="mm-list" id="mmlist">${mmRows(m)}</div></div>`; }
function mmDo(m,id,i){ getMoves(m); if(!MV[id]||m.mv.includes(id)) return; if(i==null||i>=m.mv.length){ if(m.mv.length>=4) return; m.mv.push(id); toast(`${SP[m.id][0]} 学会了 ${MV[id][0]}`); } else { toast(`${SP[m.id][0]} 忘记了 ${MV[m.mv[i]][0]}，学会了 ${MV[id][0]}`); m.mv[i]=id; }
  m.pend=(m.pend||[]).filter(x=>x!==id); m.pf=(m.pf||[]).filter(x=>x!==id); MM.pick=0; save(); refresh(); }
document.addEventListener('click',e=>{ if(!monOpen||$('#modal').hidden) return; const t=e.target.closest&&e.target.closest('[data-mmpick],[data-mmslot],[data-mmlearn],[data-mmskip],[data-mmx],[data-mmtab],[data-mmc]'); if(!t) return; const m=mon(sel); if(!m) return;
  if(t.dataset.mmpick){ const id=+t.dataset.mmpick; MM.pick=MM.pick===id?0:id; return showMon(m.uid); }
  if(t.dataset.mmslot!=null){ if(MM.pick) mmDo(m,MM.pick,+t.dataset.mmslot); return; }
  if(t.dataset.mmlearn){ if(MM.pick) mmDo(m,MM.pick,null); return; }
  if(t.dataset.mmskip){ const id=+t.dataset.mmskip; m.pend=(m.pend||[]).filter(x=>x!==id); m.pf=(m.pf||[]).filter(x=>x!==id); MM.pick=0; save(); toast(`${SP[m.id][0]} 不学 ${MV[id][0]} 了（之后还可以在「可重新学」里学）`); return refresh(); }
  if(t.dataset.mmx){ MM.pick=0; return showMon(m.uid); }
  if(t.dataset.mmtab){ MM.tab=t.dataset.mmtab; MM.pick=0; return showMon(m.uid); }
  if(t.dataset.mmc!=null){ MM.c=t.dataset.mmc; const l=document.getElementById('mmlist'); if(l){ l.innerHTML=mmRows(m); document.querySelectorAll('[data-mmc]').forEach(b=>b.classList.toggle('on',b.dataset.mmc===MM.c)); } return; } });
document.addEventListener('input',e=>{ if(e.target&&e.target.id==='mmq'&&monOpen){ if(e.isComposing) return; MM.q=e.target.value; const m=mon(sel), l=document.getElementById('mmlist'); if(m&&l) l.innerHTML=mmRows(m); } });
document.addEventListener('compositionend',e=>{ if(e.target&&e.target.id==='mmq'&&monOpen){ MM.q=e.target.value; const m=mon(sel), l=document.getElementById('mmlist'); if(m&&l) l.innerHTML=mmRows(m); } });
document.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('.md-mv[data-mmslot]')){ e.preventDefault(); e.target.click(); } });
function showMon(uid,ctx){
  /* 同一只宝可梦重画（点树果、学 TM、换道具……）时，保持详情里滚动到的位置，不跳回顶部；培育弹窗（.brbox）也一样（Kris 2026-12-26） */
  const keep=(monOpen&&sel===uid&&!$('#modal').hidden)?[...document.querySelectorAll('#battle .md-body, #battle .md-tm, #battle .brbox')].map(e=>e.scrollTop):null;
  const m=mon(uid); if(!m) return; if(ctx) monCtx=ctx; else if(!monCtx.includes(uid)) monCtx=S.mons.map(x=>x.uid); sel=uid; monOpen=true; dexOpen=false; B=null; const s=SP[m.id], ti=S.team.indexOf(uid);
  const dup=isDup(m), lock=ti>=0||m.fav||isBusy(m), maxed=m.lv>=100, fr=m.fr||0, bondFull=fr>=100;
  const custom=m.tags||[], auto=tagsOf(m).filter(x=>!custom.includes(x));
  const xk=[['exp','经验'],['item','道具'],['coins','金币'],['stars','星尘']];
  /* 底部状态（2026-12-18）：小标签，按现在的状态变 */
  const evNow=(EVO[m.id]||[]).some(e=>evoOK(m,e)), notes=[EVO[m.id]?(evNow?['go','可以进化','点左边「进化」']:['','还能进化','条件还没达成']):['','最终形态','不能再进化'],
    dup&&!lock?['ok','可以兑换','有重复的同种宝可梦，兑换在右边']:['no','不能兑换',!dup?'这个种类只有这一只':ti>=0?'在队伍里，移出队伍后才能兑换':m.fav?'是最爱，取消最爱后才能兑换':'正在派遣中，召回后才能兑换']];
  const feedT=maxed?(bondFull?'已满级、亲密度已满':'满级后只加亲密度'):'', candyOff=maxed;
  const T1=TYC[SP[m.id][2]]||'#7ac74c', T2=TYC[SP[m.id][8]||SP[m.id][2]]||T1, mvN=getMoves(m).length; document.documentElement.style.setProperty('--pdc1',T1); document.documentElement.style.setProperty('--pdc2',T2);
  const evKids=id=>EVO[id]||[], evNode=(id,e)=>`<div class="pd-en ${id===m.id?'cur':''}" ${e?`title="${evoText(e).replace(/<[^>]+>/g,'').replace(/"/g,'')}"`:''}><img src="${spf(id,false)}" alt=""><b>${SP[id][0]}${evRg(id)}</b></div>`;
  const evWalk=(id,e)=>`<div class="pd-ev">${evNode(id,e)}${evKids(id).length?`<span class="pd-ar">›</span><div class="pd-ek ${evKids(id).length>3?'many':''}">${evKids(id).map(k=>evWalk(k.to,k)).join('')}</div>`:''}</div>`;
  const chain=EVO[rootOf(m.id)]?`<div class="pd-chain">${evWalk(rootOf(m.id),null)}</div>`:'<div class="pd-chain"><span class="muted">这只宝可梦没有进化</span></div>';
  const tys=(plTy(m)&&plTy(m)!=='legend'?[plTy(m)]:[SP[m.id][2],SP[m.id][8]]).filter(Boolean).map(t=>`<span class="pd-ty big" style="--c:${TYC[t]||'#888'}"><i>${t}</i></span>`).join('');
  const live=[['等级',`Lv ${m.lv}${maxed?'（满级）':''}`],['经验',maxed?'已满':`${m.exp} / ${need(m.lv)}`],['最大 HP',evTag(m,4)+bpTag(m,4)+maxhp(m)],['攻击',evTag(m,5)+bpTag(m,5)+stat(m,5)],['防御',evTag(m,6)+bpTag(m,6)+stat(m,6)],['特攻',evTag(m,8)+bpTag(m,8)+stat(m,8)],['特防',evTag(m,9)+bpTag(m,9)+stat(m,9)],['速度',evTag(m,7)+bpTag(m,7)+stat(m,7)],['性格',NATS[natOf(m)][0]+(NATS[natOf(m)][1]?`（${STN[NATS[natOf(m)][1]]}↑ ${STN[NATS[natOf(m)][2]]}↓）`:'')],['特性',`<span title="${abDesc(abOf(m))}">${abName(abOf(m))}</span>`],['努力值',`${evTotal(m)} / 510`],['亲密度',`${fr} / 100`],['体重',`${(typeof wkKg==='function'?wkKg(m):0).toFixed(1).replace(/\.0$/,'')} kg`]];   /* 体重（Kris 2026-11-04）：原作数据，打草结 / 踢倒按这个算威力 */
  $('#battle').innerHTML=`<div class="md-head">
    <div class="md-nav"><button class="btn alt" data-mn="prev" aria-label="上一只">◀</button><button class="btn alt" data-mn="next" aria-label="下一只">▶</button><span class="muted">${ctxLabel()} ${monCtx.indexOf(uid)+1}/${monCtx.length}</span></div>
    <div class="muted" style="text-align:center">宝可梦详情</div>
    <div class="md-hact"><button class="btn ${ti>=0?'alt md-out':''} md-team" data-team="toggle" title="${ti>=0?`现在是队伍第 ${ti+1} 位，点一下移出队伍`:'加入使用中的队伍'}">${ti>=0?`移出队伍（第 ${ti+1} 位）`:`＋ 加入队伍（${S.team.length}/6）`}</button><button class="btn ${m.fav?'':'alt'} md-fav" data-fav="1" aria-pressed="${!!m.fav}" title="${m.fav?'已是最爱，点一下取消':'设为最爱'}">${m.fav?'★':'☆'} 最爱</button><button class="btn alt" data-m="monclose">关闭</button></div>
  </div>
  <div class="md-body">
   <div class="pd-top">
    <div class="pd-lcol"><div class="pd-art${m.shiny?' shy':''}" style="--c1:${T1};--c2:${T2}"><img src="${spm(m)}" alt="">${m.shiny?'<span class="pdshy">✦ 异色</span><i class="pdsp s1">✦</i><i class="pdsp s2">✦</i><i class="pdsp s3">✧</i>':''}</div>
      ${EVO[m.id]?`<button class="btn ${(EVO[m.id]||[]).some(e=>evoOK(m,e))?'red':'alt'} pd-evbtn" data-m="evoask:${m.uid}" title="看进化条件和能不能进化">进化</button>`:''}<button class="btn alt pd-evbtn pd-brbtn" data-bree="open" title="喂树果、训练（每只每天 ${BRMAX} 次）、喂粘糕">培育${brFull(m)?'':` <small>${brLeft(m)}/${BRMAX}</small>`}</button></div>
    <div class="pd-mid">
      <div class="pd-id">#${String(m.id).padStart(3,'0')} · ${s[1]} <span class="tag r${s[3]}">${RARN[s[3]]}</span> <span class="muted">第${s[9]}代</span></div>
      <h2 class="pd-name">${(()=>{ const bk=ITEMS[monBall(m)]?monBall(m):'ball'; return `<span class="pd-ball" title="${m.src==='pull'?`${ITEMS[bk][0]}（珍宝阁抽到）`:m.ball?`用${ITEMS[bk][0]}捕获`:`${ITEMS[bk][0]}（孵化 / 送的，按稀有度）`}">${iImg(bk,26)}</span>`; })()}${nameOf(m)} ${gTag(m)} ${shTag(m.shiny)}</h2>
      <div class="row" style="gap:6px;flex-wrap:wrap">${tys}</div>
      ${chain}${pdEvoHint(m)}
      <div class="pd-exp"><div class="row" style="justify-content:space-between;font-size:13px"><b>Lv ${m.lv}${maxed?' · 已满级':''}</b><span class="muted">${maxed?'经验已满':`经验 ${m.exp} / ${need(m.lv)}`} · 亲密度 ${fr}/100${` · ${m.src==='pull'?'抽到 · ':'捕获球 '}${ITEMS[ITEMS[monBall(m)]?monBall(m):'ball'][0]}`}</span></div><div class="bar md-exp ${maxed?'max':''}"><i style="width:${maxed?100:Math.min(100,100*m.exp/need(m.lv))}%"></i></div></div>
    </div>
    <div class="pd-right">
      <div class="pd-colh">基础能力 <span class="muted">合计 ${(BASE6[m.id]||[]).reduce((a,x)=>a+x,0)}</span></div>${baseBars(m.id,false)}
      <div class="pd-colh" style="margin-top:12px">对局中 <span class="muted">Lv${m.lv} 的实际数值</span></div>
      <div class="pd-live">${live.map(([k,v])=>`<div class="${k==='性格'?'w':''}"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
    </div>
   </div>
   <div class="pdtabs" role="tablist" aria-label="宝可梦详情分类">${PDTABS.map(([k,n])=>`<button type="button" role="tab" class="pdtb${PDTAB===k?' on':''}" data-pdtab="${k}" aria-selected="${PDTAB===k}">${n}</button>`).join('')}</div>
   <div class="pd-panels pdtabbed">
    <div class="pdtp" data-pdt="mv"><section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>招式组</header><div class="pd-pb">${mvMgr(m)}</div></section></div>
    <div class="pdtp" data-pdt="st"><section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>能力与培养</header><div class="pd-pb">${pdTrain(m,T1)}</div></section>${DEVALL()?devEvPanel(m,T1,T2):''}</div>
    <div class="pdtp pd2c" data-pdt="ab"><section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>特性</header><div class="pd-pb">${abBlock(m).replace('<div class="md-h">特性</div>','')}</div></section>
     <section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>属性相克</header><div class="pd-pb">${mdMatch(m)}
      ${wxBlock(m)?`<div class="md-sec" style="margin-top:10px">${wxBlock(m)}</div>`:''}
     </div></section></div>
     <div class="pdtp pd2c" data-pdt="cfg"><section class="pd-p" style="--c1:${T1};--c2:${T2}"><header class="pdhr">战斗配置<button type="button" class="pdrs" data-cfgrs="${m.uid}" ${cfgDirty(m)?'':'disabled'} title="特殊形态、特殊道具、携带道具、携带宝石、专属道具 / 石板都取下，道具放回背包">重置</button></header><div class="pd-pb">${mdBattleSet(m)}</div></section>
     ${m.id===493?plPanel(m,T1,T2,dup&&!lock):''}${zyIs(m.id)?zyPanel(m,T1,T2):''}${sgPanel(m,T1,T2,true)}</div>
     <div class="pdtp pd2c" data-pdt="tag"><section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>标签</header><div class="pd-pb">
      <div class="md-tagh">系统标签 <span class="muted">自动的，不能删</span></div><div class="row md-tags">${auto.map(x=>`<span class="tag auto">${x}</span>`).join('')}</div>
      <div class="md-tagh">我的标签</div><div class="row md-tags">${custom.map(x=>`<span class="tag r3">${x} <a href="#" data-tagrm="${x}" aria-label="删除标签 ${x}">×</a></span>`).join('')||'<span class="muted">还没有</span>'}
      <details class="md-addtag"><summary>+ 标签</summary><span class="row"><input id="tgin" placeholder="最多 8 个字" maxlength="8" aria-label="新标签"><button class="btn alt" data-tagadd="1">添加</button></span></details></div></div></section>
     ${dup&&!lock?`<section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>兑换</header><div class="pd-pb"><div class="muted" style="margin-bottom:6px">重复的才能兑换</div><div class="row md-xch">${xk.map(([k,n])=>{const id='x'+uid+k; return `<button class="btn ${xchConfirm===id?'red':'alt'}" data-xch="${k}">${xchConfirm===id?'再点一次确认：':n+'：'}${xchText(m,k)}</button>`}).join('')}</div></div></section>`:''}
    </div>
   </div>
  </div>
  <div class="md-foot md-stbar">${notes.map(([c,a,b])=>`<span class="mdst ${c}"><b>${a}</b>${b?` · ${b}`:''}</span>`).join('')}</div>${brOpen===m.uid?brPop(m):''}`;
  $('#modal').hidden=false; pdTabSync();
  if(keep){ const els=[...document.querySelectorAll('#battle .md-body, #battle .md-tm, #battle .brbox')]; els.forEach((e,i)=>{ if(keep[i]!==undefined) e.scrollTop=keep[i]; }); }
}
/* 宝可梦详情分成标签（Kris 2026-12-24）：上面形象 + 核心数据不动，下面一次只看一类，记住上次看哪一类 */
const PDTABS=[['mv','招式'],['st','能力与培养'],['ab','特性与相克'],['cfg','战斗配置 / 形态'],['tag','标签与兑换']];
let PDTAB=(()=>{ try{ return localStorage.getItem('ose.ranch.pdtab')||'mv'; }catch(e){ return 'mv'; } })();
function pdTabSync(){ const box=document.querySelector('#battle .pdtabbed'); if(!box) return; if(!box.querySelector(`.pdtp[data-pdt="${PDTAB}"]`)) PDTAB='mv';
  box.querySelectorAll('.pdtp').forEach(p=>p.hidden=p.dataset.pdt!==PDTAB); document.querySelectorAll('#battle [data-pdtab]').forEach(b=>{ const on=b.dataset.pdtab===PDTAB; b.classList.toggle('on',on); b.setAttribute('aria-selected',on); }); }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('#battle [data-pdtab]'); if(!b) return; PDTAB=b.dataset.pdtab; try{ localStorage.setItem('ose.ranch.pdtab',PDTAB); }catch(err){} pdTabSync(); });
/* 进化提醒：能进化就显示金色提示 + 按钮；还不能就写下一步条件 */
function pdEvoHint(m){ const L=EVO[m.id]||[]; if(!L.length) return ''; const ok=L.filter(e=>{ try{ return evoOK(m,e); }catch(err){ return false; } });
  if(ok.length) return `<button type="button" class="pdevo ok" data-m="evoask:${m.uid}"><img src="${spf(ok[0].to,!!m.shiny)}" alt=""><span><b>可以进化成 ${ok.map(e=>SP[e.to][0]).join(' / ')}！</b><small>点一下看进化</small></span><em>进化 ›</em></button>`;
  const e=L[0]; return `<div class="pdevo"><img src="${spf(e.to,!!m.shiny)}" alt=""><span><b>下一步：${SP[e.to][0]}${L.length>1?` 等 ${L.length} 种`:''}</b><small>${String(evoText(e)).replace(/<[^>]+>/g,'')}</small></span></div>`; }
/* 能力与培养：六维图（培养后 vs 没培养）+ 一张表看完 种族值 / 努力值 / 粘糕 / 性格 / 最后数值。这个游戏没有个体值，所以表里不放 */
function pdTrain(m,col){ const IDX=[[4,'HP',0],[5,'攻击',1],[6,'防御',2],[8,'特攻',3],[9,'特防',4],[7,'速度',5]], b6=BASE6[m.id]||[], n=NATS[natOf(m)];
  const raw=(i,k)=>i===4?Math.floor(SP[m.id][4]*2*m.lv/50)+m.lv+10:Math.floor((b6[k]!=null?b6[k]:SP[m.id][i])*2*m.lv/50)+5, fin=i=>i===4?maxhp(m):stat(m,i);
  const R=IDX.map(([i,nm,k])=>({i,nm,base:b6[k]!=null?b6[k]:SP[m.id][i],ev:evOf(m,i),evb:evBonus(m,i),bp:bpOf(m,i),nat:n[1]===i?'up':n[2]===i?'dn':'',raw:raw(i,k),fin:fin(i)}));
  const mx=Math.max(...R.map(r=>Math.max(r.fin,r.raw)))*1.08, W=260, C=W/2, Rr=W/2-34, pt=(v,j)=>{ const a=-Math.PI/2+j*Math.PI/3, r=Rr*v/mx; return [C+r*Math.cos(a),C+r*Math.sin(a)]; };
  const poly=key=>R.map((r,j)=>pt(r[key],j).map(x=>x.toFixed(1)).join(',')).join(' ');
  const grid=[.25,.5,.75,1].map(f=>`<polygon points="${R.map((r,j)=>pt(mx*f,j).map(x=>x.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#d9d3b8" stroke-width="1"/>`).join('')+R.map((r,j)=>{ const [x,y]=pt(mx,j); return `<line x1="${C}" y1="${C}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e6e1cf"/>`; }).join('');
  const lab=R.map((r,j)=>{ const [x,y]=pt(mx*1.17,j); return `<text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" class="pdrl ${r.nat}">${r.nm}${r.nat==='up'?'↑':r.nat==='dn'?'↓':''}</text>`; }).join('');
  const svg=`<svg class="pdradar" viewBox="0 0 ${W} ${W}" role="img" aria-label="六项能力图：实线是培养后，虚线是没培养">${grid}<polygon points="${poly('raw')}" fill="none" stroke="#9a9686" stroke-width="1.6" stroke-dasharray="4 3"/><polygon points="${poly('fin')}" fill="${col}44" stroke="${col}" stroke-width="2.2"/>${R.map((r,j)=>{ const [x,y]=pt(r.fin,j); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${col}"/>`; }).join('')}${lab}</svg>`;
  const tot=R.reduce((a,r)=>a+(r.fin-r.raw),0);
  return `<div class="pdtrain"><div class="pdrw">${svg}<div class="pdlg"><span><i style="background:${col}"></i>培养后</span><span><i class="dash"></i>没培养（同等级）</span></div></div>
    <div class="pdtt"><table><thead><tr><th>能力</th><th>种族值</th><th>努力值</th><th>粘糕</th><th>性格</th><th>数值</th></tr></thead><tbody>${R.map(r=>`<tr><th>${r.nm}</th><td>${r.base}</td><td>${r.ev?`${r.ev}<small> (+${r.evb})</small>`:'<span class="muted">0</span>'}</td><td>${r.bp?`+${r.bp}`:'<span class="muted">—</span>'}</td><td>${r.nat==='up'?'<b class="up">↑ ×1.1</b>':r.nat==='dn'?'<b class="dn">↓ ×0.9</b>':'<span class="muted">—</span>'}</td><td><b>${r.fin}</b>${r.fin!==r.raw?`<small class="${r.fin>r.raw?'up':'dn'}"> ${r.fin>r.raw?'+':''}${r.fin-r.raw}</small>`:''}</td></tr>`).join('')}</tbody>
    <tfoot><tr><th>合计</th><td>${R.reduce((a,r)=>a+r.base,0)}</td><td>${evTotal(m)} / 510</td><td>${bpTotal(m)||'—'}</td><td>${NATS[natOf(m)][0]}</td><td><b>${R.reduce((a,r)=>a+r.fin,0)}</b>${tot?`<small class="${tot>0?'up':'dn'}"> ${tot>0?'+':''}${tot}</small>`:''}</td></tr></tfoot></table>
    <div class="muted pdtn">数值 = 种族值和等级算出来的基础，加上努力值（每 4 点在 Lv100 时 +1）、粘糕点数，再乘性格。这个游戏没有个体值。想培养：「培育」喂树果和训练加努力值、喂粘糕；性格在「培养 → 培育中心 → 性格培育」用薄荷改。</div></div></div>`; }
function monChange(e){
  { const gs=e.target.closest('[data-gm]'); if(gs){ const m=mon(+gs.dataset.gm); if(m){ m.gimmick=gs.value; save(); toast(gs.value?`${SP[m.id][0]} 战斗里可以用：${(GIMS.find(x=>x[0]===gs.value)||[])[1]}（四选一）`:`${SP[m.id][0]} 不使用特殊形态`); showMon(m.uid); } return; } }
  { const gs=e.target.closest('[data-gemsel]'); if(gs){ const m=mon(+gs.dataset.gemsel); if(m){ if(m.gem){ S.items[m.gem]=(S.items[m.gem]||0)+1; delete m.gem; } const k=gs.value; if(k){ if(!(S.items[k]>0)) return toast('没有这个宝石了'); S.items[k]--; m.gem=k; } save(); toast(k?`${SP[m.id][0]} 携带了 ${ITEMS[k][0]}`:'取下了宝石'); showMon(m.uid); } return; } }
  { const hs=e.target.closest('[data-held]'); if(hs){ const m=mon(+hs.dataset.held); if(m){ equip(m,hs.value||null); toast(m.held?`${SP[m.id][0]} 携带了 ${ITEMS[m.held][0]}`:'已取下'); showMon(m.uid); } return; } }
  const s=e.target.closest('[data-tera]'); if(s){ const m=mon(+s.dataset.tera); if(m){ m.tera=s.value; save(); toast(`${SP[m.id][0]} 的太晶属性：${m.tera}`); } return; }
}
function navMon(d){ const n=monCtx.length, i=monCtx.indexOf(sel); if(n<2||i<0) return; showMon(monCtx[(i+d+n)%n]); }
function ctxFor(){ return tab==='box'?boxList().map(x=>x.uid):tab==='team'?S.team.slice():S.mons.map(x=>x.uid); }
document.addEventListener('keydown',e=>{ const tg=(e.target||{}).tagName; if(tg==='INPUT'||tg==='SELECT'||tg==='TEXTAREA') return; if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight') return; const d=e.key==='ArrowRight'?1:-1;
  if((dexOpen||starterMode)&&!$('#modal').hidden&&!B){ navDex(d); e.preventDefault(); } else if(monOpen&&!$('#modal').hidden&&!B){ navMon(d); e.preventDefault(); } });
function monClick(e){
  { const dp=e.target.closest('[data-dsp]'); if(dp){ const m=sel&&mon(sel); if(m){ monDispatch(m,dp.dataset.dsp); showMon(m.uid); } return; } }
  const mn=e.target.closest('[data-mn]'); if(mn){ navMon(mn.dataset.mn==='next'?1:-1); return; }
  const p=e.target.closest('[data-pick]'); if(p){ showMon(+p.dataset.pick,ctxFor()); return; }
  const m=sel&&mon(sel);
  const ev=e.target.closest('[data-evo]'); if(ev){ if(m) evolve(m,+ev.dataset.evo); return; }
  if(e.target.closest('[data-fav]')){ if(m){ m.fav=!m.fav; refresh(); } return; }
  const tr=e.target.closest('[data-tagrm]'); if(tr){ e.preventDefault(); if(m){ m.tags=(m.tags||[]).filter(x=>x!==tr.dataset.tagrm); refresh(); } return; }
  if(e.target.closest('[data-tagadd]')){ const v=($('#tgin')||{}).value; if(m&&v&&v.trim()){ m.tags=m.tags||[]; const t=v.trim().slice(0,8); if(!m.tags.includes(t)) m.tags.push(t); refresh(); } return; }
  const tm=e.target.closest('[data-team]'); if(tm){ const v=tm.dataset.team; const u=tm.dataset.u?+tm.dataset.u:sel; const i=S.team.indexOf(u);
    if(v==='toggle'){ if(i>=0){ if(S.team.length<=teamMin()) return toast('队伍里至少要留一只'); S.team.splice(i,1); } else { if(S.team.length>=6) return toast('队伍已满 6 只'); S.team.push(u); } }
    if(v==='up'&&i>0){ [S.team[i-1],S.team[i]]=[S.team[i],S.team[i-1]]; } if(v==='down'&&i>=0&&i<S.team.length-1){ [S.team[i+1],S.team[i]]=[S.team[i],S.team[i+1]]; }
    if(v==='add'){ if(S.team.length>=6) return toast('队伍已满 6 只'); if(i<0) S.team.push(u); } if(v==='rm'){ if(S.team.length<=teamMin()) return toast('队伍里至少要留一只'); if(i>=0) S.team.splice(i,1); }
    fixTeam(); refresh(); return; }
  const xc=e.target.closest('[data-xch]'); if(xc){ if(!m) return; const id='x'+m.uid+xc.dataset.xch; if(xchConfirm!==id){ xchConfirm=id; showMon(m.uid); return; }
    xchConfirm=''; if(!isDup(m)||m.fav||inAnyTeam(m.uid)) return; const r=xchReward(m,xc.dataset.xch); const nm=SP[m.id][0]; removeMons([m.uid]); applyXch(r); toast(`${nm} 兑换成了：`+rtext(r)+(r.exp?`队伍每只宝可梦经验 +${r.exp}`:'')); monOpen=false; $('#modal').hidden=true; sel=null; render(); return; }
  const fs=e.target.closest('[data-fsel]'); if(fs){ feedSel=fs.dataset.fsel; if(m) refresh(); return; }
  const tl=e.target.closest('[data-tml]'); if(tl){ if(m){ const id=TMS[tl.dataset.tml]; getMoves(m); if(m.mv.includes(id)) return toast('已经会这个技能了'); if(!tmOK(m,id)) return toast(`${SP[m.id][0]} 学不会 ${MV[id][0]}`);
      if(m.mv.length<4){ m.mv.push(id); m.lnew=(m.lnew||[]).concat(id); } else { m.pend=m.pend||[]; if(!m.pend.includes(id)) m.pend.push(id); m.pf=m.pf||[]; if(!m.pf.includes(id)) m.pf.push(id); } save(); learnPop(m.uid); } return; }
  const sg=e.target.closest('[data-sig]'); if(sg){ if(m){ const id=+sg.dataset.sig; getMoves(m); if(m.mv.includes(id)) return toast('已经会这个技能了'); if(m.mv.length<4){ m.mv.push(id); m.lnew=(m.lnew||[]).concat(id); } else { m.pend=m.pend||[]; if(!m.pend.includes(id)) m.pend.push(id); m.pf=m.pf||[]; if(!m.pf.includes(id)) m.pf.push(id); } save(); learnPop(m.uid); } return; }

  { const mc=e.target.closest('[data-mochi]'); if(mc&&m){ useMochi(m,mc.dataset.mochi); return refresh(); } }
  { const ab=e.target.closest('[data-abcap]'); if(ab&&m){ if(abSlot(m)===2) return abWarn(m); abCap(m); return refresh(); } }
  const bre=e.target.closest('[data-bree]'); if(bre&&m){ const w=bre.dataset.bree; if(w==='open'){ brOpen=m.uid; return refresh(); } if(w==='close'||(w==='bg'&&e.target===bre)){ brOpen=null; return refresh(); } }
  const a=e.target.closest('[data-a]'); if(!a||!m) return; const k=a.dataset.a;
  if((k==='feed'||k==='train')&&brLeft(m)<=0) return toast(`今天已经培育 ${BRMAX} 次了，明天再来`);
  if(k==='train'&&!brCan(m,'train')) return toast('已经满级了，不能再训练');
  if(k==='feed'&&feedKey()&&!brCan(m,feedKey())) return toast(feedDef(feedKey()).t==='friend'?'亲密度已经满了':'已经满级了，换加亲密度的树果吧');
  if(k==='feed'){ const fk=feedKey(); if(!fk) return toast('没有可以喂的树果，到农场种或去珍宝阁抽'); const d=feedDef(fk), n=Math.max(1,Math.min(BRQ,brFeedMax(m,fk)||1)); if(brOpen===m.uid) BRFX=brSnap(m); let c=0;
    for(let j=0;j<n;j++){ if(!(S.items[fk]>0)||brLeft(m)<=0||!brCan(m,fk)) break; S.items[fk]--; S.stats.fed++; prog('fed'); brUse(m); if(d.t==='friend') bond(m,d.v); else { bond(m,8); addExp(m,Math.round(d.v*expMult(m))); } c++; }
    if(!(brOpen===m.uid)) toast(`${nameOf(m)} 吃了 ${c} 个${ITEMS[fk][0]}`); }
  if(k==='train'){ if(S.coins<20) return toast('金币不够'); const n=Math.max(1,Math.min(BRQT,brTrainMax(m)||1)); if(brOpen===m.uid) BRFX=brSnap(m);
    for(let j=0;j<n;j++){ if(S.coins<20||brLeft(m)<=0||!brCan(m,'train')) break; S.coins-=20; brUse(m); bond(m,4); addExp(m,Math.round(25*expMult(m))); } }
  if((k==='feed'||k==='train')&&BRFX) setTimeout(brFx,30);
  if(k==='candy'){ if(!rareOK('candy')) return toast(rareNeed('candy')); if(S.items.candy<1) return toast('没有糖果'); if(m.lv>=100) return toast('已经满级了'); S.items.candy--; addExp(m,need(m.lv)-m.exp); toast(`${nameOf(m)} 升到 Lv${m.lv}！`); }
  refresh();
}
$('#main').addEventListener('click',monClick); $('#battle').addEventListener('click',monClick);
$('#main').addEventListener('change',monChange);
$('#main').addEventListener('change',e=>{ if(e.target.id==='lvm'){ S.lvMode=e.target.value; save(); if(tab==='arena'){ genNpcs(); toast('等级模式已更改，NPC 对手已刷新'); } else toast('等级模式已更改'); render(); } }); $('#battle').addEventListener('change',monChange);

/* ---------- box (my pokemon) ---------- */
let boxF={tag:'',g:'',q:'',sort:'lv',dir:1,n:60,ty:[],rr:'',ct:''};   /* dir：1 = 默认方向（等级高→低等），-1 = 反过来 */   /* ty：属性（可多选，符合任一个）；rr：稀有度；ct：自定义标签（2026-12-23） */
let BDD='';   /* 筛选栏现在打开的弹出面板：ty / rr / ct / so（排序） */
const BSORTS=[['lv','按等级','高→低','低→高'],['id','按编号','小→大','大→小'],['rar','按稀有度','高→低','低→高'],['new','最近获得','新→旧','旧→新']];
const BRR=[['r1','普通'],['r2','稀有'],['r3','超稀有'],['r4','传说']];   /* 「传说」= 神兽 + 幻兽，不再分开列（Kris 2026-12-27） */
const brrOK=(m,r)=>{ const f=SP[m.id][10]||0, k=SP[m.id][3]; return r==='r4'?(f>=2||k>=4):f<2&&k===+r[1]; };
const boxActive=()=>(boxF.ty.length?1:0)+(boxF.rr?1:0)+(boxF.ct?1:0)+(boxF.tag?1:0)+(boxF.g?1:0)+(boxF.q.trim()?1:0);
const BOXSORT={lv:(a,b)=>b.lv-a.lv||b.exp-a.exp,id:(a,b)=>a.id-b.id,rar:(a,b)=>SP[b.id][3]-SP[a.id][3]||b.lv-a.lv,new:(a,b)=>b.uid-a.uid};
function boxList(){ const q=boxF.q.trim().toLowerCase(); return S.mons.filter(m=>(!boxF.tag||tagsOf(m).includes(boxF.tag))&&(!boxF.ty.length||boxF.ty.includes(SP[m.id][2])||boxF.ty.includes(SP[m.id][8]))&&(!boxF.rr||brrOK(m,boxF.rr))&&(!boxF.ct||(m.tags||[]).includes(boxF.ct))&&(!boxF.g||gOf(m)===boxF.g)&&(!q||SP[m.id][0].includes(q)||SP[m.id][1].toLowerCase().includes(q)||String(m.id)===q||(q.length>1&&(abName(abOf(m)).includes(q)||NATS[natOf(m)][0]===q)))).sort((a,b)=>(BOXSORT[boxF.sort]||BOXSORT.lv)(a,b)*(boxF.dir||1)); }   /* 也能搜特性、性格（2026-12-18） */
/* 卡片：左上角「队伍」/ 派遣中 / 异色 ★，右上角 ♥ 最爱；中间图；名字、Lv · 编号；属性；稀有度；底下可进化标签。异色卡片金色边框 */
const BXT=[['可进化','b']];   /* 派遣中 / 合体中移到左上角，和「队伍」一样（Kris 2026-12-28） */
const boxTags=m=>{ const t=tagsOf(m); return BXT.filter(([k])=>t.includes(k)).slice(0,2).map(([k,c])=>`<span class="bt ${c}">${k}</span>`).join(''); };
const rarTag=m=>{ const f=SP[m.id][10], r=Math.min(4,SP[m.id][3]||1); return f>=2?`<span class="brr l">传说</span>`:`<span class="brr r${r}">${['','普通','稀有','超稀有','传说'][r]}</span>`; };
function boxGrid(){ const L=boxList(), sh=L.slice(0,boxF.n);
  $('#bgrid').className='bgrid2';
  $('#bgrid').innerHTML=sh.map(m=>{ const tm=inAnyTeam(m.uid); return `<div class="bc ${m.shiny?'shy':''}" data-pick="${m.uid}"><span class="bcl">${m.shiny?'<i class="bcs" title="异色">★</i>':''}${tm?'<i class="bctm">队伍</i>':''}${isBusy(m)?`<i class="bctm bz">${typeof reinHeld==='function'&&reinHeld(m)?'合体中':'派遣中'}</i>`:''}</span><button class="bch ${m.fav?'on':''}" data-bfav="${m.uid}" aria-label="最爱" title="${m.fav?'取消最爱':'设为最爱'}">${heartSvg(m.fav)}</button><img src="${spm(m)}" alt=""><b>${nameOf(m)} ${gSym(gOf(m))}</b><small>Lv${m.lv} · #${String(dynBase(m.id)).padStart(3,'0')}</small><span class="btys">${[SP[m.id][2],SP[m.id][8]].filter(Boolean).map(t=>`<i style="background:${TYC[t]||'#aaa'}">${t}</i>`).join('')}</span><span class="bpw">${rarTag(m)}</span><div class="bts">${boxTags(m)}</div></div>`; }).join('')||'<div class="muted">没有符合条件的宝可梦</div>';
  $('#bgrid').querySelectorAll('[data-bfav]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const m=mon(+b.dataset.bfav); if(!m) return; m.fav=!m.fav; save(); boxGrid(); });
  $('#bmore').hidden=L.length<=boxF.n; $('#bcount').textContent=`显示 ${Math.min(L.length,boxF.n)} / ${L.length} 只`; }
/* 筛选的弹出面板（Kris 2026-12-23）：属性用卡片同色的按钮排成格子、可以多选；稀有度、自定义标签单选。点外面或 Esc 关掉 */
function bddPanel(k,custom){ const cnt=f=>S.mons.filter(f).length;
  if(k==='ty') return `<div class="bddp bddty" role="dialog" aria-label="属性筛选"><div class="bddh"><b>属性</b><small>可以多选，符合任一个就显示</small><button type="button" class="btn alt" data-bddx>完成</button></div>
    <div class="btyg"><button type="button" class="bty all ${boxF.ty.length?'':'on'}" data-bty="">全部</button>${TYPES.map(t=>{ const n=cnt(m=>SP[m.id][2]===t||SP[m.id][8]===t), on=boxF.ty.includes(t); return `<button type="button" class="bty ${on?'on':''}" data-bty="${t}" aria-pressed="${on}" style="--tc:${TYC[t]}" ${n||on?'':'disabled'}><span class="btyn">${gcCirc(t,18)}${t}</span><small>${n}</small></button>`; }).join('')}</div></div>`;
  if(k==='rr') return `<div class="bddp bddrr" role="dialog" aria-label="稀有度筛选"><div class="bddh"><b>稀有度</b></div><div class="brrl"><button type="button" class="brr2 ${boxF.rr?'':'on'}" data-brr="">全部</button>${BRR.map(([v,l])=>{ const n=cnt(m=>brrOK(m,v)); return `<button type="button" class="brr2 ${boxF.rr===v?'on':''} ${v}" data-brr="${v}" ${n||boxF.rr===v?'':'disabled'}>${l}<small>${n}</small></button>`; }).join('')}</div></div>`;
  if(k==='ct') return `<div class="bddp bddct" role="dialog" aria-label="自定义标签筛选"><div class="bddh"><b>自定义标签</b></div><div class="brrl"><button type="button" class="brr2 ${boxF.ct?'':'on'}" data-bct="">全部</button>${custom.map(t=>`<button type="button" class="brr2 ${boxF.ct===t?'on':''}" data-bct="${t.replace(/"/g,'&quot;')}">${t}<small>${cnt(m=>(m.tags||[]).includes(t))}</small></button>`).join('')}</div></div>`;
  return ''; }
document.addEventListener('click',e=>{ if(!BDD||tab!=='box') return; if(e.target.closest&&e.target.closest('.bddp,[data-bdd]')) return; BDD=''; if(document.querySelector('.bddp')) rBox(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&BDD&&document.querySelector('.bddp')){ BDD=''; rBox(); } });
function rBox(){
  /* 我的宝可梦（2026-12-18 按 Kris 给的建议整理）：上面是收藏统计（拥有 / 队伍中 / 异色 / 可兑换，点一下就筛选）、分两层的分类按钮；
     筛选栏多了「重置筛选」；搜索也能搜特性、性格；卡片加编号、属性、稀有度，异色有金色边框；
     「♻ 回收中心」按钮打开「重复宝可梦回收中心」弹窗：统计、兑换条件、筛选、奖励预览、兑换清单，最后确认才换（保护规则照旧） */
  const custom=[...new Set(S.mons.flatMap(m=>m.tags||[]))];
  const chip=(t,l)=>`<button class="bchip ${boxF.tag===t?'on':''}" data-ft="${t}">${l||t}</button>`;
  const c=dupCandsX(), nDup=S.mons.filter(isDup).length, nTeam=S.mons.filter(m=>inAnyTeam(m.uid)).length, nShy=S.mons.filter(m=>m.shiny).length;
  const st=(n,l,t,cl)=>`<button class="bst ${cl||''} ${t&&boxF.tag===t?'on':''}" ${t?`data-ft="${boxF.tag===t?'':t}"`:'data-ft=""'}><b>${n.toLocaleString()}</b><span>${l}</span></button>`;
  const nAct=boxActive();
  const bddBtn=(k,l,v)=>`<button type="button" class="bddb ${BDD===k?'open':''} ${v?'set':''}" data-bdd="${k}" aria-expanded="${BDD===k}" ${k==='rr'?`aria-label="稀有度：${v||'全部'}"`:''}>${k==='rr'?`<span class="n3">${v||l}</span>`:`<span>${l}</span>`}${k==='ty'?`<em class="n2">${v}</em>`:k==='rr'?'':v?`<em>${v}</em>`:''}<i aria-hidden="true">▾</i></button>`;   /* 属性可多选：只显示选了几个，数字固定留两位的宽度（Kris 2026-12-28）；稀有度：选了就直接换成那个名字，框固定三个字宽（Kris 2026-12-29） */
  $('#main').innerHTML=`<section class="panel">${monBar()}<div class="card xhero bxh" id="bxhero"><div class="xin" style="max-width:100%;position:relative"><div class="bxart" style="background-image:url(${XART.box})"></div>
    <div class="bttl"><h2 class="xt"><span class="xi">${iImg('ball',28)}</span>我的宝可梦 <span class="bcap">${monCnt().toLocaleString()} / ${monCap().toLocaleString()} 只</span></h2>
    <div class="bstats">${capBtn('bxupt')}${st(S.mons.length,'拥有','')}${st(nTeam,'队伍中','队伍','g')}${st(nShy,'异色','异色','y')}${st(nDup,'重复','重复','o')}</div></div>
    <div class="bchips"><span class="blab">收藏</span>${chip('','全部')}${['队伍','最爱','异色','可进化'].map(t=>chip(t)).join('')}<span class="bdiv"></span><span class="blab">特殊</span>${['重复'].map(t=>chip(t)).join('')}${[['M','♂ 雄性'],['F','♀ 雌性'],['N','无性别']].map(([k,l])=>`<button class="bchip ${boxF.g===k?'on':''}" data-fg="${k}">${l}</button>`).join('')}</div></div></div>
  <div class="card bxlist" id="bxlist"><div class="bfil bfil3">${bddBtn('ty','属性',boxF.ty.length||'')}${bddBtn('rr','稀有度',boxF.rr?(BRR.find(x=>x[0]===boxF.rr)||['',''])[1]:'')}${custom.length?bddBtn('ct','自定义标签',boxF.ct):''}
  <span class="bsrch">🔍<input id="bq" placeholder="搜索名字 / 编号 / 特性 / 性格" value="${boxF.q}"></span>${(()=>{ const so=BSORTS.find(x=>x[0]===boxF.sort)||BSORTS[0], up=boxF.dir===-1; return `<span class="bsog"><button type="button" class="bddb bsob ${BDD==='so'?'open':''}" data-bdd="so" aria-expanded="${BDD==='so'}" aria-label="排序方式"><span>${so[1]}</span><i aria-hidden="true">▾</i></button><button type="button" class="bsod" data-bsdir aria-label="切换顺序：现在${up?so[3]:so[2]}" title="${up?so[3]:so[2]}（点一下反过来）"><b class="${up?'':'on'}">▼</b><b class="${up?'on':''}">▲</b></button>${BDD==='so'?`<div class="bddp bddso" role="dialog" aria-label="排序"><div class="bsol">${BSORTS.map(([k,n,a,d])=>{ const on=boxF.sort===k; return `<button type="button" class="bsoi ${on?'on':''}" data-bso="${k}"><span>${n}</span><small>${on?(up?d:a):a}</small></button>`; }).join('')}</div></div>`:''}</span>`; })()}
  ${nAct?`<span class="bnact">已选 <b>${nAct}</b> 个条件</span><button class="btn alt" id="breset">✕ 清除筛选</button>`:''}<span class="bcount" id="bcount"></span>
  <button class="btn alt" id="bmgr">♻ 回收中心${c.length?` <b class="bmn">${c.length}</b>`:''}</button>${BDD?bddPanel(BDD,custom):''}</div>
  <div id="bgrid"></div><div class="row" style="margin-top:10px;justify-content:center"><button class="btn alt" id="bmore">再显示 60 只</button></div></div>
</section>`;
  boxGrid();
  document.querySelectorAll('[data-ft]').forEach(b=>b.onclick=()=>{ boxF.tag=b.dataset.ft; boxF.n=60; rBox(); });
  document.querySelectorAll('[data-fg]').forEach(b=>b.onclick=()=>{ boxF.g=boxF.g===b.dataset.fg?'':b.dataset.fg; boxF.n=60; rBox(); });
  document.querySelectorAll('[data-bdd]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); BDD=BDD===b.dataset.bdd?'':b.dataset.bdd; rBox(); });
  document.querySelectorAll('[data-bty]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const t=b.dataset.bty; if(!t) boxF.ty=[]; else boxF.ty=boxF.ty.includes(t)?boxF.ty.filter(x=>x!==t):[...boxF.ty,t]; boxF.n=60; rBox(); });
  document.querySelectorAll('[data-brr]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); boxF.rr=b.dataset.brr; boxF.n=60; BDD=''; rBox(); });
  document.querySelectorAll('[data-bct]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); boxF.ct=b.dataset.bct; boxF.n=60; BDD=''; rBox(); });
  document.querySelectorAll('[data-bddx]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); BDD=''; rBox(); });
  let bcomp=false; $('#bq').addEventListener('compositionstart',()=>{ bcomp=true; }); $('#bq').addEventListener('compositionend',e=>{ bcomp=false; boxF.q=e.target.value; boxF.n=60; boxGrid(); });
  $('#bmgr').onclick=()=>{ window.__xOpen=1; xchRender(); };
  const rs=$('#breset'); if(rs) rs.onclick=()=>{ boxF.tag=''; boxF.g=''; boxF.q=''; boxF.ty=[]; boxF.rr=''; boxF.ct=''; boxF.n=60; BDD=''; rBox(); };
  $('#bq').oninput=e=>{ if(bcomp) return; boxF.q=e.target.value; boxF.n=60; boxGrid(); }; document.querySelectorAll('[data-bso]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const k=b.dataset.bso; if(boxF.sort===k) boxF.dir=-(boxF.dir||1); else { boxF.sort=k; boxF.dir=1; } BDD=''; rBox(); });   const sd=document.querySelector('[data-bsdir]'); if(sd) sd.onclick=e=>{ e.stopPropagation(); boxF.dir=-(boxF.dir||1); rBox(); }; $('#bmore').onclick=()=>{ boxF.n+=60; boxGrid(); };
  if(window.__xOpen) xchRender();
}
/* 重复宝可梦回收中心（弹窗，2026-12-18）：兑换后整页照常重画，弹窗跟着重画、保持打开 */
function xchRender(){ let pop=document.getElementById('xpop'); if(!pop){ pop=document.createElement('div'); pop.id='xpop'; pop.hidden=true; document.body.appendChild(pop);
    pop.addEventListener('click',e=>{ if(e.target===pop||e.target.closest('[data-xpx]')) return xchClose(); if(e.target.closest('.xli[data-pick]')) xchClose(); }); }
  const c=dupCandsX(), xk=window.__xk||'exp', nDup=S.mons.filter(isDup).length, prev=xchPreview(c,xk), XL=window.__xList;
  const rw=[['exp','换经验','全队'],['item','换道具',''],['coins','换金币',''],['stars','换星尘','']];
  const y=(pop.querySelector('#bxch')||{}).scrollTop||0, H=`  <div class="xcen" id="bxch" role="dialog" aria-modal="true" aria-label="重复宝可梦回收中心"><div class="xch-h"><h2>♻ 重复宝可梦回收中心</h2><span class="xtag ${c.length?'on':''}">可兑换 ${c.length} 只</span><button class="btn alt xclose" data-xpx="1">关闭</button></div>
    <div class="xstats"><div><b>${nDup}</b><span>重复数量</span></div><div><b>${c.length}</b><span>这次可兑换</span></div><div><b>${prev.big}</b><span>${prev.lab}</span></div></div>
    <div class="xgrid"><div class="xbox"><div class="xbh">兑换条件</div><p>同一种类里，异色和普通各保留 N 只（最爱的先算进去，剩下的按等级从高到低；性别不分开算），其余重复的可以换成奖励。稀有度越高奖励越好，异色奖励 ×3。</p>${xCfg.fin?'<p>只保留最终：普通和异色分开算。异色要同一系已经有<b>异色的最终形态</b>，前面的异色形态才会回收。</p>':''}
        <div class="xbh" style="margin-top:6px">不会被换掉</div><div class="xprot">${['队伍里的','最爱','派遣 / 培育中','带着道具的','首发 / 搭档'].map(x=>`<span>🔒 ${x}</span>`).join('')}</div></div>
      <div class="xbox"><div class="xbh">兑换筛选</div><div class="xform"><label>每种保留<span><input id="xn" class="qty" type="number" min="1" max="99" value="${xCfg.n}" inputmode="numeric"> 只</span></label>
        <label>形态<select id="xfin">${[[1,'只保留最终'],[0,'各形态都保留']].map(([k,n])=>`<option value="${k}" ${+xCfg.fin===k?'selected':''}>${n}</option>`).join('')}</select></label>
        <label>稀有度<select id="xrar">${[[0,'全部稀有度'],[1,'只换普通'],[2,'只换稀有'],[3,'只换超稀有'],[4,'只换传说']].map(([k,n])=>`<option value="${k}" ${xCfg.rar===k?'selected':''}>${n}</option>`).join('')}</select></label>
        <label>性别<select id="xgen">${[['','全部性别'],['M','只换 ♂'],['F','只换 ♀'],['N','只换无性别']].map(([k,n])=>`<option value="${k}" ${xCfg.g===k?'selected':''}>${n}</option>`).join('')}</select></label>
        <label>兑换奖励<select id="xk">${rw.map(([k,n,d])=>`<option value="${k}" ${xk===k?'selected':''}>${n}${d?'（'+d+'）':''}</option>`).join('')}</select></label></div></div>
      <div class="xbox xprev"><div class="xbh">奖励预览</div><div class="xpv">${prev.html}</div>
        <button class="btn alt" id="xlist" ${c.length?'':'disabled'}>${XL?'收起兑换清单 ▴':`查看兑换清单（${c.length} 只）▾`}</button>
        <button class="btn ${xchConfirm==='ALL'+xk?'red':''} xgo" data-xall="1" ${c.length?'':'disabled'}>${xchConfirm==='ALL'+xk?`再点一次确认兑换 ${c.length} 只`:`兑换全部 ${c.length} 只`}</button>
        ${xchConfirm==='ALL'+xk?'<div class="xwarn">兑换后宝可梦会离开盒子，不能复原</div>':''}</div></div>
    ${XL&&c.length?`<div class="xlist">${c.slice(0,300).map(m=>`<div class="xli" data-pick="${m.uid}" title="${nameOf(m)} Lv${m.lv}"><img src="${spm(m)}" alt="">${m.shiny?'<i>★</i>':''}<small>${nameOf(m)}</small><small class="muted">Lv${m.lv}</small></div>`).join('')}${c.length>300?`<div class="muted xmore">还有 ${c.length-300} 只……</div>`:''}</div>`:''}
    <details class="xrule"><summary>查看兑换规则</summary><div class="muted">单只兑换：点开宝可梦详情，在最下面。奖励表（普通 / 稀有 / 超稀有 / 传说）：金币 50 / 150 / 500 / 2000，星尘 2 / 6 / 20 / 80，道具从树果到糖果和进化道具，经验 60 / 150 / 400 / 1500 起（等级越高越多）。</div></details></div>`; if(window.__morph&&pop.firstElementChild) __morph(pop,H); else pop.innerHTML=H;   /* 改选项只改有变化的地方，不整个弹窗重画（Kris 2026-12-28） */ pop.hidden=false; const bx=pop.querySelector('#bxch'); if(bx&&bx.scrollTop!==y) bx.scrollTop=y;
  pop.querySelector('#xk').onchange=e=>{ window.__xk=e.target.value; xchConfirm=''; rBoxKeep(); };
  pop.querySelector('[data-xall]').onclick=xchAll;
  pop.querySelector('#xlist').onclick=()=>{ window.__xList=!window.__xList; rBoxKeep(); };
  pop.querySelector('#xn').onchange=e=>{ xCfg.n=Math.max(1,Math.min(99,Math.floor(+e.target.value)||1)); xchConfirm=''; rBoxKeep(); };
  pop.querySelector('#xrar').onchange=e=>{ xCfg.rar=+e.target.value; xchConfirm=''; rBoxKeep(); };
  pop.querySelector('#xgen').onchange=e=>{ xCfg.g=e.target.value; xchConfirm=''; rBoxKeep(); };
  pop.querySelector('#xfin').onchange=e=>{ xCfg.fin=e.target.value==='1'; xchConfirm=''; rBoxKeep(); };
}
/* 兑换全部（两次确认） */
function xchAll(){ const cs=dupCandsX(); const kind=window.__xk||'exp'; if(!cs.length) return toast('没有可兑换的重复宝可梦'); if(xchConfirm!=='ALL'+kind){ xchConfirm='ALL'+kind; return render(); }
    xchConfirm=''; const tot={items:{}}; cs.forEach(c=>{ const r=xchReward(c,kind); for(const k of ['exp','coins','stars']) if(r[k]) tot[k]=(tot[k]||0)+r[k]; for(const [k,v] of Object.entries(r.items||{})) tot.items[k]=(tot.items[k]||0)+v; });
    removeMons(cs.map(c=>c.uid)); applyXch(tot); toast(`兑换了 ${cs.length} 只重复宝可梦：`+(tot.exp?`经验 +${tot.exp}（队伍每只都有） `:'')+rtext({coins:tot.coins,stars:tot.stars,items:tot.items})); render(); }
function xchClose(){ window.__xOpen=0; xchConfirm=''; const p=document.getElementById('xpop'); if(p) p.hidden=true; if(tab==='box') rBoxKeep(); }
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ const p=document.getElementById('xpop'); if(p&&!p.hidden){ e.stopImmediatePropagation(); xchClose(); } } },true);
/* 回收中心的奖励预览：经验 / 金币 / 星尘直接加总；道具把固定的加起来，进化道具是随机的只写数量 */
function xchPreview(cs,kind){ if(!cs.length) return {big:'—',lab:'预计奖励',html:'<span class="muted">现在没有可兑换的重复宝可梦</span>'};
  if(kind!=='item'){ const k=kind==='exp'?'exp':kind, t=cs.reduce((a,m)=>a+(xchReward(m,kind)[k]||0),0), nm={exp:'经验',coins:'金币',stars:'星尘'}[k]; return {big:t.toLocaleString(),lab:`预计${nm}`,html:`<div class="xbig">${k==='coins'?'🪙':k==='stars'?'✦':'⬆'} ${nm} <b>+${t.toLocaleString()}</b></div>${k==='exp'?'<div class="muted">队伍里每一只都加这么多</div>':''}`}; }
  const it={}; let evo=0; cs.forEach(m=>{ const x=XCH[SP[m.id][3]], f=m.shiny?3:1; for(const [key,n] of Object.entries(x.items)){ if(key==='_evo') evo+=n*f; else it[key]=(it[key]||0)+n*f; } });
  const n=Object.values(it).reduce((a,x)=>a+x,0)+evo;
  return {big:n.toLocaleString(),lab:'预计道具（个）',html:`<div class="xitems">${Object.entries(it).map(([k,v])=>`<span>${ITEMS[k]?iImg(k,22):''}${ITEMS[k]?ITEMS[k][0]:k} ×${v}</span>`).join('')}${evo?`<span>🎁 随机进化道具 ×${evo}</span>`:''}</div>`}; }

/* ---------- team ---------- */
let teamQ='';
let tsel=null, tview=0;   /* tview：队伍页现在看的是第几只 */
function swapMove(a,b){ if(a===b||!mon(S.team[a])) return; if(b>=S.team.length){ const [u]=S.team.splice(a,1); S.team.push(u); } else { [S.team[a],S.team[b]]=[S.team[b],S.team[a]]; } fixTeam(); save(); }
function moveSlot(a,b){ tsel=null; if(tview===a) tview=b>=S.team.length?S.team.length-1:b; else if(tview===b) tview=a; swapMove(a,b); render(); }   /* 看着的那只换了位置，右边继续显示它 */
function copyToTeam(a,ti){ const u=S.team[a], T=S.teams[ti]; if(!u||!T||ti===S.ti) return; if(T.u.includes(u)) return toast(T.n+' 里已经有它了'); if(T.u.length>=6) return toast(T.n+' 已满 6 只'); T.u.push(u); save(); toast(`已加入 ${T.n}`); render(); }
let TPD=null;   /* 队伍那一行用鼠标拖：拖动中的状态（只挂一次全局监听） */
window.addEventListener('pointermove',e=>{ const d=TPD; if(!d||d.x0==null||!d.tp.isConnected) return; const dx=e.clientX-d.x0; if(!d.moved&&Math.abs(dx)>5){ d.moved=true; d.tp.classList.add('drag'); } if(d.moved) d.tp.scrollLeft=d.sl0-dx; });
window.addEventListener('pointerup',()=>{ const d=TPD; if(!d) return; d.x0=null; d.tp.classList.remove('drag'); if(!d.moved) TPD=null; else setTimeout(()=>{ if(TPD===d) TPD=null; },0); });
function rTeam(){
  fixTeam();
  /* 队伍页（Kris 2026-11-19 参考他给的图改版；2026-12-18 再改成「队伍管理中心」）：
     上面：队伍位（已创建 n / 30）、这个队伍的名字 / 成员数，复制到别的队伍、清空（都可以撤销）、队伍属性分析（弹窗）；
     左边：6 只卡片（属性、HP、状态），点 ⇄ 或拖动换位；中间：按属性变的展示舞台（粒子背景、待机动作，点一下会叫、会跳）；
     右边：基础信息、特性与性格（点 ? 看说明）、能力值（总和 + 可展开的详细能力）、招式（点开看威力 / 命中 / 说明） */
  if(!(tview>=0&&tview<6)) tview=0; if(!mon(S.team[tview])) tview=Math.max(0,Math.min(tview,S.team.length-1));
  const tys=m=>[SP[m.id][2],SP[m.id][8]].filter(Boolean), chip=(t,c='')=>`<i class="tvty ${c}" style="background:${TYC[t]||'#aaa'}">${t}</i>`;
  const hpBar=m=>{ const r=isFnt(m)?0:monHpR(m), c=r>.5?'#4caf50':r>.2?'#f2b01e':'#e04a3a'; return `<span class="tv-hp"><i style="width:${Math.max(r>0?3:0,Math.round(r*100))}%;background:${c}"></i></span>`; };
  const staTag=m=>m.sta&&STA_TAG[m.sta]?`<span class="tv-sta" style="background:${STA_TAG[m.sta][1]}">${STA_TAG[m.sta][0]}</span>`:'';
  const row=i=>{ const m=mon(S.team[i]);
    if(!m) return `<div class="tv-row tslot empty" data-slot="${i}"><span class="tv-no">${i+1}</span><span class="muted">空位</span><button class="btn alt" data-padd="1" ${S.team.length>=6||S.mons.length<=S.team.length?'disabled':''}>＋ 加入队伍</button></div>`;
    return `<div class="tv-row tslot ${i===tview?'on':''} ${tsel===i?'sel':''} ${isFnt(m)?'fnt':''}" data-slot="${i}" data-tview="${i}" draggable="true" role="button" tabindex="0" aria-pressed="${i===tview}"><span class="tv-no">${i===0?'👑':i+1}</span><img src="${spm(m)}" alt="">
      <div class="tv-ri"><div class="tv-rn"><b>${nameOf(m)}</b>${gTag(m)}${m.shiny?'<i class="tv-rsh" title="异色" aria-label="异色">✨</i>':''}</div>
        <div class="tv-rt">${tys(m).map(t=>chip(t,'s')).join('')}${staTag(m)}${isBusy(m)?'<span class="tv-sta" style="background:#8a7a5a">派遣中</span>':''}</div>
        <div class="tv-rl"><span class="tv-rlv">Lv${m.lv}</span>${hpBar(m)}<small>${isFnt(m)?'倒下':`${curHp(m)}/${maxhp(m)}`}</small></div></div>
      <button class="tbtn tv-sw ${tsel===i?'on':''}" data-tsel="${i}" title="${tsel===i?'取消换位':'换位'}" aria-label="换位">⇄</button></div>`; };
  const baseOf=(m,i)=>{ if(i===4) return SP[m.id][4]; const b6=BASE6[m.id], f=i===8?5:i===9?6:i; return b6?(i===5?b6[1]:i===6?b6[2]:i===7?b6[5]:i===8?b6[3]:i===9?b6[4]:SP[m.id][i]):SP[m.id][f]; };
  const view=m=>{ const i=S.team.indexOf(m.uid), ty=tys(m), nt=NATS[natOf(m)], ab=abOf(m), nd=m.lv<100?need(m.lv):0, rare=SP[m.id][10]>=2;
    const SI=[['HP',4],['攻击',5],['防御',6],['特攻',8],['特防',9],['速度',7]], ST=SI.map(([k,s])=>[k,s===4?maxhp(m):stat(m,s),s]), smax=Math.max(250,...ST.map(x=>x[1])), pow=ST.reduce((a,x)=>a+x[1],0);
    const up=nt[1]?STN[nt[1]]:'', dn=nt[2]?STN[nt[2]]:'', fresh=window.__tvLast!==m.uid; window.__tvLast=m.uid;
    const stage=`<div class="card tv-stage" data-ty="${ty[0]}" style="--c1:${TYC[ty[0]]||'#7ac74c'}"><div class="tv-top"><span class="tv-lead">${i===0?'👑 首发':`第 ${i+1} 只`}</span><span class="tys">${ty.map(t=>chip(t)).join('')}</span></div>
      <div class="tv-circ ${rare?'rare':''} ${m.shiny?'shy':''}" style="--c1:${TYC[ty[0]]||'#7ac74c'};--c2:${TYC[ty[1]||ty[0]]||'#7ac74c'}"><canvas class="tv-fx" aria-hidden="true"></canvas><img class="tv-big ${isFnt(m)?'fnt':''} ${fresh?'in':''}" src="${spm(m)}" alt="${nameOf(m)}" title="点一下" data-tvpoke="${m.id}">${m.shiny?'<i class="tv-shine" aria-hidden="true">✨</i>':''}</div>
      <div class="tv-plate"><div class="tv-pn"><b>${nameOf(m)}</b>${gTag(m)}${m.shiny?'<span class="tv-shy">✨ 异色</span>':''}</div><div class="muted">#${String(dynBase(m.id)).padStart(3,'0')} · Lv${m.lv}${rare?` · 传说宝可梦`:''}</div></div>
      <div class="tv-acts"><button class="btn" data-pick="${m.uid}">查看详情</button><button class="btn alt" data-team="rm" data-u="${m.uid}">移出队伍</button></div></div>`;
    const kv=(k,v,h)=>`<div class="tv-kv"><span>${k}${h?`<button class="tv-q" data-tvq="${h}" aria-label="说明">?</button>`:''}</span><b>${v}</b></div>`, open=window.__tvOpen||{};
    const det=open.st?`<table class="tv-det"><thead><tr><th></th><th>种族值</th><th>努力值</th><th>粘糕</th><th>性格</th><th>能力值</th></tr></thead><tbody>${ST.map(([k,v,s])=>`<tr><th>${k}</th><td>${baseOf(m,s)}</td><td>${evOf(m,s)}</td><td>${bpOf(m,s)?'+'+bpOf(m,s):'—'}</td><td>${s===4?'—':nt[1]===s?'<span class="up">×1.1</span>':nt[2]===s?'<span class="dn">×0.9</span>':'—'}</td><td><b>${v}</b></td></tr>`).join('')}</tbody><tfoot><tr><th>合计</th><td>${SI.reduce((a,[,s])=>a+baseOf(m,s),0)}</td><td>${SI.reduce((a,[,s])=>a+evOf(m,s),0)} / 510</td><td>${bpTotal(m)||'—'}</td><td></td><td><b>${pow}</b></td></tr></tfoot></table><div class="muted tv-note">能力值 = 种族值 × 等级算出来，再加努力值（每 4 点 +1，满级时）、性格（+10% / -10%）和粘糕；个体值一律当作满的</div>`:'';
    const mvs=getMoves(m), mo=open.mv!=null&&mvs.includes(open.mv)?open.mv:null;
    const info=`<div class="card tv-info">
      <section class="tv-sec"><div class="tv-h">基础信息</div><div class="tv-nm"><b>${nameOf(m)}</b>${gTag(m)} ${shTag(m.shiny)}</div>
        <div class="tv-lv"><span>Lv ${m.lv}<small>/100</small></span><span class="tv-xp"><i style="width:${m.lv>=100?100:Math.round(100*(m.exp||0)/nd)}%"></i></span><small>${m.lv>=100?'已满级':`经验 ${(m.exp||0).toLocaleString()} / ${nd.toLocaleString()}`}</small></div>
        <div class="tv-hpbox"><span>HP</span>${hpBar(m)}<b>${isFnt(m)?'倒下':`${curHp(m)} / ${maxhp(m)}`}</b>${staTag(m)}</div>
        <div class="tv-kvs">${kv('携带道具',m.held&&ITEMS[m.held]?`${iImg(m.held,18)} ${ITEMS[m.held][0]}`:'<span class="muted">没有</span>',m.held&&ITEMS[m.held]?'hd':'')}${kv('亲密度',`${m.fr||0} / 100`)}</div></section>
      <section class="tv-sec"><div class="tv-h">特性与性格</div><div class="tv-kvs">${kv('特性',abName(ab),'ab')}${kv('性格',`${nt[0]}${up?` <small class="up">${up}↑</small> <small class="dn">${dn}↓</small>`:''}`,'nat')}</div>
        ${open.q==='ab'?`<div class="tv-tip">${abDesc(ab)}</div>`:open.q==='nat'?`<div class="tv-tip">${up?`${nt[0]}：${up}提高 10%，${dn}降低 10%。`:`${nt[0]}：不影响能力值。`}</div>`:open.q==='hd'&&m.held&&ITEMS[m.held]?`<div class="tv-tip">${ITEMS[m.held][1]||''}</div>`:''}</section>
      <section class="tv-sec"><div class="tv-h">能力值 <span class="tv-sum">总和 <b>${pow.toLocaleString()}</b></span><button class="tv-more2" data-tvdet="st">${open.st?'收起 ▴':'详细能力 ▾'}</button></div>
        <div class="tv-sts">${ST.map(([k,v])=>`<div class="tv-st"><span>${k}</span><span class="tv-sb"><i style="width:${Math.round(100*v/smax)}%"></i></span><b>${v}</b></div>`).join('')}</div>${det}</section>
      <section class="tv-sec"><div class="tv-h">招式 <span class="muted" style="font-weight:400">点招式看详情</span></div><div class="tv-mvs">${mvs.map(id=>{ const c=TYC[MV[id][1]]||'#aaa', l=ppLeft(m,id), x=ppMax(m,id); return `<button class="tv-mv ${mo===id?'on':''}" style="--tc:${c}" data-tvmv="${id}"><i>${MV[id][1]}</i><b>${MV[id][0]}</b><small class="${isDgMv(id)?'':l===0?'z':l<x?'lo':''}">${isDgMv(id)?'PP ∞':`PP ${l}/${x}`}</small></button>`; }).join('')}</div>
        ${mo!=null?`<div class="tv-mvd" style="--tc:${TYC[MV[mo][1]]||'#aaa'}"><div><b>${MV[mo][0]}</b> ${chip(MV[mo][1])} <span class="muted">${catName(mo)}</span></div><div class="tv-mvn"><span>威力 <b>${MV[mo][2]||'—'}</b></span><span>命中 <b>${MV[mo][3]||'—'}</b></span><span>PP <b>${isDgMv(mo)?'∞':`${ppLeft(m,mo)} / ${ppMax(m,mo)}`}</b></span></div>${MVDESC[mo]?`<div class="tv-mvx">${MVDESC[mo]}</div>`:''}</div>`:''}</section></div>`;
    return stage+info; };
  const tcost=teamCost(), tfull=S.tn>=TEAM_MAX;
  const picker=`<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:10px;gap:8px;flex-wrap:wrap"><h2 style="margin:0">我的队伍 <span class="tchip">已创建队伍 ${S.tn} / ${TEAM_MAX}</span></h2><button class="btn" id="tbuy" ${tfull?'disabled':''} title="每扩充一次，价格涨 500 金币">${tfull?'已达上限':`＋ 扩充 1 个队伍位 · ${tcost} 金币`}</button></div><div class="tpick">${S.teams.map((t,i)=>`<button type="button" class="tpb ${i===S.ti?'on':''}" data-ti="${i}" aria-pressed="${i===S.ti}"><b><i class="tpi ${i===S.ti?'on':''}"></i>${t.n}</b><small>${i===S.ti?S.team.length:t.u.length}/6${i===S.ti?' · 使用中':''}</small></button>`).join('')}</div></div>`;
  const tms=S.team.map(mon).filter(Boolean), tty={}; tms.forEach(m=>{ tys(m).forEach(t=>tty[t]=1); });
  const tavg=tms.length?Math.round(tms.reduce((a,m)=>a+m.lv,0)/tms.length):0, tbusy=tms.filter(m=>isBusy(m)).length;
  const others=S.teams.map((t,i)=>[t,i]).filter(([,i])=>i!==S.ti), TA=window.__tvAct||{};
  const bar=`<div class="card tmbar"><div class="tbn"><b class="tbname">${S.teams[S.ti].n}</b><button class="tbtn tedit" id="tren" title="改队伍名字" aria-label="改名字">✎</button></div><span class="tchip g">当前队伍成员 ${S.team.length}/6</span><span class="tchip">平均 Lv${tavg}</span><span class="tchip">最高 Lv${tms.length?Math.max(...tms.map(m=>m.lv)):0}</span>${tbusy?`<span class="tchip warn">${tbusy} 只派遣中，不能出战</span>`:''}<span class="tsep"></span><span class="tbd">队伍属性：</span><span class="tys">${Object.keys(tty).map(t=>chip(t)).join('')||'<span class="muted">—</span>'}</span>
    <div class="tvtools"><button class="btn alt" data-tvana="1">📊 队伍属性分析</button><button class="btn alt" data-tvcp="1" ${!S.team.length||!others.length?'disabled':''}>复制到其他队伍</button><button class="btn alt" data-tvclr="1" ${!S.team.length?'disabled':''}>${TA.clr?'确定清空？':'清空队伍'}</button></div>
    ${TA.cp?`<div class="tvcopy"><b>把「${S.teams[S.ti].n}」的 ${S.team.length} 只复制到：</b>${others.map(([t,i])=>`<button class="btn ${TA.cpAsk===i?'':'alt'}" data-tvcpto="${i}">${t.n}${TA.cpAsk===i?`（会换掉里面的 ${t.u.length} 只，再点一次确定）`:t.u.length?`（现在 ${t.u.length} 只）`:'（空）'}</button>`).join('')}<button class="btn alt" data-tvcpx="1">取消</button></div>`:''}
    ${window.__tvUndo?`<div class="tvundo">${window.__tvUndo.msg}<button class="btn alt" data-tvundo="1">撤销</button><button class="btn alt" data-tvundox="1" aria-label="收起">✕</button></div>`:''}</div>`;
  const fresh=window.__tvTi!==S.ti; window.__tvTi=S.ti;
    $('#main').innerHTML=`<section class="panel">${picker}${bar}${pcHint()}<div class="tv ${fresh?'tvin':''}"><div class="card tv-list">${[0,1,2,3,4,5].map(row).join('')}</div>${mon(S.team[tview])?view(mon(S.team[tview])):'<div class="card tv-none muted">队伍是空的，点左边的「加入队伍」。</div>'}</div><div class="muted thint">对战、探索、道馆用的是「使用中」的队伍 · 最多 6 只，第一只（👑）首发，经验由出过场的宝可梦平分 · 点左边的宝可梦看它的资料 · 拖动换位（空位也可以），拖到上面的队伍按钮上就加进那个队伍；手机上点 ⇄ 再点目标位置</div></section>`;
  tvFxStart();
  document.querySelectorAll('[data-tview]').forEach(el=>{ const go=e=>{ if(tsel!==null||e.target.closest('button')) return; tview=+el.dataset.tview; render(); }; el.addEventListener('click',go); el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(e); } }); });
  const tr=$('#tren'); if(tr) tr.onclick=()=>{ const nm=document.querySelector('.tbname'); const old=S.teams[S.ti].n; nm.innerHTML=`<input id="tbin" maxlength="12" value="${old.replace(/"/g,'&quot;')}" style="font:inherit;font-weight:700;width:9em;padding:2px 6px;border:1px solid var(--line);border-radius:6px">`; const inp=$('#tbin'); inp.focus(); inp.select(); let done=false; const fin=ok=>{ if(done) return; done=true; const v=(inp.value||'').trim().slice(0,12); if(ok&&v&&v!==old){ S.teams[S.ti].n=v; save(); } render(); }; inp.onkeydown=e=>{ if(e.key==='Enter') fin(true); else if(e.key==='Escape') fin(false); }; inp.onblur=()=>fin(true); };
  document.querySelectorAll('[data-tsel]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const i=+b.dataset.tsel; tsel=tsel===i?null:i; render(); });
  document.querySelectorAll('.tslot').forEach(el=>{ const i=+el.dataset.slot;
    el.addEventListener('click',e=>{ if(tsel===null||e.target.closest('[data-tsel]')) return; e.stopPropagation(); e.preventDefault(); moveSlot(tsel,i); },true);
    el.addEventListener('dragstart',e=>{ e.dataTransfer.setData('text/plain',String(i)); e.dataTransfer.effectAllowed='move'; el.classList.add('dragging'); });
    el.addEventListener('dragend',()=>{ el.classList.remove('dragging'); document.querySelectorAll('.dragover').forEach(x=>x.classList.remove('dragover')); });
    el.addEventListener('dragover',e=>{ e.preventDefault(); el.classList.add('dragover'); });
    el.addEventListener('dragleave',()=>el.classList.remove('dragover'));
    el.addEventListener('drop',e=>{ e.preventDefault(); el.classList.remove('dragover'); const a=+e.dataTransfer.getData('text/plain'); if(!isNaN(a)) moveSlot(a,i); }); });
  /* 队伍一行：手机直接左右滑；电脑用鼠标按住左右拖（拖过就不算点了）。重画后停在原来的位置，第一次打开时把正在用的队伍转到看得到的地方 */
  { const tp=document.querySelector('.tpick'); if(tp){ if(window.__tpX!=null) tp.scrollLeft=window.__tpX; else { const on=tp.querySelector('.tpb.on'); if(on) tp.scrollLeft=Math.max(0,on.offsetLeft-tp.offsetLeft-tp.clientWidth/2+on.offsetWidth/2); }
    tp.addEventListener('scroll',()=>{ window.__tpX=tp.scrollLeft; },{passive:true});
    tp.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse'||e.button!==0) return; TPD={tp,x0:e.clientX,sl0:tp.scrollLeft,moved:false}; });
    tp.addEventListener('click',e=>{ if(TPD&&TPD.moved&&TPD.tp===tp){ e.preventDefault(); e.stopPropagation(); TPD=null; } },true); } }
  document.querySelectorAll('.tpb').forEach(el=>{ const ti=+el.dataset.ti;
    el.addEventListener('dragover',e=>{ if(ti===S.ti) return; e.preventDefault(); el.classList.add('dragover'); });
    el.addEventListener('dragleave',()=>el.classList.remove('dragover'));
    el.addEventListener('drop',e=>{ e.preventDefault(); el.classList.remove('dragover'); const a=+e.dataTransfer.getData('text/plain'); if(!isNaN(a)) copyToTeam(a,ti); }); });
  document.querySelectorAll('[data-ti]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.ti; if(i===S.ti) return; tsel=null; window.__tvAct=null; fixTeam(); S.ti=i; S.team=S.teams[i].u; fixTeam(); save(); render(); });
  const tb=$('#tbuy'); if(tb) tb.onclick=()=>{ if(S.tn>=TEAM_MAX) return; const c=teamCost(); if(!pay(c)) return; S.tn++; ensureTeams(); toast(`队伍位 +1，现在有 ${S.tn} 个队伍`); save(); render(); };
  document.querySelectorAll('[data-padd]').forEach(b=>b.onclick=()=>{ if(S.team.length>=6) return toast('队伍已满 6 只'); monPop(S.mons.filter(m=>!S.team.includes(m.uid)).sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)||b.lv-a.lv),`选择要加入队伍的宝可梦（还能加 ${6-S.team.length} 只，可以一次选多只）`,us=>{ const n0=S.team.length; [].concat(us).forEach(u=>{ if(S.team.length<6&&!S.team.includes(u)) S.team.push(u); }); fixTeam(); save(); refresh(); if(S.team.length>n0) toast(`加入队伍 ${S.team.length-n0} 只`); },null,{multi:6-S.team.length}); });   /* 一次选多只加入队伍（Kris 2026-11-25） */
  /* 右边：说明、详细能力、招式详情（只是展开 / 收起，不存档） */
  const O=()=>window.__tvOpen=window.__tvOpen||{};
  document.querySelectorAll('[data-tvq]').forEach(b=>b.onclick=()=>{ const o=O(), k=b.dataset.tvq; o.q=o.q===k?null:k; render(); });
  document.querySelectorAll('[data-tvdet]').forEach(b=>b.onclick=()=>{ const o=O(); o.st=!o.st; render(); });
  document.querySelectorAll('[data-tvmv]').forEach(b=>b.onclick=()=>{ const o=O(), id=+b.dataset.tvmv; o.mv=o.mv===id?null:id; render(); });
  document.querySelectorAll('[data-tvpoke]').forEach(im=>im.onclick=()=>{ im.classList.remove('hop','in'); void im.offsetWidth; im.classList.add('hop'); try{ if(window.cry) cry(+im.dataset.tvpoke); }catch(e){} });
  /* 队伍工具：属性分析、复制到其他队伍、清空（可以撤销） */
  const A=()=>window.__tvAct=window.__tvAct||{};
  document.querySelectorAll('[data-tvana]').forEach(b=>b.onclick=()=>showRes({title:'📊 队伍属性分析 · '+S.teams[S.ti].n,sub:'只按属性计算（不算特性、太晶化）',body:tvAnalysis(S.team.map(mon).filter(Boolean)),actions:[]}));   /* 弹窗显示（Kris 2026-12-28） */
  document.querySelectorAll('[data-tvcp]').forEach(b=>b.onclick=()=>{ const a=A(); a.cp=!a.cp; a.cpAsk=null; a.clr=0; render(); });
  document.querySelectorAll('[data-tvcpx]').forEach(b=>b.onclick=()=>{ window.__tvAct=null; render(); });
  document.querySelectorAll('[data-tvcpto]').forEach(b=>b.onclick=()=>{ const a=A(), ti=+b.dataset.tvcpto, T=S.teams[ti]; if(!T) return; if(T.u.length&&a.cpAsk!==ti){ a.cpAsk=ti; return render(); }
    window.__tvUndo={msg:`已把「${S.teams[S.ti].n}」复制到「${T.n}」`,ti,u:T.u.slice()}; T.u.splice(0,T.u.length,...S.team); window.__tvAct=null; save(); toast(`已复制到「${T.n}」`); render(); });
  document.querySelectorAll('[data-tvclr]').forEach(b=>b.onclick=()=>{ const a=A(); if(!a.clr){ a.clr=1; a.cp=0; return render(); } window.__tvAct=null; const old=S.team.slice(); window.__tvUndo={msg:`已清空「${S.teams[S.ti].n}」`,ti:S.ti,u:old}; S.team.splice(0); tsel=null; tview=0; fixTeam(); save(); if(S.team.length) toast('使用中的队伍 1 至少要留 1 只宝可梦'); render(); });
  document.querySelectorAll('[data-tvundo]').forEach(b=>b.onclick=()=>{ const u=window.__tvUndo; window.__tvUndo=null; if(!u||!S.teams[u.ti]) return render(); const T=S.teams[u.ti]; T.u.splice(0,T.u.length,...u.u.filter(x=>mon(x))); if(u.ti===S.ti) S.team=T.u; fixTeam(); save(); toast('已撤销'); render(); });
  document.querySelectorAll('[data-tvundox]').forEach(b=>b.onclick=()=>{ window.__tvUndo=null; render(); });
}
try{ localStorage.removeItem(KEY+'-tvana'); }catch(e){}   /* 以前记「展开 / 收起」用的，改成弹窗后不需要 */
/* 队伍属性分析：每种属性的招式打过来，队里几只会被克（弱点）、几只抵抗、几只免疫；还有队伍招式能克制哪些属性。只按属性算，不算特性、太晶化 */
const tvMul=(a,ds)=>ds.reduce((x,d)=>x*((CHART[a]||{})[d]??1),1);

});
