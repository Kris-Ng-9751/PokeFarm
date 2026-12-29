/* 我的宝可梦牧场 · 战斗里的特性、树果、携带道具效果
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('36-battle-items#1',function(){
/* 命中、挡先制招式 */
function ab4Hit(orig,isD){ return function(att,def,sh,mine,nm){ if(!att||!def||!sh) return orig.apply(this,arguments); const C=isD?SC2:SC1, L=isD?D.log:B.log, an=isD?nm:(mine?'':'对方的 ')+SP[att.id][0];
  if(prioOf(sh)>0&&fcMine(att)!==fcMine(def)){ const q=ab4Side(def).find(o=>[214,219,296].includes(abOf(o))); if(q){ L.push(`${an} 使用了 ${sh.name}，但是 ${abNm(C,q)} 的${abName(abOf(q))}让它没法使出先制招式`); if(!isD) beat(mine,0); return 0; } }
  const aa=abOf(att), da=abOf(def); let s=sh; if(s.acc<=100){ let f=1; if(aa===55&&!SPECIAL.has(s.id)) f*=.8; if(da===77&&def.cnf>0) f*=.5; if(f!==1) s={...s,acc:s.acc*f}; }
  const sv=[]; const z=(o,ks,pos)=>{ if(o.stg&&ks.some(x=>pos?o.stg[x]>0:o.stg[x])){ sv.push([o,o.stg]); o.stg={...o.stg}; ks.forEach(x=>{ if(!pos||o.stg[x]>0) o.stg[x]=0; }); } };
  if(aa===51) z(def,['eva'],true); if(aa===109) z(def,['eva']); if(da===109) z(att,['acc']);
  try{ return orig.call(this,att,def,s,mine,nm); } finally{ sv.forEach(([o,st])=>{ o.stg=st; }); } }; }
hitBy=ab4Hit(hitBy,false); dHit=ab4Hit(dHit,true);
/* 先制：疾风之翼（HP 全满时飞行招式 +1）、先行治疗（回复招式 +3）：跟恶作剧之心一样，这回合开始前改先制度，回合结束还原 */
function ab4Prio(list){ const add=[]; list.forEach(([o,mv,full])=>{ const a=o&&abOf(o); if(a!==177&&a!==205) return; (mv||[]).forEach(id=>{ if(!MV[id]) return; if(a===177&&full&&MV[id][1]==='飞行') add.push([id,1]); if(a===205&&(AB4_HEAL.has(+id)||(SEC[id]&&SEC[id].dr>0)||(MVS[id]&&MVS[id].k==='heal'))) add.push([id,3]); }); });
  const old={}; add.forEach(([id,n])=>{ if(!(id in old)) old[id]=PRIO[id]; PRIO[id]=(PRIO[id]||0)+n; }); return ()=>Object.keys(old).forEach(id=>{ if(old[id]===undefined) delete PRIO[id]; else PRIO[id]=old[id]; }); }
{ const _bt=bTurn; bTurn=function(){ const b=B; const undo=b&&b.me?ab4Prio([[b.me,b.mvs,b.mh>=b.mx],[b.foe,b.fmv,b.fh>=b.fx]]):()=>{}; try{ return _bt.apply(this,arguments); } finally{ undo(); } }; }
{ const _dt=dTurn; dTurn=function(){ const d=D; const undo=d&&d.party?ab4Prio([...d.party.map(p=>[p.me,p.mvs,p.mh>=p.mx]),...d.foes.map(f=>[f,f.fmv,f.fh>=f.fx])]):()=>{}; try{ return _dt.apply(this,arguments); } finally{ undo(); } }; }
/* 速度 */
{ const _sf=xSpdF; xSpdF=function(o,v){ if(!o) return _sf.apply(this,arguments); const a=abOf(o), w=wxNow();
    if(ab4Cloud()&&((a===34&&(w==='sun'||w==='hsun'))||(a===33&&(w==='rain'||w==='hrain'))||(a===146&&w==='sand')||(a===202&&w==='hail'))) v/=2;
    if(a===95&&o.sta) v*=o.sta==='par'?3:1.5;   /* 飞毛腿（也不受麻痹减半） */
    if(a===84&&o.gemUsed) v*=2;   /* 轻装：宝石用掉之后 */
    if(a===112&&XT-(o._entT||0)<5) v*=.5; if(a===207&&ab4Ter()==='ele') v*=2; if(ab4Pdx(o)==='spe') v*=1.5;
    return _sf.call(this,o,v); }; }
/* 能力变化 */
{ const _st=stgText; stgText=function(C,o,sm){ if(!o||!sm||sm.__ab4) return _st.apply(this,arguments); const a=abOf(o), src=AB_SRC, by=src&&src!==o&&fcMine(src)!==fcMine(o);
    let x={...sm}, why=0; const keep=(k,w)=>{ delete x[k]; why=why||w; };
    if(by){ if(a===52&&x.atk<0) keep('atk',52); if(a===145&&x.def<0) keep('def',145); if(a===51&&x.acc<0) keep('acc',51);
      if(ab4Side(o).some(q=>abOf(q)===166)&&hasTy(o,'草')) Object.keys(x).forEach(k=>{ if(x[k]<0) keep(k,166); });
      if(a===240&&src&&C.hp(src)>0){ const ref={}; Object.keys(x).forEach(k=>{ if(x[k]<0){ ref[k]=x[k]; keep(k); } }); if(Object.keys(ref).length){ const t=_st.call(this,C,src,Object.defineProperty({...ref},'__ab4',{value:1})); x.__mir=`${abNm(C,o)} 的特性：镜甲！把能力下降反弹回去了！${t}`; } } }
    const blocked=Object.keys(sm).filter(k=>!(k in x));
    if(a===86) Object.keys(x).forEach(k=>{ x[k]*=2; });   /* 单纯 */
    const mir=x.__mir; delete x.__mir; let r=Object.keys(x).length?_st.call(this,C,o,Object.defineProperty(x,'__ab4',{value:1})):''; if(mir) r=r?r+'。'+mir:mir;
    if(blocked.length&&why) r=(r?r+'，':'')+`${abNm(C,o)} 的${abName(why)}让能力没有降低`;
    /* 跟风：对手提升能力时，自己也一样提升 */
    const ups={}; Object.keys(x).forEach(k=>{ if(x[k]>0) ups[k]=sm[k]; }); if(Object.keys(ups).length&&!sm.__op){ const b=fcSt(); const opp=b===B?[fcMine(o)?B.foe:B.me]:(fcMine(o)?dAlive('f').map(([fi])=>D.foes[fi]):dAlive('m').map(([pi])=>D.party[pi].me));
      opp.filter(q=>q&&abOf(q)===290&&C.hp(q)>0).forEach(q=>{ const t=_st.call(this,C,q,Object.defineProperty({...ups},'__op',{value:1})); r+=`。${abNm(C,q)} 的特性：跟风！${t}`; }); }
    return r; }; }
/* 异常状态 */
{ const _im=ailImmune; ailImmune=function(T,a){ if(!T) return _im.apply(this,arguments); const ab=abOf(T), st=/^(slp|par|brn|psn|tox|frz)$/.test(a);
    if(st&&(ab===213||(ab===102&&['sun','hsun'].includes(wxNow())&&!ab4Cloud()))) return true;
    if(a==='slp'&&ab4Side(T).some(q=>abOf(q)===175)) return true;
    if(st&&hasTy(T,'草')&&ab4Side(T).some(q=>abOf(q)===166)) return true;
    if((a==='psn'||a==='tox')&&AB_SRC&&AB_SRC!==T&&abOf(AB_SRC)===212&&ab!==17&&!isDgId(T.id)) return false;   /* 腐蚀：钢、毒属性也能中毒 */
    return _im.apply(this,arguments); }; }
/* 变化招式：黄金之躯、奇迹皮肤、芳香幕、吸盘 */
const AB4_AROMA=new Set([269,227,50,213,259,377]);
{ const _u=useStatus; useStatus=function(C,A,T,sh,mine){ const e=sh&&MVS[sh.id]; if(!e||!T||T===A||fcMine(A)===fcMine(T)) return _u.apply(this,arguments);
    const foeTg=e.k==='ail'||e.k==='swag'||(e.k==='stat'&&e.w===1)||AB4_AROMA.has(+sh.id)||[18,46].includes(+sh.id), head=`${abNm(C,A)} 使用了 ${sh.name}`;
    if(foeTg&&abOf(T)===283){ C.log(`${head}，但是 ${abNm(C,T)} 的黄金之躯让变化招式没有效果`); C.beat(A,0); return; }
    if(AB4_AROMA.has(+sh.id)){ const q=ab4Side(T).find(o=>abOf(o)===165); if(q){ C.log(`${head}，但是 ${abNm(C,q)} 的芳香幕保护了 ${abNm(C,T)}`); C.beat(A,0); return; } }
    if([18,46].includes(+sh.id)&&abOf(T)===21){ C.log(`${head}，但是 ${abNm(C,T)} 用吸盘牢牢贴住了地面`); C.beat(A,0); return; }
    const a=[...arguments]; if(foeTg&&abOf(T)===147&&sh.acc>50) a[3]={...sh,acc:50}; return _u.apply(this,a); }; }
/* 行动前：懒惰、早起；记下这回合谁已经行动过（分析） */
{ const _ca=canAct; canAct=function(C,o){ if(!o) return _ca.apply(this,arguments); const a=abOf(o), n=abNm(C,o);
    if(a===54&&o._loaf){ o._loaf=0; C.log(`${n} 正在偷懒`); C.beat(o,0); o._actT=XT; return false; }
    if(a===48&&o.sta==='slp'&&o.slpT>0) o.slpT=Math.max(0,o.slpT-1);
    const r=_ca.apply(this,arguments); o._actT=XT; if(r&&a===54) o._loaf=1; return r; }; }
/* 回合结束：蜕皮、湿润之躯；化学变化气体的主人不在场了，别人的特性恢复 */
function ab4End(C,list){ list.forEach(o=>{ if(!o||C.hp(o)<=0||!o.sta) return; const a=abOf(o);
    if((a===61&&Math.random()<.3)||(a===93&&['rain','hrain'].includes(wxNow())&&!ab4Cloud())){ const t=o.sta; o.sta=''; abSay(C,o,`治好了${{slp:'睡眠',par:'麻痹',brn:'灼伤',psn:'中毒',tox:'剧毒',frz:'冰冻'}[t]||'异常状态'}`); } });
  ab4GasFix(); list.forEach(o=>{ if(o&&abOf(o)===112&&XT-(o._entT||0)===4&&C.hp(o)>0) abSay(C,o,'终于发挥出真正的实力了'); }); }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over) ab4End(SC1,[B.me,B.foe]); }catch(e){ console.warn(e); } return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) ab4End(SC2,[...dAlive('m').map(([pi])=>D.party[pi].me),...dAlive('f').map(([fi])=>D.foes[fi])]); }catch(e){ console.warn(e); } return r; }; }
/* 化学变化气体：在场时其他宝可梦的特性都没效果（先把它们的特性记下来、改成没有；它不在场了再还原） */
function ab4GasFix(){ const act=fcActive(), on=act.some(o=>o.abO!==0&&abOf(o)===256&&!o.__gas);
  act.forEach(o=>{ if(on&&abOf(o)!==256&&!o.__gas){ o.__gas={has:'abO' in o,v:o.abO}; o.abO=0; } if(!on&&o.__gas){ if(o.__gas.has) o.abO=o.__gas.v; else delete o.abO; delete o.__gas; } });
  const b=fcSt(); if(b) [...(b===B?[...B.party.map(p=>p.me),...B.foes]:[...D.party.map(p=>p.me),...D.foes])].forEach(o=>{ if(o&&o.__gas&&!act.includes(o)){ if(o.__gas.has) o.abO=o.__gas.v; else delete o.abO; delete o.__gas; } }); }
