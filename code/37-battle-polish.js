/* 我的宝可梦牧场 · 升级弹窗、战斗细节修正
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('37-battle-polish#1',function(){
function lvUpPop(m,lv0,s0){ TFP.q.push({lvup:1,m,a:lv0,b:m.lv,s0,s1:lvStats(m)}); if(!TFP.busy&&!TFP.wait){ TFP.wait=1; setTimeout(()=>{ TFP.wait=0; tfpNext(); },1400); } }
function tfpSlots(){ const L=[];
  if(typeof B!=='undefined'&&B&&B.me&&B.foe){ L.push(['m'+B.cur,B.me,true,B.dyn>0,B.mx],['f'+B.fcur,B.foe,false,B.foe.dyn>0,B.fx]); return [B,L]; }
  if(typeof D!=='undefined'&&D&&D.party){ (D.my||[]).forEach((pi,s)=>{ const p=pi>=0&&D.party[pi]; if(p&&p.me) L.push([`m${s}:${pi}`,p.me,true,p.dyn>0,p.mx]); }); (D.fo||[]).forEach((fi,s)=>{ const f=fi>=0&&D.foes[fi]; if(f) L.push([`f${s}:${fi}`,f,false,f.dyn>0,f.fx]); }); return [D,L]; }
  return [null,L]; }
function tfpCheck(){ try{ const [b,L]=tfpSlots(); if(!b||b.over){ if(!b) TFP.seen=null; return; }
    if(!TFP.seen||TFP.seen.b!==b) TFP.seen={b,m:{}};
    const M=TFP.seen.m; L.forEach(([k,o,mine,dyn,mx])=>{ const tera=o.tera||'', cur={id:o.id,dyn,tera,mx}, old=M[k]; M[k]=cur; if(!old||!SP[o.id]) return;
      const who=(mine?'':'对方的 ');
      const n0=GFXN-GFXQ.length-(performance.now()<GFXEND?1:0); if(old.id!==o.id&&SP[old.id]&&BASE6[old.id]&&BASE6[o.id]) TFP.q.push({who,from:old.id,to:o.id,n0});
      if(!old.dyn&&dyn) TFP.q.push({who,dyn:1,id:o.id,a:old.mx,b:mx,n0});
      if(!old.tera&&tera&&!(typeof ogIsT==='function'&&(ogIsT(o)||OGT[o.id]))) TFP.q.push({who,tera,id:o.id,n0}); });
    if(TFP.q.length&&!TFP.busy&&!TFP.wait){ TFP.wait=1; setTimeout(()=>{ TFP.wait=0; tfpNext(); },1000); } }catch(e){ console.warn(e); } }   /* 等变身动画放完再弹 */
/* 等回放播到变身那一步、变身动画（形态变化 / Mega / 太晶 / 极巨）都放完才弹（Kris 2026-12-10：传说宝可梦挑战换阶段时，回放还没播到就先弹了） */
/* 2026-12-16：选了 Mega 等按钮时数据就先变了（还没出招），以前一看到「没在回放」就弹，所以点「战斗」/ 按钮时就跳出来；
   现在要等这次变身的动画真的播过（GFXN 比排队时多）——或者回放真的跑过一轮（没有动画的变身）——而且动画放完，才弹；不用等整回合播完 */
function tfpReady(){ const b=tfpSlots()[0], x=TFP.q[0];
  if(x&&x.lvup){ if(!B||!document.querySelector('#battle')) return true;   /* 升级面板（Kris 2026-12-28）：等战斗记录显示「升到 LvN」那句、经验条滑完、LEVEL UP! 特效放完才弹；以前一打赢就先弹出来 */
    const shown=[...document.querySelectorAll('#blog .gsc>div')].some(d=>d.offsetParent&&d.textContent.includes(SP[x.m.id][0])&&d.textContent.includes('升到 Lv'+x.b));
    return shown&&!B.__xp0&&performance.now()>(window.__lvFxEnd||0)+250; }
  if(!b||b.over||!x) return true; if(b.stg||(b.beats&&b.beats.length)) x.rp=1;
  const own=GFXDONE[(x.n0||0)+1]; if(own) return performance.now()>=own&&!window.__opening;   /* 自己的变身动画放完就弹，不等后面别人的变身动画（真人对战：我 Mega、对方太晶，以前要等对方的也放完） */
  const played=GFXN>(x.n0||0)||(x.rp&&!b.stg&&!(b.beats&&b.beats.length)); if(!played) return false;
  if(GFXQ.length||FCQ.length||performance.now()<GFXEND) return false; if(entWait()>0||window.__opening||document.body.classList.contains('btwait')) return false; return true; }
function tfpNext(){ if(TFP.busy||!TFP.q.length) return; if(!tfpReady()&&!(TFP.t0&&performance.now()-TFP.t0>20000)){ { const q0=TFP.q[0]; TFP.t0=q0&&(q0.rp||GFXN>(q0.n0||0))?TFP.t0||performance.now():0; }   /* 还没真的变身前不计时（玩家在选招式时可能停很久） */ clearTimeout(TFP.rt); TFP.rt=setTimeout(()=>{ TFP.ok=performance.now()+400; tfpNext(); },200); return; }
  if(TFP.ok&&performance.now()<TFP.ok){ clearTimeout(TFP.rt); TFP.rt=setTimeout(tfpNext,TFP.ok-performance.now()); return; }   /* 动画刚结束，稍等一下再弹 */
  TFP.t0=0; TFP.ok=0; const x=TFP.q.shift(); TFP.busy=1;
  const sg=n=>n>0?`<small class="pd-up">+${n}</small>`:n<0?`<small class="pd-dn">${n}</small>`:'';
  let h='';
  if(x.from){ const a=BASE6[x.from], b=BASE6[x.to], sa=bstOf(x.from), sb=bstOf(x.to);
    h=`<div class="tfp-h">${x.who}${SP[x.from][0]} → <b>${SP[x.to][0]}</b></div><img class="tfp-img" src="${spf(x.to,false)}" alt="">
     <div class="tfp-t">${b.map((v,i)=>`<div><span>${B6N[i]}</span><em>${a[i]}</em><i>→</i><b>${v}</b>${sg(v-a[i])}</div>`).join('')}<div class="tfp-sum"><span>合计</span><em>${sa}</em><i>→</i><b>${sb}</b>${sg(sb-sa)}</div></div>`; }
  else if(x.dyn) h=`<div class="tfp-h">${x.who}${SP[x.id][0]} <b>${GMX[x.id]?'超极巨化':'极巨化'}了！</b></div><img class="tfp-img" src="${spf(x.id,false)}" alt=""><div class="tfp-t"><div><span>最大 HP</span><em>${x.a}</em><i>→</i><b>${x.b}</b>${sg(x.b-x.a)}</div></div><div class="muted" style="margin-top:4px">HP ×1.5，持续 3 回合；招式变成极巨招式</div>`;
  else if(x.lvup){ const N=['HP','攻击','防御','特攻','特防','速度'], sa=x.s0.reduce((p,v)=>p+v,0), sb=x.s1.reduce((p,v)=>p+v,0);
    h=`<div class="tfp-h">${nameOf(x.m)} <b>升到 Lv${x.b}！</b>${x.b-x.a>1?` <small class="muted">（Lv${x.a} → Lv${x.b}）</small>`:''}</div><img class="tfp-img" src="${spm(x.m)}" alt="">
     <div class="tfp-t">${x.s1.map((v,i)=>`<div><span>${N[i]}</span><em>${x.s0[i]}</em><i>→</i><b>${v}</b>${sg(v-x.s0[i])}</div>`).join('')}<div class="tfp-sum"><span>合计</span><em>${sa}</em><i>→</i><b>${sb}</b>${sg(sb-sa)}</div></div>`; }
  else if(x.tera) h=`<div class="tfp-h">${x.who}${SP[x.id][0]} <b>太晶化了！</b></div><img class="tfp-img" src="${spf(x.id,false)}" alt=""><div class="tfp-t"><div><span>属性</span><em>${typeStr(x.id)}</em><i>→</i><b>${x.tera}</b></div></div><div class="muted" style="margin-top:4px">种族值不变；${x.tera}属性招式威力提高</div>`;
  let el=document.getElementById('tfpop'); if(!el){ el=document.createElement('div'); el.id='tfpop'; el.setAttribute('role','status'); document.body.appendChild(el); }
  el.innerHTML=`<div class="tfp-c">${h}<div class="tfp-bar"><i></i></div></div>`; el.hidden=false; el.classList.remove('out'); void el.offsetWidth; el.classList.add('in');
  let done=0, mo=null; const close=()=>{ if(done) return; done=1; if(mo) mo.disconnect(); el.classList.remove('in'); el.classList.add('out'); setTimeout(()=>{ el.hidden=true; TFP.busy=0; tfpNext(); },250); };
  el.onclick=close; TFP.close=close; setTimeout(close,3200);
  /* 有人开始攻击（战斗文字多了一句「使用了」）就马上关（Kris 2026-12-27：对方变身后的数值弹窗挡着对方的攻击） */
  try{ const bt=document.getElementById('battle'), useN=()=>[...document.querySelectorAll('#battle .gtext div')].filter(d=>!d.querySelector('div')&&/使用了/.test(d.textContent)).length, n0=useN();
    if(bt){ mo=new MutationObserver(()=>{ if(useN()>n0) close(); }); mo.observe(bt,{childList:true,subtree:true}); } }catch(e){} }
