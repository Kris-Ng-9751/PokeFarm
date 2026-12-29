/* 我的宝可梦牧场 · 数码宝贝页面（GitHub 版没有资料，不会显示）
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('35-digimon#1',function(){
function dgList(){ const q=DGF.q.trim().toLowerCase(); return DIGI.filter(e=>(DGF.g==='0'||String(e.g)===DGF.g)&&(!DGF.st||e.st===DGF.st)&&(!DGF.at||e.at===DGF.at)&&(!DGF.c||DG_CAT[DGF.c].ids.has(e.id))&&(!q||e.zh.includes(q)||e.en.toLowerCase().includes(q)||String(e.n)===q.replace(/^0+/,''))); }
/* 数码宝贝页分三页（Kris 2026-11-21）：图鉴、对战（测试）、世界 Boss（测试） */
function rDigi(){ DGF.tab=DGF.tab||'dex'; if(DGF.tab==='bt') return dgBattlePage(); if(DGF.tab==='boss') return dgBossPage(); if(DGF.tab==='tm') return dgTamerPage(); return dgDex(); }
const dgTabs=()=>`<div class="row dgtabs" role="tablist" aria-label="数码宝贝">${[['dex','图鉴'],['bt','对战'],['tm','驯兽师'],['boss','世界Boss']].map(([k,t])=>`<button class="btn fchip ${DGF.tab===k?'on':'alt'}" data-dgt="${k}" role="tab" aria-selected="${DGF.tab===k}">${t}${k!=='dex'?' <small>测试</small>':''}</button>`).join('')}</div>`;
const dgTabBind=()=>document.querySelectorAll('[data-dgt]').forEach(b=>b.onclick=()=>{ DGF.tab=b.dataset.dgt; rDigi(); });
function dgDex(){ const gens=Object.keys(DG_GEN).map(Number).filter(g=>DIGI.some(e=>e.g===g)), ats=[...new Set(DIGI.map(e=>e.at).filter(Boolean))];
  const sel=(id,lab,opts,v)=>`<select id="${id}" aria-label="${lab}">${opts.map(([k,t])=>`<option value="${k}" ${v===k?'selected':''}>${t}</option>`).join('')}</select>`;
  $('#main').innerHTML=`<section class="panel">${dgTabs()}<div class="card dgh"><h2 style="margin:0 0 4px">数码宝贝 · 图鉴 <span class="tag">开发中</span></h2>
    <div class="muted">已收录 ${gens.map(g=>`${DG_GEN[g][1]}${DG_GEN[g][0]} ${DIGI.filter(e=>e.g===g).length} 只`).join('、')}，共 ${DIGI.length} 只。点一只看资料和进化路线。</div>
    <div class="dgf">${sel('dgg','世代',[['0','全部世代'],...gens.map(g=>[String(g),DG_GEN[g][0]+DG_GEN[g][1]])],DGF.g)}${sel('dgs','阶段',[['','全部阶段'],...DG_ST.filter(s=>DIGI.some(e=>e.st===s)).map(s=>[s,s])],DGF.st)}${sel('dga','属性',[['','全部属性'],...ats.map(a=>[a,a])],DGF.at)}${sel('dgc2','分类',[['','全部分类'],...Object.keys(DG_CAT).map(k=>[k,DG_CAT[k].n])],DGF.c)}<input id="dgq" placeholder="搜索名字 / 编号" value="${DGF.q.replace(/"/g,'&quot;')}" aria-label="搜索"><span class="muted" id="dgc"></span></div></div>
    <div class="card"><div class="pulls dgg" id="dggrid"></div></div></section>`;
  dgGrid(); dgTabBind();
  $('#dgg').onchange=e=>{ DGF.g=e.target.value; dgGrid(); }; $('#dgs').onchange=e=>{ DGF.st=e.target.value; dgGrid(); }; $('#dga').onchange=e=>{ DGF.at=e.target.value; dgGrid(); }; $('#dgc2').onchange=e=>{ DGF.c=e.target.value; dgGrid(); };
  $('#dgq').oninput=e=>{ if(e.isComposing) return; DGF.q=e.target.value; dgGrid(); };
  $('#dggrid').onclick=e=>{ const c=e.target.closest('[data-dg]'); if(c) dgDetail(c.dataset.dg); };
  $('#dggrid').onkeydown=e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.dataset.dg){ e.preventDefault(); dgDetail(e.target.dataset.dg); } }; }
function dgGrid(){ const L=dgList();
  $('#dggrid').innerHTML=L.map(e=>`<div class="pull dc dgcard" data-dg="${e.id}" role="button" tabindex="0" aria-label="${e.zh}"><div class="dgp">${dgImg(e)}</div><div class="nm"><b>${e.zh}</b></div><div class="muted">No.${String(e.n).padStart(3,'0')}</div><div class="tg">${dgTierTag(e)?`<span class="tag" style="color:#9a6b00">${dgTierTag(e)}</span>`:e.st?`<span class="tag">${e.st}</span>`:''}${e.at?`<span class="tag dga-${e.at}">${e.at}</span>`:''}</div></div>`).join('')||'<div class="muted">没有符合条件的数码宝贝</div>';
  $('#dgc').textContent=`显示 ${L.length}/${DIGI.length} 只`; }
/* 详情做成和宝可梦图鉴一样（Kris 2026-11-21）：上面 ◀ ▶ / 图鉴详情 / 关闭；左边大图（底色按属性），中间编号、名字、阶段 / 属性、种族、进化路线，右边图鉴介绍；下面两块：必杀技（标上对应的属性，颜色和宝可梦招式一样）、进化 */
const DG_AC={'疫苗种':['#5aa7e6','#2f6fb0'],'数据种':['#7cc46a','#3f8a3a'],'病毒种':['#b07acc','#6b3d8f'],'自由种':['#e6c15a','#b0862f'],'可变':['#f08a5d','#b8512a'],'不明':['#9aa0a6','#5f666d']};
function dgDetail(id){ const L=dgList(), e=DIGI.find(x=>x.id===id); if(!e) return; const i=L.findIndex(x=>x.id===id), by=k=>DIGI.find(x=>x.id===k);
  const [c1,c2]=DG_AC[e.at]||['#c9c3a8','#8f8a72'], no=String(e.n).padStart(3,'0');
  const node=(x,cur,tag)=>`<div class="pd-en ${cur?'cur':''}" data-dgo="${x.id}" role="button" tabindex="0" style="cursor:pointer" title="${x.zh}${tag&&DG_TAG[tag]?'（'+DG_TAG[tag]+'）':''}">${dgImg(x,36)}<b>${x.zh}</b></div>`;
  const col=a=>a.map(([k,t])=>by(k)?node(by(k),false,t):'').join('');
  const chain=(e.f.length||e.t.length)?`<div class="pd-chain dgchain"><div class="pd-ev">${e.f.length?`<div class="pd-ek ${e.f.length>3?'many':''}">${col(e.f)}</div><span class="pd-ar">›</span>`:''}${node(e,true)}${e.t.length?`<span class="pd-ar">›</span><div class="pd-ek ${e.t.length>3?'many':''}">${col(e.t)}</div>`:''}</div></div>`:'<div class="pd-chain"><span class="muted">没有进化</span></div>';
  const tyChip=(t,c)=>t?`<span class="pd-ty big" style="--c:${c}"><i>${t}</i></span>`:'';
  const mv=e.mv&&e.mv.length?`<div class="dx-ls">${e.mv.map(([n,d,t,t2],k)=>`<div class="dx-lr dgmvr" style="grid-template-columns:28px 56px max-content minmax(0,1fr)"><b>${k+1}</b><span style="display:flex;flex-direction:column;gap:2px"><span class="ty" style="background:${TYC[t]||'#aaa'}">${t||'—'}</span>${t2?`<span class="ty" style="background:${TYC[t2]||'#aaa'}">${t2}</span>`:''}</span><span style="white-space:nowrap">${n}<small class="muted" style="display:block">${dgMvPow(e,[n],k)?'威力 '+dgMvPow(e,[n],k)+' · '+(dgSpcM([n,d,t])?'特殊':'物理'):'变化 · 挡下这回合所有攻击'}</small></span><small class="muted" style="white-space:normal;text-align:right">${d}</small></div>`).join('')}</div>`:'<div class="muted">官方图鉴没有收录必杀技</div>';
  const B=dgBase6(e), T=dgTier(e), stSec=`<div class="md-stats" aria-label="能力值">${B.b.map((v,i)=>`<div class="md-st"><span>${B6N[i]}</span><i><b style="width:${Math.min(100,Math.round(v/180*100))}%;background:${b6col(v)}"></b></i><em>${v}</em></div>`).join('')}</div>
    <div class="muted dgstn">能力总值 <b>${B.b.reduce((a,x)=>a+x,0)}</b>（${DG_FIXST[e.id]?'指定数值':T?(e.st==='混合体'?'混合体，按'+T.n:T.n)+(dgUp(e)?' + X抗体加成':'')+(DG_PLUS[e.id]?' + 特别加成':''):e.st==='混合体'?'混合体，按'+dgStg(e):e.st+'的标准'}）<br>分配：${B.phys?'必杀技以物理为主，攻击最高':'必杀技以特殊为主，特攻最高'}${e.at==='疫苗种'?'；疫苗种，防御高一点':e.at==='病毒种'?'；病毒种，攻击和特攻高一点':e.at==='数据种'?'；数据种，特防高一点':''}</div>`;
  const evl=(t,a)=>`<div class="dgevl"><b>${t}</b>${a.length?a.map(([k,tg])=>{ const x=by(k); return x?`<button type="button" class="dgev" data-dgo="${k}">${dgImg(x,38)}<span>${x.zh}<small>${x.st}${tg&&DG_TAG[tg]?' · '+DG_TAG[tg]:''}</small></span></button>`:''; }).join(''):'<span class="muted">—</span>'}</div>`;
  $('#battle').innerHTML=`<div class="md-head">
    <div class="md-nav"><button class="btn alt" data-dgn="-1" aria-label="上一只" ${i>0?'':'disabled'}>◀</button><button class="btn alt" data-dgn="1" aria-label="下一只" ${i>=0&&i<L.length-1?'':'disabled'}>▶</button>${i>=0?`<span class="muted">${i+1}/${L.length}</span>`:''}</div>
    <div class="muted" style="text-align:center">图鉴详情</div>
    <div class="md-hact"><button class="btn alt" data-dgx="1">关闭</button></div>
  </div>
  <div class="md-body">
   <div class="pd-top">
    <div class="pd-lcol"><div class="pd-art dgart" style="--c1:${c1};--c2:${c2}">${dgImg(e,176)}<span class="pd-cnt">${e.st||'阶段不明'}</span></div></div>
    <div class="pd-mid">
      <div class="pd-id">No.${no} · ${e.en}</div>
      <h2 class="pd-name">${e.zh}</h2>
      <div class="row" style="gap:6px;flex-wrap:wrap">${tyChip(e.st,'#c8963e')}${dgTierTag(e)?tyChip(dgTierTag(e),'#9a6b00'):''}${tyChip(e.at,c1)}</div>
      <div class="muted" style="margin-top:6px">种族：${e.ty||'—'}</div>
      <div class="muted" style="margin-top:10px">进化路线</div>${chain}
    </div>
    <div class="pd-right">
      <div class="pd-colh">图鉴介绍</div><div class="dgds">${e.ds||'<span class="muted">暂无介绍</span>'}</div>
    </div>
   </div>
   <div class="pd-panels">
    <section class="pd-p" style="--c1:${c1};--c2:${c2}"><header>能力值</header><div class="pd-pb">${stSec}</div></section>
    <section class="pd-p" style="--c1:${c1};--c2:${c2}"><header>必杀技</header><div class="pd-pb">${mv}</div></section>
    <section class="pd-p" style="--c1:${c1};--c2:${c2}"><header>进化</header><div class="pd-pb">${evl('由谁进化来',e.f)}${evl('可以进化成',e.t)}</div></section>
   </div>
  </div>`;
  const bt=$('#battle'); bt.querySelectorAll('[data-dgo]').forEach(b=>{ b.onclick=()=>dgDetail(b.dataset.dgo); b.onkeydown=ev=>{ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); dgDetail(b.dataset.dgo); } }; });
  bt.querySelectorAll('[data-dgn]').forEach(b=>b.onclick=()=>{ const x=L[i+ +b.dataset.dgn]; if(x) dgDetail(x.id); });
  bt.querySelector('[data-dgx]').onclick=dgClose;
  $('#modal').hidden=false; bt.scrollTop=0; }
function dgClose(){ $('#modal').hidden=true; $('#battle').innerHTML=''; }
/* ---------- 数码宝贝对战 / 世界 Boss（测试，Kris 2026-11-21）----------
   做法：开打前把要用到的数码宝贝临时登记成对战系统认得的「宝可梦」（编号 30000+图鉴号），必杀技登记成招式（编号 31000 起），
   对战结束、对战框关掉后全部删掉，所以不会混进野外、道馆、抽卡、图鉴这些宝可梦的地方。
   · 属性：用它必杀技的属性（最多两个）
   · 种族值：按阶段给总数（幼年期Ⅰ 200 … 完全体 500；究极体按分级 680～750，见 DG_TIERS），必杀技多数是光线 / 炮的偏特攻，拳 / 爪的偏攻击；疫苗种防御高一点、病毒种攻击高一点、数据种特防高一点
   · 必杀技：威力按阶段（幼年期 40、成长期 60、成熟期 / 装甲体 80、完全体 95、究极体 110；究极体里种族是圣xx型 / 古代xx型 / 魔王型 / 魔神型 / 神兽型 / 神人型的固定 200；奇美拉兽固定 150），命中 100；特效借同属性的宝可梦招式
   · 我方用宝可梦队伍时，用的是队伍的复制品：HP、PP、经验、异常状态都不会影响真的宝可梦
   · 不给经验、奖励，不算战绩，输了也不会「眼前一黑」扣钱 */

/* ---------- 数码宝贝必杀技特效（Kris 2026-11-28）：按招式类型做模板（光束、能量弹、火焰、泡泡、斩击、拳、导弹、雷、冷气、旋风、海浪、黑暗、圣光、音波、鞭、箭、爆炸、投掷、群袭、冲撞），
   每招按名字和说明挑模板，按属性配色（圣 / 天堂 / 金光用金色，黑暗用暗紫，蓝色火焰用蓝色）；有名的必杀技（盖亚之力、加鲁鲁炮、天堂之拳、七重天堂）单独调过。
   第 1 部（数码宝贝大冒险）、第 2 部（02）、第 3 部（驯兽师）、第 4 部（无限地带）和其他（皇家骑士等）全部数码宝贝都做好了。
   蓄力（Kris 2026-11-28）：全部必杀技（物理也算）出招前都先放宝可梦的聚光蓄力，颜色跟招式配色；模板里自己在嘴前聚光球的那段剪掉（DG_SKIP），盖亚之力、七重天堂这种头顶聚球的招牌动作保留 ---------- */
const DGPAL={火:['#7a1e05','#ff6a1a','#ffc23a','#fff6c8'],水:['#0c3a7a','#2f8cff','#8fd0ff','#eaf8ff'],草:['#1f5a14','#4cb83a','#a8e86a','#f0ffd0'],电:['#6a5200','#ffd21a','#fff27a','#ffffff'],
  冰:['#2a5a8a','#7fd8ff','#c8f4ff','#ffffff'],格斗:['#5a1a0a','#d8572a','#ffb04a','#fff0d0'],毒:['#3a1355','#7b2fb0','#c27ae8','#f0d0ff'],飞行:['#2a5a9a','#9fd2ff','#eaf6ff','#ffffff'],
  超能力:['#6a0f45','#ff4fa3','#ffb0d8','#ffffff'],虫:['#3a5a0a','#9ac21a','#d8ef6a','#ffffff'],幽灵:['#1e0f3a','#5a3aa0','#a68ae0','#efe6ff'],恶:['#120a18','#3a2450','#8a5ab8','#d8c0ff'],
  钢:['#3a4450','#9aa8b8','#dbe4ee','#ffffff'],妖精:['#7a2a58','#ff8fc8','#ffd0ea','#ffffff'],一般:['#5d6178','#c8cce0','#eef0fa','#ffffff'],龙:['#2a1470','#6a4aff','#b0a0ff','#ffffff'],
  地面:['#5a3a14','#c08a3a','#e8c87a','#fff4d8'],岩石:['#4a3a20','#a08850','#d8c890','#fff8e0'],
  圣:['#7a5a10','#ffd84a','#fff2a8','#ffffff'],蓝电:['#0a1a6a','#2a5aff','#8ac8ff','#ffffff'],黑紫:['#0a0410','#3a1458','#8a3ac8','#e0b0ff'],红:['#5a0a0a','#e02020','#ff8a6a','#fff0e0'],暗:['#0a0612','#40205a','#9a5ad0','#e8d0ff'],蓝焰:['#0a2a7a','#3a7aff','#9ad0ff','#ffffff']};
/* 指定数码宝贝的招式全部用某种配色（Kris 2026-11-28：奥米加兽兹瓦特、兹瓦特战损、Alter-B 用黑紫色），背景染色也跟着用恶系的暗色 */
const DG_PAL_MON={omegamon_zwart:'黑紫',omegamonzwart_d:'黑紫','omegamon_alter-b':'黑紫'}, DG_TINT_PAL={黑紫:'恶'};
const dgPal=(m,e)=>{ if(e&&DG_PAL_MON[e.id]) return DGPAL[DG_PAL_MON[e.id]]; if(typeof dgSp!=='undefined'&&dgSp(m)&&DGPAL[dgSp(m).opt.pal]) return DGPAL[dgSp(m).opt.pal]; const n=m[0], d=m[1]||'', t=m[2]||'一般';
  if(/圣|天堂|天国|天诛|金光|金黄|金色|黄金|星光|天使|正义光/.test(n+d)&&!/黑暗|堕落/.test(n+d)) return DGPAL.圣;
  if(/黑暗|暗黑|负面/.test(n+d)) return DGPAL.暗;
  if(/蓝色火焰|蓝焰/.test(d)) return DGPAL.蓝焰;
  if(/红色.{0,4}(光线|光|气体)/.test(d)) return DGPAL.红;
  return DGPAL[t]||DGPAL.一般; };
