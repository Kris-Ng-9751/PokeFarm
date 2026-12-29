/* 我的宝可梦牧场 · 日记、开发者工具
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('25-devtools#1',function(){
function rDiary(){
  const D0=S.diary.slice().reverse(), list=dfilter==='all'?D0:D0.filter(e=>e.k===dfilter), day=t=>new Date(t+8*3600e3).toISOString().slice(0,10), tm=t=>new Date(t+8*3600e3).toISOString().slice(11,16);
  const td=day(Date.now()), tdy=S.diary.filter(e=>day(e.t)===td), bt=tdy.filter(e=>e.k==='battle'), win=bt.filter(e=>e.x.startsWith('胜利')).length, gp=tdy.filter(e=>e.k==='gacha').length, nm=tdy.filter(e=>e.k==='mon').length;
  const chips=[['all','全部'],...Object.entries(DK).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<button type="button" class="dyc ${dfilter===k?'on':''}" data-df="${k}">${n} ${k==='all'?S.diary.length:S.diary.filter(e=>e.k===k).length}</button>`).join('');
  const tg=k=>k==='reward'?'<i class="gchest" style="width:16px;height:16px" aria-hidden="true"></i>':k==='spend'?coinIcon(16):k==='mon'||k==='gacha'?iImg('ball',16):k==='battle'?`<img src="${DYI.sw}" width="16" height="16" alt="">`:k==='explore'?`<img src="${DYI.cp}" width="16" height="16" alt="">`:'';
  let last='', rows='';
  list.slice(0,300).forEach(e=>{ const d=day(e.t); if(d!==last){ last=d; rows+=`<div class="dyday">${d}${d===td?'（今天）':''}</div>`; } const K=DK[e.k]||['其他','#888']; rows+=`<div class="dyr2"><span class="dytm">${tm(e.t)}</span><span class="dytg" style="background:${K[1]}">${tg(e.k)}${K[0]}</span><span class="dytx">${e.x}</span></div>`; });
  const ov=(ic,t,sm)=>`<div class="dyo">${ic==='mb'?iImg('b_master',40):`<img src="${DYI[ic]}" width="40" height="40" alt="">`}<div><b>${t}</b>${sm?`<small>${sm}</small>`:''}</div></div>`;
  $('#main').innerHTML=`<section class="panel"><div class="card xhero ckh"><div class="xart" style="background-image:url(${XART.daily})"></div><div class="xin"><h2 class="xt"><span class="xi"><img src="${DYI.book}" alt="" style="height:30px;width:auto;border-radius:6px"></span>活动日记</h2><div class="muted">你的冒险记录。</div></div></div>
   <div class="card dyov">${ov('cal','今日概览',td+'（今天）')}${ov('sw','对战 '+bt.length,'（胜 '+win+'）')}${ov('cp','探索 '+tdy.filter(e=>e.k==='explore').length,'')}${ov('mb','抽宝可梦 '+gp,'')}${ov('eg','新宝可梦 '+nm,'')}<div class="dyo all"><img src="${DYI.sp}" width="30" height="30" alt=""><b>全部 ${S.diary.length}</b></div></div>
   <div class="dyfs">${chips}</div>
   <div class="card dylc"><div class="dylist">${rows||'<div class="muted">还没有记录。去签到、对战或抽宝可梦，这里就会有记录。</div>'}</div></div></section>`;
  document.querySelectorAll('[data-df]').forEach(b=>b.onclick=()=>{ dfilter=b.dataset.df; rDiary(); });
}

setInterval(()=>{ if(S.chosen&&JSON.stringify(pendingOf())!==PENDSIG) renderShell(); },3000);
/* ---------- 开发者页面（Kris 2026-10-28）：原来收在页面最下面的「开发者工具」，做成了一个独立的分页（只在原型里有，Console 里没有这个分页）。按钮还是原来那些，只是搬进来分了类 ---------- */
const DEVSEC=(title,desc,ids)=>{ const d=document.createElement('div'); d.className='card'; d.innerHTML=`<h2>${title}</h2><div class="muted" style="margin-bottom:10px">${desc}</div><div class="row dvb" style="gap:8px"></div>`; const row=d.querySelector('.dvb'); ids.forEach(id=>{ const b=document.getElementById(id); if(b) row.appendChild(b); }); return d; };
const DEVP1=document.createElement('section'); DEVP1.className='panel';
DEVP1.append(DEVSEC('存档与进度','直接改你的存档，方便测后面的内容。「重置存档」会清空存档，回到选初始宝可梦。',['dbgmax','dbgtl','dbgbadge','dbgitems','dbgtm','dbgstar','reset']),DEVSEC('时间','模拟日期、快进：农场、矿洞、钓鱼、培育、化石、探索的倒计时都会跟着快进。',['nextday','dbghour']),DEVSEC('世界 Boss 和全员奖励','没有真实告警和别的成员的时候，在这里模拟。',['dbgboss','dbgcm','dbgbs']));
document.querySelector('.devtools')&&document.querySelector('.devtools').remove();
/* 开发者：刷新野外 + 变身测试（Kris 2026-10-31） */
{ const card=document.createElement('div'); card.className='card';
  const megaOpts=Object.keys(MEGA).map(Number).filter(id=>SP[id]).flatMap(id=>MEGA[id].filter(f=>SP[f]).map(f=>`<option value="${id}:${f}">${SP[f][0]}（${SP[id][0]}）</option>`)).join('');
  const names=Object.keys(SP).map(Number).filter(id=>id<10000&&SP[id]&&SP[id][0]).map(id=>`<option value="${SP[id][0]}"></option>`).join('');
  card.innerHTML=`<h2>野外与变身测试</h2><div class="muted" style="margin-bottom:10px">「刷新野外」立刻换一批野外宝可梦（矿洞、钓鱼的不动）。变身测试：选好变身方式和宝可梦，直接进一场战斗（Lv80，对一只血很多的卡比兽），出场后自动变身；可以接着出招看效果。</div>
    <div class="row dvb" style="gap:8px;flex-wrap:wrap;align-items:center"><button class="btn alt" id="dbgwild">刷新野外</button></div>
    <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px">
      <select id="dgk" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit"><option value="mega">Mega 进化 / 原始回归</option><option value="dyn">极巨化</option><option value="tera">太晶化</option><option value="z">Z 招式</option><option value="bb">牵绊变身（小智版甲贺忍蛙）</option><option value="zyg">群聚变形（基格尔德）</option><option value="zygm">群聚变形 → 超级基格尔德</option><option value="kyub">合体：酋雷姆 + 黑暗石（暗黑酋雷姆）</option><option value="kyuw">合体：酋雷姆 + 光明石（焰白酋雷姆）</option><option value="nec1">合体：奈克洛兹玛 → 黄昏之鬃</option><option value="nec2">合体：奈克洛兹玛 → 拂晓之翼</option><option value="ub">究极爆发（究极奈克洛兹玛）</option><option value="etm">无极巨化（无极汰那）</option><option value="tpg">太晶形态 → 星晶形态（太乐巴戈斯）</option></select>
      <select id="dgm" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit;max-width:260px">${megaOpts}</select>
      <select id="dgg" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit;max-width:260px;display:none">${Object.keys(GMX).map(Number).filter(id=>SP[id]).map(id=>`<option value="${id}">超极巨${SP[id][0]}</option>`).join('')}<option value="">其他宝可梦（自己输入）</option></select>
      <input id="dgp" list="dgpl" placeholder="宝可梦名字" value="皮卡丘" style="padding:6px 8px;border:1px solid var(--line);border-radius:6px;font:inherit;width:150px;display:none"><datalist id="dgpl">${names}</datalist>
      <button class="btn" id="dggo">开始变身测试</button></div>`;
  DEVP1.appendChild(card);
  const sync=()=>{ const k=card.querySelector('#dgk').value, gg=card.querySelector('#dgg'); card.querySelector('#dgm').style.display=k==='mega'?'':'none'; gg.style.display=k==='dyn'?'':'none'; card.querySelector('#dgp').style.display=k==='mega'||DEV_FIX[k]||(k==='dyn'&&gg.value)?'none':''; };
  card.querySelector('#dgk').onchange=sync; card.querySelector('#dgg').onchange=sync;   /* 极巨化：可以直接选有超极巨形态的宝可梦（Kris 2026-10-31） */
  card.querySelector('#dbgwild').onclick=()=>{ if(!S.chosen) return toast('先选一只宝可梦'); wildBatch(); save(); toast('野外已经刷新了一批新的宝可梦'); render(); };
  card.querySelector('#dggo').onclick=()=>{ const k=card.querySelector('#dgk').value; let id, f=0;
    if(k==='mega'){ const v=card.querySelector('#dgm').value.split(':'); id=+v[0]; f=+v[1]; if(f===10301) return devGimTest('zygm',718,10301); }
    else if(DEV_FIX[k]) id=DEV_FIX[k];   /* 牵绊变身、群聚变形、合体、究极爆发、无极巨化、太乐巴戈斯：宝可梦固定（Kris 2026-11-27） */
    else if(k==='dyn'&&card.querySelector('#dgg').value) id=+card.querySelector('#dgg').value;
    if(k==='dyn'&&id&&NODYN.has(id)) return toast(dynNF(id)?`${SP[id][0]} 还没进化到最终形态，不能极巨化`:`${SP[id][0]} 在原作里不能极巨化`);
    if(!id){ const n=card.querySelector('#dgp').value.trim(); id=+Object.keys(SP).find(x=>+x<10000&&SP[x]&&(SP[x][0]===n||x===n)); if(!id) return toast('找不到这只宝可梦：'+n); }
    devGimTest(k,id,f); }; }