/* 被打中之后 */
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ const hp0=C.hp(def), hp1=hp0-((r&&r.d)||0); _ah.apply(this,arguments); if(!sh||!r) return; const da=abOf(def), aa=abOf(att), sp=SPECIAL.has(sh.id), ct=r.d>0&&abContact(sh,sp), mx=C.mx(def);   /* 这里 HP 还没扣：hp0 是被打之前，hp1 是之后 */
    if(r.ab===274) abUp(C,def,{atk:1});
    if(!(r.d>0)) return;
    if(alive){
      if(da===130&&C.hp(att)>0&&!att.dis&&!att.__seal&&Math.random()<.3){ att.dis={id:+sh.id,t:4}; abSay(C,def,`${abNm(C,att)} 的 ${sh.name} 被封住了（4 回合）`); }
      if(da===271&&hp0>mx/2&&hp1<=mx/2) abUp(C,def,{atk:1,spa:1,spe:1,def:-1,spd:-1});
      if(da===238){ const L=fcActive().filter(o=>o!==def&&C.hp(o)>0&&o!==null); const k=AB_SRC; AB_SRC=def; const t=L.map(o=>stgText(C,o,{spe:-1})).join('，'); AB_SRC=k; if(t) abSay(C,def,t); }
      if(da===245){ const b=fcSt(); if(b&&b.wx!=='sand'&&!WX_STRONG.includes(b.wx)){ b.wx='sand'; b.wxT=5; b.wxBy=null; abSay(C,def,WXN.sand[2]); } }
      if(da===269){ const f=XF(); if(f&&f.ter!=='grass'){ f.ter='grass'; f.terT=5; abSay(C,def,'脚下长满了青草（5 回合）'); } }
      if(da===277&&ab4Wind(sh)&&!def._chg277){ def._chg277=1; abSay(C,def,'充满了电（下一次电属性招式威力 ×2）'); }
      if(da===295&&!sp){ const f=XF(), S2=f&&f[xSd(att)]; if(S2&&(S2.ts||0)<2){ S2.ts=(S2.ts||0)+1; abSay(C,def,`对手脚下撒满了毒菱（${S2.ts} 层）`); } } }
    if(ct&&C.hp(att)>0){
      if(da===152&&aa!==152&&!AB_NOCOPY.has(aa)){ att.abO=152; abSay(C,def,`${abNm(C,att)} 的特性变成了木乃伊`); }
      if(da===268&&aa!==268&&!AB_NOCOPY.has(aa)){ att.abO=268; abSay(C,def,`${abNm(C,att)} 的特性变成了甩不掉的气味`); }
      if(da===254&&alive&&!AB_NOCOPY.has(aa)){ att.abO=254; def.abO=aa; abSay(C,def,`和 ${abNm(C,att)} 交换了特性`); }
      if(da===253&&!(att.perish>0)){ att.perish=4; if(!(def.perish>0)&&alive) def.perish=4; abSay(C,def,`3 回合后双方都会倒下`); } }
    if(!alive&&aa===224&&C.hp(att)>0) abUp(C,att,{[ab4Top(att)]:1}); }; }
/* 污泥浆：吸取类招式反过来伤到自己 */
{ const _as=applySec; applySec=function(C,att,def,sh,d){ const e=sh&&SEC[sh.id]; if(e&&e.dr>0&&def&&abOf(def)===64&&d>0){ const sv=SEC[sh.id]; SEC[sh.id]={...sv,dr:-sv.dr}; try{ C.log(`${abNm(C,att)} 吸到了污泥浆！`); return _as.apply(this,arguments); } finally{ SEC[sh.id]=sv; } } return _as.apply(this,arguments); }; }
/* 出场 */
const ABWX={}; Object.keys(WXID).forEach(w=>{ if(!WX_STRONG.includes(w)) ABWX[WXID[w]]=w; });
{ const _we=wxEnter; wxEnter=function(id,mine,o){ const w=o&&!WXAB[id]&&ABWX[abOf(o)]; if(w){ WXAB[id]=w; try{ return _we.apply(this,arguments); } finally{ delete WXAB[id]; } } return _we.apply(this,arguments); }; }   /* 天气特性：看特性，不再只看宝可梦种类 */
{ const _ae=abEnter; abEnter=function(o,mine){ const b=B||D; if(!o||!b) return _ae.apply(this,arguments); o._entT=XT; o._loaf=0; delete o._chg277;
    const C=abCtx(), a=abOf(o), opp=b===B?[mine?B.foe:B.me].filter(Boolean):(mine?dAlive('f').map(([fi])=>D.foes[fi]):dAlive('m').map(([pi])=>D.party[pi].me)), n0=b.log.length;
    _ae.apply(this,arguments);
    if(a===22&&b===B) opp.forEach(t=>{ if(abOf(t)===52){ const j=b.log.length-1; if(j>=n0&&b.log[j].includes(`${SP[t.id][0]} 的攻击降低了`)){ t.stg.atk=Math.min(6,(t.stg.atk||0)+1); b.log[j]=b.log[j].replace(`${SP[t.id][0]} 的攻击降低了`,`但是 ${SP[t.id][0]} 的怪力钳让攻击没有降低`); } } });
    if(a===22) opp.forEach(t=>{ if(abOf(t)===275){ t.stg=t.stg||{}; t.stg.atk=Math.min(6,(t.stg.atk||0)+2); const j=b.log.length-1; if(j>=n0&&/攻击降低了/.test(b.log[j])) b.log[j]=b.log[j].replace(new RegExp(`${SP[t.id][0]} 的攻击降低了`),`${SP[t.id][0]} 的特性：看门犬！攻击反而提升了`); } });
    const say=t=>b.log.push(`${abNm(C,o)} 的特性：${abName(a)}！${t}`);
    if(a===107&&opp.some(t=>(t.fmv||(b===B&&t===B.me?B.mvs:[])||[]).some(m=>MV[m]&&MV[m][2]>0&&typeMultM(MV[m][1],o)>1))) say('感觉到了危险，全身发抖');
    if(a===108&&opp.length){ const t=opp[0], L=(t.fmv||(b===B?B.mvs:[])||[]).filter(m=>MV[m]); if(L.length){ const m=L.reduce((x,y)=>MV[y][2]>MV[x][2]?y:x); say(`看穿了 ${abNm(C,t)} 的 ${MV[m][0]}`); } }
    if(a===119&&opp.some(t=>t.held&&ITEMS[t.held])) say(opp.filter(t=>t.held&&ITEMS[t.held]).map(t=>`${abNm(C,t)} 带着 ${ITEMS[t.held][0]}`).join('，'));
    if(a===127) say('对手紧张得吃不下树果');
    if(a===13||a===76) say('天气的影响消失了');
    if(a===251){ const f=XF(); if(b.scr) b.scr={me:{},foe:{}}; if(f) ['me','foe'].forEach(s=>{ if(f[s]){ delete f[s].ref; delete f[s].ls; delete f[s].av; } }); say('双方的光墙、反射壁都消失了'); }
    if(a===301) ab4Ally(o).forEach(x=>{ const mx=C.mx(x), hp=C.hp(x); if(hp>0&&hp<mx){ const g=Math.min(mx-hp,Math.floor(mx/4)); C.set(x,hp+g); say(`招待了 ${abNm(C,x)}，回复了 ${g} HP`); } });
    if(a===294){ const x=ab4Ally(o)[0]; if(x&&x.stg&&Object.values(x.stg).some(Boolean)){ o.stg={...x.stg}; say(`复制了 ${abNm(C,x)} 的能力变化`); } }
    if(a===150&&opp.length&&!o._oid){ const T=opp[0]; if(T&&!T._oid&&!isDgId(T.id)){ o._oid=o.id; o.id=T.id; o.stg=lgTfPlain(o)?{}:{...(T.stg||{})}; o.tyO=monTypes(T).slice(); o.abO=abOf(T); const L=(T.fmv||(b===B?B.mvs:[])||[]).filter(m=>MV[m]).slice(0,4); if(b===B&&L.length){ if(o===B.me){ B._tfMv={mvs:B.mvs,pp:B.pp}; B.mvs=L.slice(); B.pp=L.map(()=>5); } else { B.fmv=L.slice(); B.foe.fmv=B.fmv; } } say(`变身成了 ${SP[T.id][0]}`); } }
    if(a===256){ say('周围充满了化学变化气体，其他宝可梦的特性都没有效果了'); ab4GasFix(); }
    if(a===42||a===71){ const L=opp.filter(t=>t&&(a===42?hasTy(t,'钢'):xGround(t))&&!hasTy(t,'幽灵')); if(L.length){ L.forEach(t=>{ t.trap=99; }); say(`${L.map(t=>abNm(C,t)).join('、')} 不能逃走、不能替换了`); } }
    if(a===229||a===227){ const f=XF(); const t=a===229?'grass':'psy'; if(f&&f.ter!==t){ f.ter=t; f.terT=5; say(a===229?'脚下长满了青草！草属性招式威力提高，每回合回复一点 HP（5 回合）':'脚下充满了奇妙的感觉！超能力属性招式威力提高，先制招式打不中（5 回合）'); } }
    if(abOf(o)!==256) ab4GasFix(); }; }
/* 准备阶段：特性后面标「对战无效果」 */
const abNoFx=a=>AB_NOFX[a]||'';

/* ---------- 特性补全（第五批，Kris 2026-12-05）：幻觉、跃跃欲逃、危险回避、舞者、化学之力 ----------
   幻觉：出场时假扮成队伍里最后一只还能战斗的宝可梦（名字、图都换掉，记录里也是假扮的名字），受到招式伤害就现出原形。
   跃跃欲逃 / 危险回避：被招式打到 HP 一半以下时想逃：这回合不再行动，回合结束回到同伴身边，由自己选下一只上场（真人对战里对方自己选）。
   舞者：别的宝可梦使出跳舞的招式后，紧接着跳同样的舞。化学之力（双打）：同伴倒下时继承它的特性。 */
const AB5_DANCE=new Set(Object.keys(MV).filter(k=>/^(剑舞|龙之舞|蝶舞|花瓣舞|羽毛舞|摇晃舞|摇摆舞|火之舞|觉醒之舞|新月舞|胜利之舞|流水旋舞)$/.test(MV[k][0])).map(Number));
[149,193,194,216,223].forEach(a=>{ delete AB_NOFX[a]; });
const ab5All=b=>b===B?[...B.party.map(p=>p.me),...B.foes]:b===D?[...D.party.map(p=>p.me),...D.foes]:[];
const ab5Bench=o=>{ const b=fcSt(); if(!b) return []; const mine=fcMine(o);
  if(b===B) return mine?B.party.map((p,i)=>i).filter(i=>i!==B.cur&&B.party[i].mh>0):B.foes.map((f,i)=>i).filter(i=>i!==B.fcur&&B.foes[i].fh>0);
  return mine?D.party.map((p,i)=>i).filter(i=>D.party[i].mh>0&&!D.my.includes(i)):D.foes.map((f,i)=>i).filter(i=>D.foes[i].fh>0&&!D.fo.includes(i)); };
/* 幻觉：假扮的对象 */
function ab5Ill(o,mine){ const b=fcSt(); if(!b||!o) return; const L=b===B?(mine?B.party.map(p=>[p.me,p.mh]):B.foes.map(f=>[f,f.fh])):(mine?D.party.map(p=>[p.me,p.mh]):D.foes.map(f=>[f,f.fh]));
  const t=L.slice().reverse().find(([x,h])=>x!==o&&h>0&&x.id!==o.id); if(!t){ delete o.__ill; return; } o.__ill=t[0].id; o.__ilB=!!t[0].shiny; o.__ilS=b.__ilN||0; o.__ilE=null; }
/* 记录里假扮的名字：每次画面更新前，把新的几行里的真名字换成假扮的名字（现出原形那一行之后不换） */
function ilFix(b){ if(!b||!b.log) return; const L=b.log; let i=b.__ilN||0; if(i>L.length) i=0; const ms=ab5All(b).filter(o=>o&&o.__ill&&SP[o.__ill]);
  if(ms.length) for(let j=i;j<L.length;j++) ms.forEach(o=>{ if(j>=o.__ilS&&(o.__ilE==null||j<o.__ilE)){ const rn=SP[o.id][0], dn=SP[o.__ill][0]; if(rn!==dn&&L[j].includes(rn)) L[j]=L[j].split(rn).join(dn); } });
  b.__ilN=L.length; }
/* 画面：图和名字换成假扮的样子 */
function ilDom(){ const b=fcSt(); if(!b) return; const sh=gfxShown(b), on=o=>o&&o.__ill&&SP[o.__ill]&&!(o.__ilE!=null&&sh>o.__ilE);
  const swap=(o,sel,inf,back)=>{ if(!on(o)) return; const im=document.querySelector('#battle '+sel); if(im){ const bk=back&&spb(o.__ill,o.__ilB), src=bk||spf(o.__ill,o.__ilB); if(im.getAttribute('src')!==src){ im.setAttribute('src',src); if(back) im.classList.toggle('flip',!bk); } }
    const box=document.querySelector('#battle '+inf); if(box){ const rn=SP[o.id][0], dn=SP[o.__ill][0], w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())) if(n.nodeValue.includes(rn)) n.nodeValue=n.nodeValue.split(rn).join(dn); } };
  if(b===B){ swap(B.foe,'#bfoe','.ginfo.f',false); swap(B.me,'#bme','.ginfo.m',true); }
  else { D.fo.forEach((fi,k)=>{ if(fi>=0) swap(D.foes[fi],`.gsp.df${k} img`,`.ginfo.df${k}`,false); }); D.my.forEach((pi,k)=>{ if(pi>=0) swap(D.party[pi].me,`.gsp.dm${k} img`,`.ginfo.dm${k}`,true); }); } }
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ ilDom(); }catch(e){} return r; }; }
{ const _br=bRender; bRender=function(){ try{ ilFix(B); }catch(e){} return _br.apply(this,arguments); }; }
{ const _dr=dRender; dRender=function(){ try{ ilFix(D); }catch(e){} return _dr.apply(this,arguments); }; }
{ const _ae=abEnter; abEnter=function(o,mine){ if(o){ delete o.__esc; if(abOf(o)===149) ab5Ill(o,mine); else delete o.__ill; } return _ae.apply(this,arguments); }; }
/* 被打中之后：幻觉现出原形；跃跃欲逃 / 危险回避；化学之力 */
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ const hp0=def?C.hp(def):0, hp1=hp0-((r&&r.d)||0); _ah.apply(this,arguments); if(!sh||!r||!(r.d>0)||!def) return; const b=fcSt();
    if(def.__ill&&def.__ilE==null&&b){ b.log.push(`${abNm(C,def)} 的幻觉解除了！`); def.__ilE=b.log.length-1; }
    const da=abOf(def), mx=C.mx(def);
    if(alive&&(da===193||da===194)&&hp0>mx/2&&hp1<=mx/2&&!def.__esc&&ab5Bench(def).length){ def.__esc=1; abSay(C,def,'想要回到同伴身边'); }
    if(!alive&&b===D) ab4Ally(def).forEach(x=>{ const xa=abOf(x), na=abOf(def); if(xa===223&&C.hp(x)>0&&na&&na!==223&&!AB_NOCOPY.has(na)){ x.abO=na; abSay(C,x,`继承了 ${abNm(C,def)} 的${abName(na)}`); } }); }; }
