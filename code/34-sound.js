/* 我的宝可梦牧场 · 叫声、音乐、宝可梦中心、训练家出场
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('34-sound#1',function(){
const TRBK={red:{st:0,rel:3,w:64,h:49,sh:48},leaf:{st:0,rel:3,w:64,h:50,sh:49},brendan:{st:3,rel:2,w:64,h:52,sh:52},may:{st:3,rel:2,w:63,h:48,sh:48},lucas:{st:0,rel:3,w:80,h:67,sh:67},dawn:{st:0,rel:3,w:79,h:71,sh:71},ethan:{st:0,rel:3,w:74,h:55,sh:52},lyra:{st:0,rel:3,w:72,h:71,sh:71}};   /* w/h：裁到人物边缘后的图片大小；sh：站姿人物本身的高度，用来把每个训练家缩放到一样高 */
/* ===== 第十六阶段（Kris 2026-11-18）：打赢训练家后，对方收回宝可梦、训练家本人上场 =====
   另外开战时（所有对战）对方先从左边、我方训练家从右边进场，对方先派出宝可梦、叫完我方才丢球（openSeq）。
   对战 NPC、道馆（馆员和馆主）、四天王 / 冠军、传奇训练家：最后一只倒下、战斗结束时，双方的宝可梦都被收回（红光缩小），
   接着对方训练家从右边、我方训练家从左边走进来，站在原本宝可梦的位置。对方的人物图在开战时放进 B.cfg.av，我方用自己的训练家形象。 */