function devGimTest(k,id,f){ if(!S.chosen) return toast('先选一只宝可梦');
  S.mons=S.mons.filter(x=>!x.test); const ty=SP[id][2], mv=(initMoves?initMoves(id,80):[]).slice(0,4); if(f===10079&&!mv.includes(620)) mv[0]=620; while(mv.length<4) mv.push([33,52,10,55][mv.length]);
  const zc=k==='z'&&Object.keys(ZC).find(c=>ZC[c].t===ty&&!ZC[c].sp);
  S.nuid=Math.max(S.nuid||0,...S.mons.map(x=>x.uid+1)); if(k==='bb'){ mv[0]=594; if(!mv.includes(399)) mv[1]=399; } const gk=k==='etm'?'dyn':k==='tpg'?'tera':k==='zygm'?'mega':DEV_FIX[k]?'':k, m={uid:S.nuid++,id,lv:80,exp:0,g:'M',mv,test:1,bb:k==='bb'?1:0,gimmick:gk,held:k==='mega'||k==='zygm'?(FORM_STONE[f||10301]||''):(zc||''),sig:DEV_SIG[k]||''}; if(SIGN[m.held]){ m.sig=m.held; m.held=''; } if(!m.sig) delete m.sig;
  if(k==='z'&&!mv.some(x=>MV[x]&&MV[x][1]===ty&&MV[x][2]>0)) mv[0]=Object.keys(MV).map(Number).find(x=>MV[x][1]===ty&&MV[x][2]>=60)||mv[0];
  ['megaring','dynaband','teraorb','zring'].forEach(x=>S.items[x]=Math.max(1,S.items[x]||0));
  S.mons.push(m); devFcPrep(k,m); const old=S.team.slice(); S.team=[m.uid,...old.filter(u=>u!==m.uid&&S.mons.some(x=>x.uid===u&&!x.test))].slice(0,6);   /* 测试时也带上自己的队伍，可以换宝可梦（Kris 2026-11-04） */
  startBattle({kind:'wild',noPop:true,title:'变身测试 · '+SP[id][0],foe:{id:143,lv:100},foes:[{id:143,lv:100,hpm:4}]}); S.team=old;
  const b=B; if(!b) return; b.mvs=mv.slice(); b.pp=[99,99,99,99]; bRender();
  if(k==='ub'){ b.me={...b.me}; kyuApply(b.me,b.mvs,10155,b.pp); b.mx=maxhp(b.me); b.mh=b.mx; bRender(); }   /* 究极爆发：直接用黄昏之鬃上场 */
  /* 等宝可梦真的站在场上（开场动画、丢球出场都放完，画面停下来）才变身（Kris 2026-11-27）：以前是固定等一下就变，特效会比宝可梦先出来 */
  const go=fn=>devWhenReady(b,fn), click=(a,v)=>{ const x=document.createElement('button'); x.dataset[a]=v; x.style.display='none'; document.body.appendChild(x); x.click(); x.remove(); };
  go(()=>{ const u=b.mon.uid, o=document.querySelector('#bme'), old=o&&o.getAttribute('src');
    if(k==='mega') bGimmick('mega:'+f);
    else if(k==='z') bGimmick('z');
    else if(k==='bb'&&b.me.id===658){ if(old) GFXQ.push({k:'bond',id:10117,sel:'#bme',old}); b.me.id=10117; b.me.bbOn=1; b.mx=maxhp(b.me); b.mh=Math.min(b.mx,b.mh); b.log.push(`${SP[658][0]} 和训练家的羁绊增强了，发动了羁绊变身！`); saveActive(); bRender(); }
    else if(k==='dyn'){ b.gu[u]='dyn'; b.dyn=3; b.mx=Math.floor(b.mx*1.5); b.mh=Math.floor(b.mh*1.5); b.log.push(`${SP[b.me.id][0]} ${GMX[b.me.id]?'超极巨化了':'巨大化了'}！HP 变成 1.5 倍，技能变成极巨招式（3 回合）`); GFXQ.push({k:'dyn',id:b.me.id,sel:'#bme',old}); bRender(); }
    else if(k==='tera'){ b.gu[u]='tera'; b.me.tera=b.mon.tera||ty; b.log.push(`${SP[b.me.id][0]} 太晶化了！变成 ${b.me.tera} 属性，${b.me.tera} 系技能威力 ×2`); GFXQ.push({k:'tera',id:b.me.id,t:b.me.tera,sel:'#bme',old}); bRender(); }
    else if(k==='zyg'||k==='zygm'){ b.mh=Math.max(1,Math.floor(b.mx/2)); b.log.push(`（测试）${SP[718][0]} 的 HP 降到一半了`); bRender(); b.__zyChk=1;   /* 群聚变形照正常流程：回合结束、画面停下来才变 */
      if(k==='zygm') go(()=>{ if(b.me.id!==10182) return toast('群聚变形没有发动'); bGimmick('mega:10301'); },()=>b.me.id===10182&&!b.__zyLock); }
    else if(k==='kyub'||k==='kyuw') click('kyu',k==='kyub'?10022:10023);
    else if(k==='nec1'||k==='nec2') bTurn('kyu:'+(k==='nec1'?10155:10156));   /* 奈克洛兹玛合体要花一回合 */
    else if(k==='ub') click('ub',1);
    else if(k==='etm'){ if(b.me.id!==890) return; b.gu[u]='dyn'; b.zOn=false; b.me={...b.me,id:10190}; const r0=b.mh/b.mx; b.mx=maxhp(b.me); b.mh=Math.max(1,Math.round(r0*b.mx)); b.log.push(etmMsg(SP[890][0])); saveActive(); if(old&&fxOn()) GFXQ.push({k:'kyu',id:10190,sel:'#bme',old}); bRender(); }
    else if(/^(fc|ogt)/.test(k)) devFcGo(k,b,go);
    else if(k==='tpg'){ if(b.me.id!==10276) return toast('太乐巴戈斯没有变成太晶形态'); b.gu[u]='tera'; b.me.tera=b.mon.tera||'一般'; b.log.push(`${SP[b.me.id][0]} 太晶化了！变成 ${b.me.tera} 属性`); tpgStellar(b.me,true,b.log); GFXQ.push({k:'tera',id:b.me.id,t:'星晶',sel:'#bme',old}); saveActive(); bRender(); }
  }); }
