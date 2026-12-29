/* 我的宝可梦牧场 · 超级进化挑战、传说挑战改版、标题画面
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('38-extra#1',function(){
/* ---------- 野外卡片的宝可梦图大小一致（Kris 2026-12-05）：样子这些图是 96×96 四周留很多空白，普通的图刚好裁到边，放在一起看起来特别小。
   用对战画面原本的 spTrim（裁透明边）把卡片上的图也裁一下 ---------- */
/* 2026-12-24：原本只在野外页裁，矿洞 / 钓鱼池「遇到的宝可梦」没裁，第一世代那种四周留白的图就特别小；改成卡片的图一载入就裁，每个用 wildCard 的地方都一样大 */
function wcTrim(img){ try{ if(img.dataset.trim) return; img.dataset.trim=1; const t=spTrimB(img); if(t) img.src=t; }catch(e){} }
/* 种族值里会加努力值的那项：不用星星，字换颜色（Kris 2026-12-05） */
{ const st=document.createElement('style'); st.textContent='.md-evst{color:#e0752d!important;font-weight:700}html.dark .md-evst{color:#ffb070!important}'; document.head.appendChild(st); }
/* ---------- 超级进化挑战（Kris 2026-12-05，对战）：每一种超级进化（含原始回归）一关，对手是游戏 / 动画里用那只 Mega 的训练家，只带那一只，开场就超级进化。
   跟传说宝可梦挑战一样：成为那个训练家所属地区的冠军后开放；全部 Lv75。
   神兽 / 幻兽（超梦、拉帝亚斯 / 拉帝欧斯、盖欧卡 / 固拉多、烈空坐、席多蓝恩、达克莱伊、基格尔德、蒂安希、玛机雅娜、捷拉奥拉）不算在这里（Kris 2026-12-24），
   它们的超级石改成在珍宝阁第一次抽到时送（lgMegaGift）。
   第一次打赢送那只宝可梦的超级石；全部打赢再送一份大奖励和称号「超级进化大师」。
   同一种宝可梦同一颗石头的不同样子（超能妙喵公母、玛机雅娜、米立龙）只算一关 ---------- */
const MGC_TR={10033:'Red',10034:'Alain',10035:'Red',10036:'Red',10090:'Koga',10073:'Blue',10304:'Lt. Surge',10305:'Iono',10278:'Opal',10037:'Sabrina',10279:'Erika',10071:'Will',10038:'Agatha',10039:'Whitney',10280:'Misty',10040:'Viola',10041:'Crasher Wake',10042:'Grant',10281:'Lance',
  10282:'Gardenia',10283:'Clair',10045:'Jasmine',10072:'Brock',10046:'Bugsy',10047:'Aaron',10284:'Falkner',10048:'Karen',10049:'Roark',10065:'Ash',10050:'Flannery',10064:'Nessa',10051:'Diantha',10066:'Phoebe',10052:'Poppy',10053:'Byron',10054:'Maylene',10055:'Wattson',10070:'Piers',
  10087:'Blaine',10067:'Winona',10056:'Fantina',10306:'Tate & Liza',10057:'Sidney',10307:'Grimsley',10074:'Glacia',10089:'Drake',10076:'Steven Stone',10308:'Kahili',10088:'Lenora',10058:'Cynthia',10309:'Iris',
  10059:'Korrina',10310:'Chuck',10060:'Candice',10068:'Wikstrom',10285:'Wulfric',10286:'Alder',10287:'Clay',10069:'Cilan',10288:'Burgh',10289:'Marshal',10290:'Elesa',10291:'Shauntal',10313:'Ryme',10292:'Ramos',10293:'Lucian',10294:'Ash',10295:'Kabu',10296:'Valerie',
  10314:'Olympia',10297:'Nanu',10298:'Siebold',10299:'Drasna',10300:'Brawly',10315:'Hala',10316:'Kukui',10302:'Drayden',10303:'Bea',10320:'Brassius',10321:'Geeta',10322:'Kofu',10325:'Grusha'};
const MGC_TRZH=(()=>{ const a={}; const w=o=>{ if(Array.isArray(o)) o.forEach(w); else if(o&&typeof o==='object'){ if(o.en&&o.zh) a[o.en]=o.zh; Object.values(o).forEach(w); } }; w(TR); return a; })();
const MGC_RW_ALL={coins:50000,stars:2000,items:{candy:20}};
let mgcTab=0;
const mgcList=()=>{ const seen=new Set(), L=[]; Object.keys(MEGA).map(Number).filter(b=>SP[b][10]<2).forEach(b=>(MEGA[b]||[]).forEach(f=>{ const k=b+':'+(FORM_STONE[f]||f); if(seen.has(k)) return; seen.add(k); L.push({f,b}); })); return L; };
/* 地区跟着训练家走（Kris 2026-12-18：艾岚的超级喷火龙 X 应该在卡洛斯）：训练家在哪个地区的道馆 / 四天王 / 冠军里就算哪里；不在名单里的（赤红、艾岚、艾莉丝、小智）另外写；都找不到才按宝可梦的世代 */
const MGC_TRREG=(()=>{ const a={}; TR.regions.forEach((R,i)=>{ const w=o=>{ if(Array.isArray(o)) o.forEach(w); else if(o&&typeof o==='object'){ if(o.en&&a[o.en]==null) a[o.en]=i; Object.values(o).forEach(w); } }; w(R); });
  const ix=n=>TR.regions.findIndex(r=>r.region_zh===n); Object.assign(a,{Red:ix('关都'),Alain:ix('卡洛斯'),Iris:ix('合众')}); return a; })();
const MGC_FREG={10065:'丰缘',10294:'卡洛斯'};   /* 小智：超级蜥蜴王在丰缘、超级甲贺忍蛙在卡洛斯 */
const mgcRegion=(b,f)=>{ const zh=MGC_FREG[f]; if(zh){ const i=TR.regions.findIndex(r=>r.region_zh===zh); if(i>=0) return i; } const t=MGC_TR[f], i=t!=null?MGC_TRREG[t]:null; if(i!=null&&i>=0) return i; return Math.max(0,Math.min(TR.regions.length-1,(SP[b][9]||1)-1)); };
const mgcLv=b=>75;
const mgcRec=f=>((S.mgc||{})[f])||{};
const mgcAllDone=()=>mgcList().every(x=>mgcRec(x.f).c);
const mgcRw=f=>{ const st=FORM_STONE[f]; return st&&ITEMS[st]?{items:{[st]:1}}:{coins:5000}; };
const mgcTr=f=>{ const en=MGC_TR[f]||''; return {en,zh:MGC_TRZH[en]||'神秘训练家'}; };
function mgcFight(f,go){ const x=mgcList().find(o=>o.f===f); if(!x) return; const ri=mgcRegion(x.b,x.f); if(!lgcOpen(ri)) return toast(`先成为${TR.regions[ri].region_zh}冠军`);
  if(!go) return mgcPreview(x);   /* 先看对手资料、奖励、规则、调整出战队伍，再开始（Kris 2026-12-19） */
  const lv=mgcLv(x.b), t=mgcTr(f), fo={id:x.b,lv,mv:initMoves(x.b,lv).slice(-4),...(abHid(x.b)?{ab:2}:{})};
  startBattle({kind:'npc',tag:'超级进化挑战',title:`超级进化挑战 · ${t.zh} 的 ${SP[x.b][0]}`,foe:{...fo},foes:[fo],reward:null,bossFm:{k:'mega',f},av:trAv(t,f),
    onWin:()=>{ S.mgc=S.mgc||{}; const r=S.mgc[f]=S.mgc[f]||{}; r.n=(r.n||0)+1; let msg; if(!r.c){ r.c=1; r.d=today(); const R=mgcRw(f); give(R); msg=`第一次打赢 ${t.zh} 的 ${SP[f][0]}！奖励：${rtext(R)}`; } else msg=`打赢了 ${t.zh} 的 ${SP[f][0]}（奖励已经领过了）`;
      if(!S.mgcAll&&!S.sq.mgcall&&mgcAllDone()) msg+='。超级进化挑战全部通关！到「每日 → 里程碑」领取大奖励';
      save(); return msg; } }); }