/* 按战斗里的按钮（「战斗」、招式、目标、背包、宝可梦、Mega / 太晶等）就把变身数值弹窗关掉（Kris 2026-12-23）：单打、双打、组队、真人对战都一样 */
document.addEventListener('pointerdown',e=>{ const el=document.getElementById('tfpop'); if(!el||el.hidden||!TFP.close) return; const t=e.target; if(!t||!t.closest||t.closest('#tfpop')) return;
  if(t.closest('#battle button,#battle [data-d],#battle [data-b],#battle [data-mv],#battle [role="button"]')) TFP.close(); },true);
document.addEventListener('keydown',e=>{ const el=document.getElementById('tfpop'); if(el&&!el.hidden&&TFP.close&&document.querySelector('#battle')&&/^(Enter| |[1-9])$/.test(e.key)) TFP.close(); },true);
{ const st=document.createElement('style'); st.textContent=`#tfpop{position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:99999;pointer-events:auto;cursor:pointer}
#tfpop .tfp-c{background:#fffdf3;border:3px solid #1f2a1c;border-radius:14px;box-shadow:0 8px 24px #0005;padding:12px 16px;min-width:240px;max-width:86vw;text-align:center;font-size:14px;color:#1f2a1c}
#tfpop.in{animation:tfpin .25s ease-out both}#tfpop.out{animation:tfpout .25s ease-in both}
@keyframes tfpin{from{opacity:0;transform:translate(-50%,-10px) scale(.92)}to{opacity:1;transform:translate(-50%,0) scale(1)}}@keyframes tfpout{to{opacity:0;transform:translate(-50%,-8px) scale(.95)}}
#tfpop .tfp-h{font-weight:700;margin-bottom:4px}#tfpop .tfp-img{width:84px;height:84px;object-fit:contain;image-rendering:pixelated}
#tfpop .tfp-t{display:grid;gap:2px;margin-top:4px}#tfpop .tfp-t>div{display:grid;grid-template-columns:4.5em 3em 1.2em 3em 3.2em;align-items:center;justify-content:center;gap:2px}
#tfpop .tfp-t span{text-align:left;color:#5b6658}#tfpop .tfp-t em{font-style:normal;color:#8a9186;text-align:right}#tfpop .tfp-t i{font-style:normal;color:#8a9186}#tfpop .tfp-t b{text-align:right}
#tfpop .tfp-sum{border-top:1px dashed #c8c2a8;padding-top:3px;margin-top:2px}#tfpop .tfp-bar{height:3px;background:#e6e0c8;border-radius:2px;margin-top:8px;overflow:hidden}#tfpop .tfp-bar i{display:block;height:100%;background:#2e7d32;animation:tfpbar 3.2s linear both}
@keyframes tfpbar{from{width:100%}to{width:0}}
html.dark #tfpop .tfp-c{background:#22281f;color:#eee;border-color:#9fb38f}`; document.head.appendChild(st); }
{ const _br=bRender; bRender=function(){ const r=_br.apply(this,arguments); tfpCheck(); return r; }; }
{ const _dr=dRender; dRender=function(){ const r=_dr.apply(this,arguments); tfpCheck(); return r; }; }
/* ---------- 招式和携带道具（Kris 2026-12-05）：会偷、打落、烧掉、吃掉、丢出道具的招式都接上携带道具 ----------
   小偷 / 渴望：自己没带东西时，打中后偷走对手的道具；拍落：对手带着能打落的道具时威力 ×1.5，打中后把道具打落；
   烧净：把对手带的树果烧掉；虫咬 / 啄食：抢来对手的树果马上吃掉（效果算自己的）；投掷：把自己的道具丢出去（火焰宝珠让对手灼伤、剧毒宝珠中剧毒、树果给对手吃），没道具用不出来；
   自然之恩：要带树果才用得出来，用完树果就没了；戏法 / 交换场地以外的交换道具（戏法、交换）、分享：宝石也一起换 / 送，黏着的不能换；
   回收利用：把这场用掉的道具（吃掉的树果、用掉的宝石、气势披带、弱点保险……）拿回来；茶会：场上所有宝可梦把带的树果吃掉；大快朵颐：吃掉自己的树果，防御 +2；
   查封：被查封的宝可梦带的道具不起作用。超级石、Z 纯晶、专属道具都偷不走、打不落、换不了 ---------- */
const imFixed=k=>!k||/^(ms_|zc_)/.test(k)||(typeof SIGN!=='undefined'&&!!SIGN[k]);
const imKey=o=>!o?null:(o.gem&&!o.gemUsed&&o.held===o.gem)?o.gem:(o.held&&!imFixed(o.held)&&!(o.gem&&o.gemUsed&&o.held===o.gem))?o.held:null;   /* 现在能拿走的道具 */
function imTake(o){ const k=imKey(o); if(!k) return null; if(o.gem===k){ delete o.gem; delete o.gemUsed; } if(o.held===k) delete o.held; o.__lost=1; return k; }
function imGive(o,k){ o.held=k; if(/^gm_/.test(k)){ o.gem=k; delete o.gemUsed; } else delete o.gem; }
const imNm=k=>ITEMS[k]?ITEMS[k][0]:'道具';
/* 被查封：道具不起作用 */
const imEmb=o=>!!o&&o.emb>0;
/* 出场时记住带的道具（回收利用用） */
{ const _ae=abEnter; abEnter=function(o){ if(o&&o.__h0k===undefined) o.__h0k=o.held||''; return _ae.apply(this,arguments); }; }
/* 拍落：威力 ×1.5 */
{ const _dm=dmg; dmg=function(a,d,sh){ const r=_dm.apply(this,arguments); try{ if(r&&r.d>0&&sh&&+sh.id===282&&imKey(d)&&abOf(d)!==60) return {...r,d:Math.floor(r.d*1.5)}; }catch(e){} return r; }; }
/* 出招前：投掷、自然之恩没道具用不出来 */
{ const _ca=canAct; canAct=function(C,o){ const nx=window.__nx; if(nx&&o&&(+nx.id===374||+nx.id===363)){ const k=imKey(o); if(!k||(+nx.id===363&&!/^br_/.test(k))||imEmb(o)){ C.log(`${abNm(C,o)} 使用了 ${nx.name}，但是${+nx.id===363?'没有带树果':'没有可以丢出去的道具'}`); C.beat(o,0); return false; } } return _ca.apply(this,arguments); }; }
/* 打中以后 */
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah.apply(this,arguments); try{ if(!sh||!r||!(r.d>0)||!att||!def||att===def) return; const id=+sh.id, an=abNm(C,att), dn=abNm(C,def);
    if((id===168||id===343)&&C.hp(att)>0&&!att.held&&!att.gem&&abOf(def)!==60){ const k=imTake(def); if(k){ imGive(att,k); C.log(`${an} 偷走了 ${dn} 的 ${imNm(k)}！`); } }
    if(id===282&&abOf(def)!==60){ const k=imTake(def); if(k) C.log(`${an} 拍落了 ${dn} 的 ${imNm(k)}！`); }
    if(id===510&&def.held&&/^br_/.test(def.held)){ const k=imTake(def); if(k) C.log(`${dn} 的 ${imNm(k)} 被烧掉了！`); }
    if((id===450||id===365)&&C.hp(att)>0&&def.held&&HDBR[def.held]&&abOf(def)!==60){ const k=imTake(def); if(k){ C.log(`${an} 抢走了 ${dn} 的 ${imNm(k)}，吃掉了！`); ab6Berry(C,att,k); } }
    if(id===374||id===363){ const k=imTake(att); if(k){ delete att.__lost; att.__used=k;
        if(id===374){ C.log(`${an} 把 ${imNm(k)} 丢了出去！`); if(left0(C,def,r)>0){ if(k==='hd_flame') { const t=ailApply(C,def,'brn'); if(t) C.log(t); } else if(k==='hd_toxic'){ const t=ailApply(C,def,'tox'); if(t) C.log(t); } else if(HDBR[k]){ C.log(`${dn} 吃掉了 ${imNm(k)}`); ab6Berry(C,def,k); } } }
        else C.log(`${an} 用掉了 ${imNm(k)}`); } }
  }catch(e){ console.warn(e); } }; }