/* 想逃的这回合不再行动 */
{ const _ca=canAct; canAct=function(C,o){ if(o&&o.__esc) return false; return _ca.apply(this,arguments); }; }
/* 回合结束：回到同伴身边、换下一只上场 */
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ const b=B; if(b&&!b.over){
      if(b.me.__esc&&b.mh>0){ delete b.me.__esc; if(ab5Bench(b.me).length){ b.log.push(`${SP[b.me.id][0]} 回到了同伴身边！`); b.pick=true; } }
      if(b.foe.__esc&&b.fh>0){ delete b.foe.__esc; const L=ab5Bench(b.foe); if(L.length){ const old=SP[b.foe.id][0];
          if(typeof pvlOn==='function'&&pvlOn(b)&&PVL.role==='host'){ b.log.push(`对方的 ${old} 回到了同伴身边！`); b.__fWait=1; }
          else { const k=L.find(i=>i>b.fcur)??L[0], f=b.foe; Object.assign(f,{stg:{},cnf:0,inf:0,seed:0,prot:0,protLast:0,endure:0}); saveActive(); b.fcur=k; loadActive(); b.log.push(`对方的 ${old} 回到了同伴身边！对方派出了 ${SP[b.foe.id][0]}！`); wxEnter(b.foe.id,false,b.foe); } } } } }catch(e){ console.warn(e); } return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ const d=D; if(d&&!d.over){
      d.my.forEach((pi,sl)=>{ const p=pi>=0&&d.party[pi]; if(!p||!p.me.__esc) return; delete p.me.__esc; if(p.mh>0&&ab5Bench(p.me).length){ d.log.push(`${SP[p.me.id][0]} 回到了同伴身边！`); d.my[sl]=-1; (d.mneed=d.mneed||[]).includes(sl)||d.mneed.push(sl); } });
      d.fo.forEach((fi,sl)=>{ const f=fi>=0&&d.foes[fi]; if(!f||!f.__esc) return; delete f.__esc; const live=typeof pvlOn==='function'&&pvlOn(d), ok=live?ab5Bench(f).length:d.nf<d.foes.length;
        if(f.fh>0&&ok){ d.log.push(`对方的 ${SP[f.id][0]} 回到了同伴身边！`); Object.assign(f,{stg:{},cnf:0,inf:0,seed:0,prot:0,protLast:0,endure:0}); d.fo[sl]=-1; (d.need=d.need||[]).includes(sl)||d.need.push(sl); } }); } }catch(e){ console.warn(e); } return r; }; }
/* 舞者：别人跳舞之后跟着跳 */
let AB5_DANCING=0;
function ab5Dance(user,sh){ if(AB5_DANCING||!user||!sh||sh.tag||!AB5_DANCE.has(+sh.id)) return; const b=fcSt(); if(!b||b.over) return; const C=b===B?SC1:SC2;
  const ds=fcActive().filter(o=>o&&o!==user&&abOf(o)===216&&C.hp(o)>0&&!o.__esc); if(!ds.length) return; AB5_DANCING=1;
  try{ ds.forEach(o=>{ const mine=fcMine(o), mv=plain(+sh.id); b.log.push(`${abNm(C,o)} 的特性：舞者！`);
      const opp=b===B?(mine?B.foe:B.me):(mine?dAlive('f').map(([fi])=>D.foes[fi]):dAlive('m').map(([pi])=>D.party[pi].me))[0];
      if(mv.pow>0){ const t=b===B?opp:(fcMine(user)!==mine&&C.hp(user)>0?user:opp); if(!t||C.hp(t)<=0) return; if(b===B) hitBy(o,t,mv,mine); else dHit(o,t,mv,mine,xNm(o)); }
      else useStatus(C,o,b===B?opp:(opp||o),mv,mine); }); }
  finally{ AB5_DANCING=0; } }
{ const _h=hitBy; hitBy=function(att,def,sh){ const r=_h.apply(this,arguments); try{ ab5Dance(att,sh); }catch(e){ console.warn(e); } return r; }; }
{ const _h=dHit; dHit=function(att,def,sh){ const r=_h.apply(this,arguments); try{ if(!sh||!sh._spr) ab5Dance(att,sh); }catch(e){ console.warn(e); } return r; }; }
{ const _u=useStatus; useStatus=function(C,A,T,sh){ const r=_u.apply(this,arguments); try{ ab5Dance(A,sh); }catch(e){ console.warn(e); } return r; }; }


/* 跟携带道具有关的特性（Kris 2026-12-05，真人对战开放携带道具后补上）：
   笨拙：带的道具没有效果（宝石、生命宝珠、火焰 / 剧毒宝珠、红线都不发动）；顺手牵羊：被接触类招式打中、自己没带东西时，抢走对手带的道具；
   黏着：带的道具不会被抢走；共生（双打）：同伴用掉宝石后，把自己带的道具交给同伴。超级石、Z 纯晶不会被抢、也不会交出去 */
[103,124,60,180].forEach(a=>{ delete AB_NOFX[a]; });
const ab6Fixed=k=>!k||/^(ms_|zc_)/.test(k);
const ab6Klutz=o=>{ if(!o) return; const a=abOf(o); if(a===103&&!o.__kz){ o.__kz={held:o.held,gem:o.gem}; if(!ab6Fixed(o.held)) delete o.held; delete o.gem; } else if(a!==103&&o.__kz){ const z=o.__kz; delete o.__kz; if(z.held&&!o.held) o.held=z.held; if(z.gem&&!o.gem) o.gem=z.gem; } };
{ const _ae=abEnter; abEnter=function(o){ try{ ab6Klutz(o); }catch(e){} return _ae.apply(this,arguments); }; }
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ const g0=att&&att.gemUsed; _ah.apply(this,arguments); try{ if(!sh||!r||!att||!def) return;
    if(r.d>0&&abOf(def)===124&&!def.held&&!def.gem&&C.hp(att)>0&&abContact(sh,SPECIAL.has(sh.id))&&abOf(att)!==60){ const k=att.gem&&!att.gemUsed?att.gem:(!ab6Fixed(att.held)?att.held:null);
      if(k){ if(att.gem===k){ delete att.gem; } if(att.held===k) delete att.held; att.__lost=1; def.held=k; if(/^gm_/.test(k)){ def.gem=k; delete def.gemUsed; } abSay(C,def,`抢走了 ${abNm(C,att)} 的 ${ITEMS[k]?ITEMS[k][0]:'道具'}`); } }
    if(!g0&&att.gemUsed&&fcSt()===D){ const g=ab4Ally(att).find(x=>abOf(x)===180&&C.hp(x)>0&&((x.gem&&!x.gemUsed)||!ab6Fixed(x.held))); if(g){ const k=g.gem&&!g.gemUsed?g.gem:g.held;
        if(g.gem===k) delete g.gem; if(g.held===k) delete g.held; att.held=k; if(/^gm_/.test(k)){ att.gem=k; delete att.gemUsed; } abSay(C,g,`把 ${ITEMS[k]?ITEMS[k][0]:'道具'} 交给了 ${abNm(C,att)}`); } }
  }catch(e){ console.warn(e); } }; }

});
__PART('36-battle-items#2',function(){
const HD1TY={"hd_t0": "一般", "hd_t1": "火", "hd_t2": "水", "hd_t3": "电", "hd_t4": "草", "hd_t5": "冰", "hd_t6": "格斗", "hd_t7": "毒", "hd_t8": "地面", "hd_t9": "飞行", "hd_t10": "超能力", "hd_t11": "虫", "hd_t12": "岩石", "hd_t13": "幽灵", "hd_t14": "龙", "hd_t15": "恶", "hd_t16": "钢", "hd_t17": "妖精"};
(function(){ const H={"hd_cband": ["讲究头带", "有点讲究的头带。携带后攻击会提高，但只能使出相同的招式。", ""], "hd_cspecs": ["讲究眼镜", "有点讲究的眼镜。携带后特攻会提高，但只能使出相同的招式。", ""], "hd_cscarf": ["讲究围巾", "有点讲究的围巾。携带后速度会提高，但只能使出相同的招式。", ""], "hd_lefto": ["吃剩的东西", "携带后，宝可梦的 HP 会在战斗期间（每回合结束时）少量回复。", ""], "hd_bsludge": ["黑色淤泥", "携带后，毒属性宝可梦的 HP 会在每回合结束时少量回复；毒属性以外的宝可梦会受到伤害。", ""], "hd_sash": ["气势披带", "携带后，HP 全满时即使受到会倒下的攻击，也能仅以 1 HP 撑过去 1 次。", ""], "hd_vest": ["突击背心", "攻击用的背心。携带后特防会提高，但无法使出变化招式。", ""], "hd_eviol": ["进化奇石", "携带后，还能进化的宝可梦的防御和特防会提高。", ""], "hd_wpol": ["弱点保险", "携带后，被效果绝佳的招式击中时，攻击和特攻会大幅提高（用一次就没了）。", ""], "hd_ebelt": ["达人带", "携带后，效果绝佳的招式威力会提高。", ""], "hd_helmet": ["凸凸头盔", "携带后，受到接触类招式攻击时，能给攻击方造成伤害。", ""], "hd_t0": ["丝绸围巾", "携带后，一般属性的招式威力会提高。", ""], "hd_t1": ["木炭", "携带后，火属性的招式威力会提高。", ""], "hd_t2": ["神秘水滴", "携带后，水属性的招式威力会提高。", ""], "hd_t3": ["磁铁", "携带后，电属性的招式威力会提高。", ""], "hd_t4": ["奇迹种子", "携带后，草属性的招式威力会提高。", ""], "hd_t5": ["不融冰", "携带后，冰属性的招式威力会提高。", ""], "hd_t6": ["黑带", "携带后，格斗属性的招式威力会提高。", ""], "hd_t7": ["毒针", "携带后，毒属性的招式威力会提高。", ""], "hd_t8": ["柔软沙子", "携带后，地面属性的招式威力会提高。", ""], "hd_t9": ["锐利鸟嘴", "携带后，飞行属性的招式威力会提高。", ""], "hd_t10": ["弯曲的汤匙", "携带后，超能力属性的招式威力会提高。", ""], "hd_t11": ["银粉", "携带后，虫属性的招式威力会提高。", ""], "hd_t12": ["硬石头", "携带后，岩石属性的招式威力会提高。", ""], "hd_t13": ["诅咒之符", "携带后，幽灵属性的招式威力会提高。", ""], "hd_t14": ["龙之牙", "携带后，龙属性的招式威力会提高。", ""], "hd_t15": ["黑色眼镜", "携带后，恶属性的招式威力会提高。", ""], "hd_t16": ["金属膜", "携带后，钢属性的招式威力会提高。", ""], "hd_t17": ["妖精之羽", "携带后，妖精属性的招式威力会提高。", ""]}; for(const k in H){ HOLDI[k]=H[k]; ITEMS[k]=[H[k][0],H[k][1]]; IMG[k]=HD1IMG[k]||IMG.pl_pixie; HOLDIMG[k]=HD1IMG[k]||''; ITEMPRICE[k]=8000; } })();
const hdOn=(o,k)=>!!o&&o.held===k&&abOf(o)!==103&&!(o.emb>0)&&!(typeof XF==='function'&&(XF()||{}).mr>0);   /* 笨拙、魔法空间：道具不起作用 */
const hdC=o=>B&&(o===B.me||o===B.foe)?SC1:SC2;
const HD_CH={hd_cband:'讲究头带',hd_cspecs:'讲究眼镜',hd_cscarf:'讲究围巾'};
const hdLock=o=>!o?'':(HD_CH[o.held]&&abOf(o)!==103&&!((XF()||{}).mr>0))?HD_CH[o.held]:abOf(o)===255?'一猩一意':'';   /* 只能用同一招：讲究系列道具、特性一猩一意 */
/* 伤害倍率（只算一次：连续攻击、击中要害会再叫 dmg，用 _hd 记号挡住） */
{ const _dm=dmg; dmg=function(a,d,sh){ if(!a||!d||!sh||!(sh.pow>0)||sh._hd) return _dm.apply(this,arguments);
    const sp=SPECIAL.has(sh.id); let k=1;
    if(hdOn(a,'hd_cband')&&!sp) k*=1.5; if(hdOn(a,'hd_cspecs')&&sp) k*=1.5;
    if(a.held&&HD1TY[a.held]===sh.type&&abOf(a)!==103) k*=1.2;
    if(hdOn(d,'hd_vest')&&sp) k/=1.5; if(hdOn(d,'hd_eviol')&&(EVO[d.id]||[]).length) k/=1.5;
    const r=_dm.call(this,a,d,{...sh,_hd:1}); if(!r||!(r.d>0)) return r;
    if(hdOn(a,'hd_ebelt')&&r.m>1) k*=1.2;
    return k===1?r:{...r,d:Math.max(1,Math.floor(r.d*k))}; }; }
/* 讲究围巾：速度 ×1.5 */
{ const _sf=xSpdF; xSpdF=function(o,v){ return _sf.call(this,o,hdOn(o,'hd_cscarf')?Math.floor(v*1.5):v); }; }
/* 讲究系列只能用同一招、突击背心不能用变化招式：出招前挡住（AI 也会避开），出场时解除 */
{ const _ae=abEnter; abEnter=function(o){ if(o) delete o.__ch; return _ae.apply(this,arguments); }; }
{ const _ca=canAct; canAct=function(C,o){ const nx=window.__nx, n=(C.mine(o)?'':'对方的 ')+SP[o.id][0];
    if(nx&&o&&hdLock(o)&&o.__ch&&o.__ch!==nx.id&&!/极巨/.test(nx.tag||'')&&MV[o.__ch]){ C.log(`${n} 因为${hdLock(o)}，只能使出 ${MV[o.__ch][0]}`); C.beat(o,0); return false; }
    if(nx&&hdOn(o,'hd_vest')&&!nx.pow&&MVS[nx.id]){ C.log(`${n} 因为突击背心，不能使用 ${nx.name}`); C.beat(o,0); return false; }
    const r=_ca.apply(this,arguments);
    if(r&&nx&&o&&hdLock(o)&&!o.__ch&&!/极巨/.test(nx.tag||'')&&MV[nx.id]) o.__ch=nx.id;
    return r; }; }
const hdBad=(o,id)=>!!o&&!!MV[id]&&((hdLock(o)&&o.__ch&&o.__ch!==id)||(hdOn(o,'hd_vest')&&!MV[id][2]&&MVS[id]));
{ const _fc=foeChoose; foeChoose=function(){ const r=_fc.apply(this,arguments); const f=B&&B.foe; if(!f||!r||!hdBad(f,r.id)) return r;
    if(f.__ch&&B.fmv.includes(f.__ch)&&!hdBad(f,f.__ch)) return plain(f.__ch); const ok=B.fmv.filter(i=>!hdBad(f,i)&&MV[i][2]>0); return ok.length?plain(ok[0]):r; }; }
{ const _dc=dFoeChoose; dFoeChoose=function(f,al){ const r=_dc.apply(this,arguments); if(!f||!r||!hdBad(f,r.mv)) return r;
    if(f.__ch&&(f.fmv||[]).includes(f.__ch)&&!hdBad(f,f.__ch)) return {...r,mv:f.__ch}; const ok=(f.fmv||[]).filter(i=>!hdBad(f,i)&&MV[i]&&MV[i][2]>0); return ok.length?{...r,mv:ok[0]}:r; }; }
/* 我方的招式按钮：不能用的变灰 */
const hdBtn=(o,mvs,sel)=>{ if(!o||!mvs) return; document.querySelectorAll(sel).forEach(b=>{ const i=+String(b.dataset.m??b.dataset.d).replace('mv:',''); if(!isNaN(i)&&mvs[i]!=null&&hdBad(o,mvs[i])){ b.disabled=true; b.title=hdOn(o,'hd_vest')&&!MV[mvs[i]][2]?'突击背心：不能用变化招式':`${hdLock(o)}：只能使出 ${MV[o.__ch][0]}`; } }); };
{ const _br=bRender; bRender=function(){ const r=_br.apply(this,arguments); try{ if(B&&!B.over) hdBtn(B.me,B.mvs,'#battle .gmoves [data-m]'); }catch(e){} return r; }; }
{ const _dr=dRender; dRender=function(){ const r=_dr.apply(this,arguments); try{ if(D&&!D.over){ const c=dCur(); if(c){ const p=D.party[c[0]]; hdBtn(p.me,p.mvs,'#battle .gmoves [data-d^="mv:"]'); } } }catch(e){} return r; }; }
/* 弱点保险、凸凸头盔（打中以后；这时 HP 还没扣：挨完的 HP = C.hp(def) - r.d） */
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah.apply(this,arguments); try{ if(!sh||!r||!(r.d>0)||!att||!def) return; const left=C.hp(def)-r.d;
    if(left>0&&r.m>1&&hdOn(def,'hd_wpol')){ def.__used=def.held; delete def.held; const t=stgText(C,def,{atk:2,spa:2}); C.log(`${abNm(C,def)} 的弱点保险发动了！${t}`); }
    if(hdOn(def,'hd_helmet')&&C.hp(att)>0&&abContact(sh,SPECIAL.has(sh.id))&&abOf(att)!==98){ const x=Math.max(1,Math.floor(C.mx(att)/6)); C.set(att,Math.max(0,C.hp(att)-x)); C.log(`${abNm(C,att)} 被凸凸头盔弄伤了（-${x}）`); C.beat(att,x); }
  }catch(e){ console.warn(e); } }; }