const mgcPrimal=f=>f===10077||f===10078;
const mgcGm=f=>mgcPrimal(f)?'原始回归':'超级进化';
const mgcStone=f=>{ const st=FORM_STONE[f]; return st&&ITEMS[st]?st:null; };
let mgcOnlyNew=(()=>{ try{ return localStorage.getItem('ose.ranch.mgcNew')==='1'; }catch(e){ return false; } })();
/* 一关的卡片：左训练家、中间 Mega 宝可梦（主角）、右首通奖励；右上角状态，底下地区 · 关卡 + 按钮 */
function mgcItem(x,no,open){ const r=mgcRec(x.f), t=mgcTr(x.f), R=mgcRw(x.f), st=mgcStone(x.f), ty=[SP[x.f][2],SP[x.f][8]].filter(Boolean), c1=TYC[ty[0]]||'#7ac74c', c2=TYC[ty[1]||ty[0]]||c1;
  const stt=!open?['未解锁','lk']:r.c?['已通关','ok']:['未挑战','go'];
  return `<div class="mgcc ${stt[1]}" style="--c1:${c1};--c2:${c2}"><span class="chst ${stt[1]}">${stt[0]}</span>
    <div class="mgch"><b>${t.zh}</b> 的 <b>${SP[x.f][0]}</b></div>
    <div class="mgcb">
      <div class="mgtr"><div class="mgtri">${trAv(t,x.f)}</div><small>训练家</small><b>${t.zh}</b></div>
      <div class="mgmon"><span class="mgmk">${mgcGm(x.f)}</span><img class="sptrim" src="${spf(x.f,false)}" alt="${SP[x.f][0]}"><div class="mgty">${ty.map(y=>`<span class="gty" style="background:${TYC[y]||'#888'}"><span style="display:inline-flex">${tyIcon(y,13)}</span>${y}</span>`).join('')}</div><small>Lv${mgcLv(x.b)} · 开场${mgcGm(x.f)}</small></div>
      <div class="mgrw ${r.c?'got':''}"><div class="mgrwi">${st?iImg(st,40):coinIcon(34)}</div><small>首次通关</small><b>${st?ITEMS[st][0]:rtext(R)}</b><span class="mgrws">${r.c?'已领取':'未领取'}</span></div>
    </div>
    <div class="mgcf"><span class="muted">地区：${TR.regions[mgcRegion(x.b,x.f)].region_zh} · 关卡 ${no}${r.n?` · 打赢 ${r.n} 次`:''}</span><button class="btn ${r.c?'alt':''}" data-mgc="${x.f}" ${open?'':'disabled'}>${!open?'🔒 未解锁':r.c?'再次挑战':'挑战'}</button></div></div>`; }
/* 挑战的通关进度和大奖励放在「里程碑 → 战斗挑战」（Kris 2026-12-29）：超级进化挑战、传说宝可梦挑战（9 个地区 + 全部）、霸主宝可梦挑战；到里程碑领取。
   S.mgcAll：以前打完最后一关会自动送，已经送过的算已领取 */
const lgcAllStat=()=>TR.regions.map((r,i)=>lgcStat(i)).reduce((a,x)=>({beat:a.beat+x.beat,tot:a.tot+x.tot}),{beat:0,tot:0});
const mgcDoneN=()=>mgcList().filter(x=>mgcRec(x.f).c).length;
const CHMS={mgc:{ic:()=>FORM_STONE[10034],go:()=>{ try{ localStorage.setItem('ose.ranch.arenaTab2','99'); }catch(e){} go('arena'); }},lgca:{go:()=>go('lgc')},ttma:{go:()=>go('ttm')}};
{ const add=(id,g,n,t,r,cur)=>{ SQ_G[g]=cur; if(!SQ.some(q=>q.id===id)) SQ.push({id,type:'f',g,n,t,tl:1,r}); };
  add('mgcall','mgc',mgcList().length,'超级进化挑战全部通关',MGC_RW_ALL,mgcDoneN);
  add('ttmall','ttma',TTM.length,'击败全部霸主宝可梦',{coins:20000,stars:500,items:{candy:10}},()=>TTM.filter(t=>((S.ttm||{})[t[0]]||{}).c).length);
  TR.regions.forEach((r,i)=>{ CHMS['lgc'+i]={go:()=>{ lgcTab=i; go('lgc'); }}; add('lgcr'+i,'lgc'+i,lgcStat(i).tot,`${r.region_zh}传说全部击败`,{coins:5000,stars:200},()=>lgcStat(i).beat); });
  add('lgcrall','lgca',lgcAllStat().tot,'全地区传说全部击败',{coins:50000,stars:2000,items:{candy:20}},()=>lgcAllStat().beat); }
function mgcCard(){
  const L=mgcList(), RR=TR.regions, ri=mgcTab, sub=L.filter(x=>mgcRegion(x.b,x.f)===ri), done=L.filter(x=>mgcRec(x.f).c).length, open=lgcOpen(ri);
  const shown=mgcOnlyNew?sub.filter(x=>!mgcRec(x.f).c):sub, sd=sub.filter(x=>mgcRec(x.f).c).length;
  return `<div class="card mgcwrap" id="mgccard">
    <div class="row cbn" style="justify-content:space-between;--bg:url(${XART.arena})"><h2 style="margin:0">超级进化挑战${mgcAllDone()?' <span class="tag r4">全部通关</span>':''}</h2></div><div class="muted" style="margin-top:6px">成为地区冠军后开放，第一次打赢送那只宝可梦的超级石。</div>
    <div class="mgsec"><b>选择挑战地区</b></div>
    <div class="lgregs mgregs" role="tablist" aria-label="选择挑战地区">${RR.map((r,i)=>{ const n=L.filter(x=>mgcRegion(x.b,x.f)===i), d=n.filter(x=>mgcRec(x.f).c).length, op=lgcOpen(i); return n.length?`<button type="button" role="tab" class="lgreg${mgcTab===i?' on':''}${d===n.length?' full':''}${op?'':' lock'}" data-mgct="${i}" aria-selected="${mgcTab===i}"><b>${op?'':'🔒 '}${r.region_zh}</b><small>${d}/${n.length} 已通关</small></button>`:''; }).join('')}</div>
    <div class="reghead mgrh"><b>${RR[ri].region_zh}</b><span class="muted">已通关 ${sd}/${sub.length}</span><label class="mgnew"><input type="checkbox" id="mgcnew" ${mgcOnlyNew?'checked':''}> 仅显示未通关</label></div>
    ${open?'':`<div class="chwarn">未开放：要先成为${RR[ri].region_zh}冠军</div>`}
    <div class="mglist">${shown.map(x=>mgcItem(x,sub.indexOf(x)+1,open)).join('')||'<div class="muted" style="padding:14px;text-align:center">这个地区的关卡全部通关了 🎉</div>'}</div>
  </div>`; }
/* 挑战前的资料弹窗：对手、首通奖励、规则、出战队伍 */
function mgcPreview(x){ const t=mgcTr(x.f), r=mgcRec(x.f), st=mgcStone(x.f), ri=mgcRegion(x.b,x.f), ty=[SP[x.f][2],SP[x.f][8]].filter(Boolean), lv=mgcLv(x.b), sub=mgcList().filter(o=>mgcRegion(o.b,o.f)===ri); B=null; D=null;
  $('#battle').innerHTML=`<div class="grpv chpv mgpv" style="--c1:${TYC[ty[0]]||'#7ac74c'};--c2:${TYC[ty[1]||ty[0]]||'#7ac74c'}"><div class="chpvh"><div><small class="chk">MEGA · ${TR.regions[ri].region_zh} · 关卡 ${sub.findIndex(o=>o.f===x.f)+1}</small><h2>超级进化挑战 <span class="chtag">BOSS 战</span></h2><div class="muted">${t.zh} 的 ${SP[x.f][0]}${r.c?' · 已通关':''}</div></div><button class="btn alt" id="mgpx">关闭</button></div>
    <div class="mgpvb"><div class="mgtr"><div class="mgtri">${trAv(t,x.f)}</div><small>训练家</small><b>${t.zh}</b></div><span class="charr" aria-hidden="true">›</span>
      <div class="mgmon big"><span class="mgmk">${mgcGm(x.f)}</span><img class="sptrim" src="${spf(x.f,false)}" alt="${SP[x.f][0]}"><b>${SP[x.f][0]}</b><div class="mgty">${ty.map(y=>`<span class="gty" style="background:${TYC[y]||'#888'}"><span style="display:inline-flex">${tyIcon(y,13)}</span>${y}</span>`).join('')}</div><small>Lv${lv} · 开场${mgcGm(x.f)}</small></div></div>
    <div class="chpvg">${chRules([`对手只带 ${SP[x.b][0]} 一只，开场自动${mgcGm(x.f)}`,'获胜后记录通关进度',st?'第一次打赢获得专属的超级石':'第一次打赢获得金币奖励','首次奖励只能领一次，之后可以随时再挑战','全部关卡通关后，到「里程碑」领取大奖励'])}
      <div class="chrwbox"><b>首次通关奖励</b>${r.c?'<div class="muted">首次奖励已领取</div>':`<div class="chrwl">${st?iImg(st,30):coinIcon(22)}<span><b>${st?ITEMS[st][0]:rtext(mgcRw(x.f))}</b>${st?' ×1':''}</span></div>`}<div class="muted">再次挑战没有奖励</div></div></div>
    ${chTeamEd(false)}
    <div class="chgo"><button class="btn big" id="mgpgo" data-chgo="开始挑战" ${chTeOK(false).usable?'':'disabled'}>开始挑战</button></div></div>`;
  $('#modal').hidden=false; try{ trimImgs('.mgpv .sptrim'); }catch(e){}
  $('#mgpx').onclick=()=>{ $('#modal').hidden=true; render(); };
  $('#mgpgo').onclick=()=>{ $('#modal').hidden=true; chTeSel=null; window.__tpOnce=1; mgcFight(x.f,true); window.__tpOnce=0; }; }
