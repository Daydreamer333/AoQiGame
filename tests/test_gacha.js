'use strict';

const assert = require('node:assert/strict');
const AQ = require('../js/core.js');

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ok  ' + name); }
  catch (err) { console.error('FAIL  ' + name); throw err; }
}
function fresh(coins) { const s = AQ.createGame('kula'); s.coins = coins == null ? 100000 : coins; return s; }
function poolWeight(ids) { return AQ.GACHA_POOL.filter(e => ids.indexOf(e.group) >= 0).reduce((s, e) => s + e.weight, 0); }
function specificRng(id, secondFraction) {
  const i = AQ.GACHA_POOL.findIndex(e => e.id === id);
  if (i < 0) throw new Error('missing pool ' + id);
  const entry = AQ.GACHA_POOL[i];
  const start = AQ.GACHA_POOL.slice(0, i).reduce((s, e) => s + e.weight, 0);
  const first = (start + entry.weight / 2) / AQ.GACHA_POOL_TOTAL_WEIGHT;
  let calls = 0;
  return () => { calls++; return calls === 1 ? first : (secondFraction == null ? 0.5 : secondFraction); };
}
function drawSpecific(state, id, secondFraction) { return AQ.gachaDraw(state, 1, specificRng(id, secondFraction)); }

console.log('\n[星愿扭蛋 · 规则内核]');

test('单抽 50 金币、十连 450 金币，失败时不改存档', () => {
  assert.equal(AQ.gachaCost(1), 50);
  assert.equal(AQ.gachaCost(10), 450);
  const s = fresh(100);
  assert.deepEqual(AQ.gachaStatus(s), { badges: 0, pulls: 0 });
  const r = AQ.gachaDraw(s, 1, () => 0.5);
  assert.equal(r.ok, true); assert.equal(r.cost, 50); assert.equal(r.results.length, 1);
  assert.equal(s.coins, 50); assert.deepEqual(s.gacha, { badges: 1, pulls: 1 });
  for (const [coins, count] of [[49, 1], [449, 10]]) {
    const bad = fresh(coins); const snap = JSON.stringify(bad);
    const r2 = AQ.gachaDraw(bad, count, () => 0.5);
    assert.equal(r2.ok, false); assert.equal(JSON.stringify(bad), snap);
  }
});

test('扭蛋池权重合计 10000，五类权重与概率表一致', () => {
  assert.equal(AQ.GACHA_POOL.length, 16);
  assert.equal(AQ.GACHA_POOL_TOTAL_WEIGHT, 10000);
  assert.equal(AQ.GACHA_POOL.reduce((s, e) => s + e.weight, 0), 10000);
  assert.deepEqual(AQ.GACHA_GROUPS.map(g => g.id), ['pet', 'starGod', 'essence', 'item', 'coins']);
  assert.equal(poolWeight(['pet']), 150);
  assert.equal(poolWeight(['starGod']), 450);
  assert.equal(poolWeight(['essence']), 2000);
  assert.equal(poolWeight(['item']), 3000);
  assert.equal(poolWeight(['coins']), 4400);
  assert.equal(AQ.GACHA_POOL.filter(e => e.group === 'starGod').length, 1);
  assert.equal(AQ.GACHA_POOL.find(e => e.group === 'starGod').weight, 450);
});

test('权重分段边界：每档落在对应条目，没有空档或越界', () => {
  let cursor = 0;
  for (const entry of AQ.GACHA_POOL) {
    assert.equal(AQ.gachaPoolEntryForRoll(cursor).id, entry.id, entry.id + ' 起点');
    assert.equal(AQ.gachaPoolEntryForRoll(cursor + entry.weight - 0.01).id, entry.id, entry.id + ' 终点');
    cursor += entry.weight;
  }
  assert.equal(cursor, AQ.GACHA_POOL_TOTAL_WEIGHT);
  assert.equal(AQ.gachaPoolEntryForRoll(AQ.GACHA_POOL_TOTAL_WEIGHT).id, AQ.GACHA_POOL[AQ.GACHA_POOL.length - 1].id);
});

