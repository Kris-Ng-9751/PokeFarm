/* 我的宝可梦牧场 · 传说宝可梦挑战、霸主挑战、讨伐战
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('15-challenge#1',function(){
/* 每只神兽 / 幻兽都有对应的变身（Kris 2026-11-26）：开场就变（和世界 Boss 一样）。
   有 Mega（含原始回归）的就 Mega（超梦随机 X / Y）；无极汰那 无极巨化；伽勒尔能极巨化的就极巨化；其余太晶化（属性挑能抵消自己弱点的） */
function lgcForm(id){ if(id===890) return {k:'etm'}; const fs=MEGA[id]; if(fs&&fs.length) return {k:'mega',f:fs[Math.floor(Math.random()*fs.length)]};
  if(SP[id][9]===8&&!NODYN.has(id)) return {k:'dyn'}; return {k:'tera',t:lgcTera(id)}; }
/* 太晶属性挑能抵消弱点的（Kris 2026-11-26）：看原本属性怕哪些属性，选一个能把这些弱点挡掉最多的太晶属性；
   先选原本的弱点一个都不剩（或剩最少）的，再比原本弱点打到新属性的倍数加总、新属性自己的弱点数量，同分取原本的属性 / 排前面的 */
const tm1=(a,d)=>{ const r=(CHART[a]||{})[d]; return r==null?1:r; };
function lgcTera(id){ const t0=[SP[id][2],SP[id][8]].filter(Boolean), weak=TYPES.filter(a=>t0.reduce((m,d)=>m*tm1(a,d),1)>1); if(!weak.length) return SP[id][2];
  let best=null; TYPES.forEach(T=>{ const left=weak.filter(a=>tm1(a,T)>1).length, sc=weak.reduce((x,a)=>x+tm1(a,T),0), nw=TYPES.filter(a=>tm1(a,T)>1).length, k=[left,sc,nw,t0.includes(T)?0:1]; if(!best||k.some((v,i)=>v!==best.k[i]&&k.slice(0,i).every((w,j)=>w===best.k[j])&&v<best.k[i])) best={T,k}; }); return best.T; }   /* 先比还剩几个弱点，再比倍数加总、新弱点数量 */
const LGC_EXTRA={7:[10169,10170,10171]};   /* 伽勒尔的样子的传说的鸟放在伽勒尔（Kris 2026-11-27） */
const lgcRegion=id=>{ if(LGC_BOSS.includes(id)) return LGC_BOSS.indexOf(id); for(const k in LGC_EXTRA) if(LGC_EXTRA[k].includes(id)) return +k; return SP[id][9]-1; };
const lgcList=ri=>{ const boss=LGC_BOSS[ri]; return [...Object.keys(SP).map(Number).filter(id=>id<=1025&&SP[id][10]>=2&&SP[id][9]===ri+1&&id!==boss&&!LG_MERGED.has(id)).sort((a,b)=>a-b),...(LGC_EXTRA[ri]||[])]; };
const lgcOpen=ri=>DEVALL()||!!S.champ[ri];
const lgcLeft=ri=>lgcList(ri).filter(id=>!LGC_NM.has(id)&&!((S.lgc||{})[id]||{}).c).length;   /* 大 Boss 要先打赢这个地区其他全部神兽 / 幻兽（Kris 2026-11-26） */
/* 奈克洛兹玛（Kris 2026-12-10）：基础、普通、困难分两阶段——第 1 阶段奈克洛兹玛，HP 打空后第 2 阶段随机合体成黄昏之鬃或拂晓之翼（HP 回满）。不另外开场变身 */
const LG2PH={800:[10155,10156],772:[773],489:[490],808:[809]}; const lg2ph=(f,id)=>{ const L=LG2PH[id]; if(!L) return false; f.nmPh=[f.id,L[Math.floor(Math.random()*L.length)]]; f.nmI=0; f.nmRnd=L; delete f.gm;
  if(LG_MERGE[id]){ const fm=lgcForm(LG_MERGE[id]); f.nmEvo=1; f.nmGm=[null,fm.k==='etm'?{k:'dyn'}:{k:fm.k,t:fm.t||null}]; }   /* 属性：空 → 银伴战兽、霏欧纳 → 玛纳霏：第 2 阶段进化后再变身（每个难度都是两阶段） */
  return true; };
function lgcFight(id){ const ri=lgcRegion(id); if(!lgcOpen(ri)) return toast(`先成为${TR.regions[ri].region_zh}冠军`); const isB=LGC_BOSS[ri]===id||LGC_NM.has(id); if(isB&&lgcLeft(ri)&&!DEVALL()) return toast(`先打赢这个地区其他 ${lgcLeft(ri)} 只传说宝可梦`); const R=LGC_RW[isB?'b':'n'], lv=LGC_LV[isB?'b':'n'];
  S.lgc=S.lgc||{}; const rec=S.lgc[id]||{}, first=!rec.c, dly=!first&&rec.d!==today();
  const arm=isB&&id===150, fo=arm?armorFoe(lv,{mv:legMoves(150,lv),ev:{}}):lgcFoe(id,lv)   /* 基础难度的盔甲超梦不加攻击 / 速度 252 努力值（Kris 2026-12-10） */; const ph2=!arm&&lg2ph(fo,id); if(isB) fo.__seal=1;   /* 关都大 Boss 是盔甲超梦 */
  startBattle({kind:'npc',tag:'传说宝可梦挑战',title:`${isB?'传说大 Boss':'传说宝可梦'} · ${SP[fo.id][0]}`,foe:{...fo},foes:[fo],reward:null,bossFmLate:arm||ph2?null:lgcForm(id),   /* 基础难度：开场不变身，第二回合才变身（Kris 2026-12-10） */
    onWin:()=>{ S.lgc=S.lgc||{}; const r=S.lgc[id]=S.lgc[id]||{}; let t; if(!r.c){ r.c=1; r.d=today(); give(R.first); t=`第一次打赢 ${SP[id][0]}！奖励：${rtext(R.first)}`; } else t=`打赢了 ${SP[id][0]}（奖励已经领过了，只能领一次）`;   /* 传说宝可梦挑战的奖励只能领一次（Kris 2026-11-29） */ save(); return t+'。传说宝可梦挑战不能捕获'; } }); }
/* 传说组合挑战（Kris 2026-11-26）：有分类的传说宝可梦（传说的鸟、凤王卫队……）组成一队，像训练家一样一只接一只出场，中间 HP 不回复。
   组合里每一只都先单独打赢过才开放；每只一出场就用自己的变身（和单挑一样）、有隐藏特性就用隐藏特性 */
const LGC_GRP=[
  [['传说的鸟宝可梦',[144,145,146]]],
  [['凤王卫队（传说的野兽）',[243,244,245]],['传说的大型鸟宝可梦',[249,250]]],
  [['三神柱',[377,378,379]],['拉帝兄妹',[380,381]],['超古代宝可梦',[382,383,384]]],
  [['湖之三神',[480,481,482]],['时空三神',[483,484,487]],['新月与噩梦',[488,491]]],
  [['圣剑士',[638,639,640,647]],['三灵兽（化身云）',[641,642,645]],['传说的龙',[643,644,646]]],
  [['卡洛斯的传说',[716,717,718]]],
  [['守护神（卡璞）',[785,786,787,788]],['太阳、月亮与光',[791,792,800]]],
  [['英雄宝可梦',[888,889]],['新的巨人',[894,895]],['丰饶之王与爱马',[896,897,898]],['传说的鸟宝可梦（伽勒尔的样子）',[10169,10170,10171]]],
  [['灾厄宝可梦',[1001,1002,1003,1004]],['宝伴',[1014,1015,1016]],['悖论的传说',[1007,1008]]]];
const lgcGrpKey=(ri,gi)=>ri+'-'+gi, lgcGrpLv=id=>LGC_BOSS.includes(id)||LGC_NM.has(id)?LGC_LV.b:LGC_LV.n;
const lgcGrpRW=n=>({first:{coins:2500*n,stars:100*n,items:{candy:n}}});
const lgcGrpLeft=L=>DEVALL()?[]:L.filter(id=>!((S.lgc||{})[id]||{}).c);   /* 开发者模式：组合挑战不用先单独打赢（Kris 2026-11-28） */
function lgcGrpFight(ri,gi){ const [nm,L]=LGC_GRP[ri][gi]; if(!lgcOpen(ri)) return toast(`先成为${TR.regions[ri].region_zh}冠军`); const left=lgcGrpLeft(L); if(left.length) return toast(`先单独打赢：${left.map(id=>SP[id][0]).join('、')}`);
  const RW=lgcGrpRW(L.length), key=lgcGrpKey(ri,gi), foes=L.map(id=>{ const f=lgcFoe(id,lgcGrpLv(id)), fm=lgcForm(id); f.gm=fm.k==='etm'?{k:'dyn'}:{k:fm.k,t:fm.t||null}; return f; });
  startBattle({kind:'npc',tag:'传说宝可梦挑战',bg:'boss',gimNow:true,gimLate:1,title:`传说组合 · ${nm}`,foe:{...foes[0]},foes,reward:null,
    onWin:()=>{ S.lgcg=S.lgcg||{}; const r=S.lgcg[key]=S.lgcg[key]||{}; let t; if(!r.c){ r.c=1; r.d=today(); give(RW.first); t=`第一次打赢「${nm}」！奖励：${rtext(RW.first)}`; } else t=`打赢了「${nm}」（奖励已经领过了，只能领一次）`; save(); return t; } }); }
/* ---------- 传说宝可梦挑战的难度（Kris 2026-11-27）：打赢这个地区的大 Boss 后开放，单挑和组合都有；通关前一个难度才开放下一个（和重赛一样）。
   普通 Lv80、困难 Lv90、地狱 Lv100、梦魇 Lv100（只有组合，双打）；全部带宝石（专属招式的属性，没有攻击型专属招式的照最强招式；2026-12-02）；粘糕每项 +10 / +20 / +30 / +30；努力值每项 25% / 50% / 75% / 100%；
   地狱、梦魇开场直接变身，普通、困难在第一次出招时才变身。奖励 = 原本的 ×1.5 / ×2 / ×3 / ×4 ---------- */