/* 招式 → 模板：先看名字，再看说明；个别招式直接指定 */
const DGFX_NAME={'盖亚之力':'gaia','盖亚之力ZERO':'gaia0','黑暗盖亚之力':'gaia','哈迪斯之力':'gaiax','三叉戟盖亚':'beam','加鲁鲁炮':'garuru','雅琉琉炮':'beam','天堂之拳':'hfist','七重天堂':'seven',
  '勇气龙卷风':'drill','后爆发':'rush','胜利冲击':'slash','香蕉滑行':'rush','巨角破坏炮':'rush','劲力三叉爪':'slash','王牌飞剑':'slash','全部删除':'slash','妙尔尼尔':'rush','弹丸重锤':'boom',
  '重锤火花':'bolt','不给糖就捣蛋':'drop','地狱之手':'dark','黑暗之灵':'darkorb','爪骨':'beam','慈悲交错冷库':'missile','加鲁鲁战斧':'missile','千兆破坏炮':'missile','湮没猎鸟':'missile',
  '牙咬':'bite','猫眼':'sound','陨石巨翼':'swarm','鱼叉火神炮':'missile','空气炮':'wind','羽翼耳光':'rush','天国之门':'holy','星光爆破':'holy','神圣烈焰':'holy','天堂魔力':'holy','圣约':'boom','究极波浪炮':'beam',
  /* 第 2 代《02》（Kris 2026-11-28） */
  '竞技疾驰':'rush','流星':'meteor','罗塞塔石碑':'slab','百万吨重压':'slam','巨尾重锤':'rush','滚石':'drill','大爆裂':'quake','黄金冲击':'drill','潜艇攻击':'drill','氧气自导':'missile',
  '闪金太阳风暴':'sunstorm','钉刺':'rush','百万死亡':'blackhole','千兆死亡':'beam','喙啄':'rush','滑翔号角':'rush','风暴之翼':'wind','爆风激光':'ringbeam','马赫冲击波':'sound','音速二重击':'rush',
  '和御魂':'orb','松球':'lob','粘粘网':'web','绢丝线':'arrow','业火地狱':'flame','灼热毒蛇':'beam','灾祸巨炮':'darkorb','蛇型绷带':'whip','飞羽斩':'slash','红叶落':'slash','草薙':'slash',
  /* 第 3 代《驯兽师》（Kris 2026-11-28） */
  '火焰弹':'orb','皇家枪击':'lance','胜利枪击':'lance','极乐净土':'beam','君往何处':'blackhole','地狱咆哮':'sound','双重台风':'wind','巨人导弹':'bigmissile','爆裂射击':'missile',
  '杀生石':'gas','酒气':'gas','死亡黑云':'gas','雾幻':'gas','狐叶楔':'swarm','鬼火球':'seven','饭纲':'swarm','召唤':'orb','双重冲击':'missile','混沌爆发':'beam','毁灭榴弹':'missile',
  '困惑':'quake','黑':'arrow','倒逆':'sound','野猪攻击':'drill','刺穿':'meteor','食犬者':'quake','金刚':'sound','太极':'yinyang','恐龙爆风':'flame','火焰爆风':'flame','穿孔毒针':'bite',
  '碰撞交响乐':'sound','蒸汽炸弹':'missile','车轮粉碎机':'drill','石敢当':'slab','太阳矢':'meteor','长牙强袭':'rush','冻原吐息':'blizzard','刺针暴风':'missile','障碍':'quake',
  /* 第 4 代《无限地带》（Kris 2026-11-28） */
  '烈焰风暴':'flame','梵天炎爆':'gaia','梵天热弹':'orb','九头龙阵':'flame','速度之星':'rush','破坏机关枪':'missile','星光超速度':'rush','旋风腿':'rush','蔷薇暴风':'rush','吉尔伽美什剪切':'slash','疼痛之风':'wind','终极湍流':'wind','聚光暴风':'bolt','轰雷激光':'beam','冰柱飞袭':'arrow','雪球炮轰':'missile','雪崩步':'slash','冰河鱼雷':'missile','蓝色夏威夷死亡':'rush','草莓死亡':'rush','永恒睡眠':'missile','最终流星':'beam','黑色轰雷':'orb','黑色领主':'dark','黑定理':'blackhole','红十字架':'beam','蛇眼摧毁':'rush','箱中千斤顶':'quake','大地震':'quake','飓风轰炸':'drill','机关枪之舞':'rush','封锁之种':'missile','树叶旋风':'swarm','万千荆棘':'whip','豪雨流柱':'holy','嫉妒酸雨':'meteor','黑色追逐':'lob','泰坦冲击':'drill','慷慨之镜':'sound','抵消反射镜':'sound','隆隆混合数(1-10)':'orb','幽灵黄昏':'dark','征服':'slash','区域绝迹':'blackhole','暗黑领主':'dark','盖亚龙卷风':'wind','奥米加爆发':'flame','观飓者':'wind','彩虹交响曲':'beam','太拉冲击波':'bolt','巨型除雪机':'rush','黑暗冲击波':'beam','死蚀':'dark','原子轰炸':'rush','超新星':'boom','厄帕俄斯机关':'missile','奇袭大炮':'bigmissile','巨大漩涡':'wind','结晶狂涛':'wave','拉普拉斯之魔':'blackhole','古神之印':'holy','伊甸标枪':'lance','神球水晶':'orb','恶魔水晶':'dark','闪电长矛':'lance','天堂审判':'bolt','宏伟十字架':'cross10','失乐园':'rush','生或死':'yinyang','神之赎罪':'beam','龙之怒吼':'orb','飞龙之息':'beam','飞龙阵风':'rush','急迫恐惧':'rush','胭红贵族':'swarm','究极战突剑大蔷薇':'lance','猛冲刺逃跑':'rush','冲刺逃跑':'rush','装睡':'sound','冷酷突进':'rush','急刹车火花':'boom','雷击手':'rush','炎击面':'rush','插头炸弹':'missile','椒香洋葱':'lob','美味馅饼':'lob','毒蘑菇炸弹':'missile','篝火':'orb','雷云':'bolt','深红诅咒':'gas','愤怒之石':'orb','过敏喷雾':'gas','热情之舞·砂槌版':'sound','流星暴雨':'meteor','领悟':'sound','冲击羽':'swarm','恶魔震动':'quake','疯狂音波':'sound','强袭捕鱼':'lance','嘴钳切割':'bite','哥布林强袭':'orb','炼狱之门':'blackhole','地狱业焰':'flame','结晶云':'blizzard','高温热波':'flame','X激光':'xlaser',
  /* 其他（皇家骑士等，Kris 2026-11-28） */
  '圣剑格雷达尔法':'beam','终结华尔兹':'wind','神之庇佑':'holy','摩天楼':'spikes','阿瓦隆之门':'lance','龙帝辉光':'holy','龙激冲':'meteor','雷剑布莱拉格克':'meteor','亿万刺击':'fist','地神！神鸣！神驰！亲父！':'bolt','掀饭桌':'quake','闪光V热线':'beam'};
const DGFX_RULE=[[/泡/,'bubble'],[/拳/,'fist'],[/箭|矢/,'arrow'],[/鞭|藤蔓|荆棘/,'whip'],[/剑|刀|斩|刃|爪|镰|剪|切断/,'slash'],[/咬|牙/,'bite'],
  [/导弹|加特林|飞弹|炸弹|弹丸|风暴|火神炮/,'missile'],[/雷|电击|闪电/,'bolt'],[/冷冻气|暴风雪|冰狱|冷气/,'blizzard'],[/龙卷|飓风|旋风|风$/,'wind'],
  [/海啸|潮汐|波浪|浪/,'wave'],[/蝙蝠|鱼群|羽毛|爱心/,'swarm'],[/爆炸|爆破/,'boom'],[/投掷|大便/,'lob'],
  [/炮|激光|光线|射线|能量波|冲击波|热线/,'beam'],[/火焰|烈焰|吐息|火$/,'flame'],[/圣|天堂|天国|神圣|天诛/,'holy'],
  [/黑暗|诅咒|魅惑|地狱|灵魂|剧毒|病毒|领域|毒/,'dark'],[/咆哮|鸣叫|小夜曲|音|叫/,'sound'],[/能量弹|弹|球|光球/,'orb'],[/撞|冲刺|踢|突击|贯穿|冲击|压|滑行|耳光/,'rush']];
