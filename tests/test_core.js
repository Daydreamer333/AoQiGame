/*
 * 《微光驯灵录》规则内核回归测试（经典精灵复刻版）。
 * 运行：node tests/test_core.js
 * 只依赖 Node 原生模块；同时校验 js/classic_data.js 与 assets/pets/ 立绘是否齐全。
 */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const AQ = require('../js/core.js');
const root = path.resolve(__dirname, '..');
const raw = JSON.parse(fs.readFileSync(path.join(root, 'log/roster_raw.json'), 'utf8'));
const rawById = {};
raw.lines.forEach(l => { rawById[l.id] = l; });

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

function zeros() {
  const o = {};
  AQ.LEARN_KEYS.forEach(k => { o[k] = 0; });
  return o;
}
function member(petId, slot, level, extra) {
  const lv = level || 1;
  return Object.assign({
    petId, slot, level: lv, evolved: false,
    talents: AQ.newPetState(petId, lv).talents,
    learning: zeros(), skillLevel: 1
  }, extra || {});
}
function setup(player, enemy) {
  return { player: { formation: 'block', members: player }, enemy: { formation: 'block', members: enemy } };
}
function run(player, enemy, seed, options) {
  return AQ.simulateBattle(setup(player, enemy), seed == null ? 1 : seed, options || { noRandom: true });
}
function findSeed(player, enemy, predicate, options, max) {
  for (let seed = 1; seed <= (max || 300); seed++) {
    const sim = AQ.simulateBattle(setup(player, enemy), seed, options || {});
    if (predicate(sim)) return { seed, sim };
  }
  throw new Error('在 ' + (max || 300) + ' 个种子里没有找到满足条件的战斗');
}
function effectsOf(sim, type) {
  return sim.steps.flatMap((s, i) => s.effects.filter(e => e.t === type).map(e => ({ step: i, kind: s.kind, actorId: s.actorId, ...e })));
}

console.log('\n[经典名册与图鉴数据]');

test('80 条经典精灵线、154 个形态、3 只初始伙伴', () => {
  assert.equal(AQ.PET_ORDER.length, 80);
  assert.equal(new Set(AQ.PET_ORDER).size, 80);
  assert.deepEqual(AQ.STARTERS, ['kula', 'baobao', 'lanlan']);
  let forms = 0;
  for (const id of AQ.PET_ORDER) {
    const p = AQ.PETS[id];
    assert.ok(p, id);
    assert.ok(p.forms && p.forms.length >= 1 && p.forms.length <= 2, id);
    forms += p.forms.length;
    assert.equal(p.name, p.forms[0].name, id);
    if (p.noEvolution) {
      assert.equal(p.forms.length, 1, id);
      assert.equal(p.evolvedName, p.name, id);
    } else {
      assert.equal(p.forms.length, 2, id);
      assert.equal(p.forms[1].name, p.evolvedName, id);
      assert.notEqual(p.name, p.evolvedName, id);
    }
    assert.ok(p.base && p.growth && p.learningPlan, id);
    assert.equal(Object.values(p.learningPlan).reduce((a, b) => a + b, 0), 510, id);
    assert.ok(p.art && fs.existsSync(path.join(root, p.art)), '立绘缺失 ' + p.art);
    if (p.forms.length > 1) assert.ok(p.artEvolved && fs.existsSync(path.join(root, p.artEvolved)), '进化立绘缺失 ' + p.artEvolved);
  }
  assert.equal(forms, 154);
  assert.equal(AQ.PET_ORDER.filter(id => AQ.PETS[id].noEvolution).length, 6);
  assert.equal(AQ.PET_ORDER.filter(id => AQ.PETS[id].forms.length === 2).length, 74);
  assert.equal(new Set(AQ.PET_ORDER.map(id => AQ.PETS[id].name)).size, 80);
  assert.equal(new Set(AQ.PET_ORDER.map(id => AQ.PETS[id].evolvedName)).size, 80);
  // 经典分组：初始三主宠 / 梦之队 6 / 五王 5 / 神兽 5
  const groupCount = {};
  AQ.PET_ORDER.forEach(id => { const g = AQ.PETS[id].group; groupCount[g] = (groupCount[g] || 0) + 1; });
  assert.equal(groupCount['初始三主宠'], 3);
  assert.equal(groupCount['梦之队'], 6);
  assert.equal(groupCount['五王'], 5);
  assert.equal(groupCount['神兽'], 5);
  assert.ok(groupCount['经典'] >= 50);
});

test('形态名与技能名逐条对照 100bt 原始图鉴', () => {
  for (const id of AQ.PET_ORDER) {
    const p = AQ.PETS[id];
    const r = rawById[id];
    assert.ok(r, '原始数据缺失 ' + id);
    assert.equal(p.chain.length, r.chain.length, id);
    assert.equal(p.name, r.base.name, id);
    assert.equal(p.forms[0].normalName, r.base.normalName, id + ' 普攻名');
    assert.equal(p.forms[0].superName, r.base.superName, id + ' 超杀名');
    if (p.forms.length > 1) {
      assert.equal(p.evolvedName, r.evolved.name, id);
      assert.equal(p.forms[1].normalName, r.evolved.normalName, id + ' 进化普攻名');
      assert.equal(p.forms[1].superName, r.evolved.superName, id + ' 进化超杀名');
    }
    // chain 保留全部中间形态（3 形态线不会丢掉中间形态名与技能名）
    for (let i = 0; i < r.chain.length; i++) {
      assert.equal(p.chain[i].name, r.chain[i].name, id + ' chain ' + i);
      assert.equal(p.chain[i].normalName, r.chain[i].normalName, id + ' chain 普攻 ' + i);
      assert.equal(p.chain[i].superName, r.chain[i].superName, id + ' chain 超杀 ' + i);
    }
    // 原版特效原文仅作为资料保留在数据源中，界面不再展示
    assert.ok(p.originEffects && p.originEffects.base, id);
    assert.equal(typeof p.originEffects.base.normalEffect, 'string', id);
  }
  assert.equal(AQ.PETS.kula.chain.map(c => c.name).join('→'), '小酷→酷拉→酷拉兽');
  assert.equal(AQ.PETS.kula.forms[0].normalName, '草击');
  assert.equal(AQ.PETS.kula.forms[1].normalName, '青牙');
  assert.equal(AQ.PETS.kula.forms[1].superName, '野性冲击');
  assert.equal(AQ.PETS.rexue.forms[1].name, '奥义热血梦梦');
  assert.equal(AQ.PETS.rexue.forms[1].normalName, '火影流星');
});

test('技能丰富度：普攻/超杀/描述不再大面积重复', () => {
  const normalNames = new Set(), superNames = new Set(), normalDescs = new Set(), superDescs = new Set(), lineSupers = new Set(), lineNormals = new Set();
  for (const id of AQ.PET_ORDER) {
    const p = AQ.PETS[id];
    for (const f of p.forms) {
      normalNames.add(f.normalName);
      superNames.add(f.superName);
      normalDescs.add(f.normalDesc);
      superDescs.add(f.superDesc);
      const descText = f.normalDesc + ' ' + f.superDesc + ' ' + f.passiveDesc;
      assert.ok(!/\b(?:hp|patk|matk|pdef|mdef|satk|sdef|spd|critChance|dodgeChance|blockChance|hitChance|critResist|damage|damageReduce|lifesteal|thorns|healTaken|physicalImmune)\b/.test(descText),
        id + ' ' + f.name + ' 技能描述仍含内部属性键');
    }
    lineSupers.add(JSON.stringify(p.forms[0].superOp) + '|' + JSON.stringify(p.forms[p.forms.length - 1].superOp));
    lineNormals.add(JSON.stringify(p.forms[0].normalOp) + '|' + JSON.stringify(p.forms[p.forms.length - 1].normalOp));
  }
  assert.ok(normalNames.size >= 150, '普攻名唯一数 ' + normalNames.size);
  assert.ok(superNames.size >= 150, '超杀名唯一数 ' + superNames.size);
  assert.ok(normalDescs.size >= 110, '普攻描述唯一数 ' + normalDescs.size);
  assert.ok(superDescs.size >= 145, '超杀描述唯一数 ' + superDescs.size);
  assert.ok(lineSupers.size >= 79, '每条线的超杀动作组合应各不相同，当前 ' + lineSupers.size);
  assert.ok(lineNormals.size >= 60, '每条线的普攻动作组合应高度分化，当前 ' + lineNormals.size);
  // 原作图鉴本身存在的少量同名技能（如火拳、飞针、震地功）保留原文，但不超过 3 条线共用。
  for (const name of normalNames) {
    const n = AQ.PET_ORDER.flatMap(id => AQ.PETS[id].forms).filter(f => f.normalName === name).length;
    assert.ok(n <= 3, '普攻名重复过多：' + name + ' ×' + n);
  }
  // 每只精灵都有一套独立的技能动作，不再是 9 类模板轮换
  const passiveKeys = new Set();
  for (const id of AQ.PET_ORDER) {
    for (const f of AQ.PETS[id].forms) {
      assert.ok(f.normalName && f.superName && f.passiveName, id);
      assert.ok(f.normalDesc && f.superDesc && f.passiveDesc, id);
      assert.ok(f.normalOp.actions.length >= 1 && f.superOp.actions.length >= 1, id);
      passiveKeys.add(JSON.stringify(f.passiveOp));
    }
  }
  assert.ok(passiveKeys.size >= 75, '被动组合唯一数 ' + passiveKeys.size);
});

test('五属性分布与经典原系别映射', () => {
  const count = {};
  for (const id of AQ.PET_ORDER) {
    const p = AQ.PETS[id];
    assert.ok(['fire', 'water', 'grass', 'light', 'dark'].includes(p.element), id);
    assert.ok(p.originElement, id);
    count[p.element] = (count[p.element] || 0) + 1;
  }
  for (const el of ['fire', 'water', 'grass', 'light', 'dark']) assert.ok(count[el] >= 10, el + '=' + count[el]);
  assert.equal(AQ.PETS.kula.originElement, '草');
  assert.equal(AQ.PETS.kula.element, 'grass');
  assert.equal(AQ.PETS.zhuque.originElement, '火');
  assert.equal(AQ.PETS.qinglong.originElement, '龙');
  assert.equal(AQ.PETS.xingge.originElement, '电');
  assert.equal(AQ.PETS.miqilin.originElement, '美食');
  assert.equal(AQ.PETS.qilin.noEvolution, true);
});

test('七种阵型都是五个可用格，且格子合法', () => {
  assert.equal(AQ.FORMATION_ORDER.length, 7);
  for (const key of AQ.FORMATION_ORDER) {
    const f = AQ.FORMATIONS[key];
    assert.equal(f.slots.length, 5);
    assert.equal(new Set(f.slots).size, 5);
    assert.ok(f.slots.every(s => s >= 1 && s <= 9));
  }
});

test('阵型可用格与 2013 年阵型资料一致', () => {
  assert.deepEqual(AQ.FORMATIONS.block.slots, [2, 4, 5, 6, 8]);
  assert.deepEqual(AQ.FORMATIONS.pdef.slots, [1, 3, 4, 6, 8]);
  assert.deepEqual(AQ.FORMATIONS.mage.slots, [1, 4, 5, 6, 9]);
  assert.deepEqual(AQ.FORMATIONS.phys.slots, [1, 4, 5, 8, 9]);
  assert.deepEqual(AQ.FORMATIONS.super.slots, [1, 2, 3, 5, 8]);
  assert.deepEqual(AQ.FORMATIONS.crit.slots, [2, 3, 4, 6, 7]);
  assert.deepEqual(AQ.FORMATIONS.dodge.slots, [2, 4, 6, 7, 9]);
});

test('36 个关卡、7 个章节的敌方阵型、位置与精灵全部合法', () => {
  assert.equal(AQ.STAGES.length, 36);
  assert.equal(new Set(AQ.STAGES.map(s => s.chapter)).size, 7);
  for (const stage of AQ.STAGES) {
    assert.doesNotThrow(() => AQ.validateTeamSetup({
      formation: stage.formation,
      members: stage.enemies.map(e => ({
        petId: e.petId, slot: e.slot, level: e.level, star: e.star || 1,
        talent: e.talent || 0, evolved: e.evolved == null ? e.level > AQ.MAX_LEVEL_BASE : !!e.evolved,
        learning: e.learning || zeros(), skillLevel: e.skillLevel || 1, scale: e.scale == null ? 1 : e.scale
      }))
    }), 'stage ' + stage.id);
    for (const e of stage.enemies) assert.ok(AQ.PETS[e.petId], 'stage ' + stage.id + ' 未知精灵 ' + e.petId);
  }
  for (const id of [1, 2, 3, 4]) {
    const stage = AQ.STAGE_BY_ID[id];
    assert.ok(stage.enemies.every(e => e.level <= 30), '第一章敌人等级应控制在 Lv.30 内: ' + id);
    assert.ok(stage.enemies.length <= 3, '第一章敌方数量应与我方上阵数量匹配: ' + id);
  }
});

test('全部 80 条精灵线都可通过初始、首通或商店获得', () => {
  const starter = new Set(AQ.STARTERS);
  const unlockIds = Object.values(AQ.STAGE_PET_UNLOCKS).map(u => u.petId);
  assert.equal(Object.keys(AQ.STAGE_PET_UNLOCKS).length, 30);
  assert.equal(unlockIds.length, 30);
  assert.equal(new Set(unlockIds).size, 30);
  assert.equal(AQ.EXTRA_STAGE_UNLOCK_ORDER.length, 24);
  for (const id of AQ.EXTRA_STAGE_UNLOCK_ORDER) assert.ok(unlockIds.includes(id), id);
  assert.equal(AQ.EXTRA_SHOP_IDS.length, 47);
  const all = new Set([...starter, ...unlockIds, ...AQ.EXTRA_SHOP_IDS]);
  assert.equal(all.size, 80);
  for (const id of AQ.PET_ORDER) assert.ok(all.has(id), '无法获得 ' + id);
  for (const id of AQ.STARTERS) assert.ok(!AQ.EXTRA_SHOP_IDS.includes(id));
});

console.log('\n[初始与战斗规则]');

test('初始精灵三选一，送 100 金币和 2 瓶学习力药水', () => {
  for (const starter of AQ.STARTERS) {
    const g = AQ.createGame(starter);
    assert.equal(g.starterId, starter);
    assert.ok(g.pets[starter]);
    assert.equal(g.pets[starter].level, 1);
    assert.equal(AQ.lineupMembers(g).length, 1);
    assert.equal(g.coins, 100);
    assert.equal(g.learningPotion, 2);
    assert.equal(g.peerlessPotion, 0);
    assert.equal(g.kingPotion, 0);
    assert.deepEqual(g.starGods, []);
  }
  assert.throws(() => AQ.createGame('qilin'));
});

