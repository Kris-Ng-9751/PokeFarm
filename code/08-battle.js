/* 我的宝可梦牧场 · 单打战斗：画面、状态、对手怎么出招
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('08-battle#1',function(){
function btAllies(b){ const tm=b.cfg.team, N=tm.length+1, hit=b.hit; b.hit=0;
  return tm.map((o,i)=>{ const ph=2*Math.PI*(i+1)/N, sx=Math.sin(ph), x=50+35*sx, y=52-33*Math.cos(ph)-9, id=(o.ace&&o.ace.id)||(o.team&&o.team[0]&&o.team[0].id)||132;
    return `<div class="gsp al ${hit?'hit':''}" style="left:${(x-7).toFixed(1)}%;bottom:${y.toFixed(1)}%;width:14%;--d:${i*60}ms"><img class="gs ${sx<-.2?'flip':''}" data-k="0.9" data-th=".17" src="${spf(id,false)}" alt=""><span class="aln">${o.n}</span></div>`; }).join(''); }
window.addEventListener('resize',()=>{ if(typeof B!=='undefined'&&B&&document.querySelector('#battle .garena.bw')) sizeSprites(); });
/* 精灵图四周有大片透明边的（原始固拉多 / 原始盖欧卡这类 96×96 的图），先裁掉透明边再放上去，不然看起来会浮在半空、往旁边偏（Kris 2026-10-31） */
const SPTRIM=new Map();
/* 高解析的精灵图（数码宝贝是 3 倍细）：src → 倍数；算显示大小时先除回去，和一般 96×96 的图一样大（Kris 2026-11-21） */
const SPHI=new Map(), spHi=im=>+im.dataset.hi||SPHI.get(im.src)||1;   /* 倍数也记在 <img> 自己身上：对战画面会沿用上一场的 <img>（spKeep），那时 src 已经是裁过边的图（Kris 2026-11-21：第二场起数码宝贝变成 3 倍大） */
/* spTrimB：对战用的裁边（回传裁好的图）。以前也叫 spTrim，被后面页面用的 spTrim（只设 object-view-box、跳过对战）盖掉，
   对战里的图都没裁：原始固拉多、阿尔宙斯石板等变身后变大跑位（Kris 2026-12-28） */
function spTrimB(im){ const src=im.src; if(SPTRIM.has(src)) return SPTRIM.get(src); let out=null; try{ const w=im.naturalWidth, h=im.naturalHeight, cv=document.createElement('canvas'); cv.width=w; cv.height=h; const g=cv.getContext('2d'); g.drawImage(im,0,0); const d=g.getImageData(0,0,w,h).data; let x0=w,y0=h,x1=-1,y1=-1;
    for(let y=0;y<h;y++) for(let x=0;x<w;x++) if(d[(y*w+x)*4+3]>8){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
    if(x1>=0&&(x0>2||y0>2||w-1-x1>2||h-1-y1>2)){ const c2=document.createElement('canvas'); c2.width=x1-x0+1; c2.height=y1-y0+1; c2.getContext('2d').drawImage(im,-x0,-y0); out=c2.toDataURL(); } }catch(e){}
  SPTRIM.set(src,out); if(out){ SPTRIM.set(out,null); if(SPHI.has(src)) SPHI.set(out,SPHI.get(src)); } return out; }
/* 对战信息栏（Kris 2026-10-31）：只显示完整的行，上下边缘不会露出被切掉一半的字 */
function fitLog(el){ if(!el) return; const sc=el.querySelector(':scope>.gsc'); if(!sc) return; sc.style.height='auto'; sc.style.maxHeight='none';
  const cs=getComputedStyle(el), avail=el.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom), lh=parseFloat(getComputedStyle(sc).lineHeight)||20; if(!(avail>0)) return;
  const u=[], r0=sc.getBoundingClientRect().top-sc.scrollTop; [...sc.children].forEach(c=>{ const rc=c.getBoundingClientRect(), t=rc.top-r0, h=rc.height, n=Math.round(h/lh); if(n>=1&&Math.abs(n*lh-h)<1) for(let i=0;i<n;i++) u.push([t+i*h/n,h/n]); else if(h>0) u.push([t,h]); });
  let sum=0, k=u.length; while(k>0&&sum+u[k-1][1]<=avail+.5){ sum+=u[k-1][1]; k--; }
  if(!sum){ sc.style.height=avail+'px'; sc.scrollTop=sc.scrollHeight; return; }
  const top=u[k][0], end=u[u.length-1][0]+u[u.length-1][1]; sc.style.height=(end-top)+'px'; sc.scrollTop=top; }
addEventListener('resize',()=>{ fitLog(document.querySelector('#blog')); fitLog(document.querySelector('#dlog')); });
/* 信息栏自动往下滑的保险（Kris 2026-12-16）：有些地方加了新的一行、或把等动画的行（gfxwait / wxpend）放出来时没有重画，信息栏就卡在旧的位置。
   每 0.25 秒看一下：看得到的行数、内容高度、框的大小有变才重新对齐到最下面（没有变化就不动，玩家自己往上翻看旧记录也不会被拉回去） */
{ const SIG=new WeakMap(); setInterval(()=>{ try{ for(const id of ['#blog','#dlog']){ const el=document.querySelector(id); if(!el||!el.offsetParent) continue; const sc=el.querySelector(':scope>.gsc'); if(!sc) continue;
      const rows=sc.children; let n=0, lastT=''; for(const r of rows) if(r.offsetParent){ n++; lastT=r.textContent; } const sig=n+'|'+lastT.length+'|'+lastT.slice(-12)+'|'+el.clientHeight+'|'+el.clientWidth;
      if(SIG.get(sc)!==sig){ SIG.set(sc,sig); fitLog(el); } } }catch(e){} },250); }
function sizeSprites(){ const ar=document.querySelector('#battle .garena'); if(ar&&!ar.style.getPropertyValue('--wxt')) ar.style.setProperty('--wxt',(-performance.now()/1000).toFixed(3)+'s'); const s=ar?(ar.clientWidth<ar.clientHeight*1.5?Math.min(ar.clientWidth/(ar.classList.contains('dbl')?600:430),ar.clientHeight/350):Math.min(ar.clientWidth/700,ar.clientHeight/350)):1;   /* 手机竖屏对战场是高的：精灵大小跟着高度走（和背景一样），不再只按宽度算得很小；双打一边两只，宽度留多一点（Kris 2026-11-20） */ document.querySelectorAll('#battle img.gs').forEach(im=>{ const k=+im.dataset.k; const th=+im.dataset.th; const set=()=>{ if(!im.dataset.hi&&SPHI.has(im.src)) im.dataset.hi=SPHI.get(im.src); if(!im.dataset.tr){ im.dataset.tr=1; const t=spTrimB(im); if(t){ im.src=t; if(!(im.complete&&im.naturalWidth)){ im.onload=set; return; } } }   /* 裁过边的图已经载入过，就马上设好大小，不等 onload（Kris 2026-11-04：原始盖欧卡 / 固拉多点任何按钮都会闪一下） */ im.style.width=(th&&ar&&im.naturalHeight?Math.max(30,Math.round(ar.clientHeight*th*im.naturalWidth/im.naturalHeight)):Math.max(40,Math.round(im.naturalWidth/spHi(im)*k*s)))+'px'; }; if(im.complete&&im.naturalWidth) set(); else im.onload=set; }); }
function zUsable(b){ const z=ZC[zcOf(b.mon)]; return !!(z&&(!z.sp||z.sp.includes(b.mon.id))&&b.mvs.some(id=>MV[id][1]===z.t&&MV[id][2]>0)); }
/* 对战日志上色（Kris 2026-10-26）：宝可梦和招式跟着属性的颜色（双属性渐变），经验深蓝，金币金色，星尘紫色，段位分涨绿跌红 */
const LGC={cache:new Map(),re:null,mon:null,mv:null};
function lgInit(){ if(LGC.re) return; const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), mon=new Map(), mv=new Map();
  Object.keys(SP).forEach(id=>{ const n=SP[id][0]; if(n&&n.length>=2&&!mon.has(n)) mon.set(n,[SP[id][2],SP[id][8]].filter(Boolean)); });
  Object.keys(MV).forEach(id=>{ if(!mv.has(MV[id][0])) mv.set(MV[id][0],MV[id][1]); }); Object.keys(MX).forEach(ty=>mv.set(MX[ty],ty)); if(typeof GMX!=='undefined') Object.values(GMX).forEach(g=>mv.set(g[2],g[1])); Object.keys(ZN).forEach(ty=>mv.set(ZN[ty],ty)); Object.keys(ZC).forEach(k=>{ if(ZC[k].mv) mv.set(ZC[k].mv,ZC[k].t); });
  LGC.mon=mon; LGC.mv=mv; LGC.mv2=new Map(Object.keys(MV2).map(id=>[MV[id][0],MV2[id]]));
  LGC.re=new RegExp('(?<=使用了 )[^，（）]+(?=，)|(?<=自动使出了 )[^！，（）]+(?=！)|获得 \\d+ 经验|训练家 \\+\\d+ 经验|升到 Lv\\d+|金币 [+-]\\d+|星尘 [+-]\\d+|段位分 [+-]?\\d+|（[^（）]+ · \\d+ 分）|'+[...mon.keys()].sort((a,b)=>b.length-a.length).map(esc).join('|'),'g'); }
const lgDk=c=>{ const n=parseInt(c.slice(1),16), f=.62; return '#'+[n>>16&255,n>>8&255,n&255].map(v=>Math.round(v*f).toString(16).padStart(2,'0')).join(''); };
function lgTy(types,txt){ const cs=types.map(ty=>lgDk(TYC[ty]||'#666666')); if(!cs.length) return txt; if(cs.length===1||cs[0]===cs[1]) return `<b style="color:${cs[0]}">${txt}</b>`; return `<b style="background:linear-gradient(90deg,${cs[0]},${cs[1]});-webkit-background-clip:text;background-clip:text;color:transparent">${txt}</b>`; }
function colorLog(line){ lgInit(); const hit=LGC.cache.get(line); if(hit) return hit;
  const CJK=/[\u4e00-\u9fff]/;
  const out=line.replace(LGC.re,(m,o,s)=>{
    if(LGC.mon.has(m)&&!LGC.mv.has(m)&&CJK.test(s[o-1]||'')&&CJK.test(s[o+m.length]||'')) return m;   /* 宝可梦名字夹在别的字中间（像「弗拉达利」里的「拉达」）不是宝可梦，不上色（Kris 2026-11-28） */
    if(LGC.mv.has(m)&&!LGC.mon.has(m)) return lgTy([LGC.mv.get(m),LGC.mv2.get(m)].filter(Boolean),m);
    if(/^(获得|训练家|升到)/.test(m)) return `<span style="color:#1e3a8a;font-weight:600">${m}</span>`;
    if(m.startsWith('金币')) return `<span style="color:#9a6b00;font-weight:600">${m}</span>`;
    if(m.startsWith('星尘')) return `<span style="color:#6b3fc4;font-weight:600">${m}</span>`;
    if(m.startsWith('段位分')) return `<span style="color:${m.includes('-')?'#c0392b':'#2f8f3a'};font-weight:600">${m}</span>`;
    if(m.startsWith('（')) return `<span style="color:#8a6d00">${m}</span>`;
    if(LGC.mon.has(m)) return lgTy(LGC.mon.get(m),m);
    return LGC.mv.has(m)?lgTy([LGC.mv.get(m),LGC.mv2.get(m)].filter(Boolean),m):m; });
  if(LGC.cache.size>3000) LGC.cache.clear(); LGC.cache.set(line,out); return out; }