const DGFX_TYPE={火:'flame',水:'wave',草:'whip',电:'bolt',冰:'blizzard',格斗:'rush',毒:'lob',飞行:'wind',超能力:'sound',虫:'slash',幽灵:'dark',恶:'dark',钢:'beam',妖精:'holy',一般:'orb',龙:'beam'};
/* 按招式描述定的特效：招式名(#属性 区分同名招式)|模板|从哪里发出|参数（pal:换配色）（Kris 2026-11-28） */
const DGSPEC={}; `酸性泡泡|bubble|mouth
泡泡|bubble|mouth
小型火焰|flame|mouth
超级火焰|flame|mouth
劲力三叉爪|slash|hands|n:3
千兆破坏炮|missile|chest|n:2,big:1,gap:220
吉加风暴|beam|chest|wide:1,pal:火
盖亚之力|gaia||
勇气龙卷风|drill||
黑勇气龙卷风|drill||pal:暗
等离子桩|fist||
雷电推进器|zap|back|n:2,spread:7
过载轰炸|zap|back|big:1,n:5,spread:6
黄兽偃月刀|bigsword||
兽狼大回转|drill||
激·冰月牙|swords||n:8
盖亚之力ZERO|gaia0||
后爆发|rush||
龙兽破碎剑|bigsword||big:1
三叉戟盖亚|beam|hands|wide:1
胜利冲击|bigsword||
湮没猎鸟|missile|back|n:4,big:1,gap:160
爆炎火焰弹|orb|mouth
妖狐火焰|flame|mouth
恺撒锐爪|slash||n:2
冰狱冷冻气|blizzard|mouth
加鲁鲁战斧|missile|chest|n:1,big:1,ice:1,own:1
慈悲交错冷库|missile|hands|n:12,gap:60,ice:1,own:1
金属风暴|missile|hands|n:16,gap:45,fast:1
终弩级炮|beam|back|wide:1
全金属炽焰|missile|back|n:14,gap:55
回爆气袭|beam|mouth
加鲁鲁炮|garuru|hands
暴龙剑|slash||n:2
全部删除|delete||
雅琉琉炮|beam|hands|wide:1
虞玲刀|slash||n:1
加鲁鲁剑|slash||n:2
暴龙炮|beam|hands
肥皂花|bubble|mouth
魔法火焰|flame|mouth
陨石巨翼|missile|back|n:8,gap:70,own:1
影翼斩|blades||n:3
星光爆破|holy||
伸缩性泡泡|bubble|mouth
小型雷电|zap|back
百万冲击波|zap|head
巨角破坏炮|rush||
千兆冲击波|zap|head|big:1,n:4,pal:电
粘着性泡泡|bubble|mouth
毒藤蔓|whip|hands
尖尖碰碰拳|missile|hands|n:6,gap:60,prick:1,own:1,fast:1
花仙炮|orb|hands
荆棘之鞭|whip|hands
蔷薇细剑|lance|hands
禁断诱惑|petals||
空气泡泡|bubble|mouth
鱼群大进军|swarm||
鱼叉火神炮|arrow|head
重锤火花|hammer||spark:1
北极暴风雪|blizzard||
妙尔尼尔|hammer||
牙咬|bite||
空气炮|ringbeam|mouth
羽翼耳光|rush||
天堂之拳|hfist||
天国之门|gate||
七重天堂|seven||
圣约|boom||big:1
小狗咆哮|sound|mouth
猫猫拳|slash||n:2
猫眼|sound|eyes
神圣之箭|arrow|hands
天堂魔力|beam|hands
神圣烈焰|beam|mouth|wide:1
闪烁雷击|zap||
死亡之爪|lance|hands
兽王拳|fist||
邪恶飓风|bigsword||
大便投掷|lob|hands
大便|lob|hands
爱之小夜曲|notes|mouth
黑暗之灵|darkorb|hands
香蕉滑行|rush||
夜魔飞袭|swarm||
剧毒流注|dark||
绝对零度拳|fist||
燃烧拳|fist||
火焰吐息|flame|mouth
冰箭|missile|mouth|n:4,gap:90,prick:1,own:1
究极波浪炮|beam|mouth|wide:1
剪刀臂|slash||
神圣飞弹|orb|mouth
猎杀加农炮|beam|hands
地狱之手|grab||
死亡魅惑|dark||
加特林导弹|missile|hands|n:8,gap:90
螺旋剑|blades|hands|n:2
爱心攻击|petals||heart:1,n:10
潮汐波|wave||
不给糖就捣蛋|drop||
灵魂切断|slash||n:1
暗黑波动|swarm||
剧毒|dark||
爪骨|beam|hands
微笑炸弹|lob|hands
能量炸弹|orb|hands
樱桃炸弹|lob|head
弹丸重锤|hammer||
王牌飞剑|swords||n:4
无限大炮|beam|back|wide:1
黑暗领域|void||
黑暗盖亚之力|gaia||
哈迪斯之力|gaiax|hands
竞技疾驰|rush||
银色光芒|beam|head|
流星|missile|back|n:6,gap:90,own:1
女王之咒|beam|head|pal:红
罗塞塔石碑|slab||
跳跃攻击|rush||
轰隆轰隆拳|fist||
V仔兽头槌|rush||
强烈啃咬|bite||
X激光|xlaser|chest|
火焰之拳|fist||
火焰之箭|drill||
闪电斩|blades|head|n:2
蓝轰雷|zap|back|n:3,spread:7,pal:蓝电
等离子射击|orb|hands|
闪金太阳风暴|sunstorm||
金甲龙拳|hfist|hands|
金甲龙飞踢|rush||pal:圣
钉刺|lance|hands|
亡命冲击波|beam|chest|wide:1
百万死亡|blackhole||
正电子激光炮|beam|hands|wide:1
千兆死亡|beam|chest|wide:1
奥米加剑|bigsword||big:1
阳电子激光枪|beam|chest|wide:1
珀罗罗微风|wind||
喙啄|rush||
飞羽斩|blades|head|n:1
滑翔号角|rush||
爆风激光|ringbeam|mouth|
马赫冲击波|blades|back|n:2
风暴之翼|wind||
乌加特之凝视|beam|eyes|
红叶落|blades|hands|n:4
草薙|blades|back|n:1
风灵弹|orb|hands|
音速二重击|rush||
激动叫喊|sound|mouth|
挠击|slash||n:2
滚石|rush||
百万吨重压|slam||
巨尾重锤|hammer||
大爆裂|quake||
黄金冲击|drill||
氧气自导|missile|chest|n:2,gap:200,own:1
潜艇攻击|drill||
和御魂|orb|chest|
荒御魂|beam|eyes|pal:红
松球|lob|mouth|
粘粘网|web|mouth|
绢丝线|whip|mouth|
终结刺钉|lance|hands|
暗狱殿火焰|beam|back|
灼热毒蛇|beam|hands|wide:1
业火地狱|flame|mouth|
灾祸巨炮|darkorb|chest|
蛇型绷带|whip|hands|
死灵恐惧|dark||
热咬|bite||
破岩爪|slash||n:2
火焰弹|orb|mouth|
等离子刃|blades|hands|n:2
排射烈焰|flame|mouth|
双斩|slash||n:2
原子冲击波|beam|chest|wide:1
皇家枪击|lance|hands|
极乐净土|beam|hands|wide:1
无敌剑|bigsword||big:1
君往何处|lance|hands|
胜利枪击|lance|hands|
地狱咆哮|sound|mouth|
灭世烈焰|flame|mouth|
双重泡泡|bubble|mouth|
小龙卷|wind||
炽烈爆炎|orb|mouth|
双重台风|wind||
加特林武装|missile|hands|n:14,gap:50,fast:1
达达上勾拳|fist||
疾速火力|missile|back|n:8,gap:80
黄金三角|beam|chest|wide:1
爆裂射击|missile|hands|n:12,gap:60,fast:1
巨人导弹|missile|back|n:2,big:1,gap:240
杀生石|gas|mouth|
狐变虚|dark||
狐叶楔|blades|hands|n:3
鬼火球|missile|tail|n:9,gap:70,own:1,pal:蓝焰
狐炎龙|flame|tail|pal:蓝焰
梵笔闪|blades|hands|n:3
饭纲|swarm|chest|
金刚界曼荼罗|holy||
召唤|orb|hands|
暗夜之炎|flame|hands|
暗黑利爪|slash||n:3
双重冲击|missile|hands|n:6,gap:90,fast:1
死亡枪手|beam|hands|wide:1
混沌爆发|beam|hands|wide:1
碎裂撕咬|bite||
绝灭爪|slash||n:3
三位一体武装|fist||
正义飞踢|rush||
炽烈寒冰|orb|mouth|
咒语赞歌|fist||
毁灭榴弹|missile|chest|n:4,gap:120
大海之爱|notes|mouth|
困惑|quake||
黑|lance|mouth|
物质流|zap|back|
火炎|arrow|hands|
障碍|quake||
倒逆|sound|mouth|
食虫者|holy||
野猪攻击|blades|hands|n:1,pal:红
恐怖|dark||
刺穿|missile|chest|n:16,gap:40,prick:1,fast:1,own:1
食犬者|quake||
红焰|wind||
苍雷|bolt||
雾幻|gas||
金刚|sound|mouth|
太极|yinyang||
黄回|wind||
影子镰刀|slash||n:2
强力击|fist||
恐龙爆风|flame|mouth|
冷冻之爪|slash||n:2
穿孔毒针|bite||
风之探针|blades|back|n:3
酒气|gas|mouth|
天丛云|slash||n:1
碰撞交响乐|sound|mouth|
格杀勿论|slash||n:1
火焰爆风|flame|mouth|
三重能量炮|beam|mouth|wide:1
骷髅獠牙|bite||
蒸汽炸弹|lob|head|
车轮粉碎机|blades|hands|n:2
毁灭撞击|rush||
黑色休息日|dark||
死亡黑云|gas||
音速毁灭者|rush||
妙尔尼尔轰雷|bolt||
石敢当|slab||
太阳矢|missile|back|n:12,gap:50,prick:1,fast:1,own:1,pal:圣
长牙强袭|rush||
冻原吐息|blizzard|mouth|
刺针暴风|missile|head|n:14,gap:40,prick:1,fast:1,own:1
火龙烈焰拳|missile|hands|n:1,big:1,own:1
火龙飞踢|rush||
日冕冲击波|beam|chest|wide:1
烈焰风暴|wind||
梵天炎爆|orb|hands|big:1
梵天热弹|orb|hands|
炎龙击|arrow|hands|
九头龙阵|missile|hands|n:9,gap:70,own:1
光之胜利者|bigsword||
双重胜利者|slash||n:2
速度之星|rush||
光能激光|beam|mouth|
光袭|missile|back|n:6,gap:90
双剑斩|slash||n:2
破坏机关枪|missile|chest|n:14,gap:45,fast:1
星光超速度|rush||
天羽羽斩|bigsword||big:1
八雷神|bolt||
旋风腿|rush||
蔷薇暴风|rush||
吉尔伽美什剪切|slash||n:3
疼痛之风|wind||
寒风喷射|beam|hands|
终极湍流|wind||
雷神之锤|hammer||spark:1
究极轰雷|zap|hands|big:1
大地毁灭者|beam|head|wide:1
聚光暴风|zap|head|big:1,n:4
轰雷激光|beam|head|
冰柱飞袭|drill||
雪球炮轰|missile|hands|n:10,gap:60,ice:1,own:1
雪崩步|slash||n:3
冰河鱼雷|missile|mouth|n:3,gap:150,ice:1,own:1
蓝色夏威夷死亡|hammer||
草莓死亡|hammer||pal:红
永恒睡眠|missile|hands|n:6,gap:80,fast:1
最终流星|beam|chest|wide:1
黑色轰雷|darkorb|hands|
黑色领主|dark||
黑定理|void||
红十字架|beam|chest|pal:红
蛇眼摧毁|hammer||
箱中千斤顶|spikes||
大地震|quake||
飓风轰炸|fist||
机关枪之舞|rush||
封锁之种|missile|chest|n:5,gap:90,own:1
树叶旋风|blades|head|n:4
万千荆棘|spikes||
豪雨流柱|holy||
嫉妒酸雨|holy||
黑色追逐|gas|mouth|
泰坦冲击|drill||
幽灵黄昏|sound|chest|
征服|slash||n:1
区域绝迹|void||
暗黑领主|dark||
盖亚龙卷风|wind||
奥米加爆发|flame|mouth|
锐利双刃|slash||n:2
绝对零度|blizzard|mouth|
观飓者|wind||
彩虹交响曲|beam|chest|wide:1
灾难轰雷|bolt||
太拉冲击波|zap|head|big:1,n:5
极寒暴风雪|blizzard||
巨型除雪机|rush||
黑暗冲击波|beam|mouth|wide:1
死蚀|void||
原子轰炸|rush||
超新星|boom||big:1
厄帕俄斯机关|missile|chest|n:14,gap:50
奇袭大炮|missile|mouth|n:3,gap:150,big:1
巨大漩涡|wind||
结晶狂涛|wave||
拉普拉斯之魔|void||
古神之印|gate||
伊甸标枪|lance|hands|
神球水晶|swords||n:4
炎狩狱镰|slash||n:2
恶魔水晶|swords||n:4
闪电长矛|lance|hands|
天堂审判|bolt||
宏伟十字架|cross10||
失乐园|rush||
生或死|yinyang||
涤罪烈焰|flame|hands|
神之赎罪|seven||
龙之怒吼|orb|hands|big:1
飞龙之息|beam|chest|wide:1
飞龙阵风|rush||
回旋华舞|slash||n:3
急迫恐惧|lance|hands|
友爱之王|slash||n:3
胭红贵族|petals||pal:红,n:16
究极战突剑大蔷薇|lance|hands|
冷酷突进|rush||
急刹车火花|boom||
雷击手|fist||
炎击面|slash||n:1
插头炸弹|missile|hands|n:3,gap:120
椒香洋葱|blades|hands|n:3
美味馅饼|slab||
毒蘑菇炸弹|missile|head|n:6,gap:80,own:1
枯木吸取|whip|hands|
篝火|orb|head|
雷云|bolt||
冰冷幻影|blizzard|mouth|
寒冷烈焰|flame|hands|pal:蓝焰
深红诅咒|gas|mouth|pal:红
魔像拳|fist||
愤怒之石|lob|head|
过敏喷雾|gas|head|
动物爪|slash||n:2
阿修罗神拳|fist||
热情之舞·砂槌版|notes||
龙舌兰之拳|fist||
流星暴雨|meteor||
领悟|rush||
冲击羽|blades|back|n:3
恶魔震动|quake||
疯狂音波|sound|mouth|
强袭捕鱼|lance|hands|
烂泥|lob|mouth|
狂暴大剑|bigsword||
剪刀臂迷你版|slash||n:2
嘴钳切割|bite||
哥布林强袭|orb|hands|
炼狱之门|gate||
地狱业焰|flame|mouth|
结晶云|blizzard||
高温热波|flame|mouth|
圣剑格雷达尔法|beam|hands|wide:1
灵魂数据化|gate||
究极战刃王龙剑|bigsword||big:1
终结华尔兹|ringbeam|hands|
神之庇佑|holy||
宏伟格莉德|blades|hands|n:2
赫金华尔兹|swords||n:10
毁天灭地|bigsword||big:1
重力波|bigsword||
摩天楼|spikes||
封锁|slash||n:3
征服#电|petals||n:8
褐色星云|rush||
亿万刺击|fist||
阿瓦隆之门|lance|hands|
龙帝辉光|holy||
龙激冲|slam||
龙帝耀击|bolt||
雷剑布莱拉格克|swords||n:12
辙剑审判|slash||n:3
剑灵|swords||n:9
超越平凡|rush||
圣拳灭破|fist||
骑士侵入者|drill||
铁拳断罪|fist||
剑翼|swords||n:8
究极战刃圣霸剑|bigsword||big:1
铁拳制裁|fist||
地神！神鸣！神驰！亲父！|bolt||
掀饭桌|quake||
究极战技天仰拳|fist||
铁屐张手|fist||
虹桥烈矢|arrow|hands|
奥丁寒息|blizzard|hands|
史尔特尔抢夺|arrow|hands|
尼福尔海姆监禁|blizzard||
闪光V热线|beam|chest|wide:1隆隆混合数(1-10)|orb|head|`.split('\n').forEach(l=>{ const [n,k,from,o]=l.split('|'); const opt={}; (o||'').split(',').filter(Boolean).forEach(p=>{ const [a,b]=p.split(':'); opt[a]=isNaN(+b)?b:+b; }); DGSPEC[n]={k,from:from||'',opt}; });
/* 发射点：嘴、眼、胸口、手、头/角、背/翅膀、尾巴（按出招那只的图大小算） */
const dgSp=m=>DGSPEC[m[0]+'#'+(m[2]||'一般')]||DGSPEC[m[0]];
const DG_FROM={mouth:[.24,.3],eyes:[.14,.26],chest:[.04,.45],hands:[.26,.5],head:[.08,.18],back:[-.14,.3],tail:[-.3,.6]};   /* [离图中心往前多少（图宽的比例）, 离图顶多少（图高的比例）] */
function dgFrom(c,w){ const o=DG_FROM[w]; if(!o) return c; const s=c.tx>=c.fx?1:-1, cx=c.fx-s*.3*c.fw, top=c.fy-(s>0?.4:.45)*c.fh, d=Object.create(c); d.fx=cx+s*c.fw*o[0]; d.fy=top+c.fh*o[1]; d.dx=c.tx-d.fx; d.dy=c.ty-d.fy; d.L=Math.hypot(d.dx,d.dy)||1; d.ux=d.dx/d.L; d.uy=d.dy/d.L; d.nx=-d.uy; d.ny=d.ux; return d; }   /* fxPlay 给的出招点是图的「前方」（中心往前 0.3 图宽、离顶 0.4/0.45 图高），先换回图框再算 */
function dgFxKind(m){ const n=m[0], d=m[1]||''; if(dgSp(m)) return dgSp(m).k; if(DGFX_NAME[n]) return DGFX_NAME[n]; for(const [re,k] of DGFX_RULE) if(re.test(n)) return k; for(const [re,k] of DGFX_RULE) if(re.test(d)) return k; return DGFX_TYPE[m[2]]||'orb'; }
/* 模板：P=[暗边, 主色, 亮色, 高光]；每个返回 [setup, 总长 ms, 命中 ms] */
const dgBurst=(c,x,y,q,P,r0)=>{ const R0=(r0||20)*Math.min(1,q*1.6); c.ring(x,y,R0,3,q<.5?P[3]:P[2],.85); if(q<.7){ for(let i=0;i<10;i++){ const a=i/10*6.283+.2, r1=R0*.5, r2=R0*(1.05+.3*(1-q)); c.line(x+Math.cos(a)*r1,y+Math.sin(a)*r1*.85,x+Math.cos(a)*r2,y+Math.sin(a)*r2*.85,i%2?2:3,i%2?P[2]:P[1]); } } if(q<.3){ c.disc(x,y,R0*.55,P[1]); c.disc(x,y,R0*.35,P[3]); } };
const dgOrb=(c,x,y,r,P)=>{ c.disc(x,y,r+1,P[0]); c.disc(x,y,r,P[1]); c.disc(x-r*.2,y-r*.2,Math.max(1,r*.6),P[2]); c.disc(x-r*.3,y-r*.3,Math.max(1,r*.25),P[3]); };
const DGT={
  orb:(P,o={})=>[c=>{ let sp=null; return t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy}=c, R=o.big?9:6;
    if(t<360){ const r=2+t/360*R, x=fx+ux*4, y=fy+uy*4; dgOrb(c,x,y,r,P); for(let i=0;i<8;i++){ const a=i*.785+t/60, d=(1-t/360)*16+3; c.px(x+Math.cos(a)*d,y+Math.sin(a)*d,2,P[2]); } }
    else if(t<640){ const p=(t-360)/280, e=p*p*(3-2*p), x=fx+ux*4+(dx-ux*4)*e, y=fy+uy*4+(dy-uy*4)*e; for(let i=1;i<5;i++) c.disc(x-ux*i*4,y-uy*i*4,Math.max(1,R-i*1.4),i%2?P[1]:P[2]); dgOrb(c,x,y,R,P); }
    if(t>=640){ c.once(640,t,()=>c.shake()); const q=Math.min(1,(t-640)/560); dgBurst(c,tx,ty,q,P,o.big?28:22); if(!sp) sp=Array.from({length:14},()=>{ const a=c.rnd(0,6.283), v=c.rnd(1.2,3); return {x:tx,y:ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v}; }); sp.forEach(s=>{ s.x+=s.vx; s.y+=s.vy; s.vx*=.92; s.vy*=.92; if(q<.85) c.px(s.x,s.y,2,Math.random()<.5?P[2]:P[3]); }); } }; },1300,640],
  beam:(P,o={})=>[c=>t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,L}=c, x0=fx+ux*3, y0=fy+uy*3;
    if(t<380){ const r=2+t/380*6; for(let i=0;i<10;i++){ const a=i*.628+t/90, d=(1-t/380)*20+4; c.px(x0+Math.cos(a)*d,y0+Math.sin(a)*d,2,i%2?P[2]:P[3]); } dgOrb(c,x0,y0,r,P); }
    if(t>=380&&t<1050){ const len=L*Math.min(1,(t-380)/160), k=t>900?1-(t-900)/150:1, W=Math.max(2,Math.round((o.wide?8:6)*k)+(Math.random()<.5?0:1)); c.line(x0,y0,x0+ux*len,y0+uy*len,W+3,P[0]); c.line(x0,y0,x0+ux*len,y0+uy*len,W+1,P[1]); c.line(x0,y0,x0+ux*len,y0+uy*len,Math.max(1,W-2),P[2]); c.line(x0,y0,x0+ux*len,y0+uy*len,Math.max(1,W-4),P[3]);
      for(let i=0;i<6;i++){ const d=Math.random()*len, s=c.rnd(-W,W); c.px(x0+ux*d+nx*s,y0+uy*d+ny*s,2,P[2]); } }   /* 光线根部不再画光球（蓄力用宝可梦的） */
    if(t>=540){ c.once(540,t,()=>c.shake()); const q=Math.min(1,(t-540)/700); dgBurst(c,tx,ty,q,P,o.wide?30:24); } },1400,540],
  flame:(P)=>[c=>{ const F=[]; return t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c;
    if(t<900) for(let i=0;i<3;i++) F.push({p:0,o:c.rnd(-2,2),v:c.rnd(.09,.13)});
    for(let i=F.length-1;i>=0;i--){ const f=F[i]; f.p+=f.v; if(f.p>1.05){ F.splice(i,1); continue; } const s=f.o*(1+f.p*5), x=fx+dx*f.p+nx*s, y=fy+dy*f.p+ny*s-f.p*4, r=1.5+f.p*4.5; c.disc(x,y,r+1,P[0]); c.disc(x,y,r,f.p<.3?P[3]:f.p<.6?P[2]:P[1]); }
    if(t>=380){ c.once(380,t,()=>c.shake()); const q=Math.min(1,(t-380)/1000), k=q<.75?Math.min(1,q*4):(1-q)*4;   /* 对手身上烧起来：一簇簇火舌往上飘，尖端摇晃 */
      for(let i=0;i<6;i++){ const ox=(i-2.5)*6, fl=Math.sin(t/70+i*1.7), h=(12+(i%3)*4+fl*3)*k, base=ty+10; for(let j=0;j<h;j+=2){ const u=j/Math.max(1,h), w=(5-u*4)*(.8+.2*fl), x=tx+ox+Math.sin(u*4+t/90+i)*2*u; c.rect(x-w/2-1,base-j,w+2,2,P[0]); c.rect(x-w/2,base-j,w,2,u<.35?P[3]:u<.7?P[2]:P[1]); } }
      for(let i=0;i<4;i++){ const a=(t/300+i*.25)%1; c.px(tx+((i*11)%17-8),ty+8-a*30,2,a<.5?P[2]:P[1]); } } }; },1450,380],
  bubble:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,nx,ny}=c;
    for(let i=0;i<7;i++){ const p=(t-i*90)/650; if(p<0) continue; const r=3+(i%3); if(p<1){ const w=Math.sin(p*9+i)*5, x=fx+dx*p+nx*w, y=fy+dy*p+ny*w-Math.sin(p*3.14)*8; c.ring(x,y,r,1,P[0]); c.ring(x,y,r-1,1,P[2]); c.px(x-r*.4,y-r*.4,2,P[3]); }
      else if(p<1.35){ const q=(p-1)/.35, x=tx+((i*13)%11-5)*2, y=ty+((i*7)%9-4)*2; for(let k=0;k<6;k++){ const a=k*1.047; c.px(x+Math.cos(a)*(r+q*6),y+Math.sin(a)*(r+q*6),2,k%2?P[2]:P[3]); } } }
    if(t>=650) c.once(650,t,()=>c.shake()); },1500,650],
  slash:(P,o={})=>[c=>t=>{ const {tx,ty}=c, cuts=[[-1,-1,1,1],[1,-1,-1,1],[-1,0,1,0]].slice(0,o.n||2);
    cuts.forEach(([a,b,e,f],i)=>{ const t0=i*170, p=(t-t0)/160; if(p<0) return; const q=Math.min(1,p), S=22, x0=tx+a*S, y0=ty+b*S*.9, x1=x0+(tx+e*S-x0)*q, y1=y0+(ty+f*S*.9-y0)*q;
      if(p<2.6){ const w=p<1.4?1:Math.max(0,1-(p-1.4)/1.2); c.line(x0,y0,x1,y1,Math.max(1,Math.round(6*w)),P[0]); c.line(x0,y0,x1,y1,Math.max(1,Math.round(4*w)),P[1]); c.line(x0,y0,x1,y1,Math.max(1,Math.round(2*w)),P[3]); }
      c.once(t0+1,t,()=>c.shake()); if(p>1&&p<2){ for(let k=0;k<5;k++) c.px(tx+c.rnd(-16,16),ty+c.rnd(-14,14),2,k%2?P[2]:P[3]); } }); },1100,170],
  bite:(P)=>[c=>t=>{ const {tx,ty}=c, p=Math.min(1,t/260), gap=16*(1-p)+1; for(let i=0;i<5;i++){ const x=tx-14+i*7; c.rect(x-2,ty-gap-8,5,8,P[0]); c.rect(x-1,ty-gap-7,3,6,P[3]); c.rect(x-2,ty+gap,5,8,P[0]); c.rect(x-1,ty+gap+1,3,6,P[3]); }
    if(t>=260){ c.once(260,t,()=>c.shake()); const q=Math.min(1,(t-260)/500); dgBurst(c,tx,ty,q,P,16); } },1000,260],
  fist:(P)=>[fxFistT(P[2],P[1],P[3]),1300,300],
  hfist:()=>[c=>{ const f=fxFistT('#fff2a8','#e0b030','#ffffff')(c); return t=>{ const {fx,fy}=c; f(t); if(t>=300&&t<1100){ const q=(t-300)/800; c.ring(c.tx,c.ty,10+q*30,2,'#fff2a8'); } }; },1300,300],
  rush:(P)=>[c=>t=>{ const {tx,ty,ux,uy,nx,ny}=c; if(t<260){ for(let i=0;i<7;i++){ const o=(i-3)*6, d=c.rnd(10,40); c.line(tx-ux*(d+20)+nx*o,ty-uy*(d+20)+ny*o,tx-ux*d+nx*o,ty-uy*d+ny*o,2,i%2?P[2]:P[3]); } }
    if(t>=240){ c.once(240,t,()=>c.shake()); const q=Math.min(1,(t-240)/620); dgBurst(c,tx,ty,q,P,24); if(q<.5){ c.star(tx,ty,Math.round(14*(1-q*2))+3,P[3]); } } },1100,240],
  drill:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c, p=Math.min(1,t/420), x=fx+dx*p, y=fy+dy*p;
    if(t<520){ for(let k=0;k<3;k++){ const a=t/40+k*2.094; for(let j=0;j<6;j++){ const r=4+j*2, b=a+j*.5; c.px(x-ux*j*3+nx*Math.cos(b)*r,y-uy*j*3+ny*Math.cos(b)*r,2,k===0?P[3]:k===1?P[2]:P[1]); } } c.disc(x,y,4,P[1]); c.disc(x,y,2,P[3]); }
    if(t>=420){ c.once(420,t,()=>c.shake()); const q=Math.min(1,(t-420)/700); dgBurst(c,tx,ty,q,P,26); for(let i=0;i<3;i++){ const a=t/60+i*2.09; c.ring(tx+Math.cos(a)*6,ty+Math.sin(a)*4,8+q*14,1,P[2],.6); } } },1250,420],
  missile:(P,o={})=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,nx,ny}=c, N=o.n||6, GAP=o.gap||(o.n?150:80);
    for(let i=0;i<N;i++){ const t0=i*GAP, p=(t-t0)/(o.fast?260:420); if(p<0) continue; const s=((i%3)-1)*(12+i*2), ox=((i*7)%9-4)*2, oy=((i*5)%7-3)*2;
      if(p<1){ const e=p, x=fx+dx*e+nx*s*Math.sin(e*3.14), y=fy+dy*e+ny*s*Math.sin(e*3.14), bx=fx+dx*(e-.06)+nx*s*Math.sin((e-.06)*3.14), by=fy+dy*(e-.06)+ny*s*Math.sin((e-.06)*3.14), R=o.big?4:2;
        c.line(bx,by,x,y,R+2,P[0]); c.line(bx,by,x,y,R,P[1]); c.px(x,y,R,P[3]); if(!o.prick) c.px(bx-(x-bx),by-(y-by),2,'#ffb040'); }
      else if(o.prick){ if(p<1.6){ c.once(t0+(o.fast?260:420),t,()=>c.shake()); c.star(tx+ox,ty+oy,3,P[3]); } }
      else if(p<2.2){ const q=(p-1)/1.2; c.once(t0+420,t,()=>c.shake()); dgBurst(c,tx+ox,ty+oy,q,o.own?P:['#7a1e05','#ff6a1a','#ffc23a','#fff6c8'],o.big?22:12); if(o.ice&&q>.2){ for(let k=0;k<6;k++){ const a=k*1.047; c.line(tx+ox,ty+oy,tx+ox+Math.cos(a)*14*q,ty+oy+Math.sin(a)*14*q,2,P[2]); } } } } },Math.max(1300,((o.n||6)-1)*(o.gap||(o.n?150:80))+(o.fast?260:420)+700),o.fast?260:420],
  bolt:(P)=>[c=>t=>{ const {tx,ty}=c; for(let i=0;i<3;i++){ const t0=i*160; if(t<t0||t>t0+300) continue; let x=tx+(i-1)*10, y=ty-c.th*1.4-20; const pts=[[x,y]]; while(y<ty){ x+=c.rnd(-6,6); y+=c.rnd(5,9); pts.push([x,Math.min(y,ty)]); }
      for(let k=1;k<pts.length;k++){ c.line(pts[k-1][0],pts[k-1][1],pts[k][0],pts[k][1],4,P[0]); } for(let k=1;k<pts.length;k++){ c.line(pts[k-1][0],pts[k-1][1],pts[k][0],pts[k][1],2,k%2?P[3]:P[2]); } c.once(t0+1,t,()=>c.shake()); }
    if(t>=180){ const q=Math.min(1,(t-180)/900); dgBurst(c,tx,ty,q,P,20); for(let i=0;i<4;i++){ if(Math.random()<.6) c.line(tx+c.rnd(-14,14),ty+c.rnd(-12,12),tx+c.rnd(-14,14),ty+c.rnd(-12,12),1,P[3]); } } },1250,180],
  blizzard:(P)=>[c=>{ const F=[]; return t=>{ const {fx,fy,tx,ty,dx,dy,nx,ny}=c;
    if(t<850) for(let i=0;i<5;i++) F.push({p:0,o:c.rnd(-6,6),v:c.rnd(.07,.12),k:Math.random()});
    for(let i=F.length-1;i>=0;i--){ const f=F[i]; f.p+=f.v; if(f.p>1.1){ F.splice(i,1); continue; } const s=f.o*(1+f.p*3)+Math.sin(f.p*12+f.k*6)*3, x=fx+dx*f.p+nx*s, y=fy+dy*f.p+ny*s; if(f.k<.3) c.star(x,y,2,P[3]); else c.px(x,y,f.k<.7?2:3,f.k<.7?P[2]:P[1]); }
    if(t>=420){ c.once(420,t,()=>c.shake()); const q=Math.min(1,(t-420)/1000), n=Math.round(q*8); for(let i=0;i<n;i++){ const a=i*.785+.4, L=8+((i*5)%4)*3; c.line(tx,ty,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.8,4,P[0]); c.line(tx,ty,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.8,2,P[2]); } if(q>.2&&q<.9) c.ring(tx,ty,18,1,P[3]); } }; },1550,420],
  wind:(P)=>[c=>t=>{ const {tx,ty}=c, q=Math.min(1,t/1300); for(let j=0;j<5;j++){ const y=ty+14-j*7, r=6+j*3.5; for(let k=0;k<10;k++){ const a=k/10*6.283+t/70+j; c.px(tx+Math.cos(a)*r,y+Math.sin(a)*r*.3,2,(k+j)%3===0?P[3]:(k+j)%3===1?P[2]:P[1]); } }
    if(t>=300) c.once(300,t,()=>c.shake()); if(q>.25&&q<.9){ for(let i=0;i<4;i++) c.px(tx+c.rnd(-20,20),ty+c.rnd(-24,14),2,P[3]); } },1400,300],
  wave:(P)=>[c=>t=>{ const {fx,tx,ty}=c, dir=tx>fx?1:-1, gy=ty+c.th*.42, p=Math.min(1,t/800), front=fx+(tx-fx+dir*26)*p, H=Math.max(24,c.th*.9), fade=t>1100?Math.max(0,1-(t-1100)/400):1;   /* 海浪：从出招那边涌起一道浪，浪头卷着白沫冲过对手 */
    if(fade>0) for(let x=fx-dir*10;dir>0?x<=front:x>=front;x+=dir*2){ const d=Math.abs(front-x), h=H*fade*(d<14?(.55+.45*Math.sin(d/14*1.57)):Math.max(.25,1-(d-14)/90))*(.9+.1*Math.sin(x/5+t/60)), y=gy-h;
      c.rect(x-1,y,2,h,P[1]); c.rect(x-1,y+h*.55,2,h*.45,P[0]); c.rect(x-1,y+2,2,Math.max(1,h*.18),P[2]); c.rect(x-1,y,2,2,P[3]); }
    if(fade>0){ const cx=front-dir*6, cy=gy-H*fade; for(let i=0;i<8;i++){ const a=i/8*3.14+t/80; c.px(cx+dir*Math.cos(a)*6,cy+Math.sin(a)*4-2,2,P[3]); } }
    if(t>=640){ c.once(640,t,()=>c.shake()); for(let i=0;i<8;i++){ const a=((t/400)+i*.13)%1; c.px(tx+((i*13)%31-15),gy-H*.9-a*18+a*a*30,2,P[3]); } } },1500,640],
  swarm:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,nx,ny}=c; for(let i=0;i<9;i++){ const p=(t-i*60)/700; if(p<0||p>1.15) continue; const e=Math.min(1,p), w=Math.sin(e*8+i)*(8+i), x=fx+dx*e+nx*w, y=fy+dy*e+ny*w, f=Math.floor(t/90+i)%2;
      c.rect(x-1,y-1,3,3,P[0]); c.rect(x,y,1,1,P[3]); if(f){ c.rect(x-4,y-2,3,2,P[1]); c.rect(x+2,y-2,3,2,P[1]); } else { c.rect(x-4,y,3,2,P[1]); c.rect(x+2,y,3,2,P[1]); } }
    if(t>=700){ c.once(700,t,()=>c.shake()); const q=Math.min(1,(t-700)/600); dgBurst(c,tx,ty,q,P,18); } },1450,700],
  boom:(P,o={})=>[c=>{ let sp=null; return t=>{ const {tx,ty}=c;
    if(t<250){ const r=2+t/250*5; c.disc(tx,ty,r,P[2]); c.disc(tx,ty,r*.5,P[3]); }
    if(t>=250){ c.once(250,t,()=>c.shake()); const q=Math.min(1,(t-250)/1100), R=(o.big?40:30)*Math.min(1,q*2.2); c.disc(tx,ty,R*(q<.6?1:1-(q-.6)*2.5),P[0]); c.disc(tx,ty,R*.8*(q<.6?1:1-(q-.6)*2.5),P[1]); c.disc(tx,ty,R*.5*(q<.5?1:1-(q-.5)*2),P[2]); if(q<.35) c.disc(tx,ty,R*.3,P[3]); c.ring(tx,ty,R*1.3,2,P[2],.8);
      if(!sp) sp=Array.from({length:18},()=>{ const a=c.rnd(0,6.283), v=c.rnd(1.5,3.5); return {x:tx,y:ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1}; }); sp.forEach(s=>{ s.x+=s.vx; s.y+=s.vy; s.vy+=.15; if(q<.9) c.px(s.x,s.y,2,Math.random()<.5?P[2]:P[0]); }); } }; },1500,250],
  lob:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy}=c; if(t<460){ const p=t/460, x=fx+dx*p, y=fy+dy*p-28*Math.sin(Math.PI*p); c.disc(x,y,5,P[0]); c.disc(x,y,4,P[1]); c.disc(x-1,y-1,2,P[2]); }
    if(t>=460){ c.once(460,t,()=>c.shake()); const q=Math.min(1,(t-460)/700); c.disc(tx,ty,9*(q<.3?q/.3:1),P[0]); c.disc(tx,ty,7*(q<.3?q/.3:1),P[1]); for(let i=0;i<8;i++){ const a=i*.785, r=8+q*14; c.px(tx+Math.cos(a)*r,ty+Math.sin(a)*r*.7+q*q*10,3,P[1]); } for(let i=0;i<3;i++) c.ring(tx-8+i*8,ty-10-q*20,2,1,P[2]); } },1300,460],
  dark:(P)=>[c=>t=>{ const {tx,ty}=c; for(let i=0;i<8;i++){ const p=Math.min(1,t/700), a=i*.785+t/160, r=(1-p)*34+4; dgOrb(c,tx+Math.cos(a)*r,ty+Math.sin(a)*r*.7,2,P); }
    if(t>=600){ c.once(600,t,()=>c.shake()); const q=Math.min(1,(t-600)/800); for(let k=0;k<3;k++){ const r=(q*30+k*9)%30; c.ring(tx,ty,r,2,k%2?P[1]:P[2],.8); } if(q<.6){ c.disc(tx,ty,8*(1-q),P[0]); c.px(tx-3,ty-1,2,'#ff3a3a'); c.px(tx+3,ty-1,2,'#ff3a3a'); } } },1450,600],
  darkorb:(P)=>DGT.orb(P,{big:1}),
  holy:(P)=>[c=>t=>{ const {tx,ty,cw}=c, top=ty-c.th*1.6-30, p=Math.min(1,t/300), W=Math.max(1,(t<1100?14:14*(1-(t-1100)/300)));
    if(t<1400){ const yb=top+(ty+c.th*.4-top)*p, W2=W*1.6; c.rect(tx-W2/2,top,W2,yb-top,P[0]); c.rect(tx-W2/2+1,top,W2-2,yb-top,P[1]); c.rect(tx-W/2,top,W,yb-top,P[2]); c.rect(tx-W/4,top,Math.max(1,W/2),yb-top,P[3]); if(p>=1) c.ring(tx,yb,W2*.9,2,P[2],.3); }
    for(let i=0;i<8;i++){ const a=i*.785+t/200, r=10+Math.sin(t/120+i)*6; if(t>200) c.star(tx+Math.cos(a)*r*1.4,ty+Math.sin(a)*r*.6-((t/8+i*9)%40),1+(i%2),i%2?P[3]:P[2]); }
    if(t>=300){ c.once(300,t,()=>c.shake()); const q=Math.min(1,(t-300)/1000); c.ring(tx,ty+8,q*30,2,P[2],.35); } },1600,300],
  sound:(P,o={})=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy}=c, th=Math.atan2(uy,ux); for(let i=0;i<4;i++){ const p=(t-i*130)/600; if(p<0||p>1) continue; const x=fx+dx*p, y=fy+dy*p, r=5+p*10;
      for(let j=0;j<=10;j++){ const a=th+(j/10-.5)*1.6; c.px(x+Math.cos(a)*r,y+Math.sin(a)*r,2,i%2?P[2]:P[3]); } }
    if(t>=600){ c.once(600,t,()=>c.shake()); const q=Math.min(1,(t-600)/600); c.ring(tx,ty,8+q*20,2,P[2]); c.ring(tx,ty,4+q*12,1,P[3]); } },1300,600],
  whip:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,nx,ny}=c, p=Math.min(1,t/380), N=24; let lx=fx, ly=fy;
    if(t<900) for(let i=1;i<=N;i++){ const u=i/N*p, w=Math.sin(u*10-t/60)*6*(1-u*.5), x=fx+dx*u+nx*w, y=fy+dy*u+ny*w; c.line(lx,ly,x,y,3,P[0]); c.line(lx,ly,x,y,2,i%4?P[1]:P[2]); if(i%5===0){ c.px(x+nx*3,y+ny*3,2,P[2]); } lx=x; ly=y; }
    if(t>=380){ c.once(380,t,()=>c.shake()); const q=Math.min(1,(t-380)/600); dgBurst(c,tx,ty,q,P,16); } },1200,380],
  arrow:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c, p=Math.min(1,t/260), x=fx+dx*p, y=fy+dy*p;
    if(t<300){ c.line(x-ux*20,y-uy*20,x,y,4,P[0]); c.line(x-ux*20,y-uy*20,x,y,2,P[2]); c.line(x,y,x-ux*5+nx*4,y-uy*5+ny*4,2,P[3]); c.line(x,y,x-ux*5-nx*4,y-uy*5-ny*4,2,P[3]); for(let i=0;i<4;i++) c.px(x-ux*(24+i*6),y-uy*(24+i*6),2,P[1]); }
    if(t>=260){ c.once(260,t,()=>c.shake()); const q=Math.min(1,(t-260)/700); dgBurst(c,tx,ty,q,P,18); if(q<.5) c.star(tx,ty,10,P[3]); } },1100,260],
  drop:(P)=>[c=>t=>{ const {tx,ty}=c, p=Math.min(1,t/420), y=ty-c.th*1.8+(c.th*1.8-4)*p*p, R=16; if(t<520){ c.disc(tx,y,R+1,'#5a2a05'); c.disc(tx,y,R,'#ff8a1a'); c.rect(tx-R*.6,y-2,R*1.2,2,'#c85a0a'); c.rect(tx-6,y-R*.4,4,4,'#3a1a00'); c.rect(tx+3,y-R*.4,4,4,'#3a1a00'); c.rect(tx-6,y+R*.3,13,3,'#3a1a00'); c.rect(tx-2,y-R-4,4,5,'#3a7a14'); }
    if(t>=420){ c.once(420,t,()=>c.shake()); const q=Math.min(1,(t-420)/800); dgBurst(c,tx,ty,q,['#5a2a05','#ff8a1a','#ffd04a','#fff6c8'],26); } },1300,420],
  meteor:(P)=>[c=>t=>{ const {fx,tx,ty}=c, dir=tx>fx?1:-1;   /* 流星：一颗颗流星从天上斜着落到对手身上 */
    for(let i=0;i<7;i++){ const t0=i*110, p=(t-t0)/380; if(p<0) continue; const ox=((i*17)%41-20), oy=((i*7)%13-6), ex=tx+ox, ey=ty+oy, sx=ex-dir*70, sy=ey-90;
      if(p<1){ const x=sx+(ex-sx)*p, y=sy+(ey-sy)*p; for(let k=1;k<6;k++) c.px(x-dir*k*4*(1-p*.3),y-k*5,Math.max(1,4-k*.6),k<2?P[3]:k<4?P[2]:P[1]); c.disc(x,y,3,P[0]); c.disc(x,y,2,P[3]); }
      else if(p<2.4){ c.once(t0+380,t,()=>c.shake()); dgBurst(c,ex,ey,(p-1)/1.4,P,12); } }
    if(t>200) for(let i=0;i<5;i++) c.star(tx+((i*29+Math.floor(t/120)*13)%70-35),ty-40+((i*11)%30),1,P[3]); },1700,380],
  slab:(P,o={})=>[c=>{ let dust=null; return t=>{ const {tx,ty}=c, gy=ty+c.th*.4, W=o.body?30:22, H=o.body?20:34, p=Math.min(1,t/420), y=(gy-H-c.th*1.6)+(c.th*1.6)*p*p;   /* 巨石 / 巨大身躯从天而降压下去 */
    if(t<1250){ const yy=t<420?y:gy-H+(t<520?c.rnd(-1,1):0); c.rect(tx-W/2-1,yy-1,W+2,H+2,P[0]); c.rect(tx-W/2,yy,W,H,P[1]); c.rect(tx-W/2,yy,W,3,P[2]); c.rect(tx+W/2-3,yy,3,H,P[0]);
      if(!o.body) for(let r=0;r<4;r++) for(let k=0;k<4;k++) if((r*5+k*3)%4) c.rect(tx-W/2+4+k*4,yy+7+r*6,2,3,P[0]); }
    if(t>=420){ c.once(420,t,()=>c.shake()); if(!dust) dust=Array.from({length:16},(_,i)=>({x:tx+(i%2?1:-1)*(W/2+2),y:gy,vx:(i%2?1:-1)*c.rnd(.6,2.2),vy:-c.rnd(.4,1.6)})); const q=Math.min(1,(t-420)/900); dust.forEach(d=>{ d.x+=d.vx; d.y+=d.vy; d.vy+=.06; if(q<.85) c.disc(d.x,d.y,2+q*3,q<.4?P[2]:P[1]); }); } }; },1500,420],
  slam:(P)=>DGT.slab(P,{body:1}),
  quake:(P)=>[c=>{ const cr=[]; for(let i=0;i<6;i++){ let x=c.tx, y=c.ty+c.th*.42, a=i/6*3.14+c.rnd(-.3,.3)+3.14; const pts=[[x,y]]; for(let k=0;k<6;k++){ x+=Math.cos(a)*7; y+=Math.sin(a)*2.2; a+=c.rnd(-.5,.5); pts.push([x,y]); } cr.push(pts); }   /* 大爆裂：地面裂开，碎石往上弹 */
    const rk=Array.from({length:12},()=>({x:c.tx+c.rnd(-24,24),y:c.ty+c.th*.42,vy:-c.rnd(2,4.5),vx:c.rnd(-1,1)}));
    return t=>{ if(t<200){ c.disc(c.tx,c.ty+c.th*.42,3+t/40,P[1]); return; } c.once(200,t,()=>c.shake()); const q=Math.min(1,(t-200)/1100), n=Math.ceil(Math.min(1,q*3)*6);
      cr.forEach(p=>{ for(let k=1;k<=n;k++){ c.line(p[k-1][0],p[k-1][1],p[k][0],p[k][1],3,P[0]); c.line(p[k-1][0],p[k-1][1],p[k][0],p[k][1],1,P[2]); } });
      rk.forEach(r=>{ r.x+=r.vx; r.y+=r.vy; r.vy+=.25; if(q<.9){ c.rect(r.x-2,r.y-2,4,4,P[0]); c.rect(r.x-1,r.y-1,2,2,P[2]); } }); if(q<.5) c.ring(c.tx,c.ty+c.th*.42,q*60,2,P[2],.3); }; },1450,200],
  web:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy}=c, p=Math.min(1,t/450), x=fx+dx*p, y=fy+dy*p, R=4+p*16;   /* 粘粘网：蛛网一边飞一边张开，盖住对手 */
    const draw=(x,y,R,col,w)=>{ for(let i=0;i<8;i++){ const a=i*.785+t/900; c.line(x,y,x+Math.cos(a)*R,y+Math.sin(a)*R,w,col); } for(let r=1;r<=3;r++){ const rr=R*r/3; for(let i=0;i<8;i++){ const a=i*.785+t/900, b=a+.785; c.line(x+Math.cos(a)*rr,y+Math.sin(a)*rr,x+Math.cos(b)*rr,y+Math.sin(b)*rr,w,col); } } };
    if(t<1300){ const X=t<450?x:tx, Y=t<450?y:ty; draw(X,Y,t<450?R:20,P[0],2); draw(X,Y,t<450?R:20,P[3],1); }
    if(t>=450){ c.once(450,t,()=>c.shake()); } },1350,450],
  sunstorm:(P)=>[c=>t=>{ const {fx,fy,tx,ty,L}=c;   /* 闪金太阳风暴：身边空间压缩成一点 → 金色激光往四面八方射出，扫过对手 */
    if(t<600){ const q=t/600; for(let i=0;i<14;i++){ const a=i*.449+t/120, r=(1-q)*40+3; c.px(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.8,2,i%2?P[2]:P[3]); } dgOrb(c,fx,fy,2+q*6,P); }
    if(t>=600&&t<1500){ const q=Math.min(1,(t-600)/250), k=t>1300?1-(t-1300)/200:1, R=Math.max(L*1.05,70)*q; for(let i=0;i<12;i++){ const a=i*.5236+(t-600)/2000, W=Math.max(1,Math.round(3*k)); c.line(fx,fy,fx+Math.cos(a)*R,fy+Math.sin(a)*R,W+2,P[1]); c.line(fx,fy,fx+Math.cos(a)*R,fy+Math.sin(a)*R,W,P[3]); } }
    if(t>=800){ c.once(800,t,()=>c.shake()); const q=Math.min(1,(t-800)/800); dgBurst(c,tx,ty,q,P,24); } },1700,800],
  ringbeam:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy}=c;   /* 爆风激光：一串环状光线 */
    for(let i=0;i<6;i++){ const p=(t-i*80)/420; if(p<0||p>1) continue; const x=fx+dx*p, y=fy+dy*p, r=4+p*4; c.ring(x,y,r+1,2,P[0],1.2); c.ring(x,y,r,1,P[3],1.2); }
    if(t>=420){ c.once(420,t,()=>c.shake()); const q=Math.min(1,(t-420)/700); dgBurst(c,tx,ty,q,P,20); } },1300,420],
  blackhole:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy}=c;   /* 百万死亡：超质量的暗黑物质吞噬一切 */
    if(t<500){ const r=2+t/500*10; dgOrb(c,fx,fy,r,['#000','#1a0a2a','#4a2a7a','#9a6ad0']); }
    else if(t<800){ const p=(t-500)/300, x=fx+dx*p, y=fy+dy*p; dgOrb(c,x,y,12,['#000','#1a0a2a','#4a2a7a','#9a6ad0']); }
    if(t>=800){ c.once(800,t,()=>c.shake()); const q=Math.min(1,(t-800)/1000), R=(q<.7?14+q*20:28*(1-(q-.7)/.3)); c.disc(tx,ty,R+3,P[2]); c.disc(tx,ty,R+1,'#2a1040'); c.disc(tx,ty,R,'#000');
      for(let i=0;i<14;i++){ const a=i*.449-t/140, d=(1-((t/500+i/14)%1))*46+R; c.px(tx+Math.cos(a)*d,ty+Math.sin(a)*d*.8,2,i%2?P[2]:P[3]); } } },1900,800],
  lance:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c, p=Math.min(1,t/240), x=fx+dx*p, y=fy+dy*p;   /* 圣枪：一道长枪光直刺过去，枪尖打中时十字闪光 */
    if(t<700){ const k=t<240?1:Math.max(0,1-(t-240)/460), bx=x-ux*60, by=y-uy*60; c.line(bx,by,x,y,7*k+1,P[0]); c.line(bx,by,x,y,5*k+1,P[1]); c.line(bx,by,x,y,2*k+1,P[3]); c.line(x,y,x-ux*10+nx*6,y-uy*10+ny*6,3,P[3]); c.line(x,y,x-ux*10-nx*6,y-uy*10-ny*6,3,P[3]); }
    if(t>=240){ c.once(240,t,()=>c.shake()); const q=Math.min(1,(t-240)/800); dgBurst(c,tx,ty,q,P,26); if(q<.5){ const L=30*(1-q*2)+6; c.line(tx-L,ty,tx+L,ty,3,P[3]); c.line(tx,ty-L,tx,ty+L,3,P[3]); } } },1200,240],
  gas:(P)=>[c=>{ const B=Array.from({length:14},(_,i)=>({a:i*.45,r:c.rnd(4,9),d:c.rnd(0,300)})); return t=>{ const {fx,fy,tx,ty,dx,dy}=c;   /* 毒气 / 酒气 / 黑云 / 浓雾：一团团烟雾飘过去，把对手罩住 */
    B.forEach((b,i)=>{ const p=Math.min(1,Math.max(0,(t-b.d)/700)); if(p<=0) return; const x=fx+dx*p+Math.cos(b.a+t/400)*(6+p*14), y=fy+dy*p+Math.sin(b.a+t/400)*(4+p*8)-p*4, r=b.r*(.5+p*.5)*(t>1250?Math.max(0,1-(t-1250)/350):1); if(r<1) return; c.g.globalAlpha=.72; c.disc(x,y,r+1,P[0]); c.disc(x,y,r,i%2?P[1]:P[2]); c.disc(x-r*.3,y-r*.3,Math.max(1,r*.35),P[3]); c.g.globalAlpha=1; });
    if(t>=700) c.once(700,t,()=>c.shake()); }; },1600,700],
  yinyang:()=>[c=>t=>{ const {tx,ty}=c, q=Math.min(1,t/500), R=18*q+2, a=t/120;   /* 太极：黑白两极绕着对手旋转，把它分解 */
    c.disc(tx,ty,R+2,'#7a5a10'); for(let i=0;i<2;i++){ const b=a+i*3.1416, col=i?'#0a0a12':'#fffbe8', col2=i?'#fffbe8':'#0a0a12'; for(let k=0;k<12;k++){ const u=b+k*.26; c.disc(tx+Math.cos(u)*R*.55,ty+Math.sin(u)*R*.55,R*.45,col); } c.disc(tx+Math.cos(b)*R*.5,ty+Math.sin(b)*R*.5,Math.max(1,R*.16),col2); }
    if(t>=500){ c.once(500,t,()=>c.shake()); const p=Math.min(1,(t-500)/900); c.ring(tx,ty,R+4+p*24,2,'#ffd84a'); if(p>.3) for(let i=0;i<10;i++){ const u=i*.628+t/200; c.px(tx+Math.cos(u)*(R+6+p*16),ty+Math.sin(u)*(R+6+p*16),2,i%2?'#fffbe8':'#0a0a12'); } } },1500,500],
  bigmissile:(P)=>DGT.missile(P,{n:2,big:1}),
  spikes:(P)=>[c=>t=>{ const {tx,ty}=c, gy=ty+c.th*.42;   /* 摩天楼：一根根岩柱从地面突刺上来 */
    for(let i=0;i<5;i++){ const t0=i*70, p=Math.min(1,Math.max(0,(t-t0)/160)), k=t>1100?Math.max(0,1-(t-1100)/300):1, H=(26+((i*7)%3)*10)*p*k, x=tx+(i-2)*9, W=6;
      if(H<1) continue; for(let j=0;j<H;j+=2){ const w=W*(1-j/H*.8); c.rect(x-w/2-1,gy-j,w+2,2,P[0]); c.rect(x-w/2,gy-j,w,2,j>H*.75?P[3]:P[1]); c.rect(x-w/2,gy-j,Math.max(1,w*.3),2,P[2]); } c.once(t0+160,t,()=>c.shake()); }
    if(t>200){ const q=Math.min(1,(t-200)/900); for(let i=0;i<8;i++){ const a=i*.785, r=10+q*26; c.px(tx+Math.cos(a)*r,gy-q*14-Math.abs(Math.sin(a))*10,3,P[2]); } } },1450,200],
  xlaser:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy}=c, X=(x,y,r,w,col)=>{ c.line(x-r,y-r,x+r,y+r,w,col); c.line(x-r,y+r,x+r,y-r,w,col); };   /* X 激光：胸口的 X 字样先亮起来，再射出一道 X 形的能量波 */
    if(t<420){ const k=t/420, r=3+k*6; X(fx,fy,r+1,5,P[0]); X(fx,fy,r,3,P[1]); X(fx,fy,r,1,P[3]); if(t>200) c.ring(fx,fy,r+4+Math.sin(t/40)*2,1,P[2]); }
    else if(t<760){ const p=(t-420)/340, x=fx+dx*p, y=fy+dy*p, r=6+p*10; for(let i=1;i<4;i++){ const q=Math.max(0,p-i*.07); X(fx+dx*q,fy+dy*q,6+q*10,2,P[1]); } X(x,y,r+1,7,P[0]); X(x,y,r,5,P[1]); X(x,y,r,2,P[3]); }
    if(t>=760){ c.once(760,t,()=>c.shake()); const q=Math.min(1,(t-760)/700), r=16+q*14, k=q<.6?1:1-(q-.6)*2.5; if(k>0){ X(tx,ty,r,Math.max(1,Math.round(8*k)),P[0]); X(tx,ty,r,Math.max(1,Math.round(5*k)),P[2]); X(tx,ty,r,Math.max(1,Math.round(2*k)),P[3]); } dgBurst(c,tx,ty,q,P,20); } },1600,760],
  cross10:(P)=>[c=>{ let sp=null; return t=>{ const {fx,fy,tx,ty}=c, hy=fy-c.fh*.7, pos=[[0,-3],[0,-2],[0,-1],[0,0],[0,1],[0,2],[0,3],[-2,-1],[-1,-1],[1,-1],[2,-1]].slice(0,10);   /* 宏伟十字架：十个超热光球排成十字，一起射出去 */
    pos.forEach(([a,b],i)=>{ const ox=fx+a*7, oy=hy+b*7; if(t<700){ if(t>i*55) dgOrb(c,ox,oy,3,P); } else { const p=Math.min(1,(t-700)/320); if(p<1) dgOrb(c,ox+(tx+a*5-ox)*p,oy+(ty+b*5-oy)*p,3,P); } });
    if(t>=1020){ c.once(1020,t,()=>c.shake()); const q=Math.min(1,(t-1020)/900); dgBurst(c,tx,ty,q,P,30); if(q<.55){ const L=34*(1-q); c.line(tx,ty-L,tx,ty+L,4,P[3]); c.line(tx-L*.7,ty-L*.3,tx+L*.7,ty-L*.3,4,P[3]); } } }; },2100,1020],
  /* —— 按招式说明加的（Kris 2026-11-28） —— */
  zap:(P,o={})=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,nx,ny}=c;   /* 电击从身上（角、翅膀……）直接射到对手：折线闪电 */
    for(let i=0;i<(o.n||3);i++){ const t0=o.spread?i*60:i*140; if(t<t0||t>t0+(o.spread?420:260)) continue; const sx=fx+(o.spread?(i-1)*o.spread:0), sy=fy-(o.spread?Math.abs(i-1)*o.spread*.4:0); let px=sx, py=sy; const N=9; for(let k=1;k<=N;k++){ const u=k/N, j=k<N?c.rnd(-7,7)*(o.big?1.6:1):0, x=sx+(tx-sx)*u+nx*j, y=sy+(ty-sy)*u+ny*j; c.line(px,py,x,y,o.big?5:4,P[0]); c.line(px,py,x,y,2,k%2?P[3]:P[2]); px=x; py=y; } c.once(t0+1,t,()=>c.shake()); }
    if(t>=120){ const q=Math.min(1,(t-120)/900); dgBurst(c,tx,ty,q,P,o.big?28:18); for(let i=0;i<3;i++) if(Math.random()<.6) c.line(tx+c.rnd(-14,14),ty+c.rnd(-12,12),tx+c.rnd(-14,14),ty+c.rnd(-12,12),1,P[3]); } },1250,120],
  blades:(P,o={})=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c;   /* 真空刃 / 能量刃：一道道新月形的刃飞过去 */
    for(let i=0;i<(o.n||3);i++){ const t0=i*110, p=(t-t0)/330; if(p<0) continue; const s=(i-1)*8;
      if(p<1){ const x=fx+dx*p+nx*s*(1-p), y=fy+dy*p+ny*s*(1-p); for(let k=-5;k<=5;k++){ const a=k/5*1.1, r=10; const X=x+ux*Math.cos(a)*r*.4+nx*Math.sin(a)*r, Y=y+uy*Math.cos(a)*r*.4+ny*Math.sin(a)*r; c.px(X,Y,Math.abs(k)<3?3:2,Math.abs(k)<2?P[3]:P[2]); } }
      else if(p<2.4){ c.once(t0+330,t,()=>c.shake()); const q=(p-1)/1.4; if(q<.6) c.line(tx-14+i*4,ty-12+i*6,tx+14-i*4,ty+12-i*6,3,P[3]); dgBurst(c,tx,ty,q,P,14); } } },1300,330],
  petals:(P,o={})=>[c=>t=>{ const {tx,ty}=c, N=o.n||14;   /* 花瓣 / 蔷薇 / 爱心：在对手周围旋转、收紧 */
    for(let i=0;i<N;i++){ const a=i/N*6.283+t/260, r=Math.max(4,40-t/30)+Math.sin(i*2+t/100)*3, x=tx+Math.cos(a)*r, y=ty+Math.sin(a)*r*.7;
      if(o.heart){ c.px(x-1,y-1,2,P[1]); c.px(x+1,y-1,2,P[1]); c.px(x,y+1,2,P[1]); c.px(x-1,y-1,1,P[3]); } else { c.rect(x-1,y-1,3,2,i%2?P[1]:P[2]); c.px(x,y,1,P[3]); } }
    if(t>=900){ c.once(900,t,()=>c.shake()); const q=Math.min(1,(t-900)/700); dgBurst(c,tx,ty,q,P,22); } },1650,900],
  hammer:(P,o={})=>[c=>{ let sp=null; return t=>{ const {tx,ty}=c, gy=ty+c.th*.3, p=Math.min(1,t/380), y=ty-c.th*1.7+(c.th*1.7-c.th*.1)*p*p, x=tx;   /* 大锤从上面砸下来：冲击波 + 火花 */
    if(t<700){ const Y=t<380?y:gy-14; c.rect(x-1,Y-26,3,22,'#5a3a1a'); c.rect(x-10,Y-6,21,12,P[0]); c.rect(x-9,Y-5,19,10,P[1]); c.rect(x-9,Y-5,19,2,P[2]); }
    if(t>=380){ c.once(380,t,()=>c.shake()); const q=Math.min(1,(t-380)/900); c.ring(tx,gy,8+q*40,2,P[2],.3); c.ring(tx,gy,4+q*24,1,P[3],.3);
      if(!sp) sp=Array.from({length:16},()=>{ const a=c.rnd(3.4,6),v=c.rnd(1.5,3.5); return {x:tx,y:gy-4,vx:Math.cos(a)*v,vy:Math.sin(a)*v}; }); sp.forEach(s=>{ s.x+=s.vx; s.y+=s.vy; s.vy+=.18; if(q<.8) c.px(s.x,s.y,2,o.spark?'#fff27a':P[2]); }); } }; },1400,380],
  gate:(P)=>[c=>t=>{ const {tx,ty}=c, q=Math.min(1,t/600), R=8+q*22, k=t>1300?Math.max(0,1-(t-1300)/400):1;   /* 天国之门：对手身后打开通往亚空间的门，把它吸进去 */
    if(k>0){ c.ring(tx,ty,R*k+2,3,P[0],1.3); c.ring(tx,ty,R*k,2,P[1],1.3); c.ring(tx,ty,R*k*.7,1,P[3],1.3); for(let i=0;i<12;i++){ const a=i*.524+t/150, d=R*k*(1.6-((t/400+i/12)%1)); c.px(tx+Math.cos(a)*d,ty+Math.sin(a)*d*1.3,2,i%2?P[2]:P[3]); } }
    if(t>=600){ c.once(600,t,()=>c.shake()); } },1750,600],
  notes:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,nx,ny}=c;   /* 歌声 / 小夜曲：一个个音符飘过去 */
    for(let i=0;i<6;i++){ const p=(t-i*110)/700; if(p<0||p>1) continue; const w=Math.sin(p*8+i)*7, x=fx+dx*p+nx*w, y=fy+dy*p+ny*w-Math.sin(p*3.14)*10; c.disc(x,y+3,2,i%2?P[1]:P[2]); c.rect(x+1,y-5,1,8,P[0]); if(i%2) c.rect(x+1,y-5,4,2,P[0]); }
    if(t>=700){ c.once(700,t,()=>c.shake()); const q=Math.min(1,(t-700)/600); c.ring(tx,ty,6+q*18,1,P[2]); for(let i=0;i<3;i++) c.px(tx+Math.cos(t/90+i*2)*12,ty-8+Math.sin(t/90+i*2)*6,2,P[3]); } },1400,700],
  grab:(P)=>[c=>t=>{ const {tx,ty}=c, gy=ty+c.th*.45;   /* 地狱之手：地面伸出好几只鬼手，抓住对手往下拖 */
    for(let i=0;i<4;i++){ const ox=(i-1.5)*9, p=Math.min(1,Math.max(0,(t-i*80)/380)), h=(14+((i*5)%3)*5)*p*(t>1200?Math.max(0,1-(t-1200)/300):1); if(h<1) continue; const x=tx+ox+Math.sin(t/120+i)*2;
      c.rect(x-2,gy-h,5,h,P[0]); c.rect(x-1,gy-h,3,h,P[1]); for(let f=-1;f<=1;f++) c.rect(x+f*2,gy-h-4,1,4,P[2]); }
    if(t>=480){ c.once(480,t,()=>c.shake()); const q=Math.min(1,(t-480)/700); c.ring(tx,gy,14+q*10,1,P[2],.3); } },1500,480],
  swords:(P,o={})=>[c=>t=>{ const {tx,ty}=c, N=o.n||4;   /* 几把剑瞬间出现在对手四周，一起刺进去 */
    for(let i=0;i<N;i++){ const a=i/N*6.283+.6, app=Math.min(1,Math.max(0,(t-i*Math.min(70,360/N))/150)), p=t<420?0:Math.min(1,(t-420)/140), d=36*(1-p)+4, x=tx+Math.cos(a)*d, y=ty+Math.sin(a)*d*.8, ex=x-Math.cos(a)*14, ey=y-Math.sin(a)*14*.8;
      if(app<=0||t>1100) continue; c.line(x+Math.cos(a)*10,y+Math.sin(a)*8,x,y,2,'#5a3a1a'); c.line(x,y,ex,ey,4,P[0]); c.line(x,y,ex,ey,2,P[3]); c.line(x-Math.sin(a)*4,y+Math.cos(a)*4,x+Math.sin(a)*4,y-Math.cos(a)*4,2,P[1]); }
    if(t>=560){ c.once(560,t,()=>c.shake()); const q=Math.min(1,(t-560)/700); dgBurst(c,tx,ty,q,P,22); } },1350,560],
  void:(P)=>[c=>t=>{ const {tx,ty}=c, q=Math.min(1,t/900), R=q*70, k=t>1300?Math.max(0,1-(t-1300)/400):1;   /* 黑暗领域：无限延伸的黑暗从对手那里扩散开，吞掉一切 */
    if(k>0){ c.g.globalAlpha=.85*k; c.disc(tx,ty,R,'#05020a'); c.g.globalAlpha=1; for(let i=0;i<20;i++){ const a=i*.314+t/300, d=R*(.4+((i*7)%10)/14); c.px(tx+Math.cos(a)*d,ty+Math.sin(a)*d,2,i%3?P[1]:P[2]); } c.ring(tx,ty,R,2,P[2]); }
    if(t>=500) c.once(500,t,()=>c.shake()); },1750,500],
  bigsword:(P,o={})=>[c=>t=>{ const {tx,ty}=c, p=Math.min(1,t/300), a=-1.9+p*2.2, L=46, hx=tx+28, hy=ty-34;   /* 巨剑挥下来砸中对手 */
    if(t<620){ const ex=hx+Math.cos(a)*L*-1, ey=hy-Math.sin(a)*L*-1; c.line(hx,hy,ex,ey,9,P[0]); c.line(hx,hy,ex,ey,6,P[1]); c.line(hx,hy,ex,ey,2,P[3]); c.rect(hx-5,hy-2,10,4,'#5a3a1a');
      if(t>120) for(let k=1;k<4;k++){ const b=a-k*.18; c.line(hx,hy,hx-Math.cos(b)*L,hy+Math.sin(b)*L,2,P[2]); } }
    if(t>=300){ c.once(300,t,()=>c.shake()); const q=Math.min(1,(t-300)/800); dgBurst(c,tx,ty,q,P,o.big?32:26); if(q<.5) c.line(tx-24,ty+18,tx+24,ty-18,3,P[3]); } },1250,300],
  delete:(P)=>[c=>{ const B=[]; for(let y=-16;y<16;y+=4) for(let x=-14;x<14;x+=4) B.push({x,y,v:c.rnd(.6,1.6),d:c.rnd(0,300)}); return t=>{ const {tx,ty}=c;   /* 全部删除：斩到的地方变成一格格数据碎掉、消失 */
    if(t<200){ c.line(tx-22,ty-20,tx+22,ty+20,4,P[3]); c.line(tx-22,ty-20,tx+22,ty+20,2,'#ffffff'); }
    if(t>=200){ c.once(200,t,()=>c.shake()); const q=t-200; B.forEach((b,i)=>{ const u=Math.max(0,(q-b.d)/700); if(u>=1) return; c.rect(tx+b.x+b.v*u*8*(b.x>0?1:-1),ty+b.y-u*14*b.v,3,3,u<.3?'#ffffff':i%3?P[2]:'#7fdcff'); }); } }; },1300,200],
  /* 有名的必杀技 */
  gaia:(P)=>[c=>{ let sp=null; return t=>{ const {fx,fy,tx,ty,dx,dy}=c, hx=fx, hy=fy-c.fh*.9-6;
    if(t<900){ const r=3+Math.min(1,t/800)*13; for(let i=0;i<12;i++){ const a=i*.524-t/80, d=(1-((t/600+i/12)%1))*34; c.px(hx+Math.cos(a)*d,hy+Math.sin(a)*d,2,i%2?P[2]:P[3]); } dgOrb(c,hx,hy,r,P); c.ring(hx,hy,r+3+Math.sin(t/60)*2,1,P[2]); }
    else if(t<1250){ const p=(t-900)/350, x=hx+(tx-hx)*p, y=hy+(ty-hy)*p; for(let i=1;i<6;i++) c.disc(x-(tx-hx)*.05*i,y-(ty-hy)*.05*i,Math.max(2,15-i*2.4),i%2?P[1]:P[2]); dgOrb(c,x,y,16,P); }
    if(t>=1250){ c.once(1250,t,()=>c.shake()); const q=Math.min(1,(t-1250)/900), R=46*Math.min(1,q*2.5), k=q<.6?1:1-(q-.6)*2.5; c.disc(tx,ty,R*k,P[0]); c.disc(tx,ty,R*.82*k,P[1]); c.disc(tx,ty,R*.55*k,P[2]); if(q<.4) c.disc(tx,ty,R*.3,P[3]); c.ring(tx,ty,R*1.25,3,P[2],.8);
      if(!sp) sp=Array.from({length:22},()=>{ const a=c.rnd(0,6.283), v=c.rnd(2,4); return {x:tx,y:ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v}; }); sp.forEach(s=>{ s.x+=s.vx; s.y+=s.vy; s.vx*=.95; s.vy*=.95; if(q<.9) c.px(s.x,s.y,3,Math.random()<.5?P[2]:P[3]); }); } }; },2300,1250],
  gaia0:(P)=>[c=>t=>{ const {tx,ty}=c; if(t<300){ const r=3+t/300*10; dgOrb(c,tx-10,ty,r,P); } if(t>=300){ c.once(300,t,()=>c.shake()); const q=Math.min(1,(t-300)/900), R=44*Math.min(1,q*3), k=q<.6?1:1-(q-.6)*2.5; c.disc(tx,ty,R*k,P[0]); c.disc(tx,ty,R*.8*k,P[1]); c.disc(tx,ty,R*.5*k,P[2]); if(q<.35) c.disc(tx,ty,R*.3,P[3]); c.ring(tx,ty,R*1.2,3,P[3],.8); } },1300,300],
  gaiax:(P)=>DGT.missile(P,{n:5,big:1,ice:1,own:1}),
  garuru:(P)=>[c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy}=c; for(let i=0;i<2;i++){ const t0=i*260, p=(t-t0)/300; if(p<0) continue;
      if(p<1){ const x=fx+dx*p, y=fy+dy*p; c.line(x-ux*14,y-uy*14,x,y,7,P[0]); c.line(x-ux*14,y-uy*14,x,y,5,P[1]); c.line(x-ux*10,y-uy*10,x,y,2,P[3]); dgOrb(c,x,y,4,P); }
      else if(p<3.2){ const q=(p-1)/2.2; c.once(t0+300,t,()=>c.shake()); dgBurst(c,tx+(i?6:-6),ty+(i?-4:4),q,P,20); for(let k=0;k<8;k++){ const a=k*.785+.2, L=(6+(k%3)*4)*Math.min(1,q*3); c.line(tx,ty,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.8,4,P[0]); c.line(tx,ty,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.8,2,P[2]); } } } },1500,300],
  seven:(P)=>[c=>{ let sp=null; return t=>{ const {fx,fy,tx,ty}=c, hy=fy-c.fh*.8;
    for(let i=0;i<7;i++){ const t0=700+i*90, a=i/7*6.283+t/200, ox=fx+Math.cos(a)*22, oy=hy+Math.sin(a)*10; if(t<t0){ if(t>i*80) dgOrb(c,ox,oy,4,P); } else { const p=Math.min(1,(t-t0)/300); if(p<1) dgOrb(c,ox+(tx-ox)*p,oy+(ty-oy)*p,4,P); else c.once(t0+300,t,()=>c.shake()); } }
    if(t>=1000){ const q=Math.min(1,(t-1000)/1000); dgBurst(c,tx,ty,q,P,34); } }; },2100,1000],
};
const DG_SKIP={orb:360,darkorb:360,beam:380,blackhole:500,sunstorm:600,gaia:700,cross10:400,seven:450};   /* 模板开头自己的蓄力段有多长：剪掉，改用宝可梦的蓄力 */
function dgFxOf(m,e){ const k=dgFxKind(m), mk=DGT[k]||DGT.orb, P=dgPal(m,e), opt={garuru:{},missile:{ice:m[2]==='冰',own:!['钢','火','一般'].includes(m[2])},slash:{n:/全部删除|王牌飞剑|劲力三叉爪|剑灵|赫金华尔兹|剑翼|封锁|辙剑审判/.test(m[0])?3:2},beam:{wide:/无限大炮|终弩级炮|究极波浪炮|千兆|奥米加|雅琉琉|正电子|阳电子|亡命冲击波|原子冲击波|极乐净土|混沌爆发|三重能量炮|大地毁灭者|飞龙之息|神之赎罪|彩虹交响曲|最终流星|圣剑格雷达尔法|闪光V热线/.test(m[0])}}[k]||{}; const SP=dgSp(m); if(SP) Object.assign(opt,SP.opt); const [setup0,total0,hit0]=mk(P,opt), sk=DG_SKIP[k]||0, setupA=sk?c=>{ const d=setup0(c); return t=>d(t+sk); }:setup0, setup=SP&&SP.from?c=>setupA(dgFrom(c,SP.from)):setupA, total=total0-sk, hit=Math.max(60,hit0-sk); return {k,f:(h,f,t)=>fxRun(h,f,t,total,setup),d:{hit,total},c:P[1]}; }
const DGFX_DONE=new Set([1,2,3,4,9,10,11]);   /* 已经做好特效的分类（g）：1 大冒险、2 《02》、3 《驯兽师》、4 《无限地带》、9 其他（皇家骑士等）——全部做完了 */
const dgFxReady=e=>DGFX_DONE.has(e.g);
/* 开发者 → 技能特效：上面加「数码宝贝必杀技特效」测试，点一招就开一场测试对战（我方这只数码宝贝 Lv80，第一招就是这招，对手是血很多的巨鲸兽） */
let DGFXT={g:1};
const dgInk=c=>{ const n=parseInt(c.slice(1),16), l=v=>{ v/=255; return v<=.03928?v/12.92:((v+.055)/1.055)**2.4; }, L=.2126*l(n>>16&255)+.7152*l(n>>8&255)+.0722*l(n&255), dk=.0145; return (L+.05)/(dk+.05)>1.05/(L+.05)?'#1f2a1c':'#fff'; };   /* 按按钮底色挑对比更大的字色（黑或白） */
function dgFxCard(){ const L=DIGI.filter(e=>e.g===DGFXT.g&&dgHas(e)&&(e.mv||[]).length), ok=DGFX_DONE.has(DGFXT.g);
  return `<div class="card" id="dgfxc"><h2>数码宝贝必杀技特效</h2><div class="muted">按每招的招式描述做的特效（从哪里发出、什么形状），蓄力用宝可梦的蓄力。点一招直接开测试对战：这只数码宝贝 Lv80，第一个技能就是这招，对手是血很多的巨鲸兽。已做好的系列：${[...DGFX_DONE].map(g=>(DG_GEN[g]||['?'])[1]||(DG_GEN[g]||['?'])[0]).join('、')}。</div>
  <div class="row" style="margin:8px 0;gap:6px;flex-wrap:wrap">${Object.keys(DG_GEN).map(g=>`<button class="btn fchip ${DGFXT.g==g?'on':'alt'}" data-dgfxg="${g}">${DG_GEN[g][0]}${DG_GEN[g][1]?' '+DG_GEN[g][1]:''}${DGFX_DONE.has(+g)?'':'（还没做）'}</button>`).join('')}</div>
  ${ok?'':'<div class="muted"><b>这个系列还没做专属特效，现在点会播借来的宝可梦招式特效。</b></div>'}
  <div class="dgfxl">${L.map(e=>`<div class="dgfxr">${dgImg(e,40)}<b>${e.zh}</b><span class="row" style="gap:4px;flex-wrap:wrap">${e.mv.map((m,k)=>{ const P=dgPal(m,e); return `<button class="btn fxb" data-dgfx="${e.id}:${k}" title="${m[2]||'一般'}系 · 模板：${dgFxKind(m)} · ${m[1]||''}" style="background:${P[1]};border-color:${P[0]};color:${dgInk(P[1])}">${m[0]}</button>`; }).join('')}</span></div>`).join('')}</div></div>`; }
