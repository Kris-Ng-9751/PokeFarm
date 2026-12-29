/* 我的宝可梦牧场 · 图鉴
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('16-dex#1',function(){
function dexList(){ const q=dexF.q.trim().toLowerCase(), d=S.dex||{}, ds=S.dexS||{}; const L=Object.keys(SP).map(Number).filter(id=>id<=1025).filter(id=>{ const s=SP[id]; if(dexF.g!=='0'&&s[9]!=dexF.g) return false; if(dexF.t!=='0'&&s[2]!==dexF.t&&s[8]!==dexF.t) return false;
    const o=dexF.o; if(o==='1'&&!d[id]) return false; if(o==='2'&&d[id]) return false;
    for(const x of (dexF.x||[])){ if(x==='4'&&!ds[id]) return false; if(x==='6'&&!(d[id]&&!ds[id])) return false; if(x==='7'&&!EVO[id]) return false; if(x==='8'&&!(s[10]>=2)) return false; if(x==='5'&&!dexTfList(id).length) return false; }   /* 特征可以叠加：例如「神兽 + 未获得异色」 */
    if(dexF.e!=='0'&&topStat(id)!==+dexF.e) return false; if(q&&!(s[0].includes(q)||s[1].toLowerCase().includes(q)||String(id)===q)) return false; return true; });
  if(dexF.e!=='0'){ const k=EVIDX.indexOf(+dexF.e); L.sort((a,b)=>BASE6[b][k]-BASE6[a][k]||a-b); }   /* 按这项能力从高到低排 */
  else if(dexF.s==='bst') L.sort((a,b)=>bstOf(b)-bstOf(a)||a-b); else if(dexF.s==='rar') L.sort((a,b)=>((SP[b][10]>=2?9:SP[b][3])-(SP[a][10]>=2?9:SP[a][3]))||a-b); else if(dexF.s==='nm') L.sort((a,b)=>SP[a][0].localeCompare(SP[b][0],'zh')||a-b);
  return L; }
/* 图鉴卡片（2026-12-18）：已登记 = 彩色；见过但没登记 = 灰色图；没见过 = 剪影。登记了异色 = 金色边框 + ✨；登记了普通但还没异色 = 角上一个淡淡的 ✦ */
function dexGrid(){ const L=dexList(); const sh=L.slice(0,dexN), d=S.dex||{}, ds=S.dexS||{}, sn=S.seen||{};
  $('#dgrid').innerHTML=sh.map(id=>{ const s=SP[id], own=d[id], seen=!own&&sn[id], shy=ds[id], st=own?'own':seen?'seen':'none';
    return `<div class="pull dc ${st} ${shy?'shy':''}" data-dex="${id}" style="cursor:pointer">${shy?'<i class="dcs" title="已登记异色">✨</i>':own?'<i class="dcs no" title="还没有异色">✦</i>':''}<img loading="lazy" src="${SPR[id]}" alt=""><div class="nm"><small class="dxno">#${String(id).padStart(3,'0')}</small><b>${s[0]}</b></div><div class="dxty">${[s[2],s[8]].filter(Boolean).map(t=>`<span class="ty" style="background:${TYC[t]||'#aaa'}">${t}</span>`).join('')}</div>${dexF.e!=='0'?`<div class="muted">${STN[+dexF.e]} ${BASE6[id][EVIDX.indexOf(+dexF.e)]}</div><div class="muted" style="font-size:11px">${evAreas(id)}</div>`:''}<div class="tg"><span class="tag r${s[3]}">${s[10]>=2?'传说':RARN[s[3]]}</span><span class="dst ${st}">${own?'已登记':seen?'见过':'未发现'}</span></div></div>`; }).join('')||'<div class="muted">没有符合条件的宝可梦</div>';
  $('#dmore').hidden=L.length<=dexN; $('#dcount').textContent=`显示 ${sh.length} / ${L.length} 只`; }
function dexNums(){ const d=S.dex||{}, ds=S.dexS||{}; let own=0, sh=0; for(let id=1;id<=1025;id++){ if(d[id]) own++; if(ds[id]) sh++; } return {own,sh,pc:Math.round(own/1025*1000)/10}; }
/* 世代卡片：点一下只看这一代，再点一次取消 */
function dexGens(){ const d=S.dex||{}, g=Array(10).fill(0), t=Array(10).fill(0); for(let id=1;id<=1025;id++){ const gg=SP[id]&&SP[id][9]||0; t[gg]++; if(d[id]) g[gg]++; }
  return `<div class="dgen2">${[1,2,3,4,5,6,7,8,9].map(n=>{ const p=t[n]?Math.round(g[n]/t[n]*100):0, st=g[n]>=t[n]&&t[n]?['done','已完成']:g[n]?['go','收集中']:['no','未开始']; return `<button class="dgc ${st[0]} ${dexF.g===String(n)?'on':''}" data-dgen="${n}" aria-pressed="${dexF.g===String(n)}"><span class="dgt">第 ${n} 世代</span><b>${p}%</b><small>${g[n]} / ${t[n]}</small><span class="dgb"><i style="width:${p}%"></i></span><em>${st[1]}</em></button>`; }).join('')}</div>`; }
function dexTypeOpts(){ const d=S.dex||{}, tot={}, own={}; for(let id=1;id<=1025;id++){ const sp=SP[id]; if(!sp) continue; new Set([sp[2],sp[8]].filter(Boolean)).forEach(t=>{ tot[t]=(tot[t]||0)+1; if(d[id]) own[t]=(own[t]||0)+1; }); }
  return `<option value="0">全部属性</option>`+Object.keys(CHART).filter(t=>tot[t]).map(t=>`<option value="${t}" ${dexF.t===t?'selected':''}>${t}（${own[t]||0}/${tot[t]}）</option>`).join(''); }