const left0=(C,o,r)=>C.hp(o)-(r&&r.d||0);
/* 变化招式：戏法 / 交换、分享、回收利用、茶会、大快朵颐 */
{ const _us=useStatus; useStatus=function(C,A,T,sh,mine){ const id=sh&&+sh.id; if(![271,415,516,278,752,747].includes(id)) return _us.apply(this,arguments);
    const head=`${abNm(C,A)} 使用了 ${sh.name}`, fin=t=>{ C.log(head+(t?'，'+t:'')); C.beat(A,0); }, fail=t=>fin(t||'但是失败了');
    if((id===271||id===415||id===516)&&T&&T!==A){ if(T.prot) return fin(`但是 ${abNm(C,T)} 守住了`); if(T.sub>0) return fail('但是被替身挡住了'); }
    if(id===271||id===415){ if(!T||T===A) return fail(); const ka=A.held||'', kt=T.held||''; if((!ka&&!kt)||imFixed(ka)&&ka||imFixed(kt)&&kt||(kt&&abOf(T)===60)) return fail(); const a=imTake(A), t=imTake(T); if(t) imGive(A,t); if(a) imGive(T,a); delete A.__lost; delete T.__lost; return fin(`和 ${abNm(C,T)} 交换了携带的道具`+(t?`（拿到了 ${imNm(t)}）`:'')); }
    if(id===516){ if(!T||T===A||T.held) return fail(); const k=imTake(A); if(!k) return fail(); imGive(T,k); return fin(`把 ${imNm(k)} 送给了 ${abNm(C,T)}`); }
    if(id===278){ const k=A.__used||A.__berry||(A.gem&&A.gemUsed?A.gem:null)||(!A.held&&!A.__lost?A.__h0k:null); if(A.held&&!(A.gem&&A.gemUsed)||!k) return fail('但是没有可以回收的道具'); imGive(A,k); delete A.__used; delete A.__berry; return fin(`捡回了 ${imNm(k)}`); }
    if(id===752){ const L=ab6Act().filter(o=>o&&C.hp(o)>0&&o.held&&HDBR[o.held]); if(!L.length) return fail('但是没有树果可以吃'); C.log(head); C.beat(A,0); L.forEach(o=>{ const k=imTake(o); delete o.__lost; o.__berry=k; C.log(`${abNm(C,o)} 吃掉了 ${imNm(k)}`); ab6Berry(C,o,k); }); return; }
    if(id===747){ if(!(A.held&&HDBR[A.held])) return fail('但是没有带树果'); const k=imTake(A); delete A.__lost; A.__berry=k; fin(`吃掉了 ${imNm(k)}`); ab6Berry(C,A,k); C.log(stgText(C,A,{def:2})); return; } }; }

/* ---------- 招式补全（Kris 2026-12-05）：拿 PokeAPI 的招式资料逐个对过，规则特殊、之前只当普通攻击的招式都补上 ----------
   威力会变：硬撑、喷火、巨龙威能、气象球（跟天气换属性）、毒液冲击、祸不单行、群魔乱舞、毒千针、唤醒巴掌（会叫醒对手）、辅助力量、嚣张、
     极巨炮、电力上升、大地波动（跟场地换属性）、薄雾炸裂、广域战力、精神剑、万有引力、杂技、扫墓、报复、以牙还牙、恶意追击、愤怒之拳、
     电喙、鳃咬、滚动、连斩、回声、交错火焰 / 交错闪电、报仇、泄愤；
   算法特殊：逐步击破 / 圣剑 / DD金勾臂（无视对手的防御变化）、精神冲击 / 精神击破 / 神秘之剑（打对手的防御）、欺诈（用对手的攻击）、扑击（用自己的防御）、
     飞身重压（格斗 + 飞行）、太晶爆发（太晶后变成太晶属性）、觉醒之舞（变成自己的属性）、点到为止（留 1 HP）、同步干扰（属性不同就没效果）、巨剑突击（之后受到的伤害加倍）；
   打中前后：劈瓦 / 精神之牙 / 怒牛（打破反射壁、光墙、极光幕）、佯攻 / 异次元洞 / 异次元猛攻（穿过守住）、暗影偷盗（偷走对手的能力提升）、灵骚（对手没道具就失败）、
     清除之烟、致命针刺（打倒对手攻击 +3）、击落 / 千箭齐发（让对手掉到地上，地面招式打得中）、千波激荡 / 缝影 / 掷锚（对手不能逃走）、捕兽夹（束缚）、
     地狱突刺（2 回合不能用声音招式）、盐腌（每回合扣 1/8，水 / 钢 1/4）、岩斧（撒隐形岩）、秘剑・千重涛（撒撒菱）、愤怒、等离子闪电拳、烈焰溅射（双打：溅到旁边）、花粉团（打同伴改成回复）、核心惩罚者；
   出招条件：真气拳（这回合被打过就失败）、珍藏、打嗝、迎头一击、突袭 / 疾雷（对手已经出过招就失败）、陷阱甲壳（这回合没被物理招式打过就失败）、巨力锤（不能连续用）、
     吵闹（3 回合内谁都不会睡着）、预知未来 / 破灭之愿（2 回合后才打中）；
   两回合：旋风刀、火箭头锤（蓄力时防御 +1）、神鸟猛击、流星光束 / 电光束（蓄力时特攻 +1）；弹跳（跳到空中）、暗影潜袭 / 潜灵奇袭（消失，回来时穿过守住）。
   轮唱（双打：同伴这回合先唱过，威力加倍）；还没做 / 简化：追打（这个引擎换人在回合一开始）、自由落体（简化成自己飞上去、下回合打中）、誓约组合技、鸟嘴加农炮的「加热」（打中接触它的宝可梦会灼伤：只在它这回合选了这招、还没出手前） ---------- */
const MV7={};
const mv7Turn=()=>((B||D||{}).turns||0);
const mv7Dyn=o=>!!o&&(o.dyn>0||(B&&o===B.me&&B.dyn>0)||(D&&D.party&&D.party.some(p=>p.me===o&&p.dyn>0)));
const mv7Side=o=>isMineMon(o)?'me':'foe';
const mv7Boost=o=>Object.values(o.stg||{}).reduce((s,v)=>s+Math.max(0,v),0);
const mv7Fnt=o=>{ if(B){ return isMineMon(o)?B.party.filter(p=>p.mh<=0).length:B.foes.filter(f=>f.fh!==undefined&&f.fh<=0).length; } if(D){ return isMineMon(o)?D.party.filter(p=>p.mh<=0).length:D.foes.filter(f=>f.fh<=0).length; } return 0; };
/* 威力 */
{ const _xp=xPow; xPow=function(a,d,sh){ const id=+sh.id, t=ab4Ter(), w=ab4Cloud()?null:wxNow();
    switch(id){
      case 263: return a.sta&&a.sta!=='slp'&&a.sta!=='frz'?(a.sta==='brn'&&abOf(a)!==62?280:140):70;
      case 284: case 820: return Math.max(1,Math.floor(150*hpR(a)));
      case 311: return w&&w!=='wind'?100:50;
      case 474: return d.sta==='psn'||d.sta==='tox'?130:65;
      case 506: return d.sta?130:65; case 844: return d.sta?120:60; case 839: return d.sta==='psn'||d.sta==='tox'?50:25;
      case 358: return d.sta==='slp'?140:70;
      case 500: case 681: return 20+20*mv7Boost(a);
      case 744: return mv7Dyn(d)?200:100;
      case 804: return t==='ele'&&xGround(d)?140:70;
      case 805: return t&&xGround(a)?100:50;
      case 802: return t==='mist'&&xGround(a)?150:100;
      case 797: return t==='psy'&&xGround(a)?120:80;
      case 875: return t==='ele'?120:80;
      case 788: return (XF()||{}).grav>0?120:80;
      case 512: return !imKey(a)&&!(a.held&&!(a.gem&&a.gemUsed))?110:55;
      case 854: return 50+50*mv7Fnt(a);
      case 279: return a._hitT!=null&&a._hitT===mv7Turn()?120:60;
      case 371: return d._actT===XT?100:50;
      case 372: return d._hitT!=null&&d._hitT===mv7Turn()?120:60;
      case 889: return Math.min(350,50+50*(a.__rfN||0));
      case 754: case 755: return d._actT===XT&&d._entT!==XT?85:170;
      case 205: { const n=a._last===205?Math.min(4,(a._roll5||0)+1):0; if(!window.__est) a._roll5=n; return 30*Math.pow(2,n); }
      case 210: { const n=a._last===210?Math.min(2,(a._fc||0)+1):0; if(!window.__est) a._fc=n; return 40*Math.pow(2,n); }
      case 497: { const n=a._last===497?Math.min(4,(a._ev||0)+1):0; if(!window.__est) a._ev=n; return 40*(n+1); }
      case 558: return MV7.last&&MV7.last.id===559&&MV7.last.t===XT?200:100;
      case 559: return MV7.last&&MV7.last.id===558&&MV7.last.t===XT?200:100;
      case 514: { const b=B||D; return b&&b.__fntT&&b.__fntT[mv7Side(a)]===XT-1?140:70; }
      case 808: return a.__dropT===XT?150:75;
      case 496: return MV7.last&&MV7.last.id===496&&MV7.last.t===XT&&MV7.last.side===mv7Side(a)?120:60;   /* 轮唱：同伴这回合先唱过 */
    } return _xp.apply(this,arguments); }; }