/* 吃剩的东西、黑色淤泥（每回合结束） */
function hdTurnEnd(C,list){ list.forEach(o=>{ if(!o||C.hp(o)<=0) return; const mx=C.mx(o), hp=C.hp(o), n=abNm(C,o);
  if((hdOn(o,'hd_lefto')||(hdOn(o,'hd_bsludge')&&hasTy(o,'毒')))&&hp<mx&&!(o.hblk>0)){ const g=Math.min(mx-hp,Math.max(1,Math.floor(mx/16))); C.set(o,hp+g); C.log(`${n} 用${ITEMS[o.held][0]}回复了一些 HP（+${g}）`); C.beat(o,-g); }
  else if(hdOn(o,'hd_bsludge')&&!hasTy(o,'毒')&&abOf(o)!==98){ const x=Math.max(1,Math.floor(mx/8)); C.set(o,Math.max(0,hp-x)); C.log(`${n} 受到黑色淤泥的伤害（-${x}）`); C.beat(o,x); } }); }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over) hdTurnEnd(SC1,[B.me,B.foe]); }catch(e){} return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) hdTurnEnd(SC2,[...dAlive('m').map(([pi])=>D.party[pi].me),...dAlive('f').map(([fi])=>D.foes[fi])]); }catch(e){} return r; }; }

});
__PART('36-battle-items#3',function(){
(function(){ const N={"br_occa": ["巧可果", "携带后，受到效果绝佳的火属性招式攻击时，伤害减半（吃掉就没了）。"], "br_passho": ["千香果", "携带后，受到效果绝佳的水属性招式攻击时，伤害减半（吃掉就没了）。"], "br_wacan": ["烛木果", "携带后，受到效果绝佳的电属性招式攻击时，伤害减半（吃掉就没了）。"], "br_rindo": ["罗子果", "携带后，受到效果绝佳的草属性招式攻击时，伤害减半（吃掉就没了）。"], "br_yache": ["番荔果", "携带后，受到效果绝佳的冰属性招式攻击时，伤害减半（吃掉就没了）。"], "br_chople": ["莲蒲果", "携带后，受到效果绝佳的格斗属性招式攻击时，伤害减半（吃掉就没了）。"], "br_kebia": ["通通果", "携带后，受到效果绝佳的毒属性招式攻击时，伤害减半（吃掉就没了）。"], "br_shuca": ["腰木果", "携带后，受到效果绝佳的地面属性招式攻击时，伤害减半（吃掉就没了）。"], "br_coba": ["棱瓜果", "携带后，受到效果绝佳的飞行属性招式攻击时，伤害减半（吃掉就没了）。"], "br_payapa": ["福禄果", "携带后，受到效果绝佳的超能力属性招式攻击时，伤害减半（吃掉就没了）。"], "br_tanga": ["扁樱果", "携带后，受到效果绝佳的虫属性招式攻击时，伤害减半（吃掉就没了）。"], "br_charti": ["草蚕果", "携带后，受到效果绝佳的岩石属性招式攻击时，伤害减半（吃掉就没了）。"], "br_kasib": ["佛柑果", "携带后，受到效果绝佳的幽灵属性招式攻击时，伤害减半（吃掉就没了）。"], "br_haban": ["莓榴果", "携带后，受到效果绝佳的龙属性招式攻击时，伤害减半（吃掉就没了）。"], "br_colbur": ["刺耳果", "携带后，受到效果绝佳的恶属性招式攻击时，伤害减半（吃掉就没了）。"], "br_babiri": ["霹霹果", "携带后，受到效果绝佳的钢属性招式攻击时，伤害减半（吃掉就没了）。"], "br_roseli": ["洛玫果", "携带后，受到效果绝佳的妖精属性招式攻击时，伤害减半（吃掉就没了）。"], "br_chilan": ["灯浆果", "携带后，受到一般属性招式攻击时，伤害减半（吃掉就没了）。"], "br_petaya": ["龙火果", "携带后，HP 变少（1/4 以下）时特攻会提高。"], "br_apicot": ["杏仔果", "携带后，HP 变少（1/4 以下）时特防会提高。"], "br_jaboca": ["嘉珍果", "携带后，受到物理招式攻击时，攻击方也会受到伤害（1/8）。"], "br_rowap": ["雾莲果", "携带后，受到特殊招式攻击时，攻击方也会受到伤害（1/8）。"]}; for(const k in N){ ITEMS[k]=N[k]; IMG[k]=HDBR_IMG[k]; ITEMPRICE[k]=1500; } })();
const HDBR_RES={"br_occa": "火", "br_passho": "水", "br_wacan": "电", "br_rindo": "草", "br_yache": "冰", "br_chople": "格斗", "br_kebia": "毒", "br_shuca": "地面", "br_coba": "飞行", "br_payapa": "超能力", "br_tanga": "虫", "br_charti": "岩石", "br_kasib": "幽灵", "br_haban": "龙", "br_colbur": "恶", "br_babiri": "钢", "br_roseli": "妖精", "br_chilan": "一般"};
const HDBR={br_oran:{hp:10,at:.5},br_sitrus:{hpP:.25,at:.5},
  br_figy:{hpP:1/3,at:.25,pin:1},br_wiki:{hpP:1/3,at:.25,pin:1},br_mago:{hpP:1/3,at:.25,pin:1},br_aguav:{hpP:1/3,at:.25,pin:1},br_iapapa:{hpP:1/3,at:.25,pin:1},
  br_liechi:{st:'atk',at:.25,pin:1},br_ganlon:{st:'def',at:.25,pin:1},br_salac:{st:'spe',at:.25,pin:1},br_petaya:{st:'spa',at:.25,pin:1},br_apicot:{st:'spd',at:.25,pin:1},br_starf:{st:'rnd',at:.25,pin:1},
  br_lum:{cure:['par','slp','psn','tox','brn','frz','cnf']},br_cheri:{cure:['par']},br_chesto:{cure:['slp']},br_pecha:{cure:['psn','tox']},br_rawst:{cure:['brn']},br_aspear:{cure:['frz']},br_persim:{cure:['cnf']},
  br_jaboca:{ret:'p'},br_rowap:{ret:'s'}};
for(const k in HDBR_RES) HDBR[k]={res:HDBR_RES[k]};
/* ===== 金银水晶的果实（Kris 2026-12-06）：果实、黄金的果实、消除麻痹 / 解毒 / 苦涩 / 烧烤 / 冰冻 / 薄荷 / 奇迹 / 神奇的果实。
   使用效果：背包「树果」里按「使用」→ 选宝可梦（战斗外也能用：回 HP、治异常状态、神奇的果实选 1 个招式回 5 PP）；战斗背包里也能用。
   携带效果（照原作，一场一次）：果实 / 黄金的果实 HP 一半以下回 10 / 30 HP；治状态的果实身上有那个状态就吃；神奇的果实有招式 PP 用完就回 5 PP。
   烧烤的果实治冰冻、冰冻的果实治灼伤（照原作）。图：Kris 给的 ===== */
const G2BR={br_g2berry:['果实',{hp:10,at:.5},'回复 10 HP',20,'heal',10],br_g2gold:['黄金的果实',{hp:30,at:.5},'回复 30 HP',60,'heal',30],
  br_g2prz:['消除麻痹的果实',{cure:['par']},'治好麻痹',40,'g2c'],br_g2psn:['解毒的果实',{cure:['psn','tox']},'治好中毒',40,'g2c'],br_g2bitter:['苦涩的果实',{cure:['cnf']},'治好混乱',40,'g2c'],
  br_g2burnt:['烧烤的果实',{cure:['frz']},'治好冰冻',40,'g2c'],br_g2ice:['冰冻的果实',{cure:['brn']},'治好灼伤',40,'g2c'],br_g2mint:['薄荷的果实',{cure:['slp']},'治好睡眠',40,'g2c'],
  br_g2miracle:['奇迹的果实',{cure:['par','slp','psn','tox','brn','frz','cnf']},'治好所有异常状态和混乱',150,'g2c'],br_g2mystery:['神奇的果实',{ppz:5},'1 个招式回复 5 PP',120,'pp1',5]};
const G2HOLD={br_g2berry:'HP 一半以下时回复 10 HP',br_g2gold:'HP 一半以下时回复 30 HP',br_g2mystery:'有招式的 PP 用完时，回复那个招式 5 PP'};
{ const im='iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAEzElEQVR4AexWXUxTZxh+z0/pOS2UUtwQ7aCyY5jlx5E6nRhj/ZkJ05nJfpIt0QszN72YLrtgxpFsyUJQky2L2Y1Gr5bFmV0s2wIaf1h1EzWmiohHCmUULEIFCvSH09Nz2rPvbRjhotSyZFuW2LxPv7ff97zP0/f7cr4cGv6jz1Pjf23j/xdbzdrt9hwEbovD4dAhMMc5BMlZgqwiq45tNhtH1FRRFOMIJzhZt9utIDDHOQRyqrcWGeEtYEieMeiMq2TRbn8m1+fzxerqnK9XVJUftRaXNLvApZaUlDfkGRc3YC5YHc1WQThSU1f9ZueFQBR+gAR8Dhm1My5ip6I4Gimryd/iHnT9aHcWNezct/7Qy288f3LD+5ajH36z/mjtjtKTr+wWDm3asfyT8YnuU2WbdF9vOSC8TYyTmTrPZMxipyUVi157sXblxY+/2Ac5S6LT9x//GvtjvG+vyg8rMf2g0hMZ2OsNtcVkfkCqf2dTbk1V5UH/vcBmIB/hjjDvmc9rTLpNFRn0eR+MBsch/7nccIffbVBMj7jPjtQrXdd87NnTN9mdu0sV2zqOuzsi8kXLLXI4JgOtFvDEN2PMa4zdOhyg677dv/1uz/2Wy7da8phCUFesfRYUY0inLwTKUgJUUblZl7uUAn4JqPcG3Ibbotgq/ja4m7iyXq9XJmPamNdYEAS92w1K+daiPZYyahu3KAkvbShhFE4BpliDmndLobK+EIam/RCMRWGVU2DABKAZ4FX7xtI9xE0VhDo9GdNGWmN8PvHfVtaWH5DZ6On121aD56EnOR4ZojhzDnj8DyCZFwVjMQsUeXBcrnG43eWlhJXLkx99+h4k9PHTmzduPuD1npNRK51zWmNJkigka1SiOKlXIMnFpepVNpo3MZoUDUG1fQU5RwquXgxAPBwDOQwQlkALy5N0z6NuSaIjMBYJFqPGX1qYz0VaY57ntRRJoyZMBgu0X72jnwzEEnrKDGtXO+HBvT5NizOwcd1SMBktWv32ZbB1TTWM9oUSNy7d0udy+RBTpidQY1YLf8wBPSefTfFGwjO+3957LBqARmbKQvfenGYufP+YutLaqcbDOqDiPNAJA0gxBqRQjtp+tpvqbQ0wumEzTQd1jZ4OzzHUQK1Z4TlJWmNcxzO2Wq18/6XhJi5savb3hIYgBtrv54fYlu96qestPu38t71a2xkfde0nDwtTnCaPJobYCN/c5epvsq618qiBWukwrzGS/X6/REa262ff4eAvYLUUwgmYBpEZK5DpoXKK7i+jTA9XyMZHpaLZmH+io2XM2nnFdxhr/NdTtSRNHxmNZ0pUMtI2J3BdX8L+wTNQsZh/YQSmzGBMLIVcafHInbaBirZTD/cjB7kEWEOG+SMbY6xO+lyQugwqNyzbxahQoGpRlTXIaigZKFhTu3IXkmY4ScyfhGyNUSfFpY1sVUSdNBlNHKvANGspNZpkPlKFBIIUh4xPjKyJRCmBV2hna29Djo06GAwGm+KxRFPCHD3YcbmvARygQw5BVrEQY8ArFOpAf+Mr8XhfW1+jx/Wgsf2UeBzngFyvWTnOkBZknKo5BzJ2Z595DcJdAJxLLWb/tXBj1CbdiTOvQW6S49RC8feMF+qShv/UOM2m/DNTfwIAAP//letbKAAAAAZJREFUAwCBL/dM9AHBLAAAAABJRU5ErkJggg=='; for(const k in G2BR){ const [n,h,u,p,t,v]=G2BR[k]; ITEMS[k]=[n,`使用：${u}（${k==='br_g2bitter'?'战斗中使用；混乱战斗结束就会好':'战斗中、战斗外都能用'}）；携带时：${G2HOLD[k]||(u.replace('治好','身上有')+'时自动治好')}（一场一次）`];
  BERRY[k]={g:p/2|0,p,t:'g2',d:ITEMS[k][1]}; PRICE2[k]=p; HDBR[k]=h; IMG[k]=im; BI.push([k,1,t,v]); BERRY_H[k]=p>=120?4:p>=60?3:p>=40?2:1; } }
const g2Cure=(k,o)=>{ const L=(HDBR[k]||{}).cure||[], has=L.filter(s=>s==='cnf'?o.cnf>0:o.sta===s); has.forEach(s=>{ if(s==='cnf') o.cnf=0; else { o.sta=''; delete o.slpT; delete o.toxN; } }); return has.map(s=>HDBR_STA[s]).join('、'); };
/* 神奇的果实（携带）：招式 PP 用完就吃。我方看自己的 PP；真人对战里对方那一边看房主记的 PP */
function g2PPArr(o){ if(B&&o===B.me) return [B.mvs,B.pp,B.mon]; if(B&&o===B.foe&&typeof PVL!=='undefined'&&PVL.on&&PVL.fpp&&PVL.fpp[B.fcur]) return [B.foe.fmv,PVL.fpp[B.fcur],null];
  if(D){ const p=D.party.find(q=>q.me===o); if(p) return [p.mvs,p.pp,p.real]; const fi=D.foes.indexOf(o); if(fi>=0&&typeof PVL!=='undefined'&&PVL.on&&PVL.fpp&&PVL.fpp[fi]) return [o.fmv,PVL.fpp[fi],null]; } return null; }
{ const _hc=hdBerryCheck; hdBerryCheck=function(C,list){ _hc.apply(this,arguments); try{ list.forEach(o=>{ if(!o||C.hp(o)<=0||!hdBr(o)||!HDBR[o.held].ppz) return; const A=g2PPArr(o); if(!A) return; const [mv,pp,real]=A, j=pp.findIndex((x,i)=>mv[i]&&x<=0&&!isDgMv(mv[i])); if(j<0) return;
    const rip=hdEat(C,o,''), mx=real?ppMax(real,mv[j]):MV[mv[j]][4], g=Math.min(mx,HDBR.br_g2mystery.ppz*rip); pp[j]=g; C.log(`${abNm(C,o)} 的 ${MV[mv[j]][0]} 回复了 ${g} PP`); }); }catch(e){ console.warn(e); } }; }
/* 背包里直接使用（战斗外） */
function g2Use(m,k,j){ if(!(S.items[k]>0)) return toast('没有'+ITEMS[k][0]); const t=G2BR[k][4], nm=nameOf(m);
  if(t==='heal'){ if(isFnt(m)) return toast(`${nm} 倒下了，要先复活`); const mx=maxhp(m), h=curHp(m); if(h>=mx) return toast(`${nm} 的 HP 是满的`); const nh=Math.min(mx,h+G2BR[k][5]); if(nh>=mx) delete m.hpr; else m.hpr=Math.min(.999,nh/mx); S.items[k]--; toast(`${nm} 回复了 ${nh-h} HP`); }
  else if(t==='g2c'){ const L=HDBR[k].cure; if(!(m.sta&&L.includes(m.sta))) return toast(`${nm} 没有${ITEMS[k][1].match(/治好(.+?)（/)[1]}`); const s=STA_TAG[m.sta]?STA_TAG[m.sta][0]:''; delete m.sta; delete m.slpT; S.items[k]--; toast(`${nm} 的${s}治好了`); }
  else if(t==='pp1'){ const id=getMoves(m)[j]; if(!id) return; const mx=ppMax(m,id), l=ppLeft(m,id); if(l>=mx) return toast(`${MV[id][0]} 的 PP 是满的`); const nl=Math.min(mx,l+5); m.pp=m.pp||{}; m.pp[id]=nl; if(nl>=mx) delete m.pp[id]; if(!Object.keys(m.pp).length) delete m.pp; S.items[k]--; toast(`${nm} 的 ${MV[id][0]} 回复了 ${nl-l} PP`); }
  save(); try{ render(); }catch(e){} }
function g2PPPop(m,k){ const old=document.getElementById('g2pop'); if(old) old.remove(); const el=document.createElement('div'); el.id='g2pop'; el.className='plpop';
  el.innerHTML=`<div class="plbox" role="dialog" aria-label="${ITEMS[k][0]}"><div class="row" style="gap:10px;align-items:center;margin-bottom:8px">${iImg(k,32)}<b>${nameOf(m)}：回复哪个招式的 PP？</b></div><div class="list">${getMoves(m).map((id,j)=>{ const mx=ppMax(m,id), l=ppLeft(m,id); return `<div class="item"><div class="l"><div><b>${MV[id][0]}</b> <span class="muted">${MV[id][1]}</span><div class="muted">PP ${l}/${mx}${l>=mx?'（已满）':` → ${Math.min(mx,l+5)}/${mx}`}</div></div></div><button class="btn" data-g2j="${j}" ${l>=mx?'disabled':''}>回复</button></div>`; }).join('')}</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn alt" data-g2x>取消</button></div></div>`;
  document.body.appendChild(el); el.onclick=ev=>{ const x=ev.target.closest('[data-g2j]'); if(x){ el.remove(); g2Use(m,k,+x.dataset.g2j); return; } if(ev.target.closest('[data-g2x]')||ev.target===el) el.remove(); }; }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-bu]'); if(!b||!G2BR[b.dataset.bu]) return; e.stopPropagation(); e.preventDefault(); const k=b.dataset.bu; if(!(S.items[k]>0)) return; const t=G2BR[k][4];
  const can=t==='heal'?x=>!isFnt(x)&&curHp(x)<maxhp(x):t==='g2c'?x=>!!x.sta&&HDBR[k].cure.includes(x.sta):x=>getMoves(x).some(id=>ppLeft(x,id)<ppMax(x,id));
  const note=t==='heal'?x=>`HP ${curHp(x)}/${maxhp(x)}`:t==='g2c'?x=>x.sta&&STA_TAG[x.sta]?STA_TAG[x.sta][0]:'':x=>getMoves(x).map(id=>`${MV[id][0]} ${ppLeft(x,id)}/${ppMax(x,id)}`).join(' · ');
  bagPick(`对谁使用 ${ITEMS[k][0]}？`,can,note,x=>t==='pp1'?g2PPPop(x,k):g2Use(x,k)); },true);