function rDex(){
  S.dex=S.dex||{}; S.mons.forEach(m=>S.dex[m.id]=1);
  /* 图鉴页（2026-12-18）：顶部是收集统计（已登记 / 总数 / 异色登记 / 完成率，名称统一，「已登记」= 拿到过的种类，「现在拥有」= 盒子里现有的种类）；
     世代卡片可以点来筛选；快速筛选按钮；「刷努力值」移到「🛠 工具」里 */
  const dn=dexNums(), have=new Set(S.mons.map(m=>m.id).filter(id=>id<=1025)).size, QK=[['0','全部'],['1','已登记'],['2','未登记']], QX=[['4','异色已登记'],['6','未获得异色'],['7','可进化'],['8','传说'],['5','会变身']];
  if(!['0','1','2'].includes(dexF.o)){ dexF.x=[dexF.o]; dexF.o='0'; } dexF.x=(dexF.x||[]).filter(x=>x!=='9'); dexF.s=dexF.s||'num';   /* 旧的单选状态转成新的 */
  $('#main').innerHTML=`<section class="panel"><div class="card xhero dxh"><div class="xart" style="background-image:url(${XART.dex})"></div><div class="xin"><div class="bttl"><h2 class="xt"><span class="xi">${iImg('ball',28)}</span>宝可梦图鉴 <span class="dxst">${dn.own>=1025?'已经全部登记！':'收集进行中'}</span></h2>
    <div class="dxtiles"><span><b>${dn.own}</b> 已登记</span><span><b>1025</b> 全国图鉴</span><span><b>${dn.sh}</b> 异色登记</span><span><b>${dn.pc}%</b> 完成率</span></div></div>
    <div class="dxprog"><span>全国图鉴 ${dn.own} / 1025</span><span class="muted">${dn.own>=1025?'全部登记完成':`还差 ${1025-dn.own} 只`} · 盒子里现在有 ${have} 种</span></div><div class="xbar" style="width:min(620px,100%);height:12px"><i style="width:${dn.pc}%;background:var(--leaf)"></i></div></div></div>
  <div class="card">${dexGens()}
  <div class="dqk2"><div class="dqg"><span class="dql">收集状态</span>${QK.map(([k,n])=>`<button class="bchip ${dexF.o===k?'on':''}" data-dqk="${k}" aria-pressed="${dexF.o===k}">${n}</button>`).join('')}</div><div class="dqg"><span class="dql">特征 <small>可多选</small></span>${QX.map(([k,n])=>`<button class="bchip ${dexF.x.includes(k)?'on':''}" data-dqx="${k}" aria-pressed="${dexF.x.includes(k)}">${dexF.x.includes(k)?'✓ ':''}${n}</button>`).join('')}</div></div>
  <div class="row" style="margin:10px 0"><input id="dq" placeholder="搜索名字 / 编号" value="${dexF.q}" style="padding:6px 8px;border:1px solid var(--line);border-radius:6px;font:inherit;width:170px"><select id="dg" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit"><option value="0">全部世代</option>${[1,2,3,4,5,6,7,8,9].map(g=>`<option value="${g}" ${dexF.g==g?'selected':''}>第 ${g} 代</option>`).join('')}</select><select id="dt" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit">${dexTypeOpts()}</select><select id="dsort" aria-label="排序" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit">${[['num','按编号'],['bst','种族值 高→低'],['rar','稀有度 高→低'],['nm','按名字']].map(([k,n])=>`<option value="${k}" ${dexF.s===k?'selected':''}>${n}</option>`).join('')}</select>
    ${dexF.o!=='0'||dexF.x.length||dexF.g!=='0'||dexF.t!=='0'||dexF.q||dexF.e!=='0'||dexF.s!=='num'?'<button class="btn alt" id="dreset">↺ 重置筛选</button>':''}<span class="muted" id="dcount"></span><button class="btn alt ${window.__dexTool||dexF.e!=='0'?'on':''}" id="dtool" style="margin-left:auto">🛠 工具${dexF.e!=='0'?`：刷 ${STN[+dexF.e]}`:''}</button>${window.__POKEFARM_SYNC?'':'<button class="btn red" id="dall">全开（测试）</button><button class="btn alt" id="dnone">还原</button>'}</div>
  ${window.__dexTool||dexF.e!=='0'?`<div class="dxtool"><b>刷努力值</b><span class="muted">选一项能力，只看打倒后会加这项努力值的宝可梦（按这项种族值从高到低排），卡片上会写常见区域</span><select id="de" aria-label="刷努力值"><option value="0">不用</option>${[4,5,6,8,9,7].map(i=>`<option value="${i}" ${dexF.e==i?'selected':''}>刷 ${STN[i]}</option>`).join('')}</select></div>`:''}
  <div class="muted dxnote">已登记 = 拿到过（会一直留着）；见过 = 在野外 / 对战里遇到过但还没拿到（灰色）；没见过的是剪影。点一只看种族值、进化、招式和收集记录。</div>
  <div class="pulls" id="dgrid"></div><div class="row" style="margin-top:10px"><button class="btn alt" id="dmore">再显示 60 只</button></div></div></section>`;
  dexGrid();
  const re=()=>{ dexN=60; rDex(); };
  $('#dt').onchange=e=>{dexF.t=e.target.value;re()}; $('#dq').oninput=e=>{if(e.isComposing)return;dexF.q=e.target.value;dexN=60;dexGrid()}; $('#dq').addEventListener('compositionend',e=>{dexF.q=e.target.value;dexN=60;dexGrid()}); $('#dg').onchange=e=>{dexF.g=e.target.value;re()};
  const de=$('#de'); if(de) de.onchange=e=>{dexF.e=e.target.value;re()};
  $('#dtool').onclick=()=>{ window.__dexTool=!(window.__dexTool||dexF.e!=='0'); if(!window.__dexTool) dexF.e='0'; rDex(); };
  const rs=$('#dreset'); if(rs) rs.onclick=()=>{ dexF={q:'',g:'0',o:'0',t:'0',e:'0',x:[],s:'num'}; window.__dexTool=false; re(); };
  document.querySelectorAll('[data-dqk]').forEach(b=>b.onclick=()=>{ dexF.o=b.dataset.dqk; re(); });
  document.querySelectorAll('[data-dqx]').forEach(b=>b.onclick=()=>{ const k=b.dataset.dqx; dexF.x=dexF.x.includes(k)?dexF.x.filter(v=>v!==k):dexF.x.concat(k); re(); });
  $('#dsort').onchange=e=>{ dexF.s=e.target.value; re(); };
  document.querySelectorAll('[data-dgen]').forEach(b=>b.onclick=()=>{ dexF.g=dexF.g===b.dataset.dgen?'0':b.dataset.dgen; re(); });
  $('#dmore').onclick=()=>{dexN+=60;dexGrid()};
  // 图鉴格子放在固定高度的框里滚动，快到底时自动再载入 60 只，不用一直按按钮（Kris 2026-10-24）
  $('#dgrid').addEventListener('scroll',e=>{ const el=e.target; if(el.scrollTop+el.clientHeight>el.scrollHeight-260&&!$('#dmore').hidden){ const y=el.scrollTop; dexN+=60; dexGrid(); el.scrollTop=y; } },{passive:true});
  const dall=$('#dall'); if(dall) dall.onclick=()=>{ for(const id in SP){ if(+id<=1025){ S.dex[id]=1; S.dexS[id]=1; } } save(); toast('图鉴已全开：1025 只都显示，也都标了异色已收集'); rDex(); };
  const dnone=$('#dnone'); if(dnone) dnone.onclick=()=>{ S.dex={}; S.dexS={}; save(); toast('图鉴已还原成你真正拥有的'); rDex(); };
  $('#dgrid').onclick=e=>{const c=e.target.closest('[data-dex]'); if(c) dexDetail(+c.dataset.dex)};
}
function chainOf(id){ let root=id; for(let g=0;g<5;g++){ const p=Object.keys(EVO).find(k=>EVO[k].some(e=>e.to===root)); if(!p) break; root=+p; } const out=[]; (function walk(i,d){ out.push([i,d]); (EVO[i]||[]).forEach(e=>walk(e.to,d+1)); })(root,0); return out; }
let dexOpen=false, dexCur=null;
function navDex(d){ if(starterMode){ const L=STARTER_ALL, n=L.length, i=L.indexOf(stId); starterDetail(L[(i+d+n)%n]); return; }   /* 选初始宝可梦时，方向键也只在 29 只初始宝可梦里切换 */
  const L=dexList(), n=L.length, i=L.indexOf(dexCur); if(n<2||i<0) return; dexDetail(L[(i+d+n)%n]); }
