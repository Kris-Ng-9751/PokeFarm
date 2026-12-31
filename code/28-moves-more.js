/* 我的宝可梦牧场 · 补全的招式、特殊规则、范围招式
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('28-moves-more#1',function(){
function infApply(C,T,src,why){ const nm=o=>(C.mine(o)?'':'对方的 ')+SP[o.id][0], gt=infG(T), gs=infG(src);
  if(!T||!src||isDgId(T.id)||T.inf||C.hp(T)<=0||gt==='N'||gs==='N'||gt===gs||abOf(T)===12) return false;
  T.inf=src; C.log(`${why?why+'！':''}${nm(T)} 着迷了`);
  if(T.held==='hd_rstring'&&!src.inf&&C.hp(src)>0&&abOf(src)!==12){ src.inf=T; C.log(`${nm(T)} 的红线：${nm(src)} 也着迷了！`); }
  return true; }
{ const _ca=canAct; canAct=function(C,o){ const r=_ca.apply(this,arguments); if(!r||!o.inf) return r; if(!infActive(o.inf)){ o.inf=0; return r; }
    const n=(C.mine(o)?'':'对方的 ')+SP[o.id][0]; if(Math.random()<.5){ C.log(`${n} 着迷了，没能使出招式`); C.beat(o,0); return false; } C.log(`${n} 着迷了`); return r; }; }
{ const _ah2=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah2.apply(this,arguments); try{ if(!sh||!r||!(r.d>0)) return; const phys=!SPECIAL.has(sh.id);
    if(abOf(def)===56&&abContact(sh,!phys)&&C.hp(att)>0&&Math.random()<.3) infApply(C,att,def,`${(C.mine(def)?'':'对方的 ')+SP[def.id][0]} 的特性：迷人之躯`); }catch(e){} }; }

/* 变身特效不能打断（Kris 2026-11-04）：变身特效播放中，对战画面里的按钮点了不起作用，等特效播完再说（不然画面重画，特效会被直接跳过） */
document.getElementById('battle').addEventListener('click',e=>{ if(typeof GFXEND!=='undefined'&&performance.now()<GFXEND&&e.target.closest('button,[data-m],[data-d]')){ e.stopPropagation(); e.preventDefault(); } },true);

/* 对战画面重画时，宝可梦的图沿用上一次的那个（Kris 2026-11-04：原始盖欧卡 / 固拉多点任何按钮还是会闪）。
   原因：每次重画都会新建一个 <img>，要重新载入、裁边、设大小，有的浏览器中间会先显示一帧小图。现在同一位置、同一张图就直接把旧的 <img> 放回去 */
const SPKEEP=new Map();
/* 只有「同一场对战、同一只」才沿用（Kris 2026-12-31）：以前连续遇到同一种宝可梦时，会拿上一场已经被捉到 / 逃走、藏起来的那张图来用，变成有血条没有图 */
const spWho=(st,key)=>{ if(!st) return ''; if(!st.__spk) Object.defineProperty(st,'__spk',{value:spWho.n=(spWho.n||0)+1,enumerable:false}); const m=/^d([mf])(\d)$/.exec(key.split('.').find(c=>/^d[mf]\d$/.test(c))||''); return st.__spk+':'+(key==='bfoe'?st.fcur:key==='bme'?st.cur:m?((m[1]==='f'?st.fo:st.my)||[])[+m[2]]:''); };
function spKeep(){ document.querySelectorAll('#battle img.gs').forEach(im=>{ const gsp=im.closest('.gsp'), key=im.id||(gsp?[...gsp.classList].filter(c=>/^(d[mf]\d|foe|me|al\d*)$/.test(c)).join('.'):''); if(!key) return;
  const src=im.getAttribute('src'), who=spWho(typeof D!=='undefined'&&D&&D.my?D:B,key), old=SPKEEP.get(key);
  if(old&&old!==im&&old.__who===who&&old.dataset.ksrc===src&&old.complete&&old.naturalWidth){ old.className=im.className; ['data-k','data-th','alt'].forEach(a=>{ if(im.hasAttribute(a)) old.setAttribute(a,im.getAttribute(a)); else old.removeAttribute(a); }); if(im.id) old.id=im.id; im.replaceWith(old); return; }
  im.dataset.ksrc=src; im.__who=who; SPKEEP.set(key,im); }); }   /* ksrc：spKeep 自己用的。以前跟变身特效共用 osrc，每次都被盖掉，弱丁鱼聚成鱼群等变身特效放完图没换（Kris 2026-11-29） */
{ const _ss7=sizeSprites; sizeSprites=function(){ try{ spKeep(); }catch(e){} return _ss7.apply(this,arguments); }; }

/* 极巨化的背景（Kris 2026-11-04，照原作）：场上有宝可梦极巨化时，天空染成红 / 洋红色，红色的极巨能量云慢慢翻滚，地面泛红光；极巨化结束就恢复 */
const DYNBG={st:null,on:false};
function dynBg(){ const host=document.querySelector('#battle .garena'); if(!host) return; const dbl=host.classList.contains('dbl'); let on=false, st=null;
  if(dbl&&typeof D!=='undefined'&&D){ st=D; on=dAlive('m').some(([pi])=>D.party[pi].dyn>0)||dAlive('f').some(([fi])=>D.foes[fi].dyn>0); }
  else if(B){ st=B; on=dynV(B)||fdynV(B); }
  const fresh=on&&!(DYNBG.st===st&&DYNBG.on); DYNBG.st=st; DYNBG.on=on;
  let el=host.querySelector(':scope>.dynsky:not(.fadeout)'); if(!on){ if(el){ el.classList.add('fadeout'); setTimeout(()=>el.remove(),800); } return; }   /* 红烟慢慢散掉，不是一下子不见 */
  if(!el){ el=document.createElement('div'); el.className='dynsky'; el.innerHTML='<i></i><b></b>'; host.insertBefore(el,host.firstChild); }
  if(fresh) el.classList.add('fadein'); }
{ const _ss8=sizeSprites; sizeSprites=function(){ const r=_ss8.apply(this,arguments); try{ dynBg(); }catch(e){} return r; }; }

/* ---------- 打草结 / 踢倒（Kris 2026-11-04）：对手越重，威力越大。体重用原作数据（基本形态），
   <10kg 20、<25kg 40、<50kg 60、<100kg 80、<200kg 100、200kg 以上 120；对极巨化的宝可梦没有效果。
   能学的宝可梦按原作数据：TM（打草结 TM352、踢倒 TM353，草系道馆的奖励 TM 就是打草结），部分宝可梦升级也会学 ---------- */
const WKG=[0,69,130,1000,85,190,905,90,225,855,29,99,320,32,100,295,18,300,395,35,185,20,380,69,650,60,300,120,295,70,200,600,90,195,620,75,400,99,199,55,120,75,550,54,86,186,54,295,300,125,8,333,42,320,196,766,280,320,190,1550,124,200,540,195,565,480,195,705,1300,40,64,155,455,550,200,1050,3000,300,950,360,785,60,600,150,392,852,900,1200,300,300,40,1325,1,1,405,2100,324,756,65,600,104,666,25,1200,65,450,498,502,655,10,95,1150,1200,346,350,800,80,250,150,390,345,800,545,560,406,300,445,550,884,100,2350,2200,40,65,290,245,250,365,75,350,115,405,590,4600,554,526,600,33,165,2100,1220,40,64,158,1005,79,190,795,95,250,888,60,325,212,408,108,356,85,335,750,120,225,20,30,10,15,32,20,150,78,133,615,58,85,285,380,339,5,10,30,115,18,85,380,85,750,265,270,21,795,10,50,285,415,72,1258,140,648,4000,78,487,39,1180,205,540,280,88,1258,350,550,65,558,50,120,285,160,2200,505,108,350,1520,335,1200,325,712,580,210,480,60,235,214,755,468,1780,1980,1870,720,1520,2020,2160,1990,50,50,216,522,25,195,520,76,280,819,136,370,175,325,36,100,284,115,316,26,325,550,40,280,596,23,198,95,280,66,202,484,17,36,45,392,240,465,1305,55,120,12,163,405,840,864,2538,20,970,110,326,110,115,600,1200,3600,112,315,152,402,42,42,177,177,20,103,800,208,888,1300,3980,240,2200,804,306,715,50,150,153,820,513,774,12,206,403,525,1680,1540,19,236,115,328,215,1080,238,604,125,682,74,1620,8,220,23,125,150,306,1000,10,470,140,168,2565,395,876,1506,525,270,226,234,87,421,1105,1026,952,2025,5500,2300,1750,2050,400,600,3520,9500,2065,11,608,102,970,3100,62,220,550,52,230,845,20,155,249,200,315,22,255,95,305,420,12,145,315,1025,570,1495,34,65,233,55,385,39,295,335,33,93,63,299,203,12,150,55,333,44,273,39,438,6,192,380,605,1870,150,130,244,19,1080,205,560,950,1050,202,540,495,3000,120,615,230,444,270,70,240,650,505,1355,340,1800,1400,2828,1286,1386,680,380,515,255,259,425,2910,340,520,3400,1066,266,3,3,3,3,6830,3360,4300,4200,7500,856,31,14,505,21,3200,40,81,160,630,99,555,1500,59,245,946,116,270,41,147,610,101,375,105,305,110,280,135,290,233,605,21,150,290,298,795,180,1020,2600,21,105,85,404,310,125,400,870,45,170,620,555,510,25,73,205,53,585,2005,6,66,66,163,180,152,334,963,375,929,280,145,2000,118,300,140,15,765,165,810,95,320,310,1073,125,811,58,75,58,180,440,10,80,201,55,242,57,410,575,195,925,50,59,330,10,105,330,1350,316,6,143,188,1100,210,510,810,3,220,805,90,345,31,130,343,180,360,1055,85,2600,1480,77,253,110,200,355,1390,920,3300,102,700,946,105,410,90,395,580,330,173,500,1600,288,460,2500,2600,2000,630,610,3300,3450,680,3250,485,65,825,90,290,900,94,145,390,70,109,400,50,424,17,160,245,25,84,170,135,815,1,9,100,310,910,80,1360,280,35,85,20,45,530,5,155,35,50,35,470,310,960,73,815,83,353,60,210,260,2700,252,2250,235,215,22,57,28,175,1505,30,70,710,50,125,995,5050,80,850,2150,2030,3050,88,90,1950,15,160,366,43,250,830,75,175,440,12,148,260,60,142,44,105,450,70,1800,34,2,5,92,250,3,80,145,1100,9200,40,820,15,185,15,115,48,222,68,1350,32,82,214,3,760,828,120,1080,700,2500,12,1205,1005,3,199,2120,33,7,190,1850,2100,297,470,782,205,186,455,212,1,9999,2300,1200,555,3336,250,1000,9999,1,8880,2300,805,222,18,1500,8200,130,445,80,8000,50,140,900,45,90,330,40,115,452,25,60,18,160,750,80,195,408,89,199,22,25,60,430,85,1155,135,340,120,780,3105,5,10,130,76,655,180,10,300,110,400,10,1200,40,390,2,4,34,48,51,55,125,610,460,280,4,1170,582,666,3,5,620,10,38,420,5200,890,280,30,1000,6500,1900,1500,2150,1750,400,20,110,500,1100,2100,9500,120,1050,700,1450,2000,8000,445,77,951,890,2900,1100,430,605,480,41,122,312,98,307,3265,61,215,619,102,1200,40,165,10,175,25,65,410,18,23,109,149,65,119,482,24,160,1050,2400,105,850,620,4,1130,36,386,160,610,7,272,6,60,330,580,790,30,150,10,35,15,900,89,591,1128,18,54,429,602,602,350,1200,630,3100,80,450,350,150,370,450,7000,900,2200,80,560,2230,1600,392,1200,3200,80,210,40,920,600,2400,110,3807,1110,360,3030,170,300,2100,50,300,742,1522,6997,49,3800,350,3030,2400,2800,1250,44,11,22,920,122,301,398,600,930,5900,4800,1625,1560,65,3], WKL={447:{"tm":[1,2,3,19,20,25,26,35,36,39,40,43,44,45,46,47,55,63,64,65,69,70,71,79,80,96,97,102,103,113,114,121,122,124,150,151,152,153,154,161,162,172,173,174,175,176,177,178,182,183,184,185,187,188,189,190,191,192,196,199,200,203,238,242,251,252,253,254,263,264,270,271,272,273,274,275,280,281,282,285,286,300,301,303,307,308,311,312,315,325,326,331,332,335,337,338,343,344,345,346,352,357,358,375,376,380,381,385,386,387,388,389,390,391,392,393,394,395,399,400,406,407,413,417,420,421,424,427,428,429,433,436,437,438,439,440,455,459,460,465,468,470,475,480,481,482,488,489,490,492,493,494,495,496,497,498,499,500,501,502,503,504,505,509,510,511,512,513,514,515,516,531,532,533,534,537,538,539,540,541,542,546,547,548,549,551,552,553,554,555,556,559,560,563,570,571,572,573,574,575,576,579,585,586,590,591,598,604,612,613,614,619,620,622,623,624,625,640,641,642,645,648,650,651,652,653,654,655,656,657,658,659,660,669,670,671,672,673,674,675,676,688,689,694,695,701,702,708,709,710,711,716,718,720,722,723,724,742,743,753,754,755,756,761,762,763,764,766,777,780,781,785,786,787,788,793,796,797,801,802,807,810,811,812,828,829,830,841,842,862,866,867,893,898,903,905,906,907,908,917,918,923,924,925,928,929,930,946,947,948,949,951,952,964,981,983,985,986,1001,1006,1010,1011,1015,1017,1019],"lv":{"511":34,"671":1,"764":24,"893":36}},67:{"tm":[27,28,54,55,56,57,60,61,62,66,67,68,77,78,84,85,96,97,103,104,105,106,107,115,125,126,141,149,150,151,157,158,159,160,180,181,185,186,190,203,209,210,214,215,216,217,236,237,239,240,248,252,253,254,255,256,257,258,259,260,274,275,286,288,289,294,295,296,297,302,306,307,308,326,327,331,332,335,348,352,386,390,391,392,418,419,424,427,428,438,447,448,453,454,460,461,466,467,475,499,500,504,505,511,512,513,514,515,516,522,523,531,532,533,534,537,538,539,542,552,553,559,560,565,571,611,612,613,614,619,620,622,623,624,625,631,647,648,650,651,652,654,655,657,658,660,674,675,689,695,701,724,727,749,750,760,763,766,775,782,783,784,795,802,807,810,811,812,813,814,815,859,860,861,862,874,880,881,882,891,892,893,901,903,907,908,912,913,914,918,920,922,923,924,925,945,956,973,979,980,981,983,988,992,995,1000,1006,1007,1009,1014,1017],"lv":{"56":8,"57":8,"66":1,"67":1,"68":1,"106":8,"125":40,"126":40,"185":36,"239":36,"240":36,"438":36,"453":16,"454":16,"466":40,"467":40,"505":1,"532":4,"533":1,"534":1,"559":1,"560":1,"795":20,"920":1,"973":18,"979":8,"1014":1}}};
MV[447]=['打草结','草',60,100,20]; MV[67]=['踢倒','格斗',60,100,20]; TMS[352]=447; TMS[353]=67;
const wkKg=o=>{ const b=typeof dynBase==='function'?dynBase(o.id):o.id; return (WKG[b]||WKG[o.id]||100)/10; };
const wkPow=o=>{ const kg=wkKg(o); return kg<10?20:kg<25?40:kg<50?60:kg<100?80:kg<200?100:120; };
for(const id of [447,67]){ const L=WKL[id]; for(const n in L.lv){ const a=LS[n]; if(a&&!a.some(x=>x[1]===id)){ a.push([L.lv[n],id]); a.sort((x,y)=>x[0]-y[0]); } } }
{ const WKS={447:new Set(WKL[447].tm),67:new Set(WKL[67].tm)}; window.WKS_={}; for(const id in WKS) window.WKS_[id]=m=>{ const b=typeof dynBase==='function'?dynBase(m.id):m.id; return WKS[id].has(b)||WKS[id].has(m.id); }; }
{ const _d=dmg; dmg=function(a,d,sh){ if(sh&&(sh.id===447||sh.id===67)&&!sh._wk&&d){
    const isDyn=o=>{ try{ return (B&&o===B.me&&B.dyn>0)||o.dyn>0; }catch(e){ return false; } };
    if(isDyn(d)) return {d:0,m:0};
    sh={...sh,pow:wkPow(d),_wk:1}; } return _d.call(this,a,d,sh); }; }

/* ---------- 自选 · 宝可梦（Kris 2026-11-04）：常驻「抽宝可梦」每次触发保底（超稀有 30 抽 / 传说 300 抽）送自选券，5 次一轮：
   第 1、2、4 次：普通券；第 3 次：稀有券 + 普通券；第 5 次：超稀有券 + 普通券（然后重新数）。券存在 S.pickT（普通）/ S.pickT2（稀有）/ S.pickT3（超稀有），保底次数 S.pkN
   普通券：「普通」稀有度的第一形态（有进化的 Lv5，没有进化的 Lv10，和抽到的一样）；稀有 / 超稀有券：那个稀有度的任何宝可梦（不含神兽 / 幻兽），等级和抽到的一样随机 ---------- */
const PKT={1:{k:'pickT',n:'普通券',c:'#7fb069'},2:{k:'pickT2',n:'稀有券',c:'#4a90d9'},3:{k:'pickT3',n:'超稀有券',c:'#9b59d0'}};
const PK_L={1:POOL[1].filter(id=>rootOf(id)===id&&SP[id][10]<2).sort((a,b)=>a-b),2:POOL[2].filter(id=>SP[id][10]<2).sort((a,b)=>a-b),3:POOL[3].filter(id=>SP[id][10]<2).sort((a,b)=>a-b)};
const PK_LIST=PK_L[1];
const pkHas=r=>(S[PKT[r].k]||0)>0;
function pkTrig(){ S.pkN=((S.pkN||0)%5)+1; const got=[1]; if(S.pkN===3) got.unshift(2); if(S.pkN===5) got.unshift(3);
  got.forEach(r=>{ S[PKT[r].k]=(S[PKT[r].k]||0)+1; (window.__pkGot=window.__pkGot||[]).push(PKT[r].n); }); }
/* 自选卡片（Kris 2026-12-18）：上面写还差几抽到下一张，中间是本轮 5 次的奖励路线（已领 / 下一张 / 未到），下面是券库存，券旁边直接是选择按钮 */
function gPkCard(o){ const n=o.n||0, full=n>=5, nxt=full?0:n+1, c=o.c||0;
  const R=[[1,'普通券'],[2,'普通券'],[3,'稀有券 + 普通券'],[4,'普通券'],[5,'超稀有券 + 普通券']];
  return `<div class="card evc tf pkc2" style="--c1:${o.c1};--c2:${o.c2}"><div class="pkh"><h2>${o.title}</h2><span class="pkleft">距离下一张还差 <b>${300-c}</b> 抽</span></div>
  <div class="muted">${o.src}<b>每累计 300 抽</b>送自选券，5 次一轮。</div>
  <div class="pkprog"><div class="gprh"><span>累计抽奖进度</span><b>${c} / 300</b></div><div class="bar"><i style="width:${c/3}%"></i></div></div>
  <div class="pkrt"><div class="pkrth">本轮奖励路线${full?' · <b>本轮 5 次都领完了</b>，下一张从新一轮第 1 次开始':''}</div><ol>${R.map(([i,t])=>{ const st=i<=n?'done':i===nxt?'now':''; return `<li class="${st}"><b>第 ${i} 次</b><span>${t}</span><small>${st==='done'?'已领 ✓':st==='now'?'下一张':'未到'}</small></li>`; }).join('')}</ol></div>
  <div class="pkinv"><div class="pkrth">自选券库存</div><div class="pkis">${[1,2,3].map(r=>{ const v=S[o.T[r].k]||0; return `<div class="pki ${v?'':'no'}" style="--c:${PKT[r].c}"><span class="pkt">${o.T[r].n}</span><b>×${v}</b><button class="btn ${v?'':'alt'}" ${o.attr}="${r}" ${v?'':'disabled'}>${v?o.lab:'暂无可用券'}</button></div>`; }).join('')}</div></div></div>`; }
