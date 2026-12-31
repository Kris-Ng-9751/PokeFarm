/* 我的宝可梦牧场 · 宝可梦选择弹窗、排行榜、游玩指南
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('23-guide#1',function(){
function formRoll(id,cap){ const fs=FORM_WILD[id]; if(!fs) return id; const f=fs[Math.floor(Math.random()*fs.length)]; const chance=SP[id][10]>=2?.5:.3; return Math.random()<chance&&okSp(f,cap)?f:id; }
const formInfo=f=>{ const b=SP[f]; if(f===10077||f===10078) return `<div class="muted" style="margin:6px 0">原始回归：战斗中让${SP[f===10077?382:383][0]}携带「${f===10077?'蓝色宝珠':'红色宝珠'}」（在宝可梦详情的「专属道具」里领取、带上），用超级手环开启，变身后天气变成${f===10077?'强烈的大雨':'强烈的大日照'}，一般的天气盖不掉它。</div>`; if(f>=10169&&f<=10171) return `<div class="muted" style="margin:6px 0">伽勒尔的样子：是传说宝可梦，野外、抽宝可梦、传说 Boss 里出现时，有一半的机会是伽勒尔的样子。</div>`; const rg=(typeof REGFORM!=='undefined'&&REGFORM[f])?rgLabel(f).replace(/的样子/,''):'阿罗拉'; return `<div class="muted" style="margin:6px 0">${rg}的样子：野外、抽宝可梦、NPC 的队伍里出现这只宝可梦时，有 30% 的机会是${rg}的样子（等级够了才会出现），属性和普通的不一样。${EVO[f]?'进化：'+EVO[f].map(e=>evNm(e.to)+'（'+evoText(e).replace(/ ×\d+$/,'')+'）').join('、')+'。':''}</div>`; };
let dexForm=0, dexShiny=false, dexTf=0, dexTfFor=0;
/* 图鉴详情的「变身」按钮（Kris 2026-11-27）：点一下看变身的样子（Mega / 原始回归 / 超极巨化 / 群聚变形 / 羁绊变身 / 究极爆发 / 无极巨化 / 星晶），再点换下一个，最后回到原本的样子 */
const DEX_TF_IMG={};   /* 武道熊师的超极巨化有一击流、连击流两种（游戏里只有一击流的武道熊师，连击流的超极巨只在图鉴看，图来自 PokeAPI） */
const DEX_TF_SP={718:[[10182,'群聚变形']],10181:[[10182,'群聚变形']],658:[[10117,'羁绊变身']],800:[[10155,'合体（索尔迦雷欧）'],[10156,'合体（露奈雅拉）'],[10157,'究极爆发']],646:[[10022,'合体（捷克罗姆）'],[10023,'合体（莱希拉姆）']],10155:[[10157,'究极爆发']],10156:[[10157,'究极爆发']],890:[[10190,'无极巨化']],1024:[[10276,'太晶形态'],[10277,'星晶形态']],10276:[[10277,'星晶形态']]};
function dexTfList(v){ const L=[], add=(id,k)=>{ if(SP[id]&&SPR[id]&&!L.some(x=>x.id===id)) L.push({id,nm:SP[id][0]===SP[v][0]?`${SP[id][0]}（${k}）`:SP[id][0],k}); };
  (DEX_TF_SP[v]||[]).forEach(([f,k])=>{ add(f,k); (MEGA[f]||[]).forEach(g=>add(g,'Mega 进化')); });   /* 先列特殊变身（基格尔德先群聚变形再 Mega） */
  (MEGA[v]||[]).forEach(f=>add(f,f===10077||f===10078?'原始回归':'Mega 进化'));
  if(typeof SPRG!=='undefined'&&SPRG[v]) L.push({g:v,nm:'超极巨'+SP[v][0]+(v===892?'（一击流）':''),k:'超极巨化'});
  (DEX_TF_IMG[v]||[]).forEach(x=>L.push(x));
  return L; }   /* 图鉴详情：现在看的是不是异色 */

/* ---- 重新画页面时保持滚动位置（Kris 2026-10-25）：关闭图鉴详情、买东西、刷新列表都不会跳回最顶 ---- */
(function(){ const el=$('#main'), d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML'); let rtab=null;
  const SELS=['#dgrid','.pz-cap','.list.capped','.scroll','.list'];
  Object.defineProperty(el,'innerHTML',{configurable:true,get(){ return d.get.call(this); },set(v){
    const keep=rtab===tab, y=window.scrollY, pos=keep?SELS.map(q=>[...el.querySelectorAll(q)].map(e=>e.scrollTop)):null;
    d.set.call(this,v); rtab=tab;
    if(keep) queueMicrotask(()=>{ SELS.forEach((q,i)=>[...el.querySelectorAll(q)].forEach((e,j)=>{ if(pos[i][j]) e.scrollTop=pos[i][j]; })); if(y) window.scrollTo(0,y); }); } }); })();

/* ---------- 宝可梦选择改成图画弹窗（Kris 2026-10-25）：下拉里选宝可梦的地方，换成带图的按钮 + 弹窗，原来的下拉还在，只是看不见，所有原本的处理不用改 ---------- */
(function(){
  const isMonSel=sel=>{ if(sel.hasAttribute('data-dvs')||sel.dataset.nomp||['dgm','dgg','fxc','tgm','tgt','twk','dbgfxsel'].includes(sel.id)) return false; const o=[...sel.options].filter(x=>x.value);   /* 选项文字也要对得上那只宝可梦的名字：模拟卡池、开发者测试这些是用「图鉴编号」当选项值，不是自己的宝可梦（Kris 2026-11-05） */
    return o.length>0&&o.every(x=>{ if(!/^\d+$/.test(x.value)) return false; const m=mon(+x.value); if(!m) return false; const t=x.textContent; return t.includes(SP[m.id][0])||(typeof nameOf==='function'&&t.includes(nameOf(m))); }); };
  const pop=document.createElement('div'); pop.id='mpick'; pop.hidden=true; pop.setAttribute('role','dialog'); pop.setAttribute('aria-modal','true'); pop.setAttribute('aria-label','选择宝可梦'); document.body.appendChild(pop);
  let cur=null, q='', ty='';
  const close=()=>{ pop.hidden=true; cur=null; };
  const label=sel=>{ const v=sel.value, m=v&&mon(+v), em=[...sel.options].find(o=>!o.value); return m?`<img class="ii" src="${spfM(m,m.shiny)}" alt="" style="width:30px;height:30px"><b>${SP[m.id][0]}</b> ${gSym(gOf(m))} <span class="muted">Lv${m.lv}</span>`:`<span class="muted">${em?em.textContent:'选择宝可梦'}</span>`; };
  function draw(){ const sel=cur; if(!sel) return; const em=[...sel.options].find(o=>!o.value);
    const items=[...sel.options].filter(o=>o.value).map(o=>mon(+o.value)).filter(Boolean).filter(m=>(!q||SP[m.id][0].includes(q)||String(m.id)===q)&&(!ty||SP[m.id][2]===ty||SP[m.id][8]===ty));
    pop.innerHTML=`<div class="mpc"><div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">选择宝可梦</b><button class="btn alt" data-mpx="1">关闭</button></div>
     <div class="row" style="margin:8px 0"><input id="mpq" placeholder="搜索名字或编号" value="${q}" style="padding:6px 10px;border:1px solid var(--line);border-radius:6px;font:inherit;width:180px"><select id="mpt" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit"><option value="">全部属性</option>${TYPES.map(t=>`<option ${ty===t?'selected':''}>${t}</option>`).join('')}</select><span class="muted">${items.length} 只</span>${em?`<button class="btn alt" data-mpv="">${em.textContent.replace(/（.*$/,'')||'清空'}（不选）</button>`:''}</div>
     <div class="mpg">${items.map(m=>`<button class="mpm ${String(m.uid)===sel.value?'on':''}" data-mpv="${m.uid}" title="${SP[m.id][0]} Lv${m.lv}"><img src="${spfM(m,m.shiny)}" alt=""><b>${SP[m.id][0]} ${gSym(gOf(m))}</b><small>Lv${m.lv}${m.shiny?' · 异色':''}</small><small class="muted">${typeStr(m.id)}${inAnyTeam(m.uid)?' · 队伍':''}</small></button>`).join('')||'<div class="muted">没有符合条件的宝可梦</div>'}</div></div>`;
    const qi=$('#mpq'); if(qi){ qi.oninput=e=>{ if(e.isComposing) return; q=e.target.value.trim(); const pos=e.target.selectionStart; draw(); const n=$('#mpq'); n.focus(); n.setSelectionRange(pos,pos); }; }
    const tt=$('#mpt'); if(tt) tt.onchange=e=>{ ty=e.target.value; draw(); }; }
  pop.addEventListener('click',e=>{ if(e.target===pop||e.target.closest('[data-mpx]')) return close(); const b=e.target.closest('[data-mpv]'); if(b&&cur){ const sel=cur; close(); sel.value=b.dataset.mpv; sel.dispatchEvent(new Event('change',{bubbles:true})); } });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!pop.hidden) close(); });
  function enhance(root){ root.querySelectorAll('select:not([data-mp])').forEach(sel=>{ if(!isMonSel(sel)) return; sel.dataset.mp='1'; sel.classList.add('mp-hid'); sel.tabIndex=-1;
    const btn=document.createElement('button'); btn.type='button'; btn.className='mpb'; btn.innerHTML=label(sel);
    btn.onclick=()=>{ /* 2026-11-04：统一用 monPop（和培育中心、对战等同一个选宝可梦弹窗）：搜索框只建一次，拼音输入法不会被打断，英文不分大小写，也能按性别 / 最爱 / 异色筛 */
      const items=[...sel.options].filter(o=>o.value).map(o=>mon(+o.value)).filter(Boolean), em=[...sel.options].find(o=>!o.value);
      const pick=v=>{ sel.value=v; sel.dispatchEvent(new Event('change',{bubbles:true})); };
      if(typeof monPop!=='function'){ cur=sel; q=''; ty=''; pop.hidden=false; draw(); return; }
      monPop(items,'选择宝可梦',u=>pick(String(u)),m=>inAnyTeam(m.uid)?'队伍':'');
      if(em&&sel.value){ const n=$('#mpn'); if(n){ const b=document.createElement('button'); b.className='btn alt'; b.textContent=(em.textContent.replace(/（.*$/,'')||'清空')+'（不选）'; b.onclick=()=>{ pop.hidden=true; pop._fn=null; pick(''); }; n.after(b); } } };
    sel.addEventListener('change',()=>{ btn.innerHTML=label(sel); }); sel.after(btn); }); }
  const addTitles=root=>root.querySelectorAll('.item .l .muted:not([title])').forEach(e=>{ const t=e.textContent.trim(); if(t.length>36) e.title=t; });
  const main=$('#main'); let sched=false;
  new MutationObserver(()=>{ if(sched) return; sched=true; queueMicrotask(()=>{ sched=false; enhance(main); addTitles(main); }); }).observe(main,{childList:true,subtree:true});
  enhance(main);
})();

/* ---------- 排行榜（Kris 2026-10-25，排行榜本体在第十四阶段）：点排行里的训练家，弹窗看他的训练家卡片 ---------- */
const RK_NAMES=['Alex','Bella','Chris','Daisy','Ethan','Fiona','George','Hana','Ivan','Jade','Kevin','Luna','Mason','Nora','Owen','Piper','Quinn','Ryan','Sara','Tom'];
const RK_HEROES=HEROES.map(h=>h[0]);
function rkGen(i){ let x=(i+7)*9301+49297; const rnd=()=>{ x=(x*9301+49297)%233280; return x/233280; };
  const rating=Math.round(Math.pow(rnd(),1.4)*2600), tl=Math.max(5,Math.min(100,Math.round(5+rating/28+rnd()*6))), caught=Math.round(rating/3.2+rnd()*30), gyms=Math.min(72,Math.max(0,Math.round((tl-5)/1.25)));
  const reg=[]; let rest=gyms; for(let r=0;r<9;r++){ const n=Math.min(r===6?4:8,rest); reg.push(n); rest-=n; }
  return {n:RK_NAMES[i%RK_NAMES.length]+(i>=RK_NAMES.length?' '+(i+1):''),hero:RK_HEROES[Math.floor(rnd()*RK_HEROES.length)],rating,tl,tx:Math.round(rnd()*tneed(tl)*.8),coins:Math.round(rating*18+rnd()*3000),stars:Math.round(rating*2.4+rnd()*400),seen:caught+Math.round(rnd()*80),caught,play:Math.round((6+rating/9+rnd()*20)*3600),start:'2026-10-2'+(4+Math.floor(rnd()*3)),reg,champ:Math.floor(gyms/9),legend:Math.floor(gyms/20),shiny:Math.floor(caught/60),ace:{id:[6,9,3,25,59,130,149,248,373,376,445,448,462,609,635][Math.floor(rnd()*15)],lv:Math.min(100,tl+Math.floor(rnd()*6))},ci:{farm:{n:Math.min(10,3+Math.floor((tl-8)/6)>0?3+Math.floor((tl-8)/6):3),max:10,soil:Math.round(Math.min(10,3+Math.floor((tl-8)/6)>0?3+Math.floor((tl-8)/6):3)*(1+Math.min(4,tl/25)))},mine:{depth:1+Math.floor(caught/9),crews:tl>=30?2:1,dug:caught*2},ex:{maps:Math.max(0,Math.min(8,Math.floor((tl-8)/9))),total:8,teams:tl>=30?2:1},owned:caught,teams:3}}; }
const RANKERS=[...OTHERS,...Array.from({length:16},(_,i)=>rkGen(i))];
if(!window.__POKEFARM_SYNC) OTHERS.push(...RANKERS.slice(OTHERS.length,OTHERS.length+9).map(o=>({...o,u:'x:'+o.n})));   /* 原型里组队大厅要凑满 10 个位置：多放 9 位示例训练家（不进排行） */
let rkPop=null;
function showCardPop(d){ let el=$('#cardpop'); if(!el){ el=document.createElement('div'); el.id='cardpop'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); document.body.appendChild(el); el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('[data-cpx]')) el.hidden=true; }); document.addEventListener('keydown',e=>{ if(e.key==='Escape') el.hidden=true; }); }
  const draw=full=>{ el.innerHTML=`<div class="mpc" style="width:min(${full?820:560}px,100%)"><div class="row" style="justify-content:space-between;margin-bottom:8px;gap:8px"><b style="font:16px var(--pix)">${d.mine?'我的训练家卡片':tcBase(d).E(d.n)+' 的训练家卡片'}</b><span class="row" style="gap:6px">${full?'<button class="btn alt" data-cpm>← 缩略卡片</button>':''}<button class="btn alt" data-cpx="1">关闭</button></span></div>${full?cardHtml(d):cardMini(d)+'<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-cpf>查看完整卡片</button></div>'}</div>`;
    const f=el.querySelector('[data-cpf]'), m=el.querySelector('[data-cpm]'); if(f) f.onclick=()=>draw(1); if(m) m.onclick=()=>draw(0); };
  el.hidden=false; draw(0); }