/* 原本就有的树果：说明里加上携带的效果 */
(function(){ const T={br_oran:'HP 一半以下时回复 10 HP',br_sitrus:'HP 一半以下时回复 1/4 HP',br_figy:'HP 1/4 以下时回复 1/3 HP',br_wiki:'HP 1/4 以下时回复 1/3 HP',br_mago:'HP 1/4 以下时回复 1/3 HP',br_aguav:'HP 1/4 以下时回复 1/3 HP',br_iapapa:'HP 1/4 以下时回复 1/3 HP',
  br_liechi:'HP 1/4 以下时攻击提高',br_ganlon:'HP 1/4 以下时防御提高',br_salac:'HP 1/4 以下时速度提高',br_starf:'HP 1/4 以下时随机一项能力大幅提高',br_lum:'治好任何异常状态和混乱',br_cheri:'治好麻痹',br_chesto:'治好睡眠',br_pecha:'治好中毒',br_rawst:'治好灼伤',br_aspear:'治好冰冻',br_persim:'治好混乱'};
  for(const k in T) if(ITEMS[k]&&!/携带时/.test(ITEMS[k][1])) ITEMS[k]=[ITEMS[k][0],ITEMS[k][1]+'；携带时：'+T[k]+'（一场一次）']; })();
const HDBR_STA={par:'麻痹',slp:'睡眠',psn:'中毒',tox:'剧毒',brn:'灼伤',frz:'冰冻',cnf:'混乱'};
/* 对手（紧张感用） */
const hdOpp=o=>{ if(B&&(o===B.me||o===B.foe)) return [o===B.me?B.foe:B.me].filter(x=>x&&SC1.hp(x)>0);
  if(D){ const m=SC2.mine(o); return m?dAlive('f').map(([fi])=>D.foes[fi]):dAlive('m').map(([pi])=>D.party[pi].me); } return []; };