/* 算伤害：换属性、换能力、留 1 HP …… */
/* 棘藤棒（厄诡椪）：水井面具→水、火灶面具→火、础石面具→岩石（太晶形态也一样），碧草面具保持草（Kris 2026-12-19，照原作） */
const IVY_T={10273:'水',10405:'水',10274:'火',10406:'火',10275:'岩石',10407:'岩石'};
const MV7_WXTY={sun:'火',hsun:'火',rain:'水',hrain:'水',sand:'岩石',hail:'冰'}, MV7_TERTY={ele:'电',grass:'草',psy:'超能力',mist:'妖精'};
{ const _dm=dmg; dmg=function(a,d,sh){ if(!a||!d||!sh||sh._m7||!(sh.pow>0)) return _dm.apply(this,arguments); const id=+sh.id; let s={...sh,_m7:1}, k=1, undo=[];
    try{
      if(id===311){ const w=ab4Cloud()?null:wxNow(); if(MV7_WXTY[w]) s.type=MV7_WXTY[w]; }
      if(id===805&&ab4Ter()&&xGround(a)) s.type=MV7_TERTY[ab4Ter()];
      if(id===686) s.type=monTypes(a)[0];
      if(id===851&&a.tera&&a.tera!=='星晶') s.type=a.tera;
      if(id===904&&IVY_T[a.id]) s.type=IVY_T[a.id];   /* 棘藤棒：属性跟着厄诡椪的面具 */
      if(id===485&&!monTypes(a).some(t=>hasTy(d,t))) return {d:0,m:0};
      if([498,533,663].includes(id)&&d.stg){ const sv={...d.stg}; ['def','spd','eva'].forEach(x=>{ delete d.stg[x]; }); undo.push(()=>{ d.stg=sv; }); }
      if([473,540,548].includes(id)) k*=(stat(d,9)*stgMul(d,'spd'))/Math.max(1,stat(d,6)*stgMul(d,'def'));
      if(id===492) k*=(stat(d,5)*stgMul(d,'atk'))/Math.max(1,stat(a,5)*stgMul(a,'atk'));
      if(id===776) k*=(stat(a,6)*stgMul(a,'def'))/Math.max(1,stat(a,5)*stgMul(a,'atk'));
      if((d.__grd||id===614||hdOn(d,'hd_iball'))&&s.type==='地面'&&(hasTy(d,'飞行')||abOf(d)===26||hdOn(d,'hd_balloon'))){ const t0={has:'tyO' in d,v:d.tyO}, a0={has:'abO' in d,v:d.abO}, h0=d.held; const ts=monTypes(d).filter(t=>t!=='飞行'); d.tyO=ts.length?ts:['一般']; if(abOf(d)===26) d.abO=0; if(h0==='hd_balloon') d.held='';
        undo.push(()=>{ if(t0.has) d.tyO=t0.v; else delete d.tyO; if(a0.has) d.abO=a0.v; else delete d.abO; d.held=h0; }); }
      let r=_dm.call(this,a,d,s); if(!r||!(r.d>0)) return r;
      if(id===560){ const m2=typeMultM('飞行',d); k*=m2; r={...r,m:r.m*m2}; }
      if(d.__glv!=null&&XT<=d.__glv) k*=2;
      if(k!==1) r={...r,d:Math.max(1,Math.floor(r.d*k))};
      if(id===206||id===610){ const C=hdC(d); if(r.d>=C.hp(d)) r={...r,d:Math.max(0,C.hp(d)-1)}; }
      return r;
    } finally{ undo.forEach(f=>f()); } }; }
/* 打中之前：打破屏障、穿过守住、偷能力、灵骚 */
function mv7Pre(C,att,def,sh,L){ const id=+sh.id, an=abNm(C,att), dn=abNm(C,def), b=B||D, f=XF();
  if([280,706,873].includes(id)){ const sd=mv7Side(def); let x=0; if(b.scr&&b.scr[sd]&&(b.scr[sd].phys>0||b.scr[sd].spec>0)){ b.scr[sd]={}; x=1; } if(f&&f[sd]&&(f[sd].ref||f[sd].ls||f[sd].av)){ delete f[sd].ref; delete f[sd].ls; delete f[sd].av; x=1; } if(x) L.push(`${an} 打破了 ${sd==='me'?'我方':'对方'}的反射壁和光墙！`); }
  if([364,593,621].includes(id)&&def.prot){ def.prot=0; L.push(`${an} 突破了 ${dn} 的守护！`); }
  if((id===467||id===566)&&def.prot&&att._chg===id){ def.prot=0; L.push(`${an} 穿过了 ${dn} 的守护！`); }
  if(id===712&&def.stg&&Object.values(def.stg).some(v=>v>0)){ const up={}; Object.keys(def.stg).forEach(k=>{ if(def.stg[k]>0){ up[k]=def.stg[k]; def.stg[k]=0; } }); att.stg=att.stg||{}; Object.keys(up).forEach(k=>{ att.stg[k]=Math.min(6,(att.stg[k]||0)+up[k]); }); L.push(`${an} 偷走了 ${dn} 的能力提升！`); }
  if(id===809&&!def.held&&!def.gem){ L.push(`${an} 使用了 ${sh.name}，但是 ${dn} 没有带道具，失败了`); return 1; }
  if(id===248||id===353){ if(sh._fs) return 0; const sd=mv7Side(def); b.__fs=b.__fs||{}; if(b.__fs[sd]){ L.push(`${an} 使用了 ${sh.name}，但是失败了`); return 1; } b.__fs[sd]={t:XT+2,att,sh:{...sh,_fs:1},nm:an}; L.push(`${an} 使用了 ${sh.name}，${id===248?'预知了未来的攻击':'许下了破灭之愿'}！`); return 1; }
  return 0; }
{ const _h=hitBy; hitBy=function(att,def,sh,mine){ if(!att||!def||!sh) return _h.apply(this,arguments); const c0=att._chg; if(mv7Pre(SC1,att,def,sh,B.log)){ SC1.beat(def,0); return 0; } const r=_h.apply(this,arguments); try{ mv7Chg(SC1,att,sh,c0); }catch(e){} return r; }; }
{ const _h=dHit; dHit=function(att,def,sh,mine,nm){ if(!att||!def||!sh) return _h.apply(this,arguments);
    if(+sh.id===676&&D&&!SC2.mine(att)===!SC2.mine(def)&&att!==def){ const mx=SC2.mx(def), g=Math.min(mx-SC2.hp(def),Math.floor(mx/2)); D.log.push(`${nm} 使用了 ${sh.name}，${abNm(SC2,def)} 回复了 ${g} HP`); if(g>0&&!(def.hblk>0)){ SC2.set(def,SC2.hp(def)+g); SC2.beat(def,-g); } return 0; }
    if(mv7Pre(SC2,att,def,sh,D.log)) return 0; return _h.apply(this,arguments); }; }
/* 两回合招式：蓄力那回合能力提升（单打） */
function mv7Chg(C,att,sh,c0){ const id=+sh.id; if(att._chg===id&&c0!==id){ const up={130:{def:1},800:{spa:1},905:{spa:1}}[id]; if(up) C.log(stgText(C,att,up)); } }
Object.assign(TWOTURN,{13:'制造出了旋风！',130:'缩起了头！',143:'被强烈的光芒包围了！',800:'充满了宇宙之力！',905:'把电力聚集起来了！'});
if(window.SEMI_CANHIT){ window.SEMI_MV[340]='fly'; window.SEMI_CANHIT[340]=new Set([16,239,87,327,479,542,614]); window.SEMI_DBL[340]=new Set([16,239]); window.SEMI_WHERE[340]='在高空中'; window.SEMI_MSG[340]='高高地跳了起来！'; TWOTURN[340]='高高地跳了起来！';
  [467,566].forEach(i=>{ window.SEMI_MV[i]='dig'; window.SEMI_CANHIT[i]=new Set(); window.SEMI_DBL[i]=new Set(); window.SEMI_WHERE[i]='消失了踪影'; window.SEMI_MSG[i]='消失了踪影！'; TWOTURN[i]='消失了踪影！'; }); }