test('同速时我方先手：p0 → e0', () => {
  const sim = run([member('sagu', 5, 1)], [member('sagu', 5, 1)], 1);
  assert.equal(sim.firstSide, 'player');
  assert.equal(sim.speedTotals.player, sim.speedTotals.enemy);
  assert.deepEqual(sim.steps.slice(0, 2).map(s => s.actorId), ['p0', 'e0']);
});

test('总速度高的一方先手；先手后双方按队列交替，阵亡者跳过', () => {
  // 我方数组故意不按位置排列：p1 在 2 号位(先)，p0 在 4 号位(后)。
  const sim = AQ.simulateBattle({
    player: { formation: 'block', members: [member('jifeng', 4, 1), member('taige', 2, 1)] },
    enemy: { formation: 'block', members: [member('sagu', 5, 20)] }
  }, 7, { noRandom: true });
  assert.equal(sim.firstSide, 'player');
  assert.deepEqual(sim.steps.slice(0, 3).map(s => s.actorId), ['p1', 'e0', 'p0']);
});

test('回合制：双方所有存活精灵各行动一次后，才开始下一回合', () => {
  const sim = run(
    [member('jifeng', 2, 1), member('jifeng', 4, 1), member('jifeng', 5, 1)],
    [member('sagu', 2, 20)],
    5
  );
  // 第一回合：我方 p0 → 敌方 e0 → 我方 p1 → 我方 p2；敌方只剩一只也只行动一次。
  assert.deepEqual(sim.steps.slice(0, 4).map(s => s.actorId), ['p0', 'e0', 'p1', 'p2']);
  assert.equal(sim.steps.slice(0, 4).filter(s => s.actorId === 'e0').length, 1);
  // 第二回合仍从先手方的 1 号攻击位开始，敌方同样只行动一次。
  assert.equal(sim.steps[4].actorId, 'p0');
  assert.equal(sim.steps[5].actorId, 'e0');
});

test('同路普攻打最靠前的敌人；同路没人时按“中打上”转路', () => {
  const sim = run(
    [member('baobao', 2, 20)],
    [member('dangdang', 5, 1, { scale: 0.2 }), member('sagu', 2, 1, { scale: 0.2 })],
    11
  );
  assert.equal(sim.firstSide, 'player');
  assert.equal(sim.steps[0].kind, 'normal');
  assert.equal(sim.steps[0].effects.find(e => e.t === 'damage').targetId, 'e1');
  const sim2 = run(
    [member('baobao', 2, 20)],
    [member('sagu', 4, 1, { scale: 0.2 }), member('dangdang', 6, 1, { scale: 0.2 })],
    13
  );
  assert.equal(sim2.steps[0].effects.find(e => e.t === 'damage').targetId, 'e0');
});

test('初始气势 50；出手 +25，受击 +25，100 时自动超杀并归零', () => {
  const sim = run([member('sagu', 5, 8)], [member('sagu', 5, 8)], 3);
  assert.equal(sim.firstSide, 'player');
  const p0Steps = sim.steps.filter(s => s.actorId === 'p0');
  assert.ok(p0Steps.length >= 3);
  assert.equal(p0Steps[0].kind, 'normal');
  assert.equal(p0Steps[0].updates.p0.rage, 75);
  assert.equal(p0Steps[0].updates.e0.rage, 75);
  assert.equal(p0Steps[1].kind, 'super');
  assert.equal(p0Steps[1].updates.p0.rage, 0);
});

test('赤年兽“年兽”开场气势 +20；第一次出手后升到 95，受击后满气势', () => {
  const sim = run([member('chinian', 5, 20)], [member('sagu', 5, 20)], 5);
  assert.equal(sim.initialUnits[0].rage, 70);
  const first = sim.steps.find(s => s.actorId === 'p0');
  assert.equal(first.kind, 'normal');
  assert.equal(first.updates.p0.rage, 95);
  const second = sim.steps.filter(s => s.actorId === 'p0')[1];
  assert.equal(second.kind, 'super');
});

test('哆啦梦梦“钢铁意志”开场获得最大生命 15% 的护盾', () => {
  const sim = run([member('duola', 5, 5)], [member('sagu', 5, 5)], 1);
  const u = sim.initialUnits[0];
  assert.equal(u.shield, Math.round(u.maxHp * 0.15));
});

test('阵型开局加成：暴击阵 +10% 暴击率、格挡阵 +10% 格挡率、闪避阵 +10% 闪避率', () => {
  const base = [member('sagu', 5, 1)];
  const crit = AQ.simulateBattle({ player: { formation: 'crit', members: [member('kula', 2, 1)] }, enemy: { formation: 'block', members: base } }, 1, { noRandom: true });
  assert.equal(crit.initialUnits[0].critChance, 0.15);
  const block = AQ.simulateBattle({ player: { formation: 'block', members: [member('kula', 2, 1)] }, enemy: { formation: 'block', members: base } }, 1, { noRandom: true });
  assert.equal(block.initialUnits[0].blockChance, 0.10);
  const dodge = AQ.simulateBattle({ player: { formation: 'dodge', members: [member('kula', 2, 1)] }, enemy: { formation: 'block', members: base } }, 1, { noRandom: true });
  assert.equal(dodge.initialUnits[0].dodgeChance, 0.10);
});

test('无随机测试开关会关闭暴击、格挡、闪避判定与概率触发', () => {
  const sim = AQ.simulateBattle({
    player: { formation: 'crit', members: [member('taige', 2, 10)] },
    enemy: { formation: 'dodge', members: [member('sagu', 4, 10)] }
  }, 99, { noRandom: true });
  for (const step of sim.steps) {
    for (const ef of step.effects) {
      if (ef.t === 'damage') {
        assert.equal(ef.crit, false);
        assert.equal(ef.blocked, false);
        assert.equal(ef.dodged, false);
      }
    }
  }
  const noProc = run([member('xiaoyou', 5, 30, { evolved: true })], [member('sagu', 5, 30, { evolved: true })], 1);
  assert.ok(!noProc.steps.some(s => s.effects.some(e => e.t === 'stun')), 'noRandom 下 60% 眩晕不应触发');
});

test('战斗以一方全灭结束，步数有上限，且同种子可复现', () => {
  for (const starter of AQ.STARTERS) {
    const g = AQ.createGame(starter);
    for (const seed of [1, 7, 42, 2024]) {
      const sim = AQ.simulateBattle(AQ.stageBattleSetup(g, AQ.STAGE_BY_ID[1]), seed);
      assert.ok(['player', 'enemy', 'draw'].includes(sim.winner));
      assert.ok(sim.steps.length > 0 && sim.steps.length <= 600);
      const sim2 = AQ.simulateBattle(AQ.stageBattleSetup(g, AQ.STAGE_BY_ID[1]), seed);
      assert.deepEqual(sim2.steps.map(s => [s.actorId, s.kind, s.skillName, s.effects]), sim.steps.map(s => [s.actorId, s.kind, s.skillName, s.effects]));
    }
  }
});

test('属性克制 ×1.5、抵抗 ×0.75，并写入伤害效果供界面显示', () => {
  assert.equal(AQ.elementMultiplier('fire', 'grass'), 1.5);
  assert.equal(AQ.elementMultiplier('grass', 'fire'), 0.75);
  assert.equal(AQ.elementMultiplier('light', 'dark'), 1.5);
  assert.equal(AQ.elementMultiplier('dark', 'light'), 1.5);
  assert.equal(AQ.elementMultiplier('fire', 'water'), 0.75);
  const advSim = run([member('baobao', 5, 1)], [member('sagu', 5, 1)], 3);
  const advHit = advSim.steps.flatMap(s => s.effects).find(e => e.t === 'damage' && e.sourceId === 'p0');
  assert.ok(advHit);
  assert.equal(advHit.element, 'advantage');
  const resSim = run([member('kula', 5, 1)], [member('baobao', 5, 1)], 3);
  const resHit = resSim.steps.flatMap(s => s.effects).find(e => e.t === 'damage' && e.sourceId === 'p0');
  assert.ok(resHit);
  assert.equal(resHit.element, 'resist');
});

test('普攻与超杀伤害公式：攻击项 × 倍率 − 防御 × 0.45，超杀按超攻/超防', () => {
  // 虎王查德(光) 普攻 105% 物攻、开场“群殴”物攻 +15%；米淇淋(火) 与光无克制关系、无减伤。
  const sim = run([member('huwang', 5, 30, { evolved: true })], [member('miqilin', 5, 40, { evolved: true })], 1);
  const units = {};
  sim.initialUnits.forEach(u => { units[u.id] = u; });
  const normal = sim.steps.find(s => s.actorId === 'p0' && s.kind === 'normal').effects.find(e => e.t === 'damage' && e.sourceId === 'p0');
  const expectedNormal = Math.max(1, Math.round(units.p0.patk * 1.15 * 1.05 - units.e0.pdef * 0.45));
  assert.ok(Math.abs(normal.amount - expectedNormal) <= 1, '普攻伤害 ' + normal.amount + ' vs ' + expectedNormal);
  // 找一次超杀（开场给霸气，确保第二回合能放超杀）
  const sim2 = run([member('huwang', 5, 30, { evolved: true, starGods: [{ id: 'aura', level: 8 }] })], [member('miqilin', 5, 40, { evolved: true })], 1);
  const units2 = {};
  sim2.initialUnits.forEach(u => { units2[u.id] = u; });
  const superStep = sim2.steps.find(s => s.actorId === 'p0' && s.kind === 'super');
  assert.ok(superStep, '应当放出超杀');
  const sd = superStep.effects.find(e => e.t === 'damage' && e.sourceId === 'p0');
  const expectedSuper = Math.max(1, Math.round(units2.p0.satk * 2.6 - units2.e0.sdef * 0.45));
  assert.ok(Math.abs(sd.amount - expectedSuper) <= 1, '超杀伤害 ' + sd.amount + ' vs ' + expectedSuper);
  assert.equal(sd.kind, 'super');
});

console.log('\n[经典技能机制]');

test('多段普攻：蓝波蒂“水炮一击/水炮百击”分别打 2 / 3 段', () => {
  const base = run([member('lanbodi', 5, 20)], [member('sagu', 5, 40, { evolved: true })], 1);
  const baseHit = base.steps.find(s => s.actorId === 'p0' && s.kind === 'normal');
  assert.equal(baseHit.effects.filter(e => e.t === 'damage' && e.sourceId === 'p0' && !e.dodged).length, 2);
  const evo = run([member('lanbodi', 5, 20, { evolved: true })], [member('sagu', 5, 40, { evolved: true })], 1);
  const evoHit = evo.steps.find(s => s.actorId === 'p0' && s.kind === 'normal');
  assert.equal(evoHit.effects.filter(e => e.t === 'damage' && e.sourceId === 'p0' && !e.dodged).length, 3);
});

test('中毒：酷拉兽“野性冲击”附加 3 回合中毒，目标回合开始时结算真实伤害', () => {
  const sim = run([member('kula', 5, 30, { evolved: true })], [member('sagu', 5, 40, { evolved: true })], 1);
  const dot = effectsOf(sim, 'dot').find(e => e.targetId === 'e0');
  assert.ok(dot, '应附加中毒');
  assert.equal(dot.kind, 'poison');
  assert.equal(dot.turns, 3);
  const ticks = sim.steps.filter(s => s.kind === 'tick' && s.actorId === 'e0' && s.effects.some(e => e.t === 'damage' && e.kind === 'dot'));
  assert.ok(ticks.length >= 1, '目标回合开始应结算持续伤害');
  assert.ok(ticks[0].effects.find(e => e.t === 'damage' && e.kind === 'dot').amount >= 1);
  assert.ok(ticks[0].effects.some(e => e.t === 'damage' && e.targetId === 'e0' && e.kind === 'dot' && e.element === 'neutral'));
});

test('烧伤：爆爆龙“火龙之怒”附加烧伤，并在后续回合持续掉血', () => {
  const sim = run([member('baobao', 5, 30, { evolved: true })], [member('sagu', 5, 40, { evolved: true })], 1);
  const dot = effectsOf(sim, 'dot').find(e => e.targetId === 'e0');
  assert.ok(dot, '应附加烧伤');
  assert.equal(dot.kind, 'burn');
});

test('眩晕：小幽灵“禁锢咒语”使目标跳过下一次行动', () => {
  const found = findSeed([member('xiaoyou', 5, 30, { evolved: true })], [member('sagu', 5, 40, { evolved: true })], sim =>
    sim.steps.some(s => s.effects.some(e => e.t === 'stun' && e.targetId === 'e0')) && sim.steps.some(s => s.kind === 'stunned' && s.actorId === 'e0'));
  assert.ok(found.sim.steps.some(s => s.effects.some(e => e.t === 'stun')));
  const stunIdx = found.sim.steps.findIndex(s => s.kind === 'stunned' && s.actorId === 'e0');
  assert.ok(stunIdx > 0);
  const before = found.sim.steps[stunIdx - 1].updates.e0.rage;
  assert.equal(found.sim.steps[stunIdx].updates.e0.rage, before, '眩晕跳过行动不会获得出手气势');
});

test('超杀封印：法尔玛“禁忌神仗”让目标无法释放超杀', () => {
  const found = findSeed(
    [member('faerma', 5, 40, { evolved: true })],
    [member('sagu', 5, 40, { evolved: true, starGods: [{ id: 'aura', level: 8 }] })],
    sim => {
      const sealed = sim.steps.some(s => s.effects.some(e => e.t === 'seal' && e.targetId === 'e0'));
      if (!sealed) return false;
      const idx = sim.steps.findIndex(s => s.effects.some(e => e.t === 'seal' && e.targetId === 'e0'));
      return sim.steps.slice(idx + 1).some(s => s.actorId === 'e0' && s.kind === 'normal' && s.updates.e0.rage >= 100);
    }
  );
  assert.ok(found.sim.steps.some(s => s.effects.some(e => e.t === 'seal')));
  const idx = found.sim.steps.findIndex(s => s.effects.some(e => e.t === 'seal' && e.targetId === 'e0'));
  const normalWhileSealed = found.sim.steps.slice(idx + 1).find(s => s.actorId === 'e0' && s.kind === 'normal' && s.updates.e0.rage >= 100);
  assert.ok(normalWhileSealed, '被封印且气势满时只能普攻');
});