function pkCard(){ return `<div class="gcards">${gPkCard({title:'自选 · 宝可梦',src:'「常驻 · 宝可梦」',n:S.pkN,c:S.pkc,T:PKT,attr:'data-pkpick',lab:'选择宝可梦',c1:'#e8b84a',c2:'#9b59d0'})}${ipkCard()}</div>`; }
let pkSel=0, pkQ='', pkT='', pkO='', pkR=1;
const pkLv=(id,r)=>r===1?(EVO[id]&&EVO[id].length?5:10):null;
function pkBody(){ const own=new Set(S.mons.map(m=>rootOf(m.id))), ownId=new Set(S.mons.map(m=>m.id)), has=id=>pkR===1?own.has(id):ownId.has(id), q=pkQ.trim(), L=PK_L[pkR].filter(id=>(!q||SP[id][0].includes(q)||String(id)===q)&&(!pkT||SP[id][2]===pkT||SP[id][8]===pkT)&&(!pkO||(pkO==='1')===has(id)));   /* 拥有 / 未拥有：普通券按整条进化链算，稀有 / 超稀有券按这一只算 */
  return `<div class="row" style="gap:6px;margin-bottom:8px"><input id="pkq" placeholder="搜名字或编号" value="${pkQ.replace(/"/g,'')}" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit;flex:1;min-width:120px"><select id="pkt" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit"><option value="">全部属性</option>${Object.keys(TYC).filter(t=>t!=='???').map(t=>`<option ${pkT===t?'selected':''}>${t}</option>`).join('')}</select><select id="pko" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit"><option value="">拥有 / 未拥有</option><option value="1" ${pkO==='1'?'selected':''}>已拥有</option><option value="0" ${pkO==='0'?'selected':''}>未拥有</option></select><span class="muted">${L.length} 只</span></div>
  <div class="pkgrid">${L.map(id=>`<button class="pkc ${pkSel===id?'on':''}" data-pk="${id}" title="${SP[id][0]}"><img src="${SPR[id]}" alt="" loading="lazy"><span>${SP[id][0]}</span>${has(id)?'':'<i>未拥有</i>'}</button>`).join('')||'<div class="muted">没有符合的宝可梦</div>'}</div>
  <div class="muted" style="margin-top:8px">${pkSel?`已选：<b>${SP[pkSel][0]}</b>（${typeStr(pkSel)}系，${pkR===1?'Lv'+pkLv(pkSel,1):'等级和抽到的一样随机'}）`:'点一只宝可梦选择'}</div>`; }
function pkOpen(r){ r=+r||1; if(!pkHas(r)) return toast('没有'+PKT[r].n); if(pkR!==r){ pkR=r; pkQ=''; } pkSel=0; pkShow(); }
function pkShow(keepFocus){ showRes({title:`自选${RARN[pkR]}宝可梦`,sub:`${PKT[pkR].n} ×${S[PKT[pkR].k]||0} · 用 1 张选一只${pkR===1?'「普通」稀有度的第一形态宝可梦（有进化的 Lv5，没有进化的 Lv10）':`「${RARN[pkR]}」稀有度的宝可梦（不含传说宝可梦）`}`,body:pkBody(),actions:[[pkSel?`就选 ${SP[pkSel][0]}`:'先选一只',pkGive,'',!pkSel]]});
  if(keepFocus){ const i=$('#pkq'); if(i){ i.focus(); i.setSelectionRange(i.value.length,i.value.length); } } }
function pkGive(){ const r=pkR, k=PKT[r].k; if(!pkSel||!(S[k]>0)) return; if(monCnt()>=monCap()) return toast(capMsg()); const id=pkSel; S[k]--; const sh=rollShiny(), lv=pkLv(id,r)||rollLv(id,'pull'), g=gRoll(id); S.mons.push({uid:S.nuid++,id,lv,exp:0,shiny:sh,g}); pkSel=0; save(); render();
  showRes({title:'自选成功',sub:`剩余：${[1,2,3].map(x=>`${PKT[x].n} ×${S[PKT[x].k]||0}`).join(' · ')}`,body:`<div class="pulls fixed"><div class="pull dc rv tf r${r}" style="--i:0;${tyFrame(id)}"><img src="${spf(id,sh)}" alt=""><div class="nm"><b>${SP[id][0]}</b>${gSym(g)}</div><div class="muted">Lv${lv}</div>${sh?'<div><span class="tag r4">异色</span></div>':''}</div></div>`,actions:S[k]>0?[['再选一只',()=>pkOpen(r)]]:[]}); }
document.addEventListener('click',e=>{ const pb=e.target.closest('[data-pkpick]'); if(pb) return pkOpen(pb.dataset.pkpick); const c=e.target.closest('#gpop [data-pk]'); if(c){ pkSel=+c.dataset.pk; const sc=$('#gpop .pkgrid')?.scrollTop||0; pkShow(); const g=$('#gpop .pkgrid'); if(g) g.scrollTop=sc; } });
document.addEventListener('input',e=>{ if(e.isComposing) return; if(e.target.id==='pkq'){ pkQ=e.target.value; pkShow(true); } });
document.addEventListener('change',e=>{ if(e.target.id==='pkt'){ pkT=e.target.value; pkShow(); } if(e.target.id==='pko'){ pkO=e.target.value; pkShow(); } });


/* ---------- 自选 · 道具（Kris 2026-11-04）：和自选宝可梦同一套规则。抽道具每次触发保底（超稀有 30 抽 / 传说 300 抽）送自选道具券，5 次一轮：
   第 1、2、4 次普通券；第 3 次稀有券 + 普通券；第 5 次超稀有券 + 普通券。券存在 S.ipkT1 / S.ipkT2 / S.ipkT3，保底次数 S.ipkN。
   能选的就是抽道具那一档会出的道具（数量也一样）：普通 = 树果、开放了的战斗道具、精灵球 / 超级球；稀有 = 进化道具、经验糖果 S / M、高级球；超稀有 = Z 纯晶、火焰宝珠 / 剧毒宝珠 / 红线 / 生命宝珠、经验糖果 L ---------- */
const IPKT={1:{k:'ipkT1',n:'普通券'},2:{k:'ipkT2',n:'稀有券'},3:{k:'ipkT3',n:'超稀有券'}};
function ipkList(r){ const u=a=>[...new Set(a)].filter(k=>ITEMS[k]);
  if(r===1) return u([...Object.keys(BERRY).filter(biOK),...BI.filter(b=>biOK(b[0])).map(b=>b[0]),'ball','b_great']).map(k=>[k,k==='ball'||k==='b_great'?3:2]);
  if(r===2) return u([...EVOITEMS,'link','m_xp1','m_xp2','b_ultra']).map(k=>[k,k==='b_ultra'?2:1]);
  return u([...Object.keys(ZC),...Object.keys(HOLDI),'m_xp3']).map(k=>[k,1]); }
const ipkHas=r=>(S[IPKT[r].k]||0)>0;
function ipkTrig(){ S.ipkN=((S.ipkN||0)%5)+1; const got=[1]; if(S.ipkN===3) got.unshift(2); if(S.ipkN===5) got.unshift(3);
  got.forEach(r=>{ S[IPKT[r].k]=(S[IPKT[r].k]||0)+1; (window.__ipkGot=window.__ipkGot||[]).push(IPKT[r].n); }); }