(function(){
  const dWon=()=>{ const d=typeof D!=='undefined'?D:null; return !!(d&&d.my&&(d.over==='win'||d.over==='lose')&&d.av&&!d.busy&&!document.querySelector('#modal').hidden); };   /* 双打打赢（Kris 2026-11-20）：一样收回宝可梦、训练家走出来 */
  const won=()=>{ const b=typeof B!=='undefined'?B:null; if(!b||!b.over||!b.cfg||!b.cfg.av||b.cfg.kind==='wild'||b.caughtOK) return false; if((b.whiteout||b.__resign)&&!b.busy) return true;   /* 我方输了（全倒或认输）双方训练家一样出来（Kris 2026-11-20） */ const fs=b.foes&&b.foes.length?b.foes:[b.foe]; return fs.every(f=>f&&(f.fh!=null?f.fh:1)<=0); };
  /* 一边：宝可梦收回（红光缩小）、血条框收起、训练家走进来站在宝可梦的位置。side：'foe' 对方 / 'me' 我方 */
  function side(host,k,html,first){ const sp=host.querySelector('.gsp.'+k); if(!sp||!html) return; const tw=document.createElement('div'); tw.className='trwin '+k+(first?' in':''); tw.innerHTML=html; tw.setAttribute('aria-hidden','true');
    if(/class="bk"/.test(html)){ const z=bkSz(heroNow(),host.clientHeight); tw.style.left=Math.round(sp.offsetLeft+(sp.offsetWidth-z.w)/2)+'px'; tw.style.width=z.w+'px'; tw.style.height=z.h+'px'; tw.style.bottom='0'; }
    else if(k==='foe') foeRect(host,sp,tw); else { tw.style.left=sp.offsetLeft+'px'; tw.style.width=sp.offsetWidth+'px'; tw.style.top=sp.offsetTop+'px'; tw.style.height=sp.offsetHeight+'px'; }   /* 背面图是半身像，贴着画面底边，跟 GBA 一样 */
    if(first&&!sp.classList.contains('fntd')){ sp.classList.add('trcall'); setTimeout(()=>sp.classList.add('trgone'),480); } else sp.classList.add('trgone');   /* 对方被打倒的那只已经倒下了，不用再收回（Kris 2026-11-19） */
    host.appendChild(tw); const fi=document.querySelector('#battle .ginfo.'+(k==='foe'?'f':'m')); if(fi) fi.classList.add(first?'trhide':'trgone'); }
  /* 双打那一边：两只宝可梦（还在场上的）收回，训练家站在两只中间 */
  function sideD(host,k,html,first){ const sps=[...host.querySelectorAll(k==='foe'?'.gsp.df0,.gsp.df1':'.gsp.dm0,.gsp.dm1')], rs=sps.map(x=>({L:x.offsetLeft,R:x.offsetLeft+x.offsetWidth,T:x.offsetTop,B:x.offsetTop+x.offsetHeight}));
    if(D) ((k==='foe'?D.__frs:D.__mrs)||[]).forEach(r=>{ if(r) rs.push(r); });   /* 那一边都倒下了、场上没有精灵：用倒下时记下的位置 */
    if(!rs.length||!html) return; const tw=document.createElement('div'); tw.className='trwin '+k+(first?' in':''); tw.innerHTML=html; tw.setAttribute('aria-hidden','true');
    const L=Math.min(...rs.map(x=>x.L)), R=Math.max(...rs.map(x=>x.R)), T=Math.min(...rs.map(x=>x.T)), Bm=Math.max(...rs.map(x=>x.B)), H=host.clientHeight;
    if(/class="bk"/.test(html)){ const z=bkSz(heroNow(),H); tw.style.left=Math.round((L+R)/2-z.w/2)+'px'; tw.style.width=z.w+'px'; tw.style.height=z.h+'px'; tw.style.bottom='0'; }
    else if(k==='foe'){ const h=Math.round(H*.26), w=Math.max(R-L,Math.round(H*.5)); tw.style.left=Math.round((L+R)/2-w/2)+'px'; tw.style.width=w+'px'; tw.style.top=(Bm-h)+'px'; tw.style.height=h+'px'; }
    else { tw.style.left=L+'px'; tw.style.width=(R-L)+'px'; tw.style.top=T+'px'; tw.style.height=(Bm-T)+'px'; }
    sps.forEach(sp=>{ if(first&&!sp.classList.contains('fnt')&&!sp.classList.contains('dn')){ sp.classList.add('trcall'); setTimeout(()=>sp.classList.add('trgone'),480); } else sp.classList.add('trgone'); });
    host.appendChild(tw); host.querySelectorAll(k==='foe'?'.ginfo.df0,.ginfo.df1':'.ginfo.dm0,.ginfo.dm1').forEach(fi=>fi.classList.add(first?'trhide':'trgone')); }
  function applyD(){ if(!dWon()) return; const d=D, host=document.querySelector('#battle .garena'); if(!host||host.querySelector('.trwin:not(.thr)')) return; if(!d.__trWin&&xpHold(null)) return;
    const first=!d.__trWin; d.__trWin=1; const hero=heroNow();
    sideD(host,'foe',d.av,first);
    sideD(host,'me',hero&&TRBACK[hero]?`<img class="bk" src="data:image/png;base64,${TRBACK[hero][TRBK[hero].st]}" alt="">`:hero&&TCIMG[hero]?`<img src="data:image/png;base64,${TCIMG[hero]}" alt="">`:'',first); }
  /* 打赢后要等经验条滑完、升级特效（LEVEL UP!、金色粒子）播完，才收回宝可梦、训练家出来（Kris 2026-12-26：以前升级特效还在，宝可梦就被收回了）；最多等 8 秒 */
  let holdT=0, holdTm=0; const xpHold=b=>{ const busy=(b&&b.__xp0)||performance.now()<(window.__lvFxEnd||0); if(!busy){ holdT=0; return false; } if(!holdT) holdT=performance.now(); if(performance.now()-holdT>8000) return false; if(!holdTm) holdTm=setTimeout(()=>{ holdTm=0; try{ apply(); }catch(e){} },150); return true; };
  function apply(){ applyD(); if(!won()) return; const b=B, host=document.querySelector('#battle .garena'); if(!host||host.querySelector('.trwin:not(.thr)')) return; if(!b.__trWin&&xpHold(b)) return;
    const first=!b.__trWin; b.__trWin=1; let hero=null; try{ hero=myCard().hero; }catch(e){}
    side(host,'foe',b.cfg.av,first);
    side(host,'me',hero&&TRBACK[hero]?`<img class="bk" src="data:image/png;base64,${TRBACK[hero][TRBK[hero].st]}" alt="">`:hero&&TCIMG[hero]?`<img src="data:image/png;base64,${TCIMG[hero]}" alt="">`:'',first); }   /* 我方：有背面图用背面图（面朝对方），没有背面图的才用正面图左右翻转 */
  /* 开场流程（Kris 2026-11-18，照影片）：转场结束后，对方从左边滑到右边、我方训练家从右边滑到左下角；
     对方先派出宝可梦（训练家往右退场、精灵球出场），它叫完了，我方训练家才丢球；我方宝可梦叫完了，才能按战斗按钮。
     野生宝可梦：本身从左边滑进来，叫完我方才丢球。 */
  const sleep=ms=>new Promise(r=>setTimeout(()=>{ const w=()=>document.hidden?setTimeout(w,150):r(); w(); },Math.max(0,ms)));   /* 分页切到背景时开场流程停在这一步，切回来才继续（Kris 2026-12-18） */
  /* 人物大小统一（Kris 2026-11-18）：我方背面图照「站姿人物本身的高度」缩放，每个训练家一样高（画面高的 40%）；
     对方训练家不跟着对方宝可梦的大小，固定画面高的 26%，脚踩在对方宝可梦的位置 */
  const bkSz=(hero,H)=>{ const K=TRBK[hero], sc=H*.40/K.sh; return {w:Math.round(K.w*sc),h:Math.round(K.h*sc)}; };
  function foeRect(host,sp,tw){ const H=host.clientHeight, h=Math.round(H*.26), w=Math.max(sp.offsetWidth,Math.round(H*.5)); tw.style.left=Math.round(sp.offsetLeft+sp.offsetWidth/2-w/2)+'px'; tw.style.width=w+'px'; tw.style.top=(sp.offsetTop+sp.offsetHeight-h)+'px'; tw.style.height=h+'px'; }
  const heroNow=()=>{ try{ return myCard().hero; }catch(e){ return null; } };
  /* 我方训练家：站在左下角（背面图），从右边滑进来 */
  function trEnter(host,slideMs){ const hero=heroNow(); if(!hero) return null; const fr=TRBACK[hero], K=TRBK[hero]; if(!fr&&!TCIMG[hero]) return null;
    const tw=document.createElement('div'); tw.className='trwin me thr'; tw.setAttribute('aria-hidden','true'); const H=host.clientHeight, W=host.clientWidth;
    const left=Math.round(W*.08), z=fr?bkSz(hero,H):{w:Math.round(H*.5),h:Math.round(H*.42)}; tw.style.left=left+'px'; tw.style.width=z.w+'px'; tw.style.height=z.h+'px'; tw.style.bottom=fr?'0':Math.round(H*.06)+'px';
    const img=document.createElement('img'); img.alt=''; if(fr){ img.className='bk'; img.src='data:image/png;base64,'+fr[K.st]; } else img.src='data:image/png;base64,'+TCIMG[hero]; tw.appendChild(img); host.appendChild(tw);
    if(slideMs) tw.animate([{transform:`translateX(${W-left}px)`},{transform:'none'}],{duration:slideMs,easing:'linear'});
    tw.__fr=fr; tw.__K=K; tw.__img=img; return tw; }
  /* 我方训练家丢球：一格一格挥手，回传几毫秒后放手；放手后往左退场 */
  function trThrowNow(tw){ if(!tw) return 0; const fr=tw.__fr, K=tw.__K, img=tw.__img, STEP=95, rel=fr?STEP*K.rel:260;
    if(fr){ const seq=[...Array(fr.length).keys()].filter(i=>i!==K.st||i===0); let i=0; const tick=()=>{ if(!tw.isConnected) return; img.src='data:image/png;base64,'+fr[seq[i]]; i++; if(i<seq.length) setTimeout(tick,STEP); }; tick(); }
    else tw.animate([{transform:'none'},{transform:'translateY(-6%) rotate(-6deg)',offset:.5},{transform:'none'}],{duration:420});
    tw.animate([{transform:'none',opacity:1},{transform:'translateX(-120%)',opacity:0}],{duration:520,delay:rel+260,easing:'ease-in',fill:'forwards'}); setTimeout(()=>tw.remove(),rel+820); return rel; }
  /* 对方训练家：站在对方宝可梦的位置，从左边滑进来 */
  function foeEnter(host,av,slideMs){ const sp=host.querySelector('.gsp.foe'); if(!sp||!av) return null; const tw=document.createElement('div'); tw.className='trwin foe thr'; tw.setAttribute('aria-hidden','true'); tw.innerHTML=av;
    foeRect(host,sp,tw); host.appendChild(tw);
    tw.animate([{transform:`translateX(${-(sp.offsetLeft+sp.offsetWidth)}px)`},{transform:'none'}],{duration:slideMs,easing:'linear'}); return tw; }
  function foeEnterD(host,av,slideMs){ const sps=[...host.querySelectorAll('.gsp.df0,.gsp.df1')]; if(!sps.length||!av) return null; const tw=document.createElement('div'); tw.className='trwin foe thr'; tw.setAttribute('aria-hidden','true'); tw.innerHTML=av;
    const L=Math.min(...sps.map(x=>x.offsetLeft)), R=Math.max(...sps.map(x=>x.offsetLeft+x.offsetWidth)), Bm=Math.max(...sps.map(x=>x.offsetTop+x.offsetHeight)), H=host.clientHeight, h=Math.round(H*.26), w=Math.max(R-L,Math.round(H*.5));
    tw.style.left=Math.round((L+R)/2-w/2)+'px'; tw.style.width=w+'px'; tw.style.top=(Bm-h)+'px'; tw.style.height=h+'px'; host.appendChild(tw);
    tw.animate([{transform:`translateX(${-R}px)`},{transform:'none'}],{duration:slideMs,easing:'linear'}); return tw; }
  const SLIDE=900;
  function wildEnter(host,sp,ms,dl){ const dx=-(sp.offsetLeft+sp.offsetWidth), hop=Math.max(14,sp.offsetHeight*.22); sp.style.transformOrigin='50% 92%';
    const HOP=340, T=ms+HOP, k=ms/T;   /* 滑进来的速度跟以前一样（匀速 ms），滑到位再跳一下 */
    sp.animate([{transform:`translateX(${dx}px)`,offset:0},{transform:'translateX(0)',offset:k},{transform:`translateY(${-hop}px) scale(.96,1.05)`,offset:k+(1-k)*.5,easing:'ease-in'},{transform:'translateY(0) scale(1.12,.86)',offset:k+(1-k)*.82},{transform:'none',offset:1}],{duration:T,delay:dl,easing:'linear',fill:'backwards'});
    setTimeout(()=>{ if(!sp.isConnected) return; try{ host.animate([{transform:'translate(0,0)'},{transform:'translate(-3px,3px)'},{transform:'translate(3px,-2px)'},{transform:'translate(-2px,1px)'},{transform:'none'}],{duration:260}); }catch(e){} const r=sp.getBoundingClientRect(), hr=host.getBoundingClientRect(), w=Math.max(r.width,hr.width*.14); groundPuff(host,r.left+r.width/2-hr.left,r.bottom-hr.top-r.height*.06,w,'dust'); },dl+ms+340*.82); }
  function openStart(){ window.__opening=true; document.body.classList.add('opn-lock','opn-hm','opn-if','opn-im'); }   /* 血条框也等宝可梦出来才显示 */
  function openEnd(){ const was=document.body.classList.contains('opn-lock'); window.__opening=false; window.__wxOpenHold=false; document.body.classList.remove('opn-lock','opn-hm','opn-hf','opn-if','opn-im'); wxResync();
    if(was&&fxOn()) document.querySelectorAll('#battle .gmenu .gb').forEach((b,i)=>{ try{ b.animate([{opacity:.55,filter:'grayscale(.6)'},{opacity:1,filter:'none'}],{duration:260,delay:i*90,easing:'ease-out',fill:'backwards'}); }catch(e){} }); }   /* 开场结束：战斗按钮从灰色依次亮起来（2026-12-26；不再先消失再出现，不然看起来闪两次） */
  async function openSeq(){ const st=(typeof D!=='undefined'&&D&&D.my&&!document.querySelector('#modal').hidden)?D:B, dbl=st&&st===D; if(!st) return openEnd();
    const alive=()=>(dbl?D===st:B===st)&&!document.querySelector('#modal').hidden;
    try{
      await sleep((window.__btIntroEnd||0)-420-performance.now()); if(!alive()) return;   /* 转场开始淡出时就开始进场（Kris 2026-11-18：不要只剩野生宝可梦站在暗掉的画面上） */
      const host=document.querySelector('#battle .garena'); if(!host) return;
      const wild=dbl?!!st.wildEnt:(!st.cfg||st.cfg.kind==='wild'||st.cfg.wildEnt||/^(世界 Boss|传说宝可梦挑战)/.test(st.cfg.tag||''));   /* wildEnt：数码宝贝测试对战，对手也直接出现 */   /* 世界 Boss 出场跟野外一样：从左边滑进来、叫一声（Kris 2026-11-20） */
      /* ① 双方进场 */
      const mtw=trEnter(host,SLIDE); let ftw=null;
      const wbOpen=dbl?!!st.raid:/^世界 Boss/.test((st.cfg&&st.cfg.tag)||'');   /* 世界 Boss：Boss 的血量栏等我方宝可梦都出场了才出现（Kris 2026-12-19） */
      if(wild){ document.body.classList.remove('opn-hf'); host.querySelectorAll(dbl?'.gsp.df0,.gsp.df1':'.gsp.foe').forEach(sp=>wildEnter(host,sp,SLIDE,0)); }   /* 野生入场（Kris 2026-12-26）：滑进来、跳一下落地、地面震一下扬起尘土 */
      else if(dbl?st.av:st.cfg.av) ftw=dbl?foeEnterD(host,st.av,SLIDE):foeEnter(host,st.cfg.av,SLIDE);   /* 双打的对方训练家也先进场（Kris 2026-11-20） */
      await sleep(SLIDE+350); if(!alive()) return;
      /* ② 对方派出宝可梦，叫完 */
      if(!wild){ if(ftw){ ftw.animate([{transform:'none',opacity:1},{transform:'translateX(140%)',opacity:0}],{duration:380,easing:'ease-in',fill:'forwards'}); setTimeout(()=>ftw.remove(),400); await sleep(260); }
        const keys=dbl?[0,1].map(i=>['df'+i,st.fo[i]]).filter(x=>x[1]>=0):[['sf',st.fcur]], t=performance.now();
        keys.forEach(([k,v],i)=>{ ENT.act[k]={t0:t+i*350,v}; }); document.body.classList.remove('opn-hf'); entCheck();
        await sleep(950+(keys.length-1)*350); if(!alive()) return; document.body.classList.remove('opn-if');
        for(const [k,v] of keys){ const f=dbl?D.foes[v]:st.foe; if(f) await cryP(f.id); if(!alive()) return; } }
      else { if(!wbOpen) document.body.classList.remove('opn-if'); for(const f of (dbl?st.fo.filter(i=>i>=0).map(i=>D.foes[i]):[st.foe])){ if(f) await cryP(f.id); if(!alive()) return; } }
      /* ②½ 开场的场地 / 天气（传说宝可梦挑战）：对方出场叫完之后放特效（Kris 2026-11-30） */
      { const sw=st.log.findIndex(t=>/^就决定是你了|^去吧/.test(t)); for(const t of st.log.slice(0,sw<0?st.log.length:sw)){ const wxc=isWxCall(t); const d=fldFxLine(t,host,dbl); if(d){ await sleep(wxc?Math.round(d*.75):d); window.__wxOpenHold=false; try{ wxHoldSync(st); }catch(e){} if(wxc) await sleep(Math.round(d*.25)); if(!alive()) return; } } window.__wxOpenHold=false; }
      /* ③ 我方丢球，宝可梦出场，叫完 */
      const myDg=dbl?st.my.some(i=>i>=0&&D.party[i]&&isDgId(D.party[i].me.id)):!!(st.me&&isDgId(st.me.id));   /* 我方是数码宝贝：训练家不丢球，直接退场（Kris 2026-11-30） */
      const rel=myDg?(mtw?(mtw.animate([{transform:'none',opacity:1},{transform:'translateX(-120%)',opacity:0}],{duration:520,easing:'ease-in',fill:'forwards'}),setTimeout(()=>mtw.remove(),540),200):0):trThrowNow(mtw), t=performance.now()+rel, mk=dbl?st.my.map((v,i)=>['dm'+i,v]).filter(x=>x[1]>=0):[['sm',st.mon&&st.mon.uid]];
      mk.forEach(([k,v],i)=>{ ENT.act[k]={t0:t+i*350,v}; }); document.body.classList.remove('opn-hm'); entCheck();
      await sleep(rel+950+(mk.length-1)*350); if(!alive()) return; document.body.classList.remove('opn-im','opn-if');
      for(const [k,v] of mk){ const m=dbl?(D.party[v]&&D.party[v].me):st.me; if(m) await cryP(m.id); if(!alive()) return; }
    }catch(e){ console.warn(e); } finally{ openEnd(); } }
  /* 开战时（有特效才做）：先把流程挂上，第一次画面先不放出场动画（entCheck 看 __openHold），等转场播完再一步一步来 */
  function openArm(wild){ if(!fxOn()||(navigator.webdriver&&!window.__forceOpen)) return;   /* 自动测试不走开场流程 */ window.__openHold=true; window.__wxOpenHold=true; setTimeout(()=>{ const st=(typeof D!=='undefined'&&D&&D.my)?D:B; if(!(st&&st.log&&st.log.some(isWxCall))){ window.__wxOpenHold=false; wxResync(); } },0); openStart(); document.body.classList.add('opn-hf'); const tk=window.__openTk=(window.__openTk||0)+1; { let left=16000; const chk=()=>{ if(!(window.__opening&&window.__openTk===tk)) return; if(!document.hidden) left-=1000; if(left<=0) openEnd(); else setTimeout(chk,1000); }; setTimeout(chk,1000); }   /* 分页在背景的时间不算（Kris 2026-12-18） */   /* 保险：开场流程最多 16 秒，怎样都会解锁按钮 */ setTimeout(()=>{ window.__openHold=false; openSeq(); },0); }
  /* 进入对战的转场（Kris 2026-11-18）：像 GBA 一样先闪两下白光，黑条扫过整个画面，再淡出露出战场；
     转场前半段后面看到的是原本的页面（对战画面先藏起来），黑条盖满后才换成对战画面；这段时间对战音乐先开始播，宝可梦出场、训练家丢球都等转场播完。野生：横条；训练家：竖条＋精灵球；世界 Boss（还有没有人物图的馆主类对战）：斜条＋精灵球；馆主 / 四天王 / 冠军 / 传奇训练家：VS 转场（vsIntro） */
  const INTRO=1900;   /* 闪光 0～0.7 秒，黑条 0.7～1.25 秒扫满，全黑停一下，1.5 秒开始淡出 */ window.__btIntroEnd=0;
  function btIntro(kind,av,nob,logo){   /* logo：讨伐战用组织标志代替精灵球 */ if(!fxOn()) return;   /* nob：数码宝贝对战，转场不放精灵球（Kris 2026-11-30） */ const old=document.querySelector('.btin'); if(old) old.remove();
    if(kind==='vs'&&av) return vsIntro(av);
    const el=document.createElement('div'); el.className='btin '+kind; el.setAttribute('aria-hidden','true'); el.innerHTML='<i></i>'.repeat(8)+(kind!=='wild'&&!nob?(logo?`<b class="lg"><img src="${logo}" alt=""></b>`:`<b>${iImg('ball',96)}</b>`):''); document.body.appendChild(el);
    window.__btIntroEnd=performance.now()+INTRO; document.body.classList.add('btwait'); setTimeout(()=>document.body.classList.remove('btwait'),1380);   /* 黑条盖满之前，后面看到的还是原本的页面；全黑了才换成对战画面（Kris 2026-11-18） */
    setTimeout(()=>el.classList.add('out'),INTRO-400); setTimeout(()=>{ el.remove(); document.body.classList.remove('btwait'); },INTRO+120);
    setTimeout(()=>{ if(window.__bgmSync) __bgmSync(); },0); }
  /* 馆主 / 四天王 / 冠军 / 传奇训练家：照绿宝石打四天王的 VS 转场（Kris 2026-11-18）
     ① 粉红色带从左边滑进来、对手的人物图冲进带子里，一颗精灵球划过；② 蓝色带从右边滑进来，我方训练家站在上面；
     ③ 白光盖满 → 全黑（这时才换成对战画面）；④ 黑幕从中间一条横线往上下拉开，露出战场 */
  const VSLEN=3000;
  function vsIntro(av){ let hero=null; try{ hero=myCard().hero; }catch(e){}
    const el=document.createElement('div'); el.className='btin vs'; el.setAttribute('aria-hidden','true');
    el.innerHTML=`<div class="vsd"></div><div class="vsb f"><div class="vsl"></div><div class="vsp">${av}</div><span class="vsball">${iImg('ball',40)}</span></div>
      <div class="vsb m"><div class="vsl"></div><div class="vsp">${hero&&TCIMG[hero]?`<img src="data:image/png;base64,${TCIMG[hero]}" alt="">`:''}</div></div>
      <div class="vsw"></div><div class="vsk t"></div><div class="vsk b"></div>`;
    document.body.appendChild(el); window.__btIntroEnd=performance.now()+VSLEN; document.body.classList.add('btwait');
    setTimeout(()=>document.body.classList.remove('btwait'),2250);   /* 全黑了才换成对战画面 */
    setTimeout(()=>el.classList.add('open'),2350); setTimeout(()=>{ el.remove(); document.body.classList.remove('btwait'); },VSLEN+80);
    setTimeout(()=>{ if(window.__bgmSync) __bgmSync(); },0); }
  const kindOf=cfg=>{ if(!cfg||cfg.kind==='wild'||(cfg.wildEnt&&!/^(世界 Boss|传说宝可梦挑战)/.test(cfg.tag||''))) return 'wild'; const t=cfg.tag||''; if(/^(道馆挑战|道馆重赛|四天王|冠军战|四天王重赛|传奇训练家|传奇训练家重赛|超级进化挑战)$/.test(t)) return cfg.av?'vs':'boss'; return /^(世界 Boss|传说宝可梦挑战)/.test(t)?'boss':'trainer'; };
  /* 转场要在真正开打时才播：有「出战队伍」窗的话，等玩家按「出战」才播（Kris 2026-11-18） */
  let pend=null;
  /* 分页在背景时（真人对战开两个分页、或切到别的分页时对方按了开始）：转场和开场流程先不放，宝可梦先藏着，等切回这个分页才从头放（Kris 2026-12-18：
     背景分页的计时器和动画不会真的播，切回来时开场早就跑完了，看起来没有丢球、没有出场动作） */
  function introRun(k){ if(!fxOn()) return; if(!document.hidden){ btIntro(k.k,k.av,k.nob,k.logo); openArm(k.k==='wild'); return; }
    if(navigator.webdriver&&!window.__forceOpen) return;
    window.__openHold=true; window.__wxOpenHold=true; openStart(); document.body.classList.add('opn-hf'); const tk=window.__introTk=(window.__introTk||0)+1;
    const go=()=>{ if(document.hidden) return; document.removeEventListener('visibilitychange',go); if(window.__introTk!==tk) return;
      if(document.querySelector('#modal').hidden){ window.__openHold=false; return openEnd(); }   /* 对战已经结束了 */
      btIntro(k.k,k.av,k.nob,k.logo); openArm(k.k==='wild'); };
    document.addEventListener('visibilitychange',go); }
  window.__introRun=introRun;
  { const _tp=teamPop; teamPop=function(title,go,dbl,info){ const k=pend; pend=null; return _tp.call(this,title,function(){ if(k) try{ introRun(k); }catch(e){} return go.apply(this,arguments); },dbl,info); }; }
  const popWill=cfg=>!window.__noTeamPop&&!(cfg&&cfg.noPop);
  { const _sb=startBattle; startBattle=function(cfg){ const k={k:kindOf(cfg),av:cfg&&cfg.av,nob:!!(cfg&&cfg.unit==='数码宝贝'),logo:cfg&&cfg.logo}; if(popWill(cfg)) pend=k; else try{ introRun(k); }catch(e){} return _sb.apply(this,arguments); }; }
  { const _sd=startDouble; startDouble=function(){ const o=arguments[7]||{}, k={k:o.vs&&o.av?'vs':o.wild?'boss':'trainer',av:o.av,logo:o.logo};   /* 双打道馆也用 VS 转场（Kris 2026-11-20） */ if(popWill(o.noPop?o:null)) pend=k; else try{ introRun(k); }catch(e){} return _sd.apply(this,arguments); }; }
  const mo=new MutationObserver(()=>{ try{ apply(); }catch(e){} });
  const arm=()=>{ const h=document.getElementById('battle'); if(h&&!h.__trw){ h.__trw=1; mo.observe(h,{childList:true,subtree:true}); } }; arm(); setInterval(arm,1500);
  const st=document.createElement('style'); st.textContent=`
#battle .gsp.trcall .gs{animation:trcall .48s ease-in forwards}@keyframes trcall{0%{filter:none;transform:none;opacity:1}35%{filter:brightness(1.6) sepia(1) saturate(6) hue-rotate(-30deg);transform:none;opacity:1}100%{filter:brightness(2) sepia(1) saturate(8) hue-rotate(-30deg);transform:scale(.05) translateY(40%);opacity:0}}
#battle .gsp.trgone,.trgone *,#battle .ginfo.trgone{visibility:hidden!important}#battle .ginfo.trhide{animation:trhide .3s .3s forwards}@keyframes trhide{to{opacity:0;visibility:hidden}}
#battle .trwin{position:absolute;z-index:3;display:flex;align-items:flex-end;justify-content:center;pointer-events:none}#battle .trwin img{width:auto!important;height:100%!important;max-width:100%;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 6px 6px rgba(0,0,0,.3))}#battle .trwin>span{height:100%;display:flex;align-items:flex-end;justify-content:center}#battle .trwin>span img{height:100%!important}
#battle .trwin.in{animation:trin .55s .45s cubic-bezier(.2,.8,.3,1) both}@keyframes trin{from{transform:translateX(70%);opacity:0}to{transform:none;opacity:1}}#battle .trwin.me img:not(.bk){transform:scaleX(-1)}   /* 没有背面图的我方训练家左右翻转，面朝对方 */#battle .trwin.me img.bk{max-width:none}#battle .trwin.me.in{animation-name:trinm}@keyframes trinm{from{transform:translateX(-70%);opacity:0}to{transform:none;opacity:1}}
body.btwait #modal,body.btwait #modal *{visibility:hidden!important}body.wxhold #battle .wxtag,body.wxhold #battle .wxcv{visibility:hidden}body.wxhold #battle .garena[class*="wx-"]::before,body.wxhold #battle .garena[class*="wx-"]::after{opacity:0!important}body.opn-hm #battle .gsp.me,body.opn-hm #battle .gsp.dm0,body.opn-hm #battle .gsp.dm1,body.opn-hm #battle .gsp.dm2,body.opn-hm #battle .gsp.dm3,body.opn-hf #battle .gsp.foe,body.opn-hf #battle .gsp.df0,body.opn-hf #battle .gsp.df1{visibility:hidden}body.opn-lock #battle button,body.gimlock #battle button{pointer-events:none;filter:grayscale(.6);opacity:.55}#battle .garena .ginfo{transition:opacity .35s ease,transform .45s cubic-bezier(.2,1.35,.4,1)}body.opn-if #battle .ginfo.f,body.opn-if #battle .ginfo[class*=" df"]{opacity:0;transform:translateX(-110%)}body.opn-im #battle .ginfo.m,body.opn-im #battle .ginfo[class*=" dm"]{opacity:0;transform:translateX(110%)}.btin{position:fixed;inset:0;z-index:400;overflow:hidden;pointer-events:all}.btin::before{content:"";position:absolute;inset:0;z-index:2;background:#fff;opacity:0;animation:btfl .34s linear 2}@keyframes btfl{0%,100%{opacity:0}45%,55%{opacity:1}}
.btin i{position:absolute;z-index:1;background:#0b0d10;animation:btin .42s cubic-bezier(.4,0,.2,1) both}.btin.wild i{left:0;width:100%;height:12.6%}.btin.wild i:nth-child(odd){--f:-101%}.btin.wild i:nth-child(even){--f:101%}
@keyframes btin{from{transform:translateX(var(--f))}to{transform:none}}
${[0,1,2,3,4,5,6,7].map(k=>`.btin i:nth-child(${k+1}){animation-delay:${(.68+k*.035).toFixed(3)}s}.btin.wild i:nth-child(${k+1}){top:${k*12.5}%}.btin.trainer i:nth-child(${k+1}){left:${k*12.5}%}.btin.boss i:nth-child(${k+1}){left:${k*19-26}%}`).join('')}
.btin.trainer i,.btin.boss i{top:0;height:100%;width:12.6%;animation-name:btinv}.btin.trainer i:nth-child(odd),.btin.boss i:nth-child(odd){--f:-101%}.btin.trainer i:nth-child(even),.btin.boss i:nth-child(even){--f:101%}@keyframes btinv{from{transform:translateY(var(--f))}to{transform:none}}
.btin.boss i{width:19.5%}.btin.boss{transform:skewX(-18deg) scale(1.35)}
.btin b{position:absolute;z-index:3;left:50%;top:50%;width:96px;height:96px;margin:-48px 0 0 -48px;animation:btball .9s .55s cubic-bezier(.3,.7,.3,1) both}.btin b img{display:block;width:100%!important;height:100%!important;image-rendering:pixelated}.btin b.lg{width:132px;height:132px;margin:-66px 0 0 -66px}.btin b.lg img{object-fit:contain;image-rendering:auto;filter:drop-shadow(0 0 10px #fff8) drop-shadow(0 4px 6px #0008)}@keyframes btball{from{transform:scale(0) rotate(-540deg);opacity:0}60%{opacity:1}to{transform:scale(1) rotate(0);opacity:1}}
.btin.out{animation:btout .4s ease-in forwards}
.btin.vs{background:none}.btin.vs::before{display:none}.vsd{position:absolute;inset:0;background:rgba(0,0,0,.45);animation:vsfade .3s both}
.vsb{position:absolute;left:0;width:100%;height:22%;overflow:hidden}.vsb.f{top:20%;background:linear-gradient(#ff7fd6,#e23aa8 55%,#c42590);animation:vsinl .4s .15s cubic-bezier(.2,.8,.3,1) both}.vsb.m{top:44%;background:linear-gradient(#8fd2ff,#3b9be6 55%,#2a7fd0);animation:vsinr .4s .35s cubic-bezier(.2,.8,.3,1) both}
.vsl{position:absolute;inset:0;background:repeating-linear-gradient(transparent 0 9px,rgba(255,255,255,.55) 9px 11px,transparent 11px 23px),linear-gradient(90deg,transparent,rgba(255,255,255,.25) 50%,transparent);background-size:100% 100%,60% 100%;animation:vsln .35s linear infinite}
.vsp{position:absolute;top:-3%;height:250%;display:flex;align-items:flex-start;justify-content:center}   /* 人物放大成半身特写，像 GBA 的头像 */.vsp img{height:100%!important;width:auto!important;max-width:none;image-rendering:pixelated;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25))}.vsp>span{height:100%;display:flex;align-items:flex-start}.vsp>span img{height:100%!important}
.vsb.f .vsp{right:16%;animation:vspf .35s .5s cubic-bezier(.2,.8,.3,1) both}.vsb.m .vsp{left:38%;animation:vspm .35s .7s cubic-bezier(.2,.8,.3,1) both}
.vsball{position:absolute;top:50%;width:40px;height:40px;margin-top:-20px;left:-60px;animation:vsball .7s .75s linear both}.vsball img{width:100%!important;height:100%!important;image-rendering:pixelated}
.vsw{position:absolute;inset:0;background:#fff;opacity:0;animation:vsw .5s 1.55s ease-in forwards}
.vsk{position:absolute;left:0;width:100%;height:50.5%;background:#000;opacity:0;animation:vsk .25s 2s linear forwards}.vsk.t{top:0}.vsk.b{bottom:0}
.btin.vs.open .vsw,.btin.vs.open .vsb,.btin.vs.open .vsd{display:none}.btin.vs.open .vsk{opacity:1;animation:none;transition:transform .6s cubic-bezier(.5,0,.3,1)}.btin.vs.open .vsk.t{transform:translateY(-100%)}.btin.vs.open .vsk.b{transform:translateY(100%)}
@keyframes vsfade{from{opacity:0}}@keyframes vsinl{from{transform:translateX(-101%)}}@keyframes vsinr{from{transform:translateX(101%)}}@keyframes vsln{from{background-position:0 0,-60% 0}to{background-position:0 0,160% 0}}
@keyframes vspf{from{transform:translateX(160%)}}@keyframes vspm{from{transform:translateX(-260%)}}@keyframes vsball{from{left:-60px;transform:rotate(0)}to{left:110%;transform:rotate(900deg)}}@keyframes vsw{to{opacity:1}}@keyframes vsk{to{opacity:1}}@keyframes btout{to{opacity:0}}
@media (prefers-reduced-motion:reduce){.btin{display:none}#battle .trwin.in,#battle .gsp.trcall .gs{animation:none}}`;
  document.head.appendChild(st);
})();
/* ===== 第十六阶段结束 ===== */
/* ===== 第十七阶段（Kris 2026-11-19）：打赢道馆馆主、第一次拿到徽章时，弹出「获得徽章」的窗口，放 GBA「得到徽章」的音效 =====
   什么时候弹：对战打完、胜利画面（训练家走出来、出现「关闭」按钮）停一下之后；如果先按了「关闭」，就关掉对战后马上弹。
   重打已经拿过徽章的道馆不弹 */