test('迷惑：幻心晴“凌影虚空”让目标下一次行动攻击队友', () => {
  const found = findSeed(
    [member('huanxin', 5, 40, { evolved: true })],
    [member('sagu', 2, 20, { evolved: true }), member('taige', 5, 20, { evolved: true })],
    sim => {
      if (!sim.steps.some(s => s.effects.some(e => e.t === 'confuse'))) return false;
      const idx = sim.steps.findIndex(s => s.effects.some(e => e.t === 'confuse'));
      return sim.steps.slice(idx + 1).some(s => s.actorId.startsWith('e') && s.kind === 'normal' && s.effects.some(e => e.t === 'damage' && e.targetId.startsWith('e')));
    }
  );
  assert.ok(found.sim.steps.some(s => s.effects.some(e => e.t === 'confuse')));
  const idx = found.sim.steps.findIndex(s => s.effects.some(e => e.t === 'confuse'));
  const friendlyFire = found.sim.steps.slice(idx + 1).find(s => s.actorId.startsWith('e') && s.kind === 'normal' && s.effects.some(e => e.t === 'damage' && e.targetId.startsWith('e')));
  assert.ok(friendlyFire, '被迷惑的敌人应攻击自己人');
});

test('增益：灵风“聚灵术”普攻后物攻 +20%，下一次普攻伤害提高', () => {
  const sim = run([member('lingfeng', 5, 40, { evolved: true })], [member('sagu', 5, 40, { evolved: true })], 1);
  const p0Normals = sim.steps.filter(s => s.actorId === 'p0' && s.kind === 'normal');
  assert.ok(p0Normals.length >= 2);
  const first = p0Normals[0].effects.find(e => e.t === 'damage' && e.sourceId === 'p0' && !e.dodged);
  const second = p0Normals[1].effects.find(e => e.t === 'damage' && e.sourceId === 'p0' && !e.dodged);
  assert.ok(p0Normals[0].effects.some(e => e.t === 'buff' && e.targetId === 'p0' && e.stat === 'patk' && Math.abs(e.pct - 0.2) < 1e-9));
  assert.ok(second.amount > first.amount, '物攻增益应让后续普攻更高');
});

test('减益：暗影大帝普攻降低目标物防/魔防/超防', () => {
  const found = findSeed([member('anying', 5, 40, { evolved: true })], [member('sagu', 5, 40, { evolved: true })], sim =>
    sim.steps.some(s => s.actorId === 'p0' && s.kind === 'normal' && s.effects.some(e => e.t === 'debuff' && e.targetId === 'e0')));
  const first = found.sim.steps.find(s => s.actorId === 'p0' && s.kind === 'normal');
  const debuffs = first.effects.filter(e => e.t === 'debuff' && e.targetId === 'e0');
  assert.ok(debuffs.length >= 1);
  assert.ok(debuffs.some(e => e.stat === 'pdef' || e.stat === 'mdef' || e.stat === 'sdef'));
  assert.ok(debuffs.every(e => e.pct < 0), '减益应为负值');
});

test('治疗：奥义爱心梦梦超杀只治疗奥义·梦之队并给予减伤', () => {
  const found = findSeed(
    [member('aixin', 2, 40, { evolved: true }), member('rexue', 4, 40, { evolved: true }), member('sagu', 5, 40, { evolved: true })],
    [member('huwang', 5, 40, { evolved: true }), member('baobao', 2, 40, { evolved: true })],
    sim => sim.steps.some(s => s.actorId === 'p0' && s.kind === 'super' && s.effects.some(e => e.t === 'heal'))
  );
  const superStep = found.sim.steps.find(s => s.actorId === 'p0' && s.kind === 'super');
  const tags = {};
  found.sim.initialUnits.forEach(u => { tags[u.id] = u.tags || []; });
  const heals = superStep.effects.filter(e => e.t === 'heal');
  assert.ok(heals.length > 0 && heals.some(e => e.amount > 0));
  assert.ok(heals.every(e => tags[e.targetId].includes('aoyiDream')), '只治疗奥义·梦之队');
  const reductions = superStep.effects.filter(e => e.t === 'buff' && e.stat === 'damageReduce' && e.pct === 0.15);
  assert.ok(reductions.length > 0);
  assert.ok(reductions.every(e => tags[e.targetId].includes('aoyiDream')));
});

test('护盾：当当“金钟罩”为全体友方和自身提供护盾', () => {
  const found = findSeed(
    [member('dangdang', 5, 40, { evolved: true, starGods: [{ id: 'aura', level: 8 }] }), member('sagu', 2, 30, { evolved: true })],
    [member('huwang', 5, 30, { evolved: true })],
    sim => sim.steps.some(s => s.actorId === 'p0' && s.kind === 'super' && s.effects.some(e => e.t === 'shield'))
  );
  const superStep = found.sim.steps.find(s => s.actorId === 'p0' && s.kind === 'super');
  assert.ok(superStep.effects.some(e => e.t === 'shield' && e.targetId === 'p0'));
  assert.ok(superStep.effects.some(e => e.t === 'shield' && e.targetId === 'p1'));
  assert.ok(superStep.updates.p0.shield > 0);
});

test('复活：热血梦梦“浴火重生”首次阵亡时以 50% 生命复活', () => {
  const sim = run([member('rexue', 5, 20)], [member('huwang', 5, 40, { evolved: true })], 1);
  const revives = effectsOf(sim, 'revive');
  assert.ok(revives.length >= 1, '应触发复活');
  assert.equal(revives[0].targetId, 'p0');
  assert.ok(revives[0].hpAfter > 0);
  assert.equal(revives[0].hpPct, 0.5);
});

test('奥义热血梦梦：超杀进入不败战神，濒死时立刻恢复满血（每场一次）', () => {
  const sim = AQ.simulateBattle(setup(
    [member('rexue', 5, 20, { evolved: true, starGods: [{ id: 'aura', level: 8 }] })],
    [member('huwang', 5, 40, { evolved: true })]
  ), 1, {});
  const stateIdx = sim.steps.findIndex(s => s.actorId === 'p0' && s.effects.some(e => e.t === 'state' && e.state === 'undefeated'));
  const reviveIdx = sim.steps.findIndex(s => s.effects.some(e => e.t === 'revive' && e.targetId === 'p0'));
  assert.ok(stateIdx >= 0 && reviveIdx > stateIdx, '超杀后获得不败战神，之后濒死复活');
  const revive = sim.steps[reviveIdx].effects.find(e => e.t === 'revive' && e.targetId === 'p0');
  assert.equal(revive.hpPct, 1);
  assert.equal(revive.hpAfter, sim.initialUnits.find(u => u.id === 'p0').maxHp);
});

test('反伤：玄武“荆棘玄甲”被普攻时反弹真实伤害', () => {
  const sim = run([member('xuanwu', 5, 30)], [member('taige', 5, 30)], 1);
  const reflect = effectsOf(sim, 'damage').find(e => e.kind === 'reflect' && e.sourceId === 'p0' && e.targetId === 'e0');
  assert.ok(reflect, '玄武被普攻后应反伤');
  assert.ok(reflect.amount > 0);
  assert.equal(reflect.element, 'neutral');
});

test('麒麟：超杀后 2 回合吸收 30% 伤害并转化为物攻，同时攻击吸血', () => {
  const found = findSeed(
    [member('qilin', 5, 30, { starGods: [{ id: 'aura', level: 8 }] })],
    [member('huwang', 5, 40, { evolved: true })],
    sim => {
      const absorb = sim.steps.flatMap(s => s.effects).find(e => e.t === 'buff' && e.targetId === 'p0' && e.key === 'qilinAbsorb' && e.flat > 0);
      const state = sim.steps.flatMap(s => s.effects).find(e => e.t === 'state' && e.targetId === 'p0' && e.state === 'qilinAbsorb');
      return !!absorb && !!state;
    }
  );
  const absorb = effectsOf(found.sim, 'buff').find(e => e.targetId === 'p0' && e.key === 'qilinAbsorb' && e.flat > 0);
  assert.ok(absorb && absorb.flat > 0, '吸收的伤害应转化为物攻');
  assert.ok(found.sim.steps.some(s => s.actorId === 'p0' && s.kind === 'super' && s.effects.some(e => e.t === 'buff' && e.stat === 'lifesteal')));
});

test('单次受伤上限：星·不死星“不死小强”不会被单次伤害打掉超过 85% 生命', () => {
  const sim = run([member('busixing', 5, 20, { evolved: true })], [member('huwang', 5, 40, { evolved: true, scale: 3 })], 1);
  const maxHp = sim.initialUnits.find(u => u.id === 'p0').maxHp;
  const maxHit = Math.max(0, ...effectsOf(sim, 'damage').filter(e => e.targetId === 'p0').map(e => e.amount));
  assert.ok(maxHit > 0);
  assert.ok(maxHit <= Math.round(maxHp * 0.85), '单次伤害 ' + maxHit + ' 应不超过上限 ' + Math.round(maxHp * 0.85));
});

test('一击必杀：千鸟丸“飞羽瞬杀”有概率秒杀非 Boss，Boss 免疫', () => {
  const baseEnemy = member('sagu', 5, 40, { evolved: true, scale: 2 });
  const found = findSeed([member('qianniao', 5, 30, { evolved: true })], [baseEnemy], sim => sim.steps.some(s => s.effects.some(e => e.t === 'instakill')), {});
  assert.ok(found.sim.steps.some(s => s.effects.some(e => e.t === 'instakill')));
  const bossEnemy = Object.assign({}, baseEnemy, { isBoss: true, bossName: '测试首领' });
  const bossSim = AQ.simulateBattle(setup([member('qianniao', 5, 30, { evolved: true })], [bossEnemy]), found.seed, {});
  assert.ok(!bossSim.steps.some(s => s.effects.some(e => e.t === 'instakill')), 'Boss 不应被一击必杀');
});

test('横排超杀：星格“霹雳天冲”命中同一横排的全部敌人', () => {
  const sim = AQ.simulateBattle({
    player: { formation: 'block', members: [member('xingge', 5, 40, { evolved: true, starGods: [{ id: 'aura', level: 8 }] })] },
    enemy: {
      formation: 'super',
      members: [member('sagu', 1, 40, { evolved: true }), member('dangdang', 2, 40, { evolved: true }), member('taige', 3, 40, { evolved: true }), member('baihu', 5, 40, { evolved: true })]
    }
  }, 1, { noRandom: true });
  const superStep = sim.steps.find(s => s.actorId === 'p0' && s.kind === 'super');
  assert.ok(superStep, '星格应放出超杀');
  const hitIds = superStep.effects.filter(e => e.t === 'damage' && e.sourceId === 'p0').map(e => e.targetId).sort();
  assert.deepEqual(hitIds, ['e0', 'e1', 'e2']);
});

test('条件增伤：海蒂丝在己阵水系 ≥ 2 时伤害提高', () => {
  const enemy = [member('sagu', 5, 40, { evolved: true })];
  const waterTeam = run([member('haidisi', 5, 30), member('lanlan', 2, 30)], enemy, 1);
  const otherTeam = run([member('haidisi', 5, 30), member('taige', 2, 30)], enemy, 1);
  const w = waterTeam.steps.find(s => s.actorId === 'p0' && s.kind === 'normal').effects.find(e => e.t === 'damage' && e.sourceId === 'p0');
  const o = otherTeam.steps.find(s => s.actorId === 'p0' && s.kind === 'normal').effects.find(e => e.t === 'damage' && e.sourceId === 'p0');
  assert.ok(w.amount > o.amount, '水系队友应触发海蒂丝增伤 ' + w.amount + ' vs ' + o.amount);
});

test('孤军气势：南瓜魔在己方仅剩自己时发动技能前额外 +50 气势', () => {
  const sim = run([member('nangua', 5, 20)], [member('sagu', 5, 40, { evolved: true })], 1);
  const first = sim.steps.find(s => s.actorId === 'p0' && s.kind === 'normal');
  const rage = first.effects.find(e => e.t === 'rage' && e.targetId === 'p0' && e.amount === 50);
  assert.ok(rage, '应触发孤军 +50 气势');
});

test('进化改变形态与技能：酷拉兽与“藤之守护”', () => {
  assert.equal(AQ.formOf('kula', false).name, '小酷');
  assert.equal(AQ.formOf('kula', true).name, '酷拉兽');
  assert.equal(AQ.skillDef('kula', false).superName, '冲击');
  assert.equal(AQ.skillDef('kula', true).superName, '野性冲击');
  assert.equal(AQ.skillDef('kula', true).normalName, '青牙');
  assert.equal(AQ.formOf('kula', true).passiveName, '藤之守护');
  const g = AQ.createGame('kula');
  g.pets.kula.level = 50;
  assert.equal(AQ.evolvePet(g, 'kula').ok, true);
  assert.equal(g.pets.kula.evolved, true);
  assert.equal(AQ.petDisplayName('kula', g.pets.kula.evolved), '酷拉兽');
});

test('无进化形态：麒麟已是最终形态，无需也不能进化，等级上限 100', () => {
  assert.equal(AQ.PETS.qilin.noEvolution, true);
  const g = AQ.createGame('kula');
  AQ.addPet(g, 'qilin', 12);
  const r = AQ.evolvePet(g, 'qilin');
  assert.equal(r.ok, false);
  assert.equal(g.pets.qilin.evolved, false);
  assert.equal(AQ.maxLevelFor(g.pets.qilin), 100);
  const zero = {};
  AQ.STAT_KEYS.forEach(k => { zero[k] = 0; });
  const stats = AQ.computeStats('qilin', { level: 1, evolved: false, talents: zero, learning: zeros() });
  assert.ok(Math.abs(stats.patk - Math.round(AQ.PETS.qilin.base.patk * 1.35)) <= 1, '单形态按最终形态 ×1.35 计算面板');
});

console.log('\n[热门精灵技能还原]');