const LGX={n:{nm:'普通',lv:80,bp:10,ev:25,now:0,rw:1.5,sr:.2},h:{nm:'困难',lv:90,bp:20,ev:50,now:0,rw:2,sr:.4},x:{nm:'地狱',lv:100,bp:30,ev:75,now:1,rw:3,sr:.6},m:{nm:'梦魇',lv:100,bp:30,ev:100,now:1,rw:4,dbl:1,sr:.8}};   /* sr：抵挡异常状态的机率（Kris 2026-12-09：难度越高越难陷入异常状态） */
const LGX_S=['n','h','x'], LGX_G=['n','h','x','m'], LGX_SB=['n','h','x','m'];
const LGC_NM=new Set([249,382,383]);   /* 2026-12-10：盖欧卡、固拉多也是丰缘的大 Boss（排在烈空坐下面） */
const LGC_NMS=new Set([386]);   /* 不是大 Boss，但有梦魇单打（代欧奇希斯） */   /* 同一个地区的第二只大 Boss（Kris 2026-12-10：洛奇亚也是城都的大 Boss，排在凤王下面；一样要先打赢其他神兽、有梦魇） */
/* 传说宝可梦挑战：我方用变身（招式变身、特性变身者）只变成图鉴里那种宝可梦的样子和数值——能力值照图鉴的种族值、用自己的等级 / 努力值算，
   不复制对手的能力变化（它们的自动强化等都是调整过的）（Kris 2026-12-11） */
function lgTfPlain(o){ try{ const lg=(B&&!B.over&&B.cfg&&B.cfg.tag==='传说宝可梦挑战')||(D&&!D.over&&/^传说组合/.test(D.title||'')); return !!lg&&fcMine(o); }catch(e){ return false; } }
const LGX_FM={249:{x:{k:'dyn'}},382:{m:{k:'tera'}},383:{m:{k:'tera'}}};   /* 盖欧卡 / 固拉多梦魇：第 1 阶段太晶、第 2 阶段原始回归 */   /* 梦魇改成和凤王一样分三阶段（NM_PH / nmGm） */   /* 指定某难度开场的变身（Kris 2026-12-10：洛奇亚 地狱 / 梦魇 巨大化，场地是精神场地） */   /* 不是大 Boss 也有梦魇难度、排在大 Boss 下面的（Kris 2026-12-10：洛奇亚，排在凤王下面） */   /* 地区大 Boss 单挑也有梦魇（Kris 2026-11-29） */
const lgxOpen=ri=>DEVALL()||!!(((S.lgc||{})[LGC_BOSS[ri]])||{}).c;
const lgxRec=k=>(S.lgcd||{})[k]||{};
const lgxOK=(ri,k,dk,keys)=>{ if(DEVALL()) return true; const i=keys.indexOf(dk); return lgxOpen(ri)&&(i===0||!!(lgxRec(k)[keys[i-1]]||{}).c); };
const lgxRW=(R,m)=>{ const sc=o=>{ const r={}; if(o.coins) r.coins=Math.round(o.coins*m); if(o.stars) r.stars=Math.round(o.stars*m); if(o.items) r.items=Object.fromEntries(Object.entries(o.items).map(([k,v])=>[k,Math.ceil(v*m)])); return r; }; return {first:sc(R.first)}; };
function lgxFoe(id,dk){ const D0=LGX[dk], e=Math.round(252*D0.ev/100), ev={}, bp={}; [4,5,6,7,8,9].forEach(k=>{ ev[k]=e; bp[k]=D0.bp; }); const arm=id===150&&LGC_BOSS.includes(150)&&lgxArmor;
  const f={id:arm?ARMOR_ID:id,lv:D0.lv,mv:legMoves(id,D0.lv),ev,bp,...(abHid(id)&&!arm?{ab:2}:{})}; f.gem=lgSigGem(id,f.mv); f.stRes=D0.sr||0; if(arm){ f.ev[5]=f.ev[7]=252; } return f; }
let lgxArmor=false;
/* 地狱 / 梦魇的额外奖励（Kris 2026-11-30）：地狱 随机能力粘糕 ×1、对应属性的宝石 ×1；梦魇 各 ×2。粘糕从 6 种能力粘糕里随机（不含净空粘糕）；组合挑战的宝石按组合里随机一只 */
const LG_GEMX={890:'gm_14',384:GEM_OF['飞行']};   /* 烈空坐带飞行之宝石，配画龙点睛（Kris 2026-12-02） */   /* 指定宝石（Kris 2026-11-30）：无极汰那带龙之宝石，配无极光束 */
const LGX_XRW={x:1,m:2}, LGX_MC=['mc_hp','mc_atk','mc_def','mc_spa','mc_spd','mc_spe'];
function lgxExtra(dk,ids){ const n=LGX_XRW[dk]*(ids.length||1); if(!LGX_XRW[dk]) return null;   /* 组合挑战按宝可梦数量加倍（Kris 2026-11-30） */ const it={}; for(let i=0;i<n;i++){ const m=LGX_MC[Math.floor(Math.random()*LGX_MC.length)]; it[m]=(it[m]||0)+1; const gid=ids.length>1?ids[i%ids.length]:ids[0], g=lgSigGem(gid,legMoves(gid,100));   /* 组合：每只各给一份；单挑照第一属性（指定的照指定） */   /* 对应属性 = 这只宝可梦的（第一）属性 */ it[g]=(it[g]||0)+1; } return it; }
function lgxSettle(k,dk,R,label,ids){ S.lgcd=S.lgcd||{}; const st=S.lgcd[k]=S.lgcd[k]||{}, r=st[dk]=st[dk]||{}; let t; if(!r.c){ r.c=1; r.d=today(); const ex=ids&&lgxExtra(dk,ids); if(ex) R={...R,first:{...R.first,items:{...(R.first.items||{})}}}, Object.entries(ex).forEach(([a,v])=>{ R.first.items[a]=(R.first.items[a]||0)+v; }); give(R.first); t=`第一次通关 ${label}（${LGX[dk].nm}）！奖励：${rtext(R.first)}`; } else t=`打赢了 ${label}（${LGX[dk].nm}，奖励已经领过了，只能领一次）`; save(); return t; }
function lgxFight(id,dk){ const ri=lgcRegion(id), k='m'+id; const isB0=LGC_BOSS[ri]===id||LGC_NM.has(id); if(!lgxOK(ri,k,dk,(isB0||LGC_NMS.has(id))?LGX_SB:LGX_S)) return toast('这个难度还没开放'); const D0=LGX[dk], isB=isB0, arm=isB&&id===150, nm=(isB||LGC_NMS.has(id))&&dk==='m';
  lgxArmor=arm; const f=lgxFoe(id,dk); lgxArmor=false; const fmo0=(LGX_FM[id]||{})[dk], fmo=fmo0&&fmo0.k==='tera'&&!fmo0.t?{k:'tera',t:lgcTera(id)}:fmo0, fm=fmo||lgcForm(id); const ph2=(dk==='n'||dk==='h'||dk==='x'&&!!LG_MERGE[id])&&lg2ph(f,id); if(isB) f.__seal=1; if(nm) nmSetup(f,id);   /* 2026-12-10：普通、困难也开场就变身（用 bossFm，不再等对手自己决定） */ if(dk==='x') hellBo(f,id);
  const R=lgxRW(LGC_RW[isB?'b':'n'],D0.rw);
  startBattle({kind:'npc',tag:'传说宝可梦挑战',title:`${isB?'传说大 Boss':'传说宝可梦'}（${D0.nm}） · ${SP[f.id][0]}`,foe:{...f},foes:[f],reward:null,bossFm:fmo||(arm||nm||ph2?null:fm),fld:dk==='x'||dk==='m'?lgFld(id):null,onWin:()=>lgxSettle(k,dk,R,SP[id][0],[id])}); }
/* 不双打的组合（Kris 2026-11-28）：超古代宝可梦的梦魇也是一只接一只单打，每只一出场就变身 */
const LGX_NODBL=new Set(['超古代宝可梦']);
/* 传说宝可梦单挑（地狱、梦魇）和梦魇组合：开场就有对应的天气 / 场地，整场不会自己消失（Kris 2026-11-29）。按属性配：
   冰→冰雹、电→电气场地、火→大晴天、水→下雨、草→青草场地、超能力→精神场地、妖精→薄雾场地、岩石 / 地面 / 钢→沙暴；第一属性配不到就看第二属性。
   本来特性就会开天气的（盖欧卡、固拉多、烈空坐……）不另外加 */
const LG_FLD_TY={冰:{wx:'hail'},电:{ter:'ele'},火:{wx:'sun'},水:{wx:'rain'},草:{ter:'grass'},超能力:{ter:'psy'},妖精:{ter:'mist'},岩石:{wx:'sand'},地面:{wx:'sand'},钢:{wx:'sand'}};
const LG_FLD_X={249:{ter:'psy'},385:{ter:'psy'},641:{wx:'rain'}};   /* 按设定改的：洛奇亚、龙卷云带来暴风雨，基拉祈是许愿的超能力 */
const lgFld=id=>{ if(WXAB[id]) return null; if(LG_FLD_X[id]) return LG_FLD_X[id]; for(const t of [SP[id][2],SP[id][8]]) if(t&&LG_FLD_TY[t]) return LG_FLD_TY[t]; return null; };
const LG_TER_N={ele:'电气场地',grass:'青草场地',psy:'精神场地',mist:'薄雾场地'};
/* 梦魇组合：每只上场（开场、补位、下一只）都会带出自己的天气 / 场地 */
{ const _we=wxEnter; wxEnter=function(id,mine,o){ const r=_we.apply(this,arguments); try{ const b=B||D; if(!mine&&o&&b&&b.lgFldOn){ const f=lgFld(o.id); if(f) lgFldApply(b,f,o); } }catch(e){ console.warn(e); } return r; }; }
function lgFldApply(b,f,o){ const n=`对方的 ${SP[(o||b.foe).id][0]}`; if(f.wx&&WXN[f.wx]&&b.wx!==f.wx){ b.wx=f.wx; b.wxT=0; b.log.push(`${n} 召来了${WXN[f.wx][0]}！${WXN[f.wx][2]}`); }
  if(f.ter&&b.ter!==f.ter){ b.ter=f.ter; b.terT=0; b.log.push(`${n} 展开了${LG_TER_N[f.ter]}！`); } }