function mgcRe(){ const c=document.getElementById('mgccard'); if(c){ __morphEl(c,mgcCard()); mgcBind(); } }   /* 对比着改，不整块换（Kris 2026-12-27） */
function mgcBind(){ document.querySelectorAll('[data-mgct]').forEach(b=>b.onclick=()=>{ mgcTab=+b.dataset.mgct; mgcRe(); }); { const c=$('#mgcnew'); if(c) c.onchange=()=>{ mgcOnlyNew=c.checked; try{ localStorage.setItem('ose.ranch.mgcNew',mgcOnlyNew?'1':'0'); }catch(e){} mgcRe(); }; } document.querySelectorAll('[data-mgc]').forEach(b=>b.onclick=()=>mgcFight(+b.dataset.mgc)); try{ trimImgs('#mgccard .sptrim'); }catch(e){} }
{ const _ra=rArena; rArena=function(){ const r=_ra.apply(this,arguments); try{ const sec=document.querySelector('#main section.panel'); if(sec&&!document.getElementById('mgccard')) sec.insertAdjacentHTML('beforeend',mgcCard()); if(sec) mgcBind(); }catch(e){ console.warn(e); } return r; }; }
/* ===== Z 变化招式（Kris 2026-12-09）：带着跟变化招式同属性的 Z 纯晶（通用的那 18 种），开启 Z 力量后用变化招式，会先得到 Z 力量的追加效果，再照常使用那个招式（照原作第七世代的表）。
   提高能力（攻击 / 防御 / 特攻 / 特防 / 速度 / 命中 / 闪避 / 全部 +1～+3）、复原被降低的能力、HP 完全回复、下一只上场的宝可梦 HP 完全回复（临别礼物、抛下狠话）、
   容易击中要害、成为注目的焦点（同命、怨恨）、叫出来的招式变成 Z 招式（挥指、自然之力、借助、仿效、鹦鹉学舌、抢先一步、梦话）、诅咒（幽灵属性回满 HP，其他攻击 +1）。
   治愈之愿、新月舞等表上没写的：可以当 Z 招式用，但没有追加效果（照原作） ===== */
const ZST={"14":"reset","50":"reset","73":"reset","97":"reset","104":"reset","105":"reset","107":"reset","112":"reset","133":"reset","135":"reset","147":"reset","151":"reset","156":"reset","164":"reset","234":"reset","235":"reset","178":"reset","182":"reset","195":"reset","203":"reset","207":"reset","208":"reset","213":"reset","226":"reset","266":"reset","270":"reset","256":"reset","303":"reset","294":"reset","334":"reset","347":"reset","349":"reset","355":"reset","397":"reset","417":"reset","464":"reset","475":"reset","456":"reset","476":"reset","483":"reset","489":"reset","504":"reset","505":"reset","508":"reset","588":"reset","538":"reset","659":"reset","236":"reset","666":"reset","39":"atk1","43":"atk1","159":"atk1","103":"atk1","96":"atk1","336":"atk1","316":"atk1","526":"atk1","339":"atk1","468":"atk1","563":"atk1","269":"atk1","576":"atk1","673":"atk1","379":"atk1","261":"atk1","119":"atk2c","150":"atk3","45":"def1","46":"def1","77":"def1","92":"def1","106":"def1","115":"def1","110":"def1","169":"def1","191":"def1","204":"def1","297":"def1","321":"def1","335":"def1","446":"def1","455":"def1","469":"def1","501":"def1","561":"def1","599":"def1","668":"def1","661":"def1","579":"def1","587":"def1","608":"def1","596":"def1","390":"def1","392":"def1","220":"def1","259":"def1","580":"def1","589":"def1","568":"def1","715":"def1","139":"def1","47":"spe1","48":"spe1","79":"spe1","95":"spe1","142":"spe1","184":"spe1","199":"spe1","201":"spe1","219":"spe1","227":"spe1","240":"spe1","241":"spe1","258":"spe1","281":"spe1","285":"spe1","272":"spe1","384":"spe1","385":"spe1","471":"spe1","470":"spe1","683":"spe1","388":"spe1","380":"spe1","320":"spe1","564":"spe1","511":"spe1","495":"spe1","672":"spe1","604":"spe1","694":"spe1","271":"spe2","278":"spe2","289":"spe2","415":"spe2","516":"spe2","502":"spe2","382":"spe2c","74":"spa1","109":"spa1","170":"spa1","171":"spa1","298":"spa1","319":"spa1","356":"spa1","357":"spa1","373":"spa1","313":"spa1","582":"spa1","569":"spa1","477":"spa1","487":"spa1","493":"spa1","513":"spa1","674":"spa1","689":"spa1","186":"spa1","678":"spa1","375":"spa2","377":"spa2","18":"spd1","78":"spd1","86":"spd1","113":"spd1","137":"spd1","212":"spd1","273":"spd1","275":"spd1","322":"spd1","300":"spd1","346":"spd1","472":"spd1","478":"spd1","494":"spd1","671":"spd1","581":"spd1","578":"spd1","598":"spd1","602":"spd1","260":"spd1","268":"spd1","590":"spd1","277":"spd2","286":"spd2","445":"spd2","597":"spd2","600":"spd2","160":"all1","166":"all1","567":"all1","571":"all1","601":"all1","603":"all1","606":"all1","607":"all1","685":"all1","102":"acc1","111":"acc1","116":"acc1","230":"acc1","432":"acc1","433":"acc1","383":"acc1c","28":"eva1","108":"eva1","148":"eva1","293":"eva1","134":"eva1","381":"eva1","393":"eva1","54":"heal","114":"heal","100":"heal","144":"heal","176":"heal","180":"heal","187":"heal","215":"heal","244":"heal","254":"heal","287":"heal","312":"heal","262":"hnext","575":"hnext","193":"crit","367":"crit","366":"crit","391":"crit","214":"critc","194":"foc","288":"foc","118":"call","267":"call","274":"call","174":"curse"};
const ZST_S={atk1:{atk:1},atk2c:{atk:2},atk3:{atk:3},def1:{def:1},spe1:{spe:1},spe2:{spe:2},spe2c:{spe:2},spa1:{spa:1},spa2:{spa:2},spd1:{spd:1},spd2:{spd:2},all1:{atk:1,def:1,spa:1,spd:1,spe:1},acc1:{acc:1},acc1c:{acc:1},eva1:{eva:1}};
const zStOK=(mon,base)=>{ const z=mon&&ZC[zcOf(mon)]; return !!(z&&!z.sp&&base.pow===0&&z.t===base.type&&!isDgMv(base.id)); };
const zStSh=base=>({...base,name:'Z'+base.name,tag:'Z招式',zst:1});
{ const _s=shown; shown=function(b,i){ const r=_s.apply(this,arguments); if(r.tag||!b.zOn||b.dyn>0) return r; const base=plain(b.mvs[i]); return zStOK(b.mon,base)?zStSh(base):r; }; }
{ const _s=dShown; dShown=function(p,i,z){ const r=_s.apply(this,arguments); if(r.tag||!z||p.dyn>0) return r; const base=plain(p.mvs[i]); return zStOK(p.real,base)?zStSh(base):r; }; }
{ const _z=zUsable; zUsable=function(b){ if(_z.apply(this,arguments)) return true; if(!b||!b.mon) return false; const z=ZC[zcOf(b.mon)]; if(!z||z.sp) return false; if(typeof gimSel==='function'&&!NECZ.includes(b.mon.id)&&gimSel(b.mon)!=='z') return false; return b.mvs.some(id=>MV[id]&&MV[id][1]===z.t&&MV[id][2]===0&&!isDgMv(id)); }; }
function zStApply(C,A,sh,mine){ const k=ZST[sh.id], b=C===SC1?B:D, nm=(mine?'':'对方的 ')+SP[A.id][0], L=t=>b.log.push(t); if(!k){ L(`${nm} 的 Z 力量没有追加效果`); return; }
  if(ZST_S[k]) L('Z 力量：'+stgText(C,A,ZST_S[k]));
  if(k==='reset'){ const st=A.stg||{}, neg=Object.keys(st).filter(x=>st[x]<0); neg.forEach(x=>st[x]=0); if(neg.length) L(`Z 力量：${nm} 被降低的能力复原了`); }
  if(k==='heal'||(k==='curse'&&[SP[A.id][2],SP[A.id][8],A.tera].includes('幽灵'))){ const mx=C.mx(A), g=mx-C.hp(A); if(g>0){ C.set(A,mx); C.beat(A,-g); } L(`Z 力量：${nm} 的 HP 完全回复了`); }
  if(k==='curse'&&![SP[A.id][2],SP[A.id][8],A.tera].includes('幽灵')) L('Z 力量：'+stgText(C,A,{atk:1}));
  if(k==='hnext'){ const f=XF(); if(f) f[xSd(A)].zhp=1; L(`Z 力量：下一只上场的宝可梦 HP 会完全回复`); }
  if(k==='crit'||k==='critc'){ A.fe=1; L(`Z 力量：${nm} 变得容易击中要害了`); }
  if(k==='foc'){ A.zFoc=XT; L(`Z 力量：${nm} 成为了注目的焦点`); }
  if(/c$/.test(k)||k==='call') A.__zc=1; }
{ const _us=useStatus; useStatus=function(C,A,T,sh,mine){ if(!sh||!sh.zst) return _us.apply(this,arguments); try{ zStApply(C,A,sh,mine); }catch(e){ console.warn(e); }
  try{ return _us.call(this,C,A,T,{...sh,name:sh.name,zst:0},mine); } finally{ delete A.__zc; } }; }