function bRender(){
  topUp();
  const b=B, act=!b.over&&!b.pick&&!b.shift&&!b.busy, SG=b.stg, FH=SG?SG.fh:b.fh, MH=SG?SG.mh:b.mh, LOG=SG?b.log.slice(0,SG.n):b.log;
  if(b.pick) b.menu=pickOne(b)!=null?'main':'party';   /* 只剩一只能换上：直接派出，不弹选宝可梦（Kris 2026-11-29） */
  const menu=b.menu||'main';
  const has=k=>(S.items[k]||0)>0;
  const pct=(h,x)=>Math.max(0,Math.round(100*h/x)), hc=p=>p>50?'g':p>20?'y':'r';
  const fp=pct(FH,fxV(b)), mp=pct(MH,mxV(b)), real=b.mon, xH=b.__xp0&&!b.__xpAnim&&b.__xp0.nm===SP[real.id][0]?b.__xp0:null, xp=xH?xH.pct:real.lv>=100?100:Math.round(100*real.exp/need(real.lv));
  const foeLeft=b.foes.length-b.fcur-(FH<=0?1:0), foeCnt=b.foes.length>1?`<span class="gfc" title="对方还剩 ${foeLeft} 只（共 ${b.foes.length} 只）">${iImg('ball',14)}×${Math.max(0,foeLeft)}</span>`:'';   /* 对方还剩几只（Kris 2026-12-19：原本的红点改成 ×数字，放在等级旁边）；单只对手（野外）不显示 */
  const myBack=spbM(b.me,b.me.shiny);
  const tags=`${b.me.tera&&!ogIsT(b.me)?`<span class="tag r3">${teraIc(b.me.tera,14)}太晶 ${b.me.tera}</span>`:''}${dynV(b)?`<span class="tag r4">${GMX[b.me.id]?'超极巨化':'极巨化'} ${b.dyn}</span>`:''}${b.me.id!==b.mon.id?`<span class="tag r4">${fcTag(b.me.id)||(b.me.id===10117?'羁绊变身':b.me.id===10182?'群聚变形':(b.me.id===10022||b.me.id===10023||b.me.id===10155||b.me.id===10156)?'合体':b.me.id===10157?'究极爆发':b.me.id===10190?'无极巨化':b.me.id===10276?'太晶形态':b.me.id===10277?teraIc('星晶',14)+'星晶形态':b.me.id===10077||b.me.id===10078?'原始回归':'Mega')}</span>`:''}`;
  const out=b.pp.every(p=>p<=0);
  const bw=/世界 Boss/.test(b.cfg.title||'');   /* 世界 Boss 换成夜空 + 紫红光环的场地 */
  const bt=!!(b.cfg.team&&b.cfg.team.length&&b.cfg.kind==='npc'&&/世界 Boss/.test(b.cfg.title||''));   /* 世界 Boss 组队：Boss 在中间，各位训练家的宝可梦围一圈 */
  const gim=act?[
    ...(MEGA[b.mon.id]||[]).map(f=>{ const st=FORM_STONE[f], ok=(!st||(b.mon.held===st||b.mon.ms===st||b.mon.sig===st))&&!megaNeedMv(b.mon,f); return `<button class="btn g" data-m="mega:${f}" ${!b.gu[b.mon.uid]&&b.me.id===(f===10301?10182:b.mon.id)&&has('megaring')&&ok&&gimSel(b.mon)==='mega'?'':'disabled'}>${gimMegaLbl(b.mon.id,f)}</button>`.replace('<button ',`<button${gimTt(ok?`${f===10077||f===10078?'原始回归':'Mega 进化'} → ${SP[f][0]}`:(st?`要携带${ITEMS[st][0]}`:((b.mon.ms&&STONES[b.mon.ms]||b.mon.held&&STONES[b.mon.held])&&(getMoves(b.mon)||[]).includes(620)?'携带超级石时不能 Mega 进化，先拿下超级石':'要学会画龙点睛，而且不能携带超级石')))} `); }),
    `<button class="btn g" data-m="dyn" ${!b.gu[b.mon.uid]&&!b.zOn&&has('dynaband')&&gimOK('dyn')&&gimSel(b.mon)==='dyn'?'':'disabled'} ${gimTt(gimOK('dyn')?'极巨化：HP ×1.5，技能变成极巨招式（3 回合）':gimNeed('dyn'))}>极巨</button>`,
    `<button class="btn g" data-m="tera" ${!b.gu[b.mon.uid]&&has('teraorb')&&gimOK('tera')&&gimSel(b.mon)==='tera'?'':'disabled'} ${gimTt(gimOK('tera')?`${OGT[b.mon.id]?`变成「${ogFormNm(b.mon.id)}」：`:'太晶化：'}变成 ${teraOf(b.mon)} 属性，该属性技能 ×2`:gimNeed('tera'))}>${OGT[b.mon.id]?ogFormNm(b.mon.id):`太晶：${teraOf(b.mon)}`}</button>`,
    `<button class="btn g ${b.zOn?'':'alt'}" data-m="z" ${!b.gu[b.mon.uid]&&!(b.dyn>0)&&has('zring')&&zUsable(b)&&!bbIs(b.mon)?'':'disabled'}${gimTt(b.gu[b.mon.uid]==='z'?'这场已经用过了':b.gu[b.mon.uid]?'这只已经变身了':!zUsable(b)?'要携带对应 Z 纯晶':'开启后，下一个对应属性的招式变成 Z 招式')}>${b.gu[b.mon.uid]==='z'?'Z 已用':b.zOn?'Z 已开启':'Z 招式'}</button>`].join(''):'';
  const bgk=bt?'':bw?'boss':battleBg(b), arena=`<div class="garena ${b.wx?'wx-'+b.wx:''} ${bw?'bw':''} ${bt?'bt':''} ${bgk?'bg-'+bgk:''}"><div class="gplat f"></div><div class="gplat m"></div>${bt?'<div class="gplat c"></div>':''}
   <div class="gsp foe ${b.__fntShow===b.fcur+':'+b.foe.id?'fntd':''} ${fdynV(b)?'dyn':''} ${b.foe.tera?'tera':''}"><i class="gshd" aria-hidden="true"></i><img class="gs" data-k="${bt?1.9:1.62}" ${bt?'data-th=".36"':''} id="bfoe" src="${spfM(b.foe,b.foe.shiny)}" alt=""></div>
   <div class="gsp me ${b.me&&b.mh<=0&&b.__mfntShow===b.cur+':'+b.me.id?'fntd':''} ${dynV(b)||(b.__koDyn===b.cur&&b.mh<=0)?'dyn':''} ${b.me.tera?'tera':''}"><i class="gshd" aria-hidden="true"></i><img class="gs ${myBack?'':'flip'}" data-k="${bt?1.7:2.32}" ${bt?'data-th=".27"':''} id="bme" src="${myBack||spfM(b.me,b.me.shiny)}" alt=""></div>${bt?btAllies(b):''}${bgk==='forest'?'<div class="gfg" aria-hidden="true"></div>':''}
   <div class="ginfo f ${b.__fntShow===b.fcur+':'+b.foe.id?'fntinfo':''}"><div class="gn"><b class="gnm">${SP[(b.__evoNm&&b.stg&&b.stg.n<b.__evoNm.n)?b.__evoNm.id:fcNameId(b,b.foe,"#bfoe")][0]}${gSym(b.foe.g)}${S.dex&&S.dex[b.foe.id]?`<span class="cmark" title="已经捕获过">${iImg('ball',14)}</span>`:''}</b>${foeCnt}<span>Lv${b.foe.lv}</span></div><div class="gmi"><span class="tag" title="打倒它后，出场的宝可梦在这一项上加努力值（Lv50 以上 +4，Lv25 以上 +2，其它 +1）">打倒后：${evHint(b.foe.id,b.foe.lv)}</span>${b.foe.shiny?'<span class="tag r4">异色</span>':''}${b.foe.tera?`<span class="tag r3">${teraIc(b.foe.tera,14)}太晶 ${b.foe.tera}</span>`:''}${b.foe.dyn>0?`<span class="tag r4">${GMX[b.foe.id]?'超极巨化':'极巨化'}${b.foe.dyn>100?'':' '+b.foe.dyn}</span>`:''}${b.foe.gm&&b.foe.gm.used&&b.foe.gm.k==='mega'?'<span class="tag r3">Mega</span>':''}${(b.foe.id===10077||b.foe.id===10078)&&!(b.foe.gm&&b.foe.gm.k==='mega')?'<span class="tag r3">原始回归</span>':''}${b.foe.id===10117?'<span class="tag r3">羁绊变身</span>':''}${b.foe.id===10277?`<span class="tag r4">${teraIc('星晶',14)}星晶形态</span>`:''}${b.foe.gm&&!b.foe.gm.used?`<span class="tag" title="这只会用 ${GMN[b.foe.gm.k]}">王牌：${GMN[b.foe.gm.k]}</span>`:''}${stTags(b.foe)}</div><div class="ghr"><span class="hpl">HP</span><div class="ghp"><i class="${hc(fp)}" style="width:${fp}%"></i></div><span class="ghpv">${fp}%</span></div></div>
   <div class="ginfo m ${b.me&&b.mh<=0&&b.__mfntShow===b.cur+':'+b.me.id?'fntinfo':''}"><div class="gn"><b class="gnm">${SP[b.me.id][0]}${gSym(b.me.g)}${b.me.id===493?`<button class="pltag" data-m="plpop" ${b.over||b.pick||b.shift||!PL_ORDER.some(plOwned)?'disabled':''} title="点一下换石板（用掉 1 回合）">${b.me.plate?iImg(b.me.plate,16)+ITEMS[b.me.plate][0]:'无石板 · 一般'}</button>`:''}</b><span class="gmlv">Lv${xH?xH.lv:b.me.lv}</span></div><div class="gmi">${tags}${stTags(b.me)}</div><div class="ghr"><span class="hpl">HP</span><div class="ghp"><i class="${hc(mp)}" style="width:${mp}%"></i></div><span class="gn small"><span></span><span>${MH} / ${mxV(b)}</span></span></div><div class="gxp"><i style="width:${xp}%"></i></div></div></div>`;
  const textbox=`<div class="gtext" id="blog"><div class="gsc">${LOG.map(l=>`<div>${colorLog(l)}</div>`).join('')}</div></div>`;
  /* 对战框架（Kris 2026-10-30）：右边一直是 战斗 / 背包 / 宝可梦 / 逃跑 四个按钮；点「战斗」左边的信息栏换成招式；「背包」「宝可梦」弹窗选 */
  let right='', left=textbox, pop='';
  const RUNI='<svg class="gbi" viewBox="0 0 16 16" aria-hidden="true"><circle cx="10" cy="2.6" r="1.8" fill="#1f2a1c"/><path d="M9 5l-3 3 2.5 2-1.5 4M9 5l2 3 2.5 0.5M6 8l-3 1M8.5 10L12 12" stroke="#1f2a1c" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>', FLAGI='<svg class="gbi" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1v14" stroke="#1f2a1c" stroke-width="2"/><path d="M5 2h8l-2 3 2 3H5z" fill="#fff" stroke="#1f2a1c" stroke-width="1.5"/></svg>';
  const mainMenu=`<div class="gmenu gmain"><button class="gb ${menu==='fight'?'on':''}" data-m="menu:${menu==='fight'?'main':'fight'}" ${act?'':'disabled'}><span class="gbi tri">${menu==='fight'?'◀':'▶'}</span><span>${menu==='fight'?'返回':'战斗'}</span></button><button class="gb ${menu==='bag'?'on':''}" data-m="menu:bag" ${act?'':'disabled'}><span class="gbi">${pxIcon('items')}</span><span>背包</span></button><button class="gb ${menu==='party'?'on':''}" data-m="menu:party" ${act||b.pick?'':'disabled'}><span class="gbi">${iImg('ball',20)}</span><span>宝可梦</span></button><button class="gb" data-m="run" ${act?'':'disabled'}>${b.cfg.kind==='wild'?RUNI:FLAGI}<span>${b.cfg.kind==='wild'?'逃跑':'认输'}</span></button></div>`;
  const popBox=(title,body,close)=>`<div class="plpop bpop" ${close?'data-bpx="1"':''}><div class="plbox"><div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">${title}</b>${close?'<button class="btn alt" data-m="menu:main">关闭</button>':''}</div>${body}</div></div>`;
  if(b.over==='catch'){
    /* 捕获面板（Kris 2026-12-23）：不用下拉菜单；右边是现在选的球、捕获率、挣脱后逃走率和「扔出精灵球 / 放走它」，按「换球」弹出带图标的球面板（每颗球的数量和捕获率，没有的变灰，可按捕获率 / 数量排序） */
    const cb=BALLS.find(x=>x.k===b.ball)||BALLS[0], cp=Math.round(catchP(b,b.ball)*100), fp0=fleeP(b), nb=S.items[b.ball]||0;
    right=`<div class="gcatch gc2"><div class="gcsel"><button type="button" class="gcpick" data-m="menu:balls" title="换一种球">${iImg(b.ball,40)}<span><b>${cb.n}</b><small>×${nb} · 换球 ▸</small></span></button><div class="gcrate"><small>捕获率</small><b class="${cp>=60?'hi':cp>=25?'mid':'lo'}">${cp>=100?'必定捕获':cp+'%'}</b>${fp0&&cp<100?`<small>挣脱后逃走 ${Math.round(fp0*100)}%</small>`:''}</div></div>
      <div class="gcact"><button class="btn gcgo" data-m="ball" ${nb>0?'':'disabled'}>${iImg(b.ball,20)} 扔出精灵球</button><button class="btn alt" data-m="done">放走它</button></div></div>`;
    if(b.menu==='balls'){ const srt=B_SORT, L=BALLS.map(x=>({x,n:S.items[x.k]||0,p:catchP(b,x.k)})).sort((a,c)=>(c.n>0)-(a.n>0)||(srt==='n'?c.n-a.n:c.p-a.p)||c.n-a.n);
      pop=popBox('选择精灵球',`<div class="bsort" role="group" aria-label="排序"><span class="muted">排序</span><button type="button" data-m="bsort:p" aria-pressed="${srt!=='n'}">捕获率</button><button type="button" data-m="bsort:n" aria-pressed="${srt==='n'}">数量</button></div>
        <div class="bpgrid">${L.map(({x,n,p})=>{ const q=Math.round(p*100); return `<button type="button" class="bcard ${x.k===b.ball?'on':''}" data-m="bsel:${x.k}" ${n>0?'':'disabled'} title="${x.d.replace(/"/g,'')}">${iImg(x.k,36)}<b>${x.n}</b><small>×${n}</small><em class="${q>=60?'hi':q>=25?'mid':'lo'}">${q>=100?'必定':q+'%'}</em>${x.k===b.ball?'<i class="bon">已选</i>':''}</button>`; }).join('')}</div>
        <div class="muted bdesc">${cb.n}：${cb.d}</div>`,1); }
  } else if(b.over&&!b.pick){
    right=`<div class="gmenu"><button class="gb" data-m="done"${b.caughtOK?' hidden':''}>关闭</button></div>`;   /* 捉到了：用弹窗的「继续」离开，对战画面右下角不显示「关闭」（按钮藏起来，「继续」靠它结束对战，Kris 2026-12-28） */
  } else {
    right=mainMenu;
    if(menu==='fight'&&act) left=`<div class="gleft"><div class="gmoves">${out?'<button class="gb" data-m="s">挣扎<small>没有 PP 了</small></button>':b.mvs.map((id,i)=>mvBtn({...shown(b,i),__me:b.me},id,b.pp[i],`data-m="${i}"`)).join('')}</div><div class="gim">${gim}</div></div>`;
    if(menu==='bag'&&act) pop=popBox('背包',`<div class="gmoves bag">${BI.map(([k])=>{ const ok=biOK(k), n=S.items[k]||0; return `<button class="gb mv" data-m="i:${k}" ${(ok&&n>0)?'':'disabled'}><b>${iImg(k,22)} ${ITEMS[k][0]} ×${n}</b><small>${ok?ITEMS[k][1]:biNeed(k)}</small></button>`; }).join('')}</div>`,1);
    if(menu==='party') pop=popBox(b.pick?(b.pivot?'快速折返：选择要换上的宝可梦':'请选择下一只宝可梦'):b.shift?'更换宝可梦':'宝可梦',`<div class="gparty">${b.party.map((p,i)=>{ const hp=i===b.cur?b.mh:p.mh, mx=i===b.cur?b.mx:p.mx, q=pct(hp,mx); return `<button class="gpm ${i===b.cur?'cur':''} ${hp<=0?'down':''}" data-m="sw:${i}" ${(b.over||i===b.cur||hp<=0)?'disabled':''}><img src="${spfM(p.me,p.me.shiny)}" alt=""><span><span class="gpn"><b>${SP[p.me.id][0]}</b><em>Lv${p.me.lv}</em></span><span class="ghp s"><i class="${hc(q)}" style="width:${q}%"></i></span><small>${Math.max(0,hp)}/${mx}</small></span></button>`; }).join('')}</div><div class="muted" style="margin-top:6px">${b.pick?'':b.shift?'换上去不会被对方攻击':'换人会让对方先出手'}</div>`,!b.pick);
  }
  $('#battle').innerHTML=`<div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">${b.cfg.title}</b><span class="tag">${b.cfg.tag||{wild:'野生战斗',npc:'NPC 对战'}[b.cfg.kind]}${b.turns?` · 第 ${b.turns} 回合`:''}</span>${b.wx?`<span class="tag r3 wxtag" title="${WXN[b.wx][2]}">天气：${WXN[b.wx][0]}${b.wxT?` · 剩 ${b.wxT} 回合`:''}</span>`:''}${b.scr?['me','foe'].map(sd=>['phys','spec'].filter(t=>b.scr[sd][t]>0).map(t=>`<span class="tag r3">${sd==='me'?'我方':'对方'}${t==='phys'?'反射壁':'光墙'} ${b.scr[sd][t]}</span>`).join('')).join(''):''}</div>${arena}
  <div class="gpanel sg">${left}<div class="gright">${right}</div></div>${pop}${b.shift&&menu!=='party'&&!b.over&&!(typeof GFXEND==='number'&&performance.now()<GFXEND)?shiftPop(b):''}${b.plPop&&!b.over?`<div class="plpop" data-m="plpop"><div class="plbox"><div class="row" style="justify-content:space-between"><b>石板 · 阿尔宙斯</b><button class="btn alt" data-m="plpop">关闭</button></div><div class="gmoves bag">${[...(plOwned('pl_blank')?[]:['']),...PL_ORDER.filter(plOwned)].map(k=>`<button class="gb mv ${(b.me.plate||'')===k?'on':''}" data-m="pl:${k}" ${(b.me.plate||'')===k?'disabled':''}><b>${k?iImg(k,22)+' '+ITEMS[k][0]:'不用石板'}</b><small>${k?(PLATES[k]==='legend'?'制裁光砾变成效果最好的属性':'变成 '+PLATES[k]+' 属性'):'变回一般属性'}${(b.me.plate||'')===k?' · 使用中':''}</small></button>`).join('')}</div><div class="muted" style="margin:4px 0">换石板会用掉 1 回合</div></div></div>`:''}`;
  fitLog($('#blog')); sizeSprites();
}
function flash(id){ const e=$(id); if(e){ e.classList.remove('hit'); void e.offsetWidth; e.classList.add('hit') } }
/* 一回合里双方的出招不再同时显示：每次出招记一拍（日志到哪一行、双方当时的 HP），回合算完后按顺序一拍一拍放出来 */
function beat(mine,d,mv,mm){ const b=B; if(!b||!b.beats) return; const cid=b.curMv, aw=b.actWho; b.curMv=null; b.actWho=null; if(mine) b.bd.f=Math.max(0,Math.min(b.fx,b.bd.f-d)); else b.bd.m=Math.max(0,Math.min(b.mx,b.bd.m-d)); b.beats.push({who:aw||(mine?'me':'foe'),n:b.log.length,mh:b.bd.m,fh:b.bd.f,mv,mm,id:cid,hits:b._lh||1,z:b.curZ||null}); b._lh=0; b.curZ=null; }
/* 极巨化第三回合（Kris 2026-11-06）：出招者自己的第 3 个招式打完、对方扣完血，才变回原来的大小；对方要等变回结束才出手。
   逻辑上在自己出招后马上结束极巨化；画面上用 dynEndN（结束那条记录的位置）判断回放到哪里还要画成极巨化 */
const dynV=b=>b.dyn>0||!!(b.stg&&b.dynEndN&&b.stg.n<b.dynEndN), mxV=b=>(!(b.dyn>0)&&b.dynMx&&dynV(b))?b.dynMx:b.mx;
const fdynV=b=>!!b.foe&&b.__fntShow!==b.fcur+':'+b.foe.id&&b.__fdynOff!==b.fcur+':'+b.foe.id&&(b.foe.dyn>0||!!(b.stg&&b.fDynEndN&&b.stg.n<b.fDynEndN)),   /* 倒下后就变回原来的样子、红烟消失（Kris 2026-12-26：世界 Boss 打倒后还是超极巨） */ fxV=b=>(b.__evoNm&&b.stg&&b.stg.n<b.__evoNm.n)?b.__evoNm.ofx:(b.foe&&!(b.foe.dyn>0)&&b.fDynMx&&fdynV(b))?b.fDynMx:b.fx;   /* 驯兽师进化：放到进化那一句之前，血条还用进化前的最大 HP 算（Kris 2026-11-30） */
function dynTick(b){ if(!(b.dyn>0)) return; b.dyn--; if(b.dyn===0){ b.dynMx=b.mx; b.mx=maxhp(b.me); b.mh=b.mh>0?Math.max(1,Math.min(b.mx,Math.ceil(b.mh/1.5))):0; if(b.bd) b.bd.m=b.mh; b.log.push('极巨化结束了，变回原来的大小。'); b.dynEndN=b.log.length; if(b.beats) b.beats.push({who:'me',n:b.log.length,mh:b.bd?b.bd.m:b.mh,fh:b.bd?b.bd.f:b.fh,dynEnd:1}); } }
function beatsOn(){ const b=B; b.beats=[]; b.bd={m:b.mh,f:b.fh}; b.bd0={m:b.mh,f:b.fh}; }
/* 战斗里用回复道具（Kris 2026-11-20）：全复药连异常状态（中毒、麻痹、灼伤、睡眠、冰冻、混乱）一起治好；
   回复也是回放里的一拍：先放「回复了 HP」、血条慢慢涨上去，之后对方才出招 */
function healCure(k,o){ if(k!=='m_full'||!o) return ''; const n=o.sta&&STA_TAG[o.sta]?STA_TAG[o.sta][0]:'', c=o.cnf>0; if(!n&&!c) return ''; o.sta=''; delete o.slpT; delete o.toxN; o.cnf=0; return [n,c?'混乱':''].filter(Boolean).join('、'); }
function healBeat(b,side){ if(!b.beats||!b.bd) return; if(side==='m') b.bd.m=b.mh; else b.bd.f=b.fh; b.beats.push({who:side==='m'?'me':'foe',n:b.log.length,mh:b.bd.m,fh:b.bd.f,heal:side}); }
function healAnim(bar,sp,from,to){ if(sp&&fxOn()){ sp.classList.remove('healfx'); void sp.offsetWidth; sp.classList.add('healfx'); } if(bar&&bar.animate&&fxOn()) bar.animate([{width:from+'%'},{width:to+'%'}],{duration:900,easing:'ease-out'}); }
const _bRender=bRender;
bRender=function(){ const b=B; if(b&&b.beats&&b.beats.length&&!b.busy){ const bs=b.beats; b.beats=null; return bReplay(b,bs); } if(b&&!b.busy){ b.beats=null; b.__n0=b.log.length; } return _bRender.apply(this,arguments); };   /* __n0：这回合开始前战斗记录有几句（藏「去吧」之后那几句时，只看这回合的） */
/* 打倒对方宝可梦（Kris 2026-11-19）：回放完先让它叫一声，再往下沉倒下；之后才轮到对方派下一只 / 收回宝可梦、训练家出来。
   对方马上派下一只的情况（我方没有别的宝可梦可换）：派出延到倒下之后，回放时场上还是被打倒的那只 */
{ const _fd=bFoeDown; bFoeDown=function(){ const b=B; if(b&&b.beats&&b.cfg.kind!=='wild'&&!(b.cfg.evo&&b.fcur<b.foes.length-1)) b.__fntPend=1;   /* 驯兽师的伙伴被打倒是进化，不倒下 */ return _fd.apply(this,arguments); };   /* 野生的打倒后还要捕捉，留在场上（Kris 2026-11-19） */
  const _sn=bSendNext; bSendNext=function(){ const b=B; if(b&&b.__fntPend&&b.beats&&b.beats.length&&!b.busy){ b.__pendSend=1; return bRender(); } return _sn.apply(this,arguments); }; }
function foeFaint(b,done){ const sp=document.querySelector('#battle .gsp.foe'), id=b.foe&&b.foe.id; let fin=false; const end=()=>{ if(fin) return; fin=true; b.__fntShow=b.fcur+':'+id; fntSync(); done(); };
  const drop=()=>{ if(B!==b) return end(); const s2=document.querySelector('#battle .gsp.foe'); if(s2){ s2.classList.add('fnt'); } const fi=document.querySelector('#battle .ginfo.f'); if(fi) fi.classList.add('fntinfo'); setTimeout(end,520); };
  if(!sp||!id) return end();
  /* 极巨化 / 超极巨化的倒下：先变回原来的大小和样子、红烟散掉，再叫一声倒下（Kris 2026-12-26） */
  const dyn=sp.classList.contains('dyn'); if(dyn){ b.__fdynOff=b.fcur+':'+id; sp.classList.remove('dyn'); try{ gmxSwap(); dynBg(); }catch(e){} const im=sp.querySelector('img'); if(im){ im.classList.remove('gmxend'); void im.offsetWidth; im.classList.add('gmxend'); } }
  setTimeout(()=>{ (window.cryP?window.cryP(id):Promise.resolve()).then(()=>setTimeout(drop,120)); },dyn?750:0); setTimeout(()=>{ if(!fin&&!(document.querySelector('#battle .gsp.foe.fnt'))) drop(); },dyn?3950:3200); }
function meFaint(b,done){ const sp=document.querySelector('#battle .gsp.me'), id=b.me&&b.me.id, k=b.cur+':'+id; let fin=false; const end=()=>{ if(fin) return; fin=true; b.__mfntShow=k; fntSync(); done(); };
  const drop=()=>{ if(B!==b) return end(); const s2=document.querySelector('#battle .gsp.me'); if(s2) s2.classList.add('fnt'); const fi=document.querySelector('#battle .ginfo.m'); if(fi) fi.classList.add('fntinfo'); setTimeout(end,560); };
  if(!sp||!id) return end(); (window.cryP?window.cryP(id):Promise.resolve()).then(()=>setTimeout(drop,120)); setTimeout(()=>{ if(!fin&&!document.querySelector('#battle .gsp.me.fnt')) drop(); },3200); }
function fntSync(){ const b=B; if(!b||!b.foe) return; { const ms=document.querySelector('#battle .gsp.me'), on=!!(b.me&&b.mh<=0&&b.__mfntShow===b.cur+':'+b.me.id); if(ms) ms.classList.toggle('fntd',on); const mi=document.querySelector('#battle .ginfo.m'); if(mi) mi.classList.toggle('fntinfo',on); } const sp=document.querySelector('#battle .gsp.foe'); if(sp) sp.classList.toggle('fntd',b.__fntShow===b.fcur+':'+b.foe.id); const fi=document.querySelector('#battle .ginfo.f'); if(fi) fi.classList.toggle('fntinfo',b.__fntShow===b.fcur+':'+b.foe.id); if(sp&&sp.classList.contains('dyn')&&!fdynV(b)){ sp.classList.remove('dyn'); try{ gmxSwap(); dynBg(); }catch(e){} } }
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ fntSync(); }catch(e){} return r; }; }
{ const st=document.createElement('style'); st.textContent='#battle .gsp.fnt{animation:fntdrop .45s ease-in forwards}#battle .gsp.fntd,#battle .gsp.fntd *,#battle .gsp.fnt.dn{visibility:hidden!important}#battle .ginfo.fntinfo{opacity:0;transition:opacity .3s}#blog .gfxwait,#dlog .gfxwait{display:none}#battle .ginfo.f.fntinfo{opacity:0;transition:opacity .3s}@keyframes fntdrop{from{transform:none;clip-path:inset(0 0 0 0)}to{transform:translateY(100%);clip-path:inset(0 0 100% 0)}}'; document.head.appendChild(st); }
/* 两回合招式的第 2 回合（Kris 2026-11-18）：蓄力 / 躲起来之后，不用再按「战斗」，自己放出蓄好的招式 */
function chgAuto(){ const b=B; if(!b||b.over||b.__chgT) return; const id=b.me&&b.me._chg; if(!id||!MV[id]) return;   /* 两回合招式第 2 回合自动出招：被挡住（动画/等对手/对方换人）就过一会再试，不会卡住 */
  const tick=()=>{ b.__chgT=0; if(B!==b||b.over||!b.me||b.me._chg!==id) return; const mo=document.querySelector('#modal'); if(!mo||mo.hidden) return;
    const key=(b.turns||0)+':'+id; if(b.__chgAuto===key&&(b.busy||b.__pvWait)) return;
    if(b.busy||b.pick||b.shift||(b.beats&&b.beats.length)||window.__opening||b.__pvWait||b.__fWait||b.__hPick){ b.__chgT=setTimeout(tick,400); return; }
    let k=(b.mvs||[]).findIndex(x=>+x===+id); if(k<0) k=Math.max(0,getMoves(b.mon).findIndex(x=>+x===+id));
    b.__chgAuto=key; bTurn(k); if(B===b&&!b.over&&b.me&&b.me._chg===id&&!b.busy&&!b.__pvWait) b.__chgT=setTimeout(tick,600); };
  b.__chgT=setTimeout(tick,650); }
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); try{ chgAuto(); }catch(e){} return r; }; }
function bReplay(b,bs){ b.busy=true; let i=0; const st={over:b.over,pick:b.pick,shift:b.shift,menu:b.menu}; b.over=null; b.pick=false; b.shift=false; b.menu='main';   /* 放的时候先不显示战斗结束 / 换人的界面 */
  let pm=b.bd0?b.bd0.m:bs[0].mh, pf=b.bd0?b.bd0.f:bs[0].fh;
  const hpShow=(mh,fh)=>{ const q=(h,x)=>Math.max(0,Math.round(100*h/x)), c=p=>p>50?'g':p>20?'y':'r', fb=document.querySelector('#battle .ginfo.f .ghp i'), mb=document.querySelector('#battle .ginfo.m .ghp i'), mt=document.querySelector('#battle .ginfo.m .gn.small span:last-child');
    if(fb){ const p=q(fh,fxV(b)); fb.style.width=p+'%'; fb.className=c(p); } if(mb){ const p=q(mh,mxV(b)); mb.style.width=p+'%'; mb.className=c(p); } if(mt) mt.textContent=`${Math.max(0,mh)} / ${mxV(b)}`; const fv=document.querySelector('#battle .ginfo.f .ghpv'); if(fv) fv.textContent=q(fh,fxV(b))+'%'; };
  const step=()=>{ if(B!==b) return; if(i>=bs.length){ b.stg=null; b.__n0=b.log.length;
      /* 「xx 倒下了」和后面的（经验、胜利……）等倒下动作放完才显示（Kris 2026-11-20）：对方那句等对方倒下，我方那句等我方倒下 */
      const fl=re=>{ for(let j=b.__fntRev||0;j<b.log.length;j++) if(re.test(b.log[j])) return j; return -1; }, jf=fl(/倒下了！$/), jm=fl(/ 倒下了。$/), cap=n=>{ b.stg=n>=0?{n,mh:pm,fh:pf}:null; };
      const fin=()=>{ b.stg=null; b.__fntRev=b.log.length; b.busy=false; Object.assign(b,st); if(b.__pendSend){ b.__pendSend=0; return bSendNext(); } return _bRender(); };
      const meF=next=>{ const k=b.cur+':'+(b.me&&b.me.id); if(b.mh<=0&&b.me&&fxOn()&&b.__mfntShow!==k){ cap(jm); _bRender(); return meFaint(b,()=>{ if(B===b) next(); }); } next(); };   /* 我方宝可梦倒下也有动作（Kris 2026-11-20）：对方先倒、我方再倒，之后才换人 / 结束 */
      if(b.__fntPend&&fxOn()){ b.__fntPend=0; cap(jf>=0&&jm>=0?Math.min(jf,jm):Math.max(jf,jm)); _bRender(); return foeFaint(b,()=>{ if(B!==b) return; meF(fin); }); } b.__fntPend=0; return meF(fin); }
    const e=bs[i++]; if(e.dynEnd){ pm=e.mh; pf=e.fh; } if(e.castFx&&window.castStep) castStep(b,e); b.stg={n:e.n,mh:pm,fh:pf}; _bRender(); { const w=entWait(); if(w>0&&(e.id||e.mv)){ logHoldTail('#blog',i>=2?bs[i-2].n:(b.__n0!=null?b.__n0:e.n),e.n); i--; return setTimeout(step,w); } }   /* 有宝可梦正在从精灵球出场：等它完全出来再出招（Kris 2026-10-31） */   /* 血条先保持出招前的样子，打中的那一刻（命中特效结束、对手开始闪）再扣 */
    if(e.heal){ const sd=e.heal, bar=document.querySelector(`#battle .ginfo.${sd} .ghp i`), sp=document.querySelector('#battle .gsp.'+(sd==='m'?'me':'foe')), mt=document.querySelector('#battle .ginfo.m .gn.small span:last-child'), q=(h,x)=>Math.max(0,Math.round(100*h/x)), m0=pm, f0=pf, emh=e.mh, efh=e.fh;
      setTimeout(()=>{ if(B!==b) return; if(b.stg){ b.stg.mh=emh; b.stg.fh=efh; } hpShow(emh,efh); const bar2=document.querySelector(`#battle .ginfo.${sd} .ghp i`); healAnim(bar2,sp,sd==='m'?q(m0,mxV(b)):q(f0,fxV(b)),sd==='m'?q(emh,mxV(b)):q(efh,fxV(b)));
        if(sd==='m'&&mt&&fxOn()){ const t0=performance.now(), tick=()=>{ if(B!==b||!mt.isConnected) return; const k=Math.min(1,(performance.now()-t0)/900), v=Math.round(m0+(emh-m0)*(1-Math.pow(1-k,2))); mt.textContent=`${v} / ${mxV(b)}`; if(k<1) requestAnimationFrame(tick); }; tick(); } },200);   /* 我方的 HP 数字跟着一路数上去 */
      pm=emh; pf=efh; return setTimeout(step,fxOn()?1400:700); }   /* 回复：没有招式特效，宝可梦发一下绿光，血条 0.9 秒涨上去，放完才轮到下一拍（对方出招） */
    const id=e.id, still=id&&FXSTILL.has(id)&&fxOn(), cat=id?(!MV[id][2]?'st':SPECIAL.has(id)?'sp':'ph'):null, contact=!e.z&&!e.semi&&((cat==='ph'&&!NOCONTACT.has(MV[id][0]))||(cat==='sp'&&SPCONTACT.has(MV[id][0]))), bite=!e.z&&cat==='ph'&&(/牙|咬|爪|拳/.test(MV[id][0])||!!FXCHG[id]),   /* 数码宝贝的必杀技（物理也算）都先蓄力（Kris 2026-11-28） */ chg=!still&&!e.z&&!e.semi&&(cat==='sp'||cat==='st'||bite), pad=chg&&fxOn()?420:0;   /* Z 招式自己带开场蓄力和冲刺，不再另外冲一下 */   /* 牙 / 咬 / 爪 / 拳类物理招式也先蓄力，再冲上去（Kris 2026-10-28） */   /* 物理招式冲一下；特殊 / 变化招式蓄力 0.4 秒再出招 */
    const a=document.querySelector('#battle .gsp.'+(e.who==='me'?'me':'foe')); if(e.semi&&!(fxOn()&&FXF[e.semi])&&window.semiVis) semiVis(b,e.who==='me',e.semi.startsWith('semi1')); if(a&&cat&&!still&&!e.semi){ const k=e.z&&/^(超)?极巨/.test(e.z)?'charge':contact&&fxOn()?(bite?'charge':null):(cat==='ph'&&!bite?'lunge':'charge');   /* 极巨 / 超极巨招式：站在原地蓄力出招，不往前冲（Kris 2026-11-18） */ a.classList.remove('lunge','charge'); void a.offsetWidth; if(k) a.classList.add(k);
      if(contact&&fxOn()){ const fd0=e.mv&&FXDUR[e.mv], hit=(fd0?(fd0.reach||fd0.hit):260)+pad, out=fd0&&fd0.hit>=1100?270:200, st0=Math.max(pad,hit-out), mh0=fd0&&(e.hits||1)>1?((e.hits||1)-1)*(fd0.gap||240):0; setTimeout(()=>{ if(B!==b) return; a.classList.remove('lunge','charge'); fxDash(a,e.who==='me',hit-st0,((fd0&&fd0.hold)||140)+mh0); },st0); } }   /* 连击：停在对手面前的时间加长，好打完每一下 */   /* 接触类招式：出招的宝可梦跟着拳头 / 巨口 / 爪痕一起冲到对手面前，打中那一刻到位，停一下再退回（Kris 2026-10-28） */
    if(chg) fxCharge(id,e.who==='me');
    const fm=(e.castFx&&FXF[e.castFx]&&fxOn())?e.castFx:(e.semi&&FXF[e.semi]&&fxOn())?e.semi:(e.z&&FXF['z:'+e.z]&&fxOn())?'z:'+e.z:(e.mv||(cat==='st'&&FXF[id]?id:null));   /* Z 招式放自己的特效（Kris 2026-11-06）；变化招式（大晴天、火焰守护、龙之舞……）也放特效 */
    const fd=fm&&fxOn()&&FXDUR[fm]; if(fd) setTimeout(()=>{ if(B===b) fxPlay(fm,e.who==='me'); },180+pad);
    const atk=e.mv&&MV[e.mv]&&MV[e.mv][2]>0, tintMv=e.mv||id; if(tintMv&&MV[tintMv]&&fxOn()) fxTint(FXTY[tintMv]||MV[tintMv][1],(fd?fd.total:900)+pad);   /* 第八阶段：所有招式都沿用原版属性背景色，包括变化招式、一般系招式和已有专属动画。 */
    setTimeout(()=>{ if(B===b&&atk){ const sel=e.who==='me'?'#bfoe':'#bme', n=blinkN(e.mm); if(fxOn()) blink(sel,n); else if(n) flash(sel); } },(fd?fd.total+180:260)+pad);   /* 被打中的闪烁和命中音效：等招式特效整个放完才来（Kris 2026-11-20），和扣血同一刻 */ if(fd&&fd.pre&&fxOn()) fd.pre.forEach(tp=>setTimeout(()=>{ if(B===b&&atk) blink(e.who==='me'?'#bfoe':'#bme',2); },tp+pad));   /* 多段攻击：前面几下也各闪一次 */
    const fxEnd=fd?fd.total+180:0;   /* 血条等招式特效整个放完（结尾也放完）才扣（Kris 2026-11-04） */
    { const emh=e.mh, efh=e.fh, pm0=pm, pf0=pf; setTimeout(()=>{ if(B===b){ if(b.stg){ b.stg.mh=emh; b.stg.fh=efh; } hpShow(emh,efh); try{ dmgPopS(b,e,pm0,pf0,emh,efh); }catch(x){} } },(fd?fxEnd:260)+pad+(fd?extra0(e,fd,contact,atk):0)); pm=emh; pf=efh; }
    /* 连击的接触招式（Kris 2026-10-29）：命中后每一下都往前打一下、配一个命中特效、对手闪一下；招式自己画了每一下的（own）就只补动作和闪烁 */
    const nh=e.hits||1, multi=contact&&atk&&nh>1&&fd&&fxOn(), gap=multi?(fd.gap||240):0, extra=multi&&!fd.own?(nh-1)*gap:0;
    if(multi) for(let k=1;k<nh;k++) setTimeout(()=>{ if(B!==b) return; fxJab(a,e.who==='me'); if(!fd.own) fxHitBurst(e.mv,e.who==='me'); blink(e.who==='me'?'#bfoe':'#bme',1); },(fd.reach||fd.hit)+k*gap+pad);
    if(multi&&fd.own) setTimeout(()=>{ if(B===b) fxJab(a,e.who==='me'); },(fd.reach||fd.hit)+pad);
    setTimeout(step,(fd?fxEnd+220:860)+pad+extra+(fd&&atk?blinkN(e.mm)*140:0)); };   /* 特效放完才闪：闪完才进下一拍，不然下一拍重画会把闪烁切掉 */
  step(); }
