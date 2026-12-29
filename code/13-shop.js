/* 我的宝可梦牧场 · 商场、出售
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('13-shop#1',function(){
function dealsFor(){ if(S.deals&&S.deals.day===today()){ S.deals.list.forEach(d=>{ if(d.bought) return; if(itemRar(d.k)===3&&d.n>1){ d.n=1; } const f=priceOf(d.k)*d.n; if(f!==d.full){ const r=d.price/d.full; d.full=f; d.price=Math.max(1,Math.round(f*r)); } }); return; }   /* 价格改过：今天还没买的特惠跟着商场价重算，折扣不变 */ const keys=Object.keys(ITEMS).filter(k=>!['megaring','dynaband','teraorb','zring','tm','zc_ultranecrozium-z'].includes(k)&&(PRICE2[k]||BALLPRICE[k]||ITEMPRICE[k]||(EVOITEMS.includes(k)))&&!unlockText(k)&&!(k.startsWith('b_')&&!BALLPRICE[k])); const list=[]; const used=new Set();
  while(list.length<6&&used.size<keys.length){ const k=keys[Math.floor(Math.random()*keys.length)]; if(used.has(k)) continue; if(noShop(k)&&(list.some(d=>noShop(d.k))||Math.random()<.85)) continue;   /* 商场不卖的超级石、专属 Z 纯晶：特惠只偶尔出现，一天最多 1 件（Kris 2026-12-28） */ if(itemRar(k)===3&&(list.some(d=>itemRar(d.k)===3)||Math.random()<.8)) continue;   /* 传说道具每天最多 1 件，而且不常出（超级石数量多，不压低会占满特惠） */ used.add(k); const n=(k.startsWith('ms_')||k.startsWith('zc_')||/^i\d/.test(k)||itemRar(k)>=2)?1:[3,5,5,10][Math.floor(Math.random()*4)], full=priceOf(k)*n, price=Math.max(1,Math.round(full*(.45+Math.random()*.3))); list.push({k,n,full,price,bought:0}); }
  S.deals={day:today(),list}; }
/* ---------- 商场：购买 / 出售（Kris 2026-10-30）：出售背包里的道具换金币。普通道具按商场价的一半收购；传说道具（超级石、特性胶囊、石板、宝石、粘糕等）一律 25000；手环 / 腕带这类关键道具不收 ---------- */
let shopMode='buy', sellF=-1;
const sellPrice=k=>{ if(!ITEMS[k]||NOSELL.includes(k)||PLATES[k]||MOCHI[k]||GEMS[k]||MINTS[k]||SIGN[k]) return 0;   /* 石板、粘糕、宝石不能卖；其他一律按商场价的一半收购（Kris 2026-10-30） */ const v=priceOf(k); return Math.max(1,Math.floor((v&&isFinite(v)?v:100)/2)); };
const sellList=()=>Object.keys(ITEMS).filter(k=>(S.items[k]||0)>0&&sellPrice(k)>0&&!ilocked(k));   /* 锁定的不卖 */
/* 数量输入框 + 购买 / 出售按钮（Kris 2026-10-30）：自己填数量，按钮上的总价跟着变 */
const qtyOf=(b,max)=>{ const inp=b.parentNode.querySelector('.qty'); let n=Math.floor(+(inp&&inp.value)||1); return Math.max(1,Math.min(max||999,n)); };
const qtyBuy=(k,pr)=>`<input type="number" class="qty" min="1" max="999" value="1" inputmode="numeric" aria-label="购买数量"><button class="btn" data-buyq="${k}" data-pr="${pr}" ${S.coins>=pr?'':'disabled'}>购买 ${coinIcon(14)}<span class="qp">${pr.toLocaleString()}</span></button>`;
$('#main').addEventListener('input',e=>{ const inp=e.target.closest('.qty'); if(!inp) return; const b=inp.parentNode.querySelector('[data-buyq]'); if(!b) return; const max=+inp.max||999, n=Math.max(1,Math.min(max,Math.floor(+inp.value||1))), tot=(+b.dataset.pr)*n, q=b.querySelector('.qp'); if(q) q.textContent=tot.toLocaleString(); b.disabled=S.coins<tot; });
$('#main').addEventListener('change',e=>{ const inp=e.target.closest('.qty'); if(!inp) return; const max=+inp.max||999; inp.value=Math.max(1,Math.min(max,Math.floor(+inp.value||1))); });
$('#main').addEventListener('click',e=>{ const b=e.target.closest('[data-buyq]'); if(!b) return; const k=b.dataset.buyq, n=qtyOf(b,999);
  if(RARE[k]) return toast('神奇糖果是稀有道具，商场不卖'); if(noShop(k)) return toast('这个商场不卖'); const ul=unlockText(k); if(ul) return toast(ul); const p=priceOf(k)*n; if(!pay(p)) return; S.items[k]=(S.items[k]||0)+n; toast(`买了 ${ITEMS[k][0]} ×${n}`); refresh(); });