/* 进化相关的名字带上地区（Kris 2026-12-23）：火岩鼠可以进化成两种火暴兽，要看得出哪个是洗翠的样子 */
function evNm(id){ let r=''; try{ if(REGFORM[id]) r='（'+rgShort(id)+'）'; }catch(e){} return SP[id][0]+r; }
function evRg(id){ try{ return REGFORM[id]?`<small class="pd-rg">·${REGSUB[id]||REGFORM[id]}</small>`:''; }catch(e){ return ''; } }
function pdChain(cur){ const root=rootOf(cur); if(!EVO[root]) return '<div class="pd-chain"><span class="muted">没有进化</span></div>';
  const node=(id,e)=>`<div class="pd-en ${id===cur?'cur':''}" data-m="dg:${id}" style="cursor:pointer" ${e?`title="${evoText(e).replace(/<[^>]+>/g,'').replace(/"/g,'')}"`:''}><img src="${spf(id,false)}" alt=""><b>${SP[id][0]}${evRg(id)}</b></div>`;
  const walk=(id,e)=>{ const k=EVO[id]||[]; return `<div class="pd-ev">${node(id,e)}${k.length?`<span class="pd-ar">›</span><div class="pd-ek ${k.length>3?'many':''}">${k.map(x=>walk(x.to,x)).join('')}</div>`:''}</div>`; };
  return `<div class="pd-chain">${walk(root,null)}</div>`; }
/* 图鉴详情的招式（2026-12-18）：「升级 / TM / 专属」标签，可以搜索、按物理 / 特殊 / 变化筛选 */
let DXM={v:null,tab:'lv',q:'',c:''};
function dxmLists(v){ const lv=lsOf(v).slice().sort((x,y)=>x[0]-y[0]).filter(([,m])=>MV[m]);
  const tm=[...new Set(Object.values(TMS))].filter(id=>MV[id]&&(()=>{ try{ return tmOK({id:v,lv:100},id); }catch(e){ return false; } })()).sort((a,b)=>MV[a][1].localeCompare(MV[b][1])||a-b).map(id=>[null,id]);
  const sg=(SIGBY[v]||[]).filter(id=>MV[id]).map(id=>[null,id]);
  return [['lv','升级学会',lv],['tm','TM',tm],...(sg.length?[['sig','专属',sg]]:[])]; }
function dxmRows(v){ const T=dxmLists(v), cur=T.find(x=>x[0]===DXM.tab)||T[0], q=DXM.q.trim();
  const L=cur[2].filter(([,id])=>(!q||MV[id][0].includes(q)||MV[id][1].includes(q))&&(!DXM.c||catName(id)===DXM.c));
  return L.length?L.map(([lv,mid])=>`<div class="dx-lr" title="${(MVDESC[mid]||'').replace(/"/g,'&quot;')}">${cur[0]==='lv'?`<b>Lv${lv}</b>`:''}<span class="ty" style="background:${TYC[MV[mid][1]]||'#aaa'}">${MV[mid][1]}</span><span>${MV[mid][0]}</span><small class="muted">${catName(mid)} · ${MV[mid][2]?'威力'+MV[mid][2]+' · ':''}${MV[mid][3]>100?'必中':'命中'+MV[mid][3]} · PP${MV[mid][4]}${cur[0]==='sig'&&typeof sigHow==='function'?' · '+sigHow(v,mid):''}</small></div>`).join(''):`<div class="muted" style="padding:8px">${cur[2].length?'没有符合的招式':'没有'}</div>`; }
function dxmHtml(v){ if(DXM.v!==v) DXM={v,tab:'lv',q:'',c:''}; const T=dxmLists(v); if(!T.some(x=>x[0]===DXM.tab)) DXM.tab='lv';
  return `<div class="mm-tabs" role="tablist">${T.map(([k,n,L])=>`<button role="tab" class="${DXM.tab===k?'on':''}" data-dxmt="${k}" aria-selected="${DXM.tab===k}">${n} <small>${L.length}</small></button>`).join('')}</div>
    <div class="mm-bar"><input id="dxmq" placeholder="搜索招式 / 属性" value="${pvlEscH(DXM.q)}" autocomplete="off"><span class="mm-cat">${['','物理','特殊','变化'].map(c=>`<button class="${DXM.c===c?'on':''}" data-dxmc="${c}">${c||'全部'}</button>`).join('')}</span></div>
    <div class="dx-ls" id="dxmlist">${dxmRows(v)}</div>`; }
document.addEventListener('click',e=>{ if(!dexOpen) return; const t=e.target.closest&&e.target.closest('[data-dxmt],[data-dxmc]'); if(!t) return; const v=DXM.v; if(v==null) return;
  if(t.dataset.dxmt){ DXM.tab=t.dataset.dxmt; return dexDetail(dexCur); }
  DXM.c=t.dataset.dxmc; const l=document.getElementById('dxmlist'); if(l) l.innerHTML=dxmRows(v); document.querySelectorAll('[data-dxmc]').forEach(b=>b.classList.toggle('on',b.dataset.dxmc===DXM.c)); });