(function(){
  let pend=null, armed=null, seenAt=0; const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  /* 挑战一个还没拿到徽章的道馆：记下来，等徽章真的到手 */
  const _fg=fightGym; fightGym=function(ri,gi){ try{ if(!S.badges[ri+'-'+gi]) armed={ri,gi,tm:Object.keys(S.tm||{}).length}; }catch(e){} return _fg.apply(this,arguments); };
  const battleOpen=()=>{ const m=document.getElementById('modal'); return !!(m&&!m.hidden&&document.querySelector('#battle')); };
  const overNow=()=>{ const st=(typeof D!=='undefined'&&D&&D.my)?D:(typeof B!=='undefined'?B:null); if(!st) return false; return !!st.over&&!st.busy; };
  setInterval(()=>{ try{
    if(armed&&S.badges[armed.ri+'-'+armed.gi]){ pend=armed; armed=null; seenAt=0; }
    if(!pend||document.querySelector('.bdpop')) return;
    if(battleOpen()){ const done=[...document.querySelectorAll('#battle [data-m="done"],#battle [data-d="close"]')].some(x=>x.offsetParent); if(!(overNow()&&done)){ seenAt=0; return; }
      if(!seenAt){ seenAt=performance.now(); return; } if(performance.now()-seenAt<900) return; }   /* 胜利画面出来后停 0.9 秒再弹 */
    const p=pend; pend=null; show(p); }catch(e){} },200);
  function show(p){ const R=TR.regions[p.ri], g=R.gyms[p.gi]; if(!g) return; const nm=g.badge_zh||'徽章', got=R.gyms.filter((x,i)=>S.badges[p.ri+'-'+i]).length;
    const n=(()=>{ try{ return tmFor(g); }catch(e){ return null; } })(), tm=n!=null&&TMS[n]&&MV[TMS[n]]?`TM${String(n).padStart(2,'0')} ${MV[TMS[n]][0]}`:'';
    const img=BADGEIMG[p.ri+'-'+p.gi]?`<img src="data:image/png;base64,${BADGEIMG[p.ri+'-'+p.gi]}" alt="">`:`<span class="bdfb" style="--c:${TYC[g.type_zh]||'#888'}">${nm.slice(0,2)}</span>`;
    const w=document.createElement('div'); w.className='bdpop'; w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-label','获得徽章');
    w.innerHTML=`<div class="bdbox"><div class="bdhd">获得徽章！</div>
      <div class="bdart"><i class="bdrays" aria-hidden="true"></i><i class="bdsp s1" aria-hidden="true"></i><i class="bdsp s2" aria-hidden="true"></i><i class="bdsp s3" aria-hidden="true"></i><div class="bdimg">${img}</div></div>
      <div class="bdnm">${esc(nm)}</div>
      <p class="bdtx">打赢了${esc(R.region_zh)}道馆馆主 <b>${esc(g.zh)}</b>，得到了 <b>${esc(nm)}</b>！${tm?`<br>还得到了 <b>${esc(tm)}</b>。`:''}</p>
      <div class="bdrow">${R.gyms.map((x,i)=>`<span class="${i===p.gi?'new':''}">${badgeIcon(x,S.badges[p.ri+'-'+i],p.ri,i)}</span>`).join('')}</div>
      <div class="bdcnt">${esc(R.region_zh)}徽章 ${got} / ${R.gyms.length}${got>=R.gyms.length?' · 可以挑战四天王了！':''}</div>
      <button type="button" class="btn bdok">太好了！</button></div>`;
    document.body.appendChild(w); requestAnimationFrame(()=>w.classList.add('on'));
    try{ window.__jingle&&window.__jingle('medal',5600,{force:1}); }catch(e){}
    const ok=w.querySelector('.bdok'); setTimeout(()=>{ try{ ok.focus({preventScroll:true}); }catch(e){} },350);
    const close=()=>{ w.classList.remove('on'); setTimeout(()=>w.remove(),250); document.removeEventListener('keydown',key,true); };
    const key=e=>{ if(e.key==='Escape'||e.key==='Enter'){ e.preventDefault(); close(); } };
    ok.onclick=close; document.addEventListener('keydown',key,true); }
  const st=document.createElement('style'); st.textContent=`
.bdpop{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(16,18,40,.55);opacity:0;transition:opacity .25s}
.bdpop.on{opacity:1}
.bdbox{width:min(420px,100%);background:#f8f8f8;border:4px solid #485070;border-radius:12px;box-shadow:inset 0 0 0 3px #c8d4ec,0 8px 0 rgba(20,20,40,.35);padding:18px 20px 20px;text-align:center;color:#383848;transform:scale(.85);transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.bdpop.on .bdbox{transform:none}
.bdhd{display:inline-block;padding:4px 16px;background:#1b1838;color:#fcd07c;font:400 20px var(--pix);letter-spacing:.12em;box-shadow:0 0 0 3px #fcd07c,0 0 0 6px #1b1838}
.bdart{position:relative;width:180px;height:150px;margin:14px auto 4px;display:flex;align-items:center;justify-content:center}
.bdrays{position:absolute;inset:-10px;background:repeating-conic-gradient(from 0deg,rgba(252,208,124,.55) 0 12deg,transparent 12deg 30deg);border-radius:50%;-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%);animation:bdspin 9s linear infinite}
.bdimg{position:relative;animation:bdpop .7s cubic-bezier(.3,1.7,.5,1) both .15s}
.bdimg img{width:112px;height:112px;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 4px 0 rgba(27,24,56,.35))}
.bdfb{display:flex;align-items:center;justify-content:center;width:100px;height:100px;border-radius:50%;background:var(--c);border:5px solid #fff;box-shadow:0 0 0 3px var(--c);color:#fff;font:400 26px var(--pix)}
.bdsp{position:absolute;width:10px;height:10px;background:#fff;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:bdtw 1.4s ease-in-out infinite}
.bdsp.s1{left:22px;top:24px}.bdsp.s2{right:20px;top:46px;animation-delay:.45s;width:14px;height:14px}.bdsp.s3{left:40px;bottom:16px;animation-delay:.9s}
.bdnm{font:400 24px var(--pix);color:#1b1838;letter-spacing:.06em}
.bdtx{margin:6px 0 12px;font-size:14px;line-height:1.7;color:#4a4a5a}.bdtx b{color:#1b1838}
.bdrow{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-bottom:6px}.bdrow>span{display:inline-flex;border-radius:50%}
.bdrow .bdg{width:34px;height:34px}.bdrow .bdg img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated}.bdrow .badge{width:32px;height:32px;font-size:10px}
.bdrow .new{animation:bdnew 1.2s ease-in-out .6s 3;box-shadow:0 0 0 3px #fcd07c}
.bdcnt{font-size:13px;color:#68708a;margin-bottom:14px}
.bdok{min-width:140px;font:400 17px var(--pix);letter-spacing:.1em}
@keyframes bdspin{to{transform:rotate(360deg)}}
@keyframes bdpop{0%{transform:scale(0) rotate(-200deg);opacity:0}100%{transform:none;opacity:1}}
@keyframes bdtw{0%,100%{transform:scale(.3);opacity:.2}50%{transform:scale(1);opacity:1}}
@keyframes bdnew{50%{transform:scale(1.25)}}
@media (prefers-reduced-motion:reduce){.bdrays,.bdimg,.bdsp,.bdrow .new{animation:none}.bdbox{transition:none}}`;
  document.head.appendChild(st);
})();
/* ===== 第十七阶段结束 ===== */
/* ===== 第十八阶段（Kris 2026-11-19）：宝可梦的状态带到下一场 + 宝可梦中心 =====
   · 对战中每次画面停下来（不在回放），就把上场宝可梦现在的 HP、异常状态、PP 写回牧场里的那只（中途关掉也不会回满）
   · 队伍全倒（眼前一片漆黑）：关掉对战后扣一点金币、全部治好、回到宝可梦中心（跟 GBA 一样）
   · 宝可梦中心：免费、马上治好全部宝可梦（HP、异常状态、PP） */