async function dgFxTest(id,k){ const e=DIGI.find(x=>x.id===id); if(!e) return; if(!S.chosen) return toast('先选好起始宝可梦'); const foe=DIGI.find(x=>x.id==='whamon'&&dgHas(x))||DIGI.find(x=>x.st==='完全体'&&dgHas(x));
  const sd=DGB.side; DGB.side='d'; try{ await dgStart({title:`必杀技特效测试 · ${e.zh} · ${e.mv[k][0]}`,tag:'数码宝贝对战'},[e],[{e:foe,lv:100,hpm:4}],80); } finally{ DGB.side=sd; }
  if(B&&B.cfg&&B.cfg.test){ const mid=dgMvIds(e)[k]; B.mvs=[mid,...(B.mvs||[]).filter(x=>x!==mid)].slice(0,4); B.pp=B.mvs.map(()=>99); bRender(); } }
{ const _r=rDevFx; rDevFx=function(){ const r=_r.apply(this,arguments); if(NODIGI) return r; try{ const sec=$('#main .panel'); if(sec){ sec.insertAdjacentHTML('afterbegin',dgFxCard());
  sec.querySelectorAll('[data-dgfxg]').forEach(b=>b.onclick=()=>{ DGFXT.g=+b.dataset.dgfxg; rDevFx(); });
  sec.querySelectorAll('[data-dgfx]').forEach(b=>b.onclick=()=>{ const [id,k]=b.dataset.dgfx.split(':'); dgFxTest(id,+k); }); } }catch(e){} return r; }; }

