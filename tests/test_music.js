/*
 * 场景音乐曲谱回归测试（纯 Node，不创建 AudioContext）。
 * 运行：node tests/test_music.js
 */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const music = require('../js/music.js');
const root = path.resolve(__dirname, '..');

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log('  ok  ' + name);
  } catch (err) {
    console.error('FAIL  ' + name);
    throw err;
  }
}

const tracks = music.listTracks();
const byId = {};
tracks.forEach(t => { byId[t.id] = t; });
const REQUIRED = ['title', 'adventure', 'spirits', 'formation', 'shop', 'stargods', 'battle', 'boss'];

test('曲谱编译无错误且 8 首场景曲齐全', () => {
  assert.deepEqual(music.getValidation(), []);
  assert.equal(tracks.length, 8);
  REQUIRED.forEach(id => assert.ok(byId[id], '缺少曲目 ' + id));
});

test('曲名与场景名不重复', () => {
  assert.equal(new Set(tracks.map(t => t.name)).size, tracks.length);
  assert.equal(new Set(tracks.map(t => t.sceneLabel)).size, tracks.length);
  tracks.forEach(t => {
    assert.ok(t.name && t.sceneLabel && t.blurb, t.id + ' 缺少曲名或场景标签');
  });
});

test('每首都是 16 小节完整循环，并且有完整旋律', () => {
  tracks.forEach(t => {
    assert.equal(t.bars, 16, t.id + ' 应为 16 小节');
    assert.ok(t.duration >= 20, t.id + ' 循环过短');
    assert.ok(t.melodyNotes >= 40, t.id + ' 旋律音符过少');
  });
});

test('星神馆使用三拍子，其余场景为四拍子', () => {
  tracks.forEach(t => assert.equal(t.meter, t.id === 'stargods' ? 3 : 4, t.id));
  assert.ok(byId.stargods.bpm >= 80 && byId.stargods.bpm <= 96);
});

test('普通战斗与首领战比探索场景更快', () => {
  const calm = ['title', 'adventure', 'spirits', 'formation', 'shop', 'stargods'];
  const maxCalm = Math.max(...calm.map(id => byId[id].bpm));
  assert.ok(byId.battle.bpm > maxCalm);
  assert.ok(byId.boss.bpm > byId.battle.bpm);
  assert.equal(byId.boss.bpm, 162);
});

test('场景可以独立切换，未解锁音频时不会伪造正在播放', () => {
  music.setScene('stargods');
  assert.equal(music.getState().scene, 'stargods');
  assert.equal(music.getState().currentKey, null);
  music.setScene('nothing-here');
  assert.equal(music.getState().scene, 'stargods');
  music.setScene('title');
  assert.equal(music.getState().scene, 'title');
});

test('配置音量会做 0–1 限制，开关音乐在无音频环境下也不抛错', () => {
  music.configure({ enabled: true, volume: 2, sfxVolume: -1 });
  assert.equal(music.getState().volume, 1);
  assert.equal(music.getState().sfxVolume, 0);
  music.configure({ enabled: false });
  assert.equal(music.getState().enabled, false);
  music.configure({ enabled: true, volume: 0.55, sfxVolume: 0.65 });
  assert.equal(music.getState().enabled, true);
  assert.equal(music.getState().volume, 0.55);
});

test('index.html 已按顺序加载音乐引擎，没有外部音频地址', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const mapAt = html.indexOf('js/map-art.js');
  const musicAt = html.indexOf('js/music.js');
  const uiAt = html.indexOf('js/ui.js');
  assert.ok(mapAt >= 0 && musicAt > mapAt && uiAt > musicAt, 'music.js 应在 map-art.js 与 ui.js 之间加载');
  assert.ok(!/https?:\/\/.+\.(mp3|ogg|wav|m4a)/i.test(html));
});

console.log('\n音乐曲谱测试通过：' + passed + ' 项。');