test('诺亚每回合叠加魔攻/命中，修尔按敌阵利爪特长数量提升物攻', () => {
  const nuoya = run([member('nuoya', 5, 60, { evolved: true })], [member('sagu', 5, 40, { evolved: true })], 1);
  const tick = nuoya.steps.find(s => s.actorId === 'p0' && s.kind === 'tick');
  assert.ok(tick.effects.some(e => e.t === 'buff' && e.targetId === 'p0' && e.stat === 'matk' && Math.abs(e.pct - 0.1) < 1e-9));
  assert.ok(tick.effects.some(e => e.t === 'buff' && e.targetId === 'p0' && e.stat === 'hitChance' && Math.abs(e.flat - 0.08) < 1e-9));
  assert.equal(AQ.PETS.nuoya.forms[1].superOp.actions[0].target, 'randomEnemy');
  assert.equal(AQ.PETS.nuoya.forms[1].superOp.actions[0].count, 1);

  const claw = run([member('xiuer', 5, 100)], [member('huwang', 5, 10)], 1);
  const clawNormal = claw.steps.find(s => s.actorId === 'p0' && s.kind === 'normal');
  assert.ok(clawNormal.effects.some(e => e.t === 'buff' && e.targetId === 'p0' && e.stat === 'patk' && Math.abs(e.pct - 0.15) < 1e-9));
  const noClaw = run([member('xiuer', 5, 100)], [member('sagu', 5, 10)], 1);
  assert.ok(!noClaw.steps.some(s => s.actorId === 'p0' && s.effects.some(e => e.t === 'buff' && e.targetId === 'p0' && e.stat === 'patk' && Math.abs(e.pct - 0.15) < 1e-9)));

  const multi = AQ.simulateBattle({
    player: { formation: 'block', members: [member('xiuer', 5, 100, { evolved: true })] },
    enemy: { formation: 'super', members: [member('huwang', 1, 1), member('qianniao', 2, 1), member('guiwang', 3, 1), member('sagu', 5, 1, { evolved: true })] }
  }, 1, { noRandom: true });
  const multiNormal = multi.steps.find(s => s.actorId === 'p0' && s.kind === 'normal');
  assert.ok(multiNormal.effects.some(e => e.t === 'buff' && e.targetId === 'p0' && e.stat === 'patk' && Math.abs(e.pct - 0.24) < 1e-9), '3 名利爪敌人应提升 24% 物攻');
});

test('龙炎：35% 吸取物攻物防，战神·血脉减伤并把损失生命转为物攻', () => {
  const sim = AQ.simulateBattle(setup(
    [member('longyan', 5, 60, { evolved: true, starGods: [{ id: 'aura', level: 3 }] })],
    [member('sagu', 5, 60, { evolved: true })]
  ), 1, {});
  const stealBuffs = effectsOf(sim, 'buff').filter(e => e.targetId === 'p0' && e.key === 'steal');
  assert.ok(stealBuffs.some(e => e.stat === 'patk' && e.flat > 0));
  assert.ok(stealBuffs.some(e => e.stat === 'pdef' && e.flat > 0));
  const stealDebuffs = effectsOf(sim, 'debuff').filter(e => e.targetId === 'e0' && e.key === 'steal');
  assert.ok(stealDebuffs.some(e => e.stat === 'patk' && e.flat < 0));
  assert.ok(effectsOf(sim, 'state').some(e => e.targetId === 'p0' && e.state === 'warBlood'));
  const converted = effectsOf(sim, 'buff').find(e => e.targetId === 'p0' && e.key === 'warBlood' && e.stat === 'patk' && e.flat > 0);
  assert.ok(converted && converted.flat <= 8000, '受伤应转为物攻且最多 8000');

  const small = run([member('longyan', 5, 60)], [member('sagu', 5, 60, { evolved: true })], 1);
  assert.ok(effectsOf(small, 'absorbPool').some(e => e.targetId === 'p0' && e.amount === 2200));
  assert.ok(effectsOf(small, 'buff').some(e => e.targetId === 'p0' && e.key === 'absorbPool' && e.flat === 2200));
});

test('阿瑞进入吃货状态转化双防；神拳阿瑞斯每回合吃大力丸并在超杀转化', () => {
  const found = findSeed([member('arui', 5, 40)], [member('sagu', 5, 40, { evolved: true })],
    sim => sim.steps.some(s => s.actorId === 'p0' && s.kind === 'normal' && s.effects.some(e => e.t === 'state' && e.state === 'foodie')));
  const normal = found.sim.steps.find(s => s.actorId === 'p0' && s.kind === 'normal');
  const conv = normal.effects.filter(e => e.t === 'buff' && e.targetId === 'p0' && e.key === 'convert');
  assert.ok(conv.some(e => e.stat === 'pdef' && e.flat > 0));
  assert.ok(conv.some(e => e.stat === 'mdef' && e.flat > 0));

  const sim = AQ.simulateBattle(setup(
    [member('arui', 5, 100, { evolved: true, starGods: [{ id: 'aura', level: 3 }] })],
    [member('sagu', 5, 80, { evolved: true })]
  ), 1, { noRandom: true });
  const counters = effectsOf(sim, 'counter').filter(e => e.name === 'pills').map(e => e.value);
  assert.ok(counters.length >= 2 && counters[0] === 1, '每回合获得 1 粒大力丸');
  const superStep = sim.steps.find(s => s.actorId === 'p0' && s.kind === 'super');
  assert.ok(superStep, '应能放出超杀');
  assert.ok(superStep.effects.some(e => e.t === 'buff' && e.targetId === 'p0' && e.key === 'convert' && e.stat === 'patk' && e.flat > 0));
  const pillFlat = effectsOf(sim, 'buff').filter(e => e.targetId === 'p0' && e.stat === 'patk' && e.key === 'up:patk:p0').reduce((sum, e) => sum + e.flat, 0);
  assert.ok(pillFlat <= 5000, '大力丸物攻加成最多 +5000，当前 ' + pillFlat);
});

test('帝释天：普攻领悟对手全部正向增益并加给自身', () => {
  const sim = run([member('dishi', 5, 60, { evolved: true })], [member('huwang', 5, 60, { evolved: true })], 1);
  const copies = effectsOf(sim, 'buff').filter(e => e.targetId === 'p0' && e.key === 'copy');
  assert.ok(copies.some(e => e.stat === 'patk' && Math.abs(e.pct - 0.15) < 1e-9), '应复制虎王的开场物攻增益');
});

test('奥义·梦之队：全属性提升 15%，暗黑梦梦在 3 名奥义队友时攻击横排', () => {
  const team = [
    member('rexue', 2, 100, { evolved: true, starGods: [{ id: 'aura', level: 3 }] }),
    member('aixin', 4, 100, { evolved: true, starGods: [{ id: 'aura', level: 3 }] }),
    member('anhei', 5, 100, { evolved: true, starGods: [{ id: 'aura', level: 3 }] })
  ];
  const enemies = [
    member('sagu', 2, 80, { evolved: true }), member('taige', 4, 80, { evolved: true }),
    member('huwang', 5, 80, { evolved: true }), member('dangdang', 6, 80, { evolved: true }),
    member('baobao', 8, 80, { evolved: true })
  ];
  const sim = AQ.simulateBattle(setup(team, enemies), 1, { noRandom: true });
  const rexueNormal = sim.steps.find(s => s.actorId === 'p0' && s.kind === 'normal');
  assert.ok(rexueNormal.effects.some(e => e.t === 'buff' && e.targetId === 'p0' && e.stat === 'patk' && Math.abs(e.pct - 0.15) < 1e-9));
  assert.equal(AQ.PETS.anhei.forms[1].superOp.actions[0].targetIf.cond.allyTag, 'aoyiDream');
  const anheiSuper = sim.steps.find(s => s.actorId === 'p2' && s.kind === 'super');
  assert.ok(anheiSuper, '暗黑梦梦应放出超杀');
  const hitIds = anheiSuper.effects.filter(e => e.t === 'damage' && e.sourceId === 'p2').map(e => e.targetId);
  assert.ok(new Set(hitIds).size >= 2, '超过 2 只奥义梦之队时改为横排攻击');
});

test('朱雀：普攻叠 1 层真炎、超杀叠 2 层，护盾与烧伤按层数增长', () => {
  const sim = run([member('zhuque', 5, 60, { starGods: [{ id: 'aura', level: 3 }] })], [member('sagu', 5, 60, { evolved: true })], 1);
  const values = effectsOf(sim, 'counter').filter(e => e.name === 'zhenyan').map(e => e.value);
  assert.deepEqual(values.slice(0, 2), [1, 3]);
  const shields = effectsOf(sim, 'shield').filter(e => e.targetId === 'p0').map(e => e.amount);
  assert.ok(shields.includes(2000) && shields.includes(4000));
  const dots = effectsOf(sim, 'dot').filter(e => e.targetId === 'e0').map(e => e.amount);
  assert.ok(dots.includes(1200) && dots.includes(3600));
});

test('白虎每回合叠加 20% 闪避，超杀按己阵风系数量提升且封顶 60%', () => {
  const sim = run([member('baihu', 5, 60)], [member('sagu', 5, 60, { evolved: true })], 1);
  const dodge = effectsOf(sim, 'buff').filter(e => e.targetId === 'p0' && e.stat === 'dodgeChance' && e.flat === 0.2);
  assert.ok(dodge.length >= 2, '每回合叠一层闪避');
  const superBuff = AQ.PETS.baihu.forms[0].superOp.actions[1];
  assert.equal(superBuff.perAllyOrigin.origin, '风');
  assert.equal(superBuff.perAllyOrigin.maxPct, 0.6);
});

test('青龙攻击/受击攒青龙之怒，首次阵亡时对随机两名敌人爆发', () => {
  const sim = AQ.simulateBattle(setup(
    [member('qinglong', 5, 20, { evolved: true })],
    [member('huwang', 5, 60, { evolved: true }), member('baobao', 4, 60, { evolved: true })]
  ), 1, {});
  assert.equal(sim.finalUnits.find(u => u.id === 'p0').alive, false);
  const values = effectsOf(sim, 'counter').filter(e => e.name === 'qinglongWrath').map(e => e.value);
  assert.ok(values.length >= 2, '应累积青龙之怒');
  const deathHits = effectsOf(sim, 'damage').filter(e => e.sourceId === 'p0' && e.actorId !== 'p0' && e.targetId.startsWith('e'));
  assert.equal(new Set(deathHits.map(e => e.targetId)).size, 2, '阵亡时应命中随机两名敌人');
});

test('玄武超杀恢复 5000 点生命；黄金圣龙普攻无视 100% 防御、超杀随机强化一防', () => {
  const heal = AQ.PETS.xuanwu.forms[0].superOp.actions.find(a => a.type === 'heal');
  assert.equal(heal.flat, 5000);
  assert.equal(AQ.PETS.shenglong.forms[1].normalOp.actions[0].ignoreDef, 1);
  const buff = AQ.PETS.shenglong.forms[1].superOp.actions[1];
  assert.equal(buff.oneOf.length, 2);
  assert.deepEqual(buff.oneOf.map(x => x.stat).sort(), ['mdef', 'pdef']);
});

console.log('\n[养成系统]');

test('升级：经验达到阈值自动升级，达到 Lv.50 自动进化并按 Lv.100 继续升级', () => {
  const p = AQ.newPetState('kula', 1);
  let total = 0;
  for (let lv = 1; lv < 50; lv++) total += AQ.expNeeded(lv);
  const ups = AQ.addExpToPet(p, total + 999);
  assert.equal(p.level, 50);
  assert.equal(ups, 49);
  assert.equal(p.evolved, true, '达到 Lv.50 应自动进化');
  assert.equal(AQ.maxLevelFor(p), 100);
  assert.ok(AQ.addExpToPet(p, 999999) > 0);
  assert.equal(p.level, 100);
  assert.equal(p.exp, 0);
});

test('经验果：到达 Lv.50 自动进化，普通经验果不再卡在 50 级', () => {
  const g = AQ.createGame('kula');
  AQ.addExpFruit(g, 'small', 1);
  const r = AQ.useExpFruit(g, 'kula', 'small');
  assert.equal(r.ok, true);
  assert.equal(r.expGain, AQ.EXP_FRUIT_SMALL_EXP);
  assert.equal(g.expFruits.small, 0);
  assert.ok(g.pets.kula.level > 1);
  const g2 = AQ.createGame('baobao');
  g2.pets.baobao.level = AQ.EVOLVE_LEVEL;
  g2.pets.baobao.exp = 0;
  AQ.addExpFruit(g2, 'small', 1);
  const capped = AQ.useExpFruit(g2, 'baobao', 'small');
  assert.equal(capped.ok, true);
  assert.equal(g2.expFruits.small, 0);
  assert.equal(g2.pets.baobao.evolved, true);
  assert.ok(g2.pets.baobao.level > AQ.EVOLVE_LEVEL);
  assert.equal(capped.evolvedNow, true);
  AQ.addExpFruit(g2, 'max', 1);
  const maxed = AQ.useExpFruit(g2, 'baobao', 'max');
  assert.equal(maxed.ok, true);
  assert.equal(g2.pets.baobao.evolved, true);
  assert.equal(g2.pets.baobao.level, 100);
  assert.equal(g2.expFruits.max, 0);
});

test('达到 Lv.50 自动进化：属性 ×1.35，等级上限 100', () => {
  const g = AQ.createGame('kula');
  const p = g.pets.kula;
  let total = 0;
  for (let lv = 1; lv < 50; lv++) total += AQ.expNeeded(lv);
  const beforeCoins = g.coins;
  AQ.addExpToPet(p, total + 999);
  assert.equal(p.level, 50);
  assert.equal(p.evolved, true);
  assert.equal(g.coins, beforeCoins);
  assert.equal(AQ.maxLevelFor(p), 100);
  const zero = {};
  AQ.STAT_KEYS.forEach(k => { zero[k] = 0; });
  const a = AQ.computeStats('kula', Object.assign({}, p, { evolved: false, learning: zeros() }));
  const b = AQ.computeStats('kula', Object.assign({}, p, { learning: zeros() }));
  assert.ok(Math.abs(b.patk / a.patk - 1.35) < 0.015);
});

test('进化条件不满足时不会进化，也不扣任何资源', () => {
  const g = AQ.createGame('kula');
  const beforeCoins = g.coins;
  const r = AQ.evolvePet(g, 'kula');
  assert.equal(r.ok, false);
  assert.equal(g.coins, beforeCoins);
  assert.equal(g.pets.kula.evolved, false);
});

test('升星、技能升级和旧天赋加点已从内核移除', () => {
  assert.equal(AQ.upgradeStar, undefined);
  assert.equal(AQ.upgradeSkill, undefined);
  assert.equal(AQ.upgradeTalent, undefined);
  assert.equal(AQ.starCost, undefined);
  assert.equal(AQ.skillCost, undefined);
  const g = AQ.createGame('kula');
  assert.equal(g.pets.kula.star, undefined);
  assert.equal(g.pets.kula.skillLevel, undefined);
  assert.equal(g.pets.kula.talent, undefined);
  assert.ok(Array.isArray(g.pets.kula.starGods));
});