/* 挥指、梦话等叫出来的攻击招式变成 Z 招式 */
{ const _xc=xCall; xCall=function(C,A,T,id,mine,mult){ if(!A||!A.__zc||!MV[id]||!(MV[id][2]>0)) return _xc.apply(this,arguments); delete A.__zc; const base=plain(id), sh={...base,name:ZN[base.type]||base.name,pow:zPow(base.pow),acc:101,tag:'Z招式'};
  (C===SC1?B:D).log.push(`${(mine?'':'对方的 ')+SP[A.id][0]} 的 ${base.name} 变成了 Z 招式 ${sh.name}！`);
  if(C===SC1){ const dd=hitBy(A,T,sh,mine); if(T===B.foe) B.fh=Math.max(0,B.fh-dd); else B.mh=Math.max(0,B.mh-dd); }
  else { const dd=dHit(A,T,sh,mine,(mine?'':'对方的 ')+SP[A.id][0]); const h=hold2(T); if(h){ if(D.party.includes(h)) h.mh=Math.max(0,h.mh-dd); else h.fh=Math.max(0,h.fh-dd); } } }; }
/* Z 临别礼物 / Z 抛下狠话：下一只上场的 HP 完全回复（状态不变） */
{ const _xe=xEnter; xEnter=function(o){ const f=XF(), S2=f&&o?f[xSd(o)]:null, go=S2&&S2.zhp&&!o._xin; const r=_xe.apply(this,arguments);
  try{ if(go&&o._xin){ S2.zhp=0; const C=xC(), mx=C.mx(o), g=mx-C.hp(o); if(g>0){ C.set(o,mx); C.beat(o,-g); } xLog(`${xNm(o)} 的 HP 完全回复了`); } }catch(e){ console.warn(e); } return r; }; }
/* ===== 开发者：看传说宝可梦挑战的对手资料（Kris 2026-12-09）：每只 / 每个组合旁边多一个「资料」，看各难度的等级、特性、携带、招式、能力值、努力值 / 粘糕、变身（Mega / 原始回归 / 极巨化 / 无极巨化 / 太晶）、场地 ===== */
const LGI_ST=[[4,'HP'],[5,'攻击'],[6,'防御'],[8,'特攻'],[9,'特防'],[7,'速度']];
const lgiAb=o=>{ const a=abOf(o); return a&&ABN[a]?ABN[a][0]:'—'; };
const lgiStats=o=>LGI_ST.map(([i])=>i===4?maxhp(o):stat(o,i));
function lgiForms(id){ if(id===890) return [{k:'etm',nm:'无极巨化',id:10190}]; const fs=MEGA[id]; if(fs&&fs.length) return fs.map(f=>({k:'mega',nm:(id===382||id===383)?'原始回归':'Mega 进化',id:f}));
  if(SP[id][9]===8&&!NODYN.has(id)) return [{k:'dyn',nm:'极巨化（HP ×2，招式变极巨招式）',id}]; return [{k:'tera',nm:'太晶化 · '+lgcTera(id)+' 属性',id}]; }
const LGI_GIM={mega:'Mega 进化',dyn:'极巨化',tera:'太晶化',z:'Z 招式'};
function lgiPlan(id,dk,grp,f){   /* 这个难度怎么变身（资料视窗用，Kris 2026-12-10：把所有阶段变化都列出来） */
  if(f.nmPh&&f.nmPh.length>1) return {how:'分阶段变身（HP 打空就进入下一阶段，HP 回满）：'+f.nmPh.map((p,i)=>{ const g=(f.nmGm&&f.nmGm[i])||(i===0&&!grp&&(LGX_FM[id]||{})[dk]); return `第 ${i+1} 阶段 ${f.nmShiny&&f.nmShiny[i]?'闪光 ':''}${f.nmRnd&&f.nmRnd.length>1&&i>0?f.nmRnd.map(x=>SP[x][0]).join(' / ')+'（随机一种）':SP[p][0]+(f.nmEvo&&i>0?'（进化）':'')}${f.nmMv&&f.nmMv[i]?`〔${f.nmMv[i].map(m=>MV[m][0]).join('、')}〕`:''}${g?(g.k==='tera'?`（太晶化 · ${g.t||lgcTera(id)}）`:g.k==='dyn'?'（巨大化）':`（${LGI_GIM[g.k]||g.k}）`):''}`; }).join(' → '),forms:f.nmRnd&&f.nmRnd.length>1?f.nmRnd.map(p=>({k:'ph',nm:'第 2 阶段（随机）',id:p})):f.nmPh.slice(1).map((p,i)=>({k:'ph',nm:`第 ${i+2} 阶段`,id:p}))};
  if(f.id===ARMOR_ID) return {how:'盔甲超梦：盔甲碎掉后变回超梦，再 Mega 进化（X / Y 随机一种）',forms:[{k:'ph',nm:'盔甲碎掉',id:150},...(MEGA[150]||[]).map(x=>({k:'mega',nm:'Mega 进化',id:x}))]};
  if(grp&&dk==='m'){ const G=EV_GIM[lgcRegion(id)]; return {how:`梦魇双打：一出场就变身——${G?`这个地区优先 ${LGI_GIM[G]}，用不了的`:''}随机太晶化或极巨化`,forms:[]}; }
  const fm=(!grp&&(LGX_FM[id]||{})[dk])||lgcForm(id), when=dk==='b'?(grp?'上场后第 2 回合才':'第 2 回合才'):grp?'一出场就':'开场就';
  if(fm.k==='mega') return {how:when+((id===382||id===383)?'原始回归':'Mega 进化')+((MEGA[id]||[]).length>1?'（随机一种）':''),forms:(MEGA[id]||[]).map(x=>({k:'mega',nm:(id===382||id===383)?'原始回归':'Mega 进化',id:x}))};
  if(fm.k==='etm') return {how:when+'无极巨化',forms:[{k:'mega',nm:'无极巨化',id:10190}]};
  if(fm.k==='dyn') return {how:when+(GMX&&GMX[id]?'超极巨化':'巨大化')+'（HP ×1.5，招式变极巨招式）',forms:[{k:'dyn',nm:'巨大化',id}]};
  if(fm.k==='tera'){ const t=fm.t||lgcTera(id); return {how:`${when}太晶化（${t} 属性）`,forms:[{k:'tera',nm:`太晶化 · ${t}`,id}]}; }
  return {how:when+(LGI_GIM[fm.k]||fm.k),forms:[]}; }