['input','compositionend'].forEach(ev=>document.addEventListener(ev,e=>{ if(!(e.target&&e.target.id==='dxmq'&&dexOpen)) return; if(ev==='input'&&e.isComposing) return; DXM.q=e.target.value; const l=document.getElementById('dxmlist'); if(l&&DXM.v!=null) l.innerHTML=dxmRows(DXM.v); }));
/* 收集记录：普通 / 异色有没有登记、见过没有、盒子里有几只（异色几只、最高等级）、各个形态有没有登记 */
function dxRec(id,v,FL,TFL){ const d=S.dex||{}, ds=S.dexS||{}, ms=S.mons.filter(m=>m.id===v), sh=ms.filter(m=>m.shiny).length, mx=ms.length?Math.max(...ms.map(m=>m.lv)):0;
  const yn=(ok,a,b)=>`<span class="dxr ${ok?'ok':''}">${ok?'✓':'✗'} ${ok?a:b}</span>`;
  const fl=FL.filter(x=>x!==id).map(x=>[(typeof REGFORM!=='undefined'&&REGFORM[x])?`${SP[x][0]}（${rgLabel(x)}）`:SP[x][0],d[x]]), tl=TFL.filter(x=>x.id&&SP[x.id]).map(x=>[x.nm,d[x.id]]), rl=(h,L)=>L.length?`<div class="md-tagh">${h}</div><div class="dxrec">${L.map(([n,ok])=>`<span class="dxr ${ok?'ok':''}">${ok?'✓':'○'} ${n}</span>`).join('')}</div>`:'';
  return `<div class="dxrec">${yn(d[v],'普通已登记','普通还没登记')}${yn(ds[v],'异色已登记','异色还没登记')}${yn(d[v]||(S.seen||{})[v],'见过','还没见过')}</div>
    <div class="dxrec2"><div><b>${ms.length}</b><span>盒子里有</span></div><div><b>${sh}</b><span>其中异色</span></div><div><b>${mx?'Lv'+mx:'—'}</b><span>最高等级</span></div></div>
    ${rl('其他形态',fl)}${rl('变身',tl)}`; }
function dexDetail(id){
  const s=SP[id]; B=null; monOpen=false; dexOpen=true; dexCur=id; const dl=dexList(), di=dl.indexOf(id); const tf0=dexTfList(id).map(x=>x.id), sgF=Object.values(typeof SGFORM!=='undefined'?SGFORM:{}).map(m=>m[id]).filter(f=>f&&SP[f]&&SPR[f]), FL=[...new Set([id,...(FORMS[id]||[]),...sgF])].filter(f=>f===id||!tf0.includes(f));   /* 带专属道具才会变的形态（谢米天空形态、起源形态、灵兽形态、剑之王……）也列在形态按钮（Kris 2026-11-27） */ if(dexForm&&!FL.includes(dexForm)) dexForm=0;   /* 变身的样子（原始回归等）只放在「变身」按钮里，不再重复列在形态按钮（Kris 2026-11-27） */ const v=dexForm||id;
  const ch=chainOf(v).map(([i,d])=>{ const par=Object.keys(EVO).find(k=>EVO[k].some(e=>e.to===i)); const e=par&&EVO[par].find(x=>x.to===i); return `<div style="margin-left:${d*14}px;display:flex;gap:8px;align-items:center;${i===v?'font-weight:700':''}"><img src="${SPR[i]}" alt="" style="width:36px;height:36px;image-rendering:pixelated"> #${i} ${SP[i][0]}${e?` <span class="muted">← ${SP[par][0]}：${evoText(e).replace(/ ×\d+$/,'')}</span>`:''}</div>`}).join('');
  const T1=TYC[SP[v][2]]||'#7ac74c', T2=TYC[SP[v][8]||SP[v][2]]||T1, own=S.dex[v]||S.dex[id]; document.documentElement.style.setProperty('--pdc1',T1); document.documentElement.style.setProperty('--pdc2',T2);
  /* 形态卡片（2026-12-18）：普通 / 地区形态 / Mega X / Mega Y / 超极巨……都是一张张卡片，点哪张就看哪张；版面不变，只换资料 */
  const fcard=(img,nm,on,attr,ok)=>`<button class="dxfc ${on?'on':''}" ${attr}><img src="${img}" alt=""><b>${nm}</b><small>${on?'正在看':ok?'✓ 已登记':'点一下查看'}</small></button>`;
  if(dexTfFor!==v){ dexTf=0; dexTfFor=v; } const TFL=dexTfList(v), tf=dexTf>0?TFL[dexTf-1]:null, tfSrc=tf?(tf.img?tf.img[dexShiny?1:0]:tf.g?SPRG[tf.g][dexShiny?2:0]:spf(tf.id,dexShiny)):null;
  const shOwn=(S.dexS||{})[v]||(S.dexS||{})[id], shBtn=`<div class="row pd-forms" aria-label="异色"><button class="btn fchip pd-shbtn ${dexShiny?'on':'alt'}" data-dshiny="1" aria-pressed="${dexShiny}">✦ 异色${shOwn?' ✓':''}</button></div>`;   /* 异色开关：打开后大图换成异色，角上的小图换成普通的 */
  /* 形态 / 变身分两栏（Kris 2026-12-23）：会一直保持的样子（地区形态、带道具的形态）放「形态」；战斗里才出现的样子（天气、现形、Mega、超极巨……）都算「变身」 */
  const fCards=FL.map(x=>fcard(x===964&&window.__palZ?(dexShiny&&__palZ[1]||__palZ[0]):spf(x,dexShiny),x===id?(x===964?'平凡形态':'普通形态'):(typeof REGFORM!=='undefined'&&REGFORM[x])?rgShort(x):SP[x][0].replace(SP[id][0],'').replace(/[（）]/g,'')||SP[x][0],x===v&&!tf,`data-dform="${x}" data-dtfi="0"`,S.dex[x])).join(''), tCards=TFL.map((x,k)=>fcard(x.img?x.img[dexShiny?1:0]:x.g?SPRG[x.g][dexShiny?2:0]:spf(x.id,dexShiny),x.nm,dexTf===k+1,`data-dtfi="${k+1}"`,x.id&&S.dex[x.id])).join('');
  const forms=FL.length>1||TFL.length?`<div class="dxforms">${FL.length>1?`<div class="md-tagh">${SP[id][0]} · 形态</div><div class="dxfcs">${fCards}</div>`:''}${TFL.length?`<div class="md-tagh${FL.length>1?' dxtfh':''}">${SP[v][0]} · 变身</div><div class="dxfcs">${FL.length>1?'':fCards}${tCards}</div><div class="muted dxfn">图鉴浏览用，不代表已经能变身</div>`:''}</div>`:'';
  const tv=tf&&tf.id&&SP[tf.id]?tf.id:v, tys=[SP[tv][2],SP[tv][8]].filter(Boolean).map(t=>`<span class="pd-ty big" style="--c:${TYC[t]||'#888'}"><i>${t}</i></span>`).join('');
  $('#battle').innerHTML=`<div class="md-head">
    <div class="md-nav"><button class="btn alt" data-m="dn:prev" aria-label="上一只">◀</button><button class="btn alt" data-m="dn:next" aria-label="下一只">▶</button>${di>=0?`<span class="muted">${di+1}/${dl.length}</span>`:''}</div>
    <div class="muted" style="text-align:center">图鉴详情</div>
    <div class="md-hact"><button class="btn alt" data-m="evoclose">关闭</button></div>
  </div>
  <div class="md-body">
   <div class="pd-top">
    <div class="pd-lcol"><div class="pd-art${dexShiny?' shiny':''}" style="--c1:${T1};--c2:${T2}"><img src="${tfSrc||(dexShiny?spf(v,true):SPR[v])}" alt="${tf?tf.nm:dexShiny?'异色':''}"><span class="pd-cnt">${tf?tf.nm:dexShiny?(shOwn?'异色已登记':'异色还没登记'):(own?'已登记':'还没登记')}</span><img class="dx-sh" src="${dexShiny?SPR[v]:spf(v,true)}" alt="${dexShiny?'普通':'异色'}" title="${dexShiny?'普通':'异色'}" data-dshiny="1" style="cursor:pointer"></div>${shBtn}</div>
    <div class="pd-mid">
      <div class="pd-id">#${String(v).padStart(3,'0')} · ${SP[v][1]} <span class="tag r${SP[v][3]}">${SP[v][10]===1?'宝宝':RARN[SP[v][3]]}</span> <span class="muted">第${SP[v][9]}代</span></div>
      <h2 class="pd-name">${SP[v][0]}</h2>
      <div class="row" style="gap:6px;flex-wrap:wrap">${tys}</div>
      <div class="muted" style="margin-top:6px">性别比例：${gRatio(id)}</div>${tf&&tf.id&&PAB[tf.id]&&PAB[tf.id][0]&&JSON.stringify(PAB[tf.id])!==JSON.stringify(PAB[v])?abDexTf(tf.id):abDex(v)}
      <div class="muted" style="margin-top:10px">进化路线</div>${pdChain(v)}
    </div>
    <div class="pd-right">
      ${dexTfStats(v,tf)}
    </div>
   </div>
   ${forms}
   <div class="pd-panels">
    <div class="pd-rstack"><section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>属性相克</header><div class="pd-pb">${mdMatch({id:tv})}</div></section>
     <section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>收集记录</header><div class="pd-pb">${dxRec(id,v,FL,TFL)}</div></section></div>
    <section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>招式</header><div class="pd-pb">${dxmHtml(v)}</div></section>
   </div>
   <div class="pd-more">${LIVE()?'':`<div class="row"><label class="muted" for="dlv">等级</label><input id="dlv" type="number" min="1" max="100" placeholder="留空=按规则" style="padding:5px 8px;border:1px solid var(--line);border-radius:6px;font:inherit;width:110px"><button class="btn" data-m="evodebug" data-id="${v}">加入牧场</button><button class="btn alt" data-m="evodebug" data-id="${v}" data-shiny="1">加入异色</button><div class="muted" style="flex-basis:100%">测试用：不填等级就和抽卡一样（有进化的 Lv5，没有的 Lv10，传说宝可梦固定 50 / 60 / 70）；填了就用你填的。</div></div>`}</div>
  </div>`;
  $('#modal').hidden=false;
  trimImgs('.pd-art>img,.pd-en img');
}