const extra0=(e,fd,contact,atk)=>{ const nh=e.hits||1; return contact&&atk&&nh>1&&fd&&fxOn()&&!fd.own?(nh-1)*(fd.gap||240):0; };   /* 连击的接触招式：最后一下打完才扣血 */

/* ---------- 变化招式：战斗里的效果（Kris 2026-10-28）。单打和双打共用这一套：能力等级 ±6、异常状态（睡眠 / 麻痹 / 灼伤 / 中毒 / 剧毒 / 混乱 / 寄生种子）、回复、守住 / 挺住、天气、反射壁 / 光墙 ---------- */
const STG_N={atk:'攻击',def:'防御',spa:'特攻',spd:'特防',spe:'速度',acc:'命中',eva:'闪避'};
const STA_N={slp:'睡眠',par:'麻痹',brn:'灼伤',psn:'中毒',tox:'剧毒',frz:'冰冻'};
const stgMul=(o,k)=>{ const s=(o&&o.stg&&o.stg[k])||0; return (k==='acc'||k==='eva')?(s>=0?(3+s)/3:3/(3-s)):(s>=0?(2+s)/2:2/(2-s)); };
const effSpd=o=>{ const w=(B||D||{}).wx, a=abOf(o), x=(a===34&&(w==='sun'||w==='hsun'))||(a===33&&(w==='rain'||w==='hrain'))||(a===146&&w==='sand')||(a===202&&w==='hail')?2:1; return xSpdF(o,Math.max(1,Math.floor(stat(o,7)*stgMul(o,'spe')*x*(o.sta==='par'?.5:1)))); };   /* 叶绿素、悠游自如、拨沙、拨雪：天气里速度 ×2 */
const monTypes=o=>o.tera?[o.tera]:o.tyO?[...o.tyO,...(o.tyAdd?[o.tyAdd]:[])]:[SP[o.id][2],SP[o.id][8],o.tyAdd].filter(Boolean);
const isMineMon=o=>B?o===B.me:(D?D.party.some(p=>p.me===o):false);
function scrMult(d,sp){ const f=B||D; if(!f||!f.scr) return 1; return f.scr[isMineMon(d)?'me':'foe'][sp?'spec':'phys']>0?.5:1; }
const isPrio=sh=>!!(sh&&MVS[sh.id]&&(MVS[sh.id].k==='prot'||MVS[sh.id].k==='endure'));
/* 先制度（Kris 2026-10-29，资料来自 PokeAPI）：守住类 +4，电光一闪、飞水手里剑 +1，神速 +2……，报复、巴投这类是负的 */
const PRIO={"98": 1, "183": 1, "233": -1, "245": 2, "252": 3, "264": -3, "279": -4, "364": 2, "389": 1, "410": 1, "418": 1, "419": -4, "420": 1, "425": 1, "453": 1, "509": -6, "525": -6, "594": 1, "660": 2, "690": -3, "704": -3, "709": 1, "857": 1, "909": 1, "918": 3};
const prioOf=sh=>!sh?0:isPrio(sh)?4:(PRIO[sh.id]||0);
const stTags=o=>{ if(!o) return ''; let h=''; if(o.sta) h+=`<span class="tag stt st-${o.sta}" title="${STA_N[o.sta]}">${STA_N[o.sta]}</span>`; if(o.cnf>0) h+='<span class="tag r4">混乱</span>'; if(o.inf) h+='<span class="tag r4">着迷</span>'; if(o.sub>0) h+='<span class="tag r3">替身</span>'; if(o.taunt>0) h+='<span class="tag r4">挑衅</span>'; if(o.enc>0) h+='<span class="tag r4">再来一次</span>'; if(o.perish>0) h+=`<span class="tag r4">灭亡 ${o.perish}</span>`; if(o.yawn>0) h+='<span class="tag r4">犯困</span>'; if(o.curse) h+='<span class="tag r4">诅咒</span>'; if(o.nm) h+='<span class="tag r4">噩梦</span>'; if(o.trap>2||o.ingr) h+='<span class="tag">不能逃走</span>'; if(o.aring) h+='<span class="tag r3">水流环</span>'; if(o.ingr) h+='<span class="tag r3">扎根</span>'; if(o.stock>0) h+=`<span class="tag">蓄力 ${o.stock}</span>`; if(o.mr>0) h+='<span class="tag">飘浮</span>'; if(o.hblk>0) h+='<span class="tag r4">回复封锁</span>'; if(o._oid) h+='<span class="tag r3">变身</span>'; if(o.seed) h+='<span class="tag r4">寄生种子</span>'; if(o.bind>0) h+='<span class="tag r4">被困住</span>'; if(o.noTy) h+=`<span class="tag">失去${o.noTy}属性</span>`; if(o.rech) h+='<span class="tag r3">要休息</span>'; if(o.prot) h+='<span class="tag r3">守住中</span>';
  for(const k of Object.keys(o.stg||{})){ const v=o.stg[k]-((o.__stH&&o.__stH[k])||0); if(v) h+=`<span class="tag stg ${v>0?'up':'dn'}" title="${STG_N[k]} ${v>0?'+':''}${v}">${STG_N[k]}<i>${v>0?'▲':'▼'}${Math.abs(v)}</i></span>`; } return h; };
