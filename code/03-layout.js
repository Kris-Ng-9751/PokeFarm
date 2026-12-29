/* 我的宝可梦牧场 · 画面框架：导航、换页、整体重画
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('03-layout#1',function(){
function rowImg(l){ if(Object.keys(ITEMS).length!==NK_N){ NK_N=0; for(const k in ITEMS){ NAMEKEY[ITEMS[k][0]]=k; NK_N++; } } const m=String(l).match(/^<b>(.*?)(?: ×\d+)?<\/b>/); if(!m) return ''; const nm=m[1].replace(/<[^>]*>/g,'').trim(); const k=/^TM\d+/.test(nm)?(()=>{ const id=TMS[parseInt(nm.slice(2),10)]; return id&&MV[id]?'tm_'+MV[id][1]:'tm'; })():NAMEKEY[nm]; return k?iImg(k,32):''; }
/* 手环默认各一个，旧存档也补上 */
['megaring','dynaband','teraorb','zring'].forEach(k=>{ S.items[k]=Math.max(1,S.items[k]||0); });
function dropItem(){
  const unl=BI.filter(b=>biOK(b[0])).map(b=>b[0]), pick=a=>a[Math.floor(Math.random()*a.length)], n=()=>1+Math.floor(Math.random()*2), x=Math.random();
  if(x<.24) return {items:{[pick(Object.keys(BERRY).filter(biOK))]:n()}};
  if(x<.42) return {items:{[unl.length?pick(unl):pick(Object.keys(BERRY))]:n()}};
  if(x<.52) return {items:{[pick(['ball','ball','b_great','b_great','b_ultra'])]:n()+1}};
  if(x<.60) return {items:{[rndEvoItem()]:1}};
  if(x<.68) return {items:{[pick(['candy','m_xp1','m_xp1','m_xp2'])]:1}};
  if(x<.76) return {tm:rndTM()};
  if(x<.82) return {items:{[pick(Object.keys(STONES))]:1}};
  if(x<.88) return {items:{[pick(Object.keys(ZC))]:1}};
  if(x<.94) return {stars:10+Math.floor(Math.random()*15)};
  return {coins:100+Math.floor(Math.random()*200)};
}
/* 抽道具分四档：普通 / 稀有 / 超稀有 / 传说。概率 70 / 22 / 8；30 抽没出超稀有以上，第 30 抽必出；第 300 抽必出传说，抽到后累计清 0（和抽宝可梦一样，Kris 2026-10-26） */
const ITEM_TIERS=['普通','稀有','超稀有','传说'], ITEM_PITY=30, ITEM_LEG=300;
function dropTier(tier){
  const unl=BI.filter(b=>biOK(b[0])).map(b=>b[0]), pick=a=>a[Math.floor(Math.random()*a.length)], n=()=>1+Math.floor(Math.random()*2), x=Math.random();
  if(tier===0){ if(x<.35) return {items:{[pick(Object.keys(BERRY).filter(biOK))]:n()}}; if(x<.62) return {items:{[unl.length?pick(unl):pick(Object.keys(BERRY))]:n()}}; if(x<.82) return {items:{[pick(['ball','ball','b_great'])]:n()+1}}; return {coins:100+Math.floor(Math.random()*200)}; }
  if(tier===1){ if(x<.28) return {items:{[rndEvoItem()]:1}}; if(x<.5) return {items:{[pick(['m_xp1','m_xp1','m_xp2'])]:1}}; if(x<.7) return {tm:rndTM()}; if(x<.85) return {items:{b_ultra:n()}}; return {stars:10+Math.floor(Math.random()*15)}; }
  if(tier===2){ if(x<.5) return {items:{[pick(Object.keys(ZC))]:1}}; if(x<.75) return {items:{[pick(Object.keys(HOLDI))]:1}}; return {items:{m_xp3:1}}; }   /* 火焰宝珠、剧毒宝珠、红线也在超稀有档（Kris 2026-11-04） */   /* 超级石、神奇糖果都是传说档 */   /* 超级石改到传说档 */
  const o=pick([['b_master',1],['m_xp4',2],['candy',5],['b_beast',3],['b_origin',2],[pick(Object.keys(MOCHI)),1],[pick(Object.keys(GEMS)),1],[pick(Object.keys(STONES)),1],[pick(Object.keys(STONES)),1]]);   /* 粘糕也在传说档 */ return {items:{[o[0]]:o[1]}}; }
function drawItemOnce(){ S.ipity=(S.ipity||0)+1; S.ipulls=(S.ipulls||0)+1; let tier; S.ipkc=(S.ipkc||0)+1; if(S.ipkc>=300){ S.ipkc=0; ipkTrig(); }   /* 自选道具券改成每累计 300 抽送一次，和传说保底无关（Kris 2026-11-17） */   /* 只有传说保底才送自选道具券（Kris 2026-11-04） */   /* 每次触发保底送自选道具券（Kris 2026-11-04） */
  let pv0=0; if(S.ipulls>=ITEM_LEG){ tier=3; S.ipulls=0; }
  else { const r=Math.random()*100; tier=r<8?2:r<30?1:0; if(tier<2&&S.ipity>=ITEM_PITY){ tier=2; pv0=1; } }
  if(tier>=2) S.ipity=0; if(tier===3) S.ipulls=0; return {tier,r:dropTier(tier),pv:tier===3||!!pv0}; }