function rShop(){
  const row=(l,r)=>`<div class="item"><div class="l">${rowImg(l)}<div style="min-width:0">${l}</div></div><div class="row">${r}</div></div>`;
  const buyRow=k=>{ const pr=priceOf(k), ul=unlockText(k), bv=BERRY[k]; return row(`<b>${ITEMS[k][0]}</b> <span class="muted">持有 ${S.items[k]||0}</span><div class="muted">${ITEMS[k][1]}${bv?` · 生长 ${BERRY_H[k]||2} 小时`:''}</div>`, ul?`<span class="tag">${ul}</span>`:qtyBuy(k,pr)); };
  let body='';
  if(shopMode==='sell') body=sellBody(row);
  else if(shopTab==='items'){
    body=`<div class="card"><h2>道具</h2><div class="list">${Object.keys(ITEMPRICE).filter(k=>k!=='center').map(k=>row(`<b>${ITEMS[k][0]}</b> <span class="muted">持有 ${S.items[k]||0}</span><div class="muted">${ITEMS[k][1]}</div>`,qtyBuy(k,priceOf(k)))).join('')}</div></div>`;
  } else if(shopTab==='deal'){
    dealsFor();
    body=`<div class="card"><h2>每日特惠</h2><div class="muted" style="margin-bottom:8px">每天换一批，每件只能买一次。已买了 ${S.deals.list.filter(d=>d.bought).length}/${S.deals.list.length} 件。</div><div class="list">${S.deals.list.map((d,i)=>row(`<b>${ITEMS[d.k][0]}${d.n>1?' ×'+d.n:''}</b> <span class="tag" style="color:${RARC[itemRar(d.k)]};border-color:${RARC[itemRar(d.k)]}">${RAR4[itemRar(d.k)]}</span> <span class="tag r4">${Math.round(d.price/d.full*100)}%</span><div class="muted">${ITEMS[d.k][1]} · 原价 <s>${d.full}</s> 特价 <b>${d.price}</b></div>`,d.bought?'<span class="tag">已买</span>':`<button class="btn" data-deal="${i}" ${S.coins>=d.price?'':'disabled'}>买 ${coinIcon(14)}${d.price}</button>`)).join('')}</div></div>`;
  } else if(shopTab==='med'){
    body=`<div class="card"><h2>药品</h2><div class="muted" style="margin-bottom:8px">战斗道具要通关条件够了才能买（见指南「等级开放」）。经验糖果不受限制。</div><div class="list">${['berry','potion','abcap','pp_up','pp_max',...VIT_K,...Object.keys(MED)].map(buyRow).join('')}</div></div>`;
  } else if(shopTab==='berry'){
    body=`<div class="card"><h2>树果</h2><div class="muted" style="margin-bottom:8px">树果可以直接用，也可以拿到「农场」种出更多。</div><div class="list">${Object.keys(BERRY).map(buyRow).join('')}</div></div>`;
  } else if(shopTab==='hold'){   /* 携带道具：火焰宝珠、剧毒宝珠、红线、生命宝珠（Kris 2026-11-04） */
    body=`<div class="card"><h2>携带道具</h2><div class="muted" style="margin-bottom:8px">让宝可梦携带（背包「携带道具」或宝可梦详情里选），战斗里自动起作用；和超级石 / Z 纯晶占同一个位置，一只只能带一个。</div><div class="list">${[...Object.keys(HOLDI),...Object.keys(HDBR_RES),'br_petaya','br_apicot','br_jaboca','br_rowap'].map(buyRow).join('')}</div></div>`;
  } else if(shopTab==='zc'){
    body=`<div class="card"><h2>Z 纯晶</h2><div class="muted" style="margin-bottom:8px">对应属性的技能变 Z 招式，要搭配 Z 手环。专属 Z 纯晶商场不卖：抽道具、宝箱、矿洞和超稀有自选券能拿到。</div><div class="list">${Object.keys(ZC).filter(k=>!noShop(k)).map(buyRow).join('')}</div></div>`;
  } else if(shopTab==='ball'){
    body=`<div class="card"><h2>精灵球</h2><div class="muted" style="margin-bottom:8px">一共 ${BALLS.length} 种。大师球、起源球、贵重球、公园球不卖，只能在别处得到。</div><div class="list">${BALLS.map(x=>row(`<b>${x.n}</b> <span class="muted">持有 ${S.items[x.k]||0}</span><div class="muted">${x.d}</div>`,BALLPRICE[x.k]?qtyBuy(x.k,priceOf(x.k)):'<span class="tag">非卖品</span>')).join('')}</div></div>`;
  } else if(shopTab==='evo'){
    body=`<div class="card"><h2>进化道具</h2><div class="muted" style="margin-bottom:8px">进化之石 4000 金币，其他进化道具 6000 金币。</div><div class="list">${['link',...EVOITEMS].map(k=>row(`<b>${ITEMS[k][0]}</b> <span class="muted">持有 ${S.items[k]||0}</span>`,qtyBuy(k,priceOf(k)))).join('')}</div></div>`;
  } else {
    const L=Object.keys(TMS).map(Number).sort((a,b)=>a-b).filter(n=>!shopF.t||MV[TMS[n]][1]===shopF.t);
    body=`<div class="card"><h2>技能机器 TM</h2><div class="muted" style="margin-bottom:8px">价格 = 3000 + 威力 × 50（变化招式 5000）。TM 买一次可以反复使用。${TEST?'测试模式下所有 TM 都已经拥有。':''}</div><div class="row" style="margin-bottom:8px"><select id="stt" style="padding:5px;border-radius:6px;border:1px solid var(--line);font:inherit" aria-label="属性"><option value="">全部属性</option>${TYPES.map(t=>`<option ${shopF.t===t?'selected':''}>${t}</option>`).join('')}</select><span class="muted">共 ${L.length} 个</span></div>
    <div class="list">${L.slice(0,shopF.n).map(n=>row(`<b>TM${String(n).padStart(2,'0')} ${MV[TMS[n]][0]}</b><div class="muted">${mvLine(TMS[n])}${mvDescTg(TMS[n])}</div>${mvDescBox(TMS[n])}`,S.tm[n]?'<span class="tag">已拥有</span>':`<button class="btn" data-buy="tm:${n}" ${S.coins>=tmPrice(n)?'':'disabled'}>购买 ${tmPrice(n)}</button>`)).join('')}</div>${L.length>shopF.n?'<div class="row" style="margin-top:8px"><button class="btn alt" id="stmore">再显示 40 个</button></div>':''}</div>`;
  }
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh"><div class="xart" style="background-image:url(${XART.shop})"></div><h2 class="xt">商场</h2><div class="muted">你有 <b>${S.coins}</b> 金币。${TEST?'测试模式下金币会自动补满。':''}</div><div class="row" style="margin-top:10px" role="tablist">${[['buy','购买'],['sell','出售']].map(([k,n])=>`<button class="btn ${shopMode===k?'':'alt'}" data-sm="${k}" style="min-width:96px;justify-content:center">${n}</button>`).join('')}</div>${shopMode==='buy'?`<div class="row" style="margin-top:10px">${SHOPTABS.map(([k,n])=>`<button class="btn fchip ${shopTab===k?'on':'alt'}" data-st2="${k}">${n}</button>`).join('')}</div>`:''}</div>${body}</section>`;
  document.querySelectorAll('[data-sm]').forEach(b=>b.onclick=()=>{ shopMode=b.dataset.sm; rShop(); });
  document.querySelectorAll('[data-st2]').forEach(b=>b.onclick=()=>{ shopTab=b.dataset.st2; shopF.n=40; rShop(); });
  if($('#stt')) $('#stt').onchange=e=>{ shopF.t=e.target.value; shopF.n=40; rShop(); }; if($('#stmore')) $('#stmore').onclick=()=>{ shopF.n+=40; rShop(); };
}