test('紫色星神：14 种星神均为最高 3 级、每只精灵 3 槽按等级解锁', () => {
  assert.equal(AQ.STAR_GODS.length, 14);
  const names = AQ.STAR_GODS.map(g => g.name);
  for (const n of ['长生诀', '荧光闪烁', '百发百中', '霸体', '幸运到爆', '战圣', '魔皇', '星月辉煌', '霸气', '不朽神盾', '禁忌领域', '无敌防御', '刚武不屈', '破尽天下']) {
    assert.ok(names.includes(n), n);
  }
  assert.ok(AQ.STAR_GODS.every(g => g.maxLevel === 3));
  for (const god of AQ.STAR_GODS) assert.equal(AQ.starGodValueAt(god, 3), god.maxBonus);
  assert.deepEqual(AQ.STAR_GOD_SLOT_LEVELS, [1, 15, 25]);
  const g = AQ.createGame('kula');
  g.coins = 100000;
  const d = AQ.drawStarGod(g, 10, AQ.mulberry32(7));
  assert.equal(d.results.length, 10);
  const godId = d.results[0].id;
  const uid = d.results[0].uid;
  assert.ok(AQ.starGodOwnedCount(g, godId) >= 1);
  assert.equal(g.pets.kula.starGods.length, 3);
  assert.equal(AQ.equipStarGod(g, 'kula', 1, uid).ok, false);
  g.pets.kula.level = 15;
  assert.equal(AQ.equipStarGod(g, 'kula', 1, uid).ok, true);
  AQ.addStarGod(g, godId, 1);
  const second = g.starGods[g.starGods.length - 1];
  g.pets.kula.level = 25;
  assert.equal(AQ.equipStarGod(g, 'kula', 2, second.uid).ok, false, '同一只精灵不能重复装备同名星神');
});

test('星神与星元图标齐全：每种星神和三种星元各对应页游图标', () => {
  const iconDir = path.join(root, 'assets/star-gods');
  for (const god of AQ.STAR_GODS) {
    assert.ok(fs.existsSync(path.join(iconDir, god.id + '.png')), '缺少星神图标: ' + god.id);
  }
  for (const essence of AQ.STAR_ESSENCES) {
    assert.ok(fs.existsSync(path.join(iconDir, 'essence-' + essence.id + '.png')), '缺少星元图标: ' + essence.id);
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(iconDir, 'manifest.json'), 'utf8'));
  assert.equal(Object.keys(manifest.icons).length, AQ.STAR_GODS.length + AQ.STAR_ESSENCES.length);
  assert.ok(manifest.source.includes('100bt.com/xingshenpeizhi.html'));
});

test('星神馆金币抽卡、装备与星元升级：每份星神独立经验、重复份数不被消耗', () => {
  const g = AQ.createGame('kula');
  assert.equal(AQ.drawStarGod(g, 1).ok, false, '100 金币不够抽一次');
  g.coins = 20000;
  const draw = AQ.drawStarGod(g, 10, AQ.mulberry32(11));
  assert.equal(draw.ok, true);
  assert.equal(g.coins, 20000 - AQ.STAR_GOD_TEN_DRAW_COST);
  const godId = draw.results[0].id;
  const uid = draw.results[0].uid;
  AQ.addStarGod(g, godId, 2);
  g.coins = 5000;
  assert.equal(AQ.equipStarGod(g, 'kula', 0, uid).ok, true);
  const beforePower = AQ.petPower('kula', g.pets.kula);
  const beforeLevel = AQ.starGodLevel(g, uid);
  const beforeOwned = AQ.starGodOwnedCount(g, godId);
  const otherCopies = g.starGods.filter(c => c.id === godId && c.uid !== uid);
  // 抽卡可能顺带掉星元；本段专门验证星元升级，先清空本次所得。
  g.starEssence = { small: 0, big: 0, invincible: 0 };
  assert.deepEqual(g.starEssence, { small: 0, big: 0, invincible: 0 });
  assert.equal(AQ.useStarEssence(g, uid, 'small').ok, false, '没有星元时不能升级');
  AQ.addStarEssence(g, 'small', 5);
  const partial = AQ.useStarEssence(g, uid, 'small', 4);
  assert.equal(partial.ok, true);
  assert.equal(partial.levelsGained, 0);
  assert.equal(AQ.starGodLevel(g, uid), beforeLevel);
  assert.equal(AQ.starGodExp(g, uid), 400);
  const up = AQ.useStarEssence(g, uid, 'small');
  assert.equal(up.ok, true);
  assert.equal(AQ.starGodLevel(g, uid), beforeLevel + 1);
  assert.equal(up.level, beforeLevel + 1);
  assert.equal(up.exp, 0);
  assert.equal(g.starEssence.small, 0);
  assert.equal(g.coins, 5000, '星元升级不消耗金币');
  assert.equal(AQ.starGodOwnedCount(g, godId), beforeOwned, '星元升级不消耗同名星神');
  assert.ok(otherCopies.every(c => c.level === 1 && c.exp === 0), '同名星神的其他副本不共享等级与经验');
  assert.equal(g.pets.kula.starGods[0].level, beforeLevel + 1);
  assert.ok(AQ.petPower('kula', g.pets.kula) > beforePower);
  assert.equal(AQ.starGodExpNeeded(1), 500);
  assert.equal(AQ.starGodExpNeeded(2) - AQ.starGodExpNeeded(1), AQ.STAR_GOD_EXP_STEP);
  assert.equal(AQ.starGodExpNeeded(3) - AQ.starGodExpNeeded(2), AQ.STAR_GOD_EXP_STEP);
  const copy = AQ.starGodCopy(g, uid);
  const maxLv = AQ.STAR_GOD_BY_ID[godId].maxLevel;
  assert.equal(maxLv, 3);
  copy.level = maxLv;
  copy.exp = 0;
  g.pets.kula.starGods[0].level = maxLv;
  AQ.addStarEssence(g, 'big', 1);
  assert.equal(AQ.useStarEssence(g, uid, 'big').ok, false, '最高等级不能再使用星元');
  assert.equal(g.starEssence.big, 1, '满级尝试失败不扣星元');
  assert.equal(AQ.unequipStarGod(g, 'kula', 0).ok, true);
  assert.equal(g.pets.kula.starGods[0], null);
  assert.equal(AQ.starGodOwnedCount(g, godId), beforeOwned, '卸下不改变拥有份数');
});

test('星神合成：2 份未装备星神换 1 份自选 Lv.1 星神，已装备份不可作为材料', () => {
  const g = AQ.createGame('kula');
  AQ.addStarGod(g, 'warsaint', 2);
  AQ.addStarGod(g, 'longlife', 1);
  const [first, second, remaining] = g.starGods.slice();
  const before = g.starGods.length;
  const res = AQ.synthesizeStarGod(g, first.uid, second.uid, 'aura');
  assert.equal(res.ok, true);
  assert.equal(res.godId, 'aura');
  assert.equal(g.starGods.length, before - 1, '两份材料换成一份新星神');
  assert.equal(AQ.starGodCopy(g, first.uid), null);
  assert.equal(AQ.starGodCopy(g, second.uid), null);
  const made = AQ.starGodCopy(g, res.uid);
  assert.equal(made.id, 'aura');
  assert.equal(made.level, 1);
  assert.equal(made.exp, 0);
  assert.ok(AQ.starGodCopy(g, remaining.uid), '未选中的星神保留');
  assert.equal(AQ.synthesizeStarGod(g, remaining.uid, remaining.uid, 'aura').ok, false);
  assert.equal(AQ.synthesizeStarGod(g, remaining.uid, 'missing', 'aura').ok, false);

  const equipped = AQ.createGame('kula');
  AQ.addStarGod(equipped, 'warsaint', 2);
  const [onPet, spare] = equipped.starGods.slice();
  assert.equal(AQ.equipStarGod(equipped, 'kula', 0, onPet.uid).ok, true);
  const blocked = AQ.synthesizeStarGod(equipped, onPet.uid, spare.uid, 'aura');
  assert.equal(blocked.ok, false);
  assert.ok(AQ.starGodCopy(equipped, onPet.uid) && AQ.starGodCopy(equipped, spare.uid), '合成失败不消耗材料');
});

test('星元：小星元 100、大星元 500、无敌星元 1500 经验；升级溢出经验保留', () => {
  assert.deepEqual(AQ.STAR_ESSENCES.map(e => [e.name, e.exp]), [
    ['小星元', 100], ['大星元', 500], ['无敌星元', 1500]
  ]);
  const g = AQ.createGame('kula');
  AQ.addStarGod(g, 'warsaint', 1);
  const uid = g.starGods[0].uid;
  AQ.starGodCopy(g, uid).exp = 450;
  AQ.addStarEssence(g, 'small', 1);
  const small = AQ.useStarEssence(g, uid, 'small');
  assert.equal(small.ok, true);
  assert.equal(small.level, 2);
  assert.equal(small.exp, 50, '小星元溢出的 50 经验保留');
  AQ.addStarEssence(g, 'big', 1);
  const big = AQ.useStarEssence(g, uid, 'big');
  assert.equal(big.ok, true);
  assert.equal(big.level, 2);
  assert.equal(big.exp, 550);
  AQ.addStarEssence(g, 'invincible', 1);
  const invincible = AQ.useStarEssence(g, uid, 'invincible');
  assert.equal(invincible.ok, true);
  assert.equal(invincible.level, 3, '星神统一最高 3 级');
  assert.equal(invincible.exp, 0);
  assert.equal(invincible.levelsGained, 1);
  assert.equal(invincible.overflow, 1050, '满级后的溢出经验不再保留');
  assert.equal(g.starEssence.invincible, 0);
});

test('星神馆 200 一猎 / 2000 十连：可出大星元与无敌星元，无敌星元让 Lv.1 星神直升 Lv.3', () => {
  assert.equal(AQ.STAR_GOD_DRAW_COST, 200);
  assert.equal(AQ.STAR_GOD_TEN_DRAW_COST, 2000);
  const rates = AQ.STAR_GOD_HUNT_TABLE.map(x => x.rate);
  assert.ok(rates[0] > rates[1] && rates[1] > rates[2], '紫色星神概率最高，大星元第二，无敌星元第三');
  assert.equal(Math.round(rates.reduce((a, b) => a + b, 0) * 100), 100);
  const g = AQ.createGame('kula');
  g.coins = 2000;
  const bigDraw = AQ.drawStarGod(g, 10, () => 0.75);
  assert.equal(bigDraw.ok, true);
  assert.equal(g.coins, 0);
  assert.ok(bigDraw.results.every(r => r.kind === 'essence' && r.essenceId === 'big'));
  assert.equal(g.starEssence.big, 10);

  const g2 = AQ.createGame('kula');
  g2.coins = 2000;
  const invincibleDraw = AQ.drawStarGod(g2, 10, () => 0.99);
  assert.ok(invincibleDraw.results.every(r => r.kind === 'essence' && r.essenceId === 'invincible'));
  assert.equal(g2.starEssence.invincible, 10);
  const g3 = AQ.createGame('kula');
  AQ.addStarGod(g3, 'longlife', 1);
  AQ.addStarEssence(g3, 'invincible', 1);
  const maxed = AQ.useStarEssence(g3, g3.starGods[0].uid, 'invincible');
  assert.equal(maxed.ok, true);
  assert.equal(maxed.level, 3);
  assert.equal(maxed.levelsGained, 2);
  assert.equal(maxed.exp, 0);
});

test('星神 Lv.3 达到原版满级效果；同名副本各自升级、可分别装备', () => {
  const g = AQ.createGame('kula');
  const warsaint = AQ.STAR_GOD_BY_ID.warsaint;
  assert.equal(AQ.starGodValueAt(warsaint, 1), 350);
  assert.equal(AQ.starGodValueAt(warsaint, 2), 700);
  assert.equal(AQ.starGodValueAt(warsaint, 3), warsaint.maxBonus);
  assert.equal(AQ.starGodValueAt(warsaint, 3), 1050);
  AQ.addStarGod(g, 'warsaint', 2);
  const [a, b] = g.starGods;
  AQ.addStarEssence(g, 'big', 3);
  for (let i = 0; i < 3; i++) assert.equal(AQ.useStarEssence(g, a.uid, 'big').ok, true);
  assert.equal(AQ.starGodLevel(g, a.uid), 3);
  assert.equal(AQ.starGodLevel(g, b.uid), 1, '同名副本不共享等级');
  assert.equal(AQ.starGodExp(g, b.uid), 0);
  assert.equal(AQ.equipStarGod(g, 'kula', 0, a.uid).ok, true);
  const withoutGod = AQ.computeStats('kula', Object.assign({}, g.pets.kula, { starGods: [null, null, null] }));
  const withGod = AQ.computeStats('kula', g.pets.kula);
  assert.equal(withGod.patk - withoutGod.patk, 1050, 'Lv.3 战圣提供原版满级 +1050 物攻');
  AQ.addPet(g, 'baobao', 15);
  assert.equal(AQ.equipStarGod(g, 'baobao', 0, b.uid).ok, true, '另一份同名星神可装到另一只精灵');
  assert.equal(g.pets.baobao.starGods[0].level, 1);
  assert.equal(AQ.equipStarGod(g, 'baobao', 0, a.uid).ok, false, '同一份星神不能同时装到两个槽位');
  assert.deepEqual(AQ.starGodEquippedInfo(g, a.uid), { petId: 'kula', slot: 0 });
});

test('星神加成进入面板/战斗：战圣加物攻，霸气加起始气势', () => {
  const g = AQ.createGame('kula');
  g.coins = 100000;
  AQ.addStarGod(g, 'warsaint', 3);
  AQ.addStarGod(g, 'aura', 3);
  const before = AQ.computeStats('kula', g.pets.kula);
  assert.equal(AQ.equipStarGod(g, 'kula', 0, 'warsaint').ok, true);
  const after = AQ.computeStats('kula', g.pets.kula);
  assert.equal(after.patk - before.patk, 350);
  g.pets.kula.level = 15;
  assert.equal(AQ.equipStarGod(g, 'kula', 1, 'aura').ok, true);
  const sim = AQ.simulateBattle(AQ.stageBattleSetup(g, AQ.STAGE_BY_ID[1]), 2, { noRandom: true });
  const kula = sim.initialUnits.find(u => u.side === 'player' && u.petId === 'kula');
  assert.ok(kula.rage >= 63, '霸气 Lv.1 使开场气势 +13');
});