function lgiFoes(id,grp){ const isB=LGC_BOSS.includes(id)||LGC_NM.has(id), L=[], base=grp?lgcFoe(id,lgcGrpLv(id)):id===150&&isB?armorFoe(LGC_LV.b,{mv:legMoves(150,LGC_LV.b),ev:{}}):lgcFoe(id,LGC_LV[isB?'b':'n']); if(!grp) lg2ph(base,id); L.push(['基础',base,null,lgiPlan(id,'b',grp,base)]);
  (grp?LGX_G:(isB||LGC_NMS.has(id))?LGX_SB:LGX_S).forEach(dk=>{ lgxArmor=!grp&&isB&&id===150; const f=lgxFoe(id,dk); lgxArmor=false; if(!grp&&(dk==='n'||dk==='h'||dk==='x'&&LG_MERGE[id])) lg2ph(f,id); if(dk==='m') nmSetup(f,id); if(dk==='x') hellBo(f,id); L.push([LGX[dk].nm+(dk==='m'&&grp?'（双打）':''),f,LGX[dk].now?lgFld(id):null,lgiPlan(id,dk,grp,f)]); }); return L; }
function lgiCard(id,nm,f,fld,plan){ const forms=plan?plan.forms:lgiForms(id), st=lgiStats(f), ev=LGI_ST.map(([i])=>(f.ev||{})[i]||0), bp=LGI_ST.map(([i])=>(f.bp||{})[i]||0);
  const row=(lab,arr,hl)=>`<tr><th>${lab}</th>${arr.map((v,j)=>`<td${hl&&hl[j]!==undefined&&hl[j]!==v?' class="lgichg"':''}>${v}</td>`).join('')}</tr>`;
  return `<div class="lgic"><div class="row" style="gap:8px;align-items:center"><img src="${spf(f.id,false)}" alt="" style="width:56px;height:56px;object-fit:contain;image-rendering:pixelated"><div><b>${nm}</b> · ${SP[f.id][0]} Lv${f.lv}<div class="muted">特性：${lgiAb(f)}${f.gem&&ITEMS[f.gem]?` · 携带：${ITEMS[f.gem][0]}`:''}${fld?` · 场地：${fld.wx?WXN[fld.wx][0]:LG_TER_N[fld.ter]}（整场）`:''}${f.stRes?` · 抵挡异常状态 ${Math.round(f.stRes*100)}%`:''}${f.nmBo?` · 自动${f.nmBo}（${f.nmEvery?'每两回合':'第 2 回合起每回合'}，回合结束时）`:''}</div></div></div>
    ${plan?`<div class="lgihow"><b>变身：</b>${plan.how}</div>`:''}<div class="lgimv">${(f.mv||[]).map(m=>`<span><b>${MV[m][0]}</b> ${MV[m][1]} · ${catName(m)}${MV[m][2]?` · 威力 ${MV[m][2]}`:''} · 命中 ${MV[m][3]>100?'—':MV[m][3]} · PP ${lgPPMx(m)}</span>`).join('')}</div>
    <table class="lgit"><tr><th></th>${LGI_ST.map(([,n])=>`<th>${n}</th>`).join('')}</tr>${row('能力值',st)}${row('努力值',ev)}${row('粘糕',bp)}
    ${forms.map(F=>{ const o={...f,id:F.id}, s2=F.k==='dyn'?st.map((v,j)=>j?v:Math.floor(v*1.5)):lgiStats(o); return row(`${F.nm}${F.id!==id?`：${SP[F.id][0]}`:''}<div class="muted" style="font-weight:400">特性 ${lgiAb(o)}</div>`,s2,st); }).join('')}</table></div>`; }
function lgiOpen(ids,title,grp){ const old=document.getElementById('lgipop'); if(old) old.remove(); const el=document.createElement('div'); el.id='lgipop'; el.className='plpop';
  const tabs=lgiFoes(ids[0],grp).map(x=>x[0]); let cur=0;
  const draw=()=>{ el.innerHTML=`<div class="plbox lgibox" role="dialog" aria-label="${title} 资料"><div class="row" style="justify-content:space-between;align-items:center"><b style="font:16px var(--pix)">${title} · 对手资料（开发者）</b><button class="btn alt" data-lgix>关闭</button></div>
    <div class="row" style="gap:6px;margin:8px 0;flex-wrap:wrap">${tabs.map((t,i)=>`<button class="btn fchip ${i===cur?'on':'alt'}" data-lgit="${i}">${t}</button>`).join('')}</div>
    ${ids.map(id=>{ const L=lgiFoes(id,grp), x=L[Math.min(cur,L.length-1)]; return lgiCard(id,SP[id][0],x[1],x[2],x[3]); }).join('')}
    <div class="muted" style="margin-top:6px">能力值照满个体、无性格修正算；Mega 有多种的（超梦、喷火龙……）开战时随机选一种；每个难度的变身方式和所有阶段都列在「变身」那一行和表格里。变身那一行标色的是数值有变的。</div></div>`; };
  draw(); document.body.appendChild(el); el.onclick=e=>{ const t=e.target.closest('[data-lgit]'); if(t){ cur=+t.dataset.lgit; draw(); return; } if(e.target.closest('[data-lgix]')||e.target===el) el.remove(); }; }
{ const _r=rLgc; rLgc=function(){ const r=_r.apply(this,arguments); try{ if(!DEVALL()) return r; const ri=lgcTab;
    document.querySelectorAll('#main [data-lgc]').forEach(b=>{ const id=+b.dataset.lgc, x=document.createElement('button'); x.className='btn alt'; x.style.cssText='padding:3px 10px;font-size:12px;margin-left:6px'; x.textContent='资料'; x.onclick=()=>lgiOpen([id],SP[id][0]); b.after(x); });
    document.querySelectorAll('#main [data-lgcg]').forEach(b=>{ const gi=+b.dataset.lgcg, [nm,G]=LGC_GRP[ri][gi], x=document.createElement('button'); x.className='btn alt'; x.style.cssText='padding:3px 10px;font-size:12px;margin-left:6px'; x.textContent='资料'; x.onclick=()=>lgiOpen(G,nm,1); b.after(x); }); }catch(e){ console.warn(e); } return r; }; }
{ const st=document.createElement('style'); st.textContent=`.lgibox{max-width:760px;width:96vw;max-height:88vh;overflow:auto}.lgic{border:1px solid var(--line);border-radius:10px;padding:10px;margin:8px 0;background:#fff}
.lgimv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 10px;margin:8px 0;font-size:13px}.lgit{width:100%;border-collapse:collapse;font-size:13px}.lgit th,.lgit td{border-top:1px solid var(--line);padding:4px 6px;text-align:center}.lgit th:first-child{text-align:left;white-space:nowrap}.lgit .lgichg{color:#c0392b;font-weight:700}.lgihow{margin:6px 0 2px;font-size:13px;padding:5px 8px;border-radius:6px;background:#f3eefc}
@media(max-width:640px){.lgimv{grid-template-columns:1fr}}`; document.head.appendChild(st); }
/* ===== 传说宝可梦挑战的招式（Kris 2026-12-09）：保留专属招式；其余位置换成「能打到克制自己的属性」的攻击招式。
   做法：先看这只宝可梦怕哪些属性（弱点），再从它能学的招式（升级到这个等级为止 + 能学的 TM）里挑：
   专属招式全留 → 至少一个本系攻击招式 → 用最少的招式打到最多种「克制自己的属性」（效果绝佳），威力 × 命中 × 物攻 / 特攻配合越好越优先 → 还有空位就补原本的招式。
   不挑：要休息的（破坏光线类）、会自己倒下的（大爆炸类）、要蓄力 / 飞上天的两回合招式、威力 60 以下、命中 70 以下。指定招式的（烈空坐）照指定，超梦照指定的替换 ===== */