/* ---------- 玩家列表（排行榜等用，只在联机时读取） ---------- */
let PL={rows:null,me:'',at:0,loading:false,err:''};
function plLoad(force){ const Y=window.__POKEFARM_SYNC; if(!Y||PL.loading) return; if(!force&&PL.rows&&Date.now()-PL.at<60000) return; PL.loading=true;
  fetch(Y.url.replace(/save$/,'players'),{credentials:'same-origin'}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{ PL.me=j.user||''; PL.rows=(j.players||[]).filter(p=>p.u!==PL.me); PL.at=Date.now(); PL.err=''; OTHERS.length=0; OTHERS.push(...PL.rows); }).catch(e=>{ PL.err='读取失败（'+e+'）'; PL.rows=PL.rows||[]; }).finally(()=>{ PL.loading=false; if(tab==='arena'||tab==='rank'||tab==='boss'||tab==='urg') render(); }); }
const sgtStr=iso=>{ const d=new Date(Date.parse(iso)+8*3600e3); return d.toISOString().slice(5,16).replace('T',' '); };

/* PR 奖励页已移除（Kris 2026-12-08）：旧存档里的 PR 记录一起清掉 */ delete S.claimed; delete S.prs; delete S.gh; try{ localStorage.removeItem(KEY+'-gh'); localStorage.removeItem('ose.ranch.prtab'); }catch(e){}