function lgxGrpFight(ri,gi,dk){ const [nm,L]=LGC_GRP[ri][gi], k='g'+lgcGrpKey(ri,gi); if(!lgxOK(ri,k,dk,LGX_G)) return toast('这个难度还没开放'); const left=lgcGrpLeft(L); if(left.length) return toast(`先单独打赢：${left.map(id=>SP[id][0]).join('、')}`);
  const D0=LGX[dk], R=lgxRW(lgcGrpRW(L.length),D0.rw), foes=L.map(id=>{ const f=lgxFoe(id,dk), fm=lgcForm(id); f.gm=fm.k==='etm'?{k:'dyn'}:{k:fm.k,t:fm.t||null}; if(dk==='m') nmSetup(f,id); if(dk==='x') hellBo(f,id); return f; }), win=()=>lgxSettle(k,dk,R,`「${nm}」`,L), nmNoGim=()=>foes.forEach(f=>{ if(f.nmPh&&f.nmPh.length>1) delete f.gm; });   /* 梦魇：有形态的不在开场变身，改成分阶段 */
  if(D0.dbl&&!LGX_NODBL.has(nm)){ if(foes.length<2) return toast('这个组合不能双打');
    /* 梦魇双打的变身（Kris 2026-11-28）：优先用这个地区的变身（丰缘、卡洛斯 Mega，阿罗拉 Z，伽勒尔极巨化，帕底亚太晶化），用不了的随机一半太晶化、一半极巨化 */
    { const G=EV_GIM[ri], can=f=>G==='mega'?!!(MEGA[f.id]&&MEGA[f.id].length):G==='dyn'?!NODYN.has(f.id):!!G, rest=[];
      foes.forEach(f=>{ if(G&&can(f)) f.gm=G==='tera'?{k:'tera',t:lgcTera(f.id)}:{k:G,t:null}; else rest.push(f); });
      rest.sort(()=>Math.random()-.5).forEach((f,i)=>{ const dy=i%2===1&&!NODYN.has(f.id); f.gm=dy?{k:'dyn',t:null}:{k:'tera',t:lgcTera(f.id)}; });
      if(rest.length>=2&&!rest.some(f=>f.gm.k==='dyn')){ const x=rest.find(f=>!NODYN.has(f.id)); if(x) x.gm={k:'dyn',t:null}; } } nmNoGim(); startDouble(`传说组合（${D0.nm} · 双打） · ${nm}`,foes,null,undefined,win,undefined,undefined,{wild:1,init:d=>{ d.gimNow=1; d.wildEnt=1; d.bgk='boss';   /* 组合挑战用世界 Boss 的背景（Kris 2026-11-29） */ d.foes.forEach(nmArm2); if(dk==='m'){ d.lgFldOn=1; d.fo.forEach(i=>{ const o=d.foes[i], f=o&&lgFld(o.id); if(f) lgFldApply(d,f,o); }); } if(d.log[0]) d.log[0]=d.log[0].replace(/ 想要对战！$/,' 出现了！'); }}); return; }
  nmNoGim(); startBattle({kind:'npc',tag:'传说宝可梦挑战',bg:'boss',gimNow:true,fldAll:dk==='m',title:`传说组合（${D0.nm}） · ${nm}`,foe:{...foes[0]},foes,reward:null,onWin:win}); }
/* 双打（梦魇）：对方每只一上场就变身 */
setInterval(()=>{ const d=typeof D!=='undefined'?D:null; if(!d||!d.gimNow||d.over||d.busy||(d.beats&&d.beats.length)||entWait()>0) return; if(window.__opening||window.__openHold||document.body.classList.contains('btwait')||$('#modal').hidden||!document.querySelector('#battle .garena.dbl')) return;
  const f=(d.fo||[]).map(i=>i>=0?d.foes[i]:null).find(f=>f&&f.fh>0&&f.gm&&!f.gm.used&&f.gm.k!=='z'); if(!f) return; try{ dFoeGim(f); dRender(); }catch(e){ console.warn(e); }   /* 双打不能叫 saveActive（那是单打的，会出错，画面就不会重画，要等玩家点按钮才看到变身） */ },150);
/* 开场变身一定在开场后马上发生（Kris 2026-11-28：不能等玩家点「战斗」才变）：
   有还没变身的（Boss 开场变身、地狱难度王牌、梦魇双打）时把按钮锁住，开场一结束就变；画面动画的标记卡住超过 1.2 秒也直接变，不再等 */
const gimPendNow=()=>{ if($('#modal').hidden) return null; const b=typeof B!=='undefined'?B:null, d=typeof D!=='undefined'?D:null;
  if(b){ if(b.over) return null; if(b.cfg&&b.cfg.bossFm&&!b.__gimDone) return {k:'boss',b}; if(gimNowPend(b)) return {k:'now',b}; if(b.foe&&b.foe.__p2&&b.foe.gm&&!b.foe.gm.used) return {k:'armor',b}; return null; }
  if(d&&d.my&&d.gimNow&&!d.over){ const f=(d.fo||[]).map(i=>i>=0?d.foes[i]:null).find(f=>f&&f.fh>0&&f.gm&&!f.gm.used&&f.gm.k!=='z'); if(f) return {k:'dbl',d,f}; } return null; };
let GIMP0=0;
setInterval(()=>{ const P=gimPendNow(); document.body.classList.toggle('gimlock',!!P||(!$('#modal').hidden&&typeof GFXEND==='number'&&performance.now()<GFXEND)); if(!P){ GIMP0=0; return; }   /* 变身特效放完之前也先锁着 */
  const s=P.b||P.d; if(window.__opening||window.__openHold||s.busy||(s.beats&&s.beats.length)||s.pick||s.shift){ GIMP0=0; return; }
  if(!GIMP0){ GIMP0=performance.now(); return; } if(performance.now()-GIMP0<1200) return; GIMP0=0;   /* 其他检查卡住了：直接变身 */
  try{ if(P.k==='boss'){ if(!s.__bossGim){ s.__bossGim=1; bossGimGo(s,s.cfg.bossFm); } }
    else if(P.k==='armor'){ }
    else if(P.k==='now'){ foeGim(); saveActive(); bRender(); s.__gimUntil=Math.max(GFXEND,performance.now()+300); }
    else { dFoeGim(P.f); dRender(); } }catch(e){ console.warn(e); } },150);