/* ---------- 游玩指南（Kris 2026-10-25）：培育、等级开放、道具、属性克制……全部带图，数字直接读游戏里的数据 ---------- */
const GTABS=[['start','新手入门'],['raise','培育'],['unlock','等级开放'],['type','战斗与属性克制'],['item','道具'],['adv','探索与采集'],['quest','任务与奖励'],['rank','段位与 Boss']];
let guideTab=(()=>{ try{ return localStorage.getItem('ose.ranch.guide')||'start'; }catch(e){ return 'start'; } })();
const gSp=(id,sz=44)=>`<img src="${spf(id)}" alt="${SP[id][0]}" title="${SP[id][0]}" style="width:${sz}px;height:${sz}px;image-rendering:pixelated;vertical-align:middle">`;
const gIt=(k,sz=26)=>iImg(k,sz);
const gTy=t=>`<span class="gty" style="background:${TYC[t]||'#aaa'}">${t}</span>`;
const gH=(t,sub)=>`<h3 class="gh">${t}${sub?` <span class="muted">${sub}</span>`:''}</h3>`;
const gBox=(h,html)=>`<div class="card gbox">${h}${html}</div>`;
const gTable=(head,rows)=>`<div class="scroll"><table class="gtb"><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
/* 属性克制表（Kris 2026-12-09，参考 Pokémon GO 的图）：每个属性一张卡，左边是属性，右边是它打出效果拔群的属性；可切换「弱点」（被谁克制）和完整倍率表 */
const gcCirc=(t,sz)=>`<span class="gcc" style="background:${TYC[t]||'#888'};width:${sz}px;height:${sz}px" title="${t}">${tyIcon(t,Math.round(sz*.62))}</span>`;
function gChartCards(mode){ return `<div class="gcgrid">${TYPES.map(a=>{ const L=mode==='weak'?TYPES.filter(x=>((CHART[x]||{})[a])===2):TYPES.filter(d=>((CHART[a]||{})[d])===2);
  return `<div class="gccard"><div class="gcl">${gcCirc(a,40)}<b>${a}</b></div><span class="gcarr">${mode==='weak'?'怕':'克'}</span><div class="gcr">${L.length?L.map(t=>`<span class="gct">${gcCirc(t,30)}<small>${t}</small></span>`).join(''):'<span class="gcnone" title="没有">∅ 没有</span>'}</div></div>`; }).join('')}</div>`; }
function gChart(){ return `<div class="row gctabs" style="gap:6px;margin:6px 0 10px;flex-wrap:wrap">${[['combo','组合查询'],['atk','克制（打谁效果拔群）'],['weak','弱点（被谁克制）'],['full','完整倍率表']].map(([k,n],i)=>`<button class="btn fchip ${i?'alt':'on'}" data-gct="${k}">${n}</button>`).join('')}</div><div class="gcbody" data-gcm="combo">${gcCombo()}</div>`; }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-gct]'); if(!b) return; const wrap=b.closest('.gctabs'), body=wrap&&wrap.nextElementSibling; if(!body) return; wrap.querySelectorAll('[data-gct]').forEach(x=>{ x.classList.toggle('on',x===b); x.classList.toggle('alt',x!==b); }); const k=b.dataset.gct; body.dataset.gcm=k; body.innerHTML=k==='full'?gChartFull():k==='combo'?gcCombo():gChartCards(k); });
/* 组合查询（Kris 2026-12-09）：自由选一或两种属性，看被各属性的招式打的倍率（×4 / ×2 / ×½ / ×¼ / ×0） */
let gcSel=['火','飞行'];
function gcCombo(){ const sel=gcSel.filter(Boolean), mul=a=>sel.reduce((x,d)=>{ const v=(CHART[a]||{})[d]; return x*(v===undefined?1:v); },1);
  const G=[[4,'×4 超级弱点','#c0392b'],[2,'×2 弱点','#e67e22'],[1,'×1 一般','#7f8c8d'],[.5,'×½ 抵抗','#2e86c1'],[.25,'×¼ 很能抵抗','#1f618d'],[0,'×0 没有效果','#333']];
  const by={}; TYPES.forEach(a=>{ const m=mul(a); (by[m]=by[m]||[]).push(a); });
  return `<div class="muted" style="margin-bottom:6px">点选一或两种属性（再点一次取消；选第三种会换掉最早选的）。下面是<b>被各属性的招式打</b>的伤害倍率。</div>
  <div class="gcpick">${TYPES.map(t=>`<button type="button" class="gcpb ${sel.includes(t)?'on':''}" data-gcp="${t}" aria-pressed="${sel.includes(t)}">${gcCirc(t,34)}<small>${t}</small></button>`).join('')}</div>
  <div class="gcsel">${sel.length?sel.map(t=>`<span class="gty" style="background:${TYC[t]}">${t}</span>`).join(' + '):'<span class="muted">还没选属性</span>'}</div>
  ${sel.length?`<div class="gcres">${G.filter(([m])=>by[m]&&by[m].length&&m!==1).map(([m,n,c])=>`<div class="gcrow"><b style="color:${c}">${n}</b><div class="gcr">${by[m].map(t=>`<span class="gct">${gcCirc(t,30)}<small>${t}</small></span>`).join('')}</div></div>`).join('')}<details class="gcone"><summary>×1 一般（${(by[1]||[]).length} 种）</summary><div class="gcr">${(by[1]||[]).map(t=>`<span class="gct">${gcCirc(t,26)}<small>${t}</small></span>`).join('')}</div></details></div>`:''}`; }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-gcp]'); if(!b) return; const t=b.dataset.gcp; if(gcSel.includes(t)) gcSel=gcSel.filter(x=>x!==t); else { gcSel=[...gcSel,t]; if(gcSel.length>2) gcSel=gcSel.slice(-2); } const body=b.closest('.gcbody'); if(body) body.innerHTML=gcCombo(); });
function gChartFull(){   /* 完整倍率表（Kris 2026-12-09 改版）：两边都用属性图标，格子上色，滑过会标出那一行 / 那一列 */
  const hd=`<tr><th class="gfx0"><span>防守 →</span><span>攻击 ↓</span></th>${TYPES.map((t,j)=>`<th class="gfh" data-gfc="${j}" title="${t}">${gcCirc(t,26)}<small>${t}</small></th>`).join('')}</tr>`;
  const rows=TYPES.map(a=>`<tr><th class="gfr" title="${a}">${gcCirc(a,26)}<small>${a}</small></th>${TYPES.map((d,j)=>{ const v=(CHART[a]||{})[d]; return v===2?`<td class="gf2" data-gfc="${j}" title="${a} → ${d}：×2 效果拔群">2</td>`:v===0?`<td class="gf0" data-gfc="${j}" title="${a} → ${d}：×0 没有效果">0</td>`:v===.5?`<td class="gfh" data-gfc="${j}" title="${a} → ${d}：×½ 效果不好">½</td>`:`<td class="gf1" data-gfc="${j}" title="${a} → ${d}：×1"></td>`; }).join('')}</tr>`).join('');
  return `<div class="gfwrap"><table class="gfull"><thead>${hd}</thead><tbody>${rows}</tbody></table></div><div class="gfleg"><span><i class="gf2"></i>×2 效果拔群</span><span><i class="gfh"></i>×½ 效果不好</span><span><i class="gf0"></i>×0 没有效果</span><span><i class="gf1"></i>×1 一般</span></div>`; }
document.addEventListener('mouseover',e=>{ const c=e.target.closest&&e.target.closest('.gfull td,.gfull th'); const t=e.target.closest&&e.target.closest('.gfull'); if(!t) return; t.querySelectorAll('.gfon').forEach(x=>x.classList.remove('gfon')); if(!c) return; const tr=c.parentElement; if(c.tagName==='TD') tr.classList.add('gfon'); const j=c.dataset.gfc; if(j!=null) t.querySelectorAll(`[data-gfc="${j}"]`).forEach(x=>x.classList.add('gfon')); });
const GSEC={
 start:()=>[
  gBox(gH('这是什么'),`<p>我的宝可梦牧场是一个小游戏：养宝可梦、打道馆、探索、种树果，打赢可以升<b>训练家等级</b>，等级越高开放的功能越多。每日签到和任务都能得到奖励。</p><div class="row" style="gap:4px">${[1,4,7,25,133].map(id=>gSp(id,56)).join('')}</div>`),
  gBox(gH('每天可以这样玩'),`<ol class="gol"><li><b>签到</b>（每日 → 签到 / 任务）领奖励，第 7 天有宝箱。</li><li>做<b>每日任务</b>（前 3 条保底、后 3 条随等级变难），顺便推进<b>每周任务</b>和<b>每月任务</b>，全部完成还有大奖。</li><li>到「主页」逛逛：中间的牧场图上点设施，就能进农场、矿洞、钓鱼池、化石复原、培育中心，收获、重新种上、派宝可梦出去。</li><li>给宝可梦<b>培育</b>（喂树果、训练）：每只每天合计 ${BRMAX} 次。</li><li>打对战（每天 ${ARN_DAY} 次）、道馆：赢了得经验、金币、徽章、TM、段位分。</li><li>看「商场 → 购买 → 每日特惠」，每天换一批特价；用不上的道具可以到「商场 → 出售」换金币，材料够了去「背包 → 制作」合成。</li></ol>`),
  
  gBox(gH('页面在哪里','最上面一排是大类（手机上可以左右滑），点进去下面可以切换分页'),gTable(['大类','里面有'],GROUPS.filter(g=>g[1]!=='开发者').map(g=>[`<b>${g[1]}</b>`,g[2].map(t=>(TABS.find(x=>x[0]===t)||[t,t])[1]).join('、')]))),
  gBox(gH('训练家卡片'),`<ul class="gul"><li><b>在哪里</b>：点主页左上角的训练家资料卡（手机上点最上面的训练家）。别人的卡片：「排行榜」里点那位训练家，所有人的卡片都能看。</li><li><b>名字和头像</b>：名字跟着你的登录账号（原型里是示例名），头像是你选的主角。主角选好后可以<b>锁定</b>，锁定后再换要花 ${HERO_COST} 金币。</li><li><b>训练家经验</b>：来自签到、每日任务、对战和捕捉。</li><li><b>卡片上的资料</b>：训练家等级、对战段位、金钱和星尘、图鉴（见到、捉到、异色）、宝可梦数量和队伍数、游戏时间、冒险开始，最下面是各地区的徽章。</li><li><b>卡片星星</b>：颜色随星星升级：绿 → 铜 → 银 → 金 → 蓝 → 5 星彩虹。条件：当上任意地区冠军、集齐 1025 种图鉴、集齐全部徽章、击败全部传奇训练家、收集 100 种异色。</li></ul>`)].join(''),
 raise:()=>[
  gBox(gH('图鉴研究所'),`<p>图鉴旁边的「图鉴研究所」把收集变成一项项研究，每一档只能领一次，有“一键领取”：</p><ul class="gul"><li><b>地区</b>：一个地区（第 1 到第 9 代）的宝可梦收集到 50%、全部，各一次奖励。</li><li><b>属性</b>：一个属性（单属性或双属性都算）收集到 50%、全部。</li><li><b>进化</b>：一套进化（最初形态到最终形态）每一只都收集到。</li><li><b>异色</b>：每个地区收集 1 / 5 / 10 / 20 只异色。</li><li><b>样子</b>：地区样子（阿罗拉、伽勒尔、洗翠等）要拥有；Mega 样子要在战斗里 Mega 进化过；盖欧卡、固拉多的原始样子要携带宝珠在战斗里原始回归过。</li></ul>`),
  gBox(gH('怎么让宝可梦变强'),gTable(['方法','效果','说明'],[[`${gIt('berry')} 喂树果`,'+18 经验起',`在宝可梦详情左边的「培育」里喂；亲密度 +8。可以改选别的树果：喂经验的（莓莓果等）经验更多，加亲密度的（樱子果等）只加亲密度`],['训练','+25 经验','也在「培育」里；花 20 金币，亲密度 +4'],[`${gIt('candy')} 神奇糖果`,'直接升 1 级','稀有道具：训练家 1 星后开放，商场不卖；满级用不了'],[`${gIt('m_xp1')}${gIt('m_xp4')} 经验糖果 S / M / L / XL`,'+100 / +500 / +2000 / +8000 经验','商场、宝箱、探索里有'],['赢战斗','平分经验','出过场的宝可梦一起分；亲密度 +3']])+`<p class="muted">喂食和训练<b>每只宝可梦每天合计 ${BRMAX} 次</b>（0 点重置）。等级上限 100；满级后不能再喂经验或训练，亲密度满了不能再喂亲密度树果。</p>`),
  gBox(gH('性格和努力值'),`<ul class="gul"><li><b>性格</b>：一共 25 种。大多数性格让一项能力 +10%、另一项 -10%（HP 不受影响）；勤奋、坦率、认真、害羞、浮躁没有加成。宝可梦详情里能看到。</li><li><b>努力值</b>：打赢战斗后，出过场的宝可梦在<b>对手最强的那项能力</b>上加努力值：对手 Lv50 以上 +4、Lv25 以上 +2、其他 +1。每项最多 252、总共最多 510，每 4 点让那项能力多一点（Lv100 时每项最多 +63）。详情里能力数值前的 (+数字) 就是努力值加的。</li></ul>`),
  gBox(gH('粘糕和基础点数','传说道具'),`<p>每个粘糕让一项能力的<b>基础点数 +10</b>，每种粘糕最多吃 3 个（+30），6 种都能各吃 3 个；<b>净空粘糕</b>把全部基础点数清空，清掉后可以重新吃。在宝可梦详情的「粘糕」里用。</p><div class="row" style="gap:6px">${Object.keys(MOCHI).map(k=>`<span class="chip">${gIt(k,22)} ${ITEMS[k][0]}</span>`).join(' ')}</div><p class="muted">哪里来：道馆重赛同一位馆主三个难度合计 9 星送 1 个（自己选）、抽道具的传说档、每月任务全部完成的大奖，也可以在「背包 → 制作」用树果做。粘糕不能卖、不能拍卖、不能交换。</p>`),
  gBox(gH('特性'),`<p>每只宝可梦都有特性，在战斗里自动发动（比如猛火：HP 少时火系招式变强；压迫感：对手每次出招多用 1 点 PP；日照、降雨这类特性还会开天气）。有 2 种特性的宝可梦，可以在宝可梦详情里用 ${gIt('abcap',22)} <b>特性胶囊</b>（传说道具，商场 ${priceOf('abcap').toLocaleString()} 金币）随机换特性，有 5% 几率换成<b>隐藏特性</b>。</p>`),
  gBox(gH('进化'),`<div class="row" style="gap:8px;align-items:center">${gSp(4,48)}<span>→</span>${gSp(5,48)}<span class="muted">Lv16</span><span>→</span>${gSp(6,48)}<span class="muted">Lv36</span></div><ul class="gul"><li><b>等级进化</b>：升到那个等级就能在宝可梦详情里点进化。</li><li><b>道具进化</b>：${gSp(25,36)}→${gSp(26,36)} 要${gIt('i83')}雷之石；在背包的「进化道具」分页，先点道具，再选宝可梦。</li><li><b>交换进化</b>：要${gIt('link')}交换连接线。</li><li><b>亲密度进化</b>：亲密度到 100（喂食、训练、赢战斗、亲密度树果）。${gSp(133,36)}</li><li><b>地区形态</b>：阿罗拉的样子等形态在图鉴里同一个条目切换。</li></ul>`),
  gBox(gH('培育中心','孵蛋'),`<p>把<b>同一系的一公一母</b>（或两只同种类的无性别宝可梦）放进培育栏，一段时间后孵出这一系的第一形态（有进化的 Lv5，没有进化的 Lv10），有机会出异色，性格大概率随父母。传说宝可梦不能培育；队伍里、派遣中的不能选，培育时两只都不能做别的事。训练家 Lv${FEAT.nursery} 开放。</p>`+gTable(['稀有度','金币','时间'],[1,2,3].map(r=>[['','普通','稀有','超稀有'][r],NUR_COST[r],nurT(NUR_MIN[r])]))+`<p>培育栏开始有 ${NUR_BASE} 个，最多 ${NUR_MAX} 个，第 3、4 个用金币买（${NUR_BUY.map(x=>x.toLocaleString()).join(' / ')} 金币）。每个培育栏可以升级到 Lv5，孵出异色的几率更高：</p>`+gTable(['培育栏等级','孵出异色','升级费用'],[1,2,3,4,5].map(l=>['Lv'+l,'+'+Math.round(NUR_SHINY[l]*100)+'%',NUR_UP[l].toLocaleString()+' 金币']))),
gBox(gH('酋雷姆合体','黑暗石 / 光明石 / 基因之楔'),`<p>第一次得到<b>捷克罗姆</b>送<b>黑暗石</b>，第一次得到<b>莱希拉姆</b>送<b>光明石</b>，第一次得到<b>酋雷姆</b>送<b>基因之楔</b>。都是专属道具，带上以后自己属性的攻击招式威力 ×1.2（捷克罗姆、莱希拉姆不变身）。黑暗石、光明石是共用的：捷克罗姆 / 莱希拉姆和酋雷姆都能带。</p><ul class="gul"><li>酋雷姆带<b>黑暗石 / 光明石</b>：点「战斗」后可以合体成<b>闇黑酋雷姆 / 焰白酋雷姆</b>，不花回合，一场一次，变了就不能变回。</li><li>酋雷姆带<b>基因之楔</b>：战斗中可以在酋雷姆 / 闇黑酋雷姆 / 焰白酋雷姆之间自由切换，每次切换花一回合（这回合不能出招）。</li><li>合体后冰封世界 → 冰冻伏特 / 极寒冷焰，鬼面 → 交错闪电 / 交错火焰；战斗结束变回原样。</li></ul>`),
gBox(gH('小智版甲贺忍蛙','牵绊变身'),`<p>抽宝可梦抽到<b>超稀有</b>时，有 5% 的几率换成带特性<b>「牵绊变身」</b>的<b>呱呱泡蛙</b>（算超稀有，一定是雄性，宝可梦详情里会标出来；活动卡池只有水 / 恶系的周才会出），进化后一直保留。</p><p>带这个特性的<b>甲贺忍蛙</b>在战斗里<b>用招式打倒对手</b>后，当场变成<b>小智版甲贺忍蛙</b>（攻击 145、特攻 153、速度 132），「飞水手里剑」威力 15 → 20，而且固定连打 3 下。一场只变一次，战斗结束变回原样。打倒的是最后一只（野外对手只有一只）时战斗直接结束，不会变身。带牵绊变身的甲贺忍蛙不能 Mega 进化。</p>`),
gBox(gH('经验培育','培育中心第三页'),`<p>训练家卡片 <b>1 星</b>开放。只有 <b>1 个场地</b>，不能升级，最多放 <b>6 只</b>宝可梦。选 6 / 12 / 18 / 24 小时，<b>培育完成后一次结算经验和亲密度</b>：每只每小时 200 经验 × 属性加成，另外每小时亲密度 +1（不受加成影响，最多 100，满级的宝可梦也会加）。可以提前结束，按已满的小时数结算。</p>`+gTable(['场地里同属性的数量（算自己）','加成'],[[1,'×1'],[2,'×1.2'],[3,'×1.4'],[4,'×1.6'],[5,'×1.8'],[6,'×2（最多）']])+`<p class="muted">双属性的宝可梦取比较多的那个属性。培育中的宝可梦不能做别的事；满 100 级就不再加经验。</p>`),
gBox(gH('性格培育','培育中心第二页'),`<p>把<b>一只宝可梦</b>和<b>一个性格薄荷</b>放进性格栏，时间到了，这只宝可梦的性格变成薄荷的性格。薄荷放进去时就用掉。</p>`+gTable(['宝可梦稀有度','时间'],[1,2,3,4].map(t=>[NAT_TN[t],NAT_H[t]+' 小时']))+`<p>性格栏开始有 ${NAT_BASE} 个，最多 ${NAT_MAX} 个，后面的用金币买（${NAT_BUY.map(x=>x.toLocaleString()).join(' / ')} 金币）。每个性格栏可以升到 Lv5，培育时间依次缩短 5% / 10% / 15% / 20% / 25%（升级费用 ${NAT_UP.slice(1).map(x=>x.toLocaleString()).join(' / ')} 金币）。队伍里、派遣中的宝可梦不能选，培育期间这只也不能做别的事。薄荷从珍宝阁「常驻 · 道具（薄荷）」抽，25 种性格都能抽到。</p>`),
  gBox(gH('其他培育要点'),`<ul class="gul"><li><b>异色</b>：很少见，图鉴里单独记录。</li><li><b>携带道具</b>：超级石、Z 纯晶要让宝可梦携带，战斗时才能用。<b>宝石</b>放在单独的宝石栏，不占携带道具；阿尔宙斯的<b>石板</b>不用携带，收集到的都能用。</li><li><b>重复的宝可梦</b>可以兑换成经验、道具、金币或星尘（队伍和最爱里的不行）。</li><li><b>技能</b>：一只最多 4 个，升级会学新技能，也可以用 TM；有的宝可梦有专属招式。</li></ul>`)].join(''),
 unlock:()=>[
  gBox(gH('训练家等级决定开放什么'),`<p>你现在是训练家 <b>Lv${S.tl||1}</b>。训练家经验来自签到、任务、对战和捕捉，每升 1 级送 100 金币、5 星尘。</p>`+gTable(['功能','开放等级','说明'],[['对战（NPC、玩家）',FEAT.arena,`对战 → 对战。每天 ${ARN_DAY} 次，赢了得经验、金币和段位分`],
   ['紧急任务',FEAT.urg,'每日 → 紧急任务。平息暴走、派宝可梦处理、交补给，每天 5 个'],
   ['道馆',FEAT.gym,'对战 → 道馆。每位馆主还有自己的训练家等级要求'],
   ['农场',FEAT.farm,`牧场 → 农场。默认 ${FARM_BASE} 块地，之后用金币买，最多 ${FARM_MAX} 块；每块地可以升级地力`],
   ['矿洞',FEAT.mine,`牧场 → 矿洞。第 1 支矿工队免费，Lv30 开第 2 支，之后用金币再买 ${MINE_BUY.length} 支；越深越容易挖到化石`],
   ['钓鱼池',FEAT.fish,`牧场 → 钓鱼池。派钓鱼队去钓宝可梦和道具（水系、冰系帮手效率 ×2），每天最多 ${FISH_DAY} 次；钓鱼队 Lv30 开第 2 支，之后用金币再买 ${FISH_BUY.length} 支`],
   ['特别任务',FEAT.sq,'每日 → 特别任务。每周一随机刷新 4 个击败任务和 4 个提交任务'],
   ['交换',FEAT.trade,'商场 → 交换。用道具或宝可梦和别人交换'],
   ['地图探索',FEAT.explore,`牧场 → 地图探索。探索队 Lv12、Lv30 各开一支，之后用金币再买 ${EX_BUY.length} 支`],
   ['四天王',FEAT.e4,'对战 → 四天王。要集齐该地区全部徽章，并达到每位的等级要求'],
   ['培育中心',FEAT.nursery,`培养 → 培育中心。孵出第一形态；默认 ${NUR_BASE} 个培育栏，再用金币买 ${NUR_BUY.length} 个，培育栏升级越高越容易孵出异色`],
   ['拍卖',FEAT.auction,'商场 → 拍卖。出价或一口价买道具，也可以把自己的道具挂上去'],
   ['2v2 双打',DUO_LV,'对战 → 对战，页面里的「2v2 双打」'],
   ['化石复原',FEAT.fossil,`牧场 → 化石复原。把矿洞挖到的化石放进复原机，等 ${FOS_MIN} 分钟复原成古代宝可梦；Lv40 开第 2 台，之后用金币再买 ${FOS_BUY.length} 台`],
   ['传奇训练家',FEAT.legend,'对战 → 传奇训练家。每位有特定条件和等级要求，第一次打赢奖励丰厚']].sort((a,b)=>a[1]-b[1]))),
  gBox(gH('宝可梦的状态和宝可梦中心','培养 → 宝可梦中心'),`<p>打完一场，宝可梦的<b>HP、异常状态（中毒、麻痹、灼伤、睡眠、冰冻）、招式 PP</b> 都会带到下一场，不会自己恢复。到<b>「培养 → 宝可梦中心」</b>免费、马上治好：可以点选队伍或牧场里要治疗的几只，也可以一次全部治好。</p><ul class="gul"><li>倒下的宝可梦不能出战；队伍页、出战确认窗会显示 HP 和状态。</li><li>队伍全部倒下（眼前一片漆黑）：关掉对战后会回到宝可梦中心、全部治好，掉一点金币（队伍最高等级 × 按徽章数 8～120 的倍数）。</li><li>剧毒在对战结束后变回普通中毒；抓到的宝可梦保持被抓时的 HP 和状态，用治愈球抓会回满。</li></ul>`),
  gBox(gH('道馆、四天王的等级要求'),`<p>每位馆主、四天王的训练家等级要求约为他们<b>平均等级的 55%</b>。比如小刚平均 Lv13，要求 Lv7。四天王还要先集齐该地区<b>全部徽章</b>。</p><div class="row" style="gap:6px">${TR.regions.map((r,ri)=>`<span class="chip">${bImg(ri,0,20)} ${r.region_zh} <b>${r.gyms.length}</b> 枚</span>`).join('')}</div>`),
  gBox(gH('战斗道具：通关才开放'),`<p>战斗里用的药品、强化、树果要<b>通关到一定程度</b>才能买、才能获得（没开放的，宝箱和奖励里也不会出）。</p>`+gTable(['条件','开放的道具'],[['赢下同一地区 3 个道馆',['potion','br_oran','m_xatk','m_xdef','br_sitrus']],['赢下同一地区 5 个道馆',['m_super','m_xspd','br_leppa','m_ether','br_liechi','br_ganlon','br_salac']],['集齐同一地区 8 个道馆',['m_revive','m_hyper','br_lum','m_elixir']],['拿下 1 个地区的冠军',['m_max','m_maxrevive']],['拿下 3 个地区的冠军',['m_full']]].map(([c,l])=>[c,l.map(k=>`<span class="chip">${gIt(k,22)} ${ITEMS[k][0]}</span>`).join(' ')]))),
  gBox(gH('变身能力：极巨化、太晶化、Mega、Z 招式'),gTable(['能力','怎么开放','怎么用'],[['Mega 进化',`让宝可梦携带对应的超级石 ${gIt('ms_venusaurite')}，要超级手环`,'战斗里点一次'],['原始回归（盖欧卡、固拉多）',`带上专属道具蓝色 / 红色宝珠 ${gIt('ms_blue-orb')}${gIt('ms_red-orb')}（在宝可梦详情的「专属道具」里带，要超级手环）`,'开启强烈的大雨 / 大日照'],['Z 招式',`携带对应的 Z 纯晶 ${gIt('zc_electrium-z')}，要 Z 手环`,'对应属性的攻击招式变成 Z 招式；变化招式（剑舞、诅咒、挥指……）用通用 Z 纯晶会变成「Z 招式名」，先得到 Z 力量的追加效果（提高能力、复原被降低的能力、HP 回满、下一只上场回满 HP、容易击中要害、叫出的招式变 Z 招式等，照原作；治愈之愿、新月舞没有追加效果）再照常使用'],['极巨化','赢下伽勒尔 3 个道馆',`3 回合，HP ×1.5；有超极巨形态的 ${Object.keys(GMX).length} 种（喷火龙、皮卡丘、卡比兽……）会超极巨化，对应属性的招式变成专属超极巨招式；只有最终形态能用（皮卡丘、喵喵、伊布、铝钢龙例外）；而且要是剑 / 盾里出现的宝可梦，苍响、藏玛然特、无极汰那除外`],['太晶化','赢下帕底亚 3 个道馆','变成太晶属性，该属性技能 ×2']])+`<p class="muted">训练家 Lv50 以后，对战 NPC 和 2v2 对手也会使用特殊形态（Mega、极巨化、太晶化），整场只用一次，在对方第一次出招时发动。</p><p class="muted"><b>Mega 进化、极巨化、太晶化每只宝可梦只能三选一</b>：在宝可梦详情的「战斗设定 → 特殊形态」里选好，战斗里这只就只能用选中的这一种；选 Mega / Z 招式 / 太晶化时，超级石、Z 纯晶、太晶属性放在「战斗设定 → 特殊道具」，下面的「携带道具」可以同时带一般的携带道具（吃剩的东西、讲究围巾等）。</p><p class="muted">四个手环 / 腕带默认各有 1 个，可以反复使用。一场战斗每种能力只能用一次。</p>`),
  gBox(gH('特殊开放'),`<ul class="gul"><li><b>传说世界 Boss</b>：卡片要 1 星。</li><li><b>传奇训练家</b>：各自的特定条件，比如成为对应地区的冠军。</li></ul>`)].join(''),
 type:()=>[
  gBox(gH('属性克制表'),`<p>「组合查询」：自由选一或两种属性，看它的弱点、抵抗、无效。「克制」：左边属性的招式，打右边这些属性效果拔群（伤害 ×2）。「弱点」：左边属性的宝可梦，被右边这些属性的招式打会效果拔群。有两种属性的宝可梦，倍率相乘；完整的 ×½、×0 可以看「完整倍率表」。</p>`+gChart()),
  gBox(gH('伤害是怎么算的'),`<ul class="gul"><li><b>物理 / 特殊</b>：物理招式用攻击打防御，特殊招式用特攻打特防（技能旁边写着）。</li><li><b>本系加成</b>：用和自己属性相同的技能，伤害 ×1.5；太晶化后同属性 ×2。</li><li><b>克制</b>：效果拔群 ×2，效果不好 ×0.5，没有效果 ×0（比如一般系打幽灵系）。</li><li><b>速度</b>：速度快的先出手。</li></ul>`+`<div class="row" style="gap:6px">${[['火','草'],['水','火'],['电','水'],['草','水'],['地面','电']].map(([a,d])=>`<span class="chip">${gTy(a)} → ${gTy(d)} ×2</span>`).join('')}</div>`),
  gBox(gH('天气'),gTable(['天气','谁会开','效果'],[['大雨',[382,186,279],'水 ×1.5，火 ×0.5'],['大晴天',[383,38,324],'火 ×1.5，水 ×0.5'],['沙暴',[248,450,526],'每回合伤害非岩石、地面、钢'],['冰雹',[460],'每回合伤害非冰'],['乱流',[384],'飞行不怕冰、电、岩石'],['强烈的大雨 / 大日照',[10077,10078],'原始回归后开启；火 / 水技能无效；盖不掉']].map(([n,ids,e])=>[n,ids.map(i=>gSp(i,40)).join(''),e]))),
  gBox(gH('招式的追加效果'),`<ul class="gul"><li><b>追加效果</b>：很多招式有机会让对手灼伤、麻痹、中毒、睡着、冰冻、畏缩，或者升降能力（比如贝壳刃有时降低防御、流水旋舞一定提高自己的速度）。能力变化在名字旁边的标签里看得到。</li><li><b>反作用 / 吸取</b>：波动冲这类招式自己也会受伤；活活气泡这类招式会回复造成伤害的一半。</li><li><b>击中要害</b>：伤害 ×1.5。有的招式一定击中要害（如水流连打），水波刀、气旋攻击这类「容易击中要害」的有 1/8 的机会。</li><li><b>换人招式</b>：快速折返打中后，自己回来、换另一只上场。</li><li><b>特性</b>：战斗里会自动发动，见「培育 → 特性」。</li></ul>`),
  gBox(gH('2v2 双打'),`<p>双方各派 2 只上场。单体招式要选打哪一只；<b>范围招式</b>（招式下面写着「打对方两只」或「打全场（含搭档）」）不用选目标，按下去就直接打：「打对方两只」打对方场上两只（岩崩、热风、暴风雪……），「打全场」连自己的搭档也会打到（地震、冲浪、放电……）。同时打到 2 个以上目标时，每个目标的伤害 ×0.75。Z 招式和极巨招式都是单体。招式特效和单打一样，范围招式会在每个目标身上各放一次。</p>`),
  gBox(gH('变化招式和异常状态'),`<p>不直接造成伤害的变化招式，单打和双打的规则一样：</p><ul class="gul"><li><b>能力等级</b>：攻击、防御、特攻、特防、速度，每项 −6 到 +6；命中和闪避也有等级。+1 是 ×1.5，+2 是 ×2，每多一级再加 ×0.5；命中、闪避每级 ±1/3。变化显示在名字旁边的标签里；换人下场后能力变化清掉；「黑雾」把双方所有能力变化都清掉。</li><li><b>回复</b>：按最大 HP 的比例回复（满血时会失败）。「睡觉」回满 HP，但会睡着 2 回合。</li><li><b>守住 / 挺住</b>：先制度 +4，一定先出手。守住挡掉这一回合对手的招式；挺住不挡，但这回合受到致命伤害时会留 1 HP。连着用，第二次起成功率只有 1/3。</li><li><b>天气</b>：变化招式也能开天气，持续 5 回合（效果见上面的「天气」）。</li><li><b>反射壁 / 光墙 / 极光幕</b>：张开的一方，物理 / 特殊 / 两种伤害减半，持续 5 回合，战斗顶部有标签显示剩几回合。</li></ul>`+gTable(['异常状态','效果'],[['睡眠','睡 1–3 回合，睡着时不能行动，醒来自动恢复'],['麻痹','速度减半；每回合有 25% 动不了'],['灼伤','每回合扣最大 HP 的 1/16；物理招式伤害减半'],['中毒','每回合扣最大 HP 的 1/8'],['剧毒','每回合扣的比例越来越大：1/16、2/16、3/16……最多 15/16'],['冰冻','动不了；每回合有 20% 的机会融化'],['混乱','持续 2–5 回合；每回合有 1/3 的机会打到自己'],['寄生种子','每回合扣最大 HP 的 1/8']])+`<p class="muted">一只宝可梦同时只会有一种异常状态（睡眠 / 麻痹 / 灼伤 / 中毒 / 剧毒 / 冰冻），混乱和寄生种子可以另外叠加。异常状态换人也不会消失。<b>不会中的情况</b>：电系不会麻痹、火系不会灼伤、毒系和钢系不会中毒、冰系不会冰冻、草系不会被种寄生种子；有些特性也免疫。双打里异常状态的伤害最多把 HP 扣到 1，不会因此倒下。</p><p>出手顺序：先看招式的先制度，再看速度。守住类 +4，电光一闪、飞水手里剑 +1，神速 +2；报复、巴投这类是负的，会后出手。</p>`),
  gBox(gH('野外刷新'),`<p>「冒险 → 野外」每小时整点刷新一批，每批只有 4–6 个区域有宝可梦；稀有度和等级这样定：</p><ul class="gul"><li><b>稀有度</b>：和抽卡一样，普通 70% · 稀有 22% · 超稀有 8%。</li><li><b>等级</b>：在这个形态的最低等级到最高等级之间随机。最低 = 进化成这一形态的等级（至少 Lv5），最高 = 进化成下一形态的等级 − 1，不再进化的最高 Lv100。比如小火龙 Lv5–15、火恐龙 Lv16–35、喷火龙 Lv36–100。亲密度进化按 Lv20、道具和交换进化按 Lv25 算；传说宝可梦的等级是固定的。</li></ul>`),
  gBox(gH('捕捉'),`<p>在野外打赢后选精灵球去捕捉；不想打的野生宝可梦，点「无视」它就自己走开，从列表里消失；野外页上面的「一键无视」让这一批全部走开（有异色时要再点一次确认，矿洞 / 钓鱼池遇到的不受影响）。捕捉成功的弹窗按「继续」、点外面或按 Esc 都会回到原来的页面。捕获率 = 稀有度的基础捕获率 × 球的倍率。球有 34 种：</p><div class="row" style="gap:4px">${['ball','b_great','b_ultra','b_master','b_dive','b_net','b_quick','b_timer','b_dusk','b_heal','b_luxury','b_beast'].map(k=>gIt(k,30)).join('')}</div>`)].join(''),
 item:()=>[
  gBox(gH('营养饮料'),`<p>HP 增强剂、攻击增强剂、防御增强剂、特攻增强剂、特防增强剂、速度增强剂：各让一项努力值 +10（每项最多 252，合计最多 510）。商场「药品」可以买，背包「药品」里按「使用」→ 选宝可梦。</p>`),
  gBox(gH('PP 上限'),`<p>「ＰＰ提升剂」让 1 个招式的 PP 最大值提高原本的 20%，每个招式最多用 3 次；「ＰＰ极限提升剂」直接提到最高（+60%）。战斗中回复 PP：ＰＰ单项小补剂（1 个招式 +10）、ＰＰ多项小补剂（全部招式各 +10）、ＰＰ单项全补剂（1 个招式回满）、ＰＰ多项全补剂（全部招式回满）。商场「药品」可以买，背包「药品」里按「使用」→ 选宝可梦 → 选招式。增加的 PP 会马上补上；真人对战不受影响。</p>`),
  gBox(gH('道具一览'),gTable(['分类','例子','哪里来 / 怎么用'],[['精灵球',['ball','b_great','b_ultra','b_master','b_quick'],'商场买（大师球等不卖）；打赢野生宝可梦后用'],['药品',['potion','m_super','m_max','m_revive','m_ether'],'只在战斗里用，要通关条件'],['强化',['m_xatk','m_xdef','m_xspd'],'战斗里用，整场有效'],['经验糖果',['m_xp1','m_xp2','m_xp3','m_xp4'],'对一只宝可梦加经验'],['树果',['br_oran','br_sitrus','br_lum','br_cheri','br_starf'],'喂食、战斗、种植；在农场长出来'],['进化道具',['i80','i82','i83','i84','i85'],'背包「进化道具」分页：先点道具再选宝可梦'],['超级石',['ms_venusaurite','ms_charizardite-x','ms_mewtwonite-y'],'让宝可梦携带，战斗里变身（蓝色 / 红色宝珠现在是盖欧卡 / 固拉多的专属道具）'],['Z 纯晶',['zc_firium-z','zc_electrium-z','zc_pikanium-z'],'让宝可梦携带；有属性型和专属型'],['携带道具（超稀有）',['hd_flame','hd_toxic','hd_rstring','hd_life'],'抽道具的超稀有档出；让宝可梦携带（和超级石 / Z 纯晶占同一个位置）：火焰宝珠每回合结束时让自己灼伤，剧毒宝珠让自己中剧毒（配合毅力等特性用），红线在自己着迷时让对手也着迷，生命宝珠让招式威力 ×1.3 但每次打中扣自己 1/10 HP'],['TM（技能机器）',['tm_火','tm_水','tm_电','tm_草','tm_超能力'],'可以反复使用；图的颜色是招式的属性'],['宝石',Object.keys(GEMS).slice(0,5),'放进宝石栏：每场战斗第一次使出那个属性的攻击招式 ×1.3，宝石不会用掉'],['石板',Object.keys(PLATES).slice(0,5),'阿尔宙斯专用：收集到的都能用，不用携带'],['粘糕',Object.keys(MOCHI).slice(0,5),'提高基础点数，每种最多吃 3 个'],['特性胶囊',['abcap'],'随机换特性（有几率出隐藏特性）']].map(([c,ks,d])=>[c,ks.map(k=>gIt(k,30)).join(' '),d]))),
  gBox(gH('树果的作用'),gTable(['类型','树果','效果'],[['喂经验',['br_oran','br_sitrus','br_lum','br_rawst'],'喂给宝可梦加经验'],['亲密度',['br_cheri','br_chesto','br_pecha'],'帮亲密度进化'],['全队经验',['br_figy','br_wiki','br_mago','br_aguav','br_iapapa'],'队伍每只都加'],['战斗用',['br_leppa','br_liechi','br_ganlon','br_salac'],'回 PP、攻击、防御、先出手'],['努力值',['br_pomeg','br_kelpsy','br_qualot','br_hondew','br_grepa','br_tamato'],'给宝可梦用：亲密度 +10，并把 HP / 攻击 / 防御 / 特攻 / 特防 / 速度 其中一项的努力值降低 10 点（刷错了可以洗掉）'],['野外',['br_persim','br_aspear','br_lansat','br_starf'],'引来野生宝可梦、捕捉率 ×1.5、星尘']].map(([c,ks,d])=>[c,ks.map(k=>`<span class="chip">${gIt(k,22)} ${ITEMS[k][0]}</span>`).join(' '),d]))),
  gBox(gH('商场价格','购买 / 出售'),`<p>「商场 → 购买」：左边点商品，右边看说明、持有数量，选数量（1 / 5 / 10 / 最大，或 − / ＋ 自己填），看总价和买完剩多少，按「立即购买」后再确认一次。金币不够时按钮会写还差多少；灰色的是已买过的特惠、未解锁或非卖品。手机上点商品会从底部弹出详情。<br>「商场 → 出售」：左边点道具，右边选数量「立即出售」，或「加入清单」一次卖掉好几种。<b>收购价是商场价的一半</b>。宝石、石板、粘糕和手环 / 腕带不能卖。</p>`+gTable(['道具','商场价','出售价'],[['potion','m_super','m_full'],['br_oran','br_sitrus'],['i83','link'],['ball','b_great','b_ultra'],['zc_firium-z','zc_pikanium-z'],['ms_venusaurite','abcap']].flat().filter(k=>ITEMS[k]).map(k=>[`<span class="chip">${gIt(k,22)} ${ITEMS[k][0]}</span>`,priceOf(k).toLocaleString(),sellPrice(k)?sellPrice(k).toLocaleString():'不能卖']))+`<p class="muted">药品、树果、进化道具、TM 都是原价的 10 倍；普通精灵球 1500，其他球按比例加价；属性 Z 纯晶 15000、专属 Z 纯晶 25000；传说道具 25000，特性胶囊 30000。TM 价格 = 3000 + 威力 × 50（变化招式 5000），买一次可以反复用。</p>`),
  gBox(gH('传说道具'),`<p>超级石、宝珠、大师球等特殊的球、神奇糖果、经验糖果 XL、特性胶囊、宝石、石板、粘糕都是<b>传说道具</b>，宝箱和抽道具里是最稀有的一档。</p><ul class="gul"><li><b>特性胶囊、宝石、石板、粘糕</b>：不能拍卖、不能交换。</li><li><b>宝石、石板、粘糕</b>：不能卖给商场。</li></ul>`),
  gBox(gH('制作','背包 → 制作'),`<p>用背包里的材料合成道具，材料够了就能做，填好数量再按「制作」。现在的配方：</p>`+gTable(['做出','材料'],RECIPES.map(r=>[`<span class="chip">${gIt(r.out,22)} ${ITEMS[r.out][0]}</span>`,Object.entries(r.mat).map(([k,n])=>`<span class="chip">${gIt(k,20)} ${ITEMS[k][0]} ×${n}</span>`).join(' ')]))),
  gBox(gH('哪里能得到'),`<ul class="gul"><li><b>商场 → 购买</b>：药品、树果、球、进化道具、属性 Z 纯晶、TM，还有<b>每日特惠</b>。</li><li><b>超级石</b>（商场不直接卖）：「对战 → 超级进化挑战」第一次打赢送那只的石头；传说宝可梦的在珍宝阁第一次抽到时送；宝箱、任务和研究的稀有道具、矿洞第 100 层起、探索、抽道具的传说保底也有机会，每日特惠和拍卖偶尔出现。</li><li><b>专属 Z 纯晶</b>（商场不直接卖）：抽道具的超稀有档、超稀有自选券、宝箱、稀有道具奖励、矿洞第 100 层起、探索；每日特惠和拍卖偶尔出现。属性 Z 纯晶也能从「霸主宝可梦挑战」拿。</li><li><b>珍宝阁</b>：抽宝可梦（常驻、每 3 天轮换的两个活动卡池——活动卡池里是那只两种属性的宝可梦）、宝箱、抽道具（单抽 2000 金币，十连 18000 金币；每累计 300 抽送自选道具券）；常驻的<b>宝石卡池</b>和<b>薄荷卡池</b>（种类随机，单抽 2000 金币，十连 18000 金币）；阿尔宙斯活动周还有<b>石板卡池</b>。</li><li><b>制作</b>：在「背包 → 制作」用树果做粘糕。</li><li><b>任务</b>：每周、每月任务全部完成有大奖（每月的送 1 个粘糕）；特别任务能拿稀有道具；道馆重赛拿星送粘糕。</li><li><b>探索、矿洞、钓鱼池、农场</b>：各有奖励。</li><li><b>拍卖、交换</b>：和别的训练家买卖、交换（不能拍卖 / 交换的传说道具除外）。</li><li>还没通关开放的战斗道具，哪里都拿不到。</li></ul>`)].join(''),
 adv:()=>[
  gBox(gH('矿洞'),`<p>挖掘（1 小时挖 5 层，不用体力；打开「自动挖掘」后挖完自动领取、再开始下一轮）或派矿工。<b>${MINE_TY.map(gTy).join(' ')}</b> 系的宝可梦最会挖，奖励 ×2。第 100 层起有机会挖到超级石和 Z 纯晶：100–109 层 2%，每深 10 层再 +2%（两种各占一半）。</p><div class="row" style="gap:4px">${[74,95,111,66,208].map(id=>gSp(id,48)).join('')}</div>`),
  gBox(gH('化石复原'),`<p>在矿洞里挖掘（自己挖或派矿工），有机会挖到古代宝可梦的化石：矿洞越深越容易挖到，第 20 层起会挖到更稀有的化石。到「化石复原」页，把化石放进复原机，花 ${FOS_COST} 金币、等 ${FOS_MIN} 分钟，复原出对应的宝可梦（Lv10 起，有机会是异色）。也可以在页面下面的“化石商店”用金币直接买化石（普通 ${FOS_PRICE[2]}、稀有 ${FOS_PRICE[3]}，每天最多 ${FOS_BUY_DAY} 块）。训练家 Lv20 开放；有“一键复原”和“一键领取”。</p>`),
  gBox(gH('钓鱼池'),`<p>和矿洞一样的玩法：钓鱼（1 小时钓 5 层，不用体力；打开「自动钓鱼」后钓完自动领取、再开始下一轮）或派 1–3 只宝可梦去钓，${FISH_MIN} 分钟后领取；<b>水系 / 冰系</b>的宝可梦奖励 ×2。钓点每钓 30 次深一层（最深 ${FISH_DEEP} 层），越深越容易钓到水之石、冰之石、龙之鳞片、美丽鳞片这类进化道具，还有机会钓上野生的水系 / 冰系宝可梦，会出现在页面下面的“遇到的宝可梦”框里（矿洞里遇到的也在同一个框，两页是同一份），不会算进「野外」。有“一键领取”和“自动领取并重新派遣”。</p>`),
  gBox(gH('地图探索'),`<p>派 1–3 只宝可梦去探索（每天最多 ${EX_DAY()} 次，派矿工、钓鱼队也是每天各 ${EX_DAY()} 次），时间到了领奖励：金币、星尘、道具、经验（探索的宝可梦和队伍里的宝可梦每只各得一份），有机会引来野生宝可梦。平均等级越高、属性越对路，星级越高（最多 3 星，奖励 ×2）。可以点“推荐宝可梦”或“自动派遣”。传说宝可梦不会被派出去（矿工队、钓鱼队、紧急任务也一样）。</p>`+gTable(['地图','开放','时间','擅长'],EXA.map(A=>[A.n,'Lv'+A.lv,A.min+' 分钟',A.ty.length?A.ty.map(gTy).join(' '):'全部属性']))),
  gBox(gH('农场'),`<p>种树果、浇水（少等 25%）、收获 2–4 个。默认 3 块地，到 10 块为止，后面的地和地力升级都用金币。地力可以升到 Lv5（成熟快 8%、每次多收 1 个）。种植不用体力，树果按小时成熟；可以选一只草系 / 虫系的帮手，每次多收 1 个。打开<b>自动种植</b>后，成熟的树果会自动收获、空地自动种上选好的树果，离开农场页面也会继续。</p>`+gTable(['树果','成熟时间'],Object.keys(BERRY_H).sort((a,b)=>BERRY_H[a]-BERRY_H[b]).map(k=>[`<span class="chip">${gIt(k,22)} ${ITEMS[k][0]}</span>`,BERRY_H[k]+' 小时']))+`<p class="muted">地力每升 1 级成熟快 8%，浇水再少等 25%。</p>`)].join(''),
 quest:()=>[
  gBox(gH('签到'),gTable(['第几天',...[1,2,3,4,5,6,7].map(String)],[['奖励',...CHECK_R.map((r0,i)=>chkR(i)).map(r=>rtext(r).replace(/，/g,'<br>')+(r.chest?'<br>宝箱':''))]])+`<p class="muted">断签从第 1 天重新算。连续第 14 天再送超稀有宝箱，第 30 天送传说宝箱，之后每 30 天循环。表里是你现在等级的奖励：每升 1 级多 10%（现在 ×${chkMul().toFixed(1)}）。</p>`),
  gBox(gH('每天的星尘'),`<ul class="gul"><li><b>签到</b>和<b>每日任务</b>每一项都有星尘。</li><li><b>野外</b>：打赢 +1，捕捉成功 +${catchStar()}（现在的训练家等级；Lv1 是 2，每 10 级 +1，Lv100 是 12），每天最多 ${STARCAP.w}（今天 ${starDay().w} / ${STARCAP.w}）。</li><li><b>重复挑战</b>：打赢过的道馆、道馆重赛、四天王重赛、传奇训练家、霸主、讨伐战，再打赢也有星尘，合计每天最多 ${STARCAP.r}（今天 ${starDay().r} / ${STARCAP.r}），拿满后只给金币。</li></ul>`),
  gBox(gH('每日任务'),`<p>每天 6 条：前 3 条是<b>保底</b>的简单任务（喂食、赢战斗、捕捉），后 3 条是随训练家等级变难的<b>进阶</b>任务，次数和奖励都会增加。SGT 0 点刷新。</p>`),
  gBox(gH('每周任务、每月任务'),`<p>在「每日 → 签到 / 任务」里，和每日任务共用同一套统计（赢战斗、捕捉、喂食、完成每日任务、签到、抽卡、挖矿、打世界 Boss 等）。<b>每周一 0 点</b>、<b>每月 1 号 0 点</b>刷新，奖励随训练家等级提高。每条完成后单独领奖励；全部完成再领一份大奖：</p>`+gTable(['','全部完成大奖'],[['每周',rtext(PBONUS.w())],['每月',rtext({coins:20000,stars:300,items:{m_xp4:2}})+'，再随机送 1 个粘糕']])+`<p class="muted">每月任务里有一条是「每周任务全部完成 3 次」。</p>`),
  gBox(gH('委托任务'),`<p>在<b>每日 → 委托任务</b>里。${LIVE()?'今天每有一条新的 TO（Status 是 Ongoing Task 或 Ongoing Email）就随机来一条委托，一天最多 6 条。SGT 0 点清空。':'每天 SGT 0、4、8、12、16、20 点各来一条委托（任务和邮件交替），一天最多 6 条，0 点清空；难度不超过训练家等级，生成后不能改。做完去领奖励。'}</p>`),
  gBox(gH('紧急任务'),`<p>「每日 → 紧急任务」：每天 ${URG_DAY} 个和宝可梦有关的紧急状况，明天 0 点全部刷新。有四种：<b>平息暴走</b>（打赢暴走的宝可梦，赢了还能试着捕捉）、<b>派遣处理</b>（派 1–3 只、至少 1 只是指定属性的宝可梦，时间到了领奖励，派出去的宝可梦各得经验）、<b>紧急补给</b>（交出指定数量的道具）、<b>寻找帮手</b>（借一只指定属性、等级够的宝可梦去帮忙，马上完成，宝可梦会回来，还会得到经验和一点亲密度）。奖励跟着训练家等级变多，${URG_DAY} 个全部完成再送全勤奖励。训练家 Lv${FEAT.urg} 开放。</p>`),
  gBox(gH('特别任务'),`<p>击败指定的宝可梦，得到它的<b>第一形态</b>（击败喷火龙得小火龙）；提交物品拿稀有道具。<b>里程碑</b>单独放在「每日 → 里程碑」，有 ${SQ.filter(sqMile).length} 个，按进度一个个达成：训练家等级、图鉴数量、徽章、冠军、传奇训练家、异色、累计捕捉 / 对战 / 喂食、矿洞深度、钓点水深、化石复原、宝可梦数量，每个只能领一次，领完收进“已完成”，有“一键领取”。每<b>星期一随机</b>抽 4 个击败任务和 4 个提交任务，下周换一批；里程碑只能领一次。</p><div class="row" style="gap:4px">${[6,9,3,149,376].map(id=>gSp(id,44)).join('')}</div>`),
  gBox(gH('日记'),`「每日 → 日记」：按时间记下奖励、对战、探索、拍卖、交易、段位、抽宝可梦、获得宝可梦、进化和花费，只保留最近 500 条，时间是 SGT。顶上显示今天的对战（胜几场）、探索、抽宝可梦、新宝可梦的次数，可以按类型筛选。想回头看「那只宝可梦是什么时候得到的」「钱花到哪去了」，来这里翻。`),

  ].join(''),
 rank:()=>[
  gBox(gH('对战和段位'),`<p>「对战 → 对战」打 NPC、2v2 双打（训练家 Lv${DUO_LV}）。每种每天最多 ${ARN_DAY} 次，0 点重置；手动刷新对手第一次免费，之后每次 ${REF_COST} 金币。</p>`+gTable(['结果','段位分'],[['赢 NPC','+3 到 +8（对手越强越多）']])+gTable(['段位','需要的段位分'],RANKS.map(([n,v])=>[n,v]))+`<p class="muted">「排行榜」可以按段位、图鉴、异色排名，点一位训练家能看他的卡片。</p>`),
  gBox(gH('道馆、四天王、传奇训练家'),`<ul class="gul"><li><b>道馆</b>：每个地区有自己的一组馆主，第一次打赢得徽章、TM、金币和星尘，之后给少量金币和星尘。集齐一个地区的徽章去挑战<b>四天王</b>，打赢冠军就成为那个地区的冠军。</li><li><b>道馆重赛</b>：集齐一个地区的徽章后，在「道馆」标题旁边点「重赛」，每位馆主都有普通（Lv60）、困难（Lv80）、地狱（Lv100）三个难度，先连战馆员再打馆主；通关前一个难度才开放下一个。</li><li><b>传奇训练家重赛</b>：打赢过的传奇训练家，在「传奇训练家」标题旁边点「重赛」。三个难度全员 Lv100：普通 努力值每项 25% + 粘糕 +10，困难 50% + 粘糕 +20，地狱 100% + 粘糕 +30，每只都带宝石；通关前一个难度才开放下一个。</li><li><b>四天王重赛</b>：成为该地区冠军后，在「四天王」标题旁边点「重赛」，普通 / 困难 / 地狱，连续打四天王和冠军。</li><li>重赛中间 HP 不回复；对手每位都带 6 只，王牌会 Mega / 太晶 / 极巨化（地狱难度的王牌一出场就变身），还会用回复道具；每场开场有天气。</li><li><b>星级评价</b>（每场最多 3 星）：① 打完还剩 3 只以上没倒下 ② 最后一击用效果拔群的招式 ③ 队伍里有 3 只以上克制对手属性的宝可梦。同一位馆主三个难度合计 9 星送 1 个粘糕。</li><li><b>传奇训练家</b>：游戏里最强的几位，队伍固定、等级很高，每位有特定条件。</li></ul>`),
    gBox(gH('超级进化挑战'),`<p>「对战 → 超级进化挑战」：每一种超级进化（含原始回归）一关，对手是游戏或动画里用那只 Mega 的训练家，只带那一只，开场就超级进化。关卡按训练家所在的地区分，成为那个地区的冠军后开放；全部 Lv75。传说宝可梦不算在这里，它们的超级石（原始回归是宝珠）在珍宝阁第一次抽到时直接送。第一次打赢送那只宝可梦的超级石；全部打赢可以到「每日 → 里程碑」领取大奖励，还有称号「超级进化大师」。</p>`),
    gBox(gH('传说宝可梦挑战'),`<p>「冒险 → 传说宝可梦挑战」：每个地区的传说宝可梦都能挑战，每个地区还有一只大 Boss，要先打赢这个地区其他全部传说宝可梦才能挑战（关都盔甲超梦、城都凤王、丰缘烈空坐、神奥阿尔宙斯、合众酋雷姆、卡洛斯基格尔德、阿罗拉奈克洛兹玛、伽勒尔无极汰那、帕底亚太乐巴戈斯）。每只都有自己的变身（Mega / 原始回归 / 极巨化 / 太晶化），开场就变。有分类的传说宝可梦（传说的鸟、凤王卫队……）还能<b>组合挑战</b>：组合里每一只都单独打赢过才开放，一只接一只连战。<b>只拿奖励、不能捕获</b>；成为该地区冠军后开放。第一次打赢奖励丰厚，<b>奖励只能领一次</b>（之后再打赢没有奖励）。地狱难度第一次通关另送随机能力粘糕 ×1、对应属性的宝石 ×1，梦魇各 ×2；组合挑战按组合里的宝可梦数量乘上去。难度越高越难陷入异常状态：普通 20%、困难 40%、地狱 60%、梦魇 80% 的机率抵挡（麻痹、睡眠、中毒、灼伤、冰冻、混乱）。地狱的对手每两回合、梦魇的对手从第 2 回合起每回合，会在双方都出完招的回合结束时自动强化一次（冥想、健美、龙之舞……不占回合）。传说宝可梦的招式也有 PP，每个招式都是最大上限（原本的 1.6 倍）；某个招式用完就不会再用，全部用完只能「挣扎」。大 Boss 不受封印类招式影响（挑衅、再来一次、定身法、无理取闹、回复封锁、查封、封印、地狱突刺的封声）。称号：打赢 10 只「传说的见证者」、打赢任一地区大 Boss「地区守护神」、全部打赢（含组合）「传说征服者」、地狱全部通关「地狱行者」、梦魇全部通关「梦魇终结者」。</p>`),
    gBox(gH('霸主宝可梦挑战'),`<p>「冒险 → 霸主宝可梦挑战」：阿罗拉的 12 只霸主宝可梦，成为阿罗拉冠军后开放。双打，霸主开场带霸主气场（能力提升）、呼叫同伴，第一招就用 Z 招式。第一次打赢送对应属性的 Z 纯晶，之后每天第一次打赢有金币。<b>只拿奖励、不能捕获</b>。称号：打赢 6 只「试炼挑战者」、12 只全部打赢「岛之霸者」。</p>`),     gBox(gH('讨伐战'),`<p>「对战 → 讨伐战」：各地区的邪恶组织（火箭队、火箭队三人组（双打）、熔岩队、海洋队、银河队、等离子队、闪焰队、骷髅队、以太基金会、呐喊队、马洲集团、天星队）。拿到该地区 4 个徽章开放，手下 → 干部 → 首领连战，中间 HP 不回复；首领会用那个时代的特殊能力。第一次讨伐成功奖励丰厚，之后每天第一次讨伐成功有金币。同一个组织每讨伐成功一次，下次对手等级 +10（最高 Lv100）。称号：讨伐任一组织「正义使者」、全部组织「邪恶克星」、全部组织都讨伐 3 次以上「终极制裁者」。</p>`),     gBox(gH('世界 Boss'),`<ul class="gul">${LIVE()?`<li>监控有<b>告警</b>：出一只超稀有的 Boss；有 <b>P0 工单</b>：出一只传说 Boss（要卡片 1 星），<b>P0 Boss 全服每天只会刷新一只</b>（0 点重置）：当天第一条 P0 工单变成 Boss，所有训练家看到的是同一只，当天后面再有 P0 工单也不会再出。每只 Boss 存在 1 小时，告警提前恢复了也不会走；同一个告警只出一只，要等它恢复后再次告警才会再出。</li>`:'<li>每小时整点刷新一只<b>超稀有以上</b>的 Boss（超稀有、传说都有可能）；传说 Boss 要卡片 1 星。停留到下一个整点，没打完就换新的。</li>'}<li>Boss 的 HP 很高（告警 Boss ×5、传说 Boss ×8），攻击、防御、特攻、特防、速度也强化（告警 ×${BOSS_STAT}、传说 ×${P0_STAT}，组队每多 1 位队友再 +10%），还可能带 Mega、极巨化或太晶化的形态上场。可以个人挑战，也可以带最多 2 位队友组队。</li><li>Boss 不受<b>灭亡之歌、一击必杀（地裂、绝对零度、断头钳、角钻）、同命、愤怒门牙、自然之怒、蛮干</b>影响，个人和组队都一样。</li><li>打败后有 <b>10 次</b>捕捉机会，每次都用掉 1 次；打败的 Boss 会留在「已击败 · 等你捕捉」里，直到捉到或机会用完，没参与的人领全员奖励后也一样。</li></ul><div class="row" style="gap:4px">${[150,384,10169,10170,10171].map(id=>gSp(id,48)).join('')}</div>`),
  ].join('')};
/* ===== 游玩指南改版（Kris 2026-12-26）：顶部搜索 + 常用入口；左边分类导航（右边内容）；长内容做成可折叠的卡片（全部展开 / 收起）；
   新手入门加「今日必做」「新手成长路线」「页面入口」；等级开放加目前进度；战斗加「属性克制查询」；道具加「道具百科」（分类 + 搜索）；
   内文提到的页面 / 道具可以点（关联跳转）；新增「更新记录」，最近 7 天改过、还没看过的分类标 NEW ===== */
const GNEWS=[
  ['2026-12-31',null,'修好：我的宝可梦的「显示 60 / 91 只」有时会消失；手机上按爱心、排序时页面会移动'],
  ['2026-12-31',null,'修好：连续遇到同一种宝可梦时，对手有血条但没有图'],
  ['2026-12-31',null,'宝箱里的金币和星尘跟着训练家等级增加更多：每升 1 级从 +1% 改成 +10%，和签到一样；宝箱页也会写现在等级真正拿到的数量'],
  ['2026-12-31',null,'修好：「再显示 60 只」按到最后一批时，页面会跳回最上面；没按到最后时会跳过刚显示的那些'],
  ['2026-12-31',null,'紧急任务的星尘加倍，5 个全部完成的额外奖励也从 30 加到 60 星尘；今天还没完成的任务也算'],
  ['2026-12-30',null,'极巨化改成只有最终形态的宝可梦能用，对手也一样；皮卡丘、喵喵、伊布、铝钢龙有专属的超极巨样子，照旧能用'],
  ['2026-12-29',null,'签到页的「一键领取全部」改成绿色，和其他按钮统一'],
  ['2026-12-29',null,'修好：离线版回到首页时打不开画面'],
  ['2026-12-29',null,'修好：对战、开发者工具、技能特效等页面更新时，顶上那排分页卡片掉到页面下面'],
  ['2026-12-29','raise','箱子上限可以用金币扩充：「我的宝可梦」标题旁按「＋500 空位」，第 1 次 20,000 金币，之后每次多 20,000，最多到 7,000 只'],
  ['2026-12-29','adv','普通和异色分开算：第一次捕捉到异色会写「首次异色收服」；珍宝阁的「回收重复宝可梦」只看有没有普通的那只'],
  ['2026-12-29','raise','回收中心「只保留最终」普通和异色分开算：没有异色的最终形态时，异色的第一、第二形态会留着'],
  ['2026-12-29',null,'超级进化挑战的标题改成和对战 NPC、2v2 双打一样'],
  ['2026-12-29','raise','派遣（地图探索、矿工队、钓鱼队、紧急任务的派遣处理）自动过滤掉传说宝可梦；矿洞、钓鱼、农场的帮手不受影响'],
  ['2026-12-29',null,'超级进化、传说宝可梦、霸主宝可梦挑战的通关进度移到「每日 → 里程碑 → 战斗挑战」，全部击败可以在那里领奖励（传说每个地区、全部地区、霸主都是新加的奖励）'],
  ['2026-12-29','adv','超级进化挑战「全部通关奖励」的星尘 300 → 2,000'],
  ['2026-12-29','raise','性格培育、经验培育的说明改短，详细规则在「指南」'],
  ['2026-12-29',null,'「一键领取全部」移到每日签到那一排的最右边'],
  ['2026-12-29','adv','紧急事件的「紧急战斗」显示对手的属性，其他任务的属性标签也加上标志'],
  ['2026-12-29','raise','「我的宝可梦」选了稀有度后，按钮直接显示选的那个（例如「普通」），按钮大小固定不变'],
  ['2026-12-29','adv','首次奖励的星尘全部变 2 倍：道馆、道馆重赛、四天王和冠军（第一次当上冠军前）、四天王重赛、传奇训练家、传说宝可梦挑战、霸主、讨伐战'],
  ['2026-12-29','adv','世界 Boss 的打败奖励：金币和星尘变 2 倍（组队、分享领取的也一样）'],
  ['2026-12-28','adv','野外捕捉得到的星尘跟着训练家等级增加：2 起，每 10 级 +1，Lv100 是 12；野外每天的上限也跟着提高（20 → 最多 120）'],
  ['2026-12-28',null,'修好：看过「开发者」再去「指南」「背包」「商场」，回来时两页内容混在一起'],
  ['2026-12-28',null,'星尘奖励变多：签到每天都有；每日、每周、每月任务加多；野外打赢 +1、捕捉 +2（每天最多 20）；重复挑战道馆、重赛、四天王重赛、传奇训练家、霸主、讨伐战也给（合计每天最多 30）'],
  ['2026-12-28','adv','焰白酋雷姆的背面图（普通、异色）换成完整的，右边的爪子不会再被切掉'],
  ['2026-12-28',null,'「传说」= 神兽 + 幻兽：标签、筛选、图鉴、抽卡结果、世界 Boss 等全部统一写「传说」（珍宝阁「活动 · 神兽」「活动 · 幻兽」是两个不同的卡池，名字不变）'],
  ['2026-12-28','raise','宝可梦详情「战斗配置 / 形态」多了「重置」：特殊形态、特殊道具、携带道具、宝石、专属道具 / 石板一次取下，道具放回背包'],
  ['2026-12-28',null,'属性选单（商场 TM、背包 TM、图鉴、选宝可梦等）统一改成带属性标志的弹窗'],
  ['2026-12-28','raise','培育的树果喂食：数量自己占一行，不再压到「经验 +18」；农场的空地 / 未开放不再重复写两次，手机上树果名字也不会压到右上角的标签'],
  ['2026-12-28','adv','珍宝阁抽宝可梦的卡池多了「回收重复宝可梦」开关（默认关）：打开后，抽到「我的宝可梦」里已经有的种类，直接换成星尘；传说宝可梦、异色不回收。原本「种类、性别、性格都一样会自动换星尘」的规则取消，改由这个开关决定'],
  ['2026-12-28','raise','我的宝可梦：「派遣中」标签移到卡片左上角，和「队伍」一样；队伍页的「队伍属性分析」改成弹窗；属性筛选按钮只显示选了几个（例如「属性 3」），不再把选的属性全部列出来'],
  ['2026-12-28','item','商场不再直接卖超级石和专属 Z 纯晶（属性 Z 纯晶照常卖）：超级石从超级进化挑战、珍宝阁首次抽到神兽 / 幻兽、宝箱、矿洞、探索等拿，专属 Z 纯晶从抽道具、超稀有自选券、宝箱等拿；每日特惠和拍卖偶尔还会出现。已经有的不受影响'],
  ['2026-12-28','raise','重复宝可梦回收中心：「每种保留」下面多了「形态」选单：只保留最终（默认）/ 各形态都保留；选「只保留最终」时还能进化的（第一、第二形态）全部回收，最终形态照「每种保留」留着；队伍、最爱、派遣 / 培育中、带道具的照样不会被换掉。回收中心改选项时不再整个弹窗重画'],
  ['2026-12-28','adv','野外对战升级的数值面板，等「升到 LvN」那句出来、经验条滑满、LEVEL UP! 特效放完才弹出（以前一打赢就先跳出来）；特性标签和能力提升箭头等变身特效放完才出现'],
  ['2026-12-28',null,'厄诡椪戴面具太晶化：只放一次变身特效（面影辉映），不再先放一般的太晶特效、弹「太晶化了！」；在招式画面按太晶后，招式画面照样留着，变身特效放完接着放「特性 面影辉映」和能力提升的箭头；信息栏的「攻击▲1」等箭头出来才显示'],
  ['2026-12-28',null,'捕捉成功后，对战画面右下角不再显示「关闭」，用弹窗的「继续」（或点外面 / Esc）离开；宝可梦中心拿掉最下面重复的「已选 · 治疗选中的 · 全部治疗」那一排'],
  ['2026-12-28','adv','活动·神兽：三圣鸟卡池的保底只出关都的急冻鸟 / 闪电鸟 / 火焰鸟，不会再变成伽勒尔的样子；伽勒尔三圣鸟（格斗 / 超能力 / 恶 + 飞行）另外一期，排在伽勒尔地区的神兽里'],
  ['2026-12-28','adv','活动卡池不再出现只有带专属道具或在战斗中才会变的形态（洛托姆的家电形态、小陨星的核心、坚盾剑怪刀剑形态、达摩模式、弱丁鱼鱼群、飘浮泡泡天气样子、古月鸟等）；地区的样子（阿罗拉、伽勒尔等）照常会出。以前抽到的会变回原本的样子；本地真人对战的选宝可梦列表也拿掉了这些形态'],
  ['2026-12-28',null,'对战里变身后的图不再跑位：原始固拉多 / 盖欧卡、Mega、阿尔宙斯换石板等变身后的图，四周多余的透明边都会裁掉，大小和位置跟变身前对得上（之前对战里的图都没裁边，有 89 种形态会变大、偏位）'],
  ['2026-12-28',null,'我的宝可梦：稀有度筛选的五个按钮排成一行'],
  ['2026-12-27',null,'我的宝可梦：稀有度筛选的「传说」= 神兽 + 幻兽（原本是 0），不再另外分神兽 / 幻兽；上方分页卡片的「N 项待处理」变了（例如紧急任务交出道具后）只改那一格，不再整排重画；属性筛选的框放大一点，「超能力」不会再折成两行'],
  ['2026-12-27',null,'拿掉「战力」：我的宝可梦卡片、排序（按战力）、队伍页、主页队伍卡都不再显示战力（对战配对在后台照算，不影响）'],
  ['2026-12-27',null,'阿尔宙斯换石板不再跑位：各石板样子的图四周多余留白裁掉，和一般样子一样大，对战中换石板时位置、大小都不变'],
  ['2026-12-27',null,'宝可梦中心：点「队伍 / 牧场」不会再重复多出一排分页按钮'],
  ['2026-12-27','item','专属道具（含阿尔宙斯的 18 块石板，都列在背包「专属道具」里）每种最多 1 个，带上不消耗，同种的可以同时给好几只宝可梦带；多出来的会自动收成 1 个；文字改成「携带 / 取下」，拿掉「点一下设为开场」'],
  ['2026-12-27','item','宝箱：金币和星尘跟着训练家等级变多（每升 1 级 +1%，Lv100 ×2），开箱说明里写着现在的倍数；左边宝箱列表拿掉下面的小字；珍宝阁的图标换成大师球'],
  ['2026-12-27','adv','野外加「一键无视」：这一批全部走开，有异色时先提醒、再点一次才无视（矿洞 / 钓鱼池遇到的不受影响）；捕捉成功弹窗拿掉右上角「关闭」，点外面或按 Esc 等于「继续」，不会再卡在对战画面（世界 Boss 的捕捉弹窗也一样）'],
  ['2026-12-27','start','指南「新手成长路线」左边圆圈里的 ✓ 和数字置中了（原本靠左、看起来压到文字）；「今日必做」「页面入口」的图标也一起置中'],
  ['2026-12-27',null,'农场：选要种的树果改成弹窗（图、数量、生长时间一目了然），选好只改有变化的地方，不整页重画；孵蛋结果和重复宝可梦回收中心里，地区样子（阿罗拉、伽勒尔等）的精灵图也会裁掉多余留白，大小和其他宝可梦一致'],
  ['2026-12-27',null,'页面不再整页重画：筛选、排序、切换分页、最爱、自动开关、背包分类、指南章节、商场分页、对战页分页等按钮，现在只改有变化的部分，没变的标题、按钮、图片、格子都留着（不闪、不跳、滚动位置和输入框焦点也留着）；指南同一章节里你展开 / 收起的卡片会维持原样；珍宝阁切换卡池时标题框高度固定，下面的分页按钮不再上下跳'],
  ['2026-12-27','item','商场：TM 的招式说明直接显示在右边详情里，不用再点开；购买、出售、加入清单、改清单数量后只更新变动的那几处，页面不再整个重画'],
  ['2026-12-27','item','商场改版：左边是商品列表（图、名称、稀有度、单价、持有），右边是商品详情和购买区（大图、说明、数量 1 / 5 / 10 / 最大、总价、买完剩多少），每次购买都会弹确认窗；金币不够会显示还差多少，已买完 / 未解锁 / 非卖品是灰色；每日特惠显示限购和刷新倒计时。手机上点商品从底部弹出详情。出售也改成左边选道具、右边详情和出售清单'],
 ['2026-12-27','raise','宝可梦中心的卡片：属性移到状态标签旁边，名字不会再被截成「急…」'],
 ['2026-12-27','adv','世界 Boss（包括组队）不受灭亡之歌、一击必杀（地裂、绝对零度、断头钳、角钻）、同命、愤怒门牙、自然之怒、蛮干影响'],
 ['2026-12-27',null,'指南的 NEW 看过就不再显示，之后有新的更新才会再出现'],
 ['2026-12-27','rank','排行榜移除「本周紧急任务」，现在按段位、图鉴、异色排名'],
 ['2026-12-27','adv','对方变身（Mega、极巨化、太晶化）后的数值弹窗，有人开始攻击时就自动关掉，不会挡住攻击画面'],
 ['2026-12-26','raise','「学会了新技能」不再弹窗，改成下方提示'],
 ['2026-12-26','adv','世界 Boss 移到「冒险」'],
 ['2026-12-26','raise','背包的增强剂可以一次用多个（选数量）'],
 ['2026-12-26','start','训练家卡片的伙伴改成自己选（「换伙伴」，从所有宝可梦里选），不再自动用队伍最后一只'],
 ['2026-12-26','start','点页面里的按钮（筛选、展开、购买、出价、无视……）后，页面不会再跳，点的按钮留在原来的位置；图片稍后载入也不会把它推走'],
 ['2026-12-26','raise','选宝可梦（例如加入队伍）时，点一只只会切换它的选中状态，整个列表不会再重画闪一下；手机上左右滑的分页卡片 / 分段按钮，点了东西后也不会弹回最左边'],
 ['2026-12-26','quest','委托任务改成和紧急任务一样的卡片：彩色边、类型标签、说明、进度 / 来源 / 奖励、右边按钮；上面加「一键领取」'],
 ['2026-12-26','raise','培育里用粘糕、增强剂、树果后，弹窗不会再跳回顶部；后面的「我的宝可梦」页面也不会跟着移动'],
 ['2026-12-26','start','上面的大类顺序重新排：主页、宝可梦、每日、培养、冒险、对战、牧场、排行榜、珍宝阁、背包、商场、指南'],
 ['2026-12-26','adv','打赢训练家时，要等经验条和升级特效播完，才收回宝可梦、训练家出来'],
 ['2026-12-26','start','牧场上面的矿洞 / 钓鱼池卡片：遇到野生宝可梦没处理时又会亮红点'],
 ['2026-12-26','adv','讨伐战进入对战的转场，中间的精灵球换成该组织的标志'],
 ['2026-12-26','raise','「我的宝可梦」排序改成和筛选一样的下拉菜单，旁边的 ▼▲ 可以切换顺序 / 逆序'],
 ['2026-12-26','raise','宝可梦详情的「培育」改版：经验 / 亲密度条、树果选数量和喂食预览、训练分开；新的「能力成长」面板放粘糕、增强剂、降努力值树果；有经验条滑动和 +N 动画'],
 ['2026-12-26','adv','抽卡结果弹窗：保底只显示数字、规则收进「详细规则」，按钮固定在底部；送的道具改成右上角「赠」角标'],
 ['2026-12-26','adv','珍宝阁第一次抽到神兽 / 幻兽，除了超级石也送它的专属道具（金刚玉、白玉、白金玉……）'],
 ['2026-12-26','start','各页面上方的说明文字精简成一句，详细规则看指南'],
 ['2026-12-26','rank','道馆、讨伐战、四天王、传奇训练家的横幅一样高'],
 ['2026-12-26','rank','组织讨伐加入君莎警官的讨伐协查中心：今日通缉公告（首领、王牌、弱点）、每个通缉组织一个协查任务和额外奖励'],
 ['2026-12-26','rank','组织讨伐取消难度选项：同一个组织每讨伐成功一次，下次对手等级 +10（最高 Lv100）'],
 ['2026-12-26','quest','图鉴研究所：加研究等级徽章；研究奖励弹窗突出下一个目标、列表更紧凑、数字滚动和新达成奖励由灰变金'],
 ['2026-12-26','quest','图鉴研究所加入大木博士：跟着研究进度说话，点他换一句小知识，领奖励时会庆祝'],
 ['2026-12-26','start','页面右边一直留着滑动栏的位置，换页时版面不会左右跳；滑动栏颜色跟主题一样（浅色 / 深色）'],
 ['2026-12-26','raise','宝可梦中心的吉利蛋换成乔伊小姐（火红叶绿人物图），治疗完会鞠躬；治疗台一直显示，不再缩成一条'],
 ['2026-12-26','type','异色宝可梦在对战里出场时会闪光（星星绕一圈 + 原作闪光音），野外、训练家、双打、换人都有'],
 ['2026-12-26','start','上方分页的图标换成宝可梦道具图（图鉴＝图鉴机、我的宝可梦＝精灵球、宝箱＝道具袋…）'],
 ['2026-12-26','start','每个大类上面的分页（队伍｜我的宝可梦｜…）换成卡片式分页：图标、名字、现在的状况，有待处理的金色加小点'],
 ['2026-12-26','adv','牧场 5 页（探索、农场、矿洞、钓鱼池、化石复原）顶部加「牧场总览」；农场土地分空地 / 生长中 / 成熟 / 未开放，成熟会发光摇晃，可以筛选；复原机显示正在复原什么，化石商店卡片可以点开看详情'],
 ['2026-12-26','quest','紧急任务、特别任务加「一键完成」：只交道具的任务一次完成，战斗任务不受影响'],
 ['2026-12-26','type','对战进场：野生宝可梦滑进来后跳一下落地、扬起尘土；精灵球放出宝可梦时白光更亮、落地有能量光圈；血条框依次滑入、按钮依次亮起'],
 ['2026-12-26','type','我方派出宝可梦时扔的是它自己的精灵球（捕获时用的球；抽到 / 孵化的按稀有度）'],
 ['2026-12-26',null,'野外捕获成功只响一次音效（捕获弹窗那一次）'],
 ['2026-12-25','type','被困住（紧束、火焰旋涡、潮旋……）每回合都有对应招式的特效'],
 ['2026-12-25','type','对战经验条要等打赢、显示「获得经验」后才滑动；填满闪金光、等级翻转、宝可梦身上冒金色粒子和「LEVEL UP!」'],
 ['2026-12-25','raise','升级时招式已满不再弹「想学会」，新招式记进详情的「想学会」，自己去换；用招式学习器还是会问'],
 ['2026-12-25','adv','化石复原机最多 12 台（Lv40 前 2 台 + 金币买 10 台）'],
 ['2026-12-25','quest','签到页只剩一个「一键领取全部」：签到、每日、每周、每月任务和全部完成奖励一次领完'],
 ['2026-12-25',null,'珍宝阁：活动神兽补齐全部神兽，同一组（三圣鸟、卡璞……）一起一期、可以自选保底目标；神兽 / 幻兽只出第一形态；两边按地区轮换'],
 ['2026-12-25','start','选初始宝可梦页改版：大木博士、世代切换、先选中再到底部确认'],
 ['2026-12-25',null,'各页卡片里的宝可梦图大小统一（地区形态不再特别小）'],
 ['2026-12-25','rank','主页「传说宝可梦挑战」卡片：改成显示已打赢几只，点了去「冒险 → 传说宝可梦挑战」'],
 ['2026-12-24','start','上方大类按钮换成新图标']];
/* NEW 看过就不显示（Kris 2026-12-27）：记住每个分类看过几条更新（S.gSeen），之后有新的更新才再标 NEW；「更新记录」记看过时一共几条 */
const gRecent=d=>(Date.now()-Date.parse(d+'T00:00:00+08:00'))<7*864e5, gCnt=k=>k==='news'?GNEWS.length:GNEWS.filter(x=>x[1]===k).length, gSeen=k=>((S.gSeen||{})[k])||0;
const gNewSec=k=>k==='news'?GNEWS.slice(0,Math.max(0,GNEWS.length-gSeen('news'))).some(x=>gRecent(x[0])):GNEWS.filter(x=>x[1]===k).slice(0,Math.max(0,gCnt(k)-gSeen(k))).some(x=>gRecent(x[0]));
let gNewsUnseen=0;   /* 打开「更新记录」那一次：前面几条是还没看过的（标 NEW） */
const gMarkSeen=k=>{ if(!GSEC[k]) return; S.gSeen=S.gSeen||{}; if(k!=='news') gNewsUnseen=0; else if(gSeen('news')<GNEWS.length) gNewsUnseen=GNEWS.length-gSeen('news');   /* 同一次打开里重画（折叠、搜索）还留着 NEW；离开再回来就没了 */ if(gSeen(k)!==gCnt(k)){ S.gSeen[k]=gCnt(k); save(); } };
const GTABS2=()=>[...GTABS,['news','更新记录']];
GSEC.news=()=>{ const by={}; GNEWS.forEach(([d,sec,t])=>{ (by[d]=by[d]||[]).push([sec,t]); }); const nm=Object.fromEntries(GTABS);
  return `<div class="card gbox" data-nofold="1"><h3 class="gh">更新记录 <span class="muted">最近改过的规则和玩法，还没看过的标 NEW</span></h3>${Object.entries(by).map(([d,L])=>`<div class="gnd"><div class="gndd">${d.slice(5).replace('-','/')}${gRecent(d)&&GNEWS.slice(0,gNewsUnseen).some(x=>x[0]===d)?'<span class="gnew">NEW</span>':''}</div><ul class="gndl">${L.map(([sec,t])=>`<li>${sec?`<button class="gndsec" data-gjump="${sec}">${nm[sec]}</button>`:''}${t}</li>`).join('')}</ul></div>`).join('')}</div>`; };
/* 今日必做 / 新手成长路线 / 页面入口（新手入门最上面） */
function gToday(){ const ok=(b,txt)=>`<span class="gtk ${b?'ok':''}">${b?'✓ ':''}${txt}</span>`, tl=S.tl||1, rows=[];
  try{ questsFor(); }catch(e){}
  const qd=(S.quests||[]).filter(q=>q.c).length, qn=(S.quests||[]).length;
  rows.push(['ball','签到',ok(S.checkin&&S.checkin.last===today(),S.checkin&&S.checkin.last===today()?'已签到':'还没签到'),'daily']);
  rows.push(['candy','每日任务',ok(qn&&qd>=qn,`已领 ${qd} / ${qn}`),'daily']);
  if(tl>=(FEAT.urg||0)){ try{ const u=UG(), d=u.list.filter(q=>q.st==='done').length; rows.push(['m_xp1','紧急任务',ok(d>=u.list.length,`完成 ${d} / ${u.list.length}`),'urg']); }catch(e){} }
  rows.push(['berry','喂食 / 训练宝可梦',ok(false,`每只每天 ${BRMAX} 次`),'box']);
  if(tl>=(FEAT.explore||0)) rows.push(['b_great','派宝可梦去探索',ok(false,'时间到了回来领奖励'),'explore']);
  rows.push(['b_ultra','打世界 Boss',ok(false,'每小时整点刷新'),'boss']);
  return `<div class="card gbox gtoday" data-nofold="1"><h3 class="gh">今日必做 <span class="muted">按一下「前往」直接去</span></h3><div class="gtdl">${rows.map(([ic,t,st,tab])=>`<div class="gtd"><span class="gtdi">${iImg(ic,28)}</span><b>${t}</b>${st}<button class="btn alt" data-ggo="${tab}">前往</button></div>`).join('')}</div></div>`; }
function gRoute(){ const nb=Object.keys(S.badges||{}).length, nc=Object.keys(S.champ||{}).length, leg=S.mons.some(m=>SP[m.id]&&SP[m.id][10]>=2);
  const R=[['选好初始宝可梦',!!S.chosen,'ranch'],['捕捉第一只野生宝可梦',(S.stats&&S.stats.caught||0)>0,'wild'],[`赢下第一枚徽章（Lv${FEAT.gym||5} 开放道馆）`,nb>0,'gym'],['训练家升到 Lv10',(S.tl||1)>=10,'daily'],['打倒四天王、成为地区冠军',nc>0,'e4'],['收服第一只传说宝可梦',leg,'gacha']];
  const cur=R.findIndex(r=>!r[1]);
  return `<div class="card gbox" data-nofold="1"><h3 class="gh">新手成长路线 <span class="muted">${cur<0?'全部完成了！':`下一步：${R[cur][0]}`}</span></h3><ol class="grt">${R.map(([t,d,tab],i)=>`<li class="${d?'done':i===cur?'cur':''}"><span class="grn">${d?'✓':i+1}</span><b>${t}</b>${!d?`<button class="btn ${i===cur?'':'alt'}" data-ggo="${tab}">前往</button>`:''}</li>`).join('')}</ol></div>`; }
const GDESC={mons:'队伍、我的宝可梦、图鉴、研究所',daily:'签到、委托、紧急、特别任务、里程碑、日记',gacha:'抽宝可梦、开宝箱',adv:'野外捕捉、世界 Boss、传说宝可梦挑战、霸主',battle:'对战、道馆、四天王、传奇训练家',ranchg:'探索、农场、矿洞、钓鱼、化石',care:'培育中心、宝可梦中心',rank:'段位、图鉴、异色排名',items:'背包、制作',shop:'商场、拍卖、交换'};
function gEntries(){ return `<div class="card gbox" data-nofold="1"><h3 class="gh">页面入口 <span class="muted">每个大类里有什么</span></h3><div class="gent">${GROUPS.filter(g=>GDESC[g[0]]).map(g=>`<button class="gen" data-ggo="${g[2][0]}"><span class="geni">${pxIcon(g[0])}</span><b>${g[1]}</b><small>${GDESC[g[0]]}</small></button>`).join('')}</div></div>`; }
/* 等级开放：现在的进度 + 接下来开放什么 */
function gLvNow(){ const tl=S.tl||1, nd=tneed(tl), x=S.tx||0, nm=Object.fromEntries(TABS), up=Object.entries(FEAT).filter(([k,v])=>v>tl).sort((a,b)=>a[1]-b[1]);
  return `<div class="card gbox glv" data-nofold="1"><h3 class="gh">你的训练家等级</h3><div class="glvt"><b>Lv ${tl}</b>${tl>=100?'<span class="muted">已满级</span>':`<span class="muted">还差 ${(nd-x).toLocaleString()} 经验升到 Lv${tl+1}</span>`}</div><div class="bar"><i style="width:${tl>=100?100:Math.round(100*x/nd)}%"></i></div>
    <div class="glvn">${up.length?up.slice(0,4).map(([k,v],i)=>`<div class="glvi ${i?'':'nx'}"><span>Lv ${v}</span><b>${nm[k]||k}</b>${i?'':'<em>下一个</em>'}</div>`).join(''):'<span class="muted" style="grid-column:1/-1">所有按等级开放的功能都开了！</span>'}</div></div>`; }
/* 属性克制查询：选攻击属性、防御属性（可选两个），直接看倍率；下面列这组防御属性的弱点和抗性 */
let gTq={a:'火',d1:'草',d2:''};
const gMul=(a,d)=>{ const v=(CHART[a]||{})[d]; return v==null?1:v; };
function gTypeQ(){ const {a,d1,d2}=gTq, m=gMul(a,d1)*(d2?gMul(a,d2):1), lab=m===0?'没有效果':m>=2?'效果拔群':m<1?'效果不好':'普通';
  const chips=(k,v,none)=>`<div class="gtqc">${none?`<button class="gtqb ${!v?'on':''}" data-gtq="${k}:">无</button>`:''}${TYPES.map(t=>`<button class="gtqb ${v===t?'on':''}" data-gtq="${k}:${t}" style="--c:${TYC[t]}">${t}</button>`).join('')}</div>`;
  const def=TYPES.map(t=>[t,gMul(t,d1)*(d2?gMul(t,d2):1)]), grp=(f,l)=>{ const L=def.filter(([t,v])=>f(v)); return L.length?`<div class="gtqg"><span>${l}</span>${L.map(([t,v])=>`${gTy(t)}<small>×${v}</small>`).join(' ')}</div>`:''; };
  return `<div class="card gbox gtq" data-nofold="1"><h3 class="gh">属性克制查询 <span class="muted">倍率直接读游戏里的属性表</span></h3>
    <div class="gtql">攻击属性</div>${chips('a',a)}<div class="gtql">防御属性 1</div>${chips('d1',d1)}<div class="gtql">防御属性 2</div>${chips('d2',d2,1)}
    <div class="gtqr m${String(m).replace('.','_')}"><span>${gTy(a)} 攻击 → ${gTy(d1)}${d2?' '+gTy(d2):''}</span><b>×${m}</b><em>${lab}</em></div>
    <div class="gtqs"><b>${d1}${d2?' / '+d2:''} 的弱点和抗性</b>${grp(v=>v>=4,'×4 弱点')}${grp(v=>v===2,'×2 弱点')}${grp(v=>v===.5,'×0.5 抵抗')}${grp(v=>v===.25,'×0.25 抵抗')}${grp(v=>v===0,'无效')}</div></div>`; }
/* 道具百科：分类 + 搜索；点一个看详情 */
const GIC=[['all','全部'],['ball','精灵球'],['med','药品'],['exp','经验 / 糖果'],['grow','养成'],['berry','树果'],['evo','进化道具'],['mega','超级石'],['z','Z 纯晶'],['gem','宝石'],['plate','石板'],['hold','携带道具'],['sig','专属道具'],['key','手环 / 腕带']];
const gItCat=k=>k==='ball'||/^b_/.test(k)?'ball':k==='candy'||k==='berry'||/^m_xp/.test(k)?'exp':k==='potion'||/^m_/.test(k)?'med':/^(pp_|vit_|mc_|mt_)/.test(k)||k==='abcap'?'grow':/^br_/.test(k)?'berry':/^i\d/.test(k)||k==='link'?'evo':/^ms_/.test(k)?'mega':/^zc_/.test(k)?'z':/^gm_/.test(k)?'gem':/^pl_/.test(k)?'plate':/^hd_/.test(k)?'hold':/^sg_/.test(k)?'sig':['megaring','dynaband','teraorb','zring','zcell'].includes(k)?'key':'other';
let gIq={c:'all',q:'',n:60};
function gItemList(){ const q=gIq.q.trim(); return Object.keys(ITEMS).filter(k=>k!=='tm'&&(gIq.c==='all'||gItCat(k)===gIq.c)&&(!q||ITEMS[k][0].includes(q)||(ITEMS[k][1]||'').includes(q))); }
function gItems(){ const L=gItemList();
  return `<div class="card gbox gib" data-nofold="1"><h3 class="gh">道具百科 <span class="muted">${Object.keys(ITEMS).length - 1} 种道具 · 点一个看详情</span></h3>
    <input class="gis" id="gis" type="search" placeholder="搜索道具名称或效果……" value="${pvlEscH?pvlEscH(gIq.q):gIq.q}"><div class="gic">${GIC.map(([k,n])=>`<button class="gtqb ${gIq.c===k?'on':''}" data-gic="${k}">${n}</button>`).join('')}</div>
    <div class="gil">${L.slice(0,gIq.n).map(k=>`<button class="gii" data-gitem="${k}">${iImg(k,30)}<b>${ITEMS[k][0]}</b>${S.items[k]?`<small>×${S.items[k]}</small>`:''}</button>`).join('')||'<div class="muted">找不到这个道具</div>'}</div>${L.length>gIq.n?`<button class="btn alt gimore" id="gimore">再显示 ${Math.min(60,L.length-gIq.n)} 个（共 ${L.length} 个）</button>`:''}</div>`; }
function gItemPop(k){ if(!ITEMS[k]) return; const cat=(GIC.find(c=>c[0]===gItCat(k))||['','其他'])[1];
  showRes({title:ITEMS[k][0],body:`<div class="gip"><span class="gipi">${iImg(k,64)}</span><div><span class="gipc">${cat}</span><p>${ITEMS[k][1]||''}</p><div class="muted">持有 ${(S.items[k]||0).toLocaleString()} 个</div></div></div>`,actions:[['去背包',()=>{ $('#gpop').hidden=true; go('bag'); },''],['关闭',()=>{ $('#gpop').hidden=true; },'alt']]}); }
/* 全局搜索：所有分类的卡片标题和内文、道具名、页面名 */
let GIDX=null;
function gIndex(){ if(GIDX) return GIDX; const out=[], div=document.createElement('div');
  GTABS.forEach(([k,n])=>{ try{ div.innerHTML=GSEC[k](); div.querySelectorAll('.gbox').forEach((b,i)=>{ const h=b.querySelector('.gh'), t=(h?h.textContent:'').trim(), tx=b.textContent.replace(/\s+/g,' '); out.push({k:'sec',sec:k,secn:n,i,t,tx}); }); }catch(e){} });
  GIDX=out; setTimeout(()=>{ GIDX=null; },60000); return out; }
function gSearch(q){ q=q.trim(); if(!q) return []; const R=[];
  TABS.forEach(([k,n])=>{ if(n.includes(q)&&GROUPS.some(g=>g[2].includes(k))) R.push({k:'tab',tab:k,t:n}); });
  gIndex().forEach(e=>{ const at=e.t.includes(q), ix=e.tx.indexOf(q); if(at||ix>=0){ const sn=ix<0?'':e.tx.slice(Math.max(0,ix-18),ix+q.length+30); R.push({...e,sn,sc:at?2:1}); } });
  Object.keys(ITEMS).forEach(k=>{ if(k!=='tm'&&ITEMS[k][0].includes(q)) R.push({k:'item',it:k,t:ITEMS[k][0]}); });
  if(TYPES.includes(q)) R.unshift({k:'type',t:q});
  return R.sort((a,b)=>(b.sc||0)-(a.sc||0)).slice(0,14); }
function gSearchShow(q){ const box=$('#gsr'); if(!box) return; const R=gSearch(q); if(!q.trim()){ box.hidden=true; return; }
  const hl=t=>pvlEscH(t).split(pvlEscH(q.trim())).join(`<mark>${pvlEscH(q.trim())}</mark>`);
  box.innerHTML=R.length?R.map((r,i)=>`<button class="gsri" data-gsr="${i}">${r.k==='tab'?`<span class="gsrk">页面</span><b>${hl(r.t)}</b>`:r.k==='item'?`<span class="gsrk">道具</span>${iImg(r.it,20)}<b>${hl(r.t)}</b>`:r.k==='type'?`<span class="gsrk">属性</span><b>查 ${r.t} 的克制</b>`:`<span class="gsrk">${r.secn}</span><b>${hl(r.t)}</b>${r.sn?`<small>…${hl(r.sn)}…</small>`:''}`}</button>`).join(''):'<div class="muted" style="padding:10px">找不到相关内容</div>';
  box.hidden=false; box.__R=R; }
function gGoBox(sec,i){ guideTab=sec; try{localStorage.setItem('ose.ranch.guide',sec)}catch(e){} rGuide(); const b=document.querySelectorAll('#gdc > .gbox')[i]; if(b){ b.classList.remove('fold'); b.scrollIntoView({block:'start',behavior:'smooth'}); b.classList.add('gflash'); setTimeout(()=>b.classList.remove('gflash'),1600); } }
/* 关联跳转：内文里的「每日 → 签到 / 任务」和粗体的页面名 / 道具名可以点 */
function gLinkify(root){ const tabBy={}; TABS.forEach(([k,n])=>{ if(GROUPS.some(g=>g[2].includes(k))) tabBy[n]=k; }); GROUPS.forEach(g=>{ if(!tabBy[g[1]]) tabBy[g[1]]=g[2][0]; });
  const itBy={}; Object.keys(ITEMS).forEach(k=>{ if(k!=='tm') itBy[ITEMS[k][0]]=k; });
  root.querySelectorAll('.gbox:not([data-nofold]) b').forEach(b=>{ if(b.closest('button,a,.gtb th')) return; const t=b.textContent.trim(); const m=t.match(/→\s*(.+)$/), k=m?tabBy[m[1].trim()]:tabBy[t];
    if(k&&k!=='guide'){ b.classList.add('glink'); b.dataset.ggo=k; b.title='前往「'+(TABNAME[k]||t)+'」'; } else if(itBy[t]){ b.classList.add('glink','git'); b.dataset.gitem=itBy[t]; b.title='看道具详情'; } }); }
/* 指南折叠：标题点一下展开 / 收起；一开始只展开前 2 张（自己加的互动卡片不折）。在新内容上先包好、加连结，再和画面对比；
   同一个分类重画时，每张卡片维持你展开 / 收起的样子（Kris 2026-12-27） */
function gShape(root){ const gdc=root.querySelector('#gdc'); if(!gdc) return; const live=document.getElementById('gdc'), prev=new Map();
  if(live&&live.dataset.gsec===gdc.dataset.gsec) live.querySelectorAll(':scope > .gbox.gfd').forEach(b=>{ const h=b.querySelector(':scope > .gh'); if(h) prev.set(h.textContent.trim(),b.classList.contains('fold')); });
  let n=0; gdc.querySelectorAll(':scope > .gbox').forEach(b=>{ if(b.dataset.nofold) return; const h=b.querySelector(':scope > .gh'); if(!h) return; const bd=document.createElement('div'); bd.className='gbd'; while(h.nextSibling) bd.appendChild(h.nextSibling); b.appendChild(bd); b.classList.add('gfd');
    const t=h.textContent.trim(), f=prev.has(t)?prev.get(t):n>=2; n++; if(f) b.classList.add('fold'); h.setAttribute('role','button'); h.setAttribute('tabindex','0'); });
  gLinkify(gdc); }
function rGuide(){
  if(!GSEC[guideTab]) guideTab='start'; gMarkSeen(guideTab);   /* 打开就算看过：这个分类的 NEW 马上消失 */
  const T=GTABS2(), extra=guideTab==='start'?gToday()+gRoute()+gEntries():guideTab==='unlock'?gLvNow():guideTab==='type'?gTypeQ():guideTab==='item'?gItems():'';
  window.__mPre=gShape; try{ $('#main').innerHTML=`<section class="panel gdpage"><div class="card xhero bgh gdh"><div class="xart" style="background-image:url(${XART.guide})"></div><h2 class="xt">游玩指南</h2><div class="muted">玩法、规则和数字都在这里。</div>
    <div class="gsw"><input id="gsq" type="search" placeholder="搜索规则、道具、属性、页面……" autocomplete="off"><div id="gsr" class="gsr" hidden></div></div>
    <div class="gqk"><button data-gjump="start">新手入门</button><button data-gjump="type">属性克制查询</button><button data-gjump="item">道具百科</button><button data-gjump="unlock">等级开放</button><button data-gjump="news">更新记录</button></div></div>
  <div class="gdl"><nav class="gdn" aria-label="指南分类">${T.map(([k,n])=>`<button data-gt="${k}" aria-current="${k===guideTab}">${n}${gNewSec(k)?'<span class="gnew">NEW</span>':''}</button>`).join('')}</nav>
    <div class="gdc" id="gdc" data-gsec="${guideTab}"><div class="gdbar"><b>${(T.find(x=>x[0]===guideTab)||['',''])[1]}</b><span class="gfa"><button class="btn alt" data-gfold="0">全部展开</button><button class="btn alt" data-gfold="1">全部收起</button></span></div>${extra}${GSEC[guideTab]()}</div></div></section>`; } finally{ window.__mPre=null; }
  /* 折叠：标题点一下展开 / 收起；一开始只展开前 2 张（自己加的互动卡片不折） */
  document.querySelectorAll('#gdc > .gbox.gfd').forEach(b=>{ const h=b.querySelector(':scope > .gh'); if(!h) return; const tg=()=>b.classList.toggle('fold'); h.onclick=tg; h.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); tg(); } }; });   /* 折叠的版面在 gShape 里先整理好（画面对比着改） */
  document.querySelectorAll('[data-gfold]').forEach(x=>x.onclick=()=>document.querySelectorAll('#gdc > .gbox.gfd').forEach(b=>b.classList.toggle('fold',x.dataset.gfold==='1')));
  const sw=t=>{ guideTab=t; try{localStorage.setItem('ose.ranch.guide',guideTab)}catch(e){} rGuide(); window.scrollTo(0,0); };
  document.querySelectorAll('[data-gt],[data-gjump]').forEach(b=>b.onclick=()=>sw(b.dataset.gt||b.dataset.gjump));
  document.querySelectorAll('#gdc [data-ggo]').forEach(b=>b.onclick=()=>go(b.dataset.ggo));
  document.querySelectorAll('#gdc [data-gitem]').forEach(b=>b.onclick=()=>gItemPop(b.dataset.gitem));
  document.querySelectorAll('[data-gtq]').forEach(b=>b.onclick=()=>{ const [k,v]=b.dataset.gtq.split(':'); gTq[k]=v; if(k==='d1'&&gTq.d2===v) gTq.d2=''; if(k==='d2'&&v===gTq.d1) gTq.d2=''; const y=window.scrollY; rGuide(); window.scrollTo(0,y); });
  document.querySelectorAll('[data-gic]').forEach(b=>b.onclick=()=>{ gIq.c=b.dataset.gic; gIq.n=60; const y=window.scrollY; rGuide(); window.scrollTo(0,y); });
  { const gm=$('#gimore'); if(gm) gm.onclick=()=>{ gIq.n+=60; const y=window.scrollY; rGuide(); window.scrollTo(0,y); }; const gi=$('#gis'); if(gi){ let tm; gi.oninput=()=>{ clearTimeout(tm); tm=setTimeout(()=>{ gIq.q=gi.value; gIq.n=60; const y=window.scrollY; rGuide(); window.scrollTo(0,y); const g2=$('#gis'); if(g2){ g2.focus(); g2.setSelectionRange(g2.value.length,g2.value.length); } },250); }; } }
  { const q=$('#gsq'), box=$('#gsr'); let tm; q.oninput=()=>{ clearTimeout(tm); tm=setTimeout(()=>gSearchShow(q.value),150); }; q.onkeydown=e=>{ if(e.key==='Escape'){ q.value=''; box.hidden=true; } if(e.key==='Enter'){ const f=box.querySelector('.gsri'); if(f) f.click(); } };
    box.onclick=e=>{ const b=e.target.closest('[data-gsr]'); if(!b) return; const r=box.__R[+b.dataset.gsr]; box.hidden=true; if(r.k==='tab') go(r.tab); else if(r.k==='item') gItemPop(r.it); else if(r.k==='type'){ gTq.a=r.t; sw('type'); } else gGoBox(r.sec,r.i); };
    document.addEventListener('click',function off(e){ if(!document.contains(box)) return document.removeEventListener('click',off); if(!e.target.closest('.gsw')) box.hidden=true; }); }
}

});
__PART('23-guide#2',function(){
const PLAYER_AV={'Kwang Ming':'brendan','Ops 同事 A':'may','Dev 同事 B':'lucas'};
const avImg=(src,sz=64)=>`<img src="data:image/png;base64,${src}" alt="" style="width:${sz}px;height:${sz}px;object-fit:contain;image-rendering:pixelated;flex:none">`;

});