[507].forEach(i=>{ if(window.SEMI_CANHIT){ window.SEMI_MV[i]='fly'; window.SEMI_CANHIT[i]=window.SEMI_CANHIT[340]; window.SEMI_DBL[i]=window.SEMI_DBL[340]; window.SEMI_WHERE[i]='在高空中'; window.SEMI_MSG[i]='飞上了高空！'; } TWOTURN[i]='飞上了高空！'; });   /* 自由落体：简化成自己飞上去、下回合摔下来打中（对手不会被带走） */
DSEMI[507]=['飞上了高空！','在高空中',new Set([16,239,87,327,479,542,614]),new Set([16,239])];
DSEMI[340]=['高高地跳了起来！','在高空中',new Set([16,239,87,327,479,542,614]),new Set([16,239])]; DSEMI[467]=['消失了踪影！','消失了踪影',new Set(),new Set()]; DSEMI[566]=DSEMI[467];
/* 打中之后 */
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah.apply(this,arguments); try{ if(!sh||!r||!att||!def||att===def) return; const id=+sh.id, an=abNm(C,att), dn=abNm(C,def), left=C.hp(def)-r.d, f=XF();
    MV7.last={id,t:XT,side:mv7Side(att)};
    if(r.d>0){ def.__rfN=(def.__rfN||0)+1; if(!SPECIAL.has(id)) def.__physT=XT;
      if(def.__rage&&left>0) C.log(`${dn} 的怒气上升了，`+stgText(C,def,{atk:1}));
      if(def.__beak===XT&&def._actT!==XT&&abContact(sh,SPECIAL.has(id))&&!att.sta){ const t=ailApply(C,att,'brn'); if(t) C.log(t); } }
    att.__rage=id===99?1:0;
    if(!(r.d>0)) return;
    if(left<=0){ if(id===565&&C.hp(att)>0) C.log(`${an} 打倒了对手，`+stgText(C,att,{atk:3})); const b=B||D; (b.__fntT=b.__fntT||{})[mv7Side(def)]=XT; return; }
    if(id===358&&def.sta==='slp'){ def.sta=''; delete def.slpT; C.log(`${dn} 被拍醒了！`); }
    if(id===499&&def.stg&&Object.values(def.stg).some(Boolean)){ def.stg={}; C.log(`${dn} 的能力变化恢复原状了`); }
    if((id===479||id===614)&&!def.__grd&&(hasTy(def,'飞行')||abOf(def)===26||def.mr>0||def.tk>0||hdOn(def,'hd_balloon'))){ def.__grd=1; def.mr=0; def.tk=0; C.log(`${dn} 掉到地上了！`); }
    if([615,662,677].includes(id)&&!hasTy(def,'幽灵')&&!(def.trap>0)){ def.trap=99; C.log(`${dn} 不能逃走了！`); }
    if(id===779&&!def.bind){ def.bind=4+Math.floor(Math.random()*2); def.bindN=sh.name; C.log(`${dn} 被捕兽夹夹住了！`); }
    if(id===675&&!def.__seal){ def.__thr=XT+2; C.log(`${dn} 喉咙受伤了，2 回合内不能用声音招式`); }
    if(id===864&&!def.__salt){ def.__salt=1; C.log(`${dn} 被盐腌了！`); }
    if((id===830||id===845)&&f){ const sd=mv7Side(def), S2=f[sd]=f[sd]||{}; if(id===830&&!S2.sr){ S2.sr=1; C.log(`${dn} 周围浮起了尖锐的岩石`); } if(id===845&&(S2.sp||0)<3){ S2.sp=(S2.sp||0)+1; C.log(`${dn} 脚下散落着撒菱`); } }
    if(id===721&&f){ f.ion=XT; C.log('等离子雨倾盆而下！这回合一般属性招式变成电属性'); }
    if(id===481&&D){ ab4Ally(def).forEach(x=>{ if(C.hp(x)>0&&abOf(x)!==98){ const y=Math.max(1,Math.floor(C.mx(x)/16)); C.set(x,Math.max(0,C.hp(x)-y)); C.log(`火星溅到了 ${abNm(C,x)}（-${y}）`); C.beat(x,y); } }); }
    if(id===687&&def._actT===XT&&abOf(def)&&!def.__gas){ def.abO=0; C.log(`${dn} 的特性失效了！`); }
    if(id===862) att.__glv=XT+1;
  }catch(e){ console.warn(e); } }; }
/* 出招前的条件 */
{ const _ca=canAct; canAct=function(C,o){ const nx=window.__nx; if(!nx||!o||!MV[nx.id]) return _ca.apply(this,arguments); const id=+nx.id, n=abNm(C,o), no=t=>{ C.log(`${n} 使用了 ${nx.name}，${t}`); C.beat(o,0); o._actT=XT; return false; };
    if(o.__thr>=XT&&ab4Snd(nx)) return no('但是喉咙受伤了，用不出来');
    if(id===264&&o._hitT!=null&&o._hitT===mv7Turn()) return no('但是失去了集中力，用不出来');
    if(id===387){ const L=xMoves(o).filter(m=>m!==387); if(!L.length||L.some(m=>!(o.__usedMv||[]).includes(m))) return no('但是失败了'); }
    if(id===562&&!o.__berry) return no('但是没有吃过树果，打不出嗝');
    if(id===660&&o._entT!==XT) return no('但是只有出场后第一次行动才能用');
    if(id===893&&o._last===893) return no('但是不能连续使用');
    if(id===704&&o.__physT!==XT) return no('但是陷阱甲壳没有发动');
    if((id===389||id===909)&&B){ const t=o===B.me?B.foe:B.me; const pl=MV7.plan&&MV7.plan.get(t); if(t&&(t._actT===XT||(pl&&MV[pl]&&!(MV[pl][2]>0)))) return no('但是失败了'); }
    const r=_ca.apply(this,arguments);
    if(r){ (o.__usedMv=o.__usedMv||[]).includes(id)||o.__usedMv.push(id); if(id===253){ const f=XF(); if(f){ f.__upr=XT+2; C.log(`${n} 吵闹了起来！3 回合内谁都睡不着`); } } }
    return r; }; }