/* 传说宝可梦挑战改版（Kris 2026-12-18）：地区改成进度卡片；每个挑战一张卡（大立绘、状态标记、首通奖励图标），四个难度做成格子（等级、规则、首通奖励、完成 / 锁）；状态筛选、地区完成率 */
let lgcF='';
const lgcStat=i=>{ const b=LGC_BOSS[i], L=lgcList(i), rec=id=>(S.lgc||{})[id]||{}; return {open:lgcOpen(i),beat:[b,...L].filter(id=>rec(id).c).length,tot:L.length+1}; };
const lgRwI=r=>{ const a=[]; if(r.coins) a.push(`<span>${coinIcon(16)}${gFmt(r.coins)}</span>`); if(r.stars) a.push(`<span>${starIcon(16)}${gFmt(r.stars)}</span>`); Object.entries(r.items||{}).forEach(([k,v])=>a.push(`<span title="${ITEMS[k]?ITEMS[k][0]:k}">${iImg(k,16)}×${v}</span>`)); return `<span class="lgri">${a.join('')}</span>`; };
function rLgc(){ const ri=lgcTab, R=TR.regions[ri], open=lgcOpen(ri), boss=LGC_BOSS[ri], L=lgcList(ri), rec=id=>(S.lgc||{})[id]||{}, me=lgcStat(ri), left=lgcLeft(ri);
  const ALL=TR.regions.map((x,i)=>lgcStat(i));
  const pill=t=>`<span class="gty" style="background:${TYC[t]||'#888'}"><span style="display:inline-flex">${tyIcon(t,13)}</span>${t}</span>`;
  const difs=(k,keys,fn,base,nodbl)=>{ if(!lgxOpen(ri)) return `<div class="lgdif off">🔒 打赢「${SP[lgcShow(boss)][0]}」后开放 普通 / 困难 / 地狱 / 梦魇 难度</div>`;
    const dn=keys.filter(dk=>(lgxRec(k)[dk]||{}).c).length;
    return `<div class="lgdif"><div class="lgdh">挑战难度 <b>${dn} / ${keys.length}</b> 完成</div><div class="lgds" style="--n:${keys.length}">${keys.map(dk=>{ const D0=LGX[dk], ok=lgxOK(ri,k,dk,keys), c=(lgxRec(k)[dk]||{}).c, rw=lgxRW(base,D0.rw).first, ex=LGX_XRW[dk];
      const rule=dk==='n'?'基础挑战':dk==='h'?'Boss 能力更强':dk==='x'?'开场变身 · 每两回合自动强化':nodbl===true?'分阶段、每回合自动强化':D0.dbl&&!nodbl?'双打 · 开场变身':'最高难度';
      return `<button class="lgd ${c?'done':ok?'ok':'lock'}" ${ok?`data-lgx="${fn}:${dk}"`:'disabled'} title="对手 ${Math.round((D0.sr||0)*100)}% 抵挡异常状态"><span class="lgdn"><b>${D0.nm}</b><small>Lv${D0.lv}</small></span><span class="lgdr">${rule}</span><span class="lgdw">${c?'首通奖励已领取':`首通：${lgRwI(rw)}${ex?`<small>+ 粘糕、宝石 ×${ex}${String(fn).startsWith('s:')?'':'/只'}</small>`:''}`}</span><em>${c?'✓ 已完成':ok?'挑战 →':'🔒 先通关上一难度'}</em></button>`; }).join('')}</div></div>`; };
  const badge=(st,all)=>all?'<span class="lgb all">🏆 全难度完成</span>':st==='lock'?'<span class="lgb lock">🔒 未解锁</span>':st==='done'?'<span class="lgb done">✓ 已击败</span>':'<span class="lgb ok">可挑战</span>';
  const card=(id,isB)=>{ const r=rec(id), sid=isB?lgcShow(id):id, RW=LGC_RW[isB?'b':'n'], lockB=isB&&left&&!DEVALL(), ok=open&&!lockB, keys=(isB||LGC_NM.has(id)||LGC_NMS.has(id))?LGX_SB:LGX_S, k='m'+id;
    const st=!ok?'lock':r.c?'done':'ok', all=r.c&&lgxOpen(ri)&&keys.every(dk=>(lgxRec(k)[dk]||{}).c), T=[SP[sid][2],SP[sid][8]].filter(Boolean), bg=WB_BG[T[0]]||WB_BG['一般'];
    if(lgcF==='todo'&&r.c||lgcF==='done'&&!r.c||lgcF==='grp') return '';
    const why=!open?`要先成为${R.region_zh}冠军`:lockB?`先打赢这个地区其他 ${left} 只传说宝可梦（${L.filter(i=>!LGC_NM.has(i)).length-left}/${L.filter(i=>!LGC_NM.has(i)).length}）`:'';
    return `<div class="lgk ${st}${all?' all':''}${isB?' boss':''}" style="--b1:${bg[0]};--b2:${bg[1]};--b3:${bg[2]}"><div class="lgk-art"><img class="sptrim" src="${spf(sid,false)}" alt="${SP[sid][0]}"></div>
      <div class="lgk-main"><div class="lgk-h"><b>${SP[sid][0]}</b>${badge(st,all)}</div><div class="lgk-en">${SP[sid][1]} · Lv${LGC_LV[isB?'b':'n']}</div>
        <div class="lgk-tags">${isB?'<span class="tag r4">地区大 Boss</span>':`<span class="tag r3">传说</span>`}${T.map(pill).join('')}</div>
        ${why?`<div class="lgk-why">🔒 ${why}</div>`:''}<div class="lgk-rw">${r.c?'<span class="lgrw got">✓ 奖励已领取 · 不可重复领取</span>':`<span class="lgrw">首次打赢：${lgRwI(RW.first)}<small>一次性</small></span>`}</div></div>
      <div class="lgk-act"><button class="btn red" data-lgc="${id}" ${ok?'':'disabled'}>${!open?'未开放':lockB?'还没解锁':r.c?'再次挑战':'挑战'}</button></div>
      ${difs(k,keys,'s:'+id,RW,isB||LGC_NM.has(id)||LGC_NMS.has(id))}</div>`; };
  const gcard=([nm,G],gi)=>{ const r=((S.lgcg||{})[lgcGrpKey(ri,gi)])||{}, lf=lgcGrpLeft(G), ok=open&&!lf.length, RW=lgcGrpRW(G.length), k='g'+lgcGrpKey(ri,gi), st=!ok?'lock':r.c?'done':'ok', all=r.c&&lgxOpen(ri)&&LGX_G.every(dk=>(lgxRec(k)[dk]||{}).c);
    if(lgcF==='todo'&&r.c||lgcF==='done'&&!r.c) return '';
    const lv0=Math.min(...G.map(lgcGrpLv)), lv1=Math.max(...G.map(lgcGrpLv));
    return `<div class="lgk grp ${st}${all?' all':''}"><div class="lgk-art grp">${G.map(id=>`<img src="${spf(id,false)}" alt="${SP[id][0]}" title="${SP[id][0]}">`).join('')}</div>
      <div class="lgk-main"><div class="lgk-h"><b>${nm}</b>${badge(st,all)}</div><div class="lgk-en">${G.length} 只连战 · 中间 HP 不回复 · Lv${lv0}${lv1!==lv0?'–'+lv1:''}</div>
        <div class="lgk-tags"><span class="tag r4">组合挑战</span>${G.map(id=>`<span class="lgmem ${rec(id).c?'ok':''}">${rec(id).c?'✓ ':''}${SP[id][0]}</span>`).join('')}</div>
        ${!open?`<div class="lgk-why">🔒 要先成为${R.region_zh}冠军</div>`:lf.length?`<div class="lgk-why">🔒 先单独打赢：${lf.map(id=>SP[id][0]).join('、')}</div>`:''}<div class="lgk-rw">${r.c?'<span class="lgrw got">✓ 奖励已领取 · 不可重复领取</span>':`<span class="lgrw">首次打赢：${lgRwI(RW.first)}<small>一次性</small></span>`}</div></div>
      <div class="lgk-act"><button class="btn red" data-lgcg="${gi}" ${ok?'':'disabled'}>${!open?'未开放':lf.length?'还没解锁':r.c?'再次挑战':'挑战'}</button></div>
      ${lf.length&&!DEVALL()&&lgxOpen(ri)?'':difs(k,LGX_G,'g:'+gi,RW,LGX_NODBL.has(nm))}</div>`; };
  const items=[card(boss,true),...L.filter(id=>LGC_NM.has(id)).map(id=>card(id,true)),...(LGC_GRP[ri]||[]).map(gcard),...L.filter(id=>!LGC_NM.has(id)).map(id=>card(id,false))].filter(Boolean);
  const F=[['','全部'],['todo','未击败'],['done','已击败'],['grp','组合挑战']];
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh lgh"><div class="xart" style="background-image:url(${XART['rg'+(ri+1)]||XART.wild})"></div><h2 class="xt">传说宝可梦挑战</h2><div class="muted">成为地区冠军后开放，只拿奖励、不能捕获。${open?'':`<br><b style="color:var(--red)">未开放：要先成为${R.region_zh}冠军</b>`}</div></div>
  <div class="lgrs">${TR.regions.map((r,i)=>{ const x=ALL[i], full=x.beat>=x.tot; return `<button class="lgr ${lgcTab===i?'on':''} ${x.open?'':'lock'} ${full?'full':''}" data-lgct="${i}"><b>${x.open?'':'🔒 '}${r.region_zh}${full?' ✓':''}</b><small>${x.beat}/${x.tot} 已击败</small><span class="bar"><i style="width:${x.beat/x.tot*100}%"></i></span></button>`; }).join('')}</div>
  <div class="lgfil">${F.map(([k,n])=>`<button class="fch ${lgcF===k?'on':''}" data-lgf="${k}" aria-pressed="${lgcF===k}">${n}</button>`).join('')}<span class="muted">共 ${items.length} 个挑战</span></div>
  <div class="lgks">${items.join('')||'<div class="card muted" style="text-align:center;padding:30px">没有符合的挑战</div>'}</div></section>`;
  document.querySelectorAll('[data-lgct]').forEach(b=>b.onclick=()=>{ lgcTab=+b.dataset.lgct; rLgc(); });
  document.querySelectorAll('[data-lgf]').forEach(b=>b.onclick=()=>{ lgcF=b.dataset.lgf; rLgc(); });
  document.querySelectorAll('[data-lgc]').forEach(b=>b.onclick=()=>lgcFight(+b.dataset.lgc)); trimImgs('#main .sptrim');
  document.querySelectorAll('[data-lgcg]').forEach(b=>b.onclick=()=>lgcGrpFight(ri,+b.dataset.lgcg));
  document.querySelectorAll('[data-lgx]').forEach(b=>b.onclick=()=>{ const [t,x,dk]=b.dataset.lgx.split(':'); if(t==='s') lgxFight(+x,dk); else lgxGrpFight(ri,+x,dk); }); }

/* ---------- 霸主宝可梦挑战（Kris 2026-11-27，冒险）：阿罗拉全部霸主，成为阿罗拉冠军后开放。只拿奖励、不能捕获。
   双打：霸主开场带霸主气场（能力提升），马上呼叫同伴一起上；霸主第一次出招就用 Z 招式 ---------- */
const TTM=[[735,734,{def:1},'茂诗的试炼'],[10092,10091,{def:1},'茂诗的试炼'],[746,594,{def:1},'水莲的试炼'],[752,751,{spd:2},'水莲的试炼'],[754,753,{spe:1},'玛奥的试炼'],[758,757,{spd:1},'卡奇的试炼'],
  [10115,104,{def:1},'卡奇的试炼'],[738,737,{spa:1},'马玛内的试炼'],[777,702,{def:1},'马玛内的试炼'],[743,742,{spe:2},'莉拉的试炼'],[778,354,{atk:1,def:1,spa:1,spd:1,spe:1},'阿塞萝拉的试炼'],[784,783,{atk:1,def:1,spa:1,spd:1,spe:1},'波尼大峡谷']];
const TTM_RI=6, TTM_LV=[75,70], ttmOpen=()=>DEVALL()||!!S.champ[TTM_RI];
const ttmZ=id=>Object.keys(ZC).find(c=>ZC[c].t===SP[id][2]&&!ZC[c].sp);
const ttmRW=id=>{ const z=ttmZ(id); return {first:{coins:4000,stars:160,items:z?{[z]:1}:{}},daily:rpR({coins:600,stars:8})}; };
const ttmAura=st=>Object.keys(st).length>=5?'全部能力':Object.entries(st).map(([k,v])=>STG_N[k]+(v>1?` +${v}`:'')).join('、');
function ttmFight(i){ if(!ttmOpen()) return toast('先成为阿罗拉冠军'); const [id,al,st]=TTM[i], nm=SP[id][0];
  const foes=[{id,lv:TTM_LV[0],ab:2,stg:{...st},gm:{k:'z'},ttm:1},{id:al,lv:TTM_LV[1]}];
  startDouble(`霸主宝可梦 · ${nm}`,foes,null,undefined,()=>{ S.ttm=S.ttm||{}; const r=S.ttm[id]=S.ttm[id]||{}, RW=ttmRW(id); let t; if(!r.c){ r.c=1; r.d=today(); give(RW.first); t=`第一次打赢霸主 ${nm}！奖励：${rtext(RW.first)}`; } else if(r.d!==today()){ r.d=today(); give(RW.daily); t=`今天第一次打赢霸主 ${nm}：${rtext(RW.daily)}`; } else t=`打赢了霸主 ${nm}（今天的奖励已经领过了）`; save(); return t+'。霸主宝可梦不能捕获'; },undefined,undefined,{wild:1,init:d=>{ d.ttm=1; d.wildEnt=1; d.bgk=lgBgOf(d.foes[0].id);   /* 霸主出场跟野外一样（Kris 2026-11-29） */ d.log[0]=`霸主 ${nm} 出现了！`; d.log.splice(1,0,`${nm} 身上缠绕着霸主气场！${ttmAura(st)}提高了！`,`${nm} 呼叫了同伴！${SP[al][0]} 出现了！`); }}); }
/* 霸主宝可梦挑战改版（Kris 2026-12-18）：横幅进度条；四格规则（双打、霸主气场、呼叫同伴、Z 招式）；霸主卡片（大图 + 气场光、气场加了哪些能力、双打阵容霸主 + 同伴、奖励图标、状态）；状态筛选 */
let ttmF='';
function rTtm(){ const open=ttmOpen(), rec=id=>(S.ttm||{})[id]||{}, beat=TTM.filter(t=>rec(t[0]).c).length;
  const pill=t=>`<span class="gty" style="background:${TYC[t]||'#888'}"><span style="display:inline-flex">${tyIcon(t,13)}</span>${t}</span>`;
  const rule=(ic,t,d)=>`<div class="ttr"><span class="ttri">${ic}</span><div><b>${t}</b><small>${d}</small></div></div>`;
  const F=[['','全部'],['todo','待挑战'],['done','已击败']];
  const cards=TTM.map(([id,al,st,tr],i)=>{ const r=rec(id), RW=ttmRW(id), dd=r.c&&r.d===today(), z=ttmZ(id); if(ttmF==='todo'&&r.c||ttmF==='done'&&!r.c) return '';
    const T=[SP[id][2],SP[id][8]].filter(Boolean), bg=WB_BG[T[0]]||WB_BG['一般'];
    const stt=!open?'<span class="lgb lock">🔒 未开放</span>':r.c?'<span class="lgb done">✓ 已击败</span>':'<span class="lgb ok">待挑战</span>';
    return `<div class="ttk ${r.c?'done':''}${open?'':' lock'}" style="--b1:${bg[0]};--b2:${bg[1]};--b3:${bg[2]}">
      <div class="ttk-art"><span class="ttaura"></span><img class="sptrim" src="${spf(id,false)}" alt="${SP[id][0]}"><span class="ttbig">霸主体型</span></div>
      <div class="ttk-main"><div class="lgk-h"><b>${SP[id][0]}</b><span class="tag r4">霸主</span>${stt}</div><div class="lgk-en">${tr} · Lv${TTM_LV[0]}</div><div class="lgk-tags">${T.map(pill).join('')}</div>
        <div class="ttaur">霸主气场：${Object.entries(st).length>=5?'<span>全部能力 +1</span>':Object.entries(st).map(([k,v])=>`<span>${STG_N[k]} +${v}</span>`).join('')}</div>
        <div class="ttline"><div class="ttm1"><img class="sptrim" src="${spf(id,false)}" alt=""><small>霸主 Lv${TTM_LV[0]}</small></div><span class="ttvs">双打</span><div class="ttm1 al"><img class="sptrim" src="${spf(al,false)}" alt=""><small>同伴 ${SP[al][0]} Lv${TTM_LV[1]}</small></div></div></div>
      <div class="ttk-side"><div class="ttrw">${r.c?`<div class="wbrh">首次击败奖励 <small>已领取</small></div><div class="ttrwg got">${lgRwI(RW.first)}</div><div class="wbrh" style="margin-top:6px">每天第一次打赢</div><div class="ttrwg">${lgRwI(RW.daily)}<small>${dd?'今天已领':'今天还没领'}</small></div>`
          :`<div class="wbrh">首次击败奖励 <small>一次性</small></div><div class="ttrwg">${lgRwI(RW.first)}</div><div class="ttsm">之后每天第一次打赢：${lgRwI(RW.daily)}</div>`}</div>
        <button class="btn red" data-ttm="${i}" ${open?'':'disabled'}>${!open?'未开放':r.c?'再次挑战':'挑战'}</button></div></div>`; }).filter(Boolean);
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh lgh"><div class="xart" style="background-image:url(${XART.rg7||XART.wild})"></div><h2 class="xt">霸主宝可梦挑战</h2><div class="muted">阿罗拉冠军专属挑战 · ${open?'<b style="color:#2d6a33">已解锁</b>':'<b style="color:var(--red)">未开放：要先成为阿罗拉冠军</b>'} · <b>只拿奖励、不能捕获</b></div></div>
  <div class="card ttrules"><h2>挑战规则</h2><div class="ttrs">${rule('⚔','双打战斗','带两只宝可梦一起上场，对面是霸主 + 同伴')}${rule('✦','霸主气场','霸主开场就提升能力（每只不同，写在卡片上）')}${rule('📣','呼叫同伴','霸主一出场马上叫来同伴，两只一起打')}${rule('Z','Z 招式','霸主第一次出招就用 Z 招式')}</div></div>
  <div class="lgfil">${F.map(([k,n])=>`<button class="fch ${ttmF===k?'on':''}" data-ttf="${k}" aria-pressed="${ttmF===k}">${n}</button>`).join('')}<span class="muted">共 ${cards.length} 只霸主</span></div>
  <div class="ttks">${cards.join('')||'<div class="card muted" style="text-align:center;padding:30px">没有符合的霸主</div>'}</div></section>`;
  document.querySelectorAll('[data-ttf]').forEach(b=>b.onclick=()=>{ ttmF=b.dataset.ttf; rTtm(); });
  document.querySelectorAll('[data-ttm]').forEach(b=>b.onclick=()=>ttmFight(+b.dataset.ttm)); trimImgs('#main .sptrim'); }   /* 画布大小不一样的精灵图（阿罗拉的样子等）裁掉透明边，大小才一致（Kris 2026-11-28） */
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ const h=document.querySelector('#battle .garena'); if(h) h.classList.toggle('ttm',!!(h.classList.contains('dbl')&&typeof D!=='undefined'&&D&&D.ttm&&D.foes[0]&&D.foes[0].fh>0&&D.fo[0]===0)); }catch(e){} return r; }; }
document.head.insertAdjacentHTML('beforeend','<style>.garena.ttm .gsp.df0 img{filter:drop-shadow(0 0 4px #ffd54a) drop-shadow(0 0 12px #ffb300);scale:1.2}</style>');