test('天赋阶段：初始天赋按来源区分，六阶段阈值完整', () => {
  assert.deepEqual(AQ.TALENT_TIERS.map(t => t.name), ['一无是处', '十分常见', '百里挑一', '千载难逢', '万众瞩目', '王者无敌']);
  const starter = AQ.newPetState('kula', 1, { source: 'starter' });
  const mob = AQ.newPetState('kula', 1, { source: 'normal' });
  const boss = AQ.newPetState('kula', 1, { source: 'boss' });
  assert.equal(AQ.talentTierName(starter), '百里挑一');
  assert.equal(AQ.talentTierName(mob), '十分常见');
  assert.equal(AQ.talentTierName(boss), '千载难逢');
  assert.ok(AQ.talentScore(boss) > AQ.talentScore(starter));
  assert.ok(AQ.talentScore(starter) > AQ.talentScore(mob));
  for (let i = 0; i < AQ.TALENT_TIERS.length; i++) {
    assert.equal(AQ.talentTierIndexForScore(AQ.TALENT_TIERS[i].min), i);
  }
});

test('天赋改造：金币随机升降各项、整体可能下降，保底必来', () => {
  const g = AQ.createGame('kula');
  g.coins = 100000;
  const p = g.pets.kula;
  const oldScore = AQ.talentScore(p);
  const r0 = AQ.rollTalent(g, 'kula', () => 0);
  assert.equal(r0.ok, true);
  assert.ok(r0.newScore <= oldScore);
  assert.equal(p.talentPity, 1);
  assert.equal(g.coins, 100000 - AQ.TALENT_REROLL_COSTS[2]);
  for (let i = 0; i < AQ.TALENT_PITY_LIMIT - 1; i++) AQ.rollTalent(g, 'kula', () => 0);
  assert.equal(p.talentPity, AQ.TALENT_PITY_LIMIT);
  const beforeScore = AQ.talentScore(p);
  const forced = AQ.rollTalent(g, 'kula', () => 0);
  assert.equal(forced.forced, true);
  assert.ok(forced.newScore > beforeScore);
  assert.equal(p.talentPity, 0);
  assert.ok(AQ.STAT_KEYS.every(k => forced.deltas[k] >= 0));
});

test('天赋改造每次金币固定 100；支持一次连续改造五次', () => {
  assert.equal(AQ.TALENT_REROLL_COST, 100);
  assert.ok(AQ.TALENT_REROLL_COSTS.every(v => v === 100));
  const g = AQ.createGame('kula');
  g.coins = 10000;
  const oldScore = AQ.talentScore(g.pets.kula);
  const r = AQ.rollTalentBatch(g, 'kula', 5, () => 0.5);
  assert.equal(r.ok, true);
  assert.equal(r.count, 5);
  assert.equal(r.cost, 500);
  assert.equal(g.coins, 10000 - 500);
  assert.ok(r.newScore >= oldScore - 20);
  assert.ok(r.oldTalents && r.newTalents && r.deltas && r.oldTalents.hp !== undefined);
  assert.equal(r.newTalents.hp - r.oldTalents.hp, r.deltas.hp);
  g.coins = 100;
  const beforeCoins = g.coins;
  assert.equal(AQ.rollTalentBatch(g, 'kula', 5, () => 0.5).ok, false, '金币不足五次时不执行');
  assert.equal(g.coins, beforeCoins);
});

test('万众瞩目药 / 王者无敌药直接抬升八项天赋，不会降低已有值', () => {
  const g = AQ.createGame('kula');
  g.peerlessPotion = 1; g.kingPotion = 1;
  g.pets.kula.talents.hp = 99;
  const before = AQ.talentScore(g.pets.kula);
  assert.equal(AQ.applyTalentPotion(g, 'kula', 'peerless').ok, true);
  assert.equal(g.peerlessPotion, 0);
  assert.equal(AQ.talentTierName(g.pets.kula), '万众瞩目');
  assert.equal(g.pets.kula.talents.hp, 99, '不会把已有更高值降下来');
  assert.ok(AQ.talentScore(g.pets.kula) >= before);
  assert.equal(AQ.applyTalentPotion(g, 'kula', 'king').ok, true);
  assert.equal(g.kingPotion, 0);
  assert.equal(AQ.talentScore(g.pets.kula), 100);
  assert.equal(AQ.talentTierName(g.pets.kula), '王者无敌');
  assert.equal(AQ.applyTalentPotion(g, 'kula', 'king').ok, false, '没有药了');
});

test('学习力：初始不拉满，药水提升上限；单项 255；推荐分配不超上限', () => {
  const g = AQ.createGame('kula');
  const p = g.pets.kula;
  assert.equal(AQ.learningTotal(p.learning), 0);
  assert.equal(p.learningCap, 0);
  assert.equal(AQ.allocateLearning(g, 'kula', 'patk', 5).ok, false);
  assert.equal(g.learningPotion, 2);
  assert.equal(AQ.useLearningPotion(g, 'kula').ok, true);
  assert.equal(p.learningCap, 30);
  assert.equal(g.learningPotion, 1);
  assert.equal(AQ.allocateLearning(g, 'kula', 'patk', 500).ok, true);
  assert.equal(p.learning.patk, 30);
  while (AQ.useLearningPotion(g, 'kula').ok) { g.learningPotion += 1; }
  assert.equal(p.learningCap, 510);
  AQ.applyLearningPlan(g, 'kula');
  assert.equal(AQ.learningTotal(p.learning), 510);
  assert.equal(p.learning.spd || 0, 0);
  AQ.resetLearning(g, 'kula');
  assert.equal(AQ.learningTotal(p.learning), 0);
  assert.equal(AQ.allocateLearning(g, 'kula', 'spd', 5).ok, false);
  assert.equal(AQ.allocateLearning(g, 'kula', 'patk', 500).ok, true);
  assert.equal(p.learning.patk, 255);
});

test('进化与天赋-星神取代旧升星/技能入口后，面板仍能成长', () => {
  const g = AQ.createGame('kula');
  const beforePower = AQ.petPower('kula', g.pets.kula);
  g.coins = 10000;
  g.peerlessPotion = 1;
  assert.equal(AQ.applyTalentPotion(g, 'kula', 'peerless').ok, true);
  assert.ok(AQ.petPower('kula', g.pets.kula) > beforePower);
  g.pets.kula.level = 50;
  assert.equal(AQ.evolvePet(g, 'kula').ok, true);
  AQ.addStarGod(g, 'warsaint', 1);
  assert.equal(AQ.equipStarGod(g, 'kula', 0, 'warsaint').ok, true);
  assert.ok(AQ.petPower('kula', g.pets.kula) > beforePower);
});

console.log('\n[奖励、存档与流程]');

test('首通与重复奖励不同；首通第 1 关解锁泰格，第 2 关解锁当当，第 4 关解锁撒古特', () => {
  const g = AQ.createGame('kula');
  const beforeCoins = g.coins;
  const r1 = AQ.grantVictory(g, 1);
  assert.equal(r1.first, true);
  assert.deepEqual(g.cleared, [1]);
  assert.equal(g.coins, beforeCoins + AQ.stageRewards(1).first.coins);
  assert.equal(AQ.grantVictory(g, 1).first, false);
  assert.equal(r1.unlockedPet.petId, 'taige');
  assert.ok(g.pets.taige);
  assert.equal(r1.unlockedPet.level, 12);
  assert.equal(AQ.grantVictory(g, 2).unlockedPet.petId, 'dangdang');
  assert.equal(g.pets.dangdang.level, 18);
  assert.equal(AQ.grantVictory(g, 4).unlockedPet.petId, 'sagu');
  assert.ok(g.pets.sagu);
});

test('关卡奖励为学习力药水、经验果与 Boss 天赋药；经验不再挂在通关奖励里', () => {
  const r1 = AQ.stageRewards(1);
  assert.equal(r1.first.learningPotion, 2);
  assert.equal(r1.repeat.learningPotion, 1);
  assert.equal(r1.first.exp, undefined);
  assert.equal(r1.repeat.exp, undefined);
  assert.deepEqual(r1.first.expFruit, { small: 2, big: 0, max: 0 });
  assert.deepEqual(r1.repeat.expFruit, { small: 1, big: 0, max: 0 });
  assert.equal(r1.first.starDust, undefined);
  assert.equal(r1.first.skillBook, undefined);
  assert.equal(r1.first.talentDew, undefined);
  assert.equal(r1.first.peerlessPotion, 0);
  assert.deepEqual(r1.first.starEssence, { small: 2, big: 0, invincible: 0 });
  const r4 = AQ.stageRewards(4);
  assert.equal(r4.first.peerlessPotion, 1);
  assert.equal(r4.first.kingPotion, 0);
  assert.deepEqual(r4.repeat.expFruit, { small: 4, big: 1, max: 0 });
  assert.deepEqual(r4.first.expFruit, { small: 6, big: 2, max: 0 });
  assert.deepEqual(r4.first.starEssence, { small: 5, big: 2, invincible: 0 });
  assert.equal(r4.repeat.peerlessPotion, undefined);
  assert.equal(AQ.stageRewards(30).first.kingPotion, 1);
  assert.equal(AQ.stageRewards(36).first.kingPotion, 1);
  const g = AQ.createGame('kula');
  const beforePotions = g.learningPotion;
  const summary = AQ.grantVictory(g, 1, () => 0.99);
  assert.equal(g.learningPotion, beforePotions + summary.reward.learningPotion);
  assert.equal(summary.battleExp, AQ.stageExp(1));
  assert.equal(g.expFruits.small, summary.reward.expFruit.small);
  assert.ok(g.pets.kula.level > 1, '通关经验仍然直接发给上阵精灵');
});

test('小怪与 Boss 固定掉落星元：难度越高数量越多，Boss 额外掉落无敌星元', () => {
  const stages = AQ.STAGES.map(s => s.id);
  assert.ok(AQ.stageRewards(7).repeat.starEssence.small > AQ.stageRewards(1).repeat.starEssence.small);
  assert.ok(AQ.stageRewards(13).repeat.starEssence.small > AQ.stageRewards(7).repeat.starEssence.small);
  assert.ok(AQ.stageRewards(19).repeat.starEssence.small > AQ.stageRewards(13).repeat.starEssence.small);
  assert.ok(AQ.stageRewards(25).repeat.starEssence.small > AQ.stageRewards(19).repeat.starEssence.small);
  assert.ok(AQ.stageRewards(31).repeat.starEssence.small > AQ.stageRewards(25).repeat.starEssence.small);
  for (const stage of AQ.STAGES) {
    const reward = AQ.stageRewards(stage.id);
    const essence = reward.repeat.starEssence;
    assert.ok(essence.small >= 1);
    if (!stage.isBossStage) assert.equal(essence.invincible, 0, '普通关不掉无敌星元: ' + stage.id);
  }
  for (const bossId of [18, 24, 30, 36]) {
    const essence = AQ.stageRewards(bossId).repeat.starEssence;
    assert.ok(essence.invincible >= 1, 'Boss ' + bossId + ' 应掉无敌星元');
  }
  assert.deepEqual(AQ.stageRewards(24).first.starEssence, { small: 9, big: 4, invincible: 2 });
  assert.deepEqual(AQ.stageRewards(36).first.starEssence, { small: 12, big: 6, invincible: 4 });
  const g = AQ.createGame('kula');
  const summary = AQ.grantVictory(g, 1, () => 0.99);
  assert.deepEqual(g.starEssence, summary.reward.starEssence);
  const before = { ...g.starEssence };
  const boss = AQ.grantVictory(g, 18, () => 0.99);
  assert.equal(g.starEssence.small, before.small + boss.reward.starEssence.small);
  assert.equal(g.starEssence.big, before.big + boss.reward.starEssence.big);
  assert.equal(g.starEssence.invincible, before.invincible + boss.reward.starEssence.invincible);
  assert.ok(boss.reward.starEssence.invincible > 0);
  assert.ok(boss.reward.starEssence.small > AQ.stageRewards(17).repeat.starEssence.small);
});

test('Boss 首通与重复胜利都会判定稀有掉落：星神、三种药水和稀有伙伴', () => {
  const g = AQ.createGame('kula');
  g.coins = 1000;
  const petCountBefore = Object.keys(g.pets).length;
  const summary = AQ.grantVictory(g, 18, () => 0);
  const types = summary.randomDrops.map(d => d.type);
  for (const type of ['starGod', 'kingPotion', 'peerlessPotion', 'learningPotion', 'pet', 'maxExpFruit']) assert.ok(types.includes(type), type);
  assert.ok(g.kingPotion >= 1 && g.peerlessPotion >= 1 && g.learningPotion > 2);
  assert.ok(g.starGods.length >= 1);
  assert.ok(Object.keys(g.pets).length >= petCountBefore + 2, '首通伙伴 + 随机稀有伙伴');
  const petDrop = summary.randomDrops.find(d => d.type === 'pet');
  assert.ok(g.pets[petDrop.petId]);
  assert.equal(AQ.talentTierName(g.pets[petDrop.petId]), '千载难逢');
  for (const id of [4, 8, 12, 18, 24, 30, 36]) {
    const s = AQ.createGame('kula');
    const first = AQ.grantVictory(s, id, () => 0);
    const repeat = AQ.grantVictory(s, id, () => 0);
    for (const result of [first, repeat]) {
      const got = result.randomDrops.map(d => d.type);
      for (const type of ['starGod', 'kingPotion', 'peerlessPotion', 'learningPotion', 'pet', 'maxExpFruit']) assert.ok(got.includes(type), 'stage ' + id + ' ' + type);
    }
  }
});