const hdNerve=o=>hdOpp(o).some(x=>[127,266,267].includes(abOf(x)));   /* 紧张感、人马一体 */
const hdBr=o=>!!o&&!!o.held&&!!HDBR[o.held]&&abOf(o)!==103&&!(o.emb>0)&&!hdNerve(o)&&!((XF()||{}).mr>0);
function hdEat(C,o,why){ const k=o.held, n=abNm(C,o), rip=abOf(o)===247?2:1; delete o.held; o.__berry=k; C.log(`${n} 吃掉了${ITEMS[k][0]}${why?'，'+why:''}`); if(rip>1) C.log(`${n} 的特性：熟成！树果的效果加倍了`);
  if(abOf(o)===167&&C.hp(o)>0&&C.hp(o)<C.mx(o)){ const g=Math.min(C.mx(o)-C.hp(o),Math.max(1,Math.floor(C.mx(o)/3))); C.set(o,C.hp(o)+g); abSay(C,o,`回复了 ${g} HP`); C.beat(o,-g); }
  return rip; }
function hdBerryCheck(C,list){ list.forEach(o=>{ try{ if(!o||C.hp(o)<=0||!hdBr(o)) return; const e=HDBR[o.held], hp=C.hp(o), mx=C.mx(o);
    if(e.cure){ const has=e.cure.filter(s=>s==='cnf'?o.cnf>0:o.sta===s); if(!has.length) return; const nm=has.map(s=>HDBR_STA[s]).join('、'); hdEat(C,o,`${nm}治好了`); has.forEach(s=>{ if(s==='cnf') o.cnf=0; else { o.sta=''; delete o.slpT; delete o.toxN; } }); return; }
    if(e.at){ const th=e.pin&&abOf(o)===82?.5:e.at; if(hp>mx*th) return;
      if(e.hp||e.hpP){ if(hp>=mx||o.hblk>0) return; const rip=hdEat(C,o,''), g=Math.min(mx-C.hp(o),Math.max(1,Math.floor((e.hp||mx*e.hpP)*rip))); if(g>0){ C.set(o,C.hp(o)+g); C.log(`${abNm(C,o)} 回复了 ${g} HP`); C.beat(o,-g); } return; }
      if(e.st){ const s=e.st==='rnd'?['atk','def','spa','spd','spe'].filter(x=>((o.stg||{})[x]||0)<6):[e.st]; if(!s.length) return; const k=s[Math.floor(Math.random()*s.length)], rip=hdEat(C,o,''); C.log(stgText(C,o,{[k]:(e.st==='rnd'?2:1)*rip})); return; } }
  }catch(err){ console.warn(err); } }); }
const hdAct1=()=>[B.me,B.foe], hdAct2=()=>[...dAlive('m').map(([pi])=>D.party[pi].me),...dAlive('f').map(([fi])=>D.foes[fi])];
{ const _ca=canAct; canAct=function(C,o){ try{ if(C===SC1&&B&&!B.over) hdBerryCheck(C,hdAct1()); else if(C===SC2&&D&&!D.over) hdBerryCheck(C,hdAct2()); }catch(e){} return _ca.apply(this,arguments); }; }
const hdHarvest=(C,list)=>list.forEach(o=>{ if(!o||C.hp(o)<=0||o.held||!o.__berry||abOf(o)!==139) return; const w=(B||D||{}).wx; if(w!=='sun'&&w!=='hsun'&&Math.random()>=.5) return; o.held=o.__berry; abSay(C,o,`长出了${ITEMS[o.held][0]}`); });
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over){ hdBerryCheck(SC1,hdAct1()); hdHarvest(SC1,hdAct1()); } }catch(e){} return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over){ hdBerryCheck(SC2,hdAct2()); hdHarvest(SC2,hdAct2()); } }catch(e){} return r; }; }
/* 半减果：伤害减半（AI 预估时也算进去，真的打中才吃掉） */
{ const _dm=dmg; dmg=function(a,d,sh){ if(!a||!d||!sh||!(sh.pow>0)||sh._rb) return _dm.apply(this,arguments); const r=_dm.call(this,a,d,{...sh,_rb:1});
    try{ const t=d.held&&HDBR_RES[d.held]; if(r&&r.d>0&&t&&t===sh.type&&(t==='一般'?r.m>0:r.m>1)&&hdBr(d)){ const k=abOf(d)===247?.25:.5; return {...r,d:Math.max(1,Math.floor(r.d*k)),rb:d.held}; } }catch(e){} return r; }; }
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah.apply(this,arguments); try{ if(!sh||!r||!att||!def) return;
    if(r.rb&&def.held===r.rb){ hdEat(C,def,`减轻了 ${sh.name} 的伤害`); }
    if(r.d>0&&hdBr(def)&&HDBR[def.held].ret&&(HDBR[def.held].ret==='s')===SPECIAL.has(sh.id)&&C.hp(att)>0&&abOf(att)!==98){ const rip=hdEat(C,def,''), x=Math.max(1,Math.floor(C.mx(att)/8*rip)); C.set(att,Math.max(0,C.hp(att)-x)); C.log(`${abNm(C,att)} 受到了伤害（-${x}）`); C.beat(att,x); }
  }catch(e){ console.warn(e); } }; }
/* 轻装：出场时带着道具、后来用掉或被抢走，速度 ×2（宝石的部分原本就有） */
{ const _ae=abEnter; abEnter=function(o){ if(o){ if(o.held&&!/^(ms_|zc_)/.test(o.held)) o.__h0=1; else delete o.__h0; } return _ae.apply(this,arguments); }; }
{ const _sf=xSpdF; xSpdF=function(o,v){ return _sf.call(this,o,o&&abOf(o)===84&&o.__h0&&!o.held&&!o.gemUsed?v*2:v); }; }
[82,167,247,139,127].forEach(a=>{ delete AB_NOFX[a]; });

});
__PART('36-battle-items#4',function(){
(function(){ const H={"hd_qclaw": ["先制之爪", "携带后，有时能比对手先行动（20%）。", ""], "hd_wlens": ["广角镜", "携带后，招式的命中率会稍微提高（×1.1）。", ""], "hd_scope": ["焦点镜", "携带后，招式容易击中要害（12.5%，伤害 ×1.5）。", ""], "hd_bpowder": ["光粉", "携带后，对手招式的命中率会稍微降低（×0.9）。", ""], "hd_wherb": ["白色香草", "携带后，降低的能力会恢复原状（一场一次）。", ""], "hd_mherb": ["心灵香草", "携带后，能解除挑衅、再来一次、定身法、无理取闹、回复封锁和着迷（一场一次）。", ""], "hd_eject": ["逃脱按键", "携带后，被攻击打中时会回到同伴身边（回合结束时换人，一场一次）。", ""], "hd_rcard": ["红牌", "携带后，被攻击打中时，能把攻击方换下场（回合结束时换人，一场一次）。", ""], "hd_balloon": ["气球", "携带后会飘在空中，地面属性招式打不中、也不会踩到撒菱等。被攻击打中就会破掉。", ""], "hd_goggles": ["防尘护目镜", "携带后，不会受到沙暴、冰雹的伤害，粉末类招式也对它无效。", ""], "hd_boots": ["厚底靴", "携带后，不会受到隐形岩、撒菱、毒菱、黏黏网的影响。", ""], "hd_clay": ["光之黏土", "携带后，反射壁、光墙、极光幕的效果会延长到 8 回合。", ""], "hd_heatrock": ["炽热岩石", "携带后，用招式让阳光变强烈时，会延长到 8 回合。", ""], "hd_damprock": ["潮湿岩石", "携带后，用招式降雨时，会延长到 8 回合。", ""], "hd_smoothrock": ["沙沙岩石", "携带后，用招式刮起沙暴时，会延长到 8 回合。", ""], "hd_icyrock": ["冰冷岩石", "携带后，用招式下冰雹时，会延长到 8 回合。", ""], "hd_seed_ele": ["电气种子", "携带后，在电气场地上防御会提高（一场一次）。", ""], "hd_seed_grass": ["青草种子", "携带后，在青草场地上防御会提高（一场一次）。", ""], "hd_seed_psy": ["精神种子", "携带后，在精神场地上特防会提高（一场一次）。", ""], "hd_seed_mist": ["薄雾种子", "携带后，在薄雾场地上特防会提高（一场一次）。", ""], "hd_booster": ["驱劲能量", "携带后，特性古代活性、夸克充能不用天气或场地也能发动（一场一次）。", ""], "hd_cloak": ["密探斗篷", "携带后，不会受到对手招式追加效果的影响。", ""]}; for(const k in H){ HOLDI[k]=H[k]; ITEMS[k]=[H[k][0],H[k][1]]; IMG[k]=HD3IMG[k]; HOLDIMG[k]=HD3IMG[k]; ITEMPRICE[k]=8000; } })();
const hdMR=()=>{ const f=typeof XF==='function'&&XF(); return !!(f&&f.mr>0); };
/* 先制之爪：这回合速度当成最快 */
{ const _sf=xSpdF; xSpdF=function(o,v){ return _sf.call(this,o,o&&o.__qc?v+1e6:v); }; }
const hdClaw=(L,C)=>{ L.forEach(o=>{ if(o&&hdOn(o,'hd_qclaw')&&C.hp(o)>0&&Math.random()<.2){ o.__qc=1; C.log(`${abNm(C,o)} 的先制之爪发动了，可以先出手！`); } }); };
{ const _bt=bTurn; bTurn=function(m){ const b=B; let L=[]; try{ if(b&&b.me&&!b.over&&!b.pick&&typeof m==='number'){ L=[b.me,b.foe]; hdClaw(L,SC1); } }catch(e){} try{ return _bt.apply(this,arguments); } finally{ L.forEach(o=>{ if(o) delete o.__qc; }); } }; }
{ const _dt=dTurn; dTurn=function(){ const d=D; let L=[]; try{ if(d&&!d.over){ L=hdAct2(); hdClaw(L,SC2); } }catch(e){} try{ return _dt.apply(this,arguments); } finally{ L.forEach(o=>{ if(o) delete o.__qc; }); } }; }
/* 命中：广角镜、光粉 */
const hdAcc=(att,def,sh)=>{ if(!sh||!(sh.acc<=100)) return sh; let k=1; if(att&&(abOf(att)===162||ab4Ally(att).some(x=>abOf(x)===162))) k*=1.1;   /* 胜利之星 */ if(hdOn(att,'hd_wlens')) k*=1.1; if(def&&def!==att&&hdOn(def,'hd_bpowder')) k*=.9; return k===1?sh:{...sh,acc:Math.min(100,sh.acc*k)}; };
{ const _h=hitBy; hitBy=function(att,def,sh,mine){ return _h.call(this,att,def,hdAcc(att,def,sh),mine); }; }
{ const _h=dHit; dHit=function(att,def,sh,mine,nm){ return _h.call(this,att,def,hdAcc(att,def,sh),mine,nm); }; }
/* 焦点镜 */
{ const _dm=dmg; dmg=function(a,d,sh){ const r=_dm.apply(this,arguments); try{ if(r&&r.d>0&&!r.crit&&!window.__est&&hdOn(a,'hd_scope')&&![4,75].includes(abOf(d))&&Math.random()<.125) return {...r,d:Math.floor(r.d*1.5),crit:true}; }catch(e){} return r; }; }
/* 气球：地面招式打不中 */
{ const _dm=dmg; dmg=function(a,d,sh){ if(d&&sh&&sh.pow>0&&sh.type==='地面'&&hdOn(d,'hd_balloon')&&!((XF()||{}).grav>0)) return {d:0,m:0}; return _dm.apply(this,arguments); }; }
/* 变化招式：防尘护目镜挡粉末；广角镜 / 光粉；光之黏土、天气岩石延长回合 */
const HD_POWDER=new Set([77,78,79,147,178,476,600,750]);
const HD_ROCK={sun:'hd_heatrock',rain:'hd_damprock',sand:'hd_smoothrock',hail:'hd_icyrock'};
{ const _us=useStatus; useStatus=function(C,A,T,sh,mine){
    if(sh&&T&&T!==A&&HD_POWDER.has(+sh.id)&&hdOn(T,'hd_goggles')){ C.log(`${abNm(C,A)} 使用了 ${sh.name}，但是 ${abNm(C,T)} 戴着防尘护目镜，没有效果`); C.beat(A,0); return; }
    const b=B||D, f=XF(), sd=C.mine(A)?'me':'foe', s0=JSON.stringify((b&&b.scr&&b.scr[sd])||{}), x0=f&&f[sd]?{ref:f[sd].ref,ls:f[sd].ls,av:f[sd].av}:{}, w0=b&&b.wx;
    const r=_us.call(this,C,A,T,T!==A?hdAcc(A,T,sh):sh,mine);
    try{ if(hdOn(A,'hd_clay')){ let ext=0; const sc=b.scr&&b.scr[sd]; if(sc){ const o0=JSON.parse(s0); ['phys','spec'].forEach(t=>{ if(sc[t]===5&&!(o0[t]>0)){ sc[t]=8; ext=1; } }); }
        if(f&&f[sd]) ['ref','ls','av'].forEach(k=>{ if(f[sd][k]===5&&!(x0[k]>0)){ f[sd][k]=8; ext=1; } }); if(ext) C.log(`${abNm(C,A)} 的光之黏土让效果延长到 8 回合`); }
      if(b&&b.wx&&b.wx!==w0&&b.wxT===5&&HD_ROCK[b.wx]&&hdOn(A,HD_ROCK[b.wx])){ b.wxT=8; C.log(`${abNm(C,A)} 的${ITEMS[HD_ROCK[b.wx]][0]}让天气延长到 8 回合`); }
    }catch(e){ console.warn(e); } return r; }; }
/* 密探斗篷：追加效果无效（和鳞粉一样） */
{ const _as=applySec; applySec=function(C,att,def,sh){ if(sh&&def&&att!==def&&hdOn(def,'hd_cloak')&&SEC[sh.id]){ const sv=SEC[sh.id]; SEC[sh.id]={...sv,a:null,fl:0,s:sv.su?sv.s:null}; try{ return _as.apply(this,arguments); } finally{ SEC[sh.id]=sv; } } return _as.apply(this,arguments); }; }
/* 厚底靴、气球：出场时踩不到钉子；气球出场提示 */
{ const _xe=xEnter; xEnter=function(o){ const f=XF(); if(!o||!f||o._xin) return _xe.apply(this,arguments); const S2=f[xSd(o)], hide=[];
    if(hdOn(o,'hd_boots')) hide.push('sr','sp','ts','web'); else if(hdOn(o,'hd_balloon')) hide.push('sp','ts','web');
    const sv={}; hide.forEach(k=>{ if(S2&&S2[k]){ sv[k]=S2[k]; delete S2[k]; } });
    try{ return _xe.apply(this,arguments); } finally{ Object.assign(S2||{},sv); if(hdOn(o,'hd_balloon')&&xC().hp(o)>0) xLog(`${xNm(o)} 靠着气球飘在空中！`); } }; }
/* 打中以后：气球破掉、逃脱按键、红牌 */
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah.apply(this,arguments); try{ if(!sh||!r||!(r.d>0)||!att||!def||att===def) return; const left=C.hp(def)-r.d;
    if(hdOn(def,'hd_balloon')){ delete def.held; C.log(`${abNm(C,def)} 的气球破掉了！`); }
    if(left>0&&hdOn(def,'hd_eject')&&!def.__esc&&ab5Bench(def).length){ delete def.held; def.__esc=1; C.log(`${abNm(C,def)} 的逃脱按键发动了，要回到同伴身边`); }
    else if(left>0&&hdOn(def,'hd_rcard')&&C.hp(att)>0&&!att.__esc&&ab5Bench(att).length){ delete def.held; att.__esc=1; C.log(`${abNm(C,def)} 举起了红牌！${abNm(C,att)} 要被换下场`); }
  }catch(e){ console.warn(e); } }; }