const LEGC_BAN=new Set([63,416,307,308,338,439,459,460,711,795,153,120,262,515,13,19,91,130,143,291,340,467,566,601,800,905,507,76,669,553,554,264,798,562,387,138,485,363,374,255,704,796,720,802,794,216,218,179,175,38,8000]);   /* 舍身冲撞：传说宝可梦全部不学（Kris 2026-12-09） */   /* 报恩、迁怒、起死回生、抓狂：威力不稳定，不挑 */
function legCover(id,lv,base){ const sig=legSig(id).filter(m=>MV[m]), tys=[SP[id][2],SP[id][8]].filter(Boolean), atkPh=SP[id][5]>=SP[id][7];
  const weak=TYPES.filter(a=>tys.reduce((x,d)=>x*tm1(a,d),1)>1); if(!weak.length) return base;
  const pool=new Set(lsOf(id).filter(x=>x[0]<=lv).map(x=>x[1])); Object.values(TMS).forEach(m=>{ try{ if(MV[m]&&tmOK({id},m)) pool.add(m); }catch(e){} });
  const ok=m=>MV[m]&&MV[m][2]>=60&&!LEGC_BAN.has(+m)&&!(MV[m][3]>0&&MV[m][3]<70)&&!(typeof TWOTURN!=='undefined'&&TWOTURN[m]);
  const sc=m=>{ const ph=!SPECIAL.has(+m); return MV[m][2]*(MV[m][3]>100||!MV[m][3]?1:MV[m][3]/100)*(tys.includes(MV[m][1])?1.5:1)*(ph===atkPh?1:.55); };
  const C=[...pool].map(Number).filter(m=>ok(m)&&!sig.includes(m)), out=[...sig];
  const se=m=>weak.filter(w=>tm1(MV[m][1],w)>1);
  if(!out.some(m=>MV[m][2]>0&&tys.includes(MV[m][1]))){ const st=C.filter(m=>tys.includes(MV[m][1])).sort((a,b)=>sc(b)-sc(a))[0]; if(st) out.push(st); }
  let left=weak.filter(w=>!out.some(m=>MV[m][2]>0&&tm1(MV[m][1],w)>1));
  while(out.length<4&&left.length){ let best=null,bg=0,bs=0; C.forEach(m=>{ if(out.includes(m)||out.some(o=>MV[o][1]===MV[m][1])) return; const g=se(m).filter(w=>left.includes(w)).length; if(!g) return; const s=sc(m); if(g>bg||(g===bg&&s>bs)){ best=m; bg=g; bs=s; } }); if(!best) break; out.push(best); left=left.filter(w=>tm1(MV[best][1],w)<=1); }
  for(const m of base){ if(out.length>=4) break; if(!out.includes(m)&&ok(m)&&!out.some(o=>MV[o][1]===MV[m][1])) out.push(m); }   /* 空位：原本的攻击招式（不同属性） */
  C.filter(m=>!out.includes(m)&&!out.some(o=>MV[o][1]===MV[m][1])).sort((a,b)=>sc(b)-sc(a)).forEach(m=>{ if(out.length<4) out.push(m); });   /* 再补能学的最强攻击招式 */
  for(const m of base){ if(out.length>=4) break; if(!out.includes(m)&&!LEGC_BAN.has(+m)) out.push(m); }
  return out.slice(0,4); }

const LEG_MVPOST={144:{61:57,36:58},145:{36:804},146:{36:284},249:{247:248,324:355,56:355,414:143},250:{85:355,89:414},382:{89:323,419:58},383:{9:76},483:{332:430},491:{332:101,398:138}};   /* 2026-12-10：凤王 十万伏特→羽栖、地震→大地之力；洛奇亚 水炮→羽栖；盖欧卡 地震→喷水、雪崩→冰冻光束；固拉多 雷电拳→日光束；帝牙卢卡 燕返→加农光炮；达克莱伊 燕返→黑夜魔影、毒击→食梦 */   /* 洛奇亚（2026-12-10）：暗影球 → 预知未来、信号光束 → 水炮、大地之力 → 神鸟猛击 */   /* 2026-12-10：急冻鸟 猛撞 → 冰冻光束、闪电鸟 猛撞 → 电力上升、火焰鸟 猛撞 → 喷火（只套用关都的三只） */   /* 挑完招式后再指定替换（Kris 2026-12-09）：急冻鸟 泡沫光线 → 冲浪 */
/* 阿尔宙斯（Kris 2026-12-10）：只有制裁光砾、守住、自我再生三招，第 4 招是现在石板属性的大招（换石板就跟着换） */
const ARC_BIG={一般:245,火:126,水:56,电:87,草:437,冰:59,格斗:370,毒:441,地面:89,飞行:542,超能力:94,虫:405,岩石:444,幽灵:247,龙:434,恶:399,钢:430,妖精:585};
const arcMoves=t=>[449,182,105,ARC_BIG[t]||245];
{ const _lm=legMoves; legMoves=function(id,lv){ if(id===493) return arcMoves('一般'); const b=_lm.apply(this,arguments); if(LEG_MVFIX[id]||LEG_MVSWAP[id]) return b; let r=b; try{ r=legCover(id,lv,b); }catch(e){ console.warn(e); } const p=LEG_MVPOST[id]; if(p) r=r.map(m=>p[m]||m).filter((m,i,a)=>a.indexOf(m)===i); return legNoNormal(id,lv,r).map(m=>m===413?143:m).filter((m,i,a)=>a.indexOf(m)===i); }; }   /* 传说宝可梦挑战：所有勇鸟猛攻 → 神鸟猛击（Kris 2026-12-10） */
/* 传说宝可梦挑战不带一般系招式（Kris 2026-12-10）：一般属性的神兽 / 幻兽（阿尔宙斯、雷吉奇卡斯、美洛耶塔、属性：空、银伴战兽、太乐巴戈斯……）除外；专属招式保留。空出来的位置补能学的最强非一般招式 */
function legNoNormal(id,lv,r){ const tys=[SP[id][2],SP[id][8]]; if(tys.includes('一般')) return r; const sig=legSig(id); const keep=r.filter(m=>MV[m][1]!=='一般'||sig.includes(m)); if(keep.length===r.length) return r;
  const pool=new Set(lsOf(id).filter(x=>x[0]<=lv).map(x=>x[1])); Object.values(TMS).forEach(m=>{ try{ if(MV[m]&&tmOK({id},m)) pool.add(m); }catch(e){} }); const atkPh=SP[id][5]>=SP[id][7];
  const C=[...pool].map(Number).filter(m=>MV[m]&&MV[m][1]!=='一般'&&MV[m][2]>=60&&!LEGC_BAN.has(m)&&!(MV[m][3]>0&&MV[m][3]<70)&&!(typeof TWOTURN!=='undefined'&&TWOTURN[m])&&!keep.includes(m)&&!((LEG_MVPOST[id]||{})[m])).sort((a,b)=>{ const s=m=>MV[m][2]*(tys.includes(MV[m][1])?1.5:1)*((!SPECIAL.has(m))===atkPh?1:.55)*(keep.some(o=>MV[o][1]===MV[m][1])?.5:1); return s(b)-s(a); });
  for(const m of C){ if(keep.length>=4) break; if(!keep.some(o=>MV[o][1]===MV[m][1])) keep.push(m); } for(const m of C){ if(keep.length>=4) break; if(!keep.includes(m)) keep.push(m); } return keep; }
/* 传说宝可梦挑战的难度：对手有机率抵挡异常状态（f.stRes，Kris 2026-12-09） */
{ const _ai=ailApply; ailApply=function(C,T,a){ try{ const r=T&&T.stRes; if(r>0&&['par','slp','psn','tox','brn','frz','cnf'].includes(a)&&(a==='cnf'?!(T.cnf>0):!T.sta)&&Math.random()<r){ return `${(C.mine(T)?'':'对方的 ')+SP[T.id][0]} 凭着传说的力量抵挡住了异常状态！（没有效果）`; } }catch(e){} return _ai.apply(this,arguments); }; }
/* 传说宝可梦挑战基础难度：第 1 回合结束后才开放变身（Kris 2026-12-10）。单挑：bossFmLate 到时候变成 bossFm；组合：每只上场后撑过一个回合才变身 */
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ const b=B; if(b&&!b.over&&b.cfg){ if(b.cfg.bossFmLate&&!b.cfg.bossFm){ b.cfg.bossFm=b.cfg.bossFmLate; } if(b.cfg.gimLate&&b.foe&&b.fh>0) b.foe.__lateOK=1; } }catch(e){ console.warn(e); } return r; }; }
/* 阿尔宙斯换石板（换属性）时第 4 招跟着换；梦魇第 3 阶段每回合结束时换成克制对手的石板，不花回合（Kris 2026-12-10） */
{ const _ac=arcCounter; arcCounter=function(f,C){ const t0=f&&f.tyO&&f.tyO[0]; const r=_ac.apply(this,arguments); try{ const t=f&&f.tyO&&f.tyO[0]; if(f&&(f.id===493||SGBASE&&SGBASE[f.id]===493)&&t&&t!==t0){ const big=ARC_BIG[t]; const fix=L=>{ if(!L) return L; const o=L.find(m=>Object.values(ARC_BIG).includes(m)); return o?L.map(m=>m===o?big:m):L; };
  if(B&&B.foe===f) B.fmv=fix(B.fmv); f.fmv=fix(f.fmv); f.mv=fix(f.mv); C.log(`对方的 ${SP[f.id][0]} 的第 4 招换成了 ${MV[big][0]}！`); } }catch(e){ console.warn(e); } return r; }; }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ const f=B&&B.foe; if(B&&!B.over&&f&&f.nmTy&&f.nmI>=2&&B.fh>0) arcCounter(f,SC1,false); }catch(e){ console.warn(e); } return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) dAlive('f').forEach(([fi])=>{ const f=D.foes[fi]; if(f&&f.nmTy&&f.nmI>=2) arcCounter(f,SC2,false); }); }catch(e){ console.warn(e); } return r; }; }
