# AGENTS.md — 微光驯灵录

给 AI 编码代理的项目说明。本文件随项目 Git 同步，DSH 会自动把根目录的 `AGENTS.md` 当作项目指令加载。
开始工作前先读本文件，并按任务需要读 `README.md` 与 `RULES.md` 的相关章节。

## 协作与回答偏好（用户指定，后续回答均遵守）

> 后续回答尽量减少不必要的验证，尽量缩短回复时间，不要开发五分钟验证半小时。开发完差不多就可以稍微验证。简单修改简单测，复杂修改关键测。如果要回写文档耗时也比较长，也尽量不要去回写文档。

## 项目是什么

- 《微光驯灵录》：单机、离线、纯静态网页的精灵收集养成回合制 RPG 原型（5v5 九宫格、7 种阵型、**80 条奥奇传说早期经典精灵线 / 154 个形态**、7 章 36 关）。本版是用户指定的非商业同人复刻：形态名/技能名/特效原文/官方立绘来自 100bt 早期图鉴，数值、五属性映射、关卡与技能动作适配为自拟。
- 没有构建步骤、没有第三方依赖、没有服务端：双击 `index.html`（或 `start.bat`）即可运行；也可在项目根目录运行
  `python -m http.server 8765 --bind 127.0.0.1` 后访问 `http://127.0.0.1:8765/`。
- `RULES.md` 是规则与验收的唯一口径；`README.md` 是功能清单与截图说明。两者冲突时以 `RULES.md` 为准，改动规则或数值时同步更新两份文档。
- 游戏存档在浏览器 `localStorage`，不在项目目录里，也不随 Git 同步。

## 目录与职责

| 路径 | 职责 |
|---|---|
| `index.html` | 入口；按顺序加载 `js/classic_data.js` → `js/core.js` → `js/art.js` → `js/map-art.js` → `js/music.js` → `js/ui.js`，以及 `styles.css` + 三个覆盖层样式。不要引入构建步骤或外部 CDN。 |
| `js/classic_data.js` | **生成数据**：80 条经典精灵线（154 个形态）的形态名、技能名/原文、五属性/原系、面板、技能动作、立绘路径、来源；由 `tools/build_classic_data.js` 生成。 |
| `js/core.js` | **规则内核**：读取 `classic_data.js`，负责关卡/星神/奖励、战斗模拟、养成、存档校验与迁移，导出 `AQ`。浏览器挂 `window.AQ`，Node 可 `require`。**不碰 DOM**。 |
| `js/ui.js` | **界面层**：渲染、官方立绘绘制（`assets/pets`）、战斗动画、弹窗、交互、localStorage 读写。依赖 `window.AQ`，不重复实现结算公式。 |
| `js/art.js` | Q 版程序化精灵绘制，仅在立绘缺失时作为兜底。 |
| `js/map-art.js` | 冒险世界地图、战斗背景、开始页背景（内联 SVG / CSS）。 |
| `js/music.js` | 8 首原创场景曲谱（开始页/冒险/精灵/编队/补给店/星神馆/普通战斗/首领战）与 Web Audio 实时合成、换曲、音量；Node 可 require 做曲谱校验。 |
| `styles.css` | 基础样式与 CSS 动画。 |
| `styles-aoki.css` / `styles-map.css` / `styles-classic.css` | 奥奇风主题覆盖层（只换皮，不改布局尺寸与核心动画） / 地图与战斗场景 / 官方立绘、待机动作、新效果弹道。 |
| `assets/pets/` | 154 张 256×256 官方图鉴立绘 + `manifest.json`。 |
| `assets/star-gods/` | 14 种紫色星神与 3 种星元（小/大/无敌）的 40×40 页游图标 + `manifest.json`。 |
| `tools/classic_ops.js` / `tools/build_classic_data.js` | 80 条线的技能动作表 / 数据生成器。 |
| `tools/normalize_facing.py` | 把原图朝左的 7 个形态水平翻转为统一朝右，写 `assets/pets/manifest.json` 的 `flippedForms` / `facing`。重新提取立绘后运行。 |
| `tools/orientation_check.js` | 朝向运行时回归：开始页/初始/图鉴/详情/编队/商店不镜像；战前敌方棋盘/战斗敌方/敌方切入/敌方残影镜像；当前 14 项。 |
| `ART_STYLE.md` | **画风与视觉验收口径**：色板、官方立绘与 AQ_ART 兜底、地图/战斗/开始页、UI 主题、动效、回归红线、扩展方式。 |
| `tests/test_core.js` | 规则回归测试（只用 Node 原生模块）。 |
| `tests/test_progression.js` | 三个初始精灵从新档自动打到第 36 关的数值冒烟。 |
| `tests/test_music.js` | 场景音乐曲谱完整性、拍号/速度和加载顺序的纯 Node 校验。 |
| `tools/browser_check.js` | 用 Edge/Chrome DevTools 协议走主要流程并截图。 |
| `tools/audio_check.js` | 真实鼠标手势解锁 AudioContext，逐场景验证音乐电平/换曲/音量与持久化（会清 localStorage，只用一次性配置）。 |
| `screenshots/` | 界面与流程截图（`browser_check.js` 默认会覆盖）。 |
| `README.md` / `RULES.md` | 功能与运行说明 / 规则基线。 |

## 运行与验证

用 Node 运行测试（本项目没有 `package.json`，不要 npm install）：

```powershell
node tests/test_core.js
node tests/test_progression.js
node tests/test_music.js
```

