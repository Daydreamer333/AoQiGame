# 微光驯灵录 · 奥奇风美术规范

> 本文件是《微光驯灵录》的**画风与视觉验收口径**。玩法规则见 [RULES.md](RULES.md)，运行与功能见 [README.md](README.md)。
>
> 目标：以 **2013–2014 年早期网页版《奥奇传说》** 的明亮卡通奇幻风为基准，做 1:1 画风复刻。
> 本项目为单机、离线、非商业的同人复刻：精灵名称、形态名、技能名、特效原文与 **256×256 官方立绘**来自 100bt 早期图鉴；
> 数值、五属性映射、技能结算、地图、战斗场景、UI 主题与动效为自研，**不是官方 UI/地图/客户端素材的逐像素搬运**，也不代表官方。

---

## 1. 一句话画风

**晴朗天空下的漂浮群岛 + 奶油金边羊皮纸面板 + 圆滚滚大眼 Q 版精灵 + 糖衣立体按钮 + 满屏星光与彩虹。**

看见画面第一眼要像早期奥奇：亮、甜、热闹、圆润、有冒险感；不能像暗色科幻仪表盘、霓虹像素游戏或极简扁平后台。

### 必须避免

- 暗海军蓝/纯黑大底、霓虹青紫描边、细线网格、冷冰冰的数据面板；
- 32×32 像素点阵宠物、锯齿放大、暗色剪影当主视觉；
- 尖锐小圆角、无高光无厚度的扁平按钮；
- 用外部 CDN、网络字体、远程图片、远程音效；
- 用全局 `prefers-reduced-motion` 把战斗与成长弹窗的核心动画压成 0 秒；
- 为了“好看”改坏布局：战前一屏、成长弹窗无滚动、战斗两侧站位、按钮可点区域都是回归红线（见第 7 节）。

---

## 2. 色板与材质

设计 token 定义在 `styles-aoki.css` 顶部 `:root`（`--aoki-*`）。核心值：

| 用途 | 颜色 / 效果 |
|---|---|
| 天空 | `#58c4ff → #8fdcff → #c9f3ff`，底部过渡到薄荷 `#d9fbe8 / #eafbe0` |
| 云 / 太阳 | 纯白多层椭圆云；太阳 `#fffde0` 亮核 + `#fff196` 光晕 |
| 面板底 | `#fffdf6 → #fff9e8 → #ffefc4`（奶油白到淡金羊皮纸） |
| 金棕描边 | 最浅 `#e0a64b` / 主描边 `#d99a3f` / 深 `#c7862a` / 最深 `#9b5a18` |
| 主文字 | 深棕 `#4a2b0e`；次要 `#8a6740`；弱化 `#ad8b60` |
| 主按钮 | `#ffe486 → #ffd45c → #ffb733` 渐变 + 白高光 + `#b97022` 厚底边 |
| 强调色 | 橙 `#ff9838`、红 `#ef5a3c`、蓝 `#1e8fd0`、青 `#0f96a4`、绿 `#1f955a`、紫 `#7850d0`、玫红 `#d34768` |
| 属性色 | 火 `#ff9560`、水 `#65c7ff`、草 `#8ee184`、光 `#ffe08b`、暗 `#c2a5ff`（沿用 `styles.css` 的 `.elem-*` 变量） |
| 阴影 | 暖棕厚底 `0 3px 0 #d6a35e`；面板 `0 5px 0 #d2a05c`；金框用多层 `box-shadow` 叠圈，不占布局 |

材质原则：

- **面板**：圆角 16–26px，2–3px 金棕边，内 1px 白高光 + 外侧厚底 + 柔和投影；
- **按钮**：像糖衣/软糖，顶部白高光、底部 3px 深色厚边，按下 `translateY(1px)`；
- **标题**：深棕粗体 + 金色渐变/白色描边 + 星形或丝带点缀；英文小字用等宽、字距拉开；
- **装饰**：四角星、彩虹、宝石、云朵、缎带、圆章；只用 CSS/内联 SVG，不引外部图。

字体不加载网络字体：`"Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", system-ui, sans-serif`；数字/英文用 `Cascadia Mono, Consolas, ui-monospace`。

---

## 3. 精灵：官方立绘为主，程序化 Q 版兜底

### 3.1 主视觉（1:1 复刻）