/* 吵闹：谁都睡不着 */
{ const _im=ailImmune; ailImmune=function(T,a){ if(a==='slp'){ const f=typeof XF==='function'&&XF(); if(f&&f.__upr>=XT) return true; } return _im.apply(this,arguments); }; }
/* 泄愤：记下这回合能力被降低 */
{ const _st=stgText; stgText=function(C,o,sm){ if(o&&sm&&Object.values(sm).some(v=>v<0)) o.__dropT=XT; return _st.apply(this,arguments); }; }
/* 这回合要用的招式（突袭、鸟嘴加农炮用） */
MV7.plan=new Map();
{ const _bt=bTurn; bTurn=function(m){ try{ if(B&&typeof m==='number'&&B.mvs){ MV7.plan.set(B.me,B.mvs[m]); if(B.mvs[m]===690&&!B.over) B.me.__beak=XT; } }catch(e){} return _bt.apply(this,arguments); }; }
{ const _fc=foeChoose; foeChoose=function(){ const r=_fc.apply(this,arguments); try{ if(B&&r){ MV7.plan.set(B.foe,+r.id); if(+r.id===690){ B.foe.__beak=XT; B.log.push(`对方的 ${SP[B.foe.id][0]} 开始加热鸟嘴了！`); } } }catch(e){} return r; }; }
{ const _dc=dFoeChoose; dFoeChoose=function(f){ const r=_dc.apply(this,arguments); try{ if(f&&r){ MV7.plan.set(f,+r.mv); if(+r.mv===690) f.__beak=XT; } }catch(e){} return r; }; }
/* 回合结束：盐腌、预知未来 */
function mv7End(C,list){ list.forEach(o=>{ if(!o||C.hp(o)<=0||!o.__salt||abOf(o)===98) return; const x=Math.max(1,Math.floor(C.mx(o)/(hasTy(o,'水')||hasTy(o,'钢')?4:8))); C.set(o,Math.max(0,C.hp(o)-x)); C.log(`${abNm(C,o)} 受到盐腌的伤害（-${x}）`); C.beat(o,x); });
  const b=B||D; if(b&&b.__fs) ['me','foe'].forEach(sd=>{ const q=b.__fs[sd]; if(!q||q.t>XT) return; delete b.__fs[sd]; const T=list.find(o=>o&&mv7Side(o)===sd&&C.hp(o)>0); if(!T) return; const r=dmg(q.att,T,q.sh), x=Math.min(C.hp(T),r.d||0); C.set(T,C.hp(T)-x); C.log(`${abNm(C,T)} 受到了${q.sh.name}的攻击（-${x}）${r.m>1?'（效果拔群！）':r.m>0&&r.m<1?'（效果不好）':''}`); C.beat(T,x); }); }
{ const _e1=statEnd1; statEnd1=function(){ try{ if(B&&!B.over) mv7End(SC1,[B.me,B.foe]); }catch(e){ console.warn(e); } return _e1.apply(this,arguments); }; }
{ const _e2=statEnd2; statEnd2=function(){ try{ if(D&&!D.over) mv7End(SC2,hdAct2()); }catch(e){ console.warn(e); } return _e2.apply(this,arguments); }; }
/* 换下场：盐腌、怒气、掉到地上这些跟着清掉 */
{ const _ae=abEnter; abEnter=function(o){ if(o){ delete o.__salt; delete o.__rage; delete o.__grd; delete o.__thr; delete o.__glv; } return _ae.apply(this,arguments); }; }

});
__PART('37-battle-polish#2',function(){
(function(){ const H={"hd_mband": ["力量头带", "携带后，物理招式的威力会提高（×1.1）。", ""], "hd_wglass": ["博识眼镜", "携带后，特殊招式的威力会提高（×1.1）。", ""], "hd_zoom": ["放大镜", "携带后，比对手晚行动时，招式的命中率会提高（×1.2）。", ""], "hd_krock": ["王者之证", "携带后，攻击时有时会让对手畏缩（10%）。", ""], "hd_root": ["大根茎", "携带后，吸取 HP 的招式回复量会提高（×1.3）。", ""], "hd_shellbell": ["贝壳之铃", "携带后，攻击时能回复造成伤害的 1/8。", ""], "hd_metro": ["节拍器", "携带后，连续使出同一招式时威力会提高（每次 +20%，最多 ×2）。", ""], "hd_blunder": ["打空保险", "携带后，招式没有打中时速度会大幅提高（一场一次）。", ""], "hd_throat": ["爽喉喷雾", "携带后，使出声音招式后特攻会提高（一场一次）。", ""], "hd_clear": ["清净坠饰", "携带后，能力不会被对手的招式或特性降低。", ""], "hd_mirror": ["模仿香草", "携带后，对手提高能力时，自己也跟着提高同样的能力（一场一次）。", ""], "hd_glove": ["拳击手套", "携带后，拳类招式的威力会提高（×1.1），也不算接触。", ""], "hd_dice": ["机变骰子", "携带后，2～5 次的连续攻击招式会打 4～5 次。", ""], "hd_ashield": ["特性护具", "携带后，特性不会被对手改掉或失效。", ""], "hd_bulb": ["球根", "携带后，被水属性招式打中时特攻会提高（一场一次）。", ""], "hd_cell": ["充电电池", "携带后，被电属性招式打中时攻击会提高（一场一次）。", ""], "hd_moss": ["光苔", "携带后，被水属性招式打中时特防会提高（一场一次）。", ""], "hd_snowball": ["雪球", "携带后，被冰属性招式打中时攻击会提高（一场一次）。", ""], "hd_bband": ["绑紧带", "携带后，束缚类招式每回合的伤害会提高（1/6）。", ""], "hd_gclaw": ["紧缠钩爪", "携带后，束缚类招式一定会持续 7 回合。", ""], "hd_iball": ["黑色铁球", "携带后速度会减半，也会掉到地上（地面招式打得中）。", ""], "hd_ltail": ["后攻之尾", "携带后，同一先制度里一定最后行动。", ""], "hd_sbarb": ["附着针", "携带后每回合受到伤害（1/8）；接触到它的宝可梦没带道具的话，附着针会粘过去。", ""], "hd_pads": ["部位护具", "携带后，自己使出的招式都不算接触，不会被凸凸头盔、粗糙皮肤这类影响。", ""], "hd_umbrella": ["万能伞", "携带后，不受大晴天、下雨对招式威力的影响。", ""], "hd_room": ["客房服务", "携带后，戏法空间展开时速度会降低（一场一次）。", ""]}; for(const k in H){ HOLDI[k]=H[k]; ITEMS[k]=[H[k][0],H[k][1]]; IMG[k]=HD4IMG[k]; HOLDIMG[k]=HD4IMG[k]; ITEMPRICE[k]=8000; } })();
const hd4Punch=sh=>!!sh&&/拳/.test((MV[sh.id]||[''])[0]);
const hd4Opp=o=>hdOpp(o);
/* 伤害 */
{ const _dm=dmg; dmg=function(a,d,sh){ if(!a||!d||!sh||!(sh.pow>0)||sh._h4) return _dm.apply(this,arguments); const r=_dm.call(this,a,d,{...sh,_h4:1}); if(!r||!(r.d>0)) return r;
    try{ const sp=SPECIAL.has(+sh.id); let k=1;
      if(hdOn(a,'hd_mband')&&!sp) k*=1.1; if(hdOn(a,'hd_wglass')&&sp) k*=1.1; if(hdOn(a,'hd_glove')&&hd4Punch(sh)) k*=1.1;
      if(hdOn(a,'hd_metro')&&a.__metN>0) k*=Math.min(2,1+.2*a.__metN);
      const w=wxNow(); if((w==='sun'||w==='rain'||w==='hsun'||w==='hrain')&&(hdOn(a,'hd_umbrella')||hdOn(d,'hd_umbrella'))&&!ab4Cloud()){ const m=wxMult(sh.type); if(m) k/=m; }
      return k===1?r:{...r,d:Math.max(1,Math.floor(r.d*k))}; }catch(e){ return r; } }; }
/* 打中 / 出招时：放大镜、拳击手套、部位护具、机变骰子、节拍器、打空保险 */
function hd4Wrap(orig,C,att,def,sh,args,L){ const id=+sh.id, n=(MV[id]||[''])[0]; let undo=[];
  if(sh.acc<=100&&hdOn(att,'hd_zoom')&&def&&def._actT===XT){ args[2]={...sh,acc:Math.min(100,sh.acc*1.2)}; }
  if((hdOn(att,'hd_glove')&&hd4Punch(sh))||hdOn(att,'hd_pads')){ if(!NOCONTACT.has(n)){ NOCONTACT.add(n); undo.push(()=>NOCONTACT.delete(n)); } if(SPCONTACT.has(n)){ SPCONTACT.delete(n); undo.push(()=>SPCONTACT.add(n)); } }
  const mh=MHIT[id]; if(hdOn(att,'hd_dice')&&mh&&mh[1]===5&&mh[0]<4){ MHIT[id]=[4,5]; undo.push(()=>{ MHIT[id]=mh; }); }
  const n0=L.length; let r; try{ r=orig.apply(this,args); } finally{ undo.forEach(f=>f()); }
  try{ if(!sh.tag) { att.__metN=att.__metLast===id?(att.__metN||0)+1:0; att.__metLast=id; }
    if(hdOn(att,'hd_blunder')&&L.slice(n0).some(t=>/没有命中/.test(t))&&C.hp(att)>0){ delete att.held; att.__used='hd_blunder'; C.log(`${abNm(C,att)} 的打空保险发动了！`); C.log(stgText(C,att,{spe:2})); }
    if(hdOn(att,'hd_throat')&&ab4Snd(sh)&&C.hp(att)>0&&L.slice(n0).length){ delete att.held; att.__used='hd_throat'; C.log(`${abNm(C,att)} 用了爽喉喷雾！`); C.log(stgText(C,att,{spa:1})); }
  }catch(e){ console.warn(e); } return r; }
{ const _h=hitBy; hitBy=function(att,def,sh,mine){ if(!att||!def||!sh) return _h.apply(this,arguments); return hd4Wrap.call(this,_h,SC1,att,def,sh,[...arguments],B.log); }; }
{ const _h=dHit; dHit=function(att,def,sh,mine,nm){ if(!att||!def||!sh) return _h.apply(this,arguments); return hd4Wrap.call(this,_h,SC2,att,def,sh,[...arguments],D.log); }; }
{ const _us=useStatus; useStatus=function(C,A,T,sh,mine){ const L=(B||D).log, n0=L.length; const r=_us.apply(this,arguments);
    try{ if(A&&sh){ if(hdOn(A,'hd_blunder')&&L.slice(n0).some(t=>/没有命中/.test(t))&&C.hp(A)>0){ delete A.held; A.__used='hd_blunder'; C.log(`${abNm(C,A)} 的打空保险发动了！`); C.log(stgText(C,A,{spe:2})); }
      if(hdOn(A,'hd_throat')&&ab4Snd(sh)&&C.hp(A)>0){ delete A.held; A.__used='hd_throat'; C.log(`${abNm(C,A)} 用了爽喉喷雾！`); C.log(stgText(C,A,{spa:1})); } } }catch(e){} return r; }; }
/* 打中以后：王者之证、贝壳之铃、球根这类、附着针、束缚的道具 */
const HD4_ABS={hd_bulb:['水','spa'],hd_cell:['电','atk'],hd_moss:['水','spd'],hd_snowball:['冰','atk']};
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ const b0=def&&def.bind; _ah.apply(this,arguments); try{ if(!sh||!r||!(r.d>0)||!att||!def||att===def) return; const left=C.hp(def)-r.d;
    if(left>0&&hdOn(att,'hd_krock')&&!def.fl&&Math.random()<.1) def.fl=1;
    if(hdOn(att,'hd_shellbell')&&C.hp(att)>0&&C.hp(att)<C.mx(att)){ const g=Math.min(C.mx(att)-C.hp(att),Math.max(1,Math.floor(Math.min(r.d,C.hp(def))/8))); C.set(att,C.hp(att)+g); C.log(`${abNm(C,att)} 用贝壳之铃回复了一些 HP（+${g}）`); C.beat(att,-g); }
    const ab=def.held&&HD4_ABS[def.held]; if(left>0&&ab&&ab[0]===sh.type&&hdOn(def,def.held)){ const k=def.held; delete def.held; def.__used=k; C.log(`${abNm(C,def)} 用了${ITEMS[k][0]}！`); C.log(stgText(C,def,{[ab[1]]:1})); }
    if(hdOn(def,'hd_sbarb')&&!att.held&&abContact(sh,SPECIAL.has(+sh.id))&&C.hp(att)>0){ delete def.held; att.held='hd_sbarb'; C.log(`附着针粘到了 ${abNm(C,att)} 身上！`); }
  }catch(e){ console.warn(e); } }; }
{ const _as=applySec; applySec=function(C,att,def,sh,d){ const sv=sh&&SEC[sh.id]; let sw=0; if(sv&&sv.dr>0&&hdOn(att,'hd_root')){ SEC[sh.id]={...sv,dr:Math.round(sv.dr*1.3)}; sw=1; } const b0=def&&def.bind;
    try{ return _as.apply(this,arguments); } finally{ if(sw) SEC[sh.id]=sv; try{ if(def&&def.bind&&!b0){ if(hdOn(att,'hd_gclaw')) def.bind=7; if(hdOn(att,'hd_bband')) def.__bbd=1; } }catch(e){} } }; }