/* ---------- 讨伐战（Kris 2026-11-27，冒险；Kris 给的立绘 2026-11-28 转成 GBA 像素图：120 高、64 色、深色描边）：每个地区的邪恶组织（亦正亦邪的也算），连战：手下 → 干部 → 首领，中间 HP 不回复。
   每天从全部地区里随机刷新两组（Kris 2026-12-02），各自拿到那个地区 4 个徽章才能打；第一次讨伐成功奖励丰厚，之后每个组织每天第一次讨伐成功有金币。
   等级跟着地区：手下 = 第 5 个道馆王牌 -5，干部 -2，首领 +3；首领用那个时代的特殊能力（Mega / Z 招式 / 极巨化 / 太晶化）。
   人物图：smogon/sprites 的像素图（没有的用王牌宝可梦代替） ---------- */
const EVORG=[
  {k:'rocket',ri:0,nm:'火箭队',col:'#c0392b',f:[['火箭队手下',[19,41,23],'g','Team_Rocket_Grunt'],['火箭队手下',[109,24,52],'g','Team_Rocket_Grunt_f'],['火箭队研究员 澄夫',[100,101,81,82,137],'a','Rocket_Sumio'],['火箭队首领 坂木',[111,51,53,31,34,112],'b','@Giovanni']]},
  {k:'trio',ri:0,nm:'火箭队三人组',col:'#c0392b',dbl:1,f:[['武藏 & 小次郎 & 喵喵（双打）',[24,110,336,202,71,52],'b','Rocket_Trio']]},
  {k:'rocketj',ri:1,nm:'火箭队（复活）',col:'#a93226',f:[['火箭队手下',[20,109,41],'g','JRocket_Grunt'],['火箭队手下',[89,88,110],'g','JRocket_Grunt_f'],['火箭队干部 兰斯',[42,110],'a','Proton'],['火箭队干部 拉姆达',[109,110,110],'a','Petrel'],['火箭队干部 雅典娜',[24,44,198],'a','Ariana'],['火箭队干部 阿波罗',[228,228,229],'b','Archer']]},
  {k:'magma',ri:2,nm:'熔岩队',col:'#b03a2e',f:[['熔岩队手下',[262,322],'g','Team_Magma_Grunt'],['熔岩队手下',[41,218],'g','Team_Magma_Grunt_f'],['熔岩队干部 火村',[323,42,322],'a','Tabitha'],['熔岩队干部 火雁',[218,219,323],'a','Courtney'],['熔岩队首领 赤焰松',[262,169,323],'b','Maxie','mega']]},
  {k:'aqua',ri:2,nm:'海洋队',col:'#2471a3',f:[['海洋队手下',[318,261],'g','Team_Aqua_Grunt'],['海洋队手下',[72,41],'g','Team_Aqua_Grunt_f'],['海洋队干部 阿泉',[318,262,319],'a','Shelly'],['海洋队干部 阿潮',[320,262,42],'a','Matt'],['海洋队首领 水梧桐',[262,169,319],'b','Archie','mega']]},
  {k:'galactic',ri:3,nm:'银河队',col:'#5d6d7e',f:[['银河队手下',[434,41],'g','Galactic_Grunt'],['银河队手下',[431,453],'g','Galactic_Grunt_f'],['银河队干部 马尔斯',[432,42,435],'a','Mars'],['银河队干部 裘派',[42,435,437],'a','Jupiter'],['银河队干部 萨坦',[454,64,437],'a','Saturn'],['银河队首领 赤日',[430,461,169,130,229],'b','Cyrus']]},
  {k:'plasma',ri:4,nm:'等离子队',col:'#2e4053',f:[['等离子队手下',[509,504],'g','Plasma_Grunt'],['等离子队手下',[568,551],'g','Plasma_Grunt_f'],['等离子队贤人 维奥',[215,615,461],'a','Zinzolin'],['等离子队 阿克罗玛',[601,479,462,375,606],'a','Colress'],['等离子队首领 魁奇思',[563,537,625,452,604,635],'b','Ghetsis']]},
  {k:'flare',ri:5,nm:'闪焰队',col:'#d35400',f:[['闪焰队科学家 芭菈',[510,625],'a','Flare_Bara'],['闪焰队科学家 克蕾儿',[310,452],'a','Flare_Kelaier'],['闪焰队科学家 茉蜜姬',[229,461],'a','Flare_Momiji'],['闪焰队科学家 阿可碧',[262,621],'a','Flare_Akebi'],['闪焰队科学家 库瑟洛斯奇',[169,687,510],'a','Xerosic'],['闪焰队首领 弗拉达利',[620,430,668,130],'b','Lysandre','mega',null,[130]]]},
  {k:'skull',ri:6,nm:'骷髅队',col:'#4a235a',f:[['骷髅队手下',[10091,41],'g','Skull_Grunt'],['骷髅队手下',[757,96],'g','Skull_Grunt_f'],['骷髅队干部 布尔美丽',[42,758],'a','Plumeria'],['骷髅队老大 古兹马',[168,284,212,127,738,768],'b','Guzma','z']]},
  {k:'aether',ri:6,nm:'以太基金会',col:'#85929e',f:[['以太基金会职员',[81,96],'g','Aether_Foundation_Employee'],['以太基金会职员',[82,97],'g','Aether_Foundation_Employee_f'],['以太基金会分部长 扎奥博',[344,10100,97,779],'a','Faba'],['以太基金会理事长 露莎米奈',[36,549,429,350,760],'b','Lusamine','z']]},
  {k:'yell',ri:7,nm:'呐喊队',col:'#1c1c1c',f:[['呐喊队成员',[859,509],'g','Yell_Grunt'],['呐喊队成员',[559,827],'g','Yell_Grunt_f'],['呐喊队老大 聂梓',[560,435,687,862],'b','@Piers','dyn']]},
  {k:'macro',ri:7,nm:'马洲集团',col:'#7d6608',f:[['马洲集团秘书 奥利薇',[478,350,758,763,569],'a','Oleana','dyn'],['马洲集团总裁 洛兹',[589,601,598,863,879],'b','Rose','dyn']]},
  {k:'star',ri:8,nm:'天星队',col:'#6c3483',f:[['天星队恶组老大 皮拿',[332,430,943,553,983],'a','Star_Giacomo'],['天星队炎组老大 梅洛可',[324,839,229,59,936],'a','Star_Mela'],['天星队毒组老大 秋明',[435,89,691,748,966],'a','Star_Atticus'],['天星队仙组老大 奥尔迪加',[707,184,40,858,927],'a','Star_Ortega'],['天星队斗组老大 枇琶',[57,454,766,448,979],'a','Star_Eri'],['天星队老大 牡丹',[197,134,135,136,470,700],'b','Star_Penny','tera','妖精']]}];
