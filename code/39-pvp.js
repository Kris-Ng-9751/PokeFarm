/* 我的宝可梦牧场 · 真人对战：房间、连线、队伍编辑
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('39-pvp#1',function(){
/* 通道：同一个浏览器的两个分页用 BroadcastChannel；没有的话用 localStorage 的 storage 事件 */
function pvlNet(room){ const id=Math.random().toString(36).slice(2), key='pf-live-'+room; let fn=null, ch=null;
  const got=m=>{ if(!m||m.from===id||!fn) return; PVL.seen=Date.now(); if(m.t==='ping') return; try{ fn(m.t,m.d); }catch(e){ console.warn(e); } };
  try{ ch=new BroadcastChannel(key); ch.onmessage=e=>got(e.data); }catch(e){ ch=null; }
  const onSt=e=>{ if(e.key===key&&e.newValue) try{ got(JSON.parse(e.newValue)); }catch(x){} }; if(!ch) addEventListener('storage',onSt);
  return {id,send(t,d){ const m={from:id,t,d:pvlO(d===undefined?null:d),k:Math.random()}; try{ if(ch) ch.postMessage(m); else localStorage.setItem(key,JSON.stringify(m)); }catch(e){ console.warn(e); } },
    on(f){ fn=f; }, close(){ fn=null; try{ if(ch) ch.close(); else removeEventListener('storage',onSt); }catch(e){} }}; }
{ const _eg=evGain; evGain=function(b){ if(pvlOn(b)) return; return _eg.apply(this,arguments); }; }   /* 真人对战不加努力值：打倒对方不会加，能力值不会在对战中变（Kris 2026-12-06） */
const pvlFoes=team=>team.map((m,i)=>{ const f={...pvlO(m),uid:'f'+i}; f.__tt=f.tera; delete f.tera; return f; });

/* ---------- 记录换成对方的视角 ---------- */
const pvlEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function pvlMirror(lines,hn,gn,opening){ const all=[...new Set([...hn,...gn])].filter(Boolean).sort((a,b)=>b.length-a.length).map(pvlEsc), A=all.join('|');
  const re=all.length?new RegExp('对方的 ('+A+')|(?<![\\u4e00-\\u9fff])('+A+')(?= |，|（)','g'):null;
  return lines.map(t=>{ let m;
    if((m=t.match(/^就决定是你了！(.+)！$/))) return `对方派出了 ${m[1]}！`;
    if((m=t.match(/^对方派出了 (.+?)(?: Lv\d+)?！$/))) return opening?`就决定是你了！${m[1]}！`:`去吧，${m[1]}！`;
    if((m=t.match(/^去吧，(.+)！$/))) return `对方派出了 ${m[1]}！`;
    if((m=t.match(/^回来吧，(.+)！去吧，(.+)！$/))) return `对方收回了 ${m[1]}，派出了 ${m[2]}！`;
    if((m=t.match(/^对方收回了 (.+)，派出了 (.+)！$/))) return `回来吧，${m[1]}！去吧，${m[2]}！`;
    if((m=t.match(/^(?:对方的 )?(.+) 倒下了！$/))) return `${m[1]} 倒下了。`;
    if((m=t.match(/^(.+) 倒下了。$/))) return PVL.mode==='dbl'?`对方的 ${m[1]} 倒下了！`:`${m[1]} 倒下了！`;   /* 双打对方倒下的那句前面有「对方的」 */
    if((m=t.match(/^(.+)，回来！去吧，(.+)！$/))) return `对方收回了 ${m[1]}，派出了 ${m[2]}！`;
    if((m=t.match(/^(.+) 回来了！请选择要换上的宝可梦。$/))) return `对方的 ${m[1]} 回来了！`;
    if(/^.+ 想要对战！$/.test(t)) return `${PVL.hName} 想要对战！`;
    if((m=t.match(/^【对战结束】你(赢了！|输了……)（对手：.*）$/))) return `【对战结束】你${m[1]==='赢了！'?'输了……':'赢了！'}（对手：${PVL.hName}）`;
    const sw={'极巨化结束了，变回原来的大小。':'对方的极巨化结束了。','对方的极巨化结束了。':'极巨化结束了，变回原来的大小。','你认输了。':'对方认输了。','对方认输了。':'你认输了。','请选择下一只宝可梦。':'对方正在选择下一只宝可梦……','队伍全部倒下了……眼前一片漆黑！':'对方的队伍全部倒下了！'};
    if(sw[t]) return sw[t];
    return re?t.replace(re,(x,a,b,o,str)=>a!=null?(/[\u4e00-\u9fff]/.test(str[o-1]||'')?' ':'')+a:(hn.has(b)?'对方的 '+b:b)):t; }); }
const pvlNames=objs=>{ const s=new Set(); objs.forEach(o=>{ if(!o) return; [o.id,o._oid,o.__ill,...(MEGA[o.id]||[])].forEach(id=>{ if(id&&SP[id]) s.add(SP[id][0]); }); }); return s; };
const pvlMirBeat=e=>({...e,who:e.who==='me'?'foe':e.who==='foe'?'me':e.who,mh:e.fh,fh:e.mh,...(e.heal?{heal:e.heal==='m'?'f':'m'}:{})});

/* ---------- 房主：打包这回合 ---------- */
function pvlPkt(b,full){ const n0=full?0:PVL.sentN;
  const st={M:b.party.map((p,i)=>{ const a=i===b.cur; return {o:pvlO(a?b.me:p.me),h:a?b.mh:p.mh,x:a?b.mx:p.mx,mv:(a?b.mvs:p.mvs).slice(),r:p.real.id}; }),
    F:b.foes.map((f,i)=>{ const a=i===b.fcur; return {o:pvlO(f),h:a?b.fh:f.fh,x:a?b.fx:f.fx}; }),
    cur:b.cur,fcur:b.fcur,fpp:PVL.fpp,dyn:b.dyn||0,dynMx:b.dynMx,dynEndN:b.dynEndN,fDynMx:b.fDynMx,fDynEndN:b.fDynEndN,
    gu:b.party.map(p=>b.gu[p.real.uid]||null),gUsed:{...PVL.gUsed},
    g:{wx:b.wx||null,wxT:b.wxT,ter:b.ter||null,terT:b.terT,turns:b.turns||0,lgFldOn:b.lgFldOn},
    over:b.over||null,res:b.__pvRes||null,pick:!!b.pick,fWait:!!b.__fWait,done:PVL.done||0,nx:PVL.nx||0};
  return {n0,log:b.log.slice(n0),beats:pvlO(b.beats||[]),bd0:b.bd0?{...b.bd0}:null,st}; }
function pvlMaybeSend(b){ const pk=pvlPkt(b,false), key=JSON.stringify([pk.log,pk.beats.length,pk.st]); if(key===PVL.lastKey&&!pk.log.length) return; PVL.lastKey=key; PVL.sentN=b.log.length; PVL.net.send('pkt',pk); }

/* ---------- 房主：开始、收到对方的选择、结算这回合 ---------- */
function pvlHostStart(g){ const me=PVL.team; PVL.gName=g.name; PVL.gTeam=g.team; PVL.mode=PVL.rm.mode||'sgl'; if(PVL.mode==='dbl') return pvlHostStartD(g);
  startBattle({kind:'live',live:1,noPop:true,title:g.name,intro:`${g.name} 想要对战！`,partyMons:me,foes:pvlFoes(g.team),bg:'arena',av:pvlAv(g,96)});
  const b=B; if(!b) return; PVL.b=b; PVL.fpp=b.foes.map(f=>f.fmv.map(id=>MV[id][4])); PVL.gUsed={}; PVL.sentN=0; PVL.hAct=PVL.gAct=null; PVL.inq=[]; PVL.done=0; PVL.started=1; PVL.lastKey=''; PVL.seen=Date.now();
  const pk=pvlPkt(b,true); PVL.sentN=b.log.length; PVL.lastKey=JSON.stringify([[],pk.beats.length,pk.st]); PVL.net.send('start',{name:PVL.name,hero:S.hero||'',team:me,mode:'sgl',pkt:pk}); pvlLobby(''); bRender(); }
function pvlHostMsg(t,d){ const b=PVL.b; if(!pvlOn(b)) return;
  if(t==='act'){ if(b.over||!d||d.seq<=PVL.done||PVL.gAct) return; PVL.gAct=d; return; }
  if(t==='next'){ if(!b.__fWait||!d) return; const i=d.i, f=b.foes[i]; if(!f||f.fh<=0||i===b.fcur) return; saveActive(); b.fcur=i; loadActive(); b.__fWait=0; PVL.nx=Math.max(PVL.nx||0,d.seq||0);
    b.log.push(`对方派出了 ${SP[b.foe.id][0]}！`); wxEnter(b.foe.id,false,b.foe); return bRender(); }
  if(t==='resign'){ if(b.over) return; b.log.push('对方认输了。'); return pvlEnd(b,'host'); }
  if(t==='bye'){ if(b.over) return; b.log.push('对方离开了对战。'); return pvlEnd(b,'host'); } }
function pvlEnd(b,w){ b.over='end'; b.__pvRes=w; b.pick=false; b.__fWait=0; b.__pvWait=0; PVL.hAct=PVL.gAct=PVL.stage2=null;
  b.log.push(w==='draw'?'【对战结束】平手！':w==='host'?`【对战结束】你赢了！（对手：${PVL.gName}）`:`【对战结束】你输了……（对手：${PVL.gName}）`); bRender(); }
function pvlFoeGimSet(b,gim){ const f=b.foe; if(!f||f.gm&&f.gm.used||pvlSideUsed(PVL.gUsed)) return;
  if(gim.startsWith('mega:')){ const t=+gim.slice(5), st=FORM_STONE[t], base=t===10301?10182:f.id; if(!(MEGA[base]||[]).includes(t)||f.id!==base||(st&&f.held!==st&&f.ms!==st&&f.sig!==st)||megaNeedMv(f,t)) return; f.gm={k:'mega',f:t}; }   /* 跟我方一样检查：要带对应的超级石 / 宝珠 */ else if(gim==='dyn'){ if(NODYN.has(f.id)) return; f.gm={k:'dyn'}; } else if(gim==='tera') f.gm={k:'tera',t:f.__tt||SP[f.id][2]}; else return;
  PVL.gUsed[b.fcur]=gim==='dyn'?'dyn':gim==='tera'?'tera':'mega'; }
function pvlGMove(b,g){ if(g.i==='s') return plain(33); const i=+g.i, id=b.fmv[i]; if(id==null) return plain(33);
  if(!isDgMv(id)&&PVL.fpp[b.fcur]) PVL.fpp[b.fcur][i]=Math.max(0,PVL.fpp[b.fcur][i]-1);
  let sh=plain(id); if(g.z&&!pvlSideUsed(PVL.gUsed)&&sh.pow>0){ const f=b.foe, z=ZC[zcOf(f)]; if(z&&z.t===sh.type&&(!z.sp||z.sp.includes(f.id))){ sh=z.sp?{...sh,name:z.mv,pow:z.pw,acc:101,tag:'Z招式'}:{...sh,name:ZN[sh.type],pow:zPow(sh.pow),acc:101,tag:'Z招式'}; PVL.gUsed[b.fcur]='z'; PVL.gZ=1; } } else if(g.z&&!pvlSideUsed(PVL.gUsed)&&zStOK(b.foe,sh)){ sh=zStSh(sh); PVL.gUsed[b.fcur]='z'; PVL.gZ=1; }
  return sh; }
function pvlFoeSwitch(b,i){ const f=b.foe, nf=b.foes[i]; if(!nf||nf.fh<=0||i===b.fcur||((f.trap>0||f.ingr)&&b.fh>0)) return false;   /* 被困住（踩影、磁力、沙穴、扎根……）不能换 */ const old=SP[f.id][0];
  if(f.dyn>0){ f.dyn=0; b.fx=f.fx=maxhp(f); b.fh=Math.min(b.fx,Math.ceil(b.fh/1.5)); }
  Object.assign(f,{stg:{},cnf:0,inf:0,seed:0,prot:0,protLast:0,endure:0}); delete f._chg; saveActive(); b.fcur=i; loadActive();
  b.log.push(`对方收回了 ${old}，派出了 ${SP[b.foe.id][0]}！`); wxEnter(b.foe.id,false,b.foe); return true; }
function pvlTryResolve(){ const b=PVL.b; if(!pvlOn(b)||PVL.role!=='host'||b.over) return;
  if(PVL.stage2){ if(!pvlIdle(b)) return; const s=PVL.stage2; PVL.stage2=null; return pvlRun(s); }
  const h=PVL.hAct, g=PVL.gAct; if(!h||!g||!pvlIdle(b)||b.pick||b.__fWait||b.shift) return;
  PVL.hAct=PVL.gAct=null; b.__pvWait=0; PVL.done=Math.max(PVL.done||0,g.seq);
  if(h.gim&&!pvlSideUsed(b.gu)){ PVL.inGim=1; try{ PVLF.bGim(h.gim); }finally{ PVL.inGim=0; } PVL.stage2={h,g}; return; }   /* 房主的变身先放完特效，再出招 */
  pvlRun({h,g}); }
function pvlRun({h,g}){ const b=PVL.b; if(!pvlOn(b)||b.over) return; PVL.resolving=1;
  try{ if(g.gim&&g.t!=='sw'&&b.fh>0) pvlFoeGimSet(b,g.gim);
    if(g.t==='sw'){ if(pvlFoeSwitch(b,+g.i)) b.__foeSkip=1; else PVL.gMv=plain(33); } else PVL.gMv=pvlGMove(b,g);
    if(h.t==='sw') PVLF.bSw(h.i); else PVLF.bT(h.m); }
  finally{ PVL.resolving=0; if(B===b) b.__foeSkip=0; PVL.gMv=null; PVL.gZ=0; } }

/* ---------- 加入的一方：收到房主的包，换成自己的视角 ---------- */
function pvlGuestStart(d){ PVL.hName=d.name; PVL.hTeam=d.team;
  startBattle({kind:'live',live:1,noPop:true,title:d.name,intro:`${d.name} 想要对战！`,partyMons:pvlO(PVL.team),foes:pvlFoes(d.team),bg:'arena',av:pvlAv({hero:d.hero,name:d.name},96)});
  const b=B; if(!b) return; PVL.b=b; PVL.inq=[]; PVL.started=1; PVL.seen=Date.now(); b.log=[]; b.beats=null; pvlApply(d.pkt,true); pvlLobby(''); }
function pvlApply(pk,opening){ const b=PVL.b; if(!pvlOn(b)) return; const st=pk.st;
  const imM=document.querySelector('#bme'), imF=document.querySelector('#bfoe'), oldM=imM&&imM.getAttribute('src'), oldF=imF&&imF.getAttribute('src');
  const gu0=pvlO(b.__pvGu||{}), hu0=(b.__pvHu||[]).slice(), fh0=b.fh, fc0=b.fcur, n0=b.log.length;
  const hn=pvlNames([...st.M.map(x=>x.o),...st.M.map(x=>({id:x.r}))]), gn=pvlNames([...st.F.map(x=>x.o),...b.party.map(p=>p.real)]);
  b.log.push(...pvlMirror(pk.log,hn,gn,opening));
  st.F.forEach((x,i)=>{ const p=b.party[i]; if(!p) return; p.me=x.o; p.mh=x.h; p.mx=x.x; p.pp=(st.fpp[i]||p.pp).slice(); });
  st.M.forEach((x,j)=>{ const o=x.o; o.fh=x.h; o.fx=x.x; o.fmv=x.mv; if(st.gu[j]) o.gm={k:st.gu[j],used:1}; b.foes[j]=o; });
  b.cur=st.fcur; b.fcur=st.cur; loadActive();
  b.dyn=(b.me&&b.me.dyn)||0; if(b.foe) b.foe.dyn=st.dyn; b.dynMx=st.fDynMx; b.dynEndN=st.fDynEndN; b.fDynMx=st.dynMx; b.fDynEndN=st.dynEndN;
  b.gu={}; b.party.forEach((p,i)=>{ if(st.gUsed[i]) b.gu[p.real.uid]=st.gUsed[i]; }); b.__pvGu=st.gUsed; b.__pvHu=st.gu;
  Object.assign(b,st.g); b.over=st.over?'end':null; b.__pvRes=st.res;
  b.__pvWait=!b.over&&(PVL.actSeq||0)>(st.done||0); b.pick=!b.over&&!!st.fWait&&!((PVL.nxSeq||0)>(st.nx||0));   /* 招式等房主算（act）、补位等房主收（next）分开算 */ b.__hPick=!!st.pick;
  /* 变身的特效：自己（房主那边是对手）的在下面放，对方的在上面放 */
  const gimLine=nm=>{ for(let j=b.log.length-1;j>=n0;j--){ const t=b.log[j]; if(/超级石在发光|宝珠在发光|太晶化了|巨大化了|超极巨化了|Z 力量/.test(t)&&t.includes(nm)) return j; } return -1; };
  const gi=b.cur, hi=b.fcur;
  if(st.gUsed[gi]&&!gu0[gi]&&b.me){ const k=st.gUsed[gi], nm=k==='mega'?SP[st.F[gi].o.id][0]:SP[b.me.id][0], j=gimLine(k==='mega'?'超级石':nm); const prevNm=b.party[gi].real?SP[b.party[gi].real.id][0]:nm;
    if(k==='z') GFXQ.push({k:'z',sel:'#bme',n:Math.max(n0,j),bt:b}); else GFXQ.push({k:gfxKind(b.me.id,k),id:b.me.id,t:b.me.tera,sel:'#bme',old:oldM,n:Math.max(n0,j),bt:b,info:'.ginfo.m',onm:prevNm}); }
  if(st.gu[hi]&&!hu0[hi]&&b.foe){ const k=st.gu[hi], j=gimLine(k==='z'?'Z 力量':'对方'); const prevNm=SP[st.M[hi].r][0];
    if(k==='z') GFXQ.push({k:'z',sel:'#bfoe',n:Math.max(n0,j),bt:b}); else GFXQ.push({k:gfxKind(b.foe.id,k),id:b.foe.id,t:b.foe.tera,sel:'#bfoe',old:oldF,n:Math.max(n0,j),bt:b,info:'.ginfo.f',onm:prevNm}); }
  if(b.fcur===fc0&&fh0>0&&b.fh<=0&&pk.beats.length) b.__fntPend=1;
  b.beats=pk.beats.map(pvlMirBeat); b.bd0=pk.bd0?{m:pk.bd0.f,f:pk.bd0.m}:null; b.__n0=n0;
  if(!b.beats.length) b.beats=null;
  bRender(); }

/* ---------- 包住原本的对战函数：真人对战时改成「双方都选好才算」 ---------- */
{ const _bT=bTurn, _bSw=bSwitch, _bG=bGimmick, _fa=foeAct, _fc=foeChoose, _fd=bFoeDown, _pd=bPlayerDown, _fg=foeGim, _bw=bWin, _br=bRender;
  PVLF.bT=m=>_bT(m); PVLF.bSw=i=>_bSw(i); PVLF.bGim=m=>_bG(m);
  bTurn=function(m){ const b=B; if(!pvlOn(b)||PVL.resolving) return _bT.apply(this,arguments);
    if(m==='run'){ if(b.over) return; if(PVL.role==='host'){ b.log.push('你认输了。'); return pvlEnd(b,'guest'); } PVL.net.send('resign',{}); b.__pvWait=1; return bRender(); }
    if(typeof m==='string'&&m!=='s'){ if(/^(i|pl):/.test(m)) toast('真人对战不能用背包里的道具（携带道具照常生效）'); return; }
    if(b.over||b.pick||b.shift||b.busy||b.__pvWait||b.__fWait) return;
    if(m!=='s'&&!isDgMv(b.mvs[m])&&!(b.pp[m]>0)&&!(b.me&&b.me._chg)) return;   /* 蓄力好的招式第 2 回合不需要 PP */
    const gim=b.__pgim||null; b.__pgim=null; b.menu='main';
    if(PVL.role==='host'){ PVL.hAct={t:'mv',m,gim}; b.__pvWait=1; }
    else { const seq=PVL.mySeq=(PVL.mySeq||0)+1; PVL.actSeq=seq; PVL.net.send('act',{seq,t:'mv',i:m,gim,z:!!b.zOn}); b.zOn=false; b.__pvWait=1; }
    bRender(); };
  bSwitch=function(i){ const b=B; if(!pvlOn(b)||PVL.resolving) return _bSw.apply(this,arguments);
    if(b.over) return; const p=b.party[i]; if(!p||i===b.cur||p.mh<=0) return;
    if(PVL.role==='host'){ if(b.pick||b.pivot||b.shift) return _bSw.apply(this,arguments);   /* 倒下后补上、快速折返：马上换 */
      if(b.busy||b.__pvWait||b.__fWait) return; PVL.hAct={t:'sw',i}; b.__pvWait=1; b.__pgim=null; b.menu='main'; return bRender(); }
    if(b.busy||b.__pvWait) return; const seq=PVL.mySeq=(PVL.mySeq||0)+1;
    if(b.pick){ PVL.nxSeq=seq; PVL.net.send('next',{seq,i}); b.pick=false; b.__pvWait=1; b.menu='main'; return bRender(); }
    if((b.me.trap>0||b.me.ingr)&&b.mh>0) return toast(`${SP[b.me.id][0]} 被困住了，不能换下场`);
    PVL.actSeq=seq; PVL.net.send('act',{seq,t:'sw',i}); b.__pgim=null; b.zOn=false; b.__pvWait=1; b.menu='main'; bRender(); };
  bGimmick=function(m){ const b=B; if(pvlOn(b)&&m==='z'&&pvlSideUsed(b.gu)) return; if(!pvlOn(b)||PVL.inGim||m==='z') return _bG.apply(this,arguments);   /* Z 招式照旧是开关；Mega / 极巨化 / 太晶化先记着，出招那一下才发动 */
    if(b.over||b.pick||b.__pvWait) return; if(pvlSideUsed(b.gu)) return toast('Mega / Z / 极巨化 / 太晶化每场只能用一种、用一次'); b.__pgim=b.__pgim===m?null:m; b.zOn=false; b.menu='fight'; bRender(); };
  foeChoose=function(){ const b=B; if(pvlOn(b)&&PVL.role==='host') return PVL.gMv||plain(33); return _fc.apply(this,arguments); };
  foeAct=function(pre){ const b=B; if(!(pvlOn(b)&&PVL.role==='host')) return _fa.apply(this,arguments); if(b.__foeSkip) return;
    const mv=PVL.gMv||pre; if(PVL.gZ&&b.foe){ PVL.gZ=0; b.log.push(`对方的 ${SP[b.foe.id][0]} 全身充满了 Z 力量！`); GFXQ.push({k:'z',sel:'#bfoe',n:b.log.length-1,bt:b}); }
    return _fa.call(this,mv); };
  foeGim=function(){ const b=B, f=b&&b.foe, g=f&&f.gm; if(pvlOn(b)&&g&&!g.used&&g.k==='mega'&&g.f){ const sv=MEGA[f.id], nm=SP[f.id][0]; MEGA[f.id]=[g.f]; try{ return _fg.apply(this,arguments); }finally{ if(sv===undefined) delete MEGA[f.id]; else MEGA[f.id]=sv;
      if(PRIMALF.has(g.f)){ const k=b.log.lastIndexOf(`对方的 ${nm} 的超级石在发光……Mega 进化成了 ${SP[g.f][0]}！`); if(k>=0) b.log[k]=`对方的 ${nm} 的宝珠在发光……原始回归成了 ${SP[g.f][0]}！`; } } } return _fg.apply(this,arguments); };   /* 原始回归的字跟我方一样 */
  bFoeDown=function(){ const b=B; if(!(pvlOn(b)&&PVL.role==='host')) return _fd.apply(this,arguments);
    if(b.beats) b.__fntPend=1; b.fh=0; b.log.push(`${SP[b.foe.id][0]} 倒下了！`); saveActive();
    if(!b.foes.some((f,i)=>i!==b.fcur&&f.fh>0)){ const meLeft=b.mh>0||b.party.some((p,i)=>i!==b.cur&&p.mh>0); if(b.mh<=0) b.log.push(`${SP[b.me.id][0]} 倒下了。`); return pvlEnd(b,meLeft?'host':'draw'); }
    b.__fWait=1; if(b.mh<=0) return bPlayerDown(); bRender(); };
  bPlayerDown=function(){ const b=B; if(!(pvlOn(b)&&PVL.role==='host')) return _pd.apply(this,arguments);
    b.dyn=0; b.zOn=false; b.mh=0; Object.assign(b.me,{stg:{},sta:'',cnf:0,seed:0,prot:0,protLast:0,endure:0}); saveActive(); b.log.push(`${SP[b.me.id][0]} 倒下了。`);
    const left=b.party.filter((p,i)=>i!==b.cur&&p.mh>0).length; if(!left) return pvlEnd(b,'guest');
    b.pick=true; if(left>1) b.log.push('请选择下一只宝可梦。'); bRender(); };
  bWin=function(){ const b=B; if(pvlOn(b)) return pvlEnd(b,'host'); return _bw.apply(this,arguments); };
  bRender=function(){ const b=B; if(pvlOn(b)&&PVL.role==='host'&&PVL.started){ try{ ilFix(b); pvlMaybeSend(b); }catch(e){ console.warn(e); } } const r=_br.apply(this,arguments); try{ pvlDeco(); }catch(e){} return r; }; }