const DG_ID0=30000, DG_MV0=31000;
function isDgMv(id){ return id>=DG_MV0&&id<DG_MV0+5000; }   /* 数码宝贝必杀技没有 PP 限制（Kris 2026-11-29） */
const DG_TOT={'幼年期Ⅰ':200,'幼年期Ⅱ':260,'成长期':330,'成熟期':420,'装甲体':440,'混合体':500,'完全体':500,'究极体':580,'不明':330};   /* 混合体（十斗士）按 DG_HYB / DG_HYB_T 各自对应的阶段算，这里的 500 只是备用 */
const DG_POW={'幼年期Ⅰ':40,'幼年期Ⅱ':40,'成长期':60,'成熟期':80,'装甲体':80,'混合体':95,'完全体':95,'究极体':110,'不明':60};
const DG_PWX={kimeramon:150};   /* 指定数码宝贝的必杀技固定威力 */
/* 究极体里种族是「圣xx型」「古代xx型」「魔王型」「魔神型」「神兽型」「神人型」的，必杀技威力固定 200（Kris 2026-11-21；比上面的 150 优先） */
/* 究极体分级（Kris 2026-11-29）：超究极体 > 顶级组织（皇家骑士、七大魔王、四圣兽、十斗士古代体、三大天使…）> 强力究极体 > 普通究极体。没列出来的究极体算顶级组织 */
const DG_TIERS=[{k:'S',n:'超究极体',tot:750,pw:200,ids:'omnimon omegamon-x omegamon_zwart omegamonzwart_d omegamon_merciful omegamon-alter-s omegamon_alter-b imperialdramonpaladinmode daemon diaboromon apocalymon susanoomon lucemonsatanmode huanglongmon alphamon_ouryuken'},
  {k:'A',n:'顶级究极体',tot:720,pw:180,ids:''},
  {k:'B',n:'强力究极体',tot:700,pw:160,ids:'wargreymon wargreymon_x victorygreymon blitzgreymon cresgarurumon metalgarurumon metalgarurumon_x zdgarurumon phoenixmon magnadramon machinedramon blackwargreymon blackwargreymon_x megidramon saintgalgomon justimon'},
  {k:'C',n:'普通究极体',tot:680,pw:140,ids:'metaletemon rosemon vikemon puppetmon piedmon pukumon grandlocomon marinangemon herculeskabuterimon metalseadramon venommyotismon'}];