- 数据在 `js/classic_data.js`（由 `tools/build_classic_data.js` 生成）：**80 条精灵线 / 154 个形态**（6 只无进化：麒麟、朱雀、玄武、青龙、白虎、海蒂丝）。
- 立绘在 `assets/pets/{id}_base.png` / `{id}_evolved.png`：**256×256 透明 RGBA**，本地加载，无网络请求。
- `js/core.js` 的 `AQ.petArt(petId, evolved)` 返回立绘路径；`js/ui.js` 的 `drawPetSprite(canvas, petId, evolved)` 把官方立绘画进 256×256 画布，加载完成后自动重绘；所有尺寸的精灵像都由同一套 `spriteMarkup` 输出（`canvas.pet-canvas` + `data-motion` / `data-vfx`）。
- 官方立绘是彩绘、不是像素画：`styles-classic.css` 设置 `canvas.pet-canvas { image-rendering: auto; }`，禁止像素化放大。
- 敌方立绘镜像：用独立 `scale: -1 1`，不要覆盖 `.unit` 的 `transform`（近战冲刺由 Web Animations 操作 `.unit` 的 transform）。超杀切入立绘（`.cutin-enemy .cutin-canvas`）与敌方残影（`.fx-afterimage-canvas.is-enemy`）同样只镜像立绘，不翻转横幅文字。

### 3.2 程序化兜底（`js/art.js`）

- 仅当 `AQ.petArt` 为空、图片缺失或加载失败时，`ui.js` 才回退到 `window.AQ_ART.drawPetSprite(canvas, petId, evolved)`。
- 兜底同样是奥奇 Q 版：大脑袋、大而有高光的眼睛、粗描边、赛璐璐阴影、腮红、小短手、元素装饰；**不是** 32×32 像素。
- `js/art.js` 内含 80 条 `CLASSIC_KIND`（beast 39 / blob 12 / plant 4 / shell 5 / bird 11 / wisp 9）+ `inferKind` 启发式；`look.kind` 存在时优先（旧 54 只数据仍兼容）。颜色来自 `look { primary, secondary, accent, dark, belly }`。
- 画布 256×256 逻辑坐标，矢量路径 + 渐变；普通形态干净可爱，进化形态加皇冠/星环/翼/宝石/额外光点；主体留安全边，32–120px 显示仍清晰。
- **不要**因为旧缓存里的“占位图”清单跳过官方立绘：当前 154 张图均为有效、互不相同的官方图；兜底只负责真正缺图/加载失败的情况。

### 3.3 动效

- `styles-classic.css`：战斗/图鉴/详情/商店/初始选择/开始页立绘有轻量待机呼吸、悬浮、轻晃；悬停上浮。不同 `data-motion`（melee/ranged/magic/support）用不同节奏。
- 待机动画只作用于 `canvas` 自身；`.unit.is-attacking` 时暂停 canvas 动画，避免和冲刺、受击位移打架。
- 进化/升级/天赋弹窗里立绘继续使用同一套画布与动效；弹窗内装饰光裁在卡片内部。

### 3.4 朝向规则（统一朝右，敌方统一镜像）

- **我方默认立绘一律朝右**：脸/眼睛/喙/鼻尖/武器指向画面右侧，背/尾/披风在左。适用于所有战斗外界面：开始页、初始三选一、图鉴、精灵详情、编队棋盘与候补、战前我方棋盘、商店与伙伴契约预览、升级/进化/天赋弹窗、结算新伙伴、契约预览等。
- **敌方一律镜像朝左**，由 CSS 统一处理，不另做一套朝左素材：
  - 战斗单位：`.unit.side-enemy .battle-canvas { transform: none; scale: -1 1; }`
  - 战前敌方九宫格：`.prep-enemy-box .enemy-board-canvas { transform: none; scale: -1 1; }`
  - 敌方超杀切入：`.cutin-enemy .cutin-canvas { scale: -1 1; }`（横幅文字不翻转）
  - 敌方残影：`.fx-afterimage-canvas.is-enemy { scale: -1 1; }`
  - 镜像使用独立的 `scale` 属性，避免与 `.battle-canvas` 待机/受击 `transform` 动画冲突。