test('战前数据：推荐战力按敌方阵容战力向上取整；稀有掉落概率与判定共用同一份分段数据', () => {
  for (const stage of AQ.STAGES) {
    const value = AQ.enemyPowerFor(stage);
    assert.ok(AQ.recommendedPowerFor(stage) >= value);
    if (!stage.isBossStage) {
      assert.equal(AQ.recommendedPowerFor(stage), Math.ceil(value / 100) * 100);
    } else {
      for (const neighborId of [stage.id - 1, stage.id + 1]) {
        const neighbor = AQ.STAGE_BY_ID[neighborId];
        if (neighbor && !neighbor.isBossStage) {
          assert.ok(AQ.recommendedPowerFor(stage) > AQ.recommendedPowerFor(neighbor), 'Boss 推荐战力不能低于相邻普通关: ' + stage.id);
        }
      }
    }
  }
  assert.equal(AQ.recommendedPowerFor(999), 0);
  assert.deepEqual(AQ.bossDropChances(4), { starGod: 0.50, kingPotion: 0.04, peerlessPotion: 0.05, learningPotion: 0.2, pet: 0.05, maxExpFruit: 0.02 });
  assert.deepEqual(AQ.bossDropChances(18), { starGod: 0.70, kingPotion: 0.07, peerlessPotion: 0.08, learningPotion: 0.3, pet: 0.08, maxExpFruit: 0.035 });
  assert.deepEqual(AQ.bossDropChances(30), { starGod: 0.90, kingPotion: 0.1, peerlessPotion: 0.1, learningPotion: 0.4, pet: 0.1, maxExpFruit: 0.05 });
  const repeat18 = () => { const g = AQ.createGame('kula'); g.cleared.push(18); return g; };
  const atThreshold = AQ.grantVictory(repeat18(), 18, () => 0.70);
  assert.ok(!atThreshold.randomDrops.some(d => d.type === 'starGod'));
  const justBelow = AQ.grantVictory(repeat18(), 18, () => 0.6999);
  assert.ok(justBelow.randomDrops.some(d => d.type === 'starGod'));
  assert.deepEqual(AQ.normalDropChances(1), { starGod: 0.16, peerlessPotion: 0.01, learningPotion: 0.08 });
  assert.deepEqual(AQ.normalDropChances(14), { starGod: 0.24, peerlessPotion: 0.02, learningPotion: 0.12 });
  assert.deepEqual(AQ.normalDropChances(25), { starGod: 0.30, peerlessPotion: 0.03, learningPotion: 0.15 });
  for (const id of [1, 14, 25]) {
    const normal = AQ.normalDropChances(id);
    const boss = AQ.bossDropChances(id);
    for (const key of ['starGod', 'peerlessPotion', 'learningPotion']) assert.ok(normal[key] < boss[key], 'stage ' + id + ' ' + key);
    assert.equal(normal.kingPotion, undefined);
  assert.equal(normal.pet, undefined);
  assert.equal(normal.maxExpFruit, undefined);
  }
  assert.equal(AQ.rareDropChances(4).starGod, AQ.bossDropChances(4).starGod);
  assert.equal(AQ.rareDropChances(1).starGod, AQ.normalDropChances(1).starGod);
  const normalDrops = AQ.grantVictory(AQ.createGame('kula'), 1, () => 0).randomDrops.map(d => d.type).sort();
  assert.deepEqual(normalDrops, ['learningPotion', 'peerlessPotion', 'starGod']);
  const repeat1 = AQ.createGame('kula'); repeat1.cleared.push(1);
  assert.deepEqual(AQ.grantVictory(repeat1, 1, () => 0.99).randomDrops, []);
  const firstGuaranteed = AQ.grantVictory(AQ.createGame('kula'), 1, () => 0.99).randomDrops;
  assert.equal(firstGuaranteed.filter(d => d.type === 'starGod').length, 1);
  assert.equal(firstGuaranteed.find(d => d.type === 'starGod').guaranteed, true, '首通即使概率未命中，也必掉随机星神');
  const normalTypes = AQ.grantVictory(AQ.createGame('kula'), 14, () => 0).randomDrops.map(d => d.type);
  assert.ok(normalTypes.includes('starGod') && normalTypes.includes('peerlessPotion') && normalTypes.includes('learningPotion'));
  assert.ok(!normalTypes.includes('kingPotion') && !normalTypes.includes('pet') && !normalTypes.includes('maxExpFruit'));
});

test('旧存档迁移：旧 54 只原创精灵 id 映射到经典名册，旧天赋/星神/学习力字段整理', () => {
  const g = AQ.createGame('kula');
  delete g.starGods; delete g.learningPotion; delete g.peerlessPotion; delete g.kingPotion; delete g.expFruits;
  // 模拟一个旧版本存档：starterId=ember，拥有 ember / x01 / shade 等旧 id
  g.starterId = 'ember';
  g.pets = {
    ember: {
      petId: 'ember', level: 10, exp: 0, star: 4, skillLevel: 5, talent: 60, evolved: false,
      learning: { ...AQ.PETS.kula.learningPlan }
    },
    x01: { petId: 'x01', level: 12, exp: 0, evolved: true, talents: { hp: 40, patk: 40, matk: 40, pdef: 40, mdef: 40, satk: 40, sdef: 40, spd: 40 }, learning: zeros(), starGods: [null, null, null] },
    shade: { petId: 'shade', level: 13, exp: 0, evolved: false, talent: 50, learning: zeros(), starGods: [null, null, null] }
  };
  g.lineup = { formation: 'block', placements: { '5': 'ember', '4': 'x01', '2': 'shade' } };
  assert.equal(AQ.validateSave(g), true, '旧 id 存档应通过校验');
  const m = AQ.migrateSave(g);
  assert.equal(m.starterId, 'kula');
  assert.ok(m.pets.kula, 'ember -> kula');
  assert.ok(!m.pets.ember);
  assert.equal(m.pets.kula.talents.hp, 60);
  assert.equal(m.pets.kula.star, undefined);
  assert.equal(m.pets.kula.skillLevel, 1);
  assert.equal(m.pets.kula.talent, undefined);
  assert.equal(m.pets.kula.learningCap, 510);
  assert.deepEqual(m.pets.kula.starGods, [null, null, null]);
  assert.ok(Object.keys(m.pets).length === 3);
  assert.ok(m.lineup.placements['5'] === 'kula');
  assert.ok(m.pets[m.lineup.placements['4']]);
  assert.ok(m.pets[m.lineup.placements['2']]);
  assert.equal(AQ.validateSave(m), true);
  assert.equal(typeof m.learningPotion, 'number');
  assert.deepEqual(m.expFruits, { small: 0, big: 0, max: 0 });
  assert.deepEqual(m.starGods, []);
});

test('旧存档迁移：共享星神拆成独立实例，保留装备槽位并补齐星元字段', () => {
  const g = AQ.createGame('kula');
  delete g.starEssence;
  g.starGods = {
    warsaint: { owned: 2, level: 3 },
    aura: { owned: 1, level: 2, exp: 99999 },
    body: { owned: 1, level: 5, exp: 900 }
  };
  g.pets.kula.starGods[0] = { id: 'warsaint', level: 3 };
  const m = AQ.migrateSave(JSON.parse(JSON.stringify(g)));
  assert.deepEqual(m.starEssence, { small: 0, big: 0, invincible: 0 });
  assert.equal(m.starGods.length, 4, '2 份战圣 + 1 份霸气 + 1 份霸体');
  const warsaints = m.starGods.filter(c => c.id === 'warsaint');
  assert.equal(warsaints.length, 2);
  assert.ok(warsaints.every(c => c.level === 3 && c.exp === 0));
  assert.equal(new Set(m.starGods.map(c => c.uid)).size, 4);
  assert.equal(m.starGods.find(c => c.id === 'aura').exp, AQ.starGodExpNeeded(2) - 1);
  assert.equal(m.starGods.find(c => c.id === 'body').level, 3, '旧等级超过 3 的实例压到新上限');
  assert.equal(m.starGods.find(c => c.id === 'body').exp, 0);
  const equipped = m.pets.kula.starGods[0];
  assert.ok(equipped && equipped.uid && warsaints.some(c => c.uid === equipped.uid), '旧槽位应指向某一份独立实例');
  assert.equal(AQ.starGodEquippedInfo(m, equipped.uid).petId, 'kula');
  m.starEssence.small = -5;
  const fixed = AQ.migrateSave(m);
  assert.equal(fixed.starGods.length, 4, '重复迁移不会复制星神实例');
  assert.equal(fixed.starEssence.small, 0);
  AQ.addStarEssence(fixed, 'big', 3);
  assert.equal(fixed.starEssence.big, 3);
});

test('存档结构校验与 JSON 往返', () => {
  const g = AQ.createGame('lanlan');
  AQ.grantVictory(g, 1);
  const clone = JSON.parse(JSON.stringify(g));
  assert.equal(AQ.validateSave(clone), true);
  assert.equal(AQ.validateSave({ version: 99 }), false);
  assert.equal(AQ.validateSave(null), false);
  const bad = JSON.parse(JSON.stringify(g));
  bad.pets.kula = { level: 1 };
  assert.equal(AQ.validateSave(bad), false);
});

test('编队：切阵自动把精灵按顺序放进新阵型可用格，最多 5 只', () => {
  const g = AQ.createGame('kula');
  assert.equal(AQ.lineupMembers(g).length, 1);
  AQ.setFormation(g, 'crit');
  assert.equal(g.lineup.formation, 'crit');
  assert.deepEqual(Object.keys(g.lineup.placements), ['2']);
  g.lineup.placements['1'] = 'kula';
  assert.equal(AQ.lineupMembers(g).length, 1);
});

console.log('\n[数值/流程冒烟]');

test('每一章结尾都是单形体 Boss 关，七位首领都只有 1 只', () => {
  const bossStages = AQ.STAGES.filter(s => s.isBossStage).map(s => s.id);
  assert.deepEqual(bossStages, [4, 8, 12, 18, 24, 30, 36]);
  for (const id of bossStages) {
    const stage = AQ.STAGE_BY_ID[id];
    const bosses = stage.enemies.filter(e => e.isBoss);
    assert.equal(bosses.length, 1, 'stage ' + id);
    assert.ok(bosses[0].bossName, 'stage ' + id);
    assert.equal(stage.bossMode, 'solo', 'stage ' + id);
    assert.equal(stage.enemies.length, 1, 'stage ' + id);
  }
  const solo = AQ.STAGE_BY_ID[18];
  const sim = AQ.simulateBattle(AQ.stageBattleSetup(AQ.createGame('kula'), solo), 1, { noRandom: true });
  const boss = sim.initialUnits.find(u => u.isBoss);
  assert.ok(boss);
  assert.equal(boss.name, solo.enemies.find(e => e.isBoss).bossName);
});

test('单形体 Boss 用血量与各章校准的攻击倍率补足 5 打 1，防御/速度不被倍率抬高', () => {
  for (const id of [4, 8, 12, 18, 24, 30, 36]) {
    const stage = AQ.STAGE_BY_ID[id];
    const boss = stage.enemies.find(e => e.isBoss);
    assert.ok(boss.attackScale > 0 && boss.attackScale !== 1, 'stage ' + id + ' 应有独立的攻击倍率');
    assert.ok(boss.superMult > 0, 'stage ' + id + ' 应有独立的超杀倍率');
    const member = AQ.enemyMember(boss);
    const boosted = AQ.statsWithFormation(boss.petId, member, stage.formation);
    const plain = AQ.statsWithFormation(boss.petId, { ...member, attackScale: 1 }, stage.formation);
    const plainHp = AQ.statsWithFormation(boss.petId, { ...member, hpScale: 1 }, stage.formation);
    for (const key of ['patk', 'matk', 'satk']) {
      assert.ok((boosted[key] - plain[key]) * (boss.attackScale - 1) > 0, 'stage ' + id + ' ' + key + ' 应按攻击倍率缩放');
    }
    assert.ok(boss.hpScale > 1 && boosted.hp > plainHp.hp, 'stage ' + id + ' 血量应补足 5 打 1');
    for (const key of ['pdef', 'mdef', 'sdef', 'spd']) assert.equal(boosted[key], plain[key], 'stage ' + id + ' ' + key + ' 不应提高');
  }
});

test('Boss 超杀：没有伤害的改为有伤害，按各自倍率结算且 Boss 不再获得护盾', () => {
  // 第 18 关当当原本是纯护盾超杀：Boss 版本补一段伤害，但不获得护盾。
  const shieldStage = AQ.STAGE_BY_ID[18];
  const shieldSim = AQ.simulateBattle({
    player: { formation: 'block', members: [2, 4, 5, 6, 8].map(slot => member('sagu', slot, 40, { evolved: true })) },
    enemy: { formation: shieldStage.formation, members: shieldStage.enemies.map(AQ.enemyMember) }
  }, 1, { noRandom: true });
  const shieldStep = shieldSim.steps.find(s => s.side === 'enemy' && s.kind === 'super');
  assert.ok(shieldStep, 'Boss 应能放出超杀');
  assert.ok(shieldStep.effects.some(e => e.t === 'damage' && e.sourceId === shieldStep.actorId && e.amount > 0), '当当 Boss 超杀应造成伤害');
  assert.ok(!shieldStep.effects.some(e => e.t === 'shield'), '当当 Boss 超杀不应获得护盾');
  assert.equal(shieldSim.initialUnits.find(u => u.isBoss).shield, 0, 'Boss 开场也没有护盾');

  // 第 4 关撒古特：同一公式算出基础伤害后，再乘该 Boss 的独立超杀倍率。
  const stage = AQ.STAGE_BY_ID[4];
  const sim = AQ.simulateBattle({
    player: { formation: 'block', members: [member('lanlan', 5, 50, { evolved: true })] },
    enemy: { formation: stage.formation, members: stage.enemies.map(AQ.enemyMember) }
  }, 1, { noRandom: true });
  const step = sim.steps.find(s => s.side === 'enemy' && s.kind === 'super');
  assert.ok(step, '第 4 关 Boss 应能放出超杀');
  const hit = step.effects.find(e => e.t === 'damage' && e.sourceId === step.actorId);
  assert.ok(hit && !hit.dodged && hit.amount > 0);
  const boss = sim.initialUnits.find(u => u.id === step.actorId);
  const target = sim.initialUnits.find(u => u.id === hit.targetId);
  const action = AQ.skillOf(boss.petId, boss.evolved).superOp.actions.find(a => a.type === 'damage');
  const skillScale = 1 + 0.10 * (boss.skillLevel - 1);
  const raw = Math.max(1, boss.satk * action.mult * skillScale - target.sdef * 0.45);
  const expected = Math.round(raw * AQ.elementMultiplier(boss.element, target.element) * boss.superMult);
  assert.equal(hit.amount, expected, 'Boss 超杀应按独立倍率结算');

  // 对肉盾的 Boss 超杀额外 ×0.8，给满养成肉盾留出扛住一次超杀的空间。
  const tankSim = AQ.simulateBattle({
    player: { formation: 'block', members: [member('kaise', 5, 50, { evolved: true })] },
    enemy: { formation: stage.formation, members: stage.enemies.map(AQ.enemyMember) }
  }, 1, { noRandom: true });
  const tankStep = tankSim.steps.find(s => s.side === 'enemy' && s.kind === 'super');
  const tankHit = tankStep && tankStep.effects.find(e => e.t === 'damage' && e.sourceId === tankStep.actorId);
  assert.ok(tankHit && !tankHit.dodged, '第 4 关 Boss 应命中肉盾并进入超杀结算');
  const tankBoss = tankSim.initialUnits.find(u => u.id === tankStep.actorId);
  const tankTarget = tankSim.initialUnits.find(u => u.id === tankHit.targetId);
  const tankAction = AQ.skillOf(tankBoss.petId, tankBoss.evolved).superOp.actions.find(a => a.type === 'damage');
  const tankRaw = Math.max(1, tankBoss.satk * tankAction.mult * skillScale - tankTarget.sdef * 0.45);
  const tankExpected = Math.round(tankRaw * AQ.elementMultiplier(tankBoss.element, tankTarget.element) * tankBoss.superMult * 0.8);
  assert.equal(tankHit.amount, tankExpected, 'Boss 超杀对肉盾应享受 ×0.8 的伤害修正');
});

