'use strict';

const assert = require('node:assert/strict');
const AQ = require('../js/core.js');

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ok  ' + name); }
  catch (err) { console.error('FAIL  ' + name); throw err; }
}
const DAY = '2026-12-26';
const NEXT = '2026-12-27';
function fresh(cleared) { const s = AQ.createGame('kula'); s.coins = 1000; s.cleared = cleared || [1, 2, 3, 4]; return s; }
const noDrops = () => 1;

console.log('\n[章节扫荡 · 每日次数与奖励]');

test('通关整章前不能扫荡，通关后解锁', () => {
  const s = fresh([1, 2, 3]);
  assert.equal(AQ.isChapterCleared(s, 1), false);
  assert.equal(AQ.sweepChapterStatus(s, 1, DAY).cleared, false);
  const before = JSON.stringify(s);
  assert.equal(AQ.sweepStage(s, 1, { dayKey: DAY, rng: noDrops }).ok, false);
  assert.equal(JSON.stringify(s), before);
  s.cleared.push(4);
  assert.equal(AQ.isChapterCleared(s, 1), true);
  assert.equal(AQ.sweepStage(s, 1, { dayKey: DAY, rng: noDrops }).ok, true);
});

test('每关每日最多 10 次，第 11 次被拒且不扣资源', () => {
  const s = fresh();
  for (let i = 0; i < 10; i++) {
    const r = AQ.sweepStage(s, 1, { dayKey: DAY, rng: noDrops });
    assert.equal(r.ok, true); assert.equal(r.used, i + 1); assert.equal(r.remaining, 9 - i);
  }
  assert.equal(AQ.sweepUsed(s, 1, DAY), 10);
  assert.equal(AQ.sweepRemaining(s, 1, DAY), 0);
  const coins = s.coins; const before = JSON.stringify(s);
  const r = AQ.sweepStage(s, 1, { dayKey: DAY, rng: noDrops });
  assert.equal(r.ok, false); assert.equal(s.coins, coins); assert.equal(JSON.stringify(s), before);
  assert.equal(AQ.sweepRemaining(s, 2, DAY), 10, '别的关卡次数不受影响');
  assert.equal(AQ.sweepChapterStatus(s, 1, DAY).remaining, 0);
});

test('次日 0 点按本地日期重置为 10 次；无效旧值会被清理', () => {
  const s = fresh();
  for (let i = 0; i < 10; i++) AQ.sweepStage(s, 1, { dayKey: DAY, rng: noDrops });
  assert.equal(AQ.sweepRemaining(s, 1, NEXT), 10);
  assert.equal(AQ.sweepUsed(s, 1, NEXT), 0);
  const r = AQ.sweepStage(s, 1, { dayKey: NEXT, rng: noDrops });
  assert.equal(r.ok, true); assert.equal(s.sweep.date, NEXT); assert.deepEqual(s.sweep.used, { '1': 1 });
  s.sweep = { date: NEXT, used: { '1': 99, '2': -3, '3': 'oops' } };
  const r2 = AQ.sweepStage(s, 1, { dayKey: NEXT, rng: noDrops });
  assert.equal(r2.ok, false);
  assert.equal(AQ.sweepRemaining(s, 1, NEXT), 0);
  assert.equal(AQ.sweepRemaining(s, 2, NEXT), 10);
});

test('扫荡等同一次重复通关：发重复奖励、不给首通奖励、不改变 cleared', () => {
  const s = fresh();
  const before = JSON.parse(JSON.stringify(s));
  const repeat = AQ.stageRewards(1).repeat;
  const r = AQ.sweepStage(s, 1, { dayKey: DAY, rng: noDrops });
  assert.equal(r.ok, true); assert.equal(r.first, false); assert.equal(r.unlockedPet, null);
  assert.equal(s.coins, before.coins + repeat.coins);
  assert.equal(s.learningPotion, before.learningPotion + repeat.learningPotion);
  for (const e of AQ.STAR_ESSENCES) assert.equal(s.starEssence[e.id], before.starEssence[e.id] + (repeat.starEssence[e.id] || 0));
  for (const f of AQ.EXP_FRUITS) assert.equal(s.expFruits[f.id], before.expFruits[f.id] + (repeat.expFruit[f.id] || 0));
  assert.deepEqual(s.cleared, before.cleared);
  assert.equal(Object.keys(s.pets).length, Object.keys(before.pets).length);
  assert.equal(r.battleExp, AQ.stageExp(1));
});

test('扫荡会走同一份稀有掉落表并把随机掉落入库', () => {
  const s = fresh();
  const r = AQ.sweepStage(s, 1, { dayKey: DAY, rng: () => 0 });
  const types = r.randomDrops.map(d => d.type);
  assert.ok(types.includes('starGod'));
  assert.ok(types.includes('peerlessPotion'));
  assert.ok(types.includes('learningPotion'));
  assert.equal(s.starGods.length, 1);
  assert.equal(s.peerlessPotion, 1);
  assert.ok(s.learningPotion >= 1);
});

test('扫荡不改首通解锁与关卡记录；等级提升随扫荡结果返回', () => {
  const s = fresh([1, 2, 3, 4]);
  const beforePets = JSON.stringify(s.pets);
  const r = AQ.sweepStage(s, 4, { dayKey: DAY, rng: noDrops });
  assert.deepEqual(s.cleared, [1, 2, 3, 4]);
  assert.ok(r.battleExp > 0);
  assert.ok(JSON.stringify(s.pets) !== beforePets, '上阵精灵应获得经验');
  assert.ok(r.levelUps.length > 0);
});

test('章节状态显示各关剩余次数与最小可扫轮数', () => {
  const s = fresh();
  const st0 = AQ.sweepChapterStatus(s, 1, DAY);
  assert.equal(st0.cleared, true); assert.equal(st0.limit, 10); assert.equal(st0.stages.length, 4);
  assert.equal(st0.remaining, 10);
  AQ.sweepStage(s, 2, { dayKey: DAY, rng: noDrops });
  const st1 = AQ.sweepChapterStatus(s, 1, DAY);
  assert.equal(st1.stages[0].remaining, 10); assert.equal(st1.stages[1].remaining, 9);
  assert.equal(st1.remaining, 9);
});

test('扫荡次数状态随旧档迁移补齐，不提升版本号', () => {
  const s = fresh(); delete s.sweep;
  const hadVersion = s.version;
  AQ.migrateSave(s);
  assert.equal(s.version, hadVersion);
  assert.ok(s.sweep && typeof s.sweep === 'object' && s.sweep.used && typeof s.sweep.used === 'object');
  assert.equal(s.sweep.date, AQ.signInDayKey(new Date()));
  assert.equal(AQ.sweepRemaining(s, 1), 10);
  assert.equal(AQ.sweepStage(fresh(), 1, { dayKey: DAY, rng: noDrops }).ok, true);
});

test('每天 10 次的上限是每关独立：每关都可以用满自己的 10 次', () => {
  const s = fresh();
  for (const stageId of [1, 2, 3, 4]) {
    for (let i = 0; i < 10; i++) assert.equal(AQ.sweepStage(s, stageId, { dayKey: DAY, rng: noDrops }).ok, true);
    assert.equal(AQ.sweepRemaining(s, stageId, DAY), 0);
  }
  assert.equal(AQ.sweepChapterStatus(s, 1, DAY).stages.every(st => st.remaining === 0), true);
  assert.equal(AQ.sweepStage(s, 2, { dayKey: DAY, rng: noDrops }).ok, false);
});

console.log('\n通过 ' + passed + ' 项');