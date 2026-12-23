/*
 * 场景音乐浏览器回归：用真实的 CDP 鼠标事件解锁 AudioContext，逐个场景验证换曲与音量设置。
 * 前置：
 *   1. 本地静态服务：http://127.0.0.1:8765/
 *   2. Edge/Chrome 使用一次性配置并以 --remote-debugging-port=9333 启动
 * 用法：
 *   node tools/audio_check.js
 * 注意：会清空该浏览器配置里的 localStorage，不要对装有真实存档的浏览器运行。
 */
'use strict';

const CDP_PORT = process.env.CDP_PORT || '9333';
const PAGE_URL = process.env.PAGE_URL || 'http://127.0.0.1:8765/';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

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

  async function evaluate(expression) {
    const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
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

  async function click(selector) {
    const result = await evaluate('(()=>{const el=document.querySelector(' + JSON.stringify(selector) + ');if(!el)return {ok:false,why:"missing"};if(el.disabled)return {ok:false,why:"disabled"};el.click();return {ok:true};})()');
    if (!result.ok) throw new Error('点击失败 ' + selector + ' (' + result.why + ')');
  }

  async function trustedClick(x, y) {
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  }

  async function musicState() {
    return evaluate('window.AQ_MUSIC ? window.AQ_MUSIC.getState() : null');
  }

  async function reload() {
    await send('Page.navigate', { url: PAGE_URL });
    await waitFor('#screen-start');
    await sleep(450);
    await trustedClick(12, 430);
    await waitForMusic('title');
    console.log('页面重载，已用真实点击解锁音频：开始页音乐');
  }

  async function verifyAudio(key, minLevel) {
    const waited = await waitForMusic(key);
    let maxLevel = waited.level || 0;
    for (let i = 0; i < 10; i++) {
      await sleep(100);
      const s = await musicState();
      if (s.currentKey !== key) throw new Error('场景 ' + key + ' 的音乐被意外切走：' + JSON.stringify(s));
      maxLevel = Math.max(maxLevel, s.level || 0);
    }
    if (maxLevel < (minLevel || 0.001)) {
      throw new Error('场景 ' + key + ' 没有可检测到的音频信号，峰值电平 ' + maxLevel);
    }
    console.log('  ok  ' + key + ' · ' + (waited.trackName || '') + '（电平 ' + maxLevel.toFixed(4) + '）');
    return maxLevel;
  }

  async function waitForMusic(key, timeout) {
    const end = Date.now() + (timeout || 6000);
    let last = null;
    while (Date.now() < end) {
      last = await musicState();
      if (last && last.contextState === 'running' && last.currentKey === key && !last.switching) return last;
      await sleep(80);
    }
    throw new Error('音乐没有切到 ' + key + '：' + JSON.stringify(last));
  }

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

  await evaluate('localStorage.clear()');
  await send('Page.navigate', { url: PAGE_URL });
  await waitFor('#screen-start');
  await sleep(450);

  const meta = await evaluate('({tracks:window.AQ_MUSIC.listTracks().length,issues:window.AQ_MUSIC.getValidation(),state:window.AQ_MUSIC.getState()})');
  if (meta.tracks !== 8 || meta.issues.length) throw new Error('曲谱校验失败: ' + JSON.stringify(meta));
  if (!meta.state.supported) throw new Error('浏览器不支持 Web Audio');
  if (meta.state.scene !== 'title') throw new Error('开始页应请求 title 音乐，实际：' + meta.state.scene);
  console.log('曲谱元数据正常：8 首原创场景音乐');

  // 浏览器自动播放策略：用 DevTools 发出真实鼠标事件，第一次手势之后才允许 AudioContext 运行。
  await trustedClick(12, 430);
  await verifyAudio('title');

  await click('[data-action="show-starter"]');
  await waitFor('.starter-card');
  await click('[data-action="pick-starter"][data-pet="kula"]');
  await waitFor('.stage-card');
  await verifyAudio('adventure');

  for (const [tab, track] of [['spirits', 'spirits'], ['formation', 'formation'], ['shop', 'shop'], ['stargods', 'stargods']]) {
    await click('[data-action="tab"][data-tab="' + tab + '"]');
    await verifyAudio(track);
  }

  // 存档 / 菜单里的音乐开关与音量。
  await click('[data-action="open-menu"]');
  await waitFor('.audio-menu-section');
  await sleep(120);
  const menuText = await evaluate('document.querySelector(".audio-menu-section").innerText');
  if (!menuText.includes('当前：星穹回廊') || !menuText.includes('背景音乐音量') || !menuText.includes('音效音量')) {
    throw new Error('声音设置面板缺少必要内容：' + menuText);
  }
  await click('.audio-menu-section [data-action="music-toggle"]');
  await sleep(350);
  let offState = await musicState();
  if (offState.enabled !== false || offState.currentKey !== null || offState.level > 0.0005) {
    throw new Error('关闭音乐后仍在播放：' + JSON.stringify(offState));
  }
  console.log('  ok  关闭背景音乐后停止播放');
  await click('.audio-menu-section [data-action="music-toggle"]');
  await verifyAudio('stargods');
  await evaluate('(()=>{const i=document.querySelector(".audio-menu-section [data-audio-setting=\\"musicVolume\\"]");i.value="30";i.dispatchEvent(new Event("input",{bubbles:true}));return true;})()');
  await sleep(160);
  const volState = await musicState();
  const savedVol = await evaluate('JSON.parse(localStorage.getItem("weiguang_xunling_settings_v1")).musicVolume');
  if (Math.abs(volState.volume - 0.3) > 0.001 || Math.abs(savedVol - 0.3) > 0.001) {
    throw new Error('音乐音量滑块没有生效或没有保存：' + JSON.stringify({ volState, savedVol }));
  }
  console.log('  ok  音乐开关与音量滑块生效并写入本地设置');
  await evaluate('(()=>{const i=document.querySelector(".audio-menu-section [data-audio-setting=\\"musicVolume\\"]");i.value="55";i.dispatchEvent(new Event("input",{bubbles:true}));return true;})()');
  await click('[data-action="close-modal"]');
  await sleep(120);

  await click('[data-action="tab"][data-tab="adventure"]');
  await waitForMusic('adventure');

  // 普通战斗 → 回到冒险。
  await click('.stage-card[data-stage="1"]');
  await waitFor('.prep-modal');
  await click('[data-action="start-battle"]');
  await waitFor('.battle-screen');
  await verifyAudio('battle');
  await click('[data-action="battle-skip"]');
  await waitFor('#battle-result', 12000);
  if (await evaluate('!!document.querySelector("#growth-root .growth-overlay")')) {
    await click('[data-action="close-growth-popup"]');
    await sleep(120);
  }
  await click('[data-action="battle-continue"]');
  await waitFor('.stage-card');
  await verifyAudio('adventure');
  console.log('  ok  普通战斗音乐与战后返回冒险的换曲');

  // 解锁第 4 关 Boss，重新载入后验证首领战音乐；战斗可直接跳过。
  await evaluate('(()=>{const k=window.AQ.SAVE_KEY;const s=JSON.parse(localStorage.getItem(k));s.cleared=[1,2,3];localStorage.setItem(k,JSON.stringify(s));return s.cleared;})()');
  await reload();
  await click('[data-action="continue"]');
  await waitFor('.stage-card');
  await click('.stage-card[data-stage="4"]');
  await waitFor('.prep-modal');
  await click('[data-action="start-battle"]');
  await waitFor('.battle-screen');
  await verifyAudio('boss');
  await click('[data-action="battle-skip"]');
  await waitFor('#battle-result', 12000);
  if (await evaluate('!!document.querySelector("#growth-root .growth-overlay")')) {
    await click('[data-action="close-growth-popup"]');
    await sleep(120);
  }
  await click('[data-action="battle-continue"]');
  await waitFor('.stage-card');
  await verifyAudio('adventure');
  console.log('  ok  首领战音乐与战后返回冒险的换曲');

  // 关闭音乐后重载，设置应该保留，而且重载后不会播放。
  await click('[data-action="open-menu"]');
  await waitFor('.audio-menu-section');
  await click('.audio-menu-section [data-action="music-toggle"]');
  await sleep(300);
  const savedOff = await evaluate('JSON.parse(localStorage.getItem("weiguang_xunling_settings_v1")).musicOn');
  if (savedOff !== false) throw new Error('musicOn=false 没有写入设置');
  await send('Page.navigate', { url: PAGE_URL });
  await waitFor('#screen-start');
  await sleep(500);
  const persisted = await musicState();
  if (persisted.enabled !== false) throw new Error('重载后音乐开关没有保持关闭：' + JSON.stringify(persisted));
  await trustedClick(12, 430);
  await sleep(350);
  const stillOff = await musicState();
  if (stillOff.currentKey !== null || stillOff.level > 0.0005) throw new Error('重载后虽然显示关闭，却仍有音乐：' + JSON.stringify(stillOff));
  console.log('  ok  关闭音乐后重载仍保持静音，不会自动播放');

  await evaluate('localStorage.clear()');

  if (errors.length) {
    console.error('BROWSER ERRORS:');
    errors.slice(0, 20).forEach(e => console.error(' - ' + e));
    throw new Error('音乐浏览器检查出现控制台错误');
  }
  ws.close();
  console.log('ALL AUDIO CHECKS PASSED');
}

main().catch(err => {
  console.error(err.stack || err);
  process.exit(1);
});