test('布阵拖拽：移动、格间互换、候补替换、非法落点拒绝', () => {
  const g = AQ.createGame('kula');
  AQ.addPet(g, 'baobao', 3);
  AQ.addPet(g, 'lanlan', 3);
  g.lineup.placements = { '2': 'kula', '4': 'baobao' };
  let r = AQ.dropPetOnSlot(g, 'baobao', 5, 4);
  assert.equal(r.action, 'move');
  assert.equal(g.lineup.placements['5'], 'baobao');
  assert.equal(g.lineup.placements['4'], undefined);
  r = AQ.dropPetOnSlot(g, 'baobao', 2, 5);
  assert.equal(r.action, 'swap');
  assert.equal(g.lineup.placements['2'], 'baobao');
  assert.equal(g.lineup.placements['5'], 'kula');
  r = AQ.dropPetOnSlot(g, 'lanlan', 5, null);
  assert.equal(r.action, 'replace');
  assert.equal(g.lineup.placements['5'], 'lanlan');
  assert.equal(Object.values(g.lineup.placements).includes('kula'), false);
  r = AQ.dropPetOnSlot(g, 'baobao', 1, 2);
  assert.equal(r.ok, false);
  assert.equal(g.lineup.placements['2'], 'baobao');
});

test('每个宠物有战斗力；阵型加成计入阵容战力；战斗快照带双方总战力', () => {
  const g = AQ.createGame('kula');
  assert.ok(AQ.petPower('kula', g.pets.kula) > 0);
  const before = AQ.lineupPower(g);
  g.coins = 5000;
  AQ.addStarGod(g, 'warsaint', 1);
  assert.equal(AQ.equipStarGod(g, 'kula', 0, 'warsaint').ok, true);
  assert.ok(AQ.lineupPower(g) > before);
  const stage = AQ.STAGE_BY_ID[1];
  assert.ok(AQ.enemyPowerFor(stage) > 0);
  const sim = AQ.simulateBattle(AQ.stageBattleSetup(g, stage), 3, { noRandom: true });
  const sum = sim.initialUnits.filter(u => u.side === 'player').reduce((a, u) => a + u.power, 0);
  assert.equal(sim.powerTotals.player, sum);
  assert.ok(sim.powerTotals.enemy > 0);
  assert.ok(sim.initialUnits.every(u => u.power > 0));
});

test('极限战斗力：任意三格满级星神都等于极限，学习力只算两项 255', () => {
  const g = AQ.createGame('kula');
  const base = AQ.petPower('kula', g.pets.kula);
  const peak = AQ.maxPetPower('kula');
  assert.ok(peak > base);
  assert.equal(AQ.maxPetPower('kula'), peak, '极限战力可缓存复用');
  const build = AQ.maxPetPowerBuild('kula');
  assert.equal(build.power, peak, '极限配置与极限战力一致');
  assert.equal(AQ.learningTotal(build.learning), AQ.MAX_LEARNING_TOTAL, '极限学习力合计 510');
  assert.ok(AQ.LEARN_KEYS.every(k => (build.learning[k] || 0) <= AQ.MAX_LEARNING_STAT), '极限学习力单项不超过 255');
  assert.equal(AQ.LEARN_KEYS.filter(k => build.learning[k] > 0).length, 2, '510 学习力最多只能拉满两项');
  assert.equal(build.starGods.length, 3);
  assert.equal(new Set(build.starGods.map(god => god.id)).size, 3, '三个星神不能同名');
  assert.ok(build.starGods.every(god => god.level === 3), '星神均为满级');
  const rebuilt = {
    level: build.level, evolved: build.evolved, talents: build.talents,
    learning: build.learning, starGods: build.starGods.map(god => ({ id: god.id, level: god.level }))
  };
  assert.equal(AQ.petPower('kula', rebuilt), peak, '按极限配置重建后应正好达到极限战力');
  assert.equal(build.godPower, 3 * 3 * AQ.STAR_GOD_POWER_PER_LEVEL, '三格满级星神战力按数量等级计');
  assert.equal(build.statPower + build.godPower, peak);
  assert.ok(peak > 15000 && peak < 17000, '初始伙伴属于 T2，满配约 1.6 万: ' + peak);
  const topBuild = AQ.maxPetPowerBuild('nuoya');
  assert.ok(topBuild.power >= 19000 && topBuild.power <= 21000, '五王 T0 满配总战力控制在 2 万左右: ' + topBuild.power);
  const zeroTalents = {}, fullTalents = {};
  AQ.STAT_KEYS.forEach(k => { zeroTalents[k] = 0; fullTalents[k] = 100; });
  const lv = AQ.powerOfStats(AQ.computeStats('nuoya', { level: 100, evolved: true, talents: zeroTalents, learning: {}, starGods: [] }));
  const wt = AQ.powerOfStats(AQ.computeStats('nuoya', { level: 100, evolved: true, talents: fullTalents, learning: {}, starGods: [] }));
  const wl = AQ.powerOfStats(AQ.computeStats('nuoya', { level: 100, evolved: true, talents: fullTalents, learning: topBuild.learning, starGods: [] }));
  const levelPart = lv * AQ.POWER_BASE_SCALE;
  const talentPart = (wt - lv) * AQ.POWER_BASE_SCALE;
  const learnPart = (wl - wt) * AQ.LEARNING_POWER_SCALE;
  assert.ok(Math.abs(levelPart / topBuild.power - 0.50) < 0.01, '等级占比约 50%: ' + (levelPart / topBuild.power));
  assert.ok(Math.abs(talentPart / topBuild.power - 0.20) < 0.01, '天赋占比约 20%: ' + (talentPart / topBuild.power));
  assert.ok(Math.abs(learnPart / topBuild.power - 0.15) < 0.01, '学习力占比约 15%: ' + (learnPart / topBuild.power));
  assert.ok(Math.abs(topBuild.godPower / topBuild.power - 0.15) < 0.01, '星神占比约 15%: ' + (topBuild.godPower / topBuild.power));
  const attackGods = ['warsaint', 'starmoon', 'longlife'].map(id => ({ id, level: 3 }));
  assert.equal(AQ.petPower('kula', { ...rebuilt, starGods: attackGods }), peak, '带加攻星神的三格满级同样达到极限');
  assert.ok(AQ.STAR_GODS.every(god => AQ.starGodPowerBonus([{ id: god.id, level: 3 }]) === 1020), '任意 Lv.3 星神的战力都是 1020');
  assert.equal(AQ.starGodPowerBonus([{ id: 'warsaint', level: 1 }]), 340);
  assert.equal(AQ.starGodPowerBonus([{ id: 'warsaint', level: 2 }]), 680);
  assert.equal(build.godPower, 3060, '三格满级星神共 3060 战力');
  assert.ok(AQ.petPower('kula', { ...rebuilt, starGods: attackGods.slice(0, 2) }) < peak, '少装一格星神达不到极限');
  assert.ok(AQ.petPower('kula', { ...rebuilt, starGods: [{ id: 'warsaint', level: 2 }, { id: 'starmoon', level: 3 }, { id: 'longlife', level: 3 }] }) < peak, '有星神未满级达不到极限');
  for (let a = 0; a < AQ.STAR_GODS.length; a++) {
    for (let b = a + 1; b < AQ.STAR_GODS.length; b++) {
      for (let c = b + 1; c < AQ.STAR_GODS.length; c++) {
        const trio = [AQ.STAR_GODS[a], AQ.STAR_GODS[b], AQ.STAR_GODS[c]].map(god => ({ id: god.id, level: 3 }));
        assert.equal(AQ.petPower('kula', { ...rebuilt, starGods: trio }), peak, '任意三种不同的 Lv.3 星神都达到极限: ' + trio.map(god => god.id).join('+'));
      }
    }
  }
  assert.ok(AQ.PET_ORDER.every(id => {
    const b = AQ.maxPetPowerBuild(id);
    for (const k of AQ.LEARN_KEYS) if ((b.learning[k] || 0) > AQ.MAX_LEARNING_STAT) return false;
    return AQ.learningTotal(b.learning) <= AQ.MAX_LEARNING_TOTAL && AQ.LEARN_KEYS.filter(k => b.learning[k] > 0).length <= 2;
  }), '全部精灵的极限学习力都是合法的两项分配');
  const full = AQ.newPetState('kula', 100, { evolved: true });
  full.talents = {};
  AQ.STAT_KEYS.forEach(k => { full.talents[k] = 100; });
  full.learningCap = AQ.MAX_LEARNING_TOTAL;
  AQ.applyLearningPlan({ pets: { kula: full } }, 'kula');
  full.starGods = [
    { id: 'longlife', level: 3 }, { id: 'warsaint', level: 3 }, { id: 'starmoon', level: 3 }
  ];
  assert.equal(peak, AQ.petPower('kula', full), '任意三格 Lv.3 星神 + 满养成正好等于极限');
  assert.ok(AQ.PET_ORDER.every(id => AQ.maxPetPower(id) > 0));
});

test('官方面板参考与档位：诺亚/修尔按原文，五王+黄金圣龙 T0、梦队/神兽/热门 T1', () => {
  const order = AQ.PET_ORDER.slice().sort((a, b) => AQ.maxPetPower(b) - AQ.maxPetPower(a));
  const rank = { epic: 3, rare: 2, common: 1 };
  for (let i = 1; i < order.length; i++) {
    assert.ok(rank[AQ.PETS[order[i]].rarity] <= rank[AQ.PETS[order[i - 1]].rarity],
      '稀有度不能与极限战力倒挂: ' + order[i - 1] + ' / ' + order[i]);
  }
  assert.equal(new Set(order.map(id => AQ.maxPetPower(id))).size, 80, '80 只精灵的极限战力应各不相同');
  const t0 = ['nuoya', 'xiuer', 'longyan', 'dishi', 'arui', 'shenglong'];
  const t1 = ['chaoneng', 'rexue', 'anhei', 'xingge', 'aixin', 'lianjin', 'duola', 'zhuque',
    'qinglong', 'baihu', 'xuanwu', 'qilin', 'luosa', 'qianniao', 'guiwang', 'xingmiao'];
  for (const a of t0) for (const b of t1) assert.ok(AQ.maxPetPower(a) > AQ.maxPetPower(b), 'T0 必须高于 T1: ' + a + ' ' + b);
  for (const a of t1) for (const id of AQ.PET_ORDER) {
    if (!t0.includes(id) && !t1.includes(id)) assert.ok(AQ.maxPetPower(a) > AQ.maxPetPower(id), 'T1 必须高于 T2: ' + a + ' ' + id);
  }
  const nuoyaBuild = AQ.maxPetPowerBuild('nuoya');
  assert.deepEqual(AQ.computeStats('nuoya', { level: 100, evolved: true, talents: nuoyaBuild.talents, learning: {}, starGods: [] }),
    { hp: 6602, patk: 2636, matk: 9385, pdef: 1496, mdef: 4097, satk: 14328, sdef: 2232, spd: 248 }, '诺亚满级满天赋面板按官方原文');
  const xiuerBuild = AQ.maxPetPowerBuild('xiuer');
  assert.deepEqual(AQ.computeStats('xiuer', { level: 100, evolved: true, talents: xiuerBuild.talents, learning: {}, starGods: [] }),
    { hp: 6116, patk: 6004, matk: 2930, pdef: 1414, mdef: 1947, satk: 14062, sdef: 2000, spd: 298 }, '修尔满级满天赋面板按官方原文');
  assert.ok(AQ.maxPetPower('nuoya') > AQ.maxPetPower('xiuer'), '诺亚面板更强');
  assert.ok(AQ.maxPetPower('chaoneng') > AQ.maxPetPower('kula'), '梦之队应高于初始伙伴');
  assert.ok(AQ.maxPetPower('shenglong') > AQ.maxPetPower('xiaoshi'), '黄金圣龙应高于普通经典');
});

test('第 13 关首通加入的是新伙伴，并自带成长度', () => {
  const g = AQ.createGame('kula');
  const unlock = AQ.STAGE_PET_UNLOCKS[13];
  assert.ok(unlock && unlock.evolved === true && unlock.level > AQ.MAX_LEVEL_BASE);
  assert.equal(AQ.grantVictory(g, 13).unlockedPet.petId, unlock.petId);
  assert.ok(g.pets[unlock.petId]);
  assert.equal(g.pets[unlock.petId].level, unlock.level);
  assert.ok(AQ.petPower(unlock.petId, g.pets[unlock.petId]) > 0);
});

test('商店的伙伴契约可以购买，加入等级随通关数提高', () => {
  const g = AQ.createGame('kula');
  const petItem = AQ.SHOP_ITEMS.find(item => item.kind === 'pet' && !AQ.STARTERS.includes(item.petId) && !AQ.EXTRA_STAGE_UNLOCK_ORDER.includes(item.petId));
  assert.ok(petItem);
  g.coins = petItem.price;
  const res = AQ.buyItem(g, petItem.key);
  assert.equal(res.ok, true);
  assert.ok(g.pets[petItem.petId]);
  assert.equal(g.pets[petItem.petId].level, 3);
  const g2 = AQ.createGame('kula');
  g2.cleared = Array.from({ length: 36 }, (_, i) => i + 1);
  const item2 = AQ.SHOP_ITEMS.find(item => item.kind === 'pet' && item.petId === petItem.petId);
  g2.coins = item2.price;
  const res2 = AQ.buyItem(g2, item2.key);
  assert.equal(res2.ok, true);
  assert.equal(g2.pets[petItem.petId].level, AQ.MAX_LEVEL_EVOLVED);
  assert.equal(g2.pets[petItem.petId].evolved, true);
});

test('三只初始伙伴都能打过第 1 关（20 个随机种子内至少 1 次）', () => {
  for (const starter of AQ.STARTERS) {
    const g = AQ.createGame(starter);
    const setup1 = AQ.stageBattleSetup(g, AQ.STAGE_BY_ID[1]);
    let wins = 0;
    for (let seed = 1; seed <= 20; seed++) {
      if (AQ.simulateBattle(setup1, seed).winner === 'player') wins++;
    }
    assert.ok(wins >= 1, starter + ' should win stage 1 at least once');
  }
});

console.log('\n' + passed + ' tests passed.');