/* 真人对战的画面补充：不能用背包；等对方时按钮变灰、显示「等待对手……」；选了变身的按钮亮着 */
function pvlDeco(){ const b=B; if(!pvlOn(b)) return; const bt=document.querySelector('#battle'); if(!bt) return;
  const bag=bt.querySelector('[data-m="menu:bag"]'); if(bag) bag.disabled=true;
  bt.querySelectorAll('.ginfo .tag').forEach(t=>{ if(/^打倒后/.test(t.textContent.trim())) t.remove(); });   /* 真人对战不加努力值 */
  const used=pvlSideUsed(b.gu);   /* 这一边用过了：其他宝可梦的变身按钮也拿掉；没用过：不看背包里有没有超级手环这些（真人对战全开） */
  bt.querySelectorAll('[data-m^="mega:"],[data-m="dyn"],[data-m="tera"],[data-m="z"]').forEach(x=>{ if(used&&!(x.dataset.m==='z'&&b.zOn)){ x.remove(); return; } const k=x.dataset.m; x.classList.toggle('on',k===b.__pgim);
    if(!used&&!b.__pvWait&&gimSel(b.mon)&&(k==='z'?zUsable(b)&&!(b.dyn>0):b.me.id===b.mon.id||k!=='dyn'&&!k.startsWith('mega:'))) x.disabled=false; });
  if(used) bt.querySelectorAll('.gimfl').forEach(x=>{ if(!x.querySelector('button')) x.remove(); });
  const gm=bt.querySelector('.gpanel'), wait=!b.over&&!b.busy&&(b.__pvWait||(PVL.role==='host'&&b.__fWait&&b.mh>0)||(PVL.role==='guest'&&b.__hPick&&!b.pick&&!(b.beats&&b.beats.length)));
  let w=bt.querySelector('.pvlw');
  if(wait&&gm){ gm.querySelectorAll('.gright button').forEach(x=>{ if(x.dataset.m!=='run') x.disabled=true; }); if(!w){ w=document.createElement('div'); w.className='pvlw'; gm.appendChild(w); }
    w.textContent=b.__fWait&&PVL.role==='host'?'对方的宝可梦倒下了，等对方选下一只……':b.__hPick&&!b.__pvWait?'对方正在选下一只宝可梦……':'已选好，等待对手……'; }
  else if(w) w.remove(); }
{ const st=document.createElement('style'); st.textContent='#battle .gpanel{position:relative}#battle .pvlw{position:absolute;left:8px;top:-34px;z-index:5;padding:4px 12px;border-radius:999px;background:rgba(20,30,50,.82);color:#fff;font-size:13px;pointer-events:none;animation:pvlw 1.2s ease-in-out infinite alternate}@keyframes pvlw{from{opacity:.65}to{opacity:1}}'; document.head.appendChild(st); }
setInterval(()=>{ try{ if(!PVL.on) return; const b=PVL.b, dbl=PVL.mode==='dbl', cur=dbl?D:B;
    if(b&&cur===b){ if(PVL.role==='host'){ if(dbl) pvlTryResolveD(); else pvlTryResolve(); if(PVL.inq&&PVL.inq.length&&pvlIdle(b)) (dbl?pvlHostMsgD:pvlHostMsg)(...PVL.inq.shift()); }
      else { while(PVL.inq&&PVL.inq.length&&pvlIdle(b)){ const pk=PVL.inq.shift(); if(dbl) pvlApplyD(pk); else pvlApply(pk); }
        if(dbl&&b.mneed&&b.mneed.length&&!b.shift&&!b.over&&pvlIdle(b)) dMyFill(); }   /* 对方那边倒下了：选下一只 */
      if(!b.busy) (dbl?pvlDecoD:pvlDeco)(); else document.querySelectorAll('#battle .ginfo .tag').forEach(t=>{ if(/^打倒后/.test(t.textContent.trim())) t.remove(); }); }
    else if(b&&cur!==b&&PVL.started) pvlClose(); }catch(e){ console.warn(e); } },150);

/* ---------- 大厅：开房 / 加入 / 收尾 ---------- */
['beforeunload','pagehide'].forEach(k=>addEventListener(k,()=>{ if(PVL.on) try{ PVL.net.send('bye',{}); }catch(e){} }));
/* 断线：每 3 秒互相打个招呼，15 秒没收到对方的消息就算对方离开（第二阶段再做重连） */
setInterval(()=>{ try{ if(!PVL.on||!PVL.started) return; PVL.net.send('ping',{}); const b=PVL.b; if(!pvlOn(b)||b.over||Date.now()-(PVL.seen||Date.now())<15000) return;
  if(PVL.role==='host'){ b.log.push('对方断线了。'); if(b===D) pvlEndD(b,'host'); else pvlEnd(b,'host'); } else pvlGuestBye('对方断线了，对战结束。'); }catch(e){ console.warn(e); } },3000);
/* ---------- 双打（Kris 2026-12-04）：和单打一样「房主算、对方看」，用原本的双打引擎（D） ----------
   对方的两只由另一位玩家选招式、目标、换人、变身；倒下后由对方选下一只（不再按顺序派出）；房主这边不再问「要不要更换宝可梦应对」 */
const pvlSideUsed=(gu)=>Object.values(gu||{}).some(Boolean);   /* 这一边已经用过 Mega / Z / 极巨化 / 太晶化：每场只能用一种、用一次 */
function pvlNfD(d){ d.nf=d.foes.length-d.foes.filter((f,i)=>f.fh>0&&!d.fo.includes(i)).length; }   /* 引擎用 nf 判断还有没有替补：改成「还没上场、还能打的」有几只 */
function pvlHostStartD(g){ const me=PVL.team;
  startDouble(g.name,pvlFoes(g.team),null,undefined,null,null,null,{av:pvlAv(g,96),noPop:1,partyMons:me,init:d=>{ d.live=1; d.__wo=1; d.log.splice(1,0,`对方派出了 ${d.fo.map(i=>SP[d.foes[i].id][0]).join('、')}！`); }});
  const d=D; if(!d) return; PVL.b=d; pvlNfD(d); d.onLose=()=>{ pvlEndD(d,'guest',true); }; PVL.fpp=d.foes.map(f=>f.fmv.map(id=>MV[id][4])); PVL.gUsed={}; PVL.sentN=0; PVL.hAct=PVL.gAct=null; PVL.inq=[]; PVL.done=0; PVL.started=1; PVL.seen=Date.now();
  const pk=pvlPktD(d,true); PVL.sentN=d.log.length; PVL.lastKey=JSON.stringify([[],0,pk.st]); PVL.net.send('start',{name:PVL.name,hero:S.hero||'',team:me,mode:'dbl',pkt:pk}); pvlLobby(''); dRender(); }
function pvlPktD(d,full){ const n0=full?0:PVL.sentN;
  const st={M:d.party.map(p=>({o:pvlO(p.me),h:p.mh,x:p.mx,mv:p.mvs.slice(),dyn:p.dyn||0,r:p.real.id})),F:d.foes.map(f=>({o:pvlO(f),h:f.fh,x:f.fx})),my:[...d.my],fo:[...d.fo],fpp:PVL.fpp,
    gu:d.party.map(p=>d.gu[p.real.uid]||null),gUsed:{...PVL.gUsed},g:{wx:d.wx||null,wxT:d.wxT,ter:d.ter||null,terT:d.terT,turns:d.turns||0},
    over:d.over||null,res:d.__pvRes||null,mneed:(d.mneed||[]).slice(),fWait:(d.__fWait||[]).slice(),done:PVL.done||0,nx:PVL.nx||0};
  return {n0,log:d.log.slice(n0),beats:pvlO(d.beats||[]),hp0:d.hp0?pvlO(d.hp0):null,slot0:d.__slot0?pvlO(d.__slot0):null,st}; }
function pvlMaybeSendD(d){ const pk=pvlPktD(d,false), key=JSON.stringify([pk.log,pk.beats.length,pk.st]); if(key===PVL.lastKey&&!pk.log.length) return; PVL.lastKey=key; PVL.sentN=d.log.length; PVL.net.send('pkt',pk); }
function pvlEndD(d,w,lost){ d.over='end'; d.__pvRes=w; d.shift=null; d.__fWait=[]; d.__pvWait=0; d.mneed=[]; PVL.hAct=PVL.gAct=PVL.stage2=null;
  d.log.push(w==='draw'?'【对战结束】平手！':w==='host'?`【对战结束】你赢了！（对手：${PVL.gName}）`:`【对战结束】你输了……（对手：${PVL.gName}）`); if(!lost) dRender(); }
function pvlHostMsgD(t,d0){ const d=PVL.b; if(!pvlOn(d)) return;
  if(t==='act'){ if(d.over||!d0||d0.seq<=PVL.done||PVL.gAct) return; PVL.gAct=d0; return; }
  if(t==='next'){ const w=d.__fWait||[], sl=d0&&d0.slot, i=d0&&d0.i, f=d.foes[i]; if(!w.includes(sl)||!f||f.fh<=0||d.fo.includes(i)) return; d.fo[sl]=i; d.__fWait=w.filter(x=>x!==sl); PVL.nx=Math.max(PVL.nx||0,d0.seq||0);
    d.log.push(`对方派出了 ${SP[f.id][0]}！`); wxEnter(f.id,false,f); pvlNfD(d); return dRender(); }
  if(t==='resign'){ if(d.over) return; d.log.push('对方认输了。'); return pvlEndD(d,'host'); }
  if(t==='bye'){ if(d.over) return; d.log.push('对方离开了对战。'); return pvlEndD(d,'host'); } }
/* 对方选的变身：跟我方一样检查（要带对应的超级石；每场只能用一种、用一次） */
function pvlFoeGimD(d,f,fi,gim){ if(!f||f.fh<=0||pvlSideUsed(PVL.gUsed)||(f.gm&&f.gm.used)) return;
  if(gim.startsWith('mega:')){ const t=+gim.slice(5), st=FORM_STONE[t]; if(!(MEGA[f.id]||[]).includes(t)||(st&&f.held!==st&&f.ms!==st&&f.sig!==st)||megaNeedMv(f,t)) return; f.gm={k:'mega',f:t}; }
  else if(gim==='dyn'){ if(NODYN.has(f.id)) return; f.gm={k:'dyn'}; } else if(gim==='tera') f.gm={k:'tera',t:f.__tt||SP[f.id][2]}; else return;
  PVL.gUsed[fi]=f.gm.k; }
function pvlFoeSwD(d,sl,ni){ const oi=d.fo[sl], old=d.foes[oi], nw=d.foes[ni]; if(!old||!nw||nw.fh<=0||d.fo.includes(ni)) return false;
  if(old.dyn>0){ old.dyn=0; old.fx=maxhp(old); old.fh=Math.min(old.fx,Math.ceil(old.fh/1.5)); } Object.assign(old,{stg:{},cnf:0,inf:0,seed:0,prot:0,protLast:0,endure:0,_chg:0,_semi:0});
  d.fo[sl]=ni; d.log.push(`对方收回了 ${SP[old.id][0]}，派出了 ${SP[nw.id][0]}！`); wxEnter(nw.id,false,nw); return true; }
function pvlTryResolveD(){ const d=PVL.b; if(!pvlOn(d)||PVL.role!=='host'||d.over) return;
  if(d.shift&&d.shift.step===0&&!d.busy){ d.shift=null; pvlNeedWait(d); return dRender(); }   /* 回合结束时引擎会问「要不要更换宝可梦应对」（回放完才出现）：真人对战不问，直接等对方选下一只 */
  if(PVL.stage2){ if(!pvlIdle(d)) return; const s=PVL.stage2; PVL.stage2=null; return pvlRunD(s); }
  const g=PVL.gAct; if(!PVL.hAct||!g||!pvlIdle(d)||d.shift||(d.__fWait&&d.__fWait.length)||(d.mneed&&d.mneed.length)) return;
  PVL.hAct=PVL.gAct=null; d.__pvWait=0; PVL.done=Math.max(PVL.done||0,g.seq);
  const gx=d.sel.find(x=>x.sw==null&&!x.item&&d.party[d.my[x.slot]]&&d.party[d.my[x.slot]].__pgim);   /* 房主自己的变身：先变身、放完特效再出招 */
  if(gx&&!pvlSideUsed(d.gu)){ const p=d.party[d.my[gx.slot]], m=p.__pgim, sv=d.sel; p.__pgim=null; d.sel=sv.filter(x=>x.slot!==gx.slot); PVL.inGim=1; try{ PVLF.dGim(m); }finally{ PVL.inGim=0; d.sel=sv; } PVL.stage2={g}; return; }
  d.party.forEach(p=>{ p.__pgim=null; }); pvlRunD({g}); }
function pvlRunD({g}){ const d=PVL.b; if(!pvlOn(d)||d.over) return; PVL.gSel={};
  (g.sel||[]).forEach(e=>{ const fi=d.fo[e.slot]; if(fi==null||fi<0) return;
    if(e.sw!=null){ if(pvlFoeSwD(d,e.slot,+e.sw)) PVL.gSel[+e.sw]={skip:1}; return; }
    const f=d.foes[fi]; if(e.gim) pvlFoeGimD(d,f,fi,e.gim); PVL.gSel[fi]={mv:+e.mv,tg:+e.tg||0,ta:e.ta?1:0,z:!!e.z}; });
  pvlNfD(d); PVL.resolving=1; try{ PVLF.dT(); }finally{ PVL.resolving=0; PVL.gSel=null; } }
function pvlNeedWait(d){ const need=[...new Set([...(d.__fWait||[]),...(d.need||[])])].filter(s=>d.fo[s]<0); d.need=[]; const bench=d.foes.filter((f,i)=>f.fh>0&&!d.fo.includes(i)).length; d.__fWait=need.slice(0,bench); }
/* 加入的一方 */
function pvlGuestStartD(d0){ PVL.hName=d0.name; PVL.hTeam=d0.team;
  startDouble(d0.name,pvlFoes(d0.team),null,undefined,null,null,null,{av:pvlAv({hero:d0.hero,name:d0.name},96),noPop:1,partyMons:pvlO(PVL.team),init:x=>{ x.live=1; x.__wo=1; }});
  const d=D; if(!d) return; PVL.b=d; PVL.inq=[]; PVL.started=1; PVL.seen=Date.now(); d.log=[]; d.beats=null; pvlApplyD(d0.pkt,true); pvlLobby(''); }
const pvlSw=s=>s==='m'?'f':s==='f'?'m':s;
const pvlMirBeatD=e=>({...e,as:pvlSw(e.as),ds:pvlSw(e.ds),pm:e.fh,fh:e.pm,my:e.fo,fo:e.my,sv:(e.sv||[]).map(k=>k.replace(/^d([mf])/,(x,c)=>'d'+(c==='m'?'f':'m'))),...(e.tgs?{tgs:e.tgs.map(([s,sl,m])=>[pvlSw(s),sl,m])}:{}),...(e.heal?{heal:[pvlSw(e.heal[0]),e.heal[1]]}:{})});
function pvlApplyD(pk,opening){ const d=PVL.b; if(!pvlOn(d)) return; const st=pk.st, n0=d.log.length;
  const olds={}; ['dm0','dm1','df0','df1'].forEach(k=>{ const im=document.querySelector(`#battle .gsp.${k} img`); olds[k]=im&&im.getAttribute('src'); });
  const gu0=pvlO(d.__pvGu||{}), hu0=(d.__pvHu||[]).slice();
  const hn=pvlNames([...st.M.map(x=>x.o),...st.M.map(x=>({id:x.r}))]), gn=pvlNames([...st.F.map(x=>x.o),...d.party.map(p=>p.real)]);
  d.log.push(...pvlMirror(pk.log,hn,gn,opening));
  st.F.forEach((x,i)=>{ const p=d.party[i]; if(!p) return; p.me=x.o; p.mh=x.h; p.mx=x.x; p.pp=(st.fpp[i]||p.pp).slice(); p.dyn=x.o.dyn||0; });
  st.M.forEach((x,j)=>{ const o=x.o; o.fh=x.h; o.fx=x.x; o.fmv=x.mv; o.dyn=x.dyn; if(st.gu[j]) o.gm={k:st.gu[j],used:1}; d.foes[j]=o; });
  d.my=[...st.fo]; d.fo=[...st.my]; d.nf=d.foes.length; d.gu={}; d.party.forEach((p,i)=>{ if(st.gUsed[i]) d.gu[p.real.uid]=st.gUsed[i]; }); d.__pvGu=st.gUsed; d.__pvHu=st.gu;
  Object.assign(d,st.g); d.over=st.over?'end':null; d.__pvRes=st.res; d.shift=null; d.need=[];
  d.__pvWait=!d.over&&(PVL.actSeq||0)>(st.done||0); if(!d.__pvWait){ d.sel=[]; d.pm=null; } const sn=PVL.sentNext||{}; d.mneed=!d.over?st.fWait.filter(s=>!(sn[s]>(st.nx||0))):[];   /* 就算自己已经选好招式在等，也要先补上倒下的位置 */ d.__hPick=!!st.mneed.length;
  /* 变身的特效 */
  const gimLine=()=>{ for(let j=d.log.length-1;j>=n0;j--) if(/超级石在发光|宝珠在发光|太晶化了|巨大化了|超极巨化了|Z 力量/.test(d.log[j])) return j; return n0; };
  d.party.forEach((p,i)=>{ const k=st.gUsed[i]; if(!k||gu0[i]) return; const sl=d.my.indexOf(i); if(sl<0) return; const sel=`.gsp.dm${sl} img`; GFXQ.push(k==='z'?{k:'z',sel,n:gimLine(),bt:d}:{k:gfxKind(p.me.id,k),id:p.me.id,t:p.me.tera,sel,old:olds['dm'+sl],n:gimLine(),bt:d,info:`.ginfo.dm${sl}`,onm:SP[p.real.id][0]}); });
  d.foes.forEach((f,j)=>{ const k=st.gu[j]; if(!k||hu0[j]) return; const sl=d.fo.indexOf(j); if(sl<0) return; const sel=`.gsp.df${sl} img`; GFXQ.push(k==='z'?{k:'z',sel,n:gimLine(),bt:d}:{k:gfxKind(f.id,k),id:f.id,t:f.tera,sel,old:olds['df'+sl],n:gimLine(),bt:d,info:`.ginfo.df${sl}`,onm:SP[st.M[j].r][0]}); });
  d.beats=pk.beats.length?pk.beats.map(pvlMirBeatD):null; d.hp0=pk.hp0?{pm:pk.hp0.fh,fh:pk.hp0.pm}:null; d.__slot0=pk.slot0?{my:[...pk.slot0.fo],fo:[...pk.slot0.my],n:pk.slot0.n}:null;
  dRender(); }
function pvlGuestBye(msg){ const b=PVL.b; if(!pvlOn(b)||b.over) return; b.log.push(msg||'对方离开了对战。'); b.over='end'; b.__pvWait=0; if(b===D){ b.mneed=[]; b.shift=null; dRender(); } else { b.pick=false; bRender(); } }
/* 包住原本的双打函数 */
{ const _dT=dTurn, _dG=dGimmick, _dfc=dFoeChoose, _dfs=dFoeSh, _dfg=dFoeGim, _dw=dWin, _dsf=dSendFoes, _daf=dAfterFill, _dmg=dMyGo, _dr=dRender;
  PVLF.dT=()=>_dT(); PVLF.dGim=m=>_dG(m);
  dTurn=function(){ const d=D; if(!pvlOn(d)||PVL.resolving) return _dT.apply(this,arguments); if(d.over||d.__pvWait) return;
    if(PVL.role==='host'){ PVL.hAct=1; d.__pvWait=1; return dRender(); }
    const sel=d.sel.map(x=>{ const p=d.party[d.my[x.slot]]; return {slot:x.slot,mv:x.mv,tg:x.tg,ta:x.ta?1:0,z:!!x.z,sw:x.sw,gim:x.sw==null&&p&&p.__pgim||null}; }); d.party.forEach(p=>{ p.__pgim=null; p.zOn=false; });
    const seq=PVL.mySeq=(PVL.mySeq||0)+1; PVL.actSeq=seq; PVL.net.send('act',{seq,sel}); d.__pvWait=1; dRender(); };
  dGimmick=function(m){ const d=D; if(!pvlOn(d)||PVL.inGim) return _dG.apply(this,arguments); const c=dCur(); if(!c||d.over||d.__pvWait) return; const p=d.party[c[0]];
    if(pvlSideUsed(d.gu)||d.party.some(q=>q!==p&&(q.__pgim||q.zOn))) return toast('Mega / Z / 极巨化 / 太晶化每场只能用一种、用一次');
    if(m==='z') return _dG.apply(this,arguments); p.__pgim=p.__pgim===m?null:m; p.zOn=false; d.menu='fight'; dRender(); };
  dFoeChoose=function(f,al){ const d=D; if(!(pvlOn(d)&&PVL.role==='host'&&PVL.gSel)) return _dfc.apply(this,arguments); const fi=d.foes.indexOf(f), e=PVL.gSel[fi];
    if(!e||e.skip) return {mv:(f.fmv||[33])[0],tg:0,skip:1}; const k=f.fmv.indexOf(e.mv); if(k<0) return {mv:(f.fmv||[33])[0],tg:0,skip:1};
    if(!isDgMv(e.mv)&&PVL.fpp[fi]) PVL.fpp[fi][k]=Math.max(0,PVL.fpp[fi][k]-1); if(e.z&&!pvlSideUsed(PVL.gUsed)) f.__zNext=e.mv; return {mv:e.mv,tg:e.tg,ta:e.ta}; };
  dFoeSh=function(f,mv){ const d=D; if(pvlOn(d)&&PVL.role==='host'&&f.__zNext===mv){ delete f.__zNext; const base=plain(mv), z=ZC[zcOf(f)];
      if(base.pow>0&&z&&z.t===base.type&&(!z.sp||z.sp.includes(f.id))&&!pvlSideUsed(PVL.gUsed)){ const fi=d.foes.indexOf(f); PVL.gUsed[fi]='z'; d.log.push(`对方的 ${SP[f.id][0]} 全身充满了 Z 力量！`); const sl=d.fo.indexOf(fi); if(sl>=0) GFXQ.push({k:'z',sel:`.gsp.df${sl} img`,n:d.log.length-1,bt:d});
        return z.sp?{...base,name:z.mv,pow:z.pw,acc:101,tag:'Z招式'}:{...base,name:ZN[base.type],pow:zPow(base.pow),acc:101,tag:'Z招式'}; } if(zStOK(f,base)&&!pvlSideUsed(PVL.gUsed)){ const fi=d.foes.indexOf(f); PVL.gUsed[fi]='z'; d.log.push(`对方的 ${SP[f.id][0]} 全身充满了 Z 力量！`); const sl=d.fo.indexOf(fi); if(sl>=0) GFXQ.push({k:'z',sel:`.gsp.df${sl} img`,n:d.log.length-1,bt:d}); return zStSh(base); } }
    return _dfs.apply(this,arguments); };
  dFoeGim=function(f){ const d=D, g=f&&f.gm; if(pvlOn(d)&&g&&!g.used&&g.k==='mega'&&g.f){ const sv=MEGA[f.id], nm=SP[f.id][0]; MEGA[f.id]=[g.f]; try{ return _dfg.apply(this,arguments); }finally{ if(sv===undefined) delete MEGA[f.id]; else MEGA[f.id]=sv;
      if(PRIMALF.has(g.f)){ const k=d.log.lastIndexOf(`对方的 ${nm} 的超级石在发光……Mega 进化成了 ${SP[g.f][0]}！`); if(k>=0) d.log[k]=`对方的 ${nm} 的宝珠在发光……原始回归成了 ${SP[g.f][0]}！`; } } } return _dfg.apply(this,arguments); };
  dWin=function(){ const d=D; if(pvlOn(d)) return pvlEndD(d,'host',true); return _dw.apply(this,arguments); };
  dSendFoes=function(){ const d=D; if(pvlOn(d)&&PVL.role==='host'){ d.shift=null; pvlNeedWait(d); d.sel=[]; d.pm=null; d.menu='main'; return dRender(); } return _dsf.apply(this,arguments); };
  dAfterFill=function(){ const d=D; if(pvlOn(d)&&PVL.role==='host'){ d.shift=null; if(!d.over&&d.need&&d.need.length) pvlNeedWait(d); return dRender(); } return _daf.apply(this,arguments); };
  dMyGo=function(sl,ni){ const d=D; if(!(pvlOn(d)&&PVL.role==='guest')) return _dmg.apply(this,arguments); const seq=PVL.mySeq=(PVL.mySeq||0)+1; PVL.nxSeq=seq; PVL.net.send('next',{seq,slot:sl,i:ni}); (PVL.sentNext=PVL.sentNext||{})[sl]=seq; d.my[sl]=ni; d.mneed=(d.mneed||[]).filter(x=>x!==sl); };
  dRender=function(){ const d=D; if(pvlOn(d)&&PVL.role==='host'&&PVL.started){ try{ if(!d.over&&d.need&&d.need.some(s=>d.fo[s]<0)) pvlNeedWait(d); /* 房主自己还在选下一只时，也先告诉对方要选 */ ilFix(d); pvlMaybeSendD(d); }catch(e){ console.warn(e); } } const r=_dr.apply(this,arguments); try{ pvlDecoD(); }catch(e){} return r; }; }
/* 认输（双打的按钮直接在引擎里处理，这里先拦下来） */
document.addEventListener('click',e=>{ const x=e.target.closest&&e.target.closest('#battle [data-d="run"]'); if(!x||!pvlOn(D)) return; e.stopPropagation(); e.preventDefault(); const d=D; if(d.over||d.busy) return;
  if(PVL.role==='host'){ d.log.push('你认输了。'); return pvlEndD(d,'guest'); } PVL.net.send('resign',{}); d.__pvWait=1; dRender(); },true);
function pvlDecoD(){ const d=D; if(!pvlOn(d)) return; const bt=document.querySelector('#battle'); if(!bt) return;
  const bag=bt.querySelector('[data-d="menu:bag"]'); if(bag) bag.disabled=true;
  bt.querySelectorAll('.ginfo .tag').forEach(t=>{ if(/^打倒后/.test(t.textContent.trim())) t.remove(); });
  const c=dCur(), p=c&&d.party[c[0]], used=pvlSideUsed(d.gu)||d.party.some(q=>q!==p&&(q.__pgim||q.zOn));
  bt.querySelectorAll('[data-d^="mega:"],[data-d="dyn"],[data-d="tera"],[data-d="z"]').forEach(x=>{ if(used){ x.remove(); return; } const k=x.dataset.d; x.classList.toggle('on',!!p&&(p.__pgim===k||(k==='z'&&p.zOn)));
    if(p&&!d.__pvWait&&gimSel(p.real)&&(k==='z'?zUsable({mon:p.real,mvs:p.mvs})&&!(p.dyn>0):true)) x.disabled=false; });
  const gm=bt.querySelector('.gpanel'), wait=!d.over&&!d.busy&&(d.__pvWait||(PVL.role==='host'&&d.__fWait&&d.__fWait.length&&!d.shift)||(PVL.role==='guest'&&d.__hPick&&!d.shift&&!(d.beats&&d.beats.length)));
  let w=bt.querySelector('.pvlw');
  if(wait&&gm){ if(!w){ w=document.createElement('div'); w.className='pvlw'; gm.appendChild(w); } w.textContent=PVL.role==='host'&&d.__fWait&&d.__fWait.length?'对方的宝可梦倒下了，等对方选下一只……':d.__hPick&&!d.__pvWait?'对方正在选下一只宝可梦……':'已选好，等待对手……'; }
  else if(w) w.remove(); }