/* ---------- boot ---------- */
$('#nextday').onclick=()=>{ dayShift++; toast('已模拟到 '+today()); render(); };
$('#dbgitems').onclick=()=>{ ['berry','candy','ball','potion','link',...EVOITEMS].forEach(k=>S.items[k]=(S.items[k]||0)+3); toast('全部道具 +3'); render(); };
$('#dbgbadge').onclick=()=>{ TR.regions.forEach((r,ri)=>{ r.gyms.forEach((g,gi)=>S.badges[ri+'-'+gi]=1); S.champ[ri]=1; }); toast('已拿到全部徽章，所有地区的冠军也算通关了'); render(); };
$('#dbghour').onclick=()=>{ ((S.farm&&S.farm.p)||[]).forEach(x=>{ if(x) x.ready-=HOUR; }); ((S.ex&&S.ex.slots)||[]).forEach(x=>{ if(x) x.ready-=HOUR; }); ((S.nur&&S.nur.slots)||[]).forEach(x=>{ if(x) x.ready-=HOUR; }); ((S.nur&&S.nur.nslots)||[]).forEach(x=>{ if(x) x.ready-=HOUR; }); render(); };
$('#dbgtm').onclick=()=>{ Object.keys(TMS).forEach(k=>S.tm[k]=1); toast('已获得全部 TM'); render(); };
/* 重置存档：清掉存档，（Console 里先把空存档推到服务器），再整页重新载入，回到「选择你的第一只宝可梦」。只换掉 S 不重载的话，矿洞 / 农场这些载入时才补的字段会缺，页面会出错（Kris 2026-10-28） */
$('#dbgmax').onclick=()=>{ if(!S.chosen||!S.mons.length) return toast('还没有宝可梦'); S.mons.forEach(m=>{ m.lv=100; m.exp=0; }); toast(`${S.mons.length} 只宝可梦都升到 Lv100 了`); save(); render(); };   /* 直接设成 Lv100，不弹学习技能的提示 */
function fxTest(mid,monId,title){ if(!S.chosen) return toast('先选一只宝可梦'); S.mons=S.mons.filter(x=>!x.test); const mv=[mid,33,52,10], m={uid:S.nuid++,id:monId,lv:80,exp:0,g:'M',mv,test:1}; S.mons.push(m); const old=S.team.slice(); S.team=[m.uid,...old.filter(u=>u!==m.uid&&S.mons.some(x=>x.uid===u&&!x.test))].slice(0,6);   /* 测试时也带上自己的队伍，可以换宝可梦（Kris 2026-11-04） */
  startBattle({kind:'wild',noPop:true,title:'特效测试 · '+title,foe:{id:143,lv:100},foes:[{id:143,lv:100,hpm:4}]}); S.team=old; if(B){ B.mvs=mv.slice(); B.pp=[99,99,99,99]; bRender(); } }   /* noPop：不弹「选队伍」的窗口，直接用这只测试用的宝可梦 */
/* 极巨招式测试：宝可梦已经极巨化，带一个这个属性的攻击招式；超极巨招式用对应的宝可梦（Kris 2026-11-03） */
function fxTestMax(ty,monId,title){ if(!S.chosen) return toast('先选一只宝可梦'); const x=FXLIST.find(y=>y[0]===ty&&MV[y[1]]&&MV[y[1]][2]>0)||FXLIST.find(y=>MV[y[1]]&&MV[y[1]][1]===ty&&MV[y[1]][2]>0); if(!x) return toast('没有可用的 '+ty+' 系攻击招式');
  S.mons=S.mons.filter(t=>!t.test); const mv=[x[1],33,52,10], m={uid:S.nuid++,id:monId,lv:80,exp:0,g:'M',mv,test:1}; S.mons.push(m); const old=S.team.slice(); S.team=[m.uid,...old.filter(u=>u!==m.uid&&S.mons.some(x=>x.uid===u&&!x.test))].slice(0,6);   /* 测试时也带上自己的队伍，可以换宝可梦（Kris 2026-11-04） */
  startBattle({kind:'wild',noPop:true,title:'极巨招式测试 · '+title,foe:{id:143,lv:100},foes:[{id:143,lv:100,hpm:4}]}); S.team=old;
  if(B){ B.mvs=mv.slice(); B.pp=[99,99,99,99]; B.gu[m.uid]='dyn'; B.dyn=3; B.mx=Math.floor(B.mx*1.5); B.mh=Math.floor(B.mh*1.5); bRender(); } }
/* Z 招式测试（Kris 2026-11-06）：带好纯晶 → 开场自动开 Z 力量 → 第一个技能就是这个 Z 招式 */
function fxTestZ(key){ if(!S.chosen) return toast('先选一只宝可梦'); const z=ZC[key]; if(!z) return; const ty=z.t;
  const pick=id=>{ const L=(initMoves?initMoves(id,80):[]).filter(x=>MV[x]&&MV[x][1]===ty&&MV[x][2]>0); return L[0]; };
  const id=z.sp?z.sp[0]:((typeof FXTMON!=='undefined'&&FXTMON[ty])||149);
  const x=FXLIST.find(y=>y[0]===ty&&MV[y[1]]&&MV[y[1]][2]>0), m0=(z.sp&&pick(id))||(x&&x[1])||Object.keys(MV).map(Number).find(i=>MV[i][1]===ty&&MV[i][2]>=60);
  if(!m0) return toast('没有可用的 '+ty+' 系攻击招式');
  S.mons=S.mons.filter(t=>!t.test); S.nuid=Math.max(S.nuid||0,...S.mons.map(t=>t.uid+1)); const mv=[m0,...[33,52,55,84,10,93].filter(i=>MV[i]&&MV[i][1]!==ty).slice(0,3)], m={uid:S.nuid++,id,lv:80,exp:0,g:'M',mv,test:1,gimmick:'z',held:key};   /* 其他三个技能用别的属性，只有第一个会变成 Z 招式 */
  S.items.zring=Math.max(1,S.items.zring||0); S.mons.push(m); const old=S.team.slice(); S.team=[m.uid,...old.filter(u=>u!==m.uid&&S.mons.some(t=>t.uid===u&&!t.test))].slice(0,6);
  startBattle({kind:'wild',noPop:true,title:'Z招式测试 · '+(z.mv||ZN[ty]||z.n),foe:{id:143,lv:100},foes:[{id:143,lv:100,hpm:4}]}); S.team=old;
  const b=B; if(!b) return; b.mvs=mv.slice(); b.pp=[99,99,99,99]; bRender();
  setTimeout(()=>{ if(B!==b||b.over) return; bGimmick('z'); },400); }