test('金币、星元、经验果、药水都真正入库并带结果字段', () => {
  const coin = fresh(1000); const c = drawSpecific(coin, 'coin_88');
  assert.equal(c.ok, true); assert.equal(c.results[0].kind, 'coins'); assert.equal(c.results[0].amount, 88);
  assert.equal(coin.coins, 1000 - 50 + 88);
  const ess = fresh(1000); const e = drawSpecific(ess, 'essence_small');
  assert.equal(e.results[0].kind, 'essence'); assert.equal(e.results[0].count, 2); assert.equal(e.results[0].exp, 200);
  assert.equal(ess.starEssence.small, 2);
  const fruit = fresh(1000); const f = drawSpecific(fruit, 'fruit_big');
  assert.equal(f.results[0].kind, 'expFruit'); assert.equal(f.results[0].exp, 15000); assert.equal(fruit.expFruits.big, 1);
  for (const [id, potionId] of [['potion_learning', 'learningPotion'], ['potion_peerless', 'peerlessPotion'], ['potion_king', 'kingPotion']]) {
    const p = fresh(1000); const beforePotions = p[potionId] || 0; const r = drawSpecific(p, id);
    assert.equal(r.results[0].kind, 'potion'); assert.equal(r.results[0].potionId, potionId); assert.equal(p[potionId], beforePotions + 1);
  }
});

test('抽到未拥有宠物：按商店契约等级加入，可进队', () => {
  const s = fresh(1000); s.cleared = [1, 2, 3];
  const epics = AQ.PET_ORDER.filter(id => AQ.rarityOf(id) === 'epic');
  const target = epics.find(id => !s.pets[id]);
  const idx = epics.indexOf(target);
  const before = Object.keys(s.pets).length;
  const r = drawSpecific(s, 'pet_epic', (idx + 0.5) / epics.length);
  const res = r.results[0];
  assert.equal(res.kind, 'pet'); assert.equal(res.petId, target); assert.equal(res.isNew, true); assert.equal(res.duplicate, false);
  assert.equal(Object.keys(s.pets).length, before + 1);
  assert.equal(s.pets[target].level, AQ.shopPetLevel(s));
  assert.equal(res.level, s.pets[target].level);
  assert.equal(res.name, AQ.petDisplayName(target, s.pets[target].evolved));
});

test('重复宠物不新增实例，转为星愿徽章（史诗 +15，另加本抽 +1）', () => {
  const s = fresh(1000);
  const epics = AQ.PET_ORDER.filter(id => AQ.rarityOf(id) === 'epic');
  const idx = epics.indexOf('kula');
  assert.ok(idx >= 0);
  const beforePets = Object.keys(s.pets).length;
  const r = drawSpecific(s, 'pet_epic', (idx + 0.5) / epics.length);
  assert.equal(r.results[0].duplicate, true); assert.equal(r.results[0].isNew, false);
  assert.equal(r.results[0].badgeGain, 15); assert.equal(r.duplicateBadges, 15);
  assert.equal(Object.keys(s.pets).length, beforePets);
  assert.equal(s.gacha.badges, 1 + 15); assert.equal(r.badgesAfter, 16);
  assert.equal(AQ.GACHA_DUPLICATE_BADGES.rare, 5); assert.equal(AQ.GACHA_DUPLICATE_BADGES.common, 2);
});

test('十连 = 10 次独立抽取：450 金币、10 个结果、徽章和金币逐项对账', () => {
  const s = fresh(2000);
  const r = AQ.gachaDraw(s, 10, AQ.mulberry32(20261226));
  assert.equal(r.ok, true); assert.equal(r.count, 10); assert.equal(r.results.length, 10); assert.equal(r.cost, 450);
  const coinGain = r.results.filter(x => x.kind === 'coins').reduce((sum, x) => sum + x.amount, 0);
  assert.equal(s.coins, 2000 - 450 + coinGain);
  assert.equal(r.badgesBefore, 0);
  assert.equal(r.badgesAfter, 10 + r.duplicateBadges);
  assert.equal(r.pullsAfter, 10);
  assert.equal(r.duplicateBadges, r.results.filter(x => x.duplicate).reduce((sum, x) => sum + x.badgeGain, 0));
});

