/*
 * 数值冒烟：用一套很朴素的自动玩家（自动按战力上阵、能升级就升级、能进化就进化、
 * 领取学习力/天赋药水、抽星神并升级、花金币改造天赋）从新档打到第 36 关。
 * 不是游戏内置 AI，只用来发现“某关完全打不过”或“成长资源断档”。
 *
 *   node tests/test_progression.js
 */
'use strict';

const assert = require('node:assert/strict');
const AQ = require('../js/core.js');

function equipGreedy(g) {
  const owned = Object.keys(g.pets).sort((a, b) => AQ.petPower(b, g.pets[b]) - AQ.petPower(a, g.pets[a]));
  for (const id of owned) {
    const pet = g.pets[id];
    for (let slot = 0; slot < 3; slot++) {
      if (pet.starGods[slot] || pet.level < AQ.STAR_GOD_SLOT_LEVELS[slot]) continue;
      let best = null;
      for (const copy of g.starGods) {
        if (AQ.starGodEquippedInfo(g, copy.uid)) continue;
        const god = AQ.STAR_GOD_BY_ID[copy.id];
        if (!god) continue;
        if (pet.starGods.some(x => x && x.id === god.id)) continue;
        const score = AQ.starGodValueAt(god, copy.level);
        if (!best || score > best.score) best = { copy, score };
      }
      if (best) AQ.equipStarGod(g, id, slot, best.copy.uid);
    }
  }
}

function improve(g) {
  for (const id of Object.keys(g.pets)) {
    if (!g.pets[id].evolved && g.pets[id].level >= AQ.EVOLVE_LEVEL) AQ.evolvePet(g, id);
  }
  const owned = Object.keys(g.pets).sort((a, b) => AQ.petPower(b, g.pets[b]) - AQ.petPower(a, g.pets[a]));
  // 学习力：先把药水给最强的一只，再把推荐方案加满当前上限。
  for (const id of owned) {
    let guard = 0;
    while (g.learningPotion > 0 && (g.pets[id].learningCap || 0) < AQ.MAX_LEARNING_TOTAL && guard++ < 50) {
      AQ.useLearningPotion(g, id);
    }
    AQ.applyLearningPlan(g, id);
  }
  if (g.peerlessPotion > 0) AQ.applyTalentPotion(g, owned[0], 'peerless');
  if (g.kingPotion > 0) AQ.applyTalentPotion(g, owned[0], 'king');

  // 星神馆：留 800 金币就开始随机猎取，然后自动把可用星神装到有空槽的精灵身上。
  let guard = 0;
  while (g.coins >= 800 && guard++ < 120) {
    const count = g.coins >= AQ.STAR_GOD_TEN_DRAW_COST ? 10 : 1;
    if (!AQ.drawStarGod(g, count).ok) break;
  }
  equipGreedy(g);
  // 星元全部用于已拥有的星神；升级不消耗金币或同名星神。
  guard = 0;
  while (guard++ < 1000) {
    const essence = AQ.STAR_ESSENCES.find(e => (g.starEssence[e.id] || 0) > 0);
    if (!essence) break;
    const equipped = new Set();
    Object.values(g.pets).forEach(pet => (pet.starGods || []).forEach(it => { if (it && it.uid) equipped.add(it.uid); }));
    const copy = g.starGods.find(c => equipped.has(c.uid) && AQ.STAR_GOD_BY_ID[c.id] && c.level < AQ.STAR_GOD_BY_ID[c.id].maxLevel) ||
      g.starGods.find(c => AQ.STAR_GOD_BY_ID[c.id] && c.level < AQ.STAR_GOD_BY_ID[c.id].maxLevel);
    if (!copy) break;
    if (!AQ.useStarEssence(g, copy.uid, essence.id, 1).ok) break;
  }
  // 剩下的金币用来改造当前最强精灵的天赋。
  guard = 0;
  while (guard++ < 80) {
    const id = owned[0];
    const cost = AQ.talentRerollCost(g.pets[id]);
    if (g.coins < cost + 500) break;
    if (!AQ.rollTalent(g, id).ok) break;
  }
}

function tryBattle(g, stageId, seedBase) {
  for (let attempt = 0; attempt < 30; attempt++) {
    const seed = ((seedBase * 7919 + stageId * 131 + attempt * 17) >>> 0);
    const sim = AQ.simulateBattle(AQ.stageBattleSetup(g, AQ.STAGE_BY_ID[stageId]), seed);
    if (sim.winner === 'player') return attempt + 1;
  }
  return 0;
}

for (const starter of AQ.STARTERS) {
  // 星神馆抽卡与天赋改造使用随机数；测试里给每个初始伙伴一个固定种子，
  // 让数值回归可重复，不受每次运行 Math.random 结果影响。
  const realRandom = Math.random;
  Math.random = AQ.mulberry32(AQ.hashSeed('progression:' + starter));
  try {
  const g = AQ.createGame(starter);
  let fights = 0;
  let retries = 0;
  for (let stageId = 1; stageId <= 36; stageId++) {
    let cleared = false;
    for (let attempt = 0; attempt < 30 && !cleared; attempt++) {
      improve(g);
      AQ.autoFillLineup(g);
      const tries = tryBattle(g, stageId, attempt + 1);
      if (tries > 0) {
        fights += tries; // 这一轮里实际模拟到第几个种子才获胜
        AQ.grantVictory(g, stageId, () => 0.99); // 数值回归不依赖稀有掉落
        cleared = true;
      } else {
        // 模拟“打不过就回头刷上一关”的情况，用上一关奖励继续补等级和金币。
        fights += 30; // tryBattle 在 30 个种子里都没赢
        retries++;
        AQ.grantVictory(g, Math.max(1, stageId - 1), () => 0.99);
      }
    }
    assert.ok(cleared, starter + ' 卡在第 ' + stageId + ' 关');
  }
  assert.deepEqual(g.cleared.slice().sort((a, b) => a - b), Array.from({ length: 36 }, (_, i) => i + 1));
  console.log(starter + ': 36 关全部通过，回刷 ' + retries + ' 轮，总计 ' + fights + ' 场自动模拟；最终队伍 ' +
    AQ.lineupMembers(g).map(m => AQ.petDisplayName(m.petId, m.evolved) + ' Lv.' + m.level).join(' / '));
  } finally {
    Math.random = realRandom;
  }
}

console.log('progression smoke passed');