- 当前基线：`test_core.js` 为 **89 项通过**（含「热门精灵技能还原」9 项）；`test_music.js` **8 项通过**；`test_progression.js` 在 2026-12-23 按官方面板填数值后暂时失败（kula 第一章无法一次通过），战斗平衡/关卡数值待下一阶段调。改测试数量或平衡结果时，同步更新这里、README 和 RULES 的 1.8 节。
- 数据生成：修改 `tools/classic_ops.js`（技能动作）或 `log/roster_raw.json` 后运行 `node tools/build_classic_data.js` 重新生成 `js/classic_data.js` 与 `log/skills_review.md`；`js/classic_data.js` 是生成文件，不要手改。
- 本文件创建时使用 Node v24 验证通过。如果 PATH 里没有 `node`，用本机 Node 的绝对路径或 DSH 自带的 Node 运行时，不要为此引入 npm 依赖。
- 改了 `core.js` 就两个测试都跑；改了界面还要做浏览器检查：
  - 前置：本地静态服务 `127.0.0.1:8765`，Edge/Chrome 以 `--remote-debugging-port=9333` 启动，然后 `node tools/browser_check.js`。
  - 可用环境变量 `CDP_PORT`、`PAGE_URL`、`SHOT_DIR` 改调试端口、页面地址、截图目录。
  - 它会 `localStorage.clear()` 并默认覆盖 `screenshots/` 里的图。请用**一次性浏览器配置**，并把 `SHOT_DIR` 指到临时目录，别污染真实存档和已有截图。
  - 改了音乐/声音后另外跑 `node tools/audio_check.js`（同样只对一次性浏览器配置；它用 CDP 真实鼠标事件解决自动播放限制，并清空 localStorage，不截图）。
- 默认的 `prefers-reduced-motion: reduce` 场景也属于回归重点（见 RULES 1.9）：不要用全局 CSS 把动画压成 0 秒。

## 修改规则

1. **先读规则，小步修改**。`core.js` 约 2580 行、`ui.js` 约 2790 行，都是无模块的 IIFE 加内部函数；不要顺手大重构无关代码。技能动作改 `tools/classic_ops.js` 后重新生成，不要直接改 `js/classic_data.js`。
2. **规则只有一份实现**：数据、面板、战斗结算、养成公式都在 `core.js`；界面只展示，不另写公式。战前展示的掉落概率必须和判定共用同一份数据（`rareDropChances` / `bossDropChances` / `normalDropChances` 等）。
3. **保留公开接口**：`core.js` 末尾 return 的 `AQ.*` 同时被 `ui.js` 和测试使用。可以新增导出；改已有名字、签名或数据结构时要全局搜索调用点。
4. **随机可复现**：内核随机走 `mulberry32` / `hashSeed`，测试依赖固定种子。界面测试可用 `window.__AQ_FORCE_SEED` 固定种子（只在调试/测试时定义，不写进正式逻辑）。
5. **存档兼容**：存档 key 是 `AQ.SAVE_KEY`。改存档结构要同步 `migrateSave` / `validateSave` 并补迁移测试；别让旧存档失效。改动养成或数值后别只修新档路径。
6. **不要复活已移除的旧系统**（RULES 1.7、1.12、第 3 节）：升星、技能升级、旧天赋加点、星屑、技能书、天赋露；装备、性格；联网/PVP/充值等（本地金币「星愿扭蛋屋」按 RULES 1.14，无付费/联网）。立绘使用本地 `assets/pets/` 官方图鉴 PNG；场景/UI 装饰用 Canvas/SVG/CSS，音效用 Web Audio；不要引入网络请求、外部 CDN、外部字体或第三方依赖。技能动作表 `tools/classic_ops.js` 与 `log/roster_raw.json` 是数据源，改动后运行生成器。
7. **动效是核心体验**（RULES 1.9–1.10）：战斗按一招一式演出，我方在左、敌方在右；超杀切入、开场/收尾、浮字、弹窗对照表等表现要求不要破坏；弹窗和战前准备避免多余滚动条。
7.1 **画风红线**（`ART_STYLE.md` 第 7 节）：战前一屏无滚动、敌我九宫格尺寸/位置一致、成长弹窗无滚动条、战斗两侧顺序与近战位移可检测、`prefers-reduced-motion` 下核心动画仍播放。`styles-aoki.css` 只换皮；地图/开始页 SVG id 不可重复（开始页复用地图 defs 时保留 `aqm-`→`aqsm-` 替换）；官方立绘为主视觉，`js/art.js` 只在缺图/加载失败时兜底。
8. **界面文案全中文、尽量精简**：详细规则留在 `RULES.md`，游戏里只保留必要标签、数值、按钮与技能介绍。
9. 数据或平衡性改动要同步 `README.md` / `RULES.md` 中的数字与说明；测试通过后再算完成。
10. 不要把 `.tmp-*` 等临时目录或文件当成交付物；不要提交密钥、API 凭据或个人本机路径。

## 多设备 AI 协作

- 迁移步骤与可直接复制的提示词见 `DSH-设备同步指南.md`。项目文件通过共享 Git 仓库同步；开工前先 `git pull`（或 fetch 后 rebase），一台电脑一个任务一条分支，例如 `ai-pc1/功能名`。
- 两台电脑**不共享会话和上下文**：每边各开自己的会话。跨设备的“记忆”靠本文件、`README.md`/`RULES.md` 和 Git 历史。
- 两边同时开工前先约定各自改哪些文件。`core.js` 与 `ui.js` 都是大文件，尽量让同一时间只有一方改同一个文件；小步提交，及时合并，合并后重新跑测试。
- 完成后：`git status` 检查改动，跑对应测试，再提交。提交信息写清“改了什么 + 为什么 + 验证结果”。

## 交接记录

每完成一次非平凡任务，在下面追加一条（最新的放最上面），让另一台设备的 AI 能快速接手。
格式：`YYYY-MM-DD｜改动摘要｜验证命令与结果｜遗留问题/下一步`。保持简短，不写流水账。