/* ---------- 组队挑战世界 Boss（Kris 2026-12-18）：用真人对战的连线方式（开房、房间号、房主算、其他人照着播），最多 4 人 ----------
   战斗：双打引擎改成「我方每人一个位置（最多 4 个）对 Boss 一只」；每回合等所有还在场上的人都选好招式，才一起放。每人带自己队伍里前 3 只能上场的宝可梦（满血的复制品，不改牧场里的宝可梦），
   上场的倒下了自动换自己的下一只，自己 3 只都倒下就只能看。不能用背包、不能手动换人；Mega / Z / 极巨化 / 太晶化照旧（选招时选，出招那回合才发动）。
   Boss：HP ×（人数），能力值每多 1 人再 +10%。打赢后每个人各自拿打败奖励，各自有捕捉机会（这只 Boss 会出现在自己的「已击败 · 等你捕捉」里）；
   每多 1 位队友（最多算 3 位），奖励 +20%、捕捉机会 +2 次、捕捉率 +10%。 */
const RD_MAX=4, RD_TEAM=3;
const RD={on:false};
const RD_FN={};   /* 包住的双打引擎原函数：放在 RD 外面，rdLeave 清空 RD 时不会被一起删掉（2026-12-23 修：打完一场后再组队，选招就卡住） */
const rdOn=d=>!!(d&&RD.on&&RD.d===d);
const rdSlot=()=>RD.slot;
const rdMyTeam=()=>{ fixTeam(); return S.team.map(mon).filter(m=>m&&!isBusy(m)&&!isFnt(m)).slice(0,RD_TEAM).map(m=>{ const c=JSON.parse(JSON.stringify(m)); return c; }); };
const rdMem=()=>({pid:RD.pid,name:pvlName(),hero:S.hero||'',team:rdMyTeam(),ready:RD.role==='host'});
function rdPop(html){ let e=document.getElementById('rdpop'); if(!e){ e=document.createElement('div'); e.id='rdpop'; e.className='modal'; e.style.zIndex=26; e.setAttribute('role','dialog'); e.setAttribute('aria-modal','true'); document.body.appendChild(e);
    e.addEventListener('click',ev=>rdClick(ev)); e.addEventListener('input',ev=>{ if(ev.target.id==='rdnm'){ try{ sessionStorage.setItem(KEY+'-pvlnm',ev.target.value.trim()); }catch(x){} } }); }
  e.hidden=false; e.innerHTML=`<div class="battle rdbox" style="width:min(640px,100%)">${html}</div>`; }
function rdPopClose(){ const e=document.getElementById('rdpop'); if(e) e.remove(); }
function rdBossLine(b){ return `${SP[b.id][0]} Lv${b.lv}${b.shiny?' ✦':''} · ${BOSS_TIER[bossTier(b)].n}`; }
/* 打开组队：房主从 Boss 卡片进来（带着这只 Boss）；队员从状态栏的「加入组队」进来 */
function rdOpen(i){ if(RD.on&&RD.started&&RD.d===D&&D&&!D.over&&!$("#modal").hidden) return toast('组队对战进行中');
  if(i!=null){ const b=normBoss(S.bosses[i]); if(!b||b.def||b.expire<Date.now()) return; if(b.kind==='p0'&&tcStars().n<1) return toast('传说 Boss 要训练家卡片至少 1 星'); if(rdMyTeam().length<1) return toast('队伍里没有能上场的宝可梦');
    rdLeave(true); RD.on=true; RD.role='host'; RD.pid=Math.random().toString(36).slice(2,8); RD.room=String(Math.floor(1000+Math.random()*9000)); RD.boss=JSON.parse(JSON.stringify(b)); RD.bi=b.key; RD.members=[rdMem()]; rdNet(); return rdLobby(); }
  rdLeave(true); RD.on=true; RD.role='join'; RD.pid=Math.random().toString(36).slice(2,8); rdLobby(); }
function rdNet(){ if(RD.net) RD.net.close(); RD.net=pvlNet('raid-'+RD.room); RD.net.on((t,d)=>{ try{ rdMsg(t,d); }catch(e){ console.warn(e); } }); }
function rdSend(t,d){ if(RD.net) RD.net.send(t,d); }
function rdLobby(){ if(!RD.on) return; const host=RD.role==='host', join=RD.role==='join', b=RD.boss;
  if(join) return rdPop(`<div class="row" style="justify-content:space-between"><h2 style="margin:0">加入组队挑战</h2><button class="btn alt" data-rd="close">关闭</button></div>
    <div class="muted">输入房主给你的 4 位房间号。你会带队伍里前 ${RD_TEAM} 只能上场的宝可梦。</div>
    <div class="rdin"><label>名字 <input id="rdnm" value="${pvlEscH(pvlName())}" maxlength="10"></label><label>房间号 <input id="rdroom" inputmode="numeric" maxlength="4" placeholder="例如 4821"></label><button class="btn" data-rd="join">加入</button></div><div class="muted" id="rdst">${pvlEscH(RD.msg||'')}</div>`);
  const M=RD.members||[], all=M.length>=2&&M.every(m=>m.ready), me=M.find(m=>m.pid===RD.pid);
  const slot=k=>{ const m=M[k]; if(!m) return `<div class="rdslot empty"><span>等待队友加入…</span></div>`;
    return `<div class="rdslot ${m.ready?'ok':''}"><div class="rdav">${pvlAv({hero:m.hero,name:m.name},52)}</div><div class="rdinf"><b>${pvlEscH(m.name)}${m.pid===RD.pid?' <small>（你）</small>':''}${k===0?' <span class="tag r4">房主</span>':''}${m.ai?' <span class="tag r3">AI</span>':''}</b><div class="rdtm">${m.team.map(x=>`<img src="${spf(x.id,x.shiny)}" alt="${SP[x.id][0]}" title="${SP[x.id][0]} Lv${x.lv}">`).join('')}</div></div><span class="rdrdy">${m.ready?'✓ 已准备':'未准备'}</span>${m.ai&&host?`<button class="btn alt" data-rd="airm:${k}" title="请 AI 离开" style="margin-left:6px;padding:4px 10px">×</button>`:''}</div>`; };
  const n=Math.max(1,M.length);
  rdPop(`<div class="row" style="justify-content:space-between"><h2 style="margin:0">组队挑战世界 Boss</h2><button class="btn alt" data-rd="leave">${host?'解散':'离开'}</button></div>
    ${b?`<div class="rdboss"><img src="${spf(b.id,b.shiny)}" alt=""><div><b>${rdBossLine(b)}</b><small>${n} 人：Boss HP ×${n}${n>1?`、能力值 +${(n-1)*10}%`:''} · 打赢后每人奖励 +${Math.min(3,n-1)*20}%、捕捉机会 +${Math.min(3,n-1)*2} 次</small></div></div>`:''}
    <div class="rdroom">房间号 <b>${RD.room||'—'}</b><small>${host?'把房间号告诉队友（同一个浏览器开别的分页 →「世界 Boss」→「加入组队」）':'等房主开始'}</small></div>
    <div class="rdslots">${[0,1,2,3].map(slot).join('')}</div>
    <div class="row" style="justify-content:flex-end;gap:8px">${host&&TEST&&!window.__POKEFARM_SYNC?`<button class="btn alt" data-rd="ai" ${M.length>=RD_MAX?'disabled':''} title="开发者模式：加入一位 AI 队友（自动准备、自动出招）" style="margin-right:auto">＋ 邀请 AI 加入</button>`:''}${host?`<button class="btn red" data-rd="go" ${all?'':'disabled'}>${M.length<2?'至少要 2 个人':all?'开始挑战！':'等大家准备'}</button>`:`<button class="btn ${me&&me.ready?'alt':''}" data-rd="ready">${me&&me.ready?'取消准备':'准备'}</button>`}</div>
    <div class="muted" id="rdst">${pvlEscH(RD.msg||'')}</div>`); }
function rdClick(e){ const x=e.target.closest('[data-rd]'); if(!x) return; const a=x.dataset.rd;
  if(a==='close'){ rdLeave(); return rdPopClose(); }
  if(a==='leave'){ rdLeave(); rdPopClose(); return; }
  if(a==='join'){ const r=(document.getElementById('rdroom').value||'').trim(); if(!/^\d{4}$/.test(r)){ RD.msg='房间号是 4 位数字'; return rdLobby(); } if(rdMyTeam().length<1){ RD.msg='队伍里没有能上场的宝可梦'; return rdLobby(); }
    RD.room=r; rdNet(); RD.msg='正在加入…'; rdSend('hello',rdMem()); RD.jt=setTimeout(()=>{ if(RD.role==='join'){ RD.msg='找不到这个房间（房主的分页要开着）'; rdLobby(); } },2500); return rdLobby(); }
  if(a==='ready'){ const me=(RD.members||[]).find(m=>m.pid===RD.pid); if(!me) return; me.ready=!me.ready; rdSend('ready',{pid:RD.pid,ready:me.ready}); return rdLobby(); }
  if(a==='ai'&&RD.role==='host'&&!RD.started){ if(RD.members.length>=RD_MAX) return; RD.members.push(rdAiMem()); rdBcast(); return rdLobby(); }
  if(a.startsWith('airm:')&&RD.role==='host'&&!RD.started){ const k=+a.slice(5); if(RD.members[k]&&RD.members[k].ai){ RD.members.splice(k,1); rdBcast(); } return rdLobby(); }
  if(a==='go'&&RD.role==='host') return rdHostStart(); }
function rdLeave(quiet){ if(!RD.on) return; try{ if(RD.net) rdSend('bye',{pid:RD.pid}); }catch(e){} if(RD.net) RD.net.close(); clearTimeout(RD.jt);
  clearInterval(RD.ti); const d=RD.d; Object.keys(RD).forEach(k=>delete RD[k]); RD.on=false; if(!quiet&&d&&D===d&&!d.over){ d.over='lose'; d.log.push('你离开了组队对战。'); dRender(); } }
function rdBcast(){ rdSend('room',{members:RD.members,boss:RD.boss,room:RD.room}); }
function rdMsg(t,d){
  if(RD.role==='host'){
    if(t==='hello'){ if(RD.started) return rdSend('full',{pid:d.pid,why:'已经开始了'}); if(RD.members.some(m=>m.pid===d.pid)) return rdBcast(); if(RD.members.length>=RD_MAX) return rdSend('full',{pid:d.pid,why:'房间满了（最多 4 人）'});
      RD.members.push({...d,ready:false}); rdBcast(); return rdLobby(); }
    if(t==='ready'){ const m=RD.members.find(x=>x.pid===d.pid); if(m){ m.ready=!!d.ready; rdBcast(); rdLobby(); } return; }
    if(t==='bye'){ const k=RD.members.findIndex(x=>x.pid===d.pid); if(k<0) return; if(!RD.started){ RD.members.splice(k,1); rdBcast(); return rdLobby(); } return rdGone(k); }
    if(t==='act'){ const dd=RD.d; if(!rdOn(dd)||dd.over) return; if(d.turn!==dd.turns) return; if(RD.afk&&RD.afk[d.slot]){ delete RD.afk[d.slot]; } RD.acts[d.slot]=d.sel; rdSelSend(); if(!rdTry()) rdPanel(); return; }
    return; }
  /* 队员 */
  if(t==='full'&&d.pid===RD.pid){ clearTimeout(RD.jt); RD.msg=d.why; RD.net.close(); RD.net=null; return rdLobby(); }
  if(t==='room'){ if(!d.members.some(m=>m.pid===RD.pid)) return; clearTimeout(RD.jt); RD.role='guest'; RD.members=d.members; RD.boss=d.boss; RD.room=d.room; RD.msg=''; if(!RD.started) rdLobby(); return; }
  if(t==='start'){ if(!d.members.some(m=>m.pid===RD.pid)) return; RD.members=d.members; RD.boss=d.boss; return rdBegin(d); }
  if(t==='pkt'){ return rdApply(d); }
  if(t==='sel'){ RD.selDone={turn:d.turn,done:d.done}; RD.afk=d.afk||{}; return rdPanel(); }
  if(t==='bye'&&RD.members&&RD.members[0]&&d.pid===RD.members[0].pid){ const dd=RD.d; if(rdOn(dd)&&!dd.over){ dd.log.push('房主离开了，组队对战结束。'); dd.over='lose'; dRender(); } else if(!RD.started){ RD.msg='房主解散了队伍'; RD.role='join'; RD.members=[]; rdLobby(); } } }
/* ---------- 开打：每个分页各自建一样的双打战场（我方 N 个位置 vs Boss），房主算 ---------- */
function rdHostStart(){ const b=RD.boss, M=RD.members, n=M.length, TI=BOSS_TIER[bossTier(b)], fm=b.armor?null:b.form;
  const foe={id:b.armor?ARMOR_ID:b.id,lv:b.lv,shiny:b.armor?false:b.shiny,g:b.g,hpm:(b.kind==='p0'?P0_HP:BOSS_HP)*TI.hp*n,sm:(b.kind==='p0'?P0_STAT:BOSS_STAT)*TI.st*(1+.1*(n-1)),...(b.armor?{ev:{...ARMOR_EV}}:{}),...(fm&&fm.k!=='etm'?{gm:{k:fm.k==='mega'?'mega':fm.k,t:fm.t}}:{})};
  foe.mv=initMoves(foe.id,foe.lv); RD.started=1; const pk={members:M,boss:b,foe,seed:Date.now()}; rdSend('start',pk); rdBegin(pk); }
function rdBegin(pk){ RD.started=1; rdPopClose(); const M=pk.members, n=M.length; RD.slot=M.findIndex(m=>m.pid===RD.pid); RD.acts={}; RD.foe=pk.foe;
  const party=[], my=[]; M.forEach((m,s)=>{ my.push(party.length); m.team.forEach((x,k)=>{ const real={...x,uid:'rd'+s+'_'+k}; party.push({real,own:s}); }); });
  const f=pk.foe, fx=Math.round(maxhp(f)*(f.hpm||1));
  window.__noTeamPop=window.__noTeamPop;   /* 不跳出战队伍窗 */
  try{ window.__introRun&&window.__introRun({k:'boss'}); }catch(e){}
  D={title:`世界 Boss · 组队（${n} 人）`,reward:null,onWin:null,onLose:null,raid:{n,names:M.map(m=>m.name)},bgk:'boss',wildEnt:1,
    party:party.map(({real,own})=>{ gOf(real); const mvs=getMoves(real).slice(); const me={...real}; delete me.tera; return {real,me,own,mh:maxhp(real),mx:maxhp(real),mvs,pp:mvs.map(i=>ppMax(real,i))}; }),
    foes:[{...f,g:f.g||gRoll(f.id),fx,fh:fx,fmv:f.mv.filter(x=>MV[x]).slice(0,4)}],my,fo:[0],nm:n,nf:1,log:[`世界 Boss ${SP[f.id][0]} 出现了！`],over:null,sel:[],pm:null,part:new Set(my),xp:0,turns:0,av:null};
  D.used={}; D.gu={}; D.foeItems=null; const d=D; RD.d=d; S.seen=S.seen||{}; S.seen[f.id]=1; B=null;
  d.__wxStart=1; wxEnter(f.id,false,d.foes[0]); d.log.push(`就决定是你了！${my.map((i,s)=>`${rdName(s)} 的 ${SP[d.party[i].me.id][0]}`).join('、')}！`);   /* 组队：写出是谁的宝可梦（Kris 2026-12-19） */ my.forEach(i=>wxEnter(d.party[i].me.id,true,d.party[i].me)); d.__wxStart=0;
  RD.sentN=d.log.length; RD.lastKey='';   /* 开场那几行每个人自己写（「你」是自己），房主只同步之后的 */
  d.onLose=()=>{}; d.__pFh=d.foes[0].fx; d.__pPm=d.party.map(p=>p.mh); RD.afk={}; if(RD.role==='host'){ clearInterval(RD.ti); RD.ti=setInterval(()=>{ if(!RD.on) return; try{ rdAuto(); }catch(e){} },2000); } $('#modal').hidden=false; dRender(); }
/* 有人中途离开：他的位置空出来，这只不再出招 */
function rdGone(k){ const d=RD.d; if(!rdOn(d)||d.over) return; const m=RD.members[k]; if(!m||m.gone) return; m.gone=1; d.party.forEach(p=>{ if(p.own===k){ p.mh=0; } }); d.my[k]=-1; d.log.push(`${m.name} 离开了组队。`); delete RD.acts[k];
  if(!d.party.some(p=>p.mh>0)){ d.over='lose'; d.log.push('队伍全部倒下了……'); } dRender(); rdTry(); }
/* 房主：所有还在场上的人都选好了才一起放 */
function rdTry(){ const d=RD.d; if(!rdOn(d)||RD.role!=='host'||d.over||d.busy||(d.beats&&d.beats.length)||window.__opening||window.__openHold) return;
  rdAiFill(d);   /* AI 队友马上选好 */
  const need=d.my.map((pi,s)=>[pi,s]).filter(([pi,s])=>pi>=0&&d.party[pi]&&d.party[pi].mh>0&&!(RD.members[s]&&RD.members[s].gone));
  if(!need.length||need.some(([,s])=>!RD.acts[s])) return;
  const sel=[]; need.forEach(([pi,s])=>{ const a=RD.acts[s]; if(a.gim&&!d.gu[d.party[pi].real.uid]){ RD.force=s; try{ RD.inGim=1; RD_FN.dg(a.gim); }finally{ RD.inGim=0; RD.force=null; } } sel.push({slot:s,mv:a.mv,tg:0,z:!!a.z}); });
  RD.acts={}; RD.t0=null; RD.tTurn=null; d.sel=sel; d.__rdWait=0; RD.resolving=1; try{ RD_FN.dt(); }finally{ RD.resolving=0; } return true; }
/* 房主把每一步送给大家 */
function rdPkt(d){ const n0=RD.sentN||0; return {n0,log:d.log.slice(n0),beats:pvlO(d.beats||[]),hp0:d.hp0?pvlO(d.hp0):null,slot0:d.__slot0?pvlO(d.__slot0):null,
  st:{P:d.party.map(p=>({me:pvlO(p.me),mh:p.mh,mx:p.mx,pp:p.pp.slice(),dyn:p.dyn||0,zOn:!!p.zOn})),F:d.foes.map(f=>pvlO(f)),my:[...d.my],fo:[...d.fo],gu:{...d.gu},turns:d.turns,over:d.over||null,wx:d.wx||null,wxT:d.wxT,ter:d.ter||null,terT:d.terT,gone:RD.members.map(m=>!!m.gone),afk:{...(RD.afk||{})}}}; }
function rdSendPkt(d){ if(RD.endSent) return; const pk=rdPkt(d); if(pk.st.over) RD.endSent=1; const key=JSON.stringify([pk.log,pk.beats.length,pk.st]); if(key===RD.lastKey&&!pk.st.over) return; RD.lastKey=key; RD.sentN=d.log.length; rdSend('pkt',pk); }   /* 打完后不再送：各人自己的奖励那几行不会被房主的盖掉 */
function rdApply(pk){ const d=RD.d; if(!rdOn(d)||d.__rdDone||(d.over&&!d.busy)) return; const st=pk.st;
  if(pk.n0>d.log.length) return; d.log=d.log.slice(0,pk.n0).concat(pk.log);
  st.P.forEach((x,i)=>{ const p=d.party[i]; if(!p) return; p.me=x.me; p.mh=x.mh; p.mx=x.mx; p.pp=x.pp; p.dyn=x.dyn; }); st.F.forEach((f,i)=>{ d.foes[i]=f; });
  d.my=st.my; d.fo=st.fo; d.gu=st.gu; d.wx=st.wx; d.wxT=st.wxT; d.ter=st.ter; d.terT=st.terT; (st.gone||[]).forEach((g,k)=>{ if(g&&RD.members[k]) RD.members[k].gone=1; }); RD.afk=st.afk||{};
  if(st.turns>d.turns){ d.turns=st.turns; d.__rdWait=0; d.sel=[]; d.pm=null; d.menu='main'; }
  d.over=st.over; d.beats=pk.beats.length?pk.beats:null; d.hp0=pk.hp0; d.__slot0=pk.slot0; dRender(); }
/* 打赢 / 输了：每个人各自拿奖励、各自有捕捉机会 */
function rdEnd(d){ if(d.__rdDone) return; d.__rdDone=1; const b0=RD.boss, n=d.raid.n, k=Math.min(3,n-1);
  if(d.over==='win'){ const rw=wbRw(b0), mul=1+.2*k, R={coins:Math.round(rw.coins*mul),stars:Math.round(rw.stars*mul),items:{m_xp2:1+k}}; give(R); prog('boss'); try{ zcDrop('boss'); }catch(e){}
    let b=S.bosses.find(x=>x.key===b0.key); if(!b){ b={...JSON.parse(JSON.stringify(b0)),expire:Math.max(b0.expire||0,Date.now()+HOUR)}; S.bosses.push(b); }
    if(!b.def){ b.def=true; b.defAt=Date.now(); b.tries=BOSS_TRIES+2*k; b.tb=k; defNorm(); } S.bossGone=S.bossGone||{};
    d.log.push(`组队打赢了！奖励：${rtext(R)}`); d.log.push(tgain(Math.round((b0.lv+20)*(1+.35*k)))); d.log.push(`回到「世界 Boss」页，你有 ${b.tries} 次捕捉机会（捕捉率 +${k*10}%）。`); save(); }
  else { save(); } }
/* ---------- 组队世界 Boss 画面（Kris 2026-12-18）：上面 Boss 大血条 + 进度栏、2×2 站位、自己脚下金色光圈、Boss 打谁头上出红色标记、右边四人团队面板（行动状态、HP、剩几只、累计伤害）、
   战斗记录前面标上是谁（Boss / 你 / 队友），可以只看伤害 / 只看队友；打完有战绩统计和 MVP；掉线保护：队友 60 秒没选，房主代他自动出招（暂离 · 自动） ---------- */
function rdAcct(d){ if(!d.beats||!d.beats.length||d.__acctB===d.beats) return; d.__acctB=d.beats; const n=d.raid.n, st=d.__st||(d.__st={dmg:Array(n).fill(0),tak:Array(n).fill(0),ko:Array(n).fill(0)}), who=d.__who||(d.__who=[]);
  let pFh=d.__pFh!=null?d.__pFh:d.foes[0].fx, pPm=d.__pPm||d.party.map(p=>p.mx), wN=d.__wN||0;
  d.beats.forEach(e=>{ for(let j=wN;j<e.n;j++) who[j]=e.as==='f'?'B':e.as==='m'?e.asl:who[j]; wN=Math.max(wN,e.n);
    const fh=e.fh[0]; if(e.as==='m'&&pFh-fh>0) st.dmg[e.asl]+=pFh-fh; pFh=fh;
    e.pm.forEach((h,i)=>{ const o=d.party[i]&&d.party[i].own; if(o==null) return; if(pPm[i]-h>0) st.tak[o]+=pPm[i]-h; if(pPm[i]>0&&h<=0) st.ko[o]++; }); pPm=e.pm.slice(); });
  d.__pFh=d.foes[0].fh; d.__pPm=d.party.map(p=>p.mh); d.__wN=wN; }
const rdName=s=>s===RD.slot?'你':((RD.members&&RD.members[s]&&RD.members[s].name)||'队友');
function rdDots(d){ const M=RD.members||[], on=M.filter(m=>!m.gone).length, al=d.party.filter(p=>p.mh>0).length;
  return `<span class="rddots"><span>在线 <b>${on}/${M.length}</b></span><span>全队剩 <b>${al}/${d.party.length}</b> 只</span><span>Boss <b>${d.foes.filter(f=>f.fh>0).length}</b></span></span>`; }
function rdLogHtml(d){ const who=d.__who||[], lf=d.__lf||'all';
  return `<div class="rdlf">${[['all','全部'],['dmg','只看伤害'],['team','只看队友']].map(([k,n])=>`<button class="${lf===k?'on':''}" data-rdlf="${k}">${n}</button>`).join('')}</div>`+d.log.map((l,i)=>{ const w=who[i], tag=w==='B'?'<i class="rdlt b">Boss</i>':typeof w==='number'?`<i class="rdlt ${w===RD.slot?'me':''}">${pvlEscH(rdName(w))}</i>`:'';
    const k=[/造成|伤害|倒下|回复/.test(l)?'dmg':'',typeof w==='number'&&w!==RD.slot?'team':''].join(' ');
    return `<div data-k="${k}">${tag}${colorLog(l)}</div>`; }).join(''); }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-rdlf]'); if(!b||!rdOn(D)) return; D.__lf=b.dataset.rdlf; const g=document.querySelector('#dlog .gsc'); if(g){ g.classList.remove('rdlf-dmg','rdlf-team'); if(D.__lf!=='all') g.classList.add('rdlf-'+D.__lf); g.querySelectorAll('[data-rdlf]').forEach(x=>x.classList.toggle('on',x===b)); g.scrollTop=g.scrollHeight; } });
function rdChosen(s){ const d=D; if(s===RD.slot&&d.__rdWait) return true; if(RD.role==='host') return !!RD.acts[s]; return !!(RD.selDone&&RD.selDone.turn===d.turns&&RD.selDone.done.includes(s)); }
function rdTeamHtml(d){ const M=RD.members||[], st=d.__st, act=!d.over&&!d.busy&&!(d.beats&&d.beats.length);
  const alive=s=>d.party.some(p=>p.own===s&&p.mh>0)&&!(M[s]&&M[s].gone), need=M.map((m,s)=>s).filter(alive), done=need.filter(rdChosen).length, on=M.filter(m=>!m.gone).length, min=rdTmMin();
  const card=(m,s)=>{ const pi=d.my[s], p=pi>=0?d.party[pi]:null, left=d.party.filter(x=>x.own===s&&x.mh>0).length, tot=d.party.filter(x=>x.own===s).length, q=p?Math.max(0,Math.round(100*p.mh/p.mx)):0, afk=RD.afk&&RD.afk[s];
    const state=m.gone?['已离开','off']:!left?['倒下','off']:d.over?['结束','end']:afk?['暂离·自动','afk']:!act?['行动中','run']:rdChosen(s)?['✓ 已选','ok']:['选招中','wait'];
    return `<div class="rdc ${s===RD.slot?'me':''} ${state[1]}" title="${pvlEscH(m.name)} · 剩 ${left}/${tot} 只${st?` · 伤害 ${gFmt(st.dmg[s])}`:''}"><div class="rdch"><span class="rdcav">${pvlAv({hero:m.hero,name:m.name},22)}</span><b>${pvlEscH(s===RD.slot?'你':m.name)}</b><span class="rdcs ${state[1]}">${state[0]}</span></div>
      ${p?`<div class="rdcm"><img src="${spfM(p.me,p.real.shiny)}" alt=""><span>${SP[p.me.id][0]} <small>Lv${p.me.lv}</small></span><span class="rdcq">${q}%</span></div><div class="ghp rdcb"><i class="${q>50?'g':q>20?'y':'r'}" style="width:${q}%"></i></div>`:`<div class="rdcm off"><span>剩 0/${tot} 只</span></div>`}</div>`; };
  return `<div class="rdteam ${min?'min':''}"><button type="button" class="rdth" data-rdtm aria-expanded="${!min}" title="${min?'展开':'收起'}团队成员"><b>团队成员 · ${on}/${M.length}</b><span>${d.over?'已结束':act?`已选 ${done}/${need.length}`:'行动中'}</span><i class="rdtmc" aria-hidden="true">▾</i></button><div class="rdtl">${M.map(card).join('')}</div></div>`; }