const EV_NEED=4, evOpen=o=>DEVALL()||regGyms(o.ri)>=EV_NEED;
const evLv=ri=>{ const G=TR.regions[ri].gyms, g=G[Math.min(4,G.length-1)]; return Math.max(...g.team.map(x=>x[1])); };
/* 讨伐等级（Kris 2026-12-26，取代原本的普通 / 困难 / 地狱难度）：同一个组织每讨伐成功一次，下次对手等级 +10，最高 Lv100；奖励照旧（首次 + 每日） */
const evMul=(r,m)=>({coins:r.coins*m,...(r.stars?{stars:r.stars*m}:{}),...(r.items?{items:Object.fromEntries(Object.entries(r.items).map(([k,v])=>[k,v*m]))}:{})});
const evRW=o=>{ const m=1; return {first:evMul({coins:3000+o.f.length*500,stars:120+o.f.length*20,items:{candy:2}},m),daily:rpR(evMul({coins:400+o.f.length*100,stars:8},m))}; };
const evKey=()=>['c','d'];
const evDone=o=>!!((S.evil||{})[o.k]||{}).c;
const evWins=o=>{ const r=(S.evil||{})[o.k]||{}; return r.w!=null?r.w:['c','c1','c2'].filter(k=>r[k]).length; };   /* 以前打过的：按以前打赢过几个难度算 */
const evBon=o=>10*evWins(o);
const evLvA=(lv,o)=>Math.max(lv,Math.min(100,lv+evBon(o)));
/* 讨伐战的变身跟着地区（Kris 2026-11-28；2026-12-02 定死：只看组织所在地区，地区没有的就不变身）：丰缘、卡洛斯 Mega，阿罗拉 Z 招式，伽勒尔 极巨化，帕底亚 太晶化；首领和干部都会用，手下不用 */
const EV_GIM={2:'mega',5:'mega',6:'z',7:'dyn',8:'tera'};
const EV_TT={'天星队恶组老大 皮拿':'恶','天星队炎组老大 梅洛可':'火','天星队毒组老大 秋明':'毒','天星队仙组老大 奥尔迪加':'妖精','天星队斗组老大 枇琶':'格斗'};
const evAv=(a,ace,sz)=>{ const b=a&&a[0]==='@'?TRIMG[a.slice(1)]:EVIMG[a]; return b?`<img src="data:image/png;base64,${b}" alt="" style="width:${Math.round(sz*1.3)}px;height:${sz}px;object-fit:contain;object-position:center bottom;image-rendering:${sz>=100?'pixelated':'auto'};flex:none">`:`<img src="${SPR[ace]}" alt="" style="width:${sz}px;height:${sz}px;object-fit:contain;image-rendering:pixelated;flex:none">`; };
/* 每日两组（Kris 2026-12-02）：用日期当种子，从全部地区的组织里抽两个，同一天谁看都一样 */
const evToday=()=>{ const r=seedRnd('evil'+today()), L=EVORG.slice(); for(let i=L.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [L[i],L[j]]=[L[j],L[i]]; } return L.slice(0,2); };
const EVF={g:'F'}, EVM={g:'M'}, EV_SET={   /* 照原作的队伍（Kris 2026-11-28，X·Y 弗拉达利研究所）：[id, 等级, 特性, 招式, 其他]；四位科学家的宝可梦全部是雌性，等级照原作，库瑟洛斯奇和弗拉达利也跟着原作的等级 */
  '闪焰队科学家 芭菈':[[510,46,7,[252,389,269,163],EVF],[625,48,39,[400,442,404,421],EVF]],
  '闪焰队科学家 克蕾儿':[[310,46,9,[85,98,53,86],EVF],[452,48,4,[400,404,398,367],EVF]],
  '闪焰队科学家 茉蜜姬':[[229,46,48,[46,53,188,492],EVF],[461,48,46,[400,98,420,67],EVF]],
  '闪焰队科学家 阿可碧':[[262,46,22,[242,389,269,373],EVF],[621,48,125,[57,242,337,421],EVF]],
  '闪焰队科学家 库瑟洛斯奇':[[169,48],[687,48],[510,48]],
  '闪焰队首领 弗拉达利':[[620,49],[430,49],[668,49],[130,51,0,null,{shiny:true}]],
  /* 火红·叶绿：火箭队仓库的研究员澄夫（Kris 2026-11-28） */
  '火箭队研究员 澄夫':[[100,46,9,[129,103,209,49]],[101,46,9,[209,49,103,268]],[81,46,5,[103,129,209,86]],[82,46,5,[161,209,86,49]],[137,46,36,[161,160,105,60]]],
  /* 剑·盾：奥利薇（洛兹大厦）、洛兹（能源工厂），王牌会超极巨化 */
  '马洲集团秘书 奥利薇':[[478,50,81,[506,196,261,104],EVF],[350,51,63,[57,219,392,105],EVF],[758,50,212,[474,510,139,406],EVF],[763,50,214,[688,23,445,512],EVF],[569,52,133,[441,707,350,390],EVF]],
  /* 朱·紫：天星队五位组老大（星尘★之路之后的再战）和牡丹，牡丹的仙子伊布会太晶化 */
  '天星队恶组老大 皮拿':[[332,65,8,[331,389,596,9],EVF],[430,65,15,[542,399,94,366],EVM],[943,65,22,[583,242,371,423],EVM],[553,65,22,[89,242,337,424],EVF],[983,66,128,[869,442,14,444],EVM]],
  '天星队炎组老大 梅洛可':[[324,65,70,[776,281,394,444],EVF],[839,65,243,[535,350,776,89],EVM],[229,65,48,[126,399,188,422],EVM],[59,65,22,[394,245,370,315],EVF],[936,66,18,[396,890,412,94],EVM]],
  '天星队毒组老大 秋明':[[435,65,1,[389,92,474,53],EVF],[89,65,1,[482,107,409,151],EVM],[691,65,38,[406,474,92,182],EVM],[748,65,196,[661,56,474,59],EVF],[966,66,142,[859,398,428,315],EVM]],
  '天星队仙组老大 奥尔迪加':[[707,65,158,[430,605,115,113]],[184,65,37,[401,583,8,280],EVF],[40,65,56,[34,583,7,9],EVF],[858,65,131,[94,605,247,581],EVF],[927,66,273,[242,583,423,424],EVM]],
  '天星队斗组老大 枇琶':[[57,65,72,[441,707,238,157],EVF],[454,65,107,[398,280,389,8],EVM],[766,65,222,[370,441,402,89],EVM],[448,65,80,[406,396,399,245],EVM],[979,66,72,[889,370,8,441],EVM]],
  '天星队老大 牡丹':[[197,62,28,[399,98,608,94],EVM],[134,62,11,[56,98,608,62],EVM],[135,62,95,[87,98,608,42],EVM],[136,62,18,[394,98,608,83],EVM],[470,62,102,[348,98,608,404],EVF],[700,63,56,[585,98,608,247],EVF]],
  '马洲集团总裁 洛兹':[[589,55,75,[529,442,224,14],EVM],[601,56,57,[544,508,528,372]],[598,55,160,[360,438,776,174],EVM],[863,55,181,[442,103,421,675],EVF],[879,57,125,[484,442,667,428],EVF]]};