/* 出招前 / 回合结束检查：白色香草、心灵香草、场地种子、驱劲能量 */
const HD_SEED={ele:['hd_seed_ele','def'],grass:['hd_seed_grass','def'],psy:['hd_seed_psy','spd'],mist:['hd_seed_mist','spd']};
function hdMiscCheck(C,list){ list.forEach(o=>{ try{ if(!o||C.hp(o)<=0||!o.held) return; const n=abNm(C,o), st=o.stg||{};
    if(hdOn(o,'hd_wherb')){ const low=Object.keys(st).filter(k=>st[k]<0); if(low.length){ low.forEach(k=>{ st[k]=0; }); delete o.held; C.log(`${n} 用白色香草把降低的能力恢复了原状`); return; } }
    if(hdOn(o,'hd_mherb')&&(o.taunt>0||o.enc>0||o.dis||o.torm||o.hblk>0||o.inf)){ o.taunt=0; o.enc=0; o.encId=0; o.dis=null; o.torm=0; o.hblk=0; o.inf=0; delete o.held; C.log(`${n} 用心灵香草恢复了正常`); return; }
    const t=ab4Ter(), sd=t&&HD_SEED[t]; if(sd&&hdOn(o,sd[0])){ delete o.held; C.log(`${n} 用了${ITEMS[sd[0]][0]}！`); C.log(stgText(C,o,{[sd[1]]:1})); return; }
    if(hdOn(o,'hd_booster')&&[281,282].includes(abOf(o))&&!o.__bst&&!ab4Pdx(o)){ o.__bst=1; delete o.held; C.log(`${n} 用了驱劲能量，${abName(abOf(o))}发动了！`); return; }
  }catch(e){ console.warn(e); } }); }
{ const _ca=canAct; canAct=function(C,o){ try{ if(C===SC1&&B&&!B.over) hdMiscCheck(C,hdAct1()); else if(C===SC2&&D&&!D.over) hdMiscCheck(C,hdAct2()); }catch(e){} return _ca.apply(this,arguments); }; }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over) hdMiscCheck(SC1,hdAct1()); }catch(e){} return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) hdMiscCheck(SC2,hdAct2()); }catch(e){} return r; }; }
{ const _ae=abEnter; abEnter=function(o){ if(o) delete o.__bst; return _ae.apply(this,arguments); }; }

/* ---------- 特性补全（第六批，Kris 2026-12-05）：把所有宝可梦的特性逐个对过一遍，还没效果的全部补上 ----------
   毒疗（中毒时每回合回复 1/8，不扣血）、恶臭（10% 畏缩）、湿气（场上不能用自爆类招式）、变色、同步、天恩（追加效果机率 ×2）、气闸（= 无关天气）、
   慢出（同一先制度里最后出手）、梦魇（睡着的对手每回合扣 1/8）、友情防守（双打：同伴受到的伤害 ×0.75）、重金属 / 轻金属（体重 ×2 / ×0.5）、
   胜利之星（自己和同伴命中 ×1.1）、涡轮火焰 / 兆级电压（= 破格）、魔术师（打中后拿走对手的道具）、暗黑气场、气场破坏、魂心（有宝可梦倒下时特攻 +1）、
   薄雾制造者、脑核之力（效果拔群 ×1.25）、自由者（= 变幻自如）、拟态（属性跟着场地变）、钢之意志（自己和同伴的钢招式 ×1.5）、
   一猩一意（攻击 ×1.5，但只能用同一招）、粉彩护幕（自己和同伴不会中毒）、速击（30% 先出手）、怪药（出场时清掉同伴的能力变化）、
   电晶体（电 ×1.3）、龙颚（龙 ×1.5）、苍白嘶鸣 / 漆黑嘶鸣 / 人马一体（打倒对手时攻击或特攻 +1，人马一体还带紧张感）、
   洁净之盐（不会异常状态、幽灵招式伤害减半）、发号施令（双打：米立龙和吃吼霸同时在场时，吃吼霸全能力 +2；米立龙躲进嘴里那部分先不做）、
   电力转换（被打中后下一次电招式 ×2）、灾祸之鼎 / 剑 / 简 / 玉（场上其他宝可梦的特攻 / 防御 / 攻击 / 特防 ×0.75）、
   绯红脉动（出场大晴天，晴天攻击 ×4/3）、强子引擎（出场电气场地，电气场地特攻 ×4/3）、反刍（吃掉的树果下回合结束再吃一次）、
   菌丝之力（变化招式最后出手）、心眼（一般 / 格斗招式打得到幽灵）、甘露之蜜（出场时对手闪避率 -1）、毒锁链（30% 让对手中剧毒）、
   太晶甲壳（HP 全满时，招式都变成效果不好）、毒傀儡（让对手中毒时也会混乱）。ＡＲ系统：游戏里没有记忆碟，标「对战无效果」 ---------- */
AB_NOFX[225]='没有记忆碟';
const ab6Act=()=>{ const b=fcSt(); if(!b) return []; return b===B?[B.me,B.foe].filter(Boolean):hdAct2(); };
const ab6Has=(o,a)=>!!o&&(abOf(o)===a||ab4Ally(o).some(x=>abOf(x)===a));
/* 伤害倍率 */
{ const _dm=dmg; dmg=function(a,d,sh){ if(!a||!d||!sh||!(sh.pow>0)||sh._ab6) return _dm.apply(this,arguments); const r=_dm.call(this,a,d,{...sh,_ab6:1}); if(!r||!(r.d>0)) return r;
    try{ const aa=abOf(a), da=abOf(d), sp=SPECIAL.has(sh.id), ty=sh.type, act=ab6Act(), others=o=>act.filter(x=>x&&x!==o); let k=1, x={};
      if(aa===233&&r.m>1) k*=1.25;
      if(aa===262&&ty==='电') k*=1.3; if(aa===263&&ty==='龙') k*=1.5;
      if(ty==='钢'&&ab6Has(a,252)) k*=1.5;
      if(aa===255&&!sp) k*=1.5;
      if(aa===288&&!sp&&['sun','hsun'].includes(wxNow())) k*=4/3; if(aa===289&&sp&&ab4Ter()==='ele') k*=4/3;
      if(a.__chg&&ty==='电') k*=2;
      if(D&&!B&&ab4Ally(d).some(o=>abOf(o)===132)) k*=.75;
      if(da===272&&ty==='幽灵') k*=.5;
      if(!sp&&aa!==286&&others(a).some(o=>abOf(o)===286)) k*=.75; if(sp&&aa!==284&&others(a).some(o=>abOf(o)===284)) k*=.75;
      if(!sp&&da!==285&&others(d).some(o=>abOf(o)===285)) k/=.75; if(sp&&da!==287&&others(d).some(o=>abOf(o)===287)) k/=.75;
      if(da===305&&hpR(d)>=1&&r.m>=1){ k*=.5/r.m; x={m:.5,ts:1}; }
      return k===1&&!x.ts?r:{...r,...x,d:Math.max(1,Math.floor(r.d*k))}; }catch(e){ console.warn(e); return r; } }; }
/* 打中以后 */
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah.apply(this,arguments); try{ if(!sh||!r||!att||!def||att===def) return; const aa=abOf(att), da=abOf(def), left=C.hp(def)-r.d;
    if(r.ts) abSay(C,def,'甲壳发出光芒，招式变得效果不好了');
    if(att.__chg&&sh.type==='电'&&r.d>0) delete att.__chg;
    if(!(r.d>0)) return;
    if(left>0){
      if(aa===1&&!def.fl&&Math.random()<.1) def.fl=1;
      if(da===16&&sh.type&&!def.tera&&!(monTypes(def).length===1&&monTypes(def)[0]===sh.type)){ def.tyO=[sh.type]; delete def.tyAdd; abSay(C,def,`变成了${sh.type}属性`); }
      if(aa===302&&!def.sta&&Math.random()<.3){ const t=ailApply(C,def,'tox'); if(t&&!/已经|没有效果|不会/.test(t)) C.log(`${abNm(C,att)} 的毒锁链！${t}`); }
      if(da===280&&!def.__chg){ def.__chg=1; abSay(C,def,'充电了！下一次电属性招式威力加倍'); }
      if(aa===170&&!att.held&&!att.gem&&def.held&&!ab6Fixed(def.held)&&abOf(def)!==60&&C.hp(att)>0){ const k=def.gem&&!def.gemUsed?def.gem:def.held; if(def.gem===k) delete def.gem; if(def.held===k) delete def.held; def.__lost=1; att.held=k; if(/^gm_/.test(k)){ att.gem=k; delete att.gemUsed; } abSay(C,att,`拿走了 ${abNm(C,def)} 的 ${ITEMS[k]?ITEMS[k][0]:'道具'}`); }
    } else {
      if(C.hp(att)>0){ const up={264:'atk',266:'atk',265:'spa',267:'spa'}[aa]; if(up) abUp(C,att,{[up]:1}); }
      ab6Act().forEach(o=>{ if(o!==def&&C.hp(o)>0&&abOf(o)===220) abUp(C,o,{spa:1}); });
    }
  }catch(e){ console.warn(e); } }; }
