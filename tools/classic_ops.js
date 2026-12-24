/*
 * 《微光驯灵录》经典精灵技能动作表。
 * 技能名、形态名与特效原文来自 100bt 奥奇传说早期图鉴页（见 log/roster_spec.json 与 log/mine_raw.txt）。
 * 这里把原版特效翻译成战斗内核 v2 的 actions / triggers / flags。
 * 所有精灵都保留“普攻 + 超杀 + 被动（特性）”三栏；原版没有单独被动栏的精灵，
 * 其特性从原技能特效中提炼（例如“藤之守护”“浴火重生”“不死小强”）。
 */
'use strict';

const dmg = (target, mult, extra) => Object.assign({ type: 'damage', target, mult }, extra || {});
const n = (extra) => dmg('laneFront', 1.0, extra);
const s = (mult, extra) => dmg('laneFront', mult, extra);
const rowAll = (mult, extra) => dmg('enemyRow', mult, extra);
const laneAll = (mult, extra) => dmg('laneAll', mult, extra);
const allEnemies = (mult, extra) => dmg('allEnemies', mult, extra);
const randomEnemies = (count, mult, extra) => dmg('randomEnemy', mult, Object.assign({ count }, extra || {}));
const lowestEnemy = (mult, extra) => dmg('lowestHpEnemy', mult, extra);
const buff = (target, stat, pct, turns, extra) => Object.assign({ type: 'buff', target, stat, pct, turns }, extra || {});
const deb = (target, stat, pct, turns, extra) => Object.assign({ type: 'debuff', target, stat, pct: -Math.abs(pct), turns }, extra || {});
const dot = (target, kind, pctAtk, turns, extra) => Object.assign({ type: 'dot', target, kind, pctAtk, turns }, extra || {});
const stun = (target, turns, chance, extra) => Object.assign({ type: 'stun', target, turns, chance }, extra || {});
const seal = (target, turns, chance, extra) => Object.assign({ type: 'seal', target, turns, chance }, extra || {});
const confuse = (target, turns, chance, extra) => Object.assign({ type: 'confuse', target, turns, chance }, extra || {});
const rage = (target, amount, extra) => Object.assign({ type: 'rage', target, amount }, extra || {});
const heal = (target, satkMult, hpPct, extra) => Object.assign({ type: 'heal', target, satkMult, hpPct }, extra || {});
const shield = (target, hpPct, extra) => Object.assign({ type: 'shield', target, hpPct }, extra || {});
const cleanse = (target, extra) => Object.assign({ type: 'cleanse', target }, extra || {});
const stealPct = (target, stat, pct, extra) => Object.assign({ type: 'steal', target, stat, pct }, extra || {});
const stealFlat = (target, stat, flat, extra) => Object.assign({ type: 'steal', target, stat, flat }, extra || {});
const copyBuff = (target, extra) => Object.assign({ type: 'copyBuff', target }, extra || {});
const convert = (from, to, pct, extra) => Object.assign({ type: 'convert', target: 'self', from, to, pct }, extra || {});
const setState = (state, extra) => Object.assign({ type: 'state', target: 'self', state }, extra || {});
const addCounter = (name, amount, extra) => Object.assign({ type: 'counter', target: 'self', name, amount }, extra || {});
const growHp = (flat, extra) => Object.assign({ type: 'growHp', target: 'self', flat }, extra || {});
const absorbPool = (amount, stat, extra) => Object.assign({ type: 'absorbPool', target: 'self', amount, stat: stat || 'patk' }, extra || {});
const aoyi = (name, pct) => buff('self', 'all', pct, 0, {
  maxStacks: 1,
  desc: '触发奥义·' + name + '：全属性提升 ' + Math.round(pct * 100) + '%（持续整场，不叠加）'
});
const zhenyan = (amount) => addCounter('zhenyan', amount, {
  max: 6,
  desc: '进入真炎状态并叠加 ' + amount + ' 层（最多 6 层：共吸收 12000 点伤害、烧伤对手 7200 点生命）',
  then: [
    shield('self', 0, { flat: 2000 * amount }),
    dot('hitTarget', 'burn', 0, 1, { dmgByCounter: { name: 'zhenyan', per: 1200 } })
  ]
});

// 常见特性（原版没有独立被动栏，从技能描述提炼；名称沿用原版设定）
const P = {
  lethalSave: (name) => ({ name: name || '藤之守护', flags: { lethalSave: true } }),
  revive: (name, hpPct) => ({ name: name || '浴火重生', flags: { revive: { hpPct: hpPct || 0.5 } } }),
  thorns: (name, normalPct, critPct) => ({ name: name || '荆棘玄甲', flags: { thorns: { normalPct: normalPct == null ? 0.3 : normalPct, critPct: critPct == null ? 1.2 : critPct } } }),
  damageCap: (name, cap) => ({ name: name || '不死小强', flags: { damageCap: cap || 0.9 } }),
  absorb: (name, pct, stat) => ({ name: name || '神圣麒麟破', flags: { absorb: { pct: pct == null ? 0.3 : pct, stat: stat || 'patk' } } }),
  immuneNegative: (name) => ({ name: name || '圣光庇护', flags: { immuneNegative: true } }),
  firstHit: (name, mult) => ({ name: name || '暗幕', flags: { firstHitMult: mult == null ? 0.7 : mult } }),
  superTaken: (name, mult) => ({ name: name || '余温', flags: { superTakenMult: mult == null ? 0.85 : mult } }),
  healTaken: (name, mult) => ({ name: name || '新绿', flags: { healTakenMult: mult == null ? 1.2 : mult } })
};