function evRange(o){ const L=evLv(o.ri), v=o.f.flatMap(([n,t,r])=>EV_SET[n]?EV_SET[n].map(x=>x[1]):[L+(r==='g'?-5:r==='a'?-2:3)]).map(x=>evLvA(x,o)), a=Math.min(...v), b=Math.max(...v); return a===b?a:`${a}–${b}`; }
function evFin(o){ const k=o.k; S.evil=S.evil||{}; const r=S.evil[k]=S.evil[k]||{}, RW=evRW(o), [ck,dk]=evKey(), dn=''; r.w=Math.min(99,evWins(o)+1); { const J=evJ(); if(evToday().includes(o)&&!J.o.includes(o.k)) J.o.push(o.k); } let t; if(!r[ck]){ r[ck]=1; r[dk]=today(); give(RW.first); t=`成功讨伐了${o.nm}${dn}！奖励：${rtext(RW.first)}`; } else if(r[dk]!==today()){ r[dk]=today(); give(RW.daily); t=`今天第一次讨伐${o.nm}${dn}成功：${rtext(RW.daily)}`; } else t=`又一次讨伐了${o.nm}${dn}（今天的奖励已经领过了）`; save(); return t; }
function evFight(k){ const o=EVORG.find(x=>x.k===k); if(!o) return; if(!DEVALL()&&!evToday().includes(o)) return toast('这个组织今天没有出现'); if(!evOpen(o)) return toast(`要先拿到${TR.regions[o.ri].region_zh} ${EV_NEED} 个徽章`); const L=evLv(o.ri), A=lv=>evLvA(lv,o), dn=evWins(o)?`（第 ${evWins(o)+1} 次）`:'';
  /* 火箭队三人组（Kris 2026-11-28）：双打，武藏和小次郎一起上，喵喵最后出来 */
  if(o.dbl){ const [nm,team]=o.f[0]; return startDouble(`讨伐战 · ${o.nm}${dn}`,team.map(id=>({id,lv:A(L+3)})),null,undefined,()=>evFin(o),undefined,undefined,{av:evAv(o.f[0][3],team[team.length-1],122),logo:evLogo(o),init:d=>{ d.log[0]=`${o.nm}登场了！「既然你诚心诚意地发问了，我们就大发慈悲地告诉你！」`; }}); }
  const G=EV_GIM[o.ri]||null;
  const fights=o.f.map(([name,team,r,av,gk,tt,shy])=>{ const lv=A(L+(r==='g'?-5:r==='a'?-2:3)); const set=EV_SET[name];
    const g=r==='g'?null:G, t=tt||(g==='tera'?(EV_TT[name]||SP[team[team.length-1]][2]):null);   /* 干部也用地区的变身 */
    if(set) return {name,team,lv:A(Math.max(...set.map(x=>x[1]))),gk:g,tt:t,av:evAv(av,team[team.length-1],122),foes:set.map(([id,l,ab,mv,x])=>({id,lv:A(l),...(ab?{abO:ab}:{}),...(mv?{mv}:{}),...(x||{})}))};
    return {name,team,lv,gk:g,tt:t,av:evAv(av,team[team.length-1],122),foes:team.map(id=>({id,lv,...(shy&&shy.includes(id)?{shiny:true}:{})}))}; });   /* 弗拉达利的暴鲤龙是异色的（Kris 2026-11-28）；都给 foes，Mega 会挑队伍里能 Mega 的那只 */
  chnStart({tag:'讨伐战',label:`讨伐战 · ${o.nm}${dn}`,fights,logo:evLogo(o),finish:()=>evFin(o)});   /* logo：进入对战的转场用组织标志代替精灵球（Kris 2026-12-26） */ }
/* 讨伐战页（Kris 2026-12-18 改版）：上面讨伐大厅（进度、今日组织、累计讨伐次数、看今日 / 全部组织 + 地区）；组织卡片用组织的颜色；点「讨伐」先弹讨伐准备（连战路线、规则、奖励、队伍） */
let evView='today', evReg=-1;
const evShort=n=>n.replace(/^.*? /,'');
const evRole=(r,isLast)=>isLast?'首领':r==='a'?'干部':r==='g'?'手下':'成员';
function evSteps(o){ const L=evLv(o.ri), A=lv=>evLvA(lv,o);
  if(o.dbl){ const [nm,team,,av]=o.f[0]; return [{k:'双打',boss:1,av:evAv(av,team[team.length-1],72),name:nm,sub:`${team.length} 只 · Lv${A(L+3)} · 两人一起上`,mons:team.map(id=>[id,A(L+3)])}]; }
  return o.f.map(([name,team,r,av],i,a)=>{ const set=EV_SET[name], lv=set?A(Math.max(...set.map(x=>x[1]))):A(L+(r==='g'?-5:r==='a'?-2:3)), last=i===a.length-1;
    return {k:last?'最终战':`第 ${i+1} 战`,boss:last,av:evAv(av,team[team.length-1],72),name:`${evRole(r,last)} · ${evShort(name)}`,sub:`${(set||team).length} 只 · Lv${lv}`,mons:set?set.map(x=>[x[0],A(x[1])]):team.map(id=>[id,lv])}; }); }
function evPrep(k){ const o=EVORG.find(x=>x.k===k); if(!o) return; const r=(S.evil||{})[o.k]||{}, [ck,dk]=evKey(), RW=evRW(o), first=!r[ck], dd=r[ck]&&r[dk]===today(), steps=evSteps(o), wn=evWins(o), G=EV_GIM[o.ri], last=o.f[o.f.length-1]; B=null; D=null;
  $('#battle').innerHTML=`<div class="grpv chpv chpv-ev" style="--ac:${o.col}"><div class="chpvh"><div><small class="chk">${TR.regions[o.ri].region_zh} · 讨伐准备${wn?` · 第 ${wn+1} 次`:''}</small><h2 style="color:${o.col}">${o.nm}</h2><div class="muted">${o.dbl?'双打讨伐：两人一起上场。':`连续击败组织成员，最终挑战首领${evShort(last[0])}。`}</div></div><button class="btn alt" data-evx>关闭</button></div>
    ${chRoute(steps)}
    <div class="chpvg">${chRules([o.dbl?'双打：场上两边各 2 只，队伍至少要 2 只':`依次击败 ${steps.length-1} 位成员，最后挑战首领`,'战斗之间 HP 不恢复，倒下的宝可梦不能再上场',G?`干部和首领会${GMN[G]}；手下不变身`:'这个地区的组织不变身',wn?(evRange(o)===100?`第 ${wn+1} 次讨伐：对手已经是最高 Lv100`:`第 ${wn+1} 次讨伐：对手等级 +${evBon(o)}（最高 Lv100）`):'每讨伐成功一次，下次对手等级 +10（最高 Lv100）'])}
      <div class="chrwbox"><b>奖励</b><div class="chrwl">${coinIcon(18)}<span>${first?`第一次讨伐成功：${rtext(RW.first)}`:`每天第一次讨伐成功：${rtext(RW.daily)}${dd?'（今天已领）':''}`}</span></div>${first?'':'<div class="muted">首次奖励已领取</div>'}</div></div>
    ${chTeamEd(!!o.dbl)}
    <div class="chgo"><button class="btn big red" data-evgo="${o.k}" data-chgo="开始${o.dbl?'':'连续'}讨伐" ${chTeOK(!!o.dbl).usable?'':'disabled'}>开始${o.dbl?'':'连续'}讨伐</button></div></div>`;
  $('#modal').hidden=false; }
