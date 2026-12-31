/* 我的宝可梦牧场 · 宝箱、背包、技能机器
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('12-bag#1',function(){
function ppuPop(m,k){ const old=document.getElementById('ppupop'); if(old) old.remove(); const e=document.createElement('div'); e.id='ppupop'; e.className='plpop';
  const mv=getMoves(m), row=id=>{ const u=ppUps(m,id), full=u>=3; return `<div class="item"><div class="l"><div style="min-width:0"><b>${MV[id][0]}</b> <span class="muted">${MV[id][1]}</span><div class="muted">PP 上限 ${ppMax(m,id)}${full?'（已经最高）':` → ${MV[id][4]+Math.floor(MV[id][4]/5)*(k==='pp_max'?3:u+1)}`} · 已用 ${u}/3</div></div></div><button class="btn" data-ppum="${id}" ${full||isDgMv(id)?'disabled':''}>使用</button></div>`; };
  e.innerHTML=`<div class="plbox" role="dialog" aria-label="${ITEMS[k][0]}"><div class="row" style="gap:10px;align-items:center;margin-bottom:8px">${iImg(k,36)}<b>${nameOf(m)}：对哪个招式使用 ${ITEMS[k][0]}？</b></div><div class="muted" style="margin-bottom:8px">还有 ${ITEMS[k][0]} ×${S.items[k]||0}</div><div class="list">${mv.map(row).join('')||'<div class="muted">没有招式</div>'}</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn alt" data-ppux>关闭</button></div></div>`;
  document.body.appendChild(e); const close=()=>{ e.remove(); document.removeEventListener('keydown',esc); }, esc=ev=>{ if(ev.key==='Escape') close(); }; document.addEventListener('keydown',esc);
  e.onclick=ev=>{ const x=ev.target.closest('[data-ppum]'); if(x){ ppuUse(m,k,+x.dataset.ppum); close(); if(S.items[k]>0&&getMoves(m).some(id=>ppUps(m,id)<3)) ppuPop(m,k); return; } if(ev.target.closest('[data-ppux]')||ev.target===e) close(); }; }
function ppuUse(m,k,id){ if(!(S.items[k]>0)) return toast('没有'+ITEMS[k][0]); const u=ppUps(m,id); if(u>=3) return toast(`${MV[id][0]} 的 PP 上限已经最高了`);
  const before=ppMax(m,id), left=ppLeft(m,id); S.items[k]--; m.ppu=m.ppu||{}; m.ppu[id]=k==='pp_max'?3:u+1; const after=ppMax(m,id);
  if(m.pp&&m.pp[id]!=null){ m.pp[id]=left+(after-before); if(m.pp[id]>=after) delete m.pp[id]; if(!Object.keys(m.pp).length) delete m.pp; }   /* 增加的上限也一起补上，跟原作一样 */
  save(); toast(`${nameOf(m)} 的 ${MV[id][0]} PP 上限 ${before} → ${after}`); try{ render(); }catch(e){} }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-bppu]'); if(!b) return; const k=b.dataset.bppu; if(!(S.items[k]>0)) return toast('没有'+ITEMS[k][0]);
  bagPick(`对谁使用 ${ITEMS[k][0]}？`,x=>getMoves(x).some(id=>ppUps(x,id)<3&&!isDgMv(id)),x=>getMoves(x).map(id=>`${MV[id][0]} ${ppMax(x,id)}`).join(' · '),x=>ppuPop(x,k)); });
/* 战斗中用 ＰＰ单项小补剂 / ＰＰ单项全补剂：先选回复哪个招式（单打、双打都一样；Kris 2026-12-06） */
document.addEventListener('click',e=>{ const btn=e.target.closest&&e.target.closest('#battle [data-m^="i:"],#battle [data-d^="i:"]'); if(!btn||btn.disabled) return; const dbl=!!btn.dataset.d, k=(btn.dataset.d||btn.dataset.m).slice(2), it=BI.find(x=>x[0]===k); if(!it||it[2]!=='pp1') return;
  if(btn.dataset.ppok){ delete btn.dataset.ppok; return; } e.stopPropagation(); e.preventDefault();
  let real,mvs,pp; if(dbl){ const c=dCur(); if(!c) return; const p=D.party[D.my[c[1]]]; real=p.real; mvs=p.mvs; pp=p.pp; } else { real=B.mon; mvs=B.mvs; pp=B.pp; }
  const old=document.getElementById('pp1pop'); if(old) old.remove(); const el=document.createElement('div'); el.id='pp1pop'; el.className='plpop';
  el.innerHTML=`<div class="plbox" role="dialog" aria-label="${ITEMS[k][0]}"><div class="row" style="gap:10px;align-items:center;margin-bottom:8px">${iImg(k,32)}<b>${SP[(dbl?D.party[D.my[dCur()[1]]].me:B.me).id][0]}：回复哪个招式的 PP？</b></div><div class="list">${mvs.map((id,j)=>{ const mx=ppMax(real,id), full=pp[j]>=mx; return `<div class="item"><div class="l"><div><b>${MV[id][0]}</b> <span class="muted">${MV[id][1]}</span><div class="muted">PP ${pp[j]}/${mx}${full?'（已满）':` → ${Math.min(mx,pp[j]+it[3])}/${mx}`}</div></div></div><button class="btn" data-pp1="${j}" ${full?'disabled':''}>回复</button></div>`; }).join('')}</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn alt" data-pp1x>取消</button></div></div>`;
  document.body.appendChild(el); const close=()=>el.remove();
  el.onclick=ev=>{ const x=ev.target.closest('[data-pp1]'); if(x){ close(); window.__ppj=+x.dataset.pp1; btn.dataset.ppok='1'; btn.click(); if(dbl) window.__ppj=null; return; } if(ev.target.closest('[data-pp1x]')||ev.target===el) close(); }; },true);
/* ---------- 营养饮料（Kris 2026-12-09）：HP / 攻击 / 防御 / 特攻 / 特防 / 速度增强剂，各让一项努力值 +10（照原作第八世代起：每项最多 252、合计最多 510）。
   背包「药品」里按「使用」→ 选宝可梦；商场「药品」可以买。图：pokesprite ---------- */
const VIT={vit_hp:['HP增强剂',4,'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA9ElEQVRYw+2WsQ2DMBREGYU2I6RkDUZImzHSMgIlK1C6zAopKVPSOjlLH50QBgqfo0j+1smALd/Dxh9XVYkS/xZ1Xfs9yc3bsfX93G8KbTIIDNw8mqi5CX0kEAZwNANZAPYkA+BvYE9S8669LrMQq9EnOYSZj93Fe3cP10dKCsEArLUpP0sOMLhhmQFoDcH36JscwL2cn+Yp1AzAgjHapQDzt6COKQuAle7pgxgqG4CZm7IC8JvzfVYA1Lf+HWTPpAAYlJfAzE3yJcD+xuBb5gwBc2kmRA6w5VhvP2km5IwXS0QyAD4LnvkJSc+GPz2UliihiA+FStOaY/V6yQAAAABJRU5ErkJggg=='],vit_atk:['攻击增强剂',5,'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA6ElEQVRYw+2WsQ3DIBBFGYU2I6T0Gim9QsZI6xEovUJK1kjpEWhJvhPQCQVIwceKxKEvbIP4T2dzRqkRI/4ttNa+JLq5nWfvjPkqjNEgsPBtmrLmQZhDgQgAtQx0ASiJBiC/gZKo5svlHLOQ6zGnOUQwvy8n7+11v66pKYQEkEpN5bPmAKtdYwagFELeY25zAPuwfnPb3ksAKRhjnArgXg19Tl0AYjPqLQHVDyCYf9QXIDGXEH1fgWj0DGDRQzOA/Y3FaxmAObUSogaE15FuP2ollBUvV4hoAPIs+MtPiHo2PPRQOmIEI551G8+3mMQTaAAAAABJRU5ErkJggg=='],vit_def:['防御增强剂',6,'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA50lEQVRYhe2WsQ3DIBBFPQptypQps4bXyBhuPYJLr0DJGik9Ai3JRzrrhAI0fKxIHPrCNoj/dIgz0zRixL+FMSaURDe3dg7ebz+FMRoEFl6WZ9ZchDkUCAGoZaALQEk0AIGoAVDN1/lxZiHXY05zCDG36y0E94rPNTWF0ABaqan+1hxgd/uZASiF0O+Y2xzAvV04/BF7DaAFY4xTAfy3oc+pC4C0+zZFaahuAGIu6gqQmmuIrlugGz0DWPTSDOB8Y/FaBmBOrYSoAbId6fGjVkJd8XKFiAYgEBqk9BOi3g0vvZSOGMGID9hD0jGwcuyCAAAAAElFTkSuQmCC'],vit_spa:['特攻增强剂',8,'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA7klEQVRYw2NgGAWjYKgBBQWF//gwzS2/2uz1///ZJVgxSI5mjgAZvCXLEKflMAxSQxNHwBxAKATo4gB8mGYOQE4D+DBNLZ8SZQkPBVw0SA3VHQGzfO8Uzf//jxaD2YQwVR2B7ABkjG4pshjVHbDm6Bp4CIAwuiOQ+SC1VHfA0XtH/z/79gxMIzsAGYMsBsnT1AHfgBBE48J0cQAcOjJAMJKj6OcAmOVQTF8HoFmO7Aj6RgESpHkIgAwd0BAA5W+Q4YRCAGQ5TUtCUBkAiw707EfTkhC5xMNVENHMAchtQWIqIZq2DQe0UToKRgEtAADQs9GV6FHUwgAAAABJRU5ErkJggg=='],vit_spd:['特防增强剂',9,'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA6klEQVRYhe2WsQ3DIBBFGYU2ZcqskhHcpkzpFTyGV3BJmRVcukzpluQjnXVCARo+ViQOfWEbxH86xBljevT4t7DW+pzo5st49e/X8FMYo0Fg4edgkuYizKFACEApA00AcqIBCEQJgGo+3W9HFlI95lSHEPNlunjvHuG5pKoQGkArNtXfqgPMbj4yAMUQ+h1zqwO41flt30KvAbRgjHEqwP5t6FNqAiBtXE2QhmoGIOaipgCxuYZougW60TOARU/NAM43Fi9lAObUSogaINsRHz9qJdQVL1WIaAACoUFyPyHq3fDUS2mPHoz4ANKhxfFq7ZexAAAAAElFTkSuQmCC'],vit_spe:['速度增强剂',7,'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA5klEQVRYhe2WsQ3DIBBFPQqtR0iZNbxGxnDrEVx6BUrWSOkRaEm+o7NOKEDDx7LEoS9sg/hPhzgzDD163C2MMSEnuvlkbVi9/yuM0SCw8HOek+YizKFACEApA00AcqIBCEQJgGq+TI8zC6kec6pDiLldxhDc63guqSqEBtCKTfW36gCb284MQDGEfsfc6gDu7cLu96PXAFowxjgVwH8b+pSaAEgb1580VDMAMRc1BYjNNUTTLdCNngEsemkGcL6xeCkDMKdWQtQA2Y74+FEroa54qUJEAxAIDZL7CVHvhpdeSnv0YMQHOCvi7SKbkJsAAAAASUVORK5CYII=']};
const VIT_K=Object.keys(VIT);
VIT_K.forEach(k=>{ const [n,i,im]=VIT[k]; ITEMS[k]=[n,`让宝可梦的${STN[i]}努力值 +10（每项最多 252，合计最多 510）`]; IMG[k]=im; });
const vitRoom=(m,k)=>{ const i=VIT[k][1]; return Math.max(0,Math.min(10,252-evOf(m,i),510-evTotal(m))); };
function vitUse(m,k){ if(!(S.items[k]>0)) return toast('没有'+ITEMS[k][0]); const i=VIT[k][1], add=vitRoom(m,k), nm=nameOf(m);
  if(!add) return toast(evOf(m,i)>=252?`${nm} 的${STN[i]}努力值已经最高了`:`${nm} 的努力值合计已经 510 了`);
  m.ev=m.ev||{}; m.ev[i]=(m.ev[i]||0)+add; S.items[k]--; save(); toast(`${nm} 的${STN[i]}努力值 +${add}（${m.ev[i]} / 252）`); try{ render(); }catch(e){} }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-bvit]'); if(!b) return; const k=b.dataset.bvit; if(!(S.items[k]>0)) return toast('没有'+ITEMS[k][0]); const i=VIT[k][1];
  bagPick(`对谁使用 ${ITEMS[k][0]}？`,x=>vitRoom(x,k)>0,x=>`${STN[i]}努力值 ${evOf(x,i)} / 252 · 合计 ${evTotal(x)} / 510`,x=>vitQty(x,k)); });
