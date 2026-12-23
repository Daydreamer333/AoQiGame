/*
 * 朝向回归：验证“我方默认朝右、敌方统一镜像”的运行时表现。
 * 前置：本地静态服务 + 带 --remote-debugging-port 的 Chrome/Edge，且已打开游戏页面。
 * 用法：CDP_PORT=9333 PAGE_URL=http://127.0.0.1:8765/ node tools/orientation_check.js
 * 会清空 localStorage（仅用于一次性浏览器配置）。
 */
'use strict';

const CDP_PORT = process.env.CDP_PORT || '9333';
const PAGE_URL = process.env.PAGE_URL || 'http://127.0.0.1:8765/';
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  const list = await (await fetch('http://127.0.0.1:' + CDP_PORT + '/json/list')).json();
  const target = list.find(t => t.type === 'page' && t.url.startsWith(PAGE_URL.replace(/\/$/, '')));
  if (!target) throw new Error('找不到游戏页面目标，请确认浏览器已打开 ' + PAGE_URL);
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
    }
  });
  function send(method, params) {
    return new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params: params || {} }));
    });
  }
  async function evaluate(expression) {
    const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (res.exceptionDetails) throw new Error('evaluate failed: ' + (res.exceptionDetails.exception && res.exceptionDetails.exception.description || res.exceptionDetails.text));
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
  async function click(selector) {
    const r = await evaluate('(()=>{const el=document.querySelector(' + JSON.stringify(selector) + ');if(!el)return "missing";if(el.disabled)return "disabled";el.click();return "ok";})()');
    if (r !== 'ok') throw new Error('点击失败 ' + selector + ' (' + r + ')');
  }
  async function reload() {
    await send('Page.navigate', { url: PAGE_URL });
    await waitFor('#screen-start');
    await sleep(500);
  }
  function scaleOf(selector) {
    return evaluate('(()=>{const el=document.querySelector(' + JSON.stringify(selector) + ');if(!el)return null;const s=getComputedStyle(el);return {scale:s.scale,transform:s.transform,cls:el.className};})()');
  }
  function scalesOf(selector) {
    return evaluate('(()=>Array.from(document.querySelectorAll(' + JSON.stringify(selector) + ')).map(el=>{const s=getComputedStyle(el);return {scale:s.scale,transform:s.transform,cls:el.className};}))()');
  }
  const checks = [];
  function expect(name, cond, detail) {
    checks.push({ name, ok: !!cond, detail });
    console.log((cond ? '  ok  ' : '  FAIL ') + name + (detail ? '  ' + JSON.stringify(detail) : ''));
  }
  function isNone(s) { return s && (s.scale === 'none' || s.scale === '1' || s.scale === '1 1' || s.scale === '1 1 1'); }
  function isFlip(s) { return s && (s.scale === '-1 1' || s.scale === '-1 1 1'); }

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await evaluate('localStorage.clear()');
  await reload();

  // 开始页 / 初始选择：我方，朝右（不镜像）
  const startScale = await scaleOf('.showcase-canvas');
  expect('开始页伙伴立绘不镜像（朝右）', isNone(startScale), startScale);
  await click('[data-action="show-starter"]');
  await waitFor('.starter-card');
  await sleep(200);
  const starterScales = await scalesOf('.starter-canvas');
  expect('初始三主宠立绘不镜像（朝右）', starterScales.length === 3 && starterScales.every(isNone), starterScales);
  await click('[data-action="pick-starter"][data-pet="kula"]');
  await waitFor('.stage-card');
  await sleep(300);

  // 图鉴 / 详情：我方，不镜像
  await click('[data-action="tab"][data-tab="spirits"]');
  await sleep(500);
  const cardScales = await scalesOf('.roster-grid .pet-card-canvas');
  expect('图鉴立绘不镜像（朝右）', cardScales.length === 80 && cardScales.every(isNone), { count: cardScales.length, bad: cardScales.filter(s => !isNone(s)).slice(0, 3) });
  await click('.roster-grid .pet-card.owned');
  await waitFor('.pet-portrait-canvas');
  await sleep(300);
  const detailScale = await scaleOf('.pet-portrait-canvas');
  expect('精灵详情立绘不镜像（朝右）', isNone(detailScale), detailScale);
  await click('[data-action="close-modal"]');
  await sleep(300);

  // 编队：棋盘 / 候选席均不镜像
  await click('[data-action="tab"][data-tab="formation"]');
  await sleep(500);
  const formationScales = await scalesOf('.board-canvas, .tray-canvas');
  expect('编队页棋盘/候补立绘不镜像（朝右）', formationScales.length > 0 && formationScales.every(isNone), { count: formationScales.length, bad: formationScales.filter(s => !isNone(s)).slice(0, 3) });

  // 商店 / 伙伴契约：我方，不镜像
  await click('[data-action="tab"][data-tab="shop"]');
  await sleep(500);
  await click('[data-action="shop-tab"][data-shop-tab="pets"]');
  await sleep(500);
  const shopScales = await scalesOf('.shop-pet-canvas');
  expect('商店伙伴立绘不镜像（朝右）', shopScales.length > 0 && shopScales.every(isNone), { count: shopScales.length, bad: shopScales.filter(s => !isNone(s)).slice(0, 3) });

  // 战前：我方不镜像，敌方统一镜像
  await click('[data-action="tab"][data-tab="adventure"]');
  await sleep(400);
  await click('.stage-card[data-stage="1"]');
  await waitFor('.prep-grid');
  await sleep(500);
  const prepPlayer = await scalesOf('.prep-deploy .board-canvas');
  const prepEnemy = await scalesOf('.prep-enemy-box .enemy-board-canvas');
  expect('战前我方棋盘不镜像（朝右）', prepPlayer.length > 0 && prepPlayer.every(isNone), { count: prepPlayer.length, bad: prepPlayer.filter(s => !isNone(s)).slice(0, 3) });
  expect('战前敌方棋盘统一镜像（朝左）', prepEnemy.length > 0 && prepEnemy.every(isFlip), { count: prepEnemy.length, bad: prepEnemy.filter(s => !isFlip(s)).slice(0, 3) });

  // 战斗：我方不镜像，敌方镜像；收集切入/残影
  await evaluate('window.__AQ_FORCE_SEED = 14;');
  await click('[data-action="start-battle"]');
  await waitFor('.battle-screen');
  await waitFor('#battle-intro', 1800).catch(() => {});
  await sleep(260);
  const battlePlayer = await scalesOf('.unit.side-player .battle-canvas');
  const battleEnemy = await scalesOf('.unit.side-enemy .battle-canvas');
  expect('战斗中我方立绘不镜像（朝右）', battlePlayer.length > 0 && battlePlayer.every(isNone), { count: battlePlayer.length, bad: battlePlayer.filter(s => !isNone(s)).slice(0, 3) });
  expect('战斗中敌方立绘统一镜像（朝左）', battleEnemy.length > 0 && battleEnemy.every(isFlip), { count: battleEnemy.length, bad: battleEnemy.filter(s => !isFlip(s)).slice(0, 3) });

  let cutinPlayer = [], cutinEnemy = [], afterPlayer = [], afterEnemy = [];
  const end = Date.now() + 12000;
  while (Date.now() < end) {
    const s = await evaluate(`(()=>{
      const arr = sel => Array.from(document.querySelectorAll(sel)).map(el=>{const s=getComputedStyle(el);return {scale:s.scale,transform:s.transform,cls:el.className};});
      return {
        cp: arr('.cutin-player .cutin-canvas'), ce: arr('.cutin-enemy .cutin-canvas'),
        ap: arr('.fx-afterimage-canvas:not(.is-enemy)'), ae: arr('.fx-afterimage-canvas.is-enemy'),
        ct: arr('.cutin-enemy .cutin-text'), result: !!document.querySelector('#battle-result')
      };
    })()`);
    if (s.cp.length) cutinPlayer = cutinPlayer.concat(s.cp);
    if (s.ce.length) cutinEnemy = cutinEnemy.concat(s.ce);
    if (s.ap.length) afterPlayer = afterPlayer.concat(s.ap);
    if (s.ae.length) afterEnemy = afterEnemy.concat(s.ae);
    if (s.result) break;
    await sleep(35);
  }
  if (cutinPlayer.length) expect('我方超杀切入立绘不镜像（朝右）', cutinPlayer.every(isNone), cutinPlayer.slice(0, 2));
  else console.log('  --  未捕捉到我方超杀切入（跳过）');
  if (cutinEnemy.length) expect('敌方超杀切入立绘统一镜像（朝左）', cutinEnemy.every(isFlip), cutinEnemy.slice(0, 2));
  else console.log('  --  未捕捉到敌方超杀切入（跳过）');
  if (afterPlayer.length) expect('我方残影不镜像（朝右）', afterPlayer.every(isNone), afterPlayer.slice(0, 2));
  if (afterEnemy.length) expect('敌方残影统一镜像（朝左）', afterEnemy.every(isFlip), afterEnemy.slice(0, 2));

  const bad = checks.filter(c => !c.ok);
  if (errors.length) console.log('console errors:', errors.slice(0, 5));
  console.log('\n' + (bad.length ? 'ORIENTATION CHECK FAILED: ' + bad.length + ' failed' : 'ORIENTATION CHECK PASSED: ' + checks.length + ' checks'));
  ws.close();
  if (bad.length || errors.length) process.exitCode = 1;
}

main().catch(err => { console.error(err); process.exit(1); });