/* 团队面板可以收起（Kris 2026-12-23）：手机默认收起，电脑默认展开；点标题切换，这次对战里记住 */
let RD_TMIN=null; const rdTmMin=()=>RD_TMIN!=null?RD_TMIN:innerWidth<700;
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-rdtm]'); if(!b||!rdOn(D)) return; RD_TMIN=!rdTmMin(); rdPanel(); });
/* 打完：战绩统计 + MVP */
function rdResHtml(d){ const M=RD.members||[], st=d.__st||{dmg:[],tak:[],ko:[]}, mx=Math.max(0,...M.map((m,s)=>st.dmg[s]||0)), tot=M.reduce((a,m,s)=>a+(st.dmg[s]||0),0)||1;
  return `<div class="rdres"><div class="rdrh"><b>${d.over==='win'?'🏆 组队胜利！':'挑战失败'}</b><span>${d.turns} 回合 · ${M.length} 人</span><button class="btn alt" data-rdres>收起</button></div>
    <table><thead><tr><th>训练家</th><th>造成伤害</th><th>占比</th><th>承受伤害</th><th>倒下</th></tr></thead><tbody>${M.map((m,s)=>`<tr class="${s===RD.slot?'me':''}"><td>${mx>0&&st.dmg[s]===mx?'<span class="rdmvp">MVP</span>':''}${pvlEscH(rdName(s))}</td><td><b>${gFmt(st.dmg[s]||0)}</b></td><td><span class="rdbar"><i style="width:${Math.round(100*(st.dmg[s]||0)/tot)}%"></i></span>${Math.round(100*(st.dmg[s]||0)/tot)}%</td><td>${gFmt(st.tak[s]||0)}</td><td>${st.ko[s]||0}</td></tr>`).join('')}</tbody></table></div>`; }
document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('[data-rdres]')){ const r=document.querySelector('#battle .rdres'); if(r) r.classList.toggle('min'); } });
/* 掉线保护（房主）：这回合可以选招后 60 秒还没选的队友，房主代他出招（选威力最高、还有 PP 的招式）；标成暂离，之后每回合都自动，直到他自己再选 */
/* 开发者模式：AI 队友（Kris 2026-12-23）。房主那边帮它选招：挑对 Boss 伤害最高的招式（算属性相克） */
const RD_AINM=['AI 小光','AI 小刚','AI 小霞','AI 阿速','AI 小遥','AI 小茂'];
function rdAiMem(){ const used=new Set((RD.members||[]).map(m=>m.name)), name=RD_AINM.find(n=>!used.has(n))||('AI '+((RD.members||[]).length+1));
  const mine=rdMyTeam(), lv=mine.length?Math.round(mine.reduce((a,m)=>a+m.lv,0)/mine.length):50, P=Object.keys(SP).map(Number).filter(id=>id<=1025&&SP[id][10]<2&&SP[id][3]>=2&&!(EVO[id]&&EVO[id].length)), team=[];
  while(team.length<RD_TEAM&&P.length){ const id=P.splice(Math.floor(Math.random()*P.length),1)[0]; const m={id,lv,exp:0,shiny:Math.random()<.05,g:gRoll(id),ab:0}; m.mv=initMoves(id,lv).slice(0,4); team.push(m); }
  return {pid:'ai'+Math.random().toString(36).slice(2,7),name,hero:'',team,ready:true,ai:1}; }
function rdAiPick(d,pi){ const p=d.party[pi], f=d.foes[d.fo[0]]; let k=-1, best=-1; p.mvs.forEach((m,i)=>{ if(!(p.pp[i]>0)) return; let v=0; try{ const sh=dShown(p,i,false); v=sh&&sh.pow>0?(dmg(p.me,f,sh).d||0):0; }catch(e){ v=(MV[m]&&MV[m][2])||0; } if(v>best){ best=v; k=i; } }); if(k<0) k=Math.max(0,p.pp.findIndex(x=>x>0)); return {mv:p.mvs[k],z:false,ai:1}; }
function rdAiFill(d){ if(RD.role!=='host'||!d||d.over) return 0; let n=0; d.my.forEach((pi,s)=>{ const m=RD.members[s]; if(m&&m.ai&&!m.gone&&pi>=0&&d.party[pi]&&d.party[pi].mh>0&&!RD.acts[s]){ RD.acts[s]=rdAiPick(d,pi); n++; } }); return n; }
function rdAuto(){ const d=RD.d; if(!rdOn(d)||RD.role!=='host'||d.over||d.busy||(d.beats&&d.beats.length)||window.__opening||window.__openHold) return; RD.afk=RD.afk||{}; if(rdAiFill(d)){ rdSelSend(); rdPanel(); if(rdTry()) return; }
  const need=d.my.map((pi,s)=>[pi,s]).filter(([pi,s])=>s!==RD.slot&&pi>=0&&d.party[pi]&&d.party[pi].mh>0&&!(RD.members[s]&&RD.members[s].gone)&&!RD.acts[s]); if(!need.length){ return; }
  if(RD.tTurn!==d.turns){ RD.tTurn=d.turns; RD.t0=Date.now(); }
  let ch=0; need.forEach(([pi,s])=>{ if(!RD.afk[s]&&Date.now()-RD.t0<60000) return; const p=d.party[pi]; let k=-1, best=-1; p.mvs.forEach((m,i)=>{ const pw=(MV[m]&&MV[m][2])||0; if(p.pp[i]>0&&pw>best){ best=pw; k=i; } }); if(k<0) k=Math.max(0,p.pp.findIndex(x=>x>0));
    RD.acts[s]={mv:p.mvs[k],z:false,auto:1}; if(!RD.afk[s]){ RD.afk[s]=1; d.log.push(`${RD.members[s].name} 暂时没有回应，先帮他自动出招。`); } ch=1; });
  if(ch){ rdSelSend(); dRender(); rdTry(); } }
function rdPanel(){ const d=RD.d; if(!rdOn(d)) return; const el=document.querySelector('#battle .rdteam'); if(!el) return; const t=document.createElement('div'); t.innerHTML=rdTeamHtml(d); el.replaceWith(t.firstElementChild); }
function rdSelSend(){ const d=RD.d; if(!rdOn(d)) return; rdSend('sel',{turn:d.turns,done:Object.keys(RD.acts).map(Number),afk:{...(RD.afk||{})}}); }
/* ---------- 包住双打引擎：组队时 ---------- */
{ const _dT=dTurn, _dG=dGimmick, _dc=dCur, _dmf=dMyFill, _dw=dWin, _dr=dRender;
  RD_FN.dt=()=>_dT(); RD_FN.dg=m=>_dG(m);
  dCur=function(){ const d=D; if(!rdOn(d)) return _dc.apply(this,arguments); const s=RD.force!=null?RD.force:RD.slot; if(RD.force==null&&(d.__rdWait||d.over)) return undefined; const pi=d.my[s];
    if(pi==null||pi<0||!d.party[pi]||d.party[pi].mh<=0) return undefined; if(RD.force==null&&d.sel.some(x=>x.slot===s)) return undefined; return [pi,s]; };
  dTurn=function(){ const d=D; if(!rdOn(d)||RD.resolving) return _dT.apply(this,arguments); const x=d.sel.find(y=>y.slot===RD.slot); if(!x) return; const p=d.party[d.my[RD.slot]];
    const a={mv:x.mv,z:!!x.z,gim:p&&p.__rgim||null}; if(p){ p.__rgim=null; p.zOn=false; } d.sel=[]; d.__rdWait=1;
    if(RD.role==='host'){ RD.acts[RD.slot]=a; rdSelSend(); dRender(); return rdTry(); }
    rdSend('act',{slot:RD.slot,sel:a,turn:d.turns}); dRender(); };
  dGimmick=function(m){ const d=D; if(!rdOn(d)||RD.inGim) return _dG.apply(this,arguments); const c=dCur(); if(!c) return; const p=d.party[c[0]]; if(d.gu[p.real.uid]) return;
    if(m==='z') return _dG.apply(this,arguments); p.__rgim=p.__rgim===m?null:m; p.zOn=false; d.menu='fight'; dRender(); };
  /* 倒下了：自动换自己的下一只 */
  dMyFill=function(){ const d=D; if(!rdOn(d)) return _dmf.apply(this,arguments); (d.mneed||[]).forEach(sl=>{ if(d.my[sl]>=0) return; const ni=d.party.findIndex((p,i)=>p.own===sl&&p.mh>0&&!d.my.includes(i)); if(ni>=0){ d.my[sl]=ni; d.part.add(ni); d.log.push(`${pvlEscH(RD.members[sl]?RD.members[sl].name:'')} 派出了 ${SP[d.party[ni].me.id][0]}！`); wxEnter(d.party[ni].me.id,true,d.party[ni].me); } }); d.mneed=[]; d.shift=null; return dRender(); };
  dWin=function(){ const d=D; if(!rdOn(d)) return _dw.apply(this,arguments); d.over='win'; d.log.push(`Boss ${SP[d.foes[0].id][0]} 被打倒了！`); };
  dRender=function(){ const d=D; if(rdOn(d)){ try{ rdAcct(d); }catch(e){ console.warn(e); } if(RD.role==='host'&&RD.started){ try{ rdSendPkt(d); }catch(e){ console.warn(e); } } if(d.over&&!d.busy&&!(d.beats&&d.beats.length)) rdEnd(d); }
    const r=_dr.apply(this,arguments); try{ if(rdOn(D)) rdDeco(); }catch(e){ console.warn(e); } if(rdOn(D)&&RD.role==='host') setTimeout(rdTry,60); return r; }; }
/* 画面：每个位置写上是谁的；背包、换人关掉；还在等别人时提示 */
function rdDeco(){ const d=D, bt=document.querySelector('#battle'); if(!bt) return;   ['menu:bag','menu:party'].forEach(k=>{ const x=bt.querySelector(`[data-d="${k}"]`); if(x){ x.disabled=true; x.title='组队挑战不能用背包、不能手动换人'; } });
  bt.querySelectorAll('[data-d^="mega:"],[data-d="dyn"],[data-d="tera"]').forEach(x=>{ const c=dCur(), p=c&&d.party[c[0]]; x.classList.toggle('on',!!p&&p.__rgim===x.dataset.d); });
  const gm=bt.querySelector('.gpanel'); let w=bt.querySelector('.pvlw'); const mine=d.my[RD.slot], out=mine==null||mine<0||!d.party[mine]||d.party[mine].mh<=0;
  const left=d.my.map((pi,s)=>s).filter(s=>d.my[s]>=0&&d.party[d.my[s]]&&d.party[d.my[s]].mh>0&&!(RD.members[s]&&RD.members[s].gone)&&!(RD.role==='host'&&RD.acts[s])&&s!==RD.slot);
  const txt=d.over?'':d.busy||(d.beats&&d.beats.length)?'':out?'你的宝可梦都倒下了，看队友继续打……':d.__rdWait?(RD.role==='host'&&left.length?`已选好，等 ${left.map(s=>RD.members[s].name).join('、')}……`:'已选好，等队友……'):'';
  if(txt&&gm){ if(!w){ w=document.createElement('div'); w.className='pvlw'; gm.appendChild(w); } w.textContent=txt; } else if(w) w.remove();
  if(d.over&&!d.busy&&!(d.beats&&d.beats.length)){ const ar=bt.querySelector('.garena'); if(ar&&!ar.querySelector('.rdres')) ar.insertAdjacentHTML('beforeend',rdResHtml(d)); }
  const g=bt.querySelector('#dlog .gsc'); if(g&&d.__lf&&d.__lf!=='all') g.classList.add('rdlf-'+d.__lf); }
document.addEventListener('click',e=>{ const x=e.target.closest&&e.target.closest('#battle [data-d="run"],#battle [data-d="close"]'); if(!x||!rdOn(D)) return; const d=D;
  if(x.dataset.d==='close'){ rdLeave(true); return; }
  e.stopPropagation(); e.preventDefault(); if(d.over) return; d.over='lose'; d.log.push('你离开了组队对战。'); rdSend('bye',{pid:RD.pid}); dRender(); },true);
document.addEventListener('click',e=>{ const h=e.target.closest('[data-rdhost]'); if(h){ rdOpen(+h.dataset.rdhost); return; } if(e.target.closest('[data-rdjoin]')) rdOpen(null); });
addEventListener('beforeunload',()=>{ try{ if(RD.on) rdSend('bye',{pid:RD.pid}); }catch(e){} });
/* ---------- 对战房（Kris 2026-12-04）：创建对战房 → 显示自己的人物，等对手进来（输入房间号，或房主邀请在线玩家）→ 准备阶段 → 双方都按「准备对战」，再由房主按「开始对战！」 ----------
   规则：单打 / 双打（房主选），6 只全部上场，等级统一 Lv50；传说宝可梦和数码宝贝不能上场；Mega / Z / 极巨化 / 太晶化每场只能用一种、用一次。
   准备阶段：双方的队伍互相看不到；自己的队伍在这里随意组：所有非传说的宝可梦（包括异色、地区的样子）、特性、所有能学的招式（TM 全开）、携带道具、战斗设定。
   不用牧场里的宝可梦（可以从「队伍」导入一份，传说 / 幻之宝可梦不能导入）；队伍按名字存在这个浏览器里，下次进房还在。没有奖励、没有段位分 */
const PVL_LV=50;
function pvlLobby(t){ PVL_LOBBY=t; const el=document.getElementById('pvlst'); if(el) el.textContent=t; }
let PVL_LOBBY='';
const pvlAv=(o,sz)=>o&&o.hero&&TCIMG[o.hero]?`<img src="data:image/png;base64,${TCIMG[o.hero]}" alt="" style="width:${sz}px;height:${sz}px;object-fit:contain;image-rendering:pixelated">`:npcAv({hero:o&&o.hero,n:(o&&o.name)||'玩家'});
const pvlEscH=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pvlName=()=>{ let v=''; try{ v=sessionStorage.getItem(KEY+'-pvlnm')||localStorage.getItem(KEY+'-pvlnm')||''; }catch(e){} return v||'玩家'; };   /* 名字先看这个分页自己的（同一个浏览器开两个分页测试时，两边可以不同名） */
/* 能上场的宝可梦：非传说、非幻（SP[10]≥2），不是数码宝贝；1～1025 加上地区的样子 */
const pvlOK=id=>!!(SP[id]&&SP[id][10]<2&&!isDgId(+id)&&(+id<=1025||REGFORM[id]));   /* 「…的样子」以前也放进来，会混进飘浮泡泡（太阳的样子）、弱丁鱼（鱼群的样子）这些战斗中才有的形态（Kris 2026-12-28） */
let PVL_SPL=null; const pvlSpList=()=>PVL_SPL||(PVL_SPL=Object.keys(SP).map(Number).filter(pvlOK).sort((a,b)=>a-b));
const PVL_LRN=new Map();
function pvlLearn(id){ if(PVL_LRN.has(id)) return PVL_LRN.get(id); const s=new Set(); try{ lsOf(id).forEach(x=>s.add(x[1])); }catch(e){} Object.values(TMS).forEach(mv=>{ try{ if(MV[mv]&&tmOK({id},mv)) s.add(mv); }catch(e){} }); (SIGBY[id]||[]).forEach(m=>s.add(m)); initMoves(id,PVL_LV).forEach(m=>s.add(m));
  const L=[...s].map(Number).filter(m=>MV[m]&&!isDgMv(m)).sort((a,b)=>MV[a][1].localeCompare(MV[b][1],'zh')||MV[a][0].localeCompare(MV[b][0],'zh')); PVL_LRN.set(id,L); return L; }
const pvlSpec=(id,o)=>({id,g:gRoll(id),shiny:false,ab:0,mv:initMoves(id,PVL_LV).slice(0,4),gim:'',...(o||{})});
const pvlMegaF=id=>(MEGA[id]||[]).filter(f=>!PRIMALF.has(f));
const pvlZcs=id=>Object.keys(ZC).filter(k=>ITEMS[k]&&(!ZC[k].sp||ZC[k].sp.includes(id)));
function pvlFix(t){ if(!t||!pvlOK(t.id)) return null; const L=pvlLearn(t.id); const mv=[...new Set((t.mv||[]).map(Number).filter(m=>L.includes(m)))].slice(0,4); const ab=[0,1,2].includes(t.ab)?t.ab:0;
  let gim=['','mega','z','dyn','tera'].includes(t.gim)?t.gim:''; if(gim==='mega'&&!pvlMegaF(t.id).includes(t.mf)) gim=''; if(gim==='z'&&!pvlZcs(t.id).includes(t.zc)) gim=''; if(gim==='dyn'&&NODYN.has(t.id)) gim='';
  return {id:t.id,g:t.g||gRoll(t.id),shiny:!!t.shiny,ab,mv:mv.length?mv:initMoves(t.id,PVL_LV).slice(0,4),gim,mf:t.mf,zc:t.zc,tt:CHART[t.tt]?t.tt:SP[t.id][2],hd:pvlHolds().includes(t.hd)?t.hd:'',gm:GEMS[t.gm]?t.gm:(GEMS[t.hd]&&!t.gm?t.hd:'')}; }   /* 2026-12-17：携带宝石（属性宝石）跟携带道具分开，记在 gm；旧队伍把宝石放在携带道具的，自动搬过去 */
/* 携带道具（Kris 2026-12-05）：游戏里能带的都开放（火焰宝珠、剧毒宝珠、红线、生命宝珠、树果……）。属性宝石另外一格「携带宝石」（2026-12-17，跟牧场的宝可梦详情一样）；超级石 / Z 纯晶跟着战斗设定 */
const pvlHolds=()=>[...Object.keys(HOLDI),...Object.keys(HDBR)].filter(k=>ITEMS[k]&&!GEMS[k]);
function pvlDefTeam(){ const ids=[...new Set((S.team||[]).map(mon).filter(Boolean).map(m=>m.id).filter(pvlOK))], L=pvlSpList(); while(ids.length<6){ const id=L[Math.floor(Math.random()*L.length)]; if(!ids.includes(id)) ids.push(id); } return ids.slice(0,6).map(id=>pvlFix(pvlSpec(id))); }
function pvlLoadTeam(name){ let t=null; try{ t=JSON.parse(localStorage.getItem(KEY+'-pvlteam-'+name)||'null'); }catch(e){} t=Array.isArray(t)?t.map(pvlFix).filter(Boolean):[]; const d=pvlDefTeam(); while(t.length<6) t.push(d[t.length]); return t.slice(0,6); }
function pvlSaveTeam(){ try{ localStorage.setItem(KEY+'-pvlteam-'+PVL.name,JSON.stringify(PVL.spec)); }catch(e){} }
/* 上场用的宝可梦：Lv50、照准备阶段的设定；Mega 自动带对应的超级石，Z 招式带选的 Z 纯晶 */
function pvlBuild(t,i){ const m={uid:-(i+1),id:t.id,lv:PVL_LV,exp:0,g:t.g,shiny:!!t.shiny,ab:t.ab,mv:t.mv.slice(0,4)};
  if(t.gim==='mega'){ m.gimmick='mega'; const st=FORM_STONE[t.mf]; if(st) m.ms=st; } else if(t.gim==='z'){ m.gimmick='z'; m.ms=t.zc; } else if(t.gim==='dyn') m.gimmick='dyn'; else if(t.gim==='tera'){ m.gimmick='tera'; m.tera=t.tt; }
  if(t.hd) m.held=t.hd; if(t.gm) m.gem=t.gm;   /* 属性宝石：引擎用 gem 记（独立一格）；超级石 / Z 纯晶放 ms，跟普通携带道具一起带 */
  return m; }
const pvlTeamErr=()=>{ const t=PVL.spec||[]; if(t.length<6) return '队伍要 6 只'; const bad=t.findIndex(x=>!x||!x.mv.length); return bad>=0?`第 ${bad+1} 只还没有招式`:''; };

/* ---------- 房间画面（2026-12-18 改版：对战大厅 —— 顶部房间号 / 规则、双方训练家 VS、我的队伍卡片、宝可梦详情 + 配置、准备状态；房主按「开始对战」） ---------- */
const pvlCopy=(txt,ok)=>{ const done=()=>toast(ok||'已复制'); try{ if(navigator.clipboard&&window.isSecureContext) return navigator.clipboard.writeText(txt).then(done,()=>pvlCopyOld(txt,done)); }catch(e){} pvlCopyOld(txt,done); };
function pvlCopyOld(txt,done){ const a=document.createElement('textarea'); a.value=txt; a.setAttribute('readonly',''); a.style.cssText='position:fixed;left:-9999px;top:0'; document.body.appendChild(a); a.select(); let ok=false; try{ ok=document.execCommand('copy'); }catch(e){} a.remove(); ok?done():toast('复制不了，请手动选取复制'); }
const pvlLocked=()=>{ const r=PVL.rm; return !!(r&&(PVL.role==='host'?r.hr:r.gr)); };
const pvlDone=()=>(PVL.spec||[]).filter(x=>x&&x.mv&&x.mv.length).length;
function pvlSlot(o,me,ready,host,hidden){
  if(!o){ PVL.__opNm=null; return `<div class="pvls empty"><div class="pvlsil"></div><b class="pvlnm">等待对手加入<span class="pvldots"><i>.</i><i>.</i><i>.</i></span></b><div class="muted">分享房间号邀请好友</div>
    <div class="pvlcode2"><span>房间号</span><b>${PVL.room}</b></div><button class="btn" data-pvcp="1">复制房间号</button></div>`; }
  const nw=!me&&PVL.__opNm!==o.name; if(!me) PVL.__opNm=o.name;   /* 对手刚进来才放进场动画，之后重画不再放 */
  return `<div class="pvls ${me?'me':'op'} ${ready?'rdy':''}"><div class="pvlav ${nw?'new':''}">${pvlAv(o,104)}</div>
    <b class="pvlnm">${pvlEscH(o.name)}${me?' <span class="tag">我</span>':''}</b>
    <div class="pvlrole">${host?'房主':'挑战者'} · <span class="pvlst ${ready?'on':''}">${ready?'✓ 已准备':'准备中'}</span></div>
    <div class="pvlteam">${hidden?Array.from({length:6},()=>`<span class="pvlq">${iImg('ball',24)}</span>`).join(''):(PVL.spec||[]).map(t=>`<img src="${spf(t.id,t.shiny)}" alt="" title="${SP[t.id][0]}">`).join('')}</div>
    <small class="muted">${hidden?'6 只宝可梦（开打前看不到）':`${pvlDone()} / 6 只宝可梦`}</small></div>`; }
function pvlRoomOpen(){ $('#battle').innerHTML=`<div class="pvlroom"><div id="pvlrhead"></div><div id="pvled"></div><div id="pvlrfoot"></div></div>`; $('#modal').hidden=false; PVL.sel=PVL.sel||0; pvlRoomRender(); pvlEdRender(); }
/* 收起房间（Kris 2026-12-24）：开了房间可以先收起来回大厅、主页玩别的，画面角落留一个小条，随时点「回到房间」。
   收起时会自动取消自己的「准备」，所以收着的时候不会被开打；对手加入 / 准备 / 离开会跳提示。在别的对战里不能展开（要先打完） */
function pvlMin(){ if(!PVL.on||PVL.started||!PVL.rm||PVL.min) return; const r=PVL.rm, host=PVL.role==='host'; if(host?r.hr:r.gr){ pvlReady(false); toast('收起房间时取消了准备，回来再按「准备对战」'); }
  PVL.min=1; const g=$('#gpop'); if(g&&!g.hidden&&g.querySelector('.pvllist,.pvlrt,.pvlpick')) g.hidden=true; if(document.querySelector('#battle .pvlroom')){ $('#battle').innerHTML=''; $('#modal').hidden=true; } pvlDock(); render(); }
function pvlUnmin(){ if(!PVL.on||!PVL.min) return; if(B||D||!$('#modal').hidden) return toast('先结束现在这场对战，再回到房间'); PVL.min=0; pvlDock(); pvlRoomOpen(); }
function pvlDock(){ let el=document.getElementById('pvldock'); const on=PVL.on&&PVL.min&&!PVL.started&&PVL.rm;
  document.body.classList.toggle('pvldocked',!!on); if(!on){ if(el) el.remove(); return; }
  const r=PVL.rm, host=PVL.role==='host', op=host?r.g:r.h, opR=host?r.gr:r.hr, k=!op?'wait':opR?'go':'prep', st=!op?'等待对手加入':opR?`${pvlEscH(op.name)} 已准备`:`${pvlEscH(op.name)} 在房间里`;
  const was=PVL.dockK; PVL.dockK=k; if(was&&was!==k&&k!=='wait') toast(k==='go'?`${op.name} 已经准备好了，回到房间就能开打`:was==='wait'?`${op.name} 加入了你的房间`:'');
  if(!el){ el=document.createElement('div'); el.id='pvldock'; el.setAttribute('role','status'); document.body.appendChild(el); }
  el.className='pvldock '+k; el.innerHTML=`<span class="pvldi">⚔</span><span class="pvldt"><b>对战房 ${PVL.room}</b><small>${r.mode==='dbl'?'双打':'单打'} · ${st}</small></span><button class="btn" data-pvd="open">回到房间</button><button class="btn alt" data-pvd="bye" title="离开房间">离开</button>`;
  el.querySelector('[data-pvd="open"]').onclick=pvlUnmin; el.querySelector('[data-pvd="bye"]').onclick=()=>{ pvlClose(); render(); }; }