function pSync(st){ if(!st||!st.party) return; const sing=st===B;
  st.party.forEach((p,i)=>{ const m=p.real; if(!m||m.test||!S.mons.includes(m)) return;
    const act=sing&&i===st.cur, me=act?st.me:p.me, mh=act?st.mh:p.mh, mx=act?st.mx:p.mx, pp=act?st.pp:p.pp, mvs=act?st.mvs:p.mvs;
    if(mh<=0) m.hpr=0; else if(mh>=mx) delete m.hpr; else m.hpr=Math.min(.999,Math.max(.01,mh/mx));
    const sta=mh>0&&me&&me.sta?(st.over&&me.sta==='tox'?'psn':me.sta):'';   /* 剧毒：对战结束后变回普通中毒 */
    if(sta){ m.sta=sta; if(sta==='slp') m.slpT=Math.max(0,me.slpT||0); else delete m.slpT; } else { delete m.sta; delete m.slpT; }
    if(mvs&&pp){ const o={}; mvs.forEach((id,j)=>{ if(pp[j]!=null&&pp[j]<ppMax(m,id)) o[id]=Math.max(0,pp[j]); }); if(Object.keys(o).length) m.pp=o; else delete m.pp; } });
  if(st.whiteout&&!st.__wo&&!(st.cfg&&st.cfg.test)){ st.__wo=1; S.wo=1; } }   /* 测试对战输了不扣钱 */
{ const _br=bRender; bRender=function(){ const r=_br.apply(this,arguments); try{ if(B&&!B.busy) pSync(B); }catch(e){} return r; }; }
setInterval(()=>{ try{ if(B&&!B.busy) pSync(B); if(typeof D!=='undefined'&&D&&!D.busy) pSync(D); }catch(e){} },400);   /* 回放结束时用的是内部的画面函数，这里再补一次 */
{ const _dr=dRender; dRender=function(){ const r=_dr.apply(this,arguments); try{ if(typeof D!=='undefined'&&D&&!D.busy) pSync(D); }catch(e){} return r; }; }
/* 全倒：等对战关掉再处理（扣钱 = 队伍最高等级 × 徽章数对应的倍数，跟 GBA 一样，最多扣到 0） */
try{ S.mons.forEach(m=>{ delete m.rest; }); }catch(e){}   /* 旧存档里「战败休息」的时间不用了 */
const WO_MUL=[8,16,24,36,48,64,80,100,120];
function woLoss(){ const lv=Math.max(1,...S.team.map(mon).filter(Boolean).map(m=>m.lv)), bd=Math.min(8,Object.keys(S.badges||{}).length); return Math.min(S.coins,lv*WO_MUL[bd]); }
function doWhiteout(){ if(!S.wo) return; delete S.wo; const c=woLoss(); S.coins-=c; S.mons.forEach(healMon); save(); PCJUST={wo:c}; go('pcenter'); }
setInterval(()=>{ try{ if(S.wo&&!B&&!(typeof D!=='undefined'&&D)&&$('#modal').hidden) doWhiteout(); }catch(e){} },300);
/* 宝可梦中心有几只要治疗（队伍里的），显示在「培养 → 宝可梦中心」旁边 */
{ const _po=pendingOf; pendingOf=function(){ const r=_po.apply(this,arguments); try{ const n=S.team.map(mon).filter(m=>m&&needHeal(m)).length; if(n) r.pcenter=n; }catch(e){} return r; }; }
/* 队伍页上方：有倒下或受伤的就提醒一句，能直接去宝可梦中心 */
function pcHint(){ const ms=S.team.map(mon).filter(m=>m&&needHeal(m)); if(!ms.length) return ''; const fn=ms.filter(isFnt).length;
  return `<div class="card pchint"><span>${fn?`<b>${fn} 只倒下了</b>，不能上场。`:''}${ms.length-fn?`${ms.length-fn} 只受了伤或 PP 用掉了。`:''}到宝可梦中心可以免费治好。</span><button class="btn" data-go="pcenter">去宝可梦中心</button></div>`; }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-go="pcenter"]'); if(b) go('pcenter'); });