/* ---------- 商场改版 2（Kris 2026-12-27）：左边商品列表（紧凑卡片：图、名称、稀有度、单价、持有）+ 右边商品详情（大图、说明、持有、数量、总价、立即购买），
   右边跟着画面固定；切换商品淡入；数量 1 / 5 / 10 / 最大、− / ＋；每次购买都弹确认窗（数量、总价、买完剩多少）；金币不够显示还差多少；
   已买完 / 未解锁 / 非卖品是灰色；每日特惠显示限购和刷新倒计时。手机上点商品从底部弹出详情面板。
   出售也一样：左边选道具，右边详情（收购价、数量、立即出售 / 加入清单），下面是出售清单（一次卖多种）。
   商品资料从原本的行读出来（rShop 的分页内容不变）；购买、出售后只更新变动的地方，不整页重画 ---------- */
let sellCart={}, SHSEL={}, SHN=1, SLSEL=null, SLN=1, SHD=[];
const shMob=()=>matchMedia('(max-width:760px)').matches;
const shLeft=()=>{ const n=new Date(Date.now()+8*3600e3), ms=864e5-(n.getTime()%864e5), h=Math.floor(ms/36e5), m=Math.floor(ms%36e5/6e4), s2=Math.floor(ms%6e4/1e3); return `${h}:${String(m).padStart(2,'0')}:${String(s2).padStart(2,'0')}`; };
setInterval(()=>{ document.querySelectorAll('[data-shcd]').forEach(e=>e.textContent=shLeft()); },1000);
/* 从原本的一行（.item）读出商品资料 */
function shRead(it,i){ const b=it.querySelector('.l b'), raw=b?b.textContent.trim():'', name=raw.replace(/\s*×\s*\d+$/,''), K=bagCellKey(name), img=it.querySelector('.l>img, .l>svg'),
    desc=[...it.querySelectorAll('.l div.muted')].map(x=>x.innerHTML).filter(Boolean)[0]||'', act=it.querySelector(':scope>.row'), bt=act&&act.querySelector('button'), tag=act&&!bt&&act.querySelector('.tag'), qi=act&&act.querySelector('.qty');
  const deal=shopTab==='deal'?S.deals.list[i]:null, tm=/^TM\d+/.test(raw)?parseInt(raw.slice(2),10):null;
  const price=deal?deal.price:bt&&bt.dataset.pr?+bt.dataset.pr:tm!=null?tmPrice(tm):null;
  const tt=tag?tag.textContent.trim():'', st=bt?'ok':tt==='已买'?'sold':tt==='已拥有'?'own':tt==='非卖品'?'nosale':'lock';
  return {i,raw:raw.replace(/^TM(\d+)/,'TM$1 ').replace(/\s+/,' '),k:K.k,r:K.r,tm,deal,price,st,why:tt,multi:!!qi,img:img?img.outerHTML.replace(/width="\d+"|height="\d+"/g,''):'',
    desc:desc.replace(/ · 原价.*$/,'').replace(/\s*<button[^>]*data-mvd[^>]*>[\s\S]*?<\/button>/,''),ext:(it.querySelector('.mvdd')||{}).outerHTML?it.querySelector('.mvdd').outerHTML.replace(/\shidden(="[^"]*")?/,'').replace('class="mvdd"','class="mvdd shmvd"'):'',   /* 商场详情里 TM 说明直接显示，不用点开（Kris 2026-12-27） */have:K.k?(S.items[K.k]||0):null}; }
const shRow=(x,on,attr)=>`<button type="button" class="shrow r${x.r}${on?' on':''}${x.st==='ok'?'':' dim'}" ${attr}="${x.i!=null?x.i:x.k}" style="--rc:${RARC[x.r]}" aria-pressed="${on}"><span class="shri">${x.img}</span><span class="shrn"><b>${x.raw}</b><small><span class="shrr">${RAR4[x.r]}</span>${x.have!=null?`持有 ${x.have.toLocaleString()}`:x.tm!=null?(x.st==='own'?'已拥有':'未拥有'):''}</small></span><span class="shrp">${x.deal?`<s>${x.deal.full.toLocaleString()}</s>`:''}${x.price!=null?`<b>${coinIcon(13)}${x.price.toLocaleString()}</b>`:''}${x.st!=='ok'?`<em>${x.st==='sold'?'已买':x.st==='own'?'已拥有':x.st==='nosale'?'非卖品':'未解锁'}</em>`:''}</span>${x.deal&&x.st==='ok'?`<i class="shoff2">-${Math.round(100-x.deal.price/x.deal.full*100)}%</i>`:''}</button>`;
const shMax=x=>x.multi?Math.max(1,Math.min(999,Math.floor(S.coins/Math.max(1,x.price)))):1;
function shDetHtml(x){ if(!x) return '<div class="muted shdemp">点左边的商品看详情。</div>';
  const n=x.multi?Math.max(1,Math.min(999,SHN)):1, tot=(x.price||0)*n, left=S.coins-tot, short=tot-S.coins;
  const info=x.tm!=null?`<div class="shdesc">${x.desc}</div>${x.ext}`:`<div class="shdesc">${x.desc||'—'}</div>`;
  const dealH=x.deal?`<div class="shdeal"><span>原价 <s>${x.deal.full.toLocaleString()}</s> · 特价 <b>${x.deal.price.toLocaleString()}</b>（${Math.round(100-x.deal.price/x.deal.full*100)}% OFF）</span><span>限购 1 次${x.st==='sold'?' · 今天已买':''} · <span data-shcd>${shLeft()}</span> 后刷新</span></div>`:'';
  const buy=x.st!=='ok'?`<div class="shno">${x.st==='sold'?'今天的特惠已经买过了，明天会换一批。':x.st==='own'?'已经拥有这个 TM，买一次就能反复使用。':x.st==='nosale'?'非卖品，只能在别处得到。':(x.why||'还没解锁')}</div>`
    :`${x.multi?`<div class="shqty"><span class="shql">数量</span><span class="shqq">${[1,5,10].map(v=>`<button type="button" data-shn="${v}" class="${n===v?'on':''}">${v}</button>`).join('')}<button type="button" data-shn="max" class="${n===shMax(x)&&n>10?'on':''}">最大</button></span><span class="crstep"><button type="button" data-shn="-1" ${n<=1?'disabled':''}>−</button><input type="text" inputmode="numeric" value="${n}" data-shnv aria-label="购买数量"><button type="button" data-shn="+1" ${n>=999?'disabled':''}>＋</button></span></div>`:''}
      <div class="shsum"><div><span>单价</span><b>${coinIcon(13)}${x.price.toLocaleString()}</b></div><div><span>总价</span><b class="shbig">${coinIcon(18)}${tot.toLocaleString()}</b></div><div><span>你有</span><b>${S.coins.toLocaleString()}</b></div><div><span>买完剩</span><b class="${left<0?'neg':''}">${left<0?'—':left.toLocaleString()}</b></div></div>
      <button type="button" class="btn big shgo" data-shgo ${short>0?'disabled':''}>${short>0?`金币不足，还差 ${short.toLocaleString()}`:'立即购买'}</button>`;
  return `<div class="shdet"><div class="shdh"><span class="shdi r${x.r}" style="--rc:${RARC[x.r]}">${x.img}</span><div><h3>${x.raw}</h3><div class="shdt"><span class="tag" style="color:${RARC[x.r]};border-color:${RARC[x.r]}">${RAR4[x.r]}</span>${x.have!=null?`<span>持有 <b>${x.have.toLocaleString()}</b></span>`:x.tm!=null?`<span>${x.st==='own'?'已拥有':'未拥有'}</span>`:''}</div></div></div>${dealH}<div class="shdsec"><h4>说明</h4>${info}</div>${buy}</div>`; }
function shDetPut(fade){ const x=SHD[SHSEL[shopTab]], h=shDetHtml(x);
  const box=document.getElementById('shdet'); if(box){ box.innerHTML=h; if(fade){ box.classList.remove('shfade'); void box.offsetWidth; box.classList.add('shfade'); } }
  const sh=document.getElementById('shsheet'); if(sh&&!sh.hidden){ sh.querySelector('.shsb').innerHTML=h; } }
function shSheet(open,html){ let sh=document.getElementById('shsheet'); if(!sh){ sh=document.createElement('div'); sh.id='shsheet'; sh.hidden=true; sh.innerHTML='<div class="shbd" data-shclose></div><div class="shsp" role="dialog" aria-label="商品详情"><button type="button" class="shx2" data-shclose aria-label="关闭">✕</button><div class="shsb"></div></div>'; document.body.appendChild(sh); }
  if(!open){ sh.classList.remove('in'); setTimeout(()=>{ sh.hidden=true; },200); return; } sh.querySelector('.shsb').innerHTML=html; sh.hidden=false; requestAnimationFrame(()=>sh.classList.add('in')); }
/* 商场的左右栏：在新内容上先排好（列表、右边详情 / 出售清单），再和画面对比着改，没变的行、按钮都留着（Kris 2026-12-27） */
function shShape(root){ const sec=[...root.children].find(e=>e.matches&&e.matches('section.panel')); const card=sec&&[...sec.children].find(c=>c.matches('.card:not(.xhero)')); if(!card) return;
  const wrap=document.createElement('div'); wrap.className='shx'; card.replaceWith(wrap); card.classList.add('shl'); wrap.appendChild(card); const R=document.createElement('aside');
  if(shopMode==='sell'){ R.className='card shr'; R.innerHTML=`<div id="shdet">${slDetHtml()}</div>${slCartHtml()}`; wrap.appendChild(R); return; }
  const list=card.querySelector('.list'); const items=list?[...list.children].filter(e=>e.classList.contains('item')):[]; dealsFor();
  SHD=items.map((it,i)=>shRead(it,i)); if(SHSEL[shopTab]==null||!SHD[SHSEL[shopTab]]) SHSEL[shopTab]=Math.max(0,SHD.findIndex(x=>x.st==='ok'));
  if(list){ const L=document.createElement('div'); L.className='shlist'; L.setAttribute('role','listbox'); L.innerHTML=SHD.map(x=>shRow(x,x.i===SHSEL[shopTab],'data-shsel')).join(''); list.replaceWith(L); }
  R.className='card shr shbuyp'; R.innerHTML=`<div id="shdet">${shDetHtml(SHD[SHSEL[shopTab]])}</div>`; wrap.appendChild(R); }
{ const _rs=rShop; rShop=function(){ window.__mPre=shShape; try{ _rs(); } finally{ window.__mPre=null; }
  const sh=document.getElementById('shsheet'); if(sh&&!sh.hidden&&shMob()) sh.querySelector('.shsb').innerHTML=shopMode==='sell'?slDetHtml():shDetHtml(SHD[SHSEL[shopTab]]); } }
/* 点商品、改数量、立即购买 */
document.addEventListener('click',e=>{ if(tab!=='shop'||shopMode!=='buy') return; const t=e.target.closest&&e.target.closest('[data-shsel],[data-shn],[data-shgo],[data-shclose]'); if(!t) return;
  if(t.dataset.shclose!=null){ shSheet(false); return; }
  if(t.dataset.shsel!=null){ const i=+t.dataset.shsel; if(SHSEL[shopTab]!==i) SHN=1; SHSEL[shopTab]=i; document.querySelectorAll('.shlist [data-shsel]').forEach(b=>{ const on=+b.dataset.shsel===i; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); });
    if(shMob()) shSheet(true,shDetHtml(SHD[i])); else shDetPut(true); return; }
  const x=SHD[SHSEL[shopTab]]; if(!x) return;
  if(t.dataset.shn!=null){ const v=t.dataset.shn; SHN=v==='max'?shMax(x):/^[+-]/.test(v)?SHN+(+v):+v; SHN=Math.max(1,Math.min(999,SHN)); shDetPut(false); return; }
  if(t.dataset.shgo!=null){ if(x.st!=='ok') return; const n=x.multi?Math.max(1,Math.min(999,SHN)):1, tot=x.price*n; if(S.coins<tot) return;
    showRes({title:'确认购买',body:`<div class="shcf"><span class="shdi r${x.r}" style="--rc:${RARC[x.r]}">${x.img}</span><div><b>${x.raw}</b>${x.deal?'<small class="muted">每日特惠，限购 1 次</small>':''}</div></div>
      <div class="shsum cf"><div><span>数量</span><b>${n.toLocaleString()}</b></div><div><span>单价</span><b>${coinIcon(13)}${x.price.toLocaleString()}</b></div><div><span>总价</span><b class="shbig">${coinIcon(18)}${tot.toLocaleString()}</b></div><div><span>买完剩</span><b>${(S.coins-tot).toLocaleString()} 金币</b></div></div>`,
      actions:[['确认购买',()=>{ $('#gpop').hidden=true; shBuy(x,n); }],['取消',()=>{ $('#gpop').hidden=true; },'alt']]});
    return; } });
/* 购买 / 出售之后只更新变动的地方（选中的那一行、右边详情、出售清单、筛选数量、金币），不整页重画（Kris 2026-12-27） */
function shCoins(){ const b=document.querySelector('#main .xhero > .muted > b'); if(b) b.textContent=S.coins; try{ renderShell(); }catch(e){} try{ subBarAdd(); }catch(e){} }
function shBuy(x,n){ if(x.deal){ dealsFor(); const d=S.deals.list[x.i]; if(!d||d.bought) return; if(!pay(d.price)) return; d.bought=1; S.items[d.k]=(S.items[d.k]||0)+d.n; x.st='sold'; x.have=S.items[d.k]; toast(`买了 ${ITEMS[d.k][0]} ×${d.n}（特价）`); }
  else if(x.tm!=null){ if(S.tm[x.tm]) return; if(!pay(tmPrice(x.tm))) return; S.tm[x.tm]=1; x.st='own'; toast(`买了 TM${String(x.tm).padStart(2,'0')} ${MV[TMS[x.tm]][0]}`); }
  else { const k=x.k; if(!k) return; if(RARE[k]) return toast('神奇糖果是稀有道具，商场不卖'); const ul=unlockText(k); if(ul) return toast(ul); if(!pay(x.price*n)) return; S.items[k]=(S.items[k]||0)+n; x.have=S.items[k]; toast(`买了 ${ITEMS[k][0]} ×${n}`); }
  save(); const r=document.querySelector(`.shlist [data-shsel="${x.i}"]`); if(r) __morphEl(r,shRow(x,SHSEL[shopTab]===x.i,'data-shsel')); shDetPut(false); shCoins(); }
function slSoft(){ const card=document.querySelector('#main .shx > .shl'); if(!card) return rShop(); const tmp=document.createElement('div'); tmp.innerHTML=sellBody(); const nc=tmp.querySelector('.card');
  const oc=card.querySelector('[data-sf]'), ncr=nc.querySelector('[data-sf]'); if(oc&&ncr) __morph(oc.parentElement,ncr.parentElement.innerHTML);
  const ol=card.querySelector('.shlist'), nl=nc.querySelector('.shlist');
  if(!ol||!nl){ card.innerHTML=nc.innerHTML; }
  else __morph(ol,nl.innerHTML);   /* 列表对比着改：只改有变化的行 */
  const cart=document.querySelector('#main .shr .slcart2'); if(cart) __morphEl(cart,slCartHtml()); slDetPut(false); shCoins(); }
document.addEventListener('input',e=>{ const v=e.target.closest&&e.target.closest('[data-shnv]'); if(!v||tab!=='shop') return; const x=SHD[SHSEL[shopTab]]; SHN=Math.max(1,Math.min(999,Math.floor(+v.value.replace(/\D/g,'')||1)));
  const p=v.closest('.shdet'); if(!p) return; const pos=v.selectionStart; const h=shDetHtml(x), tmp=document.createElement('div'); tmp.innerHTML=h; ['.shsum','.shgo'].forEach(sel=>{ const a=p.querySelector(sel), b=tmp.querySelector(sel); if(a&&b) a.replaceWith(b); }); p.querySelectorAll('[data-shn]').forEach(b=>{ const w=b.dataset.shn; if(/^\d+$/.test(w)) b.classList.toggle('on',SHN===+w); }); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ const sh=document.getElementById('shsheet'); if(sh&&!sh.hidden) shSheet(false); } });
/* ---------- 出售：左边可以卖的道具，右边选中道具的详情 + 出售清单 ---------- */
function sellBody(){ const all=sellList(), L=all.filter(k=>sellF<0||itemRar(k)===sellF).sort((a,b)=>itemRar(b)-itemRar(a)||sellPrice(b)-sellPrice(a)), lockN=Object.keys(S.ilock||{}).filter(k=>(S.items[k]||0)>0).length;
  Object.keys(sellCart).forEach(k=>{ const h=S.items[k]||0; if(!all.includes(k)||!h) delete sellCart[k]; else sellCart[k]=Math.max(1,Math.min(h,sellCart[k])); });
  if(!SLSEL||!L.includes(SLSEL)) SLSEL=L[0]||null;
  const row=k=>{ const r=itemRar(k); return shRow({k,r,img:iImg(k,32),raw:ITEMS[k][0],have:S.items[k],price:sellPrice(k),st:'ok'},k===SLSEL,'data-slsel').replace('</button>',sellCart[k]?`<i class="slin">清单 ${sellCart[k]}</i></button>`:'</button>'); };
  return `<div class="card"><h2>出售</h2><div class="muted" style="margin-bottom:8px">商场按商场价的一半收购；宝石、石板、粘糕、手环这类关键道具不收${lockN?`；你锁定的 ${lockN} 种道具也不会出现在这里（到背包解锁）`:''}。</div>
    <div class="row" style="margin-bottom:8px">${[-1,0,1,2,3].map(r=>`<button class="btn fchip ${sellF===r?'on':'alt'}" data-sf="${r}">${r<0?'全部':RAR4[r]}（${r<0?all.length:all.filter(k=>itemRar(k)===r).length}）</button>`).join('')}${L.length?`<button class="btn alt" data-sladd="all" style="margin-left:auto">这一类全部加入清单</button>`:''}</div>
    ${L.length?`<div class="shlist">${L.map(row).join('')}</div>`:'<div class="muted">背包里没有可以卖的道具。</div>'}</div>`; }
function slDetHtml(){ const k=SLSEL; if(!k||!(S.items[k]>0)) return '<div class="muted shdemp">点左边的道具看详情。</div>';
  const r=itemRar(k), h=S.items[k], n=Math.max(1,Math.min(h,SLN)), pr=sellPrice(k);
  return `<div class="shdet"><div class="shdh"><span class="shdi r${r}" style="--rc:${RARC[r]}">${iImg(k,64)}</span><div><h3>${ITEMS[k][0]}</h3><div class="shdt"><span class="tag" style="color:${RARC[r]};border-color:${RARC[r]}">${RAR4[r]}</span><span>持有 <b>${h.toLocaleString()}</b></span></div></div></div>
    <div class="shdsec"><h4>说明</h4><div class="shdesc">${ITEMS[k][1]||'—'}</div></div>${r===3?'<div class="chwarn">传说道具，卖了就没了。</div>':''}
    <div class="shqty"><span class="shql">数量</span><span class="shqq">${[1,5,10].map(v=>`<button type="button" data-sln="${v}" class="${n===v?'on':''}" ${v>h?'disabled':''}>${v}</button>`).join('')}<button type="button" data-sln="all" class="${n===h&&h>10?'on':''}">全部</button></span><span class="crstep"><button type="button" data-sln="-1" ${n<=1?'disabled':''}>−</button><input type="text" inputmode="numeric" value="${n}" data-slnv aria-label="出售数量（最多 ${h}）"><button type="button" data-sln="+1" ${n>=h?'disabled':''}>＋</button></span></div>
    <div class="shsum"><div><span>收购价</span><b>${coinIcon(13)}${pr.toLocaleString()}</b></div><div><span>可得</span><b class="shbig">${coinIcon(18)}${(pr*n).toLocaleString()}</b></div><div><span>卖完剩</span><b>${(h-n).toLocaleString()} 个</b></div></div>
    <div class="shbtn2"><button type="button" class="btn big red" data-slnow>立即出售</button><button type="button" class="btn big alt" data-sltocart>加入清单</button></div></div>`; }
function slCartHtml(){ const C=Object.keys(sellCart), tot=C.reduce((a,k)=>a+sellPrice(k)*sellCart[k],0), legN=C.filter(k=>itemRar(k)===3).length;
  return `<div class="slcart2"><div class="row" style="justify-content:space-between"><h4 style="margin:0">出售清单</h4>${C.length?`<span class="row" style="gap:6px"><button class="btn alt" data-slkeep style="padding:3px 10px" title="清单里每种都改成全卖、只留 1 个（只有 1 个的会移出清单）" ${C.some(k=>sellCart[k]!==(S.items[k]||0)-1)?'':'disabled'}>留一</button><button class="btn alt" data-slclr style="padding:3px 10px">清空</button></span>`:''}</div>
    ${C.length?`<div class="sllist">${C.map(k=>{ const h=S.items[k], n=sellCart[k]; return `<div class="slr">${iImg(k,30)}<div class="slrn"><b>${ITEMS[k][0]}</b><small>${coinIcon(11)}${sellPrice(k).toLocaleString()} × ${n} = <b>${(sellPrice(k)*n).toLocaleString()}</b></small></div><span class="crstep sm"><button type="button" data-slq="${k}:-1" ${n<=1?'disabled':''}>−</button><input type="text" inputmode="numeric" pattern="[0-9]*" value="${n}" data-slv="${k}" aria-label="数量（最多 ${h}）" style="width:calc(${Math.max(2,String(h).length)}ch + 16px)"><button type="button" data-slq="${k}:1" ${n>=h?'disabled':''}>＋</button><button type="button" data-slq="${k}:all" ${n>=h?'disabled':''}>全部</button></span><button type="button" class="slx2" data-slrm="${k}" aria-label="移出清单">✕</button></div>`; }).join('')}</div>`:'<div class="muted slempty">清单是空的。可以把几种道具加进来，一次卖掉。</div>'}
    <div class="sltot"><span>清单可得</span><b>${coinIcon(18)}${tot.toLocaleString()}</b><small class="muted">${C.length} 种 · ${C.reduce((a,k)=>a+sellCart[k],0).toLocaleString()} 个${legN?' · 含传说道具':''}</small></div>
    <button class="btn big red" data-slgo ${C.length?'':'disabled'}>清单全部出售</button></div>`; }
function slDetPut(fade){ const box=document.getElementById('shdet'); if(box){ box.innerHTML=slDetHtml(); if(fade){ box.classList.remove('shfade'); void box.offsetWidth; box.classList.add('shfade'); } } const sh=document.getElementById('shsheet'); if(sh&&!sh.hidden) sh.querySelector('.shsb').innerHTML=slDetHtml(); }
document.addEventListener('click',e=>{ if(tab!=='shop'||shopMode!=='sell') return; const t=e.target.closest&&e.target.closest('[data-slsel],[data-sln],[data-slnow],[data-sltocart],[data-shclose]'); if(!t) return;
  if(t.dataset.shclose!=null){ shSheet(false); return; }
  if(t.dataset.slsel!=null){ const k=t.dataset.slsel; if(SLSEL!==k) SLN=1; SLSEL=k; document.querySelectorAll('.shlist [data-slsel]').forEach(b=>{ const on=b.dataset.slsel===k; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); }); if(shMob()) shSheet(true,slDetHtml()); else slDetPut(true); return; }
  const k=SLSEL, h=S.items[k]||0; if(!k||!h) return;
  if(t.dataset.sln!=null){ const v=t.dataset.sln; SLN=v==='all'?h:/^[+-]/.test(v)?SLN+(+v):+v; SLN=Math.max(1,Math.min(h,SLN)); slDetPut(false); return; }
  const n=Math.max(1,Math.min(h,SLN));
  if(t.dataset.sltocart!=null){ sellCart[k]=Math.min(h,(sellCart[k]||0)+n); toast(`${ITEMS[k][0]} ×${n} 加进出售清单`); shSheet(false); slSoft(); return; }
  if(t.dataset.slnow!=null){ if(ilocked(k)) return toast('这个道具锁定了，到背包解锁才能卖'); const got=sellPrice(k)*n;
    showRes({title:'确认出售',body:`<div class="shcf"><span class="shdi r${itemRar(k)}" style="--rc:${RARC[itemRar(k)]}">${iImg(k,48)}</span><div><b>${ITEMS[k][0]}</b></div></div><div class="shsum cf"><div><span>数量</span><b>${n.toLocaleString()}</b></div><div><span>收购价</span><b>${coinIcon(13)}${sellPrice(k).toLocaleString()}</b></div><div><span>可得</span><b class="shbig">${coinIcon(18)}${got.toLocaleString()}</b></div><div><span>卖完剩</span><b>${(h-n).toLocaleString()} 个</b></div></div>${itemRar(k)===3?'<div class="chwarn">传说道具，卖了就没了。</div>':''}`,
      actions:[[`确认出售（+${got.toLocaleString()} 金币）`,()=>{ $('#gpop').hidden=true; const m=Math.min(S.items[k]||0,n); if(!m) return; S.items[k]-=m; S.coins+=sellPrice(k)*m; if(sellCart[k]) sellCart[k]=Math.min(sellCart[k],S.items[k]); SLN=1; save(); toast(`卖出 ${ITEMS[k][0]} ×${m}，得到 ${(sellPrice(k)*m).toLocaleString()} 金币`); shSheet(false); slSoft(); },'red'],['取消',()=>{ $('#gpop').hidden=true; },'alt']]}); return; } });