document.addEventListener('click',e=>{ const x=e.target.closest&&e.target.closest('[data-evx],[data-evgo]'); if(!x) return; $('#modal').hidden=true; chTeSel=null; if(x.dataset.evgo){ window.__tpOnce=1; evFight(x.dataset.evgo); window.__tpOnce=0; } else render(); });
/* ---------- 君莎警官 · 讨伐协查中心（Kris 2026-12-26）：通缉公告（今日两个组织 + 情报）、协查任务（今天的 2 个通缉组织各一个，小奖励，全部完成再送稀有道具；原本的「累计讨伐 3 次」已拿掉）、对话跟着状态变；人物图用火红叶绿原版的警察 ---------- */
const JENNY_IMG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAUCAYAAAC9BQwsAAABh0lEQVR4Xp1TsVLCQBDdOBaMnZ12tA6VdIEqyR8olVhBp3RJRyuV0gU7qRIrtLSDVEgXK6QTO6mks43zFnY9ZjLi+GZusrl77+7d7p7ljyMSpMEo058clG9cS6Z3TdHRYf03HaVBnIl4B8xu9XyrCMDG4CJm4X+gwtlHvFVvcvSOwF/EAmQp+xqGtOe1yLEbujCKFxy79QOdSyZ9Ei6fuJjNqe041En6SnpNixwnkyedAwdcxrqOWdtxsrfQR8ZyB9bAwTo0mpzmaZk3ghX5mjEgHC2HP46sZrzkCbEtMO2BA+6G1emgyDbEMqzJEIvCgVXLsRvaNZdnTWp1Xc6eCWQ79EfUu7/TsvEdew+u8tBW0fUnkzEQmz0sXE1OxT7m04B6sK8bSYw1cAQW/ErjAhcnQ/4K6Xnywv+3j56KkCAWAniLsCSE6WDVAKXau26IlpRnpb3KCbF/TizVVieIA4jAKdPqOhtNXinMiZZX1EkSrVe36qEcVCkQJUaq1Sogd9Uir5E3/w1cVteniAptVwAAAABJRU5ErkJggg==';

});
__PART('15-challenge#2',function(){
const evLogo=o=>{ const b=EVLOGO[o.k]||EVLOGO[o.k.startsWith('rocket')||o.k==='trio'?'rocket':'']; return b?'data:image/webp;base64,'+b:null; };
const EVJ_RW={coins:1500,stars:20};
function evJ(){ const t=today(); if(!S.evJ||S.evJ.d!==t) S.evJ={d:t,o:[],cl:[0,0],all:0}; return S.evJ; }
function evJTasks(){ const J=evJ(), T=evToday(); return [...T.map(o=>({nm:`讨伐 ${o.nm}`,sub:`${TR.regions[o.ri].region_zh} · 今日通缉`,done:J.o.includes(o.k),p:J.o.includes(o.k)?1:0,max:1}))].map((x,i)=>({...x,i,cl:!!J.cl[i]})); }
function evJWeak(ids){ const ace=ids[ids.length-1], ty=[SP[ace][2],SP[ace][8]].filter(Boolean); return Object.keys(TYC).map(a=>[a,ty.reduce((m,d)=>m*gMul(a,d),1)]).filter(x=>x[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]); }
function evJLine(T,tasks){ const J=evJ(), rdy=tasks.filter(t=>t.done&&!t.cl).length+(tasks.every(t=>t.cl)&&!J.all?1:0), dn=T.filter(o=>J.o.includes(o.k));
  if(rdy) return '辛苦了！协查奖励已经可以领取了，在右边的「协查任务」领吧！';
  if(dn.length===T.length&&J.all) return '今天的案件全部解决了！各地的治安都靠你了。明天还会有新的通缉情报。';
  if(dn.length===T.length) return `两个组织都被击退了，干得漂亮！记得来领协查奖励！`;
  if(dn.length) return `干得好！${dn[0].nm}已经被击退了，还剩 ${T.find(o=>!J.o.includes(o.k)).nm}，继续加油！`;
  if(!DEVALL()&&T.every(o=>!evOpen(o))) return `今天通缉的组织在${[...new Set(T.map(o=>TR.regions[o.ri].region_zh))].join('、')}活动，那里的徽章还不够 ${EV_NEED} 个……先去挑战道馆再来协助我们吧！`;
  return `训练家！今天${T.map(o=>o.nm).join('和')}在各地活动，我已经把情报整理好了，请协助我们讨伐！`; }
function evJHtml(){ const T=evToday(), J=evJ(), tasks=evJTasks(), allDone=tasks.every(t=>t.cl), pend=tasks.filter(t=>!t.done).length;
  const intel=T.map(o=>{ const last=o.f[o.f.length-1], ids=last[1], ace=ids[ids.length-1], wk=evJWeak(ids), dn=J.o.includes(o.k), op=evOpen(o)||DEVALL();
    return `<div class="jci" style="--ac:${o.col}"><img class="jcace${evLogo(o)?' logo':''}" src="${evLogo(o)||spf(ace,false)}" alt="${o.nm}标志"><div class="jcix"><div class="jcin"><b>${o.nm}</b><span class="chtag ${dn?'ok':op?'td':''}">${dn?'今日已讨伐':op?'通缉中':'徽章不够'}</span></div><small>${TR.regions[o.ri].region_zh} · 首领 ${evShort(last[0])} · 王牌 ${SP[ace][0]}</small><div class="jcwk">弱点${wk.length?wk.map(t=>`<i class="jcty" style="background:${TYC[t]||'#aaa'}">${t}</i>`).join(''):'<span class="muted">没有明显弱点</span>'}</div></div><button class="btn alt jcgo" data-jcgo="${o.k}">查看 ›</button></div>`; }).join('');
  const task=tasks.map(t=>`<div class="jct ${t.cl?'cl':t.done?'rdy':''}"><span class="jctk">${t.cl?'✓':t.done?'!':''}</span><div class="jctx"><b>${t.nm}</b><small>${t.sub} · ${t.p}/${t.max}</small></div>${t.cl?'<span class="lbps">已领取</span>':t.done?`<button class="btn" data-jcl="${t.i}">领取</button>`:`<span class="jcrw">${rtextH(EVJ_RW)}</span>`}</div>`).join('')
    +`<div class="jct bonus ${J.all?'cl':allDone?'rdy':''}"><span class="jctk">★</span><div class="jctx"><b>全部完成奖励</b><small>今天 2 个通缉组织都讨伐完 · 稀有道具 ×1</small></div>${J.all?'<span class="lbps">已领取</span>':allDone?'<button class="btn" data-jcl="all">领取</button>':`<span class="jcrw">${tasks.filter(t=>t.cl).length}/${tasks.length}</span>`}</div>`;
  return `<div class="card jcc"><div class="jchd"><div class="jcnpc" aria-hidden="true"><img class="jcpol" src="${JENNY_IMG}" alt=""></div><div class="jcq"><div class="jcqh"><b>君莎警官 · 讨伐协查中心</b><span class="jcon">● 值勤中</span></div><p>${evJLine(T,tasks)}</p><div class="jcchips"><span>今日通缉组织 ×${T.length}</span><span>${pend?`待处理案件 ×${pend}`:'案件全部处理完'}</span></div></div></div>
    <div class="jcg"><div><h3 class="jch">今日通缉公告</h3>${intel}</div><div><h3 class="jch">协查任务 <small class="muted">每天 0 点更新</small></h3>${task}</div></div></div>`; }
document.addEventListener('click',e=>{ const g=e.target.closest('[data-jcgo]'); if(g){ const b=document.querySelector(`[data-evp="${g.dataset.jcgo}"]`); const c=b&&(b.closest('.chcard,.card')||b); if(c){ c.scrollIntoView({block:'center',behavior:'smooth'}); c.classList.remove('jcflash'); void c.offsetWidth; c.classList.add('jcflash'); } return; }
  const c=e.target.closest('[data-jcl]'); if(!c) return; const J=evJ(), k=c.dataset.jcl;
  if(k==='all'){ if(J.all||!evJTasks().every(t=>t.cl)) return; rwRun('协查奖励 · 全部完成',()=>{ const r={items:{}}; Object.entries(rareDrop()).forEach(([a,v])=>r.items[a]=(r.items[a]||0)+v); J.all=1; give(r); return `君莎警官：「谢谢你的协助！这是警察署的一点心意。」${rtext(r)}`; }); }
  else { const t=evJTasks()[+k]; if(!t||!t.done||t.cl) return; rwRun('协查奖励',()=>{ J.cl[+k]=1; give(EVJ_RW); return `完成协查任务「${t.nm}」：${rtext(EVJ_RW)}`; }); }
  save(); render(); });
function rEvil(){ const T=evToday(), all=evView==='all', L=all?EVORG.filter(o=>evReg<0||o.ri===evReg):T, R=TR.regions[(L[0]||T[0]).ri], rec=k=>(S.evil||{})[k]||{}, done=EVORG.filter(o=>rec(o.k).c).length;
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh evhall trh4"><div class="xart" style="background-image:url(${XART['rg'+(R?TR.regions.indexOf(R)+1:0)]||XART.wild})"></div><h2 class="xt">组织讨伐</h2><div class="muted">连战手下、干部和首领，每天出现两个组织。</div>
    <div class="lgov"><div><b>${done}<small> / ${EVORG.length}</small></b><span>已讨伐组织</span></div><div><b>${T.length}</b><span>今日组织</span></div><div><b>${EVORG.reduce((a,o)=>a+evWins(o),0)}</b><span>累计讨伐次数</span></div></div>
    <div class="row" style="margin:8px 0 0;gap:6px;align-items:center;flex-wrap:wrap"><b>查看</b><button class="btn fchip ${all?'alt':'on'}" data-evv="today">今日组织</button><button class="btn fchip ${all?'on':'alt'}" data-evv="all">全部组织</button>${all?`<span class="evsep"></span><button class="btn fchip ${evReg<0?'on':'alt'}" data-evr="-1">全部地区</button>${TR.regions.map((r,i)=>EVORG.some(o=>o.ri===i)?`<button class="btn fchip ${evReg===i?'on':'alt'}" data-evr="${i}">${r.region_zh}</button>`:'').join('')}`:''}</div></div>
  ${evJHtml()}
  <div class="chlist">${L.map(o=>{ const r=rec(o.k), [ck,dk]=evKey(), td=T.includes(o), ok=evOpen(o)&&(td||DEVALL()), RW=evRW(o), wn=evWins(o), dd=r[ck]&&r[dk]===today(), last=o.f[o.f.length-1], ace=last[1][last[1].length-1];
    const st=!td&&!DEVALL()?'off':!ok?'lock':r[ck]?'done':'open';
    const mem=o.dbl?last[1].map(id=>chMon(id,evLvA(evLv(o.ri)+3,o))).join(''):o.f.map(([n,t,rr,a],i,A)=>`<span class="chmem${i===A.length-1?' boss':''}" title="${n}">${evAv(a,t[t.length-1],56)}<b>${evShort(n).replace(/^(.*)(手下|成员|职员|员工)$/,'$2')}</b><small>${evRole(rr,i===A.length-1)} · ${(EV_SET[n]||t).length} 只</small></span>`).join('');
    return chCard({tier:'ev',ac:o.col,st,stTxt:st==='done'?'已讨伐':st==='open'?'未讨伐':undefined,k:TR.regions[o.ri].region_zh,k2:o.dbl?'三人组':'组织首领',av:evAv(last[3],ace,118),name:o.nm,
      tags:(td?'<span class="chtag td">今日出现</span>':'')+(wn?`<span class="chtag ok">已讨伐 ${wn} 次${evRange(o)===100?' · 已到 Lv100':` · 等级 +${evBon(o)}`}</span>`:''),
      sub:o.dbl?`首领：${evShort(last[0])} · 双打 · ${last[1].length} 只 · Lv${evLvA(evLv(o.ri)+3,o)}`:`首领：${evShort(last[0])} · <b>${o.f.length} 连战</b> · Lv${evRange(o)} · 组织成员 ${o.f.length} 人`,
      cond:!evOpen(o)?chCond([[`${TR.regions[o.ri].region_zh}徽章 ${EV_NEED} 个`,false,`${regGyms(o.ri)}/${EV_NEED}`]]):'',
      team:mem,teamH:o.dbl?'对手阵容':'组织成员',teamN:o.dbl?'':`${o.f.length} / ${o.f.length}`,
      side:`<div class="chrw"><b>${r[ck]?'每天第一次':'首次讨伐奖励'}</b><span>${rtext(r[ck]?RW.daily:RW.first)}</span>${r[ck]?`<small>${dd?'今天已领取':'首次奖励已领取'}</small>`:''}</div>`,
      btn:`<button class="btn red" data-evp="${o.k}" ${ok?'':'disabled'}>${st==='off'?'今天没出现':!ok?'未开放':r[ck]?'再次讨伐':'开始讨伐'}</button>`}); }).join('')||'<div class="card muted">这个地区没有组织。</div>'}</div></section>`;
  document.querySelectorAll('[data-evv]').forEach(b=>b.onclick=()=>{ evView=b.dataset.evv; rEvil(); });
  document.querySelectorAll('[data-evr]').forEach(b=>b.onclick=()=>{ evReg=+b.dataset.evr; rEvil(); });
  document.querySelectorAll('[data-evp]').forEach(b=>b.onclick=()=>evPrep(b.dataset.evp)); }

/* ---------- dex ---------- */
let dexN=60, dexF={q:'',g:'0',o:'0',t:'0',e:'0',x:[],s:'num'};   /* 2026-12-24：o = 收集状态（全部 / 已登记 / 未登记），x = 特征（可以多选、一起筛），s = 排序 */
const bstOf=id=>(BASE6[id]||[]).reduce((a,x)=>a+x,0);

});