DG_TIERS.forEach(T=>T.set=new Set(T.ids.split(' ').filter(Boolean)));
/* 《无限地带》十斗士（混合体）的能力值（Kris 2026-11-30）：人型斗士 = 成熟期、兽型斗士 = 完全体、融合（双魂）= 普通究极体、统一（全部斗士之魂）= 强力究极体 */
const DG_HYB={agnimon:'成熟期',wolfmon:'成熟期',fairimon:'成熟期',blitzmon:'成熟期',chackmon:'成熟期',louwemon:'成熟期',grottemon:'成熟期',arbormon:'成熟期',ranamon:'成熟期',mercuremon:'成熟期',duskmon:'成熟期',
  vritramon:'完全体',garummon:'完全体',shutumon:'完全体',bolgmon:'完全体',blizzarmon:'完全体',kaiserleomon:'完全体',gigasmon:'完全体',petaldramon:'完全体',calamaramon:'完全体',sephirothmon:'完全体',velgrmon:'完全体'};
const DG_HYB_T={aldamon:'C',beowolfmon:'C',jetsilphymon:'C',rhinokabuterimon:'C',daipenmon:'C',raihimon:'C',kaisergreymon:'B',magnagarurumon:'B'};
const dgStg=e=>DG_HYB[e.id]||e.st;   /* 算能力值、威力用的阶段 */
const dgTier=e=>e&&e.st==='究极体'?(DG_TIERS.find(T=>T.set.has(e.id))||DG_TIERS[1]):e&&DG_HYB_T[e.id]?DG_TIERS.find(T=>T.k===DG_HYB_T[e.id]):null;
const dgTierTag=e=>{ const T=dgTier(e); return T?T.n:''; };
const DG_XB={tot:50,pw:20};   /* X抗体：在原形态的分级上 能力总值 +50、必杀技威力 +20（Kris 2026-11-29） */
const dgUp=e=>e.g===10;
const DG_FIXST={omegamon_merciful:{tot:900,pw:300}};   /* 指定数值（Kris 2026-11-29）：奥米加兽：慈悲形态 能力总值 900、必杀技威力 300 */
const DG_PLUS={imperialdramon:{tot:50,pw:20},imperialdramonfightermode_vi:{tot:50,pw:20}};   /* 指定加成（Kris 2026-11-29）：帝皇龙甲兽龙人型态、战士形态（黑）在分级上再 能力 +50、必杀技 +20 */
const dgTot=e=>{ if(DG_FIXST[e.id]) return DG_FIXST[e.id].tot; const T=dgTier(e); return T?T.tot+(dgUp(e)?DG_XB.tot:0)+(DG_PLUS[e.id]?DG_PLUS[e.id].tot:0):0; };
const dgPwFix=e=>{ if(DG_FIXST[e.id]) return DG_FIXST[e.id].pw; const T=dgTier(e); return T?T.pw+(dgUp(e)?DG_XB.pw:0)+(DG_PLUS[e.id]?DG_PLUS[e.id].pw:0):DG_PWX[e.id]; };
const DG_FXP={火:[7,53],水:[127,57],草:[452,412],电:[9,85],冰:[8,58],格斗:[280,411],毒:[398,188],地面:[89,414],飞行:[332,403],超能力:[428,94],虫:[404,405],岩石:[444,408],幽灵:[421,247],龙:[337,406],恶:[242,399],钢:[442,430],妖精:[583,585],一般:[33,129]};
const dgSpc=(n,d)=>/炮|弹|光|波|气|焰|火|激光|雷|电|冷|冰|风|泡|咒|魅惑|领域|射线|能量|吐|音|叫|咆哮|潮|海啸|诅咒|黑暗|心/.test(n+d)&&!/拳|爪|撞|咬|啃|刺|斩|剑|锤|踢|压|冲|鞭|(?<!射)击|啄|挠|疾驰|滑行|头槌/.test(n);   /* 「射击」是远程发射，不算冲上去打（Kris 2026-11-30：等离子射击改特殊） */
const dgSid=e=>DG_ID0+e.n;
let DGREG=null;   /* 登记了哪些：{ids:[], mvs:[]} */
function dgMvIds(e){ return (e.mv||[]).map((m,k)=>DG_MV0+e.n*4+k); }
/* 对战用的图：和宝可梦的图一样放进 96×96 的框里（实际画在 DG_K 倍大的画布上，显示时缩回同样大小，所以更细），脚贴近底部；大小按阶段（幼年期小、究极体大）。flip：我方那边要面向右边 */
const DG_SZ={'幼年期Ⅰ':30,'幼年期Ⅱ':36,'成长期':52,'成熟期':66,'装甲体':66,'混合体':78,'完全体':78,'究极体':88,'不明':52};
function dgFlip(src,st,flip){ return new Promise(res=>{ const im=new Image(); im.onload=()=>{ const c=document.createElement('canvas'); const B=96*DG_K; c.width=B; c.height=B; const x=c.getContext('2d');
    const t=(DG_SZ[st]||60)*DG_K, m=Math.max(im.width,im.height), s=t/m, w=Math.round(im.width*s), h=Math.round(im.height*s), dx=Math.round((B-w)/2), dy=Math.max(0,92*DG_K-h); x.imageSmoothingEnabled=s<1;
    if(flip){ x.translate(B,0); x.scale(-1,1); } x.drawImage(im,dx,dy,w,h); res(c.toDataURL('image/png')); }; im.onerror=()=>res(src); im.src=src; }); }
const DG_CONTACT_K=new Set(['rush','fist','hfist','slash','bite','drill','bigsword','hammer','slam']);   /* 要冲到对手面前打的特效 */
const dgSpcM=m=>dgSpc(m[0],m[1])&&!DG_CONTACT_K.has(dgFxKind(m));
const DG_PROT=new Set(['勇气之盾']);   /* 防御必杀技：效果同「守住」，这回合挡下所有攻击（Kris 2026-11-29） */   /* 冲上去近身打的必杀技一律算物理（Kris 2026-11-29） */
/* 数码宝贝的能力值（种族值）：总值按阶段 / 究极体分级，必杀技偏物理就攻击高、偏特殊就特攻高；疫苗种防御、病毒种攻击和特攻、数据种特防再高一点。图鉴也用这个显示（Kris 2026-11-29） */
function dgBase6(e){ const spN=(e.mv||[]).filter(m=>!DG_PROT.has(m[0])&&dgSpcM(m)).length, phys=(e.mv||[]).filter(m=>!DG_PROT.has(m[0])).length-spN>spN, tot=dgTot(e)||DG_TOT[dgStg(e)]||330;
  const w=phys?[1,1.25,1,.8,.9,1.05]:[1,.8,.9,1.25,1,1.05]; if(e.at==='疫苗种') w[2]+=.12; if(e.at==='病毒种'){ w[1]+=.08; w[3]+=.08; } if(e.at==='数据种') w[4]+=.12;
  const ws=w.reduce((a,x)=>a+x,0); return {b:w.map(x=>Math.max(10,Math.round(tot*x/ws))),tot,phys}; }
const dgMvPow=(e,m,k)=>{ if(DG_PROT.has(m[0])) return 0; const pw=dgPwFix(e)||DG_POW[dgStg(e)]||60; return dgPwFix(e)?pw:pw+(k===e.mv.length-1&&k>0?10:0); };
async function dgRegister(list){ dgUnregister(); DGREG={ids:[],mvs:[],ct:[]};
  for(const e of list){ const id=dgSid(e), mvs=dgMvIds(e), pw=dgPwFix(e)||DG_POW[dgStg(e)]||60, tys=[];
    (e.mv||[]).forEach((m,k)=>{ const t=m[2]||'一般', sp=dgSpcM(m), mid=mvs[k]; tys.includes(t)||tys.push(t);
      MV[mid]=[m[0],t,(dgPwFix(e)?pw:pw+(k===e.mv.length-1&&k>0?10:0)),100,15]; if(sp) SPECIAL.add(mid); if(m[3]&&m[3]!==t) MV2[mid]=m[3];   /* 必杀技的第二属性（Kris 2026-11-29） */
      { const ck=DG_CONTACT_K.has(dgFxKind(m)), S2=sp?SPCONTACT:NOCONTACT; if((sp?ck:!ck)&&!S2.has(m[0])){ S2.add(m[0]); DGREG.ct.push([S2,m[0]]); } }   /* 冲上去打不打，按特效：光线、导弹这类站在原地放，拳、爪、冲撞才冲上去（Kris 2026-11-29） */
      if(dgFxReady(e)){ const X=dgFxOf(m,e); FXF[mid]=X.f; FXDUR[mid]=X.d; if(DG_PAL_MON[e.id]) FXTY[mid]=DG_TINT_PAL[DG_PAL_MON[e.id]]; FXCHG[mid]=X.c; }
      if(DG_PROT.has(m[0])){ MV[mid]=[m[0],t,0,101,10]; MVS[mid]={k:'prot'}; SPECIAL.delete(mid); delete FXF[mid]; delete FXDUR[mid]; delete FXCHG[mid]; delete FXTY[mid]; }   /* 防御必杀技：变化招式，用宝可梦「守住」的效果和特效 */   /* 下一行：还没做专属特效的系列才借用宝可梦招式的特效（Kris 2026-11-29 修正：之前接错，连做好特效的必杀技也被换成宝可梦的，暴龙剑变成火焰拳） */   /* 已经做好专属特效的系列（Kris 2026-11-28） */
      else if(!dgFxReady(e)){ const pr=DG_FXP[t]||DG_FXP.一般, base=[pr[sp?1:0],pr[sp?0:1]].find(i=>FXF[i])||Object.keys(MV).map(Number).find(i=>i<1000&&FXF[i]&&MV[i][1]===t&&MV[i][2]>0);
      if(base){ FXF[mid]=FXF[base]; if(FXDUR[base]) FXDUR[mid]=FXDUR[base]; } }
      DGREG.mvs.push(mid); });
    const b6=dgBase6(e).b;
    const t1=tys[0]||(e.at==='病毒种'?'恶':'一般'), t2=tys[1]&&tys[1]!==t1?tys[1]:'';
    SP[id]=[e.zh,e.en,t1,e.st==='究极体'?4:(e.st==='完全体'||e.st==='混合体')?3:2,b6[0],b6[1],b6[2],b6[5],t2,0,0]; BASE6[id]=b6;
    LS[id]=mvs.map(m=>[1,m]);   /* 只用自己的必杀技，不补宝可梦的招式（Kris 2026-11-29） */
    const src=dgSrc(e), fr=await dgFlip(src,e.st,false), bk=await dgFlip(src,e.st,true);
    SPR[id]=fr; SPRS[id]=fr; SPB[id]=bk; SPBS[id]=bk; SPHI.set(fr,DG_K); SPHI.set(bk,DG_K); DGREG.ids.push(id); }
  LGC.re=null; LGC.cache.clear(); }   /* 战斗记录上色的名字/招式表要重建，不然数码宝贝的名字和招式没颜色（Kris 2026-11-29） */