/* 天恩：追加效果机率 ×2 */
{ const _as=applySec; applySec=function(C,att,def,sh){ const sv=sh&&SEC[sh.id]; if(sv&&att&&abOf(att)===32){ SEC[sh.id]={...sv,ac:sv.ac?Math.min(100,sv.ac*2):sv.ac,fl:sv.fl?Math.min(100,sv.fl*2):sv.fl,sc:sv.sc?Math.min(100,sv.sc*2):sv.sc}; try{ return _as.apply(this,arguments); } finally{ SEC[sh.id]=sv; } } return _as.apply(this,arguments); }; }
/* 同步、毒傀儡：谁让它陷入异常状态（AB_SRC 记着正在出招的宝可梦） */
let AB6_SYNC=0;
{ const _ai=ailApply; ailApply=function(C,T,a){ const s0=T&&T.sta, src=AB_SRC, r=_ai.apply(this,arguments);
    try{ if(T&&src&&src!==T&&T.sta&&T.sta!==s0&&!AB6_SYNC){ const st=T.sta;
        if(abOf(T)===28&&['brn','par','psn','tox'].includes(st)&&C.hp(src)>0&&!src.sta){ AB6_SYNC=1; try{ const t=_ai.call(this,C,src,st); if(t&&!/已经|没有效果|不会/.test(t)) C.log(`${abNm(C,T)} 的特性：同步！${t}`); } finally{ AB6_SYNC=0; } }
        if(abOf(src)===307&&(st==='psn'||st==='tox')&&!(T.cnf>0)&&abOf(T)!==20){ T.cnf=2+Math.floor(Math.random()*4); C.log(`${abNm(C,src)} 的特性：毒傀儡！${abNm(C,T)} 混乱了`); } } }catch(e){ console.warn(e); }
    return r; }; }
/* 不会陷入异常状态：粉彩护幕（中毒）、洁净之盐（全部） */
{ const _im=ailImmune; ailImmune=function(T,a){ if(T){ if((a==='psn'||a==='tox')&&ab6Has(T,257)) return true; if(abOf(T)===272&&/^(slp|par|brn|psn|tox|frz)$/.test(a)) return true; } return _im.apply(this,arguments); }; }
/* 出招前：湿气挡自爆类；一猩一意记住第一招 */
{ const _ca=canAct; canAct=function(C,o){ const nx=window.__nx;
    if(nx&&o&&MV[nx.id]&&/自爆|大爆炸|薄雾炸裂|惊爆大头/.test(MV[nx.id][0])){ const w=ab6Act().find(x=>abOf(x)===6&&C.hp(x)>0); if(w){ C.log(`${abNm(C,o)} 想使用 ${MV[nx.id][0]}，但是 ${abNm(C,w)} 的湿气让它用不出来`); C.beat(o,0); return false; } }
    const r=_ca.apply(this,arguments);
    if(r&&nx&&o&&abOf(o)===255&&!hdLock(o).startsWith('讲究')&&!o.__ch&&!/极巨/.test(nx.tag||'')&&MV[nx.id]) o.__ch=nx.id;
    return r; }; }
/* 先后：慢出（全部招式）、菌丝之力（变化招式）放到同一先制度的最后；速击 30% 先出手 */
function ab6Order(L,C){ const add=[]; L.forEach(([o,mv])=>{ const a=o&&abOf(o); if(a===100||a===298) (mv||[]).forEach(id=>{ if(MV[id]&&(a===100||!MV[id][2])) add.push(id); }); if(a===259&&C.hp(o)>0&&Math.random()<.3){ o.__qc=1; abSay(C,o,'抢先出手了'); } });
  const old={}; add.forEach(id=>{ if(!(id in old)) old[id]=PRIO[id]; PRIO[id]=(PRIO[id]||0)-.1; });
  return ()=>{ Object.keys(old).forEach(id=>{ if(old[id]===undefined) delete PRIO[id]; else PRIO[id]=old[id]; }); L.forEach(([o])=>{ if(o&&abOf(o)===259) delete o.__qc; }); }; }
{ const _bt=bTurn; bTurn=function(m){ const b=B; let undo=()=>{}; try{ if(b&&b.me&&!b.over&&!b.pick&&typeof m==='number') undo=ab6Order([[b.me,b.mvs],[b.foe,b.fmv]],SC1); }catch(e){} try{ return _bt.apply(this,arguments); } finally{ undo(); } }; }
{ const _dt=dTurn; dTurn=function(){ const d=D; let undo=()=>{}; try{ if(d&&!d.over) undo=ab6Order([...dAlive('m').map(([pi])=>[d.party[pi].me,d.party[pi].mvs]),...dAlive('f').map(([fi])=>[d.foes[fi],d.foes[fi].fmv])],SC2); }catch(e){} try{ return _dt.apply(this,arguments); } finally{ undo(); } }; }
/* 回合结束：梦魇、拟态、反刍；出招前也看拟态 */
const AB6_MIM={ele:'电',grass:'草',psy:'超能力',mist:'妖精'};
function ab6Mim(C,L){ const t=ab4Ter(); L.forEach(o=>{ if(!o||abOf(o)!==250||C.hp(o)<=0||o.tera) return; if(t&&AB6_MIM[t]){ if(!(o.tyO&&o.tyO.length===1&&o.tyO[0]===AB6_MIM[t])){ o.tyO=[AB6_MIM[t]]; o.__mim=1; abSay(C,o,`变成了${AB6_MIM[t]}属性`); } } else if(o.__mim){ delete o.tyO; delete o.__mim; abSay(C,o,'变回了原本的属性'); } }); }
function ab6End(C,L){ L.forEach(o=>{ if(!o||C.hp(o)<=0) return;
    if(abOf(o)===123) hdOpp(o).forEach(t=>{ if(t.sta==='slp'&&C.hp(t)>0&&abOf(t)!==98){ const x=Math.max(1,Math.floor(C.mx(t)/8)); C.set(t,Math.max(0,C.hp(t)-x)); C.log(`${abNm(C,t)} 被梦魇折磨着（-${x}）`); C.beat(t,x); } });
    if(o.__cud&&XT>o.__cud.t){ const k=o.__cud.k; delete o.__cud; abSay(C,o,`把${ITEMS[k][0]}拿出来又吃了一次`); ab6Berry(C,o,k); } });
  ab6Mim(C,L); }
function ab6Berry(C,o,k){ const e=HDBR[k]; if(!e) return; const mx=C.mx(o);
  if(e.cure){ e.cure.forEach(s=>{ if(s==='cnf') o.cnf=0; else if(o.sta===s){ o.sta=''; delete o.slpT; delete o.toxN; } }); return; }
  if(e.hp||e.hpP){ const g=Math.min(mx-C.hp(o),Math.max(1,Math.floor(e.hp||mx*e.hpP))); if(g>0&&!(o.hblk>0)){ C.set(o,C.hp(o)+g); C.log(`${abNm(C,o)} 回复了 ${g} HP`); C.beat(o,-g); } return; }
  if(e.st){ const s=e.st==='rnd'?['atk','def','spa','spd','spe'][Math.floor(Math.random()*5)]:e.st; C.log(stgText(C,o,{[s]:e.st==='rnd'?2:1})); } }
{ const _he=hdEat; hdEat=function(C,o){ const k=o&&o.held, r=_he.apply(this,arguments); try{ if(k&&abOf(o)===291&&!o.__cudDone){ o.__cud={k,t:XT}; o.__cudDone=1; } }catch(e){} return r; }; }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over) ab6End(SC1,[B.me,B.foe]); }catch(e){ console.warn(e); } return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) ab6End(SC2,hdAct2()); }catch(e){ console.warn(e); } return r; }; }
{ const _ca=canAct; canAct=function(C,o){ try{ ab6Mim(C,C===SC1?(B?[B.me,B.foe]:[]):(D?hdAct2():[])); }catch(e){} return _ca.apply(this,arguments); }; }
/* 出场 */
{ const _ae=abEnter; abEnter=function(o,mine){ const b=B||D; if(o) delete o.__cudDone; const r=_ae.apply(this,arguments); if(!o||!b) return r;
    try{ const C=abCtx(), a=abOf(o), say=t=>b.log.push(`${abNm(C,o)} 的特性：${abName(a)}！${t}`), f=XF();
      if(a===163) say('散发着炽热的气场'); if(a===164) say('散发着迸发的气场'); if(a===186) say('散发着暗黑的气场'); if(a===188) say('气场被反转了');
      if(a===266||a===267) say('对手紧张得吃不下树果');
      if(a===228&&f&&f.ter!=='mist'){ f.ter='mist'; f.terT=5; say('脚下雾气缭绕！不会陷入异常状态，龙属性招式伤害减半（5 回合）'); }
      if(a===289&&f&&f.ter!=='ele'){ f.ter='ele'; f.terT=5; say('展开了电气场地，驱动未来的机关（5 回合）'); }
      if(a===288&&!WX_STRONG.includes(b.wx)&&b.wx!=='sun'){ b.wx='sun'; b.wxT=5; say('让阳光变得强烈，跳起了古代的脉动（5 回合）'); }
      if(a===261) ab4Ally(o).forEach(x=>{ if(x.stg&&Object.values(x.stg).some(Boolean)){ x.stg={}; say(`${abNm(C,x)} 的能力变化恢复原状了`); } });
      if(a===300&&!o.__syr){ o.__syr=1; hdOpp(o).forEach(t=>{ if(C.hp(t)>0) say(stgText(C,t,{eva:-1})); }); }
      if(D&&!B){ const pair=[o,...ab4Ally(o)]; const tat=pair.find(x=>abOf(x)===279), don=pair.find(x=>x&&(x.id===977)); if(tat&&don&&!don.__cmd){ don.__cmd=1; b.log.push(`${abNm(C,tat)} 的特性：发号施令！躲进了 ${abNm(C,don)} 的嘴里发号施令`); b.log.push(stgText(C,don,{atk:2,def:2,spa:2,spd:2,spe:2})); } }
      ab6Mim(C,[o]);
    }catch(e){ console.warn(e); } return r; }; }
/* 图鉴详情：按「变身」时，种族值也换成变身后的，并标出跟原本比的变化（Kris 2026-12-05） */
function dexTfStats(v,tf){ const tid=tf&&tf.id&&BASE6[tf.id]&&tf.id!==v?tf.id:0;
  if(!tid){ const note=tf&&tf.g?`<div class="muted" style="margin-top:6px">超极巨化：种族值不变，战斗里 HP 变成 1.5 倍（3 回合），招式变成超极巨招式。</div>`:''; return `<div class="pd-colh">种族值 <span class="muted">合计 ${bstOf(v)}</span></div>${baseBars(v)}${note}`; }
  const b0=BASE6[v]||[0,0,0,0,0,0], b=BASE6[tid], sum=bstOf(tid), d0=sum-bstOf(v), sg=n=>n>0?`<small class="pd-up">+${n}</small>`:n<0?`<small class="pd-dn">${n}</small>`:'';
  return `<div class="pd-colh">种族值（${tf.k}）<span class="muted">合计 ${sum}</span> ${sg(d0)}</div><div class="md-stats" aria-label="变身后的种族值">${b.map((x,i)=>`<div class="md-st"><span>${B6N[i]}</span><i><b style="width:${Math.min(100,Math.round(x/180*100))}%;background:${b6col(x)}"></b></i><em>${x}${sg(x-b0[i])}</em></div>`).join('')}</div><div class="muted" style="margin-top:6px">跟原本的 ${SP[v][0]} 比：${b.map((x,i)=>x!==b0[i]?`${B6N[i]} ${b0[i]}→${x}`:'').filter(Boolean).join('、')||'种族值一样'}</div>`; }
{ const st=document.createElement('style'); st.textContent='.pd-up{color:#1f9d55;font-weight:700;margin-left:3px;font-size:.8em}.pd-dn{color:#d8473a;font-weight:700;margin-left:3px;font-size:.8em}'; document.head.appendChild(st); }
/* ---------- 对战里的变身数值弹窗（Kris 2026-12-05）：所有对战（单打、双打、真人对战）里，场上的宝可梦一变身
   （Mega 进化、原始回归、究极爆发、群聚变形、羁绊变身、形态变化、变身招式……）就弹出变身前后的种族值，标出增减；
   极巨化显示 HP 的变化，太晶化显示属性的变化。弹窗几秒后自己关掉，点一下也能马上关。换宝可梦上场不会弹 ---------- */
const TFP={q:[],busy:0,seen:null};
/* 野外对战里升级（Kris 2026-12-24）：跟变身数值弹窗同一个弹窗、同样的关闭方式（几秒后自己关、点一下关、按战斗里的按钮就关），显示六项数值升级前后 */
const lvStats=m=>[maxhp(m),stat(m,5),stat(m,6),stat(m,8),stat(m,9),stat(m,7)];

});
