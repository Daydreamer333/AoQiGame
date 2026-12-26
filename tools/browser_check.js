/*
 * 用 Edge/Chrome 的 DevTools 协议走一遍主要流程，并保存截图。
 * 前置：
 *   1. 本地静态服务：python -m http.server 8765 --bind 127.0.0.1
 *   2. Edge 用 --remote-debugging-port=9333 启动
 * 用法：
 *   node tools/browser_check.js
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const CDP_PORT = process.env.CDP_PORT || '9333';
const PAGE_URL = process.env.PAGE_URL || 'http://127.0.0.1:8765/';
const SHOT_DIR = process.env.SHOT_DIR ? path.resolve(process.env.SHOT_DIR) : path.resolve(__dirname, '..', 'screenshots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function main() {
  const list = await (await fetch('http://127.0.0.1:' + CDP_PORT + '/json/list')).json();
  const target = list.find(t => t.type === 'page' && t.url.startsWith(PAGE_URL.replace(/\/$/, '')));
  if (!target) throw new Error('找不到游戏页面目标，请确认 Edge 已打开 ' + PAGE_URL);

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const errors = [];
  ws.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(JSON.stringify(msg.error)));
      else resolve(msg.result);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      errors.push('exception: ' + (msg.params.exceptionDetails.exception && msg.params.exceptionDetails.exception.description || msg.params.exceptionDetails.text));
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      errors.push('console.error: ' + msg.params.args.map(a => a.value || a.description || '').join(' '));
    } else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
      errors.push('log.error: ' + msg.params.entry.text);
    }
  });

  function send(method, params) {
    return new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params: params || {} }));
    });
  }

  async function evaluate(expression, awaitPromise) {
    const res = await send('Runtime.evaluate', {
      expression, returnByValue: true, awaitPromise: awaitPromise !== false
    });
    if (res.exceptionDetails) {
      const d = res.exceptionDetails;
      throw new Error('evaluate failed: ' + (d.exception && d.exception.description || d.text));
    }
    return res.result ? res.result.value : undefined;
  }

  async function waitFor(selector, timeout) {
    const end = Date.now() + (timeout || 8000);
    while (Date.now() < end) {
      if (await evaluate('!!document.querySelector(' + JSON.stringify(selector) + ')')) return true;
      await sleep(70);
    }
    throw new Error('等待元素超时: ' + selector);
  }

  async function waitGone(selector, timeout) {
    const end = Date.now() + (timeout || 5000);
    while (Date.now() < end) {
      if (!await evaluate('!!document.querySelector(' + JSON.stringify(selector) + ')')) return true;
      await sleep(60);
    }
    throw new Error('元素没有消失: ' + selector);
  }

  async function click(selector) {
    const result = await evaluate('(()=>{const el=document.querySelector(' + JSON.stringify(selector) + ');if(!el)return {ok:false,why:"missing"};if(el.disabled)return {ok:false,why:"disabled"};el.click();return {ok:true};})()');
    if (!result.ok) throw new Error('点击失败 ' + selector + ' (' + result.why + ')');
  }

  async function openStationCodex() {
    await click('.tab-btn[data-tab="shop"]');
    await sleep(120);
    await click('[data-action="open-codex"]');
    await waitFor('.roster-grid');
    await sleep(140);
  }

  async function screenshot(name) {
    // 清掉测试快速点击造成的 toast，让截图干净；实际游戏里 toast 会自然消失。
    await evaluate('(()=>{const r=document.querySelector("#toast-root");if(r)r.innerHTML="";})()');
    const shot = await send('Page.captureScreenshot', { format: 'png', fromSurface: true });
    const file = path.join(SHOT_DIR, name);
    fs.writeFileSync(file, Buffer.from(shot.data, 'base64'));
    console.log('screenshot ' + name);
  }

  async function reload() {
    await send('Page.navigate', { url: PAGE_URL });
    await waitFor('#screen-start');
    await sleep(500);
  }

  function save() {
    return evaluate('JSON.parse(localStorage.getItem("weiguang_xunling_save_v1"))');
  }

  async function dismissGrowth() {
    const present = await evaluate('!!document.querySelector("#growth-root .growth-overlay")');
    if (present) {
      await waitFor('.growth-popup-card');
      await sleep(120);
      await click('[data-action="close-growth-popup"]');
      await waitGone('#growth-root .growth-overlay');
      await sleep(100);
    }
    return present;
  }

  async function waitBattleResult(timeout) {
    const end = Date.now() + (timeout || 12000);
    while (Date.now() < end) {
      if (await evaluate('!!document.querySelector("#battle-result")')) return;
      await sleep(90);
    }
    throw new Error('战斗没有在限定时间内进入结算');
  }

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  // 刻意模拟“系统开启减少动态效果”：游戏里的战斗、超杀切入、成长弹窗动画仍必须播放，
  // 不能再被全局 CSS 压成 0 秒（这正是之前看不到超杀横幅的原因）。
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

  // 干净的本地存档
  await evaluate('localStorage.clear()');
  await reload();

  console.log('start screen loaded');
  await screenshot('01-start.png');
  await click('[data-action="show-starter"]');
  await waitFor('.starter-card');
  await sleep(150);
  await screenshot('02-starter.png');

  await click('[data-action="pick-starter"][data-pet="kula"]');
  // 选完初始精灵后，每日签到的首日弹窗会自动出现，先检查签到板再领奖。
  await waitFor('#modal-root .modal-signin');
  await sleep(250);
  const signInStart = await evaluate(`(()=>{
    const root = document.querySelector('#modal-root .modal-signin');
    const scroll = root.querySelector('.modal-scroll');
    const days = [...root.querySelectorAll('.signin-day-card')];
    const button = root.querySelector('.signin-claim-btn');
    return {
      days: days.length,
      today: days.filter(d => d.classList.contains('is-today')).map(d => d.dataset.signinDay),
      hasButton: !!button && !button.disabled,
      scrollOverflow: scroll.scrollHeight > scroll.clientHeight + 1,
      pageOverflow: document.documentElement.scrollWidth > innerWidth,
      stamp: root.querySelectorAll('.signin-claimed-stamp').length
    };
  })()`);
  if (signInStart.days !== 7 || signInStart.today.join(',') !== '1' || !signInStart.hasButton || signInStart.scrollOverflow || signInStart.pageOverflow || signInStart.stamp !== 0) {
    throw new Error('签到板初始状态不正确: ' + JSON.stringify(signInStart));
  }
  await screenshot('31-daily-signin.png');
  const signInCoins = (await save()).coins;
  await click('.signin-claim-btn');
  await waitFor('.signin-claimed-stamp');
  await sleep(180);
  const signInAfter = await evaluate(`(()=>{
    const root = document.querySelector('#modal-root .modal-signin');
    const scroll = root.querySelector('.modal-scroll');
    const button = root.querySelector('.signin-claim-btn');
    return {
      saved: JSON.parse(localStorage.getItem('weiguang_xunling_save_v1')).dailySignIn,
      button: button.textContent,
      disabled: button.disabled,
      stamps: root.querySelectorAll('.signin-claimed-stamp').length,
      live: root.querySelector('.signin-live').textContent,
      scrollOverflow: scroll.scrollHeight > scroll.clientHeight + 1,
      redDot: !!document.querySelector('.signin-top-dot')
    };
  })()`);
  if (!signInAfter.disabled || signInAfter.stamps !== 1 || signInAfter.saved.streak !== 1 || !signInAfter.live.includes('金币 ×50') || signInAfter.scrollOverflow || signInAfter.redDot) {
    throw new Error('签到领取状态不正确: ' + JSON.stringify(signInAfter));
  }
  if ((await save()).coins !== signInCoins + 50) throw new Error('首日签到没有发放 50 金币');
  await screenshot('32-daily-signin-claimed.png');
  await click('#modal-root [data-action="close-modal"]');
  await waitGone('#modal-root .modal-signin');
  await waitFor('.stage-card');
  await sleep(300);
  await screenshot('03-adventure.png');

  const game0 = await save();
  if (game0.starterId !== 'kula' || !game0.pets.kula) throw new Error('新游戏没有创建成功');
  console.log('new game ok, coins=' + game0.coins);
  const mainTabs = await evaluate('Array.from(document.querySelectorAll(".tab-btn")).map(b=>({key:b.dataset.tab,label:b.querySelector(".tab-label").textContent}))');
  if (mainTabs.length !== 5 || mainTabs.some(t => t.key === 'spirits') || !mainTabs.some(t => t.key === 'shop' && t.label === '精灵驿站') || !mainTabs.some(t => t.key === 'gacha' && t.label === '扭蛋屋')) {
    throw new Error('主标签没有合并为「精灵驿站」: ' + JSON.stringify(mainTabs));
  }

  await click('.tab-btn[data-tab="gacha"]');
  await waitFor('.gg-hero');
  const gachaSmoke = await evaluate(`(() => ({
    poolCards: document.querySelectorAll('.gg-pool-card').length,
    exchangeCards: document.querySelectorAll('.gg-ex-card').length,
    drawButtons: document.querySelectorAll('[data-action="gacha-draw"]').length,
    hasPityWord: /保底/.test(document.querySelector('.gg-hero').innerText.replace(/不设保底|无保底/g, '')),
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1
  }))()`);
  if (gachaSmoke.poolCards !== 5 || gachaSmoke.exchangeCards !== 4 || gachaSmoke.drawButtons !== 2 || gachaSmoke.hasPityWord || gachaSmoke.overflow) {
    throw new Error('扭蛋屋主界面不完整: ' + JSON.stringify(gachaSmoke));
  }
  await click('#view [data-action="open-gacha-pool"]');
  await waitFor('.gg-pool-content');
  const gachaPoolSmoke = await evaluate(`(() => ({
    text: document.querySelector('.gg-pool-content').innerText,
    rows: document.querySelectorAll('.gg-prob tbody tr').length,
    rowsInView: document.querySelector('.modal-scroll').scrollHeight <= document.querySelector('.modal-scroll').clientHeight + 1
  }))()`);
  if (gachaPoolSmoke.rows !== 16 || !gachaPoolSmoke.text.includes('100.00%') || !gachaPoolSmoke.text.includes('无保底') || !gachaPoolSmoke.text.includes('兑换不是保底')) {
    throw new Error('扭蛋奖池与概率弹窗不完整: ' + JSON.stringify(gachaPoolSmoke).slice(0, 500));
  }
  await click('#modal-root [data-action="close-modal"]');
  await waitGone('#modal-root .gg-pool-content');
  await click('.tab-btn[data-tab="adventure"]');
  await waitFor('.stage-card');

  // 冒险页只展示一个章节的关卡；章节书签与地图旗标都能切换章节，主题色随章节变化。
  const initialAdventure = await evaluate(`(()=>{
    const block = document.querySelector('.chapter-block');
    const cards = [...document.querySelectorAll('.stage-card')];
    const tabs = [...document.querySelectorAll('.chapter-tab')];
    const selectedMap = document.querySelector('.aoki-map-node.is-selected');
    return {
      chapter: block ? block.dataset.chapter : '',
      stageIds: cards.map(c => Number(c.dataset.stage)),
      blocks: document.querySelectorAll('.chapter-block').length,
      tabCount: tabs.length,
      activeTabs: tabs.filter(t => t.classList.contains('active')).map(t => Number(t.dataset.chapter)),
      selectedMapChapter: selectedMap ? Number(selectedMap.dataset.chapter) : 0,
      theme: block ? getComputedStyle(block).getPropertyValue('--ch-main').trim() : ''
    };
  })()`);
  const expectedCh1 = await evaluate('AQ.STAGES.filter(s => s.chapter === 1).map(s => s.id)');
  const expectedCh2Count = await evaluate('AQ.STAGES.filter(s => s.chapter === 2).length');
  if (initialAdventure.chapter !== '1' || initialAdventure.blocks !== 1 ||
      initialAdventure.stageIds.join(',') !== expectedCh1.join(',') ||
      initialAdventure.tabCount !== 7 || initialAdventure.activeTabs.join(',') !== '1' ||
      initialAdventure.selectedMapChapter !== 1 || !initialAdventure.theme) {
    throw new Error('冒险页初始没有只展示第一章或缺少章节切换: ' + JSON.stringify(initialAdventure));
  }
  await click('.chapter-tab[data-chapter="2"]');
  await sleep(150);
  const chapterTwoView = await evaluate(`(()=>{
    const block = document.querySelector('.chapter-block');
    const cards = [...document.querySelectorAll('.stage-card')];
    const selectedMap = document.querySelector('.aoki-map-node.is-selected');
    return {
      chapter: block ? block.dataset.chapter : '',
      stageIds: cards.map(c => Number(c.dataset.stage)),
      blocks: document.querySelectorAll('.chapter-block').length,
      activeTab: Number((document.querySelector('.chapter-tab.active') || {dataset:{}}).dataset.chapter || 0),
      selectedMapChapter: selectedMap ? Number(selectedMap.dataset.chapter) : 0,
      theme: block ? getComputedStyle(block).getPropertyValue('--ch-main').trim() : ''
    };
  })()`);
  if (chapterTwoView.chapter !== '2' || chapterTwoView.stageIds.length !== expectedCh2Count ||
      chapterTwoView.blocks !== 1 || chapterTwoView.activeTab !== 2 || chapterTwoView.selectedMapChapter !== 2) {
    throw new Error('点击章节书签没有切到第二章关卡: ' + JSON.stringify(chapterTwoView));
  }
  if (!chapterTwoView.theme || chapterTwoView.theme === initialAdventure.theme) {
    throw new Error('切换章节后关卡主题色没有变化: ' + JSON.stringify({ ch1: initialAdventure.theme, ch2: chapterTwoView.theme }));
  }
  await evaluate('(()=>{const el=document.querySelector(".aoki-map-node[data-chapter=\\"3\\"]");el.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true}));})()');
  await waitFor('.chapter-block[data-chapter="3"]');
  await sleep(160);
  const mapSwitchView = await evaluate(`(()=>{
    const block = document.querySelector('.chapter-block');
    const wrap = document.querySelector('#chapter-switch');
    const topbar = document.querySelector('#topbar');
    const wrapRect = wrap ? wrap.getBoundingClientRect() : null;
    const barRect = topbar ? topbar.getBoundingClientRect() : null;
    return {
      chapter: block ? block.dataset.chapter : '',
      activeTab: Number((document.querySelector('.chapter-tab.active') || {dataset:{}}).dataset.chapter || 0),
      selectedMapChapter: Number((document.querySelector('.aoki-map-node.is-selected') || {dataset:{}}).dataset.chapter || 0),
      switchVisible: !!(wrapRect && barRect && wrapRect.top >= barRect.bottom - 1 && wrapRect.bottom <= innerHeight),
      scrolled: window.scrollY > 0
    };
  })()`);
  if (mapSwitchView.chapter !== '3' || mapSwitchView.activeTab !== 3 || mapSwitchView.selectedMapChapter !== 3) {
    throw new Error('点击地图旗标没有切换章节: ' + JSON.stringify(mapSwitchView));
  }
  if (!mapSwitchView.scrolled || !mapSwitchView.switchVisible) {
    throw new Error('点击地图旗标后没有把章节切换区滚入视野: ' + JSON.stringify(mapSwitchView));
  }
  await click('.chapter-tab[data-chapter="1"]');
  await waitFor('.chapter-block[data-chapter="1"]');
  await sleep(120);
  await evaluate('window.scrollTo(0, 0)');

  // 顶栏只显示金币；所有药水收进“背包”弹窗。
  const topResources = await evaluate('Array.from(document.querySelectorAll("#topbar .resource-pill")).map(x=>x.textContent.trim())');
  if (topResources.length !== 1 || !topResources[0].includes('金币')) throw new Error('顶栏仍显示金币以外的资源: ' + JSON.stringify(topResources));
  await click('[data-action="open-backpack"]');
  await waitFor('.backpack-grid');
  await sleep(120);
  const bagText = await evaluate('document.querySelector(".backpack-grid").textContent');
  if (!bagText.includes('学习力药水') || !bagText.includes('万众瞩目药') || !bagText.includes('王者无敌药')) throw new Error('背包没有显示全部药水: ' + bagText);
  if (!bagText.includes('小经验果') || !bagText.includes('大经验果') || !bagText.includes('满级经验果')) throw new Error('背包没有显示三种经验果: ' + bagText);
  const bagCards = await evaluate('document.querySelectorAll(".backpack-grid .bag-card").length');
  if (bagCards !== 6) throw new Error('背包药水与经验果数量不是 6 种: ' + bagCards);
  await screenshot('26-backpack.png');
  await click('[data-action="close-modal"]');
  await waitGone('.backpack-grid');
  await sleep(80);

  // 进入第一关的战前准备：确认敌方九宫格布阵、推荐战力 + 速度一栏、
  // 无下拉框/旧阵型框、无已去掉的说明文案，并显示稀有掉落入口。
  await click('.stage-card[data-stage="1"]');
  await waitFor('.prep-grid');
  await sleep(200);
  const prepInfo = await evaluate(`(()=>{
    const modal = document.querySelector('.prep-modal');
    return {
      cells: document.querySelectorAll('.prep-enemy-box .enemy-board-cell.occupied').length,
      canvas: !!document.querySelector('.prep-enemy-box .enemy-board-canvas'),
      speed: (document.querySelector('.prep-enemy-box .prep-speed') || {}).innerText || '',
      enemyPower: (document.querySelector('.prep-enemy-box .prep-team-power') || {}).innerText || '',
      headText: (modal && modal.querySelector('.modal-head') || {}).innerText || '',
      hasVitals: !!document.querySelector('.prep-vitals'),
      rare: (document.querySelector('.prep-rare') || {}).innerText || '',
      essences: (document.querySelector('.prep-reward-tiles') || {}).innerText || '',
      guarantee: (document.querySelector('.prep-reward-tiles') || {}).innerText || '',
      legacyGuarantee: !!document.querySelector('.prep-guarantee'),
      text: modal ? modal.innerText : '',
      hasPowerCompare: !!document.querySelector('.power-compare'),
      hasSelect: !!document.querySelector('.prep-modal select'),
      hasPills: !!document.querySelector('.prep-modal .formation-pills'),
      tabs: document.querySelectorAll('.prep-modal .formation-tab').length,
      teamPower: (document.querySelector('.prep-team-power') || {}).innerText || '',
      teamPowerValue: (document.querySelector('.prep-team-power b') || {}).textContent || '',
      planButton: !!document.querySelector('.prep-deploy-actions [data-action="open-formation-modal"]'),
      autoFillButton: !!document.querySelector('.prep-deploy-actions [data-action="auto-fill"]'),
      trayMiniButtons: document.querySelectorAll('.prep-modal .tray-mini-btn').length,
      rareRows: document.querySelectorAll('.prep-rare .rare-drop').length,
      enemyCols: Array.from(document.querySelectorAll('.prep-enemy-box .board-col-label')).map(e => e.textContent),
      enemySlotOrder: Array.from(document.querySelectorAll('.prep-enemy-box .enemy-board-cell[data-enemy-slot]')).map(e => e.dataset.enemySlot).join(','),
      sameCellSize: (()=>{
        const a = document.querySelector('.prep-deploy .board-cell');
        const b = document.querySelector('.prep-enemy-box .enemy-board-cell');
        if (!a || !b) return false;
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        return Math.abs(ra.width - rb.width) < 1 && Math.abs(ra.height - rb.height) < 1;
      })(),
      sameBoardBox: (()=>{
        const a = document.querySelector('.prep-deploy .board-grid');
        const b = document.querySelector('.prep-enemy-box .enemy-board-grid');
        if (!a || !b) return false;
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        return Math.abs(ra.width - rb.width) < 1 && Math.abs(ra.height - rb.height) < 1 && Math.abs(ra.top - rb.top) < 1;
      })()
    };
  })()`);
  if (prepInfo.cells !== 1 || !prepInfo.canvas) throw new Error('战前没有显示敌方布阵');
  const expectedPower = await evaluate('(()=>{const s=JSON.parse(localStorage.getItem("weiguang_xunling_save_v1"));const A=window.AQ;const st=A.STAGE_BY_ID[1];return {recommended:A.recommendedPowerFor(st),team:A.lineupPower(s),blurb:A.STAGE_BLURB[1],level:st.recommended,chapterName:st.chapterName};})()');
  if (prepInfo.hasPowerCompare || prepInfo.text.includes('我方阵容战力') || prepInfo.text.includes('敌方阵容战力') || prepInfo.text.includes('战力占优') || prepInfo.text.includes('战力吃紧')) {
    throw new Error('战前仍显示双方阵容战力对比: ' + prepInfo.text);
  }
  if (prepInfo.hasVitals) throw new Error('战前仍保留旧推荐战力/速度横栏');
  if (!prepInfo.enemyPower.includes('推荐战力') || !prepInfo.enemyPower.includes(expectedPower.recommended.toLocaleString('en-US'))) {
    throw new Error('敌方布阵标题后没有显示推荐战力: ' + prepInfo.enemyPower);
  }
  if (!prepInfo.speed.includes('我方全员速度') || !prepInfo.speed.includes('敌方全员速度') || !prepInfo.speed.includes('我方先手')) {
    throw new Error('双方全员速度没有放在敌方布阵下方: ' + prepInfo.speed);
  }
  if (!prepInfo.headText.includes(expectedPower.blurb) || !prepInfo.headText.includes('推荐等级 Lv.' + expectedPower.level) || !prepInfo.headText.includes(expectedPower.chapterName)) {
    throw new Error('关卡简介/推荐等级/章节没有放进关卡标题栏: ' + prepInfo.headText);
  }
  if (!prepInfo.planButton || !prepInfo.autoFillButton) throw new Error('自动上阵左边缺少布阵按钮，或自动上阵按钮丢失');
  if (prepInfo.hasSelect || prepInfo.hasPills || prepInfo.tabs !== 7) {
    throw new Error('战前仍有下拉框/旧阵型框，或阵型页签数量不对: ' + JSON.stringify(prepInfo));
  }
  for (const banned of [
    '单形体首领：整支队伍合力击破它。',
    '首领带随从：小怪与首领同场，需要一并应对。',
    '同套九宫格，悬停可看战力。',
    '点击精灵培养 · 拖到格子上阵 · 格间拖动互换',
    '拖拽布阵，格间互换；点击精灵培养，× 撤下。',
    '点击精灵可培养',
    '通关后，上阵精灵自动获得本关经验。',
    '5 名对手',
    '可用精灵'
  ]) {
    if (prepInfo.text.includes(banned)) throw new Error('战前仍显示已去掉的说明: ' + banned);
  }
  if (!prepInfo.rare.includes('稀有掉落')) throw new Error('战前没有显示稀有掉落: ' + prepInfo.rare);
  // 第四轮反馈：我方阵容标题后战力（实时）、紧凑候补卡片、敌军同尺寸镜像九宫格、普通关 3 种低概率稀有掉落。
  if (!prepInfo.teamPower.includes('战力') || !prepInfo.teamPower.includes(expectedPower.team.toLocaleString('en-US'))) {
    throw new Error('我方阵容标题后没有显示实时阵容战力: ' + prepInfo.teamPower);
  }
  if (prepInfo.trayMiniButtons !== 0) throw new Error('可用精灵卡片仍带有上阵/撤下小按钮: ' + prepInfo.trayMiniButtons);
  if (prepInfo.rareRows !== 3 || prepInfo.rare.includes('稀有伙伴') || prepInfo.rare.includes('王者无敌药')) {
    throw new Error('普通关稀有掉落应只有星神、万众瞩目药、学习力药水三种: ' + prepInfo.rare);
  }
  for (const want of ['紫色星神', '万众瞩目药', '学习力药水', '16%', '1%']) {
    if (!prepInfo.rare.includes(want)) throw new Error('普通关稀有掉落缺少条目或概率: ' + want + ' / ' + prepInfo.rare);
  }
  if (!prepInfo.guarantee.includes('随机星神') || !prepInfo.guarantee.includes('×1')) throw new Error('普通关首通奖励没有显示随机星神: ' + prepInfo.guarantee);
  if (prepInfo.legacyGuarantee) throw new Error('普通关仍显示独立的“首通必掉”说明');
  if (!prepInfo.essences.includes('小星元') || !prepInfo.essences.includes('×2')) {
    throw new Error('普通关首通战前没有显示星元奖励: ' + prepInfo.essences);
  }
  if (prepInfo.enemyCols.join(',') !== '前排,中排,后排') throw new Error('敌方九宫格没有按战斗中的左右镜像列顺序展示: ' + JSON.stringify(prepInfo.enemyCols));
  if (prepInfo.enemySlotOrder !== '1,4,7,2,5,8,3,6,9') throw new Error('敌方九宫格没有按战斗中的对称顺序布局: ' + prepInfo.enemySlotOrder);
  if (!prepInfo.sameCellSize) throw new Error('敌方布阵格子尺寸与我方阵容不一致');
  if (!prepInfo.sameBoardBox) throw new Error('敌方布阵九宫格与我方阵容大小或顶部位置不一致');
  await screenshot('04-prep.png');
  // 战前准备里的「布阵」打开与编队页同样的弹窗，关闭后回到同一场战前准备。
  await click('.prep-deploy-actions [data-action="open-formation-modal"]');
  await waitFor('#modal-root .formation-editor.formation-redesign');
  await sleep(170);
  const prepFormationModal = await evaluate(`(()=>{const r=document.querySelector('#modal-root .formation-editor.formation-redesign');return {editor:!!r,left:!!(r&&r.querySelector('.formation-board-pane')),right:!!(r&&r.querySelector('.formation-pet-pane')),pager:!!(r&&r.querySelector('.formation-pet-pager')),back:!!document.querySelector('#modal-root [data-action="close-modal"]')};})()`);
  if (!prepFormationModal.editor || !prepFormationModal.left || !prepFormationModal.right || !prepFormationModal.pager || !prepFormationModal.back) {
    throw new Error('战前布阵按钮没有打开完整编队弹窗: ' + JSON.stringify(prepFormationModal));
  }
  await click('#modal-root .modal-close');
  await waitFor('.prep-modal .prep-deploy');
  await sleep(120);
  if (!await evaluate('!!document.querySelector(".prep-modal") && !document.querySelector("#modal-root .formation-editor")')) throw new Error('布阵弹窗关闭后没有回到战前准备');
  // 真实拖拽事件：把我方棋盘上的小酷从 5 号格拖到 4 号空格。
  const dragInfo = await evaluate('(()=>{const from=document.querySelector(".prep-deploy .board-cell.occupied[data-drag-pet=\'kula\']");const cell=document.querySelector(".prep-deploy .board-cell.usable.empty[data-drop-slot=\'4\']");if(!from||!cell)return {ok:false,why:"missing"};const dt=new DataTransfer();from.dispatchEvent(new DragEvent("dragstart",{bubbles:true,cancelable:true,dataTransfer:dt}));cell.dispatchEvent(new DragEvent("dragover",{bubbles:true,cancelable:true,dataTransfer:dt}));cell.dispatchEvent(new DragEvent("drop",{bubbles:true,cancelable:true,dataTransfer:dt}));from.dispatchEvent(new DragEvent("dragend",{bubbles:true,dataTransfer:dt}));return {ok:true,placements:JSON.parse(localStorage.getItem("weiguang_xunling_save_v1")).lineup.placements};})()');
  if (!dragInfo.ok || dragInfo.placements['4'] !== 'kula') throw new Error('拖拽布阵没有生效: ' + JSON.stringify(dragInfo));
  await sleep(130);

  // 换一个阵型看看重排
  await click('[data-action="formation"][data-formation="crit"]');
  await sleep(150);
  const line1 = await evaluate('JSON.parse(localStorage.getItem("weiguang_xunling_save_v1")).lineup');
  if (line1.formation !== 'crit') throw new Error('换阵失败');
  // 阵容战力随上阵/下场实时变化：清空 → 0；自动上阵后恢复为实际阵容战力。
  await click('[data-action="clear-lineup"]');
  await sleep(120);
  const clearedPower = await evaluate('document.querySelector(".prep-team-power b").textContent.trim()');
  if (clearedPower !== '0') throw new Error('清空上阵后我方阵容战力没有归零: ' + clearedPower);
  await click('[data-action="auto-fill"]');
  await sleep(150);
  const refilled = await evaluate('(()=>{const s=JSON.parse(localStorage.getItem("weiguang_xunling_save_v1"));return {shown:document.querySelector(".prep-team-power b").textContent.trim(), actual:AQ.lineupPower(s).toLocaleString("en-US"), count:AQ.lineupMembers(s).length};})()');
  if (refilled.count < 1 || refilled.shown !== refilled.actual) throw new Error('自动上阵后我方阵容战力没有实时更新: ' + JSON.stringify(refilled));
  // 战前准备：内容不滚动就能全部看到，开始按钮始终在弹窗底部。
  const prepFit = await evaluate('(()=>{const s=document.querySelector(".prep-scroll");const b=document.querySelector(".prep-actions [data-action=\'start-battle\']");const r=b?b.getBoundingClientRect():null;return {scrollH:s?s.scrollHeight:0,clientH:s?s.clientHeight:0,btnBottom:r?r.bottom:0,innerH:innerHeight};})()');
  if (!prepFit.scrollH || prepFit.scrollH > prepFit.clientH + 2) throw new Error('战前准备仍需滚动才能看到全部内容: ' + JSON.stringify(prepFit));
  if (!prepFit.btnBottom || prepFit.btnBottom > prepFit.innerH) throw new Error('战前开始按钮不在首屏: ' + JSON.stringify(prepFit));
  // 点击已上阵精灵应直接进入培养（精灵详情），关闭后回到同一战前准备。
  await click('.prep-grid .board-cell.occupied[data-action="open-pet"]');
  await waitFor('.pet-modal-top');
  await sleep(160);
  if (!await evaluate('document.querySelector(".pet-big-name").textContent.includes("小酷")')) throw new Error('战前点击精灵没有打开培养详情');
  const petSkillUi = await evaluate('({text:document.querySelector(".portrait-skill-list").innerText,origin:document.querySelectorAll(".portrait-skill-list .skill-origin").length})');
  if (petSkillUi.origin !== 0 || petSkillUi.text.includes('原版特效') || /\b(?:patk|matk|satk|pdef|mdef|sdef|physicalImmune)\b/.test(petSkillUi.text)) throw new Error('精灵详情仍显示原版特效或内部属性键: ' + JSON.stringify(petSkillUi));
  await click('[data-action="close-modal"]');
  await waitFor('.prep-scroll');
  await sleep(130);
  if (!await evaluate('!!document.querySelector(".prep-actions [data-action=\'start-battle\']")')) throw new Error('从培养返回后战前准备消失');

  // 打第一关：抓一张技能切入/超杀演出截图，再加速到结果。
  // 固定种子让“截图里恰好出现超杀切入”成为可重复的检查，而不是碰运气。
  await evaluate('window.__AQ_FORCE_SEED = 1; window.__meleeSawMove = false; window.__meleeFieldTopSeen = false; clearInterval(window.__meleeTimer); window.__meleeTimer = setInterval(()=>{const el=document.querySelector(".unit.is-melee-moving"); const sp=el&&el.querySelector(".unit-sprite"); if(el && sp && getComputedStyle(sp).transform !== "none" && getComputedStyle(el).transform === "none") window.__meleeSawMove = true; const f=el&&el.closest(".battle-field"); if(f && f.classList.contains("is-melee-top")) window.__meleeFieldTopSeen = true;}, 20);');
  await evaluate(`(()=>{window.__aqFloatOverlap=0;if(window.__aqFloatObserver)window.__aqFloatObserver.disconnect();window.__aqFloatObserver=new MutationObserver(()=>{document.querySelectorAll('.battle-arena .unit-sprite').forEach(area=>{const list=Array.from(area.querySelectorAll('.float-text'));for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){const rect=el=>{const w=el.offsetWidth,h=el.offsetHeight;return {left:el.offsetLeft-w/2,right:el.offsetLeft+w/2,top:el.offsetTop,bottom:el.offsetTop+h,w:w,h:h};};const a=rect(list[i]),b=rect(list[j]);if(a.w&&b.w&&a.left<b.right-0.5&&b.left<a.right-0.5&&a.top<b.bottom-0.5&&b.top<a.bottom-0.5)window.__aqFloatOverlap++;}});});window.__aqFloatObserver.observe(document.querySelector('#battle-root')||document.body,{childList:true,subtree:true});})()`);
  await click('[data-action="start-battle"]');
  await waitFor('.battle-screen');
  const sideOrder = await evaluate('Array.from(document.querySelectorAll("#battle-arena .battle-field")).map(x=>x.className)');
  if (!sideOrder[0].includes('player-field') || !sideOrder[1].includes('enemy-field')) throw new Error('战斗中我方不在左、敌方不在右: ' + JSON.stringify(sideOrder));
  // 开场演出：大标题、VS、斜切光效；演出结束后才开始第一招。
  await waitFor('#battle-intro', 1800);
  const introText = await evaluate('document.querySelector("#battle-intro").textContent');
  if (!introText.includes('我方战力') || !introText.includes('敌方战力') || introText.includes('出战')) throw new Error('战斗开场没有显示战力信息或仍显示上阵数量: ' + introText);
  await sleep(260);
  await screenshot('24-battle-intro.png');
  await waitGone('#battle-intro', 5000);
  const legendText = await evaluate('(document.querySelector(".battle-legend")||{}).textContent||""');
  if (!legendText.includes('克制') || !legendText.includes('抵抗') || !legendText.includes('减半')) throw new Error('战斗没有显示伤害类型/克制图例: ' + legendText);
  // 2.5D 对称九宫格：96×102 轨道（1.5× → 144×153），单位宽 144、立绘 153；立绘略大于轨道，允许少量重叠。
  const battleScaleView = await evaluate(`(()=>{const grid=document.querySelector('.player-field .battle-grid');const cell=document.querySelector('.player-field .battle-cell');const enemyCell=document.querySelector('.enemy-field .battle-cell');const unit=document.querySelector('.player-field .unit');const sprite=document.querySelector('.player-field .unit-sprite');const canvas=document.querySelector('.player-field .battle-canvas');const w=e=>parseFloat(getComputedStyle(e).width);const h=e=>parseFloat(getComputedStyle(e).height);return {scale:getComputedStyle(document.querySelector('.battle-screen')).getPropertyValue('--battle-scale').trim(),gridW:grid.getBoundingClientRect().width,cellW:w(cell),cellH:h(cell),enemyCellW:w(enemyCell),unitW:w(unit),spriteW:w(sprite),canvasW:w(canvas),canvasAttrW:canvas.width};})()`);
  if (battleScaleView.scale !== '1.5' || Math.abs(battleScaleView.cellW - 144) > 0.6 || Math.abs(battleScaleView.cellH - 153) > 0.6 || Math.abs(battleScaleView.enemyCellW - 144) > 0.6) throw new Error('2.5D 九宫格对称轨道不对: ' + JSON.stringify(battleScaleView));
  if (Math.abs(battleScaleView.unitW - 144) > 0.6 || Math.abs(battleScaleView.spriteW - 126) > 0.6 || Math.abs(battleScaleView.canvasW - 153) > 0.6) throw new Error('战斗立绘没有按 1.5× 放大: ' + JSON.stringify(battleScaleView));
  if (battleScaleView.canvasAttrW !== 512) throw new Error('战斗立绘画布没有使用 512 分辨率: ' + JSON.stringify(battleScaleView));
  const battle25d = await evaluate(`(()=>{const q=s=>document.querySelector(s);const wrap=q('.player-field .battle-grid-wrap');const enemyWrap=q('.enemy-field .battle-grid-wrap');return {stage:!!q('.battle-stage'),plane:!!q('.battle-stage-plane'),bg:!!q('.battle-unified-backdrop'),transform:wrap?getComputedStyle(wrap).transform:'',enemyTransform:enemyWrap?getComputedStyle(enemyWrap).transform:''};})()`);
  if (!battle25d.stage || !battle25d.plane || !battle25d.bg) throw new Error('2.5D 战斗舞台或统一背景缺失: ' + JSON.stringify(battle25d));
  if (!/^matrix3d/.test(battle25d.transform) || battle25d.transform !== battle25d.enemyTransform) throw new Error('战斗棋盘没有做左右对称的相平透视: ' + JSON.stringify(battle25d));
  const fxEnd = Date.now() + 7000;
  let sawCutin = false;
  while (Date.now() < fxEnd) {
    if (await evaluate('!!document.querySelector(".fx-skill-cutin")')) { sawCutin = true; break; }
    if (await evaluate('!!document.querySelector("#battle-result")')) break;
    await sleep(35);
  }
  if (sawCutin) {
    await sleep(220);
    const cutinView = await evaluate(`(()=>{const c=document.querySelector('.fx-skill-cutin');if(!c)return null;const cv=c.querySelector('.cutin-canvas');const txt=c.querySelector('.cutin-text');return {cls:c.className,scale:cv?getComputedStyle(cv).scale:null,textScale:txt?getComputedStyle(txt).scale:null};})()`);
    if (!cutinView) throw new Error('超杀切入立绘在截图前就消失了');
    const enemyCutin = /\bcutin-enemy\b/.test(cutinView.cls);
    if (enemyCutin && String(cutinView.scale).split(/\s+/)[0] !== '-1') throw new Error('敌方超杀切入立绘没有水平镜像: ' + JSON.stringify(cutinView));
    if (!enemyCutin && cutinView.scale !== 'none') throw new Error('我方超杀切入立绘不应翻转: ' + JSON.stringify(cutinView));
    if (cutinView.textScale !== 'none') throw new Error('超杀切入文字被错误镜像: ' + JSON.stringify(cutinView));
    const cutinClear = await evaluate(`(()=>{const c=document.querySelector('.fx-skill-cutin');if(!c)return null;const band=c.querySelector('.cutin-band')||c;const br=band.getBoundingClientRect();const units=Array.from(document.querySelectorAll('.battle-arena .unit'));const top=Math.min(...units.map(u=>u.getBoundingClientRect().top));return {bandTop:br.top,bandBottom:br.bottom,minUnitTop:top,innerH:innerHeight};})()`);
    if (!cutinClear) throw new Error('超杀切入横幅在读取时消失');
    if (cutinClear.bandTop < -0.5 || cutinClear.bandBottom > cutinClear.minUnitTop + 0.5) throw new Error('超杀切入横幅挡住了宠物: ' + JSON.stringify(cutinClear));
    await screenshot('05-battle-cutin.png');
  } else {
    await screenshot('05-battle-cutin.png');
  }
  // 本局不一定由敌方放超杀：用同一套切入结构做无副作用的样式探针，固定验证敌方立绘镜像。
  const enemyCutinProbe = await evaluate(`(()=>{const host=document.querySelector('.battle-screen')||document.body;const c=document.createElement('div');c.className='fx-skill-cutin cutin-enemy';c.style.animation='none';c.innerHTML='<div class="cutin-portrait"><span class="cutin-ring"></span><canvas class="pet-canvas cutin-canvas" width="256" height="256"></canvas></div><div class="cutin-text"><small>超 杀</small><b>探针</b><span>敌方</span></div>';host.appendChild(c);const cv=c.querySelector('.cutin-canvas');const txt=c.querySelector('.cutin-text');const out={scale:getComputedStyle(cv).scale,textScale:getComputedStyle(txt).scale};c.remove();return out;})()`);
  if (String(enemyCutinProbe.scale).split(/\s+/)[0] !== '-1') throw new Error('敌方超杀切入立绘没有水平镜像: ' + JSON.stringify(enemyCutinProbe));
  if (enemyCutinProbe.textScale !== 'none') throw new Error('敌方超杀切入文字被错误镜像: ' + JSON.stringify(enemyCutinProbe));
  await click('[data-action="battle-speed"][data-speed="2"]');
  let sawOutro = false;
  const outroEnd = Date.now() + 12000;
  while (Date.now() < outroEnd) {
    if (await evaluate('!!document.querySelector("#battle-outro")')) { sawOutro = true; break; }
    if (await evaluate('!!document.querySelector("#battle-result")')) break;
    await sleep(45);
  }
  if (sawOutro) {
    await sleep(90);
    await screenshot('25-battle-outro.png');
  }
  await waitBattleResult(12000);
  const meleeProbe = await evaluate('(()=>{clearInterval(window.__meleeTimer); return {move:!!window.__meleeSawMove,top:!!window.__meleeFieldTopSeen};})()');
  if (!meleeProbe.move) throw new Error('近战攻击没有出现真正的位移');
  if (!meleeProbe.top) throw new Error('近战突进时没有把施法方棋盘抬到目标之上');
  await sleep(100);
  const floatOverlap = await evaluate('window.__aqFloatOverlap || 0');
  if (floatOverlap > 0) throw new Error('战斗浮字气泡发生重叠: ' + floatOverlap);
  if (await evaluate('!!document.querySelector("#growth-root .growth-overlay")')) {
    await waitFor('.growth-popup-card');
    await sleep(180);
    await screenshot('06-levelup.png');
    await dismissGrowth();
  }
  await screenshot('07-result.png');
  const resultMvp = await evaluate(`(()=>{
    const mvp=document.querySelector('.result-card.player .result-mvp');
    const card=document.querySelector('.result-card.player');
    if(!mvp||!card)return {ok:false};
    return {
      ok:true, badge:(mvp.querySelector('.result-mvp-badge')||{}).innerText||'',
      name:(mvp.querySelector('.result-mvp-name')||{}).innerText||'',
      pet:mvp.dataset.mvpPet||'',
      labels:Array.from(mvp.querySelectorAll('.result-mvp-stat-label span')).map(x=>x.innerText),
      share:(mvp.querySelector('.result-mvp-stat-label em')||{}).innerText||'',
      values:Array.from(mvp.querySelectorAll('.result-mvp-stat-value')).map(x=>x.innerText),
      rewardTiles:document.querySelectorAll('.result-card.player .result-reward-tile').length,
      cardSW:card.scrollWidth, cardCW:card.clientWidth, cardSH:card.scrollHeight, cardCH:card.clientHeight
    };
  })()`);
  const mvpLabelsOk = ['输出伤害','击败','承受伤害','最高单次伤害'].every(x => resultMvp.labels.includes(x));
  if (!resultMvp.ok || !resultMvp.badge.includes('MVP') || !resultMvp.name || !mvpLabelsOk || resultMvp.rewardTiles < 1 || !/^全队 \d+%$/.test(resultMvp.share) || resultMvp.values.length !== 4) throw new Error('胜利结算 MVP 战果面板不完整: ' + JSON.stringify(resultMvp));
  if (resultMvp.cardSW > resultMvp.cardCW + 1) throw new Error('胜利结算面板出现横向溢出: ' + JSON.stringify(resultMvp));
  const stage1 = (await save()).cleared;
  if (!stage1.includes(1)) throw new Error('胜利后没有记录第 1 关');
  const stage1Save = await save();
  if (!stage1Save.starEssence || stage1Save.starEssence.small !== 2) throw new Error('第 1 关首通没有获得星元: ' + JSON.stringify(stage1Save.starEssence));
  if (!Array.isArray(stage1Save.starGods) || stage1Save.starGods.length < 1) throw new Error('第 1 关首通没有必定掉落随机星神: ' + JSON.stringify(stage1Save.starGods));
  console.log('battle and reward ok, sawCutin=' + sawCutin + ', sawOutro=' + sawOutro);

  await click('[data-action="battle-continue"]');
  await waitFor('.stage-card');
  await sleep(250);
  await screenshot('08-adventure-after-win.png');

  // 同一章的三种状态靠顶部色条 + 卡片底色区分：已通过绿、可挑战橙、未解锁灰。
  const stageCardStates = await evaluate(`(()=>{
    const cleared = document.querySelector('.stage-card[data-stage="1"]');
    const open = document.querySelector('.stage-card[data-stage="2"]');
    const locked = document.querySelector('.stage-card[data-stage="3"]');
    return {
      cleared: cleared ? {cls: cleared.className, top: getComputedStyle(cleared, '::before').backgroundImage} : null,
      open: open ? {cls: open.className, top: getComputedStyle(open, '::before').backgroundImage} : null,
      locked: locked ? {cls: locked.className, bg: getComputedStyle(locked).backgroundImage, top: getComputedStyle(locked, '::before').backgroundImage} : null
    };
  })()`);
  if (!stageCardStates.cleared || !stageCardStates.cleared.cls.includes('is-cleared') ||
      !stageCardStates.cleared.top.includes('rgb(46, 178, 118)')) {
    throw new Error('已通关卡片顶部不是绿色: ' + JSON.stringify(stageCardStates.cleared));
  }
  if (!stageCardStates.open || !stageCardStates.open.cls.includes('is-open') ||
      stageCardStates.open.cls.includes('is-locked') ||
      !stageCardStates.open.top.includes('rgb(255, 177, 58)')) {
    throw new Error('可挑战卡片顶部不是橙色: ' + JSON.stringify(stageCardStates.open));
  }
  if (!stageCardStates.locked || !stageCardStates.locked.cls.includes('is-locked') ||
      !stageCardStates.locked.bg.includes('rgb(251, 250, 247)') ||
      stageCardStates.locked.top.includes('rgb(255, 177, 58)')) {
    throw new Error('未解锁卡片没有回到灰底或仍使用橙色顶条: ' + JSON.stringify(stageCardStates.locked));
  }

  // 精灵详情：新天赋、星神槽、学习力药水
  await openStationCodex();
  const codexUi = await evaluate(`(()=>{
    const A=window.AQ,s=JSON.parse(localStorage.getItem('weiguang_xunling_save_v1'));
    const cards=Array.from(document.querySelectorAll('.roster-grid .pet-card')).map(c=>({id:c.dataset.pet,contract:c.dataset.contract==='1',text:c.innerText}));
    const order=cards.map(c=>c.id);
    const rank=id=>A.RARITY_ORDER.indexOf(A.rarityOf(id));
    const expected=A.PET_ORDER.slice().sort((a,b)=>A.maxPetPower(b)-A.maxPetPower(a)||rank(b)-rank(a)||a.localeCompare(b));
    const expectedContracts=A.SHOP_ITEMS.filter(i=>i.kind==='pet'&&!s.pets[i.petId]).map(i=>i.petId).sort();
    const contractCards=cards.filter(c=>c.contract);
    const active=document.querySelector('.codex-sort-pill.active');
    return {count:cards.length,orderOk:order.join(',')===expected.join(','),contractsOk:contractCards.map(c=>c.id).sort().join(',')===expectedContracts.join(','),contractsFull:contractCards.every(c=>c.text.includes('可签约')&&c.text.includes('极限战力')&&!c.text.includes('未相遇')),activeSort:active?active.dataset.sort:'',sortButtons:document.querySelectorAll('.codex-sort-pill').length};
  })()`);
  if (codexUi.count !== 80 || !codexUi.orderOk || codexUi.activeSort !== 'power' || codexUi.sortButtons !== 2) throw new Error('宠物图鉴默认排序不是极限战力+稀有度: ' + JSON.stringify(codexUi));
  if (!codexUi.contractsOk || !codexUi.contractsFull) throw new Error('可签约宠物没有在图鉴中完整显示: ' + JSON.stringify(codexUi));
  await click('[data-action="pet-sort"][data-sort="rarity"]');
  await sleep(130);
  const rarityOrderOk = await evaluate(`(()=>{const A=window.AQ;const order=Array.from(document.querySelectorAll('.roster-grid .pet-card')).map(c=>c.dataset.pet);const rank=id=>A.RARITY_ORDER.indexOf(A.rarityOf(id));const expected=A.PET_ORDER.slice().sort((a,b)=>rank(b)-rank(a)||A.maxPetPower(b)-A.maxPetPower(a)||a.localeCompare(b));return order.join(',')===expected.join(',');})()`);
  if (!rarityOrderOk) throw new Error('宠物图鉴稀有度排序不生效');
  await click('[data-action="pet-sort"][data-sort="power"]');
  await sleep(120);
  await click('.pet-card.is-contract');
  await waitFor('.contract-preview');
  await sleep(120);
  const contractFromCodex = await evaluate('!!document.querySelector(".contract-preview") && !!document.querySelector(".roster-grid")');
  if (!contractFromCodex) throw new Error('宠物图鉴点击可签约精灵没有打开契约预览');
  await click('#modal-root .modal-close');
  await waitGone('.contract-preview');
  await waitFor('.roster-grid');
  await sleep(100);
  const cardTotal = await evaluate('document.querySelectorAll(".roster-grid .pet-card").length');
  if (cardTotal !== 80) throw new Error('精灵图鉴没有展示全部 80 只: ' + cardTotal);
  await click('[data-action="pet-filter"][data-filter="owned"]');
  await sleep(110);
  if (await evaluate('document.querySelectorAll(".roster-grid .pet-card").length') !== 2) throw new Error('已拥有筛选不正确');
  await click('[data-action="pet-filter"][data-filter="all"]');
  await sleep(110);
  await click('.pet-card.owned[data-pet="kula"]');
  await waitFor('.pet-modal-top');
  await sleep(160);
  await screenshot('09-spirit-detail.png');
  const growthUi = await evaluate('({rows:document.querySelectorAll(".growth-unified .growth-row").length,bars:document.querySelectorAll(".growth-unified .gr-bar").length,learnBars:document.querySelectorAll(".growth-unified .learn-bar").length,evolveAuto:!!document.querySelector(".pet-portrait-top .pet-evolve-auto"),evolveButton:!!document.querySelector(".pet-portrait-top [data-op=\'evolve\']"),oldEvoStrip:!!document.querySelector(".evo-strip"),orbs:document.querySelectorAll(".sg-orbs-list .sg-orb").length,portraitSkills:document.querySelectorAll(".portrait-skill-list .skill-item").length})');
  if (growthUi.rows !== 8 || growthUi.bars !== 8 || growthUi.learnBars !== 0 || growthUi.evolveButton || growthUi.oldEvoStrip || growthUi.orbs !== 3 || growthUi.portraitSkills !== 3) throw new Error('合并培养面板/无手动进化按钮/左侧星神槽检查失败: ' + JSON.stringify(growthUi));
  const panelHeights = await evaluate('Array.from(document.querySelectorAll(".pet-modal-top > .pet-portrait, .pet-modal-top > .pet-mid-panel, .pet-modal-top > .growth-panel")).map(el=>Math.round(el.getBoundingClientRect().height))');
  if (Math.max.apply(null, panelHeights) - Math.min.apply(null, panelHeights) > 2) throw new Error('精灵养成三栏高度不一致: ' + JSON.stringify(panelHeights));
  const powerUi = await evaluate('(()=>{const A=window.AQ;const s=JSON.parse(localStorage.getItem("weiguang_xunling_save_v1"));const chips=Array.from(document.querySelectorAll(".pet-power-chip"));const b=chips[0]?chips[0].querySelector("b"):null;const cs=b?getComputedStyle(b):null;return {origin:!!document.querySelector(".pet-portrait-top .origin-chip"),chips:chips.map(c=>c.innerText),mini:document.querySelectorAll(".hero-mini-stats > div").length,current:A.petPower("kula",s.pets.kula).toLocaleString("en-US"),peak:A.maxPetPower("kula").toLocaleString("en-US"),color:cs?cs.color:"",weight:cs?Number(cs.fontWeight):0};})()');
  if (powerUi.origin || powerUi.chips.length !== 2 || !powerUi.chips[0].includes(powerUi.current) || !powerUi.chips[1].includes(powerUi.peak) || powerUi.mini !== 2 || powerUi.weight < 800 || powerUi.color !== 'rgb(197, 85, 0)') throw new Error('培养页战力/极限战力或原系标签处理不对: ' + JSON.stringify(powerUi));
  // 星神选择弹窗的右上角 × 应返回精灵详情，而不是关闭整个弹窗；不再重复放“返回精灵”按钮。
  await click('[data-action="open-star-picker"][data-pet="kula"][data-slot="0"]');
  await sleep(120);
  if (!await evaluate('document.querySelector("#modal-root .modal-head h2").textContent.includes("装备星神")')) throw new Error('点击空星神槽没有打开装备星神弹窗');
  if (await evaluate('document.querySelector("#modal-root").textContent.includes("返回精灵")')) throw new Error('星神选择弹窗仍有重复的返回精灵按钮');
  await click('#modal-root .modal-close');
  await waitFor('.pet-modal-top');
  await sleep(120);
  if (!await evaluate('document.querySelector(".pet-big-name").textContent.includes("小酷")')) throw new Error('星神选择弹窗的关闭按钮没有返回精灵详情');
  const beforeGrowth = await save();
  if (beforeGrowth.pets.kula.learningCap !== 0) throw new Error('新宠学习力初始不应拉满');
  if (beforeGrowth.pets.kula.star !== undefined || beforeGrowth.pets.kula.skillLevel !== undefined) throw new Error('旧升星/技能字段仍存在');
  if (await evaluate('!!document.querySelector("[data-op=\'upgrade-star\'], [data-op=\'upgrade-skill\']")')) throw new Error('旧升星/技能升级按钮仍出现');
  // 初始学习力为 0：用两瓶学习力药水把上限抬到 60，再推荐分配。
  await click('[data-action="use-learning-potion"][data-pet="kula"]');
  await sleep(130);
  await click('[data-action="use-learning-potion"][data-pet="kula"]');
  await sleep(130);
  const afterPotion = (await save()).pets.kula;
  if (afterPotion.learningCap !== 60) throw new Error('学习力药水没有提升上限: ' + afterPotion.learningCap);
  if (afterPotion.learning && Object.values(afterPotion.learning).some(v => v > 60)) throw new Error('学习力超出当前上限');
  await click('[data-action="pet-action"][data-op="apply-plan"]');
  await sleep(130);
  const planned = (await save()).pets.kula;
  const plannedTotal = Object.values(planned.learning).reduce((a, b) => a + b, 0);
  if (plannedTotal !== 60) throw new Error('推荐分配没有按学习力上限分配: ' + plannedTotal);
  await evaluate('document.querySelector("#modal-root .modal-scroll").scrollTop=0');
  await sleep(120);
  await screenshot('10-talent-panel.png');
  const talentBefore = await save();
  await click('[data-action="pet-action"][data-op="roll-talent"]');
  await waitFor('.growth-popup-card.growth-talent');
  await sleep(150);
  const talentPopup = await evaluate('(()=>{const p=document.querySelector(".growth-popup-card.growth-talent");if(!p)return null;return {text:p.textContent,scrollH:p.scrollHeight,clientH:p.clientHeight,scrollW:p.scrollWidth,clientW:p.clientWidth,scoreLines:p.querySelectorAll(".growth-scoreline").length};})()');
  if (!talentPopup) throw new Error('天赋改造弹窗没有出现');
  for (const banned of ['阶段：', '有升有降', '天赋改造会同时', '并非每项都会上升', '保底触发']) {
    if (talentPopup.text.includes(banned)) throw new Error('天赋改造弹窗仍有多余文字: ' + banned);
  }
  if (talentPopup.scoreLines !== 2) throw new Error('阶段/战力没有和分数一样金色显示: ' + talentPopup.scoreLines);
  if (talentPopup.scrollH > talentPopup.clientH + 1 || talentPopup.scrollW > talentPopup.clientW + 1) throw new Error('天赋改造弹窗出现滚动条: ' + JSON.stringify(talentPopup));
  await screenshot('10-talent-popup.png');
  await dismissGrowth();
  const talentAfter = (await save()).pets.kula;
  const talentAfterCoins = (await save()).coins;
  if (talentAfter.talentPity === undefined || !talentAfter.talents) throw new Error('天赋改造没有写入八项天赋');
  if (talentAfterCoins !== talentBefore.coins - 100) throw new Error('天赋改造金币不是固定 100: ' + (talentBefore.coins - talentAfterCoins));

  // 编队、商店、存档菜单
  await click('[data-action="close-modal"]');
  await sleep(110);
  await click('.tab-btn[data-tab="formation"]');
  await sleep(160);
  await screenshot('11-formation.png');
  const formationView = await evaluate(`(()=>{
    const view=document.querySelector('#view');
    const root=view.querySelector('.formation-editor.formation-redesign');
    if(!root)return {redesign:false};
    const boardPane=root.querySelector('.formation-board-pane');
    const petPane=root.querySelector('.formation-pet-pane');
    const tray=petPane.querySelector('.tray-list');
    const cards=Array.from(root.querySelectorAll('.formation-pet-pane .tray-pet'));
    const power=root.querySelector('.formation-team-power');
    const speed=root.querySelector('.formation-speed');
    const pills=root.querySelector('.formation-pills');
    const br=boardPane.getBoundingClientRect(),pr=petPane.getBoundingClientRect();
    const pw=power.getBoundingClientRect(),pl=pills.getBoundingClientRect();
    const sr=speed.getBoundingClientRect();
    const items=cards.map(el=>({power:Number(el.dataset.power),status:el.dataset.status}));
    let sortOk=true,seenBench=false,lastPlaced=Infinity,lastBench=Infinity;
    for(const it of items){
      if(it.status==='placed'){ if(seenBench||it.power>lastPlaced) sortOk=false; lastPlaced=it.power; }
      else { seenBench=true; if(it.power>lastBench) sortOk=false; lastBench=it.power; }
    }
    const domState=JSON.parse(localStorage.getItem('weiguang_xunling_save_v1'));
    const speedValue=window.AQ.lineupMembers(domState).reduce((sum,m)=>sum+window.AQ.computeStats(m.petId,m).spd,0);
    const pager=root.querySelector('.formation-pet-pager');
    const pagerButtons=pager?Array.from(pager.querySelectorAll('button')):[];
    const roleTags=cards.map(el=>{const t=el.querySelector('.role-tag');return t?t.textContent:'';});
    const text=root.innerText;
    return {
      redesign:true,
      select:view.querySelectorAll('select').length,
      leftRight:br.right<=pr.left+1&&Math.abs(br.top-pr.top)<2,
      powerTopRight:pw.bottom<=pl.top+1&&pw.right>=pl.right-1,
      sorted:sortOk,
      speedLeft:sr.right<=pw.left+1,
      speedSmaller:parseFloat(getComputedStyle(speed.querySelector('b')).fontSize)<parseFloat(getComputedStyle(power.querySelector('b')).fontSize),
      speedText:speed.textContent,
      speedExpected:speedValue,
      pagerButtons:pagerButtons.length,
      pagerInfo:pager?pager.querySelector('.formation-page-info').textContent.trim():'',
      pagerDisabled:pagerButtons.length===2&&pagerButtons.every(b=>b.disabled),
      myPets:text.includes('我的精灵'),
      oldText:text.includes('可用精灵')||text.includes('当前队伍')||text.includes('先布阵，再开打')||text.includes('每个阵型开放五格，可用格与队列不同。'),
      roleTags:roleTags,
      roleLabelsOk:roleTags.length>0&&roleTags.every(t=>['输出','辅助','平衡','肉盾','控制'].includes(t)),
      balanceLabel:window.AQ.ROLE_LABEL.balance,
      overflowY:getComputedStyle(tray).overflowY,
      trayFits:tray.scrollHeight<=tray.clientHeight+2,
      tipbarHidden:document.querySelector('#tipbar').classList.contains('hidden')
    };
  })()`);
  if (!formationView.redesign) throw new Error('编队页没有使用新版左右布局');
  if (formationView.select !== 0) throw new Error('编队页仍有下拉框');
  if (!formationView.leftRight) throw new Error('编队页不是左阵右精灵: ' + JSON.stringify(formationView));
  if (!formationView.powerTopRight) throw new Error('编队战力没有放在阵型上方右上角: ' + JSON.stringify(formationView));
  if (!formationView.sorted) throw new Error('我的精灵没有先排上阵精灵、再按战力排序: ' + JSON.stringify(formationView));
  if (!formationView.speedLeft || !formationView.speedSmaller) throw new Error('战力左侧没有较小的全员速度: ' + JSON.stringify(formationView));
  if (formationView.speedExpected !== Number(formationView.speedText.replace(/[^0-9]/g,''))) throw new Error('全员速度数值不对: ' + JSON.stringify(formationView));
  if (formationView.pagerButtons !== 2 || !formationView.pagerInfo || !formationView.pagerDisabled) throw new Error('我的精灵分页控件不对: ' + JSON.stringify(formationView));
  if (!formationView.roleLabelsOk || formationView.balanceLabel !== '平衡') throw new Error('我的精灵没有显示定位或缺少“平衡”: ' + JSON.stringify(formationView));
  if (!formationView.myPets || formationView.oldText) throw new Error('编队页旧提示/旧标题未移除: ' + JSON.stringify(formationView));
  if (formationView.overflowY !== 'hidden' || !formationView.trayFits) throw new Error('我的精灵列表仍可滚动或本页放不下: ' + JSON.stringify(formationView));
  if (!formationView.tipbarHidden) throw new Error('编队页底部 TIP 提示仍然显示');
  await screenshot('11-formation.png');
  const formationPetName = await evaluate('document.querySelector(".formation-pet-pane .tray-pet .tray-info b").textContent');
  await click('.formation-pet-pane .tray-pet .tray-info');
  await waitFor('.pet-modal-top');
  await sleep(150);
  const formationPetModalName = await evaluate('document.querySelector(".pet-big-name").textContent');
  if (!formationPetModalName.includes(formationPetName)) throw new Error('点击我的精灵没有进入培养详情: ' + formationPetName + ' / ' + formationPetModalName);
  await click('[data-action="close-modal"]');
  await sleep(120);
  await click('.tab-btn[data-tab="shop"]');
  await waitFor('.subtab-row');
  await sleep(160);
  await screenshot('12-shop-materials.png');
  await click('[data-action="shop-tab"][data-shop-tab="pets"]');
  await waitFor('.shop-contract-grid');
  await sleep(160);
  const contractCount = await evaluate('document.querySelectorAll(".shop-contract-grid .shop-card").length');
  if (contractCount < 20) throw new Error('伙伴契约数量过少: ' + contractCount);
  await screenshot('13-shop-pets.png');

  // 伙伴契约：点击精灵卡打开技能预览，初始/进化两形态对照并可直接签约。
  const contractBefore = await save();
  const contractFacts = await evaluate(`(()=>{const A=window.AQ;const base=A.skillOf('baobao',false);const evo=A.skillOf('baobao',true);return {base:base.name,evolved:evo.name,baseSkills:[base.normalName,base.superName,base.passiveName],evolvedSkills:[evo.normalName,evo.superName,evo.passiveName],peaks:[A.maxPetPower('baobao',false),A.maxPetPower('baobao',true)]};})()`);
  await click('.shop-card.shop-pet[data-pet="baobao"] .shop-art');
  await waitFor('.contract-preview');
  await sleep(260);
  const contractPreview = await evaluate(`(()=>{const cards=Array.from(document.querySelectorAll('.contract-form-card'));return {title:document.querySelector('#modal-root h2').textContent,cards:cards.length,names:cards.map(c=>c.querySelector('.contract-form-info h3').textContent),texts:cards.map(c=>c.innerText),tiles:cards.map(c=>c.querySelectorAll('.contract-stat-tile').length),skills:cards.map(c=>c.querySelectorAll('.skill-list .skill-item').length),peaks:cards.map(c=>Number(((c.querySelector('.contract-form-peak b')||{}).textContent||'').replace(/,/g,''))),selectCount:document.querySelectorAll('#modal-root select').length,compareHead:!!document.querySelector('.contract-compare-head'),note:!!document.querySelector('.contract-preview-note'),returnButton:Array.from(document.querySelectorAll('#modal-root [data-action="close-modal"]')).some(b=>b.textContent.includes('返回契约')),buyButton:!!document.querySelector('.contract-preview-actions [data-action="buy"]')};})()`);
  if (contractPreview.cards !== 2 || contractPreview.names[0] !== contractFacts.base || contractPreview.names[1] !== contractFacts.evolved) throw new Error('契约预览没有同时展示初始与进化形态: ' + JSON.stringify(contractPreview));
  if (!contractPreview.title.includes(contractFacts.base) && !contractPreview.title.includes(contractFacts.evolved)) throw new Error('契约预览标题没有精灵名: ' + contractPreview.title);
  if (contractPreview.tiles.some(n => n !== 0) || contractPreview.skills.some(n => n !== 3)) throw new Error('契约预览的属性栏未移除或技能栏不完整: ' + JSON.stringify(contractPreview));
  if (!contractFacts.baseSkills.every(n => contractPreview.texts[0].includes(n)) || !contractFacts.evolvedSkills.every(n => contractPreview.texts[1].includes(n))) throw new Error('契约预览没有显示两种形态各自的技能: ' + JSON.stringify(contractFacts));
  if (!contractPreview.peaks.every((n, i) => n === contractFacts.peaks[i])) throw new Error('契约预览没有按形态显示极限战力: ' + JSON.stringify(contractPreview.peaks));
  if (contractPreview.selectCount !== 0 || contractPreview.compareHead || contractPreview.note || contractPreview.returnButton || !contractPreview.buyButton) throw new Error('契约预览仍有旧下拉框/对照说明/返回按钮，或缺少签约按钮: ' + JSON.stringify(contractPreview));
  if (!contractPreview.texts[1].includes('变化')) throw new Error('契约预览缺少技能变化标识');
  const contractFullText = await evaluate('document.querySelector(".contract-preview").innerText');
  if (contractFullText.includes('原版特效') || /\b(?:patk|matk|satk|pdef|mdef|sdef|physicalImmune)\b/.test(contractFullText)) throw new Error('契约预览仍显示原版特效或内部属性键');
  const previewDrawn = await evaluate(`(()=>{return Array.from(document.querySelectorAll('.contract-form-canvas')).every(c=>{const d=c.getContext('2d').getImageData(0,0,256,256).data;for(let i=3;i<d.length;i+=4)if(d[i])return true;return false;});})()`);
  if (!previewDrawn) throw new Error('契约预览立绘没有绘制');
  if (JSON.stringify(await save()) !== JSON.stringify(contractBefore)) throw new Error('打开契约预览不应改变存档');
  await screenshot('29-contract-preview.png');
  await click('#modal-root .modal-close');
  await waitGone('.contract-preview');
  await sleep(100);

  // 同时检查含多属性增益的技能描述：内部键 pdef/mdef/sdef 必须翻成中文。
  await click('.shop-card.shop-pet[data-pet="lianjin"] .shop-art');
  await waitFor('.contract-preview');
  await sleep(120);
  const lianjinPreviewText = await evaluate('document.querySelector(".contract-preview").innerText');
  if (!lianjinPreviewText.includes('物防、魔防、超防') || /\b(?:patk|matk|satk|pdef|mdef|sdef|physicalImmune)\b/.test(lianjinPreviewText) || lianjinPreviewText.includes('原版特效')) throw new Error('多属性技能描述没有全部换成中文或仍显示原版特效');
  await click('#modal-root .modal-close');
  await waitGone('.contract-preview');
  await sleep(80);

  // 单形态精灵（如麒麟）只有一张形态卡，不应伪造“进化后”。
  const singleContractId = await evaluate(`(()=>{const A=window.AQ;const s=JSON.parse(localStorage.getItem('weiguang_xunling_save_v1'));const found=A.SHOP_ITEMS.find(i=>i.kind==='pet'&&!s.pets[i.petId]&&A.PETS[i.petId].noEvolution);return found?found.petId:null;})()`);
  if (singleContractId) {
    await click('.shop-card.shop-pet[data-pet="' + singleContractId + '"] .shop-art');
    await waitFor('.contract-preview');
    await sleep(140);
    const singlePreview = await evaluate(`({cards:document.querySelectorAll('.contract-form-card').length,text:document.querySelector('.contract-preview').innerText,skills:document.querySelectorAll('.contract-form-card .skill-list .skill-item').length})`);
    if (singlePreview.cards !== 1 || singlePreview.skills !== 3 || !singlePreview.text.includes('最终形态')) throw new Error('单形态契约预览处理不对: ' + JSON.stringify(singlePreview));
    await screenshot('29-contract-preview-single.png');
    await click('#modal-root .modal-close');
    await waitGone('.contract-preview');
    await sleep(80);
  }

  await click('[data-action="open-menu"]');
  await waitFor('#save-json');
  await sleep(140);
  await screenshot('14-menu.png');
  const saveText = await evaluate('document.querySelector("#save-json").value.length');
  if (!saveText || saveText < 100) throw new Error('存档文本为空');
  await click('[data-action="close-modal"]');
  await sleep(100);

  // 刷新后继续旅程
  await reload();
  if (!await evaluate('!!document.querySelector(\'[data-action="continue"]\')')) throw new Error('刷新后没有“继续旅程”');
  await click('[data-action="continue"]');
  await waitFor('.stage-card');
  const sameDaySignIn = await evaluate('({modal:!!document.querySelector("#modal-root .modal-signin"),topButton:!!document.querySelector(".signin-top-btn"),redDot:!!document.querySelector(".signin-top-dot")})');
  if (sameDaySignIn.modal || !sameDaySignIn.topButton || sameDaySignIn.redDot) throw new Error('同日重进不应再次弹出或显示可签到红点: ' + JSON.stringify(sameDaySignIn));
  const persistedPet = (await save()).pets.kula;
  if (!persistedPet.talents || persistedPet.learningCap !== 60) throw new Error('刷新后存档没有恢复新天赋/学习力');
  await sleep(200);
  await screenshot('15-continued.png');
  console.log('reload persistence ok');

  // 重打第 1 关：验证战斗日志开关、跳过演出和“再战一次”。
  await click('.stage-card[data-stage="1"]');
  await waitFor('.prep-grid');
  await sleep(100);
  await click('[data-action="start-battle"]');
  await waitFor('.battle-screen');
  await sleep(160);
  await click('[data-action="battle-log-toggle"]');
  await sleep(100);
  if (!await evaluate('!document.querySelector("#battle-log-panel").classList.contains("hidden")')) throw new Error('战斗日志没有打开');
  await click('[data-action="battle-skip"]');
  await waitBattleResult(5000);
  if (await evaluate('!!document.querySelector("#growth-root .growth-overlay")')) {
    await waitFor('.growth-popup-card');
    await sleep(100);
    await dismissGrowth();
  }
  await screenshot('16-skip-result.png');
  await click('[data-action="battle-retry"]');
  await waitGone('#battle-result', 4000);
  await waitFor('.battle-screen');
  await sleep(160);
  await click('[data-action="battle-skip"]');
  await waitBattleResult(5000);
  if (await evaluate('!!document.querySelector("#growth-root .growth-overlay")')) {
    await waitFor('.growth-popup-card');
    await sleep(100);
    await dismissGrowth();
  }
  await click('[data-action="battle-continue"]');
  await waitFor('.stage-card');
  await sleep(160);
  console.log('skip, log and retry ok');

  // 准备一份有金币、等级和药水的存档，走新成长线：
  // 商店学习力药水 → 契约 → 星神馆抽卡 → 星神升级 → 精灵装备星神 → 天赋药 → 免费进化。
  await evaluate('(()=>{const k="weiguang_xunling_save_v1";const s=JSON.parse(localStorage.getItem(k));s.coins=50000;s.pets.kula.level=49;s.pets.kula.exp=0;s.expFruits=s.expFruits||{small:0,big:0,max:0};s.expFruits.small=3;s.learningPotion=5;s.peerlessPotion=1;s.kingPotion=1;localStorage.setItem(k,JSON.stringify(s));})()');
  await reload();
  await click('[data-action="continue"]');
  await waitFor('.stage-card');
  await click('.tab-btn[data-tab="shop"]');
  await waitFor('.subtab-row');
  await sleep(140);
  await screenshot('12-shop-materials.png');
  const potionBefore = (await save()).learningPotion;
  await click('[data-action="buy"][data-key="learning"]');
  await sleep(160);
  if ((await save()).learningPotion !== potionBefore + 1) throw new Error('购买学习力药水没有生效');
  await click('[data-action="shop-tab"][data-shop-tab="pets"]');
  await waitFor('.shop-contract-grid');
  await sleep(140);
  await screenshot('13-shop-pets.png');
  const ownedBefore = Object.keys((await save()).pets).length;
  await click('.shop-contract-grid [data-action="buy"]:not([disabled])');
  await waitFor('.growth-popup-card.growth-levelup');
  await sleep(120);
  await dismissGrowth();
  const ownedAfter = Object.keys((await save()).pets).length;
  if (ownedAfter !== ownedBefore + 1) throw new Error('商店伙伴契约购买没有生效');

  // 星神馆：猎取 → 结果弹窗 → 已获列表 → 星神图鉴，再进入培养界面用星元升级。
  await click('.tab-btn[data-tab="stargods"]');
  await waitFor('.stargod-draw-panel');
  await sleep(160);
  if (!await evaluate('Array.from(document.querySelectorAll(".sg-essence-card")).some(x=>x.dataset.essence==="small")')) throw new Error('星神馆没有展示已获得的星元');
  const removedHallUi = await evaluate('({headStat:!!document.querySelector(".sg-head-tools .head-stat"),drawRate:!!document.querySelector(".sg-draw-side small"),ownedSummary:!!document.querySelector(".sg-owned-head p")})');
  if (removedHallUi.headStat || removedHallUi.drawRate || removedHallUi.ownedSummary) throw new Error('星神馆仍显示已获数量或抽取概率: ' + JSON.stringify(removedHallUi));
  await screenshot('20-stargod-hall.png');
  const sgBefore = await save();
  await evaluate('window.__aqRealRandom = Math.random; Math.random = () => 0.01;');
  await click('[data-action="draw-star-god"][data-count="1"]');
  await waitFor('.sg-draw-hero');
  await sleep(140);
  await evaluate('Math.random = window.__aqRealRandom || Math.random;');
  const sgAfter = await save();
  const drawnCopy = sgAfter.starGods.find(c => !sgBefore.starGods.some(b => b.uid === c.uid));
  if (!drawnCopy) throw new Error('星神馆抽卡没有获得星神');
  const drawCost = await evaluate('window.AQ.STAR_GOD_DRAW_COST');
  if (sgAfter.coins !== sgBefore.coins - drawCost) throw new Error('星神馆抽卡没有扣规定金币: ' + sgAfter.coins);
  const drawPopup = await evaluate('(()=>{const h=document.querySelector(".sg-draw-hero");const i=h&&h.querySelector("img");return {title:document.querySelector("#modal-root h2").textContent,text:h?h.innerText:"",iconOk:!!i&&i.complete&&i.naturalWidth>0};})()');
  if (!drawPopup.title.includes('获得奖励') || !drawPopup.text.includes('Lv.') || !drawPopup.iconOk) throw new Error('星神猎取弹窗不完整: ' + JSON.stringify(drawPopup));
  await screenshot('21-stargod-draw.png');
  await click('.sg-draw-result-foot [data-action="close-modal"]');
  await waitGone('.sg-draw-hero');
  await waitFor('.sg-owned-panel');
  await sleep(120);
  const godId = drawnCopy.id;
  const copyUid = drawnCopy.uid;
  const hallList = await evaluate('(()=>{const u=' + JSON.stringify(copyUid) + ';const card=Array.from(document.querySelectorAll(".sg-inventory-card")).find(x=>x.dataset.uid===u);const icon=card&&card.querySelector(".sg-inventory-icon");return {god:!!card,ownedCards:document.querySelectorAll(".sg-inventory-card").length,allCopies:' + sgAfter.starGods.length + ',essence:Array.from(document.querySelectorAll(".sg-essence-card")).some(x=>x.dataset.essence==="small"),name:card?card.querySelector(".sg-inventory-name").textContent:"",level:card?card.querySelector(".sg-inventory-level").textContent:"",effect:card?card.querySelector(".sg-inventory-effect").textContent:"",title:card?card.title:"",structure:card?["sg-inventory-icon-wrap","sg-inventory-name","sg-inventory-level","sg-inventory-effect"].every(c=>!!card.querySelector("."+c)):false,forbidden:card?[".sg-quality",".sg-exp",".sg-god-effects",".stargod-meta"].some(s=>!!card.querySelector(s)):true,iconOk:!!icon&&icon.complete&&icon.naturalWidth>0};})()');
  if (!hallList.god || hallList.ownedCards !== hallList.allCopies || !hallList.essence || !hallList.structure || hallList.forbidden || !hallList.iconOk) throw new Error('星神馆没有展示紧凑的独立星神卡与星元: ' + JSON.stringify(hallList));
  if (!/[\u4e00-\u9fa5]+\s*\+[\d,]+%?/.test(hallList.effect) || !hallList.title.includes('满级效果：') || !hallList.title.includes('星神经验：')) throw new Error('星神卡缺少效果或悬停的满级效果/星神经验: ' + JSON.stringify(hallList));
  await screenshot('22-stargod-owned.png');
  await click('[data-action="open-star-codex"]');
  await waitFor('.sg-codex-grid');
  await sleep(140);
  const codex = await evaluate('({count:document.querySelectorAll(".sg-codex-card").length,title:document.querySelector("#modal-root h2").textContent,icons:Array.from(document.querySelectorAll(".sg-codex-card img")).filter(i=>i.complete&&i.naturalWidth>0).length,effectLines:document.querySelectorAll(".sg-codex-card .sg-god-effects > span").length})');
  if (codex.count !== 14 || codex.icons !== 14 || codex.effectLines !== 42 || !codex.title.includes('星神图鉴')) throw new Error('星神图鉴没有弹出全部星神、图标及三档效果: ' + JSON.stringify(codex));
  await screenshot('23-stargod-codex.png');
  await click('[data-action="close-modal"]');
  await waitGone('.sg-codex-grid');

  // 十连也要弹窗展示全部 10 份结果。
  await evaluate('(()=>{const k="weiguang_xunling_save_v1";const s=JSON.parse(localStorage.getItem(k));s.coins=50000;localStorage.setItem(k,JSON.stringify(s));})()');
  await reload();
  await click('[data-action="continue"]');
  await waitFor('.stage-card');
  await click('.tab-btn[data-tab="stargods"]');
  await waitFor('.stargod-draw-panel');
  await sleep(120);
  const tenBefore = await save();
  await evaluate('window.__aqRealRandom = Math.random; Math.random = () => 0.75;');
  await click('[data-action="draw-star-god"][data-count="10"]');
  await waitFor('.sg-draw-result-grid');
  await sleep(160);
  await evaluate('Math.random = window.__aqRealRandom || Math.random;');
  const tenAfter = await save();
  const tenDraw = await evaluate('({cards:document.querySelectorAll(".sg-draw-result-card").length,icons:Array.from(document.querySelectorAll(".sg-draw-result-card img")).filter(i=>i.complete&&i.naturalWidth>0).length,essenceCards:document.querySelectorAll(".sg-draw-result-card.is-essence").length})');
  if (tenDraw.cards !== 10 || tenDraw.icons !== 10 || tenDraw.essenceCards !== 10) throw new Error('十连猎取弹窗没有展示全部奖励: ' + JSON.stringify(tenDraw));
  if (tenAfter.starEssence.big !== tenBefore.starEssence.big + 10) throw new Error('十连猎取的大星元没有入账: ' + JSON.stringify({ before: tenBefore.starEssence, after: tenAfter.starEssence }));
  await screenshot('27-stargod-ten-draw.png');
  await click('.sg-draw-result-foot [data-action="close-modal"]');
  await waitGone('.sg-draw-result-grid');

  // 星神合成：两份未装备星神 + 一个自选目标。
  const synthBefore = await evaluate('(()=>{const s=JSON.parse(localStorage.getItem("weiguang_xunling_save_v1"));const A=window.AQ;const spare=s.starGods.filter(c=>!A.starGodEquippedInfo(s,c.uid));return {all:s.starGods.map(c=>c.uid),spare:spare.map(c=>c.uid)};})()');
  if (synthBefore.spare.length < 2) throw new Error('星神合成测试前没有足够的未装备星神');
  await click('[data-action="open-star-synthesize"]');
  await waitFor('.sg-synth-sources');
  await sleep(120);
  const synthUi = await evaluate('({title:document.querySelector("#modal-root h2").textContent,sources:document.querySelectorAll(".sg-synth-source").length,targets:document.querySelectorAll(".sg-synth-target").length,confirmDisabled:document.querySelector("[data-action=\'confirm-star-synthesize\']").disabled})');
  if (!synthUi.title.includes('星神合成') || synthUi.sources !== synthBefore.spare.length || synthUi.targets !== 14 || !synthUi.confirmDisabled) throw new Error('星神合成弹窗不完整: ' + JSON.stringify(synthUi));
  await click('.sg-synth-source[data-uid="' + synthBefore.spare[0] + '"]');
  await click('.sg-synth-source[data-uid="' + synthBefore.spare[1] + '"]');
  await sleep(90);
  await click('.sg-synth-target[data-god="longlife"]');
  await sleep(90);
  const synthReady = await evaluate('({selected:document.querySelectorAll(".sg-synth-source.is-selected").length,target:document.querySelector(".sg-synth-target.is-selected").dataset.god,confirmDisabled:document.querySelector("[data-action=\'confirm-star-synthesize\']").disabled})');
  if (synthReady.selected !== 2 || synthReady.target !== 'longlife' || synthReady.confirmDisabled) throw new Error('星神合成选择状态不对: ' + JSON.stringify(synthReady));
  await click('[data-action="confirm-star-synthesize"]');
  await waitGone('.sg-synth-sources');
  await sleep(100);
  const synthAfter = await evaluate('(()=>{const s=JSON.parse(localStorage.getItem("weiguang_xunling_save_v1"));return {uids:s.starGods.map(c=>c.uid),copies:s.starGods};})()');
  const madeCopy = synthAfter.copies.find(c => !synthBefore.all.includes(c.uid));
  if (synthAfter.uids.length !== synthBefore.all.length - 1 || !madeCopy || madeCopy.id !== 'longlife' || madeCopy.level !== 1 || madeCopy.exp !== 0) throw new Error('星神合成结果不对: ' + JSON.stringify({ madeCopy, before: synthBefore.all.length, after: synthAfter.uids.length }));
  console.log('star god synthesis ok');

  // 播种 5 份同名独立星神：检查一行 5 个、重复副本、紧凑卡片与悬停信息。
  await evaluate('(()=>{const k="weiguang_xunling_save_v1";const s=JSON.parse(localStorage.getItem(k));const A=window.AQ;s.coins=50000;s.starEssence={small:6,big:1,invincible:1};s.starGods=[];A.addStarGod(s,' + JSON.stringify(godId) + ',5);s.starGods[0].exp=400;s.starGods[1].level=3;s.starGods[2].level=2;localStorage.setItem(k,JSON.stringify(s));})()');
  const seeded = await save();
  const seededCopyUid = seeded.starGods[0].uid;
  await reload();
  await click('[data-action="continue"]');
  await waitFor('.stage-card');
  await click('.tab-btn[data-tab="stargods"]');
  await waitFor('.sg-owned-panel');
  await sleep(130);
  const inventoryUi = await evaluate('(()=>{const cards=Array.from(document.querySelectorAll(".sg-inventory-card"));const grid=document.querySelector(".sg-owned-gods");return {cards:cards.length,unique:new Set(cards.map(c=>c.dataset.uid)).size,allSame:cards.every(c=>c.dataset.god===' + JSON.stringify(godId) + '),fiveColumns:grid?getComputedStyle(grid).gridTemplateColumns.split(" ").length===5:false,titles:cards.map(c=>c.title),structureOk:cards.every(c=>["sg-inventory-icon-wrap","sg-inventory-name","sg-inventory-level","sg-inventory-effect"].every(k=>!!c.querySelector("."+k))&&![".sg-quality",".sg-exp",".sg-god-effects",".stargod-meta"].some(k=>!!c.querySelector(k))),equipped:cards.filter(c=>c.querySelector(".sg-equipped-flag")).length};})()');
  if (inventoryUi.cards !== 5 || inventoryUi.unique !== 5 || !inventoryUi.allSame || !inventoryUi.fiveColumns || !inventoryUi.structureOk || inventoryUi.equipped !== 0) throw new Error('星神背包排版或紧凑卡片不符合要求: ' + JSON.stringify(inventoryUi));
  if (!inventoryUi.titles.every(t => t.includes('满级效果：') && t.includes('星神经验：')) || !inventoryUi.titles.some(t => t.includes('400 / 500')) || !inventoryUi.titles.some(t => t.includes('已满级'))) throw new Error('星神悬停信息缺少满级效果或星神经验: ' + JSON.stringify(inventoryUi.titles));
  await screenshot('22-stargod-owned.png');
  await openStationCodex();
  await click('.pet-card.owned[data-pet="kula"]');
  await waitFor('.pet-modal-top');
  await sleep(150);
  await evaluate('document.querySelector("#modal-root .modal-scroll").scrollTop=0');
  await sleep(100);
  await click('[data-action="open-star-picker"][data-pet="kula"][data-slot="0"]');
  await waitFor('.sg-picker-inventory');
  await sleep(100);
  if (!await evaluate('document.querySelector("#modal-root h2").textContent.includes("装备星神")')) throw new Error('空槽位没有打开装备星神弹窗');
  const pickerUi = await evaluate('(()=>{const cs=Array.from(document.querySelectorAll(".sg-picker-inventory-card"));const grid=document.querySelector(".sg-picker-inventory");const modal=document.querySelector("#modal-root");return {count:cs.length,uids:cs.map(x=>x.dataset.uid),hunt:!!document.querySelector("[data-action=\'goto-star-god-hall\']"),compact:cs.every(c=>["sg-inventory-icon-wrap","sg-inventory-name","sg-inventory-level","sg-inventory-effect"].every(k=>!!c.querySelector("."+k))&&!c.querySelector(".sg-god-effects")&&!/星神效果|升级效果|满级效果/.test(c.innerText)),columns:grid?getComputedStyle(grid).gridTemplateColumns.split(" ").length:0,titles:cs.map(c=>c.title),text:modal?modal.innerText:""};})()');
  if (pickerUi.count !== 5 || new Set(pickerUi.uids).size !== 5 || !pickerUi.uids.includes(seededCopyUid) || !pickerUi.hunt || !pickerUi.compact || pickerUi.columns !== 5 || pickerUi.text.includes('个星神槽') || pickerUi.text.includes('只显示未装备的星神') || !pickerUi.titles.every(t=>t.includes('满级效果：')&&t.includes('星神经验：'))) throw new Error('装备星神弹窗没有按星神馆背包样式列出副本: ' + JSON.stringify(pickerUi));
  await screenshot('28-stargod-pick.png');
  await click('.sg-picker-inventory-card[data-uid="' + seededCopyUid + '"]');
  await waitFor('.pet-modal-top');
  await sleep(140);
  const equippedPet = (await save()).pets.kula;
  if (!equippedPet.starGods[0] || equippedPet.starGods[0].uid !== seededCopyUid || equippedPet.starGods[0].id !== godId || equippedPet.starGods[0].level !== 1) throw new Error('星神没有正确装备到槽位: ' + JSON.stringify(equippedPet.starGods));
  const orbUi = await evaluate('({icons:Array.from(document.querySelectorAll(".sg-orb.is-equipped img")).filter(i=>i.complete&&i.naturalWidth>0).length,actions:Array.from(document.querySelectorAll(".sg-orb-actions .sg-orb-btn")).map(b=>b.dataset.action)})');
  if (orbUi.icons !== 1 || !orbUi.actions.includes('open-star-picker') || !orbUi.actions.includes('open-star-upgrade')) throw new Error('装备星神后没有显示图标及更换/升级按钮: ' + JSON.stringify(orbUi));

  // 升级弹窗列出全部三种星元；小星元补满 400→500 经验，升到 Lv.2。
  const smallBefore = (await save()).starEssence.small;
  await click('.sg-orb-actions [data-action="open-star-upgrade"]');
  await waitFor('.sg-upgrade-summary');
  await sleep(120);
  const upgradeUi = await evaluate('({title:document.querySelector("#modal-root h2").textContent,essences:Array.from(document.querySelectorAll(".sg-essence-option")).map(b=>b.dataset.essence),text:document.querySelector(".sg-essence-grid").innerText,icons:Array.from(document.querySelectorAll(".sg-essence-option img")).filter(i=>i.complete&&i.naturalWidth>0).length,effectLines:Array.from(document.querySelectorAll(".sg-upgrade-summary + .sg-god-effects > span")).map(x=>x.innerText)})');
  if (!upgradeUi.title.includes('升级星神') || upgradeUi.essences.join(',') !== 'small,big,invincible' || upgradeUi.icons !== 3) throw new Error('升级弹窗没有列出全部星元或图标: ' + JSON.stringify(upgradeUi));
  if (upgradeUi.effectLines.length !== 3 || !upgradeUi.effectLines[0].includes('星神效果') || !upgradeUi.effectLines[1].includes('升级效果') || !upgradeUi.effectLines[2].includes('满级效果')) throw new Error('升级星神弹窗没有显示三档效果: ' + JSON.stringify(upgradeUi.effectLines));
  for (const want of ['小星元', '大星元', '无敌星元', '100', '500', '1,500']) {
    if (!upgradeUi.text.includes(want)) throw new Error('升级弹窗缺少星元信息: ' + want);
  }
  await screenshot('24-stargod-upgrade.png');
  await click('.sg-essence-option[data-essence="small"]');
  await sleep(200);
  const upgradedState = await save();
  const upgradedGod = upgradedState.starGods.find(c => c.uid === seededCopyUid);
  const siblingLevels = upgradedState.starGods.filter(c => c.uid !== seededCopyUid).map(c => c.level).sort((a, b) => a - b).join(',');
  if (!upgradedGod || upgradedGod.level !== 2 || upgradedGod.exp !== 0 || upgradedState.starGods.length !== 5 || siblingLevels !== '1,1,2,3' || upgradedState.starEssence.small !== smallBefore - 1) throw new Error('星元升级结果或独立等级不对: ' + JSON.stringify(upgradedGod) + ' / siblings=' + siblingLevels + ' / ' + JSON.stringify(upgradedState.starEssence));
  if (!await evaluate('document.querySelector(".sg-upgrade-summary h3").textContent.includes("Lv.2")')) throw new Error('升级后弹窗没有刷新到 Lv.2');
  await screenshot('25-stargod-upgraded.png');
  await click('#modal-root .modal-close');
  await waitFor('.pet-modal-top');
  await sleep(130);
  if (!await evaluate('document.querySelector(".sg-orb.is-equipped small").textContent.includes("Lv.2")')) throw new Error('升级后星神槽没有刷新到 Lv.2');
  await evaluate('document.querySelector("#modal-root .modal-scroll").scrollTop=0');
  await sleep(100);
  await screenshot('26-stargod-equipped.png');

  // 更换弹窗只列出当前未装备的星神。
  await click('.sg-orb-actions [data-action="open-star-picker"]');
  await waitFor('.sg-picker-inventory');
  await sleep(100);
  const replaceCheck = await evaluate('(()=>{const s=JSON.parse(localStorage.getItem("weiguang_xunling_save_v1"));const A=window.AQ;const cs=Array.from(document.querySelectorAll(".sg-picker-inventory-card"));const shown=cs.map(x=>x.dataset.uid);const expected=s.starGods.filter(c=>!A.starGodEquippedInfo(s,c.uid)).map(c=>c.uid);const title=document.querySelector("#modal-root h2").textContent;return {shown,expected,title,text:document.querySelector("#modal-root").innerText,compact:cs.every(c=>!c.querySelector(".sg-god-effects"))};})()');
  if (!replaceCheck.title.includes('更换星神') || JSON.stringify(replaceCheck.shown.slice().sort()) !== JSON.stringify(replaceCheck.expected.slice().sort()) || replaceCheck.text.includes('只显示未装备的星神') || !replaceCheck.compact) throw new Error('更换弹窗没有按星神馆背包样式列出全部未装备副本: ' + JSON.stringify(replaceCheck));
  await click('#modal-root .modal-close');
  await waitFor('.pet-modal-top');
  await sleep(130);

  // 连续改造五次：金币固定 100/次，合计 500；弹窗没有多余说明或滚动条。
  const fiveBefore = await save();
  await click('[data-action="pet-action"][data-op="roll-talent-five"]');
  await waitFor('.growth-popup-card.growth-talent');
  await sleep(150);
  const fivePopup = await evaluate('(()=>{const p=document.querySelector(".growth-popup-card.growth-talent");if(!p)return null;return {text:p.textContent,scrollH:p.scrollHeight,clientH:p.clientHeight,scrollW:p.scrollWidth,clientW:p.clientWidth};})()');
  if (!fivePopup || !fivePopup.text.includes('改造五次')) throw new Error('改造五次按钮没有打开对应弹窗');
  if (fivePopup.text.includes('阶段：') || fivePopup.text.includes('有升有降')) throw new Error('五次改造弹窗仍有多余文字');
  if (fivePopup.scrollH > fivePopup.clientH + 1 || fivePopup.scrollW > fivePopup.clientW + 1) throw new Error('五次改造弹窗出现滚动条: ' + JSON.stringify(fivePopup));
  await screenshot('11-talent-five.png');
  await dismissGrowth();
  const fiveAfter = await save();
  if (fiveBefore.coins - fiveAfter.coins !== 500) throw new Error('五次改造没有扣固定 500 金币: ' + (fiveBefore.coins - fiveAfter.coins));

  // 天赋药：万众瞩目药、王者无敌药直接改阶段。
  await click('[data-action="pet-action"][data-op="use-talent-peerless"]');
  await waitFor('.growth-popup-card.growth-talent');
  await sleep(120);
  await dismissGrowth();
  if (await evaluate('window.AQ.talentTierName(JSON.parse(localStorage.getItem("weiguang_xunling_save_v1")).pets.kula)') !== '万众瞩目') throw new Error('万众瞩目药没有把天赋提升到万众瞩目');
  await click('[data-action="pet-action"][data-op="use-talent-king"]');
  await waitFor('.growth-popup-card.growth-talent');
  await sleep(120);
  await dismissGrowth();
  if (await evaluate('window.AQ.talentTierName(JSON.parse(localStorage.getItem("weiguang_xunling_save_v1")).pets.kula)') !== '王者无敌') throw new Error('王者无敌药没有把天赋提升到王者无敌');

  // 到达 Lv.50 自动进化：使用经验果跨过 50 级后出现进化前后对照弹窗，不扣金币。
  const evoCoinsBefore = (await save()).coins;
  await click('[data-action="use-exp-fruit"][data-pet="kula"][data-fruit="small"]');
  await waitFor('.growth-popup-card.growth-evolve');
  await sleep(160);
  const evoPopupUi = await evaluate('(()=>{const p=document.querySelector(".growth-popup-card.growth-evolve");return {cards:p?p.querySelectorAll(".contract-form-card").length:0,labels:p?Array.from(p.querySelectorAll(".contract-form-step")).map(x=>x.textContent):[],tiles:p?p.querySelectorAll(".contract-stat-tile").length:0,wide:!!p&&p.classList.contains("growth-wide"),title:p?p.querySelector("h2").textContent:"",hasSub:!!p&&!!p.querySelector(".growth-sub")};})()');
  if (evoPopupUi.cards !== 2 || evoPopupUi.labels.join(',') !== '进化前,进化后' || evoPopupUi.tiles !== 0 || !evoPopupUi.wide || evoPopupUi.title !== '进化啦！' || evoPopupUi.hasSub) throw new Error('自动进化弹窗布局/标题/副标题不对: ' + JSON.stringify(evoPopupUi));
  await screenshot('17-evolution.png');
  await dismissGrowth();
  const evoState = (await save()).pets.kula;
  if (!evoState.evolved) throw new Error('达到 Lv.50 没有自动进化');
  if ((await save()).coins !== evoCoinsBefore) throw new Error('自动进化不应扣金币');
  if (!await evaluate('document.querySelector(".pet-big-name").textContent.includes("酷拉兽")')) throw new Error('进化后详情页名字没有更新');
  await click('[data-action="close-modal"]');
  await sleep(110);
  await click('.tab-btn[data-tab="stargods"]');
  await waitFor('.sg-owned-panel');
  await sleep(130);
  const equippedCard = await evaluate('(()=>{const s=JSON.parse(localStorage.getItem("weiguang_xunling_save_v1"));const u=s.pets.kula.starGods[0]&&s.pets.kula.starGods[0].uid;const card=Array.from(document.querySelectorAll(".sg-inventory-card")).find(c=>c.dataset.uid===u);return {slotUid:u,found:!!card,flag:card?((card.querySelector(".sg-equipped-flag")||{}).textContent||""):"",isEquipped:!!card&&card.classList.contains("is-equipped"),flagInIcon:!!(card&&card.querySelector(".sg-inventory-icon-wrap .sg-equipped-flag")),equippedCount:document.querySelectorAll(".sg-inventory-card.is-equipped").length,uids:Array.from(document.querySelectorAll(".sg-inventory-card")).map(c=>c.dataset.uid)};})()');
  if (!equippedCard.found || !equippedCard.flag.includes('已装备') || !equippedCard.isEquipped || !equippedCard.flagInIcon || equippedCard.equippedCount !== 1) throw new Error('星神背包没有在已装备星神的图标上显示标识: ' + JSON.stringify(equippedCard));
  await screenshot('30-stargod-equipped-hall.png');
  console.log('new growth, star god hall, elixirs, free evolution and shop UI ok');

  // 首领关 UI：解锁第 4 关（第一章 Boss），检查首领标记、战前横幅、战斗内 BOSS 单位。
  await evaluate('(()=>{const k="weiguang_xunling_save_v1";const s=JSON.parse(localStorage.getItem(k));s.cleared=[1,2,3];localStorage.setItem(k,JSON.stringify(s));})()');
  await reload();
  await click('[data-action="continue"]');
  await waitFor('.stage-card');
  const bossCardChip = await evaluate('!!document.querySelector(".stage-card[data-stage=\'4\'] .stage-boss-chip")');
  if (!bossCardChip) throw new Error('关卡列表没有首领标记');
  const bossOpenCard = await evaluate(`(()=>{
    const c = document.querySelector('.stage-card[data-stage="4"]');
    return c ? {cls: c.className, top: getComputedStyle(c, '::before').backgroundImage, bg: getComputedStyle(c).backgroundImage} : null;
  })()`);
  if (!bossOpenCard || !bossOpenCard.cls.includes('is-boss') || !bossOpenCard.cls.includes('is-open') ||
      !bossOpenCard.top.includes('rgb(255, 177, 58)')) {
    throw new Error('BOSS 可挑战卡片顶部状态条不是橙色（被旧样式盖掉）: ' + JSON.stringify(bossOpenCard));
  }
  if (!bossOpenCard.bg.includes('repeating-linear-gradient')) {
    throw new Error('BOSS 卡片背景没有与普通关卡区分: ' + bossOpenCard.bg.slice(0, 180));
  }
  await click('.stage-card[data-stage="4"]');
  await waitFor('.prep-grid');
  await sleep(160);
  if (!await evaluate('!!document.querySelector(".prep-boss") && !!document.querySelector(".enemy-board-cell.is-boss")')) throw new Error('战前准备没有首领横幅或首领标记');
  const bossPrep = await evaluate(`(()=>{
    return {
      rare: (document.querySelector('.prep-rare') || {}).innerText || '',
      essences: (document.querySelector('.prep-reward-tiles') || {}).innerText || '',
      guarantee: (document.querySelector('.prep-reward-tiles') || {}).innerText || '',
      legacyGuarantee: !!document.querySelector('.prep-guarantee'),
      enemyPower: (document.querySelector('.prep-enemy-box .prep-team-power') || {}).innerText || '',
      speed: (document.querySelector('.prep-boss .prep-speed') || {}).innerText || '',
      boss: (document.querySelector('.prep-boss') || {}).innerText || '',
      text: (document.querySelector('.prep-modal') || {}).innerText || ''
    };
  })()`);
  for (const want of ['稀有掉落', '紫色星神', '50%', '稀有伙伴', '万众瞩目药', '王者无敌药', '4%', '学习力药水', '20%']) {
    if (!bossPrep.rare.includes(want)) throw new Error('首领战前没有显示稀有掉落奖励条目: ' + want + ' / ' + bossPrep.rare);
  }
  if (!bossPrep.guarantee.includes('随机星神') || !bossPrep.guarantee.includes('×1')) throw new Error('首领关首通奖励没有显示随机星神: ' + bossPrep.guarantee);
  if (bossPrep.legacyGuarantee) throw new Error('首领关仍显示独立的“首通必掉”说明');
  for (const want of ['小星元', '大星元']) {
    if (!bossPrep.essences.includes(want)) throw new Error('首领战前没有显示星元奖励: ' + want + ' / ' + bossPrep.essences);
  }
  if (!bossPrep.enemyPower.includes('推荐战力')) throw new Error('首领战前没有显示推荐战力: ' + bossPrep.enemyPower);
  if (!bossPrep.speed.includes('我方全员速度') || !bossPrep.speed.includes('敌方全员速度')) throw new Error('首领战前没有在首领条位置显示双方速度: ' + bossPrep.speed);
  if (!bossPrep.boss.includes('荒原巨兽·撒古特') || /单形体首领|整支队伍合力击破它|首领带随从/.test(bossPrep.text)) {
    throw new Error('首领横幅内容不对: ' + bossPrep.boss);
  }
  await screenshot('18-boss-prep.png');
  await click('.prep-enemy-box .enemy-board-cell.occupied');
  await waitFor('.pet-modal-top');
  await sleep(150);
  const enemyModal = await evaluate('(()=>{const root=document.querySelector(".pet-modal-top");const buttons=Array.from(root.querySelectorAll("button"));return {title:document.querySelector("#modal-root .modal-head h2").textContent,big:document.querySelector(".pet-big-name").textContent,readonly:root.classList.contains("is-readonly"),buttons:buttons.length,enabled:root.querySelectorAll("[data-action]:not(:disabled)").length};})()');
  if (!enemyModal.title.includes('敌方·荒原巨兽·撒古特') || !enemyModal.big.includes('敌方·') || !enemyModal.readonly || enemyModal.enabled !== 0) throw new Error('敌方精灵只读弹窗不对: ' + JSON.stringify(enemyModal));
  await click('#modal-root .modal-close');
  await waitFor('.prep-grid');
  await sleep(150);
  await click('[data-action="start-battle"]');
  await waitFor('.battle-screen');
  await waitGone('#battle-intro', 4000);
  await sleep(180);
  const bossBattle = await evaluate('({boss:!!document.querySelector(".unit.is-boss"),ribbon:!!document.querySelector(".boss-ribbon"),playerFirst:document.querySelector("#battle-arena .battle-field").classList.contains("player-field")})');
  if (!bossBattle.boss || !bossBattle.ribbon || !bossBattle.playerFirst) throw new Error('Boss 战斗 UI 不完整: ' + JSON.stringify(bossBattle));
  await screenshot('19-boss-battle.png');
  await click('[data-action="battle-skip"]');
  await waitBattleResult(6000);
  if (await evaluate('!!document.querySelector("#growth-root .growth-overlay")')) {
    await waitFor('.growth-popup-card');
    await sleep(100);
    await dismissGrowth();
  }
  await click('[data-action="battle-continue"]');
  await waitFor('.stage-card');
  await sleep(150);
  const afterBossChapter = await evaluate('(()=>{const a=document.querySelector(".chapter-tab.active");return a?Number(a.dataset.chapter):0;})()');
  // 返回冒险时恢复进入战斗前的章节与滚动位置（不再自动跳到下一章）。
  if (afterBossChapter !== 1) throw new Error('章节 Boss 通关后没有恢复进入战斗前的章节: ' + afterBossChapter);
  await click('.chapter-tab[data-chapter="1"]');
  await waitFor('.chapter-block[data-chapter="1"]');
  await openStationCodex();
  await click('.tab-btn[data-tab="adventure"]');
  await waitFor('.stage-card');
  const returnedChapter = await evaluate('(()=>{const a=document.querySelector(".chapter-tab.active");return a?Number(a.dataset.chapter):0;})()');
  if (returnedChapter !== 2) throw new Error('回到冒险页没有自动跳到最新章节: ' + returnedChapter);
  console.log('boss stage UI ok');

  // 关卡扫荡：布阵页每关独立按钮和剩余次数；每次约 0.8 秒，先停止，再扫完剩余次数。
  await evaluate(`(()=>{ const s=JSON.parse(localStorage.getItem(AQ.SAVE_KEY)); s.cleared=[1,2,3,4]; s.sweep={date:'',used:{}}; s.coins=1000; localStorage.setItem(AQ.SAVE_KEY, JSON.stringify(s)); location.reload(); })()`);
  await sleep(700);
  await waitFor('#screen-start [data-action="continue"]');
  await click('#screen-start [data-action="continue"]');
  await sleep(200);
  await click('.tab-btn[data-tab="formation"]');
  await waitFor('.sw-panel');
  const sweepPanel = await evaluate(`(()=>{ const p=document.querySelector('.sw-panel'); return { rows:p.querySelectorAll('.sw-stage-row').length, buttons:p.querySelectorAll('.sw-stage-btn').length, text:p.innerText, chapterStart:!!p.querySelector('.sw-start-btn'), w:document.documentElement.scrollWidth, vw:innerWidth }; })()`);
  if (sweepPanel.rows !== 4 || sweepPanel.buttons !== 4 || sweepPanel.chapterStart || !sweepPanel.text.includes('剩余 10 / 10 次') || sweepPanel.w > sweepPanel.vw + 1) throw new Error('关卡扫荡面板不完整: ' + JSON.stringify(sweepPanel).slice(0, 500));
  await screenshot('36-sweep-panel.png');
  await click('.sw-stage-btn[data-stage="1"]');
  await waitFor('.sw-sweep-row', 3000);
  const sweepT1 = Date.now();
  const sweepAfter1 = await evaluate('document.querySelectorAll(".sw-sweep-row").length');
  await waitFor('.sw-sweep-log .sw-sweep-row:nth-child(2)', 3000);
  const sweepGap = Date.now() - sweepT1;
  if (sweepAfter1 !== 1 || sweepGap < 620 || sweepGap > 1200) throw new Error('扫荡不是逐次约 0.8 秒显示: ' + sweepAfter1 + ' / ' + sweepGap);
  if (!await evaluate('document.querySelector(".sw-sweep-row").innerText.includes("第 1 次扫荡")')) throw new Error('扫荡结果没有按次显示');
  await screenshot('37-sweep-running.png');
  await click('.sw-stop-btn');
  await waitFor('.sw-sweep-total');
  const sweepStopped = await evaluate(`(()=>{ const root=document.querySelector('.sw-sweep-modal'); const st=JSON.parse(localStorage.getItem(AQ.SAVE_KEY)); return { h:document.querySelector('.modal h2').textContent, total:root.querySelector('.sw-sweep-total').innerText, used:st.sweep.used, rows:root.querySelectorAll('.sw-sweep-row').length, stopLeft:!!root.querySelector('.sw-stop-btn') }; })()`);
  if (!sweepStopped.h.includes('已停止') || !sweepStopped.total.includes('已获得产物') || sweepStopped.stopLeft || sweepStopped.rows < 2) throw new Error('停止扫荡后的总计不对: ' + JSON.stringify(sweepStopped).slice(0, 500));
  if (Object.keys(sweepStopped.used).join(',') !== '1' || sweepStopped.used['1'] !== sweepStopped.rows) throw new Error('停止扫荡后只应按已扫次数扣当前关: ' + JSON.stringify(sweepStopped.used));
  await screenshot('38-sweep-stopped.png');
  await click('#modal-root [data-action="close-modal"]');
  await waitGone('.sw-sweep-modal');
  const sweepRemain8 = await evaluate('document.querySelector(".sw-stage-row .sw-stage-remain").innerText');
  if (!sweepRemain8.includes('剩余 8 / 10 次')) throw new Error('停止后当前关剩余次数没有更新: ' + sweepRemain8);
  await click('.sw-stage-btn[data-stage="1"]');
  await waitFor('.sw-sweep-total', 12000);
  const sweepDone = await evaluate(`(()=>{ const root=document.querySelector('.sw-sweep-modal'); const st=JSON.parse(localStorage.getItem(AQ.SAVE_KEY)); return { h:document.querySelector('.modal h2').textContent, total:root.querySelector('.sw-sweep-total').innerText, rows:root.querySelectorAll('.sw-sweep-row').length, used:st.sweep.used, primary:root.querySelector('.sw-sweep-actions .btn-primary').textContent, primaryDisabled:root.querySelector('.sw-sweep-actions .btn-primary').disabled }; })()`);
  if (!sweepDone.h.includes('完成') || !sweepDone.total.includes('总产物') || sweepDone.rows !== 8 || sweepDone.used['1'] !== 10 || !sweepDone.primaryDisabled) throw new Error('扫荡完成总计或次数不对: ' + JSON.stringify(sweepDone).slice(0, 500));
  await screenshot('39-sweep-complete.png');
  await click('#modal-root [data-action="close-modal"]');
  await waitGone('.sw-sweep-modal');
  console.log('sweep UI ok');

  if (errors.length) {
    console.error('BROWSER ERRORS:');
    errors.slice(0, 20).forEach(e => console.error(' - ' + e));
    throw new Error('浏览器控制台出现错误');
  }
  console.log('ALL BROWSER CHECKS PASSED');
  ws.close();
}

main().catch(err => {
  console.error(err.stack || err);
  process.exit(1);
});