/* 增强剂一次用多个（Kris 2026-12-26）：选好宝可梦后选数量（－10 － ＋ ＋10 最多），最多用到这项满 252 或合计 510、或背包用完 */
function vitMax(m,k){ const i=VIT[k][1]; let e=evOf(m,i), t=evTotal(m), n=0; while(n<(S.items[k]||0)){ const a=Math.max(0,Math.min(10,252-e,510-t)); if(!a) break; e+=a; t+=a; n++; } return n; }
function vitQty(m,k){ const mx=vitMax(m,k), i=VIT[k][1], nm=nameOf(m); if(mx<=1) return vitUse(m,k); let n=mx;
  const after=()=>{ let e=evOf(m,i), t=evTotal(m); for(let j=0;j<n;j++){ const a=Math.max(0,Math.min(10,252-e,510-t)); e+=a; t+=a; } return e; };
  const body=()=>`<div class="shq"><div class="row" style="gap:10px;align-items:center">${iImg(k,40)}<div><b>${ITEMS[k][0]}</b><div class="muted">${nm} · ${STN[i]}努力值 ${evOf(m,i)} / 252 · 合计 ${evTotal(m)} / 510</div></div></div>
    <div class="shqr" style="margin-top:10px"><span class="muted">数量</span><span class="crstep"><button type="button" data-vq="-10">−10</button><button type="button" data-vq="-1">−</button><input type="number" min="1" max="${mx}" value="${n}" data-vqv aria-label="使用数量"><button type="button" data-vq="1">＋</button><button type="button" data-vq="10">+10</button><button type="button" data-vq="max">最多</button></span></div>
    <div class="vqtot muted" style="margin-top:8px">用 <b>${n}</b> 个后：${STN[i]}努力值 <b>${after()}</b> / 252 · 背包剩 ${(S.items[k]||0)-n} 个</div></div>`;
  const go=()=>{ let used=0, add=0; for(let j=0;j<n;j++){ const a=vitRoom(m,k); if(!a||!(S.items[k]>0)) break; m.ev=m.ev||{}; m.ev[i]=(m.ev[i]||0)+a; S.items[k]--; used++; add+=a; } $('#gpop').hidden=true; save(); toast(`${nm} 用了 ${used} 个${ITEMS[k][0]}，${STN[i]}努力值 +${add}（${evOf(m,i)} / 252）`); try{ render(); }catch(e){} };
  showRes({title:`使用 ${ITEMS[k][0]}`,body:body(),actions:[['使用',go,''],['取消',()=>{ $('#gpop').hidden=true; },'alt']]});
  const pop=$('#gpop'), upd=()=>{ const t=pop.querySelector('.vqtot'); if(t) t.outerHTML=body().match(/<div class="vqtot[\s\S]*?<\/div>/)[0]; const v=pop.querySelector('[data-vqv]'); if(v) v.value=n; };
  pop.addEventListener('click',function h(ev){ if(pop.hidden){ pop.removeEventListener('click',h); return; } const q=ev.target.closest('[data-vq]'); if(!q) return; n=q.dataset.vq==='max'?mx:Math.max(1,Math.min(mx,n+(+q.dataset.vq))); upd(); });
  pop.addEventListener('input',function h2(ev){ if(pop.hidden){ pop.removeEventListener('input',h2); return; } if(!ev.target.matches('[data-vqv]')) return; n=Math.max(1,Math.min(mx,parseInt(ev.target.value)||1)); const t=pop.querySelector('.vqtot'); if(t) t.outerHTML=body().match(/<div class="vqtot[\s\S]*?<\/div>/)[0]; }); }
function bagPick(title,filt,note,cb){ const L=bagSort(S.mons.filter(filt)); if(!L.length) return toast('没有宝可梦能用'); monPop(L,title,u=>{ const x=mon([].concat(u)[0]); if(x) cb(x); },note); }
const bagHeldNote=x=>[x.held&&ITEMS[x.held]?'携带：'+ITEMS[x.held][0]:'',x.ms&&ITEMS[x.ms]?ITEMS[x.ms][0]:''].filter(Boolean).join(' · ');
const bagOff=k=>S.mons.filter(x=>x.held===k||x.ms===k);
/* 宝箱（Kris 2026-12-24）：从背包分页搬出来，变成上方「背包｜宝箱｜制作」的一页。
   左边固定四种宝箱库存，右边是选中的宝箱：开箱动画、剩余 / 已开启数量、可能获得（按稀有度分）、货币另外列、开启数量（－ 数量 ＋ 最大）、开启 / 十连开、掉落概率。
   仓库页和开箱结果共用同一种道具卡（chCell）：传说金色光效、超稀有紫色光效、稀有蓝框、普通保持简洁；点道具看详情 */
let chSel=0, chQty=1;
function rChest(){ if(!chSel){ chSel=[4,3,2,1].find(t=>(S.chests[t]||0)>0)||1; } const t=chSel, have=S.chests[t]||0, opened=(S.chOpen||{})[t]||0, cc=CHESTC[t];
  chQty=Math.max(1,Math.min(chQty,Math.max(1,have)));
  const P=chPreview(t);
  $('#main').innerHTML=`<section class="panel"><div class="cxst">
    <aside class="card cxside"><h3 class="hmh">宝箱库存 <small>共 ${chestN()} 个</small></h3>${[4,3,2,1].map(k=>`<button class="cxsb t${k}${k===t?' on':''}" data-chs="${k}" style="--cc1:${CHESTC[k][0]};--cc2:${CHESTC[k][1]}" aria-pressed="${k===t}"><span class="cxsi">${chestIcon(46,k)}</span><span class="cxsn"><b>${CHESTN[k]}</b></span><em>×${S.chests[k]||0}</em></button>`).join('')}
      <div class="cxsnote">签到第 7 天送稀有宝箱，地图探索、任务、活动也会送宝箱。</div></aside>
    <div class="cxmain">
      <div class="card cxhero" style="--cc1:${cc[0]};--cc2:${cc[1]}"><div class="cxstage${fxOn()?' anim':''}"><i class="cxrays"></i><i class="cxglow"></i>${chestIcon(120,t)}<i class="cxsp s1">✦</i><i class="cxsp s2">✦</i><i class="cxsp s3">✦</i></div>
        <div class="cxhi"><small>${CHEST_TAG[t]}</small><h2>${CHESTN[t]}</h2><div class="cxnums"><span><b>${have}</b>剩余</span><span><b>${opened}</b>已开启</span></div><p class="muted">${CHEST_DESC[t]}</p></div>
        <button class="btn alt cxodds" data-chodds="1">📊 掉落概率</button></div>
      <div class="card"><h3 class="hmh">可能获得 <small>每个${CHESTN[t]}</small></h3>
        <div class="cxcur">${P.cur}</div>
        ${P.tiers.map(([tr,label,note,cells])=>`<div class="cxtier t${tr}"><div class="cxtl"><b>${label}</b><small>${note}</small></div><div class="cxg">${cells.join('')}</div></div>`).join('')}</div>
      <div class="card cxact"><div class="cxqty"><span>开启数量</span><button class="btn alt" data-chq="-1" ${chQty<=1?'disabled':''} aria-label="减少">－</button><input type="number" id="chqn" min="1" max="${Math.max(1,have)}" value="${chQty}" aria-label="开启数量" ${have?'':'disabled'}><button class="btn alt" data-chq="1" ${chQty>=have?'disabled':''} aria-label="增加">＋</button><button class="btn alt" data-chq="max" ${have>1&&chQty<have?'':'disabled'}>最大</button></div>
        <div class="cxbtns"><button class="btn" data-chopen="q" ${have?'':'disabled'}>开启 ${chQty} 个</button><button class="btn cxgo" data-chopen="10" ${have>=2?'':'disabled'}>十连开${have>=2&&have<10?`（${have} 个）`:''}</button></div>
        ${have?'':'<div class="muted cxnone">这种宝箱用完了，换左边其他宝箱，或者去签到 / 探索拿更多。</div>'}</div>
    </div></div></section>`;
  const M=$('#main');
  M.querySelectorAll('[data-chs]').forEach(b=>b.onclick=()=>{ chSel=+b.dataset.chs; chQty=1; rChest(); });
  M.querySelectorAll('[data-chq]').forEach(b=>b.onclick=()=>{ const v=b.dataset.chq; chQty=v==='max'?have:chQty+(+v); rChest(); });
  const qn=M.querySelector('#chqn'); if(qn) qn.onchange=()=>{ chQty=Math.max(1,Math.min(have,Math.floor(+qn.value)||1)); rChest(); };
  M.querySelectorAll('[data-chopen]').forEach(b=>b.onclick=()=>openChests(t,b.dataset.chopen==='q'?chQty:10));
  M.querySelector('[data-chodds]').onclick=()=>chOdds(t);
  chBindCells(M); }
const CHEST_TAG=['','COMMON · 普通','RARE · 稀有','SUPER RARE · 超稀有','LEGENDARY · 传说'];
const CHEST_DESC=['','金币、星尘和 2 件随机道具。','金币、星尘和 3 件随机道具。','更多金币星尘、4 件随机道具，再保底 1 件稀有道具。','最多的金币星尘、5 件随机道具、保底 2 件稀有道具和 1 个招式学习器。'];
/* 一张道具卡：tr 稀有度 0 普通 / 1 稀有 / 2 超稀有 / 3 传说；k 道具 key（TM 用 'tm:编号'，货币用 'coins' / 'stars'）；q 数量文字；tag 角标（NEW / 重复） */
function chCell(tr,k,q,tag,d){ let ic,nm; if(String(k).startsWith('chest:')){ const t=+k.slice(6); ic=chestIcon(46,t); nm=CHESTN[t]; } else if(k==='coins'){ ic=coinIcon(40); nm='金币'; } else if(k==='stars'){ ic=starIcon(40); nm='星尘'; } else if(String(k).startsWith('tm:')){ const x=+k.slice(3); ic=iImg('tm_'+MV[TMS[x]][1],44); nm=`TM${String(x).padStart(2,'0')} ${MV[TMS[x]][0]}`; } else { ic=iImg(k,44); nm=(ITEMS[k]||[k])[0]; }
  return `<button type="button" class="cxc t${tr}" data-chk="${k}" data-chtr="${tr}"${d!=null?` style="--d:${d}ms"`:''} title="${pvlEscH(nm)}">${tr?`<em>${CHT[tr][0]}</em>`:''}${tag?`<i class="cxtag ${tag==='NEW'?'nw':'dp'}">${tag}</i>`:''}<span class="cxi">${ic}</span><b>${nm}</b>${q?`<small>${q}</small>`:''}</button>`; }
const chBase=t=>[80,199,5,14].map(x=>Math.round(x*t*chMul()));   /* 宝箱一定有的金币、星尘范围（已经乘上训练家等级倍数）：宝箱页和掉落说明共用（Kris 2026-12-31：以前宝箱页写的是没乘等级的数字） */
function chPreview(t){ const [lo,hi,sl,sh]=chBase(t), one=k=>Object.keys(k)[0];
  const cur=`<div class="cxcurc"><span>${coinIcon(26)}</span><b>金币</b><small title="跟着训练家等级增加，每升 1 级 +10%">${lo.toLocaleString()} – ${hi.toLocaleString()}</small></div><div class="cxcurc"><span>${starIcon(26)}</span><b>星尘</b><small title="跟着训练家等级增加，每升 1 级 +10%">${sl} – ${sh}</small></div><div class="cxcurc rolls"><span>🎲</span><b>随机道具 ×${t+1}</b><small>${t>=3?`保底稀有道具 ×${t>=4?2:1}${t>=4?' · TM ×1':''}`:'每件按掉落概率抽'}</small></div>`;
  const leg=[one(STONES),'b_master','m_xp4','b_beast'].filter(k=>ITEMS[k]).map(k=>chCell(3,k)), sup=Object.keys(ZC).slice(0,3).map(k=>chCell(2,k)), rare=[chCell(1,'tm:'+(+Object.keys(TMS)[0]))], com=['br_oran','ball','b_great','b_ultra','m_xp1','link'].filter(k=>k&&ITEMS[k]).map(k=>chCell(0,k));
  return {cur,tiers:[[3,'传说','超级石、大师球、究极球、神奇糖果、经验糖果 XL'+(t>=3?' · 保底稀有道具从这里出':''),leg],[2,'超稀有','Z 纯晶（18 种）',sup],[1,'稀有','招式学习器 TM',rare],[0,'普通','树果、精灵球、进化道具、经验糖果、携带道具',com]]}; }
function chOdds(t){ const row=(n,p,tr)=>`<tr class="t${tr}"><td>${n}</td><td>${p}</td></tr>`;
  showRes({title:`${CHESTN[t]} · 掉落概率`,sub:'每个宝箱的内容和每件随机道具的概率',body:`<div class="cxodd">
    <p><b>每个${CHESTN[t]}一定有：</b>金币 ${chBase(t)[0].toLocaleString()}–${chBase(t)[1].toLocaleString()}、星尘 ${chBase(t)[2]}–${chBase(t)[3]}（训练家 Lv${Math.min(100,S.tl||1)}：×${chMul().toFixed(1)}，每升 1 级 +10%）、随机道具 ×${t+1}${t>=3?`、稀有道具 ×${t>=4?2:1}`:''}${t>=4?'、招式学习器 ×1':''}</p>
    <h4>随机道具（每件）</h4><table>${row('树果 ×1–2','24%',0)}${row('携带 / 战斗道具 ×1–2','18%',0)}${row('精灵球 / 超级球 / 高级球 ×2–3','10%',0)}${row('进化道具','8%',0)}${row('神奇糖果 / 经验糖果','8%',0)}${row('招式学习器 TM','8%',1)}${row('超级石','6%',3)}${row('Z 纯晶','6%',2)}${row('星尘 10–24','6%',0)}${row('金币 100–299','6%',0)}</table>
    ${t>=3?`<h4>稀有道具（保底那件）</h4><table>${row('超级石','30%',3)}${row('Z 纯晶','30%',2)}${row('究极球 ×2','15%',3)}${row('经验糖果 XL ×2','15%',3)}${row('大师球','10%',3)}</table>`:''}</div>`,actions:[['知道了',()=>{ $('#gpop').hidden=true; },'alt']]}); }
/* 点道具卡看详情（小卡片，点别处关掉） */
function chBindCells(root){ root.querySelectorAll('.cxc[data-chk]').forEach(c=>c.onclick=e=>{ e.stopPropagation(); chDet(c); }); }
function chDet(c){ document.querySelectorAll('.cxdet').forEach(x=>x.remove()); const k=c.dataset.chk, tr=+c.dataset.chtr; let nm,ds,own;
  if(k.startsWith('chest:')){ const t=+k.slice(6); nm=CHESTN[t]; ds=CHEST_DESC[t]+' 到「珍宝阁 → 宝箱」打开。'; own='×'+(S.chests[t]||0); }
  else if(k==='coins'){ nm='金币'; ds='买东西、刷新、升级设施都要用。'; own=(+S.coins).toLocaleString(); } else if(k==='stars'){ nm='星尘'; ds='抽宝可梦、强化用的货币。'; own=(+S.stars).toLocaleString(); }
  else if(k.startsWith('tm:')){ const x=+k.slice(3), m=MV[TMS[x]]; nm=`TM${String(x).padStart(2,'0')} ${m[0]}`; ds=`${m[1]}属性招式学习器，在宝可梦详情里教给能学的宝可梦。`; own=S.tm&&S.tm[x]?'已拥有':'还没有'; }
  else { nm=(ITEMS[k]||[k])[0]; ds=(ITEMS[k]||[])[1]||''; own='×'+(S.items[k]||0); }
  const d=document.createElement('div'); d.className='cxdet t'+tr; d.innerHTML=`<b>${pvlEscH(nm)}</b>${tr?`<em>${CHT[tr][0]}</em>`:'<em class="c0">普通</em>'}<p>${pvlEscH(ds)}</p><small>背包里：${own}</small>`; document.body.appendChild(d);
  const r=c.getBoundingClientRect(), w=Math.min(260,innerWidth-16); d.style.width=w+'px'; let x=r.left+r.width/2-w/2; x=Math.max(8,Math.min(innerWidth-w-8,x)); let y=r.bottom+6; if(y+d.offsetHeight>innerHeight-8) y=r.top-d.offsetHeight-6; d.style.left=x+'px'; d.style.top=y+'px';
  setTimeout(()=>{ const off=ev=>{ if(!d.contains(ev.target)){ d.remove(); document.removeEventListener('pointerdown',off,true); } }; document.addEventListener('pointerdown',off,true); },0); }
function rBag(){ if(!BAGTABS.some(x=>x[0]===bagTab)) bagTab='items';
  const row=(l,r)=>`<div class="item"><div class="l">${rowImg(l)}<div style="min-width:0">${l}</div></div><div class="row">${r}</div></div>`;
  const selS='padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit';
  const qty=(k,on)=>{ const n=S.items[k]||0; return `<span class="bagqw"><input class="bagq" type="number" min="1" max="${Math.max(1,n)}" value="1" data-q="${k}" aria-label="数量" ${n&&on?'':'disabled'}><button class="btn alt bagqm" data-qmax="${k}" data-qv="${n}" ${n>1&&on?'':'disabled'}>全部</button></span>`; };
  const offBtn=k=>bagOff(k).length?`<button class="btn alt" data-boff="${k}">取下</button>`:'';
  const head=`<div class="card xhero bgh"><div class="xart" style="background-image:url(${XART.bag})"></div><h2 class="xt">背包</h2>${TEST?`<div class="muted"><b>${DEVALL()?'开发者模式：所有道具、宝石、石板、专属道具、TM 全开':'测试模式：道具和 TM 无限（没开放的除外）'}，金币和星尘保持充足。</b></div>`:''}
  <div class="row" style="margin:10px 0" role="tablist">${BAGTABS.map(([k,n])=>`<button class="btn fchip ${bagTab===k?'on':'alt'}" data-bt="${k}">${n}</button>`).join('')}</div></div>`;
  let body='';
  if(bagTab==='items'){
    body=`<div class="card"><h2>道具</h2><div class="list">${['berry','candy','m_xp1','m_xp2','m_xp3','m_xp4'].map(k=>row(`<b>${ITEMS[k][0]} ×${S.items[k]||0}</b><div class="muted">${rareOK(k)?ITEMS[k][1]:rareNeed(k)}</div>`,`${qty(k,rareOK(k))}<button class="btn" data-use="${k}" ${S.items[k]&&rareOK(k)?'':'disabled'}>使用</button>`)).join('')}${(S.items.zcell||0)>0||zcOn()?row(`<b>${ITEMS.zcell[0]} ×${S.items.zcell||0}</b><div class="muted">在基格尔德的详情里切换 50% / 10% 形态用，每次 ${ZY_COST} 个</div>`,''):''}</div></div>`;
  } else if(bagTab==='berry'){
    body=`<div class="card"><h2>树果（${Object.keys(BERRY).length} 种）</h2><div class="muted" style="margin-bottom:8px">树果可以喂、战斗里用或直接使用，也能拿去农场种。</div><div class="list">${Object.keys(BERRY).map(k=>{ const b=BERRY[k], n=S.items[k]||0; const act=b.t==='bat'?'<span class="muted">战斗中使用</span>':`${b.t==='g2'?'':qty(k,1)}<button class="btn" data-bu="${k}" ${n?'':'disabled'}>使用</button>`; return row(`<b>${ITEMS[k][0]} ×${n}</b><div class="muted">${b.d} · 生长 ${BERRY_H[k]||2} 小时</div>`,act); }).join('')}</div></div>`;
  } else if(bagTab==='med'){
    body=`<div class="card"><h2>药品</h2><div class="muted" style="margin-bottom:8px">药品在战斗里用，要通关条件够了才开放（见指南）。你现在同一地区最多赢了 ${gymBest()} 个道馆、拿下 ${champCount()} 个冠军。</div><div class="list">${PPU_K.map(k=>{ const n=S.items[k]||0; return row(`<b>${ITEMS[k][0]} ×${n}</b><div class="muted">${ITEMS[k][1]}</div>`,`<button class="btn" data-bppu="${k}" ${n?'':'disabled'}>使用</button>`); }).join('')}${VIT_K.map(k=>{ const n=S.items[k]||0; return row(`<b>${ITEMS[k][0]} ×${n}</b><div class="muted">${ITEMS[k][1]}</div>`,`<button class="btn" data-bvit="${k}" ${n?'':'disabled'}>使用</button>`); }).join('')}${['potion',...Object.keys(MED).filter(k=>!k.startsWith('m_xp'))].map(k=>{ const ul=unlockText(k); return row(`<b>${ITEMS[k][0]} ×${S.items[k]||0}</b><div class="muted">${ITEMS[k][1]}</div>`,ul?`<span class="tag">${ul}</span>`:'<span class="muted">战斗中使用</span>'); }).join('')}</div></div>`;
  } else if(bagTab==='hold'){
    const ms=k=>String(k).startsWith('zc_');
    const opts=Object.keys(ITEMS).filter(k=>((typeof HOLDI!=='undefined'&&HOLDI[k])||(typeof HDBR!=='undefined'&&HDBR[k])||(k.startsWith('zc_')&&ZC[k]))&&((S.items[k]||0)>0||bagOff(k).length)).sort((a,b)=>(ms(a)?1:0)-(ms(b)?1:0));
    body=`<div class="card"><h2>携带道具</h2><div class="muted" style="margin-bottom:8px">Z 纯晶和火焰宝珠 / 剧毒宝珠 / 红线这些携带道具，要让宝可梦携带，战斗时才会起作用（携带道具一个；超级石 / Z 纯晶另占一格，二选一；超级石在「超级石」分页）。按「携带」再选宝可梦。</div><div class="list">${opts.map(k=>{ const w=bagOff(k); return row(`<b>${ITEMS[k][0]} ×${S.items[k]||0}</b>${w.length?` <span class="tag r3">${w.length} 只携带中</span>`:''}<div class="muted">${ITEMS[k][1]}${w.length?' · 携带：'+w.slice(0,6).map(x=>nameOf(x)).join('、')+(w.length>6?' 等':''):''}</div>`,`${offBtn(k)}<button class="btn" data-hold="${k}" ${(S.items[k]||0)>0?'':'disabled'}>携带</button>`); }).join('')||'<div class="muted">背包里还没有携带道具。可以到商场买，或从宝箱里抽。</div>'}</div></div>`;
  } else if(bagTab==='mint'){   /* 性格薄荷（Kris 2026-11-03）：全部 25 种；放进培育中心的性格栏用 */
    body=`<div class="card"><h2>性格薄荷（${Object.keys(MINTS).filter(k=>S.items[k]>0).length}/${Object.keys(MINTS).length} 种）</h2><div class="muted" style="margin-bottom:8px">传说道具，从珍宝阁抽，不能卖、不能交换。到「培育中心 → 性格培育」选宝可梦和薄荷，把性格改成对应的性格。${TEST?'测试模式下每种薄荷都有 99 个。':''}</div><div class="list">${Object.keys(MINTS).map(k=>row(`<b>${ITEMS[k][0]} ×${S.items[k]||0}</b><div class="muted">${ITEMS[k][1]}</div>`,'<span class="muted">培育中心用</span>')).join('')}</div></div>`;
  } else if(bagTab==='gem'){   /* 宝石（Kris 2026-10-29）：全部 18 种，没有的变灰；一个宝石只能给一只宝可梦带 */
    const who=k=>S.mons.filter(x=>x.gem===k);
    body=`<div class="card"><h2>宝石</h2><div class="muted" style="margin-bottom:8px">传说道具，从珍宝阁「常驻 · 道具（宝石）」抽，18 种随机。携带后，每场战斗第一次使出同属性的攻击招式威力 ×1.3，战斗结束宝石还在；一个宝石只能给一只宝可梦带。按「携带」再选宝可梦。</div>
    <div class="list">${Object.keys(GEMS).map(k=>{ const n=S.items[k]||0, w=who(k), has=n>0||w.length; return `<div class="item" style="${has?'':'opacity:.45'}"><div class="l">${iImg(k,32)}<div style="min-width:0"><b>${ITEMS[k][0]} ×${n}</b>${w.length?` <span class="tag r3">${w.length} 只携带中</span>`:''}<div class="muted">${GEMS[k]}属性招式 ×1.3${w.length?' · 携带：'+w.map(x=>SP[x.id][0]).join('、'):''}</div></div></div><div class="row">${w.length?`<button class="btn alt" data-ungem="${k}">取下</button>`:''}<button class="btn" data-bgem="${k}" ${n?'':'disabled'}>${n?'携带':'没有'}</button></div></div>`; }).join('')}</div></div>`;
  } else if(bagTab==='sig'){   /* 专属道具（Kris 2026-11-03）：全部列出，没有的变灰；在宝可梦详情的「专属道具」面板里带上 */
    body=`<div class="card"><h2>专属道具</h2><div class="muted" style="margin-bottom:8px">传说宝可梦的专属道具（含阿尔宙斯的石板），不能卖、不能拍卖、不能交换。每种最多 1 个，带上不消耗，同种的几只可以一起用。带上以后，自己属性的攻击招式威力 ×1.2；要给对应的宝可梦带，在它的详情页「专属道具」里点。</div>
    <div class="list">${Object.keys(SIGN).map(k=>{ const n=Math.min(1,S.items[k]||0), w=S.mons.filter(x=>x.sig===k), has=n>0||w.length; return `<div class="item" style="${has?'':'opacity:.45'}"><div class="l">${iImg(k,32)}<div style="min-width:0"><b>${ITEMS[k][0]} ×${n}</b>${w.length?` <span class="tag r3">${w.length} 只携带中</span>`:''}<div class="muted">${SIGN[k].sp.map(i=>SP[i]?SP[i][0]:i).join('、')}${w.length?' · 携带：'+w.map(x=>nameOf(x)).join('、'):''}</div></div></div></div>`; }).join('')}${PL_ORDER.map(k=>{ const n=Math.min(1,S.items[k]||0), w=S.mons.filter(x=>x.id===493&&x.plate===k), t=PLATES[k]; return `<div class="item" style="${n?'':'opacity:.45'}"><div class="l">${iImg(k,32)}<div style="min-width:0"><b>${ITEMS[k][0]} ×${n}</b>${w.length?` <span class="tag r3">${w.length} 只携带中</span>`:''}<div class="muted">${SP[493][0]} · ${t==='legend'?'全属性':t+'系'}</div></div></div></div>`; }).join('')}</div></div>`;   /* 阿尔宙斯的石板也算专属道具（Kris 2026-12-27） */
  } else if(bagTab==='mega'){   /* 超级石（Kris 2026-10-29）：全部列出，没有的变灰；按「携带」只列出对应的宝可梦 */
    const ks=Object.keys(STONES).sort((a,b)=>STONES[a].sp-STONES[b].sp), own=ks.filter(k=>(S.items[k]||0)>0||bagOff(k).length);
    const line=k=>{ const n=S.items[k]||0, who=bagOff(k), has=n>0||who.length; return `<div class="item" style="${has?'':'opacity:.45'}"><div class="l">${iImg(k,32)}<div style="min-width:0"><b>${ITEMS[k][0]} ×${n}</b>${who.length?` <span class="tag r3">${who.length} 只携带中</span>`:''}<div class="muted">${SP[STONES[k].sp][0]} 用${who.length?' · 携带：'+who.map(x=>SP[x.id][0]).join('、'):''}</div></div></div><div class="row">${offBtn(k)}<button class="btn" data-hold="${k}" ${n?'':'disabled'}>${n?'携带':'没有'}</button></div></div>`; };
    body=`<div class="card"><h2>超级石</h2><div class="muted" style="margin-bottom:8px">传说道具。让对应的宝可梦携带，战斗里用超级手环 Mega 进化（放在「Z纯晶 / 超级石」这一格，和携带道具分开）。商场不卖，打赢「超级进化挑战」会送，其他来源看指南「哪里能得到」。已收集 ${own.length} / ${ks.length}。</div><div class="list">${ks.map(line).join('')}</div></div>`;
  } else if(bagTab==='mochi'){   /* 粘糕：按「使用」再选宝可梦，每种最多吃 3 个 */
    body=`<div class="card"><h2>粘糕</h2><div class="muted" style="margin-bottom:8px">传说道具。每个让一项基础点数 +10，每一种最多吃 3 个；净空粘糕会把基础点数全部清掉。不能拍卖、不能交换。</div>
    <div class="list">${Object.keys(MOCHI).map(k=>{ const n=S.items[k]||0; return `<div class="item" style="${n?'':'opacity:.45'}"><div class="l">${iImg(k,32)}<div style="min-width:0"><b>${ITEMS[k][0]} ×${n}</b><div class="muted">${ITEMS[k][1]}</div></div></div><div class="row"><button class="btn" data-bmochi="${k}" ${n?'':'disabled'}>使用</button></div></div>`; }).join('')}</div></div>`;
  } else if(bagTab==='evo'){
    const evk=Object.keys(S.items).filter(k=>(k[0]==='i'||k==='link')&&ITEMS[k]&&S.items[k]>0);
    const use=k=>S.mons.filter(x=>{ const e=evoFor(x,k); return e&&evoOK(x,e); });
    const cnt={}; evk.forEach(k=>cnt[k]=use(k).length);
    if(!evk.includes(evoSel)) evoSel=evk.find(k=>cnt[k])||evk[0]||null;
    const list=evoSel?use(evoSel):[];
    body=`<div class="card"><h2>进化道具</h2><div class="muted" style="margin-bottom:8px">先点一个进化道具，再从下面选要用的宝可梦。灰色的是现在没有宝可梦能用的。</div>
    <div class="evogrid">${evk.map(k=>`<button class="evob ${evoSel===k?'on':''} ${cnt[k]?'':'dim'}" data-evk="${k}" aria-pressed="${evoSel===k}">${iImg(k,32)}<b>${ITEMS[k][0]}</b><small>×${S.items[k]} · ${cnt[k]?cnt[k]+' 只能用':'没有能用的'}</small></button>`).join('')||'<div class="muted">还没有进化道具，可以从宝箱、抽道具、商场或地图探索得到。</div>'}</div></div>
    ${evoSel?`<div class="card"><h2>${iImg(evoSel,28)} ${ITEMS[evoSel][0]} · 选择宝可梦</h2><div class="muted" style="margin-bottom:8px">${ITEMS[evoSel][1]}。用了会消耗 1 个，宝可梦立刻进化。</div><div class="list">${list.slice(0,60).map(x=>{ const e=evoFor(x,evoSel); return row(`<b style="display:none"></b><div class="row" style="gap:8px"><img src="${spf(x.id,x.shiny)}" alt="" style="width:44px;height:44px;image-rendering:pixelated"><span><b>${SP[x.id][0]}</b>${gSym(x.g)} Lv${x.lv}${x.shiny?' '+shTag(x.shiny):''}<div class="muted">→ ${evNm(e.to)}</div></span><img src="${spf(e.to,x.shiny)}" alt="" style="width:44px;height:44px;image-rendering:pixelated;opacity:.8"></div>`,`<button class="btn red" data-evo2="${x.uid}:${e.to}">进化</button>`); }).join('')||'<div class="muted">现在没有宝可梦能用这个道具。</div>'}</div>${list.length>60?`<div class="muted">只显示前 60 只，共 ${list.length} 只</div>`:''}</div>`:''}`;
  } else if(bagTab==='tm'){
    body=`<div class="card"><h2>技能机器 TM</h2><div class="muted" style="margin-bottom:8px">TM 可以反复使用。按「使用」选学得会的宝可梦，再选要忘记哪一个招式。每种宝可梦能学哪些 TM 是按原作的数据判断的。已收集 ${Object.keys(S.tm).length}/${Object.keys(TMS).length}。</div>
    ${tmFiltBar(tmF,'tmb')}<div id="tmblist">${bagTmRows()}</div></div>`;
  } else if(bagTab==='ball'){
    body=`<div class="card"><h2>精灵球（${BALLS.length} 种）</h2><div class="muted" style="margin-bottom:8px">野外战斗赢了以后选球去捕捉。捕获率 = 稀有度基础值 × 球的倍率，最高 99%。</div><div class="list">${BALLS.map(x=>row(`<b>${x.n} ×${S.items[x.k]||0}</b><div class="muted">${x.d}</div>`,'<span class="muted">战斗中使用</span>')).join('')}</div></div>`;
  } else {
    body=`<div class="card"><h2>手环 / 腕带</h2><div class="list">${['megaring','dynaband','teraorb','zring'].map(k=>row(`<b>${ITEMS[k][0]}</b><div class="muted">${ITEMS[k][1]}</div>`,`${GIMC[k]&&!gimOK(k)?`<span class="tag">${gimNeed(k)}</span>`:'<span class="tag">已拥有 · 不会用完</span>'}`)).join('')}</div></div>`;
  }
  $('#main').innerHTML=`<section class="panel">${head}${body}</section>`;
  document.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>{ bagTab=b.dataset.bt; rBag(); });
  const tmRe=()=>{ const el=$('#tmblist'); if(el){ el.innerHTML=bagTmRows(); bindTmb(); } };
  const bindTmb=()=>{ if($('#tmmore')) $('#tmmore').onclick=()=>{ tmF.n+=40; tmRe(); }; document.querySelectorAll('[data-tm]').forEach(b=>b.onclick=()=>bagTmUse(b.dataset.tm)); };
  tmBindBar(tmF,'tmb',()=>{ tmF.n=40; tmRe(); }); bindTmb();
  const lvNote=k=>x=>`最多用 ${bagCap(x,k)} 个`;
  document.querySelectorAll('[data-use]').forEach(b=>b.onclick=()=>{ const k=b.dataset.use; if(!(S.items[k]>0)) return; const Q=bagQ(k);
    bagPick(`对谁使用 ${ITEMS[k][0]}${Q>1?` ×${Q}`:''}？`,x=>x.lv<100,lvNote(k),m=>{ const lv0=m.lv; let used=0;
    const once=()=>{
    if(k==='berry'){ S.items[k]--; bond(m,8); S.stats.fed++; prog('fed'); const x=Math.round(18*expMult(m)); const u=addExp(m,x); toast(u?`${SP[m.id][0]} 升到 Lv${m.lv}！`:`吃得很开心 +${x} 经验`); }
    else if(k.startsWith('m_xp')){ const x=[100,500,2000,8000][+k.slice(4)-1]; S.items[k]--; const u=addExp(m,x); toast(u?`${SP[m.id][0]} 升到 Lv${m.lv}！`:`${SP[m.id][0]} +${x} 经验`); }
    else { if(m.lv>=100) return toast('已经满级了'); S.items[k]--; addExp(m,need(m.lv)-m.exp); toast(`${SP[m.id][0]} 升到 Lv${m.lv}！`); }
    return 1; };
    for(let i=0;i<Q;i++){ if(!(S.items[k]>0)||m.lv>=100||!once()) break; used++; }
    if(used>1) toast(`对 ${SP[m.id][0]} 使用了 ${used} 个${ITEMS[k][0]}`+(m.lv>lv0?`，Lv${lv0} → Lv${m.lv}`:''));
    save(); render(); }); });
  document.querySelectorAll('[data-bu]').forEach(b=>b.onclick=()=>{ const k=b.dataset.bu, bv=BERRY[k]; if(!(S.items[k]>0)) return; const Q=bagQ(k);
    const go=m=>{ const lv0=m?m.lv:0; let used=0;
    const once=()=>{
    if(bv.t==='exp'){ S.items[k]--; bond(m,5); S.stats.fed++; prog('fed'); const x=Math.round(bv.v*expMult(m)), u=addExp(m,x); toast(u?`${SP[m.id][0]} 升到 Lv${m.lv}！`:`${SP[m.id][0]} +${x} 经验`); }
    else if(bv.t==='evd'){ m.ev=m.ev||{}; const ev=m.ev[bv.s]||0; if(!ev&&(m.fr||0)>=100) return toast(`${SP[m.id][0]} 的${STN[bv.s]}努力值是 0，亲密度也满了，用不上`); S.items[k]--; bond(m,10); if(ev>0) m.ev[bv.s]=Math.max(0,ev-10); toast(ev>0?`${SP[m.id][0]} 的${STN[bv.s]}努力值 -${Math.min(10,ev)}，亲密度 +10`:`${SP[m.id][0]} 的亲密度 +10`); }
    else if(bv.t==='friend'){ S.items[k]--; m.fr=Math.min(255,(m.fr||0)+bv.v); toast(`${SP[m.id][0]} 的亲密度 +${bv.v}`); }
    else if(bv.t==='team'){ S.items[k]--; const L=S.team.map(mon).filter(Boolean); L.forEach(x=>addExp(x,bv.v)); toast(`队伍 ${L.length} 只宝可梦各 +${bv.v} 经验`); }
    else if(bv.t==='star'){ S.items[k]--; S.stars+=bv.v; toast(`星尘 +${bv.v}`); }
    else if(bv.t==='cb'){ S.items[k]--; S.cb=1; toast('下一次捕捉成功率 ×1.5'); }
    else if(bv.t==='lure'){ if(wildField().length>=WILD_N) return toast(`野外已经满了（${WILD_N} 只），等下一批刷新再用`); S.items[k]--; const rr=Math.random(), rar=bv.v>1?(rr<.5?3:2):wildRar(), id=pickWild(rar,S.tl||1), now=Date.now(); S.wild.push({wid:now+Math.floor(Math.random()*999),shiny:rollShiny(),g:gRoll(id),id,lv:rollLv(id,'wild'),exp:wildEnd()}); toast(`引来了一只野生的 ${SP[id][0]}！到「冒险 → 野外」看看`); }
    return 1; };
    for(let i=0;i<Q;i++){ if(!(S.items[k]>0)||(bv.t==='exp'&&m.lv>=100)||!once()) break; used++; if(bv.t==='cb') break; }
    if(used>1) toast(`使用了 ${used} 个${ITEMS[k][0]}`+(m&&m.lv>lv0?`，${SP[m.id][0]} Lv${lv0} → Lv${m.lv}`:''));
    save(); render(); };
    if(bv.t==='exp') return bagPick(`给谁吃 ${ITEMS[k][0]}${Q>1?` ×${Q}`:''}？`,x=>x.lv<100,lvNote(k),go);
    if(bv.t==='evd') return bagPick(`给谁吃 ${ITEMS[k][0]}${Q>1?` ×${Q}`:''}？`,()=>true,x=>`${STN[bv.s]}努力值 ${(x.ev||{})[bv.s]||0} · 亲密度 ${x.fr||0}`,go);
    if(bv.t==='friend') return bagPick(`给谁吃 ${ITEMS[k][0]}${Q>1?` ×${Q}`:''}？`,()=>true,x=>`亲密度 ${x.fr||0}`,go);
    go(null); });
  document.querySelectorAll('[data-hold]').forEach(b=>b.onclick=()=>{ const k=b.dataset.hold; if(!(S.items[k]>0)) return toast('没有'+ITEMS[k][0]);
    const can=x=>x.held!==k&&x.ms!==k&&(heldOpts(x).includes(k)||(typeof msOpts==='function'&&msOpts(x).includes(k)));
    bagPick(`让谁携带 ${ITEMS[k][0]}？`,can,x=>bagHeldNote(x)||'没有携带',x=>{ equip(x,k); toast(`${nameOf(x)} 携带了 ${ITEMS[k][0]}`); render(); }); });
  document.querySelectorAll('[data-boff]').forEach(b=>b.onclick=()=>{ const k=b.dataset.boff;
    bagPick(`取下谁的 ${ITEMS[k][0]}？`,x=>x.held===k||x.ms===k,()=>'',x=>{ if(x.ms===k) equipMS(x,null); else equip(x,null); toast(`取下了 ${nameOf(x)} 的 ${ITEMS[k][0]}`); render(); }); });
  document.querySelectorAll('[data-bmochi]').forEach(b=>b.onclick=()=>{ const k=b.dataset.bmochi, i=MOCHI[k][0];
    const can=k==='mc_clear'?x=>bpTotal(x)>0:x=>bpOf(x,i)<BPMAX;
    bagPick(`对谁使用 ${ITEMS[k][0]}？`,can,k==='mc_clear'?x=>`基础点数 ${bpTotal(x)}`:x=>`${STN[i]} 已吃 ${bpOf(x,i)/BPSTEP}/3`,x=>{ useMochi(x,k); render(); }); });
  document.querySelectorAll('[data-bgem]').forEach(b=>b.onclick=()=>{ const k=b.dataset.bgem; if(!(S.items[k]>0)) return toast('没有这个宝石');
    bagPick(`让谁携带 ${ITEMS[k][0]}？`,x=>x.gem!==k,x=>x.gem&&ITEMS[x.gem]?'携带：'+ITEMS[x.gem][0]:'没有宝石',m=>{ if(m.gem) S.items[m.gem]=(S.items[m.gem]||0)+1; S.items[k]--; m.gem=k; save(); toast(`${nameOf(m)} 携带了 ${ITEMS[k][0]}`); render(); }); });
  document.querySelectorAll('[data-ungem]').forEach(b=>b.onclick=()=>{ const k=b.dataset.ungem;
    bagPick(`取下谁的 ${ITEMS[k][0]}？`,x=>x.gem===k,()=>'',m=>{ S.items[m.gem]=(S.items[m.gem]||0)+1; delete m.gem; save(); toast(`取下了 ${nameOf(m)} 的宝石`); render(); }); });
  document.querySelectorAll('[data-evk]').forEach(b=>b.onclick=()=>{ evoSel=b.dataset.evk; rBag(); });
  document.querySelectorAll('[data-evo2]').forEach(b=>b.onclick=()=>{ const [u,to]=b.dataset.evo2.split(':'); const x=mon(+u); if(x) evolve(x,+to); });
  function bagTmUse(n){ const id=TMS[n];
    bagPick(`谁要学 ${MV[id][0]}？`,x=>tmOK(x,id)&&!getMoves(x).includes(id),x=>getMoves(x).map(i=>`<span style="white-space:nowrap">${MV[i][0]}</span>`).join('、'),x=>{ const mv=getMoves(x); if(mv.length<4){ mv.push(id); x.lnew=(x.lnew||[]).concat(id); } else { x.pend=x.pend||[]; if(!x.pend.includes(id)) x.pend.push(id); x.pf=x.pf||[]; if(!x.pf.includes(id)) x.pf.push(id); } save(); tmPopFor=null; sigPopFor=null; monOpen=false; learnPop(x.uid); }); }   /* 和宝可梦详情学 TM 一样：用「想学会」弹窗选要忘记哪一个 */
}
/* ---------- 背包改版（Kris 2026-12-18）：左边分类、中间一样大的道具格子（底色按稀有度）、右边详情（说明 + 使用 / 携带等按钮都在这里）。
   做法：照原本画好每个分页，再把道具一行一行搬进格子 / 详情（原本的按钮和功能都不变）。上面有搜索、排序、稀有度筛选；可以锁定道具（锁了不会出现在出售 / 拍卖 / 交换里） ---------- */
S.ilock=S.ilock||{};
const ilocked=k=>!!(S.ilock&&S.ilock[k]);
const BAGIC={items:'m_xp2',berry:'br_oran',med:'potion',ball:'ball',evo:'link',tm:'tm_火',key:'megaring'};
const bagIcon=k=>{ const m={hold:Object.keys(HOLDI||{})[0],mega:Object.keys(STONES)[0],gem:Object.keys(GEMS)[0],sig:Object.keys(SIGN)[0],mint:Object.keys(MINTS)[0],mochi:Object.keys(MOCHI)[0]}; return iImg(BAGIC[k]||m[k]||'ball',22); };
let bagUI={q:'',sort:'def',r:-1,sel:{}};
function bagCellKey(nm){ if(/^TM\d+/.test(nm)){ const id=TMS[parseInt(nm.slice(2),10)]; return id&&MV[id]?{k:null,tm:'tm_'+MV[id][1],r:1}:{k:null,r:1}; } const k=NAMEKEY[nm]; return {k,r:k&&ITEMS[k]?itemRar(k):0}; }
function bagGridify(list){ const items=[...list.children].filter(e=>e.classList.contains('item')&&e.querySelector('.l b')); if(!items.length) return null;
  const grid=document.createElement('div'); grid.className='baggrid'; grid.setAttribute('role','listbox'); grid.setAttribute('aria-label','道具');
  const store=document.createElement('div'); store.className='bagstore'; store.hidden=true;
  items.forEach((it,i)=>{ const b=it.querySelector('.l b'), raw=b.textContent.trim(), m=raw.match(/×\s*([\d,]+)\s*$/), n=m?+m[1].replace(/,/g,''):null, name=raw.replace(/\s*×\s*[\d,]+\s*$/,'').trim(), K=bagCellKey(name), img=it.querySelector('.l>img,.l>svg');
    const dim=it.style.opacity==='0.45'||n===0, c=document.createElement('button'); c.type='button'; c.className=`bagc r${K.r}${dim?' dim':''}${K.k&&ilocked(K.k)?' lk':''}`; c.dataset.bi=i; c.dataset.nm=name; c.dataset.n=n==null?-1:n; c.dataset.r=K.r; c.dataset.k=K.k||''; c.title=name; c.setAttribute('role','option');
    c.innerHTML=`<span class="bagci">${img?img.outerHTML:''}</span><b>${name}</b>${n!=null?`<small>${n>9999?'9999+':'×'+n.toLocaleString()}</small>`:''}${K.k&&ilocked(K.k)?'<i class="baglk" aria-label="已锁定">🔒</i>':''}`;
    c._txt=(name+' '+it.textContent).toLowerCase(); it.dataset.bi=i; store.appendChild(it); grid.appendChild(c); });
  list.replaceWith(grid); grid.after(store); return grid; }
function bagApply(grid){ if(!grid) return; const q=bagUI.q.trim().toLowerCase(), cs=[...grid.querySelectorAll('.bagc')];
  cs.forEach(c=>{ c.hidden=!!((q&&!c._txt.includes(q))||(bagUI.r>=0&&+c.dataset.r!==bagUI.r)); });
  const S0=cs.slice().sort((a,b)=>bagUI.sort==='n'?(+b.dataset.n)-(+a.dataset.n):bagUI.sort==='nm'?a.dataset.nm.localeCompare(b.dataset.nm,'zh'):bagUI.sort==='r'?(+b.dataset.r)-(+a.dataset.r)||(+b.dataset.n)-(+a.dataset.n):(+a.dataset.bi)-(+b.dataset.bi));
  S0.forEach(c=>grid.appendChild(c)); const v=cs.filter(c=>!c.hidden).length, cnt=grid.parentElement.querySelector('.bagcnt'); if(cnt) cnt.textContent=`共 ${v} 种`;
  const e=grid.parentElement.querySelector('.bagno'); if(e) e.hidden=v>0; }
function bagShow(grid,i,root){ const det=(root||document).querySelector('.bagdet'); if(!det||!grid) return; const store=grid.parentElement.querySelector('.bagstore'), cur=det.querySelector('.item');
  if(cur&&store) store.appendChild(cur); grid.querySelectorAll('.bagc').forEach(c=>{ const on=c.dataset.bi===String(i); c.classList.toggle('on',on); c.setAttribute('aria-selected',String(on)); });
  const c=grid.querySelector(`.bagc[data-bi="${i}"]`), it=store&&store.querySelector(`.item[data-bi="${i}"]`); if(!c||!it){ det.innerHTML='<div class="bagdh muted">点一个道具看详情。</div>'; return; }
  bagUI.sel[bagTab]=c.dataset.nm; const k=c.dataset.k, r=+c.dataset.r, n=+c.dataset.n, canLock=k&&ITEMS[k]&&itemVal(k)>0;
  det.innerHTML=`<div class="bagdh r${r}"><span class="bagdi">${c.querySelector('.bagci').innerHTML}</span><div><b>${c.dataset.nm}</b><div class="bagdt"><span class="tag" style="color:${RARC[r]};border-color:${RARC[r]}">${RAR4[r]}</span>${n>=0?`<span class="muted">持有 ${n.toLocaleString()}</span>`:''}${k&&itemVal(k)>0?`<span class="muted">参考价 ${itemVal(k).toLocaleString()} 金币</span>`:''}</div></div></div>
    ${canLock?`<button type="button" class="baglock${ilocked(k)?' on':''}" data-ilock="${k}" aria-pressed="${ilocked(k)}">${ilocked(k)?'🔒 已锁定（不会被出售 / 拍卖 / 交换）· 点一下解锁':'🔓 锁定这个道具，避免误卖'}</button>`:''}`;
  det.appendChild(it); }
/* 背包的版面（分类、格子、搜索列、右边详情）在新内容上先整理好，再和画面对比着改：没变的格子、按钮都留着，不整页重画（Kris 2026-12-27）。
   格子、搜索、排序、稀有度的点击改成整页统一处理，元素留着或换新都不会绑两次 */
function bagSelInit(g,root){ bagApply(g); const want=bagUI.sel[bagTab], cs=[...g.querySelectorAll('.bagc')], pick=cs.find(c=>!c.hidden&&c.dataset.nm===want)||cs.find(c=>!c.hidden&&!c.classList.contains('dim'))||g.querySelector('.bagc:not([hidden])'); if(pick) bagShow(g,pick.dataset.bi,root); }
function bagGridIn(L){ const g=bagGridify(L); if(!g) return null; g.insertAdjacentHTML('afterend','<div class="bagno muted" hidden>没有符合条件的道具。</div>'); return g; }
function bagShape(root){ const sec=[...root.children].find(e=>e.matches&&e.matches('section.panel')); if(!sec) return; const head=sec.querySelector('.xhero');
  if(head){ const tl=head.querySelector('[role=tablist]'); if(tl) tl.remove(); [...head.querySelectorAll(':scope>.muted')].forEach(m=>{ if(/开发者模式|测试模式/.test(m.textContent)) m.remove(); });
    head.insertAdjacentHTML('beforeend',`<div class="bagsum"><span>${coinIcon(16)} ${S.coins.toLocaleString()} 金币</span><span>${starIcon(16)} ${(S.stars||0).toLocaleString()} 星尘</span><span>${Object.keys(S.items).filter(k=>S.items[k]>0&&ITEMS[k]).length} 种道具</span>${Object.keys(S.ilock||{}).length?`<span>🔒 锁定 ${Object.keys(S.ilock).length} 种</span>`:''}</div>`); }
  const body=[...sec.children].filter(x=>x!==head), wrap=document.createElement('div'); wrap.className='bagx';
  const cat=bagCatOf(bagTab), BN=Object.assign(Object.fromEntries(BAGTABS),{items:'糖果 / 经验'});
  wrap.innerHTML=`<nav class="bagnav" aria-label="背包分类">${BAGCAT.map(([c,n,ts])=>`<button type="button" class="bagn${cat[0]===c?' on':''}" data-bt="${cat[0]===c?bagTab:ts[0]}" aria-current="${cat[0]===c?'page':'false'}">${bagIcon(ts[0])}<span>${n}</span></button>`).join('')}</nav><div class="bagmain">${cat[2].length>1?`<div class="bagsub" role="tablist" aria-label="${cat[1]}">${cat[2].map(t=>`<button type="button" role="tab" class="bagst${bagTab===t?' on':''}" data-bt="${t}" aria-selected="${bagTab===t}">${bagIcon(t)}<span>${BN[t]}</span></button>`).join('')}</div>`:''}</div><aside class="bagdet" aria-live="polite"></aside>`;
  sec.appendChild(wrap); const main=wrap.querySelector('.bagmain'); body.forEach(x=>main.appendChild(x));
  const first=main.querySelector('.card'), list=bagTab==='tm'?main.querySelector('#tmblist .list'):bagTab==='evo'?null:first&&first.querySelector('.list');
  if(!list||!list.querySelector('.item')){ wrap.classList.add('nodet'); return; }
  if(bagTab!=='tm'){ const bar=document.createElement('div'); bar.className='bagbar';
    bar.innerHTML=`<input type="search" class="bagq2" placeholder="搜索道具" aria-label="搜索道具" value="${bagUI.q.replace(/"/g,'&quot;')}"><select class="bags" aria-label="排序">${[['def','默认顺序'],['n','数量多→少'],['r','稀有度高→低'],['nm','名称']].map(([v,t])=>`<option value="${v}" ${bagUI.sort===v?'selected':''}>${t}</option>`).join('')}</select><span class="bagrs">${[-1,0,1,2,3].map(r=>`<button type="button" class="bagr${bagUI.r===r?' on':''}" data-bagr="${r}" ${r>=0?`style="--rc:${RARC[r]}"`:''}>${r<0?'全部':RAR4[r]}</button>`).join('')}</span><span class="muted bagcnt"></span>`;
    list.before(bar); }
  const g=bagGridIn(list); if(g) bagSelInit(g,root); }
{ const _rb=rBag; rBag=function(){ window.__mPre=bagShape; try{ _rb(); } finally{ window.__mPre=null; }
  const tb=document.getElementById('tmblist'); if(tb&&bagTab==='tm') tb.__pre=f=>{ const L=f.querySelector('.list'); if(L&&L.querySelector('.item')){ const g=bagGridIn(L); if(g){ bagApply(g); queueMicrotask(()=>{ const lg=document.querySelector('#tmblist .baggrid'); if(lg) bagSelInit(lg); }); } } }; }; }   /* TM 分页的筛选会另外重写清单：一样先整理成格子再对比 */
document.addEventListener('click',e=>{ if(tab!=='bag') return; const c=e.target.closest&&e.target.closest('.baggrid .bagc'); if(c){ bagShow(c.closest('.baggrid'),c.dataset.bi); if(innerWidth<=1100){ const d=document.querySelector('.bagdet'); if(d) d.scrollIntoView({behavior:'smooth',block:'nearest'}); } return; }
  const r=e.target.closest&&e.target.closest('[data-bagr]'); if(r){ bagUI.r=+r.dataset.bagr; document.querySelectorAll('[data-bagr]').forEach(x=>x.classList.toggle('on',x===r)); bagApply(document.querySelector('#main .baggrid')); } });
document.addEventListener('input',e=>{ if(tab!=='bag'||!e.target.classList||!e.target.classList.contains('bagq2')) return; bagUI.q=e.target.value; bagApply(document.querySelector('#main .baggrid')); });
document.addEventListener('change',e=>{ if(tab!=='bag'||!e.target.classList||!e.target.classList.contains('bags')) return; bagUI.sort=e.target.value; bagApply(document.querySelector('#main .baggrid')); });
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-ilock]'); if(!b) return; const k=b.dataset.ilock; S.ilock=S.ilock||{}; if(S.ilock[k]) delete S.ilock[k]; else S.ilock[k]=1; save(); toast(S.ilock[k]?`已锁定 ${ITEMS[k][0]}：不会出现在出售、拍卖、交换里`:`已解锁 ${ITEMS[k][0]}`); render(); });

});
__PART('12-bag#2',function(){
const mvDescTg=id=>MVDESC[id]?` <button type="button" class="mvdt" data-mvd aria-expanded="false">说明 ▾</button>`:'';
const mvDescBox=id=>MVDESC[id]?`<div class="mvdd" hidden>${MVDESC[id]}</div>`:'';
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-mvd]'); if(!b) return; e.preventDefault(); e.stopPropagation(); const box=(b.closest('.item,.md-tmr,.md-mv')||b.parentElement).querySelector('.mvdd'); if(!box) return; box.hidden=!box.hidden; b.setAttribute('aria-expanded',String(!box.hidden)); b.textContent=box.hidden?'说明 ▾':'收起 ▴'; },true);
function bagTmRows(){ const own=Object.keys(S.tm).map(Number).sort((a,b)=>a-b).filter(n=>tmFilt(n,tmF)), row=(l,r)=>`<div class="item"><div class="l">${rowImg(l)}<div style="min-width:0">${l}</div></div><div class="row">${r}</div></div>`;
  return `<div class="muted" style="margin-bottom:6px">共 ${own.length} 个</div><div class="list">${own.slice(0,tmF.n).map(n=>{const id=TMS[n]; return row(`<b>TM${String(n).padStart(2,'0')} ${MV[id][0]}</b><div class="muted">${mvLine(id)}${mvDescTg(id)}</div>${mvDescBox(id)}`,`<button class="btn" data-tm="${n}">使用</button>`)}).join('')||'<div class="muted">没有符合条件的 TM</div>'}</div>${own.length>tmF.n?'<div class="row" style="margin-top:8px"><button class="btn alt" id="tmmore">再显示 40 个</button></div>':''}`; }

});
__PART('12-bag#3',function(){
const UB=[793,794,795,796,797,798,799,803,804,805,806];
const hasT=(id,ty)=>SP[id][2]===ty||SP[id][8]===ty;
const kgOf=id=>WT[id]||50;
const moonFam=id=>chainOf(id).some(([x])=>(EVO[x]||[]).some(e=>e.k==='item'&&ITEMS['i'+e.item]&&ITEMS['i'+e.item][0]==='月之石'));
const BALLS=[
 {k:'ball',n:'精灵球',d:'最普通的球。捕获率 ×1。',f:()=>1},
 {k:'b_great',n:'超级球',d:'比精灵球更好用。×1.5。',f:()=>1.5},
 {k:'b_ultra',n:'高级球',d:'性能很高的球。×2。',f:()=>2},
 {k:'b_master',n:'大师球',d:'一定能抓到。100%。',f:()=>99},
 {k:'b_safari',n:'狩猎球',d:'×1.5。',f:()=>1.5},
 {k:'b_premier',n:'纪念球',d:'×1，只是好看。',f:()=>1},
 {k:'b_cherish',n:'贵重球',d:'×1，只是好看。',f:()=>1},
 {k:'b_park',n:'公园球',d:'×1（原型里没有特殊效果）。',f:()=>1},
 {k:'b_sport',n:'竞赛球',d:'×1.5。',f:()=>1.5},
 {k:'b_net',n:'捕网球',d:'对水系和虫系 ×3.5。',f:c=>hasT(c.id,'水')||hasT(c.id,'虫')?3.5:1},
 {k:'b_dive',n:'潜水球',d:'对水系 ×3.5。',f:c=>hasT(c.id,'水')?3.5:1},
 {k:'b_nest',n:'巢穴球',d:'对方等级越低越好用，30 级以下最高 ×4。',f:c=>c.lv<30?Math.min(4,Math.max(1,(41-c.lv)/10)):1},
 {k:'b_repeat',n:'重复球',d:'图鉴里已经有的宝可梦 ×3.5。',f:c=>S.dex[c.id]?3.5:1},
 {k:'b_timer',n:'计时球',d:'战斗回合越多越好用，最高 ×4。',f:c=>Math.min(4,1+c.turns*0.3)},
 {k:'b_luxury',n:'豪华球',d:'×1。捕到的宝可梦亲密度增长 ×1.5。',f:()=>1},
 {k:'b_dusk',n:'黑暗球',d:'夜晚（新加坡时间 18 点到 6 点）×3.5。',f:()=>todNow()==='night'?3.5:1},
 {k:'b_heal',n:'治愈球',d:'×1。捕到后回满 HP、治好异常状态（其他球抓到的宝可梦保持被抓时的 HP 和状态）。',f:()=>1},
 {k:'b_quick',n:'先机球',d:'第 1 回合就赢 ×5。',f:c=>c.turns<=1?5:1},
 {k:'b_dream',n:'梦境球',d:'对睡眠状态 ×4（原型里没有睡眠状态，相当于 ×1）。',f:()=>1},
 {k:'b_beast',n:'究极球',d:'对究极异兽 ×5，对其他宝可梦只有 ×0.1。',f:c=>UB.includes(c.id)?5:.1},
 {k:'b_lure',n:'诱饵球',d:'对水系 ×4。',f:c=>hasT(c.id,'水')?4:1},
 {k:'b_level',n:'等级球',d:'你的出战宝可梦等级比对方高 ×2，2 倍以上 ×4，4 倍以上 ×8。',f:c=>c.mylv>=c.lv*4?8:c.mylv>=c.lv*2?4:c.mylv>c.lv?2:1},
 {k:'b_moon',n:'月亮球',d:'对月之石进化族系（皮丘、胖丁、皮皮等）×4。',f:c=>moonFam(c.id)?4:1},
 {k:'b_heavy',n:'沉重球',d:'越重越好用：不到 100kg ×0.7，100–199kg ×1，200–299kg ×1.3，300kg 以上 ×1.6。',f:c=>kgOf(c.id)<100?.7:kgOf(c.id)<200?1:kgOf(c.id)<300?1.3:1.6},
 {k:'b_fast',n:'速度球',d:'对速度种族值 100 以上的 ×4。',f:c=>SP[c.id][7]>=100?4:1},
 {k:'b_friend',n:'友友球',d:'×1。捕到的宝可梦亲密度直接 200。',f:()=>1},
 {k:'b_love',n:'甜蜜球',d:'对方和你出战的宝可梦是同一种 ×8（原型里没有性别，不分异性）。',f:c=>c.id===c.myid?8:1},
 {k:'b_strange',n:'奇异球',d:'×1。',f:()=>1},
 {k:'b_leaden',n:'超重球',d:'×1.25，对 100kg 以上 ×2（原型简化）。',f:c=>kgOf(c.id)>=100?2:1.25},
 {k:'b_gigaton',n:'巨重球',d:'×1.5，对 100kg 以上 ×3（原型简化）。',f:c=>kgOf(c.id)>=100?3:1.5},
 {k:'b_feather',n:'飞羽球',d:'×1。',f:()=>1},
 {k:'b_wing',n:'飞翼球',d:'×1.5。',f:()=>1.5},
 {k:'b_jet',n:'飞梭球',d:'×2。',f:()=>2},
 {k:'b_origin',n:'起源球',d:'一定能抓到。100%。',f:()=>99},
];
for(const x of BALLS) if(x.k!=='ball') ITEMS[x.k]=[x.n,x.d];
ITEMS.ball=['精灵球','最普通的球。捕获率 ×1。'];
const BALLPRICE={ball:30,b_great:100,b_ultra:200,b_safari:150,b_premier:30,b_sport:200,b_net:250,b_dive:250,b_nest:250,b_repeat:250,b_timer:250,b_luxury:250,b_dusk:250,b_heal:300,b_quick:250,b_dream:400,b_beast:800,b_lure:300,b_level:300,b_moon:300,b_heavy:300,b_fast:300,b_friend:300,b_love:300,b_strange:100,b_leaden:60,b_gigaton:150,b_feather:40,b_wing:120,b_jet:220};
/* 野外捕捉：挣脱后有几率逃走，等级越高越容易（Kris 2026-11-06）：5% + 每级 0.4%，最多 50%（Lv10 9%、Lv50 25%、Lv100 45%） */
{ const _ssF=sizeSprites; sizeSprites=function(){ const r=_ssF.apply(this,arguments); try{ if(B&&(B.fled||B.caughtOK)){ const f=document.querySelector('#bfoe'); if(f&&!f.getAnimations().length) f.style.visibility='hidden'; } }catch(e){} return r; }; }   /* 逃走 / 捉到以后重画也不再显示 */
let B_SORT='p';   /* 选球面板的排序：p 捕获率 / n 数量 */
const fleeP=b=>b&&b.cfg&&b.cfg.kind==='wild'?Math.min(.5,.05+(b.foe.lv||1)*.004):0;
function catchP(b,key){ const x=BALLS.find(y=>y.k===key)||BALLS[0]; const f=b.foe; const m=x.f({id:f.id,lv:f.lv,turns:b.turns||0,mylv:b.mon.lv,myid:b.mon.id}); if(m>=99) return 1; return Math.min(.99,[0,.8,.6,.4,.15][SP[f.id][3]]*m*(S.cb?1.5:1)); }

/* ---------- shop ---------- */
const ITEMPRICE={berry:20,ball:30,potion:40,link:500,abcap:30000,pp_up:3000,pp_max:8000,vit_hp:2000,vit_atk:2000,vit_def:2000,vit_spa:2000,vit_spd:2000,vit_spe:2000};   /* 传说道具售价 25000（Kris 2026-10-29） */
const RARE={candy:1};   /* 稀有道具：训练家星星够了才开放，商场不卖 */
const myStars=()=>starsOf(myCard());
const rareOK=k=>DEVALL()||!RARE[k]||myStars()>=RARE[k];
const rareNeed=k=>`稀有道具，训练家 ${RARE[k]} 星后开放（现在 ${myStars()} 星）`;
const evoPrice=k=>/之石$/.test(ITEMS[k][0])?400:600;
const tmPrice=n=>MV[TMS[n]][2]?3000+MV[TMS[n]][2]*50:5000;   /* ×10（Kris 2026-10-30） */
let shopTab='deal', shopF={t:'',n:40};
const SHOPTABS=[['deal','每日特惠'],['med','药品'],['berry','树果'],['ball','精灵球'],['evo','进化道具'],['zc','Z 纯晶'],['hold','携带道具'],['tm','技能机器 TM']];
/* 商场不直接卖超级石和专属 Z 纯晶（Kris 2026-12-28）：从挑战、珍宝阁、宝箱、矿洞等拿；每日特惠、拍卖、交换偶尔还会出现 */
const noShop=k=>!!(STONES[k]||(ZC[k]&&ZC[k].sp));
function pay(c){ if(S.coins<c){ toast('金币不够'); return false; } S.coins-=c; return true; }
function buyClick(e){
  const b=e.target.closest('[data-buy]'); if(!b) return; const [kind,key,q]=b.dataset.buy.split(':'); const n=+q||1;
  if(kind==='item'&&RARE[key]) return toast('神奇糖果是稀有道具，商场不卖');
  if(kind==='item'){ const ul=unlockText(key); if(ul) return toast(ul); const p=priceOf(key)*n; if(!pay(p)) return; S.items[key]=(S.items[key]||0)+n; toast(`买了 ${ITEMS[key][0]} ×${n}`); }
  if(kind==='tm'){ if(S.tm[key]) return; if(!pay(tmPrice(key))) return; S.tm[key]=1; toast(`买了 TM${String(key).padStart(2,'0')} ${MV[TMS[key]][0]}`); }
  refresh();
}
$('#main').addEventListener('click',buyClick);
$('#main').addEventListener('click',e=>{ const b=e.target.closest('[data-deal]'); if(!b) return; dealsFor(); const d=S.deals.list[+b.dataset.deal]; if(!d||d.bought) return; if(!pay(d.price)) return; d.bought=1; S.items[d.k]=(S.items[d.k]||0)+d.n; toast(`买了 ${ITEMS[d.k][0]} ×${d.n}（特价）`); save(); refresh(); });

});