let PCJUST=null, PCBUSY=false;
/* 宝可梦中心（Kris 2026-11-19）：可以自己挑要治疗哪几只 —— 「队伍」「牧场」两页，点宝可梦选取 / 取消；也可以一次全部治好 */
let PCSEL=new Set(), PCTAB='team', PCONLY=false, PCPP=new Set();
/* 宝可梦中心改版（Kris 2026-12-23）：顶部三个数字、分页带数量、治疗区按状态变（全部健康时缩成一条）、卡片（大图、HP 条、异常颜色、PP 折叠）、受伤的排前面、只看待治疗、底部固定治疗栏 */
const pcPpLow=m=>getMoves(m).filter(id=>ppLeft(m,id)<ppMax(m,id)).length, pcPpZero=m=>getMoves(m).filter(id=>ppLeft(m,id)===0).length;
const pcRank=m=>isFnt(m)?0:monHpR(m)<1?1+monHpR(m):m.sta?2.5:pcPpLow(m)?3:9;   /* 倒下 → HP 低 → 异常 → PP 不足 → 健康 */
function rCenter(){
  const tm=S.team.map(mon).filter(Boolean), box=S.mons.filter(m=>!S.team.includes(m.uid)&&needHeal(m)).sort((a,b)=>pcRank(a)-pcRank(b)), need=S.mons.filter(needHeal), just=PCJUST; PCJUST=null;
  PCSEL=new Set([...PCSEL].filter(u=>{ const m=mon(u); return m&&needHeal(m); }));
  const tmNeed=tm.filter(needHeal), sel=[...PCSEL].map(mon).filter(Boolean), base=PCTAB==='box'?box:tm.slice().sort((a,b)=>pcRank(a)-pcRank(b)), list=PCONLY?base.filter(needHeal):base, canSel=list.filter(needHeal), BOXMAX=120;
  const bar=m=>{ const r=monHpR(m), c=r>.5?'g':r>.2?'y':'r'; return `<div class="pchp"><span>HP</span><div class="pcbar2"><i class="${c}" style="width:${isFnt(m)?0:Math.max(3,Math.round(r*100))}%"></i></div><b>${isFnt(m)?'0':curHp(m)} / ${maxhp(m)}</b></div>`; };
  const ppBox=m=>{ const lo=pcPpLow(m), z=pcPpZero(m), open=PCPP.has(m.uid); return `<div class="pcppw"><button type="button" class="pcppt ${lo?'lo':''}" data-pcpp="${m.uid}" aria-expanded="${open}">${lo?`PP 不足 ${lo} 招${z?`（${z} 招用完）`:''}`:'PP 全满'} <i>${open?'▴':'▾'}</i></button>${open?`<div class="pcpps">${getMoves(m).map(id=>{ const l=ppLeft(m,id), x=ppMax(m,id); return `<span class="pcpp ${l===0?'z':l<x?'lo':''}">${MV[id][0]} <b>${l}/${x}</b></span>`; }).join('')}</div>`:''}</div>`; };
  const tags=m=>`${isFnt(m)?'<span class="pct dn">倒下</span>':''}${m.sta&&STA_TAG[m.sta]?`<span class="pct" style="background:${STA_TAG[m.sta][1]}">${STA_TAG[m.sta][0]}</span>`:''}${!isFnt(m)&&monHpR(m)<1?'<span class="pct hurt">受伤</span>':''}${pcPpLow(m)?'<span class="pct pp">PP 不足</span>':''}${needHeal(m)?'':'<span class="pct ok">健康</span>'}`;
  const row=m=>{ const nh=needHeal(m), on=PCSEL.has(m.uid);
    return `<div class="pcm2 ${isFnt(m)?'fnt':''} ${on?'on':''} ${nh?'need':'ok'}" ${nh?`data-pcsel="${m.uid}" role="checkbox" tabindex="0" aria-checked="${on}" aria-label="${nameOf(m)}（点一下${on?'取消':'选取'}）"`:''}>${nh?`<i class="pcck" aria-hidden="true">${on?'✓':''}</i>`:''}<img src="${spm(m)}" alt=""><div class="pci"><div class="pcn"><b title="${nameOf(m)}">${nameOf(m)}</b><span class="muted">Lv${m.lv}</span></div><div class="pctags">${tags(m)}<span class="pcty">${typeStr(m.id)}</span></div>${bar(m)}${ppBox(m)}</div></div>`; };
  const msg=just&&just.wo!=null?`队伍全部倒下了……你急急忙忙跑回了宝可梦中心${just.wo?`，慌乱中掉了 <b>${just.wo.toLocaleString()}</b> 金币`:''}。宝可梦们已经治好了，下次小心一点！`
    :just&&just.heal?'久等了！所有宝可梦已经恢复健康！期待你再来！'
    :need.length?`欢迎来到宝可梦中心！有 <b>${need.length}</b> 只需要治疗。点下面的宝可梦选要治疗哪几只，或者全部治好。`:'欢迎来到宝可梦中心！你的宝可梦都很有精神。';
  const balls=(sel.length?sel:tm).slice(0,6), btns=(id1,id2)=>`<button class="btn ${sel.length?'':'alt'} pcgo" ${id1} ${sel.length&&!PCBUSY?'':'disabled'} title="${sel.length?'':'先点下面要治疗的宝可梦'}">${sel.length?`治疗选中的（${sel.length} 只）`:'治疗选中的'}</button><button class="btn ${sel.length?'alt':''} pcgo" ${id2} ${need.length&&!PCBUSY?'':'disabled'}>${need.length?`全部治疗（${need.length} 只）`:'不需要治疗'}</button>`;
  const stat=(lab,n,cls)=>`<div class="pcst ${cls||''}"><small>${lab}</small><b>${n}</b><em>只</em></div>`;
  const healArea=`<div class="card pcarea"><div class="pcin">
    <div class="pcdesk"><img class="pcchan joy ${just?'bow':''}" src="${JOY_IMG}" alt="乔伊小姐" ${just?`onload="if(!this.__b){this.__b=1;const s=this.src;setTimeout(()=>{this.src=JOY_BOW;setTimeout(()=>{this.src=s;},1100);},250);}"`:''}><div class="pcmach" aria-hidden="true">${[0,1,2,3,4,5].map(i=>`<i class="pcs ${i<balls.length?'has':''}">${i<balls.length?iImg(monBall(balls[i]),22):''}</i>`).join('')}<span class="pcscr"></span></div></div>
    <div class="pctalk"><p>${msg}</p><div class="pcprog" hidden><div class="pcprb"><i></i></div><small>治疗中……</small></div><div class="row pcbtns" style="gap:8px">${btns('id="pcsel"','id="pcheal"')}</div>${sel.length||!need.length?'':`<div class="muted pcwhy">还没选宝可梦：点下面的卡片选几只，或按「全部治疗」</div>`}</div></div></div>`;
  const tabB=(k,lab,n,tot)=>`<button role="tab" aria-selected="${PCTAB===k}" data-pctab="${k}">${lab}${tot!=null?`（${tot}）`:''}${n?`<span class="pcdot">${n} 只要治疗</span>`:''}</button>`;
  $('#main').innerHTML=`<section class="panel"><div class="card xhero xhs pcxh"><div class="xart" style="background-image:url(${PC_IMG})"></div><div class="xin"><h2 class="xt"><span class="xi">🏥</span>宝可梦中心</h2><div class="muted">免费治好 HP、异常状态和 PP。</div>
    <div class="pcsts">${stat('队伍',tm.length)}${stat('队伍待治疗',tmNeed.length,tmNeed.length?'warn':'')}${stat('牧场待治疗',box.length,box.length?'warn':'')}</div></div></div>
    ${healArea}
    <div class="card pccard"><div class="row" style="justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap"><div class="pz-seg" role="tablist">${tabB('team','队伍',tmNeed.length,`${tm.length}/6`)}${tabB('box','牧场',box.length,null)}</div>
      <div class="row" style="gap:6px;flex-wrap:wrap"><label class="pconly"><input type="checkbox" id="pconly" ${PCONLY?'checked':''}> 只看待治疗</label><button class="btn alt" id="pcall" ${canSel.length&&canSel.some(m=>!PCSEL.has(m.uid))?'':'disabled'}>选这一页全部</button><button class="btn alt" id="pcnone" ${sel.length?'':'disabled'}>全不选</button></div></div>
    <div class="pclist">${list.slice(0,PCTAB==='box'?BOXMAX:6).map(row).join('')||`<div class="muted">${PCTAB==='box'?'牧场里的宝可梦都很有精神。':PCONLY?'队伍里没有要治疗的。':'队伍是空的'}</div>`}</div>
    ${PCTAB==='box'&&box.length>BOXMAX?`<div class="muted" style="margin-top:8px">只列出最需要治疗的 ${BOXMAX} 只；「全部治疗」会把 ${box.length} 只一起治好。</div>`:''}</div></section>`;   /* 底下那排「已选 · 治疗选中的 · 全部治疗」和上面重复，拿掉（Kris 2026-12-28） */
  const tog=u=>{ if(PCBUSY) return; PCSEL.has(u)?PCSEL.delete(u):PCSEL.add(u); rCenter(); };
  document.querySelectorAll('[data-pcsel]').forEach(x=>{ x.onclick=e=>{ if(e.target.closest('[data-pcpp]')) return; tog(+x.dataset.pcsel); }; x.onkeydown=e=>{ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); tog(+x.dataset.pcsel); } }; });
  document.querySelectorAll('[data-pcpp]').forEach(x=>x.onclick=e=>{ e.stopPropagation(); const u=+x.dataset.pcpp; PCPP.has(u)?PCPP.delete(u):PCPP.add(u); rCenter(); });
  document.querySelectorAll('[data-pctab]').forEach(x=>x.onclick=()=>{ PCTAB=x.dataset.pctab; rCenter(); });
  $('#pconly').onchange=e=>{ PCONLY=e.target.checked; rCenter(); };
  $('#pcall').onclick=()=>{ canSel.slice(0,PCTAB==='box'?BOXMAX:6).forEach(m=>PCSEL.add(m.uid)); rCenter(); };
  $('#pcnone').onclick=()=>{ PCSEL.clear(); rCenter(); };
  /* 治疗：球一颗一颗放上去，放 GBA「治疗」小曲（约 2.4 秒，背景音乐先停），治疗机一闪一闪 + 进度条，小曲放完就治好 */
  const heal=ms=>{ if(PCBUSY||!ms.length) return; PCBUSY=true; document.querySelectorAll('.pcgo').forEach(x=>x.disabled=true); if(!document.querySelector('.pcmach')){ rCenter(); }
    const ss=[...document.querySelectorAll('.pcmach .pcs')].slice(0,Math.min(6,ms.length)), scr=document.querySelector('.pcscr'), still=matchMedia('(prefers-reduced-motion: reduce)').matches, step=still?0:330, tot=ss.length*step+(still?200:2600);
    ss.forEach((x,i)=>{ x.classList.add('has'); x.innerHTML=iImg(monBall(ms[i]),22); x.classList.remove('in'); });
    const tp=document.querySelector('.pctalk p'); if(tp) tp.textContent=`好的，请把 ${ms.length} 只宝可梦交给我们一会儿……`;
    const pg=document.querySelector('.pcprog'), bb=document.querySelector('.pcbtns'), wy=document.querySelector('.pcwhy'); if(pg){ pg.hidden=false; const bi=pg.querySelector('i'); bi.style.transition=`width ${tot}ms linear`; requestAnimationFrame(()=>requestAnimationFrame(()=>bi.style.width='100%')); } if(bb) bb.hidden=true; if(wy) wy.hidden=true; document.querySelector('.pcarea')&&document.querySelector('.pcarea').classList.add('busy');
    document.querySelector('.pcarea')&&document.querySelector('.pcarea').scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'});
    ss.forEach((x,i)=>setTimeout(()=>x.classList.add('in'),i*step));
    setTimeout(()=>{ if(scr) scr.classList.add('on'); ss.forEach(x=>x.classList.add('glow')); try{ window.__jingle&&window.__jingle('heal',2500,{force:1}); }catch(e){} },ss.length*step+150);
    setTimeout(()=>{ ms.forEach(healMon); ms.forEach(m=>PCSEL.delete(m.uid)); save(); PCBUSY=false; PCJUST={heal:1}; if(tab==='pcenter') rCenter(); renderShell(); },tot); };
  const doSel=()=>heal([...PCSEL].map(mon).filter(m=>m&&needHeal(m))), doAll=()=>heal(S.mons.filter(needHeal));
  const a1=$('#pcsel'), a2=$('#pcheal'); if(a1) a1.onclick=doSel; if(a2) a2.onclick=doAll;
}
{ const st=document.createElement('style'); st.textContent=`
.pcxh>.xart{background-position:60% 22%}
.pcin{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:18px;align-items:center}
.pcdesk{position:relative;height:150px;border-radius:14px;background:linear-gradient(#fff6f0 0 58%,#f0d8c8 58% 62%,#e0c0ac 62%);display:flex;align-items:flex-end;justify-content:space-between;padding:0 16px 16px}
.pcchan{width:84px;height:84px;object-fit:contain;image-rendering:pixelated;margin-bottom:24px}
.pcmach{position:relative;display:grid;grid-template-columns:repeat(3,28px);gap:6px;padding:10px 12px 22px;background:#5a6a80;border:3px solid #2e3a4a;border-radius:10px 10px 4px 4px;margin-bottom:30px}
.pcs{width:28px;height:28px;border-radius:50%;background:#2e3a4a;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 2px 0 rgba(0,0,0,.35)}
.pcs img{width:22px;height:22px;image-rendering:pixelated;opacity:0;transform:translateY(-14px);transition:opacity .2s,transform .25s cubic-bezier(.3,1.6,.5,1)}
.pcs.in img{opacity:1;transform:none}.pcs.glow{animation:pcglow .5s ease-in-out 5}
.pcscr{position:absolute;left:10px;right:10px;bottom:5px;height:9px;border-radius:3px;background:#2e3a4a}.pcscr.on{background:#7fe08a;box-shadow:0 0 10px #7fe08a;animation:pcblink .25s steps(2) 10}
.pctalk p{margin:0 0 12px;padding:12px 14px;background:#fff;border:3px solid #485070;border-radius:10px;box-shadow:inset 0 0 0 2px #c8d4ec;font-size:15px;line-height:1.7;color:#383848}
.pcgo{font-size:15px;padding:10px 22px}
.pclist{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.pci{flex:1;min-width:0}.pcn{display:flex;align-items:baseline;gap:6px;padding-right:22px;white-space:nowrap}.pcn b{overflow:hidden;text-overflow:ellipsis;min-width:0}.pcn .muted{flex:none}
.pctags .pcty{font-size:12px;color:var(--muted);white-space:nowrap;align-self:center}   /* 属性放到状态标签旁边，名字那一行只放名字和等级，不会被截掉（Kris 2026-12-27） */
.pctags{display:flex;gap:4px;flex-wrap:wrap;min-height:22px;margin-top:3px}   /* 状态标签固定放在名字下面一行（Kris 2026-11-19：名字长时以前会跑位） */
.pcpps{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}.pcpp{font-size:11.5px;padding:1px 6px;border-radius:6px;background:#f2efe6;color:var(--mut)}.pcpp b{color:var(--ink);font-weight:600}.pcpp.lo b{color:#c27a0a}.pcpp.z b{color:#d8473a}
.pchint{display:flex;align-items:center;justify-content:space-between;gap:12px;border-color:#e8505a;background:#fff6f5}
.hpmini{display:inline-block;width:46px;height:6px;border-radius:3px;background:#e8e4da;overflow:hidden;vertical-align:middle;margin-left:4px}.hpmini i{display:block;height:100%}
/* 宝可梦中心改版（Kris 2026-12-23） */
.xhero.xhs.pcxh{min-height:128px}.pcxh .xt{margin-bottom:2px}
.pcsts{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.pcst{display:flex;align-items:baseline;gap:5px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:5px 12px}.pcst small{font-size:12px;color:var(--ink2)}.pcst b{font:400 20px var(--pix)}.pcst em{font-style:normal;font-size:12px;color:var(--ink2)}.pcst.warn{border-color:#f0a8a8;background:#fff5f4}.pcst.warn b{color:#d8473a}
.pcarea.busy .pctalk p{border-color:#4a9a5a;box-shadow:inset 0 0 0 2px #cdebd2}
.pcprog{display:grid;gap:4px}.pcprb{height:10px;border-radius:6px;background:#e4e7da;overflow:hidden}.pcprb i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff9fb0,#e8505a)}.pcprog small{font-size:12.5px;color:var(--ink2)}
.pcwhy{font-size:12.5px;margin-top:6px}
/* 治疗台右边：对话框、按钮 / 治疗进度条、提示各占固定的一格，切换时框架不会跳（Kris 2026-12-26） */
.pctalk{display:grid;grid-template-areas:"msg" "act" "why";grid-template-rows:auto 42px 22px}
.pctalk>p{grid-area:msg}.pctalk>.pcprog,.pctalk>.pcbtns{grid-area:act;align-self:center}.pctalk>.pcwhy{grid-area:why;margin-top:4px}
.pcprog[hidden]{display:none}
#main .rov.sbar .rovi{min-height:65px;box-sizing:border-box}   /* 上方分页卡片固定高度：多一行「N 项待处理」时整排不会跳 */

.pcchan.joy{width:auto;height:96px;object-fit:contain;image-rendering:pixelated}
.pz-seg .pcdot{display:inline-block;margin-left:6px;background:#e8505a;color:#fff;border-radius:999px;padding:0 7px;font-size:11.5px;font-weight:700;line-height:1.6}
.pconly{display:inline-flex;align-items:center;gap:5px;font-size:13px;cursor:pointer;padding:0 4px}
.pcm2{position:relative;display:flex;gap:12px;align-items:center;padding:10px 12px;border:2px solid var(--line);border-radius:12px;background:#fff;color:inherit;text-align:left;min-width:0}
.pcm2.need{cursor:pointer;border-color:#f0c4c4}.pcm2.need:hover{border-color:#e8a0a6}.pcm2.on{border-color:#e8505a;background:#fff4f4;box-shadow:0 0 0 3px #e8505a33}.pcm2.ok{opacity:.85}
.pcm2:focus-visible{outline:3px solid #e8505a;outline-offset:2px}
.pcm2 .pcck{position:absolute;top:8px;right:8px;width:22px;height:22px;border-radius:6px;border:2px solid #d8d2c4;background:#fff;color:#fff;font:700 14px/18px var(--sans);text-align:center;font-style:normal}.pcm2.on .pcck{background:#e8505a;border-color:#e8505a}
.pcm2>img{width:76px;height:76px;object-fit:contain;image-rendering:pixelated;flex:none;background:radial-gradient(circle,#fff,#f3efe4);border-radius:12px}.pcm2.fnt>img{filter:grayscale(1);opacity:.55}
.pct{display:inline-block;border-radius:999px;padding:0 8px;font-size:11.5px;font-weight:700;line-height:1.7;color:#fff;background:#888}.pct.dn{background:#5a5a62}.pct.hurt{background:#e0782a}.pct.pp{background:#fff1d0;color:#8a5a00;border:1px solid #e8c070}.pct.ok{background:#e3f3dc;color:#2d6a33}
.pchp{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px;align-items:center;margin:6px 0 2px;font-size:12px}.pchp span{font:700 10.5px var(--sans);background:#6a7080;color:#fff;border-radius:4px;padding:0 4px}.pchp b{font-variant-numeric:tabular-nums;font-size:12.5px}
.pcbar2{height:10px;background:#e8e4da;border-radius:5px;overflow:hidden}.pcbar2 i{display:block;height:100%;border-radius:5px;transition:width .5s}.pcbar2 i.g{background:linear-gradient(90deg,#6cd07a,#3fa64e)}.pcbar2 i.y{background:linear-gradient(90deg,#f6cf4a,#e8a820)}.pcbar2 i.r{background:linear-gradient(90deg,#f07a6a,#d8473a)}
.pcppw{margin-top:4px}.pcppt{border:0;background:none;padding:0;font:600 12px var(--sans);color:var(--ink2);cursor:pointer}.pcppt.lo{color:#b06a00}.pcppt i{font-style:normal}
@media(max-width:560px){.pcm2>img{width:60px;height:60px}}

@keyframes pcglow{50%{box-shadow:0 0 12px 3px #ffe08a}}
@keyframes pcblink{50%{opacity:.4}}
@media(max-width:700px){.pcin{grid-template-columns:1fr}.pchint{flex-direction:column;align-items:flex-start}}
@media(prefers-reduced-motion:reduce){.pcs.glow,.pcscr.on{animation:none}.pcs img{transition:none}}`; document.head.appendChild(st); }
/* 不弹「出战队伍」确认窗的战斗（特效测试）：能上场的都倒下了，就在开场动画之前挡下来（放在最外层，等全部脚本跑完再包） */
setTimeout(()=>{ const _sb=startBattle; startBattle=function(cfg){ try{ if(cfg&&cfg.noPop&&!S.team.map(mon).some(m=>m&&!isBusy(m)&&!isFnt(m)&&(!cfg.only||cfg.only(m))&&!(cfg.carry&&cfg.carry[m.uid]===0))&&S.team.map(mon).some(m=>m&&isFnt(m))) return toast('队伍里能上场的宝可梦都倒下了，先到「培养 → 宝可梦中心」治疗'); }catch(e){} return _sb.apply(this,arguments); }; },0);
/* ===== 第十八阶段结束 ===== */
/* ===== 第十九阶段（Kris 2026-11-19）：训练家卡片背面要的统计 —— 战斗次数、Boss 战、捕获、进化、孵化（扔球和交换在原来的代码里直接记） ===== */
(function(){
  /* 战斗：看到新的一场（B / D 换成新的对象）就记一场；有的战斗要先选队伍才真的开打，所以不在 startBattle 里算。特效测试（临时的测试宝可梦）不算 */
  let lb=null, ld=null;
  setInterval(()=>{ try{ const test=S.mons.some(m=>m.test);
    if(B&&B!==lb){ lb=B; if(!test){ lifeAdd('bt'); const c=B.cfg||{}; if(/世界 Boss/.test((c.tag||'')+(c.title||''))) lifeAdd('boss'); } }
    if(D&&D!==ld){ ld=D; if(!test) lifeAdd('bt'); } }catch(e){} },250);
  const _pg=prog; prog=function(k){ try{ if(k==='caught') lifeAdd('cat'); else if(k==='boss') lifeAdd('bossW'); }catch(e){} return _pg.apply(this,arguments); };
  const _ev=evolve; evolve=function(m){ const id0=m&&m.id, r=_ev.apply(this,arguments); try{ if(m&&m.id!==id0) lifeAdd('evo'); }catch(e){} return r; };
  const _nc=nurCollect; nurCollect=function(){ const n0=S.mons.length, r=_nc.apply(this,arguments); try{ if(S.mons.length>n0) lifeAdd('egg'); }catch(e){} return r; };
})();
/* ===== 第十九阶段结束 ===== */
/* ===== 第二十阶段（Kris 2026-11-20）：黑白主题 —— 顶栏「菜单」旁边一个太阳 / 月亮按钮一键切换，记在这台设备上；对战画面保持原样 =====
   做法：页面上的颜色写在很多地方（样式表、画面里直接写的颜色），一个个改不完。所以开着黑色主题时，
   把每一条样式规则里的颜色换成深色版本（背景变深、深色文字变浅、边框变暗，透明度不变），另外生成一份只在黑色主题生效的样式；
   画面里直接写在元素上的颜色也一样换（换之前记下原本的，切回白色时还原）。图片、像素图标不动。
   对战画面（弹窗里有对战场地的时候）整个跳过，保持原来的颜色。 */