const hold2=o=>D.party.find(p=>p.me===o)||D.foes.find(f=>f===o);
const SC1={ log:s=>B.log.push(s), mine:o=>o===B.me, hp:o=>o===B.me?B.mh:B.fh, mx:o=>o===B.me?B.mx:B.fx, set:(o,v)=>{ if(o===B.me) B.mh=v; else B.fh=v; }, fld:()=>B, beat:(o,d)=>beat(o!==B.me,d) };
const SC2={ log:s=>D.log.push(s), mine:o=>D.party.some(p=>p.me===o), hp:o=>{ const h=hold2(o); return D.party.includes(h)?h.mh:h.fh; }, mx:o=>{ const h=hold2(o); return D.party.includes(h)?h.mx:h.fx; },
  set:(o,v)=>{ const h=hold2(o); v=Math.max(1,v); if(D.party.includes(h)) h.mh=v; else h.fh=v; }, fld:()=>D, beat:()=>{} };
const stgApply=(o,k,n)=>{ o.stg=o.stg||{}; const cur=o.stg[k]||0, nv=Math.max(-6,Math.min(6,cur+n)); o.stg[k]=nv; return nv-cur; };
function stgText(C,o,sm){ const nm=(C.mine(o)?'':'对方的 ')+SP[o.id][0]; return Object.keys(sm).map(k=>{ const n=sm[k], d=stgApply(o,k,n); if(!d) return `${nm} 的${STG_N[k]}已经无法再${n>0?'提升':'降低'}了`; const a=Math.abs(d); return `${nm} 的${STG_N[k]}${a>=3?'极大幅':a===2?'大幅':''}${n>0?'提升':'下降'}了`; }).join('，'); }
function ailImmune(T,a){ if(T&&isDgId(T.id)&&/^(slp|par|brn|psn|tox|frz|seed)$/.test(a)) return true;   /* 数码宝贝不会陷入异常状态，也不会被种寄生种子（Kris 2026-11-29） */
  const t=monTypes(T), ab=abOf(T); if((a==='psn'||a==='tox')&&ab===17||a==='par'&&ab===7||a==='brn'&&(ab===41||ab===199)||a==='slp'&&(ab===15||ab===72)||a==='frz'&&ab===40) return true; return a==='frz'?t.includes('冰'):a==='par'?t.includes('电'):a==='brn'?t.includes('火'):(a==='psn'||a==='tox')?(t.includes('毒')||t.includes('钢')):a==='seed'?t.includes('草'):false; }
