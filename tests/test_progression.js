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
  // 自动玩家只经营主力五只：先卸下全部星神，再按无星神战力挑出五人。
  for (const id of Object.keys(g.pets)) {
    for (let slot = 0; slot < 3; slot++) AQ.unequipStarGod(g, id, slot);
  }
  const owned = Object.keys(g.pets).sort((a, b) => AQ.petPower(b, g.pets[b]) - AQ.petPower(a, g.pets[a]));
  for (const id of owned.slice(0, 5)) {
    const pet = g.pets[id];
    for (let slot = 0; slot < 3; slot++) {
      if (pet.level < AQ.STAR_GOD_SLOT_LEVELS[slot]) continue;
      const current = pet.starGods[slot];
      let currentScore = -1;
      if (current && AQ.STAR_GOD_BY_ID[current.id]) {
        currentScore = AQ.starGodValueAt(AQ.STAR_GOD_BY_ID[current.id], current.level);
      }
      let best = null;
      for (const copy of g.starGods) {
        const equippedAt = AQ.starGodEquippedInfo(g, copy.uid);
        if (equippedAt && !(equippedAt.petId === id && equippedAt.slot === slot)) continue;
        const god = AQ.STAR_GOD_BY_ID[copy.id];
        if (!god) continue;
        if (pet.starGods.some((x, i) => i !== slot && x && x.id === god.id)) continue;
        const score = AQ.starGodValueAt(god, copy.level);
        if (score > currentScore && (!best || score > best.score)) best = { copy, score };
      }
      if (best) AQ.equipStarGod(g, id, slot, best.copy.uid);
    }
  }
}

function useFruits(g) {
  const kinds = ['small', 'big', 'max'];
  for (const kind of kinds) {
    let guard = 0;
    while ((g.expFruits[kind] || 0) > 0 && guard++ < 2000) {
      const candidates = Object.keys(g.pets)
        .map(id => ({ id, pet: g.pets[id] }))
        .sort((a, b) => AQ.petPower(b.id, b.pet) - AQ.petPower(a.id, a.pet));
      const target = candidates.find(x => {
        const def = AQ.PETS[x.id];
        if (kind === 'max') return !((x.pet.evolved || def.noEvolution) && x.pet.level >= AQ.MAX_LEVEL_EVOLVED);
        return x.pet.level < AQ.maxLevelFor(x.pet);
      });
      if (!target) break;
      if (!AQ.useExpFruit(g, target.id, kind).ok) break;
    }
  }
}

function improve(g) {
  for (const id of Object.keys(g.pets)) {
    if (!g.pets[id].evolved && g.pets[id].level >= AQ.EVOLVE_LEVEL) AQ.evolvePet(g, id);
  }
  useFruits(g);
  const owned = Object.keys(g.pets).sort((a, b) => AQ.petPower(b, g.pets[b]) - AQ.petPower(a, g.pets[a]));
  // 学习力：先把药水给最强的一只，再把推荐方案加满当前上限。
  for (const id of owned) {
    let guard = 0;
    while (g.learningPotion > 0 && (g.pets[id].learningCap || 0) < AQ.MAX_LEARNING_TOTAL && guard++ < 50) {
      AQ.useLearningPotion(g, id);
    }
    AQ.applyLearningPlan(g, id);
  }
  for (const id of owned.slice(0, 5)) {
    if (g.peerlessPotion > 0) AQ.applyTalentPotion(g, id, 'peerless');
    if (g.kingPotion > 0) AQ.applyTalentPotion(g, id, 'king');
  }

  // 星神馆：留 800 金币就开始随机猎取，然后自动把可用星神装到有空槽的精灵身上。
  let guard = 0;
  const desiredStarCopies = Math.max(72, Object.keys(g.pets).length * 4);
  while (g.coins >= 800 && g.starGods.length < desiredStarCopies && guard++ < 120) {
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
  // 剩下的金币用来改造主力天赋，目标约 85 分（最后几章接近 80% 养成）。
  for (const id of owned.slice(0, 5)) {
    guard = 0;
    while (guard++ < 120 && AQ.talentScore(g.pets[id]) < 85) {
      const cost = AQ.talentRerollCost(g.pets[id]);
      if (g.coins < cost + 200) break;
      if (!AQ.rollTalent(g, id).ok) break;
    }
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
  let chapterOneRetries = 0;
  const chapterOneRetriesByStage = {};
  for (let stageId = 1; stageId <= 36; stageId++) {
    let cleared = false;
    for (let attempt = 0; attempt < 60 && !cleared; attempt++) {
      improve(g);
      AQ.autoFillLineup(g);
      const tries = tryBattle(g, stageId, attempt + 1);
      if (tries > 0) {
        fights += tries; // 这一轮里实际模拟到第几个种子才获胜
        AQ.grantVictory(g, stageId, () => 0.99); // 数值回归不依赖稀有掉落
        cleared = true;
        if (stageId === 12) {
          const maxed = AQ.lineupMembers(g).filter(m => m.level >= AQ.MAX_LEVEL_EVOLVED).length;
          assert.ok(maxed >= 3, starter + ' 前三章结束时主力应已接近或达到 Lv.100，当前仅 ' + maxed + ' 只满级');
        }
      } else {
        // 模拟“打不过就回头刷上一关”的情况，用上一关奖励继续补等级和金币。
        fights += 30; // tryBattle 在 30 个种子里都没赢
        retries++;
        if (stageId <= 4) {
          chapterOneRetries++;
          chapterOneRetriesByStage[stageId] = (chapterOneRetriesByStage[stageId] || 0) + 1;
        }
        AQ.grantVictory(g, Math.max(1, stageId - 1), () => 0.99);
      }
    }
    assert.ok(cleared, starter + ' 卡在第 ' + stageId + ' 关');
  }
  assert.deepEqual(g.cleared.slice().sort((a, b) => a - b), Array.from({ length: 36 }, (_, i) => i + 1));
  assert.equal(chapterOneRetries, 0, starter + ' 第一章应能一遍通过');
  console.log(starter + ': 36 关全部通过，回刷 ' + retries + ' 轮（第一章 ' + chapterOneRetries + ' 轮 ' + JSON.stringify(chapterOneRetriesByStage) + '），总计 ' + fights + ' 场自动模拟；最终队伍 ' +
    AQ.lineupMembers(g).map(m => AQ.petDisplayName(m.petId, m.evolved) + ' Lv.' + m.level).join(' / '));
  } finally {
    Math.random = realRandom;
  }
}

console.log('progression smoke passed');