/* 速度：黑色铁球减半、后攻之尾最后 */
{ const _sf=xSpdF; xSpdF=function(o,v){ let x=_sf.call(this,o,v); if(hdOn(o,'hd_iball')) x=x/2; if(hdOn(o,'hd_ltail')) x=x/1e6; return x; }; }
/* 能力变化：清净坠饰挡住对手降能力；模仿香草跟着提升 */
let HD4_MIR=0;
{ const _st=stgText; stgText=function(C,o,sm){ if(!o||!sm) return _st.apply(this,arguments); const src=AB_SRC;
    if(hdOn(o,'hd_clear')&&src&&src!==o&&Object.values(sm).some(v=>v<0)){ const pos={}; Object.keys(sm).forEach(k=>{ if(sm[k]>0) pos[k]=sm[k]; }); const msg=`${abNm(C,o)} 的清净坠饰让能力没有降低`; return Object.keys(pos).length?_st.call(this,C,o,pos)+'，'+msg:msg; }
    const r=_st.apply(this,arguments);
    try{ if(!HD4_MIR&&Object.values(sm).some(v=>v>0)){ const up={}; Object.keys(sm).forEach(k=>{ if(sm[k]>0) up[k]=sm[k]; }); hd4Opp(o).forEach(x=>{ if(hdOn(x,'hd_mirror')&&C.hp(x)>0){ delete x.held; x.__used='hd_mirror'; HD4_MIR=1; try{ C.log(`${abNm(C,x)} 用模仿香草学了对手，`+_st.call(this,C,x,up)); } finally{ HD4_MIR=0; } } }); } }catch(e){}
    return r; }; }
/* 出招前 / 回合结束：特性护具、客房服务、附着针、黑色铁球落地 */
function hd4Check(C,list,end){ list.forEach(o=>{ if(!o||C.hp(o)<=0) return;
    if(hdOn(o,'hd_ashield')&&'abO' in o&&!o._oid){ delete o.abO; C.log(`${abNm(C,o)} 的特性护具保护了特性`); }
    const f=XF(); if(hdOn(o,'hd_room')&&f&&f.tr>0){ delete o.held; o.__used='hd_room'; C.log(`${abNm(C,o)} 用了客房服务！`); C.log(stgText(C,o,{spe:-1})); }
    if(hdOn(o,'hd_iball')) o.__grd=1;
    if(end&&hdOn(o,'hd_sbarb')&&abOf(o)!==98){ const x=Math.max(1,Math.floor(C.mx(o)/8)); C.set(o,Math.max(0,C.hp(o)-x)); C.log(`${abNm(C,o)} 被附着针扎伤了（-${x}）`); C.beat(o,x); } }); }
{ const _ca=canAct; canAct=function(C,o){ try{ if(C===SC1&&B&&!B.over) hd4Check(C,hdAct1(),0); else if(C===SC2&&D&&!D.over) hd4Check(C,hdAct2(),0); }catch(e){} return _ca.apply(this,arguments); }; }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over) hd4Check(SC1,hdAct1(),1); }catch(e){} return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) hd4Check(SC2,hdAct2(),1); }catch(e){} return r; }; }
/* ---------- 特殊形态、携带道具、携带宝石：下拉改成「按钮 + 带图的弹窗」（Kris 2026-12-05）。宝可梦详情和真人对战准备阶段都换；
   原本的下拉还在（藏起来），选好后照样触发它的 change，原本的处理都不用改 ---------- */