- 原图朝左的形态由 `tools/normalize_facing.py` 做一次水平翻转，并在 `assets/pets/manifest.json` 的 `flippedForms` 记录；当前翻转清单：`rexue_evolved`、`anhei_base`、`duola_evolved`、`baihu_base`、`huolima_base`、`huolima_evolved`、`jibingniao_evolved`（7 张）。其余 147 张为朝右或正面/对称（F）。
- 朝向审计与翻转记录见 `log/facing_audit.md`、`log/facing/normalized.json`、`log/facing/audit_*.png`。重新提取立绘后要重新运行 `python tools/normalize_facing.py`。
- 运行时回归：`node tools/orientation_check.js`（CDP，一次性浏览器配置）验证开始页/初始/图鉴/详情/编队/商店/战前/战斗/切入/残影的 `scale` 方向；当前 14 项通过。

---

## 4. 世界地图与场景（`js/map-art.js` + `styles-map.css`）

全部为原创内联 SVG，无外部图片。接口挂在 `window.AQ_ART_MAP`。

### 4.1 冒险世界地图 `adventureMap(state, AQ)`

- 插入位置：`renderAdventure()` 页头之后、章节切换条与关卡卡之前；页面只渲染当前查看的一章（`.chapter-block` 只有一个），章节切换条 `.chapter-switch` 在地图下、卡片上。整页 `scroll-margin-top` 避开吸顶栏；滚到章节切换区时由 `selectChapter()` 按实际顶栏高度留 12px 间距。
- 结构：`.aoki-map > .aoki-map-scroll > .aoki-map-stage > svg.aoki-map-svg`（viewBox `0 0 1200 430`）+ 7 个 `.aoki-map-node`。节点是 `<a href="#chapter-N" data-action="select-chapter" data-chapter="N">`，点击用 `selectChapter()` 切换视图（`href` 仅保留无 JS 时的章内锚点兜底）。
- 标题：**奥奇大陆** · 七章冒险 · WONDER MAP。
- 视觉：天空渐变、太阳、彩虹、云海、远山、7 座漂浮岛沿金色蜿蜒路径排开；每岛有地标与主题色：
  1. 初火原野 —— 青芽草坡、篝火、风车、暖橙日出
  2. 潮风峡湾 —— 海湾、灯塔、帆船、水波
  3. 暮影遗迹 —— 紫暮天空、断柱、发光传送门、紫水晶
  4. 霜星高原 —— 雪山、极光、冰晶、松林
  5. 苍穹回廊 —— 云上石阶、日轮金殿、浮空拱门
  6. 星海裂隙 —— 深紫星空、行星、晶体裂隙、星环
  7. 终焉星庭 —— 金冠日轮、星庭拱门、紫金王座
- 节点状态：`is-current`（第一个未全通章节，脉冲高亮）、`is-passed`（已全通）、`is-locked`（未解锁）；旗标显示章名与 `已通/总数`；全通时 `.aoki-map.is-complete`。当前正在查看的节点带 `is-selected`、`aria-current="true"`，外圈用本章主题色虚线框；点击地图旗标会切换到该章并滚到 `.chapter-switch`。
- 响应式：≥1024px 整图等比缩放；更窄时地图内部横向滚动并给出“左右滑动”提示；整页不产生横向溢出。
- 装饰动画（云飘、星闪、路径流动、日轮缓转、极光、当前节点脉冲）都在 `prefers-reduced-motion: reduce` 下只关闭自身，不影响战斗/成长动画。
- 章节切换条：`.chapter-switch > .chapter-tabs > .chapter-tab[data-chapter="N"]` 共 7 枚，显示章号、章名、进度与当前/已通/未解锁；窄屏横向滚动，切换后把当前书签带回可见范围。默认停在第 1 个未全通章节（新档只显示第一章）；手动切章只改 `ui.chapter` 视图，不改解锁、通关或存档。
- 章节主题关卡卡（`styles-aoki.css` 第 09 节）：`--ch-main / --ch-deep / --ch-soft / --ch-tint / --ch-boss / --ch-edge / --ch-glow / --ch-accent` 在 `.chapter-tab[data-chapter="N"]` 与 `.chapter-block[data-chapter="N"]` 上共用。顶部状态条 `--stage-top`：可挑战橙、已通过绿、未解锁灰；未解锁整卡灰底（文字/奖励胶囊也回灰），已解锁卡的边框、底色放射光、章节抬头与书签跟随章节主题。BOSS 与普通关同主题色，BOSS 卡用深色边、斜纹底和主题色 BOSS 徽章区分；BOSS 的顶条仍由 `--stage-top` 控制（已通过=绿），不能在别处把它盖回橙色。