function ailApply(C,T,a){ const nm=(C.mine(T)?'':'对方的 ')+SP[T.id][0];
  if(a==='cnf'){ if(isDgId(T.id)) return `对 ${nm} 没有效果`; if(T.cnf>0) return `${nm} 已经混乱了`; if(abOf(T)===20) return `${nm} 的我行我素，不会混乱`; T.cnf=2+Math.floor(Math.random()*4); return `${nm} 混乱了`; }
  if(a==='seed'){ if(T.seed) return `${nm} 已经被种下了寄生种子`; if(ailImmune(T,a)) return `对 ${nm} 没有效果`; T.seed=1; return `${nm} 被种下了寄生种子`; }
  if(T.sta) return `但是 ${nm} 已经${STA_N[T.sta]}了`; if(ailImmune(T,a)) return `对 ${nm} 没有效果`;
  T.sta=a; if(a==='slp') T.slpT=1+Math.floor(Math.random()*3); if(a==='tox') T.toxN=0;
  return `${nm} ${{slp:'睡着了',par:'麻痹了，可能动不了',brn:'灼伤了',psn:'中毒了',tox:'中了剧毒',frz:'被冻住了'}[a]}`; }
function useStatus(C,A,T,sh,mine){
  const e=MVS[sh.id], nm=o=>(C.mine(o)?'':'对方的 ')+SP[o.id][0], f=C.fld(), head=`${nm(A)} 使用了 ${sh.name}`; if(C===SC1) B.curMv=sh.id;
  const fin=(t,o,d)=>{ C.log(head+(t?'，'+t:'')); if(C===SC1) B.actWho=C.mine(A)?'me':'foe'; C.beat(o||A,d||0); };   /* 这一拍是谁出的招（回复、加能力时被改变 HP 的和出招的是同一只，伤害的方向要分开记） */
  const foeTg=e.k==='ail'||e.k==='swag'||(e.k==='stat'&&e.w===1);
  if(foeTg){ if(T.prot) return fin(`但是 ${nm(T)} 守住了`);
    if(sh.acc<=100&&Math.random()*100>=sh.acc*stgMul(A,'acc')/stgMul(T,'eva')) return fin('但是没有命中'); }
  switch(e.k){
    case 'prot': if(A.protLast&&Math.random()>=1/3){ A.protLast=0; return fin('但是失败了'); } A.prot=1; return fin('摆出了防守的架势');
    case 'endure': if(A.protLast&&Math.random()>=1/3){ A.protLast=0; return fin('但是失败了'); } A.endure=1; A.prot=A.prot||0; return fin('咬紧牙关，准备撑住');
    case 'heal': { const mx=C.mx(A), cur=C.hp(A); if(cur>=mx) return fin('但是 HP 已经满了'); const n=Math.min(mx-cur,Math.max(1,Math.floor(mx*e.p))); C.set(A,cur+n); return fin(`回复了 ${n} HP`,A,-n); }
    case 'rest': { const mx=C.mx(A), cur=C.hp(A); if(A.sta==='slp'||(cur>=mx&&!A.sta)) return fin('但是失败了'); const n=mx-cur; C.set(A,mx); A.sta='slp'; A.slpT=2; return fin('睡着了，HP 全部回复',A,-n); }
    case 'cost': { const mx=C.mx(A), c=Math.max(1,Math.floor(mx*e.p)); if(C.hp(A)<=c) return fin('但是 HP 不够'); C.set(A,C.hp(A)-c); const t=stgText(C,A,e.s); return fin(`削减了 HP，${t}`,A,c); }
    case 'stat': if(e.w&&abNoDrop(C,T,e.s)) return fin(abNoDrop(C,T,e.s)); return fin(stgText(C,e.w?T:A,e.s));
    case 'swag': return fin(stgText(C,T,e.s)+'，'+ailApply(C,T,'cnf'));
    case 'ail': return fin(ailApply(C,T,e.a));
    case 'wx': { const w=e.w; if(f.wx===w) return fin('但是什么也没发生'); if(f.wx==='hrain'||f.wx==='hsun') return fin('但是失败了'); f.wx=w; f.wxT=5; return fin(WXN[w][2]+'（持续 5 回合）'); }
    case 'scr': { const sd=C.mine(A)?'me':'foe'; f.scr=f.scr||{me:{},foe:{}}; const sc=f.scr[sd], ts=e.t==='both'?['phys','spec']:[e.t]; if(ts.every(t=>sc[t]>0)) return fin('但是失败了'); ts.forEach(t=>sc[t]=5); return fin(`${sd==='me'?'我方':'对方'}周围张开了${e.t==='phys'?'反射壁（物理伤害减半）':e.t==='spec'?'光墙（特殊伤害减半）':'极光幕（伤害减半）'}，持续 5 回合`); }
    case 'haze': A.stg={}; T.stg={}; return fin('所有的能力变化都消失了');
  } }

