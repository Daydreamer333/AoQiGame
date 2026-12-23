/*
 * 生成 js/classic_data.js：80 条经典精灵线的完整数据。
 * 输入：
 *   log/roster_spec.json  —— 80 条线、页面、原始系别、定位、分组
 *   log/roster_raw.json   —— 从 100bt 图鉴页解析出的形态名、技能名、特效原文
 *   tools/classic_ops.js  —— 手写的技能动作表（与内核 v2 对应）
 * 运行：
 *   node tools/build_classic_data.js
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const spec = JSON.parse(fs.readFileSync(path.join(root, 'log/roster_spec.json'), 'utf8'));
const raw = JSON.parse(fs.readFileSync(path.join(root, 'log/roster_raw.json'), 'utf8'));
const OPS = require('./classic_ops.js');

const rawById = {};
raw.lines.forEach(l => { rawById[l.id] = l; });

// 原系别 -> 游戏内五属性（火/水/草/光/暗）
const ELEMENT_BY_ORIGIN = {
  '火': 'fire', '龙': 'fire', '美食': 'fire',
  '水': 'water', '冰': 'water',
  '草': 'grass', '土': 'grass', '风': 'grass',
  '光': 'light', '武': 'light', '飞行': 'light', '普通': 'light', '电': 'light', '机械': 'light',
  '暗': 'dark', '超能': 'dark'
};
// 个别精灵按原作气质/配色微调
const ELEMENT_OVERRIDE = {
  shenglong: 'light', qinglong: 'water', xuanwu: 'water', baihu: 'light', qilin: 'light', zhuque: 'fire',
  lanlong: 'water', kasilong: 'water', longyan: 'fire', huahudie: 'grass', guiwang: 'dark', huanxin: 'dark',
  chaoneng: 'dark', nuoya: 'light', xiuer: 'dark', dishi: 'light', xingchen: 'light', mianduoli: 'grass',
  xiaoba: 'grass', jiachong: 'grass', xiaoshi: 'light', baoshiniao: 'light', xinglanlan: 'grass',
  jibingniao: 'water', bingqibu: 'water', bingfeng: 'water', kayagongzhu: 'grass', lanyu: 'light',
  shiwang: 'light', caishen: 'fire', hadisi: 'fire', xingmiao: 'light', kabuqinuo: 'light',
  taige: 'dark', shizhong: 'dark'
};

const VFX_BY_ORIGIN = {
  '火': 'fire', '水': 'water', '草': 'grass', '光': 'light', '暗': 'dark', '电': 'lightning',
  '风': 'wind', '冰': 'ice', '土': 'earth', '武': 'martial', '机械': 'metal', '美食': 'food',
  '龙': 'dragon', '普通': 'normal', '超能': 'psychic', '飞行': 'wind'
};

const PALETTE = {
  fire: ['#e8623c', '#ffb45e', '#ffe4a0', '#5a2028', '#ffe2b0'],
  water: ['#3f9ed8', '#8fdcff', '#e6f9ff', '#1d3f63', '#d9f6ff'],
  grass: ['#5eb45e', '#b8e67c', '#fff2a0', '#234b38', '#e7f6b8'],
  light: ['#e7c060', '#fff0a8', '#fffbe0', '#6d5528', '#fff8d8'],
  dark: ['#66549a', '#b8a3ff', '#ffe08a', '#251c45', '#e5dcff']
};

const STAT_KEYS = ['hp', 'patk', 'matk', 'pdef', 'mdef', 'satk', 'sdef', 'spd'];
// 传说精灵的面板强度：五王 / 梦之队 / 神兽，以及黄金圣龙、星格（用户指定要明显高于普通经典）。
// 稀有度不再写死名单，而是生成后按极限战斗力从高到低重新分档。
const POWER_TIER_MULT = { '五王': 1.25, '梦之队': 1.32, '神兽': 1.16 };
const POWER_TIER_BY_ID = {
  shenglong: 1.45, xingge: 1.25,
  // 肉盾/辅助按定位天生战力偏低，给同队的它们补到同一档
  lianjin: 1.42, duola: 1.42, qilin: 1.34, xuanwu: 1.34
};
const MATK_FALLBACK = new Set([
  'nuoya', 'xiaoyou', 'huanxin', 'anying', 'miqilin', 'chinian', 'huolima', 'kapu', 'lanlong', 'zhuque',
  'aixin', 'anhei', 'xingmiao', 'faerma', 'chaoneng'
]);

const STAT_LABEL = {
  hp: '生命', patk: '物攻', matk: '魔攻', pdef: '物防', mdef: '魔防', satk: '超攻', sdef: '超防', spd: '速度',
  critChance: '暴击率', dodgeChance: '闪避率', blockChance: '格挡率', hitChance: '命中率', critResist: '防暴率',
  damage: '伤害', damageReduce: '减伤', lifesteal: '吸血', thorns: '反伤', healTaken: '受治疗', all: '全属性',
  physicalImmune: '物理免疫'
};
function statLabelText(stat) {
  const list = Array.isArray(stat) ? stat : [stat];
  return list.map(s => STAT_LABEL[s] || s).join('、');
}
const TARGET_LABEL = {
  laneFront: '同路最靠前的敌人', laneAll: '同路全体敌人', allEnemies: '全体敌人', randomEnemy: '随机敌人',
  lowestHpEnemy: '生命比例最低的敌人', highestHpEnemy: '生命比例最高的敌人', enemyRow: '横向一排的敌人',
  self: '自身', allAllies: '全体友方', laneAllies: '同路友方', lowestHpAllies: '生命比例最低的友方',
  randomAlly: '随机友方', otherAllies: '其他友方', hitTarget: '目标'
};
const DOT_LABEL = { poison: '中毒', burn: '烧伤', frost: '冻伤', pain: '痛苦', dark: '暗蚀' };
const STATUS_LABEL = { poison: '中毒', burn: '烧伤', stun: '眩晕', seal: '超杀封印' };

function targetText(action) {
  let t = TARGET_LABEL[action.target] || TARGET_LABEL.laneFront;
  if (action.target === 'randomEnemy') t = '随机 ' + (action.count || 1) + ' 名敌人';
  if (action.target === 'lowestHpAllies') t = '生命比例最低的 ' + (action.count || 1) + ' 名友方';
  if (action.target === 'randomAlly') t = '随机 ' + (action.count || 1) + ' 名友方';
  return t;
}
function turnsText(turns) {
  if (turns == null) turns = 2;
  if (turns === 0) return '持续整场';
  return '持续 ' + turns + ' 回合';
}
function chanceText(chance) {
  if (chance == null || chance >= 1) return '';
  return '（' + Math.round(chance * 100) + '% 概率）';
}
function condText(cond) {
  if (!cond) return '';
  const parts = [];
  if (cond.allyElement) parts.push('己阵' + ({ fire: '火', water: '水', grass: '草', light: '光', dark: '暗' }[cond.allyElement] || cond.allyElement) + '系精灵 ≥ ' + (cond.min || 1) + ' 只');
  if (cond.allyOrigin) parts.push('己阵' + cond.allyOrigin + '系精灵 ≥ ' + (cond.min || 1) + ' 只');
  if (cond.allyTeam) parts.push('己阵' + cond.allyTeam + '成员 ≥ ' + (cond.min || 1) + ' 只');
  if (cond.enemyElement) parts.push('敌方有' + ({ fire: '火', water: '水', grass: '草', light: '光', dark: '暗' }[cond.enemyElement] || cond.enemyElement) + '系精灵');
  if (cond.enemyOrigin) parts.push('敌方有' + cond.enemyOrigin + '系精灵');
  if (cond.enemyTeam) parts.push('敌方有' + cond.enemyTeam + '成员');
  if (cond.selfOnlyAlive) parts.push('己方仅剩自身');
  if (cond.allyCountAtLeast) parts.push('己方存活 ≥ ' + cond.allyCountAtLeast + ' 只');
  if (cond.enemyCountAtLeast) parts.push('敌方存活 ≥ ' + cond.enemyCountAtLeast + ' 只');
  if (cond.selfHpBelow != null) parts.push('自身生命低于 ' + Math.round(cond.selfHpBelow * 100) + '%');
  if (cond.targetHpBelow != null) parts.push('目标生命低于 ' + Math.round(cond.targetHpBelow * 100) + '%');
  if (cond.hasBuff) parts.push('拥有' + ({ star: '星辉', wind: '聚灵' }[cond.hasBuff] || cond.hasBuff) + '状态');
  if (cond.targetHasDot) parts.push('目标处于持续伤害状态');
  if (cond.targetStatus === 'stun') parts.push('目标眩晕');
  if (cond.targetStatus === 'seal') parts.push('目标被封印超杀');
  return parts.join('且');
}

function describeAction(a) {
  const target = targetText(a);
  const cond = condText(a.cond);
  const prefix = cond ? '若' + cond + '，' : '';
  switch (a.type) {
    case 'damage': {
      const statLabel = a.stat === 'satk' ? '超攻' : (a.stat === 'patk' ? '物攻' : (a.stat === 'matk' ? '魔攻' : '攻击'));
      let s = prefix + '对' + target + '造成 ' + Math.round((a.mult == null ? 1 : a.mult) * 100) + '% ' + statLabel + '伤害';
      if (a.hits > 1) s += '（' + a.hits + ' 段）';
      if (a.ignoreDef) s += '，无视 ' + Math.round(a.ignoreDef * 100) + '% 防御';
      if (a.guaranteedCrit) s += '，必定暴击';
      else if (a.critBonus) s += '，暴击率 +' + Math.round(a.critBonus * 100) + '%';
      if (a.cannotBlock) s += '，无视格挡';
      if (a.instakill) s += '，有 ' + Math.round(a.instakill * 100) + '% 概率一击必杀（Boss 免疫）';
      if (a.execute) s += '，目标生命低于 ' + Math.round(a.execute.threshold * 100) + '% 时伤害 ×' + a.execute.mult;
      if (a.lifesteal) s += '，回复造成伤害的 ' + Math.round(a.lifesteal * 100) + '%';
      if (a.bonusIf) s += '，' + condText(a.bonusIf) + '时伤害 ×' + (a.bonusIf.mult || 1);
      if (a.bonusVs) s += '，对' + (STATUS_LABEL[a.bonusVs.status] || a.bonusVs.status) + '目标伤害 ×' + (a.bonusVs.mult || 1);
      if (a.onHit && a.onHit.length) s += '，并' + a.onHit.map(describeAction).join('，');
      if (a.selfOnHit && a.selfOnHit.length) s += '，同时' + a.selfOnHit.map(describeAction).join('，');
      return s;
    }
    case 'heal': {
      let s = prefix + '治疗' + target;
      const parts = [];
      if (a.satkMult) parts.push('超攻 ×' + Math.round(a.satkMult * 100) + '%');
      if (a.hpPct) parts.push('目标最大生命 ' + Math.round(a.hpPct * 100) + '%');
      if (a.flat) parts.push(a.flat + ' 点');
      s += parts.length ? '：' + parts.join(' + ') : '';
      if (a.chance != null && a.chance < 1) s += chanceText(a.chance);
      return s;
    }
    case 'shield': {
      let s = prefix + '为' + target + '提供最大生命 ' + Math.round((a.hpPct || 0) * 100) + '% 的护盾';
      if (a.satkMult) s += '（另加超攻 ×' + Math.round(a.satkMult * 100) + '%）';
      return s;
    }
    case 'buff':
    case 'debuff': {
      const neg = (a.pct || 0) < 0 || (a.flat || 0) < 0;
      const verb = neg ? '降低' : '提升';
      const stat = statLabelText(a.stat);
      let s = prefix + '使' + target + verb + stat + ' ' + Math.abs(Math.round((a.pct || 0) * 100)) + '%';
      if (a.flat) s += (a.flat > 0 ? '+' : '') + a.flat;
      s += '，' + turnsText(a.turns);
      if (a.maxStacks) s += '（最多叠加 ' + a.maxStacks + ' 层）';
      if (a.chance != null && a.chance < 1) s += chanceText(a.chance);
      if (a.stat === 'physicalImmune') {
        s = prefix + '使' + target + '获得物理免疫（免疫物攻伤害），' + turnsText(a.turns) + (a.chance != null && a.chance < 1 ? chanceText(a.chance) : '');
      }
      return s;
    }
    case 'dot': {
      let s = prefix + '使' + target + (DOT_LABEL[a.kind] || '持续伤害') + '：每回合受到 ' + Math.round((a.pctAtk || 0.3) * 100) + '% 超攻的持续伤害，' + turnsText(a.turns);
      if (a.chance != null && a.chance < 1) s += chanceText(a.chance);
      return s;
    }
    case 'stun':
      return prefix + '使' + target + '眩晕 ' + (a.turns || 1) + ' 回合' + chanceText(a.chance);
    case 'seal':
      return prefix + '使' + target + '超杀封印 ' + (a.turns || 1) + ' 回合（无法释放超杀）' + chanceText(a.chance);
    case 'confuse':
      return prefix + '使' + target + '迷惑 ' + (a.turns || 1) + ' 回合（下一次行动攻击队友）' + chanceText(a.chance);
    case 'rage':
      return prefix + (a.amount >= 0 ? '使' : '使') + target + '气势 ' + (a.amount >= 0 ? '+' : '') + a.amount + chanceText(a.chance);
    case 'cleanse':
      return prefix + '净化' + target + '的持续伤害、控制与减益';
    default:
      return '';
  }
}

function describeSkill(actions, kind, atkLabel) {
  const parts = (actions || []).map(a => {
    if (a.type === 'damage' && !a.stat) {
      // 让描述更贴近实际：普攻按物攻/魔攻，超杀按超攻
      const copy = Object.assign({}, a, { stat: kind === 'super' ? 'satk' : (atkLabel === '魔攻' ? 'matk' : 'patk') });
      return describeAction(copy);
    }
    return describeAction(a);
  }).filter(Boolean);
  return parts.join('；') + '。';
}

function describePassive(p) {
  if (!p) return '';
  const parts = [];
  const t = p.triggers || {};
  const f = p.flags || {};
  if (t.start && t.start.length) parts.push('开场' + t.start.map(describeAction).join('，'));
  if (t.turnStart && t.turnStart.length) parts.push('每回合开始时' + t.turnStart.map(describeAction).join('，'));
  if (t.afterNormal && t.afterNormal.length) parts.push('普攻后' + t.afterNormal.map(describeAction).join('，'));
  if (t.afterSuper && t.afterSuper.length) parts.push('超杀后' + t.afterSuper.map(describeAction).join('，'));
  if (t.onDamaged && t.onDamaged.length) parts.push('受到伤害后' + t.onDamaged.map(describeAction).join('，'));
  if (t.onDeath && t.onDeath.length) parts.push('阵亡时' + t.onDeath.map(describeAction).join('，'));
  if (f.lethalSave) parts.push('每场战斗首次受到致命伤害时，保留 1 点生命');
  if (f.revive) parts.push('每场战斗首次阵亡时，以 ' + Math.round((f.revive.hpPct || 0.5) * 100) + '% 生命复活');
  if (f.damageCap) parts.push('单次受到的伤害不超过自身最大生命的 ' + Math.round(f.damageCap * 100) + '%');
  if (f.absorb) parts.push('受到的伤害降低 ' + Math.round(f.absorb.pct * 100) + '%，并将吸收量永久转化为自身' + statLabelText(f.absorb.stat || 'patk') + '（可叠加）');
  if (f.thorns) parts.push('受到普攻时反弹 ' + Math.round(f.thorns.normalPct * 100) + '% 伤害，被暴击时反弹 ' + Math.round(f.thorns.critPct * 100) + '% 伤害');
  if (f.immuneNegative) parts.push('免疫负面效果');
  if (f.superTakenMult) parts.push('受到超杀伤害降低 ' + Math.round((1 - f.superTakenMult) * 100) + '%');
  if (f.firstHitMult) parts.push('每场战斗首次受到实际伤害时，该次伤害降低 ' + Math.round((1 - f.firstHitMult) * 100) + '%');
  if (f.healTakenMult) parts.push('受到的治疗效果提高 ' + Math.round((f.healTakenMult - 1) * 100) + '%');
  if (!parts.length) parts.push('没有额外的常驻效果');
  return parts.join('；') + '。';
}

function makeStats(role, atkType) {
  let base, growth;
  if (role === 'attacker') {
    base = { hp: 500, patk: 35, matk: 35, pdef: 62, mdef: 62, satk: 136, sdef: 62, spd: 94 };
    growth = { hp: 32, patk: 2, matk: 2, pdef: 4, mdef: 4, satk: 10.2, sdef: 4, spd: 3.0 };
    base[atkType] = 160; growth[atkType] = 14;
  } else if (role === 'tank') {
    base = { hp: 720, patk: 35, matk: 35, pdef: 100, mdef: 90, satk: 114, sdef: 86, spd: 66 };
    growth = { hp: 49, patk: 2, matk: 2, pdef: 6.5, mdef: 6, sdef: 6, satk: 8.2, spd: 1.9 };
    base[atkType] = 100; growth[atkType] = 7;
  } else if (role === 'support') {
    base = { hp: 540, patk: 32, matk: 118, pdef: 66, mdef: 82, satk: 155, sdef: 74, spd: 92 };
    growth = { hp: 35, patk: 2, matk: 10, pdef: 4, mdef: 5, satk: 12, sdef: 5, spd: 2.8 };
  } else {
    base = { hp: 570, patk: 32, matk: 130, pdef: 68, mdef: 82, satk: 148, sdef: 74, spd: 88 };
    growth = { hp: 37, patk: 2, matk: 10.5, pdef: 4, mdef: 5, satk: 11.5, sdef: 5, spd: 2.8 };
  }
  return { base, growth };
}

function makeLearningPlan(role, atkType) {
  const plan = { hp: 0, patk: 0, matk: 0, pdef: 0, mdef: 0, satk: 0, sdef: 0 };
  if (role === 'attacker') {
    if (atkType === 'matk') { plan.matk = 255; plan.satk = 255; }
    else { plan.patk = 255; plan.satk = 255; }
  } else if (role === 'tank') {
    plan.hp = 255;
    if (atkType === 'patk') plan.pdef = 255; else plan.mdef = 255;
  } else {
    plan.hp = 255; plan.satk = 255;
  }
  return plan;
}

function jitterSeed(id, key) {
  let h = 2166136261 >>> 0;
  const s = id + ':' + key;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function seeded(id, key, i) {
  let a = (jitterSeed(id, key) + i * 0x9E3779B9) >>> 0;
  a = Math.imul(a ^ (a >>> 16), 0x85EBCA6B) >>> 0;
  a = Math.imul(a ^ (a >>> 13), 0xC2B2AE35) >>> 0;
  return ((a ^ (a >>> 16)) >>> 0) / 4294967296;
}

function buildPet(line, index) {
  const rawLine = rawById[line.id];
  if (!rawLine) throw new Error('缺少原始数据: ' + line.id);
  const ops = OPS[line.id];
  if (!ops) throw new Error('缺少技能动作: ' + line.id);
  const element = ELEMENT_OVERRIDE[line.id] || ELEMENT_BY_ORIGIN[line.originElement] || 'light';
  const vfx = VFX_BY_ORIGIN[line.originElement] || 'normal';
  const rawBaseType = (rawLine.base && rawLine.base.normalType) || '';
  const rawEvoType = (rawLine.evolved && rawLine.evolved.normalType) || '';
  let atkType;
  if (rawBaseType.includes('魔攻') || rawEvoType.includes('魔攻')) atkType = 'matk';
  else if (rawBaseType.includes('物攻') || rawEvoType.includes('物攻')) atkType = 'patk';
  else if (MATK_FALLBACK.has(line.id) || line.role === 'support' || line.role === 'control') atkType = 'matk';
  else atkType = 'patk';
  let motion;
  if (atkType === 'matk') motion = line.role === 'support' ? 'support' : 'magic';
  else motion = (line.originElement === '射击' || line.originElement === '飞行') ? 'ranged' : 'melee';
  if (line.role === 'support' && atkType === 'patk') motion = 'support';

  const { base, growth } = makeStats(line.role, atkType);
  const tierMult = POWER_TIER_BY_ID[line.id] || POWER_TIER_MULT[line.group] || 1;
  const pal = PALETTE[element] || PALETTE.light;
  const look = { primary: pal[0], secondary: pal[1], accent: pal[2], dark: pal[3], belly: pal[4] };

  function makeForm(formRaw, formOps, evolved) {
    if (!formRaw) return null;
    const normalActions = formOps.normal.actions;
    const superActions = formOps.super.actions;
    const passive = formOps.passive || { name: '余温', flags: {}, triggers: {} };
    const triggers = Object.assign({}, passive.triggers || {});
    ['start', 'turnStart', 'afterNormal', 'afterSuper', 'onDamaged', 'onDeath'].forEach(k => {
      if (Array.isArray(passive[k]) && passive[k].length) triggers[k] = passive[k];
    });
    const normalDesc = describeSkill(normalActions, 'normal', atkType === 'patk' ? '物攻' : '魔攻');
    const superDesc = describeSkill(superActions, 'super', '超攻');
    return {
      name: evolved ? line.evolvedName : line.baseName,
      normalName: formRaw.normalName,
      superName: formRaw.superName,
      passiveName: passive.name || '特性',
      normalDesc,
      superDesc,
      passiveDesc: describePassive(passive),
      normalOp: { actions: normalActions },
      superOp: { actions: superActions },
      passiveOp: { name: passive.name || '特性', triggers, flags: passive.flags || {} },
      originNormalEffect: formRaw.normalEffect || '',
      originSuperEffect: formRaw.superEffect || ''
    };
  }

  const forms = [makeForm(rawLine.base, ops.base, false)];
  let evolvedForm = null;
  if (line.evolvedName && rawLine.evolved) {
    evolvedForm = makeForm(rawLine.evolved, ops.evo || ops.base, true);
    forms.push(evolvedForm);
  }
  // 进化形态面板：基础 ×1.35 的规则由 computeStats 的 evolutionMultiplier 负责；
  // 这里只给单形态精灵一个“已是最终形态”的等效倍率（见 core 的 noEvolution）。

  const baseStats = {}, growthStats = {};
  Object.keys(base).forEach((k, i) => {
    const j = 0.97 + seeded(line.id, 'base', i) * 0.06;
    baseStats[k] = Math.round(base[k] * j * tierMult);
    growthStats[k] = Math.round(growth[k] * j * tierMult * 100) / 100;
  });

  const chain = (rawLine.chain || []).map(c => ({
    name: c.name, normalName: c.normalName, superName: c.superName,
    normalEffect: c.normalEffect || '', superEffect: c.superEffect || ''
  }));
  const origin = rawLine.base ? { normalEffect: rawLine.base.normalEffect || '', superEffect: rawLine.base.superEffect || '' } : {};
  const originEvo = rawLine.evolved ? { normalEffect: rawLine.evolved.normalEffect || '', superEffect: rawLine.evolved.superEffect || '' } : null;

  const flavor = line.group === '初始三主宠'
    ? '奥奇大陆的初始伙伴，陪伴小奥奇踏上冒险的经典精灵。'
    : (line.group === '梦之队' ? '梦之队成员，守护梦之岛的经典伙伴。'
      : (line.group === '五王' ? '五王之一，奥奇大陆的传说精灵。'
        : (line.group === '神兽' ? '神兽团队成员，镇守一方的远古神兽。'
          : '奥奇大陆早期的经典精灵，原系' + line.originElement + '。')));

  return {
    id: line.id,
    group: line.group,
    name: line.baseName,
    evolvedName: line.evolvedName || line.baseName,
    noEvolution: !evolvedForm,
    element,
    originElement: line.originElement,
    role: line.role,
    atkType,
    rarity: 'rare',
    motion,
    vfx,
    flavor,
    look,
    base: baseStats,
    growth: growthStats,
    learningPlan: makeLearningPlan(line.role, atkType),
    forms,
    chain,
    originEffects: { base: origin, evolved: originEvo },
    art: 'assets/pets/' + line.id + '_base.png',
    artEvolved: evolvedForm ? 'assets/pets/' + line.id + '_evolved.png' : '',
    sources: (rawLine.sourceUrls || []).slice(),
    shopPrice: 0,
    // 兼容旧字段
    normalName: forms[0].normalName,
    superName: forms[0].superName,
    passiveName: forms[0].passiveName,
    normalDesc: forms[0].normalDesc,
    superDesc: forms[0].superDesc,
    passiveDesc: forms[0].passiveDesc,
    normalOp: forms[0].normalOp,
    superOp: forms[0].superOp,
    passiveOp: forms[0].passiveOp
  };
}

const roster = spec.map((line, i) => buildPet(line, i));

// 与 core 的 maxPetPower 相同的口径：Lv.100 最终形态 × 八项天赋 100 × 推荐学习力 510 × 星神 3,060。
// 构建期只用它给稀有度排序，不写回存档。
function estimateMaxPower(p) {
  function powerWithLearning(withLearning) {
    const stats = {};
    STAT_KEYS.forEach(k => {
      const raw = (p.base[k] + p.growth[k] * 99) * 1.4 * 1.35;
      const learn = withLearning ? (p.learningPlan[k] || 0) : 0;
      stats[k] = Math.max(1, Math.round(raw + learn));
    });
    return Math.round(
      stats.hp * 0.25 + stats.patk + stats.matk + stats.satk +
      (stats.pdef + stats.mdef + stats.sdef) * 0.6 + stats.spd * 2
    );
  }
  const basePower = powerWithLearning(false);
  const learnPower = powerWithLearning(true);
  return Math.round(basePower * 1.33 + (learnPower - basePower) * 6) + 3 * 3 * 340;
}
const rarityRank = roster.map((p, i) => ({ i, power: estimateMaxPower(p) }))
  .sort((a, b) => b.power - a.power || a.i - b.i);
rarityRank.forEach((row, rank) => { roster[row.i].rarity = rank < 38 ? 'epic' : (rank < 65 ? 'rare' : 'common'); });
roster.forEach((p, i) => {
  p.shopPrice = Math.round(360 + (p.rarity === 'epic' ? 600 : p.rarity === 'rare' ? 260 : 0) + i * 8);
});
const data = {
  generatedAt: new Date().toISOString(),
  source: '奥奇传说早期页游图鉴（100bt.com 精灵大全）',
  note: '形态名、技能名与特效原文来自 100bt 早期图鉴页；数值、五属性映射与技能动作由本作规则适配。',
  starters: ['kula', 'baobao', 'lanlan'],
  roster
};

const out = '/* 自动生成：node tools/build_classic_data.js；请改 tools/classic_ops.js 或 log/roster_raw.json 后重新生成。 */\n' +
  '(function (root, factory) {\n' +
  '  const data = factory();\n' +
  '  if (typeof module === \'object\' && module.exports) module.exports = data;\n' +
  '  root.AQ_CLASSIC = data;\n' +
  '})(typeof globalThis !== \'undefined\' ? globalThis : this, function () {\n' +
  '  \'use strict\';\n' +
  '  return ' + JSON.stringify(data, null, 1) + ';\n' +
  '});\n';
fs.writeFileSync(path.join(root, 'js/classic_data.js'), out, 'utf8');
console.log('generated js/classic_data.js:', roster.length, 'lines,', roster.reduce((s, p) => s + p.forms.length, 0), 'forms,', Math.round(out.length / 1024) + 'KB');

// 同步一份轻量审阅表
const md = ['# 经典精灵技能动作审阅表', '', '| 线 | 分组 | 形态 | 普攻 | 超杀 | 被动 |', '|---|---|---|---|---|---|'];
roster.forEach(p => {
  p.forms.forEach((f, i) => {
    md.push('| ' + p.id + ' | ' + p.group + ' | ' + f.name + ' | ' + f.normalName + '：' + f.normalDesc + ' | ' + f.superName + '：' + f.superDesc + ' | ' + f.passiveName + '：' + f.passiveDesc + ' |');
  });
});
fs.writeFileSync(path.join(root, 'log/skills_review.md'), md.join('\n'), 'utf8');
console.log('wrote log/skills_review.md');