/* 代欧奇希斯梦魇（Kris 2026-12-10）：分四阶段打普通 → 攻击 → 防御 → 速度形态（不变身），每个形态招式不同 */
const NM_MV={386:[[354,276,282,85],[354,370,282,58],[94,105,92,243],[354,247,86,105]]};
{ const _ns=nmSetup; nmSetup=function(f,id){ const r=_ns.apply(this,arguments); if(NM_MV[id]){ f.nmMv=NM_MV[id]; f.mv=f.nmMv[0].slice(); delete f.gm; } return r; }; }
{ const _nn=nmNext; nmNext=function(f,C,mine){ const r=_nn.apply(this,arguments); try{ if(f.nmMv&&f.nmMv[f.nmI]){ const L=f.nmMv[f.nmI].slice(); if(B&&B.foe===f) B.fmv=L; f.fmv=L; f.mv=L; } }catch(e){ console.warn(e); } return r; }; }
/* 传说宝可梦挑战：对手（神兽 / 幻兽）也有 PP（Kris 2026-12-10）：每个招式都是最大上限（用过 3 次点数强化，原本的 1.6 倍），
   用了才扣（畏缩、麻痹、睡着没能行动不扣；两回合招式只在第 1 回合扣）；某个招式 PP 用完就不会再选它，全部用完只能「挣扎」。
   单打、组合（一只接一只）、梦魇双打都算；分阶段换了新招式的，新招式是满的 PP */
const lgPPMx=id=>{ const b=(MV[id]&&MV[id][4])||5; return b+Math.floor(b/5)*3; };
const lgPPOnB=()=>!!(B&&B.cfg&&B.cfg.tag==='传说宝可梦挑战'), lgPPOnD=()=>!!(D&&/^传说组合/.test(D.title||''));
const lgPPLeft=(f,id)=>{ f.__pp=f.__pp||{}; if(f.__pp[id]==null) f.__pp[id]=lgPPMx(id); return f.__pp[id]; };
{ const _fc=foeChoose; foeChoose=function(){ if(!lgPPOnB()) return _fc.apply(this,arguments); const b=B, f=b.foe, all=b.fmv||[];
    const ok=all.filter(m=>MV[m]&&lgPPLeft(f,m)>0); let r;
    if(!ok.length&&all.length) r=plain(165);
    else if(ok.length<all.length){ b.fmv=ok; try{ r=_fc.apply(this,arguments); } finally{ b.fmv=all; } }
    else r=_fc.apply(this,arguments);
    f.__ppPend=f._chg?0:r?+r.id:0; return r; }; }
{ const _dc=dFoeChoose; dFoeChoose=function(f,al){ if(!lgPPOnD()||!f) return _dc.apply(this,arguments); const all=f.fmv||[];
    const ok=all.filter(m=>MV[m]&&lgPPLeft(f,m)>0); let r;
    if(!ok.length&&all.length) r={mv:165,tg:al[Math.floor(Math.random()*al.length)][1]};
    else if(ok.length<all.length){ f.fmv=ok; try{ r=_dc.apply(this,arguments); } finally{ f.fmv=all; } }
    else r=_dc.apply(this,arguments);
    f.__ppPend=f._chg?0:r?+r.mv:0; return r; }; }
{ const _ca=canAct; canAct=function(C,o){ const r=_ca.apply(this,arguments); if(o&&o.__ppPend){ const id=o.__ppPend; o.__ppPend=0;
    if(r){ if(id===165) C.log(`对方的 ${SP[o.id][0]} 已经没有可以使用的招式了！`); else if(MV[id]){ const l=lgPPLeft(o,id); o.__pp[id]=Math.max(0,l-1); } } }
  return r; }; }
/* 变身状态被打倒：先解除变身（特效），变回原本的样子，再倒下（Kris 2026-12-10）。
   Mega / 原始回归 / 究极爆发 / 无极巨化 / 羁绊变身 / 群聚变形 / 星晶形态 换回原本的图；太晶化去掉太晶的光；极巨化缩回原本大小。单打、双打、我方、对方都一样 */
const UNF_BASE=(()=>{ const r={}; for(const k in MEGA) (MEGA[k]||[]).forEach(f=>{ r[f]=+k; }); Object.assign(r,{10190:890,10117:658,10277:10276,10157:800,10182:718}); return r; })();
const unfBase=(id,real)=>{ if(UNF_BASE[id]==null) return null; if(real&&real!==id&&(id===10157||id===10182)) return real; return UNF_BASE[id]; };
{ const _pd=bPlayerDown; bPlayerDown=function(){ const b=B; if(b) b.__koDyn=b.dyn>0?b.cur:null; return _pd.apply(this,arguments); }; }
function unformFx(sp,o,done){ const img=sp&&sp.querySelector('img'), host=document.querySelector('#battle .garena');
  if(!img||!host||!fxOn()||!o) return done(); const dyn=sp.classList.contains('dyn'), tera=sp.classList.contains('tera')||!!o.tera, base=o.base;
  if(!dyn&&!tera&&!base) return done();
  const col=tera?[TYC[o.tera]||'#8fe8ff','#e8fbff','#ffffff']:dyn?['#ff4a7a','#ffb0c8','#ffffff']:(o.id===10077||o.id===10078)?(o.id===10078?['#ff6a1a','#ffd060','#ffffff']:['#3aa8ff','#b8ecff','#ffffff']):['#c8a8ff','#ffe6ff','#ffffff'];
  const SW=650, TOT=1250; let fin=false; const end=()=>{ if(fin) return; fin=true; done(); };
  try{ img.animate([{filter:'none'},{filter:'brightness(2.2) saturate(.6)',offset:.35},{filter:'brightness(4) saturate(0)',offset:.52},{filter:'brightness(4) saturate(0)',offset:.6},{filter:'brightness(1.4)',offset:.8},{filter:'none'}],{duration:TOT-100,easing:'ease-in-out'}); }catch(e){}
  const R=gfxRect(host,img);
  try{ fxRun(host,R,R,TOT,c=>{ fxGapless(c); const {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), M=Math.max(tw,th),
      sh=Array.from({length:tera?18:22},(_,i)=>({a:i/(tera?18:22)*6.283+rn(-.2,.2),v:rn(.7,1.3),d:rn(0,200),s:rn(1.5,3)}));
    return t=>{ const g=c.g, k=ph(t,0,SW);   /* 身上的光越聚越亮 */
      g.globalAlpha=.35*k*(1-ph(t,SW,SW+250)); c.disc(tx,ty,M*(.25+.2*k),col[0]); g.globalAlpha=.55*k*(1-ph(t,SW,SW+250)); c.disc(tx,ty,M*(.12+.12*k),col[2]); g.globalAlpha=1;
      sh.forEach(p=>{ const q=ph(t,SW-120+p.d*.5,SW+500+p.d); if(q<=0||q>=1) return; const r=M*(.3+q*p.v*.9), x=tx+Math.cos(p.a)*r, y=ty+Math.sin(p.a)*r*.85+q*q*M*.25; g.globalAlpha=1-q;   /* 解除那一下：变身的光（太晶的碎片 / 极巨的红光 / Mega 的光）四散掉落 */
        if(tera){ c.line(x,y,x+Math.cos(p.a+1.2)*p.s*1.6,y+Math.sin(p.a+1.2)*p.s*1.6,p.s,col[0]); c.px(x,y,1.5,col[2]); } else { c.disc(x,y,p.s*(1-q*.5),col[q<.4?2:0]); } g.globalAlpha=1; });
      const s2=ph(t,SW,SW+450); if(s2>0&&s2<1){ g.globalAlpha=1-s2; c.ring(tx,ty,M*(.25+s2*.75),2.5,col[1]); c.ring(tx,ty,M*(.15+s2*.5),1.5,'#ffffff'); g.globalAlpha=1; }   /* 光环往外扩，然后消失 */
    }; }); }catch(e){ console.warn(e); }
  setTimeout(()=>{ if(!img.isConnected) return end(); try{ if(base&&o.src){ img.dataset.tr=''; img.src=o.src; img.classList.toggle('flip',!!o.flip); }
      if(dyn){ img.style.transition='transform .35s ease-in'; sp.classList.remove('dyn'); setTimeout(()=>{ img.style.transition=''; },400); } sp.classList.remove('tera');
      if(base&&o.nameSel){ const n=document.querySelector(o.nameSel); const tn=n&&[...n.childNodes].find(x=>x.nodeType===3&&x.textContent.trim()); if(tn) tn.textContent=SP[base][0]; }
      sizeSprites(); }catch(e){ console.warn(e); } },SW);
  setTimeout(end,TOT+150); setTimeout(end,4000); }
{ const _ff=foeFaint; foeFaint=function(b,done){ const sp=document.querySelector('#battle .gsp.foe'), f=b&&b.foe; if(!sp||!f||!fxOn()) return _ff.apply(this,arguments); const base=unfBase(f.id), args=arguments;
    if(sp.classList.contains('dyn')){ b.__fdynOff=b.fcur+':'+f.id; try{ gmxSwap(); dynBg(); }catch(e){} }   /* 极巨化 / 超极巨化倒下：图换回原本的样子、红烟散掉，再播变回原样的特效（Kris 2026-12-26） */
    const o={id:f.id,tera:f.tera,base,src:base?spfM({...f,id:base},f.shiny):null,flip:false,nameSel:'#battle .ginfo.f .gnm'};
    unformFx(sp,o,()=>{ if(B!==b) return done(); _ff.apply(this,args); }); }; }
{ const _mf=meFaint; meFaint=function(b,done){ const sp=document.querySelector('#battle .gsp.me'), m=b&&b.me; if(!sp||!m||!fxOn()) return _mf.apply(this,arguments); const base=b.mon&&m.id!==b.mon.id?unfBase(m.id,b.mon.id):null, args=arguments;
    const bk=base?spbM({...m,id:base},m.shiny):null, o={id:m.id,tera:m.tera,base,src:base?(bk||spfM({...m,id:base},m.shiny)):null,flip:!bk,nameSel:'#battle .ginfo.m .gnm'};
    unformFx(sp,o,()=>{ b.__koDyn=null; if(B!==b) return done(); _mf.apply(this,args); }); }; }
{ const _df=dFaint; dFaint=function(kos,done){ const d=D; if(!d||!fxOn()||!kos||!kos.length) return _df.apply(this,arguments); const args=arguments; let left=0;
    const go=()=>{ if(--left<=0) _df.apply(this,args); };
    kos.forEach(([s,sl,kid])=>{ const sp=document.querySelector(`#battle .gsp.d${s}${sl}`), i=(s==='m'?d.my:d.fo)[sl], P=(s==='m'?d.party.find(p=>p.me&&p.me.id===kid&&p.mh<=0):d.foes.find(f=>f.id===kid&&f.fh<=0))||(i>=0?(s==='m'?d.party[i]:d.foes[i]):null); if(!sp||!P) return;   /* 倒下那一刻 d.my / d.fo 可能已经换成 -1：用倒下的那只的编号找 */
      const o0=s==='m'?P.me:P, real=s==='m'?P.real&&P.real.id:null, base=s==='m'?(real&&o0.id!==real?unfBase(o0.id,real):null):unfBase(o0.id), sh=s==='m'?P.real&&P.real.shiny:P.shiny;
      if(!base&&!o0.tera&&!sp.classList.contains('dyn')) return;
      const bk=base&&s==='m'?spb(base,sh):null; sp.classList.remove('dn'); left++;
      unformFx(sp,{id:o0.id,tera:o0.tera,base,src:base?(bk||spf(base,sh)):null,flip:s==='m'&&!bk},go); });
    if(!left) _df.apply(this,args); }; }