function ipkCard(){ return gPkCard({title:'自选 · 道具',src:'「常驻 · 道具」',n:S.ipkN,c:S.ipkc,T:IPKT,attr:'data-ipkpick',lab:'选择道具',c1:'#5aa0d8',c2:'#e8b84a'}); }
let ipkSel='', ipkQ='', ipkO='', ipkR=1;
function ipkBody(){ const q=ipkQ.trim(), has=k=>(S.items[k]||0)>0, L=ipkList(ipkR).filter(([k])=>(!q||ITEMS[k][0].includes(q))&&(!ipkO||(ipkO==='1')===has(k))), cur=ipkList(ipkR).find(x=>x[0]===ipkSel);
  return `<div class="row" style="gap:6px;margin-bottom:8px"><input id="ipkq" placeholder="搜道具名字" value="${ipkQ.replace(/"/g,'')}" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit;flex:1;min-width:120px"><select id="ipko" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit"><option value="">拥有 / 未拥有</option><option value="1" ${ipkO==='1'?'selected':''}>已拥有</option><option value="0" ${ipkO==='0'?'selected':''}>未拥有</option></select><span class="muted">${L.length} 种</span></div>
  <div class="pkgrid">${L.map(([k,n])=>`<button class="pkc ${ipkSel===k?'on':''}" data-ipk="${k}" title="${ITEMS[k][1].replace(/"/g,'')}">${iImg(k,40)}<span>${ITEMS[k][0]}${n>1?' ×'+n:''}</span>${has(k)?'':'<i>未拥有</i>'}</button>`).join('')||'<div class="muted">没有符合的道具</div>'}</div>
  <div class="muted" style="margin-top:8px">${cur?`已选：<b>${ITEMS[cur[0]][0]} ×${cur[1]}</b>　${ITEMS[cur[0]][1]}`:'点一个道具选择'}</div>`; }
function ipkOpen(r){ r=+r||1; if(!ipkHas(r)) return toast('没有'+IPKT[r].n); if(ipkR!==r){ ipkR=r; ipkQ=''; } ipkSel=''; ipkShow(); }
function ipkShow(keepFocus){ const cur=ipkList(ipkR).find(x=>x[0]===ipkSel);
  showRes({title:`自选${RARN[ipkR]}道具`,sub:`${IPKT[ipkR].n} ×${S[IPKT[ipkR].k]||0} · 用 1 张选一个「${RARN[ipkR]}」档的道具`,body:ipkBody(),actions:[[cur?`就选 ${ITEMS[cur[0]][0]} ×${cur[1]}`:'先选一个',ipkGive,'',!cur]]});
  if(keepFocus){ const i=$('#ipkq'); if(i){ i.focus(); i.setSelectionRange(i.value.length,i.value.length); } } }
function ipkGive(){ const r=ipkR, kk=IPKT[r].k, cur=ipkList(r).find(x=>x[0]===ipkSel); if(!cur||!(S[kk]>0)) return; S[kk]--; const rw={items:{[cur[0]]:cur[1]}}; give(rw); ipkSel=''; save(); render();
  showRes({title:'自选成功',sub:`剩余：${[1,2,3].map(x=>`${IPKT[x].n} ×${S[IPKT[x].k]||0}`).join(' · ')}`,body:`<div class="pulls fixed"><div class="pull dc rv r${r}" style="--i:0">${iImg(cur[0],56)}<div class="nm"><b>${ITEMS[cur[0]][0]} ×${cur[1]}</b></div><div class="tg"><span class="tag r${r}">${RARN[r]}</span></div></div></div>`,actions:S[kk]>0?[['再选一个',()=>ipkOpen(r)]]:[]}); }
document.addEventListener('click',e=>{ const pb=e.target.closest('[data-ipkpick]'); if(pb) return ipkOpen(pb.dataset.ipkpick); const c=e.target.closest('#gpop [data-ipk]'); if(c){ ipkSel=c.dataset.ipk; const sc=$('#gpop .pkgrid')?.scrollTop||0; ipkShow(); const g=$('#gpop .pkgrid'); if(g) g.scrollTop=sc; } });
document.addEventListener('input',e=>{ if(e.isComposing) return; if(e.target.id==='ipkq'){ ipkQ=e.target.value; ipkShow(true); } });
document.addEventListener('change',e=>{ if(e.target.id==='ipko'){ ipkO=e.target.value; ipkShow(); } });

/* ---------- 补全招式（Kris 2026-11-04）：把原作第 1～9 代还缺的 218 个招式全部加上（不算 Z 招式、极巨招式）。
   资料来自 PokeAPI：名字、属性、威力、命中、PP、先制度、追加效果、谁能学（升级用最新世代；招式机 / 教学 / 遗传都算成 TM 能学，新招式编到 TM354 以后）。
   规则特殊的招式在这里实现：固定伤害、一击必杀、看体重 / 速度 / HP / 亲密度算威力、反击类、场地、空间、钉子（隐形岩等）、交换类、替身、挑衅、再来一次……
   有些只在双打里有意义的招式（帮助、看我嘛……），单打里用了会失败；部分招式做了简化，写在各自的注释里 ---------- */
for(const k in NMV.mv) MV[k]=NMV.mv[k];
NMV.special.forEach(i=>SPECIAL.add(+i)); Object.assign(PRIO,NMV.prio); Object.assign(SEC,NMV.sec); Object.assign(MHIT,NMV.mhit); NMV.hicrit.forEach(i=>HICRIT.add(+i));
NMV.nocontact.forEach(n=>NOCONTACT.add(n)); NMV.spcontact.forEach(n=>SPCONTACT.add(n));
const XSOUND=new Set(NMV.sound), XSPREAD=new Set(NMV.spread), XREFL=new Set(NMV.refl), XSNATCH=new Set(NMV.snatch);
for(const m in NMV.ls) for(const p in NMV.ls[m]){ const a=LS[p]; if(a&&!a.some(x=>x[1]===+m)){ a.push([NMV.ls[m][p],+m]); a.sort((x,y)=>x[0]-y[0]); } }
{ let n=Math.max(...Object.keys(TMS).map(Number))+1; window.WKS_=window.WKS_||{};
  Object.keys(NMV.tm).map(Number).sort((a,b)=>a-b).forEach(m=>{ if(!Object.values(TMS).includes(m)) TMS[n++]=m; const st=new Set(NMV.tm[m]); window.WKS_[m]=o=>{ const b=typeof dynBase==='function'?dynBase(o.id):o.id; return st.has(o.id)||st.has(b); }; }); }
for(const k in NMV.mvs) MVS[k]=NMV.mvs[k];
Object.keys(NMV.mv).forEach(k=>{ if(!NMV.mv[k][2]&&!MVS[k]) MVS[k]={k:'x'}; });
window.MVNOTE={12:'一击必杀',32:'一击必杀',90:'一击必杀',329:'一击必杀',49:'固定 20 伤害',82:'固定 40 伤害',69:'伤害 = 自己的等级',101:'伤害 = 自己的等级',149:'伤害 = 等级 × 0.5～1.5',162:'对手 HP 减半',717:'对手 HP 减半',283:'让对手 HP 和自己一样',515:'伤害 = 自己的 HP，自己倒下',68:'物理伤害 2 倍奉还',243:'特殊伤害 2 倍奉还',368:'受到的伤害 1.5 倍奉还',117:'这回合受到的伤害 2 倍奉还',216:'亲密度越高威力越大',218:'亲密度越低威力越大',732:'亲密度越高威力越大',741:'亲密度越高威力越大',175:'HP 越少威力越大',179:'HP 越少威力越大',360:'比对手越慢威力越大',486:'比对手越快威力越大',484:'比对手越重威力越大',535:'比对手越重威力越大',222:'威力随机 10～150',363:'威力 80',374:'威力 50',251:'队伍里能战斗的越多威力越大',255:'威力看蓄力次数',376:'PP 越少威力越大',378:'对手 HP 越多威力越大',462:'对手 HP 越多威力越大',912:'对手 HP 越多威力越大',386:'对手能力提升越多威力越大',217:'随机威力，也可能帮对手回复'};

/* ---------- 共用的小工具 ---------- */
const XF=()=>{ const b=B||D; if(!b) return null; return b.xf||(b.xf={ter:null,terT:0,tr:0,wr:0,mr:0,grav:0,mud:0,wsp:0,ion:-1,me:{},foe:{}}); };
const xSd=o=>isMineMon(o)?'me':'foe', xOpp=s=>s==='me'?'foe':'me';
let XT=0;   /* 回合编号：每回合结束 +1（这回合受到的伤害、守住类的判断用） */
const xC=()=>B?SC1:SC2, xNm=o=>(isMineMon(o)?'':'对方的 ')+SP[o.id][0], xLog=t=>{ const b=B||D; if(b&&t) b.log.push(t); };
const xGround=o=>{ const f=XF(); if(f&&f.grav>0) return true; return !hasTy(o,'飞行')&&abOf(o)!==26&&!(o.mr>0)&&!(o.tk>0); };
const xMoves=o=>{ if(B) return o===B.me?B.mvs:o===B.foe?B.fmv:[]; if(D){ const p=D.party.find(p=>p.me===o); return p?p.mvs:(o.fmv||[]); } return []; };
const xActive=()=>{ if(B) return [B.me,B.foe].filter(o=>o&&SC1.hp(o)>0); if(D) return [...dAlive('m').map(([pi])=>D.party[pi].me),...dAlive('f').map(([fi])=>D.foes[fi])]; return []; };
const xAlly=o=>xActive().find(x=>x!==o&&xSd(x)===xSd(o));
const xRawSpd=o=>Math.max(1,stat(o,7)*stgMul(o,'spe')*(o.sta==='par'?.5:1)*(o.spdS||1));
const xKg=o=>(typeof wkKg==='function'?wkKg(o):100)*(abOf(o)===134?2:abOf(o)===135?.5:1);   /* 重金属 ×2、轻金属 ×0.5 */
const xFr=o=>{ if(o.fr!==undefined) return Math.min(100,o.fr); if(B&&o===B.me&&B.mon) return Math.min(100,B.mon.fr||0); return 70; };
const xHeal=(C,o,n)=>{ const mx=C.mx(o), hp=C.hp(o), g=Math.min(mx-hp,Math.max(1,Math.floor(n))); if(g<=0) return 0; C.set(o,hp+g); C.beat(o,-g); return g; };
const xHurt=(C,o,n)=>{ const hp=C.hp(o), x=Math.min(hp,Math.max(1,Math.floor(n))); C.set(o,Math.max(0,hp-x)); C.beat(o,x); return x; };
const xCure=o=>{ const had=!!o.sta; o.sta=''; o.toxN=0; return had; };
function xSpdF(o,v){ const f=(B||D)&&(B||D).xf; let s=v*(o.spdS||1); if(f){ if(f[xSd(o)]&&f[xSd(o)].tw>0) s*=2; if(f.tr>0) s=100000-s; } return s; }

/* 叫出另一个招式（挥指、梦话、鹦鹉学舌、仿效、借助、自然之力、抢先一步、号令……） */
function xCall(C,A,T,id,mine,mult){ if(!MV[id]) return; const sh=plain(id); if(mult&&sh.pow) sh.pow=Math.floor(sh.pow*mult);
  if(sh.pow===0){ if(MVS[id]) useStatus(C,A,T,sh,mine); return; }
  if(C===SC1){ const dd=hitBy(A,T,sh,mine); if(T===B.foe) B.fh=Math.max(0,B.fh-dd); else B.mh=Math.max(0,B.mh-dd); }
  else { const dd=dHit(A,T,sh,mine,(mine?'':'对方的 ')+SP[A.id][0]); const h=hold2(T); if(h){ if(D.party.includes(h)) h.mh=Math.max(0,h.mh-dd); else h.fh=Math.max(0,h.fh-dd); } } }


/* 让一只宝可梦倒下（灭亡之歌、同命、临别礼物、治愈之愿、搏命）：单打直接把 HP 设成 0；双打照双打的规则换人 / 记下要补上的对手 */
function xKO(C,o){ const x=C.hp(o); if(x<=0) return; if(C===SC1){ C.set(o,0); C.beat(o,x); return; }
  const d=D, pi=d.party.findIndex(p=>p.me===o);
  if(pi>=0){ const p=d.party[pi], sl=d.my.indexOf(pi); p.mh=0; d.log.push(`${SP[o.id][0]} 倒下了。`); if(sl>=0){ dMyDown(sl); } return; }
  const fi=d.foes.indexOf(o); if(fi<0) return; const sl=d.fo.indexOf(fi); o.fh=0; d.log.push(`对方的 ${SP[o.id][0]} 倒下了！`); d.xp+=o.lv*9+10; if(sl>=0){ d.fo[sl]=-1; d.need=d.need||[]; if(d.nf+d.need.length<d.foes.length) d.need.push(sl); } }
function xDblCheck(){ const d=D; if(!d||d.over) return; if(!dAnyM()){ d.log.push('队伍全部倒下了……眼前一片漆黑！'); d.over='lose'; d.whiteout=1; if(d.onLose) d.onLose(); return; } if(!dAlive('f').length&&d.nf>=d.foes.length) dWin(); }

/* ---------- 威力会变的招式 / 固定伤害 ---------- */
function xPow(a,d,sh){ const id=sh.id, C=xC();
  switch(id){
    case 216: case 732: case 741: return Math.max(1,Math.round(102*xFr(a)/100));
    case 218: return Math.max(1,Math.round(102*(100-xFr(a))/100));
    case 175: case 179: { const r=hpR(a); return r<.0417?200:r<.1042?150:r<.2083?100:r<.3542?80:r<.6875?40:20; }
    case 360: return Math.min(150,Math.floor(25*xRawSpd(d)/xRawSpd(a))+1);
    case 486: { const r=xRawSpd(a)/xRawSpd(d); return r>=4?150:r>=3?120:r>=2?80:r>=1?60:40; }
    case 484: case 535: { const r=xKg(a)/Math.max(.1,xKg(d)); return r>=5?120:r>=4?100:r>=3?80:r>=2?60:40; }
    case 222: { const x=Math.random()*100, t=x<5?[4,10]:x<15?[5,30]:x<35?[6,50]:x<65?[7,70]:x<85?[8,90]:x<95?[9,110]:[10,150]; a._mag=t[0]; return t[1]; }
    case 251: { let n=1; if(B) n=isMineMon(a)?B.party.filter(p=>p.mh>0&&!(p.me&&p.me.sta)).length:B.foes.filter(f=>(f.fh===undefined||f.fh>0)).length; else if(D) n=isMineMon(a)?D.party.filter(p=>p.mh>0).length:D.foes.filter(f=>f.fh>0).length; return Math.min(6,Math.max(1,n))*15; }
    case 255: return 100*Math.max(1,a.stock||0);
    case 376: { let left=5; if(B&&a===B.me){ const k=B.mvs.indexOf(376); if(k>=0) left=B.pp[k]; } return left<=0?200:left===1?80:left===2?60:left===3?50:40; }
    case 378: case 462: return Math.max(1,Math.floor(120*hpR(d)));
    case 912: return Math.max(1,Math.floor(100*hpR(d)));
    case 386: return Math.min(200,60+20*Object.values(d.stg||{}).reduce((s,v)=>s+Math.max(0,v),0));
    case 217: { const x=Math.random(); if(x<.2){ a._present=1; return null; } return x<.6?40:x<.9?80:120; }
    case 301: { const n=a._last===301?Math.min(4,(a._roll||0)+1):0; a._roll=n; return 30*Math.pow(2,n); }
    case 265: return d.sta==='par'?140:70;
    case 781: case 782: return (d.dyn>0||(B&&d===B.me&&B.dyn>0))?200:100;
  } return null; }
/* 世界 Boss 不受「必死 / 秒杀 / 按比例扣血」类招式影响（Kris 2026-12-27）：灭亡之歌、一击必杀（地裂、绝对零度、断头钳、角钻）、同命、愤怒门牙、自然之怒、蛮干。
   单人、组队（世界 Boss · 组队 N 人）、4 人即时组队（双打引擎 D.raid）都算；数码宝贝的「世界 Boss（测试）」不算 */
const WB_IMM=new Set([12,32,90,329,162,717,283]);
function wbImm(o){ try{ if(!o) return false; if(typeof D!=='undefined'&&D&&D.raid&&D.foes&&D.foes.includes(o)) return true; const b=B, t=b&&b.cfg&&b.cfg.tag||''; return !!(b&&/^世界 Boss/.test(t)&&!/测试/.test(t)&&o===b.foe); }catch(e){ return false; } }
function xFixed(a,d,sh){ const id=sh.id, C=xC(), hp=o=>C.hp(o);
  if(WB_IMM.has(id)&&wbImm(d)) return {fail:1,wb:1};
  switch(id){
    case 12: case 32: case 90: case 329: if(a.lv<d.lv||abOf(d)===5) return {fail:1}; if(id===329&&hasTy(d,'冰')) return {fail:1,m:0}; return {d:hp(d),ohko:1};
    case 49: return {d:20}; case 82: return {d:40};
    case 69: case 101: return {d:a.lv};
    case 149: return {d:Math.max(1,Math.floor(a.lv*(.5+Math.random())))};
    case 162: case 717: return {d:Math.max(1,Math.floor(hp(d)/2))};
    case 283: { const x=hp(d)-hp(a); return x>0?{d:x}:{fail:1}; }
    case 515: return {d:hp(a),gamble:1};
    case 68: return a._took&&a._took.t===XT&&!a._took.sp&&a._took.d>0?{d:a._took.d*2}:{fail:1};
    case 243: return a._took&&a._took.t===XT&&a._took.sp&&a._took.d>0?{d:a._took.d*2}:{fail:1};
    case 368: return a._took&&a._took.t===XT&&a._took.d>0?{d:Math.floor(a._took.d*1.5)}:{fail:1};
    case 117: return a._took&&a._took.t>=XT-1&&a._took.d>0?{d:a._took.d*2}:{fail:1};   /* 忍耐：简化成把上回合到这回合受到的伤害 2 倍奉还 */
    case 255: if(!(a.stock>0)) return {fail:1}; break;
  } return null; }
{ const _dm=dmg; dmg=function(a,d,sh){ if(!sh||sh._x||!a||!d) return _dm.apply(this,arguments);
  const f=XF(), id=sh.id; let s2={...sh,_x:1};
  if(a.elec===XT) s2.type='电'; else if(f&&f.ion===XT&&s2.type==='一般') s2.type='电';
  const FX=xFixed(a,d,s2);
  if(FX){ if(FX.fail) return {d:0,m:FX.m===0?0:1,fail:1}; const m=typeMultM(s2.type,d); if(m===0&&!FX.gamble) return {d:0,m:0}; const r={d:Math.max(1,FX.d),m:1,ohko:FX.ohko,gamble:FX.gamble}; if(!window.__est){ d._took={d:r.d,sp:SPECIAL.has(id),t:XT}; a._last=id; } return r; }
  const P=xPow(a,d,s2); if(P!==null) s2.pow=P; else if(id===217&&a._present) return {d:0,m:1,present:1};
  /* 识破 / 气味侦测 / 奇迹之眼、重力：去掉对应属性的免疫 */
  let tmp=null; const drop=t=>{ const ts=monTypes(d).filter(x=>x!==t); if(ts.length&&!d.tera){ tmp={tyO:d.tyO,has:'tyO' in d}; d.tyO=ts; } };
  if(d.fore&&(s2.type==='一般'||s2.type==='格斗')&&hasTy(d,'幽灵')) drop('幽灵');
  else if(d.mire&&s2.type==='超能力'&&hasTy(d,'恶')) drop('恶');
  else if(f&&f.grav>0&&s2.type==='地面'&&hasTy(d,'飞行')) drop('飞行');
  if(s2.type==='地面'&&(d.mr>0||d.tk>0)&&!(f&&f.grav>0)){ return {d:0,m:0}; }
  const lc=f&&f[xSd(d)]&&f[xSd(d)].lc>0; if(lc){ s2._c=1; s2._hc=1; }
  let r, crit=false;
  try{ if(!lc&&!s2._c&&(a.lf===XT||(a.fe&&Math.random()<.5))){ r=_dm.call(this,a,d,{...s2,_c:1}); r={...r,d:Math.floor(r.d*1.5),crit:r.d>0}; crit=true; } else r=_dm.call(this,a,d,s2); }
  finally{ if(tmp){ if(tmp.has) d.tyO=tmp.tyO; else delete d.tyO; } }
  let k=1; const sp=SPECIAL.has(id);
  if(f){ const t=f.ter;
    if(t==='ele'&&s2.type==='电'&&xGround(a)) k*=1.3; if(t==='grass'&&s2.type==='草'&&xGround(a)) k*=1.3; if(t==='psy'&&s2.type==='超能力'&&xGround(a)) k*=1.3;
    if(t==='mist'&&s2.type==='龙'&&xGround(d)) k*=.5; if(t==='grass'&&[89,222,523].includes(id)&&xGround(d)) k*=.5;
    if(f.mud>0&&s2.type==='电') k*=1/3; if(f.wsp>0&&s2.type==='火') k*=1/3;
    if(f.wr>0){ const d6=stat(d,6), d9=stat(d,9); k*=sp?d9/d6:d6/d9; } }
  if(a.hh===XT) k*=1.5;
  if(a.pspl) k*=sp?a.pspl.s/stat(a,8):a.pspl.a/stat(a,5);
  if(d.gspl) k*=sp?stat(d,9)/d.gspl.s:stat(d,6)/d.gspl.d;
  if((a.ptr||a.psh)&&!sp) k*=stat(a,6)/stat(a,5); if(a.psh&&sp) k*=stat(a,9)/stat(a,8);
  if((d.ptr||d.psh)&&!sp) k*=stat(d,6)/stat(d,5); if(d.psh&&sp) k*=stat(d,9)/stat(d,8);
  if(d.tar&&s2.type==='火'&&r.m>0){ k*=2; r={...r,m:r.m*2}; }
  if(k!==1) r={...r,d:r.d>0?Math.max(1,Math.floor(r.d*k)):0};
  if(id===610){ const h=xC().hp(d); if(r.d>=h) r={...r,d:Math.max(0,h-1)}; }
  if(!window.__est){ d._took={d:r.d,sp,t:XT}; a._last=id; if(r.d>0) d._hits=(d._hits||0)+1; }
  return r; }; }
{ const _fc=foeChoose; foeChoose=function(){ window.__est=1; let r; try{ r=_fc.apply(this,arguments); } finally{ window.__est=0; }
    const f=B&&B.foe; if(!f) return r;
    if(f.enc>0&&f.encId&&B.fmv.includes(f.encId)) return plain(f.encId);
    const bad=c=>(f.taunt>0&&!c.pow)||(f.dis&&f.dis.id===c.id)||(f.torm&&f._last===c.id)||(B.me.imp&&!f.__seal&&B.mvs.includes(c.id));
    if(bad(r)){ const ok=B.fmv.map(plain).filter(c=>!bad(c)); if(ok.length) return ok[Math.floor(Math.random()*ok.length)]; return plain(165); }
    return r; }; }
{ const _sw=shown; shown=function(b,i){ const r=_sw.apply(this,arguments); const o=b&&b.me; if(o&&o.enc>0&&o.encId&&MV[o.encId]&&!(b.dyn>0)&&!b.zOn) return plain(o.encId); return r; }; }

/* ---------- 出招（单打 hitBy / 双打 dHit）：替身、守住类的附加效果、快速 / 广域防守、命中修正、同命、怨念、反作用…… ---------- */
function xHitWrap(orig,isD){ return function(att,def,sh,mine,nmArg){
  const C=isD?SC2:SC1, L=isD?D.log:B.log, nm=isD?nmArg:(mine?'':'对方的 ')+SP[att.id][0], f=XF(), sdD=xSd(def), sdS=f&&f[sdD], id=sh.id, beat0=()=>{ if(!isD) beat(mine,0); };
  window.__act=att;
  if(sdS&&sdS.qg===XT&&prioOf(sh)>0){ L.push(`${nm} 使用了 ${sh.name}，但是被快速防守挡住了`); beat0(); return 0; }
  if(sdS&&sdS.wg===XT&&XSPREAD.has(id)){ L.push(`${nm} 使用了 ${sh.name}，但是被广域防守挡住了`); beat0(); return 0; }
  if(sdS&&sdS.mb===XT){ L.push(`${nm} 使用了 ${sh.name}，但是被掀起的榻榻米挡住了`); beat0(); return 0; }
  if(f&&f.ter==='psy'&&prioOf(sh)>0&&xGround(def)&&xSd(att)!==sdD){ L.push(`${nm} 使用了 ${sh.name}，但是精神场地保护着 ${xNm(def)}`); beat0(); return 0; }
  if(att.powder===XT&&sh.type==='火'){ L.push(`${nm} 使用了 ${sh.name}，但是粉尘爆炸了！`); xHurt(C,att,C.mx(att)/4); return 0; }
  if(id===255&&!(att.stock>0)){ L.push(`${nm} 使用了 ${sh.name}，但是没有蓄力，失败了`); beat0(); return 0; }
  let s2={...sh};
  { const FX=xFixed(att,def,s2); if(FX&&FX.fail&&!def.prot){ L.push(FX.wb?`${nm} 使用了 ${sh.name}，但是 ${SP[def.id][0]} 不受影响！`:`${nm} 使用了 ${sh.name}，但是失败了`); beat0(); window.__act=null; return 0; } }
  const ohko=[12,32,90,329].includes(id);
  if(ohko){ if(att.lv<def.lv){ L.push(`${nm} 使用了 ${sh.name}，但是对等级比自己高的对手没有效果`); beat0(); return 0; } s2.acc=Math.min(100,30+att.lv-def.lv); }
  if(att.lockon>0){ s2.acc=101; att.lockon=0; }
  else if(def.tk>0&&!ohko) s2.acc=101;
  else if(f&&f.grav>0&&s2.acc<=100) s2.acc=Math.min(100,s2.acc*5/3);
  if((def.fore||def.mire)&&s2.acc<=100&&((def.stg||{}).eva||0)>0) s2.acc=s2.acc*stgMul(def,'eva');
  /* 替身：攻击打在替身上（声音类招式、穿透特性除外） */
  if(def.sub>0&&!XSOUND.has(id)&&abOf(att)!==151&&att!==def&&!def.prot){
    if(s2.acc<=100&&Math.random()*100>=s2.acc*stgMul(att,'acc')/stgMul(def,'eva')){ L.push(`${nm} 使用了 ${sh.name}，但是没有命中`); beat0(); return 0; }
    const r=dmg(att,def,s2); if(r.m===0||r.fail){ L.push(`${nm} 使用了 ${sh.name}，但是没有效果`); beat0(); return 0; }
    def.sub-=r.d; L.push(`${nm} 使用了 ${sh.name}，替身代替 ${xNm(def)} 承受了攻击（${r.d}）`+(r.m>1?'（效果拔群！）':r.m<1?'（效果不好）':'')); beat0();
    if(def.sub<=0){ def.sub=0; L.push(`${xNm(def)} 的替身消失了`); } return 0; }
  const wasProt=def.prot, pfx=def.pfx, hp0=C.hp(def), n0=L.length;
  let dd=orig.call(this,att,def,s2,mine,nmArg);
  const missed=L.slice(n0).some(t=>/没有命中/.test(t));
  /* 守住类招式挡下接触招式时的附加效果 */
  if(wasProt&&pfx&&abContact(sh,SPECIAL.has(id))&&C.hp(att)>0){ const t=pfx==='psn'?ailApply(C,att,'psn'):pfx==='brn'?ailApply(C,att,'brn'):pfx==='def2'?stgText(C,att,{def:-2}):pfx==='spe1'?stgText(C,att,{spe:-1}):pfx==='atk1'?stgText(C,att,{atk:-1}):''; if(t) L.push(t); }
  if(id===26&&missed&&C.hp(att)>0){ const x=xHurt(C,att,C.mx(att)/2); L.push(`${nm} 摔倒了，受到了 ${x} 点伤害`); }
  if(ohko&&dd>0&&dd>=hp0) L.push('一击必杀！');
  if(id===222&&att._mag&&dd>0) L.push(`震级 ${att._mag}！`);
  if(id===217&&att._present){ att._present=0; const g=xHeal(C,def,C.mx(def)/4); L.push(g?`礼物让 ${xNm(def)} 回复了 ${g} HP`:`${xNm(def)} 的 HP 已经满了`); }
  if(id===165&&C.hp(att)>0){ const x=xHurt(C,att,C.mx(att)/4); L.push(`${nm} 受到了反作用力的伤害（-${x}）`); }
  if(id===515&&dd>0){ L.push(`${nm} 拼上了性命`); xKO(C,att); }
  if(id===255&&dd>0){ const n=att.stock||0; att.stock=0; L.push(stgText(C,att,{def:-n,spd:-n})); }
  if(id===265&&dd>0&&def.sta==='par'&&hp0-dd>0){ def.sta=''; L.push(`${xNm(def)} 的麻痹治好了`); }
  if(dd>0&&hp0-dd<=0){
    if(def.dbond&&C.hp(att)>0){ if(wbImm(att)) L.push(`${xNm(def)} 想同归于尽，但是 ${SP[att.id][0]} 不受影响！`); else { L.push(`${xNm(def)} 和 ${nm} 同归于尽了！`); xKO(C,att); } }
    if(def.grudge&&!isD&&att===B.me){ const k=B.mvs.indexOf(id); if(k>=0){ B.pp[k]=0; L.push(`怨念：${nm} 的 ${sh.name} 的 PP 变成了 0`); } } }
  window.__act=null; return dd; }; }
hitBy=xHitWrap(hitBy,false); dHit=xHitWrap(dHit,true);

/* ---------- 异常状态 / 能力下降的保护：神秘守护、薄雾场地、电气场地（不会睡着）、白雾 ---------- */
{ const _ai=ailApply; ailApply=function(C,T,a){ const f=XF(); if(f){ const nm=(C.mine(T)?'':'对方的 ')+SP[T.id][0], s=f[xSd(T)];
    if(s&&s.sg>0&&window.__act&&xSd(window.__act)!==xSd(T)&&a!=='seed') return `${nm} 受到神秘守护的保护`;
    if(f.ter==='mist'&&xGround(T)&&a!=='seed') return `${nm} 受到薄雾场地的保护`;
    if(f.ter==='ele'&&a==='slp'&&xGround(T)) return `${nm} 受到电气场地的保护，不会睡着`; }
  return _ai.apply(this,arguments); }; }
{ const _st=stgText; stgText=function(C,o,sm){ const f=XF(), A=window.__act; if(f&&A&&A!==o&&xSd(A)!==xSd(o)&&f[xSd(o)]&&f[xSd(o)].mist>0&&Object.values(sm).some(v=>v<0)){ const pos={}; for(const k in sm) if(sm[k]>0) pos[k]=sm[k]; const t=`${(C.mine(o)?'':'对方的 ')+SP[o.id][0]} 受到白雾的保护，能力没有降低`; return Object.keys(pos).length?_st.call(this,C,o,pos)+'，'+t:t; } return _st.apply(this,arguments); }; }

/* ---------- 能不能出招：梦话（睡着也能用）、挑衅、定身法、无理取闹、封印、回复封锁 ---------- */
const XHEALMV=new Set([105,135,208,234,235,236,256,273,303,355,456,505,666,685,791,816,849,156]);
{ const _ca=canAct; canAct=function(C,o){ const nx=window.__nx, n=(C.mine(o)?'':'对方的 ')+SP[o.id][0];
    if(nx&&nx.id===214&&o.sta==='slp'&&o.slpT>0&&!o.rech&&!o.fl){ o.slpT--; C.log(`${n} 正在睡觉……`); return true; }
    const r=_ca.apply(this,arguments); if(!r||!nx) return r;
    const no=t=>{ C.log(t); C.beat(o,0); return false; };
    if(o.taunt>0&&!nx.pow&&MVS[nx.id]) return no(`${n} 因为挑衅，不能使用 ${nx.name}`);
    if(o.dis&&o.dis.id===nx.id) return no(`${n} 的 ${nx.name} 被定身法封住了`);
    if(o.torm&&o._last===nx.id&&nx.id!==165) return no(`${n} 因为无理取闹，不能连续使用 ${nx.name}`);
    if(o.hblk>0&&XHEALMV.has(nx.id)) return no(`${n} 被回复封锁，不能使用 ${nx.name}`);
    if(!o.__seal&&xActive().some(x=>x.imp&&xSd(x)!==xSd(o)&&xMoves(x).includes(nx.id))) return no(`${n} 的 ${nx.name} 被封印了`);
    if(nx.id!==194) o.dbond=0; if(nx.id!==288) o.grudge=0;
    return r; }; }

/* ---------- 变化招式 ---------- */
const XAI={191:1,390:1,446:1,564:1,164:1,269:1,174:1,213:1,281:1,227:1,273:1,433:1,366:1,580:1,581:1,604:1,678:1,392:1,275:1,194:1,171:1,259:1,50:1,212:1,335:1,477:0,668:1,220:1,195:1,219:1,54:1,381:1,116:1,673:1,199:1,170:1,262:1,377:1,373:1,380:1,388:1,493:1,487:1,571:1,567:1,576:1,244:1,384:1,385:1,391:1,470:1,471:1,379:1,683:1,367:1,850:1,858:0,777:0,791:1,816:1,849:1,666:0,505:0,685:1,287:1,312:1,215:1,375:1,753:1,600:1,582:1,569:1,118:1,267:1,214:1,119:1,383:1,274:1,382:1,689:0,102:1,166:1,144:1,160:1,176:1,293:1,513:1,356:1,472:1,478:1,300:1,346:1,432:1,756:1,277:1,289:1,286:1,180:1,288:1,193:1,316:1,357:1,393:1,415:1,271:1,516:0,810:1,285:1,272:1,494:1,867:1,226:1,100:1,880:1,881:1,863:1,361:1,461:1,256:1,18:1,46:1,469:1,501:1,561:1,578:1,563:1,579:1,829:1};
function xAiW(id,f,me){ const b=B, hr=b.fh/b.fx, sd=b.xf&&b.xf.me||{}, fs=b.xf&&b.xf.foe||{};
  switch(id){
    case 446: return sd.sr?0:.5; case 191: return (sd.sp||0)>=3?0:.4; case 390: return (sd.ts||0)>=2?0:.35; case 564: return sd.web?0:.35;
    case 164: case 880: return !f.sub&&hr>.5?.4:0; case 269: return me.taunt?0:.3; case 174: return hr>.5?.35:0; case 213: return me.inf?0:.3;
    case 281: return me.sta||me.yawn?0:.35; case 273: return hr<.5&&!(fs.wish)?.5:0; case 433: return .15; case 366: return fs.tw?0:.3;
    case 580: case 581: case 604: case 678: return b.xf&&b.xf.ter?0:.25; case 392: case 275: return f.aring||f.ingr?0:.3; case 194: return hr<.3?.5:0;
    case 171: return me.sta==='slp'&&!me.nm?.6:0; case 668: return hr<.6?.4:0; case 220: return hr<.4&&b.mh/b.mx>hr?.5:0; case 195: return .1;
    case 262: case 361: case 461: return hr<.2?.3:0; case 791: case 816: case 849: case 256: return hr<.5?.4:0; case 685: return me.sta&&hr<.6?.3:0;
    case 287: case 312: case 215: return f.sta?.5:0; case 18: case 46: return .15; case 226: case 100: case 881: case 863: return 0;
  } return XAI[id]?.12:0; }
{ const _fp=foeStatusPick; foeStatusPick=function(f,st){ const r=_fp.apply(this,arguments); if(r) return r; const c=st.filter(s=>MVS[s.id]&&MVS[s.id].k==='x').map(s=>[s,xAiW(s.id,f,B.me)]).filter(x=>x[1]>0); if(!c.length) return null; const W=c.reduce((a,x)=>a+x[1],0); if(Math.random()>=Math.min(.5,W*.25)) return null; let q=Math.random()*W; for(const [s,w] of c){ q-=w; if(q<=0) return s; } return c[0][0]; }; }

function xStatus(C,A,T,sh,mine){
  const id=sh.id, f=XF(), sA=xSd(A), sT=xSd(T), SA=f[sA], ST=f[sT], mx=o=>C.mx(o), hp=o=>C.hp(o), nm=o=>(C.mine(o)?'':'对方的 ')+SP[o.id][0], head=`${nm(A)} 使用了 ${sh.name}`, dbl=!!D&&!B;
  if(C===SC1) B.curMv=id;
  const fin=(t,o,d)=>{ C.log(head+(t?'，'+t:'')); if(C===SC1) B.actWho=C.mine(A)?'me':'foe'; C.beat(o||A,d||0); };
  const fail=t=>fin(t||'但是失败了');
  const foeT=sT!==sA;
  if(sh.acc<=100&&foeT&&Math.random()*100>=sh.acc*stgMul(A,'acc')/stgMul(T,'eva')) return fail('但是没有命中');
  const ally=xAlly(A), mvsA=xMoves(A), mvsT=xMoves(T);
  const others=()=>B?(C.mine(A)?B.party.filter((p,i)=>i!==B.cur&&p.mh>0):[]):[];
  const pivot=()=>{ if(B&&C.mine(A)&&others().length){ B.pivotGo=1; return true; } return false; };
  const callRand=(L,mult)=>{ const x=L[Math.floor(Math.random()*L.length)]; fin(); xCall(C,A,T,x,mine,mult); };
  const setTy=(o,ts)=>{ if(o.tera) return false; o.tyO=ts; delete o.tyAdd; return true; };
  const abSet=(o,a)=>{ o.abO=a; };
  const terr=k=>{ if(f.ter===k) return fail(); f.ter=k; f.terT=5; return fin({ele:'脚下电光飞驰！电属性招式威力提高，不会睡着',grass:'脚下长满了青草！草属性招式威力提高，每回合回复少量 HP',psy:'脚下变得奇妙起来！超能力属性招式威力提高，挡住先制招式',mist:'脚下雾气缭绕！龙属性招式威力减半，不会陷入异常状态'}[k]+'（5 回合）'); };
  const room=(k,on,off)=>{ if(f[k]>0){ f[k]=0; return fin(off); } f[k]=5; return fin(on+'（5 回合）'); };
  switch(id){
    /* 叫出别的招式 */
    case 118: { const L=Object.keys(MV).map(Number).filter(x=>MV[x][2]>0&&x!==165&&!(typeof SIG!=='undefined'&&SIG[x])&&x<10000); return callRand(L); }
    case 214: { if(A.sta!=='slp') return fail(); const L=mvsA.filter(x=>x!==214&&MV[x]); if(!L.length) return fail(); return callRand(L); }
    case 119: case 383: { const x=id===119?T._last:window.__lastAny; if(!x||!MV[x]||x===id||x===119||x===383) return fail(); fin(); return xCall(C,A,T,x,mine); }
    case 382: { const x=T._last; if(!x||!MV[x]||!MV[x][2]) return fail(); fin(); return xCall(C,A,T,x,mine,1.5); }
    case 274: { const L=[]; if(B&&C.mine(A)) B.party.forEach((p,i)=>{ if(i!==B.cur) (p.mvs||[]).forEach(x=>{ if(MV[x]&&MV[x][2]>0) L.push(x); }); }); else if(D&&C.mine(A)) D.party.forEach(p=>{ if(p.me!==A) (p.mvs||[]).forEach(x=>{ if(MV[x]&&MV[x][2]>0) L.push(x); }); }); if(!L.length) return fail(); return callRand(L); }
    case 267: { const x={ele:85,grass:412,psy:94,mist:585}[f.ter]||161; fin(`变成了 ${MV[x][0]}`); return xCall(C,A,T,x,mine); }
    case 689: { const x=T._last; if(!x||!MV[x]||x===689) return fail(); fin(`${nm(T)} 再次使出了招式`); return xCall(C,T,A,x,!mine); }
    case 102: case 166: { const x=T._last; if(!x||!MV[x]||[102,166,118,165,214].includes(x)) return fail(); const L=xMoves(A).slice(), k=L.indexOf(id); if(k<0||L.includes(x)) return fail(); L[k]=x;
      if(B&&C.mine(A)) B.mvs=L; else if(B){ B.fmv=L; B.foe.fmv=L; } else if(D){ const p=D.party.find(p=>p.me===A); if(p) p.mvs=L; else A.fmv=L; }
      if(B&&C.mine(A)){ B.pp=B.pp.slice(); B.pp[k]=id===166?MV[x][4]:5; if(id===166){ const real=B.mon; if(real&&Array.isArray(real.mv)){ const j=real.mv.indexOf(166); if(j>=0) real.mv[j]=x; } } }
      return fin(`${id===166?'永久学会了':'学会了'} ${MV[x][0]}`); }
    /* 场地 / 空间 */
    case 604: return terr('ele'); case 580: return terr('grass'); case 678: return terr('psy'); case 581: return terr('mist');
    case 433: return room('tr','时空扭曲了！速度慢的先出招','扭曲的时空恢复了正常');
    case 472: return room('wr','创造出了奇妙的空间！防御和特防互换','奇妙空间消失了');
    case 478: return room('mr','创造出了魔法空间！携带的道具不起作用','魔法空间消失了');
    case 356: if(f.grav>0) return fail(); f.grav=5; xActive().forEach(o=>{ o.mr=0; o.tk=0; }); return fin('重力变强了！招式更容易命中，飘在空中的宝可梦也会落地（5 回合）');
    case 300: if(f.mud>0) return fail(); f.mud=5; return fin('电属性招式的威力减弱了（5 回合）');
    case 346: if(f.wsp>0) return fail(); f.wsp=5; return fin('火属性招式的威力减弱了（5 回合）');
    case 569: f.ion=XT; return fin('等离子雨倾盆而下！这回合一般属性招式变成电属性');
    case 587: xActive().forEach(o=>o.trap=Math.max(o.trap||0,2)); return fin('所有宝可梦下回合都不能逃走');
    /* 己方场地 */
    case 219: if(SA.sg>0) return fail(); SA.sg=5; return fin('被神秘的面纱包围了，不会陷入异常状态（5 回合）');
    case 54: if(SA.mist>0) return fail(); SA.mist=5; return fin('被白雾包围了，能力不会被对手降低（5 回合）');
    case 366: if(SA.tw>0) return fail(); SA.tw=4; return fin('刮起了顺风！己方速度 ×2（4 回合）');
    case 381: if(SA.lc>0) return fail(); SA.lc=5; return fin('幸运咒语让己方不会被击中要害（5 回合）');
    case 469: SA.wg=XT; return fin('广域防守保护着己方，挡住群体攻击');
    case 501: SA.qg=XT; return fin('快速防守保护着己方，挡住先制攻击');
    case 561: if(A._inT!==undefined&&A._inT<XT) return fail(); SA.mb=XT; return fin('掀起了榻榻米，挡住了攻击招式');
    case 578: SA.cs=XT; return fin('戏法防守保护着己方，挡住变化招式');
    case 273: if(SA.wish) return fail(); SA.wish={t:XT+1,n:Math.floor(mx(A)/2),by:SP[A.id][0]}; return fin('许下了愿望');
    /* 钉子 */
    case 446: { const S2=f[xOpp(sA)]; if(S2.sr) return fail(); S2.sr=1; return fin('对手周围浮起了尖锐的岩石'); }
    case 191: { const S2=f[xOpp(sA)]; if((S2.sp||0)>=3) return fail(); S2.sp=(S2.sp||0)+1; return fin(`对手脚下撒满了撒菱（${S2.sp} 层）`); }
    case 390: { const S2=f[xOpp(sA)]; if((S2.ts||0)>=2) return fail(); S2.ts=(S2.ts||0)+1; return fin(`对手脚下撒满了毒菱（${S2.ts} 层）`); }
    case 564: { const S2=f[xOpp(sA)]; if(S2.web) return fail(); S2.web=1; return fin('对手脚下张开了黏黏网'); }
    case 432: { const t=stgText(C,T,{eva:-1}); ['me','foe'].forEach(s=>{ ['sr','sp','ts','web'].forEach(k=>delete f[s][k]); }); if(f.scr&&f.scr[sT]) f.scr[sT]={}; if(f.ter){ f.ter=null; f.terT=0; } return fin(t+'，场上的钉子、对手的反射壁 / 光墙和场地都被吹散了'); }
    case 756: { const keys=['sr','sp','ts','web','tw','sg','mist','lc']; keys.forEach(k=>{ const x=f.me[k]; f.me[k]=f.foe[k]; f.foe[k]=x; }); if(f.scr){ const x=f.scr.me; f.scr.me=f.scr.foe; f.scr.foe=x; } return fin('双方场地上的效果互换了'); }
    /* 换人 */
    case 226: if(!pivot()) return fail(); B._bp=1; return fin('要把能力变化传给下一只宝可梦');
    case 100: if(B&&C.mine(A)&&B.cfg.kind==='wild'){ B.over='end'; return fin('瞬间移动离开了战斗'); } if(!pivot()) return fail(); return fin('要换下场');
    case 880: { if(!B) return fail(); if(hp(A)<=Math.ceil(mx(A)/2)||!others().length) return fail(); xHurt(C,A,Math.ceil(mx(A)/2)); B._st=Math.floor(mx(A)/4); pivot(); return fin('断尾做出了替身，要换下场'); }
    case 881: { f.wx='hail'; f.wxT=5; const p=pivot(); return fin('讲了个冷笑话……天空下起了雪'+(p?'，要换下场':'')); }
    case 863: { if(!(B&&C.mine(A))) return fail(); const p=B.party.find((p,i)=>i!==B.cur&&p.mh<=0); if(!p) return fail(); p.mh=Math.max(1,Math.floor(p.mx/2)); return fin(`${SP[p.me.id][0]} 复活了！`); }
    case 361: case 461: { if(!(B&&C.mine(A)?others().length:true)) return fail(); SA.hw=1; fin('倒下了……下一只上场的宝可梦会完全回复'); return xKO(C,A); }
    case 262: { const t=stgText(C,T,{atk:-2,spa:-2}); fin(t); return xKO(C,A); }
    case 18: case 46: { if(B&&!C.mine(T)){ if(B.cfg.kind==='wild'){ B.over='end'; return fin(`${nm(T)} 被${id===46?'吼':'吹'}走了！`); } return fail(); }
      if(B&&C.mine(T)){ const L=B.party.map((p,i)=>[p,i]).filter(([p,i])=>i!==B.cur&&p.mh>0); if(!L.length||T.ingr) return fail(); const o=B.me; o.stg={}; xClearVol(o); saveActive(); B.cur=L[Math.floor(Math.random()*L.length)][1]; B.part.add(B.party[B.cur].real.uid); loadActive(); fin(`${SP[o.id][0]} 被${id===46?'吼':'吹'}回去了，${SP[B.me.id][0]} 被拉了出来`); wxEnter(B.me.id,true,B.me); return; }
      return fail(); }
    /* 替身 */
    case 164: { const c=Math.floor(mx(A)/4); if(A.sub>0||hp(A)<=c) return fail(); xHurt(C,A,c); A.sub=c; return fin('做出了替身'); }
    /* 对手的状态 */
    case 213: return infApply(C,T,A,'')?fin(): fail();
    case 281: if(T.sta||T.yawn||ailImmune(T,'slp')) return fail(); T.yawn=2; return fin(`${nm(T)} 打了个哈欠，开始犯困`);
    case 171: if(T.sta!=='slp'||T.nm) return fail(); T.nm=1; return fin(`${nm(T)} 开始做噩梦`);
    case 174: if(hasTy(A,'幽灵')){ if(T.curse) return fail(); xHurt(C,A,mx(A)/2); T.curse=1; return fin(`削减了 HP，诅咒了 ${nm(T)}`); } return fin(stgText(C,A,{spe:-1,atk:1,def:1}));
    case 269: if(T.taunt>0) return fail(); T.taunt=3; return fin(`${nm(T)} 中了挑衅，不能使用变化招式（3 回合）`);
    case 50: { const x=T._last; if(!x||T.dis) return fail(); T.dis={id:x,t:4}; return fin(`${nm(T)} 的 ${MV[x][0]} 被封住了（4 回合）`); }
    case 227: { const x=T._last; if(!x||T.enc>0||[227,118,214,119,383,102,166].includes(x)||!xMoves(T).includes(x)) return fail(); T.enc=3; T.encId=x; return fin(`${nm(T)} 只能一直使用 ${MV[x][0]}（3 回合）`); }
    case 259: if(T.torm) return fail(); T.torm=1; return fin(`${nm(T)} 不能连续使用同一个招式了`);
    case 286: if(A.imp) return fail(); A.imp=1; return fin('封印了对手和自己共同的招式');
    case 180: { const x=T._last; if(!x) return fail(); if(B&&T===B.me){ const k=B.mvs.indexOf(x); if(k>=0&&!isDgMv(x)) B.pp[k]=Math.max(0,B.pp[k]-4); } return fin(`${nm(T)} 的 ${MV[x][0]} 的 PP 减少了 4`); }
    case 377: if(T.hblk>0) return fail(); T.hblk=5; return fin(`${nm(T)} 不能回复 HP 了（5 回合）`);
    case 373: if(T.emb>0) return fail(); T.emb=5; return fin(`${nm(T)} 不能使用道具了（5 回合）`);
    case 212: case 335: case 169: if(T.trap) return fail(); T.trap=99; return fin(`${nm(T)} 不能逃走了`);
    case 753: if(T.octo) return fail(); T.octo=1; T.trap=99; return fin(`${nm(T)} 被章鱼缠住了，每回合防御和特防会下降`);
    case 193: case 316: T.fore=1; return fin(`看穿了 ${nm(T)} 的真面目`);
    case 357: T.mire=1; return fin(`看穿了 ${nm(T)} 的真面目`);
    case 199: case 170: A.lockon=2; return fin(`锁定了 ${nm(T)}，下一招一定命中`);
    case 477: if(f.grav>0||T.tk>0) return fail(); T.tk=3; return fin(`${nm(T)} 飘到了空中（3 回合）`);
    case 600: T.powder=XT; return fin(`${nm(T)} 身上沾满了粉尘`);
    case 582: T.elec=XT; return fin(`${nm(T)} 这回合的招式会变成电属性`);
    case 195: { const L=xActive().filter(o=>!(o.perish>0)&&abOf(o)!==43&&!wbImm(o)); if(!L.length) return fail(); L.forEach(o=>o.perish=4); return fin('听到灭亡之歌的宝可梦会在 3 回合后倒下'+(xActive().some(wbImm)?'（世界 Boss 不受影响）':'')); }
    case 375: { if(!A.sta||T.sta) return fail(); const t=ailApply(C,T,A.sta); if(!T.sta) return fail(t); A.sta=''; return fin(t); }
    /* 能力 */
    case 244: A.stg={...(T.stg||{})}; return fin(`复制了 ${nm(T)} 的能力变化`);
    case 391: { const x=A.stg||{}; A.stg={...(T.stg||{})}; T.stg={...x}; return fin('和对手交换了能力变化'); }
    case 384: case 385: { const ks=id===384?['atk','spa']:['def','spd']; A.stg=A.stg||{}; T.stg=T.stg||{}; ks.forEach(k=>{ const x=A.stg[k]||0; A.stg[k]=T.stg[k]||0; T.stg[k]=x; }); return fin(`和对手交换了${id===384?'攻击和特攻':'防御和特防'}的能力变化`); }
    case 576: { if(!Object.values(T.stg||{}).some(v=>v)) return fail(); for(const k in T.stg) T.stg[k]=-T.stg[k]; return fin(`${nm(T)} 的能力变化颠倒了`); }
    case 683: { const a=stat(A,7)*(A.spdS||1), b=stat(T,7)*(T.spdS||1); A.spdS=b/stat(A,7); T.spdS=a/stat(T,7); return fin('和对手交换了速度'); }
    case 471: { const a=(stat(A,5)+stat(T,5))/2, s=(stat(A,8)+stat(T,8))/2; A.pspl={a,s}; T.pspl={a,s}; return fin('和对手平分了攻击和特攻'); }
    case 470: { const d=(stat(A,6)+stat(T,6))/2, s=(stat(A,9)+stat(T,9))/2; A.gspl={d,s}; T.gspl={d,s}; return fin('和对手平分了防御和特防'); }
    case 379: A.ptr=!A.ptr; return fin('攻击和防御互换了');
    case 829: A.psh=!A.psh; return fin('攻击和防御、特攻和特防互换了');
    case 367: { const ks=['atk','def','spa','spd','spe','acc','eva'].filter(k=>((A.stg||{})[k]||0)<6); if(!ks.length) return fail(); return fin(stgText(C,A,{[ks[Math.floor(Math.random()*ks.length)]]:2})); }
    case 850: { const c=xCure(A); return fin((c?'异常状态治好了，':'')+stgText(C,A,{spa:1,spd:1})); }
    case 858: return fin(stgText(C,T,{atk:2,def:-2}));
    case 777: return fin(stgText(C,T,{atk:2,spa:2}));
    case 116: if(A.fe) return fail(); A.fe=1; return fin('聚精会神，容易击中要害了');
    case 673: A.lf=XT+1; return fin('磨砺精神，下一招一定击中要害');
    case 913: if(!ally) return fail(); ally.fe=1; return fin(`${nm(ally)} 容易击中要害了`);
    case 270: if(!ally) return fail(); ally.hh=XT; return fin(`准备帮助 ${nm(ally)}`);
    case 597: if(!ally) return fail(); return fin(stgText(C,ally,{spd:1}));
    case 563: { const L=xActive().filter(o=>hasTy(o,'草')&&xGround(o)); if(!L.length) return fail(); return fin(L.map(o=>stgText(C,o,{atk:1,spa:1})).join('，')); }
    case 579: { const L=xActive().filter(o=>hasTy(o,'草')); if(!L.length) return fail(); return fin(L.map(o=>stgText(C,o,{def:1})).join('，')); }
    /* 特性 */
    case 285: { const a=abOf(A), b=abOf(T); if(!a&&!b) return fail(); abSet(A,b); abSet(T,a); return fin('和对手交换了特性'); }
    case 272: case 867: { const b=abOf(T); if(!b) return fail(); abSet(A,b); if(id===867&&ally) abSet(ally,b); return fin(`复制了 ${nm(T)} 的特性：${abName(b)}`); }
    case 494: { const a=abOf(A); if(!a) return fail(); abSet(T,a); return fin(`${nm(T)} 的特性变成了 ${abName(a)}`); }
    case 388: abSet(T,15); if(T.sta==='slp'){ T.sta=''; } return fin(`${nm(T)} 的特性变成了 不眠`);
    case 493: abSet(T,86); return fin(`${nm(T)} 的特性变成了 单纯`);
    case 380: abSet(T,0); return fin(`${nm(T)} 的特性失去了作用`);
    /* 属性 */
    case 487: return setTy(T,['水'])?fin(`${nm(T)} 变成了水属性`):fail();
    case 750: return setTy(T,['超能力'])?fin(`${nm(T)} 变成了超能力属性`):fail();
    case 513: return setTy(A,monTypes(T).slice())?fin(`变成了和 ${nm(T)} 一样的属性`):fail();
    case 160: { const x=mvsA.find(m=>MV[m]&&!monTypes(A).includes(MV[m][1])); if(!x) return fail(); setTy(A,[MV[x][1]]); return fin(`变成了${MV[x][1]}属性`); }
    case 176: { const x=T._last; if(!x||!MV[x]) return fail(); const t0=MV[x][1], L=Object.keys(TYC).filter(t=>CHART[t0]&&(CHART[t0][t]!==undefined&&CHART[t0][t]<1)&&!monTypes(A).includes(t)); if(!L.length) return fail(); const t=L[Math.floor(Math.random()*L.length)]; setTy(A,[t]); return fin(`变成了${t}属性`); }
    case 293: { const t={ele:'电',grass:'草',psy:'超能力',mist:'妖精'}[f.ter]||'一般'; return setTy(A,[t])?fin(`变成了${t}属性`):fail(); }
    case 567: if(hasTy(T,'幽灵')||T.tera) return fail(); T.tyAdd='幽灵'; return fin(`${nm(T)} 多了幽灵属性`);
    case 571: if(hasTy(T,'草')||T.tera) return fail(); T.tyAdd='草'; return fin(`${nm(T)} 多了草属性`);
    /* 道具 */
    case 271: case 415: { const bad=k=>k&&(STONES[k]||ZC[k]||(typeof SIGN!=='undefined'&&SIGN[k])); if((!A.held&&!T.held)||bad(A.held)||bad(T.held)) return fail(); const x=A.held||''; A.held=T.held||''; T.held=x; return fin('和对手交换了携带的道具'); }
    case 516: if(!A.held||T.held||STONES[A.held]||ZC[A.held]) return fail(); T.held=A.held; A.held=''; return fin(`把道具送给了 ${nm(T)}`);
    case 810: if(!T.held||STONES[T.held]||ZC[T.held]) return fail(); T.held=''; return fin(`${nm(T)} 的道具被腐蚀了`);
    case 278: return fail('但是没有可以回收的道具');
    case 752: return fail('但是没有树果可以吃');
    /* 回复 */
    case 220: { const a=hp(A), b=hp(T), avg=Math.floor((a+b)/2); C.set(A,Math.min(mx(A),avg)); C.set(T,Math.min(mx(T),avg)); C.beat(T,b-hp(T)); return fin('和对手平分了 HP'); }
    case 256: { const n=A.stock||0; if(!n) return fail(); const g=xHeal(C,A,mx(A)*[0,.25,.5,1][n]); A.stock=0; const t=stgText(C,A,{def:-n,spd:-n}); return fin(`回复了 ${g} HP，`+t); }
    case 668: { if(((T.stg||{}).atk||0)<=-6) return fail(); const g=hp(A)<mx(A)&&!(A.hblk>0)?xHeal(C,A,stat(T,5)*stgMul(T,'atk')):0; return fin((g?`吸取了 ${g} HP，`:'')+stgText(C,T,{atk:-1})); }
    case 685: { if(!T.sta) return fail(); xCure(T); const g=xHeal(C,A,mx(A)/2); return fin(`治好了 ${nm(T)} 的异常状态`+(g?`，回复了 ${g} HP`:'')); }
    case 505: case 666: { const g=xHeal(C,T,mx(T)*(id===666&&f.ter==='grass'?2/3:.5)); return g?fin(`${nm(T)} 回复了 ${g} HP`,T,-g):fail(); }
    case 791: case 816: case 849: { const L=[A,...(ally?[ally]:[])]; const t=L.map(o=>{ const g=xHeal(C,o,mx(o)/4), c=id!==791&&xCure(o); return (g?`${nm(o)} 回复了 ${g} HP`:'')+(c?`${g?'，':''}${nm(o)} 的异常状态治好了`:''); }).filter(Boolean).join('，'); return t?fin(t):fail(); }
    case 287: if(!['psn','tox','par','brn'].includes(A.sta)) return fail(); xCure(A); return fin('异常状态治好了');
    case 215: case 312: { let n=0; xActive().filter(o=>xSd(o)===sA).forEach(o=>{ if(xCure(o)) n++; }); if(B&&C.mine(A)) B.party.forEach(p=>{ if(p.me&&p.me.sta){ p.me.sta=''; n++; } }); return n?fin('伙伴们的异常状态都治好了'):fail(); }
    case 392: if(A.aring) return fail(); A.aring=1; return fin('身体被水流环包住了，每回合回复 HP');
    case 275: if(A.ingr) return fail(); A.ingr=1; A.trap=99; return fin('扎下了根，每回合回复 HP，但是不能换下场');
    case 393: if(A.mr>0||f.grav>0) return fail(); A.mr=5; return fin('用电磁力飘了起来，地面招式打不中（5 回合）');
    case 194: A.dbond=1; return fin('想和对手同归于尽');
    case 288: A.grudge=1; return fin('想让对手怨恨');
    case 277: A.mcoat=XT; return fin('张开了魔法反射，会把变化招式反弹回去');
    case 289: A.snatch=XT; return fin('等着抢夺对手的招式');
    case 144: { if(A._oid||T._oid&&T.id===A.id) return fail(); A._oid=A.id; A.id=T.id; A.stg=lgTfPlain(A)?{}:{...(T.stg||{})}; A.tyO=monTypes(T).slice(); A.abO=abOf(T);
      const L=xMoves(T).slice(0,4); if(B&&C.mine(A)){ B._tfMv={mvs:B.mvs,pp:B.pp}; B.mvs=L.slice(); B.pp=L.map(()=>5); } else if(B){ B.fmv=L.slice(); B.foe.fmv=B.fmv; }
      return fin(`变身成了 ${SP[T.id][0]}！`); }
    /* 只在双打有用 / 没有效果 */
    case 266: case 476: case 671: case 495: case 511: case 502: return dbl?fin('（双打效果）'):fail();
    case 607: return dbl&&ally?fin(`和 ${nm(ally)} 牵起了手`):fail();
    case 150: return fin('但是什么也没有发生');
    case 606: return fin('向你祝贺！');
    case 603: return fin('大家都很开心');
  }
  return fail(); }
const XFOE=new Set([50,171,180,212,213,227,259,269,271,281,335,169,375,377,373,380,388,415,477,487,493,494,513,567,571,576,582,600,666,750,753,810,858,777,193,316,357,199,170,144,220,244,384,385,391,470,471,683,689,102,166,262,668,685,505,285,272,867,516]);
{ const _us=useStatus; useStatus=function(C,A,T,sh,mine){ const e=MVS[sh.id]; if(!e) return _us.apply(this,arguments);
    const id=sh.id, f=XF(), nm=o=>(C.mine(o)?'':'对方的 ')+SP[o.id][0], head=`${nm(A)} 使用了 ${sh.name}`;
    const fin=t=>{ if(C===SC1){ B.curMv=id; B.actWho=C.mine(A)?'me':'foe'; } C.log(head+'，'+t); C.beat(A,0); };
    window.__act=A; A._last=id; window.__lastAny=id;
    const foeTg=e.k==='ail'||e.k==='swag'||(e.k==='stat'&&e.w===1)||(e.k==='x'&&XFOE.has(id));
    try{
      if(foeTg&&T!==A&&f&&f[xSd(T)]&&f[xSd(T)].cs===XT) return fin('但是被戏法防守挡住了');
      if(foeTg&&T!==A&&T.mcoat===XT&&XREFL.has(id)){ T.mcoat=0; C.log(`${nm(T)} 把 ${sh.name} 反弹了回去！`); return useStatus(C,T,A,sh,!mine); }
      if(!foeTg&&XSNATCH.has(id)&&T&&T!==A&&T.snatch===XT){ T.snatch=0; C.log(`${nm(T)} 抢夺了 ${nm(A)} 的 ${sh.name}！`); return useStatus(C,T,A,sh,!mine); }
      if(foeTg&&T!==A&&T.sub>0&&!XSOUND.has(id)&&abOf(A)!==151) return fin('但是被替身挡住了');
      if(A.hblk>0&&(e.k==='heal'||e.k==='rest'||XHEALMV.has(id))) return fin('但是被回复封锁了');
      if(id===254){ if((A.stock||0)>=3) return fin('但是已经蓄力到极限了'); A.stock=(A.stock||0)+1; }
      if(e.k==='x') return xStatus(C,A,T,sh,mine);
      return _us.apply(this,arguments);
    } finally{ window.__act=null; } }; }

/* ---------- 换下场：清掉这些状态；接棒 / 断尾 ---------- */
function xClearVol(o){ ['sub','taunt','enc','encId','dis','torm','curse','nm','perish','yawn','aring','ingr','lockon','tk','mr','trap','tyO','tyAdd','abO','pspl','gspl','ptr','psh','fe','lf','stock','dbond','grudge','hblk','emb','fore','mire','powder','elec','octo','imp','spdS','_roll','_took','tar','_xin','_inT'].forEach(k=>{ delete o[k]; }); if(o._oid){ o.id=o._oid; delete o._oid; } }
{ const _bs=bSwitch; bSwitch=function(i){ const b=B; if(!b||b.over) return _bs.apply(this,arguments);
    const forced=(b.pick&&!b.pivot)||!!b.shift;
    if(!forced&&!b.pivot&&b.me&&(b.me.trap>0||b.me.ingr)&&b.mh>0) return toast(`${SP[b.me.id][0]} 被困住了，不能换下场`);
    const o=b.me, f=XF();
    if(f&&o){ if(b._bp){ f.me.bp={stg:{...(o.stg||{})},sub:o.sub||0}; } if(b._st){ f.me.bp={stg:{},sub:b._st}; } }
    b._bp=0; b._st=0;
    if(o){ xClearVol(o); if(b._tfMv){ b.mvs=b._tfMv.mvs; b.pp=b._tfMv.pp; b._tfMv=null; } }
    return _bs.apply(this,arguments); }; }
{ const _bt=bTurn; bTurn=function(m){ const b=B; if(b&&!b.over&&!b.pick&&!b.shift){
      if(m==='run'&&b.cfg.kind==='wild'&&b.me&&(b.me.trap>0||b.me.ingr)) return toast(`${SP[b.me.id][0]} 被困住了，逃不掉`);
      if(typeof m==='string'&&m.startsWith('i:')&&b.me&&b.me.emb>0) return toast(`${SP[b.me.id][0]} 被查封了，不能使用道具`);
    }
    return _bt.apply(this,arguments); }; }

/* ---------- 上场：钉子、接棒、治愈之愿 ---------- */
{ const _ae=abEnter; abEnter=function(o,mine){ const r=_ae.apply(this,arguments); try{ xEnter(o); }catch(e){} return r; }; }
function xEnter(o){ const f=XF(); if(!o||!f||o._xin) return; const C=xC(); if(C.hp(o)<=0) return; o._xin=1; const sd=xSd(o), S2=f[sd], nm=xNm(o); o._inT=XT;
  if(S2.hw){ S2.hw=0; const mx=C.mx(o), g=mx-C.hp(o); if(g>0){ C.set(o,mx); C.beat(o,-g); } o.sta=''; xLog(`${nm} 的 HP 完全回复了`); }
  if(S2.bp&&sd==='me'){ o.stg={...S2.bp.stg}; if(S2.bp.sub) o.sub=S2.bp.sub; S2.bp=null; xLog(`${nm} 接过了${o.sub?'替身':'能力变化'}`); }
  if(abOf(o)===98) return;   /* 魔法防守：钉子不起作用 */
  if(S2.sr){ const m=typeMultM('岩石',o), x=xHurt(C,o,C.mx(o)*m/8); xLog(`尖锐的岩石扎进了 ${nm} 的身体（-${x}）`); }
  if(xGround(o)){
    if(S2.sp){ const x=xHurt(C,o,C.mx(o)*[0,1/8,1/6,1/4][S2.sp]); xLog(`${nm} 被撒菱扎伤了（-${x}）`); }
    if(S2.ts){ if(hasTy(o,'毒')){ S2.ts=0; xLog(`${nm} 收拾掉了毒菱`); } else if(!o.sta&&!ailImmune(o,'psn')&&!(S2.sg>0)){ o.sta=S2.ts>=2?'tox':'psn'; o.toxN=0; xLog(`${nm} ${S2.ts>=2?'中了剧毒':'中毒了'}（毒菱）`); } }
    if(S2.web){ xLog(`${nm} 被黏黏网缠住了，`+stgText(C,o,{spe:-1})); } } }

/* ---------- 回合结束 ---------- */
function xTurnEnd(){ const f=XF(); if(!f) return; const C=xC(), L=xActive();
  L.forEach(o=>{ if(C.hp(o)<=0) return; const nm=xNm(o), mx=C.mx(o);
    if(o.aring||o.ingr){ if(!(o.hblk>0)){ const g=xHeal(C,o,mx/16); if(g) xLog(`${nm} 的${o.ingr?'根':'水流环'}回复了 ${g} HP`); } }
    if(f.ter==='grass'&&xGround(o)&&!(o.hblk>0)){ const g=xHeal(C,o,mx/16); if(g) xLog(`${nm} 被青草场地回复了 ${g} HP`); }
    if(o.curse&&C.hp(o)>0){ const x=xHurt(C,o,mx/4); xLog(`${nm} 受到诅咒的伤害（-${x}）`); }
    if(o.nm){ if(o.sta==='slp'&&C.hp(o)>0){ const x=xHurt(C,o,mx/4); xLog(`${nm} 做着噩梦（-${x}）`); } else o.nm=0; }
    if(o.octo&&C.hp(o)>0) xLog(`${nm} 被章鱼缠紧了，`+stgText(C,o,{def:-1,spd:-1}));
    if(o.yawn>0){ o.yawn--; if(o.yawn===0&&!o.sta&&C.hp(o)>0){ const t=ailApply(C,o,'slp'); xLog(t); } }
    if(o.perish>0){ o.perish--; if(o.perish>0) xLog(`${nm} 的灭亡计数：${o.perish}`); else { xLog(`${nm} 听完了灭亡之歌`); xKO(C,o); } }
    ['taunt','enc','hblk','emb','mr','tk','lockon'].forEach(k=>{ if(o[k]>0){ o[k]--; if(o[k]===0){ const t={taunt:'挑衅的效果消失了',enc:'再来一次的效果消失了',hblk:'回复封锁的效果消失了',emb:'查封的效果消失了',mr:'电磁飘浮的效果消失了',tk:'从空中落了下来'}[k]; if(t) xLog(`${nm} ${t}`); if(k==='enc') o.encId=0; } } });
    if(o.dis){ o.dis.t--; if(o.dis.t<=0){ o.dis=null; xLog(`${nm} 的定身法解除了`); } }
    if(o.trap===2) o.trap=0; });
  ['me','foe'].forEach(s=>{ const S2=f[s];
    if(S2.wish&&S2.wish.t===XT){ const o=L.find(x=>xSd(x)===s&&C.hp(x)>0); if(o){ const g=xHeal(C,o,S2.wish.n); if(g) xLog(`${S2.wish.by} 的祈愿实现了！${xNm(o)} 回复了 ${g} HP`); } S2.wish=null; }
    [['sg','神秘守护'],['mist','白雾'],['tw','顺风'],['lc','幸运咒语']].forEach(([k,n])=>{ if(S2[k]>0){ S2[k]--; if(S2[k]===0) xLog(`${s==='me'?'己方':'对方'}的${n}消失了`); } }); });
  if(f.terT>0){ f.terT--; if(f.terT===0){ xLog({ele:'电气场地',grass:'青草场地',psy:'精神场地',mist:'薄雾场地'}[f.ter]+'消失了'); f.ter=null; } }
  [['tr','扭曲的时空恢复了正常'],['wr','奇妙空间消失了'],['mr','魔法空间消失了'],['grav','重力恢复了正常'],['mud','玩泥巴的效果消失了'],['wsp','玩水的效果消失了']].forEach(([k,t])=>{ if(f[k]>0){ f[k]--; if(f[k]===0) xLog(t); } });
  XT++; }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over) xTurnEnd(); else XT++; }catch(e){ XT++; } return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over){ xTurnEnd(); xDblCheck(); } else XT++; }catch(e){ XT++; } return r; }; }
{ const _ht=heldTurnEnd; heldTurnEnd=function(){ const f=XF(); if(f&&f.mr>0) return; return _ht.apply(this,arguments); }; }
{ const _sb=startBattle; startBattle=function(){ XT=0; return _sb.apply(this,arguments); }; }


/* ---------- 粘糕培育（Kris 2026-11-04）：粘糕从宝可梦详情移到培育中心。选一只宝可梦，直接喂粘糕（每种最多吃 3 个，净空粘糕清掉全部基础点数） ---------- */
let MOCHI_U=0;
function rMochi(){ const ms=S.mons.slice().sort((a,b)=>b.lv-a.lv), m=mon(MOCHI_U)||null, ks=Object.keys(MOCHI);
  const bp=m?`<div class="row" style="gap:6px;flex-wrap:wrap;margin:8px 0">${[4,5,6,8,9,7].map(i=>`<span class="tag ${bpOf(m,i)?'r4':''}">${STN[i]} +${bpOf(m,i)}（${bpOf(m,i)/BPSTEP}/3）</span>`).join('')}</div>`:'';
  const btns=m?ks.map(k=>{ const n=S.items[k]||0, i=MOCHI[k][0], full=k!=='mc_clear'&&bpOf(m,i)>=BPMAX, no=k==='mc_clear'&&!bpTotal(m); return `<button class="btn alt" data-nmochi="${k}" ${!n||full||no?'disabled':''} title="${ITEMS[k][1]}">${iImg(k,20)} ${ITEMS[k][0]} ×${n}${k!=='mc_clear'?` <small>${bpOf(m,i)/BPSTEP}/3</small>`:''}</button>`; }).join(''):'';
  $('#main').innerHTML=`<section class="panel">${monBar()}${nurTabs()}<div class="card"><h2>粘糕培育</h2><div class="muted">选一只宝可梦喂粘糕：每个让一项基础点数 +10，每一种最多吃 3 个；净空粘糕会把基础点数全部清掉。粘糕是传说道具，道馆重赛同一位馆主拿满 9 星可以领 1 个。</div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${ks.map(k=>`<span class="chip" title="${ITEMS[k][1]}" style="${S.items[k]?'':'opacity:.45'}">${iImg(k,20)} ${ITEMS[k][0]} ×${S.items[k]||0}</span>`).join('')}</div></div>
    <div class="card"><h2>喂粘糕</h2><div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><select data-mochiu aria-label="宝可梦"><option value="">选宝可梦</option>${ms.map(x=>`<option value="${x.uid}" ${MOCHI_U===x.uid?'selected':''}>${nameOf(x)} Lv${x.lv}${bpTotal(x)?` · 基础点数 +${bpTotal(x)}`:''}</option>`).join('')}</select>${m?`<img src="${spm(m)}" alt="" style="width:56px;height:56px;image-rendering:pixelated"><b>${nameOf(m)}</b> <span class="muted">Lv${m.lv} · ${typeStr(m.id)}系</span>`:''}</div>
    ${m?bp+`<div class="row" style="gap:6px;flex-wrap:wrap">${btns}</div>`:'<div class="muted" style="margin-top:8px">先选一只宝可梦。</div>'}</div></section>`;
  const sel=document.querySelector('[data-mochiu]'); if(sel) sel.onchange=()=>{ MOCHI_U=+sel.value||0; rNursery(); };
  document.querySelectorAll('[data-nmochi]').forEach(b=>b.onclick=()=>{ const x=mon(MOCHI_U); if(!x) return; useMochi(x,b.dataset.nmochi); rNursery(); }); }

/* ---------- 双打的范围招式（Kris 2026-11-04）：照原作，打「对手两只」（岩崩、热风、暴风雪、钻石风暴……）和「场上其他全部」（地震、冲浪、放电、大爆炸……）的招式，
   双打里会同时打到每一个目标（全部的那种连自己的搭档也会打到）；同时打到 2 个以上目标时，每个目标的伤害 ×0.75。只剩 1 个目标就照常 100%。单打不受影响 ---------- */
const SPR_ALL=new Set([57, 89, 120, 153, 222, 435, 436, 482, 485, 523, 545, 570, 572, 586, 664, 693, 720, 802]), SPR_OPP=new Set([13, 51, 59, 75, 129, 145, 157, 181, 196, 239, 257, 284, 304, 314, 323, 330, 510, 522, 527, 547, 549, 555, 574, 591, 605, 614, 615, 616, 618, 619, 687, 691, 704, 728, 730, 784, 786, 807, 820, 822, 824, 825, 831, 846, 847, 848, 866, 874, 906]);
const isSpread=id=>SPR_ALL.has(+id)||SPR_OPP.has(+id);
{ const _dm=dmg; dmg=function(a,d,sh){ const r=_dm.apply(this,arguments); if(sh&&sh._spr&&r&&r.d>0) return {...r,d:Math.max(1,Math.floor(r.d*.75))}; return r; }; }
function dSprApply(o,dm){ if(!(dm>0)) return; const h=hold2(o); if(!h) return; const isP=D.party.includes(h), hp=isP?h.mh:h.fh; if(hp<=0) return; if(dm>=hp) xKO(SC2,o); else if(isP) h.mh=hp-dm; else h.fh=hp-dm; }
{ const _dh=dHit; dHit=function(A,T,sh,mine,nm){ if(!D||!sh||sh._spr||sh._sprIn||sh.tag||!isSpread(sh.id)) return _dh.apply(this,arguments);   /* Z 招式、极巨招式都是单体 */
    const opp=mine?dAlive('f').map(([fi])=>D.foes[fi]):dAlive('m').map(([pi])=>D.party[pi].me);
    const ally=SPR_ALL.has(+sh.id)?(mine?dAlive('m').map(([pi])=>D.party[pi].me):dAlive('f').map(([fi])=>D.foes[fi])).filter(o=>o!==A):[];
    const others=[...opp,...ally].filter(o=>o!==T);
    if(!others.length) return _dh.apply(this,arguments);
    const s2={...sh,_spr:1}, r=_dh.call(this,A,T,s2,mine,nm);
    others.forEach(o=>{ if(D.over) return; const n0=D.log.length, tn=(isMineMon(o)?'':'对方的 ')+SP[o.id][0];
      const dd=_dh.call(this,A,o,s2,mine,nm);
      for(let i=n0;i<D.log.length;i++){ const t=D.log[i], k=`${nm} 使用了 ${sh.name}`; if(t&&t.startsWith(k)){ D.log[i]=`${sh.name} 也打中了 ${tn}`+t.slice(k.length); break; } }
      dSprApply(o,dd); });
    return r; }; }

/* ---------- 背包批量使用（Kris 2026-11-04）：道具 / 树果每一行有数量框和「全部」，按使用就连续用这么多个（用不了时自动停下，例如满级、努力值已经是 0） ---------- */
/* 经验类道具（树果、神奇糖果、经验糖果、加经验的树果）最多只算到 100 级要用的数量 */
function bagCap(m,k){ const n=S.items[k]||0; if(!m||!n) return n; const bv=typeof BERRY!=='undefined'&&BERRY[k];
  let per=0; if(k.startsWith('m_xp')) per=[100,500,2000,8000][+k.slice(4)-1]; else if(k==='berry') per=Math.round(18*expMult(m)); else if(bv&&bv.t==='exp') per=Math.round(bv.v*expMult(m)); else if(k==='candy') return Math.min(n,Math.max(0,100-m.lv)); else return n;
  if(m.lv>=100) return 0; let rem=-(m.exp||0); for(let l=m.lv;l<100;l++) rem+=need(l); return Math.min(n,Math.max(1,Math.ceil(rem/Math.max(1,per)))); }
function bagQ(k){ const e=document.querySelector(`.bagq[data-q="${k}"]`), n=S.items[k]||0; let v=e?Math.floor(+e.value||1):1; return Math.max(1,Math.min(n,v)); }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-qmax]'); if(!b) return; const i=document.querySelector(`.bagq[data-q="${b.dataset.qmax}"]`); if(i) i.value=+b.dataset.qv||S.items[b.dataset.qmax]||1; });

/* ---------- 招式效果和原作对齐（Kris 2026-11-04，对照 PokeAPI 资料逐个检查）----------
   · 收回换人：急速折返、伏特替换（和快速折返一样，打中后换人）；抛下狠话（降低对手攻击和特攻后换人）
   · 强制对手换下：龙尾、巴投（野外的对手会被打跑、战斗结束；打到自己时随机换上另一只）
   · 容易击中要害（1/8）：旋风刀、飞叶快刀、神鸟猛击、蟹钳锤、劈开、十字劈、火焰踢、空气利刃、毒尾、叶刃、暗袭要害、暗影爪、精神利刃、十字毒刃、尖石攻击、攻击指令、亚空裂斩、直冲钻、狙击
   · 补上缺的追加效果：伏特攻击（10% 麻痹 + 反作用 1/3）、破灭之光（反作用 1/2）、麻麻电击（麻痹）、熊熊火爆（灼伤）、臂贝武器（20% 中毒）、冰冷视线（10% 冰冻）、
     骨棒（10% 畏缩）、飘飘坠落（30% 畏缩）、怒火中烧（20% 畏缩）、异次元猛攻（自己防御 -1）、暗影之骨（20% 防御 -1）、电电加速（先制 +2、闪避 +1）、雷鸣蹴击（防御 -1）、
     糖浆炸弹（速度 -1）、滔滔冲浪（麻痹几率 30%）、神奇蒸汽（20% 混乱）、圆瞳（先制 +1）、投球（2～5 连击）---------- */
[13,75,143,152,163,238,299,314,342,348,400,421,427,440,444,454,460,529,745].forEach(i=>HICRIT.add(i));
Object.assign(SEC,{344:{a:'par',ac:10,dr:-33},617:{dr:-50},734:{a:'par',ac:100},735:{a:'brn',ac:100},801:{a:'psn',ac:20},821:{a:'frz',ac:10},125:{fl:10},731:{fl:30},822:{fl:20},
  621:{s:{def:-1},sc:100,su:1},708:{s:{def:-1},sc:20},729:{s:{eva:1},sc:100,su:1},823:{s:{def:-1},sc:100},903:{s:{spe:-1},sc:100},730:{a:'par',ac:30},790:{a:'cnf',ac:20}});
Object.assign(PRIO,{608:1,729:2}); MHIT[140]=[2,5];
{ const _us=useStatus; useStatus=function(C,A,T,sh,mine){ const r=_us.apply(this,arguments);
    if(sh&&sh.id===575&&B&&C===SC1&&C.mine(A)&&B.party.some((p,i)=>i!==B.cur&&p.mh>0)) B.pivotGo=1; return r; }; }
{ const _hb=hitBy; hitBy=function(att,def,sh,mine){ const C=SC1, h0=C.hp(def), dd=_hb.apply(this,arguments);
    if(sh&&(sh.id===525||sh.id===509)&&dd>0&&h0-dd>0&&B&&!B.over){
      if(def===B.foe&&B.cfg.kind==='wild'){ B.over='end'; B.log.push(`${xNm(def)} 被打飞了，逃走了！`); }
      else if(def===B.me){ const L=B.party.map((p,i)=>[p,i]).filter(([p,i])=>i!==B.cur&&p.mh>0); if(L.length&&!def.ingr){ const o=B.me; B.mh=Math.max(0,B.mh-dd); o.stg={}; xClearVol(o); saveActive(); B.cur=L[Math.floor(Math.random()*L.length)][1]; B.part.add(B.party[B.cur].real.uid); loadActive(); B.log.push(`${SP[o.id][0]} 被拖了回去，${SP[B.me.id][0]} 被拉了出来`); wxEnter(B.me.id,true,B.me); return 0; } } }
    return dd; }; }

/* ---------- 矿洞 / 钓鱼的宝箱（Kris 2026-11-04）：自己挖 / 钓每次 6%，矿工队 / 钓鱼队每只 12%（属性对路 ×2）可以得到宝箱；越深越稀有：
   深度比例 p（第 1 层 0 → 最深 1）：传说宝箱 p≥50% 才有（2%→15%），超稀有 p≥20% 才有（5%→30%），稀有 15%→50%，其余是普通宝箱 ---------- */
function depthChestW(d,max){ const p=Math.max(0,Math.min(1,(d-1)/Math.max(1,max-1))); const lg=p>=.5?.02+.13*(p-.5)/.5:0, su=p>=.2?.05+.25*(p-.2)/.8:0, ra=.15+.35*p; return [0,Math.max(0,1-lg-su-ra),ra,su,lg]; }
function depthChest(d,max,ch){ if(Math.random()>=ch) return 0; const w=depthChestW(d,max); let x=Math.random(); for(let t=4;t>=1;t--){ if(x<w[t]) { S.chests=S.chests||{}; S.chests[t]=(S.chests[t]||0)+1; return t; } x-=w[t]; } S.chests[1]=(S.chests[1]||0)+1; return 1; }
function depthChestTxt(d,max){ const w=depthChestW(d,max); return [1,2,3,4].filter(t=>w[t]>0).map(t=>`${CHESTN[t].replace('宝箱','')} ${Math.round(w[t]*100)}%`).join(' · '); }

/* ---------- 经验培育（Kris 2026-11-04）：培育中心第三页。只有 1 个场地、不能升级，训练家卡片 1 星开放。
   放最多 6 只宝可梦，选 6 / 12 / 18 / 24 小时；培育完成后一次结算经验（每只每小时 XPN_H 经验 × 属性加成）。
   属性加成：场地里和它同属性的宝可梦越多越高（算它自己），每多 1 只 +20%，最多 ×2（6 只同属性）。 ---------- */
const XPN_H=200, XPN_HRS=[6,12,18,24], XPN_MAX=6, XPN_STAR=1, XPN_FR=1;   /* XPN_FR：每只每小时 +1 亲密度（Kris 2026-12-24，满级的也会加，最多 100） */
/* 经验场地（Kris 2026-11-06 给的图）：开始培育后，放进去的宝可梦出现在场地里，走来走去、跳一跳 */
const XPN_POS=[[33,55],[50,50],[67,55],[27,76],[50,80],[73,76]], XPN_POS2=[[33,45],[50,37],[67,45],[27,80],[50,87],[73,80]];   /* 第二组：场景裁短后的位置（Kris 2026-12-23） */
const XPN_ACT=['sparl','jump','sparr','run','walk','run'];   /* 训练动作：0、2 号面对面对练，1 号原地跳，3、5 号跑步，4 号走路 */
{ const st=document.createElement('style'); st.textContent=`.xpfield{position:relative;aspect-ratio:1940/487;background:url(${XPN_BG}) center 70%/100% auto no-repeat;border-radius:12px;overflow:hidden;margin:0;border:2px solid var(--line)}.xpfield .xpw{top:var(--y2)}@media(max-width:700px){.xpfield{aspect-ratio:1940/811;background-position:center;background-size:cover}.xpfield .xpw{top:var(--y0)}}
.xpfield .xpw{position:absolute;width:6.5%;transform:translate(-50%,-100%);pointer-events:none}@media(max-width:700px){.xpfield .xpw{width:9%}}
.xpfield .xpw>div{animation:xpwalk var(--w,9s) ease-in-out infinite;animation-delay:var(--d,0s)}
.xpfield .xpw img{display:block;width:100%;aspect-ratio:1;object-fit:contain;object-position:center bottom;image-rendering:pixelated;animation:xphop var(--h,2.6s) ease-in-out infinite;animation-delay:var(--d,0s);filter:drop-shadow(0 2px 0 #0003)}
.xpfield .xpw i{position:absolute;left:12%;right:12%;bottom:-6%;height:14%;border-radius:50%;background:#0003;z-index:-1}
.xpfield .xpdone{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:#fffc;border-radius:8px;padding:2px 10px;font:14px var(--pix)}
@keyframes xpwalk{0%{transform:translateX(-22%) scaleX(1)}47%{transform:translateX(22%) scaleX(1)}47.01%{transform:translateX(22%) scaleX(-1)}97%{transform:translateX(-22%) scaleX(-1)}97.01%{transform:translateX(-22%) scaleX(1)}100%{transform:translateX(-22%) scaleX(1)}}
@keyframes xphop{0%,70%,100%{transform:translateY(0)}78%{transform:translateY(-14%)}86%{transform:translateY(0)}91%{transform:translateY(-6%)}}
.xpfield .xpw.a-run>div{animation:xpwalk calc(var(--w,9s)*.45) linear infinite}.xpfield .xpw.a-run img{animation:xphop .45s ease-in-out infinite}
.xpfield .xpw.a-jump>div{animation:none}.xpfield .xpw.a-jump img{animation:xpjump 1.3s cubic-bezier(.3,0,.5,1) infinite}
.xpfield .xpw.a-sparl>div{animation:xpsparl 1.6s ease-in-out infinite}.xpfield .xpw.a-sparr>div{animation:xpsparr 1.6s ease-in-out infinite}.xpfield .xpw.a-sparl img,.xpfield .xpw.a-sparr img{animation:none}
@keyframes xpjump{0%,100%{transform:translateY(0) scale(1.08,.9)}15%{transform:translateY(0) scale(.94,1.08)}45%{transform:translateY(-38%) scale(1)}75%{transform:translateY(0) scale(1.06,.92)}}
@keyframes xpsparl{0%,55%,100%{transform:translateX(0) scaleX(-1)}68%{transform:translateX(38%) scaleX(-1) rotate(-6deg)}78%{transform:translateX(-6%) scaleX(-1)}}
@keyframes xpsparr{0%,15%,70%,100%{transform:translateX(0)}28%{transform:translateX(-38%) rotate(-6deg)}38%{transform:translateX(6%)}}
.xpfield .xpup{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);font:700 11px var(--sans);color:#fff;background:#3f9a4acc;border-radius:999px;padding:0 6px;white-space:nowrap;opacity:0;animation:xpup 3.6s ease-out infinite}@keyframes xpup{0%,60%{opacity:0;transform:translate(-50%,6px)}68%{opacity:1}90%{opacity:1;transform:translate(-50%,-14px)}100%{opacity:0;transform:translate(-50%,-18px)}}
@media (prefers-reduced-motion:reduce){.xpfield .xpw>div,.xpfield .xpw img,.xpfield .xpup{animation:none!important}}
/* 经验培育：统计栏、六宫格卡片（Kris 2026-12-23） */
.xpstat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) minmax(0,2fr);gap:10px;margin:12px 0}@media(max-width:760px){.xpstat{grid-template-columns:repeat(3,minmax(0,1fr))}.xpstat .nprog{grid-column:1/-1}}
.xpsc{background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 12px;display:flex;flex-direction:column;gap:2px}.xpsc small{font-size:12px;color:var(--ink2)}.xpsc b{font:400 22px var(--pix);color:var(--ink);font-variant-numeric:tabular-nums}.xpsc b em{font-style:normal;font-size:14px;color:var(--ink2)}
.xpg6{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}@media(max-width:760px){.xpg6{grid-template-columns:repeat(2,minmax(0,1fr))}}
.xpc{position:relative;display:grid;grid-template-columns:64px minmax(0,1fr);gap:4px 10px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 10px;font:inherit;color:var(--ink);text-align:left;min-width:0}
.xpc>img{grid-row:1/4;width:64px;height:64px;image-rendering:pixelated;object-fit:contain;background:radial-gradient(circle,#fff,#eef4e2);border-radius:10px}.xpc .xpn{font-weight:700;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.xpc small{font-size:12px;color:var(--ink2)}
.xpc .xpb{height:7px;border-radius:4px;background:#e4e7da;overflow:hidden}.xpc .xpb i{display:block;height:100%;background:linear-gradient(90deg,#6cb8f0,#3a8ad8)}
.xpc .xpf{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;border-top:1px dashed var(--line);padding-top:5px}.xpc .xpf b{color:#2d6a33}
.xpc.empty{border-style:dashed;display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:96px;cursor:pointer;background:#f7f6ee;color:var(--ink2)}.xpc.empty:hover{border-color:var(--leaf)}.xpc.empty span{font-size:26px;line-height:1}
.xpc .xpx{position:absolute;top:4px;right:4px}.xpst{border-radius:999px;padding:0 8px;font-weight:700;font-size:11.5px;white-space:nowrap;flex:none}@media(max-width:500px){.xpc{grid-template-columns:48px minmax(0,1fr);gap:3px 8px;padding:7px 8px}.xpc>img{width:48px;height:48px}}.xpst.run{background:#e3f3dc;color:#2d6a33}.xpst.done{background:#fff1c4;color:#7a5200}.xpst.max{background:#eee;color:#777}.xpst.idle{background:#f1efe6;color:var(--ink2)}`; document.head.appendChild(st); }
/* 经验场地：精灵图画布大小不一，先裁掉透明边再放进同样大小的框，每只看起来一样大（Kris 2026-11-17） */
const XPN_CROP=new Map();
function xpnCrop(){ document.querySelectorAll('img[data-xpcrop]').forEach(im=>{ const src=im.getAttribute('src'); if(im.dataset.xpcrop==='1') return; const go=()=>{ try{ if(XPN_CROP.has(src)){ im.dataset.xpcrop='1'; im.src=XPN_CROP.get(src); return; } const w=im.naturalWidth,h=im.naturalHeight; if(!w||!h) return; const c=document.createElement('canvas'); c.width=w; c.height=h; const x=c.getContext('2d'); x.drawImage(im,0,0); const d=x.getImageData(0,0,w,h).data; let t=h,b=-1,l=w,r=-1; for(let j=0;j<h;j++) for(let i=0;i<w;i++) if(d[(j*w+i)*4+3]>20){ if(j<t)t=j; if(j>b)b=j; if(i<l)l=i; if(i>r)r=i; } if(b<0) return; const cw=r-l+1, ch=b-t+1, o=document.createElement('canvas'); o.width=cw; o.height=ch; o.getContext('2d').drawImage(c,l,t,cw,ch,0,0,cw,ch); const u=o.toDataURL(); XPN_CROP.set(src,u); im.dataset.xpcrop='1'; im.src=u; }catch(e){} }; if(im.complete&&im.naturalWidth) go(); else im.addEventListener('load',go,{once:true}); }); }
const xpnField=(ms,done,F)=>`<div class="xpfield ${F&&!done?'train':''}">${ms.slice(0,XPN_MAX).map((m,i)=>{ const tr=F&&!done, x=tr&&i===0?40:tr&&i===2?60:XPN_POS[i][0], y=XPN_POS[i][1], y2=XPN_POS2[i][1], per=F?Math.round(XPN_H*(F.mult[m.uid]||1)):0; return `<div class="xpw a-${F&&!done?XPN_ACT[i]:'walk'}" style="left:${x}%;--y0:${y}%;--y2:${y2}%;--w:${8+((m.uid*7)%5)}s;--h:${2.2+((m.uid*3)%4)*.3}s;--d:-${(m.uid*13)%7}s">${F&&!done&&m.lv<100?`<b class="xpup" style="animation-delay:-${(i*.9).toFixed(1)}s">+${per}</b>`:''}<div><img src="${XPN_CROP.get(spfM(m,m.shiny))||spfM(m,m.shiny)}" data-xpcrop="${XPN_CROP.has(spfM(m,m.shiny))?1:0}" alt="${nameOf(m)}" title="${nameOf(m)} Lv${m.lv}"><i></i></div></div>`; }).join('')}${done?'<div class="xpdone">培育完成！</div>':''}</div>`;
const xpnSt=()=>{ const N=nurSt(); if(N.xp===undefined) N.xp=null; if(!N.xq) N.xq={mons:[],hrs:6}; return N; };
const xpnTys=m=>[SP[m.id][2],SP[m.id][8]].filter(Boolean);
function xpnMult(m,list){ let k=1; xpnTys(m).forEach(t=>{ const c=list.filter(x=>xpnTys(x).includes(t)).length; if(c>k) k=c; }); return Math.min(2,1+.2*(k-1)); }
const xpnBest=list=>{ const cnt={}; list.forEach(m=>xpnTys(m).forEach(t=>cnt[t]=(cnt[t]||0)+1)); const t=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]; return t?[t,cnt[t]]:null; };
const xpnOpen=()=>tcStars().n>=XPN_STAR;
/* 一键培育挑谁（Kris 2026-12-23）：同属性越多加成越高，先挑空闲宝可梦里数量最多的属性，再补第二多的……；满级的不放；同一属性里等级低的优先 */
function xpnAuto(){ let C=S.mons.filter(m=>natFree(m)&&m.lv<100).sort((a,b)=>a.lv-b.lv); const out=[];
  while(out.length<XPN_MAX&&C.length){ const cnt={}; C.forEach(m=>xpnTys(m).forEach(t=>cnt[t]=(cnt[t]||0)+1)); const inOut=t=>out.filter(m=>xpnTys(m).includes(t)).length;
    const t=Object.keys(cnt).sort((a,b)=>(cnt[b]+inOut(b))-(cnt[a]+inOut(a)))[0]; const pick=C.filter(m=>xpnTys(m).includes(t)).slice(0,XPN_MAX-out.length); if(!pick.length) break; out.push(...pick); C=C.filter(m=>!pick.includes(m)); }
  return out; }
/* 结算：按「已经过去的整小时」补发经验，到满时数为止；100 级不再加 */
function xpnSettle(silent,early){ const N=nurSt(), F=N&&N.xp; if(!F) return 0; const h=Math.min(F.hrs,Math.floor((Date.now()-F.start)/3600e3)); if(!early&&h<F.hrs) return 0; if(h<=F.done) return 0;   /* 培育完才一次结算；提前结束时按已满的小时数结算（Kris 2026-11-17） */
  const ms=F.mons.map(mon).filter(Boolean), n=h-F.done; let ups=0;
  ms.forEach(m=>{ const per=Math.round(XPN_H*(F.mult[m.uid]||1)); for(let i=0;i<n;i++){ if(m.lv>=100) break; ups+=addExp(m,per); F.g[m.uid]=(F.g[m.uid]||0)+per; }
    F.f=F.f||{}; F.fr0=F.fr0||{}; if(F.fr0[m.uid]==null) F.fr0[m.uid]=m.fr||0; const fr0=m.fr||0; m.fr=Math.min(100,fr0+n*XPN_FR); F.f[m.uid]=(F.f[m.uid]||0)+(m.fr-fr0); });
  F.done=h; save(); return ups; }
function xpnStart(){ const N=xpnSt(), q=N.xq; if(N.xp) return; if(!xpnOpen()) return toast(`训练家卡片 ${XPN_STAR} 星开放`);
  const ms=q.mons.map(mon).filter(Boolean); if(!ms.length) return toast('先放至少 1 只宝可梦');
  const bad=ms.find(m=>!natFree(m)); if(bad) return toast(`${nameOf(bad)} 在队伍里、派遣中或培育中，先换别的`);
  if(ms.every(m=>m.lv>=100&&(m.fr||0)>=100)) return toast('放进去的宝可梦都满级、亲密度也满了');
  const mult={}; ms.forEach(m=>mult[m.uid]=xpnMult(m,ms));
  N.xp={mons:ms.map(m=>m.uid),hrs:q.hrs,start:Date.now(),done:0,mult,g:{},lv0:Object.fromEntries(ms.map(m=>[m.uid,m.lv]))}; N.xq={mons:[],hrs:q.hrs};
  toast(`开始经验培育：${q.hrs} 小时，培育完成后一次结算经验和亲密度`); save(); rNursery(); }
function xpnEnd(early){ const N=xpnSt(), F=N.xp; if(!F) return; xpnSettle(true); let done=F.done>=F.hrs;
  if(!done&&!early) return; if(!done){ const h=Math.min(F.hrs,Math.floor((Date.now()-F.start)/3600e3)); if(!confirm(`现在结束经验培育？会按已满的 ${h} 小时结算经验和亲密度，剩下的 ${F.hrs-h} 小时不会再加。`)) return; xpnSettle(true,true); }
  const L=F.mons.map(mon).filter(Boolean).map(m=>({m,g:F.g[m.uid]||0,a:F.lv0[m.uid],b:m.lv,f:(F.f||{})[m.uid]||0,fr:m.fr||0}));
  N.xp=null; save(); rNursery(); xpnShow(L,done); }
/* 经验培育结果改成弹窗（Kris 2026-11-18） */
function xpnShow(L,done){ let el=$('#rwpop'); if(!el){ el=document.createElement('div'); el.id='rwpop'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); document.body.appendChild(el); el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('[data-rwx]')) el.hidden=true; }); document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!el.hidden) el.hidden=true; }); }
  const tot=L.reduce((a,x)=>a+x.g,0), totF=L.reduce((a,x)=>a+(x.f||0),0);
  el.hidden=false; el.innerHTML=`<div class="rwc"><div class="rwart">${rwArt}</div><h3 class="rwt">${done?'经验培育完成':'经验培育已结束'}</h3><div class="muted" style="text-align:center">${L.length} 只宝可梦，共 +${tot.toLocaleString()} 经验${totF?`、亲密度 +${totF}`:''}</div>
    <div class="xprs">${L.map(x=>`<div class="xpr"><img src="${spm(x.m)}" alt=""><b>${nameOf(x.m)}</b><span class="xpg">+${x.g.toLocaleString()} 经验${x.f?` · <span class="xpfr">♥ +${x.f}</span>`:''}</span><span class="xpl">Lv${x.a} → <em>Lv${x.b}</em>${x.b>x.a?` <i>↑${x.b-x.a}</i>`:''}</span></div>`).join('')}</div>
    <div class="row" style="justify-content:center;margin-top:12px"><button class="btn big" data-rwx="ok" id="rwok">知道了</button></div></div>`;
  const ok=$('#rwok'); if(ok) ok.focus(); }