### 4.2 战斗场景 `battleBackdrop(stage)`

- 插入位置：`.battle-screen` 第一个子元素；`.aoki-arena-backdrop` 绝对铺满、`z-index: 0`、`pointer-events: none`；HUD、格子、单位、特效、日志都在它之上。
- 7 章 7 套远景：火山草坡风车 / 海湾灯塔 / 紫暮遗迹 / 极光雪原 / 云上日轮 / 星海裂隙 / 星陨王座；中央是椭圆草地或星台竞技场，格子在平台上方清晰可读；HUD 区域只留柔和天空与远云。
- 不要放高对比杂物在 3×3 格子后面；伤害浮字、图例、按钮不能被背景干扰。

### 4.3 开始页 `startBackdrop()`

- 插入 `.start-bg` 内；`.aoki-start-scene` 绝对铺满、`z-index: 1`、`pointer-events: none`；左侧文案卡与右侧伙伴卡在它之上。
- 画面：晴空、右上太阳、彩虹顶弧、云海远山、星点、底部一排浮岛、右侧终焉星庭、左侧灯塔岛。左右卡片外露的区域要有内容；中间不抢字。
- 开始页文案已改为“经典精灵 / 经典页游画风复刻 / CLASSIC SPRITES”，与 80 只经典名册一致。

### 4.4 SVG 注意事项

- 开始页复用地图岛屿/defs 时，`startBackdrop()` 末尾会把 `aqm-` 前缀替换为 `aqsm-`，避免隐藏的开始页与地图同时存在时 id 冲突；**改复用逻辑时保留这一句**。
- 单实例内不允许重复 id；新增渐变/裁剪 id 用 `aqm-`（地图）、`aqs-`（开始页）、`aqsm-`（开始页复用）、`aqa-`（战斗）前缀。
- 地图/开始页/战斗场景均需对 `state` 缺失、未知 `stage`、`AQ` 缺失容错，不抛异常。

---

## 5. UI 主题（`styles.css` + `styles-aoki.css` + `styles-classic.css` + `styles-map.css`）

加载顺序（`index.html`）：`styles.css → styles-aoki.css → styles-classic.css → styles-map.css`。
`styles.css` 是原始结构/布局/动画；`styles-aoki.css` 是**只换皮**的覆盖层；`styles-classic.css` 补官方立绘/待机动作/原版特效；`styles-map.css` 只写 `aoki-map-* / aoki-arena-* / aoki-start-*`。

### 覆盖范围

- **全局**：晴空渐变 body + 固定太阳/云团/草坡装饰；浅色 `color-scheme`；金棕滚动条、选区、焦点环；星点闪烁。
- **顶栏**：奶油半透明金边横条；左侧圆形星徽 + “微光驯灵录 / 经典复刻”；右侧金币胶囊、背包、音效、存档菜单（浅蓝/奶白按钮）。
- **顶栏签到入口**：右侧操作区新增日历小图标 +「签到」，今日可领时右上角有红点；只占按钮位，不改变资源胶囊只显示金币的约定。
- **标签**：圆角糖果按钮；当前项金黄渐变 + 底部小三角；五色小圆章（行/灵/阵/市/神）。
- **页头**：英文小眉题胶囊、深棕大标题、金边进度卡。
- **冒险**：地图 + 章节切换书签 + 当前章节标题与关卡卡。卡片底色/边框/抬头随章节主题色（七章各一套 token），顶部状态条固定表示状态：可挑战橙、已通过绿、未解锁灰；未解锁整卡灰底，已解锁未通过/已通过用橙/绿顶条区分；BOSS 同章同色系但用更深边、斜纹底和主题 BOSS 徽章区分。奖励/属性/伙伴信息用彩色小胶囊。
- **精灵图鉴**：筛选胶囊、稀有度徽章、圆润宠物卡；未拥有用淡色剪影 + 问号等级，不破坏获得提示。
- **编队/战前**：奶油面板、金边九宫格、斜纹不可用格、可用空格虚线 + 加号；敌我棋盘同尺寸；阵型页签为金黄胶囊；BOSS 横幅红金。
- **补给店 / 星神馆**：商品卡、契约卡、星神卡全部奶油金边；抽取面板淡紫金渐变；猎取弹窗、已获列表与星神图鉴使用同一套星神/星元图标；星神背包每行 5 张紧凑实例卡，只显示图标、名字、等级、当前效果，悬停显示满级效果与星神经验，图标上标记「已装备」；馆内不放大号已获种数统计。
- **弹窗**：羊皮纸底 + 金框（`box-shadow` 叠圈不占布局）+ 红色圆关闭；初始伙伴三张卡、详情三栏、背包、存档菜单统一。
 - **每日签到弹窗**：羊皮纸大板、红色糖纸绶带、七张奶油金边奖励卡与金币/药水/经验果徽章；今日红金高亮，已领取盖章并保留可见文字；第 7 天用更宽的金卡突出。领取后显示金色放射光和成功条，但状态不能只靠动画或颜色表达。