(function(){
  const KEY='ose-theme', H=document.documentElement;
  let dark=false; try{ dark=localStorage.getItem(KEY)==='dark'; }catch(e){}

  /* ---------- 颜色换算 ---------- */
  const NAMED={white:[255,255,255],black:[0,0,0]};
  const hsl=(r,g,b)=>{ r/=255; g/=255; b/=255; const mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2; let h=0, s=0; if(mx!==mn){ const d=mx-mn; s=l>.5?d/(2-mx-mn):d/(mx+mn); h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4; h/=6; } return [h,s,l]; };
  const rgb=(h,s,l)=>{ if(!s){ const v=Math.round(l*255); return [v,v,v]; } const q=l<.5?l*(1+s):l+s-l*s, p=2*l-q, f=t=>{ t<0&&(t+=1); t>1&&(t-=1); return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p; }; return [f(h+1/3),f(h),f(h-1/3)].map(x=>Math.round(x*255)); };
  /* kind：bg 背景 / fg 文字 / bd 边框 */
  const MAP={
    bg:(h,s,l)=>l<.45?[h,s,l]:s>=.45&&l<=.82?[h,s*.85,.32+(l-.45)*.55]:[h,s*(l>.9?.2:l>.8?.4:.8),.09+(1-l)*.62],   /* 鲜艳的中间色（属性色、徽章色）只压暗一点、保留原本的颜色和深浅顺序，不然浅的属性色（飞行、地面）会变得比深的还黑 */
   /* 很浅的底色（米色纸、奶油色卡片）几乎去掉颜色，不然换深以后整片变成橄榄绿 / 土黄 */
    fg:(h,s,l)=>[h,s*.85,l>.62?l:.62+(.62-l)*.5],
    bd:(h,s,l)=>[h,s*.6,l>.5?.2+(1-l)*.55:l]
  };
  const conv=(r,g,b,kind)=>{ const [h,s,l]=hsl(r,g,b); return rgb(...MAP[kind](h,s,l)); };
  const CRE=/#[0-9a-f]{8}\b|#[0-9a-f]{6}\b|#[0-9a-f]{4}\b|#[0-9a-f]{3}\b|rgba?\([^)]*\)|\b(?:white|black)\b/gi;
  function parse(t){ t=t.toLowerCase(); if(NAMED[t]) return [...NAMED[t],1];
    if(t[0]==='#'){ let x=t.slice(1); if(x.length<=4) x=[...x].map(c=>c+c).join(''); const n=parseInt(x.slice(0,6),16); return [n>>16&255,n>>8&255,n&255,x.length===8?parseInt(x.slice(6),16)/255:1]; }
    const p=t.slice(t.indexOf('(')+1,-1).split(/[\s,\/]+/).filter(Boolean); if(p.length<3) return null; const v=p.slice(0,3).map(x=>x.endsWith('%')?parseFloat(x)*2.55:parseFloat(x)); const a=p[3]!=null?(p[3].endsWith('%')?parseFloat(p[3])/100:parseFloat(p[3])):1; return v.some(isNaN)?null:[...v,a]; }
  /* url(...) 里面（图片资料）不能动 */
  function convVal(v,kind){ return v.split(/(url\([^)]*\))/).map((x,i)=>i%2?x:convOne(x,kind)).join(''); }
  function convOne(v,kind){ return v.replace(CRE,t=>{ const c=parse(t); if(!c) return t; const [r,g,b]=conv(c[0],c[1],c[2],kind); return c[3]<1?`rgba(${r},${g},${b},${+c[3].toFixed(3)})`:`rgb(${r},${g},${b})`; }); }
  const KIND=p=>/^(color|caret-color|-webkit-text-fill-color|text-decoration-color|column-rule-color)$/.test(p)?'fg':/^background/.test(p)?'bg':/^(border|outline)/.test(p)?'bd':null;
  /* 自定义变量：名字认得的照名字，其余按颜色深浅猜（浅色多半是底色，深色多半是文字） */
  const VFG=/^--(ink|ink2|text|fg|muted)/, VBG=/^--(paper|card|bg|cream|night)/, VBD=/^--line/;
  /* 名字认不出的：浅色当底色换深；深色的（按钮的深绿之类）保持不变，拿去当文字颜色时才在用的地方换浅 */
  const varKind=(p,v)=>{ if(VFG.test(p)) return 'fg'; if(VBD.test(p)) return 'bd'; if(VBG.test(p)) return 'bg'; const m=v.match(CRE); if(!m) return null; const c=parse(m[0]); if(!c) return null; return hsl(c[0],c[1],c[2])[2]>.55?'bg':null; };
  /* 根上的变量：原本的值和换成哪一种。用的地方要的种类不一样时（例如拿文字色 --ink 当背景），在那里直接换成合适的颜色 */
  const VARS={};
  const VRE=/var\(\s*(--[\w-]+)\s*(?:,[^()]*(?:\([^()]*\)[^()]*)*)?\)/g;
  function subVars(v,k){ return v.replace(VRE,(t,n)=>{ const o=VARS[n]; if(!o||o.k===k) return t; return convVal(o.v,k); }); }

  /* ---------- 样式表 → 黑色主题样式 ---------- */
  const SKIP=':is(#battle:has(.garena),.tcard)';   /* 对战画面、训练家卡片（卡片本身就是设计好的样子）保持原样 */
  const splitSel=s=>{ const out=[]; let d=0, cur=''; for(const ch of s){ if(ch==='('||ch==='[') d++; else if(ch===')'||ch===']') d--; if(ch===','&&!d){ out.push(cur.trim()); cur=''; } else cur+=ch; } if(cur.trim()) out.push(cur.trim()); return out; };
  function scope(sel){ if(/#battle\b|\.garena\b|\.tcard\b|\.tc-/.test(sel)) return null;
    let m=sel.match(/^(:root|html)\b(.*)$/); if(m) return 'html.dark'+m[2];
    if(/^body\b/.test(sel)) return 'html.dark '+sel;
    const pe=sel.search(/::|:(?:before|after|placeholder|selection|-webkit-scrollbar)\b/), base=pe>=0?sel.slice(0,pe):sel, tail=pe>=0?sel.slice(pe):'';
    if(!base.trim()) return null;
    return `html.dark ${base}:where(:not(${SKIP} *))${tail}`; }   /* :where 不加权重：深色规则之间的先后关系跟原本一样（以前 :not 里的 #battle 把每条都抬到 id 等级，原本用来盖掉的规则反而盖不掉） */
  const CPY=/^(color|background|background-color|background-image|border|border-(top|bottom|left|right)|border(-(top|bottom|left|right))?-color|outline|outline-color)$/;
  const SH=['background','border','border-top','border-bottom','border-left','border-right','border-color','outline'];
  const ROOTV={};   /* 根上的变量原本的值：对战画面里还原 */
  function ruleCss(r){ const st=r.style; let decl='';
    /* 简写（background: var(--ink) 之类）里有变量时，拆开的各项读出来是空的，要读简写本身 */
    const LIST=[...Array.from({length:st.length},(_,i)=>st[i]),...SH.filter(x=>{ const v=st.getPropertyValue(x); return v&&v.includes('var(--'); })];
    for(const p of LIST){ const v=st.getPropertyValue(p); if(!v) continue; const hasC=CRE.test(v); CRE.lastIndex=0; const hasV=!p.startsWith('--')&&v.includes('var(--');
      if((p==='animation'||p==='animation-name')&&Object.keys(KF).length){ const nv=v.replace(/[\w-]+/g,w=>KF[w]?w+'__dk':w); if(nv!==v) decl+=`${p}:${nv}${st.getPropertyPriority(p)?' !important':''};`; continue; }
      if(!hasC&&!hasV&&!CPY.test(p)) continue;   /* 没有颜色的写法（background:none 之类）也照抄一份，原本用它盖掉别的规则，深色时也要盖得掉 */
      const k=p.startsWith('--')?varKind(p,v):KIND(p); if(!k) continue; const nv=convVal(hasV?subVars(v,k):v,k); if(nv===v&&p.startsWith('--')) continue;
      if(p.startsWith('--')&&/^(:root|html|body)\b/.test(r.selectorText)) ROOTV[p]=v;
      decl+=`${p}:${nv}${st.getPropertyPriority(p)?' !important':''};`; }
    if(!decl) return '';
    const sels=splitSel(r.selectorText).map(scope).filter(Boolean); return sels.length?`${sels.join(',')}{${decl}}`:''; }
  function walk(rules){ let out=''; for(const r of rules){
      if(r.type===1) out+=ruleCss(r);
      else if(r.type===4||r.type===12){ const inner=walk(r.cssRules); if(inner) out+=`@${r.type===4?'media '+r.conditionText:'supports '+r.conditionText}{${inner}}`; } } return out; }
  let ST=null, gen=0;
  /* 动画里的颜色（按钮闪烁之类）：复制一份深色版的动画，黑色主题时改用它 */
  const KF={};
  function kfCss(r){ let body=''; for(const f of r.cssRules){ const st=f.style; let decl=''; for(let i=0;i<st.length;i++){ const p=st[i], v=st.getPropertyValue(p); const k=KIND(p); if(!k){ decl+=`${p}:${v};`; continue; } decl+=`${p}:${convVal(subVars(v,k),k)};`; } body+=`${f.keyText}{${decl}}`; } return `@keyframes ${r.name}__dk{${body}}`; }
  function scanVars(rules){ for(const r of rules){ if(r.type===1&&/^(:root|html|body)\b/.test(r.selectorText)){ const st=r.style; for(let i=0;i<st.length;i++){ const p=st[i]; if(!p.startsWith('--')) continue; const v=st.getPropertyValue(p).trim(); CRE.lastIndex=0; if(!CRE.test(v)){ CRE.lastIndex=0; continue; } CRE.lastIndex=0; VARS[p]={v,k:varKind(p,v)}; } } else if(r.type===7){ let has=false; for(const f of r.cssRules){ for(let i=0;i<f.style.length;i++){ const pp=f.style[i]; if(KIND(pp)){ const v=f.style.getPropertyValue(pp); CRE.lastIndex=0; if(CRE.test(v)||v.includes('var(--')) has=true; CRE.lastIndex=0; } } } if(has) KF[r.name]=r; } else if(r.cssRules) scanVars(r.cssRules); } }
  function build(){ gen++; let css='';
    for(const sh of document.styleSheets){ if(sh.ownerNode===ST) continue; try{ scanVars(sh.cssRules); }catch(e){} }
    for(const sh of document.styleSheets){ if(sh.ownerNode===ST) continue; try{ css+=walk(sh.cssRules); }catch(e){} }
    css+=Object.values(KF).map(kfCss).join('');
    const rv=Object.entries(ROOTV).map(([p,v])=>`${p}:${v}`).join(';');
    css+=`html.dark{color-scheme:dark}html.dark,html.dark body{background:#141a16}html.dark{scrollbar-color:#46524a #141a16}html.dark #battle:has(.garena){color-scheme:light;${rv};color:var(--ink)}`;   /* 对战画面里继承的文字颜色也还原（训练家卡片有自己的深色版，不还原） */
    css+=`html.dark :where(img,video,canvas):not(${SKIP} *){filter:brightness(.92)}`;
    if(!ST){ ST=document.createElement('style'); ST.id='darkcss'; document.head.appendChild(ST); }
    ST.textContent=css; }

  /* ---------- 直接写在元素上的颜色 ---------- */
  const PROPS=['color','background','background-color','background-image','border','border-color','border-top','border-bottom','border-left','border-right','border-top-color','border-bottom-color','border-left-color','border-right-color','outline','outline-color','box-shadow'];
  const inSkip=el=>!!(el.closest&&(el.closest('.tcard')||(el.closest('#battle')&&document.querySelector('#battle .garena'))));
  function fixEl(el){ if(!el.style||!el.getAttribute('style')||inSkip(el)) return; const O=el.__dko||(el.__dko={}), D=el.__dkd||(el.__dkd={});
    for(const p of PROPS){ const v=el.style.getPropertyValue(p); if(!v){ delete O[p]; delete D[p]; continue; } if(D[p]===v) continue; CRE.lastIndex=0; const hc=CRE.test(v); CRE.lastIndex=0; if(!hc&&!v.includes('var(--')) continue;
      const k=p==='box-shadow'?null:KIND(p); if(!k) continue; O[p]=v; const nv=convVal(subVars(v,k),k); if(nv!==v) el.style.setProperty(p,nv,el.style.getPropertyPriority(p)); D[p]=el.style.getPropertyValue(p); }   /* 记下浏览器整理过的写法（rgb(1, 2, 3) 有空格），不然下次比对不上，会一直重换、页面卡死 */
    /* 画面里直接写的变量（--c:#xxx 之类） */
    for(let i=0;i<el.style.length;i++){ const p=el.style[i]; if(!p.startsWith('--')) continue; const v=el.style.getPropertyValue(p); if(D[p]===v) continue; CRE.lastIndex=0; if(!CRE.test(v)){ CRE.lastIndex=0; continue; } CRE.lastIndex=0; const k=varKind(p,v); if(!k) continue; O[p]=v; const nv=convVal(v,k); if(nv!==v) el.style.setProperty(p,nv); D[p]=el.style.getPropertyValue(p); } }
  function unfixEl(el){ const O=el.__dko, D=el.__dkd; if(!O) return; for(const p in O){ if(el.style.getPropertyValue(p)===D[p]) el.style.setProperty(p,O[p]); } el.__dko=el.__dkd=null; }
  const fixTree=root=>{ if(root.nodeType!==1) return; if(root.hasAttribute('style')) fixEl(root); root.querySelectorAll('[style]').forEach(fixEl); };
  let MO=null;
  function watch(on){ if(MO){ MO.disconnect(); MO=null; } if(!on) return;
    MO=new MutationObserver(ms=>{ for(const m of ms){ if(m.type==='attributes'){ if(m.target!==ST) fixEl(m.target); } else m.addedNodes.forEach(n=>{ if(n.nodeType===1){ if(n.tagName==='STYLE'||n.tagName==='LINK'){ if(n!==ST) reb(); } else fixTree(n); } }); } });
    MO.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['style']}); }
  let rbT=0; const reb=()=>{ clearTimeout(rbT); rbT=setTimeout(build,60); };   /* 之后才加进来的样式也要换 */

  /* ---------- 切换 ---------- */
  function apply(on){ dark=on; try{ localStorage.setItem(KEY,on?'dark':'light'); }catch(e){}
    if(on){ build(); H.classList.add('dark'); fixTree(document.body); watch(true); }
    else { watch(false); H.classList.remove('dark'); document.querySelectorAll('[style]').forEach(unfixEl); }
    btnSync(); }
  window.themeSet=apply;

  /* ---------- 顶栏按钮（「菜单」左边） ---------- */
  const SUN=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`,
        MOON=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;
  function btnSync(){ const tb=document.getElementById('hmtop'); if(!tb) return; let b=tb.querySelector('.thbtn');
    if(!b){ b=document.createElement('button'); b.type='button'; b.className='thbtn'; b.onclick=e=>{ e.stopPropagation(); apply(!dark); }; const mn=tb.querySelector('.mnbtn'); tb.insertBefore(b,mn||null); }
    else if(b.nextElementSibling!==tb.querySelector('.mnbtn')&&tb.querySelector('.mnbtn')) tb.insertBefore(b,tb.querySelector('.mnbtn'));
    if(tb.querySelector('.mnbtn')) b.style.order=getComputedStyle(tb.querySelector('.mnbtn')).order; const lab=dark?'切换到白色主题':'切换到黑色主题'; if(b.__d!==dark){ b.innerHTML=dark?SUN:MOON; b.__d=dark; } b.title=lab; b.setAttribute('aria-label',lab); b.setAttribute('aria-pressed',String(dark)); }
  const css=document.createElement('style');
  css.textContent=`.thbtn{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;margin-left:auto;padding:0;border:1px solid var(--line);border-radius:999px;background:var(--card,#fff);color:var(--ink2,#666);cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.thbtn:hover{color:var(--ink)}.thbtn+.mnbtn{margin-left:8px!important}`;
  document.head.appendChild(css);
  setInterval(btnSync,500); btnSync();
  if(dark) apply(true);
})();
/* ===== 第二十阶段结束 ===== */
/* ===== 第二十一阶段（Kris 2026-11-21）：开发者 → 数码宝贝：图鉴、对战（测试）、世界 Boss（测试）=====
   收录《数码宝贝大冒险》第一代、《02》第二代（Kris 2026-11-21 加了奥米加兽和帝皇龙甲兽的全部形态，排在原本那只后面；含 Kris 加的帝皇龙甲兽：龙形态；贝利亚吸血魔兽算第二代，排在吸血魔兽那条线里）；第三代《驯兽师》、第四代《无限地带》（Kris 2026-11-21：按动画系列逐批加，资料照官网简体中文图鉴，十斗士是「混合体」、属性「可变」；Kris 2026-11-21 补上大企鹅兽、拉娜兽、十数兽、喷射西尔芙兽、瓦尔格兽）。按同一条进化线排，每条从幼年期开始往上（黑球兽 → 滚球兽 → 亚古兽 → 暴龙兽 → 机械暴龙兽 → 战斗暴龙兽）；先主角伙伴，再其他数码宝贝。
   图：官方图鉴 digimon.net 的图，转成细像素风（Kris 2026-11-21 选「方案 B · 3 倍细」）：去白底（被身体围起来的白色空隙：纯白没变化的、或 AI 分割模型 isnet-anime 判断是背景的都去掉；外圈的浅色毛边也去掉；轮廓线没封口、和背景连在一起但分割模型很确定是身体的白色部分会留下（Kris 2026-11-21：海天使兽的脸被去掉了）；图边 2 像素裁掉）和地上的影子，缩到对战框大小的 3 倍（究极体 264 像素），不减色，稍微锐化，外圈描 1 像素深色硬边；全部朝向左边（Kris 2026-11-21：按脸和身体的方向逐只看，原图朝右的都翻过来；对战里对手站右边朝左看我方，我方那边再整张翻成朝右）；存成 WebP；全部朝向左边（Kris 2026-11-21：原图朝右的都翻过来；对战里我方那边再整张翻成朝右）；只用一张、不做动画（Kris 2026-11-21：图不要动）。
   中文名、阶段、属性、种族、必杀技照官方图鉴 digimon.net（简体中文版）；介绍、进化路线来自 dannyphang 那套的资料（也是官方图鉴的文字，繁体转成简体），进化只连到图鉴里收录的这些。 */