/* ---------- 攻击招式的追加效果 / 负效果（Kris 2026-10-29）：资料来自 PokeAPI 的 move_meta（第九世代的手动补）。
   a 异常状态（ac 几率；bind = 被困住每回合扣 1/8）、fl 畏缩几率、dr 吸取（正）/ 反作用（负）百分比、s 能力变化（sc 几率，su=1 是自己）、
   x：rech 下回合要休息、faint 自己倒下、half 自己扣一半 HP、noFire/noElec 失去火 / 电属性（本系加成没了）、rampage 用完自己混乱 ---------- */
const SEC={"7":{"a":"brn","ac":10},"8":{"a":"frz","ac":10},"9":{"a":"par","ac":10},"20":{"a":"bind","ac":100},"23":{"fl":30},"29":{"fl":30},"34":{"a":"par","ac":30},"35":{"a":"bind","ac":100},"36":{"dr":-25},"37":{"x":"rampage"},"38":{"dr":-33},"40":{"a":"psn","ac":30},"41":{"a":"psn","ac":20},"44":{"fl":30},"51":{"s":{"spd":-1},"sc":10},"52":{"a":"brn","ac":10},"53":{"a":"brn","ac":10},"58":{"a":"frz","ac":10},"59":{"a":"frz","ac":10},"60":{"a":"cnf","ac":10},"61":{"s":{"spe":-1},"sc":10},"62":{"s":{"atk":-1},"sc":10},"63":{"x":"rech"},"66":{"dr":-25},"71":{"dr":50},"72":{"dr":50},"80":{"x":"rampage"},"83":{"a":"bind","ac":100},"84":{"a":"par","ac":10},"85":{"a":"par","ac":10},"87":{"a":"par","ac":30},"93":{"a":"cnf","ac":10},"94":{"s":{"spd":-1},"sc":10},"120":{"x":"faint"},"122":{"a":"par","ac":30},"123":{"a":"psn","ac":40},"124":{"a":"psn","ac":30},"126":{"a":"brn","ac":10},"127":{"fl":20},"128":{"a":"bind","ac":100},"138":{"dr":50},"141":{"dr":50},"143":{"fl":30},"146":{"a":"cnf","ac":20},"153":{"x":"faint"},"157":{"fl":30},"158":{"fl":10},"172":{"a":"brn","ac":10},"173":{"fl":30},"181":{"a":"frz","ac":10},"188":{"a":"psn","ac":30},"189":{"s":{"acc":-1},"sc":100},"190":{"s":{"acc":-1},"sc":50},"192":{"a":"par","ac":100},"196":{"s":{"spe":-1},"sc":100},"200":{"x":"rampage"},"202":{"dr":50},"209":{"a":"par","ac":30},"211":{"s":{"def":1},"sc":10,"su":1},"221":{"a":"brn","ac":50},"223":{"a":"cnf","ac":100},"225":{"a":"par","ac":30},"229":{"s":{"spe":1},"sc":100,"su":1},"231":{"s":{"def":-1},"sc":30},"232":{"s":{"atk":1},"sc":10,"su":1},"239":{"fl":20},"242":{"s":{"def":-1},"sc":20},"246":{"s":{"atk":1,"def":1,"spa":1,"spd":1,"spe":1},"sc":10,"su":1},"247":{"s":{"spd":-1},"sc":20},"249":{"s":{"def":-1},"sc":50},"250":{"a":"bind","ac":100},"252":{"fl":100},"257":{"a":"brn","ac":10},"276":{"s":{"atk":-1,"def":-1},"sc":100,"su":1},"295":{"s":{"spd":-1},"sc":50},"296":{"s":{"spa":-1},"sc":50},"299":{"a":"brn","ac":10},"305":{"a":"psn","ac":50},"306":{"s":{"def":-1},"sc":50},"307":{"x":"rech"},"308":{"x":"rech"},"309":{"s":{"atk":1},"sc":20,"su":1},"310":{"fl":30},"315":{"s":{"spa":-2},"sc":100,"su":1},"317":{"s":{"spe":-1},"sc":100},"318":{"s":{"atk":1,"def":1,"spa":1,"spd":1,"spe":1},"sc":10,"su":1},"326":{"fl":10},"328":{"a":"bind","ac":100},"330":{"s":{"acc":-1},"sc":30},"338":{"x":"rech"},"340":{"a":"par","ac":30},"341":{"s":{"spe":-1},"sc":100},"342":{"a":"psn","ac":10},"352":{"a":"cnf","ac":20},"354":{"s":{"spa":-2},"sc":100,"su":1},"359":{"s":{"spe":-1},"sc":100,"su":1},"370":{"s":{"def":-1,"spd":-1},"sc":100,"su":1},"394":{"a":"brn","ac":10,"dr":-33},"395":{"a":"par","ac":30},"398":{"a":"psn","ac":30},"399":{"fl":20},"403":{"fl":30},"405":{"s":{"spd":-1},"sc":10},"407":{"fl":20},"409":{"dr":50},"411":{"s":{"spd":-1},"sc":10},"412":{"s":{"spd":-1},"sc":10},"413":{"dr":-33},"414":{"s":{"spd":-1},"sc":10},"416":{"x":"rech"},"422":{"a":"par","ac":10,"fl":10},"423":{"a":"frz","ac":10,"fl":10},"424":{"a":"brn","ac":10,"fl":10},"428":{"fl":20},"430":{"s":{"spd":-1},"sc":10},"435":{"a":"par","ac":30},"436":{"a":"brn","ac":30},"437":{"s":{"spa":-2},"sc":100,"su":1},"439":{"x":"rech"},"440":{"a":"psn","ac":10},"441":{"a":"psn","ac":30},"442":{"fl":30},"448":{"a":"cnf","ac":100},"451":{"s":{"spa":1},"sc":70,"su":1},"452":{"dr":-33},"457":{"dr":-50},"459":{"x":"rech"},"463":{"a":"bind","ac":100},"465":{"s":{"spd":-2},"sc":40},"466":{"s":{"atk":1,"def":1,"spa":1,"spd":1,"spe":1},"sc":10,"su":1},"482":{"a":"psn","ac":10},"488":{"s":{"spe":1},"sc":100,"su":1},"490":{"s":{"spe":-1},"sc":100},"491":{"s":{"spd":-2},"sc":100},"503":{"a":"brn","ac":30},"517":{"a":"brn","ac":100},"522":{"s":{"spa":-1},"sc":100},"523":{"s":{"spe":-1},"sc":100},"527":{"s":{"spe":-1},"sc":100},"528":{"dr":-25},"532":{"dr":50},"534":{"s":{"def":-1},"sc":50},"536":{"s":{"acc":-1},"sc":50},"539":{"s":{"acc":-1},"sc":40},"542":{"a":"cnf","ac":30},"543":{"dr":-25},"545":{"a":"brn","ac":30},"547":{"a":"slp","ac":10},"549":{"s":{"spe":-1},"sc":100},"550":{"a":"par","ac":20},"551":{"a":"brn","ac":20},"552":{"s":{"spa":1},"sc":50,"su":1},"555":{"s":{"spa":-1},"sc":100},"556":{"fl":30},"557":{"s":{"def":-1,"spd":-1,"spe":-1},"sc":100,"su":1},"570":{"dr":50},"573":{"a":"frz","ac":10},"577":{"dr":75},"583":{"s":{"atk":-1},"sc":10},"585":{"s":{"spa":-1},"sc":30},"591":{"s":{"def":2},"sc":50,"su":1},"592":{"a":"brn","ac":30},"595":{"s":{"spa":-1},"sc":100},"609":{"a":"par","ac":100},"611":{"a":"bind","ac":100},"612":{"s":{"atk":1},"sc":100,"su":1},"613":{"dr":75},"620":{"s":{"def":-1,"spd":-1},"sc":100,"su":1},"665":{"s":{"spe":-1},"sc":100,"su":1},"679":{"s":{"atk":-1},"sc":100},"680":{"s":{"def":-1},"sc":100},"682":{"x":"noFire"},"688":{"s":{"atk":-1},"sc":100},"691":{"s":{"def":-1},"sc":100,"su":1},"705":{"s":{"spa":-2},"sc":100,"su":1},"710":{"s":{"def":-1},"sc":20},"711":{"x":"rech"},"716":{"fl":30},"720":{"x":"half"},"742":{"fl":30},"778":{"s":{"spe":-1},"sc":100},"780":{"a":"brn","ac":10},"783":{"s":{"spe":1},"sc":100,"su":1},"784":{"s":{"atk":-1},"sc":100},"787":{"s":{"spd":-1},"sc":100},"788":{"s":{"def":-1},"sc":100},"789":{"s":{"spa":-1},"sc":100},"794":{"x":"rech"},"796":{"x":"half"},"806":{"s":{"spa":-1},"sc":100},"815":{"a":"brn","ac":30},"819":{"a":"bind","ac":100},"434":{"s":{"spa":-2},"sc":100,"su":1},"807":{"a":"brn","ac":100},"795":{"x":"rech"},"827":{"a":"rand3","ac":50},"828":{"s":{"def":1},"sc":100,"su":1},"831":{"s":{"atk":-1},"sc":30},"832":{"s":{"spa":1},"sc":100,"su":1},"833":{"x":"rampage"},"834":{"dr":-33},"838":{"s":{"def":-1,"spd":-1},"sc":100,"su":1},"839":{"a":"psn","ac":50},"846":{"s":{"spe":-1},"sc":30},"847":{"a":"par","ac":20},"848":{"a":"brn","ac":20},"853":{"a":"cnf","ac":30},"855":{"s":{"spd":-2},"sc":100},"859":{"s":{"spe":-2},"sc":100,"su":1},"866":{"a":"psn","ac":100},"871":{"s":{"spa":1},"sc":100,"su":1},"872":{"s":{"spe":1},"sc":100,"su":1},"874":{"s":{"spa":-1},"sc":100,"su":1},"885":{"s":{"spe":1},"sc":100,"su":1},"886":{"s":{"atk":-1},"sc":100},"890":{"s":{"def":-1,"spd":-1},"sc":100,"su":1},"891":{"dr":50},"892":{"x":"noElec"},"902":{"dr":50,"a":"brn","ac":20},"905":{"s":{"spa":1},"sc":100,"su":1},"919":{"a":"tox","ac":50},"884":{"s":{"spe":-1},"sc":100}};
function applySec(C,att,def,sh,d,alive){ const e0=SEC[sh.id]; if(!e0) return; const L=[], nm=o=>(C.mine(o)?'':'对方的 ')+SP[o.id][0], aa=abOf(att), da=abOf(def);
  let e=e0; if(aa===125&&sheerOn(e0)) e={dr:e0.dr,x:e0.x,s:e0.su&&Object.values(e0.s||{}).every(v=>v<0)?e0.s:null,su:e0.su,sc:e0.sc}; if(da===19) e={...e,a:null,fl:0,s:e.su?e.s:null};   /* 强行：去掉追加效果；鳞粉：对手的追加效果对它无效 */
  if(aa===69||aa===98) e={...e,dr:e.dr<0?0:e.dr};   /* 坚硬脑袋、魔法防守：没有反作用 */
  if(d>0&&alive){
    if(e.a&&Math.random()*100<e.ac){ if(e.a==='bind'){ if(!def.bind){ def.bind=4+Math.floor(Math.random()*2); def.bindN=sh.name; L.push(`${nm(def)} 被${sh.name}困住了！`); } }
      else { const a=e.a==='rand3'?['psn','par','slp'][Math.floor(Math.random()*3)]:e.a, r=ailApply(C,def,a); if(!/已经|没有效果/.test(r)) L.push(r); } }
    if(e.fl&&da!==39&&Math.random()*100<e.fl) def.fl=1;   /* 精神力：不会畏缩 */
    if(e.s&&!e.su&&Math.random()*100<e.sc) L.push(abNoDrop(C,def,e.s)||stgText(C,def,e.s)); }
  if(e.s&&e.su&&d>0&&Math.random()*100<e.sc) L.push(stgText(C,att,e.s));
  if(e.dr&&d>0){ const n=Math.max(1,Math.floor(d*Math.abs(e.dr)/100)), hp=C.hp(att);
    if(e.dr>0){ const g=Math.min(n,C.mx(att)-hp); if(g>0){ C.set(att,hp+g); L.push(`${nm(att)} 吸取了对手的体力（+${g}）`); C.beat(att,-g); } }
    else { C.set(att,Math.max(0,hp-n)); L.push(`${nm(att)} 受到了反作用力的伤害（-${Math.min(hp,n)}）`); C.beat(att,Math.min(hp,n)); } }
  if(e.x==='rech'&&d>0) att.rech=1;
  if(e.x==='cureBrn'&&d>0&&alive&&def.sta==='brn'){ def.sta=''; L.push(`${nm(def)} 的灼伤治愈了！`); }   /* 泡影的咏叹调 */
  if(e.x==='faint'){ const hp=C.hp(att); C.set(att,0); L.push(`${nm(att)} 用尽了全力`); C.beat(att,hp); }
  if(e.x==='half'){ const hp=C.hp(att), n=Math.min(hp,Math.ceil(C.mx(att)/2)); C.set(att,Math.max(0,hp-n)); L.push(`${nm(att)} 自己也受到了伤害（-${n}）`); C.beat(att,n); }
  if(e.x==='noFire'&&d>0&&!att.noTy){ att.noTy='火'; L.push(`${nm(att)} 的火焰燃尽了，失去了火属性`); }
  if(e.x==='noElec'&&d>0&&!att.noTy){ att.noTy='电'; L.push(`${nm(att)} 的电力用光了，失去了电属性`); }
  if(e.x==='rampage'&&d>0&&!(att.cnf>0)&&!isDgId(att.id)){ att.cnf=2+Math.floor(Math.random()*3); L.push(`${nm(att)} 闹累了，陷入了混乱`); }
  L.filter(Boolean).forEach(x=>C.log(x)); }