const DEV_FIX={bb:658,zyg:718,zygm:718,kyub:646,kyuw:646,nec1:800,nec2:800,ub:800,etm:890,tpg:1024}, DEV_SIG={kyub:'sg_dstone',kyuw:'sg_lstone',nec1:'sg_nsol',nec2:'sg_nsol',ub:'sg_nsol'};
/* 画面完全停下来：开场 / 丢球出场 / 回放 / 特效都放完，自己的宝可梦已经在场上；连续 3 次检查都停着才算（Kris 2026-11-27） */
function devWhenReady(b,fn,extra){ let ok=0; const t0=performance.now(), it=setInterval(()=>{ if(B!==b||b.over||performance.now()-t0>25000){ clearInterval(it); return; }
    const img=document.querySelector('#bme'), cs=img&&getComputedStyle(img);
    const ready=!b.busy&&!b.stg&&!(b.beats&&b.beats.length)&&!b.pick&&!b.shift&&!window.__opening&&!window.__openHold&&!document.body.classList.contains('btwait')&&!$('#modal').hidden&&img&&img.complete&&cs.visibility!=='hidden'&&+cs.opacity>0.9&&!img.closest('.ent,.entin,.balling')&&entWait()<=0&&!GFXQ.length&&!FCQ.length&&performance.now()>=GFXEND&&(!extra||extra());
    ok=ready?ok+1:0; if(ok>=3){ clearInterval(it); try{ fn(); }catch(e){ console.error(e); } } },100); }