function dgUnregister(){ if(!DGREG) return; LGC.re=null; LGC.cache.clear(); (DGREG.ct||[]).forEach(([S2,n])=>S2.delete(n)); DGREG.ids.forEach(id=>{ [SPR[id],SPB[id]].forEach(u=>{ if(!u) return; const t=SPTRIM.get(u); SPHI.delete(u); SPTRIM.delete(u); if(t){ SPHI.delete(t); SPTRIM.delete(t); } }); [SP,BASE6,LS,SPR,SPRS,SPB,SPBS].forEach(T=>{ delete T[id]; }); if(S.seen) delete S.seen[id]; });
  DGREG.mvs.forEach(m=>{ if(MVS[m]&&MVS[m].k==='prot') delete MVS[m]; delete MV2[m]; delete MV[m]; delete FXF[m]; delete FXDUR[m]; delete FXTY[m]; delete FXCHG[m]; SPECIAL.delete(m); }); DGREG=null; }
let DGRUN=null;   /* 进行中的测试对战：{team:原本的队伍} */
async function dgStart(cfg,mine,foes,lv,flv){ if(DGRUN) return toast('上一场测试对战还没结束');
  const pk=DGB.side==='p', team=pk?S.team.map(mon).filter(m=>m&&!isBusy(m)):[];
  if(pk&&!team.length) return toast('队伍里没有能上场的宝可梦');
  if(!pk&&!mine.length) return toast('先选我方的数码宝贝');
  if(!foes.length) return toast('先选对手');
  await dgRegister([...new Set([...(pk?[]:mine),...foes.map(f=>f.e)])]);
  S.mons=S.mons.filter(m=>!m.test); S.nuid=Math.max(S.nuid||0,...S.mons.map(m=>m.uid+1));
  const tms=pk?team.map(m=>{ const c=JSON.parse(JSON.stringify(m)); c.uid=S.nuid++; c.test=1; ['hpr','pp','sta','slpT','toxN','fav','ms','sig'].forEach(k=>delete c[k]); return c; })
    :mine.map(e=>({uid:S.nuid++,id:dgSid(e),lv,exp:0,g:'N',mv:LS[dgSid(e)].map(x=>x[1]).slice(0,4),test:1,dg:1}));
  S.mons.push(...tms); const old=S.team.slice(); S.team=tms.map(m=>m.uid); DGRUN={team:old};
  startBattle({unit:'数码宝贝',...cfg,kind:'npc',test:1,wildEnt:cfg.trainer?0:1,noPop:true,reward:null,foes:foes.map(f=>({id:dgSid(f.e),lv:f.lv,hpm:f.hpm||1,sm:f.sm||1})),foe:{id:dgSid(foes[0].e),lv:foes[0].lv}});
  S.team=old; if(!B||!B.cfg||!B.cfg.test){ dgCleanup(); } }
function dgCleanup(){ if(!DGRUN) return; if(B&&B.cfg&&B.cfg.test) B=null; S.team=DGRUN.team.filter(u=>S.mons.some(m=>m.uid===u&&!m.test)); DGRUN=null; S.mons=S.mons.filter(m=>!m.test); dgUnregister(); save(); if(tab==='digi') rDigi(); }
setInterval(()=>{ if(DGRUN&&$('#modal').hidden) dgCleanup(); },500);   /* 对战框关掉就收拾 */
/* 测试对战：赢了不给经验奖励、不算战绩；输了不扣钱 */
{ const _w=bWin; bWin=function(){ const b=B; if(b&&b.cfg&&b.cfg.test){ saveActive(); b.log.push('胜利！'); b.log.push('测试对战：不给经验和奖励，也不算战绩。'); b.over='end'; return bRender(); } return _w.apply(this,arguments); }; }
/* 选数码宝贝的下拉：有图的才列；Boss 页只列究极体 */
let DGB={side:'d',me:['agumon','gabumon',''],mlv:50,foe:['devimon','',''],flv:50};
let DGBS={id:'omnimon',lv:70,hp:5};
const dgHas=e=>!!DIGI_IMG[e.id];
const dgOpts=(v,filt,empty)=>`${empty?`<option value="">（空）</option>`:''}${DIGI.filter(e=>dgHas(e)&&(!filt||filt(e))).map(e=>`<option value="${e.id}" ${v===e.id?'selected':''}>No.${String(e.n).padStart(3,'0')} ${e.zh}（${e.st}）</option>`).join('')}`;
const dgPick=(k,i,v,filt)=>{ const e=DIGI.find(x=>x.id===v); return `<div class="dgpick"><div class="dgpv">${e?dgImg(e,56):'<div class="dgq" style="width:40px;height:40px;font-size:18px;line-height:40px">＋</div>'}</div><select data-dgp="${k}:${i}" aria-label="${k==='me'?'我方':'对手'}第 ${i+1} 只">${dgOpts(v,filt,i>0)}</select></div>`; };
const dgSide=()=>`<div class="dgsd"><b>我方</b><div class="row" style="gap:6px"><button class="btn fchip ${DGB.side==='d'?'on':'alt'}" data-dgs="d">数码宝贝</button><button class="btn fchip ${DGB.side==='p'?'on':'alt'}" data-dgs="p">我的宝可梦队伍</button></div>
  ${DGB.side==='d'?`<div class="dgpicks">${[0,1,2].map(i=>dgPick('me',i,DGB.me[i])).join('')}</div><label class="dglv">等级 <input type="number" min="1" max="100" value="${DGB.mlv}" data-dgl="mlv"></label>`:`<div class="muted">用现在的队伍（${S.team.map(mon).filter(Boolean).map(m=>SP[m.id][0]).join('、')||'没有宝可梦'}）。对战用的是复制品，HP、PP、经验都不会变。</div>`}</div>`;
const dgNote='<div class="muted dgnote">测试用：不给经验和奖励、不算战绩，输了也不扣钱。数码宝贝的种族值和招式威力是按阶段自动算的。数码宝贝没有属性弱点：不管被什么属性的招式打，都是普通效果。</div>';
function dgBindCommon(){ dgTabBind();
  document.querySelectorAll('[data-dgs]').forEach(b=>b.onclick=()=>{ DGB.side=b.dataset.dgs; rDigi(); });
  document.querySelectorAll('[data-dgp]').forEach(s=>s.onchange=()=>{ const [k,i]=s.dataset.dgp.split(':'); if(k==='boss') DGBS.id=s.value; else DGB[k][+i]=s.value; rDigi(); });
  document.querySelectorAll('[data-dgl]').forEach(x=>x.onchange=()=>{ const v=Math.max(1,Math.min(100,parseInt(x.value)||1)); if(x.dataset.dgl==='blv') DGBS.lv=v; else DGB[x.dataset.dgl]=v; x.value=v; }); }
const dgSel=a=>a.map(id=>DIGI.find(e=>e.id===id)).filter(e=>e&&dgHas(e));
function dgBattlePage(){
  $('#main').innerHTML=`<section class="panel">${dgTabs()}<div class="card dgh"><h2 style="margin:0 0 4px">数码宝贝 · 对战 <span class="tag">测试</span></h2>${dgNote}</div>
   <div class="card dgbt">${dgSide()}
    <div class="dgsd"><b>对手</b><div class="dgpicks">${[0,1,2].map(i=>dgPick('foe',i,DGB.foe[i])).join('')}</div><label class="dglv">等级 <input type="number" min="1" max="100" value="${DGB.flv}" data-dgl="flv"></label></div>
    <div class="row"><button class="btn" id="dggo">开始对战</button></div></div></section>`;
  dgBindCommon();
  $('#dggo').onclick=()=>{ const fo=dgSel(DGB.foe); dgStart({title:`数码宝贝对战（测试）`,tag:'数码宝贝对战'},dgSel(DGB.me),fo.map(e=>({e,lv:DGB.flv})),DGB.mlv); }; }
function dgBossPage(){ const isM=e=>e.st==='究极体'; if(!DIGI.some(e=>e.id===DGBS.id&&isM(e)&&dgHas(e))) DGBS.id=(DIGI.find(e=>isM(e)&&dgHas(e))||{}).id;
  const e=DIGI.find(x=>x.id===DGBS.id);
  $('#main').innerHTML=`<section class="panel">${dgTabs()}<div class="card dgh"><h2 style="margin:0 0 4px">数码宝贝 · 世界 Boss <span class="tag">测试</span></h2>${dgNote}</div>
   <div class="card dgbt"><div class="dgsd"><b>Boss（究极体）</b><div class="dgboss"><div class="dgbv">${e?dgImg(e,120):''}</div><div><select data-dgp="boss:0" aria-label="Boss">${dgOpts(DGBS.id,isM,false)}</select>
     <label class="dglv">等级 <input type="number" min="1" max="100" value="${DGBS.lv}" data-dgl="blv"></label><div class="muted" style="margin-top:6px">血量是一般的 ${BOSS_HP} 倍、能力 ×${BOSS_STAT}，和宝可梦世界 Boss 一样；像野外一样出场。</div></div></div></div>
    ${dgSide()}<div class="row"><button class="btn" id="dggo">挑战 Boss</button></div></div></section>`;
  dgBindCommon();
  $('#dggo').onclick=()=>{ const b=DIGI.find(x=>x.id===DGBS.id); if(!b) return; dgStart({title:`世界 Boss（测试） · ${b.zh}`,tag:'世界 Boss（测试）'},dgSel(DGB.me),[{e:b,lv:DGBS.lv,hpm:BOSS_HP,sm:BOSS_STAT}],DGB.mlv); }; }
/* ---------- 驯兽师（Kris 2026-11-29）：数码宝贝主角团，第一部到第四部。先不放人物图，用名字和徽章颜色做卡片；点开可以跟他们对战（测试对战，像训练家一样开场） ---------- */
const DG_TM=[
 [1,'八神太一','勇气','#f08a1c','被选召的孩子的领队，冲劲十足，和亚古兽一起站在最前面。',['agumon','greymon','metalgreymon','wargreymon']],
 [1,'石田大和','友情','#2f78d8','个性冷静、重视弟弟阿武，和加布兽是互相信赖的搭档。',['gabumon','garurumon','weregarurumon','metalgarurumon']],
 [1,'武之内空','爱心','#e0443a','温柔又可靠的大姐头，和比丘兽一起照顾大家。',['biyomon','birdramon','garudamon','phoenixmon']],
 [1,'泉光子郎','知识','#8a52c8','电脑高手，对数码世界的谜团最有兴趣，搭档是甲虫兽。',['tentomon','kabuterimon','megakabuterimon','herculeskabuterimon']],
 [1,'太刀川美美','纯真','#3fae4a','天真坦率的大小姐，和巴鲁兽一起用笑容打动别人。',['palmon','togemon','lillymon','rosemon']],
 [1,'城户丈','诚实','#8c98a8','队里最年长、最有责任感的人，和哥玛兽一起守护大家。',['gomamon','ikkakumon','zudomon','vikemon']],
 [1,'高石武','希望','#e8be2a','大和的弟弟，从爱哭鬼成长为能带来希望的人，搭档是巴达兽。',['patamon','pegasusmon','angemon','magnaangemon','seraphimon']],
 [1,'八神光','光明','#ef86b6','太一的妹妹，第八个被选召的孩子，和迪路兽心意相通。',['salamon','gatomon','nefertimon','angewomon','magnadramon']],
 [2,'本宫大辅','奇迹','#2a62d8','继承了勇气与友情的新领队，热血冲动，搭档是 V仔兽。',['veemon','flamedramon','raidramon','exveemon','magnamon']],
 [2,'一乘寺贤','温柔','#5b4592','曾经是数码帝王，后来找回温柔的天才少年，搭档是虫虫兽。',['wormmon','stingmon']],
 [2,'井之上京','爱心与纯真','#d0609a','爱说话又有行动力的电脑迷，搭档是麻鹰兽。',['hawkmon','halsemon','shurimon','aquilamon']],
 [2,'火田伊织','知识与诚实','#c4943a','学剑道的小学生，认真又固执，搭档是穿山兽。',['armadillomon','digmon','submarimon','ankylomon']],
 [3,'松田启人','驯兽师','#e0402e','把自己画的数码宝贝变成真的，基尔兽就是他的创作。',['guilmon','growmon','megalogrowmon','dukemon','dukemoncrimsonmode']],
 [3,'牧野留姬','驯兽师','#7a5cc8','数码宝贝卡片游戏的女王，个性高傲，搭档是狐狸兽。',['renamon','kyubimon','taomon','sakuyamon']],
 [3,'李健良','驯兽师','#36a35a','不喜欢打斗、讲道理的少年，和梗犬兽是好朋友。',['terriermon','galgomon','rapidmon','saintgalgomon']],
 [3,'秋山辽','驯兽师','#2f5a98','传说中的驯兽师，实力很强，搭档是单角龙兽。',['monodramon','cyberdramon','justimon']],
 [3,'加藤树莉','驯兽师','#e0a03a','开朗又坚强的女孩，搭档是狮子兽。',['leomon']],
 [3,'李小春','驯兽师','#e889b0','健良的妹妹，和垂耳兔兽一起长大。',['lopmon','andiramon_2']],
 [3,'盐田博和','驯兽师','#7a8a9a','启人的同学，爱玩卡片游戏，搭档是守卫机器人兽。',['guardromon']],
 [3,'北川健太','驯兽师','#5ab0d8','启人的同学，个性胆小，搭档是海天使兽。',['marinangemon']],
 [4,'神原拓也','火之斗士','#e8602a','继承火之斗士之魂，自己变成数码宝贝战斗。',['agnimon','vritramon','aldamon','kaisergreymon']],
 [4,'源辉二','光之斗士','#3a86e0','继承光之斗士之魂，个性孤僻但很重视同伴。',['wolfmon','garummon','beowolfmon','magnagarurumon']],
 [4,'织本泉','风之斗士','#c47ade','继承风之斗士之魂，开朗又有主见。',['fairimon','shutumon','jetsilphymon']],
 [4,'柴山纯平','雷之斗士','#e2b828','继承雷之斗士之魂，队里个子最大的人。',['blitzmon','bolgmon','rhinokabuterimon']],
 [4,'冰见友树','冰之斗士','#62c2e2','继承冰之斗士之魂，队里年纪最小的成员。',['chackmon','blizzarmon','daipenmon']],
 [4,'木村辉一','暗之斗士','#5a3a72','辉二的哥哥，曾被操纵成为幽暗兽，后来继承暗之斗士之魂。',['louwemon','kaiserleomon','raihimon']]];
