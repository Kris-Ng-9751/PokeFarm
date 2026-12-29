# 游戏代码

游戏的程序都在这里，按内容分成小文件，点进去就能看。样式和画面骨架在上一层的 `game.html`。

这些文件是每次更新时自动拆出来的，直接改这里会在下次更新时被盖掉。

| 文件 | 内容 | 大小 |
|---|---|---|
| [01-data.js](01-data.js) | 宝可梦、招式、进化等基本资料；等级上限 | 36 KB |
| [02-core.js](02-core.js) | 存档、队伍、经验、每日任务生成、道具掉落 | 55 KB |
| [03-layout.js](03-layout.js) | 画面框架：导航、换页、整体重画 | 44 KB |
| [04-pokemon.js](04-pokemon.js) | 宝可梦页：战斗配置、详情、盒子、回收中心 | 93 KB |
| [05-training.js](05-training.js) | 队伍属性分析、进化、学技能、培育中心 | 64 KB |
| [06-daily-gacha.js](06-daily-gacha.js) | 选初始宝可梦、签到、抽宝可梦 | 65 KB |
| [07-wild.js](07-wild.js) | 野外、遭遇；战斗里的天气和特性加成 | 40 KB |
| [08-battle.js](08-battle.js) | 单打战斗：画面、状态、对手怎么出招 | 66 KB |
| [09-movefx-a.js](09-movefx-a.js) | 招式特效（一）：蓄力、龙系、飞行系等 | 146 KB |
| [10-movefx-b.js](10-movefx-b.js) | 招式特效（二）：电系、水系、火系等 | 135 KB |
| [11-battle-result.js](11-battle-result.js) | 战斗：扣血、大招、换人、胜负、获得经验；制作、携带道具 | 78 KB |
| [12-bag.js](12-bag.js) | 宝箱、背包、技能机器 | 59 KB |
| [13-shop.js](13-shop.js) | 商场、出售 | 37 KB |
| [14-gym.js](14-gym.js) | NPC、道馆、四天王、传奇训练家 | 58 KB |
| [15-challenge.js](15-challenge.js) | 传说宝可梦挑战、霸主挑战、讨伐战 | 59 KB |
| [16-dex.js](16-dex.js) | 图鉴 | 38 KB |
| [17-farm.js](17-farm.js) | 农场、地图探索 | 24 KB |
| [18-doubles.js](18-doubles.js) | 双打战斗 | 80 KB |
| [19-quests.js](19-quests.js) | 特别任务、研究所、紧急任务 | 78 KB |
| [20-ranch.js](20-ranch.js) | 矿洞、钓鱼、化石、牧场总览、顶上的分页卡片 | 155 KB |
| [21-worldboss.js](21-worldboss.js) | 野外与世界 Boss、训练家卡片 | 76 KB |
| [22-trade.js](22-trade.js) | 拍卖、交换、段位、全地图、派遣 | 47 KB |
| [23-guide.js](23-guide.js) | 宝可梦选择弹窗、排行榜、游玩指南 | 100 KB |
| [24-popups.js](24-popups.js) | 获得奖励、抽道具、开宝箱等弹窗 | 65 KB |
| [25-devtools.js](25-devtools.js) | 日记、开发者工具 | 21 KB |
| [26-movefx-c.js](26-movefx-c.js) | 只更新有变化的部分；招式特效（三）：冲浪、天气、水系等 | 229 KB |
| [27-battle-extra.js](27-battle-extra.js) | 出场动画、特性特效、天气、携带道具 | 59 KB |
| [28-moves-more.js](28-moves-more.js) | 补全的招式、特殊规则、范围招式 | 110 KB |
| [29-forms.js](29-forms.js) | 基格尔德、奈克洛兹玛、太晶等形态变化；Boss 多阶段 | 172 KB |
| [30-movefx-d.js](30-movefx-d.js) | 招式特效（四）：重点招式、状态异常 | 122 KB |
| [31-movefx-e.js](31-movefx-e.js) | 招式特效（五）：龙、幽灵、岩石、飞行、地面系等 | 166 KB |
| [32-movefx-f.js](32-movefx-f.js) | 招式特效（六）：冰、恶、钢、妖精、格斗、电、火系等 | 161 KB |
| [33-movefx-g.js](33-movefx-g.js) | 招式特效（七）：水、草、超能力、一般系、Z 招式、极巨招式 | 268 KB |
| [34-sound.js](34-sound.js) | 叫声、音乐、宝可梦中心、训练家出场 | 77 KB |
| [35-digimon.js](35-digimon.js) | 数码宝贝页面（GitHub 版没有资料，不会显示） | 110 KB |
| [36-battle-items.js](36-battle-items.js) | 战斗里的特性、树果、携带道具效果 | 73 KB |
| [37-battle-polish.js](37-battle-polish.js) | 升级弹窗、战斗细节修正 | 55 KB |
| [38-extra.js](38-extra.js) | 超级进化挑战、传说挑战改版、标题画面 | 50 KB |
| [39-pvp.js](39-pvp.js) | 真人对战：房间、连线、队伍编辑 | 161 KB |
| [data-1.js](data-1.js) | 图片和大量数值资料（很长，不用看） | 1080 KB |
| [data-2.js](data-2.js) | 图片和大量数值资料（很长，不用看） | 690 KB |
| [data-3.js](data-3.js) | 图片和大量数值资料（很长，不用看） | 92 KB |
| [data-4.js](data-4.js) | 图片和大量数值资料（很长，不用看） | 1101 KB |