function rDevTools(){ $('#main').replaceChildren(DEVP1); { const sm=DEVP1.querySelector('#dgm'), L=Object.keys(MEGA).map(Number).filter(id=>SP[id]).flatMap(id=>MEGA[id].filter(f=>SP[f]).map(f=>[id,f])); if(sm&&sm.options.length!==L.length){ const v=sm.value; sm.innerHTML=L.map(([id,f])=>`<option value="${id}:${f}">${SP[f][0]}（${SP[id][0]}）</option>`).join(''); if(v) sm.value=v; } const sg=DEVP1.querySelector('#dgg'), G=Object.keys(GMX).map(Number).filter(id=>SP[id]); if(sg&&sg.options.length!==G.length+1){ const v=sg.value; sg.innerHTML=G.map(id=>`<option value="${id}">超极巨${SP[id][0]}</option>`).join('')+'<option value="">其他宝可梦（自己输入）</option>'; sg.value=v; } }   /* 后面才加的 Mega（超级基格尔德等）也要列出来（Kris 2026-11-27） */ const o=DEVP1.querySelector('#devpool'); if(o) o.remove(); const r=DEVP1.querySelector('#devrot'); if(r) r.remove(); DEVP1.insertAdjacentHTML('afterbegin',devPoolCard()+devRotCard()); }
const FXTMON={火:6,水:9,草:3,电:25,冰:131,格斗:68,毒:89,地面:112,飞行:18,超能力:65,虫:15,岩石:76,幽灵:94,龙:149,恶:229,钢:212,妖精:36,一般:128};
/* 技能特效测试页（Kris 2026-10-28）：列出全部招式，按属性分组；已经有特效的招式用属性颜色标出来，没有特效的是灰的；可以搜索、只看有特效、或按分类（物理 / 特殊 / 变化）筛 */
let fxF={q:'',only:false,cat:'all'};
function rDevFx(){ const types=['火','水','草','电','冰','格斗','毒','地面','飞行','超能力','虫','岩石','幽灵','龙','恶','钢','妖精','一般'], by={}, q=fxF.q.trim();
  const catOf=id=>!MV[id][2]?'st':SPECIAL.has(+id)?'sp':'ph', CATN={ph:'物理',sp:'特殊',st:'变化'};
  const all=Object.keys(MV).map(Number).filter(id=>MV[id]&&MV[id][0]), nfx=all.filter(id=>FXF[id]).length;
  all.filter(id=>(!fxF.only||FXF[id])&&(fxF.cat==='all'||catOf(id)===fxF.cat)&&(!q||MV[id][0].includes(q)||String(id)===q)).forEach(id=>{ (by[MV[id][1]]=by[MV[id][1]]||[]).push(id); });
  const lum=h=>{ const n=parseInt(h.slice(1),16); return ((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000; };
  const btn=id=>{ const has=!!FXF[id], col=TYC[MV[id][1]]||'#888', fg=lum(col)>150?'#1f2a1c':'#fff', cat=catOf(id);
    return has?`<button class="btn fxb" data-fx="${id}" title="${MV[id][1]}系 · ${CATN[cat]} · 威力 ${MV[id][2]||'—'} · 已有特效" style="background:${col};border-color:${col};color:${fg};box-shadow:0 2px 0 rgba(0,0,0,.25)">${MV[id][0]}</button>`
      :`<button class="btn alt fxb fxn" data-fx="${id}" title="${MV[id][1]}系 · ${CATN[cat]} · 威力 ${MV[id][2]||'—'} · 还没有特效（只有出招动作、背景染色和命中闪烁）">${MV[id][0]}</button>`; };
  const shown=types.filter(t=>by[t]);
  $('#main').innerHTML=`<section class="panel"><div class="card"><h2>技能特效</h2><div class="muted">点一个招式，直接进一场战斗：你的宝可梦 Lv80（只带这个招式）对一只血很多的卡比兽，选「战斗」→第一个技能，可以连续测。<b>带属性颜色的是已经有特效的招式</b>（共 ${nfx} 个），灰色的还没有特效，只有出招动作、背景染色和命中闪烁。全部 ${all.length} 个招式。</div>
    <div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><input id="fxq" placeholder="搜索招式名 / 编号" value="${fxF.q}" style="padding:6px 8px;border:1px solid var(--line);border-radius:6px;font:inherit;width:170px">
    <select id="fxc" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit">${[['all','全部分类'],['ph','物理'],['sp','特殊'],['st','变化']].map(([k,n])=>`<option value="${k}" ${fxF.cat===k?'selected':''}>${n}</option>`).join('')}</select>
    <label style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="fxo" ${fxF.only?'checked':''}>只看有特效的</label></div></div>
  ${shown.map(t=>{ const L=by[t].sort((a,b)=>(FXF[b]?1:0)-(FXF[a]?1:0)||a-b), n=L.filter(id=>FXF[id]).length, tot=all.filter(id=>MV[id][1]===t).length, tf=all.filter(id=>MV[id][1]===t&&FXF[id]).length;
    return `<div class="card"><h2><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${TYC[t]};margin-right:6px"></span>${t}系 <span class="muted">有特效 ${tf} / ${tot}${L.length!==tot?` · 显示 ${L.length} 个`:''}</span></h2><div class="row" style="gap:6px;flex-wrap:wrap">${L.map(btn).join('')}</div></div>`; }).join('')||'<div class="card muted">没有符合条件的招式。</div>'}
    <div class="card"><h2>极巨招式 <span class="muted">极巨化后的攻击招式（Kris 2026-11-03）</span></h2><div class="muted" style="margin-bottom:8px">点一个，进一场战斗：你的宝可梦已经极巨化，只带一个对应属性的攻击招式，选「战斗」→第一个技能就会使出这个极巨招式。普通极巨招式每个属性一个；超极巨招式要用对应的宝可梦。</div>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">${Object.keys(MX).map(t=>`<button class="btn fxb" data-fxmax="t:${t}" style="background:${TYC[t]||'#888'};border-color:${TYC[t]||'#888'};color:${lum(TYC[t]||'#888')>150?'#1f2a1c':'#fff'}" title="${t}系 极巨招式">${MX[t]}</button>`).join('')}</div>
      <div class="muted" style="margin-bottom:6px">超极巨招式（${Object.keys(GMX).length} 个）</div><div class="row" style="gap:6px;flex-wrap:wrap">${Object.keys(GMX).map(id=>`<button class="btn alt fxb" data-fxmax="g:${id}" title="${SP[id][0]} · ${GMX[id][1]}系" style="border-color:${TYC[GMX[id][1]]||'#888'}">${GMX[id][2]}</button>`).join('')}</div></div>
    <div class="card"><h2>Z招式 <span class="muted">带上 Z 纯晶、开启 Z 力量后的攻击招式（Kris 2026-11-06）</span></h2><div class="muted" style="margin-bottom:8px">点一个，进一场战斗：你的宝可梦带好对应的 Z 纯晶，开场自动开启 Z 力量，只带一个对应属性的攻击招式，选「战斗」→第一个技能就会使出这个 Z 招式。通用 Z 招式每个属性一个；专属 Z 招式会用对应的宝可梦。</div>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">${Object.keys(ZC).filter(k=>!ZC[k].sp).map(k=>{ const t=ZC[k].t, c=TYC[t]||'#888'; return `<button class="btn fxb" data-fxz="${k}" style="background:${c};border-color:${c};color:${lum(c)>150?'#1f2a1c':'#fff'}" title="${t}系 · ${ZC[k].n}">${ZN[t]||ZC[k].n}</button>`; }).join('')}</div>
      <div class="muted" style="margin-bottom:6px">专属 Z 招式（${Object.keys(ZC).filter(k=>ZC[k].sp).length} 个）</div><div class="row" style="gap:6px;flex-wrap:wrap">${Object.keys(ZC).filter(k=>ZC[k].sp).map(k=>`<button class="btn alt fxb" data-fxz="${k}" title="${ZC[k].sp.map(i=>SP[i]?SP[i][0]:i).join('、')} · ${ZC[k].t}系 · ${ZC[k].n}" style="border-color:${TYC[ZC[k].t]||'#888'}">${ZC[k].mv}</button>`).join('')}</div></div></section>`;
  $('#fxq').oninput=e=>{ if(e.isComposing) return; fxF.q=e.target.value; const p=e.target.selectionStart; rDevFx(); const el=$('#fxq'); el.focus(); try{ el.setSelectionRange(p,p); }catch(x){} };
  $('#fxc').onchange=e=>{ fxF.cat=e.target.value; rDevFx(); };
  $('#fxo').onchange=e=>{ fxF.only=e.target.checked; rDevFx(); };
  $('#main').querySelectorAll('[data-fxz]').forEach(b=>b.onclick=()=>fxTestZ(b.dataset.fxz));
  $('#main').querySelectorAll('[data-fxmax]').forEach(b=>b.onclick=()=>{ const [k,v]=b.dataset.fxmax.split(':'); fxTestMax(k==='g'?GMX[v][1]:v,k==='g'?+v:149,k==='g'?GMX[v][2]:MX[v]); });
  $('#main').querySelectorAll('[data-fx]').forEach(b=>b.onclick=()=>{ const id=+b.dataset.fx, x=FXLIST.find(y=>y[1]===id); fxTest(id,x?x[2]:(FXTMON[MV[id][1]]||149),MV[id][0]); }); }

});