- **精灵详情**：左立绘卡、中星神圆槽 + 技能、右属性/天赋/学习力；原版特效与形态链（`skill-origin` / `pet-chain-line` / `origin-chip` / `group-chip`）在亮底可读。
- **星神图标**：14 种星神与 3 种星元使用 `assets/star-gods/` 的 40×40 页游配置页原图标，不重绘；圆形槽位以图标为芯，保留紫金边框。
- **战斗**：顶部奶油控制条；状态/图例深色胶囊保证亮背景可读；场景透出；战斗日志奶油底深棕字；结算卡片奶油金边；VICTORY 放射光暖金。
- **成长弹窗**：升级/进化/天赋/天赋药均为奶油卡片 + 放射光；天赋对照表用淡绿/淡红行；数值深金粗体；无滚动条。
- **toast**：奶油金边小条 + 彩色状态边。

### 战斗演出配色

- 技能切入横幅采用奥奇式**亮色丝带**：我方暖金/橙红渐变，敌方蓝紫/玫红渐变；保留左右镜像、约 3/4 宽、约 158px 高与现有入场动画；固定在顶部 HUD 区（`top: 8px`）展开，不能压住九宫格内的宠物；深棕/白色高对比文字，不用深海军蓝大底。
- 收尾 VICTORY 为暖金/橙放射光；副标题与 kicker 用深棕或白字深描边，不能橙字压橙底看不清；DEFEAT/DRAW 用冷蓝灰放射光。
- 伤害浮字在亮背景上用深色描边/胶囊底；顶部图例保持常驻。

### 动效

- 保留并美化：标签/卡片 hover、弹窗入场、开始页云与太阳、地图路径/节点、战斗切入/收尾、宠物待机、成长放射光、按钮按压。
- 不写全局 `prefers-reduced-motion` 禁用；仅装饰性 `aoki-*` 动画可单独关闭。
- 不覆盖 `.unit`、`.battle-screen.is-shaking`、`.fx-*` 的既有 animation/transform；只改颜色/背景/阴影/伪元素。

---

## 6. 关键组件尺寸（1440×1000 基准）

| 组件 | 规则 |
|---|---|
| 地图 | 约 1132×406px（viewBox 1200×430），页头下方 12px，章节切换条前 30px；章节切换条高约 105px，宽屏 7 枚书签，窄屏横向滚动；章节锚点/滚动偏移按顶栏高度计算 |
| 战前弹窗 | `96vw`，最大 `1380px`，`max-height: 94vh`；`.prep-scroll` 在 1440×1000 不滚动；操作栏固定在滚动区外 |
| 敌我九宫格 | 同尺寸、顶部对齐；`styles-aoki.css` 不改 prep 的 padding/字号/行高/边框宽度，只改颜色/渐变/box-shadow/outline |
| 成长弹窗 | 不加 padding/字号/边框宽度；金框用 box-shadow；天赋/进化/五次改造无滚动条 |
 | 签到弹窗 | 最大 1120px；1440×1000 领取前后均无内部滚动；≤980px 改 4 列、≤600px 改 2 列，第 7 天卡跨两列，窄屏允许内部纵向滚动但页面无横向溢出 |
| 战斗 | 两侧 `.battle-field` 我方在左、敌方在右；`.battle-grid` 以 1.5× 为基准：3×141px 列 / 162px 行；≤1120px 129×153，≤980px 117×141，≤780px 132×151.5；≤920px 改为上下堆叠并在 `.battle-root` 内滚动；短视口按高度降档，避免棋盘溢出屏幕 |
| 立绘尺寸 | 开始页 120px、初始卡 124px、图鉴 92px、商店 72px、棋盘 58px、详情 184px、战斗 102px（1.5×，随 `--battle-scale`）、切入 146px（以 `styles-classic.css` 为准） |