function rXpNur(){
  const N=xpnSt(), F=N.xp, now=Date.now(), st=tcStars().n, ran=F?Math.min(F.hrs,Math.floor((now-F.start)/3600e3)):0;
  if(!xpnOpen()){ $('#main').innerHTML=`<section class="panel">${monBar()}<div class="card xhero xhs nuh"><div class="xart" style="background-image:url(${XART.nux})"></div><div class="xin"><h2 class="xt"><span class="xi">📈</span>经验培育</h2><div style="text-align:center;margin:14px 0"><b style="font:20px var(--pix)">训练家卡片 ${XPN_STAR} 星开放</b></div><div class="muted" style="text-align:center">你现在是 ${st} 星。完成训练家卡片上的目标就能升星。</div>${nurTabs()}</div></div><div class="card"><h2>经验场地</h2>${xpnField([],false)}</div></section>`; return; }
  if(F) xpnSettle(true);
  const info=`<div class="muted">放宝可梦训练，得到经验和亲密度。</div>`;
  /* 改版（Kris 2026-12-23）：上面训练场（裁短），中间统计栏，下面六宫格卡片 */
  const sc=(lab,val,unit)=>`<div class="xpsc"><small>${lab}</small><b>${val}${unit?`<em> ${unit}</em>`:''}</b></div>`;
  const expBar=m=>m.lv>=100?'<div class="xpb"><i style="width:100%;background:#c9c9c9"></i></div>':`<div class="xpb" title="${m.exp} / ${need(m.lv)}"><i style="width:${Math.min(100,Math.round(100*m.exp/need(m.lv)))}%"></i></div>`;
  let body;
  if(F){ const ms=F.mons.map(mon).filter(Boolean), end=F.start+F.hrs*3600e3, done=F.done>=F.hrs, pct=Math.min(100,Math.round((now-F.start)/(F.hrs*3600e3)*100)), perH=ms.reduce((a,m)=>a+(m.lv>=100?0:Math.round(XPN_H*(F.mult[m.uid]||1))),0);
    const card=m=>{ const mu=F.mult[m.uid]||1, per=Math.round(XPN_H*mu), got=F.g[m.uid]||0, mx=m.lv>=100; return `<div class="xpc"><img src="${spfM(m,m.shiny)}" alt=""><span class="xpn">${nameOf(m)} ${gSym(gOf(m))}</span><small>Lv${F.lv0[m.uid]}${m.lv!==F.lv0[m.uid]?` → <b>Lv${m.lv}</b>`:''} · ×${mu.toFixed(1)}（${per}/小时）</small>${expBar(m)}<div class="xpf">${done?`<span>已得 <b>+${got.toLocaleString()}</b> 经验${(F.f||{})[m.uid]?` · ♥ +${F.f[m.uid]}`:''}</span><span class="xpst done">完成</span>`:mx?`<span class="muted">满级 · 亲密度预计 +${Math.min(F.hrs*XPN_FR,100-(m.fr||0))}</span><span class="xpst max">满级</span>`:`<span>本轮预计 <b>+${(per*F.hrs).toLocaleString()}</b> · ♥ +${Math.min(F.hrs*XPN_FR,100-(m.fr||0))}</span><span class="xpst run">训练中</span>`}</div></div>`; };
    body=`<div class="card">${xpnField(ms,done,F)}
      <div class="xpstat">${sc('训练人数',ms.length,`/ ${XPN_MAX}`)}${sc('每小时经验',perH.toLocaleString())}${sc('训练时长',F.hrs,'小时')}${nprog(pct,done?'训练完成，可以领取经验了':`已训练 ${ran} / ${F.hrs} 小时 · 剩余 ${hms(end-now)}`,'xp',done,null,'本轮训练进度')}</div>
      <div class="xpg6">${ms.map(card).join('')}</div>
      <div class="muted" style="margin:10px 0 0;font-size:12.5px">${done?'训练完成，按「领取」结算并看每只升了几级。':`完成后统一结算经验。提前结束只按已满的整小时数结算（现在是 ${ran} 小时），剩下的时间没有经验。`}</div>
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap;justify-content:flex-end">${done?'<button class="btn" data-xpnend="1">领取</button>':'<button class="btn alt" data-xpnstop="1" title="提前结束：按已满的小时数结算经验">提前结束</button>'}${!done&&TEST&&!window.__POKEFARM_SYNC?'<button class="btn alt" data-xpnfast="1" title="开发者模式：时间往前推 1 小时">快进 1 小时</button>':''}</div></div>`;
  } else {
    const q=N.xq; q.mons=q.mons.filter(u=>{ const m=mon(u); return m&&natFree(m); }); const ms=q.mons.map(mon), best=xpnBest(ms);
    const slot=i=>{ const m=ms[i]; if(!m) return `<button class="xpc empty" data-xpnadd="${i}"><span>＋</span><small>放宝可梦</small></button>`;
      const mu=xpnMult(m,ms), per=Math.round(XPN_H*mu), mx=m.lv>=100; return `<div class="xpc"><button class="xpx" data-xpnrm="${m.uid}" aria-label="拿出 ${nameOf(m)}">×</button><img src="${spfM(m,m.shiny)}" alt=""><span class="xpn">${nameOf(m)} ${gSym(gOf(m))}</span><small>Lv${m.lv} · ${typeStr(m.id)}</small>${expBar(m)}<div class="xpf">${mx?`<span class="muted">满级，只加亲密度 ♥ +${Math.min(q.hrs*XPN_FR,100-(m.fr||0))}</span><span class="xpst max">满级</span>`:`<span>×${mu.toFixed(1)} · 预计 <b>+${(per*q.hrs).toLocaleString()}</b> · ♥ +${Math.min(q.hrs*XPN_FR,100-(m.fr||0))}</span><span class="xpst idle">待训练</span>`}</div></div>`; };
    const perH=ms.reduce((a,m)=>a+(m.lv>=100?0:Math.round(XPN_H*xpnMult(m,ms))),0);
    body=`<div class="card">${xpnField(ms.filter(Boolean),false)}
      <div class="nurbar" style="margin:10px 0 0"><span>一键培育：自动放 ${XPN_MAX} 只同属性的，然后用 <b>${q.hrs} 小时</b>开始</span><button class="btn" data-xpnone="1">一键培育</button></div>
      <div class="xpstat">${sc('训练人数',ms.length,`/ ${XPN_MAX}`)}${sc('每小时经验',perH.toLocaleString())}${sc('训练时长',q.hrs,'小时')}<div class="nprog idle"><div class="nprt"><b>选训练时长</b><span>${ms.length?`合计约 +${(perH*q.hrs).toLocaleString()}`:'—'}</span></div><div class="row" style="gap:6px;flex-wrap:wrap">${XPN_HRS.map(h=>`<button class="btn ${q.hrs===h?'':'alt'}" data-xpnh="${h}">${h} 小时</button>`).join('')}</div></div></div>
      <div class="xpg6">${Array.from({length:XPN_MAX},(_,i)=>slot(i)).join('')}</div>
      <div class="muted" style="margin:10px 0 0;font-size:12.5px">${best&&best[1]>1?`同属性最多：<b>${best[0]}</b> ${best[1]} 只 → 这些宝可梦 ×${Math.min(2,1+.2*(best[1]-1)).toFixed(1)}`:'放同属性的宝可梦一起训练，经验更多（每多 1 只同属性 +20%，最多 ×2）'}</div>
      <div class="row" style="gap:8px;margin-top:10px;align-items:center;flex-wrap:wrap;justify-content:flex-end">${ms.length?'<button class="btn alt" data-xpnclr="1">全部拿出</button>':''}<button class="btn" data-xpngo="1" ${ms.length?'':'disabled'}>开始培育</button></div></div>`; }
  $('#main').innerHTML=`<section class="panel">${monBar()}<div class="card xhero xhs nuh"><div class="xart" style="background-image:url(${XART.nux})"></div><div class="xin"><h2 class="xt"><span class="xi">📈</span>经验培育</h2>${info}${nurTabs()}</div></div>${body}</section>`; xpnCrop();
}
{ const _rn=rNursery; rNursery=function(){ if(NURPG==='xp') return rXpNur(); return _rn.apply(this,arguments); }; }
document.addEventListener('click',e=>{ const t=e.target.closest('[data-xpnadd],[data-xpnclr],[data-xpnrm],[data-xpnh],[data-xpngo],[data-xpnone],[data-xpnend],[data-xpnstop],[data-xpnfast]'); if(!t||!$('#main').contains(t)) return; const N=xpnSt(), q=N.xq, d=t.dataset;
  if(d.xpnadd!=null){ const cur=q.mons.map(mon).filter(Boolean), mu=m=>xpnMult(m,cur.concat([m])), items=S.mons.filter(m=>natFree(m)&&!q.mons.includes(m.uid)).sort((a,b)=>(a.lv>=100)-(b.lv>=100)||mu(b)-mu(a)||a.lv-b.lv);   /* 和已经放进去的同属性的排前面（加成高），满级的排最后（Kris 2026-12-23） */
    const left=XPN_MAX-q.mons.length; if(left<=0) return toast(`最多放 ${XPN_MAX} 只`);
    monPop(items,`放进经验场地（还能放 ${left} 只，可以一次选多只）`,us=>{ [].concat(us).forEach(u=>{ if(q.mons.length<XPN_MAX&&!q.mons.includes(u)) q.mons.push(u); }); save(); rNursery(); },m=>{ const L=q.mons.map(mon).filter(Boolean).concat([m]); const mu=xpnMult(m,L); return `${m.lv>=100?'满级 · ':''}放进去 ×${mu.toFixed(1)} · 亲密度 ${m.fr||0}/100`; },{multi:left}); return; }
  if(d.xpnclr){ q.mons=[]; save(); rNursery(); return; }
  if(d.xpnrm){ q.mons=q.mons.filter(u=>u!==+d.xpnrm); save(); rNursery(); return; }
  if(d.xpnh){ q.hrs=+d.xpnh; save(); rNursery(); return; }
  if(d.xpngo){ xpnStart(); return; }
  if(d.xpnone){ const L=xpnAuto(); if(!L.length) return toast('没有能放的宝可梦（满级的不放）'); q.mons=L.map(m=>m.uid); xpnStart(); return; }
  if(d.xpnend){ xpnEnd(false); return; }
  if(d.xpnstop){ xpnEnd(true); return; }
  if(d.xpnfast&&N.xp){ N.xp.start-=3600e3; xpnSettle(); rNursery(); return; }
 });