const FXLIST=[['火',126,6,'大字爆'],['水',56,9,'水炮'],['草',437,3,'飞叶风暴'],['一般',63,128,'破坏光线'],['格斗',223,68,'爆裂拳'],['飞行',403,18,'空气斩'],['毒',188,89,'污泥炸弹'],['地面',89,112,'地震'],['岩石',157,76,'岩崩'],['虫',405,15,'虫鸣'],['幽灵',247,94,'暗影球'],['钢',232,212,'金属爪'],['电',85,25,'十万伏特'],['超能力',94,65,'精神强念'],['冰',58,131,'冰冻光束'],['龙',406,149,'龙之波动'],['恶',242,229,'咬碎'],['妖精',585,36,'月亮之力'],['龙',459,483,'时光咆哮（迪亚卢卡）'],['龙',460,484,'亚空裂斩（帕路奇亚）'],['水',352,9,'水之波动'],['恶',399,229,'恶之波动'],['格斗',396,448,'波导弹'],['草',412,3,'能量球'],['电',351,25,'电击波'],['毒',482,89,'污泥波'],['龙',200,149,'逆鳞'],['龙',225,149,'龙息'],['龙',239,149,'龙卷风'],['龙',337,149,'龙爪'],['龙',434,149,'流星群'],['龙',525,149,'龙尾'],['龙',530,149,'二连劈'],['龙',687,149,'核心惩罚者'],['龙',691,149,'鳞片噪音'],['龙',744,149,'极巨炮'],['龙',751,149,'龙箭'],['龙',784,149,'广域破坏'],['龙',795,149,'无极光束'],['龙',799,149,'鳞射'],['龙',856,149,'上菜'],['龙',862,149,'巨剑突击'],['龙',907,149,'随机光'],['飞行',620,384,'画龙点睛（烈空坐）']];
$('#dbgfxsel').innerHTML=FXLIST.map((x,i)=>`<option value="${i}">${x[0]}系：${x[3]}</option>`).join('');
$('#dbgfxgo').onclick=()=>{ const x=FXLIST[+$('#dbgfxsel').value||0]; fxTest(x[1],x[2],x[3]); };
$('#reset').onclick=async()=>{ try{localStorage.removeItem(KEY)}catch(e){} const f=fresh(); f.tm={}; const Y=window.__POKEFARM_SYNC;
  if(Y){ toast('正在重置…'); clearTimeout(syncTm); syncBusy=true;   /* 页面上的 S 先不动，直接把空存档推到服务器（别的设备改过存档时 rev 对不上，取最新的 rev 再推一次） */
    for(let k=0;k<2;k++){ try{ const r=await fetch(Y.url,{method:'PUT',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({baseRev:Y.rev(),data:f})});
      if(r.ok){ const j=await r.json(); Y.setRev(j.rev); break; }
      if(r.status===409){ const m=await fetch(Y.url+'?meta=1',{credentials:'same-origin'}); if(m.ok){ const j=await m.json(); Y.setRev(j.rev); } } else break; }catch(e){ break; } } }
  try{ history.scrollRestoration='manual'; history.replaceState(null,'',location.pathname+location.search); }catch(e){} location.reload(); };