document.addEventListener('input',e=>{ const v=e.target.closest&&e.target.closest('[data-slnv]'); if(!v||tab!=='shop') return; const h=S.items[SLSEL]||0; SLN=Math.max(1,Math.min(h,Math.floor(+v.value.replace(/\D/g,'')||1)));
  const p=v.closest('.shdet'); if(!p) return; const tmp=document.createElement('div'); tmp.innerHTML=slDetHtml(); const a=p.querySelector('.shsum'), b=tmp.querySelector('.shsum'); if(a&&b) a.replaceWith(b); });
/* 切换分类 / 购买出售时，手机的底部面板关掉 */
{ const _go=go; go=function(){ const sh=document.getElementById('shsheet'); if(sh&&!sh.hidden) shSheet(false); return _go.apply(this,arguments); }; }

$('#main').addEventListener('click',e=>{ const t=e.target.closest('[data-sladd],[data-slq],[data-slrm],[data-slclr],[data-slkeep],[data-slgo],[data-sf]'); if(!t||tab!=='shop'||shopMode!=='sell') return;
  if(t.dataset.sf){ sellF=+t.dataset.sf; SLN=1; return slSoft(); }
  if(t.dataset.sladd==='all'){ sellList().filter(k=>sellF<0||itemRar(k)===sellF).forEach(k=>sellCart[k]=S.items[k]); return slSoft(); }
  if(t.dataset.slq){ const [k,d]=t.dataset.slq.split(':'), h=S.items[k]||0; sellCart[k]=d==='all'?h:Math.max(1,Math.min(h,(sellCart[k]||1)+(+d))); return slSoft(); }
  if(t.dataset.slrm){ delete sellCart[t.dataset.slrm]; return slSoft(); } if(t.dataset.slclr!=null){ sellCart={}; return slSoft(); }
  if(t.dataset.slkeep!=null){ Object.keys(sellCart).forEach(k=>{ const n=(S.items[k]||0)-1; if(n>=1) sellCart[k]=n; else delete sellCart[k]; }); return slSoft(); }   /* 留一：全卖、每种留 1 个（Kris 2026-12-23） */
  if(t.dataset.slgo!=null){ const C=Object.keys(sellCart).filter(k=>(S.items[k]||0)>0&&sellPrice(k)>0&&!ilocked(k)); if(!C.length) return; const tot=C.reduce((a,k)=>a+sellPrice(k)*Math.min(S.items[k],sellCart[k]),0), leg=C.filter(k=>itemRar(k)===3);
    showRes({title:'确认出售',body:`<div class="muted" style="margin-bottom:6px">要卖掉下面 ${C.length} 种道具：</div><div class="sllist">${C.map(k=>`<div class="slr">${iImg(k,26)}<div class="slrn"><b>${ITEMS[k][0]} ×${Math.min(S.items[k],sellCart[k])}</b><small>${(sellPrice(k)*Math.min(S.items[k],sellCart[k])).toLocaleString()} 金币</small></div></div>`).join('')}</div>${leg.length?`<div class="chwarn">里面有传说道具：${leg.map(k=>ITEMS[k][0]).join('、')}，卖了就没了。</div>`:''}<div class="sltot"><span>一共得到</span><b>${coinIcon(18)}${tot.toLocaleString()}</b></div>`,
      actions:[[`确认出售（+${tot.toLocaleString()} 金币）`,()=>{ let got=0; C.forEach(k=>{ const n=Math.min(S.items[k]||0,sellCart[k]); S.items[k]-=n; got+=sellPrice(k)*n; }); S.coins+=got; sellCart={}; save(); $('#gpop').hidden=true; toast(`卖出 ${C.length} 种道具，得到 ${got.toLocaleString()} 金币`); slSoft(); },'red'],['取消',()=>{ $('#gpop').hidden=true; },'alt']]}); } });