setInterval(()=>{ try{ if(!(S&&S.nur&&S.nur.xp)) return; xpnSettle(true); if(typeof tab!=='undefined'&&tab==='nursery'&&NURPG==='xp'&&document.visibilityState==='visible'&&$('#mpick').hidden) rNursery(); }catch(e){} },30000);
setTimeout(()=>{ try{ xpnSettle(true); }catch(e){} },1500);


/* ---------- 小智版甲贺忍蛙 · 牵绊变身（Kris 2026-11-04）：按第 7 代（太阳 / 月亮）的规则。
   带「牵绊变身」特性的甲贺忍蛙（宝可梦身上记 bb:1，只会是雄性）在战斗中用招式打倒对手后，当场变成小智版甲贺忍蛙：
   攻击 145、特攻 153、速度 132；「飞水手里剑」威力 15 → 20，而且固定连打 3 下。一场只变一次，战斗结束变回原样（和 Mega 一样）。
   怎么拿：抽宝可梦（常驻 / 活动）抽到呱呱泡蛙时，有 BB_P 的几率带「牵绊变身」特性，进化后一直保留。 ---------- */
const BB_P=.05, BB_LINE=[656,657,658];
/* 抽宝可梦抽到「超稀有」时，有 BB_P 的几率换成带「牵绊变身」的呱呱泡蛙（算超稀有）；活动卡池只有水 / 恶系的周才会出 */
function bbRoll(id,eid){ if(!SP[id]||SP[id][3]!==3||SP[id][10]>=2) return false; if(eid&&typeof evTypes==='function'&&!evTypes(eid).some(t=>t==='水'||t==='恶')) return false; return Math.random()<BB_P; }
(function(){ const P='data:image/png;base64,';
  SP[10117]=['甲贺忍蛙','Ash-Greninja','水',4,72,145,67,132,'恶',7,0];   /* 稀有度 4：和超级进化一样只在战斗里出现，不进任何卡池 / 野外 */ BASE6[10117]=[72,145,67,153,71,132]; BST[10117]=640; GR[10117]=0; WT[10117]=40; LS[10117]=LS[658];
  SPR[10117]=P+'iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAAWlBMVEUAAAAQEBAYM1wmVZUoLDU+esxm2f+AM0CDGhW/TGDdKSXyeY34+Pj/sr////8QEBAYM1wmVZUoLDU+esxm2f97KC6/TGC/sWm/v7/dKSXyeY34+Pj/sr//8KYRuglPAAAAD3RSTlMAAAAAAAAAAAAAAAAAAAAnp8O0AAAEqElEQVR42u3W62KiSBDF8YAzubHxVNm0osT3f82t05VadNZbM3z07HVu/x+0hvhSseeee+659Z+T9UObAzQN+5eBtm38fwDMBZpfVwDmf68az282fwdIkkt57zPP/qKA59lnnv15APsGSFJcyFvf8+wvA7yXI885W976nmd/IeD9s2F+vwf7kWd/JsC+AZIMAPsGWN76keeg1wAR4T8PAGqA9YHsfeZj6K8BvDD7J8lVQHUCepS8Dc0q8tG/BIhYWpNNcQ2QXvU/oO9LPvd4PetfBpjnP+xfBSgY0bxKAbxvEHDWX528e/+XFwHYvwI00pMAgehTOOknPf3iOD8ckeNxx/x14BeFZIBO/QkA+dLm+LUnXOJK3vpiuwq4YIP1ObFNAEb2S5vz9qXJLaAI8H5WvvEk+v04JmXcr30Yx9EFTHsAaCSAnBOn2AB+PqN63frjMAwFUOAkBB4vbgENYIIDexd4B8DIA2Kdsx9R4AX/Wbv1LuINgDEQKP84wFlT25VPCgBc+bK9BTS/gHH4uQFwPCIbyn76ymOnLexXAG3TgJeavT/wHOAAje2WhFjfx3wl8A+sMwRgfXYRfRO2lueEq31cNzbAgMGB/cC+Aft96Rsg4g+bed8y+Sh96wAQKAYBDOAPXdBEgPlqgP3G+l9d50DmLfDyB3+ReT6Y+jPv4O3rq8MGBFTNwH40xfMBsD8HoGA38IUNgeyv5Dh4/7A9RF+2mAdwPCEA2QHZHXfjuAEoHA4FECH0V0CXD1sCIkebHdPhABQAlu+wpfD29jYLaLqu+8iHbwMk6kwfOIg0zYcL6Lo3rhr46NqWQI46896H8vOKC7ypjqsDKNjj3oBvr8flc1kVI4UGLlL4mgOY8F3m+alvAIV1CDnX30HL/sqBszz7BPofIX66DvC8jQLr3smeJxDf9EPgrz0OtKzbRDTnrY0B224n0beNLoD5CoP9yJfnZfZZWnY/AhIBnhJHocKw/qqM+SJgJWD6BFC1/shT4vLhdPeIduo7AH7KKwIB9vkQ1cRjCuGcuC348TTRh8XEWhSIBLDmTbjAVQglz37kDegpiPcDCCIEI74PfM89ALSAKutYtzbhC5qgcg6QSJPwQoLC913AP0spGH+1EehlBcV0QiFoCHya5mKwfxsQ/6yW8Jt1Ww+fQgM4I9QBLnMv9wCrG5HAerLFwYgolwRoT4hEgcBja1sI+5rAegAc+H/+Q+DsnLTqG451RKzPNA3BBNAzgy/uiaFVAAWfHI+gpQiAcWHeNxFVQLsCoq+AFiCEODgi/BFmAatCAChVIPrr8qk6BAJJEUDtytXq6fDiI8ARoFCdDoDChf4kOKBYBPBMAEsIgtM+GLks6ExBFFDxOvMXAbHNB2wCRP2SIKNNME8QvXG6oqU/jNwAxSzh1lvQH0qs2wxQLAxQUGGfE9GZglz/YzBg+AGgNix5CxxgAjcSmCfcBEjA8tZHCMsCXLyNnQBqBZWa3yvVBG+hAjjuSNiWB9g3gELFiyFSHpXcA30bbHIfEB/zBLhHgXjZ7xzL2VTv38C17nVgdxRxiH9s6cFWX68cAV22Xn+ky++555577l8bcOlOr56qtwAAAABJRU5ErkJggg=='; SPRS[10117]=P+'iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAAM1BMVEUAAAD///8QEBAXHh0nMC8oLDU8RkRm2f97KC6/TGC/sWm/v7/dKSXyeY34+Pj/sr//8KbjX3XsAAAAAnRSTlMAAHaTzTgAAAQASURBVHja7dbruqpGEIThWN0OoyjL+7/adE1BekkiE8T9z8r5sL8XRx5Yf3333Xff7dhpPTsdWR+wDgDgTwLA+XwMsGLbefU/Dyiv/hHAimMjz/5HgVpr5rN/FMj87YbMq38MsBIAlv5NfeY1+KuumbU/+oALAKr6ymsYXgG8sPij2EvAPYEByqt/7vfNIu0l5ngF2NAIAcPQ8nXAc5/Ai7wVzl8CFBphDVA/IKDXz7wZgJdHRIEECCx9Cr/6xV8fjtnjccX2XUShwN2znwDIr9qmK1c++hbbACQMUP9msQQwPfWzvZ5tABKgfnXeeLb0h2kqnvlxmiYJyHUBCQJqLZzjDOh8puxP4zg2wIFTDnB3bAJACAJuEsDLx/T7gOKfKPCC8R/voi0AjIFA+0MAF828/gaAfdv9LAKmcf4A4Io3AG1z3wsA2manvQB4qVX9kecAATQuFxIWfU75vQCiMy5A9NnF0g/hYuaccVncASCAUcBtZD+A222+/sjrYXPklQmAQDMIYAT/UYKelkffaAIqPwIvf9SXzPNB9g8AOIOAexi4TaEovwA4HQNwJlD1TU6j+vfLfenbBQcBoAqw6+M6TWeAwv3eADNCx46o3i8EzB6xWuv9DjQAvPFxoXAQ+AnAljrTdw668SUcBarqys99h59mgR/qEPCz1HX5XHXH5AtA8E2Awk+b8tkP4Emo9RjwlK8uYJiF5V+/BUhgXZ2qPIFhSGH5b/sBM6/1onyNXa+W/WGSAObT2AHMz8uqmbtdZwGFAE+Jk7A2+gDzTcDJ0NIJuA9DvplrAs3oA9nXE9OGJhBgn//KC49pEVZEH8g+2I8WBSILcHIfUlh/iD5gmecHoGDqL4CIFIL4ueue7gOAO+sQxi+0wG0F8JxSIBFGrAvoZylVBMTsBEee0CJ4CiRo9L8D089qBa0eG6A5PIEkmpBG/y6yqAdRwHqJ2dw1/U0xPBFFQq4HwNj3AtYFaODf6R+Bp3PyfUAxs+gzTcOQAL0w+OUiDd8FUNDs8QAtxwIwbsxrePelDyx9B1zALCwHR4T/hLcAEUALA0sfJzD4j6AnyXuAzonlHFZPEQIUDgApqJ9Czh0Hgewn0Bf6gOF3HxlZC8LfABxwUz3zK8Bi7wMxA7L+b8GmmEHCfmDjdM1bf5y4EQ7sBDjbugX1UNJjl4DjwwAFN/Y5M3fsBijYawEBjDMAj+EdYOv+AELgJgGOfQCFTYAE2qsJSOGTALfcxiKAPQAFtw6QMzcjsQ8ojh3A49oI4E8A5gFQ4PD/f7p2B9fvt27M+oBpzBPg+kB2u0fUujl3oN9fdbvA9WEmqF/f/9JHrFM/BnDWeZsfBnSknwX6++677777GwUASL5xc9S3AAAAAElFTkSuQmCC'; SPB[10117]=P+'iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAALVBMVEUAAAD///8QEBAYM1wmVZUoLDU+esxm2f97KC6/TGC/sWndKSXyeY34+Pj/sr98uutJAAAAAnRSTlMAAHaTzTgAAAOGSURBVHja7dbRcuI6EIThVU9nJIi97/+4RxrLaUzlkMHhbumqXKXq/zDCZf9577333vvXVh4MZg/+iXLYKYD+/wQ+8AtAgoiXAhJEvBaQcE8IkHAKkCAC7bUAGUIsCHy2E4CZxd83QJUwiA5IwMcQEoC5e/x9BxwEKxLywN7XSR4A3wUYaQNw3/oBkBmAGH+giOMlhFAdNFR8ekUp8NoBstqPQAFAA65XUISAWwG11vZZK+C1gqzVUod8vXIsBBE74FPozRqA17GRr4YEYGbXScCCGDteQgh1Cm0I4dkHUofM43xsIlZD0CWE7mZ19hNA9PE1u0UGsK4+hZFn38hHPwdEvmiALqQLq76kbWbrGn3kgIKZ16AvKz7syshf+hYzr3UIRiAHaEch5uY914U26svC+fFXI3UrZwENIqLovIyRPR0C2+jjNCCCFp+4AyBrrAtcltY6ADsBiNgQiypBr3Nr7y9/l/aB9RygQQDr17hcNgFjZwANrV1C0JxYujDWdMwngfjx2F3fHdivQed8CmjtMsaqke404nLpwN927gqUj9HVp7sb+xDA0lBOAq21/iX0PMBv+lNYWjkDtK0eAAqVH33yV0BTfPSh/pipT7NxzngK2NvqF/XH3Ix6aJgtlwygfBybhtFf6+3s7qmEkgdarys/r57rBFhjLiENqH/MR7+um0CrsVVAEGZ5QPkx7E/8AIgprFMAReSAdsxv/XVrkgWkbZqHAEAPvWeBtuUL6wD07mjb1zWA8fQUYU8BremNaATJsgO2HwPun0l5QHcmI+aRD8Dmt6S3ORFmDwEJ7diPj78Ltj+f9T4qwi1xH7TIq6+8AK8CRITwI6DpnfcISBi7+49bClCfh77ZLgSwKxuw7QmAd3kzIwOYgodQ4y4DnwZYnYe6z3sX2AXzkd+Imc+fASup/MgxBk7CBuDVt9FyP1PtNs9a9YiJ+i6QnADN7ORD3+i3/XjXKyEEEIRu5OcB85iAbSEMQLMEkOkL0M4DUF+AhBNAti/hd4ApL2AO+DUAIzX1RUwDduZXpL4ATUYwZwDwcV+D+mkg3z8BAOpbpm/q5wBi9k3HiJK4gDwAVRErDwb1swAx89rLAUPJDtFPArp7kO8/BYBzDiANxJ4E6O4ZARbn5e6W/opiZALQ+zW2JYBb6Mf+4Wb0PmSA/HA7ozvzwEmu/Hnx3nvvvffe+w/IyjwGnR9VdAAAAABJRU5ErkJggg=='; SPBS[10117]=P+'iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAALVBMVEUAAAD///8QEBAXHh0nMC8oLDU8RkRm2f97KC6/TGC/sWndKSXyeY34+Pj/sr+SAXm6AAAAAnRSTlMAAHaTzTgAAAOGSURBVHja7dbRcuI6EIThVU9nJIi97/+4RxrLaUzlkMHhbumqXKXq/zDCZf9577333vvXVh4MZg/+iXLYKYD+/wQ+8AtAgoiXAhJEvBaQcE8IkHAKkCAC7bUAGUIsCHy2E4CZxd83QJUwiA5IwMcQEoC5e/x9BxwEKxLywN7XSR4A3wUYaQNw3/oBkBmAGH+giOMlhFAdNFR8ekUp8NoBstqPQAFAA65XUISAWwG11vZZK+C1gqzVUod8vXIsBBE74FPozRqA17GRr4YEYGbXScCCGDteQgh1Cm0I4dkHUofM43xsIlZD0CWE7mZ19hNA9PE1u0UGsK4+hZFn38hHPwdEvmiALqQLq76kbWbrGn3kgIKZ16AvKz7syshf+hYzr3UIRiAHaEch5uY914U26svC+fFXI3UrZwENIqLovIyRPR0C2+jjNCCCFp+4AyBrrAtcltY6ADsBiNgQiypBr3Nr7y9/l/aB9RygQQDr17hcNgFjZwANrV1C0JxYujDWdMwngfjx2F3fHdivQed8CmjtMsaqke404nLpwN927gqUj9HVp7sb+xDA0lBOAq21/iX0PMBv+lNYWjkDtK0eAAqVH33yV0BTfPSh/pipT7NxzngK2NvqF/XH3Ix6aJgtlwygfBybhtFf6+3s7qmEkgdarys/r57rBFhjLiENqH/MR7+um0CrsVVAEGZ5QPkx7E/8AIgprFMAReSAdsxv/XVrkgWkbZqHAEAPvWeBtuUL6wD07mjb1zWA8fQUYU8BremNaATJsgO2HwPun0l5QHcmI+aRD8Dmt6S3ORFmDwEJ7diPj78Ltj+f9T4qwi1xH7TIq6+8AK8CRITwI6DpnfcISBi7+49bClCfh77ZLgSwKxuw7QmAd3kzIwOYgodQ4y4DnwZYnYe6z3sX2AXzkd+Imc+fASup/MgxBk7CBuDVt9FyP1PtNs9a9YiJ+i6QnADN7ORD3+i3/XjXKyEEEIRu5OcB85iAbSEMQLMEkOkL0M4DUF+AhBNAti/hd4ApL2AO+DUAIzX1RUwDduZXpL4ATUYwZwDwcV+D+mkg3z8BAOpbpm/q5wBi9k3HiJK4gDwAVRErDwb1swAx89rLAUPJDtFPArp7kO8/BYBzDiANxJ4E6O4ZARbn5e6W/opiZALQ+zW2JYBb6Mf+4Wb0PmSA/HA7ozvzwEmu/Hnx3nvvvffe+w/IyjwGnR9VdAAAAABJRU5ErkJggg==';
  if(typeof PAB!=='undefined') PAB[10117]=[210,0,0];
  /* 飞水手里剑：原作 X / Y 是甲贺忍蛙 Lv36 学会，太阳 / 月亮以后是进化时学会。两种都给：进化时学会，升到 Lv36 也会学（没经过进化得到的甲贺忍蛙也学得到） */
  if(LS[658]&&!LS[658].some(x=>x[0]===36&&x[1]===594)){ LS[658].push([36,594]); LS[658].sort((a,b)=>a[0]-b[0]); }
})();

});
__PART('28-moves-more#2',function(){
const ZY_COST=5, ZC_DROP={sign:[1,1,1],ex:[.3,1,2],boss:[1,3,3]};   /* [几率, 最少, 最多] */
const zyIs=id=>id===718||id===10181;
const zcOn=()=>(S.mons||[]).some(m=>zyIs(m.id));   /* 要先拥有基格尔德，细胞才会掉落 */

});