function mergeR(rs){ const o={coins:0,stars:0,items:{},tms:[]}; rs.forEach(r=>{ o.coins+=r.coins||0; o.stars+=r.stars||0; for(const k in (r.items||{})) o.items[k]=(o.items[k]||0)+r.items[k]; if(r.tm) o.tms.push(r.tm); (r.tms||[]).forEach(t=>o.tms.push(t)); for(const k in (r.chests||{})){ o.chests=o.chests||{}; o.chests[k]=(o.chests[k]||0)+r.chests[k]; } }); return o; }
const BICOND={potion:['g',3],br_oran:['g',3],m_xatk:['g',3],m_xdef:['g',3],br_sitrus:['g',3],m_super:['g',5],m_xspd:['g',5],br_leppa:['g',5],m_ether1:['g',5],m_ether:['g',5],br_liechi:['g',5],br_ganlon:['g',5],br_salac:['g',5],m_revive:['g',8],m_hyper:['g',8],br_lum:['g',8],m_mether:['g',8],m_elixir:['g',8],m_max:['c',1],m_maxrevive:['c',1],m_full:['c',3]};
const GMX={"3": [10195, "草", "超极巨灰飞鞭"], "6": [10196, "火", "超极巨地狱灭焰"], "9": [10197, "水", "超极巨炮水"], "12": [10198, "虫", "超极巨蝶影蛊惑"], "25": [10199, "电", "超极巨万雷轰顶"], "52": [10200, "一般", "超极巨换金术"], "68": [10201, "格斗", "超极巨会心一击"], "94": [10202, "幽灵", "超极巨幻影幽魂"], "99": [10203, "水", "超极巨激漩泡涡"], "131": [10204, "冰", "超极巨极光旋律"], "133": [10205, "一般", "超极巨亲密接触"], "143": [10206, "一般", "超极巨资源再生"], "569": [10207, "毒", "超极巨臭气冲天"], "809": [10208, "钢", "超极巨液金熔击"], "812": [10209, "草", "超极巨狂擂乱打", 160], "815": [10210, "火", "超极巨破阵火球", 160], "818": [10211, "水", "超极巨狙击神射", 160], "823": [10212, "飞行", "超极巨旋风袭卷"], "826": [10213, "超能力", "超极巨星光引力"], "834": [10214, "水", "超极巨岩阵以待"], "839": [10215, "岩石", "超极巨炎石喷发"], "841": [10216, "草", "超极巨酸不溜丢"], "842": [10217, "草", "超极巨蜜集大成"], "844": [10218, "地面", "超极巨沙尘漫天"], "849": [10219, "电", "超极巨电击腐蚀"], "851": [10220, "火", "超极巨百火焚野"], "858": [10221, "妖精", "超极巨天谴雷诛"], "861": [10222, "恶", "超极巨睡魔降临"], "869": [10223, "妖精", "超极巨万众甜心"], "879": [10224, "钢", "超极巨钢铁阵法"], "884": [10225, "龙", "超极巨永劫轰击"], "892": [10226, "恶", "超极巨夺命一击", 160]};   /* 超极巨化（Kris 2026-10-31）：有超极巨形态的宝可梦极巨化时换成超极巨的样子，对应属性的极巨招式换成专属的超极巨招式；[样子编号, 属性, 招式名, 固定威力] */
const gmxOn=(id,ty)=>!!(GMX[id]&&GMX[id][1]===ty);
const gmxName=(id,ty)=>gmxOn(id,ty)?GMX[id][2]:MX[ty];
const gmxPow=(id,ty,p)=>{ const v=maxPow(ty,p); return gmxOn(id,ty)&&GMX[id][3]?Math.max(v,GMX[id][3]):v; };
const GIMC={dyn:[7,3],tera:[8,3]}; const SWSH=new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 50, 51, 52, 53, 54, 55, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 72, 73, 77, 78, 79, 80, 81, 82, 83, 90, 91, 92, 93, 94, 95, 98, 99, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 163, 164, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 182, 183, 184, 185, 186, 194, 195, 196, 197, 199, 202, 206, 208, 211, 212, 213, 214, 215, 220, 221, 222, 223, 224, 225, 226, 227, 230, 233, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 263, 264, 270, 271, 272, 273, 274, 275, 278, 279, 280, 281, 282, 290, 291, 292, 293, 294, 295, 298, 302, 303, 304, 305, 306, 309, 310, 315, 318, 319, 320, 321, 324, 328, 329, 330, 333, 334, 337, 338, 339, 340, 341, 342, 343, 344, 345, 346, 347, 348, 349, 350, 355, 356, 359, 360, 361, 362, 363, 364, 365, 369, 371, 372, 373, 374, 375, 376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 403, 404, 405, 406, 407, 415, 416, 420, 421, 422, 423, 425, 426, 427, 428, 434, 435, 436, 437, 438, 439, 440, 442, 443, 444, 445, 446, 447, 448, 449, 450, 451, 452, 453, 454, 458, 459, 460, 461, 462, 463, 464, 465, 466, 467, 468, 470, 471, 473, 474, 475, 477, 478, 479, 480, 481, 482, 483, 484, 485, 486, 487, 488, 494, 506, 507, 508, 509, 510, 517, 518, 519, 520, 521, 524, 525, 526, 527, 528, 529, 530, 531, 532, 533, 534, 535, 536, 537, 538, 539, 543, 544, 545, 546, 547, 548, 549, 550, 551, 552, 553, 554, 555, 556, 557, 558, 559, 560, 561, 562, 563, 564, 565, 566, 567, 568, 569, 570, 571, 572, 573, 574, 575, 576, 577, 578, 579, 582, 583, 584, 587, 588, 589, 590, 591, 592, 593, 595, 596, 597, 598, 599, 600, 601, 605, 606, 607, 608, 609, 610, 611, 612, 613, 614, 615, 616, 617, 618, 619, 620, 621, 622, 623, 624, 625, 626, 627, 628, 629, 630, 631, 632, 633, 634, 635, 636, 637, 638, 639, 640, 641, 642, 643, 644, 645, 646, 647, 649, 659, 660, 661, 662, 663, 674, 675, 677, 678, 679, 680, 681, 682, 683, 684, 685, 686, 687, 688, 689, 690, 691, 692, 693, 694, 695, 696, 697, 698, 699, 700, 701, 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715, 716, 717, 718, 719, 721, 722, 723, 724, 725, 726, 727, 728, 729, 730, 736, 737, 738, 742, 743, 744, 745, 746, 747, 748, 749, 750, 751, 752, 753, 754, 755, 756, 757, 758, 759, 760, 761, 762, 763, 764, 765, 766, 767, 768, 769, 770, 771, 772, 773, 776, 777, 778, 780, 781, 782, 783, 784, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800, 801, 802, 803, 804, 805, 806, 807, 808, 809, 810, 811, 812, 813, 814, 815, 816, 817, 818, 819, 820, 821, 822, 823, 824, 825, 826, 827, 828, 829, 830, 831, 832, 833, 834, 835, 836, 837, 838, 839, 840, 841, 842, 843, 844, 845, 846, 847, 848, 849, 850, 851, 852, 853, 854, 855, 856, 857, 858, 859, 860, 861, 862, 863, 864, 865, 866, 867, 868, 869, 870, 871, 872, 873, 874, 875, 876, 877, 878, 879, 880, 881, 882, 883, 884, 885, 886, 887, 888, 889, 890, 891, 892, 893, 894, 895, 896, 897, 898]);   /* 剑 / 盾（含 DLC）里出现的 664 种宝可梦，资料来自 Pokémon Showdown（Kris 2026-11-04） */
const dynBase=id=>{ if(id<=1025) return id; if(typeof SGBASE!=='undefined'&&SGBASE[id]) return SGBASE[id]; if(typeof FCN!=='undefined'&&FCN[id]) return FCN[id]; if(typeof FORMS!=='undefined') for(const b in FORMS) if(FORMS[b].includes(id)) return +b; return id; };
/* 极巨化只有最终形态能用（Kris 2026-12-30）：还能进化的都不行；有专属超极巨样子的（皮卡丘、喵喵、伊布、铝钢龙）例外 */
const dynNF=id=>!GMX[id]&&xNotFinal(id);
const dynEv=id=>xFinals(id).some(i=>!NODYN.has(i));   /* 进化完以后能不能极巨化：能的话，选单里才写「进化到最终形态才能用」 */
const NODYN={has:id=>{ if(dynNF(id)) return true; if([888,889,890,10188,10189,10190].includes(id)) return true; if(typeof MEGA!=='undefined'&&Object.values(MEGA).some(L=>L.includes(id))) return true; return !SWSH.has(dynBase(id)); }};   /* 跟原作一样：只有剑 / 盾里有的宝可梦能极巨化，苍响、藏玛然特、无极汰那除外 */   /* 苍响、藏玛然特、无极汰那不能极巨化（照原作，Kris 2026-10-31） */   /* 极巨化：赢下伽勒尔 3 个道馆；太晶化：赢下帕底亚 3 个道馆 */
const regGyms=ri=>TR.regions[ri].gyms.filter((g,i)=>(S.badges||{})[ri+'-'+i]).length;
const gimOK=k=>{ const c=GIMC[k]; return DEVALL()||!c||regGyms(c[0])>=c[1]; };
const gimNeed=k=>{ const c=GIMC[k]; return `赢下${TR.regions[c[0]].region_zh} ${c[1]} 个道馆后开放（现在 ${regGyms(c[0])} 个）`; };
const gymBest=()=>Math.max(0,...TR.regions.map((r,ri)=>r.gyms.filter((g,i)=>(S.badges||{})[ri+'-'+i]).length));
const biOK=k=>{ const c=BICOND[k]; if(!c||DEVALL()) return true; return c[0]==='g'?gymBest()>=c[1]:champCount()>=c[1]; };
const biNeed=k=>{ const c=BICOND[k]; return c[0]==='g'?`赢下同一地区 ${c[1]} 个道馆开放（现在最多 ${gymBest()} 个）`:`拿下 ${c[1]} 个地区的冠军开放（现在 ${champCount()} 个）`; };
const unlockText=k=>{ const b=BI.find(x=>x[0]===k); return b&&!biOK(k)?biNeed(k):''; };