---

## 7. 回归红线

改任何视觉前先跑一遍 `node tools/browser_check.js`（见 README 的前置条件）。必须保持：

1. 战前一屏无内部滚动：`.prep-scroll.scrollHeight <= clientHeight + 2`；开始战斗按钮在首屏。
2. 敌我 `.board-cell` / `.enemy-board-cell` 尺寸差 <1px；两棋盘宽高与 top 差 <1px。
3. 天赋改造、五次改造、进化、升级弹窗无滚动条溢出。
4. 战斗两侧顺序 `player-field` 在左、`enemy-field` 在右；近战位移可被检测；超杀切入/收尾/开场可捕获；`prefers-reduced-motion: reduce` 下核心动画仍播放。
5. 顶栏资源胶囊只显示金币；背包三种药水齐全。
6. 80 张图鉴卡全部渲染；初始三只、30 个首通伙伴、50 个商店契约（含另两位初始）均可获得。
7. 浏览器 console 无 error；无 404。
8. 无外部网络请求；所有图片/字体/脚本/样式来自本地文件。
9. 战斗九宫格与宠物约为原尺寸的 1.5 倍（1440×1000 下格子 141×162、战斗立绘 102px、单位宽 132px），敌我同尺寸；超杀切入横幅在顶部 HUD 区展开，不遮挡任何宠物。

---

## 8. 如何扩展

- **加一只经典精灵**：改 `log/roster_raw.json` / `tools/classic_ops.js` → 运行 `node tools/build_classic_data.js` 生成 `js/classic_data.js`；把 256×256 透明 PNG 放进 `assets/pets/`；在 `js/art.js` 的 `CLASSIC_KIND` 补 id→kind（若兜底要更贴形可加 name 变体）。`AQ.petArt` 会自动接上。
- **改主题**：优先改 `styles-aoki.css` 的 `--aoki-*` token 与对应区块；不要在 `styles.css` 里改布局；新增覆盖请放在 `styles-aoki.css` 末尾并写清约束。
- **改地图**：`js/map-art.js` 的 `CHAPTERS` / `NODES` / `ISLANDS` / `ARENA` / `START` 数据区；`styles-map.css` 只写 `aoki-*` 前缀；改完跑地图/战斗/开始页预览与真实页面。
- **加章节/改章名**：同步 `AQ.STAGES`、地图 `CHAPTERS` 与 `NODES`、战斗 `ARENA` 主题，并在 `styles-aoki.css` 为 `.chapter-tab[data-chapter="N"]` / `.chapter-block[data-chapter="N"]` 补一组 `--ch-*` 主题 token；4 字章名是当前旗标与书签排版假设。
- **新增动画**：优先 CSS keyframes 放在 `styles-aoki.css` / `styles-classic.css`；核心战斗动作仍由 `ui.js` 的 Web Animations + 既有 `.fx-*` 负责。

---

## 9. 验收清单

- [x] 开始页：晴空浮岛全景、太阳/彩虹/云海、左文案卡 + 右三主宠卡、CLASSIC SPRITES、80/7/36 数字、经典页游画风复刻文案。
- [x] 冒险页：奥奇大陆世界地图 7 岛 7 地标、地图旗标与章节书签同步切换、只展示当前章节关卡、章节主题色、可挑战橙/已通过绿/未解锁灰三态（BOSS 与普通关区分）、桌面与窄屏可用。
- [x] 80 只精灵（154 形态）官方 256×256 立绘正常显示，无缺图/错图/像素化；缺图时 AQ_ART 兜底。
- [x] 精灵图鉴、详情、编队、战前、战斗、结算、成长弹窗全部统一为奶油金边奥奇风。
- [x] 战斗 7 章主题背景，我方在左、敌方在右，HUD/浮字/图例在亮背景可读。
- [x] 核心动画（开场、超杀切入、近战位移、收尾、成长弹窗）在 `prefers-reduced-motion: reduce` 下仍播放。
- [x] 战前一屏、成长弹窗无滚动条、布局尺寸与拖拽等回归项通过 `tools/browser_check.js`。
- [x] `node tests/test_core.js`（66 项）与 `node tests/test_progression.js`（kula 8 轮 / baobao 3 轮 / lanlan 15 轮）通过。
- [x] 无外部 CDN/字体/网络请求；`screenshots/` 为新画风截图；`preview/` 临时目录已清理。