function pvlRoomRender(){ if(!PVL.on||PVL.started||!PVL.rm) return; if(PVL.min) return pvlDock(); if(!document.getElementById('pvlrhead')) return pvlRoomOpen(); const r=PVL.rm, host=PVL.role==='host', me=host?r.h:r.g, op=host?r.g:r.h, myR=host?r.hr:r.gr, opR=host?r.gr:r.hr, both=!!(r.g&&r.hr&&r.gr), mode=r.mode||'sgl';
  const peers=host&&!op?pvlPeers():[], st=!op?['wait','等待对手']:both?['go','双方准备完成']:['prep','准备中'];
  document.getElementById('pvlrhead').innerHTML=`<div class="pvlhd"><div class="pvlttl"><span class="pvlkick">对战大厅</span><div class="pvlcode"><span>房间</span><b>${PVL.room}</b><button class="btn alt" data-pvcp="1" title="复制房间号">复制</button></div><span class="pvlstate ${st[0]}">${st[1]}</span></div>
      <div class="pvlseg" role="group" aria-label="对战方式">${[['sgl','单打'],['dbl','双打']].map(([k,n])=>`<button class="${mode===k?'on':''}" data-pvm="${k}" ${!host||r.hr||r.gr?'disabled':''} ${!host?'title="房主决定单打还是双打"':''}>${n}</button>`).join('')}</div></div>
    <div class="pvlrules">${['6 只全上','Lv.50','可以携带道具','不能用背包',mode==='dbl'?'双打 · 每边 2 只同时上场':'单打 · 一对一'].map(x=>`<span>${x}</span>`).join('')}</div>
    <div class="pvlvs">${pvlSlot(me,1,myR,host,false)}<div class="pvlx"><b>VS</b></div>${pvlSlot(op,0,opR,!host,true)}</div>
    ${host&&!op?`<div class="pvlinv"><b>邀请在线玩家</b>${peers.length?peers.map(p=>`<span class="pvlpeer">${pvlEscH(p.name)}<button class="btn alt" data-pvinv="${p.id}" ${p.busy?'disabled':''}>${p.busy?'对战中':PVL.invited&&PVL.invited[p.id]?'已邀请':'邀请'}</button></span>`).join(''):'<span class="muted">现在没有其他在线玩家（本地测试：在另一个分页打开「对战」页）</span>'}</div>`:''}`;
  const err=pvlTeamErr(), canGo=host&&both&&!!(r.g&&r.g.team);
  const msg=!op?'对手加入后，双方组好队伍按「准备对战」，再由房主开始对战。':both?(host?'双方都准备好了，按「开始对战！」':'双方都准备好了，等房主开始对战……'):myR?'已准备，等对手准备……':err?`<span class="pvlerr">${err}</span>`:opR?'对手已经准备好了，组好队伍按「准备对战」。':'组好队伍后按「准备对战」。';
  document.getElementById('pvlrfoot').innerHTML=`<div class="pvlmsg">${msg}</div>
    <div class="pvlacts">${canGo?`<button class="btn pvlbig pvlgo" id="pvlgo">开始对战！</button>`:''}<button class="btn pvlbig ${myR?'alt pvlok':''}" id="pvlrdy" ${op&&(myR||!err)?'':'disabled'}>${myR?'✓ 已准备 · 取消准备':'准备对战'}</button><button class="btn alt" id="pvlmin" title="房间留着，先回大厅 / 主页">收起房间</button><button class="btn alt" id="pvlleave">离开房间</button></div>`;
  $('#modal').hidden=false; const ed=document.getElementById('pvled'); if(ed) ed.classList.toggle('lock',!!myR);
  document.getElementById('pvlrdy').onclick=()=>pvlReady(!myR); document.getElementById('pvlleave').onclick=()=>{ pvlClose(); render(); }; document.getElementById('pvlmin').onclick=pvlMin;
  const go=document.getElementById('pvlgo'); if(go) go.onclick=()=>{ const r2=PVL.rm; if(PVL.on&&!PVL.started&&PVL.role==='host'&&r2&&r2.g&&r2.hr&&r2.gr&&r2.g.team){ go.disabled=true; pvlHostStart(r2.g); } };
  document.querySelectorAll('#pvlrhead [data-pvcp]').forEach(b=>b.onclick=()=>pvlCopy(PVL.room,`已复制房间号 ${PVL.room}`));
  document.querySelectorAll('[data-pvm]').forEach(b=>b.onclick=()=>{ if(!host||r.hr||r.gr) return; r.mode=b.dataset.pvm; pvlRoomSync(); });
  document.querySelectorAll('[data-pvinv]').forEach(b=>b.onclick=()=>pvlInvite(b.dataset.pvinv)); }