/* ---------- shell ---------- */
const DIGI=[];
const DIGI_IMG={};
const TABS=[['diary','日记'],['ranch','主页'],['team','队伍'],['box','我的宝可梦'],['daily','签到 / 任务'],['cm','委托任务'],['urg','紧急任务'],['nursery','培育中心'],['pcenter','宝可梦中心'],['gacha','珍宝阁'],['wild','野外'],['arena','对战'],['gym','道馆'],['e4','四天王'],['legend','传奇训练家'],['bag','背包'],['chest','宝箱'],['craft','制作'],['shop','商场'],['dex','图鉴'],['lab','图鉴研究所'],['card','训练家卡片'],['farm','农场'],['explore','地图探索'],['sq','特别任务'],['ms','里程碑'],['mine','矿洞'],['fish','钓鱼池'],['fossil','化石复原'],['boss','世界 Boss'],['auction','拍卖'],['trade','交换'],['map','全地图'],['rank','排行榜'],['guide','游玩指南'],['devtools','开发者工具'],['devfx','技能特效'],['digi','数码宝贝'],['lgc','传说宝可梦挑战'],['ttm','霸主宝可梦挑战'],['evil','讨伐战']];
let tab='ranch';
/* 14 个分页分成 5 组：上面一排是大类，有子页的再显示第二排（Kris 2026-10-24） */
/* 2026-12-24 按 Kris 给的结构重新分组：主页只放综合控制台；牧场 = 探索 / 农场 / 矿洞 / 钓鱼 / 化石；培养 = 培育中心 / 宝可梦中心；世界 Boss 放进对战；宝箱放进珍宝阁 */
const GROUPS=[['home','主页',['ranch']],['mons','宝可梦',['team','box','dex','lab']],['daily','每日',['daily','cm','urg','sq','ms','diary']],['care','培养',['nursery','pcenter']],['adv','冒险',['wild','boss','lgc','ttm']],['battle','对战',['arena','gym','evil','e4','legend']],['ranchg','牧场',['explore','farm','mine','fish','fossil']],['rank','排行榜',['rank']],['gacha','珍宝阁',['gacha','chest']],['items','背包',['bag','craft']],['shop','商场',['shop','auction','trade']],['guide','指南',['guide']],['dev','开发者',['devtools','devfx','digi']]];
/* GitHub 版没有数码宝贝（Kris 2026-12-24）：gh_build.py 会在网页最前面放 window.__POKEFARM_NODIGI=1，并把数码宝贝的资料清空；Artifacts / 下载版照旧 */
const NODIGI=!!window.__POKEFARM_NODIGI;
if(NODIGI){ const g=GROUPS.find(x=>x[0]==='dev'); if(g) g[2]=g[2].filter(t=>t!=='digi'); }
const TABNAME=Object.fromEntries(TABS);
let cardFrom='ranch';
const groupOf=t=>GROUPS.find(g=>g[2].includes(t))||GROUPS[0];
const lastSub=(()=>{ try{ return JSON.parse(localStorage.getItem('ose.ranch.sub')||'{}'); }catch(e){ return {}; } })();   // 每一组上次看的子页
/* 侧栏像素图标（来自 v2 设计稿） */
const PXI={home:['#d8473a','#f4efdc','#8a5a2b','#8fd0ee',['00011000','00111100','01111110','11111111','02222220','02422420','02223220','02223220']],
 map:['#f4efdc','#d9d3b8','#d8473a','#8a6a3a',['44444444','41121214','41112314','41123214','41231214','41112114','41121214','44444444']],
 mons:['#d8473a','#ffffff','#22302a','#ffffff',['00333300','03111130','31111113','33322333','32222223','32222223','03222230','00333300']],
 daily:['#d8473a','#ffffff','#22302a','#51604b',['33333333','31111113','31111113','32222223','32424223','32222223','32424223','33333333']],
 battle:['#eef2f4','#8a99a3','#d8473a','#f2b632',['10000001','21000012','02100120','00211200','00122100','03344330','33000033','30000003']],
 adv:['#dfe6ea','#8a99a3','#f2b632','#8a5a2b',['00000012','00000121','00001210','30012100','03321000','00330000','04300000','44000000']],
 items:['#c8863f','#8a5a2b','#f2b632','#e6a85a',['00233200','00022000','01111110','11411111','11411111','11111111','11111121','02222220']],
 shop:['#d8473a','#f4efdc','#8a5a2b','#f2b632',['01111110','11111111','21212121','03333330','03344330','03344330','03344330','03344330']],
 rank:['#ffe27a','#a8740a','#ffffff','#6b4a1f',['01111110','31133112','10311121','01311120','00112200','00012000','00011000','04444440']],
 guide:['#3b82c4','#f4efdc','#1f4a7a','#f2b632',['33333330','31111130','31222130','31222130','31222130','31111130','34444330','03333300']],
 gacha:['#4a2a7a','#b27cf0','#ffffff','#f2b632',['00000000','00111100','01322310','11111111','12222221','01222210','00122100','00011000']],
 ranchg:['#3f9a4a','#8a5a2b','#c8863f','#7cc46e',['01100110','14110411','01111110','00111100','00011000','00011000','22222222','23232323']],
 care:['#f4efdc','#3f9a4a','#c9a46a','#d8473a',['00033000','00311300','03122130','03111130','31221113','31111113','03111130','00333300']],
 dev:['#51604b','#d9d3b8','#22302a','#f2b632',['00400400','04444440','43122134','41222214','41222214','43122134','04444440','00400400']]};

});
__PART('03-layout#2',function(){
const pxIcon=k=>{ if(NAVIMG[k]) return `<img class="pxi navimg" src="${NAVIMG[k]}" alt="">`; const d=PXI[k]; if(!d) return '•'; let r=''; d[4].forEach((row,y)=>[...row].forEach((c,x)=>{ if(c!=='0') r+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${d[c-1]}"/>`; })); return `<svg class="pxi" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`; };
/* 红圈数字：派遣完成（探索 / 矿洞 / 农场成熟）和没领的奖励（签到、每日任务、委托、特别任务）。大类上是子页数字之和 */
let PENDSIG='';
function pendingOf(){ const now=Date.now(), c={}; try{ const t=today(), dq=S.qday===t;
  c.explore=((S.ex&&S.ex.slots)||[]).filter(sl=>sl&&sl.ready<=now).length;
  c.mine=((S.mine&&S.mine.miners)||[]).filter(sl=>sl&&sl.ready<=now).length+(S.mine&&S.mine.job&&S.mine.job.ready<=now?1:0);
  c.fish=((S.fish&&S.fish.crews)||[]).filter(sl=>sl&&sl.ready<=now).length+(S.fish&&S.fish.job&&S.fish.job.ready<=now?1:0);   /* 挖掘 / 钓鱼（1 小时 · 5 层）完成也要红点（Kris 2026-11-17） */
  { const W=(S.wild||[]).filter(w=>w&&(!w.exp||w.exp>now)); c.mine+=W.filter(w=>w.src==='mine').length; c.fish+=W.filter(w=>w.src==='fish').length; }   /* 矿洞 / 钓鱼遇到的野生宝可梦还没处理，也要红点（Kris 2026-11-29） */
  c.fossil=((S.fos&&S.fos.mach)||[]).filter(m=>m&&m.ready<=now).length;
  c.farm=((S.farm&&S.farm.p)||[]).slice(0,nPlots()).filter(x=>x&&x.ready<=now).length;
  c.daily=((S.checkin&&S.checkin.last)!==t?1:0)+(dq?(S.quests||[]).filter(q=>q.h>=q.n&&!q.c).length:0); try{ periodFor(); c.daily+=[S.wq,S.mq].reduce((a,P)=>a+P.list.filter(q=>q.h>=q.n&&!q.c).length+(P.list.every(q=>q.c)&&!P.b?1:0),0); }catch(e){}
  c.boss=bossShareOpen(); c.cm=((S.cm&&S.cm.list)||[]).filter(q=>q.h>=q.n&&!q.c).length+cmTeamOpen();
  c.sq=sqVisible().week.filter(q=>sqState(q)==='ready').length; c.ms=sqVisible().mile.filter(q=>sqState(q)==='ready').length; c.lab=labReadyCount(); c.urg=(S.tl||1)>=FEAT.urg?(urgSpawn(),urgOpen()):0; }catch(e){}
  return c; }
/* 金币、星尘随时同步（Kris 2026-10-26）：花钱后不用换页面或刷新，侧边栏的数字马上变 */
function walletSync(){ const c=document.querySelectorAll('#wallet .tres .chip b'); if(c.length<2||typeof S==='undefined'||!S) return; const a=String(S.coins), z=String(S.stars); if(c[0].textContent!==a) c[0].textContent=a; if(c[1].textContent!==z) c[1].textContent=z; }
setInterval(()=>{ try{ walletSync(); }catch(e){} },300);
/* 闪烁的按钮按同一个时钟对齐：重画、复制到主页上方那排，都不会从头闪，几个按钮一起闪 */
function pendPhase(el){ if(el) el.querySelectorAll('.pend').forEach(b=>b.style.animationDelay=-(performance.now()%1600)+'ms'); }
function renderShell(){
  { const bl=document.getElementById('backlink'); if(bl) bl.hidden=!window.__POKEFARM_SYNC; }   /* 「回到 Console」放在侧边栏最下面，只在 Console 里显示（Kris 2026-10-27） */
  { const h=HEROES.find(x=>x[0]===S.hero)||HEROES[0], tl=S.tl||1, need=tl<100?tneed(tl):1, pct=tl<100?Math.min(100,(S.tx||0)/need*100):100;
    $('#wallet').innerHTML=`<button type="button" class="tprof${tab==='card'?' on':''}" id="tchip" title="点开训练家卡片" aria-label="训练家卡片，训练家等级 ${tl}"><img src="data:image/png;base64,${TCIMG[h[0]]}" alt=""><span class="tinfo"><b>${CONSOLE_USER.name}</b><span class="tlv">训练家 Lv <em>${tl}</em></span><span class="bar txp"><i style="width:${pct}%"></i></span><small>${tl<100?`${S.tx||0} / ${need} 经验`:'已满级'}</small></span></button><div class="tres"><span class="chip" title="金币">${coinIcon(18)} <b>${S.coins}</b></span><span class="chip" title="星尘">${starIcon(18)} <b>${S.stars}</b></span></div>`; }
  const g=tab==='card'?['','',[]]:groupOf(tab), wildN=S.wild?wildField().length:0, PEND=pendingOf(); PENDSIG=JSON.stringify(PEND);
  $('#nav').innerHTML=GROUPS.filter(x=>x[0]!=='dev'||!window.__POKEFARM_SYNC).map(([k,n,ts])=>`${(()=>{ const x=ts.reduce((a,t)=>a+(PEND[t]||0),0)+(k==='adv'?wildN:0);   /* 上面这排不显示数字，有待处理的按钮闪烁（Kris 2026-11-19） */
    return `<button role="tab" aria-selected="${k===g[0]}" data-grp="${k}"${x?` class="pend" aria-description="有 ${x} 项待处理"`:''}><span class="ni" aria-hidden="true">${pxIcon(k)}</span><span class="nl">${n}</span></button>`; })()}`).join(''); pendPhase($('#nav'));
  const sub=$('#subnav'); sub.hidden=g[2].length<2;
  /* 宝可梦中心在这一排最右边：没有数字时也先留一个空位，数字出现 / 消失时分页条不会变宽变窄（Kris 2026-11-19） */
  sub.innerHTML=g[2].length<2?'':g[2].map(k=>{ const bossN=k==='boss'?(S.bosses||[]).length+(PARTY.invites||[]).length+(PEND.boss||0):0;
    const nb=k==='boss'?(bossN?` <span class="nbadge">${bossN}</span>`:''):k==='wild'?(wildN?` <span class="nbadge">${wildN}</span>`:''):PEND[k]?` <span class="nbadge" aria-label="${PEND[k]} 项待处理">${PEND[k]}</span>`:'';
    const hold=!nb&&k==='pcenter'?' <span class="nbadge nbhold" aria-hidden="true"></span>':'';
    return `<button role="tab" aria-selected="${k===tab}" data-tab="${k}">${TABNAME[k]}${nb||hold}${(FEAT[k]||0)>(S.tl||1)?` <small class="muted">Lv${FEAT[k]} 开放</small>`:''}</button>`; }).join('');
}
function go(t){ if(!TABNAME[t]) t='ranch'; if(t==='card'&&tab!=='card') cardFrom=tab; tab=t; if(t!=='card') lastSub[groupOf(t)[0]]=t; try{localStorage.setItem('ose.ranch.sub',JSON.stringify(lastSub))}catch(e){} if(location.hash!=='#'+t) history.replaceState(null,'','#'+t); render(); window.scrollTo({top:0}); }
/* 道馆、四天王、传奇训练家、对战的列表很长：放进固定高度的框里滚动，
   道馆和传奇训练家多一个「只看还没打赢的」（Kris 2026-10-24） */
let hideDone=(()=>{ try{ return localStorage.getItem('ose.ranch.hidedone')==='1'; }catch(e){ return false; } })();
function capLists(){
  if(!['arena'].includes(tab)) return;   /* 道馆、四天王、传奇训练家直接全部显示，不用框起来滚动（Kris 2026-10-29） */
  const list=document.querySelector('#main .panel>.list'); if(!list) return;
  list.classList.add('capped');
}
/* ---- 各页版面整理（Kris 2026-10-25）：只搬动画好的元素、加摘要，不改任何资料和规则 ---- */
/* 2026-12-27：改成在新内容上先整理（polishShape），再和画面对比着改，不整页重画；对战页的页内分页按钮改成整页统一处理 */
function polish(){ const P=document.querySelector('#main>.panel'); if(!P||P.dataset.pz) return; polishShape(document.getElementById('main')); }
function polishShape(root){
  const P=[...root.children].find(e=>e.matches&&e.matches('.panel')); if(!P) return; P.dataset.pz='1';
  if(tab==='arena'&&typeof mgcCard==='function'&&!P.querySelector('#mgccard')) P.insertAdjacentHTML('beforeend',mgcCard());   /* 超级进化挑战那块原本画完才加进来：先放进新内容，页内分页才算得到它 */
  const cards=[...P.children].filter(c=>!c.matches('[data-sb],[data-pzar]'));
  const two=(left,right,cls)=>{ const g=document.createElement('div'); g.className='pz-two '+(cls||''); const a=document.createElement('div'), b=document.createElement('div'); a.className=b.className='pz-col'; left.forEach(x=>a.appendChild(x)); right.forEach(x=>b.appendChild(x)); g.append(a,b); return g; };
  const fold=(list,items,label)=>{ if(!items.length) return; const d=document.createElement('details'); d.className='pz-fold'; d.innerHTML=`<summary>${label}（${items.length}）</summary>`; const l=document.createElement('div'); l.className='list'; items.forEach(x=>l.appendChild(x)); d.appendChild(l); list.after(d); };
  if(tab==='team'){
    const slots=P.querySelector('.slots'); if(slots) slots.classList.add('pz-slots');
    const ms=S.team.map(mon).filter(Boolean); if(false&&ms.length&&cards[0]){
      const ty={}; ms.forEach(m=>{ [SP[m.id][2],SP[m.id][8]].filter(Boolean).forEach(t=>ty[t]=(ty[t]||0)+1); });
      const avg=Math.round(ms.reduce((a,m)=>a+m.lv,0)/ms.length), busy=ms.filter(m=>isBusy(m)).length;
      cards[0].insertAdjacentHTML('beforeend',`<div class="pz-sum"><span>平均 <b>Lv${avg}</b></span><span>最高 <b>Lv${Math.max(...ms.map(m=>m.lv))}</b></span>${busy?`<span class="warn">${busy} 只派遣中，不能出战</span>`:''}<span class="tys">${Object.keys(ty).map(t=>`<i style="background:${TYC[t]||'#aaa'}">${t}${ty[t]>1?' ×'+ty[t]:''}</i>`).join('')}</span></div>`); }
  }
  // 对战页四块（NPC / 玩家 / 我的阵容 / 双打）原本叠成 2,300px 的长页：改成页内分页，一次看一块
  if(tab==='arena'&&cards.length>=2){
    const names=cards.map(c=>{ const h=c.querySelector('h2'); return h?h.textContent.replace(/（.*$/,'').trim():'更多'; });
    let cur=0; try{ cur=Math.min(cards.length-1,+localStorage.getItem('ose.ranch.arenaTab2')||0); }catch(e){}
    let bar=P.querySelector(':scope > .pz-seg[data-pzar]'); if(!bar){ bar=document.createElement('div'); bar.className='pz-seg'; bar.setAttribute('role','tablist'); bar.setAttribute('data-pzar','1'); }   /* 已经有分页列：沿用、对比着改 */
    bar.innerHTML=names.map((n,i)=>`<button role="tab" data-ar="${i}" aria-selected="${i===cur}">${n}</button>`).join('');
    if(bar.nextElementSibling!==cards[0]) P.insertBefore(bar,cards[0]);
    const show=i=>{ cards.forEach((c,j)=>c.hidden=j!==i); bar.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',j===i)); };
    show(cur);
    P.querySelectorAll('.card>.list').forEach(l=>l.classList.add('pz-cap'));
  }
  if(tab==='card'&&cards.length>=2&&innerWidth>=1000){ cards.forEach(c=>c.remove()); P.appendChild(two([cards[0]],cards.slice(1),'tc')); }
  /* 特别任务：全部直接展示，不折叠、不框起来滚动（Kris 2026-10-27） */
  if(tab==='explore'){ const lists=[...P.querySelectorAll('.card>.list')], map=lists[lists.length-1]; if(map&&lists.length>1){ const locked=[...map.children].filter(it=>/训练家 Lv\d+ 开放/.test(it.textContent)); fold(map,locked,'还没开放的地点'); } }
  // 全地图：颜色说明从一长段文字改成一排图例
  if(tab==='map'&&cards[0]){ const t=cards[0].querySelector(':scope>.muted'); if(t&&/紫色是各个地区/.test(t.textContent)){ const lv=(t.textContent.match(/你是训练家 Lv\d+/)||[''])[0];
      t.innerHTML=`点一个地点会弹出介绍窗口，再点「前往」。${lv?lv+'。':''}<span class="pz-legend"><span><i style="background:#8a63d2"></i>地区（道馆、四天王）</span><span><i style="background:#3f8a6b"></i>地图探索</span><span><i style="background:#7fb857"></i>牧场、农场、矿洞等</span><span><i style="background:#5ba0d8"></i>对战场</span><span><i style="background:#7a6a55"></i>野外区域（写着这一批有几只）</span><span><i style="background:#e0a84a"></i>城镇（商场等）</span><span><i style="background:#d8473a"></i>世界 Boss</span><span><i style="background:#9aa4ae"></i>等级还不够</span></span>`; } }
}
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('#main [data-pzar] [data-ar]'); if(!b) return; const P=b.closest('.panel'), bar=b.closest('.pz-seg'), i=+b.dataset.ar;
  const cards=[...P.children].filter(c=>!c.matches('[data-sb],[data-pzar]')); cards.forEach((c,j)=>c.hidden=j!==i); bar.querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-selected',j===i)); try{localStorage.setItem('ose.ranch.arenaTab2',i)}catch(x){} });
/* 版面整理的页面：画的时候先在新内容上整理好 */
['rTeam','rCard','rExplore','rMap'].forEach(n=>{ const f=window[n]; if(typeof f!=='function') return; window[n]=function(){ window.__mPre=polishShape; try{ return f.apply(this,arguments); } finally{ window.__mPre=null; } }; });
function render(){ if(tab==='pr') tab='ranch';   /* PR 奖励页已移除 */ if(window.__POKEFARM_SYNC&&(tab==='devtools'||tab==='devfx'||tab==='digi')) tab='ranch'; if(NODIGI&&tab==='digi') tab='ranch'; if(tab!=='team') tsel=null; renderShell(); stopRanch(); if(!S.chosen){ $('#nav').innerHTML=''; document.querySelectorAll('.hmtop .hmnav').forEach(x=>x.innerHTML='');   /* 还没选初始宝可梦：上面的大类按钮也不显示（关掉详情会 render，原来会冒出来） */ rStarter(); save(); return; } try{ ({diary:rDiary,ranch:rRanch,team:rTeam,box:rBox,daily:rDaily,cm:rCM,urg:rUrg,nursery:rNursery,pcenter:rCenter,gacha:rGacha,wild:rWild,arena:rArena,gym:rGym,e4:rE4,legend:rLegend,lgc:rLgc,ttm:rTtm,evil:rEvil,bag:rBag,chest:rChest,craft:rCraft,shop:rShop,dex:rDex,card:rCard,locked:rLocked,farm:rFarm,explore:rExplore,sq:rSQ,ms:rMS,lab:rLab,mine:rMine,fish:rFish,fossil:rFossil,boss:rBoss,auction:rAuction,trade:rTrade,map:rMap,rank:()=>{ if(typeof window.rRank==='function') rRank(); },guide:rGuide,devtools:rDevTools,devfx:rDevFx,digi:rDigi})[(FEAT[tab]||0)>S.tl?'locked':tab](); }catch(e){ console.error(e); $('#main').innerHTML='<section class="panel"><div class="card"><h2>这一页出错了</h2><div class="muted">页面：'+tab+'<br>错误：'+String(e&&e.message||e)+'</div></div></section>'; } capLists(); polish(); save(); learnPrompt(); evoPrompt(); }
/* 某一页出错时不要卡在上一页的内容上：显示提示，其他页面还能照常点（Kris 2026-10-27） */
{ const _render=render; render=function(){ try{ return _render.apply(this,arguments); }catch(e){ console.error(e); try{ $('#main').innerHTML=`<section class="panel"><div class="card"><h2>这一页出错了</h2><div class="muted">${String(e&&e.message||e)}。换一页再回来试试；如果一直这样，把这行字告诉我。</div></div></section>`; }catch(x){} } }; }
/* 上面的大分类按钮每次都回到固定的第一页（Kris 2026-12-23）：主页→主页、宝可梦→队伍、每日→签到 / 任务、珍宝阁→活动·神兽、冒险→野外、对战→对战、牧场→地图探索、培养→培育中心、排行榜→段位、背包→背包、商场→商场、指南→新手入门（2026-12-24 加牧场、培养） */
$('#nav').onclick=e=>{const b=e.target.closest('[data-grp]'); if(!b) return; const g=GROUPS.find(x=>x[0]===b.dataset.grp);
  if(g[0]==='gacha') gTab='ev1'; if(g[0]==='rank'){ try{ localStorage.setItem('ose.ranch.rk','rating'); }catch(err){} if(window.__rkReset) window.__rkReset(); } if(g[0]==='guide'){ guideTab='start'; try{ localStorage.setItem('ose.ranch.guide','start'); }catch(err){} }
  go(g[2][0]); };
$('#wallet').onclick=e=>{ if(e.target.closest('#tchip')) go(tab==='card'?cardFrom:'card'); };
$('#subnav').onclick=e=>{const b=e.target.closest('[data-tab]'); if(b) go(b.dataset.tab)};
// 方向键在同一排分页之间移动
['#nav','#subnav'].forEach(sel=>$(sel).addEventListener('keydown',e=>{ if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft') return; const bs=[...$(sel).querySelectorAll('button')], i=bs.indexOf(document.activeElement); if(i<0) return; const n=bs[(i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length]; n.click(); const again=[...$(sel).querySelectorAll('button')][bs.indexOf(n)]; if(again) again.focus(); e.preventDefault(); }));
// 网址记住目前的分页，重新整理也停在同一页
if(location.hash.length>1&&TABNAME[location.hash.slice(1)]) tab=location.hash.slice(1); if(tab!=='card') lastSub[groupOf(tab)[0]]=tab;
window.addEventListener('hashchange',()=>{ const t=location.hash.slice(1); if(TABNAME[t]&&t!==tab) go(t); });
// 原型说明看过可以关掉
try{ if(localStorage.getItem('ose.ranch.note')==='off') $('#protonote').hidden=true; }catch(e){}
$('#notex').onclick=()=>{ $('#protonote').hidden=true; try{localStorage.setItem('ose.ranch.note','off')}catch(e){} };

/* ---------- habitats ---------- */
const expMult=m=>1;
const HOUR=3600e3;

/* ---------- tags, duplicates, exchange ---------- */
const dupCount=id=>S.mons.filter(x=>x.id===id).length;
/* 「重复」只有一个定义（Kris 2026-11-02）：同一种类里，异色和普通各自只保留最好的一只（等级高的，同级看经验），其余是重复；性别不分开算。标签、一键兑换、单只兑换都用它 */
let DUPC=null;
const dupBest=()=>{ const n=S.mons.length, t=Date.now(); if(DUPC&&DUPC.n===n&&t-DUPC.t<50) return DUPC.b;
  const b={}; S.mons.forEach(m=>{ const k=m.id+(m.shiny?'s':''), sc=m.lv*1e6+m.exp, o=b[k]; if(!o||sc>o.sc) b[k]={uid:m.uid,sc}; }); DUPC={n,t,b}; return b; };
const isDup=m=>dupBest()[m.id+(m.shiny?'s':'')].uid!==m.uid;
function tagsOf(m){ const t=[]; if(inAnyTeam(m.uid)) t.push('队伍');   /* 不管在哪个队伍里都带「队伍」标签 */ if(m.fav) t.push('最爱'); if(isBusy(m)) t.push(typeof reinHeld==='function'&&reinHeld(m)?'合体中':'派遣中'); t.push(SP[m.id][2]+'系'); if(SP[m.id][8]) t.push(SP[m.id][8]+'系'); if(m.shiny) t.push('异色'); t.push(RARN[SP[m.id][3]]); if(canEvo(m)) t.push('可进化'); if(isDup(m)) t.push('重复'); (m.tags||[]).forEach(x=>t.push(x)); return t; }
const XCH={1:{exp:60,coins:50,stars:2,items:{berry:3}},2:{exp:150,coins:150,stars:6,items:{berry:2,candy:1}},3:{exp:400,coins:500,stars:20,items:{candy:3,_evo:1}},4:{exp:1500,coins:2000,stars:80,items:{candy:8,_evo:2}}};
function xchReward(m,kind){ const x=XCH[SP[m.id][3]], k=m.shiny?3:1;
  if(kind==='exp') return {exp:Math.round(x.exp*(1+m.lv/50)*k)}; if(kind==='coins') return {coins:x.coins*k}; if(kind==='stars') return {stars:x.stars*k};
  const items={}; for(const [key,n] of Object.entries(x.items)){ if(key==='_evo'){ for(let i=0;i<n*k;i++){ const e=rndEvoItem(); items[e]=(items[e]||0)+1; } } else items[key]=n*k; } return {items}; }
function xchText(m,kind){ const x=XCH[SP[m.id][3]], k=m.shiny?3:1;
  if(kind==='exp') return `经验 +${Math.round(x.exp*(1+m.lv/50)*k)}（队伍每只都有）`; if(kind==='coins') return `金币 +${x.coins*k}`; if(kind==='stars') return `星尘 +${x.stars*k}`;
  return '道具：'+Object.entries(x.items).map(([key,n])=>key==='_evo'?`随机进化道具 ×${n*k}`:`${ITEMS[key][0]} ×${n*k}`).join('，'); }
/* 奖励里的经验：队伍里每一只宝可梦各得 n（Kris 2026-10-27，原来只给队长）；队伍是空的就给队长 / 第一只 */
function teamExp(n){ let L=(S.team||[]).map(mon).filter(Boolean); if(!L.length){ const m=mon(S.lead)||S.mons[0]; L=m?[m]:[]; } const ups=[]; L.forEach(m=>{ const o=m.lv; addExp(m,n); if(m.lv>o) ups.push(`${nameOf(m)} 升到 Lv${m.lv}`); }); return {n:L.length,txt:`队伍 ${L.length} 只宝可梦各 +${n} 经验`+(ups.length?`（${ups.join('、')}！）`:'')}; }
function applyXch(r){ if(r.exp) teamExp(r.exp); give(r); }
function dupCands(){ return S.mons.filter(m=>isDup(m)&&!m.fav&&!inAnyTeam(m.uid)); }
let xchConfirm='';
function removeMons(uids){ const set=new Set(uids); S.mons=S.mons.filter(m=>!set.has(m.uid)); S.team=S.team.filter(u=>!set.has(u)); S.teams.forEach((t,i)=>{ if(i===S.ti) t.u=S.team; else t.u=t.u.filter(u=>!set.has(u)); }); }
/* 数量提醒（Kris 2026-11-05）：一个存档里有 4 万只宝可梦，页面卡、存档快满。超过 MON_WARN 只在箱子 / 抽卡 / 培育页顶上提醒；超过 MON_WARN 且存档接近 SAVE_GUARD 时，抽宝可梦和孵蛋先拦住。清理用箱子里的「兑换重复宝可梦」 */
const MON_WARN=2000, SAVE_GUARD=6*1024*1024;
/* 箱子上限：一开始 2000 只，满了就不能抽卡、不能抓宝可梦（Kris 2026-11-05）；可以用金币扩充，每次 +500（Kris 2026-12-29）：第 1 次 20,000，之后每次多 20,000，最多 10 次到 7000 只（再多页面会卡、存档会太大） */
const CAP_BASE=2000, CAP_STEP=500, CAP_MAXN=10, capN=()=>Math.min(CAP_MAXN,Math.max(0,S.capN|0)), monCap=()=>CAP_BASE+CAP_STEP*capN(), capCost=()=>20000*(capN()+1);
const capBtn=cls=>capN()>=CAP_MAXN?'':`<button type="button" class="btn alt ${cls||''}" data-boxup title="用金币扩充箱子">＋${CAP_STEP} 空位</button>`;
function boxUp(){ if(capN()>=CAP_MAXN) return toast(`箱子已经扩充到最大（${monCap().toLocaleString()} 只）`); const c=capCost(), a=monCap(), ok=S.coins>=c;
  showRes({title:'扩充箱子',body:`<div class="bxup"><div class="bxupn"><b>${a.toLocaleString()}</b><span>→</span><b class="n">${(a+CAP_STEP).toLocaleString()} 只</b></div><div class="bxupc">${coinIcon(18)} ${c.toLocaleString()} <small class="${ok?'muted':'no'}">持有 ${S.coins.toLocaleString()}${ok?'':'，金币不够'}</small></div><div class="muted">每次 +${CAP_STEP} 个空位，永久有效。已扩充 ${capN()} / ${CAP_MAXN} 次，价格每次多 20,000。</div></div>`,noX:1,
    actions:[['取消',()=>{ $('#gpop').hidden=true; },'alt'],['购买',()=>{ if(!pay(c)) return; S.capN=capN()+1; save(); $('#gpop').hidden=true; toast(`箱子扩充到 ${monCap().toLocaleString()} 只（金币 -${c.toLocaleString()}）`); refresh(); }]]});
  if(!ok){ const b=[...document.querySelectorAll('#gpop button')].find(x=>x.textContent.trim()==='购买'); if(b) b.disabled=true; } }
document.addEventListener('click',e=>{ if(e.target.closest('[data-boxup]')) boxUp(); });
const monCnt=()=>S.mons.filter(m=>!m.test).length, capMsg=()=>`箱子满了（${monCnt()} / ${monCap()} 只），先到「我的宝可梦 → 回收中心」兑换重复的，或用金币扩充箱子`;
const monBar=()=>{ const n=monCnt(); return n<monCap()*.9?'':`<div class="card" id="monbar" style="border-color:#d8473a"><b>${n>=monCap()?'箱子满了':'箱子快满了'}（${n} / ${monCap()} 只）</b><div class="muted">${n>=monCap()?'满了就不能抽卡、不能抓宝可梦。':`还能放 ${monCap()-n} 只，满了就不能抽卡、不能抓宝可梦。`}可以到「我的宝可梦 → 回收中心」清理，或用金币扩充。</div>${capBtn('bxupb')}</div>`; };
function monGuard(){ if(S.mons.length<MON_WARN) return ''; const sz=JSON.stringify(S).length; return sz>=SAVE_GUARD?`存档快满了（${(sz/1048576).toFixed(1)} MB），先到「箱子」兑换一些重复的宝可梦再抽 / 孵蛋`:''; }
const xCfg={n:1,rar:0,g:'',fin:true},   /* fin：只保留最终形态，默认开（Kris 2026-12-28 建议） */ SAVE_XKEEP=m=>!!(m.fav||m.test||inAnyTeam(m.uid)||isBusy(m)||m.held||m.ms||m.sig||S.lead===m.uid);
/* 批量兑换重复宝可梦（Kris 2026-11-05）：每种（异色和普通分开）保留等级最高的 N 只，其余的重复宝可梦按稀有度换奖励；可以只选某个稀有度，默认全部稀有度。
   队伍、最爱、派遣 / 培育中、带着道具的不会被换掉 */
function dupCandsX(){ const keep=Math.max(1,Math.min(99,Math.floor(+xCfg.n)||1)), g={}, L=[]; S.mons.forEach(m=>{ const k=m.id+(m.shiny?'s':''); (g[k]=g[k]||[]).push(m); });
  const ok=m=>!SAVE_XKEEP(m)&&!(xCfg.rar&&Math.min(4,SP[m.id][3]||1)!==xCfg.rar)&&!(xCfg.g&&gOf(m)!==xCfg.g);
  for(const k in g) g[k].sort((a,b)=>((b.fav?1:0)-(a.fav?1:0))||(b.lv-a.lv)||((b.exp||0)-(a.exp||0))).slice(keep).forEach(m=>{ if(ok(m)) L.push(m); });
  if(xCfg.fin){ const inL=new Set(L.map(m=>m.uid)), shOwn=new Set(S.mons.filter(m=>m.shiny).map(m=>m.id)); S.mons.forEach(m=>{ if(!inL.has(m.uid)&&xNotFinal(m.id)&&(!m.shiny||xFinals(m.id).some(i=>shOwn.has(i)))&&ok(m)) L.push(m); }); }   /* 只保留最终形态（Kris 2026-12-28）：还能进化的（第一、第二形态）全部回收，一只也不留；异色分开算：同一系有异色的最终形态，异色的前面形态才回收，没有就留着（Kris 2026-12-29）；受保护的照样不换 */
  return L; }
const xNotFinal=id=>(EVO[id]||[]).some(e=>SP[e.to]);
const xFinals=(id,seen=new Set())=>{ if(seen.has(id)) return []; seen.add(id); const k=(EVO[id]||[]).filter(e=>SP[e.to]); return k.length?k.flatMap(e=>xFinals(e.to,seen)):[id]; };   /* 这一只往后能进化到的所有最终形态 */
const rBoxKeep=()=>{ const y=window.scrollY; rBox(); window.scrollTo(0,y); };   /* 在箱子下面的卡片里选了东西重画时，停在原来的位置，不跳回顶部（Kris 2026-11-05） */

/* ---------- ranch ---------- */
let ranch=null, sel=null, monOpen=false, monCtx=[];
/* 首页「下一步」+ 世界 Boss 条（v2 设计稿；按钮逻辑沿用现有页面） */
function heroHtml(){ questsFor(); const now=Date.now(), done=S.checkin.last===today(), qs=S.quests||[], qn=qs.filter(q=>q.h>=q.n&&!q.c).length, qd=qs.filter(q=>q.c).length, st=tcStars().n, bs=(S.bosses||[]).filter(b=>!(b.kind==='p0'&&st<1)), b=bs.find(x=>!x.def)||bs[0]||(S.bosses||[])[0], wn=(S.wild||[]).length, P=pendingOf();
  let cta; if(!done) cta=['去签到','今天还没签到，连续签到有宝箱','daily']; else if(qn) cta=['领取任务奖励',`有 ${qn} 个任务可以领`,'daily']; else if(P.explore) cta=['领取探索奖励',`${P.explore} 支探索队回来了`,'explore']; else if(P.mine) cta=['领取矿洞收获',`${P.mine} 支矿工队挖完了`,'mine']; else if(P.farm) cta=['去农场收获',`${P.farm} 块地成熟了`,'farm']; else if(b&&!(b.kind==='p0'&&st<1)) cta=[b.def?'去投球捕捉':'挑战世界 Boss',`${SP[bossSp(b)][0]} Lv${b.lv}`,'boss']; else if(wn) cta=['去抓野生宝可梦',`草地里有 ${wn} 只`,'wild']; else if(S.stars>=10) cta=['去抽宝可梦',`星尘 ${S.stars}`,'gacha']; else cta=['去地图探索','看看有什么新发现','explore'];
  const leg=b&&b.kind==='p0';
  const boss=b?`<img src="${spf(bossSp(b),b.shiny)}" alt=""><div style="min-width:0"><div class="muted">世界 Boss</div><b class="bn">${SP[bossSp(b)][0]}</b> <span class="tag ${leg?'r4':'r3'}">${leg?'传说':'超稀有'}</span><div class="muted">Lv${b.lv} · ${b.def?'已击败，':''}<span data-bl2="${b.expire}">${fmtT(b.expire-now)}</span> 后离开</div></div><button class="btn red" data-jump="boss">去看看</button>`:`<div style="min-width:0"><div class="muted">世界 Boss</div><b class="bn">现在没有世界 Boss</b><div class="muted">${LIVE()?'监控有告警的时候会出现':'每小时整点刷新'}</div></div>`;
  return `<div class="hero"><div class="card next"><div class="muted">下一步</div><button class="btn big" data-jump="${cta[2]}">${cta[0]} →</button><div class="muted">${cta[1]}</div><div class="hchips"><span class="${done?'ok':''}">${done?'✓':'○'} 签到</span><span class="${qd===qs.length&&qs.length?'ok':''}">任务 ${qd}/${qs.length}</span><span>野生 ${wn}</span></div></div><div class="card bossbar ${leg?'leg':''}">${boss}</div></div>`; }
document.addEventListener('click',e=>{ const j=e.target.closest('[data-jump]'); if(j) go(j.dataset.jump); });
setInterval(()=>{ const n=Date.now(); document.querySelectorAll('[data-bl2]').forEach(e=>{ e.textContent=fmtT(Math.max(0,+e.dataset.bl2-n)); }); document.querySelectorAll('[data-ring]').forEach(e=>e.style.setProperty('--p',Math.max(0,Math.min(100,(+e.dataset.ring-n)/HOUR*100)))); },1000);
/* 牧场全景（Kris 2026-10-28）：一张整图，每个设施是图上可点的一块，点了去对应的页面；图里不画宝可梦 */
const RANCH_W=1536, RANCH_H=1024;
const RANCH_SPOTS=[
  {k:'mine',n:'矿洞',x:170,y:10,w:400,h:210,go:'mine',feat:'mine'},
  {k:'fish',n:'鱼池',x:880,y:30,w:590,h:260,go:'fish',feat:'fish'},
  {k:'farm',n:'农场',x:60,y:340,w:420,h:310,go:'farm',feat:'farm'},
  {k:'center',n:'牧场中心',x:630,y:300,w:290,h:200,go:'box'},
  {k:'fossil',n:'化石复原中心',x:1035,y:355,w:450,h:240,go:'fossil',feat:'fossil'},
  {k:'nursery',n:'培育中心',x:1140,y:580,w:240,h:210,go:'nursery',feat:'nursery'}];
function rRanch(){
  const L=S.tl||1;
  $('#main').innerHTML=`<section class="panel">${heroHtml()}<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">牧场</h2><button class="btn" data-rgo="map" style="display:inline-flex;align-items:center;gap:6px">${pxIcon('map')}<span>打开全地图</span></button></div><div class="rmap" style="margin-top:10px"><img src="${RANCH_MAP_SRC}" alt="牧场全景"><button type="button" class="rmapbtn" data-rgo="map" aria-label="打开全地图">${pxIcon('map')}<span>全地图</span></button>${RANCH_SPOTS.map(h=>{ const lock=h.feat&&(FEAT[h.feat]||0)>L; return `<button type="button" class="rspot ${lock?'lock':''}" data-rgo="${h.go}" aria-label="${h.n}${lock?`（训练家 Lv${FEAT[h.feat]} 开放）`:''}" title="${h.n}${lock?` · 训练家 Lv${FEAT[h.feat]} 开放`:''}" style="left:${(h.x/RANCH_W*100).toFixed(2)}%;top:${(h.y/RANCH_H*100).toFixed(2)}%;width:${(h.w/RANCH_W*100).toFixed(2)}%;height:${(h.h/RANCH_H*100).toFixed(2)}%">${lock?`<span>Lv${FEAT[h.feat]} 开放</span>`:''}</button>`; }).join('')}</div><div class="muted" style="margin-top:6px">点地图上的设施进去：矿洞、鱼池、农场、化石复原中心、培育中心；牧场中心是你的宝可梦们。右上角的「全地图」可以打开整张地图。</div></div></section>`;
  document.querySelectorAll('[data-rgo]').forEach(b=>b.onclick=()=>go(b.dataset.rgo));
}
function stopRanch(){ if(ranch&&ranch.stop) ranch.stop(); }

});