/* 称号用的累计次数和「达成过」的记录（Kris 2026-12-10）：放在 S.life。
   p_xxx：每日 / 每周任务的进度事件（收成、抽卡、签到……）累计；eggS 孵出异色；sq 特别任务；gm 用过的变身；wkAll 三档全通的周；
   rich / lv100 / team100 / ev510 / tmall 达成过一次就一直算（之后花掉金币、放生宝可梦也不会掉称号） */
const ttlL=k=>((S.life||{})[k])||0, ttlF=k=>!!(S.life&&S.life[k]);
function ttlPoll(){ if(!S||!S.chosen||S.mons.some(m=>m.test)) return; const L=S.life=S.life||{};
  if((S.coins||0)>=1000000) L.rich=1;
  if(S.mons.some(m=>m.lv>=100)) L.lv100=1;
  { const T=(S.team||[]).map(mon).filter(Boolean); if(T.length>=6&&T.slice(0,6).every(m=>m.lv>=100)) L.team100=1; }
  if(S.mons.some(m=>evTotal(m)>=510)) L.ev510=1;
  if(Object.keys(TMS).every(k=>(S.tm||{})[k])) L.tmall=1;
  for(const x of [typeof B!=='undefined'?B:null,typeof D!=='undefined'?D:null]) if(x&&x.gu) Object.values(x.gu).forEach(k=>{ if(['mega','z','dyn','tera'].includes(k)) (L.gm=L.gm||{})[k]=1; }); }
setInterval(()=>{ try{ ttlPoll(); }catch(e){} },1500);
{ const _pp=progP; progP=function(k,n){ try{ if(['harvest','pull','checkin'].includes(k)&&!S.mons.some(m=>m.test)) lifeAdd('p_'+k,n||1); }catch(e){} return _pp.apply(this,arguments); }; }
{ const _nc=nurCollect; nurCollect=function(){ const n0=S.mons.length, r=_nc.apply(this,arguments); try{ if(S.mons.length>n0&&S.mons.slice(n0).some(m=>m.shiny)) lifeAdd('eggS'); }catch(e){} return r; }; }
{ const _sr=sqReward; sqReward=function(q){ const r=_sr.apply(this,arguments); try{ if(q&&!sqMile(q)) lifeAdd('sq'); }catch(e){} return r; }; }
/* 传说宝可梦挑战的大 Boss 不受「封印」类招式影响（Kris 2026-12-10）：挑衅、再来一次、定身法、无理取闹、回复封锁、查封对它用了没效果；
   对手的封印封不住它的招式；地狱突刺不会让它不能用声音招式；咒术之躯不会定身它。万一从别的途径被封住，轮到它出招前也会自己解开 */
const SEALMV=new Set([269,227,50,259,377,373]);
{ const _u=useStatus; useStatus=function(C,A,T,sh){ if(T&&T!==A&&T.__seal&&sh&&SEALMV.has(+sh.id)){ C.log(`${abNm(C,A)} 使用了 ${sh.name}，但是 ${abNm(C,T)} 是传说大 Boss，不受封印类招式影响！`); C.beat(A,0); return; } return _u.apply(this,arguments); }; }
{ const _ca=canAct; canAct=function(C,o){ if(o&&o.__seal){ o.taunt=0; o.enc=0; o.encId=0; o.dis=null; o.torm=0; o.hblk=0; o.emb=0; delete o.__thr; } return _ca.apply(this,arguments); }; }
/* ===== 真人对战（Kris 2026-12-04）=====
   房主算、对方看：开房的一方（房主）用原本的单打引擎算每个回合，对手那一边的招式 / 换人 / 变身由另一位玩家选；
   算完把这回合的记录、回放的每一拍、双方的状态打包发给对方，对方换成自己的视角（自己在下面）照着播。
   通道（pvlNet）：第一阶段只有本地测试 —— 同一台电脑、同一个浏览器开两个分页（BroadcastChannel），第二阶段换成 Console 的服务器。
   规则（Kris 2026-12-04）：单打 / 双打，6 只全上，Lv50，队伍在准备阶段组（见下面「对战房」）；可以携带道具，不能用背包里的道具；对战不改牧场里的宝可梦，没有奖励、没有段位分。
   双方都选好才开始这个回合；变身（Mega / 极巨化 / 太晶化）在出招那一下才发动，选的时候对方看不到；Z 招式照旧在出招时用；这四种每场只能用一种、用一次。
   入口：开发者模式下「对战」页最上面的「真人对战（本地测试）」：创建对战房 → 等对手进房（房间号 / 邀请）→ 准备阶段 → 双方都按「准备对战」，再由房主按「开始对战！」 */
const PVL={on:false}, PVLF={};   /* PVLF：原本的对战函数（包之前的），结算回合时用 */
const PVL_VER=Object.keys(SP).length+'.'+Object.keys(MV).length;
const pvlOn=b=>!!(b&&PVL.on&&PVL.b===b&&(b.cfg?b.cfg.live:b.live));
const pvlO=o=>o==null?o:JSON.parse(JSON.stringify(o));
const pvlIdle=b=>!!b&&!b.busy&&!(b.beats&&b.beats.length)&&!window.__opening&&!window.__openHold&&!(typeof GFXEND==='number'&&performance.now()<GFXEND)&&!(typeof entWait==='function'&&entWait()>0);

});