$('#main').addEventListener('change',e=>{ const v=e.target.closest&&e.target.closest('[data-slv]'); if(!v) return; const k=v.dataset.slv, h=S.items[k]||0; sellCart[k]=Math.max(1,Math.min(h,Math.floor(+v.value||1))); slSoft(); });

});
__PART('13-shop#2',function(){
/* ---------- gyms, elite four, legendary trainers ---------- */
const trAv=(o,ace)=>TRIMG2[o.en]?`<span class="row" style="gap:0;flex:none">${TRIMG2[o.en].map(b=>`<img src="data:image/png;base64,${b}" alt="${o.zh}" style="width:50px;height:64px;object-fit:contain;image-rendering:pixelated">`).join('')}</span>`:TRIMG[o.en]?`<img src="data:image/png;base64,${TRIMG[o.en]}" alt="${o.zh}" style="width:72px;height:72px;object-fit:contain;image-rendering:${['Alain','Lorelei','Agatha'].includes(o.en)?'auto':'pixelated'};flex:none">`:`<img src="${SPR[ace]}" alt="" style="width:64px;height:64px">`;
const TYC={'一般':'#a8a77a','格斗':'#c22e28','飞行':'#a98ff3','毒':'#a33ea1','地面':'#e2bf65','岩石':'#b6a136','虫':'#a6b91a','幽灵':'#735797','钢':'#b7b7ce','火':'#ee8130','水':'#6390f0','草':'#7ac74c','电':'#f7d02c','超能力':'#f95587','冰':'#96d9d6','龙':'#6f35fc','恶':'#705746','妖精':'#d685ad'};
let trTab={gym:0,e4:0};
const champCount=()=>Object.keys(S.champ||{}).length;
const caughtN=()=>Object.keys(S.dex||{}).filter(i=>+i<=1025).length;
const regGym=ri=>TR.regions[ri].gyms.filter((g,i)=>S.badges[ri+'-'+i]).length;
const LEGC={Red:{t:'拿下 3 个地区的冠军，图鉴捉到 100 种',ok:()=>champCount()>=3&&caughtN()>=100,pg:()=>`冠军 ${champCount()}/3 · 图鉴 ${caughtN()}/100`},
 Blue:{t:'集齐关都 8 枚徽章，成为关都冠军',ok:()=>regGym(0)>=8&&!!S.champ[0],pg:()=>`关都徽章 ${regGym(0)}/8 · ${S.champ[0]?'已是冠军':'还不是冠军'}`},
 Lance:{t:'成为城都冠军',ok:()=>!!S.champ[1],pg:()=>S.champ[1]?'已是城都冠军':'还不是城都冠军'},
 'Steven Stone':{t:'成为丰缘冠军',ok:()=>!!S.champ[2],pg:()=>S.champ[2]?'已是丰缘冠军':'还不是丰缘冠军'},
 Cynthia:{t:'成为神奥冠军',ok:()=>!!S.champ[3],pg:()=>S.champ[3]?'已是神奥冠军':'还不是神奥冠军'},
 Iris:{t:'成为合众冠军',ok:()=>!!S.champ[4],pg:()=>S.champ[4]?'已是合众冠军':'还不是合众冠军'},
 Diantha:{t:'成为卡洛斯冠军',ok:()=>!!S.champ[5],pg:()=>S.champ[5]?'已是卡洛斯冠军':'还不是卡洛斯冠军'},
 Alain:{t:'成为卡洛斯冠军，并击败传奇训练家卡露妮',ok:()=>!!S.champ[5]&&!!S.legendBeat['Diantha'],pg:()=>`${S.champ[5]?'已是卡洛斯冠军':'还不是冠军'} · ${S.legendBeat['Diantha']?'已击败卡露妮':'还没击败卡露妮'}`},
 Leon:{t:'成为伽勒尔冠军',ok:()=>!!S.champ[7],pg:()=>S.champ[7]?'已是伽勒尔冠军':'还不是伽勒尔冠军'},
 Geeta:{t:'成为帕底亚冠军',ok:()=>!!S.champ[8],pg:()=>S.champ[8]?'已是帕底亚冠军':'还不是帕底亚冠军'},
 Nemona:{t:'成为帕底亚冠军，图鉴捉到 200 种',ok:()=>!!S.champ[8]&&caughtN()>=200,pg:()=>`${S.champ[8]?'已是帕底亚冠军':'还不是冠军'} · 图鉴 ${caughtN()}/200`},
 Ash:{t:'拿下 5 个地区的冠军，异色图鉴 5 种',ok:()=>champCount()>=5&&Object.keys(S.dexS||{}).filter(i=>+i<=1025).length>=5,pg:()=>`冠军 ${champCount()}/5 · 异色 ${Object.keys(S.dexS||{}).filter(i=>+i<=1025).length}/5`}};
const legC=o=>LEGC[o.en]||{t:'拿下 1 个地区的冠军',ok:()=>champCount()>=1,pg:()=>`冠军 ${champCount()}/1`};
const legendNeed=o=>1;
const teamImgs=t=>t.map(([id,lv])=>`<span class="tmon"><img src="${SPR[id]}" alt="" title="${SP[id][0]} Lv${lv}"><small>${SP[id][0]} Lv${lv}</small></span>`).join('');
const avgLv=t=>Math.round(t.reduce((a,x)=>a+x[1],0)/t.length);
const myBest=()=>Math.max(...S.team.map(u=>(mon(u)||{lv:1}).lv));
const trTabs=(key)=>`<div class="row" style="margin:10px 0">${TR.regions.map((r,i)=>`<button class="btn fchip ${trTab[key]===i?'on':'alt'}" data-trr="${key}:${i}">${r.region_zh}</button>`).join('')}</div>`;

});