/* 准备阶段：自己的队伍编辑（对手看不到） */
/* 选宝可梦（Kris 2026-12-04）：像图鉴一样直接看、直接点；可以按名字 / 编号搜索、按世代、属性筛选。传说、幻之宝可梦和数码宝贝不在里面 */
function pvlPickHtml(){ const P=PVL.pk, q=P.q.trim().toLowerCase(), L=pvlSpList().filter(id=>{ const s=SP[id]; if(P.g!=='0'&&String(s[9])!==P.g) return false; if(P.t!=='0'&&s[2]!==P.t&&s[8]!==P.t) return false; return !q||s[0].toLowerCase().includes(q)||String(id)===q.replace(/^#?0*/,''); }), sh=L.slice(0,P.n), cur=PVL.spec[PVL.sel].id;
  return `<div class="pvlpick"><div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><b>选第 ${PVL.sel+1} 只宝可梦</b><input id="pvlpq" placeholder="搜索名字 / 编号" value="${pvlEscH(P.q)}" autocomplete="off">
      <select id="pvlpg"><option value="0">全部世代</option>${[1,2,3,4,5,6,7,8,9].map(g=>`<option value="${g}" ${P.g===String(g)?'selected':''}>第 ${g} 世代</option>`).join('')}</select>
      <select id="pvlpt"><option value="0">全部属性</option>${Object.keys(CHART).map(t=>`<option ${P.t===t?'selected':''}>${t}</option>`).join('')}</select>
      <label class="pvlck"><input type="checkbox" id="pvlps" ${P.sh?'checked':''}>异色</label><button class="btn alt" id="pvlpx">取消</button></div>
    <div class="muted" style="margin:6px 0">共 ${L.length} 只可以选（传说宝可梦${NODIGI?'':'和数码宝贝'}不能上场）</div>
    <div class="pvlgrid">${sh.map(id=>`<button class="pvlpm ${id===cur?'on':''}" data-pvpk="${id}" title="#${id} ${SP[id][0]}"><img loading="lazy" src="${spf(id,P.sh)}" alt=""><small>${SP[id][0].replace(/（(.+)的样子）/,'·$1')}</small></button>`).join('')}</div>
    ${L.length>P.n?`<div class="row" style="justify-content:center;margin-top:8px"><button class="btn alt" id="pvlpm">显示更多（还有 ${L.length-P.n} 只）</button></div>`:''}</div>`; }
function pvlPickBind(el){ const P=PVL.pk, re=()=>{ const g=el.querySelector('.pvlgrid'), y=g?g.scrollTop:0; pvlEdRender(); const g2=document.querySelector('#pvled .pvlgrid'); if(g2) g2.scrollTop=y; };
  const q=el.querySelector('#pvlpq'); q.oninput=e=>{ if(e&&e.isComposing) return; P.q=q.value; P.n=60; pvlEdRender(); const q2=document.getElementById('pvlpq'); if(q2){ q2.focus(); q2.setSelectionRange(q2.value.length,q2.value.length); } };
  el.querySelector('#pvlpg').onchange=e=>{ P.g=e.target.value; P.n=60; pvlEdRender(); }; el.querySelector('#pvlpt').onchange=e=>{ P.t=e.target.value; P.n=60; pvlEdRender(); };
  el.querySelector('#pvlps').onchange=e=>{ P.sh=e.target.checked; re(); }; el.querySelector('#pvlpx').onclick=()=>{ PVL.pk.open=0; pvlEdRender(); };
  const m=el.querySelector('#pvlpm'); if(m) m.onclick=()=>{ P.n+=120; re(); };
  el.querySelectorAll('[data-pvpk]').forEach(b=>b.onclick=()=>{ const id=+b.dataset.pvpk, k=PVL.sel, t=PVL.spec[k]; PVL.pk.open=0; if(id!==t.id) PVL.spec[k]=pvlFix(pvlSpec(id,{shiny:P.sh})); else t.shiny=P.sh; pvlSaveTeam(); pvlEdRender(); pvlRoomRender(); }); }
/* ---------- 队伍工具（2026-12-18）：队伍方案（存好几套）、最近用过（按「准备对战」时自动记）、随机队伍。整队换掉的都可以「撤销」 ---------- */
const PVL_SETS=KEY+'-pvlsets', PVL_RECENT=KEY+'-pvlrecent';
const pvlLS=(k,v)=>{ try{ if(v===undefined){ const x=JSON.parse(localStorage.getItem(k)||'[]'); return Array.isArray(x)?x:[]; } localStorage.setItem(k,JSON.stringify(v)); }catch(e){ return []; } };
const pvlClean=T=>(T||[]).slice(0,6).map(t=>pvlFix(t)).filter(Boolean);
const pvlSig=T=>T.map(t=>[t.id,t.mv.join('.'),t.ab,t.hd||'',t.gm||'',t.gim||''].join(':')).join('|');
function pvlSetTeam(T,msg){ T=pvlClean(T); if(T.length!==6) return toast('这套队伍不完整（要 6 只真人对战能用的宝可梦）'); PVL.undo={spec:PVL.spec.map(x=>({...x,mv:x.mv.slice()})),msg}; PVL.spec=T; PVL.sel=0; PVL.pk&&(PVL.pk.open=0); pvlSaveTeam(); pvlEdRender(); pvlRoomRender(); }
function pvlRecent(){ const L=pvlLS(PVL_RECENT), T=PVL.spec.map(x=>({...x})), s=pvlSig(T); pvlLS(PVL_RECENT,[{t:Date.now(),spec:T},...L.filter(x=>pvlSig(pvlClean(x.spec))!==s)].slice(0,6)); }
function pvlRandSpec(id){ const s=SP[id], L=pvlLearn(id), ty=[s[2],s[8]].filter(Boolean), atk=L.filter(m=>MV[m][2]>=60&&(!MV[m][3]||MV[m][3]>=80)&&!(typeof TWOTURN!=='undefined'&&TWOTURN[m])), pick=a=>a.splice(Math.floor(Math.random()*a.length),1)[0];
  const mv=[], stab=atk.filter(m=>ty.includes(MV[m][1])).sort((a,b)=>MV[b][2]-MV[a][2]).slice(0,6), cov=atk.filter(m=>!ty.includes(MV[m][1])), sta=L.filter(m=>!MV[m][2]);
  while(mv.length<2&&stab.length){ const m=pick(stab); if(!mv.some(x=>MV[x][1]===MV[m][1])||!stab.length) mv.push(m); }
  while(mv.length<3&&cov.length){ const m=pick(cov); if(!mv.some(x=>MV[x][1]===MV[m][1])) mv.push(m); }
  if(sta.length&&Math.random()<.6) mv.push(pick(sta)); const rest=[...stab,...cov,...sta]; while(mv.length<4&&rest.length){ const m=pick(rest); if(!mv.includes(m)) mv.push(m); }
  const abN=abList(id).length+(abHid(id)?1:0), ab=Math.floor(Math.random()*abN), H=pvlHolds(), gs=['','tera','tera','dyn','z',...(pvlMegaF(id).length?['mega','mega','mega']:[])].filter(g=>!(g==='dyn'&&NODYN.has(id)));
  const t={id,g:gRoll(id),shiny:Math.random()<.05,ab:abHid(id)&&ab===abList(id).length?2:ab,mv:mv.length?mv:initMoves(id,PVL_LV).slice(0,4),hd:H[Math.floor(Math.random()*H.length)]||'',gm:'',gim:gs[Math.floor(Math.random()*gs.length)]};
  if(t.gim==='mega') t.mf=pvlMegaF(id)[Math.floor(Math.random()*pvlMegaF(id).length)]; if(t.gim==='z'){ const z=pvlZcs(id).filter(c=>ZC[c].sp||t.mv.some(m=>MV[m][1]===ZC[c].t&&MV[m][2]>0)); t.zc=z.length?z[Math.floor(Math.random()*z.length)]:pvlZcs(id)[0]; } if(t.gim==='tera') t.tt=Math.random()<.6?ty[0]:Object.keys(CHART)[Math.floor(Math.random()*Object.keys(CHART).length)];
  return pvlFix(t); }
function pvlRandTeam(){ const P=pvlSpList().filter(id=>id<=1025), ok=new Set(P), ids=new Set(), rnd=a=>a[Math.floor(Math.random()*a.length)];
  const fin=id=>{ let c=id; for(let g=0;g<5;g++){ const nx=(EVO[c]||[]).map(e=>+e.to).filter(t=>ok.has(t)&&t!==c); if(!nx.length) break; c=rnd(nx); } return c; };   /* 会进化的一律换成最终形态（分支进化随机挑一条） */
  const F=[...new Set(P.map(fin))]; while(ids.size<Math.min(6,F.length)) ids.add(rnd(F)); return [...ids].map(pvlRandSpec); }
/* 队伍方案 / 最近用过 / 随机队伍：都是弹窗（Kris 2026-12-19）。换上之后弹窗关掉，编辑器上方出现「撤销」 */
const pvlUndoHtml=()=>PVL.undo?`<div class="pvlundo">${pvlEscH(PVL.undo.msg)}<button class="btn alt" data-pvundo="1" ${pvlLocked()?'disabled':''}>撤销</button><button class="btn alt" data-pvundox="1" title="收起">✕</button></div>`:'';
const pvlTeamRow=T=>`<div class="pvlrt">${pvlClean(T).map(t=>`<span title="${pvlEscH(SP[t.id][0])}"><img src="${spf(t.id,t.shiny)}" alt=""><small>${SP[t.id][0].replace(/（.*）/,'')}</small></span>`).join('')}</div>`;
function pvlToolPop(k){ if(pvlLocked()) return; let title='', body='', acts=[];
  if(k==='sets'){ const L=pvlLS(PVL_SETS); title='队伍方案';
    body=`<div class="muted" style="margin-bottom:8px">存好几套队伍，一键换上（最多 12 套，存在这台设备上）</div>
    <div class="pvlsv"><input id="pvlsetn" maxlength="16" placeholder="方案名字，例如：雨天队" autocomplete="off"><button class="btn" data-pvsave="1" ${pvlDone()<6?'disabled title="6 只都要有招式才能存"':''}>保存现在的队伍</button></div>
    <div class="pvllist">${L.length?L.map((x,i)=>`<div class="pvlli"><div class="pvllih"><b>${pvlEscH(x.n||'未命名')}</b><span class="pvlli-b"><button class="btn" data-pvuse="s${i}">换上</button><button class="btn alt" data-pvdel="${i}">${PVL.delAsk===i?'确定删除？':'删除'}</button></span></div>${pvlTeamRow(x.spec)}</div>`).join(''):'<div class="muted pvlempty">还没有存过队伍方案</div>'}</div>`; }
  else if(k==='recent'){ const L=pvlLS(PVL_RECENT); title='最近用过的队伍';
    body=`<div class="muted" style="margin-bottom:8px">按「准备对战」时自动记下（最近 6 套）</div>
    <div class="pvllist">${L.length?L.map((x,i)=>`<div class="pvlli"><div class="pvllih"><b>${new Date(x.t).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</b><span class="pvlli-b"><button class="btn" data-pvuse="r${i}">换上</button></span></div>${pvlTeamRow(x.spec)}</div>`).join(''):'<div class="muted pvlempty">还没有记录，按过「准备对战」的队伍会出现在这里</div>'}</div>`; }
  else if(k==='rand'){ title='随机队伍'; PVL.randT=PVL.randT||pvlRandTeam();
    body=`<div class="muted" style="margin-bottom:8px">随机挑 6 只能上场的宝可梦（会进化的都是最终形态），配好招式、特性、携带道具和战斗设定。换上会替换现在的队伍（可以撤销）。</div>
    <div class="pvlli">${pvlTeamRow(PVL.randT)}</div>`;
    acts=[['换上这一队',()=>{ const T=PVL.randT; PVL.randT=null; $('#gpop').hidden=true; pvlSetTeam(T,'已换成随机队伍'); }],['再随机一次',()=>{ PVL.randT=pvlRandTeam(); pvlToolPop('rand'); },'alt']]; }
  showRes({title,body,actions:acts}); const el=$('#gpop'), q=s=>el.querySelectorAll(s);
  q('[data-pvsave]').forEach(b=>b.onclick=()=>{ const n=(el.querySelector('#pvlsetn').value||'').trim()||`队伍 ${new Date().toLocaleDateString('zh-CN')}`, L=pvlLS(PVL_SETS); if(L.length>=12) return toast('最多存 12 套，先删掉一套'); pvlLS(PVL_SETS,[{n,spec:PVL.spec.map(x=>({...x,mv:x.mv.slice()}))},...L]); toast(`已保存「${n}」`); PVL.delAsk=null; pvlToolPop('sets'); });
  q('[data-pvdel]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.pvdel; if(PVL.delAsk!==i){ PVL.delAsk=i; return pvlToolPop('sets'); } const L=pvlLS(PVL_SETS); const x=L.splice(i,1)[0]; pvlLS(PVL_SETS,L); PVL.delAsk=null; toast(`已删除「${x&&x.n||''}」`); pvlToolPop('sets'); });
  q('[data-pvuse]').forEach(b=>b.onclick=()=>{ if(pvlLocked()) return; const v=b.dataset.pvuse, L=pvlLS(v[0]==='s'?PVL_SETS:PVL_RECENT), x=L[+v.slice(1)]; if(!x) return; $('#gpop').hidden=true; pvlSetTeam(x.spec,v[0]==='s'?`已换上「${x.n||'未命名'}」`:'已换上最近用过的队伍'); }); }
function pvlToolBind(el){ const q=s=>el.querySelectorAll(s);
  q('[data-pvtool]').forEach(b=>b.onclick=()=>{ PVL.delAsk=null; if(b.dataset.pvtool==='rand') PVL.randT=pvlRandTeam(); pvlToolPop(b.dataset.pvtool); });
  q('[data-pvundo]').forEach(b=>b.onclick=()=>{ if(!PVL.undo||pvlLocked()) return; const u=PVL.undo; PVL.undo=null; PVL.spec=u.spec; PVL.sel=0; pvlSaveTeam(); pvlEdRender(); pvlRoomRender(); toast('已撤销'); });
  q('[data-pvundox]').forEach(b=>b.onclick=()=>{ PVL.undo=null; pvlEdRender(); }); }
/* 宝可梦详情左边：Lv50 的能力值（照 Lv50 满个体、无性格算，和真的上场一样） */
const PVL_STN=[['HP',4],['攻击',5],['防御',6],['特攻',8],['特防',9],['速度',7]];
function pvlStats(t,k){ const m=pvlBuild(t,k); return PVL_STN.map(([n,i])=>[n,i===4?maxhp(m):stat(m,i)]); }
function pvlEdRender(){ const el=document.getElementById('pvled'); if(!el||!PVL.spec) return; PVL.pk=PVL.pk||{q:'',g:'0',t:'0',n:60,sh:false,open:0}; const lk=pvlLocked(); if(lk){ PVL.pk.open=0; const g=$('#gpop'); if(g&&!g.hidden&&g.querySelector('.pvllist,.pvlrt')) g.hidden=true; }
  if(PVL.pk.open){ el.classList.remove('lock'); el.innerHTML=`<div class="pvledh"><b>我的队伍</b><span class="muted">Lv50 · 对手看不到</span></div>`+pvlPickHtml(); return pvlPickBind(el); }
  const T=PVL.spec, k=Math.max(0,Math.min(5,PVL.sel||0)), t=T[k], s=SP[t.id], L=pvlLearn(t.id), abs=abList(t.id), hid=abHid(t.id), n=pvlDone();
  const abOpt=[...abs.map((a,i)=>[i,a]),...(hid?[[2,hid]]:[])], mvOpt=sel=>`<option value="">—</option>`+L.map(m=>`<option value="${m}" ${+sel===m?'selected':''}>${MV[m][0]}（${catName(m)}${MV[m][2]>0?' · 威力 '+MV[m][2]:''}）</option>`).join('');
  const GK={mega:'megaring',z:'zring',dyn:'dynaband',tera:'teraorb'}, gims=[['','不使用'],...(pvlMegaF(t.id).length?[['mega','Mega 进化']]:[]),['z','Z 招式'],...(NODYN.has(t.id)?[]:[['dyn','极巨化']]),['tera','太晶化']];
  const gem=`<select data-pve="gem"><option value="">不携带</option>${Object.keys(GEMS).filter(k=>ITEMS[k]).map(k=>`<option value="${k}" ${t.gm===k?'selected':''}>${ITEMS[k][0]}</option>`).join('')}</select>`;
  /* 形态那一格只在要选的时候出现：Mega 选样子（自动带对应的超级石）、Z 招式选 Z 纯晶、太晶化选太晶属性 */
  const sub=t.gim==='mega'?['形态',`<select data-pve="mf">${pvlMegaF(t.id).map(f=>`<option value="${f}" ${t.mf===f?'selected':''}>${SP[f][0]}</option>`).join('')}</select>`,ITEMS[FORM_STONE[t.mf]]?'带着 '+pvlEscH(ITEMS[FORM_STONE[t.mf]][0]):'']
    :t.gim==='z'?['Z 纯晶',`<select data-pve="zc">${pvlZcs(t.id).map(c=>`<option value="${c}" ${t.zc===c?'selected':''}>${ITEMS[c][0]}</option>`).join('')}</select>`,ITEMS[t.zc]?pvlEscH(ITEMS[t.zc][1]||''):'']
    :t.gim==='tera'?['太晶属性',`<select data-pve="tt">${Object.keys(CHART).map(x=>`<option ${t.tt===x?'selected':''}>${x}</option>`).join('')}</select>`,'']:null;
  const tys=id=>[SP[id][2],SP[id][8]].filter(Boolean), chip=x=>`<i class="pvlty" style="background:${TYC[x]||'#aaa'}">${x}</i>`;
  const mvCard=j=>{ const m=t.mv[j]; if(!m||!MV[m]) return `<div class="pvlmc empty" data-pvmc="${j}"><select data-pve="mv${j}">${mvOpt(0)}</select><div class="pvlmcb"><b>＋ 选择招式</b><small>招式 ${j+1}</small></div></div>`;
    const ty=MV[m][1]; return `<div class="pvlmc" data-pvmc="${j}" style="--tc:${TYC[ty]||'#999'}" title="${pvlEscH(MVDESC[m]||'')}"><select data-pve="mv${j}">${mvOpt(m)}</select><div class="pvlmcb"><span class="pvlmcn">${gcCirc(ty,24)}<b>${MV[m][0]}</b></span><small>${catName(m)}${MV[m][2]>0?' · 威力 '+MV[m][2]:''} · 命中 ${MV[m][3]||'—'} · PP ${MV[m][4]||'—'}</small></div></div>`; };
  const st=pvlStats(t,k), tip=(x,i)=>{ const m=pvlBuild(x,i); return `Lv.50 · ${tys(x.id).join(' / ')} · HP ${maxhp(m)}`; };
  el.innerHTML=`<div class="pvlsec"><div class="pvledh"><b class="pvlh">我的队伍</b><span class="pvlcount ${n===6?'ok':''}">${n} / 6 已选择</span><span class="muted">第 1 只先上场 · 拖动卡片调顺序 · 对手看不到</span></div>
    <div class="pvltools"><button class="btn alt" data-pvimp="1" ${lk?'disabled':''}>从「队伍」导入</button>${[['sets','队伍方案'],['recent','最近用过'],['rand','随机队伍']].map(([x,nm])=>`<button class="btn alt" data-pvtool="${x}" ${lk?'disabled':''}>${nm}</button>`).join('')}</div>
    ${pvlUndoHtml()}
    <div class="pvltabs">${T.map((x,i)=>`<button class="pvltab ${i===k?'on':''}" data-pvs="${i}" aria-label="第 ${i+1} 只 ${SP[x.id][0]}"><span class="pvlno">${i+1}</span><img src="${spf(x.id,x.shiny)}" alt=""><small>${SP[x.id][0].replace(/（.*）/,'')}</small><span class="pvltys">${tys(x.id).map(y=>`<i style="background:${TYC[y]||'#aaa'}"></i>`).join('')}</span>${i===k?'<span class="pvlsel">已选择</span>':''}<span class="pvltip">${tip(x,i)}</span></button>`).join('')}</div>
    <div class="pvlmv"><button class="btn alt" data-pvmv="-1" ${lk||k===0?'disabled':''} title="选中的往前移">◀ 往前</button><button class="btn alt" data-pvmv="1" ${lk||k>=T.length-1?'disabled':''} title="选中的往后移">往后 ▶</button></div></div>
    <div class="pvlform"><div class="pvlside"><div class="pvlplate"><img src="${spf(t.id,t.shiny)}" alt="">${t.shiny?'<span class="pvlshy">✦ 异色</span>':''}</div>
        <div class="pvlname"><b>${pvlEscH(s[0])}</b>${t.g==='M'?'<span class="pvlg m">♂</span>':t.g==='F'?'<span class="pvlg f">♀</span>':''}</div><div class="muted">#${String(t.id).padStart(3,'0')} · Lv.50</div>
        <div class="tys">${tys(t.id).map(chip).join('')}</div>
        <div class="pvlstats">${st.map(([nm,v])=>`<div class="pvlstr"><span>${nm}</span><b>${v}</b><i><u style="width:${Math.min(100,Math.round(v/(nm==='HP'?300:250)*100))}%"></u></i></div>`).join('')}</div>
        <button class="btn pvlchg" data-pvopen="1">更换宝可梦</button><label class="pvlck"><input type="checkbox" data-pve="shiny" ${t.shiny?'checked':''}>异色</label></div>
      <div class="pvlcfg"><div class="pvlbox"><div class="pvlbh">特性</div><select data-pve="ab" class="pvlsel1">${abOpt.map(([i,a])=>`<option value="${i}" ${t.ab===i?'selected':''}>${abName(a)}${i===2?'（隐藏特性）':''}${abNoFx(a)?`（对战无效果·${abNoFx(a)}）`:''}</option>`).join('')}</select><small class="pvlabd">${(()=>{ const x=(abOpt.find(([i])=>i===t.ab)||abOpt[0]||[0,0])[1]; return pvlEscH(abDesc(x))+(abNoFx(x)?` <b class="pvlerr">对战无效果（${abNoFx(x)}）</b>`:''); })()}</small></div>
        <div class="pvlbox"><div class="pvlbh">招式配置 <span class="pvlcount ${t.mv.length===4?'ok':''}">${t.mv.length} / 4</span><span class="muted">点卡片换招式</span></div><div class="pvlmcs">${[0,1,2,3].map(mvCard).join('')}</div></div>
        <div class="pvlbox"><div class="pvlbh">战斗配置</div><div class="pvlbat">
          <label>携带道具<select data-pve="hd"><option value="">不携带</option>${pvlHolds().map(x=>`<option value="${x}" ${t.hd===x?'selected':''}>${ITEMS[x][0]}</option>`).join('')}</select><small class="pvlabd">${t.hd&&ITEMS[t.hd]?pvlEscH(ITEMS[t.hd][1]||''):''}</small></label>
          <label>携带宝石${gem}<small class="pvlabd">${t.gm&&ITEMS[t.gm]?pvlEscH(ITEMS[t.gm][1]||''):''}</small></label>
          <div class="pvlgimw"><span>战斗设定</span><div class="pvlgims">${gims.map(([g,nm])=>`<button class="pvlgc ${t.gim===g||(!t.gim&&!g)?'on':''}" data-pvgim="${g}">${g&&ITEMS[GK[g]]?iImg(GK[g],20):''}${nm}</button>`).join('')}</div></div>
          ${sub?`<label>${sub[0]}${sub[1]}<small class="pvlabd">${sub[2]}</small></label>`:''}</div></div></div></div>`;
  el.classList.toggle('lock',lk); el.querySelectorAll('.pvlform input,.pvlform select,.pvlform button,.pvltabs button,.pvlmv button').forEach(x=>x.disabled=lk||x.disabled&&x.matches('.pvlmv button'));
  pvlToolBind(el);
  el.querySelectorAll('[data-pvs]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.pvs; if(i===PVL.sel&&!pvlLocked()){ PVL.pk.open=1; PVL.pk.sh=!!T[i].shiny; PVL.pk.q=''; PVL.pk.n=60; } PVL.sel=i; pvlEdRender(); });   /* 再点一次已选的那一格：打开选宝可梦 */
  el.querySelectorAll('[data-pvopen]').forEach(b=>b.onclick=()=>{ if(pvlLocked()) return; PVL.pk.open=1; PVL.pk.sh=!!t.shiny; PVL.pk.q=''; PVL.pk.n=60; pvlEdRender(); });
  el.querySelectorAll('[data-pve]').forEach(x=>x.onchange=()=>pvlEdit(k,x.dataset.pve,x.type==='checkbox'?x.checked:x.value));
  el.querySelectorAll('[data-pvgim]').forEach(b=>b.onclick=()=>pvlEdit(k,'gim',b.dataset.pvgim));
  el.querySelectorAll('[data-pvmc]').forEach(c=>c.onclick=e=>{ if(pvlLocked()||e.target.closest('.opb')) return; const b=c.querySelector('.opb'); if(b) b.click(); });   /* 招式卡片：打开带图的招式弹窗（藏起来的下拉被换成的那个按钮） */
  el.querySelectorAll('[data-pvimp]').forEach(b=>b.onclick=pvlImpPick);
  /* 调顺序（Kris 2026-12-17）：拖动队伍那 6 格（电脑、手机都可以），或用「往前 / 往后」移动选中的那只；第 1 只就是先上场的 */
  el.querySelectorAll('[data-pvmv]').forEach(b=>b.onclick=()=>pvlMove(PVL.sel,PVL.sel+(+b.dataset.pvmv)));
  if(!lk) el.querySelectorAll('.pvltab').forEach(b=>{ b.addEventListener('dragstart',e=>e.preventDefault());   /* 不要让浏览器自己拖图片（会打断拖动） */
    b.addEventListener('pointerdown',e=>{ if(e.button>0) return; const i=+b.dataset.pvs, x0=e.clientX, y0=e.clientY; let dr=null, tg=-1;
    const mv=ev=>{ if(!dr){ if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<8) return; dr=b.querySelector('img').cloneNode(); dr.className='pvldrag'; document.body.appendChild(dr); b.classList.add('drg'); try{ b.setPointerCapture(e.pointerId); }catch(_){} }
      ev.preventDefault(); dr.style.left=ev.clientX+'px'; dr.style.top=ev.clientY+'px'; const u=document.elementFromPoint(ev.clientX,ev.clientY), t=u&&u.closest('.pvltab'); tg=t?+t.dataset.pvs:-1; el.querySelectorAll('.pvltab').forEach(x=>x.classList.toggle('dropat',+x.dataset.pvs===tg&&tg!==i)); };
    const up=()=>{ removeEventListener('pointermove',mv); removeEventListener('pointerup',up); removeEventListener('pointercancel',up); if(!dr) return; dr.remove(); b.__drag=1; setTimeout(()=>{ b.__drag=0; },50); if(tg>=0&&tg!==i) pvlMove(i,tg); else pvlEdRender(); };
    addEventListener('pointermove',mv,{passive:false}); addEventListener('pointerup',up); addEventListener('pointercancel',up); });
    const oc=b.onclick; b.onclick=ev=>{ if(b.__drag) return; oc&&oc.call(b,ev); }; }); }
function pvlMove(i,j){ const T=PVL.spec, r=PVL.rm; if(!T||i<0||j<0||i>=T.length||j>=T.length||i===j) return; if(r&&(PVL.role==='host'?r.hr:r.gr)) return; const [x]=T.splice(i,1); T.splice(j,0,x); PVL.sel=j; pvlSaveTeam(); pvlEdRender(); pvlRoomRender(); }
/* 从「队伍」导入（Kris 2026-12-11）：把牧场队伍里的宝可梦（招式、特性、携带道具、携带宝石、变身设定、异色、性别）照搬到真人对战的队伍，等级照旧 Lv50。
   队伍里有传说 / 幻之宝可梦（或其他真人对战不能用的）就整个不导入，告诉玩家是哪几只；队伍不满 6 只的，后面几格保留原本的 */
/* 导入哪一队可以自己选（Kris 2026-12-18）：先弹出全部队伍（队伍 1、队伍 2……），每队显示宝可梦和能不能导入，点一队就导入那一队 */
function pvlImpPick(){ const r=PVL.rm; if(r&&(PVL.role==='host'?r.hr:r.gr)) return; fixTeam();
  const L=S.teams.map((t,k)=>{ const ms=(k===S.ti?S.team:t.u).map(mon).filter(Boolean), bad=ms.filter(m=>!pvlOK(m.id)); return {k,n:t.n,ms,bad}; });
  showRes({title:'从「队伍」导入',body:`<div class="muted" style="margin-bottom:8px">选一队导入真人对战（招式、特性、携带道具、变身设定都照搬，等级统一 Lv50）。有传说宝可梦的队伍不能导入。</div>
    <div class="pvimpl">${L.map(o=>`<button type="button" class="pvimp${o.ms.length&&!o.bad.length?'':' no'}" data-pvik="${o.k}" ${o.ms.length&&!o.bad.length?'':'disabled'}><div class="pvimph"><b>${o.n}</b>${o.k===S.ti?'<span class="tag">现在使用</span>':''}<small class="muted">${o.ms.length} 只</small></div>
      <div class="pvimpm">${o.ms.map(m=>`<span class="${pvlOK(m.id)?'':'bad'}" title="${SP[m.id][0]} Lv${m.lv}${pvlOK(m.id)?'':'（不能导入）'}"><img src="${spfM(m,m.shiny)}" alt=""><small>${SP[m.id][0]}</small></span>`).join('')||'<small class="muted">空的</small>'}</div>
      ${o.bad.length?`<small class="pvimpw">不能导入：${o.bad.map(m=>SP[m.id][0]).join('、')}</small>`:''}</button>`).join('')}</div>`,actions:[['取消',()=>{ $('#gpop').hidden=true; },'alt']]});
  $('#gpop').querySelectorAll('[data-pvik]').forEach(b=>b.onclick=()=>{ const o=L[+b.dataset.pvik]; $('#gpop').hidden=true; pvlImport(o.ms,o.n); }); }
function pvlImport(ms0,tn){ const r=PVL.rm; if(r&&(PVL.role==='host'?r.hr:r.gr)) return; const ms=(ms0||(S.team||[]).map(mon)).filter(Boolean);
  if(!ms.length) return toast('这一队还没有宝可梦');
  const bad=ms.filter(m=>!pvlOK(m.id)); if(bad.length){ const lg=bad.filter(m=>SP[m.id]&&SP[m.id][10]>=2); return toast(`不能导入：队伍里有${lg.length?'传说宝可梦':'真人对战不能用的宝可梦'}（${bad.map(m=>SP[m.id][0]).join('、')}）`); }
  const T=ms.slice(0,6).map(m=>{ const g=gimSel(m), t={id:m.id,g:m.g,shiny:!!m.shiny,ab:m.ab||0,mv:(m.mv||[]).slice(0,4),hd:m.held||'',gm:m.gem||''};
    if(g==='mega'){ t.gim='mega'; t.mf=pvlMegaF(m.id).find(f=>FORM_STONE[f]===m.ms)||pvlMegaF(m.id)[0]; } else if(g==='z'){ t.gim='z'; t.zc=m.ms; } else if(g==='tera'){ t.gim='tera'; t.tt=m.tera||SP[m.id][2]; } else if(g==='dyn') t.gim='dyn';
    return pvlFix(t); });
  T.forEach((t,i)=>{ if(t) PVL.spec[i]=t; }); PVL.sel=0; PVL.pk&&(PVL.pk.open=0); pvlSaveTeam(); pvlEdRender(); pvlRoomRender(); toast(`已从「${tn||'队伍'}」导入 ${T.filter(Boolean).length} 只宝可梦`); }
function pvlEdit(k,f,v){ const r=PVL.rm; if(r&&(PVL.role==='host'?r.hr:r.gr)) return; const T=PVL.spec, t=T[k];
  if(f==='shiny') t.shiny=!!v; else if(f==='ab') t.ab=+v;
  else if(/^mv\d$/.test(f)){ const j=+f[2], m=+v||0, mv=t.mv.slice(); if(m&&mv.includes(m)&&mv[j]!==m){ toast('这个招式已经选了'); return pvlEdRender(); } mv[j]=m; t.mv=mv.filter(Boolean); }
  else if(f==='gim'){ t.gim=v; if(v==='mega') t.mf=pvlMegaF(t.id)[0]; if(v==='z'){ const own=pvlZcs(t.id).find(c=>ZC[c].sp)||pvlZcs(t.id).find(c=>t.mv.some(m=>MV[m][1]===ZC[c].t&&MV[m][2]>0)); t.zc=own||pvlZcs(t.id)[0]; } if(v==='tera') t.tt=t.tt||SP[t.id][2]; }
  else if(f==='mf') t.mf=+v; else if(f==='zc') t.zc=v; else if(f==='gem') t.gm=v; else if(f==='tt') t.tt=v; else if(f==='hd') t.hd=v;
  T[k]=pvlFix(T[k]); pvlSaveTeam(); pvlEdRender(); pvlRoomRender(); }
{ const st=document.createElement('style'); st.textContent=`.pvlrl{margin-top:14px;border-top:1px solid var(--line);padding-top:12px}.pvlrlh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
.pvlrooms{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.pvlrc{display:flex;gap:10px;align-items:center;padding:10px 12px;border:2px solid var(--line);border-radius:14px;background:linear-gradient(135deg,var(--card,#fff),color-mix(in srgb,var(--leaf,#2f8f3a) 7%,var(--card,#fff)));transition:transform .15s,box-shadow .15s;animation:pvlin .35s ease-out}
.pvlrc:not(.off):hover{transform:translateY(-2px);box-shadow:0 6px 16px -8px rgba(0,0,0,.35);border-color:var(--leaf,#2f8f3a)}.pvlrc.off{opacity:.7}
.pvlrav{width:60px;height:60px;display:grid;place-items:center;flex:none;border-radius:12px;background:color-mix(in srgb,var(--line) 50%,transparent)}
.pvlri{flex:1;min-width:0;display:grid;gap:3px}.pvlri b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pvlrs{font-size:12.5px;display:inline-flex;gap:6px;align-items:center;color:var(--ink2)}.pvlrs i{width:8px;height:8px;border-radius:50%;background:#aaa}
.pvlrs.wait i{background:var(--leaf,#2f8f3a);animation:pvlpulse 1s ease-in-out infinite alternate}.pvlrs.full i{background:#e0a020}.pvlrs.run i{background:var(--red,#c0392b)}
.pvlre{grid-column:1/-1;display:grid;justify-items:center;gap:4px;padding:18px;border:2px dashed var(--line);border-radius:14px;text-align:center}.pvlreb{opacity:.5;animation:pvlpulse 1.4s ease-in-out infinite alternate}.pvlpeer{display:inline-flex;gap:6px;align-items:center;border:1px solid var(--line);border-radius:999px;padding:3px 4px 3px 12px}.pvlpeer .btn{padding:3px 10px}
.pvlinvpop{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:9999;background:var(--card,#fff);border:2px solid var(--leaf,#2f8f3a);border-radius:14px;padding:12px 14px;box-shadow:0 8px 30px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center;flex-wrap:wrap;max-width:calc(100vw - 32px)}
@keyframes pvlin{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}@keyframes pvlpulse{from{opacity:.3}to{opacity:.65}}@keyframes pvldot{0%,100%{opacity:.2}50%{opacity:1}}
.pvlroom{padding:18px;display:grid;gap:16px;width:100%;max-width:880px;margin:0 auto;box-sizing:border-box;font-size:14px}
.pvlhd{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.pvlttl{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.pvlkick{font-size:20px;font-weight:800;color:var(--leaf-d,#24692c)}
.pvlcode{display:inline-flex;align-items:center;gap:6px;padding:4px 6px 4px 12px;border-radius:999px;background:color-mix(in srgb,var(--leaf,#2f8f3a) 10%,var(--card,#fff));border:1px solid color-mix(in srgb,var(--leaf,#2f8f3a) 35%,transparent)}
.pvlcode span{font-size:13px;color:var(--muted,#666)}.pvlcode b{font:20px var(--pix,monospace);letter-spacing:2px}.pvlcode .btn{padding:3px 10px;font-size:13px}
.pvlstate{font-size:13px;padding:3px 10px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;background:var(--line)}.pvlstate::before{content:'';width:8px;height:8px;border-radius:50%;background:#aaa}
.pvlstate.wait::before{background:#e0a020;animation:pvlpulse 1s ease-in-out infinite alternate}.pvlstate.prep::before{background:#3a8ae0}.pvlstate.go{background:color-mix(in srgb,var(--leaf,#2f8f3a) 18%,transparent);color:var(--leaf-d,#24692c);font-weight:700}.pvlstate.go::before{background:var(--leaf,#2f8f3a)}
.pvlseg{display:inline-flex;border:2px solid var(--leaf,#2f8f3a);border-radius:12px;overflow:hidden}.pvlseg button{font:inherit;font-size:15px;font-weight:700;padding:7px 20px;border:0;background:var(--card,#fff);color:var(--leaf-d,#24692c);cursor:pointer}
.pvlseg button.on{background:var(--leaf,#2f8f3a);color:#fff}.pvlseg button:disabled{cursor:default}.pvlseg button:disabled:not(.on){opacity:.55}
.pvlrules{display:flex;flex-wrap:wrap;gap:6px}.pvlrules span{font-size:13px;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,var(--line) 70%,transparent)}
.pvlvs{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:14px;align-items:stretch}
.pvlx{align-self:center;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff7a5a,var(--red,#c0392b));box-shadow:0 0 0 4px var(--card,#fff),0 0 0 6px color-mix(in srgb,var(--red,#c0392b) 40%,transparent),0 6px 16px -6px rgba(0,0,0,.4)}
.pvlx b{font:22px var(--pix,monospace);color:#fff;text-shadow:2px 2px 0 rgba(0,0,0,.3)}
.pvls{border:2px solid var(--line);border-radius:16px;padding:14px 10px;display:grid;justify-items:center;align-content:start;gap:6px;text-align:center;background:var(--card,#fff);transition:border-color .2s,box-shadow .2s}
.pvls.me{background:linear-gradient(180deg,color-mix(in srgb,#3a8ae0 8%,var(--card,#fff)),var(--card,#fff))}.pvls.op{background:linear-gradient(180deg,color-mix(in srgb,var(--red,#c0392b) 8%,var(--card,#fff)),var(--card,#fff))}
.pvls.rdy{border-color:var(--leaf,#2f8f3a);box-shadow:0 0 0 3px color-mix(in srgb,var(--leaf,#2f8f3a) 25%,transparent)}
.pvls.empty{border-style:dashed;align-content:center;min-height:220px;background:color-mix(in srgb,var(--line) 18%,var(--card,#fff))}
.pvlnm{font-size:16px}.pvlrole{font-size:13px;color:var(--muted,#666)}
.pvlcode2{display:grid;justify-items:center;margin:4px 0}.pvlcode2 span{font-size:12.5px;color:var(--muted,#666)}.pvlcode2 b{font:26px var(--pix,monospace);letter-spacing:4px}
.pvlav{height:104px;display:grid;place-items:center}.pvlav.new{animation:pvlin .45s ease-out}
.pvlsil{width:66px;height:90px;border-radius:40px 40px 14px 14px;background:var(--line);opacity:.55;animation:pvlpulse 1.4s ease-in-out infinite alternate}
.pvlteam{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;min-height:30px}.pvlteam img{width:36px;height:36px;object-fit:contain;image-rendering:pixelated}.pvlq{opacity:.55;filter:grayscale(1)}
.pvlst{font-size:13px;padding:1px 9px;border-radius:999px;background:var(--line);color:var(--ink,inherit)}.pvlst.on{background:var(--leaf,#2f8f3a);color:#fff}
.pvlmsg{text-align:center;font-weight:600;font-size:14.5px;margin-bottom:10px}.pvlerr{color:var(--red,#c0392b)}
.pvlacts{display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap}
.pvldock{position:fixed;right:18px;bottom:18px;z-index:900;display:flex;align-items:center;gap:10px;padding:8px 10px 8px 12px;border-radius:14px;background:#fffdf6;border:1px solid var(--line);border-left:5px solid #9a9686;box-shadow:0 8px 24px #0002;max-width:calc(100vw - 24px)}
.pvldock.prep{border-left-color:#347447}.pvldock.go{border-left-color:#e8c66d;animation:pvldk 1.6s ease-in-out infinite}
@keyframes pvldk{50%{box-shadow:0 8px 24px #0002,0 0 0 4px #e8c66d55}}
.pvldi{width:34px;height:34px;border-radius:10px;background:#347447;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:17px;flex:0 0 auto}
.pvldt{display:flex;flex-direction:column;min-width:0;line-height:1.25}.pvldt b{font-size:14px}.pvldt small{font-size:12px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pvldock .btn{padding:6px 12px;font-size:13px;white-space:nowrap}
html.dark .pvldock{background:#23281f}body.pvldocked{padding-bottom:84px}
@media(max-width:560px){.pvldock{left:12px;right:12px;bottom:12px}.pvldt{flex:1}}
@media(prefers-reduced-motion:reduce){.pvldock.go{animation:none}}
.pvlbig{font-size:17px;font-weight:800;padding:12px 32px;border-radius:14px;min-width:200px}.pvlbig:not(.alt){background:var(--leaf-d,#24692c);border-color:var(--leaf-d,#24692c);color:#fff}.pvlbig.pvlok{border:2px solid var(--leaf,#2f8f3a);color:var(--leaf-d,#24692c)}
.pvlgo{background:linear-gradient(180deg,#ff8a4a,var(--red,#c0392b))!important;border-color:var(--red,#c0392b)!important;animation:pvlglow 1.1s ease-in-out infinite alternate}
#pvlrfoot{position:sticky;bottom:-18px;background:linear-gradient(180deg,transparent,var(--bg,#fffdf5) 22%);padding:14px 0 6px;z-index:2}
.pvlinv{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
#pvled{display:grid;gap:14px}#pvled.lock .pvlform,#pvled.lock .pvltabs{opacity:.65}
.pvlsec{display:grid;gap:10px}
.pvledh{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}.pvlh{font-size:17px}
.pvlcount{font-size:13px;font-weight:700;padding:1px 9px;border-radius:999px;background:#f3e3c0;color:#7a5200}.pvlcount.ok{background:color-mix(in srgb,var(--leaf,#2f8f3a) 16%,transparent);color:var(--leaf-d,#24692c)}
.pvltools{display:flex;flex-wrap:wrap;gap:6px}.pvltools .btn{padding:5px 12px;font-size:13.5px}
.pvlundo{display:flex;align-items:center;gap:8px;padding:6px 8px 6px 12px;border-radius:10px;background:#fff6d8;border:1px solid #ecd28a;font-size:13.5px}.pvlundo .btn{padding:3px 10px;font-size:13px}.pvlundo .btn:first-of-type{margin-left:auto}
.pvlsv{display:flex;gap:8px;flex-wrap:wrap}.pvlsv input{flex:1;min-width:160px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);font:inherit;font-size:15px}
.pvllist{display:grid;gap:8px;margin-top:10px;max-height:min(60vh,520px);overflow:auto}.pvlli{display:grid;gap:6px;padding:8px 10px;border-radius:12px;background:var(--card,#fff);border:1px solid var(--line)}.pvllih{display:flex;align-items:center;gap:8px}.pvllih>b{font-size:14.5px}.pvllih .pvlli-b{margin-left:auto}.pvlempty{padding:18px;text-align:center}
.pvlrt{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}.pvlrt span{display:grid;justify-items:center;gap:2px;min-width:0}.pvlrt img{width:56px;height:56px;object-fit:contain;image-rendering:pixelated}.pvlrt small{font-size:12px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@media(max-width:560px){.pvlrt img{width:40px;height:40px}.pvlrt small{font-size:10.5px}}
.pvlli-b{display:flex;gap:6px}.pvlli-b .btn{padding:4px 12px;font-size:13px}
.pvltabs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.pvltab{position:relative;border:2px solid var(--line);border-radius:14px;background:var(--card,#fff);padding:6px 2px 8px;display:grid;justify-items:center;gap:2px;cursor:pointer;font:inherit;color:inherit;transition:transform .12s,border-color .12s,box-shadow .12s;touch-action:pan-y}
.pvltab:not(:disabled):hover{transform:translateY(-2px);box-shadow:0 6px 14px -8px rgba(0,0,0,.4)}
.pvltab.on{border-color:var(--leaf,#2f8f3a);background:color-mix(in srgb,var(--leaf,#2f8f3a) 9%,var(--card,#fff));box-shadow:0 0 0 2px color-mix(in srgb,var(--leaf,#2f8f3a) 30%,transparent)}
.pvltab img{width:52px;height:52px;object-fit:contain;image-rendering:pixelated;-webkit-user-drag:none;user-select:none}.pvltab small{font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pvlno{position:absolute;left:6px;top:4px;font:12px var(--pix,monospace);color:var(--muted,#888)}.pvltys{display:flex;gap:3px}.pvltys i{width:16px;height:5px;border-radius:3px}
.pvlsel{position:absolute;left:50%;bottom:-11px;transform:translateX(-50%);font-size:11px;font-weight:700;padding:0 8px;border-radius:999px;background:var(--leaf,#2f8f3a);color:#fff;white-space:nowrap}
.pvltip{position:absolute;bottom:calc(100% + 6px);left:50%;transform:translateX(-50%);white-space:nowrap;font-size:12.5px;padding:4px 9px;border-radius:8px;background:#2a3a24;color:#fff;pointer-events:none;opacity:0;transition:opacity .12s;z-index:3}
@media(hover:hover){.pvltab:hover .pvltip{opacity:1}}
.pvltab.drg{opacity:.35}.pvltab.dropat{outline:3px dashed var(--leaf);outline-offset:2px}.pvldrag{position:fixed;z-index:9999;width:64px;height:64px;transform:translate(-50%,-60%);pointer-events:none;image-rendering:pixelated;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}
.pvlmv{display:flex;justify-content:flex-end;gap:6px;margin-top:4px}.pvlmv .btn{padding:3px 10px;font-size:12.5px}
.pvlform{display:grid;grid-template-columns:230px minmax(0,1fr);gap:14px;align-items:start}
.pvlside{display:grid;justify-items:center;gap:6px;padding:12px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line);text-align:center}
.pvlplate{position:relative;width:100%;height:150px;border-radius:12px;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 80%,color-mix(in srgb,var(--leaf,#2f8f3a) 14%,transparent) 0 35%,transparent 36%),linear-gradient(180deg,#eef6e4,#fbfdf6)}
.pvlplate img{width:136px;height:136px;object-fit:contain;image-rendering:pixelated}.pvlshy{position:absolute;right:8px;top:6px;font-size:12px;font-weight:700;color:#b8860b}
.pvlname{display:flex;align-items:center;gap:6px}.pvlname b{font-size:18px}.pvlg{font-weight:800}.pvlg.m{color:#3a7ae0}.pvlg.f{color:#e0508a}
.pvlside .tys{display:flex;gap:4px}.pvlty{font-style:normal;color:#fff;font-size:12.5px;padding:1px 9px;border-radius:999px;text-shadow:0 1px 0 rgba(0,0,0,.25)}
.pvlstats{width:100%;display:grid;gap:3px;margin-top:4px}.pvlstr{display:grid;grid-template-columns:34px 34px 1fr;align-items:center;gap:6px;font-size:12.5px}.pvlstr span{color:var(--muted,#666);text-align:left}.pvlstr b{text-align:right}
.pvlstr i{height:7px;border-radius:4px;background:color-mix(in srgb,var(--line) 70%,transparent);overflow:hidden}.pvlstr u{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#8ad850,var(--leaf,#2f8f3a))}
.pvlchg{width:100%;margin-top:4px;font-weight:700}.pvlside .pvlck{display:flex;gap:6px;align-items:center;font-size:14px}
.pvlcfg{display:grid;gap:12px}.pvlbox{display:grid;gap:8px;padding:12px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line)}
.pvlbh{display:flex;align-items:baseline;gap:8px;font-weight:800;font-size:15px}.pvlbh .muted{font-weight:400;font-size:12.5px}
.pvlsel1{padding:9px 10px;border-radius:10px;border:1px solid var(--line);font:inherit;font-size:15px;background:var(--card,#fff);color:var(--ink,inherit);width:100%}
.pvlmcs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.pvlmc{position:relative;border-radius:12px;border:2px solid color-mix(in srgb,var(--tc) 55%,var(--line));background:linear-gradient(135deg,color-mix(in srgb,var(--tc) 14%,var(--card,#fff)),var(--card,#fff));padding:8px 10px;cursor:pointer;min-height:64px;transition:transform .12s,box-shadow .12s}
.pvlmc:hover{transform:translateY(-1px);box-shadow:0 5px 12px -8px rgba(0,0,0,.45)}.pvlmc.empty{--tc:#999;border-style:dashed;display:grid;place-items:center}
.pvlmc select,.pvlmc .opb{display:none!important}.pvlmcb{display:grid;gap:3px;justify-items:start}.pvlmc.empty .pvlmcb{justify-items:center}.pvlmcn{display:flex;align-items:center;gap:6px}.pvlmcn b{font-size:15px}.pvlmcb small{font-size:12.5px;color:var(--muted,#666)}
#pvled.lock .pvlmc{cursor:default;pointer-events:none}
.pvlbat{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px}.pvlbat label{display:grid;gap:4px;align-content:start;font-size:13px;color:var(--muted,#666)}
.pvlbat select{padding:8px 10px;border-radius:10px;border:1px solid var(--line);font:inherit;font-size:15px;background:var(--card,#fff);color:var(--ink,inherit);min-width:0;width:100%}
.pvlgimw{grid-column:1/-1;display:grid;gap:4px;font-size:13px;color:var(--muted,#666)}.pvlgims{display:flex;flex-wrap:wrap;gap:6px}
.pvlgc{display:inline-flex;align-items:center;gap:4px;font:inherit;font-size:14px;padding:6px 12px;border-radius:999px;border:2px solid var(--line);background:var(--card,#fff);color:var(--ink,inherit);cursor:pointer}.pvlgc.on{border-color:var(--leaf,#2f8f3a);background:color-mix(in srgb,var(--leaf,#2f8f3a) 14%,var(--card,#fff));font-weight:700}
.pvlabd{font-size:12.5px;line-height:1.45;color:var(--muted,#666)}
.pvlpick input#pvlpq{padding:6px 8px;border-radius:8px;border:1px solid var(--line);font:inherit;font-size:16px;width:170px;max-width:100%}.pvlpick select{padding:6px 8px;border-radius:8px;border:1px solid var(--line);font:inherit;background:var(--card,#fff);color:inherit}
.pvlpick .pvlck{display:flex;align-items:center;gap:6px}
.pvlgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px;max-height:52vh;overflow:auto;padding:2px}
.pvlpm{border:2px solid var(--line);border-radius:10px;background:var(--card,#fff);padding:4px 2px;display:grid;justify-items:center;cursor:pointer;font:inherit;color:inherit}.pvlpm:hover,.pvlpm:focus-visible{border-color:var(--leaf,#2f8f3a)}.pvlpm.on{border-color:var(--leaf,#2f8f3a);background:color-mix(in srgb,var(--leaf,#2f8f3a) 12%,transparent)}
.pvlpm img{width:56px;height:56px;object-fit:contain;image-rendering:pixelated}.pvlpm small{font-size:12px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pvldots i{animation:pvldot 1.2s infinite;font-style:normal}.pvldots i:nth-child(2){animation-delay:.2s}.pvldots i:nth-child(3){animation-delay:.4s}
@keyframes pvlglow{from{box-shadow:0 0 0 0 rgba(255,120,60,.0)}to{box-shadow:0 0 0 6px rgba(255,120,60,.28)}}
@media(max-width:640px){.pvlroom{padding:12px;gap:12px}.pvlvs{gap:6px}.pvlx{width:42px;height:42px}.pvlx b{font-size:15px}.pvlav{height:72px}.pvlav img{width:72px!important;height:72px!important}.pvls{padding:8px 4px}.pvls.empty{min-height:170px}.pvlteam img{width:26px;height:26px}.pvlcode2 b{font-size:20px}
  .pvltabs{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:14px}.pvlform{grid-template-columns:minmax(0,1fr)}.pvlside{grid-template-columns:120px 1fr;justify-items:start;text-align:left;align-items:center}.pvlplate{grid-row:span 4;height:120px}.pvlplate img{width:104px;height:104px}.pvlstats,.pvlchg{grid-column:1/-1}.pvlside .pvlck{grid-column:1/-1}
  .pvlbat{grid-template-columns:minmax(0,1fr)}.pvlbig{min-width:0;flex:1;padding:12px 16px}.pvlseg button{padding:6px 14px}}
@media (prefers-reduced-motion:reduce){.pvlav,.pvlsil,.pvldots i,.pvlgo,.pvlstate::before{animation:none}}`; document.head.appendChild(st); }
function pvlReady(v){ const r=PVL.rm; if(!r||PVL.started) return; if(v){ const e=pvlTeamErr(); if(e) return toast(e); PVL.team=PVL.spec.map(pvlBuild); PVL.undo=null; pvlRecent(); }
  if(PVL.role==='host'){ if(!r.g) return; r.hr=!!v; pvlRoomSync(); } else { r.gr=!!v; PVL.net.send('ready',{v:!!v,team:v?PVL.team:null}); pvlRoomRender(); } pvlEdRender(); }
function pvlRoomSync(){ const r=PVL.rm; PVL.net.send('room',{h:{name:r.h.name,hero:r.h.hero},hr:r.hr,gr:r.gr,mode:r.mode||'sgl',g:r.g?{name:r.g.name}:null}); pvlRoomRender(); pvlEdRender(); }   /* 双方都准备好后由房主按「开始对战！」（2026-12-18） */
function pvlClose(){ if(!PVL.on) return; const inRoom=!PVL.started; try{ PVL.net.send('bye',{}); }catch(e){} try{ PVL.net.close(); }catch(e){} if(PVL.tm) clearTimeout(PVL.tm);
  for(const k of Object.keys(PVL)) delete PVL[k]; PVL.on=false; pvlDock(); pvlLobby(''); if(inRoom&&!B&&!D&&document.querySelector('#battle .pvlroom')){ $('#modal').hidden=true; $('#battle').innerHTML=''; } }
function pvlHost(name){ if(PVL.on) return; const room=String(1000+Math.floor(Math.random()*9000)), net=pvlNet(room);
  Object.assign(PVL,{on:true,role:'host',room,net,name,inq:[],invited:{},spec:pvlLoadTeam(name),sel:0}); PVL.rm={h:{name,hero:S.hero||''},g:null,hr:false,gr:false,mode:'sgl'};
  net.on((t,d)=>{ const r=PVL.rm;
    if(t==='join'){ if(PVL.started||r.g) return net.send('reject',{msg:'房间里已经有对手了'}); if(!d||d.ver!==PVL_VER) return net.send('reject',{msg:'两边的游戏版本不一样，先更新到最新版'});
      r.g={name:d.name,hero:d.hero,team:null}; r.hr=r.gr=false; return pvlRoomSync(); }
    if(!PVL.started){ if(t==='ready'&&r.g){ r.gr=!!(d&&d.v); r.g.team=r.gr&&d.team&&d.team.length===6&&d.team.every(m=>pvlOK(m.id)&&m.lv===PVL_LV)?d.team:null; if(r.gr&&!r.g.team) r.gr=false; return pvlRoomSync(); }
      if((t==='leave'||t==='bye')&&r.g){ r.g=null; r.hr=r.gr=false; toast('对手离开了房间'); return pvlRoomSync(); } return; }
    if(t==='act') return (PVL.mode==='dbl'?pvlHostMsgD:pvlHostMsg)(t,d); PVL.inq.push([t,d]); });
  pvlLobby(`已创建对战房，房间号 ${room}`); pvlRoomOpen(); }
function pvlJoin(name,room){ if(PVL.on) return; room=String(room||'').trim(); if(!/^\d{4}$/.test(room)) return toast('房间号是 4 位数字');
  const net=pvlNet(room); Object.assign(PVL,{on:true,role:'guest',room,net,name,inq:[],mySeq:0,spec:pvlLoadTeam(name),sel:0});
  net.on((t,d)=>{ if(t==='start'){ if(PVL.tm) clearTimeout(PVL.tm); PVL.mode=d.mode==='dbl'?'dbl':'sgl'; return PVL.mode==='dbl'?pvlGuestStartD(d):pvlGuestStart(d); } if(t==='reject'){ toast(d&&d.msg||'加入失败'); pvlClose(); return render(); }
    if(t==='room'&&!PVL.started){ if(PVL.tm){ clearTimeout(PVL.tm); PVL.tm=0; } const first=!PVL.rm, gr=PVL.rm?PVL.rm.gr&&!!d.gr:false; PVL.rm={h:d.h,g:{name,hero:S.hero||''},hr:!!d.hr,gr,mode:d.mode||'sgl'}; PVL.seen=Date.now(); pvlLobby(`已进入对战房 ${room}`); return first?pvlRoomOpen():(pvlRoomRender(),pvlEdRender()); }
    if(t==='pkt'){ if(PVL.started) PVL.inq.push(d); return; }
    if(t==='bye'){ if(!PVL.started){ toast('房主解散了房间'); pvlClose(); return render(); } pvlGuestBye(); } });
  net.send('join',{name,hero:S.hero||'',ver:PVL_VER}); pvlLobby(`正在进入对战房 ${room}……`);
  PVL.tm=setTimeout(()=>{ if(PVL.on&&!PVL.started&&!PVL.rm){ toast(`找不到对战房 ${room}`); pvlClose(); render(); } },5000); }
/* 在房间里时对战框被别的东西关掉了：当作离开房间（按「收起房间」收起来的不算，2026-12-24） */
setInterval(()=>{ try{ if(PVL.on&&!PVL.started&&PVL.rm&&!PVL.min&&$('#modal').hidden){ pvlClose(); if(tab==='arena') render(); } }catch(e){} },500);

/* ---------- 在线玩家、邀请（本地测试：同一个浏览器里开着的其他分页；第二阶段换成服务器上的在线名单） ---------- */
const PVLP={id:Math.random().toString(36).slice(2),peers:new Map(),ch:null};
try{ PVLP.ch=new BroadcastChannel('pf-live-lobby'); PVLP.ch.onmessage=e=>pvlPeerMsg(e.data); }catch(e){}
const pvlPeers=()=>{ const now=Date.now(); return [...PVLP.peers.values()].filter(p=>now-p.t<7000); };
function pvlPeerSend(m){ try{ if(PVLP.ch) PVLP.ch.postMessage({...m,from:PVLP.id}); }catch(e){} }
setInterval(()=>{ try{ if(!DEVALL()) return; pvlPeerSend({t:'here',name:PVL.on?PVL.name:pvlName(),hero:S.hero||'',busy:!!PVL.on,room:PVL.on&&PVL.role==='host'&&PVL.rm?{no:PVL.room,mode:PVL.rm.mode||'sgl',full:!!PVL.rm.g,run:!!PVL.started,gn:PVL.rm.g?PVL.rm.g.name:''}:null}); pvlRoomsDraw(); if(PVL.on&&!PVL.started&&PVL.role==='host'&&PVL.rm&&!PVL.rm.g) pvlRoomRender(); }catch(e){} },2000);
function pvlPeerMsg(m){ if(!m||m.from===PVLP.id||!DEVALL()) return;
  if(m.t==='here'){ const nw=!PVLP.peers.has(m.from)||JSON.stringify((PVLP.peers.get(m.from)||{}).room||null)!==JSON.stringify(m.room||null); PVLP.peers.set(m.from,{id:m.from,name:m.name,hero:m.hero,busy:m.busy,room:m.room||null,t:Date.now()}); if(nw) pvlRoomsDraw(); return; }
  if(m.to!==PVLP.id) return;
  if(m.t==='inv'){ if(PVL.on) return pvlPeerSend({t:'invno',to:m.from,name:pvlName(),busy:1}); pvlInvPop(m); return; }
  if(m.t==='invno'){ if(PVL.invited) delete PVL.invited[m.from]; toast(`${m.name} ${m.busy?'正在对战中':'拒绝了邀请'}`); pvlRoomRender(); } }
function pvlInvite(pid){ const p=PVLP.peers.get(pid); if(!p||!PVL.on||PVL.role!=='host') return; PVL.invited[pid]=1; pvlPeerSend({t:'inv',to:pid,name:PVL.name,room:PVL.room,mode:PVL.rm.mode}); toast(`已邀请 ${p.name}`); pvlRoomRender(); }
function pvlInvPop(m){ document.querySelectorAll('.pvlinvpop').forEach(x=>x.remove()); const el=document.createElement('div'); el.className='pvlinvpop'; el.setAttribute('role','dialog');
  el.innerHTML=`<span><b>${pvlEscH(m.name)}</b> 邀请你进入对战房 ${m.room}（${m.mode==='dbl'?'双打':'单打'}）</span><button class="btn" data-a="y">进入</button><button class="btn alt" data-a="n">拒绝</button>`; document.body.appendChild(el);
  const end=()=>{ clearTimeout(tm); el.remove(); }, tm=setTimeout(()=>{ if(el.isConnected){ el.remove(); pvlPeerSend({t:'invno',to:m.from,name:pvlName()}); } },30000);
  el.querySelector('[data-a="y"]').onclick=()=>{ end(); if(tab!=='arena') go('arena'); pvlJoin(pvlName(),m.room); };
  el.querySelector('[data-a="n"]').onclick=()=>{ end(); pvlPeerSend({t:'invno',to:m.from,name:pvlName()}); }; }

/* 「对战」页最上面的入口（开发者模式；第二阶段接上服务器后才开放给所有人） */
function pvlCard(){ const nm=pvlName();
  return `<div class="card" id="pvlcard"><div class="row cbn" style="justify-content:space-between;align-items:center;--bg:url(${XART.arena})"><h2 style="margin:0">真人对战 <span class="tag r4">本地测试</span></h2></div>
  <div class="muted" style="margin:4px 0 8px">创建对战房后，房间会显示在下面的列表里，其他人点「进入」就能进来；也可以把房间号告诉对手，或在房间里邀请在线玩家。单打 / 双打，6 只全上，等级统一 Lv50；传说宝可梦和数码宝贝不能上场；Mega / Z / 极巨化 / 太晶化每场只能用一种、用一次；可以携带道具，不能用背包里的道具。队伍在准备阶段组，对手看不到；没有奖励和段位分。本地测试：同一个浏览器开两个分页。</div>
  <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><label class="muted" for="pvlnm">名字</label><input id="pvlnm" value="${pvlEscH(nm)}" maxlength="16" style="width:120px;padding:5px 8px;border-radius:6px;border:1px solid var(--line);font:inherit;color:var(--ink);background:var(--card,#fff)">
    <button class="btn" id="pvlhost" ${PVL.on?'disabled':''}>创建对战房</button><input id="pvlroom" inputmode="numeric" maxlength="4" placeholder="房间号" style="width:90px;padding:5px 8px;border-radius:6px;border:1px solid var(--line);font:inherit;color:var(--ink);background:var(--card,#fff)"><button class="btn alt" id="pvljoin" ${PVL.on?'disabled':''}>进入房间</button>${PVL.on&&PVL.min?`<button class="btn" id="pvlback">回到房间 ${PVL.room}</button>`:''}</div>
  <div class="muted" id="pvlst" style="margin-top:6px;font-weight:600">${PVL_LOBBY}</div>
  <div class="pvlrl"><div class="pvlrlh"><b>对战房</b><span class="muted" id="pvlonl"></span></div><div id="pvlrooms" class="pvlrooms">${pvlRoomsHtml()}</div></div></div>`; }
/* 房间列表（Kris 2026-12-11）：开着的对战房都显示在这里，点「进入」就进房；满了 / 对战中的显示观看不了的状态。资料来自在线名单（房主每 2 秒报一次自己的房间） */
function pvlRoomsHtml(){ const P=pvlPeers(), L=P.filter(p=>p.room).sort((a,b)=>(a.room.full||a.room.run)-(b.room.full||b.room.run)||String(a.room.no).localeCompare(String(b.room.no)));
  if(!L.length) return `<div class="pvlre"><div class="pvlreb">${iImg('ball',40)}</div><b>现在还没有对战房</b><span class="muted">按「创建对战房」开一间，其他人就会在这里看到</span></div>`;
  return L.map(p=>{ const r=p.room, st=r.run?'对战中':r.full?'已满':'等待对手', can=!r.run&&!r.full&&!PVL.on;
    return `<div class="pvlrc ${can?'':'off'}"><div class="pvlrav">${pvlAv(p,60)}</div><div class="pvlri"><b>${pvlEscH(p.name)} 的对战房</b><div class="row" style="gap:6px;align-items:center"><span class="tag r3">${r.mode==='dbl'?'双打':'单打'}</span><span class="muted">房间号 ${r.no}</span></div><span class="pvlrs ${r.run?'run':r.full?'full':'wait'}"><i></i>${st}${r.full&&r.gn?` · ${pvlEscH(p.name)} vs ${pvlEscH(r.gn)}`:''}</span></div><button class="btn ${can?'':'alt'}" data-pvjr="${r.no}" ${can?'':'disabled'}>${r.run?'对战中':r.full?'已满':'进入'}</button></div>`; }).join(''); }
function pvlRoomsDraw(){ try{ const el=document.getElementById('pvlrooms'); if(!el) return; const h=pvlRoomsHtml(); if(el.__h!==h){ el.innerHTML=h; el.__h=h; el.querySelectorAll('[data-pvjr]').forEach(b=>b.onclick=()=>{ const v=(document.getElementById('pvlnm').value||'').trim()||pvlName(); try{ sessionStorage.setItem(KEY+'-pvlnm',v); localStorage.setItem(KEY+'-pvlnm',v); }catch(e){} pvlJoin(v,b.dataset.pvjr); }); }
    const o=document.getElementById('pvlonl'); if(o){ const n=pvlPeers().length; o.textContent=`在线 ${n+1} 人`; } }catch(e){ console.warn(e); } }
function pvlBind(){ const g=id=>document.getElementById(id); if(!g('pvlcard')) return; const nm=()=>{ const v=(g('pvlnm').value||'').trim()||'玩家'; try{ sessionStorage.setItem(KEY+'-pvlnm',v); localStorage.setItem(KEY+'-pvlnm',v); }catch(e){} return v; };
  pvlRoomsDraw(); g('pvlhost').onclick=()=>{ pvlHost(nm()); }; g('pvljoin').onclick=()=>{ pvlJoin(nm(),g('pvlroom').value); }; g('pvlnm').onchange=()=>nm(); const bk=g('pvlback'); if(bk) bk.onclick=pvlUnmin; }
{ const _ra=rArena; rArena=function(){ const r=_ra.apply(this,arguments); try{ if(DEVALL()){ const sec=document.querySelector('#main section.panel'); if(sec&&!document.getElementById('pvlcard')){ sec.insertAdjacentHTML('afterbegin',pvlCard()); pvlBind(); } } }catch(e){ console.warn(e); } return r; }; }
document.addEventListener('click',e=>{ const x=e.target.closest&&e.target.closest('[data-m="done"],[data-d="close"]'); if(x&&PVL.on&&PVL.b&&(PVL.b===B||PVL.b===D)) setTimeout(()=>{ pvlClose(); },0); },true);
/* ===== 全局 UI 规范（Kris 2026-12-24）=====
   四种语义色：绿 = 主要操作 / 确认 / 成功；金 = 稀有奖励 / 特殊资源；紫 = 超稀有 / 特殊能力；蓝 = 信息 / 普通稀有。
   统一：卡片圆角阴影、按钮高度和状态（悬停 / 按下 / 键盘焦点 / 停用）、稀有度标签、空状态。
   这一层在所有页面的样式都加载后才放进去（每次 render 后确认它在最后），所以会盖过各页零散的写法；对战画面里的 #battle 规则不受影响 */
(function(){ const css=`
:root{--c-ok:#347447;--c-ok2:#2a5e38;--c-gold:#e8c66d;--c-gold-ink:#8a5a00;--c-epic:#8a5ac0;--c-info:#3b82c4;--c-danger:#d9534f;--r-card:14px;--r-btn:10px}
html body .card{border-radius:var(--r-card)}
html body .btn{min-height:34px;border-radius:var(--r-btn);font-weight:600;transition:transform .08s,filter .15s,box-shadow .15s}
html body .btn:not(:disabled):hover{filter:brightness(1.06)}
html body .btn:not(:disabled):active{transform:translateY(1px)}
html body .btn:focus-visible,html body button:focus-visible{outline:3px solid #e8c66dcc;outline-offset:2px}
html body .btn:disabled{opacity:.45;cursor:not-allowed;filter:grayscale(.3)}
html body .btn.red{background:var(--c-danger);border-color:var(--c-danger)}
html body .btn.gold{background:linear-gradient(180deg,#f3d27a,#e0b43a);border-color:#c9900f;color:#4a3000}
html body .btn.info{background:var(--c-info);border-color:var(--c-info);color:#fff}
html body .tag.r2{background:#e3eefb;border-color:#b9d2f0;color:#2c6fb0}
html body .tag.r3{background:#efe3fb;border-color:#d4bdf0;color:#6b3fa8}
html body .tag.r4{background:#fbeec4;border-color:#ecd08a;color:var(--c-gold-ink)}
html body .hmnav .ni img.navimg,html body .hmtop .hmnav .ni img.navimg{width:28px;height:28px;object-fit:contain;margin:-4px 0}html body .hmqk3 .qi img.navimg{width:32px;height:32px;object-fit:contain}
@media(max-width:1500px){html body .hmtop .hmnav .ni img.navimg{width:24px;height:24px;margin:-3px 0}}
@media(max-width:1300px){html body .hmtop .hmnav .ni img.navimg{width:21px;height:21px;margin:-1px 0}}
.stoak{display:flex;align-items:flex-end;gap:18px}.stoak-img{width:88px;height:139px;image-rendering:pixelated;flex:none;filter:drop-shadow(0 3px 0 rgba(0,0,0,.12))}
.stoak-say{position:relative;flex:1;min-width:0;background:var(--paper);border:2px solid var(--line);border-radius:12px;padding:10px 14px;margin-bottom:8px}
.stoak-say:before{content:"";position:absolute;left:-10px;bottom:22px;border:9px solid transparent;border-right-color:var(--line);border-left:0}
.stoak-say:after{content:"";position:absolute;left:-7px;bottom:23px;border:8px solid transparent;border-right-color:var(--paper);border-left:0}
.stoak-nm{display:inline-block;font-size:12px;font-weight:800;color:#fff;background:#4a7c3a;border-radius:6px;padding:1px 8px;margin-bottom:4px}.stoak-say h2{margin:2px 0 4px}
@media(max-width:600px){.stoak{gap:10px}}
.gevgrp{display:flex;align-items:flex-end;gap:0}.gevgrp img{width:88px;height:88px;object-fit:contain;image-rendering:pixelated;margin-left:-10px;filter:drop-shadow(0 5px 4px #0003)}.gevgrp img:first-child{margin-left:0}
.gevgrp.n4 img,.gevgrp.n5 img{width:70px;height:70px}
.gupg{display:flex;flex:none}.gupg img{width:52px!important;height:52px!important;margin-left:-8px;object-fit:contain;image-rendering:pixelated}.gupg img:first-child{margin-left:0}
@media(max-width:700px){.gevgrp{display:grid;grid-template-columns:repeat(3,30px);gap:0 2px}.gevgrp img,.gevgrp.n4 img,.gevgrp.n5 img{width:30px;height:30px;margin:0}.gupg img{width:34px!important;height:34px!important;margin-left:-6px}}
.stpage .stoak{padding:12px 14px}.ststeps{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px;font-size:12px}.ststeps span{display:inline-flex;align-items:center;gap:5px;padding:2px 10px 2px 3px;border-radius:999px;background:var(--card);border:1px solid var(--line);color:var(--ink2);font-weight:700}
.ststeps span i{font-style:normal;font:11px var(--pix);background:var(--line);color:var(--ink);border-radius:999px;padding:1px 6px}.ststeps span.on{border-color:#4a7c3a;color:#2f6b34}.ststeps span.on i{background:#4a7c3a;color:#fff}.ststeps b{color:var(--ink2);font-weight:400}
.stgens{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:8px}
.stgens button{display:flex;flex-direction:column;align-items:center;gap:1px;padding:8px 4px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:inherit;cursor:pointer;transition:border-color .15s,transform .15s}
.stgens button:hover{border-color:#7fb857;transform:translateY(-1px)}.stgens button b{font-size:13px}.stgens button span{font-size:12px;color:var(--ink2)}.stgens button small{font-size:11px;color:var(--ink2);opacity:.8}
.stgens button[aria-selected=true]{background:#2f6b34;border-color:#2f6b34;color:#fff}.stgens button[aria-selected=true] span,.stgens button[aria-selected=true] small{color:#e6f2dc}
.stcards{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;padding:6px 0 4px}
.stc{position:relative;width:200px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 12px 12px;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font:inherit;cursor:pointer;transition:transform .15s,border-color .15s,box-shadow .15s}
.stc:hover{transform:translateY(-3px);border-color:var(--c1);box-shadow:0 8px 18px -10px var(--c1)}
.stc .stimg{width:132px;height:132px;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--c1) 22%,transparent) 0 60%,transparent 62%)}
.stc .stimg img{width:120px;height:120px;image-rendering:pixelated;object-fit:contain}
.stc>b{font-size:16px}.stc small{color:var(--ink2);font-size:12px}
.stno{position:absolute;top:8px;right:10px;font:12px var(--pix);color:var(--ink2)}
.stc.on{border-color:#4a9a3a;background:color-mix(in srgb,#7fb857 12%,var(--card));box-shadow:0 0 0 2px #7fb85755}
.sttys{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}
.stty{display:inline-flex;align-items:center;gap:3px;padding:1px 8px 1px 4px;border-radius:999px;background:var(--c);color:#fff;font-size:12px;font-weight:700}.stty.big{font-size:14px;padding:3px 10px 3px 6px}
.stnote{text-align:center;margin-top:8px;font-size:12px}
.stp{padding:14px 16px;overflow:auto}.stp-top{display:flex;gap:16px;align-items:center;margin-bottom:12px}
.stp-art{width:150px;height:150px;flex:none;border-radius:16px;display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 35%,#fff),color-mix(in srgb,var(--c2) 35%,#fff))}.stp-art img{width:128px;height:128px;image-rendering:pixelated;object-fit:contain}
.stp-id h2{margin:2px 0 6px;font:400 26px var(--pix)}.stp-id .sttys{justify-content:flex-start}
.stp-lv{margin-top:8px;display:inline-flex;align-items:center;gap:8px;font-size:12px;color:var(--ink2)}.stp-lv span{font:14px var(--pix);background:#2f6b34;color:#fff;border-radius:6px;padding:2px 8px}
.stp-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.stp-s{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--card);min-width:0}.stp-s>header{font-weight:800;margin-bottom:6px}.stp-s>div+div{margin-top:6px}
.stadv{margin:0;padding:0;list-style:none;display:grid;gap:6px}.stadv li{display:flex;gap:8px;font-size:13px}.stadv b{flex:none;width:76px;color:var(--ink2);font-weight:700}
.stp-foot{display:flex;justify-content:flex-end;gap:10px}
@media(max-width:900px){.stgens{grid-template-columns:repeat(5,minmax(0,1fr))}}
@media(max-width:600px){.stgens{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}.stgens button{padding:6px 2px}.stgens button b{font-size:11px}.stgens button span{font-size:11px}.stgens button small{display:none}
.stcards{gap:8px;flex-wrap:nowrap}.stc{width:auto;flex:1 1 0;min-width:0;padding:22px 4px 8px}.stc .stimg{width:84px;height:84px}.stc .stimg img{width:76px;height:76px}.stc>b{font-size:13px}.stc small{display:none}
.stp-grid{grid-template-columns:1fr}.stp-art{width:110px;height:110px}.stp-art img{width:96px;height:96px}.stp-id h2{font-size:22px}.stp-foot .btn{flex:1}}
.battle:has(.stp){height:auto!important;max-height:calc(100% - 8px)}
.drl{display:grid;gap:4px;max-height:460px;overflow:auto;padding-right:4px}
.drr{display:grid;grid-template-columns:44px 104px auto 1fr;align-items:center;gap:8px;padding:4px 8px;border:1px solid var(--line);border-radius:8px;background:var(--card)}
.drr.now{border-color:#4a7c3a;background:color-mix(in srgb,#7fb857 14%,var(--card))}.drr.now .drn{background:#4a7c3a;color:#fff}
.drn{font-size:11px;font-weight:800;text-align:center;border-radius:6px;background:var(--line);padding:1px 0}.drd{font:12px var(--pix);color:var(--ink2)}
.dri{display:flex}.dri img{width:36px;height:36px;image-rendering:pixelated;object-fit:contain;margin-left:-6px}.dri img:first-child{margin-left:0}
.drt{display:flex;flex-direction:column;min-width:0}.drt b{font-size:13px}.drt small{color:var(--ink2);font-size:11px}
@media(max-width:600px){.drr{grid-template-columns:40px 1fr;row-gap:2px}.drd{grid-column:2}.dri{grid-column:1}.drt{grid-column:2}}
.gpick{margin:8px 0 4px;padding:10px;border:1px dashed var(--line);border-radius:10px}.gpickh{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin-bottom:6px}.gpickh small{color:var(--ink2)}
.gpickl{display:flex;gap:6px;flex-wrap:wrap}.gpk{position:relative;display:flex;flex-direction:column;align-items:center;width:78px;padding:4px 2px 6px;border:2px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:inherit;cursor:pointer}
.gpk img{width:52px;height:52px;image-rendering:pixelated;object-fit:contain}.gpk span{font-size:11px;font-weight:700;text-align:center;line-height:1.2}.gpk:hover{border-color:#e0a82a}
.gpk.on{border-color:#d8473a;background:color-mix(in srgb,#d8473a 10%,var(--card))}.gpk i{position:absolute;top:2px;right:4px;font-style:normal;font-size:11px;font-weight:800;color:#fff;background:#d8473a;border-radius:50%;width:16px;height:16px;display:grid;place-items:center}
.gpickn{font-size:11px;margin-top:6px}
/* 一键领取放在签到这一排的最右边（Kris 2026-12-29） */.ckft{align-items:center}.ckft .dlyall{margin-left:auto;background:linear-gradient(180deg,#f2b632,#d8902a);border-color:#b87818;color:#fff;box-shadow:0 3px 0 #a86a12}@media(max-width:820px){.ckft .dlyall{margin-left:0;width:100%}}.ckft .dlyall:disabled{background:var(--line);border-color:var(--line);color:var(--ink2);box-shadow:none}
.gxp.xpgo i{position:relative;box-shadow:0 0 6px #7cc4ff}.gxp.xpgo i:after{content:"";position:absolute;right:-2px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#fff;box-shadow:0 0 6px 2px #9fd6ff}
.gxp{overflow:visible!important}.gxp i{border-radius:3px}
.lvupx{position:fixed;transform:translate(-50%,0);z-index:71;pointer-events:none;font:900 22px/1 var(--pix),sans-serif;color:#ffe46a;-webkit-text-stroke:1.5px #8a5a00;text-shadow:0 2px 0 #8a5a00,0 0 12px #ffd84a;animation:lvupx 1.5s ease-out forwards}
@keyframes lvupx{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}15%{opacity:1;transform:translate(-50%,0) scale(1.15)}30%{transform:translate(-50%,-4px) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-26px)}}
canvas.fxov{background:none!important;border:0!important;border-radius:0!important;cursor:default!important}
.ststeps span.done{border-color:#7fb857;color:#4a7c3a}.ststeps span.done i{background:#7fb857;color:#fff}.ststeps span{transition:all .25s}
.starr{display:inline-block;width:18px;height:8px;position:relative}.starr:before{content:"";position:absolute;left:0;right:5px;top:3px;height:2px;border-radius:1px;background:linear-gradient(90deg,transparent,var(--ink2))}.starr:after{content:"";position:absolute;right:1px;top:0;width:6px;height:6px;border-top:2px solid var(--ink2);border-right:2px solid var(--ink2);transform:rotate(45deg);border-radius:1px}
.stgens button[aria-selected=true]{box-shadow:0 0 0 3px #7fb85755,0 4px 14px -2px #2f6b3488}
.stgens button.stsp{background:linear-gradient(160deg,#fff7dc,#ffe9b0);border-color:#e0b84a;border-style:dashed}.stgens button.stsp b{color:#a06a00}.stgens button.stsp[aria-selected=true]{background:linear-gradient(160deg,#e8a820,#c88a00);border-color:#b87800;border-style:solid;color:#fff;box-shadow:0 0 0 3px #f2c94c55,0 4px 14px -2px #b8780088}.stgens button.stsp[aria-selected=true] b{color:#fff}
.stc{min-height:252px;justify-content:flex-start}.stc .stimg{background:radial-gradient(circle,color-mix(in srgb,var(--c1) 13%,transparent) 0 60%,transparent 62%)}
.stc .stimg img{transition:transform .2s}.stc:hover .stimg img{transform:scale(1.08)}
.stc .stsel{margin-top:auto;padding-top:2px}
.stc.on{border-color:#3e9a3a;background:color-mix(in srgb,#7fb857 16%,var(--card));box-shadow:0 0 0 3px #7fb85750,0 10px 22px -12px #2f6b34}.stc.on .stsel{color:#2f7a34;font-weight:800}.stc.on .stno{right:26px}
.stchk{position:absolute;top:-9px;right:-9px;width:26px;height:26px;border-radius:50%;background:#3e9a3a;color:#fff;font-weight:900;font-size:15px;display:grid;place-items:center;box-shadow:0 2px 6px #0003;animation:stchk .3s cubic-bezier(.3,1.6,.5,1)}
@keyframes stchk{from{transform:scale(0)}to{transform:scale(1)}}
.stcards.fade .stc{animation:stfade .35s ease-out both;animation-delay:var(--d)}@keyframes stfade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.stbar{position:sticky;bottom:8px;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:12px;padding:10px 14px;border:2px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--card) 94%,transparent);backdrop-filter:blur(6px);box-shadow:0 8px 24px -10px #0004}
.stbar.on{border-color:#7fb857}.stbar-l{display:flex;align-items:center;gap:10px;min-width:0}.stbar-k{font-size:11px;font-weight:800;color:#fff;background:#4a7c3a;border-radius:6px;padding:2px 8px;flex:none}
.stbar-l img{width:52px;height:52px;image-rendering:pixelated;object-fit:contain}.stbar-l b{display:block;font-size:16px}.stbar-l small{color:var(--ink2);font-size:12px}
.stbar-r{display:flex;align-items:center;gap:10px}.stbar-n{font-size:12px;color:var(--ink2)}.stbar-r .btn.red{padding:9px 20px;font-size:15px}
@media(max-width:600px){.stc{min-height:0}.stbar{padding:8px 10px}.stbar-n{display:none}.stbar-r{width:100%}.stbar-r .btn{flex:1}.stoak-img{width:80px;height:126px}.stchk{width:22px;height:22px;font-size:13px;top:-7px;right:-7px}}
.gpring{position:absolute;pointer-events:none;z-index:6;border-radius:50%;border:2px solid #fff;box-shadow:0 0 10px #fff}.gpring.dust{border:0;box-shadow:none;background:radial-gradient(ellipse,#f2e6c8cc 0,#d9c7a088 45%,transparent 72%)}.gppf.dust{box-shadow:inset -2px -2px 0 #0000001a}
.gppf{position:absolute;pointer-events:none;z-index:6;border-radius:50%}.gppf.nrg{border-radius:1px;box-shadow:0 0 6px #fff}
.pbg{position:absolute;pointer-events:none;z-index:4;border-radius:50%;background:radial-gradient(circle,#ffffffee 0,#fff6c099 30%,#ffffff00 65%)}
.ugall{margin-left:auto}.sqh2 .sqall{margin-left:auto;font-size:13px;padding:6px 14px}.sqh2{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.gdpage .gsw{position:relative;margin-top:10px;max-width:560px}.gsw input{width:100%;box-sizing:border-box;padding:10px 14px;border:2px solid var(--line);border-radius:12px;font:inherit;font-size:15px;background:var(--card)}.gsw input:focus{outline:none;border-color:#4a7c3a}
.gsr{position:relative;z-index:2;margin-top:6px;max-height:340px;overflow:auto;background:var(--paper,#fffdf6);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 28px -10px #0005}
.gsri{display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%;text-align:left;padding:8px 12px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;cursor:pointer}.gsri:hover{background:color-mix(in srgb,#7fb857 12%,transparent)}.gsri small{flex-basis:100%;color:var(--ink2);font-size:12px}.gsri mark{background:#ffe48a;color:inherit;border-radius:3px}
.gsrk{font-size:11px;font-weight:800;color:#fff;background:#4a7c3a;border-radius:6px;padding:1px 6px}
.gqk{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.gqk button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:5px 12px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.gqk button:hover{border-color:#4a7c3a;color:#2f6b34}
.gdl{display:grid;grid-template-columns:190px minmax(0,1fr);gap:14px;align-items:start}
.gdn{position:sticky;top:70px;display:flex;flex-direction:column;gap:4px;padding:8px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
.gdn button{display:flex;align-items:center;gap:6px;text-align:left;padding:9px 12px;border:0;border-radius:10px;background:none;color:var(--ink);font:inherit;font-size:14px;font-weight:700;cursor:pointer}.gdn button:hover{background:color-mix(in srgb,#7fb857 12%,transparent)}
.gdn button[aria-current=true]{background:#2f6b34;color:#fff}
.gnew{margin-left:auto;font-size:10px;font-weight:900;color:#fff;background:#e0a020;border-radius:6px;padding:1px 5px;letter-spacing:.03em}
.gdbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.gdbar b{font-size:18px}.gfa{display:flex;gap:6px}.gfa .btn{padding:5px 10px;font-size:12px}
.gdc .gbox{font-size:14.5px;line-height:1.75}.gdc .gbox p,.gdc .gbox li{font-size:14.5px}.gdc .gh{font-size:16px}
.gdc .gtb{font-size:13.5px}.gdc .gtb tbody tr:nth-child(even){background:color-mix(in srgb,var(--line) 35%,transparent)}.gdc .gtb th{position:sticky;top:0;background:var(--card)}
.gbox.gfd>.gh{cursor:pointer;display:flex;align-items:center;gap:6px;user-select:none}.gbox.gfd>.gh:after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid var(--ink2);border-bottom:2px solid var(--ink2);transform:rotate(45deg);transition:transform .2s;flex:none}
.gbox.gfd.fold>.gh:after{transform:rotate(-45deg)}.gbox.fold>.gbd{display:none}.gbox.gfd.fold{padding-bottom:10px}.gbox.gfd.fold>.gh{margin-bottom:0}
.gbox.gflash{animation:gflash 1.6s}@keyframes gflash{0%,40%{box-shadow:0 0 0 3px #e0a020}100%{box-shadow:none}}
.glink{color:#2f6b34;text-decoration:underline dotted;text-underline-offset:3px;cursor:pointer}.glink:hover{color:#1f4d24;text-decoration-style:solid}.glink.git{color:#a06a00}
.gtdl{display:grid;gap:6px}.gtd{display:grid;grid-template-columns:34px 1fr auto auto;align-items:center;gap:10px;padding:6px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card)}.gtdi{display:grid;place-items:center}
.gtk{font-size:12px;color:var(--ink2);padding:2px 8px;border-radius:999px;background:var(--line)}.gtk.ok{background:#e2f1d8;color:#2f6b34;font-weight:800}.gtd .btn{padding:5px 12px;font-size:12px}
.grt{list-style:none;margin:0;padding:0;display:grid;gap:6px;counter-reset:none}.grt li{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;border:1px solid var(--line)}.grt li .btn{margin-left:auto;padding:5px 12px;font-size:12px}
.grn{width:26px;height:26px;flex:none;border-radius:50%;display:grid;place-items:center;font-weight:800;background:var(--line);color:var(--ink2)}/* 指南的版面框也叫 .gdl，和分布图图例的「.gdl span{display:inline-flex}」撞名，圆圈、图标被改成 flex、内容没置中；这几个要置中的改回 grid（Kris 2026-12-27） */
.gdl .grn,.gdl .gtdi,.gdl .geni{display:grid;place-items:center}
.grt li.done{opacity:.7}.grt li.done .grn{background:#7fb857;color:#fff}.grt li.cur{border-color:#e0a020;background:color-mix(in srgb,#ffe48a 22%,var(--card))}.grt li.cur .grn{background:#e0a020;color:#fff}
.gent{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}.gen{display:grid;grid-template-columns:40px 1fr;grid-template-rows:auto auto;column-gap:8px;align-items:center;text-align:left;padding:8px 10px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;cursor:pointer}.gen:hover{border-color:#4a7c3a;transform:translateY(-1px)}
.geni{grid-row:1/3;display:grid;place-items:center}.geni img{width:36px;height:36px;object-fit:contain}.gen b{font-size:14px}.gen small{font-size:11px;color:var(--ink2);line-height:1.4}
.glvt{display:flex;align-items:baseline;gap:10px;margin-bottom:6px}.glvt b{font:400 26px var(--pix);color:#2f6b34}.glv .bar{height:10px}
.glvn{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}.glvi{display:flex;flex-direction:column;padding:8px 10px;border:1px solid var(--line);border-radius:10px}.glvi span{font:13px var(--pix);color:var(--ink2)}.glvi.nx{border-color:#e0a020;background:color-mix(in srgb,#ffe48a 22%,var(--card))}.glvi em{font-style:normal;font-size:11px;color:#a06a00;font-weight:800}
.gtql{font-size:12px;font-weight:800;color:var(--ink2);margin:8px 0 4px}.gtqc,.gic{display:flex;gap:4px;flex-wrap:wrap}
.gtqb{padding:3px 9px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}.gtqb[style]:hover{border-color:var(--c)}.gtqb.on{background:var(--c,#2f6b34);border-color:var(--c,#2f6b34);color:#fff}
.gtqr{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px;padding:12px 14px;border-radius:12px;background:var(--card);border:2px solid var(--line)}.gtqr b{font:400 30px var(--pix)}.gtqr em{font-style:normal;font-weight:800}
.gtqr.m2,.gtqr.m4{border-color:#d8473a}.gtqr.m2 b,.gtqr.m4 b,.gtqr.m2 em,.gtqr.m4 em{color:#d8473a}.gtqr.m0_5,.gtqr.m0_25{border-color:#3b82c4}.gtqr.m0_5 b,.gtqr.m0_25 b,.gtqr.m0_5 em,.gtqr.m0_25 em{color:#3b82c4}.gtqr.m0 b,.gtqr.m0 em{color:#777}
.gtqs{margin-top:10px;display:grid;gap:6px}.gtqg{display:flex;align-items:center;gap:4px;flex-wrap:wrap}.gtqg span{width:84px;font-size:12px;font-weight:800;color:var(--ink2)}.gtqg small{font-size:11px;color:var(--ink2);margin-right:4px}
.gis{width:100%;box-sizing:border-box;padding:8px 12px;border:1.5px solid var(--line);border-radius:10px;font:inherit;margin-bottom:8px;background:var(--card)}
.gil{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-top:10px}.gii{display:flex;align-items:center;gap:6px;padding:6px 8px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:inherit;font-size:12.5px;text-align:left;cursor:pointer;min-width:0}.gii b{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;font-weight:700;line-height:1.3}.gii small{margin-left:auto;color:var(--ink2);font-size:11px}.gii:hover{border-color:#e0a020}
.gimore{margin-top:8px;width:100%}.gip{display:flex;gap:14px;align-items:flex-start;text-align:left}.gipi{flex:none;width:72px;height:72px;display:grid;place-items:center;border-radius:12px;background:var(--line)}.gipc{font-size:11px;font-weight:800;color:#fff;background:#a06a00;border-radius:6px;padding:1px 7px}.gip p{margin:6px 0}
.gnd{display:grid;grid-template-columns:70px 1fr;gap:10px;padding:8px 0;border-bottom:1px dashed var(--line)}.gndd{font:14px var(--pix);color:#2f6b34;display:flex;flex-direction:column;gap:4px;align-items:flex-start}.gndl{margin:0;padding-left:18px;display:grid;gap:4px}.gndsec{margin-right:6px;font-size:11px;font-weight:800;color:#2f6b34;background:#e2f1d8;border:0;border-radius:6px;padding:1px 6px;cursor:pointer}
@media(max-width:900px){.gdl{grid-template-columns:1fr}.gdn{position:static;flex-direction:row;overflow-x:auto;padding:6px}.gdn button{flex:none;white-space:nowrap;padding:7px 11px}.gnew{margin-left:4px}}
@media(max-width:600px){.gtd{grid-template-columns:30px 1fr auto;}.gtd .gtk{grid-column:2;grid-row:2;justify-self:start}.gtd .btn{grid-row:1/3;grid-column:3}.gdbar b{font-size:16px}.gnd{grid-template-columns:1fr}}
.rov{display:grid;grid-template-columns:repeat(var(--n,5),minmax(0,1fr));gap:8px;align-items:stretch;margin-bottom:12px}
.rovi{position:relative;display:flex;gap:8px;align-items:center;text-align:left;padding:8px 10px;border:1.5px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;cursor:pointer;min-width:0;transition:transform .15s,border-color .15s}.rovi:hover{transform:translateY(-1px);border-color:#7fb857}
.rovi.on{border-color:#2f6b34;background:color-mix(in srgb,#7fb857 14%,var(--card));box-shadow:0 0 0 2px #7fb85744}.rovic{font-size:22px;flex:none;width:34px;height:34px;display:grid;place-items:center}.rovic .sbimg{width:34px;height:34px;object-fit:contain;image-rendering:pixelated}.rovx{display:flex;flex-direction:column;min-width:0;line-height:1.3}.rovx b{font-size:13px}.rovx em{font-style:normal;font-size:12px;font-weight:700;color:#4a7c3a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rovx small{font-size:11px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rovi.rdy em{color:#c88a00}.rovdot{position:absolute;top:6px;right:6px;width:9px;height:9px;border-radius:50%;background:#e0a020;box-shadow:0 0 0 3px #e0a02033;animation:rovp 1.4s infinite}@keyframes rovp{50%{box-shadow:0 0 0 6px #e0a02000}}
@media(max-width:900px){.rov{grid-template-columns:repeat(var(--n,5),minmax(150px,1fr));overflow-x:auto;padding-bottom:4px}}
.ffilt{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.ffilt small{opacity:.75;font-weight:800}
.fp{position:relative}.fpst{position:absolute;top:6px;right:8px;z-index:2;font-size:11px;font-weight:800;padding:1px 7px;border-radius:999px;background:#fff8;color:#5a3d1e}
.fp.st-empty{filter:saturate(.75) brightness(1.05)}.fp.st-empty .fpst{background:#f2ead8;color:#7a6040}
.fp.st-grow .fpst{background:#dff0d0;color:#2f6b34}
.fp.st-ready{box-shadow:inset 0 -3px 0 #5f9a3a,0 0 0 3px #f2b632,0 0 18px #f2b63288;animation:fprd 2.2s ease-in-out infinite}.fp.st-ready .fpst{background:#f2b632;color:#fff}
.fp.st-ready svg,.fp.st-ready .fpd>svg{animation:fpsway 1.2s ease-in-out infinite;transform-origin:50% 100%}
@keyframes fprd{50%{box-shadow:inset 0 -3px 0 #5f9a3a,0 0 0 3px #ffd56a,0 0 26px #f2b632aa}}@keyframes fpsway{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}
.fp.st-lock{filter:none!important;opacity:1!important}.fp.st-lock:after{content:"";position:absolute;inset:0;border-radius:inherit;background:#9a9a9a;mix-blend-mode:saturation;pointer-events:none;z-index:1}.fp.st-lock .fpst{background:#888;color:#fff}@media(max-width:740px){.fp.st-ready .fpst,.fp.st-grow .fpst{display:none}}   /* 手机上卡片窄，树果名字会压到标签；下面本来就写着成熟 / 倒计时（Kris 2026-12-28） */
.fp.st-lock .fpb{position:relative;z-index:3}.fp.st-lock .fpb:not(:disabled){background:linear-gradient(180deg,#f6c445,#e0a020);color:#fff;border-color:#c88a00;box-shadow:0 3px 0 #b07800;opacity:1}   /* 未开放的地变灰，但能买的那块的「购买」按钮保留颜色（Kris 2026-12-26） */
.fmto{font-size:12.5px;color:var(--ink2)}.fmto b{color:var(--ink)}
.fm.fmrd{border-color:#e0a020;box-shadow:0 0 0 2px #f2b63255,0 0 16px #f2b63266;animation:fprd 2.2s ease-in-out infinite}.fm.fmrd .fbox img{animation:fmhop 1.1s ease-in-out infinite}@keyframes fmhop{50%{transform:translateY(-4px)}}
.fm.fmidle{border-style:dashed}
.fsi{position:relative;cursor:pointer;transition:transform .15s,border-color .15s}.fsi:hover{transform:translateY(-2px);border-color:#e0a020}.fsir{align-self:flex-start;margin:0 0 2px 4px;font-size:10px}
.fsim{display:flex;align-items:center;gap:2px}.fsim i{font-style:normal;color:var(--ink2);font-size:12px}.fsim img{width:44px;height:44px;object-fit:contain;image-rendering:pixelated}.fsio{color:#4a7c3a!important;font-weight:700}
.fsd{text-align:left;display:grid;gap:8px}.fsdi{display:flex;align-items:center;justify-content:center;gap:10px}.fsdi img{width:80px;height:80px;object-fit:contain;image-rendering:pixelated}.fsdi i{font-style:normal;font-size:20px;color:var(--ink2)}.fsdn{display:flex;gap:12px;flex-wrap:wrap;font-size:13px}
html body .emptyst{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:22px 16px;margin:4px 0;border:1.5px dashed var(--line);border-radius:12px;background:#fbf9f0;color:var(--ink2);line-height:1.5}
html body .emptyst::before{content:"";width:38px;height:38px;opacity:.35;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='21' fill='none' stroke='%2351604b' stroke-width='3'/%3E%3Cpath d='M3 24h42' stroke='%2351604b' stroke-width='3'/%3E%3Ccircle cx='24' cy='24' r='7' fill='%23fff' stroke='%2351604b' stroke-width='3'/%3E%3C/svg%3E") center/contain no-repeat}
html.dark body .emptyst{background:#1f241b}
html body #toast.ok{background:var(--c-ok)}html body #toast.bad{background:var(--c-danger)}
@media(prefers-reduced-motion:reduce){html body .btn{transition:none}}`;
  const st=document.createElement('style'); st.id='uispec'; st.textContent=css;
  const last=()=>{ if(document.head.lastElementChild!==st) document.head.appendChild(st); };
  /* 空状态：只有一句「还没有 / 现在没有 / 没有符合…」的地方，换成统一的空状态框 */
  const EMPTY=/^(还没有|现在没有|暂时没有|没有符合|没有可|没有空闲|没有这一档|没有道具|背包里还没有)/;
  const mark=()=>{ document.querySelectorAll('#main .muted:not(.emptyst)').forEach(m=>{ const t=(m.textContent||'').trim(); if(t.length<6||!EMPTY.test(t)) return; const p=m.parentElement; if(!p) return; const sib=[...p.children].filter(x=>x!==m&&!/^H[1-4]$/.test(x.tagName)&&!x.classList.contains('hmh')&&!x.classList.contains('bagbar')); if(sib.length) return; m.classList.add('emptyst'); }); };
  const run=()=>{ try{ last(); mark(); }catch(e){} };
  run(); const _r=render; render=function(){ const r=_r.apply(this,arguments); run(); return r; };
  /* toast 按内容上色：失败 / 不够 / 用完 → 红；成功 / 获得 → 绿 */
  const _t=toast; toast=function(msg){ const r=_t.apply(this,arguments); try{ const el=document.getElementById('toast'); if(el){ const t=String(msg||''); el.classList.toggle('bad',/失败|不够|不足|用完|没有|不能|不可以|先/.test(t)); el.classList.toggle('ok',!el.classList.contains('bad')&&/成功|获得|领取了|拿到|完成|学会|进化成/.test(t)); } }catch(e){} return r; };
})();
/* ===== 真人对战 结束 ===== */

});