- 2026-12-26｜**关卡扫荡（每关独立）**：`core.js` 新增 `SWEEP_DAILY_LIMIT=10`、`isChapterCleared`、`sweepUsed/sweepRemaining/sweepChapterStatus/sweepStage` 与 `sweep:{date,used}` 及迁移——通关整章后**每关**每日 10 次、按本地日重置；`sweepStage` 等同 `grantVictory` 重复奖励+同一稀有掉落+上阵经验，不改 `cleared`。`ui.js` 编队/布阵页底部「关卡扫荡」面板按章节列出每一关，**每关自己的「扫荡」按钮与剩余次数**；战前准备操作栏也有当前关「扫荡 · 今日剩余 N 次」。点某关的扫荡只扫该关：自动连续扫荡，每 800ms 一次竖向追加结果，可停止/Esc，停止与扫完都显示产物合计/升级；`closeModal/switchTab/keydown` 管理 timer。新增 `styles-sweep.css`、`tests/test_sweep.js`，`browser_check.js` 末尾断言关卡按钮→一次/0.8s→停止→再扫完。｜`test_sweep.js` 9 项通过；`browser_check.js` 全流程通过。｜RULES 1.15/README 已同步。
- 2026-12-26｜**星愿扭蛋屋（含扭蛋动画）**：`core.js` 新增 GACHA_POOL（权重 10000：宠物1.5%/紫神4.5%/星元20%/道具30%/金币44%）、单抽50/十连450、无保底、每抽+1星愿徽章、重复宠物转徽章2/5/15、四档兑换20/40/60/120（120大奖=自选史诗精灵+自选Lv.3紫神）、`gacha`状态迁移与导出；`ui.js` 新增第五标签「扭蛋屋」+奖池概率/结果/兑换自选弹窗+全屏扭蛋动画（跳过/Esc，reduced-motion仍动）；新增 `styles-gacha.css`、`tests/test_gacha.js`；`browser_check.js` 改5标签并加扭蛋页/奖池冒烟。｜`test_gacha.js` 12项通过；`browser_check.js` 全流程通过（SHOT_DIR临时）；CDP 实测单/十连动画、概率弹窗、兑换大奖。`test_core.js` 仍因缺 `log/roster_raw.json` 无法起跑。｜RULES 1.14/README 已同步；已本地提交（未推送）；示意稿 `mockups/gacha-v1*` 一并入库。
- 2026-12-26｜**胜利结算新增 MVP 宠物与战果**：`simulateBattle` 为每个单位记录 `damageDealt/damageTaken/kills/maxHit` 并随 `finalUnits` 返回；`core.js` 新增 `battleMvp(sim)`（综合贡献 = 伤害 + 承伤×0.35 + 击败×600 + 最高单次×0.25），`ui.js` 的胜利结算改为标题 + MVP 通栏（官方立绘、MVP 徽章、名字/等级/属性/稀有度、四项战果与全队占比、综合贡献标签）+ 奖励/成长双列明细；新增 `styles-victory.css`，`rewardBits` 支持双列卡片；刷新 `screenshots/07-result.png`、`16-skip-result.png`，设计稿在 `mockups/victory-mvp-concept-v1.png`。`browser_check.js` 增 MVP 断言，并按上一提交的“返回原章节”行为修正 Boss 后的旧断言。｜`test_victory_mvp.js` 5 项、`test_music.js` 8 项通过；`browser_check.js` 全流程通过；手工实测 1706×886（853×443@2x）与 390 宽无横溢（MVP 390 单列）；`test_core.js` 因缺 `log/roster_raw.json` 未起跑，`test_progression.js` 仍为已知失败。｜已推送 `origin/main`。
- 2026-12-24｜**每日签到**：接入本地七日签到（金币/药水/经验果），自动弹出卡通签到板，顶栏入口与红点，手动领取并即时存档，旧档补 `dailySignIn`；新增 `SIGN_IN_REWARDS`/`signInStatus`/`claimSignIn`。｜`node tests/test_sign_in.js` 11 项通过；`node tests/test_core.js` 因本机缺少被忽略的 `log/roster_raw.json` 未能起跑；`tools/browser_check.js` 全流程通过（1440×1000 领取前后无滚动、390px 无横溢）。｜无；纯本地日期口径，不做联网防作弊/补签。
- 2026-12-24｜**精灵驿站合并/宠物图鉴排序/战前布阵弹窗**：`TABS` 去 `spirits`，`shop` 改名「精灵驿站」；`renderView` 在 `shop` 下按 `ui.codexOpen` 切换 `renderSpirits()`/`renderShop()`，`renderShop` 右上加 `open-codex` 宠物图鉴按钮；`renderSpirits` 改为宠物图鉴页（返回精灵驿站按钮、`petSort` 默认 power=极限战力降序+稀有度，支持 power/rarity 排序按钮）；未拥有但在 `AQ.SHOP_ITEMS` 可签约的宠物显示完整 `pet-card.is-contract`（立绘、名称、定位、天赋、极限战力、签约后等级，点开 `open-shop-pet` 契约预览），不是「未相遇」。战前 `prepDeployHtml` 的布阵按钮改 `data-action=open-formation-modal`，`renderModal` 增加 `formation` 弹窗（body=`formationEditorHtml()`），用 `returnModal` 的 `backTo` 支持 prep→formation→pet 嵌套返回（`closeModal` 已适配）；新增 `styles-station.css` 并在 `index.html` 加载。`browser_check.js` 增加 4 个主标签、战前布阵弹窗返回、图鉴默认/稀有度排序、可签约卡完整、契约预览、点击培养等断言。｜`browser_check.js` 全流程通过；`test_core.js` 89、`test_music.js` 8 通过；`test_progression.js` 仍为已知失败。｜未推送；截图 10-codex/11-formation/12-shop-materials/13-shop-pets 已刷新。
- 2026-12-24｜**编队分页/上阵优先排序/新增平衡定位**：`formationPetPageInfo` 先排已上阵再按 `powerWithFormation` 降序，`FORMATION_PET_PAGE_SIZE=10`，右侧列表改分页左右箭头（`formation-pet-page`，disabled 边界），不再内部滚动；每张 `我的精灵` 卡增加 `.role-tag`，可点击（原 `open-pet` 已有，新增浏览器验证）。`formationEditorHtml` 右上先放较小的 `.formation-speed`（全员速度）再放 `.formation-team-power`。`ROLE_LABEL` 新增 `balance:'平衡'`；`build_classic_data.js` 的 `ROLE_OVERRIDE` 将龙炎/炼金梦梦/阿卡利斯/凯瑟/洛萨/功夫熊猫/宝石鸟/极冰鸟/弹弹/粉洋洋展为平衡，输出保留 `baseRole` 原角色；core 的敌方星神/配队池/Boss 肉盾判定改用 baseRole 保数值与配队不变。重新生成 `js/classic_data.js`。｜`browser_check.js` 全流程通过（新增排序/速度/分页/定位标签/点击进培养等断言）；`test_core.js` 89 项、`test_music.js` 8 项通过；`test_progression.js` 仍为已知失败；一次性 20 宠物探针实测 1/2→2/2→1/2 翻页通过。｜未推送；README/RULES 已同步，`screenshots/11-formation.png` 用 20 宠物预览刷新。
- 2026-12-24｜**编队页重做**：新增 `styles-formation.css`（最后加载）并在 `index.html` 引入；`renderFormation()` 移除 `pageHead`、note-strip 与底部 TIP（`renderView` 在 formation 页隐藏 `#tipbar`），`formationEditorHtml` 改为左阵右精灵：左侧 formation 页签 + 九宫格 + 自动上阵/清空，右上面板显示战力；右侧「我的精灵」`.formation-pet-pane .tray-list` 可滚动，按 `AQ.powerWithFormation` 战力降序排列（`trayHtml` 同步加 data-power），删除 `lineupSummaryHtml`/当前队伍 n/5/速度合计。`browser_check.js` 新增无 select、左阵右精灵、战力右上、按战力排序、旧提示消失、TIP 隐藏等断言。｜`browser_check.js` 全流程通过；`test_core.js` 89、`test_music.js` 8 通过；`test_progression.js` 仍为已知失败。｜未推送；截图 11-formation.png 刷新。
- 2026-12-24｜**战斗动作归属/立绘独立动画/1.3×撤回一档**：`styles-battle-25d.css` 的 `--b25-board-scale` 1.3→1.1（撤回一档），`--b25-field-gap` 扩到 `clamp(90px,10vw,150px)`；近战/远程动作样式改为只按 `pet.id` 固定（普通/超杀各固定，超杀偏移一套），不再随回合变化；`startMeleeDash` 改用未透视的布局坐标（`offsetLeft/offsetTop` 相加）计算落点，修正 1.1× 缩放把屏幕 dx 当本地 dx 导致越过目标到身后；WA 与 CSS 的突进/受击/眩晕/闪避/施法姿态全部改为只动 `.unit-sprite`（`.unit` 层不再旋转移动血条文字），`battle-field.is-melee-top` 抬层保留。`browser_check.js` 的近战探针改为断言立绘移动且 `.unit` 本身 transform 为 none。｜`browser_check.js` 全流程通过；1440 wrap 516、gap 10vw 无横溢；`test_core.js` 89、`test_music.js` 8 通过；`test_progression.js` 仍为已知失败。｜未推送；README/RULES 已同步。
- 2026-12-24｜**战斗动作库/近战层级/清晰度**：新增 `styles-battle-fx.css`（最后加载）；`ui.js` 为近战增加 `lunge/spin/leap/blink` 四套 Web Animations，远程按 vfx 加 `arc/zigzag/volley/beam` 轨迹与 5 种施法姿态，新增 `fxAura`（buff/debuff 上升/下沉光环）、`fxStunOrbit`（眩晕星环）与状态/计数/上限/吸收/复制增益的反馈；近战突进用 `battle-field.is-melee-top` 把施法方放到目标之上；战斗立绘画布 512×512（其他 canvas 仍 256）并去掉 `.battle-canvas` 额外阴影滤镜。`browser_check.js` 增加施法方抬层与 512 画布断言。｜`browser_check.js` 全流程通过；`test_core.js` 89 项、`test_music.js` 8 项通过；`test_progression.js` 仍为已知失败。｜仍为未推送；调试时清理过 `%TEMP%\\aq-battle-*` 占用（释放约 1.5GB）。
- 2026-12-24｜**战斗 2.5D 舞台（阶段1–2，页游式无格，左右相平+立绘1.5×）**：新增 `styles-battle-25d.css`（最后加载），`ui.js` 的 `battle-arena` 内加 `.battle-stage > .battle-stage-plane`；`.battle-grid-wrap` 做 `rotateX(22deg)` + `perspective(1000px)`（无 rotateY，左右矩阵完全相同、行列相平），前排队列放大、后排队列缩小；**去掉格线、格底、槽位数字与分路标**，只留透明站位锚点，轨道 96px×102px（1.5× 为 144×153），`.unit` 144 宽、战斗立绘 102→153（1.5×）且 `flex:0 0 auto`，相邻立绘允许少量重叠；整块方阵在宽屏再等比 ×1.3（`--b25-board-scale`，1320–1439 用 1.2，≤1319 用 1.04/1.02），两侧方阵经加宽 `--b25-field-gap: clamp(90px,10.5vw,150px)` 远离中心（中/窄屏用断点小值）；1.3× 后隐藏 `.battle-field .field-label` 与 `.boss-ribbon` 避免压字；加地面舞台光与 `.unit::before` 接触阴影。≤920px 仍保留透视（角度/景深略收，不再退回 2D）。`map-art.js` 新增 `battleBackdropUnified` 统一天空草场背景（7 章主题舞台暂不切换），`index.html` 引入新样式；`browser_check.js` 增加 2.5D 舞台/统一背景/对称透视断言，浮字重叠改用局部坐标。规则与数值未动。｜`test_core.js` 89 项、`test_music.js` 8 项、`browser_check.js` 全流程通过（临时 SHOT_DIR）；视口探针 360–1440 宽无横溢、≤920 仍为 matrix3d；`test_progression.js` 仍为已知失败。｜后续如需可重绘 7 章主题舞台/加镜头；本轮未推送到远程。
- 2026-12-24｜**热门精灵技能还原（一轮）**：`tools/classic_ops.js` 按 100bt 原文重做五王（诺亚/修尔/龙炎/神拳阿瑞斯/帝释天）、梦之队奥义（热血/爱心/炼金/暗黑/哆啦/超能）与神兽（麒麟/朱雀/玄武/青龙/白虎），并清理黄金圣龙、星格、千鸟丸、暗影大帝、星喵、万圣鬼王的幻造特效；`js/core.js` 新增 steal/convert/copyBuff/state/counter/growHp/absorbPool 动作、allyTag/targetIf/条件横排/次数计数/限时吸收等机制、`specialty` 与 `aoyiDream` 标签；`tools/build_classic_data.js` 扩展描述，`tools/specialty_map.json` 存 80 条特长（59 从图鉴，21 占位）；新增 `SKILL_TODO.md` 列后置项（基础 5 梦队/洛萨无原文、帝释天 3 习得超杀、阿瑞完整变身等）。｜`test_core.js` 89 项、`test_music.js` 8 项通过；`test_progression.js` 仍失败（kula 第一章，原已知平衡问题）；未跑浏览器。｜未推送到远程；数值细节/后置见 SKILL_TODO。
- 2026-12-23｜**一阶段：按官方参考填面板**：`build_classic_data.js` 改用参考面板——诺亚/修尔按 100bt 解析原文 100 级满天赋精确填入（修尔缺超防，估 2,000；诺亚 panelPower 33,191 → 极限 20,392，修尔 28,338 → 18,305）；其余先继承原角色/模板比例再按档位缩放：T0 五王 + 黄金圣龙回原目标 19,400/19,800/19,700/19,400/20,100、T1 梦之队/神兽/星格/洛萨/千鸟丸/暗影大帝/星喵（16,400–17,899）、T2 其余（14,560–15,822）。`core.js` 的 `POWER_BASE_SCALE` 1.33→0.43，诺亚满配仍 20,392 且等级/天赋/学习力/星神约 50/20/15/15。稀有度仍按极限战力排序，80 只极限各不相同。RULES 1.6/1.8、README 同步。｜`test_core.js` 79 项通过（新增诺亚/修尔逐项面板断言、T0>T1>T2、极限全不同）；**`test_progression.js` 现失败**（kula 第一章无法一次通过，数值变动后战斗平衡待下一阶段调）。｜技能未动；热门精灵难以实现的技能（偷增益/吸收属性/大力丸/利爪条件等）待实现。
- 2026-12-23｜**传说面板分档 + 稀有度按极限战力排序**：`tools/build_classic_data.js` 去掉旧写死的史诗/常见名单和按稀有度加面板的做法；给五王 1.25、梦之队 1.32、神兽 1.16、黄金圣龙 1.45、星格 1.25、炼金/哆啦 1.42、麒麟/玄武 1.34 的 base/growth 倍率，重新生成 `js/classic_data.js`。生成后按与 core 相同的极限战力口径排序：前 38 史诗、接着 27 稀有、后 15 常见（不再倒挂）；80 只极限战力全部不同，17,068–24,256。五王 23,059–23,475、梦之队 21,184–24,256、黄金圣龙 22,993、星格 22,980，强势精灵为前 18。小酷变 rare（19,749），shield test 中热血梦梦对狐狸等级从 20 改 40 以保持复活断言。RULES 1.8、README 同步。｜`test_core.js` 79 项通过（新增稀有度单调、80 只极限全不同、13 只传说 ≥21k 且前 18）；未跑浏览器。｜**五王/梦之队技能并未 100% 还原**：当前仍是按原文的适配（偷增益/吸取属性/利爪特长等未实现，修尔条件误写成武系），下一轮需专门重做技能+引擎。
- 2026-12-23｜**战力配比 50/20/15/15、总量约 2 万**：新增 `POWER_BASE_SCALE=1.33`、`LEARNING_POWER_SCALE=6`、`STAR_GOD_POWER_PER_LEVEL=340`；`combinePower(base, learn, god)` 统一用于 `petPower` / `powerWithFormation` / 战斗单位 / 极限。小酷满配 20,424 = 等级 10,220 + 天赋 4,084 + 学习力 3,060 + 星神 3,060（约 50/20/15/15）；三格 Lv.3 星神仍任意种类均可到极限。星神/学习力/基础面板的战斗效果不变，仅战力计分权重变化。RULES 1.6、README 同步。｜`test_core.js` 78 项通过（新增四段占比约 50/20/15/15、总战力 20424、星神每级 340 断言）。｜未推送。
- 2026-12-23｜**星神战力权重调低到与学习力同量级**：`STAR_GOD_POWER_PER_LEVEL` 由 1000 调为 50；单个 Lv.3=150、三格满级共 450（满学习力 510），仍与种类无关、任意三种 Lv.3 星神均达极限（小酷 11715）。RULES 1.6、README、悬停说明随之更新。｜`test_core.js` 78 项通过（同步改断言并加“与 510 同量级”）。｜未推送。
- 2026-12-23｜**星神战力按数量等级计 + 战斗界面精简**：`starGodPowerBonus` 改为每份每级 +1,000（单个 Lv.3=3,000，三格 Lv.3=9,000），与种类无关；`petPower`/`powerWithFormation`/`makeBattleUnit`/极限均以“剔除星神面板加成的基础面板 + 星神战力”计分（星神面板与命中/防暴等效果仍照常生效）。因此任意三种 Lv.3 星神都等于极限（小酷 20265），`maxPetPowerBuild` 不再遍历搭配。战斗界面删掉中央“5 对 5”、每个单位战力角标/悬浮战力、BOSS 条战力；敌方布阵的“战”改为 `fmt` 详细数字，与我方一致，删除 `shortNum`。极限悬停改为“任意 3 种不同星神均 Lv.3”。｜`test_core.js` 78 项通过（含 364 种三神组合全等、少一格/未满级更低、每级 1000 的断言）；`node --check js/core.js`、`js/ui.js` 通过；未跑 browser_check。｜未推送；极限仍按推荐学习力而非全局最优分配。
- 2026-12-23｜**极限战力口径说明**：`maxPetPower` 拆出并导出 `maxPetPowerBuild`，返回达到极限的具体配置（等级/学习力/三格星神等），`maxPetPower` 仍返回数字。核实学习力按推荐只分配两项各 255（合计 510），**不是七项全满**；达不到极限的真因是极限星神取 14 种里战力最高的「百发百中 + 刚武不屈 + 破尽天下」三格 Lv.3（战力加成 8400），换成战圣/星月辉煌/长生诀等加攻星神即使满级也只有 13865 而非 19665（小酷）。精灵详情与伙伴契约预览的极限战力悬停现在列出该配置；RULES 1.6、README 同步；协作偏好补上“简单修改简单测，复杂修改关键测”。｜`test_core.js` 78 项通过（含按 build 重建=极限、两项 255 上限、换加攻星神低于极限的断言）；`node --check js/core.js`、`js/ui.js` 通过。｜git.exe 不在本机 PATH，用临时脚本提交；未推送。`maxPetPower` 仍按推荐学习力（非全局最优学习力分配）。
- 2026-12-23｜**冒险页单章视图与章节主题配色**：`ui.js` 新增 `CHAPTER_META` / `defaultChapterId()` / `chapterSwitchHtml()` / `stageCardHtml()` / `selectChapter()`；`renderAdventure()` 只渲染当前查看的一章（新档=第一章），地图下新增 7 枚章节书签，默认停在第 1 个未全通章节，切章只改 `ui.chapter` 不改存档。`map-art.js` 的 `adventureMap(state, AQ, selectedChapterId)` 接收当前章、加 `is-selected` + 主题色虚线框，节点改为 `data-action="select-chapter"`（`href` 留作无 JS 兜底）；`styles-aoki.css` 第 09 节新增七章 `--ch-*` token，书签/章节抬头/已解锁关卡卡的边框与底色随章节变，顶部状态条固定 `--stage-top`（可挑战橙/已通过绿/未解锁灰），未解锁整卡灰底，BOSS 用深色边、斜纹底、主题 BOSS 徽章区分，并覆盖旧 `.is-boss::before` 使已通过 BOSS 仍为绿顶条。`browser_check.js` 新增初始只 1 章 4 卡、书签/地图切章与滚动、主题色变化、三态顶条、BOSS 卡断言；刷新 `03-adventure.png` / `08-adventure-after-win.png` / `15-continued.png`，README/RULES/ART_STYLE 同步。｜`test_core.js` 74 项、`test_music.js` 8 项、`test_progression.js` kula 5 / baobao 15 / lanlan 5 轮、`orientation_check.js` 14 项、`browser_check.js` 全流程通过（1440×1000、reduce-motion、console error 0）；1440 宽 7 枚书签同排、1024 需内部横滚、390 宽书签内部滚动且整页无横溢、地图切章后章节条在顶栏下可见且当前书签自动回视口。｜无。
- 2026-12-23｜**GitHub 首次上传**：以远程 `Initial commit`（`c9e9dbe`）为基线初始化 `main`，把完整项目提交为 `c3e8313` 并推送到 `origin/main`；本地完整 README 替换远程占位 README。仓库本地使用远程原提交作者身份，并配置 `http.sslBackend=schannel` 解决 Git TLS 证书链问题。｜`git status` 干净且 `main...origin/main` 同步；远程树 239 个文件、无 `log/`；暂存核对 239 个文件（238 新增 / 1 修改）；`test_core.js` 74 项、`test_music.js` 8 项、`test_progression.js` 5 / 15 / 5 轮通过。｜`log/` 未上传（README 中 log 链接仍会 404）；后续修改先 pull。
- 2026-12-23｜**GitHub 发布前凭据清理**：将 `log/` 下 3 个 `dsh-session-*.zip`（约 43 MB，含完整会话、本机路径和一条掩码 API Key 报错）移到仓库外的同级 `AoQiGame-private-archive/dsh-sessions/`，未永久删除；`.gitignore` 补充 `dsh-session-*.zip` / `*.session.zip` / `session.v4.jsonl`、`.env*`、证书私钥、常见凭据文件、编辑器/系统/依赖缓存规则。全项目扫描未发现可用的 API Key、密码或私钥；按当前规则暂存候选 239 个文件，无 `log/` 条目。｜`test_core.js` 74 项、`test_music.js` 8 项、`test_progression.js` 5 / 15 / 5 轮通过（Node v24.22.3）；临时 GIT_DIR 探针核对忽略规则与候选文件数；未初始化 Git、未提交、未推送。｜`log/` 仍整目录忽略，README/RULES 指向 `log/` 的链接在 GitHub 上会失效；复现资料如需上 GitHub 要改为白名单。
- 2026-12-22｜**星神独立副本、3级封顶与紧凑星神背包**：星神掉落概率全关卡翻倍（Boss 50/70/90%、普通 16/24/30%），所有关卡首通保底至少 1 份随机星神；星神统一最高 3 级，Lv.3 = 原版满级值，Lv.1/Lv.2 线性分配；`state.starGods` 改为独立实例数组（各有 uid / 等级 / 经验 / 装备槽位），升级只影响当前实例，旧版共享星神存档迁移拆成实例并绑定旧装备槽位；星神背包每行 5 张紧凑卡，仅图标/名字/等级/当前效果，悬停显示满级效果与星神经验，已装备在图标上显示角标；装备/更换只列未装备实例，升级与图鉴仍显示三档效果。｜`test_core.js` 74 项、`test_music.js` 8 项、`test_progression.js` 5 / 15 / 5 轮、`browser_check.js` 全流程通过（含 5 副本行、悬停内容、独立升级、已装备角标与首通保底）。｜环境未安装 git，未创建提交。
- 2026-12-22｜**战斗九宫格与宠物放大 1.5×、切入横幅避开宠物**：`styles.css` 新增 `--battle-scale`（默认 1.5）统一缩放战斗格 / 单位 / 立绘 / 血条字号 / 残影 / 中央 VS；短视口与窄屏按宽高降档，≤920px 改为上下堆叠并由 `.battle-root` 滚动（开场 / 收尾 / 结算改 `fixed`）；`.fx-skill-cutin` 从 `top:21%` 移到 `top:8px` 的顶部 HUD 区；`ui.js` 近战停靠距离随单位宽度（0.82×）自适应。`tools/browser_check.js` 新增 1.5× 尺寸与横幅不遮宠物断言（并修复并发星神副本检查中的重复 `copyUid` 声明与旧 uid 引用）；ART_STYLE / README / RULES 同步，刷新 4 张战斗截图。｜`test_core.js` 74 项、`test_music.js` 8 项、`test_progression.js` 5 / 15 / 5 轮、`browser_check.js` 全流程通过（临时端口 8771/9341，SHOT_DIR 指向临时目录）；1440×1000 实测格 141×162、单位宽 132、立绘 102、横幅底 166 且与所有 `.unit` 无交叠；CDP 边界探针 1366×768 / 1280×720 / 1024×768 / 900×800 / 390×844 / 360×740 / 320×568 与 980 / 981 / 1000 / 1001 / 1008 / 1009 / 1024 / 1120 / 1121 / 921 / 920 / 443 / 390 宽边界无横溢、无横幅压宠，≤920 堆叠可在 `.battle-root` 内滚动。｜环境未安装 git，未创建提交。
- 2026-12-22｜**立绘朝向统一朝右**：审计 154 张官方立绘（R/L/F）；`tools/normalize_facing.py` 将 7 张原图朝左的形态水平翻转（`rexue_evolved`、`anhei_base`、`duola_evolved`、`baihu_base`、`huolima_base`、`huolima_evolved`、`jibingniao_evolved`），写 `assets/pets/manifest.json` 的 `flippedForms` / `facing:'right'`；重新生成 `log/art_contact*.png`；新增 `tools/orientation_check.js`（14 项：开始页/初始/图鉴/详情/编队/商店不镜像；战前敌方棋盘/战斗敌方/敌方切入/敌方残影镜像）；`ART_STYLE.md` 3.4、`RULES.md` 1.9、README 同步。｜`orientation_check.js` 14 项通过；`test_core.js` 74 项、`test_music.js` 8 项、`test_progression.js` 5 / 15 / 5 轮通过；立绘校验 154/154。｜朝向审计表见 `log/facing_audit.md`（正面/对称按 F，不翻转）；重新提取立绘后需重跑 `python tools/normalize_facing.py`。
- 2026-12-22｜**移除原版特效显示、技能属性中文化**：`ui.js` 移除精灵详情与伙伴契约预览里的“原版特效”小字及 `petOriginLine`；`tools/build_classic_data.js` 的 `statLabelText` 修复数组属性输出（pdef/mdef/sdef 等 → 物防/魔防/超防），`physicalImmune` 改为“物理免疫（免疫物攻伤害）”，重新生成 `js/classic_data.js` 与 `log/skills_review.md`（重新生成后仅技能描述字段与 generatedAt 变化）；清理 `.skill-origin` 样式；`tests/test_core.js` 对 462 条技能描述断言无内部属性键；`browser_check.js` 增加详情/契约/炼金梦梦多属性中文断言，README/RULES/截图同步。｜`test_core.js` 74 项、`test_music.js` 8 项、`test_progression.js` 5 / 15 / 5 轮通过；针对精灵详情与伙伴契约预览的 CDP 浏览器检查通过（无“原版特效”，多属性显示“物防、魔防、超防”）；完整 `browser_check.js` 另外运行到星神馆旧选择器 `.sg-owned-card` 处失败，属同时进行的星神副本界面迁移遗留。｜待星神副本迁移收尾后更新 `browser_check.js` 的星神段落并重跑完整流程；环境未安装 git，未创建提交。
- 2026-12-22｜**Boss 强化机制**：`core.js` 新增 `attackScale`（只乘 patk/matk/satk，不动防御/生命/速度）；单形体 Boss 第 4/18/30 关 `powerFactor`/`attackScale` = 1.15/1.5、1.1/3.4、1.1/3.1，推荐战力 2,700 / 12,300 / 21,000（原 2,300 / 6,700 / 9,800），带随从 Boss 攻击 ×1.15；所有 Boss 超杀伤害 ×2.5，原无伤害的 Boss 超杀（当当）补 220% 伤害并保留护盾/增益。｜`test_core.js` 73 项、`test_music.js` 8 项、`test_progression.js` 4 / 2 / 5 轮通过；`browser_check.js` 全流程通过（临时端口 8766/9345）。｜无。
- 2026-12-22｜**伙伴契约精灵预览**：`ui.js` 的伙伴契约卡片整体可点击，并新增「查看技能与属性」按钮；新增 `shop-pet` 弹窗，左右并排显示初始/进化形态的立绘、战力、8 项属性、3 个技能与变化标记；数据用 `AQ.newPetState`/`computeStats`/`skillOf` 在 UI 中临时计算，不改存档、不计星神与学习力；同等级按 12–20 级夹取并标注加入时等级/是否已进化，单形态仅 1 卡。`styles.css` / `styles-aoki.css` 增补样式和响应式；`tools/browser_check.js` 新增双形态、单形态、点击命中与不改存档断言；README/RULES 同步。｜`test_core.js` 71 项、`test_music.js` 8 项、`test_progression.js` 1/0/8 轮通过；`browser_check.js` 全流程通过（临时端口 9341/8771，1440×1000 预览无滚动，390px 无横向溢出，无 console error）；截图 `screenshots/29-contract-preview.png`、`29-contract-preview-single.png`。｜无；环境未安装 git，未创建提交。
- 2026-12-22｜**回合制攻击位队列**：`core.js` 改为按“回合”重建攻击位队列：双方所有存活精灵各行动一次后回合结束（先手方 1 号位 → 后手方 1 号位 → …，阵亡顺延），修复敌方只剩 1 只时我方每次出手后都反击的问题；`test_core.js` 补回合制回归并调整依赖旧出手顺序的治疗测试。｜`test_core.js` 71 项、`test_music.js` 8 项、`test_progression.js` 1 / 0 / 8 轮通过；`browser_check.js` 全流程通过（临时端口 8766/9345）。｜无。
- 2026-12-22｜**星神馆信息精修**：移除星神馆已获星神种数/抽取概率/汇总数量显示；已获星神卡、装备/更换/升级弹窗与星神图鉴统一显示“星神效果 / 升级效果 / 满级效果”三档完整效果文字；星神图鉴改四列以全量展示 14 种，升级弹窗去掉重复描述避免滚动。｜`test_core.js` 71 项、`test_music.js` 8 项、`test_progression.js` 通过（当前 1/0/8 轮）；`browser_check.js` 全流程通过（新增计数器移除与三档效果断言，含 `28-stargod-pick.png`）。｜无。
- 2026-12-22｜**8 首场景音乐与声音设置**：新增 `js/music.js`（8 首原创 16 小节曲、Web Audio 实时合成、场景淡入淡出、页面隐藏挂起、共享 AudioContext 的短音效）；开始页/冒险/精灵/编队/补给店/星神馆/普通战斗/首领战自动换曲；顶栏「音乐 开/关」，菜单新增音乐/音效开关与两个音量滑块（设置持久化）；`index.html`、`ui.js`、`styles.css`、`styles-aoki.css` 接入。｜`test_music.js` 8 项通过；`test_core.js` 70 项、`test_progression.js` 4/2/5 轮通过；`browser_check.js` 全流程通过（1440×1000、reduce motion、无 console error）；`audio_check.js` 8 场景实测电平、静音/换曲/重载持久化通过，390px 顶栏与菜单无横向溢出。｜曲目为原创合成，不含/不搬运原版音源；本环境未安装 git，未创建提交。
- 2026-12-22｜**星神系统引入星元与新版界面**：新增小星元(+100)/大星元(+500)/无敌星元(+3840) 经验，星神升级改为 `500 × 当前等级` 线性经验、溢出保留，只耗星元；普通关/Boss 固定掉星元且随难度提高，星神仍按原概率掉；星神馆每次单抽/十连弹结果窗，下方改为已获星神与星元列表，「星神图鉴」按钮弹全部 14 种；培养槽位区分装备/更换（只列未装备）/升级（列全部星元）弹窗；14 种星神与 3 种星元图标从 100bt 配置页图标表裁切到 `assets/star-gods/`；旧档补星元与经验字段。｜`test_core.js` 70 项通过；`test_progression.js` kula 4 / baobao 2 / lanlan 5 轮；`browser_check.js` 全流程通过（1440×1000、`prefers-reduced-motion: reduce`、单抽/十连弹窗/图鉴/更换/升级，console 无 error）。｜星神既有数值仍沿用原 14 种紫神表；页游星元数值/图标见 `assets/star-gods/manifest.json` 与 RULES 1.7–1.8；原 `22-stargod-upgraded.png` / `23-stargod-equipped.png` 旧截图已由新流程截图替代。
- 2026-12-22｜**敌方超杀切入立绘镜像**：`styles-classic.css` 为 `.cutin-enemy .cutin-canvas` 与 `.fx-afterimage-canvas.is-enemy` 补 `scale: -1 1`，`ui.js` 的 `fxAfterimage` 按 `actor.side` 标记 `is-enemy`；横幅文字不翻转。｜种子 14 第 1 关实测：我方切入 `scale: none`、敌方切入与敌方残影 `-1 1`、文字 `none`；`test_core.js` 70 项通过、`test_progression.js` 三初始档通关（4 / 2 / 5 轮）、`browser_check.js` 全流程通过（临时端口 8766/9345）。｜无。
- 2026-12-22｜**奥奇风美术重做 + 最终回归**：新增 `ART_STYLE.md`；`styles-aoki.css` 把暗色科幻 UI 全面改为明亮卡通奇幻；`js/map-art.js` + `styles-map.css` 新增七章可点击“奥奇大陆”冒险地图、7 套战斗场景、开始页浮岛全景；官方 256×256 立绘由 `ui.js` 载入、`styles-classic.css` 补待机动效；`js/art.js` 完成 80 条 id→kind 的 Q 版兜底（仅缺图/失败时启用）；`tools/browser_check.js` 改为经典名册（kula/小酷/酷拉兽/撒古特/80 图鉴）；`screenshots/` 全部换成新画风截图。｜`test_core.js` 66 项通过；`test_progression.js` kula 8 / baobao 3 / lanlan 15 轮；`node tools/browser_check.js` 全流程通过（1440×1000、`prefers-reduced-motion: reduce`、console 无 error，含超杀切入/收尾/进化/首领战）。｜地图 ≤1024px 改为内部横向滚动；章名 >5 字或增章需同步 `map-art.js` 旗标；`preview/` 临时目录已清理；详见 `ART_STYLE.md`。
- 2026-12-22｜**经典精灵复刻大改**：54 只原创精灵整体替换为 80 条奥奇早期经典线 / 154 形态（3 初始 + 6 梦之队 + 5 五王 + 5 神兽 + 61 经典）；形态名/技能名/特效原文来自 100bt 图鉴，官方立绘提取到 `assets/pets/`；战斗内核 v2 改为通用动作系统（持续伤害/增益减益/封印/迷惑/复活/反伤/吸收/上限/条件增伤等）；旧 54 只存档 id 映射迁移；奥奇风主题/地图/立绘动效；测试重写。｜`test_core.js` 66 项通过；`test_progression.js` 三初始档通关（回刷约 8/3/15 轮）；`tools/browser_check.js` 全流程通过（1440×1000、`prefers-reduced-motion: reduce`、console 无 error，含超杀切入/收尾/进化/首领战）。｜100bt 目录约 349 条，本次为 80 条经典线；三形态只提供初始/最终可玩形态（中间形态保留 chain）；部分 2012 旧页无特效文本、部分立绘受原图文字遮挡（见 `log/art_report.md`）。
- 2026-12-22｜打包 `.dsh` 到 `dsh-backup-2026-12-22.zip`，编写 `DSH-设备同步指南.md`，新增 `.gitignore`。｜ZIP 完整性检查与 `tar.exe` 解压测试通过（6393 个文件），SHA-256 已校验；未改动代码。｜备份含凭据与全部会话，只用于手动迁移，禁止提交 Git。
- 2026-12-22｜创建本文件。｜基线验证：`tests/test_core.js` 42 项通过；`tests/test_progression.js` 三个初始档均通关（回刷 7 / 13 / 10 轮）。｜项目尚未初始化 Git。