function canAct(C,o){ const n=(C.mine(o)?'':'对方的 ')+SP[o.id][0];
  if(o.rech){ o.rech=0; C.log(`${n} 需要休息，没能行动`); C.beat(o,0); return false; }
  if(o.fl){ o.fl=0; C.log(`${n} 畏缩了，没能行动`); C.beat(o,0); return false; }
  if(o.sta==='frz'){ if(Math.random()<.2){ o.sta=''; C.log(`${n} 的冰融化了！`); } else { C.log(`${n} 被冻住了，没能行动`); C.beat(o,0); return false; } }
  if(o.sta==='slp'){ if(o.slpT>0){ o.slpT--; C.log(`${n} 正在睡觉`); C.beat(o,0); return false; } o.sta=''; C.log(`${n} 醒来了！`); }
  if(o.cnf>0){ o.cnf--; if(o.cnf===0) C.log(`${n} 恢复了清醒`); else { C.log(`${n} 混乱了`); if(Math.random()<.33){ const x=Math.max(1,Math.floor((2*o.lv/5+2)*40/50+2)); C.set(o,Math.max(0,C.hp(o)-x)); C.log(`${n} 攻击了自己（-${x}）`); C.beat(o,x); return false; } } }
  if(o.sta==='par'&&Math.random()<.25){ C.log(`${n} 麻痹了，没能行动`); C.beat(o,0); return false; }
  return true; }
function abTurnEnd(C,o,b,n){ const a=abOf(o), w=b.wx, mx=C.mx(o), hp=C.hp(o); if(hp<=0) return;
  if(a===3){ const t=stgText(C,o,{spe:1}); if(!/无法/.test(t)) b.log.push('加速：'+t); }   /* 加速 */
  const h=(a===44&&(w==='rain'||w==='hrain'))||(a===115&&w==='hail')?Math.floor(mx/16):(a===87&&(w==='rain'||w==='hrain'))?Math.floor(mx/8):0;   /* 雨盘、冰冻之躯、干燥皮肤 */
  if(h>0&&hp<mx){ const g=Math.min(mx-hp,Math.max(1,h)); C.set(o,hp+g); b.log.push(`${n} 的${abName(a)}，回复了 ${g} HP`); }
  if(a===87&&(w==='sun'||w==='hsun')&&a!==98){ const x=Math.max(1,Math.floor(mx/8)); C.set(o,Math.max(0,hp-x)); b.log.push(`${n} 的干燥皮肤，被阳光晒伤了（-${x}）`); } }