let DGF={g:'0',st:'',at:'',c:'',q:''};
/* 分类（Kris 2026-11-29）：皇家骑士 = 奥米加兽、金甲龙兽、公爵兽、君主兽、领主骑士兽、阿尔法兽、颅骨兽、芳香兽、艾可萨兽、杰斯兽、斯雷普兽、究极V龙兽、顽固兽（含 X 抗体和模式切换） */
const DG_CAT={rk:{n:'皇家骑士',ids:new Set('omnimon omegamon-x omegamon_merciful magnamon magnamon_x dukemon dukemoncrimsonmode dukemon_x dynasmon dynasmon_x lordknightmon lordknightmon_x alphamon alphamon_ouryuken craniummon craniummon_x duftmon duftmonleopardmode duftmon_x examon examon_x jesmon jesmongx jesmon_x sleipmon sleipmon_x ulforcevdramon ulforcevdramon_x gankoomon gankoomon_x'.split(' '))}};
const DG_ST=['幼年期Ⅰ','幼年期Ⅱ','成长期','成熟期','装甲体','混合体','完全体','究极体','不明'];
/* 世代（Kris 2026-11-21：按动画系列逐批加）：1 大冒险、2 02、3 驯兽师、4 无限地带 */
const DG_GEN={1:['第一代','《数码宝贝大冒险》'],2:['第二代','《02》'],3:['第三代','《驯兽师》'],4:['第四代','《无限地带》'],9:['其他',''],10:['X抗体',''],11:['亚种·特殊个体','']};   /* 11：亚种、特殊个体（不属于任何世代，Kris 2026-11-29） */   /* 10：X抗体（不属于任何世代，Kris 2026-11-29） */   /* 9：不属于以上动画的（Kris 2026-11-21 加的皇家骑士等） */
const DG_TAG={warp:'跳跃进化',mistake:'失误进化',dark:'暗黑进化',armor:'装甲进化',mode:'模式切换'};
/* 图是对战框大小的 DG_K 倍细；dgSrc 给 data URL */
const DG_K=3, dgSrc=e=>'data:image/webp;base64,'+DIGI_IMG[e.id];
/* 图的大小：box 是框的大小，按原图等比缩到放得进框；放得下原尺寸就用原尺寸、不放大（像素才整齐），要缩小时平滑缩小 */
const dgImg=(e,box=92)=>{ const im=DIGI_IMG[e.id]; if(!im) return `<div class="dgq" aria-hidden="true">？</div>`; const z0=box/Math.max(e.w||1,e.h||1), z=Math.min(1,z0), w=Math.round((e.w||32)*z), h=Math.round((e.h||32)*z);
  return `<img class="dgi" src="${dgSrc(e)}" alt="" width="${w}" height="${h}" style="width:${w}px;height:${h}px${z<1?';image-rendering:auto':''}">`; };

});
