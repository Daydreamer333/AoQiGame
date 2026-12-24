'use strict';

const assert = require('node:assert/strict');
const AQ = require('../js/core.js');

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

function fresh() {
  return AQ.createGame('kula');
}

function claimOn(state, key) {
  const before = JSON.stringify(state);
  const res = AQ.claimSignIn(state, key);
  assert.equal(res.ok, true, key + ' 应可签到');
  return { res, before };
}

console.log('\n[每日签到规则]');

test('七日奖励表完整且每天都有奖励', () => {
  assert.equal(AQ.SIGN_IN_REWARDS.length, 7);
  assert.deepEqual(AQ.SIGN_IN_REWARDS.map(item => item.day), [1, 2, 3, 4, 5, 6, 7]);
  AQ.SIGN_IN_REWARDS.forEach(item => assert.ok(Object.keys(item.rewards).length > 0, '第 ' + item.day + ' 天缺奖励'));
  assert.equal(AQ.SIGN_IN_REWARDS.filter(item => item.rewards.coins).reduce((sum, item) => sum + item.rewards.coins, 0), 800);
});

test('新档带空签到记录，首日状态可领取', () => {
  const state = fresh();
  assert.deepEqual(state.dailySignIn, { lastDate: '', streak: 0 });
  const status = AQ.signInStatus(state, '2026-12-24');
  assert.equal(status.day, 1);
  assert.equal(status.canClaim, true);
  assert.equal(status.claimedToday, false);
  assert.deepEqual(status.claimedDays, []);
  assert.equal(status.blocked, false);
});

test('连续七天奖励逐日到账，第七天后回绕到新一轮', () => {
  const state = fresh();
  const days = ['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30'];
  claimOn(state, days[0]);
  assert.equal(state.coins, 150);
  assert.deepEqual(AQ.signInStatus(state, days[1]).claimedDays, [1]);
  claimOn(state, days[1]);
  assert.equal(state.coins, 250);
  claimOn(state, days[2]);
  assert.equal(AQ.expFruitOwned(state, 'small'), 1);
  claimOn(state, days[3]);
  assert.equal(state.coins, 400);
  claimOn(state, days[4]);
  assert.equal(state.learningPotion, 3);
  claimOn(state, days[5]);
  assert.equal(state.coins, 600);
  const last = claimOn(state, days[6]);
  assert.equal(last.res.day, 7);
  assert.equal(state.coins, 900);
  assert.equal(AQ.expFruitOwned(state, 'big'), 1);
  assert.equal(last.res.status.cycleComplete, true);
  assert.deepEqual(last.res.status.claimedDays, [1, 2, 3, 4, 5, 6, 7]);
  const tomorrow = AQ.signInStatus(state, '2026-12-31');
  assert.equal(tomorrow.day, 1);
  assert.deepEqual(tomorrow.claimedDays, []);
  assert.equal(tomorrow.cycleComplete, false);
  claimOn(state, '2026-12-31');
  assert.equal(state.dailySignIn.streak, 1);
  assert.equal(state.coins, 950);
});

test('同一天第二次领取被拒且不发放资源', () => {
  const state = fresh();
  claimOn(state, '2026-12-24');
  const snapshot = JSON.stringify(state);
  const again = AQ.claimSignIn(state, '2026-12-24');
  assert.equal(again.ok, false);
  assert.equal(again.reason, 'already-claimed');
  assert.equal(JSON.stringify(state), snapshot);
  const status = AQ.signInStatus(state, '2026-12-24');
  assert.equal(status.canClaim, false);
  assert.equal(status.claimedToday, true);
});

test('漏签一天后从第 1 天重新开始，旧轮勾选不保留', () => {
  const state = fresh();
  claimOn(state, '2026-12-24');
  claimOn(state, '2026-12-25');
  const status = AQ.signInStatus(state, '2026-12-27');
  assert.equal(status.day, 1);
  assert.deepEqual(status.claimedDays, []);
  claimOn(state, '2026-12-27');
  assert.deepEqual(state.dailySignIn, { lastDate: '2026-12-27', streak: 1 });
});

test('设备日期回退时不显示可领取，也不能领取或抹掉记录', () => {
  const state = fresh();
  claimOn(state, '2026-12-25');
  const snapshot = JSON.stringify(state);
  const status = AQ.signInStatus(state, '2026-12-24');
  assert.equal(status.canClaim, false);
  assert.equal(status.blocked, true);
  assert.equal(status.claimedToday, false);
  const res = AQ.claimSignIn(state, '2026-12-24');
  assert.equal(res.ok, false);
  assert.equal(res.reason, 'date-blocked');
  assert.equal(JSON.stringify(state), snapshot);
  assert.equal(AQ.signInStatus(state, '2026-12-25').claimedToday, true);
});

test('查询不修改存档，无效日期被拦下', () => {
  const state = fresh();
  claimOn(state, '2026-12-25');
  const snapshot = JSON.stringify(state);
  AQ.signInStatus(state, '2026-12-26');
  assert.equal(JSON.stringify(state), snapshot);
  assert.equal(AQ.signInStatus(state, '2026-02-30').canClaim, false);
  assert.equal(AQ.claimSignIn(state, 'not-a-date').ok, false);
  assert.equal(JSON.stringify(state), snapshot);
});

test('跨年与闰年按日历日连续推进', () => {
  const state = fresh();
  claimOn(state, '2026-12-31');
  assert.equal(AQ.signInStatus(state, '2027-01-01').day, 2);
  const leap = fresh();
  claimOn(leap, '2028-02-28');
  assert.equal(AQ.signInStatus(leap, '2028-02-29').day, 2);
  claimOn(leap, '2028-02-29');
  assert.equal(AQ.signInStatus(leap, '2028-03-01').day, 3);
  assert.equal(AQ.signInStatus(leap, '2029-02-29').canClaim, false);
});

test('本地日期键以本地零点分日，不带时区偏移', () => {
  assert.equal(AQ.signInDayKey(new Date(2026, 11, 31, 23, 59, 59)), '2026-12-31');
  assert.equal(AQ.signInDayKey(new Date(2027, 0, 1, 0, 0, 1)), '2027-01-01');
  assert.equal(AQ.signInDayKey(new Date(2028, 1, 29, 12, 0, 0)), '2028-02-29');
  assert.equal(AQ.signInDayKey(new Date('invalid')), '');
});

test('旧存档迁移补齐签到字段，不丢原资源', () => {
  const old = fresh();
  old.coins = 777;
  delete old.dailySignIn;
  assert.equal(AQ.validateSave(old), true);
  const migrated = AQ.migrateSave(old);
  assert.deepEqual(migrated.dailySignIn, { lastDate: '', streak: 0 });
  assert.equal(migrated.coins, 777);
  assert.equal(AQ.validateSave(migrated), true);
  assert.equal(AQ.signInStatus(migrated, '2026-12-24').canClaim, true);
});

test('坏签到字段被清理而不是让读档失败', () => {
  for (const bad of [null, {}, { lastDate: '2026-02-30', streak: 3 }, { lastDate: '2026-12-24', streak: 99 }, { lastDate: '2026-12-24', streak: 0 }]) {
    const state = fresh();
    state.dailySignIn = bad;
    const migrated = AQ.migrateSave(state);
    assert.deepEqual(migrated.dailySignIn, { lastDate: '', streak: 0 });
  }
});

console.log('\n签到规则测试：' + passed + ' 项通过');