test('无保底：重复同一随机值不会临场改概率，也没有隐藏的保底计数', () => {
  const s = fresh(100000);
  const beforePool = JSON.stringify(AQ.GACHA_POOL);
  for (let i = 0; i < 30; i++) {
    const r = AQ.gachaDraw(s, 1, () => 0.5);
    assert.equal(r.results[0].kind, 'potion');
    assert.equal(r.results[0].potionId, 'learningPotion');
  }
  assert.equal(JSON.stringify(AQ.GACHA_POOL), beforePool);
  assert.deepEqual(Object.keys(s.gacha).sort(), ['badges', 'pulls']);
  assert.equal(s.gacha.pulls, 30);
  assert.equal(Object.keys(s.pets).length, 1);
});

test('星愿兑换所：20 大星元、40 星神自选、60 稀有宠物自选', () => {
  const s = fresh(0); s.gacha.badges = 20;
  const e = AQ.gachaExchange(s, 'essence-big', {});
  assert.equal(e.ok, true); assert.equal(s.gacha.badges, 0); assert.equal(s.starEssence.big, 2);
  s.gacha.badges = 40; const sg = AQ.gachaExchange(s, 'star-god', { godId: 'warsaint' });
  assert.equal(sg.ok, true); assert.equal(s.gacha.badges, 0);
  assert.equal(s.starGods.filter(c => c.id === 'warsaint').length, 1); assert.equal(s.starGods[0].level, 1);
  const rare = AQ.gachaUnownedPetIds(s, 'rare')[0];
  assert.ok(rare); s.gacha.badges = 60;
  const pr = AQ.gachaExchange(s, 'rare-pet', { petId: rare });
  assert.equal(pr.ok, true); assert.ok(s.pets[rare]); assert.equal(s.gacha.badges, 0);
});

test('星愿大奖：120 徽章换自选史诗 + 自选 Lv.3 星神；扣徽章但累计抽数不清零', () => {
  const s = fresh(0); s.gacha.badges = 120; s.gacha.pulls = 120;
  const epic = AQ.gachaUnownedPetIds(s, 'epic')[0];
  assert.ok(epic);
  const r = AQ.gachaExchange(s, 'grand', { petId: epic, godId: 'longlife' });
  assert.equal(r.ok, true); assert.equal(s.gacha.badges, 0); assert.equal(s.gacha.pulls, 120);
  assert.ok(s.pets[epic]);
  assert.equal(r.pet.level, AQ.shopPetLevel(s));
  const copy = s.starGods[s.starGods.length - 1];
  assert.equal(copy.id, 'longlife'); assert.equal(copy.level, 3); assert.equal(copy.exp, 0);
  assert.equal(r.starGod.level, 3);
});

test('兑换校验：币不足、已拥有、错稀有度、未选、非法星神都不会扣币或发奖', () => {
  const s = fresh(0); s.gacha.badges = 120;
  const snap = JSON.stringify(s);
  assert.equal(AQ.gachaExchange(s, 'grand', { godId: 'warsaint' }).ok, false);
  assert.equal(JSON.stringify(s), snap);
  assert.equal(AQ.gachaExchange(s, 'grand', { petId: 'kula', godId: 'warsaint' }).ok, false);
  assert.equal(JSON.stringify(s), snap);
  const rare = AQ.gachaUnownedPetIds(s, 'rare')[0];
  assert.equal(AQ.gachaExchange(s, 'grand', { petId: rare, godId: 'warsaint' }).ok, false);
  assert.equal(JSON.stringify(s), snap);
  const epic = AQ.gachaUnownedPetIds(s, 'epic')[0];
  assert.equal(AQ.gachaExchange(s, 'grand', { petId: epic, godId: 'not-a-god' }).ok, false);
  assert.equal(JSON.stringify(s), snap);
  s.gacha.badges = 0;
  assert.equal(AQ.gachaExchange(s, 'star-god', { godId: 'warsaint' }).ok, false);
  assert.equal(s.starGods.length, 0);
});

test('旧存档迁移会补 gacha 默认值，坏值会被夹回', () => {
  const s = fresh(0); delete s.gacha;
  const m = AQ.migrateSave(s);
  assert.deepEqual(m.gacha, { badges: 0, pulls: 0 });
  const s2 = fresh(0); s2.gacha = { badges: -5, pulls: 'x' };
  const m2 = AQ.migrateSave(s2);
  assert.deepEqual(m2.gacha, { badges: 0, pulls: 0 });
  assert.deepEqual(fresh(0).gacha, { badges: 0, pulls: 0 });
});

console.log('\n通过 ' + passed + ' 项');