/* 存档备份（导出 / 导入）：Kris 2026-12-05 要求从训练家卡片移除；顺便清掉它记「上次备份时间」的本机资料 */
try{ localStorage.removeItem(KEY+'-bak'); }catch(e){}

});
__PART('16-dex#2',function(){
const HEROES=[['red','男','关都'],['leaf','女','关都'],['ethan','男','城都'],['lyra','女','城都'],['brendan','男','丰缘'],['may','女','丰缘'],['lucas','男','神奥'],['dawn','女','神奥']];
/* 存档里是已经移除的主角（合众以后那批，Kris 2026-12-26 移除：没有背面丢球图）：换回同性别的关都主角 */ try{ if(S&&S.hero&&!HEROES.some(h=>h[0]===S.hero)) S.hero=['hilda','rosa','serena','selene','gloria','juliana','kris'].includes(S.hero)?'leaf':'red'; }catch(e){}
const CONSOLE_USER={name:'训练家'};
/* 训练家改名（Kris 2026-12-24）：S.tname 有设就用自己取的名字（盖过默认 / Console 帐号名） */
try{ if(S&&S.tname) CONSOLE_USER.name=S.tname; }catch(e){}
try{ fetch('/api/members/me',{credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(m=>{ if(m&&(m.name||m.username)){ if(!(S&&S.tname)) CONSOLE_USER.name=m.name||m.username; try{ render(); }catch(e){} } }).catch(()=>{}); }catch(e){}   /* 正式版：读 Console 登录账号的名字，头像读 Lark 头像 */
S.tl=S.tl||5; S.tx=S.tx||0; if(!S.tlv){ S.tlv=1; if(S.tl<5){ S.tl=5; S.tx=0; } }   /* 训练家 5 级开始（Kris 2026-10-24） */ S.hero=S.hero||'red'; S.start=S.start||today(); S.play=S.play||0; S.seen=S.seen||{};
setInterval(()=>{ if(S.chosen&&!document.hidden){ S.play+=5; if(tab==='card'){ const e=$('#tcplay'); if(e) e.textContent=playStr(); } } },5000);
const playStr=()=>{ const m=Math.floor(S.play/60); return `${Math.floor(m/60)} 小时 ${String(m%60).padStart(2,'0')} 分`; };
function tcStars(){
  const gyms=TR.regions.reduce((a,r)=>a+r.gyms.length,0), badges=Object.keys(S.badges||{}).length, caught=Object.keys(S.dex||{}).filter(i=>+i<=1025).length, shiny=Object.keys(S.dexS||{}).filter(i=>+i<=1025).length;
  const c=[['冠军','通关任意一个地区的四天王，成为冠军',champCount()>=1,`${champCount()}/${TR.regions.length} 地区`],
   ['图鉴','全国图鉴集齐：1025 只都捉到过',caught>=1025,`${caught}/1025`],
   ['徽章','集齐全部地区的道馆徽章',badges>=gyms,`${badges}/${gyms}`],
   ['传奇','击败全部传奇训练家',Object.keys(S.legendBeat||{}).length>=TR.legend.length,`${Object.keys(S.legendBeat||{}).length}/${TR.legend.length}`],
   ['异色','收集 100 种异色宝可梦',shiny>=100,`${shiny}/100`]];
  const n0=c.filter(x=>x[2]).length; return {list:c,n:Math.min(5,n0+(S.dbgStar||0))};
}
function rLocked(){ const need=FEAT[tab]; $('#main').innerHTML=`<section class="panel"><div class="card"><h2>${TABNAME[tab]}</h2><div style="text-align:center;margin:14px 0"><b style="font:22px var(--pix)">训练家 Lv${need} 开放</b></div><div class="muted" style="text-align:center">你现在是训练家 Lv${S.tl}。签到、每日任务、对战和捕捉都能得到训练家经验。</div></div></section>`; }
$('#dbgtl').onclick=()=>{ S.tl=Math.min(100,S.tl+10); S.tx=0; toast('训练家升到 Lv'+S.tl); render(); };

/* ---------- 农场（Kris 2026-10-24）---------- */
S.farm=S.farm||{p:[]};
/* 农场 10 块地：默认 3 块，第 4 块起用金币购买；地力升级也只花金币（Kris 2026-10-26）。旧存档按原来已开放的块数换算成已购买 */
const FARM_BASE=3, FARM_MAX=10, FARM_BUY=[500,1200,2500,5000,9000,15000,25000];
{ const f=S.farm; if(f.bought===undefined){ let old=0; for(let i=0;i<12;i++) if((i<4?8:8+4*(i-3))<=(S.tl||1)) old++; f.bought=Math.max(0,Math.min(FARM_BUY.length,old-FARM_BASE)); } if(f.p.length>FARM_MAX) f.p.length=FARM_MAX; }
const nPlots=()=>FARM_BASE+Math.min(FARM_BUY.length,S.farm.bought||0);
const FARM_BULK={harv:12,plant:16,water:20};
const PLV_NEED=[0,0,0,0,0,0], PLV_COST=[0,0,400,900,1800,3500];
const plv=i=>(S.farm.lv&&S.farm.lv[i])||1;
const PLAIN_SEED=['br_oran','br_cheri','br_chesto','br_pecha','br_rawst'];
const plainSeed=()=>{ const l=PLAIN_SEED.filter(k=>!BICOND[k]||biOK(k)); return l[Math.floor(Math.random()*l.length)]; };
let farmSel='br_oran';

});
__PART('16-dex#3',function(){
/* 农场地块显示树果树（Kris 2026-11-20）：刚种下是种子 → 发芽 → 长高 → 开花 → 结果（结果了轻轻摇）。跟着成熟进度每秒更新阶段，不用重画整页 */
const btStage=(ready,total)=>{ const p=1-(ready-Date.now())/total; return p>=1?4:p<.15?0:p<.4?1:p<.7?2:3; };
const btHtml=(k,ready,total)=>{ if(!BTREE[k]) return plantSvg(ready<=Date.now()?2:0); const st=btStage(ready,total);
  return `<div class="btree ${st===4?'ripe':''}" data-btk="${k}" data-btr="${ready}" data-btd="${total}" data-bts="${st}" style="${btStyle(k,st)}" aria-hidden="true"></div>`; };
const btStyle=(k,st)=>st===0?`background-image:url(data:image/png;base64,${BTREE.seed});background-size:64px 112px;background-position:0 0`:`background-image:url(data:image/png;base64,${BTREE[k]});background-size:256px 448px;background-position:0 ${-(st-1)*112}px`;
setInterval(()=>{ document.querySelectorAll('.btree[data-btk]').forEach(e=>{ const st=btStage(+e.dataset.btr,+e.dataset.btd); if(+e.dataset.bts===st) return; e.dataset.bts=st; e.classList.toggle('ripe',st===4); e.setAttribute('style',btStyle(e.dataset.btk,st)); }); },1000);
const plantSvg=st=>`<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><ellipse cx="22" cy="37" rx="15" ry="5" fill="#5e4326"/>${st===3?'':st===0?'<path d="M22 36v-8" stroke="#3f8a43" stroke-width="3"/><ellipse cx="17" cy="27" rx="5" ry="3" fill="#6ec06a"/><ellipse cx="27" cy="26" rx="5" ry="3" fill="#6ec06a"/>':st===1?'<path d="M22 36v-14" stroke="#3f8a43" stroke-width="3"/><ellipse cx="14" cy="26" rx="7" ry="4" fill="#5cb85c"/><ellipse cx="30" cy="22" rx="7" ry="4" fill="#5cb85c"/><ellipse cx="22" cy="17" rx="6" ry="4" fill="#6ec06a"/>':'<rect x="19" y="22" width="6" height="15" fill="#6b4a2b"/><circle cx="22" cy="16" r="13" fill="#2f6b34"/><circle cx="15" cy="12" r="7" fill="#3f8a43"/><circle cx="14" cy="18" r="3" fill="#e0494a"/><circle cx="26" cy="12" r="3" fill="#e0494a"/><circle cx="29" cy="20" r="3" fill="#e0494a"/>'}</svg>`;
/* 树果成熟时间按小时算（Kris 2026-10-30）：橙橙果 1 小时……越稀有的越久 */
const BERRY_H={br_oran:1,br_persim:1,br_cheri:1,br_rawst:2,br_chesto:2,br_sitrus:2,br_leppa:2,br_figy:3,br_pecha:3,br_wiki:4,br_aspear:4,br_liechi:5,br_ganlon:5,br_salac:5,br_lum:6,br_mago:6,br_lansat:6,br_aguav:8,br_starf:8,br_iapapa:12,br_pomeg:3,br_kelpsy:3,br_qualot:3,br_hondew:3,br_grepa:3,br_tamato:3};
const berryMs=(k,i)=>(BERRY_H[k]||2)*3600000*(1-.08*((i==null?1:plv(i))-1));
const fmtT=ms=>{ const s=Math.max(0,Math.ceil(ms/1000)); return s>=3600?`${Math.floor(s/3600)} 小时 ${Math.floor(s%3600/60)} 分`:s>=60?`${Math.floor(s/60)} 分 ${s%60} 秒`:`${s} 秒`; };
document.addEventListener('click',e=>{ if(tab!=='farm') return; const t=e.target.closest&&e.target.closest('#fselb,[data-fpick]'); if(!t) return;
  if(t.id==='fselb'){ const seeds=['berry',...Object.keys(BERRY)].filter(k=>(S.items[k]||0)>0);
    showRes({title:'选择要种的树果',body:`<div class="fpkg" role="listbox" aria-label="树果">${seeds.map(k=>`<button type="button" class="fpk${farmSel===k?' on':''}" data-fpick="${k}" role="option" aria-selected="${farmSel===k}" title="${BERRY[k]?BERRY[k].d:'随机长出橙橙、樱子、零余、桃桃、莓莓'}">${iImg(k,32)}<span><b>${ITEMS[k][0]}</b><small>×${(S.items[k]||0).toLocaleString()}${BERRY[k]?' · '+BERRY_H[k]+' 小时':' · 随机'}</small></span></button>`).join('')}</div>`,actions:[]});   /* 右上角有「关闭」 */
    const on=document.querySelector('#gpop .fpk.on'); if(on) on.scrollIntoView({block:'nearest'}); return; }
  farmSel=t.dataset.fpick; if(S.farm.autoOn) S.farm.autoK=farmSel; save(); $('#gpop').hidden=true; rFarm(); });   /* 选好只改有变化的地方（画面对比着改） */

});
