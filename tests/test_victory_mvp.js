/*
 * 胜利结算 MVP 战果统计回归测试。
 * 运行：node tests/test_victory_mvp.js
 */
'use strict';

const assert = require('node:assert/strict');
const AQ = require('../js/core.js');

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ok  ' + name); }
  catch (err) { console.error('FAIL  ' + name); throw err; }
}

function zeros() {
  const o = {};
  AQ.LEARN_KEYS.forEach(k => { o[k] = 0; });
  return o;
}
function member(petId, slot, level) {
  const ps = AQ.newPetState(petId, level);
  return { petId, slot, level, evolved: ps.evolved, talents: ps.talents, learning: zeros(), starGods: [], skillLevel: 1 };
}
function setup(player, enemy) {
  return { player: { formation: 'block', members: player }, enemy: { formation: 'block', members: enemy } };
}
function damageEvents(sim) {
  const byId = {};
  sim.initialUnits.forEach(u => { byId[u.id] = u; });
  const events = [];
  sim.steps.forEach(step => {
    step.effects.forEach(ef => {
      if (ef.t !== 'damage') return;
      const src = byId[ef.sourceId], tgt = byId[ef.targetId];
      if (!src || !tgt || src.side === tgt.side) return;
      events.push({ sourceId: ef.sourceId, targetId: ef.targetId, amount: (ef.shieldLoss || 0) + (ef.hpLoss || 0) });
    });
  });
  return events;
}

const solo = AQ.simulateBattle(AQ.stageBattleSetup(AQ.createGame('kula'), AQ.STAGE_BY_ID[1]), 1, { noRandom: true });
const duoSetup = setup([member('kula', 5, 12), member('baobao', 4, 10)], [member('baobao', 5, 1), member('lanlan', 4, 1)]);
const duo = AQ.simulateBattle(duoSetup, 1, { noRandom: true });

console.log('\n[战果统计]');

test('战斗结束快照包含伤害、承伤、击败、最高单次四项统计', () => {
  assert.equal(solo.winner, 'player');
  assert.equal(solo.finalUnits.length, 2);
  for (const u of solo.finalUnits) {
    assert.deepEqual(Object.keys(u.battleStats).sort(), ['damageDealt', 'damageTaken', 'kills', 'maxHit']);
    for (const key of Object.keys(u.battleStats)) assert.ok(Number.isFinite(u.battleStats[key]) && u.battleStats[key] >= 0, key);
  }
});

test('伤害、承伤、最高单次与逐步伤害事件一致', () => {
  for (const sim of [solo, duo]) {
    const events = damageEvents(sim);
    for (const u of sim.finalUnits) {
      const own = events.filter(e => e.sourceId === u.id);
      const hit = events.filter(e => e.targetId === u.id);
      assert.equal(u.battleStats.damageDealt, own.reduce((s, e) => s + e.amount, 0), u.name + ' 输出');
      assert.equal(u.battleStats.damageTaken, hit.reduce((s, e) => s + e.amount, 0), u.name + ' 承伤');
      assert.equal(u.battleStats.maxHit, Math.max(0, ...own.map(e => e.amount)), u.name + ' 最高单次');
    }
  }
});

test('击败数按补刀计数；简单战斗里与敌方阵亡数一致', () => {
  const playerKills = solo.finalUnits.filter(u => u.side === 'player').reduce((s, u) => s + u.battleStats.kills, 0);
  assert.equal(playerKills, solo.finalUnits.filter(u => u.side === 'enemy' && !u.alive).length);
  assert.equal(duo.winner, 'player');
  const duoKills = duo.finalUnits.filter(u => u.side === 'player').reduce((s, u) => s + u.battleStats.kills, 0);
  assert.equal(duoKills, duo.finalUnits.filter(u => u.side === 'enemy' && !u.alive).length);
});

console.log('\n[MVP 选择]');

test('MVP 只在我方单位中按综合贡献选出，并带全队伤害占比', () => {
  const mvp = AQ.battleMvp(duo);
  assert.ok(mvp);
  const players = duo.finalUnits.filter(u => u.side === 'player');
  const totalDamage = players.reduce((s, u) => s + u.battleStats.damageDealt, 0);
  assert.equal(mvp.totalDamage, totalDamage);
  assert.equal(mvp.damageShare, Math.round(mvp.stats.damageDealt / totalDamage * 100));
  const expected = players.slice().sort((a, b) => {
    const score = u => u.battleStats.damageDealt + u.battleStats.damageTaken * 0.35 + u.battleStats.kills * 600 + u.battleStats.maxHit * 0.25;
    return score(b) - score(a) || b.battleStats.damageDealt - a.battleStats.damageDealt || a.slot - b.slot;
  })[0];
  assert.equal(mvp.unitId, expected.id);
  assert.equal(mvp.petId, expected.petId);
  assert.equal(mvp.name, expected.name);
  assert.deepEqual(mvp.stats, expected.battleStats);
  assert.equal(mvp.evolved, duo.initialUnits.find(u => u.id === expected.id).evolved);
  assert.equal(mvp.level, duo.initialUnits.find(u => u.id === expected.id).level);
  assert.equal(mvp.element, duo.initialUnits.find(u => u.id === expected.id).element);
});

test('没有我方战斗数据时返回空，不抛异常', () => {
  assert.equal(AQ.battleMvp(null), null);
  assert.equal(AQ.battleMvp({}), null);
  assert.equal(AQ.battleMvp({ finalUnits: [], initialUnits: [] }), null);
});

console.log('\n' + passed + ' tests passed.');