/* 人物图（Kris 2026-11-29 给的立绘，去背景、裁边，高 300 以内）；高石武、八神光用《02》的样子；《驯兽师》8 位、《无限地带》6 位同日补上 */
const DG_TM_IMG={};
const DG_TM_POS={'太刀川美美':'50% 19%;background-size:auto 440%','冰见友树':'50% 13%'};   /* 头像圈对准脸：美美的帽子很大，往下一点 */
const dgTmSrc=n=>DG_TM_IMG[n]?'data:image/webp;base64,'+DG_TM_IMG[n]:'';
const DG_TMS={0:'全部',1:'第一部《大冒险》',2:'第二部《02》',3:'第三部《驯兽师》',4:'第四部《无限地带》'};
let DGTM={s:0,i:0,lv:60};
const dgTmGiven=n=>['武之内','太刀川','一乘寺','井之上'].some(x=>n.startsWith(x))?n.slice(3):/^[泉李]/.test(n)?n.slice(1):n.slice(2);   /* 名字（不含姓），头像圈里放名字第一个字 */
const dgTmTeam=t=>t[5].map(id=>DIGI.find(e=>e.id===id)).filter(e=>e&&dgHas(e));
function dgTamerPage(){ const L=DG_TM.map((t,i)=>[t,i]).filter(([t])=>!DGTM.s||t[0]===DGTM.s); if(!L.some(([,i])=>i===DGTM.i)) DGTM.i=L.length?L[0][1]:0;
  const t=DG_TM[DGTM.i], tm=dgTmTeam(t), av=(t,z)=>dgTmSrc(t[1])?`<div class="tmav img" style="--c:${t[3]};width:${z}px;height:${z}px;background-image:url(${dgTmSrc(t[1])});${DG_TM_POS[t[1]]?'background-position:'+DG_TM_POS[t[1]]:''}" aria-hidden="true"></div>`:`<div class="tmav" style="--c:${t[3]};width:${z}px;height:${z}px;font-size:${Math.round(z*.42)}px" aria-hidden="true">${dgTmGiven(t[1])[0]}</div>`;
  $('#main').innerHTML=`<section class="panel">${dgTabs()}<div class="card dgh"><h2 style="margin:0 0 4px">数码宝贝 · 驯兽师 <span class="tag">测试</span></h2><div class="muted dgnote">数码宝贝动画第一部到第四部的主角团。点人物看资料，可以跟他们的伙伴数码宝贝对战：伙伴被打倒就进化成下一阶段，最后一个形态被打倒才算赢（测试对战：不给经验和奖励、不算战绩）。</div>
    <div class="row tmser" style="gap:6px;margin-top:8px">${Object.keys(DG_TMS).map(k=>`<button class="btn fchip ${DGTM.s===+k?'on':'alt'}" data-tms="${k}">${DG_TMS[k]}</button>`).join('')}</div></div>
   <div class="card tmdet" style="--c:${t[3]}"><div class="tmhd">${dgTmSrc(t[1])?`<img class="tmfull" src="${dgTmSrc(t[1])}" alt="${t[1]}">`:av(t,64)}<div><h3 style="margin:0">${t[1]}</h3><div class="row" style="gap:6px;margin-top:4px"><span class="tag">${DG_TMS[t[0]]}</span><span class="tmcrest">${t[0]===3?'驯兽师':t[0]===4?'斗士之魂 · '+t[2].replace('之斗士',''):'徽章 · '+t[2]}</span></div></div></div>
     <p style="margin:8px 0">${t[4]}</p><b>${t[0]===4?'斗士之魂进化':'伙伴数码宝贝'}</b><div class="tmteam">${tm.map(e=>`<div class="tmmon" data-dg="${e.id}" role="button" tabindex="0" aria-label="${e.zh}">${dgImg(e,56)}<span>${e.zh}</span><small class="muted">${e.st}</small></div>`).join('')}</div>
     <div class="dgbt" style="margin-top:10px">${dgSide()}<div class="dgsd"><b>对手</b><div class="muted">${tm[0]?tm[0].zh:''} 一路进化 ${Math.max(0,tm.length-1)} 次</div><label class="dglv">等级 <input type="number" min="1" max="100" value="${DGTM.lv}" data-tml="1"></label></div>
     <div class="row"><button class="btn" id="tmgo">跟 ${t[1]} 对战</button></div></div></div>
   <div class="tmgrid">${L.map(([x,i])=>`<button class="tmcard ${i===DGTM.i?'on':''}" data-tmi="${i}" style="--c:${x[3]}">${av(x,40)}<span class="tmnm"><b>${x[1]}</b><small>${x[0]===3?'驯兽师':x[0]===4?x[2]:'徽章 · '+x[2]}</small></span><span class="tmsp">${dgTmTeam(x).slice(0,1).map(e=>dgImg(e,40)).join('')}</span></button>`).join('')}</div></section>`;
  dgBindCommon();
  document.querySelectorAll('[data-tms]').forEach(b=>b.onclick=()=>{ DGTM.s=+b.dataset.tms; dgTamerPage(); });
  document.querySelectorAll('[data-tmi]').forEach(b=>b.onclick=()=>{ DGTM.i=+b.dataset.tmi; dgTamerPage(); const d=document.querySelector('.tmdet'); if(d) d.scrollIntoView({block:'nearest',behavior:'smooth'}); });
  document.querySelectorAll('.tmmon[data-dg]').forEach(b=>{ b.onclick=()=>dgDetail(b.dataset.dg); b.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); dgDetail(b.dataset.dg); } }; });
  { const x=document.querySelector('[data-tml]'); if(x) x.onchange=()=>{ DGTM.lv=Math.max(1,Math.min(100,parseInt(x.value)||1)); x.value=DGTM.lv; }; }
  $('#tmgo').onclick=()=>{ const T=DG_TM[DGTM.i], fo=dgTmTeam(T).slice(-6); if(!fo.length) return toast('这位驯兽师的数码宝贝还没有图'); dgStart({title:`驯兽师 · ${T[1]}`,tag:'驯兽师对战',trainer:T[1],av:dgTmSrc(T[1])?`<img src="${dgTmSrc(T[1])}" alt="${T[1]}" style="width:60px;height:96px;object-fit:contain;image-rendering:auto;flex:none">`:null,intro:`驯兽师 ${T[1]} 想要对战！`,unit:'数码宝贝',evo:1},dgSel(DGB.me),fo.map(e=>({e,lv:DGTM.lv})),DGB.mlv); }; }
{ const st=document.createElement('style'); st.textContent=`
.tmav.img{background-color:color-mix(in srgb,var(--c) 22%,#fff);background-repeat:no-repeat;background-size:auto 330%;background-position:50% 3%}.tmfull{height:180px;width:auto;flex:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}
.tmav{border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-weight:700;flex:none;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35);text-shadow:0 1px 2px rgba(0,0,0,.35)}
.tmgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;margin-top:10px}
.tmcard{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--line);border-left:5px solid var(--c);border-radius:8px;background:var(--card);color:var(--ink);font:inherit;text-align:left;cursor:pointer;min-width:0}
.tmcard.on{box-shadow:0 0 0 2px var(--c)}.tmcard:hover{background:color-mix(in srgb,var(--c) 8%,var(--card))}
.tmnm{display:flex;flex-direction:column;min-width:0;flex:1}.tmnm b,.tmnm small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tmnm small{color:var(--muted,#777)}
.tmsp{flex:none;width:40px;height:40px;display:grid;place-items:center}
.tmdet{border-top:5px solid var(--c)}.tmhd{display:flex;gap:12px;align-items:center}
.tmcrest{font-size:12px;padding:1px 8px;border-radius:10px;background:var(--c);color:#fff}
.tmteam{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.tmmon{display:flex;flex-direction:column;align-items:center;gap:2px;width:84px;padding:6px 2px;border:1px solid var(--line);border-radius:8px;cursor:pointer;text-align:center;font-size:12px}
.tmmon:hover{border-color:var(--c)}.tmmon span{line-height:1.2}`; document.head.appendChild(st); }
{ const st=document.createElement('style'); st.textContent=`
.dgh .tag{vertical-align:middle;font-size:12px}
.dgf{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}.dgf select,.dgf input{padding:6px 8px;border:1px solid var(--line);border-radius:6px;font:inherit;background:var(--card);color:var(--ink)}.dgf input{width:170px}
.pulls.dgg{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}
.pull.dgcard{cursor:pointer;height:auto;min-height:176px}
.dgp{height:96px;display:flex;align-items:flex-end;justify-content:center;flex:none}
.pull.dgcard img.dgi,.dgi{image-rendering:pixelated;max-width:none;object-fit:contain;flex:none}
.dgq{width:64px;height:64px;border-radius:50%;background:#e7e2cc;color:#9a9277;font:700 30px/64px var(--sans);text-align:center}
.dga-疫苗种{background:#dff1ff;color:#1d5f95}.dga-数据种{background:#e9f7df;color:#3d7026}.dga-病毒种{background:#f6e2f3;color:#7b2a6e}.dga-自由种{background:#f3efd9;color:#6a5a25}.dga-可变{background:#fde6db;color:#9a3f17}
.dgds{line-height:1.75;font-size:13.5px}
/* 介绍太长时只在介绍框里滚动：高度跟左边图片/中间资料那一行一样高，不撑高整个弹窗（Kris 2026-11-29） */
.pd-right:has(.dgds){display:flex;flex-direction:column;min-height:0}
.pd-right .dgds{flex:1 1 auto;height:0;min-height:200px;overflow-y:auto;padding-right:6px;overscroll-behavior:contain}
@media(max-width:900px){.pd-right .dgds{height:auto;min-height:0;max-height:260px}}
.dgart .dgq{width:120px;height:120px;font-size:56px;line-height:120px;background:#fff8}
.pd-art.dgart img.dgi{object-fit:contain}
/* 必杀技列表：栏宽直接写在每一行的 style 上（Kris 2026-11-21：有的浏览器里共用的 .dx-lr 栏宽盖过了这里，招式名被挤成几行、和说明叠在一起），手机再用 !important 改成说明放下一行 */
@media (max-width:600px){.dx-lr.dgmvr{grid-template-columns:28px 56px minmax(0,1fr)!important}.dx-lr.dgmvr>b,.dx-lr.dgmvr>.ty{grid-row:span 2}.dx-lr.dgmvr>small{grid-column:3;text-align:left!important}.dx-lr.dgmvr>span:nth-of-type(2){white-space:normal!important}}
.dgevl{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:8px}.dgevl>b{flex-basis:100%;font-size:13px}
.pd-chain.dgchain{height:auto;min-height:80px;padding:4px 0;overflow-y:visible}   /* 进化路线多行时不能被固定高度切掉（Kris 2026-11-29） */.dgchain .pd-ek.many{grid-template-columns:repeat(2,auto)}.dgchain .pd-en{min-width:60px}.pd-ball{display:inline-flex;vertical-align:-3px;margin-right:6px}.pd-ball img{image-rendering:pixelated;width:26px;height:26px}   /* 宝可梦详情：用什么球捕获的（Kris 2026-12-23） */
.pd-en .pd-rg{font-size:.85em;color:var(--ink2);font-weight:600}.dgchain .pd-en b{white-space:nowrap}
.dgev{display:flex;align-items:center;gap:6px;padding:4px 10px 4px 4px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:inherit;cursor:pointer}
.dgev .dgq{width:36px;height:36px;font-size:18px;line-height:36px}.dgev small{display:block;color:var(--ink2);font-size:11px}
.dgev:hover{border-color:var(--leaf)}
.dgtabs{gap:6px;margin-bottom:10px}.dgtabs small{font-size:11px;opacity:.75}
.dgbt{display:grid;gap:14px}.dgsd{display:grid;gap:8px}.dgsd>b{font-size:15px}
.dgpicks{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}.dgpick{display:flex;align-items:center;gap:8px;padding:6px 10px;border:1px solid var(--line);border-radius:12px;background:var(--card);min-width:0}.dgpick select{flex:1;min-width:0;max-width:100%}.dgboss select{max-width:100%}
.dgpv{width:60px;height:60px;display:flex;align-items:center;justify-content:center}
.dgpick select,.dgboss select,.dglv input{padding:6px 8px;border:1px solid var(--line);border-radius:6px;font:inherit;background:var(--card);color:var(--ink)}
.dglv{display:inline-flex;align-items:center;gap:6px}.dglv input{width:76px}
.dgboss{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.dgbv{width:140px;height:140px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:radial-gradient(#fff8 0,#0000 70%),linear-gradient(160deg,#b07acc,#3b2a5c)}
.dgnote{margin-top:4px}`; document.head.appendChild(st); }
/* ===== 第二十一阶段结束 ===== */
/* 数码宝贝不受特性、天气的不利影响（Kris 2026-11-29）：只取消对数码宝贝不利的部分，宝可梦自己的加成保留。
   · 数码宝贝出招时：对方宝可梦的特性都不算（引火 / 飘浮 / 蓄电 / 厚脂肪 / 多重鳞片、粗糙皮肤这类反伤…）；
     天气只在有利时才算（大晴天的火招照样 ×1.5），会削弱的（大雨里的火招、沙暴给岩石属性的特防、雪给冰属性的防御）就当没有天气
   · 宝可梦打数码宝贝时：宝可梦自己的特性和天气加成照算（大力士、大雨里的水招都正常）
   · 威吓、沙暴 / 冰雹伤害、异常状态、混乱、着迷、寄生种子：数码宝贝本来就不会中（在各自的地方挡掉）
   放在最后，包住所有其他的包装 */
{ const isDg=o=>!!(o&&isDgId(o.id)), fld=()=>B||D||null;
  const badWx=(a,d,sh)=>{ const F=fld(), w=F&&F.wx; if(!w||!sh) return false; const sp=SPECIAL.has(sh.id), ty=sh.type||(MV[sh.id]||[])[1];
    if((wxMult(ty)??1)<1) return true; if(w==='sand'&&sp&&hasTy(d,'岩石')) return true; if(w==='snow'&&!sp&&hasTy(d,'冰')) return true; return false; };
  const run=(f,self,args,noWx)=>{ const F=fld(), w0=F?F.wx:undefined, nb=window.__dgNoAb; window.__dgNoAb=1; if(noWx&&F&&w0) F.wx=null;
    try{ return f.apply(self,args); } finally{ window.__dgNoAb=nb; if(noWx&&F&&w0&&F.wx==null) F.wx=w0; } };
  const _dm=dmg; dmg=function(a,d,sh){ return isDg(a)?run(_dm,this,arguments,badWx(a,d,sh)):_dm.apply(this,arguments); };
  const _hb=hitBy; hitBy=function(att){ return isDg(att)?run(_hb,this,arguments,false):_hb.apply(this,arguments); };
  const _dh=dHit; dHit=function(att){ return isDg(att)?run(_dh,this,arguments,false):_dh.apply(this,arguments); }; }
/* 保险（Kris 2026-11-18）：弹窗打开了、内容却没画出来（中途出错）时，不要留下一个空白框挡住画面——直接关掉 */
(function(){ const md=document.getElementById('modal'), bt=document.getElementById('battle'); if(!md||!bt) return;
  const chk=()=>{ if(!md.hidden&&!bt.children.length&&!bt.textContent.trim()){ md.hidden=true; console.warn('空白弹窗已自动关闭'); try{ evoAsking=null; tmPopFor=null; sigPopFor=null; }catch(e){} } };
  new MutationObserver(()=>requestAnimationFrame(()=>requestAnimationFrame(chk))).observe(md,{attributes:true,attributeFilter:['hidden']});
  setInterval(chk,1500); })();



/* ---------- 特性补全（第四批，Kris 2026-12-04）：真人对战准备阶段能选的特性里，原本只显示说明、对战里没效果的补上 ----------
   伤害：活力、斗争心、狙击手、超幸运、不仁不义、软弱、中毒激升、受热激升、分析、蹲守、钢能力者、搬岩、庞克摇滚、湿润之声、一般皮肤、大将、古代活性、夸克充能、
         神奇鳞片、毛茸茸、草之毛皮、风力发电、慢启动、纯朴、无关天气、乘风、心灵感应、蓄电池、能量点
   命中：活力、蹒跚、锐利目光、纯朴、奇迹皮肤；先制：疾风之翼、先行治疗；挡先制招式：女王的威严、鲜艳之躯、尾甲
   能力：怪力钳、健壮胸肌、锐利目光、单纯、镜甲、跟风、同台共演、花幕；异常状态：叶子防守、绝对睡眠、甜幕、花幕、腐蚀；变化招式：黄金之躯、芳香幕、吸盘
   行动：懒惰、早起；回合结束：蜕皮、湿润之躯；速度：飞毛腿、轻装、慢启动、冲浪之尾、古代活性、夸克充能、无关天气
   被打中：诅咒之躯、木乃伊、游魂、甩不掉的气味、灭亡之躯、愤怒甲壳、棉絮、吐沙、掉出种子、风力发电、乘风、毒满地、污泥浆；打倒对手：异兽提升
   出场：危险预知、预知梦、察觉、紧张感、无关天气、除障、款待、变身者、化学变化气体、看门犬、磁力、沙穴、青草制造者、精神制造者，以及所有天气特性（日照、扬沙、降雪……不再只看宝可梦种类）
   螺旋尾鳍、坚毅（无视吸引招式）：这个游戏没有「吸引招式」，本来就照规则。还做不到 / 原作在对战里就没效果的，准备阶段会标「对战无效果」（见 AB_NOFX） ---------- */
const AB4_K={atk:5,def:6,spa:8,spd:9,spe:7};
const ab4Snd=sh=>!!sh&&/(声|歌|吼|叫|嚎|鸣|音|唱|喊|啸|噪|呐)/.test((MV[sh.id]||[''])[0]);
const ab4Wind=sh=>!!sh&&/风/.test((MV[sh.id]||[''])[0])&&sh.id!==366;   /* 顺风不算攻击，但原作也算风招式：乘风照样吸收；366 顺风让它照常生效 */
const ab4Top=o=>Object.keys(AB4_K).reduce((b,k)=>stat(o,AB4_K[k])>stat(o,AB4_K[b])?k:b,'atk');
const ab4Ter=()=>{ const f=XF(); return f&&f.ter; };
const ab4Pdx=o=>{ const a=abOf(o); return (a===281&&(['sun','hsun'].includes(wxNow())||o.__bst))||(a===282&&(ab4Ter()==='ele'||o.__bst))?ab4Top(o):null; };   /* o.__bst：驱劲能量 */   /* 古代活性 / 夸克充能：最高的那项能力提高 */
const ab4Cloud=()=>fcActive().some(o=>abOf(o)===13||abOf(o)===76);   /* 气闸（76）和无关天气一样 */   /* 无关天气：天气的影响消失 */
const ab4Side=o=>{ const b=fcSt(); if(!b) return []; if(b===B) return [o]; const mine=fcMine(o); return mine?dAlive('m').map(([pi])=>D.party[pi].me):dAlive('f').map(([fi])=>D.foes[fi]); };
const ab4Ally=o=>ab4Side(o).filter(x=>x!==o);
const ab4Fainted=o=>{ const b=fcSt(); if(!b) return 0; const mine=fcMine(o); return b===B?(mine?B.party.filter(p=>p.mh<=0).length:B.foes.filter(f=>f.fh<=0).length):(mine?D.party.filter(p=>p.mh<=0).length:D.foes.filter(f=>f.fh<=0).length); };
const AB4_HEAL=new Set([105,135,208,234,235,236,256,303,355,361,456,461,505,666,312,215,273,456,659,668,577,141,202,409,532,570,577,613,668,795]);   /* 先行治疗：回复类招式（含吸取） */
/* 准备阶段标「对战无效果」：原作在对战里就没效果（冒险用）、要带道具 / 树果才会发动（对战里不能带）、还做不到的 */
const AB_NOFX={53:'冒险用',118:'冒险用',237:'冒险用',222:'冒险用',50:'冒险用',35:'冒险用',
  82:'要带树果',167:'要带树果',247:'要带树果',139:'要带树果',127:'影响树果',124:'要带道具',180:'要带道具',60:'要带道具',103:'要带道具',
  149:'暂未生效',193:'暂未生效',194:'暂未生效',216:'暂未生效',223:'暂未生效'};

/* 伤害 */
{ const _dm=dmg; dmg=function(a,d,sh){ if(!a||!d||!sh||sh._ab4||!sh.pow) return _dm.apply(this,arguments);
    const aa=abOf(a), da=abOf(d), sp=SPECIAL.has(sh.id), est=!!window.__est; let s={...sh,_ab4:1}, k=1;
    if(da===274&&ab4Wind(s)) return {d:0,m:0,ab:274};   /* 乘风：风招式无效 */
    if(da===140&&ab4Ally(d).includes(a)) return {d:0,m:0,ab:140};   /* 心灵感应：同伴的招式打不到 */
    if(aa===96&&s.type!=='一般'){ s.type='一般'; s._sk=1; }   /* 一般皮肤 */
    if(aa===204&&ab4Snd(s)) s.type='水';   /* 湿润之声 */
    if(aa===55&&!sp) k*=1.5;
    if(aa===79&&a.g&&d.g&&a.g!=='N'&&d.g!=='N') k*=a.g===d.g?1.25:.75;
    if(aa===129&&hpR(a)<=.5) k*=.5;
    if(aa===137&&!sp&&(a.sta==='psn'||a.sta==='tox')) k*=1.5; if(aa===138&&sp&&a.sta==='brn') k*=1.5;
    if(aa===148&&d._actT===XT) k*=1.3; if(aa===198&&d._entT===XT) k*=2;
    if(aa===200&&s.type==='钢') k*=1.5; if(aa===276&&s.type==='岩石') k*=1.5;
    if(aa===244&&ab4Snd(s)) k*=1.3; if(da===244&&ab4Snd(s)) k*=.5;
    if(aa===293) k*=1+.1*Math.min(5,ab4Fainted(a));
    { const t=ab4Pdx(a); if(t===(sp?'spa':'atk')) k*=1.3; const u=ab4Pdx(d); if(u===(sp?'spd':'def')) k/=1.3; }
    if(da===63&&d.sta&&!sp) k/=1.5;
    if(da===218){ if(abContact(s,sp)) k*=.5; if(s.type==='火') k*=2; }
    if(da===179&&!sp&&ab4Ter()==='grass') k/=1.5;
    if(a._chg277&&s.type==='电'){ k*=2; if(!est) a._chg277=0; }
    if(aa===112&&!sp&&XT-(a._entT||0)<5) k*=.5;
    ab4Ally(a).forEach(x=>{ const xa=abOf(x); if(xa===217&&sp) k*=1.3; if(xa===249) k*=1.3; });
    /* 纯朴：无视对手的能力变化；无关天气：算伤害时当作没有天气 */
    const sv=[]; const z=(o,ks)=>{ if(o.stg&&ks.some(x=>o.stg[x])){ sv.push([o,o.stg]); o.stg={...o.stg}; ks.forEach(x=>{ o.stg[x]=0; }); } };
    if(aa===109) z(d,['def','spd']); if(da===109) z(a,['atk','spa']);
    const fb=fcSt(), wx0=fb&&fb.wx, cl=wx0&&ab4Cloud(); if(cl) fb.wx=null;
    let r; try{ r=_dm.call(this,a,d,s); } finally{ sv.forEach(([o,st])=>{ o.stg=st; }); if(cl) fb.wx=wx0; }
    if(r.d>0&&!r.crit&&![4,75].includes(da)&&((aa===196&&(d.sta==='psn'||d.sta==='tox'))||(aa===105&&Math.random()<.125))) r={...r,d:Math.floor(r.d*1.5),crit:true};
    if(r.d>0&&r.crit&&aa===97) r={...r,d:Math.floor(r.d*1.5)};
    if(k!==1&&r.d>0) r={...r,d:Math.max(1,Math.floor(r.d*k))};
    return r; }; }
/* 远隔：招式不算接触（abContact 是常量，借 NOCONTACT 暂时把这一招算成不接触） */
const ab4NoCt=(att,sh,fn)=>{ const n=att&&abOf(att)===203&&sh&&(MV[sh.id]||[''])[0]; if(!n||NOCONTACT.has(n)) return fn(); const sp=SPCONTACT.has(n); NOCONTACT.add(n); if(sp) SPCONTACT.delete(n); try{ return fn(); } finally{ NOCONTACT.delete(n); if(sp) SPCONTACT.add(n); } };
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh){ const a=arguments; return ab4NoCt(att,sh,()=>_ah.apply(this,a)); }; }
{ const _dm=dmg; dmg=function(a,d,sh){ const x=arguments; return ab4NoCt(a,sh,()=>_dm.apply(this,x)); }; }

});