function statEnd1(){ const b=B; if(b.over) return;
  [[b.me,true],[b.foe,false]].forEach(([o,mine])=>{ const C=SC1, hp=C.hp(o); if(hp<=0) return; const mx=C.mx(o), n=(mine?'':'对方的 ')+SP[o.id][0]; let x=0,t='';
    if(o.sta==='brn'){ x=Math.max(1,Math.floor(mx/16)); t='灼伤'; } else if(o.sta==='psn'){ x=Math.max(1,Math.floor(mx/8)); t='中毒'; } else if(o.sta==='tox'){ o.toxN=Math.min(15,(o.toxN||0)+1); x=Math.max(1,Math.floor(mx*o.toxN/16)); t='剧毒'; }
    const ab=abOf(o); if(ab===98) x=0; if(ab===90&&(o.sta==='psn'||o.sta==='tox')){ x=0; const g=Math.min(mx-C.hp(o),Math.max(1,Math.floor(mx/8))); if(g>0&&!(o.hblk>0)){ C.set(o,C.hp(o)+g); b.log.push(`${n} 的特性：毒疗！回复了 ${g} HP`); C.beat(o,-g); } }   /* 毒疗（Kris 2026-12-05） */ abTurnEnd(C,o,b,n);
    if(x){ C.set(o,Math.max(0,C.hp(o)-x)); b.log.push(`${n} 受到${t}的伤害（-${x}）`); C.beat(o,x); }
    if(o.seed&&C.hp(o)>0){ const y=Math.max(1,Math.floor(mx/8)), oth=mine?b.foe:b.me; C.set(o,Math.max(0,C.hp(o)-y)); b.log.push(`${n} 的体力被寄生种子吸走了（-${y}）`); C.beat(o,y); if(C.hp(oth)>0){ C.set(oth,Math.min(C.mx(oth),C.hp(oth)+y)); C.beat(oth,-y); } }
    if(o.bind>0&&C.hp(o)>0&&abOf(o)!==98){ o.bind--; const y=Math.max(1,Math.floor(mx/(o.__bbd?6:8)));   /* 绑紧带 1/6 */ C.set(o,Math.max(0,C.hp(o)-y)); b.log.push(`${n} 受到${o.bindN||'束缚'}的伤害（-${y}）`); C.beat(o,y); if(!o.bind) b.log.push(`${n} 摆脱了${o.bindN||'束缚'}`); }
    o.fl=0; o.protLast=o.prot||0; o.prot=0; o.endure=0; });
  if(b.scr) for(const sd of ['me','foe']) for(const t of ['phys','spec']) if(b.scr[sd][t]>0){ b.scr[sd][t]--; if(b.scr[sd][t]===0) b.log.push(`${sd==='me'?'我方':'对方'}的${t==='phys'?'反射壁':'光墙'}消失了`); } }
function statEnd2(){ const d=D;
  [...dAlive('m').map(([pi])=>d.party[pi]),...dAlive('f').map(([fi])=>d.foes[fi])].forEach(h=>{ const isP=d.party.includes(h), o=isP?h.me:h, C=SC2, mx=C.mx(o), n=(isP?'':'对方的 ')+SP[o.id][0]; let x=0,t='';   /* 双打里异常状态的伤害最多把 HP 扣到 1，不会因此倒下 */
    if(o.sta==='brn'){ x=Math.max(1,Math.floor(mx/16)); t='灼伤'; } else if(o.sta==='psn'){ x=Math.max(1,Math.floor(mx/8)); t='中毒'; } else if(o.sta==='tox'){ o.toxN=Math.min(15,(o.toxN||0)+1); x=Math.max(1,Math.floor(mx*o.toxN/16)); t='剧毒'; }
    if(abOf(o)===98) x=0; if(abOf(o)===90&&(o.sta==='psn'||o.sta==='tox')){ x=0; const g=Math.min(mx-C.hp(o),Math.max(1,Math.floor(mx/8))); if(g>0&&!(o.hblk>0)){ C.set(o,C.hp(o)+g); d.log.push(`${n} 的特性：毒疗！回复了 ${g} HP`); C.beat(o,-g); } }   /* 毒疗 */ abTurnEnd(C,o,d,n);
    if(x){ C.set(o,C.hp(o)-x); d.log.push(`${n} 受到${t}的伤害（-${x}）`); }
    if(o.bind>0){ o.bind--; const y=Math.max(1,Math.floor(mx/(o.__bbd?6:8))); C.set(o,C.hp(o)-y); d.log.push(`${n} 受到${o.bindN||'束缚'}的伤害（-${y}）`); if(!o.bind) d.log.push(`${n} 摆脱了${o.bindN||'束缚'}`); }
    o.fl=0; o.protLast=o.prot||0; o.prot=0; o.endure=0; });
  if(d.scr) for(const sd of ['me','foe']) for(const t of ['phys','spec']) if(d.scr[sd][t]>0){ d.scr[sd][t]--; if(d.scr[sd][t]===0) d.log.push(`${sd==='me'?'我方':'对方'}的${t==='phys'?'反射壁':'光墙'}消失了`); } }
/* 对方挑招：有变化招式时，按局面（HP 低、没有异常状态、能力没提升……）加权，最多约一半回合用变化招式；其余照旧挑预计伤害最大的攻击招式 */
function foeStatusPick(f,st){ const b=B, hr=b.fh/b.fx, me=b.me; let W=0; const c=[];
  st.forEach(s=>{ const e=MVS[s.id]; if(!e) return; let w=0;
    if(e.k==='heal') w=hr<.5?3:0; else if(e.k==='rest') w=(hr<.4&&f.sta!=='slp')?2:0;
    else if(e.k==='prot') w=(!f.protLast&&hr<.6)?.7:.1; else if(e.k==='endure') w=hr<.3?.4:0;
    else if(e.k==='cost'){ w=(hr>.7&&Object.keys(e.s).some(k=>((f.stg||{})[k]||0)<2))?.4:0; }
    else if(e.k==='stat'&&!e.w){ w=(hr>.4&&Object.keys(e.s).some(k=>((f.stg||{})[k]||0)<3))?.7:0; }
    else if(e.k==='stat'){ w=Object.keys(e.s).some(k=>((me.stg||{})[k]||0)>-2)?.5:0; }
    else if(e.k==='swag') w=.3;
    else if(e.k==='ail'){ const a=e.a, has=a==='cnf'?me.cnf>0:a==='seed'?!!me.seed:!!me.sta; w=(has||ailImmune(me,a))?0:.9; }
    else if(e.k==='wx') w=b.wx===e.w?0:.35;
    else if(e.k==='scr'){ const sc=(b.scr&&b.scr.foe)||{}; w=(e.t==='both'?(sc.phys>0&&sc.spec>0):sc[e.t]>0)?0:.45; }
    else if(e.k==='haze') w=Object.values(me.stg||{}).reduce((a,x)=>a+Math.max(0,x),0)>=2?1:0;
    if(w>0){ c.push([s,w]); W+=w; } });
  if(!c.length||Math.random()>=Math.min(.55,W*.22)) return null;
  let r=Math.random()*W; for(const [s,w] of c){ r-=w; if(r<=0) return s; } return c[c.length-1][0]; }
function foeChoose(){ const b=B, f=b.foe, cs=b.fmv.map(plain), dm=cs.filter(c=>c.pow>0), st=cs.filter(c=>!c.pow&&MVS[c.id]);
  const sp=st.length?foeStatusPick(f,st):null; if(sp) return sp;
  const pool=dm.length?dm:cs; let base=pool[Math.floor(Math.random()*pool.length)];
  if(b.cfg&&/^(世界 Boss|道馆重赛|四天王重赛|传奇训练家重赛|传说宝可梦挑战)/.test(b.cfg.tag||'')) return bossPick(b,f,pool,cs);   /* 重赛的馆员 / 馆主 / 四天王 / 冠军也用灵活出招（Kris 2026-11-25） */
  if(Math.random()<.75){ let best=-1; pool.forEach(c=>{ let e=0; try{ e=dmg(f,b.me,c).d*Math.min(100,c.acc||100)/100; }catch(x){} if(e>best){ best=e; base=c; } }); }
  return base; }
/* 世界 Boss 出招灵活一点（Kris 2026-11-20）：原来七成五都挑伤害最高的那招，整场几乎只用一招。
   现在按伤害给权重（打得动的招都有机会），刚用过的招降低机会、不会连用三次，能一招打倒对方时多半会用；变化招式照原来的判断（有用才用） */
function bossPick(b,f,pool,cs){ const H=b.__fH=b.__fH||[], me=b.me, ev=pool.map(c=>{ let e=0; try{ e=dmg(f,me,c).d*Math.min(100,c.acc||100)/100; }catch(x){} return e; }), best=Math.max(1,...ev);
  const ko=pool.filter((c,i)=>ev[i]>=b.mh&&H[H.length-1]!==c.id); let pick=null;
  if(ko.length&&Math.random()<.7) pick=ko[Math.floor(Math.random()*ko.length)];
  if(!pick){ const w=pool.map((c,i)=>{ let x=Math.pow(Math.max(.05,ev[i]/best),1.6); if(ev[i]<=0&&c.pow>0) x=.02; if(H[H.length-1]===c.id) x*=.35; if(H.length>=2&&H[H.length-1]===c.id&&H[H.length-2]===c.id) x=0; return x; }); let W=w.reduce((a,x)=>a+x,0);
    if(W<=0){ pick=pool[Math.floor(Math.random()*pool.length)]; } else { let r=Math.random()*W; pick=pool[pool.length-1]; for(let i=0;i<pool.length;i++){ r-=w[i]; if(r<=0){ pick=pool[i]; break; } } } }
  H.push(pick.id); if(H.length>4) H.shift(); return pick; }

/* ---------- 技能特效（Kris 2026-10-28）：先做一个招式对比看看效果 —— 大字爆。出招时在对手身上播放，按招式编号对应；没有特效的招式照旧只有抖一下 ---------- */
const FXTY={}, FXCHG={}, MV2={};   /* FXTY：招式特效的背景染色改用别的属性；FXCHG：蓄力的颜色（数码宝贝按招式配色） */
const FXDUR={126:{hit:1660,total:2450},56:{hit:900,total:1750},437:{hit:980,total:1800},63:{hit:520,total:1500},223:{hit:340,total:1300},403:{hit:500,total:1300},188:{hit:460,total:1500},89:{hit:230,total:1500},157:{hit:340,total:1700},405:{hit:640,total:1500},247:{hit:480,total:1500},232:{hit:300,total:1100},85:{hit:380,total:1200},94:{hit:820,total:1400},58:{hit:420,total:1600},406:{hit:860,total:1700},242:{hit:320,total:1100},585:{hit:640,total:1500},200:{hit:250,total:1300},225:{hit:420,total:1200},239:{hit:450,total:1300},337:{hit:300,total:1100},407:{hit:460,total:1300},434:{hit:420,total:1700},459:{hit:720,total:1600},460:{hit:300,total:1250},525:{hit:360,total:1200},530:{hit:230,total:1000},687:{hit:340,total:1400},691:{hit:540,total:1500},692:{hit:480,total:1400},744:{hit:480,total:1500},751:{hit:290,total:1000},784:{hit:330,total:1100},795:{hit:430,total:1500},799:{hit:300,total:1200},820:{hit:540,total:1500},856:{hit:420,total:1300},862:{hit:330,total:1000},907:{hit:400,total:1300}};   /* hit：对手被打中、闪一下的时间；total：这一拍要放多久（毫秒） */
const fxOn=()=>!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
(function(){ const st=document.createElement('style'); st.textContent=`.fx-wrap{position:absolute;pointer-events:none;z-index:6}.fx-wrap svg{width:100%;height:100%;overflow:visible}.fx-ball{position:absolute;pointer-events:none;z-index:6;border-radius:50%;background:radial-gradient(circle,#fff6b0 0 25%,#ffb02e 55%,#e5471b 85%,#0000);box-shadow:0 0 18px 8px #ff7a2a99}.fx-ember{position:absolute;pointer-events:none;z-index:6;border-radius:50%;background:radial-gradient(circle,#fff0a0,#ff8a2e 60%,#0000)}.garena.fx-shake{animation:fxshake .32s linear}@keyframes fxshake{0%,100%{transform:translate(0,0)}20%{transform:translate(-5px,3px)}40%{transform:translate(5px,-3px)}60%{transform:translate(-3px,-2px)}80%{transform:translate(3px,2px)}}.garena.fx-shake{animation-timing-function:steps(1,end)}`; document.head.appendChild(st); })();

});