const OPS = {
  // ===================== 初始三主宠 =====================
  kula: {
    base: {
      normal: { actions: [n()] },
      super: { actions: [s(2.2, { onHit: [dot('hitTarget', 'poison', 0.25, 2)] })] },
      passive: P.lethalSave('藤之守护')
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 })] },
      super: { actions: [s(2.6, { onHit: [dot('hitTarget', 'poison', 0.4, 3)] })] },
      passive: P.lethalSave('藤之守护')
    }
  },
  baobao: {
    base: {
      normal: { actions: [n()] },
      super: { actions: [s(2.2, { onHit: [dot('hitTarget', 'burn', 0.25, 2)] })] },
      passive: { name: '爆裂', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 })] },
      super: { actions: [s(2.6, { onHit: [dot('hitTarget', 'burn', 0.4, 3)] })] },
      passive: { name: '爆裂', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.12, 0)] }
    }
  },
  lanlan: {
    base: {
      normal: { actions: [n(), heal('lowestHpAllies', 0.35, 0.02)] },
      super: { actions: [s(2.0, { onHit: [stun('hitTarget', 1, 0.3), dot('hitTarget', 'frost', 0.2, 2)] })] },
      passive: { name: '浪花护体', triggers: {}, flags: {}, start: [shield('self', 0.12)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), heal('lowestHpAllies', 0.45, 0.03)] },
      super: { actions: [s(2.4, { onHit: [stun('hitTarget', 1, 0.4), dot('hitTarget', 'frost', 0.3, 3)] })] },
      passive: { name: '浪花护体', triggers: {}, flags: {}, start: [shield('self', 0.16)] }
    }
  },

  // ===================== 梦之队 =====================
  rexue: {
    base: {
      normal: { actions: [n()] },
      super: { actions: [s(2.3, { lifesteal: 0.2 }), buff('self', 'all', 0.12, 2)] },
      passive: P.revive('浴火重生', 0.5)
    },
    evo: {
      normal: { actions: [n({ mult: 1.08 }), aoyi('不败战神', 0.15)] },
      super: { actions: [s(2.6), aoyi('不败战神', 0.15), setState('undefeated', { desc: '进入不败战神状态：濒死时立刻恢复满血（每场战斗一次）' })] },
      passive: { name: '不败战神', triggers: {}, flags: {} }
    }
  },
  aixin: {
    base: {
      normal: { actions: [n(), heal('lowestHpAllies', 0.6, 0.03)] },
      super: { actions: [heal('allAllies', 0.9, 0.06), shield('allAllies', 0.08)] },
      passive: { name: '守护天使', triggers: { turnStart: [heal('lowestHpAllies', 0.35, 0.03)] }, flags: { healTakenMult: 1.2 } }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), aoyi('守护天使', 0.15)] },
      super: { actions: [s(2.4), aoyi('守护天使', 0.15), heal('allAllies', 0.8, 0.05, { tagFilter: 'aoyiDream' }), buff('allAllies', 'damageReduce', 0.15, 2, { tagFilter: 'aoyiDream' })] },
      passive: { name: '守护天使', triggers: {}, flags: {} }
    }
  },
  lianjin: {
    base: {
      normal: { actions: [n(), shield('self', 0.06)] },
      super: { actions: [s(2.0), deb('hitTarget', ['pdef', 'mdef', 'sdef'], 0.15, 2), buff('self', ['pdef', 'mdef', 'sdef'], 0.15, 2), shield('self', 0.15)] },
      passive: { name: '百炼金刚', triggers: {}, flags: {}, start: [buff('self', 'pdef', 0.15, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), aoyi('百炼金刚', 0.15)] },
      super: { actions: [s(2.3, { onHit: [stealPct('hitTarget', ['pdef', 'mdef', 'sdef'], 0.3)] }), aoyi('百炼金刚', 0.15)] },
      passive: { name: '百炼金刚', triggers: {}, flags: {} }
    }
  },
  anhei: {
    base: {
      normal: { actions: [n(), deb('hitTarget', 'damageReduce', 0.1, 2, { chance: 0.5 })] },
      super: { actions: [s(2.4, { lifesteal: 0.2 })] },
      passive: { name: '灵魂汲取', triggers: { afterSuper: [heal('self', 0.4, 0.06)] }, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [deb('hitTarget', 'damageReduce', 0.2, 2, { chance: 0.5, desc: '令目标受到的伤害加深 20%，持续 2 回合' })] }), aoyi('死神翱翔', 0.15)] },
      super: { actions: [s(2.5, { target: 'laneFront', targetIf: { cond: { allyTag: 'aoyiDream', min: 3 }, target: 'enemyRow' } }), aoyi('死神翱翔', 0.15), buff('self', ['matk', 'satk'], 0.3, 2)] },
      passive: { name: '死神翱翔', triggers: {}, flags: {} }
    }
  },
  duola: {
    base: {
      normal: { actions: [n(), shield('self', 0.06)] },
      super: { actions: [s(1.8), shield('allAllies', 0.1), buff('self', ['pdef', 'mdef'], 0.15, 2)] },
      passive: { name: '钢铁意志', triggers: {}, flags: {}, start: [shield('self', 0.15)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), aoyi('钢铁意志', 0.15), heal('self', 0, 0.4)] },
      super: { actions: [s(2.4), aoyi('钢铁意志', 0.15), heal('self', 0, 0.4), setState('steelWill', { turns: 2, data: { healPct: 0.2 }, desc: '进入钢铁战甲状态：受到的所有伤害降低 50%，被攻击后回复 20% 最大生命（持续 2 回合）' })] },
      passive: { name: '钢铁意志', triggers: {}, flags: {} }
    }
  },
  chaoneng: {
    base: {
      normal: { actions: [n()] },
      super: { actions: [s(2.4, { cannotBlock: true }), buff('self', 'critChance', 0, 2, { flat: 0.4 })] },
      passive: { name: '超能', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), aoyi('超梦归来', 0.3)] },
      super: { actions: [s(2.7, { guaranteedCrit: true, cannotBlock: true })] },
      passive: { name: '超梦归来', triggers: { turnStart: [buff('self', 'critChance', 0, 0, { flat: 0.35, maxStacks: 2, flatCap: 0.6, desc: '提升自身暴击率 35%，最多叠加到 60%' })] }, flags: {} }
    }
  },

  // ===================== 五王 =====================
  nuoya: {
    base: {
      normal: { actions: [n(), buff('self', 'matk', 0.2, 2, { chance: 0.8 })] },
      super: { actions: [randomEnemies(1, 2.5)] },
      passive: { name: '星之印记', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n()] },
      super: { actions: [randomEnemies(1, 2.6)] },
      passive: { name: '星之印记', triggers: { turnStart: [buff('self', 'matk', 0.1, 0), buff('self', 'hitChance', 0, 0, { flat: 0.08 })] }, flags: {} }
    }
  },
  xiuer: {
    base: {
      normal: { actions: [buff('self', 'patk', 0.15, 2, { cond: { enemySpecialty: '利爪' } }), n()] },
      super: { actions: [s(2.4, { chanceBonus: { chance: 0.7, mult: 1.3 } })] },
      passive: { name: '利爪克星', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [buff('self', 'patk', 0, 2, { perEnemySpecialty: { name: '利爪', pct: 0.08 } }), n({ mult: 1.05 })] },
      super: { actions: [s(2.6, { chanceBonus: { chance: 0.7, mult: 1.35 }, onHit: [dot('hitTarget', 'pain', 0.3, 2, { chance: 0.3 })] })] },
      passive: { name: '利爪克星', triggers: {}, flags: {} }
    }
  },
  longyan: {
    base: {
      normal: { actions: [n({ onHit: [stealFlat('hitTarget', 'patk', 800, { chance: 0.9 })] })] },
      super: { actions: [s(2.3), absorbPool(2200, 'patk', { desc: '吸收接下来最多 2200 点伤害并转化为自身物攻' })] },
      passive: { name: '战神之血', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [stealPct('hitTarget', ['patk', 'pdef'], 0.35)] })] },
      super: { actions: [s(2.6), setState('warBlood', { data: { convertCap: 8000 }, desc: '进入战神·血脉状态：受到的所有伤害降低 50%，把损失的生命转化为自身物攻（最多 8000 点，持续整场）' })] },
      passive: { name: '战神之血', triggers: {}, flags: {} }
    }
  },
  arui: {
    base: {
      normal: { actions: [n(), setState('foodie', { chance: 0.9, desc: '进入吃货状态：自身物攻的 40% 转化为物防和魔防（持续整场）', then: [convert('patk', ['pdef', 'mdef'], 0.4)] })] },
      super: { actions: [s(2.2), buff('self', 'satk', 0.6, 0, { chance: 0.5, cond: { selfState: 'foodie' }, desc: '变身超能阿瑞，超攻提升 60%' })] },
      passive: { name: '吃货', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 })] },
      super: { actions: [convert(['pdef', 'sdef'], ['patk', 'satk'], 0, { pctByCounter: { name: 'pills', values: [0, 0.65, 0.75, 0.85, 0.95], label: '大力丸' } }), s(2.5, { onHit: [stun('hitTarget', 1, 0.8)] })] },
      passive: {
        name: '大力丸',
        triggers: {
          turnStart: [
            addCounter('pills', 1, { max: 4, desc: '吃下 1 粒大力丸（最多 4 粒）' }),
            buff('self', ['patk', 'satk'], 0, 0, { flat: 2000, maxStacks: 4, flatCap: 5000, desc: '每粒大力丸使自身物攻、超攻 +2000 点，最多累计 +5000 点' })
          ]
        },
        flags: {}
      }
    }
  },
  dishi: {
    base: {
      normal: { actions: [n({ onHit: [copyBuff('hitTarget')] })] },
      super: { actions: [s(2.4)] },
      passive: { name: '天神之翼', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [copyBuff('hitTarget')] })] },
      super: { actions: [s(2.6), buff('self', 'satk', 0, 0, { flat: 1000, desc: '提升自身超攻 +1000 点（持续整场）' })] },
      passive: { name: '天神之翼', triggers: {}, flags: {} }
    }
  },

  // ===================== 神兽团队（单形态） =====================
  qilin: {
    base: {
      normal: { actions: [n({ selfOnHit: [growHp(1200, { maxStacks: 3, key: 'qilinHp' }), buff('self', 'damage', 0.1, 0, { maxStacks: 3, desc: '提升自身伤害 10%（最多 3 层，每层与生命上限一同 +1200）' })] })] },
      super: { actions: [s(2.4, { selfOnHit: [setState('qilinAbsorb', { turns: 2, data: { pct: 0.3 }, desc: '2 回合内吸收受到伤害的 30% 并转化为物攻' }), buff('self', 'lifesteal', 0.5, 2)] })] },
      passive: { name: '麒麟之躯', triggers: {}, flags: {} }
    }
  },
  zhuque: {
    base: {
      normal: { actions: [n({ onHit: [zhenyan(1)] })] },
      super: { actions: [s(2.4, { onHit: [zhenyan(2)] })] },
      passive: { name: '真炎', triggers: {}, flags: {} }
    }
  },
  xuanwu: {
    base: {
      normal: { actions: [n()] },
      super: { actions: [s(2.4), heal('self', 0, 0, { flat: 5000 })] },
      passive: P.thorns('荆棘玄甲', 0.3, 1.2)
    }
  },
  qinglong: {
    base: {
      normal: { actions: [n()] },
      super: { actions: [s(2.5, { onHit: [deb('hitTarget', 'damageReduce', 0.5, 2, { desc: '令对手受到的伤害加深 50%，持续 2 回合' })] }), setState('longxiao', { desc: '进入龙啸九天状态' }), addCounter('qinglongWrath', 5, { desc: '提升大量青龙之怒：青龙之怒 +5' })] },
      passive: {
        name: '青龙之怒',
        triggers: {
          afterNormal: [addCounter('qinglongWrath', 1, { desc: '青龙之怒 +1' })],
          afterSuper: [addCounter('qinglongWrath', 1, { desc: '青龙之怒 +1' })],
          onDamaged: [addCounter('qinglongWrath', 1, { desc: '青龙之怒 +1' })],
          onDeath: [randomEnemies(2, 1.8, { stat: 'satk', scaleByCounter: { name: 'qinglongWrath', per: 0.3, label: '青龙之怒' } })]
        },
        flags: {}
      }
    }
  },
  baihu: {
    base: {
      normal: { actions: [n()] },
      super: { actions: [s(2.4), buff('self', 'dodgeChance', 0, 2, { perAllyOrigin: { origin: '风', pct: 0.2, maxPct: 0.6 } })] },
      passive: { name: '虎王风影', triggers: { turnStart: [buff('self', 'dodgeChance', 0, 0, { flat: 0.2 })] }, flags: {} }
    }
  },

  // ===================== 2012-2013 经典 =====================
  huwang: {
    base: {
      normal: { actions: [n({ onHit: [dmg('hitTarget', 0.3)] })] },
      super: { actions: [s(2.3), buff('self', ['patk', 'damage'], 0.2, 2, { chance: 0.8 })] },
      passive: { name: '群殴', triggers: {}, flags: {}, start: [buff('self', 'patk', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [dmg('hitTarget', 0.35)] })] },
      super: { actions: [s(2.6), buff('self', ['patk', 'damage'], 0.25, 2)] },
      passive: { name: '群殴', triggers: {}, flags: {}, start: [buff('self', 'patk', 0.15, 0)] }
    }
  },
  sagu: {
    base: {
      normal: { actions: [n(), buff('self', 'pdef', 0.2, 2)] },
      super: { actions: [s(2.0), buff('self', 'pdef', 0.4, 2), stun('hitTarget', 1, 0.6)] },
      passive: { name: '鼓魂', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'pdef', 0.25, 2)] },
      super: { actions: [s(2.3), buff('self', 'pdef', 0.4, 2), stun('hitTarget', 1, 0.8)] },
      passive: { name: '鼓魂', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.12, 0)] }
    }
  },
  lanbodi: {
    base: {
      normal: { actions: [dmg('laneFront', 0.6, { hits: 2 })] },
      super: { actions: [s(2.5, { critBonus: 0.2 })] },
      passive: { name: '星能', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.12, 0)] }
    },
    evo: {
      normal: { actions: [dmg('laneFront', 0.55, { hits: 3 })] },
      super: { actions: [s(2.8, { critBonus: 0.3 })] },
      passive: { name: '星能', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.15, 0)] }
    }
  },
  sanyes: {
    base: {
      normal: { actions: [dmg('laneFront', 0.55, { hits: 2, onHit: [dot('hitTarget', 'poison', 0.2, 2, { chance: 0.5 })] })] },
      super: { actions: [s(2.2, { onHit: [dot('hitTarget', 'poison', 0.35, 3)] })] },
      passive: { name: '毒针', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [dmg('laneFront', 0.5, { hits: 3, onHit: [dot('hitTarget', 'poison', 0.25, 2, { chance: 0.6 })] })] },
      super: { actions: [s(2.5, { onHit: [dot('hitTarget', 'poison', 0.45, 3)] })] },
      passive: { name: '毒针', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.1, 0)] }
    }
  },
  xingchen: {
    base: {
      normal: { actions: [n(), heal('lowestHpAllies', 0.4, 0.02)] },
      super: { actions: [heal('allAllies', 0.8, 0.05), shield('allAllies', 0.08)] },
      passive: { name: '星愿', triggers: { turnStart: [heal('lowestHpAllies', 0.3, 0.03)] }, flags: { healTakenMult: 1.15 } }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), heal('lowestHpAllies', 0.5, 0.03)] },
      super: { actions: [heal('allAllies', 1.0, 0.07), shield('allAllies', 0.12), cleanse('allAllies')] },
      passive: { name: '星愿', triggers: { turnStart: [heal('lowestHpAllies', 0.4, 0.04)] }, flags: { healTakenMult: 1.2 } }
    }
  },
  lingfeng: {
    base: {
      normal: { actions: [n(), buff('self', 'patk', 0.2, 0, { maxStacks: 3, tag: 'wind' })] },
      super: { actions: [s(2.3), buff('self', 'patk', 0.2, 0, { maxStacks: 3, tag: 'wind' })] },
      passive: { name: '御风', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'patk', 0.2, 0, { maxStacks: 3, tag: 'wind' })] },
      super: { actions: [s(2.6, { bonusIf: { hasBuff: 'wind', mult: 1.15 } }), buff('self', 'patk', 0.2, 0, { maxStacks: 3, tag: 'wind' })] },
      passive: { name: '御风', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.12, 0)] }
    }
  },
  miqilin: {
    base: {
      normal: { actions: [n(), deb('hitTarget', 'critChance', 0.1, 2)] },
      super: { actions: [laneAll(1.4, { onHit: [stun('hitTarget', 1, 0.25)] }), heal('self', 0, 0.05)] },
      passive: { name: '美食家', triggers: { turnStart: [heal('self', 0, 0.04)] }, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), deb('hitTarget', ['critChance', 'hitChance'], 0.12, 2)] },
      super: { actions: [laneAll(1.6, { onHit: [stun('hitTarget', 1, 0.3)] }), heal('self', 0, 0.07)] },
      passive: { name: '美食家', triggers: { turnStart: [heal('self', 0, 0.06)] }, flags: {} }
    }
  },
  shenglong: {
    base: {
      normal: { actions: [n({ ignoreDef: 1 })] },
      super: { actions: [s(2.2), buff('self', 'pdef', 0, 2, { oneOf: [{ stat: 'pdef', pct: 0.5 }, { stat: 'mdef', pct: 0.5 }], desc: '100% 概率大幅提升自身物防或魔防 50%，持续 2 回合' })] },
      passive: { name: '龙鳞', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, ignoreDef: 1 })] },
      super: { actions: [s(2.5), buff('self', 'pdef', 0, 2, { oneOf: [{ stat: 'pdef', pct: 0.5 }, { stat: 'mdef', pct: 0.5 }], desc: '100% 概率大幅提升自身物防或魔防 50%，持续 2 回合' })] },
      passive: { name: '龙鳞', triggers: {}, flags: {} }
    }
  },
  akalis: {
    base: {
      normal: { actions: [n(), buff('self', 'patk', 0.35, 2, { chance: 0.4, tag: 'star' })] },
      super: { actions: [s(2.4, { lifesteal: 0.3, bonusIf: { hasBuff: 'star', mult: 1.2 } })] },
      passive: { name: '星辉之体', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'patk', 0.4, 2, { chance: 0.4, tag: 'star' })] },
      super: { actions: [s(2.6, { lifesteal: 0.35, bonusIf: { hasBuff: 'star', mult: 1.25 } })] },
      passive: { name: '星辉之体', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  kaise: {
    base: {
      normal: { actions: [n(), buff('self', 'damageReduce', 0.2, 2, { chance: 0.4, tag: 'star' })] },
      super: { actions: [s(2.0), buff('self', 'blockChance', 0.3, 2), shield('self', 0.1)] },
      passive: { name: '星辉护甲', triggers: {}, flags: {}, start: [buff('self', 'blockChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'damageReduce', 0.25, 2, { chance: 0.4, tag: 'star' })] },
      super: { actions: [s(2.3), buff('self', 'blockChance', 0.35, 2), shield('self', 0.15)] },
      passive: { name: '星辉护甲', triggers: {}, flags: {}, start: [buff('self', 'blockChance', 0.1, 0)] }
    }
  },
  haidisi: {
    base: {
      normal: { actions: [n({ bonusIf: { allyElement: 'water', min: 2, mult: 1.25 } })] },
      super: { actions: [s(2.3, { critBonus: 0.25, bonusIf: { allyElement: 'water', min: 2, mult: 1.25 } })] },
      passive: { name: '海之眷顾', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    }
  },
  faerma: {
    base: {
      normal: { actions: [n(), buff('self', 'matk', 0.2, 2, { chance: 0.65 })] },
      super: { actions: [s(2.2), seal('hitTarget', 1, 0.7)] },
      passive: { name: '禁忌学识', triggers: {}, flags: {}, start: [rage('self', 20)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'matk', 0.22, 2, { chance: 0.7 })] },
      super: { actions: [s(2.5), seal('hitTarget', 1, 0.85)] },
      passive: { name: '禁忌学识', triggers: {}, flags: {}, start: [rage('self', 25)] }
    }
  },
  xingge: {
    base: {
      normal: { actions: [n()] },
      super: { actions: [rowAll(1.5)] },
      passive: { name: '雷纹', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 })] },
      super: { actions: [rowAll(1.8)] },
      passive: { name: '雷纹', triggers: {}, flags: {} }
    }
  },
  luosa: {
    base: {
      normal: { actions: [n(), deb('hitTarget', 'spd', 0.15, 2)] },
      super: { actions: [rowAll(1.5, { onHit: [stun('hitTarget', 1, 0.35)] })] },
      passive: { name: '沙之守护', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), deb('hitTarget', 'spd', 0.2, 2)] },
      super: { actions: [rowAll(1.8, { onHit: [stun('hitTarget', 1, 0.45)] })] },
      passive: { name: '沙之守护', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.12, 0)] }
    }
  },
  taige: {
    base: {
      normal: { actions: [n(), deb('hitTarget', 'patk', 0.15, 2)] },
      super: { actions: [s(2.3), buff('self', ['spd', 'critChance'], 0.2, 2)] },
      passive: { name: '迅捷', triggers: {}, flags: {}, start: [buff('self', 'spd', 0.15, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), deb('hitTarget', 'patk', 0.2, 2)] },
      super: { actions: [s(2.6), buff('self', ['spd', 'critChance'], 0.25, 2)] },
      passive: { name: '迅捷', triggers: {}, flags: {}, start: [buff('self', 'spd', 0.2, 0)] }
    }
  },
  xiaoyou: {
    base: {
      normal: { actions: [n(), deb('hitTarget', 'hitChance', 0.15, 2)] },
      super: { actions: [s(1.8, { onHit: [stun('hitTarget', 1, 0.6), rage('hitTarget', -25)] })] },
      passive: { name: '幽灵身法', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), deb('hitTarget', 'hitChance', 0.2, 2)] },
      super: { actions: [s(2.1, { onHit: [stun('hitTarget', 1, 0.75), rage('hitTarget', -30)] })] },
      passive: { name: '幽灵身法', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.12, 0)] }
    }
  },
  dianweifu: {
    base: {
      normal: { actions: [n(), buff('self', 'spd', 0.15, 2)] },
      super: { actions: [randomEnemies(2, 1.4, { onHit: [stun('hitTarget', 1, 0.2)] })] },
      passive: { name: '蓄电', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'spd', 0.2, 2)] },
      super: { actions: [randomEnemies(2, 1.7, { onHit: [stun('hitTarget', 1, 0.3)] })] },
      passive: { name: '蓄电', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  luobotu: {
    base: {
      normal: { actions: [n({ ignoreDef: 0.3 })] },
      super: { actions: [rowAll(1.5, { onHit: [stun('hitTarget', 1, 0.3)] })] },
      passive: { name: '跳伞', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, ignoreDef: 0.4 })] },
      super: { actions: [rowAll(1.8, { onHit: [stun('hitTarget', 1, 0.4)] })] },
      passive: { name: '跳伞', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.1, 0)] }
    }
  },
  bingqibu: {
    base: {
      normal: { actions: [n(), heal('lowestHpAllies', 0.55, 0.03)] },
      super: { actions: [heal('allAllies', 0.9, 0.06), shield('allAllies', 0.08)] },
      passive: { name: '寒冰不寒', triggers: { turnStart: [heal('lowestHpAllies', 0.3, 0.03)] }, flags: { healTakenMult: 1.2 } }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), heal('lowestHpAllies', 0.7, 0.04)] },
      super: { actions: [heal('allAllies', 1.1, 0.08), shield('allAllies', 0.12), cleanse('allAllies')] },
      passive: { name: '寒冰不寒', triggers: { turnStart: [heal('lowestHpAllies', 0.4, 0.04)] }, flags: { healTakenMult: 1.25 } }
    }
  },
  anying: {
    base: {
      normal: { actions: [n({ onHit: [deb('hitTarget', ['pdef', 'mdef', 'sdef'], 0.15, 2, { chance: 0.3 })] })] },
      super: { actions: [s(2.3)] },
      passive: { name: '暗夜魔王', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [deb('hitTarget', ['pdef', 'mdef', 'sdef'], 0.2, 2, { chance: 0.8 })] })] },
      super: { actions: [s(2.6)] },
      passive: { name: '暗夜魔王', triggers: {}, flags: {} }
    }
  },
  xiongmao: {
    base: {
      normal: { actions: [n({ lifesteal: 0.2 })] },
      super: { actions: [s(2.3, { lifesteal: 0.5 }), buff('self', 'patk', 0.15, 2)] },
      passive: { name: '武学宗师', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, lifesteal: 0.25 })] },
      super: { actions: [s(2.6, { lifesteal: 0.6 }), buff('self', 'patk', 0.2, 2), buff('self', 'damageReduce', 0.15, 2)] },
      passive: { name: '武学宗师', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  qianniao: {
    base: {
      normal: { actions: [n({ instakill: 0.1 })] },
      super: { actions: [s(2.4)] },
      passive: { name: '忍者直觉', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, instakill: 0.15 })] },
      super: { actions: [s(2.7)] },
      passive: { name: '忍者直觉', triggers: {}, flags: {} }
    }
  },
  buzhi: {
    base: {
      normal: { actions: [n({ onHit: [dot('hitTarget', 'burn', 0.25, 2)] })] },
      super: { actions: [rowAll(1.5, { onHit: [dot('hitTarget', 'burn', 0.4, 3)] })] },
      passive: { name: '火舞', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [dot('hitTarget', 'burn', 0.3, 2)] })] },
      super: { actions: [rowAll(1.8, { onHit: [dot('hitTarget', 'burn', 0.5, 3)] })] },
      passive: { name: '火舞', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  huanxin: {
    base: {
      normal: { actions: [n(), deb('hitTarget', 'hitChance', 0.1, 2)] },
      super: { actions: [s(1.8), confuse('hitTarget', 1, 0.55)] },
      passive: { name: '镜花水月', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), deb('hitTarget', 'hitChance', 0.15, 2)] },
      super: { actions: [s(2.1), confuse('hitTarget', 1, 0.75), rage('hitTarget', -15)] },
      passive: { name: '镜花水月', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.12, 0)] }
    }
  },
  wuyuetian: {
    base: {
      normal: { actions: [n(), buff('self', 'pdef', 0.15, 2)] },
      super: { actions: [s(1.8), shield('self', 0.2), buff('self', 'thorns', 2, 1)] },
      passive: { name: '正气', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'pdef', 0.2, 2)] },
      super: { actions: [s(2.1), shield('self', 0.25), buff('self', 'thorns', 2.5, 1)] },
      passive: { name: '正气', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.12, 0)] }
    }
  },
  xingmiao: {
    base: {
      normal: { actions: [n()] },
      super: { actions: [s(2.4), buff('self', 'matk', 0, 2, { chance: 0.7, oneOf: [{ stat: 'matk', pct: 0.25 }, { stat: 'critChance', flat: 0.2 }], desc: '随机提升自身魔攻 25% 或暴击率 20%，持续 2 回合' })] },
      passive: { name: '零食口袋', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 })] },
      super: { actions: [s(2.6), buff('self', 'matk', 0, 2, { oneOf: [{ stat: 'matk', pct: 0.3 }, { stat: 'critChance', flat: 0.25 }], desc: '随机提升自身魔攻 30% 或暴击率 25%，持续 2 回合' })] },
      passive: { name: '零食口袋', triggers: {}, flags: {} }
    }
  },
  hadisi: {
    base: {
      normal: { actions: [n(), buff('self', 'patk', 0.2, 2, { chance: 0.6 })] },
      super: { actions: [s(2.2, { critBonus: 0.6 }), stun('hitTarget', 1, 0.4)] },
      passive: { name: '冒险家', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'patk', 0.25, 2, { chance: 0.7 })] },
      super: { actions: [s(2.5, { critBonus: 0.6 }), stun('hitTarget', 1, 0.4)] },
      passive: { name: '冒险家', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  guiwang: {
    base: {
      normal: { actions: [n(), rage('self', 50, { cond: { allyOrigin: '暗', min: 1 } })] },
      super: { actions: [s(2.3, { bonusIf: { enemyOrigin: '暗', mult: 1.4 } })] },
      passive: { name: '暗夜威压', triggers: {}, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), rage('self', 50, { cond: { allyOrigin: '暗', min: 1 } })] },
      super: { actions: [s(2.6, { bonusIf: { enemyOrigin: '暗', mult: 1.4 } })] },
      passive: { name: '暗夜威压', triggers: {}, flags: {} }
    }
  },
  nangua: {
    base: {
      normal: { actions: [n(), rage('self', 50, { cond: { selfOnlyAlive: true } })] },
      super: { actions: [randomEnemies(2, 1.4), dot('randomEnemy', 'burn', 0.25, 2, { count: 2 })] },
      passive: { name: '孤魂', triggers: {}, flags: {}, start: [buff('self', 'damage', 0.15, 0, { cond: { selfOnlyAlive: true } })] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), rage('self', 50, { cond: { selfOnlyAlive: true } })] },
      super: { actions: [randomEnemies(3, 1.3), dot('randomEnemy', 'burn', 0.3, 2, { count: 3 })] },
      passive: { name: '孤魂', triggers: {}, flags: {}, start: [buff('self', 'damage', 0.2, 0, { cond: { selfOnlyAlive: true } })] }
    }
  },
  jifeng: {
    base: {
      normal: { actions: [n(), buff('self', ['hitChance', 'critChance'], 0.1, 0, { maxStacks: 5 })] },
      super: { actions: [s(2.5, { critBonus: 0.25 })] },
      passive: { name: '专注', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.15, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', ['hitChance', 'critChance'], 0.12, 0, { maxStacks: 5 })] },
      super: { actions: [s(2.8, { critBonus: 0.35 })] },
      passive: { name: '专注', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.2, 0)] }
    }
  },
  dahuangfeng: {
    base: {
      normal: { actions: [n({ onHit: [dot('hitTarget', 'poison', 0.25, 2)] })] },
      super: { actions: [s(2.3, { critBonus: 0.2, onHit: [dot('hitTarget', 'poison', 0.35, 3)] })] },
      passive: { name: '蜂毒', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [dot('hitTarget', 'poison', 0.3, 2)] })] },
      super: { actions: [s(2.6, { critBonus: 0.25, onHit: [dot('hitTarget', 'poison', 0.45, 3)] })] },
      passive: { name: '蜂毒', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.1, 0)] }
    }
  },
  yaoshi: {
    base: {
      normal: { actions: [n({ ignoreDef: 0.2 })] },
      super: { actions: [s(2.4), buff('self', 'critChance', 0.3, 2)] },
      passive: { name: '幸运钥匙', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, ignoreDef: 0.25 })] },
      super: { actions: [s(2.7), buff('self', 'critChance', 0.3, 2)] },
      passive: { name: '幸运钥匙', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.12, 0)] }
    }
  },
  delula: {
    base: {
      normal: { actions: [n(), deb('hitTarget', ['patk', 'pdef'], 0.15, 2)] },
      super: { actions: [s(2.2, { onHit: [dot('hitTarget', 'burn', 0.35, 3)] }), dmg('hitTarget', 0.25, { bonusVs: { status: 'burn', mult: 1.5 } })] },
      passive: { name: '烈焰之心', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), deb('hitTarget', ['patk', 'pdef'], 0.2, 2)] },
      super: { actions: [s(2.5, { onHit: [dot('hitTarget', 'burn', 0.45, 3)] }), dmg('hitTarget', 0.35, { bonusVs: { status: 'burn', mult: 1.5 } })] },
      passive: { name: '烈焰之心', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  lanyu: {
    base: {
      normal: { actions: [n(), buff('self', 'patk', 0.2, 2, { chance: 0.6 })] },
      super: { actions: [s(2.4), buff('self', 'critChance', 0.25, 2)] },
      passive: { name: '鹰眼', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'patk', 0.25, 2, { chance: 0.65 })] },
      super: { actions: [s(2.7), buff('self', 'critChance', 0.3, 2)] },
      passive: { name: '鹰眼', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.12, 0)] }
    }
  },
  bingfeng: {
    base: {
      normal: { actions: [n(), buff('self', ['pdef', 'mdef'], 0.2, 2, { cond: { enemyOrigin: '冰' } })] },
      super: { actions: [s(1.5), shield('allAllies', 0.12), stun('laneAll', 1, 0.3)] },
      passive: { name: '冰甲', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.12, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', ['pdef', 'mdef'], 0.25, 2, { cond: { enemyOrigin: '冰' } })] },
      super: { actions: [s(1.8), shield('allAllies', 0.15), stun('laneAll', 1, 0.4)] },
      passive: { name: '冰甲', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.15, 0)] }
    }
  },
  shizhong: {
    base: {
      normal: { actions: [n(), buff('self', 'spd', 0.15, 2)] },
      super: { actions: [s(2.2), stun('hitTarget', 1, 0.5), buff('self', 'spd', 0.2, 2)] },
      passive: { name: '发条', triggers: {}, flags: {}, start: [buff('self', 'spd', 0.15, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'spd', 0.2, 2)] },
      super: { actions: [s(2.5), stun('hitTarget', 1, 0.6), buff('self', 'spd', 0.25, 2)] },
      passive: { name: '发条', triggers: {}, flags: {}, start: [buff('self', 'spd', 0.2, 0)] }
    }
  },
  kasilong: {
    base: {
      normal: { actions: [n(), buff('self', 'patk', 0.1, 0, { maxStacks: 5 }), deb('hitTarget', 'patk', 0.1, 2)] },
      super: { actions: [s(2.4), buff('self', 'dodgeChance', 0.3, 2)] },
      passive: { name: '龙威', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'patk', 0.12, 0, { maxStacks: 5 }), deb('hitTarget', 'patk', 0.12, 2)] },
      super: { actions: [s(2.7), buff('self', 'dodgeChance', 0.35, 2)] },
      passive: { name: '龙威', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  kapu: {
    base: {
      normal: { actions: [n(), buff('self', 'matk', 0.25, 2, { chance: 0.4, tag: 'star' })] },
      super: { actions: [s(2.3, { bonusIf: { hasBuff: 'star', mult: 1.25 } }), stun('hitTarget', 1, 0.6)] },
      passive: { name: '星辉圣使', triggers: {}, flags: {}, start: [buff('self', 'matk', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'matk', 0.3, 2, { chance: 0.4, tag: 'star' })] },
      super: { actions: [s(2.6, { bonusIf: { hasBuff: 'star', mult: 1.3 } }), stun('hitTarget', 1, 0.65)] },
      passive: { name: '星辉圣使', triggers: {}, flags: {}, start: [buff('self', 'matk', 0.15, 0)] }
    }
  },
  busixing: {
    base: {
      normal: { actions: [n(), buff('self', 'pdef', 0.15, 2)] },
      super: { actions: [s(2.0, { onHit: [dot('hitTarget', 'burn', 0.3, 2)] }), heal('self', 0, 0.1, { cond: { allyTeam: '星神', min: 2 } })] },
      passive: P.damageCap('不死小强', 0.9)
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'pdef', 0.2, 2)] },
      super: { actions: [s(2.3, { onHit: [dot('hitTarget', 'burn', 0.4, 3)] }), heal('self', 0, 0.15)] },
      passive: P.damageCap('不死小强', 0.85)
    }
  },
  lanlong: {
    base: {
      normal: { actions: [n(), deb('hitTarget', ['mdef', 'blockChance'], 0.15, 2, { chance: 0.65 })] },
      super: { actions: [s(2.4), buff('self', 'damage', 0.2, 2, { chance: 0.6 })] },
      passive: { name: '星龙', triggers: { turnStart: [buff('self', 'matk', 0.1, 0, { maxStacks: 3 })] }, flags: {} }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), deb('hitTarget', ['mdef', 'blockChance'], 0.2, 2, { chance: 0.7 })] },
      super: { actions: [s(2.7), buff('self', 'damage', 0.3, 2, { chance: 0.7 })] },
      passive: { name: '星龙', triggers: { turnStart: [buff('self', 'matk', 0.12, 0, { maxStacks: 4 })] }, flags: {} }
    }
  },
  shiwang: {
    base: {
      normal: { actions: [n(), buff('self', 'dodgeChance', 0.1, 2)] },
      super: { actions: [s(2.3), buff('self', 'dodgeChance', 0.3, 2), buff('self', 'physicalImmune', 1, 1)] },
      passive: { name: '天空守护', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'dodgeChance', 0.12, 2)] },
      super: { actions: [s(2.6), buff('self', 'dodgeChance', 0.35, 2), buff('self', 'physicalImmune', 1, 1)] },
      passive: { name: '天空守护', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.12, 0)] }
    }
  },
  chinian: {
    base: {
      normal: { actions: [n(), rage('self', 25, { chance: 0.5 })] },
      super: { actions: [s(2.3), buff('self', ['matk', 'damage'], 0.25, 2, { chance: 0.7 })] },
      passive: { name: '年兽', triggers: {}, flags: {}, start: [rage('self', 20)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), rage('self', 25, { chance: 0.6 })] },
      super: { actions: [s(2.6), buff('self', ['matk', 'damage'], 0.3, 2, { chance: 0.75 })] },
      passive: { name: '年兽', triggers: {}, flags: {}, start: [rage('self', 25)] }
    }
  },
  caishen: {
    base: {
      normal: { actions: [n(), heal('lowestHpAllies', 0.5, 0.03)] },
      super: { actions: [heal('lowestHpAllies', 2.0, 0.1), heal('lowestHpAllies', 0, 0.6, { chance: 0.3 })] },
      passive: { name: '财气', triggers: { turnStart: [heal('lowestHpAllies', 0.35, 0.03)] }, flags: { healTakenMult: 1.15 } }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), heal('lowestHpAllies', 0.65, 0.04)] },
      super: { actions: [heal('lowestHpAllies', 2.4, 0.12), heal('lowestHpAllies', 0, 0.8, { chance: 0.35 }), shield('lowestHpAllies', 0.12)] },
      passive: { name: '财气', triggers: { turnStart: [heal('lowestHpAllies', 0.45, 0.04)] }, flags: { healTakenMult: 1.2 } }
    }
  },
  xiaoba: {
    base: {
      normal: { actions: [n(), deb('hitTarget', 'patk', 0.12, 2)] },
      super: { actions: [buff('allAllies', 'patk', 0.15, 2), heal('allAllies', 0.4, 0.03)] },
      passive: { name: '鼓声', triggers: {}, flags: {}, start: [buff('allAllies', 'patk', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), deb('hitTarget', 'patk', 0.15, 2)] },
      super: { actions: [buff('allAllies', ['patk', 'damage'], 0.18, 2), heal('allAllies', 0.55, 0.04)] },
      passive: { name: '鼓声', triggers: {}, flags: {}, start: [buff('allAllies', 'patk', 0.1, 0)] }
    }
  },
  dangdang: {
    base: {
      normal: { actions: [n(), buff('self', 'pdef', 0.15, 2)] },
      super: { actions: [shield('allAllies', 0.1), shield('self', 0.2)] },
      passive: { name: '铁布衫', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.12, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'pdef', 0.2, 2)] },
      super: { actions: [shield('allAllies', 0.14), shield('self', 0.25), buff('self', 'damageReduce', 0.15, 2)] },
      passive: { name: '铁布衫', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.15, 0)] }
    }
  },
  xiaoshi: {
    base: {
      normal: { actions: [n(), buff('self', 'dodgeChance', 0.1, 2)] },
      super: { actions: [randomEnemies(2, 1.3, { onHit: [stun('hitTarget', 1, 0.2)] })] },
      passive: { name: '实诚', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'dodgeChance', 0.12, 2)] },
      super: { actions: [randomEnemies(3, 1.15, { onHit: [stun('hitTarget', 1, 0.25)] })] },
      passive: { name: '实诚', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.1, 0)] }
    }
  },
  baoshiniao: {
    base: {
      normal: { actions: [n({ ignoreDef: 0.3 })] },
      super: { actions: [s(2.4, { execute: { threshold: 0.5, mult: 1.25 }, critBonus: 0.15 })] },
      passive: { name: '宝石护体', triggers: {}, flags: {}, start: [shield('self', 0.1)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, ignoreDef: 0.4 })] },
      super: { actions: [s(2.7, { execute: { threshold: 0.5, mult: 1.35 }, critBonus: 0.2 })] },
      passive: { name: '宝石护体', triggers: {}, flags: {}, start: [shield('self', 0.15)] }
    }
  },
  huolima: {
    base: {
      normal: { actions: [n({ onHit: [dot('hitTarget', 'burn', 0.25, 2)] })] },
      super: { actions: [s(2.3, { onHit: [dot('hitTarget', 'burn', 0.35, 3)] }), buff('self', 'patk', 0.2, 2)] },
      passive: { name: '火力', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [dot('hitTarget', 'burn', 0.3, 2)] })] },
      super: { actions: [s(2.6, { onHit: [dot('hitTarget', 'burn', 0.45, 3)] }), buff('self', 'patk', 0.25, 2)] },
      passive: { name: '火力', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  jibingniao: {
    base: {
      normal: { actions: [n({ onHit: [stun('hitTarget', 1, 0.25)] })] },
      super: { actions: [s(2.2, { onHit: [stun('hitTarget', 1, 0.5), deb('hitTarget', 'spd', 0.2, 2)] })] },
      passive: { name: '寒霜', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [stun('hitTarget', 1, 0.3)] })] },
      super: { actions: [s(2.5, { onHit: [stun('hitTarget', 1, 0.6), deb('hitTarget', 'spd', 0.25, 2)] })] },
      passive: { name: '寒霜', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.12, 0)] }
    }
  },
  tandan: {
    base: {
      normal: { actions: [n(), buff('self', 'pdef', 0.15, 2)] },
      super: { actions: [s(1.8), buff('self', 'thorns', 1.2, 1), shield('self', 0.15)] },
      passive: { name: '格挡', triggers: {}, flags: {}, start: [buff('self', 'blockChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'pdef', 0.2, 2)] },
      super: { actions: [s(2.1), buff('self', 'thorns', 1.5, 1), shield('self', 0.2)] },
      passive: { name: '格挡', triggers: {}, flags: {}, start: [buff('self', 'blockChance', 0.12, 0)] }
    }
  },
  cizhuixie: {
    base: {
      normal: { actions: [n({ onHit: [dot('hitTarget', 'poison', 0.25, 2)] })] },
      super: { actions: [s(2.2, { onHit: [dot('hitTarget', 'poison', 0.4, 3)] })] },
      passive: { name: '毒刺', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05, onHit: [dot('hitTarget', 'poison', 0.3, 2)] })] },
      super: { actions: [s(2.5, { onHit: [dot('hitTarget', 'poison', 0.5, 3)] })] },
      passive: { name: '毒刺', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.1, 0)] }
    }
  },
  guluniu: {
    base: {
      normal: { actions: [n(), deb('hitTarget', 'pdef', 0.15, 2)] },
      super: { actions: [s(2.2), stun('hitTarget', 1, 0.4), deb('hitTarget', 'spd', 0.2, 2)] },
      passive: { name: '蛮力', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), deb('hitTarget', 'pdef', 0.2, 2)] },
      super: { actions: [s(2.5), stun('hitTarget', 1, 0.5), deb('hitTarget', 'spd', 0.25, 2)] },
      passive: { name: '蛮力', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  mianduoli: {
    base: {
      normal: { actions: [n(), heal('lowestHpAllies', 0.55, 0.03)] },
      super: { actions: [heal('allAllies', 0.9, 0.06), buff('allAllies', 'pdef', 0.12, 2)] },
      passive: { name: '白衣天使', triggers: { turnStart: [heal('lowestHpAllies', 0.35, 0.03)] }, flags: { healTakenMult: 1.2 } }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), heal('lowestHpAllies', 0.7, 0.04)] },
      super: { actions: [heal('allAllies', 1.1, 0.08), buff('allAllies', 'pdef', 0.15, 2), shield('lowestHpAllies', 0.1)] },
      passive: { name: '白衣天使', triggers: { turnStart: [heal('lowestHpAllies', 0.45, 0.04)] }, flags: { healTakenMult: 1.25 } }
    }
  },
  fenyangyang: {
    base: {
      normal: { actions: [n(), buff('self', 'spd', 0.15, 2)] },
      super: { actions: [s(2.2), buff('self', 'dodgeChance', 0.2, 2)] },
      passive: { name: '晴天', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'spd', 0.2, 2)] },
      super: { actions: [s(2.5), buff('self', 'dodgeChance', 0.25, 2)] },
      passive: { name: '晴天', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.1, 0)] }
    }
  },
  kayagongzhu: {
    base: {
      normal: { actions: [n(), heal('lowestHpAllies', 0.55, 0.03)] },
      super: { actions: [heal('allAllies', 0.95, 0.06), cleanse('allAllies')] },
      passive: { name: '圣音', triggers: { turnStart: [heal('lowestHpAllies', 0.35, 0.03)] }, flags: { healTakenMult: 1.2 } }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), heal('lowestHpAllies', 0.7, 0.04)] },
      super: { actions: [heal('allAllies', 1.15, 0.08), cleanse('allAllies'), buff('allAllies', 'damageReduce', 0.1, 2)] },
      passive: { name: '圣音', triggers: { turnStart: [heal('lowestHpAllies', 0.45, 0.04)] }, flags: { healTakenMult: 1.25 } }
    }
  },
  jiachong: {
    base: {
      normal: { actions: [n(), buff('self', 'pdef', 0.15, 2)] },
      super: { actions: [s(2.0), buff('self', 'pdef', 0.3, 2), shield('self', 0.15)] },
      passive: { name: '坚甲', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.12, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'pdef', 0.2, 2)] },
      super: { actions: [s(2.3), buff('self', 'pdef', 0.35, 2), shield('self', 0.2)] },
      passive: { name: '坚甲', triggers: {}, flags: {}, start: [buff('self', 'damageReduce', 0.15, 0)] }
    }
  },
  liren: {
    base: {
      normal: { actions: [n(), buff('self', 'critChance', 0.1, 2)] },
      super: { actions: [s(2.4, { onHit: [dot('hitTarget', 'poison', 0.3, 2)] }), dmg('hitTarget', 0.25, { bonusVs: { status: 'poison', mult: 1.4 } })] },
      passive: { name: '利刃', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'critChance', 0.12, 2)] },
      super: { actions: [s(2.7, { onHit: [dot('hitTarget', 'poison', 0.4, 3)] }), dmg('hitTarget', 0.35, { bonusVs: { status: 'poison', mult: 1.4 } })] },
      passive: { name: '利刃', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.12, 0)] }
    }
  },
  xinglanlan: {
    base: {
      normal: { actions: [n(), buff('self', 'satk', 0.12, 2)] },
      super: { actions: [randomEnemies(3, 1.0, { onHit: [stun('hitTarget', 1, 0.2)] })] },
      passive: { name: '流星', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'satk', 0.15, 2)] },
      super: { actions: [randomEnemies(4, 1.0, { onHit: [stun('hitTarget', 1, 0.25)] })] },
      passive: { name: '流星', triggers: {}, flags: {}, start: [buff('self', 'hitChance', 0.12, 0)] }
    }
  },
  kabuqinuo: {
    base: {
      normal: { actions: [dmg('laneFront', 0.55, { hits: 2, ignoreDef: 0.2 })] },
      super: { actions: [s(2.4), buff('self', 'dodgeChance', 0.3, 2), buff('self', 'critChance', 0.15, 2)] },
      passive: { name: '机械核心', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.08, 0)] }
    },
    evo: {
      normal: { actions: [dmg('laneFront', 0.5, { hits: 3, ignoreDef: 0.25 })] },
      super: { actions: [s(2.7), buff('self', 'dodgeChance', 0.35, 2), buff('self', 'critChance', 0.2, 2)] },
      passive: { name: '机械核心', triggers: {}, flags: {}, start: [buff('self', 'critChance', 0.1, 0)] }
    }
  },
  mumu: {
    base: {
      normal: { actions: [n(), heal('lowestHpAllies', 0.55, 0.03)] },
      super: { actions: [heal('allAllies', 0.95, 0.06), shield('allAllies', 0.08)] },
      passive: { name: '天使之心', triggers: { turnStart: [heal('lowestHpAllies', 0.35, 0.03)] }, flags: { healTakenMult: 1.2 } }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), heal('lowestHpAllies', 0.7, 0.04)] },
      super: { actions: [heal('allAllies', 1.15, 0.08), shield('allAllies', 0.12), cleanse('allAllies')] },
      passive: { name: '天使之心', triggers: { turnStart: [heal('lowestHpAllies', 0.45, 0.04)] }, flags: { healTakenMult: 1.25 } }
    }
  },
  huahudie: {
    base: {
      normal: { actions: [n(), buff('self', 'dodgeChance', 0.1, 2)] },
      super: { actions: [laneAll(1.35, { onHit: [dot('hitTarget', 'poison', 0.2, 2, { chance: 0.5 })] })] },
      passive: { name: '蝶舞', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.1, 0)] }
    },
    evo: {
      normal: { actions: [n({ mult: 1.05 }), buff('self', 'dodgeChance', 0.12, 2)] },
      super: { actions: [laneAll(1.6, { onHit: [dot('hitTarget', 'poison', 0.25, 2, { chance: 0.6 })] })] },
      passive: { name: '蝶舞', triggers: {}, flags: {}, start: [buff('self', 'dodgeChance', 0.12, 0)] }
    }
  }
};

module.exports = OPS;