(function(){
  const SEL='select[data-gm],select[data-held],select[data-gemsel],select[data-msel],select[data-pve="hd"],select[data-pve="gm"],select[data-pve="zc"],select[data-pve="mf"],select[data-tera],select[data-pve="tt"],select[data-pve="gem"],select[data-pve^="mv"]';   /* 2026-12-17：真人对战的携带宝石、招式也换成带图的弹窗 */   /* 2026-12-05：超级石、Z 纯晶、Mega 形态也换 */
  const GKEY={mega:'megaring',z:'zring',dyn:'dynaband',tera:'teraorb'};
  const GDESC={'':'不使用特殊形态',mega:'战斗中 Mega 进化（要携带超级石、超级手环）',z:'战斗中用一次 Z 招式（要携带 Z 纯晶、Z 手环）',dyn:'战斗中极巨化 3 回合，HP ×1.5（要极巨腕带）',tera:'战斗中太晶化，变成太晶属性（要太晶珠）'};
  /* 属性选单（Kris 2026-12-28）：全站的「全部属性」下拉都换成带属性标志的弹窗——第一项以外全是属性名就算，不用一个一个登记 */
  const tyOf=t=>{ const n=(t||'').trim().split('（')[0]; return TYC[n]?n:''; };
  const isTy=sel=>!isTt(sel)&&sel.options.length>10&&[...sel.options].slice(1).every(o=>tyOf(o.textContent));
  const isGim=sel=>sel.matches('[data-gm],[data-pve="gm"]');
  const isMf=sel=>sel.matches('[data-pve="mf"]'), isTt=sel=>sel.matches('[data-tera],[data-pve="tt"]'), isMv=sel=>sel.matches('[data-pve^="mv"]');
  const kind=sel=>isTy(sel)?'ty':isMv(sel)?'mv':isGim(sel)?'gim':isTt(sel)?'tt':isMf(sel)?'mf':sel.matches('[data-gemsel],[data-pve="gem"]')?'gem':[...sel.options].some(o=>/^ms_/.test(o.value))?'ms':[...sel.options].some(o=>/^zc_/.test(o.value))?'zc':'item';
  const title=sel=>({ty:'选择属性',mv:'选择招式',gim:'选择特殊形态',gem:'选择携带的宝石',item:'选择携带道具',ms:'选择超级石',zc:'选择 Z 纯晶',mf:'选择 Mega 进化的样子',tt:'选择太晶属性'})[kind(sel)];
  const ic=(sel,v,sz)=>{ if(isTy(sel)) return TYC[v]?gcCirc(v,sz):`<span class="optall" style="width:${sz}px;height:${sz}px">✦</span>`; if(!v) return `<span class="opk-none" style="width:${sz}px;height:${sz}px">—</span>`; if(isMv(sel)) return MV[+v]?gcCirc(MV[+v][1],sz):'';   /* 招式用属性图（不是太晶图） */ if(isTt(sel)) return typeof teraIc==='function'?teraIc(v,sz):''; if(isMf(sel)) return SP[+v]?`<img class="ii" src="${spf(+v,false)}" alt="" style="width:${sz}px;height:${sz}px;object-fit:contain">`:''; if(isGim(sel)){ const k=GKEY[v]; return k&&ITEMS[k]?iImg(k,sz):`<span class="opk-none" style="width:${sz}px;height:${sz}px">✦</span>`; } return ITEMS[v]?iImg(v,sz):''; };
  const desc=(sel,v,o)=>isTy(sel)?'':isMv(sel)?(v&&MV[+v]?`<span class="opmv">${MV2[+v]?mvLine(+v):mvLine(+v).replace(/^[^·]+·\s*/,'')}</span>${MVDESC[+v]?'<br>'+MVDESC[+v]:''}`:'不选'):isTt(sel)?`太晶化后变成${v}属性，${v}属性招式威力提高`:isGim(sel)?(GDESC[v]!=null?GDESC[v]:''):isMf(sel)?(()=>{ const st=typeof FORM_STONE!=='undefined'&&FORM_STONE[+v]; return st&&ITEMS[st]?`要带${ITEMS[st][0]}`:''; })():(v&&ITEMS[v]?ITEMS[v][1]||'':'不携带');
  const label=sel=>{ const o=sel.options[sel.selectedIndex]; const v=sel.value; return `${ic(sel,v,24)}<b>${o?o.textContent.replace(/\s+/g,' ').trim():'（没有）'}</b>`; };
  const pop=document.createElement('div'); pop.id='opick'; pop.hidden=true; pop.setAttribute('role','dialog'); pop.setAttribute('aria-modal','true'); document.body.appendChild(pop);
  let cur=null, q='', fc='', ft='';
  /* 分类（Kris 2026-12-17）：招式按物理 / 特殊 / 变化 + 属性；携带道具按用途分 */
  const HCAT=[['atk','攻击强化',/^hd_(cband|cspecs|life|ebelt|mband|wglass|metro|glove|dice)$/],['type','属性强化',/^hd_t\d+$/],['def','防御 / 回复',/^hd_(lefto|bsludge|sash|vest|helmet|eviol|shellbell|root|pads|ashield|clear|cloak|goggles|boots|balloon)$/],['spe','速度 / 先后',/^hd_(cscarf|qclaw|ltail|iball)$/],['acc','命中 / 要害',/^hd_(wlens|scope|zoom|bpowder|blunder|krock)$/],['wx','天气 / 场地',/^hd_(clay|heatrock|damprock|smoothrock|icyrock|seed_\w+|umbrella|room)$/],['trig','条件发动',/^hd_(wpol|wherb|mherb|eject|rcard|bulb|cell|moss|snowball|mirror|throat|booster|bband|gclaw|sbarb)$/],['st','状态宝珠',/^hd_(flame|toxic|rstring)$/],['berry','树果',/^br_/]];
  const hcat=v=>{ const c=HCAT.find(c=>c[2].test(v)); return c?c[0]:'etc'; };
  const isHeld=sel=>kind(sel)==='item'&&[...sel.options].some(o=>/^(hd_|br_)/.test(o.value));
  const close=()=>{ pop.hidden=true; cur=null; };
  function draw(){ const sel=cur; if(!sel) return; const mvk=isMv(sel), hk=isHeld(sel);
    const okF=o=>{ const v=o.value; if(!v) return !fc&&!ft; if(mvk){ const m=MV[+v]; if(!m) return true; if(fc&&catName(+v)!==fc) return false; if(ft&&m[1]!==ft) return false; return true; } if(hk&&fc) return hcat(v)===fc; return true; };
    const ops=[...sel.options].filter(o=>okF(o)&&(!q||o.textContent.includes(q)||(o.value&&ITEMS[o.value]&&(ITEMS[o.value][1]||'').includes(q))||(mvk&&o.value&&MVDESC[+o.value]&&MVDESC[+o.value].includes(q))));
    const chip=(k,v,n,on)=>`<button class="btn fchip ${on?'on':'alt'}" data-opf="${k}" data-opfv="${v}">${n}</button>`;
    const tys=mvk?[...new Set([...sel.options].map(o=>o.value&&MV[+o.value]&&MV[+o.value][1]).filter(Boolean))]:[];
    const cats=hk?[...HCAT.filter(c=>[...sel.options].some(o=>o.value&&c[2].test(o.value))).map(c=>[c[0],c[1]]),...([...sel.options].some(o=>o.value&&hcat(o.value)==='etc')?[['etc','其他']]:[])]:[];
    const fhtml=mvk?`<div class="opfr">${chip('c','','全部',!fc)}${['物理','特殊','变化'].map(c=>chip('c',c,c,fc===c)).join('')}</div><div class="opfr">${chip('t','','全部属性',!ft)}${tys.map(t=>chip('t',t,gcCirc(t,18)+t,ft===t)).join('')}</div>`
      :hk?`<div class="opfr">${chip('c','','全部',!fc)}${cats.map(([k,n])=>chip('c',k,n,fc===k)).join('')}</div>`:'';
    pop.classList.toggle('opmvp',isMv(sel)); const tk=isTy(sel); pop.classList.toggle('optyp',tk); pop.innerHTML=`<div class="mpc"><div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">${title(sel)}</b><button class="btn alt" data-opx="1">关闭</button></div>
      ${fhtml}${sel.options.length>12&&!tk?`<div class="row" style="margin:8px 0"><input id="opq" placeholder="搜索名字或效果" value="${q.replace(/"/g,'&quot;')}" style="padding:6px 10px;border:1px solid var(--line);border-radius:6px;font:inherit;width:200px"><span class="muted">${ops.length} 个</span></div>`:'<div style="height:8px"></div>'}
      <div class="opg">${ops.map(o=>`<button class="opm ${o.value===sel.value?'on':''}" data-opv="${o.value.replace(/"/g,'&quot;')}" ${o.disabled?'disabled':''}>${ic(sel,o.value,tk?26:40)}<b>${tk&&tyOf(o.textContent)||o.textContent.trim()}</b>${tk?(/（(.+)）/.test(o.textContent)?`<small class="muted">${o.textContent.match(/（(.+)）/)[1]}</small>`:''):`<small class="muted">${desc(sel,o.value,o)}</small>`}</button>`).join('')||'<div class="muted">没有符合的</div>'}</div></div>`;
    const qi=pop.querySelector('#opq'); if(qi){ qi.oninput=e=>{ if(e.isComposing) return; q=e.target.value.trim(); const p=e.target.selectionStart; draw(); const n=pop.querySelector('#opq'); if(n){ n.focus(); n.setSelectionRange(p,p); } }; } }
  pop.addEventListener('click',e=>{ if(e.target===pop||e.target.closest('[data-opx]')) return close(); const fb=e.target.closest('[data-opf]'); if(fb){ if(fb.dataset.opf==='c') fc=fb.dataset.opfv; else ft=fb.dataset.opfv; draw(); return; } const b=e.target.closest('[data-opv]'); if(b&&cur&&!b.disabled){ const sel=cur; close(); if(sel.value!==b.dataset.opv){ sel.value=b.dataset.opv; sel.dispatchEvent(new Event('change',{bubbles:true})); } } });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!pop.hidden) close(); });
  function enhance(){ [...document.querySelectorAll('select:not([data-op])')].filter(x=>x.matches(SEL)||isTy(x)).forEach(sel=>{ sel.dataset.op='1'; sel.classList.add('mp-hid'); sel.tabIndex=-1;
    /* 页面更新时下拉会换新的，旁边的按钮沿用原本那个，不会多出一个（Kris 2026-12-28） */
    const old=sel.nextElementSibling, keep=old&&old.classList.contains('opb')&&old._op!==sel?old:null, btn=keep||document.createElement('button'); btn._op=sel; btn.type='button'; btn.className='mpb opb'+(isTy(sel)?' opbt':''); btn.innerHTML=label(sel); btn.disabled=sel.disabled; if(sel.id) btn.setAttribute('aria-label',title(sel));
    btn.onclick=()=>{ if(sel.disabled) return; cur=sel; q=''; fc=''; ft=''; pop.hidden=false; draw(); };
    sel.addEventListener('change',()=>{ btn.innerHTML=label(sel); }); if(!keep) sel.after(btn); if(sel.parentElement&&!isTy(sel)) sel.parentElement.classList.add('op-par'); });   /* 按钮里已经有图，旁边原本的小图藏起来（Kris 2026-12-05：重复了） */
    document.querySelectorAll('select[disabled]:not([data-op])').forEach(sel=>{ const lb=sel.closest('label'); if(!lb||!/携带道具/.test(lb.textContent)) return; sel.dataset.op='1'; sel.classList.add('mp-hid'); const b=document.createElement('button'); b.type='button'; b.className='mpb opb'; b.disabled=true; const o=sel.options[0]; b.innerHTML=`<b>${o?o.textContent:''}</b>`; sel.after(b); }); }
  let pend=0; new MutationObserver(()=>{ if(pend) return; pend=1; requestAnimationFrame(()=>{ pend=0; try{ enhance(); }catch(e){ console.warn(e); } }); }).observe(document.body,{childList:true,subtree:true});
  const st=document.createElement('style'); st.textContent=`#opick{position:fixed;inset:0;background:rgba(20,30,15,.62);display:flex;align-items:center;justify-content:center;padding:16px;z-index:60}#opick[hidden]{display:none!important}
#opick .opg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
#opick .opm{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 6px;border:2px solid var(--line);border-radius:10px;background:#fff;cursor:pointer;font-family:var(--sans);color:var(--ink);text-align:center}
#opick .opm:hover{border-color:var(--leaf)}#opick .opm.on{border-color:#3a8ee8;background:#e6f2ff;box-shadow:0 0 0 2px #3a8ee8 inset}#opick .opm:disabled{opacity:.45;cursor:default}
#opick .opm small{font-size:11px;line-height:1.3;white-space:normal;overflow-wrap:anywhere}#opick .opfr{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}#opick .opfr .btn{padding:3px 10px;font-size:12.5px;display:inline-flex;align-items:center;gap:3px}#opick.opmvp .opg{grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}#opick.opmvp .opm{align-items:flex-start;text-align:left}#opick.opmvp .opm .ii{width:28px!important;height:28px!important}#opick .opmv{color:var(--ink);font-weight:600}#opick .opm .ii{image-rendering:pixelated}
#opick.optyp .mpc{width:min(560px,100%)}#opick.optyp .opg{grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px}#opick.optyp .opm{flex-direction:row;gap:8px;padding:7px 10px;text-align:left}#opick.optyp .opm b{white-space:nowrap;font-size:14px}#opick.optyp .opm small{margin-left:auto;white-space:nowrap}.optall{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:#5a6b4e;color:#fff;font-size:12px;flex:none}.opb.opbt{min-width:128px;padding:5px 10px}.opbt .gcc,.opm .gcc{flex:none}
.opk-none{display:inline-flex;align-items:center;justify-content:center;border:1px dashed var(--line);border-radius:6px;color:var(--muted,#888);font-size:12px;flex:none}
.op-par>img.ii,.op-par>svg.ii,.op-par>.gmk,.op-par>.ii,.op-par>.ttic{display:none!important}.opb{min-width:170px}.opb .ii{flex:none;image-rendering:pixelated}.opb b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.opb:disabled{opacity:.7;cursor:default}`; document.head.appendChild(st);
})();
/* ---------- 地区的样子：名字不再带「（阿罗拉的样子）」这类后缀，太长了（Kris 2026-12-05）；是哪个地区记在 REGFORM，图鉴的形态按钮、研究所还照样显示 ---------- */
const REGFORM={}, REGSUB={};   /* REGSUB：同一个地区有几种的（帕底亚肯泰罗的斗战种 / 火炽种 / 水澜种） */
Object.keys(SP).forEach(k=>{ const m=/^(.+)（(阿罗拉|伽勒尔|洗翠|帕底亚|白条纹)的样子(?:·(.+))?）$/.exec(SP[k][0]); if(m){ REGFORM[k]=m[2]; if(m[3]) REGSUB[k]=m[3]; SP[k][0]=m[1]; } });
{ let n=0; (S.mons||[]).forEach(m=>{ if(BTLF[m.id]){ m.id=BTLF[m.id]; n++; } }); if(n) save(); }   /* 以前活动卡池抽到的战斗形态，变回原本的样子（Kris 2026-12-28） */
const rgLabel=x=>REGFORM[x]+'的样子'+(REGSUB[x]?'·'+REGSUB[x]:''), rgShort=x=>REGSUB[x]?REGFORM[x]+'·'+REGSUB[x]:REGFORM[x]+'的样子';

});
