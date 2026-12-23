/* 自动生成：node tools/build_classic_data.js；请改 tools/classic_ops.js 或 log/roster_raw.json 后重新生成。 */
(function (root, factory) {
  const data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  root.AQ_CLASSIC = data;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return {
 "generatedAt": "2026-12-23T14:59:17.602Z",
 "source": "奥奇传说早期页游图鉴（100bt.com 精灵大全）",
 "note": "形态名、技能名与特效原文来自 100bt 早期图鉴页；数值、五属性映射与技能动作由本作规则适配。",
 "starters": [
  "kula",
  "baobao",
  "lanlan"
 ],
 "roster": [
  {
   "id": "kula",
   "group": "初始三主宠",
   "name": "小酷",
   "evolvedName": "酷拉兽",
   "noEvolution": false,
   "element": "grass",
   "originElement": "草",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "grass",
   "flavor": "奥奇大陆的初始伙伴，陪伴小奥奇踏上冒险的经典精灵。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1136,
    "patk": 373,
    "matk": 81,
    "pdef": 143,
    "mdef": 138,
    "satk": 311,
    "sdef": 147,
    "spd": 210
   },
   "growth": {
    "hp": 72.63,
    "patk": 32.64,
    "matk": 4.54,
    "pdef": 9.26,
    "mdef": 8.98,
    "satk": 23.31,
    "sdef": 9.47,
    "spd": 6.73
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小酷",
     "normalName": "草击",
     "superName": "冲击",
     "passiveName": "藤之守护",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标中毒：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
     "passiveDesc": "每场战斗首次受到致命伤害时，保留 1 点生命。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.25,
          "turns": 2
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "藤之守护",
      "triggers": {},
      "flags": {
       "lethalSave": true
      }
     },
     "originNormalEffect": "无",
     "originSuperEffect": "轻度中毒效果"
    },
    {
     "name": "酷拉兽",
     "normalName": "青牙",
     "superName": "野性冲击",
     "passiveName": "藤之守护",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，并使目标中毒：每回合受到 40% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "每场战斗首次受到致命伤害时，保留 1 点生命。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.4,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "藤之守护",
      "triggers": {},
      "flags": {
       "lethalSave": true
      }
     },
     "originNormalEffect": "无",
     "originSuperEffect": "强效中毒效果"
    }
   ],
   "chain": [
    {
     "name": "小酷",
     "normalName": "草击",
     "superName": "冲击",
     "normalEffect": "无",
     "superEffect": "轻度中毒效果"
    },
    {
     "name": "酷拉",
     "normalName": "叶击",
     "superName": "三倍冲击",
     "normalEffect": "无",
     "superEffect": "中度中度效果"
    },
    {
     "name": "酷拉兽",
     "normalName": "青牙",
     "superName": "野性冲击",
     "normalEffect": "无",
     "superEffect": "强效中毒效果"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "轻度中毒效果"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "强效中毒效果"
    }
   },
   "art": "assets/pets/kula_base.png",
   "artEvolved": "assets/pets/kula_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23924.html"
   ],
   "shopPrice": 960,
   "normalName": "草击",
   "superName": "冲击",
   "passiveName": "藤之守护",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标中毒：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
   "passiveDesc": "每场战斗首次受到致命伤害时，保留 1 点生命。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "poison",
        "pctAtk": 0.25,
        "turns": 2
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "藤之守护",
    "triggers": {},
    "flags": {
     "lethalSave": true
    }
   }
  },
  {
   "id": "baobao",
   "group": "初始三主宠",
   "name": "小爆",
   "evolvedName": "爆爆龙",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "fire",
   "flavor": "奥奇大陆的初始伙伴，陪伴小奥奇踏上冒险的经典精灵。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1105,
    "patk": 374,
    "matk": 77,
    "pdef": 139,
    "mdef": 139,
    "satk": 312,
    "sdef": 139,
    "spd": 219
   },
   "growth": {
    "hp": 70.77,
    "patk": 32.72,
    "matk": 4.44,
    "pdef": 9.02,
    "mdef": 9,
    "satk": 23.42,
    "sdef": 8.93,
    "spd": 6.95
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小爆",
     "normalName": "热爪",
     "superName": "火球",
     "passiveName": "爆裂",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标烧伤：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.25,
          "turns": 2
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "爆裂",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "轻度烧伤效果"
    },
    {
     "name": "爆爆龙",
     "normalName": "火拳",
     "superName": "火龙之怒",
     "passiveName": "爆裂",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，并使目标烧伤：每回合受到 40% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.4,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "爆裂",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "强效烧伤效果"
    }
   ],
   "chain": [
    {
     "name": "小爆",
     "normalName": "热爪",
     "superName": "火球",
     "normalEffect": "无",
     "superEffect": "轻度烧伤效果"
    },
    {
     "name": "爆爆",
     "normalName": "火爪",
     "superName": "豪火球",
     "normalEffect": "无",
     "superEffect": "中度烧伤效果"
    },
    {
     "name": "爆爆龙",
     "normalName": "火拳",
     "superName": "火龙之怒",
     "normalEffect": "无",
     "superEffect": "强效烧伤效果"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "轻度烧伤效果"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "强效烧伤效果"
    }
   },
   "art": "assets/pets/baobao_base.png",
   "artEvolved": "assets/pets/baobao_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23923.html"
   ],
   "shopPrice": 968,
   "normalName": "热爪",
   "superName": "火球",
   "passiveName": "爆裂",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标烧伤：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "burn",
        "pctAtk": 0.25,
        "turns": 2
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "爆裂",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "lanlan",
   "group": "初始三主宠",
   "name": "小蓝",
   "evolvedName": "蓝蓝露",
   "noEvolution": false,
   "element": "water",
   "originElement": "水",
   "role": "support",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "support",
   "vfx": "water",
   "flavor": "奥奇大陆的初始伙伴，陪伴小奥奇踏上冒险的经典精灵。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1375,
    "patk": 83,
    "matk": 305,
    "pdef": 167,
    "mdef": 211,
    "satk": 399,
    "sdef": 196,
    "spd": 232
   },
   "growth": {
    "hp": 89.04,
    "patk": 5.22,
    "matk": 25.78,
    "pdef": 10.15,
    "mdef": 12.81,
    "satk": 30.92,
    "sdef": 13.2,
    "spd": 7.1
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小蓝",
     "normalName": "拍水",
     "superName": "浪花",
     "passiveName": "浪花护体",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 2%。",
     "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害，并使目标眩晕 1 回合（30% 概率），使目标冻伤：每回合受到 20% 超攻的持续伤害，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.35,
        "hpPct": 0.02
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.3
         },
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "frost",
          "pctAtk": 0.2,
          "turns": 2
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "浪花护体",
      "triggers": {
       "start": [
        {
         "type": "shield",
         "target": "self",
         "hpPct": 0.12
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "轻度冻伤效果"
    },
    {
     "name": "蓝蓝露",
     "normalName": "戏水",
     "superName": "水舞轻扬",
     "passiveName": "浪花护体",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；治疗生命比例最低的 1 名友方：超攻 ×45% + 目标最大生命 3%。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，并使目标眩晕 1 回合（40% 概率），使目标冻伤：每回合受到 30% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.45,
        "hpPct": 0.03
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.4
         },
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "frost",
          "pctAtk": 0.3,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "浪花护体",
      "triggers": {
       "start": [
        {
         "type": "shield",
         "target": "self",
         "hpPct": 0.16
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "强效冻伤效果"
    }
   ],
   "chain": [
    {
     "name": "小蓝",
     "normalName": "拍水",
     "superName": "浪花",
     "normalEffect": "无",
     "superEffect": "轻度冻伤效果"
    },
    {
     "name": "蓝蓝",
     "normalName": "玩水",
     "superName": "浪花舞",
     "normalEffect": "无",
     "superEffect": "中度冻伤效果"
    },
    {
     "name": "蓝蓝露",
     "normalName": "戏水",
     "superName": "水舞轻扬",
     "normalEffect": "无",
     "superEffect": "强效冻伤效果"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "轻度冻伤效果"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "强效冻伤效果"
    }
   },
   "art": "assets/pets/lanlan_base.png",
   "artEvolved": "assets/pets/lanlan_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23925.html"
   ],
   "shopPrice": 976,
   "normalName": "拍水",
   "superName": "浪花",
   "passiveName": "浪花护体",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 2%。",
   "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害，并使目标眩晕 1 回合（30% 概率），使目标冻伤：每回合受到 20% 超攻的持续伤害，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 0.35,
      "hpPct": 0.02
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.3
       },
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "frost",
        "pctAtk": 0.2,
        "turns": 2
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "浪花护体",
    "triggers": {
     "start": [
      {
       "type": "shield",
       "target": "self",
       "hpPct": 0.12
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "rexue",
   "group": "梦之队",
   "name": "热血梦梦",
   "evolvedName": "奥义热血梦梦",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "fire",
   "flavor": "梦之队成员，守护梦之岛的经典伙伴。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1332,
    "patk": 420,
    "matk": 95,
    "pdef": 167,
    "mdef": 167,
    "satk": 349,
    "sdef": 164,
    "spd": 254
   },
   "growth": {
    "hp": 85.24,
    "patk": 36.74,
    "matk": 5.39,
    "pdef": 10.68,
    "mdef": 10.76,
    "satk": 26.14,
    "sdef": 10.52,
    "spd": 8.09
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "热血梦梦",
     "normalName": "飞火流星",
     "superName": "热血战魂",
     "passiveName": "浴火重生",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，回复造成伤害的 20%；使自身提升全属性 12%，持续 2 回合。",
     "passiveDesc": "每场战斗首次阵亡时，以 50% 生命复活。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3,
        "lifesteal": 0.2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "all",
        "pct": 0.12,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "浴火重生",
      "triggers": {},
      "flags": {
       "revive": {
        "hpPct": 0.5
       }
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "奥义热血梦梦",
     "normalName": "火影流星",
     "superName": "燃烧的意志",
     "passiveName": "浴火重生",
     "normalDesc": "对同路最靠前的敌人造成 108% 物攻伤害；使自身提升全属性 8%，持续 2 回合（60% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，回复造成伤害的 30%；使自身提升全属性 15%，持续 3 回合。",
     "passiveDesc": "每场战斗首次阵亡时，以 70% 生命复活。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.08
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "all",
        "pct": 0.08,
        "turns": 2,
        "chance": 0.6
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "lifesteal": 0.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "all",
        "pct": 0.15,
        "turns": 3
       }
      ]
     },
     "passiveOp": {
      "name": "浴火重生",
      "triggers": {},
      "flags": {
       "revive": {
        "hpPct": 0.7
       }
      }
     },
     "originNormalEffect": "触发奥义·不败战神，全属性提升",
     "originSuperEffect": "触发奥义·不败战神，全属性提升，不败战神，濒死时立刻恢复满血"
    }
   ],
   "chain": [
    {
     "name": "热血梦梦",
     "normalName": "飞火流星",
     "superName": "热血战魂",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "奥义热血梦梦",
     "normalName": "火影流星",
     "superName": "燃烧的意志",
     "normalEffect": "触发奥义·不败战神，全属性提升",
     "superEffect": "触发奥义·不败战神，全属性提升，不败战神，濒死时立刻恢复满血"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "触发奥义·不败战神，全属性提升",
     "superEffect": "触发奥义·不败战神，全属性提升，不败战神，濒死时立刻恢复满血"
    }
   },
   "art": "assets/pets/rexue_base.png",
   "artEvolved": "assets/pets/rexue_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/24635.html",
    "http://aoqi.100bt.com/jingling/89793.html"
   ],
   "shopPrice": 984,
   "normalName": "飞火流星",
   "superName": "热血战魂",
   "passiveName": "浴火重生",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，回复造成伤害的 20%；使自身提升全属性 12%，持续 2 回合。",
   "passiveDesc": "每场战斗首次阵亡时，以 50% 生命复活。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3,
      "lifesteal": 0.2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "all",
      "pct": 0.12,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "浴火重生",
    "triggers": {},
    "flags": {
     "revive": {
      "hpPct": 0.5
     }
    }
   }
  },
  {
   "id": "aixin",
   "group": "梦之队",
   "name": "爱心梦梦",
   "evolvedName": "奥义爱心梦梦",
   "noEvolution": false,
   "element": "water",
   "originElement": "水",
   "role": "support",
   "atkType": "matk",
   "rarity": "epic",
   "motion": "support",
   "vfx": "water",
   "flavor": "梦之队成员，守护梦之岛的经典伙伴。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1532,
    "patk": 92,
    "matk": 348,
    "pdef": 190,
    "mdef": 233,
    "satk": 437,
    "sdef": 207,
    "spd": 264
   },
   "growth": {
    "hp": 99.29,
    "patk": 5.72,
    "matk": 29.49,
    "pdef": 11.5,
    "mdef": 14.2,
    "satk": 33.89,
    "sdef": 13.97,
    "spd": 8.05
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "爱心梦梦",
     "normalName": "灵动水环",
     "superName": "圣水祈福",
     "passiveName": "守护天使",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×60% + 目标最大生命 3%。",
     "superDesc": "治疗全体友方：超攻 ×90% + 目标最大生命 6%；为全体友方提供最大生命 8% 的护盾。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 20%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.6,
        "hpPct": 0.03
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 0.9,
        "hpPct": 0.06
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.08
       }
      ]
     },
     "passiveOp": {
      "name": "守护天使",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.35,
         "hpPct": 0.03
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.2
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "奥义爱心梦梦",
     "normalName": "爱之心",
     "superName": "天使守护神",
     "passiveName": "守护天使",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×75% + 目标最大生命 4%。",
     "superDesc": "治疗全体友方：超攻 ×110% + 目标最大生命 8%；为全体友方提供最大生命 12% 的护盾；使全体友方提升减伤 10%，持续 2 回合。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×45% + 目标最大生命 4%；受到的治疗效果提高 30%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.75,
        "hpPct": 0.04
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 1.1,
        "hpPct": 0.08
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.12
       },
       {
        "type": "buff",
        "target": "allAllies",
        "stat": "damageReduce",
        "pct": 0.1,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "守护天使",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.45,
         "hpPct": 0.04
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.3
      }
     },
     "originNormalEffect": "触发奥义·守护天使，全属性提升",
     "originSuperEffect": "触发奥义·守护天使，全属性提升，治疗全阵奥义·梦之队精灵，并使他们受到的伤害减少"
    }
   ],
   "chain": [
    {
     "name": "爱心梦梦",
     "normalName": "灵动水环",
     "superName": "圣水祈福",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "奥义爱心梦梦",
     "normalName": "爱之心",
     "superName": "天使守护神",
     "normalEffect": "触发奥义·守护天使，全属性提升",
     "superEffect": "触发奥义·守护天使，全属性提升，治疗全阵奥义·梦之队精灵，并使他们受到的伤害减少"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "触发奥义·守护天使，全属性提升",
     "superEffect": "触发奥义·守护天使，全属性提升，治疗全阵奥义·梦之队精灵，并使他们受到的伤害减少"
    }
   },
   "art": "assets/pets/aixin_base.png",
   "artEvolved": "assets/pets/aixin_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/24973.html",
    "http://aoqi.100bt.com/jingling/92396.html"
   ],
   "shopPrice": 992,
   "normalName": "灵动水环",
   "superName": "圣水祈福",
   "passiveName": "守护天使",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×60% + 目标最大生命 3%。",
   "superDesc": "治疗全体友方：超攻 ×90% + 目标最大生命 6%；为全体友方提供最大生命 8% 的护盾。",
   "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 20%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 0.6,
      "hpPct": 0.03
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "heal",
      "target": "allAllies",
      "satkMult": 0.9,
      "hpPct": 0.06
     },
     {
      "type": "shield",
      "target": "allAllies",
      "hpPct": 0.08
     }
    ]
   },
   "passiveOp": {
    "name": "守护天使",
    "triggers": {
     "turnStart": [
      {
       "type": "heal",
       "target": "lowestHpAllies",
       "satkMult": 0.35,
       "hpPct": 0.03
      }
     ]
    },
    "flags": {
     "healTakenMult": 1.2
    }
   }
  },
  {
   "id": "lianjin",
   "group": "梦之队",
   "name": "炼金梦梦",
   "evolvedName": "奥义炼金梦梦",
   "noEvolution": false,
   "element": "grass",
   "originElement": "土",
   "role": "tank",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "earth",
   "flavor": "梦之队成员，守护梦之岛的经典伙伴。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 2259,
    "patk": 309,
    "matk": 110,
    "pdef": 319,
    "mdef": 284,
    "satk": 353,
    "sdef": 281,
    "spd": 205
   },
   "growth": {
    "hp": 153.83,
    "patk": 21.58,
    "matk": 6.34,
    "pdef": 20.7,
    "mdef": 18.99,
    "satk": 25.37,
    "sdef": 19.5,
    "spd": 5.9
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "炼金梦梦",
     "normalName": "强力一击",
     "superName": "破盾神力",
     "passiveName": "百炼金刚",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；为自身提供最大生命 6% 的护盾。",
     "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害；使目标降低物防、魔防、超防 15%，持续 2 回合；使自身提升物防、魔防、超防 15%，持续 2 回合；为自身提供最大生命 15% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.06
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "pdef",
         "mdef",
         "sdef"
        ],
        "pct": -0.15,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "pdef",
         "mdef",
         "sdef"
        ],
        "pct": 0.15,
        "turns": 2
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.15
       }
      ]
     },
     "passiveOp": {
      "name": "百炼金刚",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "pdef",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "奥义炼金梦梦",
     "normalName": "石之堡垒",
     "superName": "泰山压顶",
     "passiveName": "百炼金刚",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；为自身提供最大生命 8% 的护盾。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使目标降低物防、魔防、超防 20%，持续 2 回合；使自身提升物防、魔防、超防 20%，持续 2 回合；为同路友方提供最大生命 12% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.08
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "pdef",
         "mdef",
         "sdef"
        ],
        "pct": -0.2,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "pdef",
         "mdef",
         "sdef"
        ],
        "pct": 0.2,
        "turns": 2
       },
       {
        "type": "shield",
        "target": "laneAllies",
        "hpPct": 0.12
       }
      ]
     },
     "passiveOp": {
      "name": "百炼金刚",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "pdef",
         "pct": 0.2,
         "turns": 0
        },
        {
         "type": "shield",
         "target": "self",
         "hpPct": 0.08
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "触发奥义·百炼金刚，全属性提升",
     "originSuperEffect": "触发奥义·百炼金刚，全属性提升，吸收对手大量物防、魔防和超防并加给自己"
    }
   ],
   "chain": [
    {
     "name": "炼金梦梦",
     "normalName": "强力一击",
     "superName": "破盾神力",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "奥义炼金梦梦",
     "normalName": "石之堡垒",
     "superName": "泰山压顶",
     "normalEffect": "触发奥义·百炼金刚，全属性提升",
     "superEffect": "触发奥义·百炼金刚，全属性提升，吸收对手大量物防、魔防和超防并加给自己"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "触发奥义·百炼金刚，全属性提升",
     "superEffect": "触发奥义·百炼金刚，全属性提升，吸收对手大量物防、魔防和超防并加给自己"
    }
   },
   "art": "assets/pets/lianjin_base.png",
   "artEvolved": "assets/pets/lianjin_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/25263.html",
    "http://aoqi.100bt.com/jingling/92401.html"
   ],
   "shopPrice": 1000,
   "normalName": "强力一击",
   "superName": "破盾神力",
   "passiveName": "百炼金刚",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；为自身提供最大生命 6% 的护盾。",
   "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害；使目标降低物防、魔防、超防 15%，持续 2 回合；使自身提升物防、魔防、超防 15%，持续 2 回合；为自身提供最大生命 15% 的护盾。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.06
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": [
       "pdef",
       "mdef",
       "sdef"
      ],
      "pct": -0.15,
      "turns": 2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "pdef",
       "mdef",
       "sdef"
      ],
      "pct": 0.15,
      "turns": 2
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.15
     }
    ]
   },
   "passiveOp": {
    "name": "百炼金刚",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "pdef",
       "pct": 0.15,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "anhei",
   "group": "梦之队",
   "name": "暗黑梦梦",
   "evolvedName": "奥义暗黑梦梦",
   "noEvolution": false,
   "element": "dark",
   "originElement": "暗",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "epic",
   "motion": "magic",
   "vfx": "dark",
   "flavor": "梦之队成员，守护梦之岛的经典伙伴。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 1306,
    "patk": 95,
    "matk": 415,
    "pdef": 166,
    "mdef": 160,
    "satk": 350,
    "sdef": 160,
    "spd": 255
   },
   "growth": {
    "hp": 83.53,
    "patk": 5.33,
    "matk": 36.4,
    "pdef": 10.62,
    "mdef": 10.33,
    "satk": 26.25,
    "sdef": 10.3,
    "spd": 8.12
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "暗黑梦梦",
     "normalName": "暗黑狂暴",
     "superName": "吞噬苍穹",
     "passiveName": "灵魂汲取",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低减伤 10%，持续 2 回合（50% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，回复造成伤害的 20%。",
     "passiveDesc": "超杀后治疗自身：超攻 ×40% + 目标最大生命 6%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "damageReduce",
        "pct": -0.1,
        "turns": 2,
        "chance": 0.5
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "lifesteal": 0.2
       }
      ]
     },
     "passiveOp": {
      "name": "灵魂汲取",
      "triggers": {
       "afterSuper": [
        {
         "type": "heal",
         "target": "self",
         "satkMult": 0.4,
         "hpPct": 0.06
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "奥义暗黑梦梦",
     "normalName": "暗之风暴",
     "superName": "死神的召唤",
     "passiveName": "灵魂汲取",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使目标降低减伤 12%，持续 2 回合（60% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害，回复造成伤害的 25%；使自身提升魔攻、超攻 15%，持续 2 回合。",
     "passiveDesc": "超杀后治疗自身：超攻 ×50% + 目标最大生命 8%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "damageReduce",
        "pct": -0.12,
        "turns": 2,
        "chance": 0.6
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7,
        "lifesteal": 0.25
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "matk",
         "satk"
        ],
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "灵魂汲取",
      "triggers": {
       "afterSuper": [
        {
         "type": "heal",
         "target": "self",
         "satkMult": 0.5,
         "hpPct": 0.08
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "触发奥义·死神翱翔，全属性提升，50%概率令对手受伤加深",
     "originSuperEffect": "触发奥义·死神翱翔，全属性提升，提升自身魔攻和超攻，当己阵奥义·梦之队精灵超过2只时，攻击敌方一横排精灵"
    }
   ],
   "chain": [
    {
     "name": "暗黑梦梦",
     "normalName": "暗黑狂暴",
     "superName": "吞噬苍穹",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "奥义暗黑梦梦",
     "normalName": "暗之风暴",
     "superName": "死神的召唤",
     "normalEffect": "触发奥义·死神翱翔，全属性提升，50%概率令对手受伤加深",
     "superEffect": "触发奥义·死神翱翔，全属性提升，提升自身魔攻和超攻，当己阵奥义·梦之队精灵超过2只时，攻击敌方一横排精灵"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "触发奥义·死神翱翔，全属性提升，50%概率令对手受伤加深",
     "superEffect": "触发奥义·死神翱翔，全属性提升，提升自身魔攻和超攻，当己阵奥义·梦之队精灵超过2只时，攻击敌方一横排精灵"
    }
   },
   "art": "assets/pets/anhei_base.png",
   "artEvolved": "assets/pets/anhei_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/25629.html",
    "http://aoqi.100bt.com/jingling/93691.html"
   ],
   "shopPrice": 1008,
   "normalName": "暗黑狂暴",
   "superName": "吞噬苍穹",
   "passiveName": "灵魂汲取",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低减伤 10%，持续 2 回合（50% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，回复造成伤害的 20%。",
   "passiveDesc": "超杀后治疗自身：超攻 ×40% + 目标最大生命 6%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "damageReduce",
      "pct": -0.1,
      "turns": 2,
      "chance": 0.5
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "lifesteal": 0.2
     }
    ]
   },
   "passiveOp": {
    "name": "灵魂汲取",
    "triggers": {
     "afterSuper": [
      {
       "type": "heal",
       "target": "self",
       "satkMult": 0.4,
       "hpPct": 0.06
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "duola",
   "group": "梦之队",
   "name": "哆啦梦梦",
   "evolvedName": "奥义哆啦梦梦",
   "noEvolution": false,
   "element": "light",
   "originElement": "机械",
   "role": "tank",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "metal",
   "flavor": "梦之队成员，守护梦之岛的经典伙伴。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 2202,
    "patk": 305,
    "matk": 110,
    "pdef": 317,
    "mdef": 289,
    "satk": 364,
    "sdef": 270,
    "spd": 201
   },
   "growth": {
    "hp": 149.8,
    "patk": 21.33,
    "matk": 6.25,
    "pdef": 20.7,
    "mdef": 19.23,
    "satk": 26.14,
    "sdef": 18.79,
    "spd": 5.81
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "哆啦梦梦",
     "normalName": "铁甲钢拳",
     "superName": "变形金刚",
     "passiveName": "钢铁意志",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；为自身提供最大生命 6% 的护盾。",
     "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害；为全体友方提供最大生命 10% 的护盾；使自身提升物防、魔防 15%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.06
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.8
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "pdef",
         "mdef"
        ],
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "钢铁意志",
      "triggers": {
       "start": [
        {
         "type": "shield",
         "target": "self",
         "hpPct": 0.15
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "奥义哆啦梦梦",
     "normalName": "钢刺螺旋",
     "superName": "超合金战甲",
     "passiveName": "钢铁意志",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；为自身提供最大生命 8% 的护盾；治疗自身：目标最大生命 3%。",
     "superDesc": "对同路最靠前的敌人造成 210% 超攻伤害；为全体友方提供最大生命 14% 的护盾；使全体友方提升减伤 10%，持续 2 回合；治疗自身：目标最大生命 6%。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.08
       },
       {
        "type": "heal",
        "target": "self",
        "satkMult": 0,
        "hpPct": 0.03
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.1
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.14
       },
       {
        "type": "buff",
        "target": "allAllies",
        "stat": "damageReduce",
        "pct": 0.1,
        "turns": 2
       },
       {
        "type": "heal",
        "target": "self",
        "satkMult": 0,
        "hpPct": 0.06
       }
      ]
     },
     "passiveOp": {
      "name": "钢铁意志",
      "triggers": {
       "start": [
        {
         "type": "shield",
         "target": "self",
         "hpPct": 0.2
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "触发奥义·钢铁意志，全属性提升并恢复自身血量",
     "originSuperEffect": "触发奥义·钢铁意志，全属性提升并恢复自身血量，减伤同时被攻击恢复自身血量"
    }
   ],
   "chain": [
    {
     "name": "哆啦梦梦",
     "normalName": "铁甲钢拳",
     "superName": "变形金刚",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "奥义哆啦梦梦",
     "normalName": "钢刺螺旋",
     "superName": "超合金战甲",
     "normalEffect": "触发奥义·钢铁意志，全属性提升并恢复自身血量",
     "superEffect": "触发奥义·钢铁意志，全属性提升并恢复自身血量，减伤同时被攻击恢复自身血量"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "触发奥义·钢铁意志，全属性提升并恢复自身血量",
     "superEffect": "触发奥义·钢铁意志，全属性提升并恢复自身血量，减伤同时被攻击恢复自身血量"
    }
   },
   "art": "assets/pets/duola_base.png",
   "artEvolved": "assets/pets/duola_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/24636.html",
    "http://aoqi.100bt.com/jingling/88233.html"
   ],
   "shopPrice": 1016,
   "normalName": "铁甲钢拳",
   "superName": "变形金刚",
   "passiveName": "钢铁意志",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；为自身提供最大生命 6% 的护盾。",
   "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害；为全体友方提供最大生命 10% 的护盾；使自身提升物防、魔防 15%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.06
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1.8
     },
     {
      "type": "shield",
      "target": "allAllies",
      "hpPct": 0.1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "pdef",
       "mdef"
      ],
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "钢铁意志",
    "triggers": {
     "start": [
      {
       "type": "shield",
       "target": "self",
       "hpPct": 0.15
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "chaoneng",
   "group": "梦之队",
   "name": "超能梦梦",
   "evolvedName": "奥义·超能梦梦",
   "noEvolution": false,
   "element": "dark",
   "originElement": "超能",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "psychic",
   "flavor": "梦之队成员，守护梦之岛的经典伙伴。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 1328,
    "patk": 424,
    "matk": 93,
    "pdef": 167,
    "mdef": 164,
    "satk": 363,
    "sdef": 167,
    "spd": 252
   },
   "growth": {
    "hp": 85.05,
    "patk": 37.11,
    "matk": 5.3,
    "pdef": 10.71,
    "mdef": 10.52,
    "satk": 27.21,
    "sdef": 10.73,
    "spd": 8
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "超能梦梦",
     "normalName": "威力光波",
     "superName": "震荡风暴",
     "passiveName": "超梦归来",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升暴击率 10%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +20%，无视格挡；使自身提升暴击率 25%，持续 2 回合。",
     "passiveDesc": "每回合开始时使自身提升暴击率 8%，持续整场（最多叠加 5 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "critBonus": 0.2,
        "cannotBlock": true
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.25,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "超梦归来",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0,
         "maxStacks": 5
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "提升自身暴击率40%,且对手不会格挡此次攻击"
    },
    {
     "name": "奥义·超能梦梦",
     "normalName": "动感光波",
     "superName": "无敌震荡波",
     "passiveName": "超梦归来",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升全属性 8%，持续 2 回合；使自身提升暴击率 10%，持续整场（最多叠加 5 层）。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害，必定暴击，无视格挡。",
     "passiveDesc": "每回合开始时使自身提升暴击率 10%，持续整场（最多叠加 5 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "all",
        "pct": 0.08,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.1,
        "turns": 0,
        "maxStacks": 5
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7,
        "guaranteedCrit": true,
        "cannotBlock": true
       }
      ]
     },
     "passiveOp": {
      "name": "超梦归来",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0,
         "maxStacks": 5
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "触发奥义·超梦归来全属性提升，每回合提升自身暴击率，可叠加提升",
     "originSuperEffect": "必定暴击，且对手不会格挡此次攻击"
    }
   ],
   "chain": [
    {
     "name": "超能梦梦",
     "normalName": "威力光波",
     "superName": "震荡风暴",
     "normalEffect": "无",
     "superEffect": "提升自身暴击率40%,且对手不会格挡此次攻击"
    },
    {
     "name": "奥义·超能梦梦",
     "normalName": "动感光波",
     "superName": "无敌震荡波",
     "normalEffect": "触发奥义·超梦归来全属性提升，每回合提升自身暴击率，可叠加提升",
     "superEffect": "必定暴击，且对手不会格挡此次攻击"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "提升自身暴击率40%,且对手不会格挡此次攻击"
    },
    "evolved": {
     "normalEffect": "触发奥义·超梦归来全属性提升，每回合提升自身暴击率，可叠加提升",
     "superEffect": "必定暴击，且对手不会格挡此次攻击"
    }
   },
   "art": "assets/pets/chaoneng_base.png",
   "artEvolved": "assets/pets/chaoneng_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/117667.html",
    "http://aoqi.100bt.com/jingling/119301.html"
   ],
   "shopPrice": 1024,
   "normalName": "威力光波",
   "superName": "震荡风暴",
   "passiveName": "超梦归来",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升暴击率 10%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +20%，无视格挡；使自身提升暴击率 25%，持续 2 回合。",
   "passiveDesc": "每回合开始时使自身提升暴击率 8%，持续整场（最多叠加 5 层）。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "critChance",
      "pct": 0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "critBonus": 0.2,
      "cannotBlock": true
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "critChance",
      "pct": 0.25,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "超梦归来",
    "triggers": {
     "turnStart": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0,
       "maxStacks": 5
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "nuoya",
   "group": "五王",
   "name": "小诺",
   "evolvedName": "诺亚",
   "noEvolution": false,
   "element": "light",
   "originElement": "超能",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "epic",
   "motion": "magic",
   "vfx": "psychic",
   "flavor": "五王之一，奥奇大陆的传说精灵。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1048,
    "patk": 418,
    "matk": 1490,
    "pdef": 237,
    "mdef": 650,
    "satk": 2274,
    "sdef": 354,
    "spd": 39
   },
   "growth": {
    "hp": 24.6982,
    "patk": 9.8657,
    "matk": 35.1072,
    "pdef": 5.6014,
    "mdef": 15.3306,
    "satk": 53.6056,
    "sdef": 8.3531,
    "spd": 0.9315
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小诺",
     "normalName": "流光破晓",
     "superName": "传奇星印",
     "passiveName": "星之印记",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升魔攻 20%，持续 2 回合（60% 概率）。",
     "superDesc": "对随机 1 名敌人造成 250% 超攻伤害。",
     "passiveDesc": "每回合开始时使自身提升魔攻 10%，持续整场（最多叠加 4 层），使自身提升命中率 8%，持续整场（最多叠加 4 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.2,
        "turns": 2,
        "chance": 0.6
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 2.5,
        "count": 1
       }
      ]
     },
     "passiveOp": {
      "name": "星之印记",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "matk",
         "pct": 0.1,
         "turns": 0,
         "maxStacks": 4
        },
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.08,
         "turns": 0,
         "maxStacks": 4
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高几率提高魔攻",
     "originSuperEffect": "随机攻击敌方一位精灵"
    },
    {
     "name": "诺亚",
     "normalName": "锋芒破晓",
     "superName": "创世天芒阵",
     "passiveName": "星之印记",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使自身提升魔攻 22%，持续 2 回合（65% 概率）。",
     "superDesc": "对随机 2 名敌人造成 180% 超攻伤害。",
     "passiveDesc": "每回合开始时使自身提升魔攻 12%，持续整场（最多叠加 5 层），使自身提升命中率 10%，持续整场（最多叠加 5 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.22,
        "turns": 2,
        "chance": 0.65
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 1.8,
        "count": 2
       }
      ]
     },
     "passiveOp": {
      "name": "星之印记",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "matk",
         "pct": 0.12,
         "turns": 0,
         "maxStacks": 5
        },
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.1,
         "turns": 0,
         "maxStacks": 5
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "每回合提升自身命中率和魔攻，可叠加提升",
     "originSuperEffect": "随机攻击敌方一位精灵"
    }
   ],
   "chain": [
    {
     "name": "小诺",
     "normalName": "流光破晓",
     "superName": "传奇星印",
     "normalEffect": "高几率提高魔攻",
     "superEffect": "随机攻击敌方一位精灵"
    },
    {
     "name": "诺亚",
     "normalName": "锋芒破晓",
     "superName": "创世天芒阵",
     "normalEffect": "每回合提升自身命中率和魔攻，可叠加提升",
     "superEffect": "随机攻击敌方一位精灵"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "高几率提高魔攻",
     "superEffect": "随机攻击敌方一位精灵"
    },
    "evolved": {
     "normalEffect": "每回合提升自身命中率和魔攻，可叠加提升",
     "superEffect": "随机攻击敌方一位精灵"
    }
   },
   "art": "assets/pets/nuoya_base.png",
   "artEvolved": "assets/pets/nuoya_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/54616.html",
    "http://aoqi.100bt.com/jingling/55985.html"
   ],
   "shopPrice": 1032,
   "normalName": "流光破晓",
   "superName": "传奇星印",
   "passiveName": "星之印记",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升魔攻 20%，持续 2 回合（60% 概率）。",
   "superDesc": "对随机 1 名敌人造成 250% 超攻伤害。",
   "passiveDesc": "每回合开始时使自身提升魔攻 10%，持续整场（最多叠加 4 层），使自身提升命中率 8%，持续整场（最多叠加 4 层）。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "matk",
      "pct": 0.2,
      "turns": 2,
      "chance": 0.6
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "randomEnemy",
      "mult": 2.5,
      "count": 1
     }
    ]
   },
   "passiveOp": {
    "name": "星之印记",
    "triggers": {
     "turnStart": [
      {
       "type": "buff",
       "target": "self",
       "stat": "matk",
       "pct": 0.1,
       "turns": 0,
       "maxStacks": 4
      },
      {
       "type": "buff",
       "target": "self",
       "stat": "hitChance",
       "pct": 0.08,
       "turns": 0,
       "maxStacks": 4
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "xiuer",
   "group": "五王",
   "name": "阿修",
   "evolvedName": "修尔",
   "noEvolution": false,
   "element": "dark",
   "originElement": "恶魔",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "normal",
   "flavor": "五王之一，奥奇大陆的传说精灵。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 971,
    "patk": 953,
    "matk": 465,
    "pdef": 224,
    "mdef": 309,
    "satk": 2232,
    "sdef": 317,
    "spd": 47
   },
   "growth": {
    "hp": 22.8786,
    "patk": 22.4618,
    "matk": 10.9623,
    "pdef": 5.2944,
    "mdef": 7.2844,
    "satk": 52.6082,
    "sdef": 7.4869,
    "spd": 1.1179
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "阿修",
     "normalName": "暗刃裂穿",
     "superName": "瞬息星芒",
     "passiveName": "利爪克星",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，敌方有武系精灵时伤害 ×1.2；若敌方有武系精灵，使自身提升物攻 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，己阵暗系精灵 ≥ 1 只时伤害 ×1.15。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "bonusIf": {
         "enemyOrigin": "武",
         "mult": 1.2
        }
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.15,
        "turns": 2,
        "cond": {
         "enemyOrigin": "武"
        }
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "bonusIf": {
         "allyOrigin": "暗",
         "mult": 1.15
        }
       }
      ]
     },
     "passiveOp": {
      "name": "利爪克星",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "当敌阵有利爪特长精灵存在时，提升物攻",
     "originSuperEffect": "高几率增加伤害30%"
    },
    {
     "name": "修尔",
     "normalName": "暗刃破袭",
     "superName": "末日天星落",
     "passiveName": "利爪克星",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，敌方有武系精灵时伤害 ×1.25；若敌方有武系精灵，使自身提升物攻 18%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害；使目标痛苦：每回合受到 30% 超攻的持续伤害，持续 2 回合（30% 概率）；使自身提升伤害 15%，持续 2 回合（70% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "bonusIf": {
         "enemyOrigin": "武",
         "mult": 1.25
        }
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.18,
        "turns": 2,
        "cond": {
         "enemyOrigin": "武"
        }
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6
       },
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "pain",
        "pctAtk": 0.3,
        "turns": 2,
        "chance": 0.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damage",
        "pct": 0.15,
        "turns": 2,
        "chance": 0.7
       }
      ]
     },
     "passiveOp": {
      "name": "利爪克星",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "当敌阵利爪特长精灵越多，增加物攻越多",
     "originSuperEffect": "70%概率增加伤害35%，30%概率使对手陷入痛苦状态"
    }
   ],
   "chain": [
    {
     "name": "阿修",
     "normalName": "暗刃裂穿",
     "superName": "瞬息星芒",
     "normalEffect": "当敌阵有利爪特长精灵存在时，提升物攻",
     "superEffect": "高几率增加伤害30%"
    },
    {
     "name": "修尔",
     "normalName": "暗刃破袭",
     "superName": "末日天星落",
     "normalEffect": "当敌阵利爪特长精灵越多，增加物攻越多",
     "superEffect": "70%概率增加伤害35%，30%概率使对手陷入痛苦状态"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "当敌阵有利爪特长精灵存在时，提升物攻",
     "superEffect": "高几率增加伤害30%"
    },
    "evolved": {
     "normalEffect": "当敌阵利爪特长精灵越多，增加物攻越多",
     "superEffect": "70%概率增加伤害35%，30%概率使对手陷入痛苦状态"
    }
   },
   "art": "assets/pets/xiuer_base.png",
   "artEvolved": "assets/pets/xiuer_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/54619.html",
    "http://aoqi.100bt.com/jingling/55988.html"
   ],
   "shopPrice": 1040,
   "normalName": "暗刃裂穿",
   "superName": "瞬息星芒",
   "passiveName": "利爪克星",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，敌方有武系精灵时伤害 ×1.2；若敌方有武系精灵，使自身提升物攻 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，己阵暗系精灵 ≥ 1 只时伤害 ×1.15。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "bonusIf": {
       "enemyOrigin": "武",
       "mult": 1.2
      }
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.15,
      "turns": 2,
      "cond": {
       "enemyOrigin": "武"
      }
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "bonusIf": {
       "allyOrigin": "暗",
       "mult": 1.15
      }
     }
    ]
   },
   "passiveOp": {
    "name": "利爪克星",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "longyan",
   "group": "五王",
   "name": "小炎",
   "evolvedName": "龙炎",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "fire",
   "flavor": "五王之一，奥奇大陆的传说精灵。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1533,
    "patk": 478,
    "matk": 108,
    "pdef": 188,
    "mdef": 188,
    "satk": 423,
    "sdef": 191,
    "spd": 296
   },
   "growth": {
    "hp": 98.14,
    "patk": 41.93,
    "matk": 6.26,
    "pdef": 12.15,
    "mdef": 12.12,
    "satk": 31.72,
    "sdef": 12.25,
    "spd": 9.47
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小炎",
     "normalName": "火炎爆",
     "superName": "炎灭火舞",
     "passiveName": "战神之血",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 15%，持续 2 回合；使目标降低物攻 10%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升减伤 30%，持续 2 回合；使自身提升吸血 30%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.15,
        "turns": 2
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "patk",
        "pct": -0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damageReduce",
        "pct": 0.3,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "lifesteal",
        "pct": 0.3,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "战神之血",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高概率吸收对手800点物攻",
     "originSuperEffect": "吸收一定量伤害，并将吸收的伤害转化成自身物攻"
    },
    {
     "name": "龙炎",
     "normalName": "爆炎流星",
     "superName": "战龙火炎啸",
     "passiveName": "战神之血",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物攻 18%，持续 2 回合；使目标降低物攻、物防 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害；使自身提升减伤 50%，持续 2 回合；使自身提升吸血 40%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.18,
        "turns": 2
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "patk",
         "pdef"
        ],
        "pct": -0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damageReduce",
        "pct": 0.5,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "lifesteal",
        "pct": 0.4,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "战神之血",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "吸收对手物攻和物防各35%，可叠加提升。",
     "originSuperEffect": "进入战神·血脉状态，受到的所有伤害降低50%.且受伤的血量转化成自身物攻"
    }
   ],
   "chain": [
    {
     "name": "小炎",
     "normalName": "火炎爆",
     "superName": "炎灭火舞",
     "normalEffect": "高概率吸收对手800点物攻",
     "superEffect": "吸收一定量伤害，并将吸收的伤害转化成自身物攻"
    },
    {
     "name": "龙炎",
     "normalName": "爆炎流星",
     "superName": "战龙火炎啸",
     "normalEffect": "吸收对手物攻和物防各35%，可叠加提升。",
     "superEffect": "进入战神·血脉状态，受到的所有伤害降低50%.且受伤的血量转化成自身物攻"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "高概率吸收对手800点物攻",
     "superEffect": "吸收一定量伤害，并将吸收的伤害转化成自身物攻"
    },
    "evolved": {
     "normalEffect": "吸收对手物攻和物防各35%，可叠加提升。",
     "superEffect": "进入战神·血脉状态，受到的所有伤害降低50%.且受伤的血量转化成自身物攻"
    }
   },
   "art": "assets/pets/longyan_base.png",
   "artEvolved": "assets/pets/longyan_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/93497.html",
    "http://aoqi.100bt.com/jingling/113529.html"
   ],
   "shopPrice": 1048,
   "normalName": "火炎爆",
   "superName": "炎灭火舞",
   "passiveName": "战神之血",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 15%，持续 2 回合；使目标降低物攻 10%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升减伤 30%，持续 2 回合；使自身提升吸血 30%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.15,
      "turns": 2
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "patk",
      "pct": -0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "damageReduce",
      "pct": 0.3,
      "turns": 2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "lifesteal",
      "pct": 0.3,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "战神之血",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "arui",
   "group": "五王",
   "name": "阿瑞",
   "evolvedName": "神拳阿瑞斯",
   "noEvolution": false,
   "element": "grass",
   "originElement": "草",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "grass",
   "flavor": "五王之一，奥奇大陆的传说精灵。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1492,
    "patk": 473,
    "matk": 106,
    "pdef": 185,
    "mdef": 188,
    "satk": 412,
    "sdef": 185,
    "spd": 285
   },
   "growth": {
    "hp": 95.39,
    "patk": 41.42,
    "matk": 6.12,
    "pdef": 11.92,
    "mdef": 12.04,
    "satk": 30.9,
    "sdef": 12.04,
    "spd": 9.13
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "阿瑞",
     "normalName": "绿藤拳",
     "superName": "无极叶旋",
     "passiveName": "吃货",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防、魔防 12%，持续整场（最多叠加 4 层）。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标眩晕 1 回合（50% 概率）；使自身提升物攻 15%，持续 2 回合。",
     "passiveDesc": "每回合开始时使自身提升物防、魔防 10%，持续整场（最多叠加 4 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "pdef",
         "mdef"
        ],
        "pct": 0.12,
        "turns": 0,
        "maxStacks": 4
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.5
         }
        ]
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "吃货",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": [
          "pdef",
          "mdef"
         ],
         "pct": 0.1,
         "turns": 0,
         "maxStacks": 4
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高概率进入吃货状态,自身物攻一定量转化成物防和魔防",
     "originSuperEffect": "吃货状态下，50%概率变身超能阿瑞"
    },
    {
     "name": "神拳阿瑞斯",
     "normalName": "爆裂神拳",
     "superName": "森罗神裂拳",
     "passiveName": "大力丸",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物攻、超攻 12%，持续整场（最多叠加 4 层）。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，并使目标眩晕 1 回合（80% 概率）；使自身提升物攻、超攻 15%，持续 2 回合。",
     "passiveDesc": "每回合开始时使自身提升物攻、超攻 12%，持续整场（最多叠加 4 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "patk",
         "satk"
        ],
        "pct": 0.12,
        "turns": 0,
        "maxStacks": 4
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.8
         }
        ]
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "patk",
         "satk"
        ],
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "大力丸",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": [
          "patk",
          "satk"
         ],
         "pct": 0.12,
         "turns": 0,
         "maxStacks": 4
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "每回合吃一个大力丸，提升自身物攻和超攻，可叠加提升，最多吃四个大力丸",
     "originSuperEffect": "吃的大力丸越多，自身物防和超防转化成自身物攻和超攻越多，同时80%概率击晕对手"
    }
   ],
   "chain": [
    {
     "name": "阿瑞",
     "normalName": "绿藤拳",
     "superName": "无极叶旋",
     "normalEffect": "高概率进入吃货状态,自身物攻一定量转化成物防和魔防",
     "superEffect": "吃货状态下，50%概率变身超能阿瑞"
    },
    {
     "name": "神拳阿瑞斯",
     "normalName": "爆裂神拳",
     "superName": "森罗神裂拳",
     "normalEffect": "每回合吃一个大力丸，提升自身物攻和超攻，可叠加提升，最多吃四个大力丸",
     "superEffect": "吃的大力丸越多，自身物防和超防转化成自身物攻和超攻越多，同时80%概率击晕对手"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "高概率进入吃货状态,自身物攻一定量转化成物防和魔防",
     "superEffect": "吃货状态下，50%概率变身超能阿瑞"
    },
    "evolved": {
     "normalEffect": "每回合吃一个大力丸，提升自身物攻和超攻，可叠加提升，最多吃四个大力丸",
     "superEffect": "吃的大力丸越多，自身物防和超防转化成自身物攻和超攻越多，同时80%概率击晕对手"
    }
   },
   "art": "assets/pets/arui_base.png",
   "artEvolved": "assets/pets/arui_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/93589.html",
    "http://aoqi.100bt.com/jingling/120785.html"
   ],
   "shopPrice": 1056,
   "normalName": "绿藤拳",
   "superName": "无极叶旋",
   "passiveName": "吃货",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防、魔防 12%，持续整场（最多叠加 4 层）。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标眩晕 1 回合（50% 概率）；使自身提升物攻 15%，持续 2 回合。",
   "passiveDesc": "每回合开始时使自身提升物防、魔防 10%，持续整场（最多叠加 4 层）。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "pdef",
       "mdef"
      ],
      "pct": 0.12,
      "turns": 0,
      "maxStacks": 4
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.5
       }
      ]
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "吃货",
    "triggers": {
     "turnStart": [
      {
       "type": "buff",
       "target": "self",
       "stat": [
        "pdef",
        "mdef"
       ],
       "pct": 0.1,
       "turns": 0,
       "maxStacks": 4
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "dishi",
   "group": "五王",
   "name": "小天",
   "evolvedName": "帝释天",
   "noEvolution": false,
   "element": "light",
   "originElement": "光",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "light",
   "flavor": "五王之一，奥奇大陆的传说精灵。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1568,
    "patk": 515,
    "matk": 106,
    "pdef": 197,
    "mdef": 194,
    "satk": 428,
    "sdef": 197,
    "spd": 294
   },
   "growth": {
    "hp": 100.31,
    "patk": 44.98,
    "matk": 6.06,
    "pdef": 12.68,
    "mdef": 12.4,
    "satk": 32.14,
    "sdef": 12.65,
    "spd": 9.4
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小天",
     "normalName": "潜能爆发",
     "superName": "冲天疾风破",
     "passiveName": "天神之翼",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻、超攻 12%，持续 2 回合；使自身提升暴击率 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +35%。",
     "passiveDesc": "每回合开始时使自身提升闪避率 8%，持续整场（最多叠加 3 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "patk",
         "satk"
        ],
        "pct": 0.12,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "critBonus": 0.35
       }
      ]
     },
     "passiveOp": {
      "name": "天神之翼",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.08,
         "turns": 0,
         "maxStacks": 3
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "领悟对手的所有增益效果，并加给自身",
     "originSuperEffect": "无"
    },
    {
     "name": "帝释天",
     "normalName": "天神之翼",
     "superName": "惊天疾风袭",
     "passiveName": "天神之翼",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物攻、超攻 15%，持续 2 回合；使自身提升暴击率 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，暴击率 +60%；使自身提升闪避率 30%，持续 2 回合。",
     "passiveDesc": "每回合开始时使自身提升闪避率 10%，持续整场（最多叠加 4 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "patk",
         "satk"
        ],
        "pct": 0.15,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "critBonus": 0.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.3,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "天神之翼",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.1,
         "turns": 0,
         "maxStacks": 4
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "领悟对手的所有增益效果，并加给自身",
     "originSuperEffect": "超攻增加1000"
    }
   ],
   "chain": [
    {
     "name": "小天",
     "normalName": "潜能爆发",
     "superName": "冲天疾风破",
     "normalEffect": "领悟对手的所有增益效果，并加给自身",
     "superEffect": "无"
    },
    {
     "name": "帝释天",
     "normalName": "天神之翼",
     "superName": "惊天疾风袭",
     "normalEffect": "领悟对手的所有增益效果，并加给自身",
     "superEffect": "超攻增加1000"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "领悟对手的所有增益效果，并加给自身",
     "superEffect": "无"
    },
    "evolved": {
     "normalEffect": "领悟对手的所有增益效果，并加给自身",
     "superEffect": "超攻增加1000"
    }
   },
   "art": "assets/pets/dishi_base.png",
   "artEvolved": "assets/pets/dishi_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/81048.html"
   ],
   "shopPrice": 1064,
   "normalName": "潜能爆发",
   "superName": "冲天疾风破",
   "passiveName": "天神之翼",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻、超攻 12%，持续 2 回合；使自身提升暴击率 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +35%。",
   "passiveDesc": "每回合开始时使自身提升闪避率 8%，持续整场（最多叠加 3 层）。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "patk",
       "satk"
      ],
      "pct": 0.12,
      "turns": 2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "critChance",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "critBonus": 0.35
     }
    ]
   },
   "passiveOp": {
    "name": "天神之翼",
    "triggers": {
     "turnStart": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.08,
       "turns": 0,
       "maxStacks": 3
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "qilin",
   "group": "神兽",
   "name": "麒麟",
   "evolvedName": "麒麟",
   "noEvolution": true,
   "element": "light",
   "originElement": "光",
   "role": "tank",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "light",
   "flavor": "神兽团队成员，镇守一方的远古神兽。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 2120,
    "patk": 301,
    "matk": 105,
    "pdef": 301,
    "mdef": 277,
    "satk": 343,
    "sdef": 253,
    "spd": 199
   },
   "growth": {
    "hp": 144.37,
    "patk": 21.14,
    "matk": 5.93,
    "pdef": 19.58,
    "mdef": 18.5,
    "satk": 24.57,
    "sdef": 17.72,
    "spd": 5.71
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "麒麟",
     "normalName": "麟压四方",
     "superName": "神圣麒麟破",
     "passiveName": "麒麟之躯",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻、伤害 12%，持续整场（最多叠加 3 层）。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，回复造成伤害的 30%；使自身提升吸血 30%，持续 2 回合。",
     "passiveDesc": "受到的伤害降低 30%，并将吸收量永久转化为自身物攻（可叠加）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "patk",
         "damage"
        ],
        "pct": 0.12,
        "turns": 0,
        "maxStacks": 3
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "lifesteal": 0.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "lifesteal",
        "pct": 0.3,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "麒麟之躯",
      "triggers": {},
      "flags": {
       "absorb": {
        "pct": 0.3,
        "stat": "patk"
       }
      }
     },
     "originNormalEffect": "攻击时，提升自身伤害，血量和血量上限各1200点，所有效果可叠加提升，最高提升3600点",
     "originSuperEffect": "吸收受到的30%伤害并转化为自身物攻；且两回合内，攻击吸血"
    }
   ],
   "chain": [
    {
     "name": "麒麟",
     "normalName": "麟压四方",
     "superName": "神圣麒麟破",
     "normalEffect": "攻击时，提升自身伤害，血量和血量上限各1200点，所有效果可叠加提升，最高提升3600点",
     "superEffect": "吸收受到的30%伤害并转化为自身物攻；且两回合内，攻击吸血"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "攻击时，提升自身伤害，血量和血量上限各1200点，所有效果可叠加提升，最高提升3600点",
     "superEffect": "吸收受到的30%伤害并转化为自身物攻；且两回合内，攻击吸血"
    },
    "evolved": null
   },
   "art": "assets/pets/qilin_base.png",
   "artEvolved": "",
   "sources": [
    "http://aoqi.100bt.com/jingling/186941.html"
   ],
   "shopPrice": 1072,
   "normalName": "麟压四方",
   "superName": "神圣麒麟破",
   "passiveName": "麒麟之躯",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻、伤害 12%，持续整场（最多叠加 3 层）。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，回复造成伤害的 30%；使自身提升吸血 30%，持续 2 回合。",
   "passiveDesc": "受到的伤害降低 30%，并将吸收量永久转化为自身物攻（可叠加）。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "patk",
       "damage"
      ],
      "pct": 0.12,
      "turns": 0,
      "maxStacks": 3
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "lifesteal": 0.3
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "lifesteal",
      "pct": 0.3,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "麒麟之躯",
    "triggers": {},
    "flags": {
     "absorb": {
      "pct": 0.3,
      "stat": "patk"
     }
    }
   }
  },
  {
   "id": "zhuque",
   "group": "神兽",
   "name": "朱雀",
   "evolvedName": "朱雀",
   "noEvolution": true,
   "element": "fire",
   "originElement": "火",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "epic",
   "motion": "magic",
   "vfx": "fire",
   "flavor": "神兽团队成员，镇守一方的远古神兽。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1240,
    "patk": 87,
    "matk": 402,
    "pdef": 157,
    "mdef": 157,
    "satk": 332,
    "sdef": 157,
    "spd": 240
   },
   "growth": {
    "hp": 79.35,
    "patk": 4.95,
    "matk": 35.25,
    "pdef": 10.17,
    "mdef": 10.2,
    "satk": 24.89,
    "sdef": 10.2,
    "spd": 7.65
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "朱雀",
     "normalName": "炎袭",
     "superName": "天炎真火噬",
     "passiveName": "真炎",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害，并使目标烧伤：每回合受到 35% 超攻的持续伤害，持续 2 回合；使自身提升减伤 10%，持续整场（最多叠加 6 层）。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，并使目标烧伤：每回合受到 50% 超攻的持续伤害，持续 3 回合；使自身提升减伤 10%，持续整场（最多叠加 6 层）；使自身提升减伤 10%，持续整场（最多叠加 6 层）。",
     "passiveDesc": "每回合开始时使自身提升减伤 8%，持续整场（最多叠加 6 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.35,
          "turns": 2
         }
        ]
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damageReduce",
        "pct": 0.1,
        "turns": 0,
        "maxStacks": 6
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.5,
          "turns": 3
         }
        ]
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damageReduce",
        "pct": 0.1,
        "turns": 0,
        "maxStacks": 6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damageReduce",
        "pct": 0.1,
        "turns": 0,
        "maxStacks": 6
       }
      ]
     },
     "passiveOp": {
      "name": "真炎",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.08,
         "turns": 0,
         "maxStacks": 6
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "进入真炎状态；每次出手叠加一层真炎，吸收大量伤害，并烧伤对手，最多可叠加提升至六层，吸收12000点伤害，烧伤对手7200点血量",
     "originSuperEffect": "直接提升二层真炎"
    }
   ],
   "chain": [
    {
     "name": "朱雀",
     "normalName": "炎袭",
     "superName": "天炎真火噬",
     "normalEffect": "进入真炎状态；每次出手叠加一层真炎，吸收大量伤害，并烧伤对手，最多可叠加提升至六层，吸收12000点伤害，烧伤对手7200点血量",
     "superEffect": "直接提升二层真炎"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "进入真炎状态；每次出手叠加一层真炎，吸收大量伤害，并烧伤对手，最多可叠加提升至六层，吸收12000点伤害，烧伤对手7200点血量",
     "superEffect": "直接提升二层真炎"
    },
    "evolved": null
   },
   "art": "assets/pets/zhuque_base.png",
   "artEvolved": "",
   "sources": [
    "http://aoqi.100bt.com/jingling/177478.html"
   ],
   "shopPrice": 1080,
   "normalName": "炎袭",
   "superName": "天炎真火噬",
   "passiveName": "真炎",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害，并使目标烧伤：每回合受到 35% 超攻的持续伤害，持续 2 回合；使自身提升减伤 10%，持续整场（最多叠加 6 层）。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，并使目标烧伤：每回合受到 50% 超攻的持续伤害，持续 3 回合；使自身提升减伤 10%，持续整场（最多叠加 6 层）；使自身提升减伤 10%，持续整场（最多叠加 6 层）。",
   "passiveDesc": "每回合开始时使自身提升减伤 8%，持续整场（最多叠加 6 层）。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "burn",
        "pctAtk": 0.35,
        "turns": 2
       }
      ]
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "damageReduce",
      "pct": 0.1,
      "turns": 0,
      "maxStacks": 6
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "burn",
        "pctAtk": 0.5,
        "turns": 3
       }
      ]
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "damageReduce",
      "pct": 0.1,
      "turns": 0,
      "maxStacks": 6
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "damageReduce",
      "pct": 0.1,
      "turns": 0,
      "maxStacks": 6
     }
    ]
   },
   "passiveOp": {
    "name": "真炎",
    "triggers": {
     "turnStart": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damageReduce",
       "pct": 0.08,
       "turns": 0,
       "maxStacks": 6
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "xuanwu",
   "group": "神兽",
   "name": "玄武",
   "evolvedName": "玄武",
   "noEvolution": true,
   "element": "water",
   "originElement": "水",
   "role": "tank",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "water",
   "flavor": "神兽团队成员，镇守一方的远古神兽。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 2195,
    "patk": 308,
    "matk": 107,
    "pdef": 302,
    "mdef": 269,
    "satk": 343,
    "sdef": 251,
    "spd": 194
   },
   "growth": {
    "hp": 149.33,
    "patk": 21.53,
    "matk": 6.15,
    "pdef": 19.59,
    "mdef": 17.89,
    "satk": 24.64,
    "sdef": 17.41,
    "spd": 5.58
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "玄武",
     "normalName": "荆棘玄甲",
     "superName": "真武镇山河",
     "passiveName": "荆棘玄甲",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
     "superDesc": "治疗自身：目标最大生命 20%；为自身提供最大生命 15% 的护盾。",
     "passiveDesc": "受到普攻时反弹 30% 伤害，被暴击时反弹 120% 伤害。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "self",
        "satkMult": 0,
        "hpPct": 0.2
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.15
       }
      ]
     },
     "passiveOp": {
      "name": "荆棘玄甲",
      "triggers": {},
      "flags": {
       "thorns": {
        "normalPct": 0.3,
        "critPct": 1.2
       }
      }
     },
     "originNormalEffect": "反弹30%的普通伤害给对手，反弹120%的暴击伤害给对手",
     "originSuperEffect": "恢复自身血量5000点"
    }
   ],
   "chain": [
    {
     "name": "玄武",
     "normalName": "荆棘玄甲",
     "superName": "真武镇山河",
     "normalEffect": "反弹30%的普通伤害给对手，反弹120%的暴击伤害给对手",
     "superEffect": "恢复自身血量5000点"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "反弹30%的普通伤害给对手，反弹120%的暴击伤害给对手",
     "superEffect": "恢复自身血量5000点"
    },
    "evolved": null
   },
   "art": "assets/pets/xuanwu_base.png",
   "artEvolved": "",
   "sources": [
    "http://aoqi.100bt.com/jingling/171947.html"
   ],
   "shopPrice": 1088,
   "normalName": "荆棘玄甲",
   "superName": "真武镇山河",
   "passiveName": "荆棘玄甲",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
   "superDesc": "治疗自身：目标最大生命 20%；为自身提供最大生命 15% 的护盾。",
   "passiveDesc": "受到普攻时反弹 30% 伤害，被暴击时反弹 120% 伤害。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "heal",
      "target": "self",
      "satkMult": 0,
      "hpPct": 0.2
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.15
     }
    ]
   },
   "passiveOp": {
    "name": "荆棘玄甲",
    "triggers": {},
    "flags": {
     "thorns": {
      "normalPct": 0.3,
      "critPct": 1.2
     }
    }
   }
  },
  {
   "id": "qinglong",
   "group": "神兽",
   "name": "青龙",
   "evolvedName": "青龙",
   "noEvolution": true,
   "element": "water",
   "originElement": "龙",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "dragon",
   "flavor": "神兽团队成员，镇守一方的远古神兽。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1232,
    "patk": 398,
    "matk": 87,
    "pdef": 154,
    "mdef": 154,
    "satk": 336,
    "sdef": 159,
    "spd": 231
   },
   "growth": {
    "hp": 78.79,
    "patk": 34.82,
    "matk": 4.98,
    "pdef": 9.98,
    "mdef": 9.93,
    "satk": 25.24,
    "sdef": 10.23,
    "spd": 7.37
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "青龙",
     "normalName": "青龙之怒",
     "superName": "龙啸九天",
     "passiveName": "青龙之怒",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 12%，持续整场（最多叠加 5 层）。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害；使目标降低减伤 30%，持续 2 回合；使自身提升物攻 15%，持续 2 回合。",
     "passiveDesc": "阵亡时对随机 2 名敌人造成 180% 攻击伤害，使随机 1 名敌人气势 -25。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.12,
        "turns": 0,
        "maxStacks": 5
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "damageReduce",
        "pct": -0.3,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "青龙之怒",
      "triggers": {
       "onDeath": [
        {
         "type": "damage",
         "target": "randomEnemy",
         "mult": 1.8,
         "count": 2
        },
        {
         "type": "rage",
         "target": "randomEnemy",
         "amount": -25
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "每次攻击与被攻击都将积攒青龙之怒，在受到致命伤害时，释放怒气对敌阵随机两位精灵造成大量负面伤害，怒气越高伤害越高，此技能特效最多可触发一次",
     "originSuperEffect": "令对手受到的伤害加深50%，自身进入龙啸九天状态，提升大量青龙之怒"
    }
   ],
   "chain": [
    {
     "name": "青龙",
     "normalName": "青龙之怒",
     "superName": "龙啸九天",
     "normalEffect": "每次攻击与被攻击都将积攒青龙之怒，在受到致命伤害时，释放怒气对敌阵随机两位精灵造成大量负面伤害，怒气越高伤害越高，此技能特效最多可触发一次",
     "superEffect": "令对手受到的伤害加深50%，自身进入龙啸九天状态，提升大量青龙之怒"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "每次攻击与被攻击都将积攒青龙之怒，在受到致命伤害时，释放怒气对敌阵随机两位精灵造成大量负面伤害，怒气越高伤害越高，此技能特效最多可触发一次",
     "superEffect": "令对手受到的伤害加深50%，自身进入龙啸九天状态，提升大量青龙之怒"
    },
    "evolved": null
   },
   "art": "assets/pets/qinglong_base.png",
   "artEvolved": "",
   "sources": [
    "http://aoqi.100bt.com/jingling/181509.html"
   ],
   "shopPrice": 1096,
   "normalName": "青龙之怒",
   "superName": "龙啸九天",
   "passiveName": "青龙之怒",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 12%，持续整场（最多叠加 5 层）。",
   "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害；使目标降低减伤 30%，持续 2 回合；使自身提升物攻 15%，持续 2 回合。",
   "passiveDesc": "阵亡时对随机 2 名敌人造成 180% 攻击伤害，使随机 1 名敌人气势 -25。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.12,
      "turns": 0,
      "maxStacks": 5
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.5
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "damageReduce",
      "pct": -0.3,
      "turns": 2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "青龙之怒",
    "triggers": {
     "onDeath": [
      {
       "type": "damage",
       "target": "randomEnemy",
       "mult": 1.8,
       "count": 2
      },
      {
       "type": "rage",
       "target": "randomEnemy",
       "amount": -25
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "baihu",
   "group": "神兽",
   "name": "白虎",
   "evolvedName": "白虎",
   "noEvolution": true,
   "element": "light",
   "originElement": "光",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "light",
   "flavor": "神兽团队成员，镇守一方的远古神兽。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1225,
    "patk": 391,
    "matk": 88,
    "pdef": 160,
    "mdef": 150,
    "satk": 333,
    "sdef": 155,
    "spd": 230
   },
   "growth": {
    "hp": 78.43,
    "patk": 34.12,
    "matk": 4.98,
    "pdef": 10.27,
    "mdef": 9.74,
    "satk": 25,
    "sdef": 10.04,
    "spd": 7.36
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "白虎",
     "normalName": "虎王风影",
     "superName": "虎啸山河动",
     "passiveName": "虎王风影",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升闪避率 20%，持续整场（最多叠加 5 层）。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +20%；若己阵风系精灵 ≥ 1 只，使自身提升闪避率 20%，持续 2 回合。",
     "passiveDesc": "每回合开始时使自身提升闪避率 20%，持续整场（最多叠加 3 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.2,
        "turns": 0,
        "maxStacks": 5
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "critBonus": 0.2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.2,
        "turns": 2,
        "cond": {
         "allyOrigin": "风",
         "min": 1
        }
       }
      ]
     },
     "passiveOp": {
      "name": "虎王风影",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.2,
         "turns": 0,
         "maxStacks": 3
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "每回合提升自身闪避率20%，可叠加提升，且效果持续存在",
     "originSuperEffect": "己阵风属性精灵越多，提升自身闪避率越多，最高可提升闪避率60%"
    }
   ],
   "chain": [
    {
     "name": "白虎",
     "normalName": "虎王风影",
     "superName": "虎啸山河动",
     "normalEffect": "每回合提升自身闪避率20%，可叠加提升，且效果持续存在",
     "superEffect": "己阵风属性精灵越多，提升自身闪避率越多，最高可提升闪避率60%"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "每回合提升自身闪避率20%，可叠加提升，且效果持续存在",
     "superEffect": "己阵风属性精灵越多，提升自身闪避率越多，最高可提升闪避率60%"
    },
    "evolved": null
   },
   "art": "assets/pets/baihu_base.png",
   "artEvolved": "",
   "sources": [
    "http://aoqi.100bt.com/jingling/156068.html"
   ],
   "shopPrice": 1104,
   "normalName": "虎王风影",
   "superName": "虎啸山河动",
   "passiveName": "虎王风影",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升闪避率 20%，持续整场（最多叠加 5 层）。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +20%；若己阵风系精灵 ≥ 1 只，使自身提升闪避率 20%，持续 2 回合。",
   "passiveDesc": "每回合开始时使自身提升闪避率 20%，持续整场（最多叠加 3 层）。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "dodgeChance",
      "pct": 0.2,
      "turns": 0,
      "maxStacks": 5
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "critBonus": 0.2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "dodgeChance",
      "pct": 0.2,
      "turns": 2,
      "cond": {
       "allyOrigin": "风",
       "min": 1
      }
     }
    ]
   },
   "passiveOp": {
    "name": "虎王风影",
    "triggers": {
     "turnStart": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.2,
       "turns": 0,
       "maxStacks": 3
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "huwang",
   "group": "经典",
   "name": "小虎查尔",
   "evolvedName": "虎王查德",
   "noEvolution": false,
   "element": "light",
   "originElement": "武",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "martial",
   "flavor": "奥奇大陆早期的经典精灵，原系武。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1112,
    "patk": 358,
    "matk": 80,
    "pdef": 144,
    "mdef": 144,
    "satk": 314,
    "sdef": 144,
    "spd": 213
   },
   "growth": {
    "hp": 71.26,
    "patk": 31.26,
    "matk": 4.59,
    "pdef": 9.33,
    "mdef": 9.38,
    "satk": 23.53,
    "sdef": 9.36,
    "spd": 6.83
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小虎查尔",
     "normalName": "小虎踏",
     "superName": "虎吼",
     "passiveName": "群殴",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并对目标造成 30% 攻击伤害。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升物攻、伤害 20%，持续 2 回合（80% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "onHit": [
         {
          "type": "damage",
          "target": "hitTarget",
          "mult": 0.3
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "patk",
         "damage"
        ],
        "pct": 0.2,
        "turns": 2,
        "chance": 0.8
       }
      ]
     },
     "passiveOp": {
      "name": "群殴",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "patk",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "令己方所有精灵群殴目标",
     "originSuperEffect": "高概率增强自身物攻和伤害"
    },
    {
     "name": "虎王查德",
     "normalName": "虎王碎地",
     "superName": "虎王震山吼",
     "passiveName": "群殴",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，并对目标造成 35% 攻击伤害。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害；使自身提升物攻、伤害 25%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "onHit": [
         {
          "type": "damage",
          "target": "hitTarget",
          "mult": 0.35
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "patk",
         "damage"
        ],
        "pct": 0.25,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "群殴",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "patk",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "令己方所有精灵群殴目标",
     "originSuperEffect": "增强自身物攻和伤害"
    }
   ],
   "chain": [
    {
     "name": "小虎查尔",
     "normalName": "小虎踏",
     "superName": "虎吼",
     "normalEffect": "令己方所有精灵群殴目标",
     "superEffect": "高概率增强自身物攻和伤害"
    },
    {
     "name": "老虎理查",
     "normalName": "老虎重踏",
     "superName": "老虎怒吼",
     "normalEffect": "令己方所有精灵群殴目标",
     "superEffect": "高概率增强自身物攻和伤害"
    },
    {
     "name": "虎王查德",
     "normalName": "虎王碎地",
     "superName": "虎王震山吼",
     "normalEffect": "令己方所有精灵群殴目标",
     "superEffect": "增强自身物攻和伤害"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "令己方所有精灵群殴目标",
     "superEffect": "高概率增强自身物攻和伤害"
    },
    "evolved": {
     "normalEffect": "令己方所有精灵群殴目标",
     "superEffect": "增强自身物攻和伤害"
    }
   },
   "art": "assets/pets/huwang_base.png",
   "artEvolved": "assets/pets/huwang_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/71041.html"
   ],
   "shopPrice": 1112,
   "normalName": "小虎踏",
   "superName": "虎吼",
   "passiveName": "群殴",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并对目标造成 30% 攻击伤害。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升物攻、伤害 20%，持续 2 回合（80% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "onHit": [
       {
        "type": "damage",
        "target": "hitTarget",
        "mult": 0.3
       }
      ]
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "patk",
       "damage"
      ],
      "pct": 0.2,
      "turns": 2,
      "chance": 0.8
     }
    ]
   },
   "passiveOp": {
    "name": "群殴",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "patk",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "sagu",
   "group": "经典",
   "name": "撒古",
   "evolvedName": "撒古特",
   "noEvolution": false,
   "element": "grass",
   "originElement": "草",
   "role": "tank",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "grass",
   "flavor": "奥奇大陆早期的经典精灵，原系草。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 2021,
    "patk": 289,
    "matk": 103,
    "pdef": 280,
    "mdef": 258,
    "satk": 318,
    "sdef": 243,
    "spd": 189
   },
   "growth": {
    "hp": 137.45,
    "patk": 20.32,
    "matk": 5.84,
    "pdef": 18.29,
    "mdef": 17.12,
    "satk": 22.84,
    "sdef": 17.03,
    "spd": 5.44
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "撒古",
     "normalName": "坏笑",
     "superName": "木鼓鸣风",
     "passiveName": "鼓魂",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害；使自身提升物防 40%，持续 2 回合；使目标眩晕 1 回合（60% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.4,
        "turns": 2
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.6
       }
      ]
     },
     "passiveOp": {
      "name": "鼓魂",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "撒古特",
     "normalName": "喧天鼓",
     "superName": "金鼓震天",
     "passiveName": "鼓魂",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物防 25%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升物防 40%，持续 2 回合；使目标眩晕 1 回合（80% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.25,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.4,
        "turns": 2
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.8
       }
      ]
     },
     "passiveOp": {
      "name": "鼓魂",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "撒古",
     "normalName": "坏笑",
     "superName": "木鼓鸣风",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "撒古斯",
     "normalName": "震山鼓",
     "superName": "石鼓裂山",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "撒古特",
     "normalName": "喧天鼓",
     "superName": "金鼓震天",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/sagu_base.png",
   "artEvolved": "assets/pets/sagu_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23907.html"
   ],
   "shopPrice": 1120,
   "normalName": "坏笑",
   "superName": "木鼓鸣风",
   "passiveName": "鼓魂",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 20%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害；使自身提升物防 40%，持续 2 回合；使目标眩晕 1 回合（60% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.2,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.4,
      "turns": 2
     },
     {
      "type": "stun",
      "target": "hitTarget",
      "turns": 1,
      "chance": 0.6
     }
    ]
   },
   "passiveOp": {
    "name": "鼓魂",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damageReduce",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "lanbodi",
   "group": "经典",
   "name": "海蒂",
   "evolvedName": "蓝波蒂",
   "noEvolution": false,
   "element": "water",
   "originElement": "水",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "water",
   "flavor": "奥奇大陆早期的经典精灵，原系水。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1113,
    "patk": 363,
    "matk": 79,
    "pdef": 138,
    "mdef": 145,
    "satk": 306,
    "sdef": 143,
    "spd": 213
   },
   "growth": {
    "hp": 71.19,
    "patk": 31.64,
    "matk": 4.58,
    "pdef": 8.89,
    "mdef": 9.29,
    "satk": 22.99,
    "sdef": 9.29,
    "spd": 6.78
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "海蒂",
     "normalName": "水炮一击",
     "superName": "聚水炮",
     "passiveName": "星能",
     "normalDesc": "对同路最靠前的敌人造成 60% 物攻伤害（2 段）。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，暴击率 +20%。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 0.6,
        "hits": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5,
        "critBonus": 0.2
       }
      ]
     },
     "passiveOp": {
      "name": "星能",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "蓝波蒂",
     "normalName": "水炮百击",
     "superName": "星能水炮",
     "passiveName": "星能",
     "normalDesc": "对同路最靠前的敌人造成 55% 物攻伤害（3 段）。",
     "superDesc": "对同路最靠前的敌人造成 280% 超攻伤害，暴击率 +30%。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 0.55,
        "hits": 3
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.8,
        "critBonus": 0.3
       }
      ]
     },
     "passiveOp": {
      "name": "星能",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "海蒂",
     "normalName": "水炮一击",
     "superName": "聚水炮",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "海蒂娜",
     "normalName": "水炮十击",
     "superName": "连珠水炮",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "蓝波蒂",
     "normalName": "水炮百击",
     "superName": "星能水炮",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/lanbodi_base.png",
   "artEvolved": "assets/pets/lanbodi_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23912.html"
   ],
   "shopPrice": 1128,
   "normalName": "水炮一击",
   "superName": "聚水炮",
   "passiveName": "星能",
   "normalDesc": "对同路最靠前的敌人造成 60% 物攻伤害（2 段）。",
   "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，暴击率 +20%。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 0.6,
      "hits": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.5,
      "critBonus": 0.2
     }
    ]
   },
   "passiveOp": {
    "name": "星能",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.12,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "sanyes",
   "group": "经典",
   "name": "一叶兽",
   "evolvedName": "三叶兽",
   "noEvolution": false,
   "element": "grass",
   "originElement": "草",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "grass",
   "flavor": "奥奇大陆早期的经典精灵，原系草。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1137,
    "patk": 362,
    "matk": 79,
    "pdef": 135,
    "mdef": 142,
    "satk": 301,
    "sdef": 137,
    "spd": 216
   },
   "growth": {
    "hp": 72.86,
    "patk": 31.65,
    "matk": 4.45,
    "pdef": 8.74,
    "mdef": 9.08,
    "satk": 22.56,
    "sdef": 8.85,
    "spd": 6.9
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "一叶兽",
     "normalName": "吐刺",
     "superName": "飞针",
     "passiveName": "毒针",
     "normalDesc": "对同路最靠前的敌人造成 55% 物攻伤害（2 段），并使目标中毒：每回合受到 20% 超攻的持续伤害，持续 2 回合（50% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标中毒：每回合受到 35% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 0.55,
        "hits": 2,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.2,
          "turns": 2,
          "chance": 0.5
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.35,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "毒针",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "三叶兽",
     "normalName": "吐刺三连击",
     "superName": "猛毒飞针",
     "passiveName": "毒针",
     "normalDesc": "对同路最靠前的敌人造成 50% 物攻伤害（3 段），并使目标中毒：每回合受到 25% 超攻的持续伤害，持续 2 回合（60% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，并使目标中毒：每回合受到 45% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 0.5,
        "hits": 3,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.25,
          "turns": 2,
          "chance": 0.6
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.45,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "毒针",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "一叶兽",
     "normalName": "吐刺",
     "superName": "飞针",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "二叶兽",
     "normalName": "吐刺二连击",
     "superName": "毒飞针",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "三叶兽",
     "normalName": "吐刺三连击",
     "superName": "猛毒飞针",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/sanyes_base.png",
   "artEvolved": "assets/pets/sanyes_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23916.html"
   ],
   "shopPrice": 1136,
   "normalName": "吐刺",
   "superName": "飞针",
   "passiveName": "毒针",
   "normalDesc": "对同路最靠前的敌人造成 55% 物攻伤害（2 段），并使目标中毒：每回合受到 20% 超攻的持续伤害，持续 2 回合（50% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标中毒：每回合受到 35% 超攻的持续伤害，持续 3 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 0.55,
      "hits": 2,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "poison",
        "pctAtk": 0.2,
        "turns": 2,
        "chance": 0.5
       }
      ]
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "poison",
        "pctAtk": 0.35,
        "turns": 3
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "毒针",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "hitChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "xingchen",
   "group": "经典",
   "name": "星灵",
   "evolvedName": "星辰",
   "noEvolution": false,
   "element": "light",
   "originElement": "平衡",
   "role": "support",
   "atkType": "matk",
   "rarity": "epic",
   "motion": "support",
   "vfx": "normal",
   "flavor": "奥奇大陆早期的经典精灵，原系平衡。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1365,
    "patk": 78,
    "matk": 290,
    "pdef": 169,
    "mdef": 209,
    "satk": 400,
    "sdef": 189,
    "spd": 237
   },
   "growth": {
    "hp": 88.44,
    "patk": 4.89,
    "matk": 24.53,
    "pdef": 10.15,
    "mdef": 12.82,
    "satk": 31.03,
    "sdef": 12.79,
    "spd": 7.18
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "星灵",
     "normalName": "星灵幻",
     "superName": "星灵流转",
     "passiveName": "星愿",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×40% + 目标最大生命 2%。",
     "superDesc": "治疗全体友方：超攻 ×80% + 目标最大生命 5%；为全体友方提供最大生命 8% 的护盾。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×30% + 目标最大生命 3%；受到的治疗效果提高 15%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.4,
        "hpPct": 0.02
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 0.8,
        "hpPct": 0.05
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.08
       }
      ]
     },
     "passiveOp": {
      "name": "星愿",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.3,
         "hpPct": 0.03
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.15
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "星辰",
     "normalName": "星辰变",
     "superName": "斗转星移",
     "passiveName": "星愿",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×50% + 目标最大生命 3%。",
     "superDesc": "治疗全体友方：超攻 ×100% + 目标最大生命 7%；为全体友方提供最大生命 12% 的护盾；净化全体友方的持续伤害、控制与减益。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×40% + 目标最大生命 4%；受到的治疗效果提高 20%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.5,
        "hpPct": 0.03
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 1,
        "hpPct": 0.07
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.12
       },
       {
        "type": "cleanse",
        "target": "allAllies"
       }
      ]
     },
     "passiveOp": {
      "name": "星愿",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.4,
         "hpPct": 0.04
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.2
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "星灵",
     "normalName": "星灵幻",
     "superName": "星灵流转",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "星羽",
     "normalName": "星羽落",
     "superName": "落星瞬目",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "星辰",
     "normalName": "星辰变",
     "superName": "斗转星移",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/xingchen_base.png",
   "artEvolved": "assets/pets/xingchen_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23946.html"
   ],
   "shopPrice": 1144,
   "normalName": "星灵幻",
   "superName": "星灵流转",
   "passiveName": "星愿",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×40% + 目标最大生命 2%。",
   "superDesc": "治疗全体友方：超攻 ×80% + 目标最大生命 5%；为全体友方提供最大生命 8% 的护盾。",
   "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×30% + 目标最大生命 3%；受到的治疗效果提高 15%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 0.4,
      "hpPct": 0.02
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "heal",
      "target": "allAllies",
      "satkMult": 0.8,
      "hpPct": 0.05
     },
     {
      "type": "shield",
      "target": "allAllies",
      "hpPct": 0.08
     }
    ]
   },
   "passiveOp": {
    "name": "星愿",
    "triggers": {
     "turnStart": [
      {
       "type": "heal",
       "target": "lowestHpAllies",
       "satkMult": 0.3,
       "hpPct": 0.03
      }
     ]
    },
    "flags": {
     "healTakenMult": 1.15
    }
   }
  },
  {
   "id": "lingfeng",
   "group": "经典",
   "name": "小风",
   "evolvedName": "灵风",
   "noEvolution": false,
   "element": "grass",
   "originElement": "风",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "wind",
   "flavor": "奥奇大陆早期的经典精灵，原系风。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1128,
    "patk": 362,
    "matk": 78,
    "pdef": 141,
    "mdef": 136,
    "satk": 301,
    "sdef": 143,
    "spd": 205
   },
   "growth": {
    "hp": 72.1,
    "patk": 31.71,
    "matk": 4.51,
    "pdef": 9.07,
    "mdef": 8.82,
    "satk": 22.53,
    "sdef": 9.2,
    "spd": 6.56
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小风",
     "normalName": "聚灵术",
     "superName": "风卷",
     "passiveName": "御风",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 20%，持续整场（最多叠加 3 层）。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升物攻 20%，持续整场（最多叠加 3 层）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.2,
        "turns": 0,
        "maxStacks": 3,
        "tag": "wind"
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.2,
        "turns": 0,
        "maxStacks": 3,
        "tag": "wind"
       }
      ]
     },
     "passiveOp": {
      "name": "御风",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "提高自身物攻20%",
     "originSuperEffect": "无"
    },
    {
     "name": "灵风",
     "normalName": "聚灵血脉",
     "superName": "风卷残云",
     "passiveName": "御风",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物攻 20%，持续整场（最多叠加 3 层）。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，拥有聚灵状态时伤害 ×1.15；使自身提升物攻 20%，持续整场（最多叠加 3 层）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.2,
        "turns": 0,
        "maxStacks": 3,
        "tag": "wind"
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "bonusIf": {
         "hasBuff": "wind",
         "mult": 1.15
        }
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.2,
        "turns": 0,
        "maxStacks": 3,
        "tag": "wind"
       }
      ]
     },
     "passiveOp": {
      "name": "御风",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "提高自身物攻20%，可叠加提高60%",
     "originSuperEffect": "无"
    }
   ],
   "chain": [
    {
     "name": "小风",
     "normalName": "聚灵术",
     "superName": "风卷",
     "normalEffect": "提高自身物攻20%",
     "superEffect": "无"
    },
    {
     "name": "卷风",
     "normalName": "聚灵波",
     "superName": "疾风卷",
     "normalEffect": "提高自身物攻20%，可叠加提高40%",
     "superEffect": "无"
    },
    {
     "name": "灵风",
     "normalName": "聚灵血脉",
     "superName": "风卷残云",
     "normalEffect": "提高自身物攻20%，可叠加提高60%",
     "superEffect": "无"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "提高自身物攻20%",
     "superEffect": "无"
    },
    "evolved": {
     "normalEffect": "提高自身物攻20%，可叠加提高60%",
     "superEffect": "无"
    }
   },
   "art": "assets/pets/lingfeng_base.png",
   "artEvolved": "assets/pets/lingfeng_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/38876.html"
   ],
   "shopPrice": 1152,
   "normalName": "聚灵术",
   "superName": "风卷",
   "passiveName": "御风",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 20%，持续整场（最多叠加 3 层）。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升物攻 20%，持续整场（最多叠加 3 层）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.2,
      "turns": 0,
      "maxStacks": 3,
      "tag": "wind"
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.2,
      "turns": 0,
      "maxStacks": 3,
      "tag": "wind"
     }
    ]
   },
   "passiveOp": {
    "name": "御风",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "miqilin",
   "group": "经典",
   "name": "小米淇",
   "evolvedName": "米淇淋",
   "noEvolution": false,
   "element": "fire",
   "originElement": "美食",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "epic",
   "motion": "magic",
   "vfx": "food",
   "flavor": "奥奇大陆早期的经典精灵，原系美食。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1112,
    "patk": 77,
    "matk": 358,
    "pdef": 138,
    "mdef": 136,
    "satk": 307,
    "sdef": 136,
    "spd": 211
   },
   "growth": {
    "hp": 71.14,
    "patk": 4.37,
    "matk": 31.28,
    "pdef": 8.89,
    "mdef": 8.8,
    "satk": 23.05,
    "sdef": 8.78,
    "spd": 6.69
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小米淇",
     "normalName": "小情歌",
     "superName": "美食诱惑",
     "passiveName": "美食家",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低暴击率 10%，持续 2 回合。",
     "superDesc": "对同路全体敌人造成 140% 超攻伤害，并使目标眩晕 1 回合（25% 概率）；治疗自身：目标最大生命 5%。",
     "passiveDesc": "每回合开始时治疗自身：目标最大生命 4%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "critChance",
        "pct": -0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneAll",
        "mult": 1.4,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.25
         }
        ]
       },
       {
        "type": "heal",
        "target": "self",
        "satkMult": 0,
        "hpPct": 0.05
       }
      ]
     },
     "passiveOp": {
      "name": "美食家",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "self",
         "satkMult": 0,
         "hpPct": 0.04
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "米淇淋",
     "normalName": "单身情歌",
     "superName": "美食主义",
     "passiveName": "美食家",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使目标降低暴击率、命中率 12%，持续 2 回合。",
     "superDesc": "对同路全体敌人造成 160% 超攻伤害，并使目标眩晕 1 回合（30% 概率）；治疗自身：目标最大生命 7%。",
     "passiveDesc": "每回合开始时治疗自身：目标最大生命 6%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "critChance",
         "hitChance"
        ],
        "pct": -0.12,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneAll",
        "mult": 1.6,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.3
         }
        ]
       },
       {
        "type": "heal",
        "target": "self",
        "satkMult": 0,
        "hpPct": 0.07
       }
      ]
     },
     "passiveOp": {
      "name": "美食家",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "self",
         "satkMult": 0,
         "hpPct": 0.06
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "小米淇",
     "normalName": "小情歌",
     "superName": "美食诱惑",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "米淇",
     "normalName": "情歌",
     "superName": "美食之上",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "米淇淋",
     "normalName": "单身情歌",
     "superName": "美食主义",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/miqilin_base.png",
   "artEvolved": "assets/pets/miqilin_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/27598.html"
   ],
   "shopPrice": 1160,
   "normalName": "小情歌",
   "superName": "美食诱惑",
   "passiveName": "美食家",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低暴击率 10%，持续 2 回合。",
   "superDesc": "对同路全体敌人造成 140% 超攻伤害，并使目标眩晕 1 回合（25% 概率）；治疗自身：目标最大生命 5%。",
   "passiveDesc": "每回合开始时治疗自身：目标最大生命 4%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "critChance",
      "pct": -0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneAll",
      "mult": 1.4,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.25
       }
      ]
     },
     {
      "type": "heal",
      "target": "self",
      "satkMult": 0,
      "hpPct": 0.05
     }
    ]
   },
   "passiveOp": {
    "name": "美食家",
    "triggers": {
     "turnStart": [
      {
       "type": "heal",
       "target": "self",
       "satkMult": 0,
       "hpPct": 0.04
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "shenglong",
   "group": "经典",
   "name": "金龙宝宝",
   "evolvedName": "黄金圣龙",
   "noEvolution": false,
   "element": "light",
   "originElement": "龙",
   "role": "tank",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "dragon",
   "flavor": "奥奇大陆早期的经典精灵，原系龙。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 2614,
    "patk": 375,
    "matk": 130,
    "pdef": 372,
    "mdef": 342,
    "satk": 435,
    "sdef": 312,
    "spd": 242
   },
   "growth": {
    "hp": 177.77,
    "patk": 26.4,
    "matk": 7.4,
    "pdef": 24.13,
    "mdef": 22.75,
    "satk": 31.34,
    "sdef": 21.71,
    "spd": 6.99
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "金龙宝宝",
     "normalName": "飞龙之翼",
     "superName": "幼龙啸天",
     "passiveName": "龙鳞",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，无视 60% 防御；使自身提升物防 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使自身提升物防 35%，持续 2 回合；为自身提供最大生命 15% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "ignoreDef": 0.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.35,
        "turns": 2
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.15
       }
      ]
     },
     "passiveOp": {
      "name": "龙鳞",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "攻击时，无视对手防御",
     "originSuperEffect": "100%概率大幅提升物防或魔防"
    },
    {
     "name": "黄金圣龙",
     "normalName": "翔龙在天",
     "superName": "神龙惊天劫",
     "passiveName": "龙鳞",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，无视 80% 防御；使自身提升物防 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害；使自身提升物防、魔防 40%，持续 2 回合；为全体友方提供最大生命 12% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "ignoreDef": 0.8
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "pdef",
         "mdef"
        ],
        "pct": 0.4,
        "turns": 2
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.12
       }
      ]
     },
     "passiveOp": {
      "name": "龙鳞",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "攻击时，无视对手防御",
     "originSuperEffect": "100%概率大幅提升物防或魔防"
    }
   ],
   "chain": [
    {
     "name": "金龙宝宝",
     "normalName": "飞龙之翼",
     "superName": "幼龙啸天",
     "normalEffect": "攻击时，无视对手防御",
     "superEffect": "100%概率大幅提升物防或魔防"
    },
    {
     "name": "黄金翔龙",
     "normalName": "腾龙展翅",
     "superName": "神龙惊天",
     "normalEffect": "攻击时，无视对手防御",
     "superEffect": "100%概率大幅提升物防或魔防"
    },
    {
     "name": "黄金圣龙",
     "normalName": "翔龙在天",
     "superName": "神龙惊天劫",
     "normalEffect": "攻击时，无视对手防御",
     "superEffect": "100%概率大幅提升物防或魔防"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "攻击时，无视对手防御",
     "superEffect": "100%概率大幅提升物防或魔防"
    },
    "evolved": {
     "normalEffect": "攻击时，无视对手防御",
     "superEffect": "100%概率大幅提升物防或魔防"
    }
   },
   "art": "assets/pets/shenglong_base.png",
   "artEvolved": "assets/pets/shenglong_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/55997.html"
   ],
   "shopPrice": 1168,
   "normalName": "飞龙之翼",
   "superName": "幼龙啸天",
   "passiveName": "龙鳞",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，无视 60% 防御；使自身提升物防 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使自身提升物防 35%，持续 2 回合；为自身提供最大生命 15% 的护盾。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "ignoreDef": 0.6
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.35,
      "turns": 2
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.15
     }
    ]
   },
   "passiveOp": {
    "name": "龙鳞",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damageReduce",
       "pct": 0.12,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "akalis",
   "group": "经典",
   "name": "卡利斯",
   "evolvedName": "阿卡利斯",
   "noEvolution": false,
   "element": "light",
   "originElement": "光",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "light",
   "flavor": "奥奇大陆早期的经典精灵，原系光。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1124,
    "patk": 358,
    "matk": 77,
    "pdef": 135,
    "mdef": 137,
    "satk": 305,
    "sdef": 132,
    "spd": 210
   },
   "growth": {
    "hp": 71.85,
    "patk": 31.24,
    "matk": 4.39,
    "pdef": 8.63,
    "mdef": 8.87,
    "satk": 22.83,
    "sdef": 8.61,
    "spd": 6.67
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "卡利斯",
     "normalName": "星光闪",
     "superName": "星河荡漾",
     "passiveName": "星辉之体",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 35%，持续 2 回合（40% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，回复造成伤害的 30%，拥有星辉状态时伤害 ×1.2。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.35,
        "turns": 2,
        "chance": 0.4,
        "tag": "star"
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "lifesteal": 0.3,
        "bonusIf": {
         "hasBuff": "star",
         "mult": 1.2
        }
       }
      ]
     },
     "passiveOp": {
      "name": "星辉之体",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "40%概率进入星辉状态，提升自身大幅物攻",
     "originSuperEffect": "增加伤害，星辉状态下同时吸收对方血量来恢复自身血量"
    },
    {
     "name": "阿卡利斯",
     "normalName": "星光流彩",
     "superName": "星海波澜",
     "passiveName": "星辉之体",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物攻 40%，持续 2 回合（40% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，回复造成伤害的 35%，拥有星辉状态时伤害 ×1.25。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.4,
        "turns": 2,
        "chance": 0.4,
        "tag": "star"
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "lifesteal": 0.35,
        "bonusIf": {
         "hasBuff": "star",
         "mult": 1.25
        }
       }
      ]
     },
     "passiveOp": {
      "name": "星辉之体",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "40%概率进入星辉状态，提升自身大幅物攻",
     "originSuperEffect": "增加伤害，星辉状态下同时吸收对方血量来恢复自身血量"
    }
   ],
   "chain": [
    {
     "name": "卡利斯",
     "normalName": "星光闪",
     "superName": "星河荡漾",
     "normalEffect": "40%概率进入星辉状态，提升自身大幅物攻",
     "superEffect": "增加伤害，星辉状态下同时吸收对方血量来恢复自身血量"
    },
    {
     "name": "阿卡利斯",
     "normalName": "星光流彩",
     "superName": "星海波澜",
     "normalEffect": "40%概率进入星辉状态，提升自身大幅物攻",
     "superEffect": "增加伤害，星辉状态下同时吸收对方血量来恢复自身血量"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "40%概率进入星辉状态，提升自身大幅物攻",
     "superEffect": "增加伤害，星辉状态下同时吸收对方血量来恢复自身血量"
    },
    "evolved": {
     "normalEffect": "40%概率进入星辉状态，提升自身大幅物攻",
     "superEffect": "增加伤害，星辉状态下同时吸收对方血量来恢复自身血量"
    }
   },
   "art": "assets/pets/akalis_base.png",
   "artEvolved": "assets/pets/akalis_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/63719.html"
   ],
   "shopPrice": 1176,
   "normalName": "星光闪",
   "superName": "星河荡漾",
   "passiveName": "星辉之体",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 35%，持续 2 回合（40% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，回复造成伤害的 30%，拥有星辉状态时伤害 ×1.2。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.35,
      "turns": 2,
      "chance": 0.4,
      "tag": "star"
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "lifesteal": 0.3,
      "bonusIf": {
       "hasBuff": "star",
       "mult": 1.2
      }
     }
    ]
   },
   "passiveOp": {
    "name": "星辉之体",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "kaise",
   "group": "经典",
   "name": "凯斯",
   "evolvedName": "凯瑟",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "tank",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "fire",
   "flavor": "奥奇大陆早期的经典精灵，原系火。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1990,
    "patk": 276,
    "matk": 95,
    "pdef": 276,
    "mdef": 260,
    "satk": 321,
    "sdef": 246,
    "spd": 179
   },
   "growth": {
    "hp": 135.45,
    "patk": 19.4,
    "matk": 5.47,
    "pdef": 18,
    "mdef": 17.25,
    "satk": 23.08,
    "sdef": 17.11,
    "spd": 5.16
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "凯斯",
     "normalName": "小钳",
     "superName": "钳杀",
     "passiveName": "星辉护甲",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升减伤 20%，持续 2 回合（40% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害；使自身提升格挡率 30%，持续 2 回合；为自身提供最大生命 10% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damageReduce",
        "pct": 0.2,
        "turns": 2,
        "chance": 0.4,
        "tag": "star"
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "blockChance",
        "pct": 0.3,
        "turns": 2
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.1
       }
      ]
     },
     "passiveOp": {
      "name": "星辉护甲",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "blockChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "40%概率进入星辉状态，自身所受伤害减少",
     "originSuperEffect": "提升自身格挡率，星辉状态下免疫物理伤害"
    },
    {
     "name": "凯瑟",
     "normalName": "巨大钳",
     "superName": "烈焰金刚钳",
     "passiveName": "星辉护甲",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升减伤 25%，持续 2 回合（40% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升格挡率 35%，持续 2 回合；为自身提供最大生命 15% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damageReduce",
        "pct": 0.25,
        "turns": 2,
        "chance": 0.4,
        "tag": "star"
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "blockChance",
        "pct": 0.35,
        "turns": 2
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.15
       }
      ]
     },
     "passiveOp": {
      "name": "星辉护甲",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "blockChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "40%概率进入星辉状态，自身所受伤害减少",
     "originSuperEffect": "提升自身格挡率，星辉状态下免疫物理伤害"
    }
   ],
   "chain": [
    {
     "name": "凯斯",
     "normalName": "小钳",
     "superName": "钳杀",
     "normalEffect": "40%概率进入星辉状态，自身所受伤害减少",
     "superEffect": "提升自身格挡率，星辉状态下免疫物理伤害"
    },
    {
     "name": "凯瑟",
     "normalName": "巨大钳",
     "superName": "烈焰金刚钳",
     "normalEffect": "40%概率进入星辉状态，自身所受伤害减少",
     "superEffect": "提升自身格挡率，星辉状态下免疫物理伤害"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "40%概率进入星辉状态，自身所受伤害减少",
     "superEffect": "提升自身格挡率，星辉状态下免疫物理伤害"
    },
    "evolved": {
     "normalEffect": "40%概率进入星辉状态，自身所受伤害减少",
     "superEffect": "提升自身格挡率，星辉状态下免疫物理伤害"
    }
   },
   "art": "assets/pets/kaise_base.png",
   "artEvolved": "assets/pets/kaise_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/93688.html"
   ],
   "shopPrice": 1184,
   "normalName": "小钳",
   "superName": "钳杀",
   "passiveName": "星辉护甲",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升减伤 20%，持续 2 回合（40% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害；使自身提升格挡率 30%，持续 2 回合；为自身提供最大生命 10% 的护盾。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "damageReduce",
      "pct": 0.2,
      "turns": 2,
      "chance": 0.4,
      "tag": "star"
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "blockChance",
      "pct": 0.3,
      "turns": 2
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.1
     }
    ]
   },
   "passiveOp": {
    "name": "星辉护甲",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "blockChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "haidisi",
   "group": "经典",
   "name": "海蒂丝",
   "evolvedName": "海蒂丝",
   "noEvolution": true,
   "element": "water",
   "originElement": "水",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "water",
   "flavor": "奥奇大陆早期的经典精灵，原系水。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1114,
    "patk": 357,
    "matk": 75,
    "pdef": 132,
    "mdef": 141,
    "satk": 302,
    "sdef": 139,
    "spd": 205
   },
   "growth": {
    "hp": 71.31,
    "patk": 31.14,
    "matk": 4.27,
    "pdef": 8.56,
    "mdef": 9.02,
    "satk": 22.61,
    "sdef": 8.91,
    "spd": 6.54
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "海蒂丝",
     "normalName": "波浪袭",
     "superName": "怒海狂澜",
     "passiveName": "海之眷顾",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，己阵水系精灵 ≥ 2 只时伤害 ×1.25。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，暴击率 +25%，己阵水系精灵 ≥ 2 只时伤害 ×1.25。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "bonusIf": {
         "allyElement": "water",
         "min": 2,
         "mult": 1.25
        }
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3,
        "critBonus": 0.25,
        "bonusIf": {
         "allyElement": "water",
         "min": 2,
         "mult": 1.25
        }
       }
      ]
     },
     "passiveOp": {
      "name": "海之眷顾",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "当己阵水系精灵超过1只时，增加伤害",
     "originSuperEffect": "增加暴击率"
    }
   ],
   "chain": [
    {
     "name": "海蒂丝",
     "normalName": "波浪袭",
     "superName": "怒海狂澜",
     "normalEffect": "当己阵水系精灵超过1只时，增加伤害",
     "superEffect": "增加暴击率"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "当己阵水系精灵超过1只时，增加伤害",
     "superEffect": "增加暴击率"
    },
    "evolved": null
   },
   "art": "assets/pets/haidisi_base.png",
   "artEvolved": "",
   "sources": [
    "http://aoqi.100bt.com/jingling/63705.html"
   ],
   "shopPrice": 1192,
   "normalName": "波浪袭",
   "superName": "怒海狂澜",
   "passiveName": "海之眷顾",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，己阵水系精灵 ≥ 2 只时伤害 ×1.25。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，暴击率 +25%，己阵水系精灵 ≥ 2 只时伤害 ×1.25。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "bonusIf": {
       "allyElement": "water",
       "min": 2,
       "mult": 1.25
      }
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3,
      "critBonus": 0.25,
      "bonusIf": {
       "allyElement": "water",
       "min": 2,
       "mult": 1.25
      }
     }
    ]
   },
   "passiveOp": {
    "name": "海之眷顾",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "faerma",
   "group": "经典",
   "name": "法玛",
   "evolvedName": "法尔玛",
   "noEvolution": false,
   "element": "dark",
   "originElement": "超能",
   "role": "control",
   "atkType": "matk",
   "rarity": "epic",
   "motion": "magic",
   "vfx": "psychic",
   "flavor": "奥奇大陆早期的经典精灵，原系超能。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 1396,
    "patk": 81,
    "matk": 328,
    "pdef": 163,
    "mdef": 204,
    "satk": 357,
    "sdef": 180,
    "spd": 222
   },
   "growth": {
    "hp": 90.56,
    "patk": 5.05,
    "matk": 26.48,
    "pdef": 9.63,
    "mdef": 12.39,
    "satk": 27.76,
    "sdef": 12.14,
    "spd": 7.04
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "法玛",
     "normalName": "爆破",
     "superName": "禁忌法杖",
     "passiveName": "禁忌学识",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升魔攻 20%，持续 2 回合（65% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使目标超杀封印 1 回合（无法释放超杀）（70% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.2,
        "turns": 2,
        "chance": 0.65
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2
       },
       {
        "type": "seal",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.7
       }
      ]
     },
     "passiveOp": {
      "name": "禁忌学识",
      "triggers": {
       "start": [
        {
         "type": "rage",
         "target": "self",
         "amount": 20
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高概率提升自身魔攻",
     "originSuperEffect": "令对手不可释放超杀技"
    },
    {
     "name": "法尔玛",
     "normalName": "魔爆",
     "superName": "禁忌神仗",
     "passiveName": "禁忌学识",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使自身提升魔攻 22%，持续 2 回合（70% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害；使目标超杀封印 1 回合（无法释放超杀）（85% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.22,
        "turns": 2,
        "chance": 0.7
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5
       },
       {
        "type": "seal",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.85
       }
      ]
     },
     "passiveOp": {
      "name": "禁忌学识",
      "triggers": {
       "start": [
        {
         "type": "rage",
         "target": "self",
         "amount": 25
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高概率提升自身魔攻",
     "originSuperEffect": "令对手不可释放超杀技"
    }
   ],
   "chain": [
    {
     "name": "法玛",
     "normalName": "爆破",
     "superName": "禁忌法杖",
     "normalEffect": "高概率提升自身魔攻",
     "superEffect": "令对手不可释放超杀技"
    },
    {
     "name": "法尔玛",
     "normalName": "魔爆",
     "superName": "禁忌神仗",
     "normalEffect": "高概率提升自身魔攻",
     "superEffect": "令对手不可释放超杀技"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "高概率提升自身魔攻",
     "superEffect": "令对手不可释放超杀技"
    },
    "evolved": {
     "normalEffect": "高概率提升自身魔攻",
     "superEffect": "令对手不可释放超杀技"
    }
   },
   "art": "assets/pets/faerma_base.png",
   "artEvolved": "assets/pets/faerma_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/91278.html"
   ],
   "shopPrice": 1200,
   "normalName": "爆破",
   "superName": "禁忌法杖",
   "passiveName": "禁忌学识",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升魔攻 20%，持续 2 回合（65% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使目标超杀封印 1 回合（无法释放超杀）（70% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "matk",
      "pct": 0.2,
      "turns": 2,
      "chance": 0.65
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2
     },
     {
      "type": "seal",
      "target": "hitTarget",
      "turns": 1,
      "chance": 0.7
     }
    ]
   },
   "passiveOp": {
    "name": "禁忌学识",
    "triggers": {
     "start": [
      {
       "type": "rage",
       "target": "self",
       "amount": 20
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "xingge",
   "group": "经典",
   "name": "星闪",
   "evolvedName": "星格",
   "noEvolution": false,
   "element": "light",
   "originElement": "电",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "lightning",
   "flavor": "奥奇大陆早期的经典精灵，原系电。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1316,
    "patk": 408,
    "matk": 90,
    "pdef": 161,
    "mdef": 161,
    "satk": 355,
    "sdef": 168,
    "spd": 242
   },
   "growth": {
    "hp": 84.27,
    "patk": 35.78,
    "matk": 5.13,
    "pdef": 10.35,
    "mdef": 10.27,
    "satk": 26.62,
    "sdef": 10.82,
    "spd": 7.71
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "星闪",
     "normalName": "破空",
     "superName": "霹雳闪",
     "passiveName": "雷纹",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
     "superDesc": "对横向一排的敌人造成 150% 超攻伤害，并使目标眩晕 1 回合（30% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "enemyRow",
        "mult": 1.5,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "雷纹",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "攻打横向一排的精灵"
    },
    {
     "name": "星格",
     "normalName": "碎空",
     "superName": "霹雳天冲",
     "passiveName": "雷纹",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害。",
     "superDesc": "对横向一排的敌人造成 180% 超攻伤害，并使目标眩晕 1 回合（40% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "enemyRow",
        "mult": 1.8,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.4
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "雷纹",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "攻打横向一排的精灵"
    }
   ],
   "chain": [
    {
     "name": "星闪",
     "normalName": "破空",
     "superName": "霹雳闪",
     "normalEffect": "无",
     "superEffect": "攻打横向一排的精灵"
    },
    {
     "name": "星耀",
     "normalName": "断空",
     "superName": "霹雳流爆",
     "normalEffect": "无",
     "superEffect": "攻打横向一排的精灵"
    },
    {
     "name": "星格",
     "normalName": "碎空",
     "superName": "霹雳天冲",
     "normalEffect": "无",
     "superEffect": "攻打横向一排的精灵"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "攻打横向一排的精灵"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "攻打横向一排的精灵"
    }
   },
   "art": "assets/pets/xingge_base.png",
   "artEvolved": "assets/pets/xingge_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/33026.html"
   ],
   "shopPrice": 1208,
   "normalName": "破空",
   "superName": "霹雳闪",
   "passiveName": "雷纹",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害。",
   "superDesc": "对横向一排的敌人造成 150% 超攻伤害，并使目标眩晕 1 回合（30% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "enemyRow",
      "mult": 1.5,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.3
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "雷纹",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "luosa",
   "group": "经典",
   "name": "达萨",
   "evolvedName": "洛萨",
   "noEvolution": false,
   "element": "grass",
   "originElement": "土",
   "role": "tank",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "earth",
   "flavor": "奥奇大陆早期的经典精灵，原系土。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 2151,
    "patk": 297,
    "matk": 102,
    "pdef": 303,
    "mdef": 261,
    "satk": 336,
    "sdef": 258,
    "spd": 195
   },
   "growth": {
    "hp": 146.46,
    "patk": 20.7,
    "matk": 5.81,
    "pdef": 19.71,
    "mdef": 17.44,
    "satk": 24.18,
    "sdef": 17.89,
    "spd": 5.63
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "达萨",
     "normalName": "石震",
     "superName": "震地功",
     "passiveName": "沙之守护",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使目标降低速度 15%，持续 2 回合。",
     "superDesc": "对横向一排的敌人造成 150% 超攻伤害，并使目标眩晕 1 回合（35% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "spd",
        "pct": -0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "enemyRow",
        "mult": 1.5,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.35
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "沙之守护",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "洛萨",
     "normalName": "地裂",
     "superName": "地动星沉",
     "passiveName": "沙之守护",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使目标降低速度 20%，持续 2 回合。",
     "superDesc": "对横向一排的敌人造成 180% 超攻伤害，并使目标眩晕 1 回合（45% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "spd",
        "pct": -0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "enemyRow",
        "mult": 1.8,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.45
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "沙之守护",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "达萨",
     "normalName": "石震",
     "superName": "震地功",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "卡萨",
     "normalName": "山崩",
     "superName": "地动山摇",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "洛萨",
     "normalName": "地裂",
     "superName": "地动星沉",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/luosa_base.png",
   "artEvolved": "assets/pets/luosa_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/33025.html"
   ],
   "shopPrice": 1216,
   "normalName": "石震",
   "superName": "震地功",
   "passiveName": "沙之守护",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使目标降低速度 15%，持续 2 回合。",
   "superDesc": "对横向一排的敌人造成 150% 超攻伤害，并使目标眩晕 1 回合（35% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "spd",
      "pct": -0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "enemyRow",
      "mult": 1.5,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.35
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "沙之守护",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damageReduce",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "taige",
   "group": "经典",
   "name": "泰吉",
   "evolvedName": "泰格",
   "noEvolution": false,
   "element": "dark",
   "originElement": "超能",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "psychic",
   "flavor": "奥奇大陆早期的经典精灵，原系超能。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 1086,
    "patk": 347,
    "matk": 77,
    "pdef": 135,
    "mdef": 135,
    "satk": 296,
    "sdef": 139,
    "spd": 215
   },
   "growth": {
    "hp": 69.53,
    "patk": 30.46,
    "matk": 4.42,
    "pdef": 8.69,
    "mdef": 8.76,
    "satk": 22.26,
    "sdef": 9.05,
    "spd": 6.84
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "泰吉",
     "normalName": "虎啸",
     "superName": "铁尾鞭击",
     "passiveName": "迅捷",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使目标降低物攻 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升速度、暴击率 20%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "patk",
        "pct": -0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "spd",
         "critChance"
        ],
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "迅捷",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "spd",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "泰格",
     "normalName": "猛虎狂啸",
     "superName": "幻影神鞭",
     "passiveName": "迅捷",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使目标降低物攻 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害；使自身提升速度、暴击率 25%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "patk",
        "pct": -0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "spd",
         "critChance"
        ],
        "pct": 0.25,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "迅捷",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "spd",
         "pct": 0.2,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "泰吉",
     "normalName": "虎啸",
     "superName": "铁尾鞭击",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "泰虎",
     "normalName": "猛虎啸",
     "superName": "铁尾连闪",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "泰格",
     "normalName": "猛虎狂啸",
     "superName": "幻影神鞭",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/taige_base.png",
   "artEvolved": "assets/pets/taige_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/33400.html"
   ],
   "shopPrice": 1224,
   "normalName": "虎啸",
   "superName": "铁尾鞭击",
   "passiveName": "迅捷",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使目标降低物攻 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升速度、暴击率 20%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "patk",
      "pct": -0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "spd",
       "critChance"
      ],
      "pct": 0.2,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "迅捷",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "spd",
       "pct": 0.15,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "xiaoyou",
   "group": "经典",
   "name": "小幽",
   "evolvedName": "小幽灵",
   "noEvolution": false,
   "element": "dark",
   "originElement": "超能",
   "role": "control",
   "atkType": "matk",
   "rarity": "epic",
   "motion": "magic",
   "vfx": "psychic",
   "flavor": "奥奇大陆早期的经典精灵，原系超能。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 1373,
    "patk": 81,
    "matk": 320,
    "pdef": 165,
    "mdef": 207,
    "satk": 364,
    "sdef": 185,
    "spd": 214
   },
   "growth": {
    "hp": 89.15,
    "patk": 5.04,
    "matk": 25.84,
    "pdef": 9.7,
    "mdef": 12.6,
    "satk": 28.33,
    "sdef": 12.53,
    "spd": 6.77
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小幽",
     "normalName": "小光球",
     "superName": "禁锢术",
     "passiveName": "幽灵身法",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低命中率 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害，并使目标眩晕 1 回合（60% 概率），使目标气势 -25。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "hitChance",
        "pct": -0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.8,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.6
         },
         {
          "type": "rage",
          "target": "hitTarget",
          "amount": -25
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "幽灵身法",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "小幽灵",
     "normalName": "鬼脸光球",
     "superName": "禁锢咒语",
     "passiveName": "幽灵身法",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使目标降低命中率 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 210% 超攻伤害，并使目标眩晕 1 回合（75% 概率），使目标气势 -30。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "hitChance",
        "pct": -0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.1,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.75
         },
         {
          "type": "rage",
          "target": "hitTarget",
          "amount": -30
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "幽灵身法",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "小幽",
     "normalName": "小光球",
     "superName": "禁锢术",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "幽幽",
     "normalName": "荧光球",
     "superName": "禁锢符文",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "小幽灵",
     "normalName": "鬼脸光球",
     "superName": "禁锢咒语",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/xiaoyou_base.png",
   "artEvolved": "assets/pets/xiaoyou_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/32509.html"
   ],
   "shopPrice": 1232,
   "normalName": "小光球",
   "superName": "禁锢术",
   "passiveName": "幽灵身法",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低命中率 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害，并使目标眩晕 1 回合（60% 概率），使目标气势 -25。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "hitChance",
      "pct": -0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1.8,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.6
       },
       {
        "type": "rage",
        "target": "hitTarget",
        "amount": -25
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "幽灵身法",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "dianweifu",
   "group": "经典",
   "name": "小蓝蝠",
   "evolvedName": "电尾蝠",
   "noEvolution": false,
   "element": "light",
   "originElement": "飞行",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "ranged",
   "vfx": "wind",
   "flavor": "奥奇大陆早期的经典精灵，原系飞行。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1074,
    "patk": 357,
    "matk": 78,
    "pdef": 133,
    "mdef": 133,
    "satk": 304,
    "sdef": 130,
    "spd": 200
   },
   "growth": {
    "hp": 68.7,
    "patk": 31.14,
    "matk": 4.41,
    "pdef": 8.55,
    "mdef": 8.52,
    "satk": 22.79,
    "sdef": 8.44,
    "spd": 6.37
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小蓝蝠",
     "normalName": "短尾击",
     "superName": "电波",
     "passiveName": "蓄电",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升速度 15%，持续 2 回合。",
     "superDesc": "对随机 2 名敌人造成 140% 超攻伤害，并使目标眩晕 1 回合（20% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "spd",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 1.4,
        "count": 2,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.2
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "蓄电",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "电尾蝠",
     "normalName": "电尾闪",
     "superName": "超电流",
     "passiveName": "蓄电",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升速度 20%，持续 2 回合。",
     "superDesc": "对随机 2 名敌人造成 170% 超攻伤害，并使目标眩晕 1 回合（30% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "spd",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 1.7,
        "count": 2,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "蓄电",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "小蓝蝠",
     "normalName": "短尾击",
     "superName": "电波",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "扁尾蝠",
     "normalName": "大尾鞭",
     "superName": "电流",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "电尾蝠",
     "normalName": "电尾闪",
     "superName": "超电流",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/dianweifu_base.png",
   "artEvolved": "assets/pets/dianweifu_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/32512.html"
   ],
   "shopPrice": 900,
   "normalName": "短尾击",
   "superName": "电波",
   "passiveName": "蓄电",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升速度 15%，持续 2 回合。",
   "superDesc": "对随机 2 名敌人造成 140% 超攻伤害，并使目标眩晕 1 回合（20% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "spd",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "randomEnemy",
      "mult": 1.4,
      "count": 2,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.2
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "蓄电",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "luobotu",
   "group": "经典",
   "name": "淘气兔",
   "evolvedName": "萝卜兔",
   "noEvolution": false,
   "element": "water",
   "originElement": "水",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "water",
   "flavor": "奥奇大陆早期的经典精灵，原系水。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1089,
    "patk": 353,
    "matk": 75,
    "pdef": 136,
    "mdef": 131,
    "satk": 299,
    "sdef": 133,
    "spd": 198
   },
   "growth": {
    "hp": 69.71,
    "patk": 30.98,
    "matk": 4.31,
    "pdef": 8.7,
    "mdef": 8.44,
    "satk": 22.43,
    "sdef": 8.68,
    "spd": 6.33
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "淘气兔",
     "normalName": "门牙",
     "superName": "震地功",
     "passiveName": "跳伞",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，无视 30% 防御。",
     "superDesc": "对横向一排的敌人造成 150% 超攻伤害，并使目标眩晕 1 回合（30% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "ignoreDef": 0.3
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "enemyRow",
        "mult": 1.5,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "跳伞",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "萝卜兔",
     "normalName": "利牙",
     "superName": "地动星沉",
     "passiveName": "跳伞",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，无视 40% 防御。",
     "superDesc": "对横向一排的敌人造成 180% 超攻伤害，并使目标眩晕 1 回合（40% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "ignoreDef": 0.4
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "enemyRow",
        "mult": 1.8,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.4
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "跳伞",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "淘气兔",
     "normalName": "门牙",
     "superName": "震地功",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "机灵兔",
     "normalName": "兔牙",
     "superName": "地动山摇",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "萝卜兔",
     "normalName": "利牙",
     "superName": "地动星沉",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/luobotu_base.png",
   "artEvolved": "assets/pets/luobotu_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/33357.html"
   ],
   "shopPrice": 908,
   "normalName": "门牙",
   "superName": "震地功",
   "passiveName": "跳伞",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，无视 30% 防御。",
   "superDesc": "对横向一排的敌人造成 150% 超攻伤害，并使目标眩晕 1 回合（30% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "ignoreDef": 0.3
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "enemyRow",
      "mult": 1.5,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.3
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "跳伞",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "bingqibu",
   "group": "经典",
   "name": "冰灵儿",
   "evolvedName": "冰奇布",
   "noEvolution": false,
   "element": "water",
   "originElement": "冰",
   "role": "support",
   "atkType": "matk",
   "rarity": "rare",
   "motion": "support",
   "vfx": "ice",
   "flavor": "奥奇大陆早期的经典精灵，原系冰。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1342,
    "patk": 81,
    "matk": 286,
    "pdef": 165,
    "mdef": 199,
    "satk": 379,
    "sdef": 177,
    "spd": 226
   },
   "growth": {
    "hp": 87.03,
    "patk": 5.05,
    "matk": 24.3,
    "pdef": 10.04,
    "mdef": 12.24,
    "satk": 29.39,
    "sdef": 12.04,
    "spd": 6.92
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "冰灵儿",
     "normalName": "拍拍爪",
     "superName": "净冰落",
     "passiveName": "寒冰不寒",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×55% + 目标最大生命 3%。",
     "superDesc": "治疗全体友方：超攻 ×90% + 目标最大生命 6%；为全体友方提供最大生命 8% 的护盾。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×30% + 目标最大生命 3%；受到的治疗效果提高 20%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.55,
        "hpPct": 0.03
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 0.9,
        "hpPct": 0.06
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.08
       }
      ]
     },
     "passiveOp": {
      "name": "寒冰不寒",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.3,
         "hpPct": 0.03
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.2
      }
     },
     "originNormalEffect": "无",
     "originSuperEffect": "治疗己阵所有天下无双精灵"
    },
    {
     "name": "冰奇布",
     "normalName": "猫爪拍拍",
     "superName": "净冰流云",
     "passiveName": "寒冰不寒",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×70% + 目标最大生命 4%。",
     "superDesc": "治疗全体友方：超攻 ×110% + 目标最大生命 8%；为全体友方提供最大生命 12% 的护盾；净化全体友方的持续伤害、控制与减益。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×40% + 目标最大生命 4%；受到的治疗效果提高 25%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.7,
        "hpPct": 0.04
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 1.1,
        "hpPct": 0.08
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.12
       },
       {
        "type": "cleanse",
        "target": "allAllies"
       }
      ]
     },
     "passiveOp": {
      "name": "寒冰不寒",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.4,
         "hpPct": 0.04
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.25
      }
     },
     "originNormalEffect": "无",
     "originSuperEffect": "治疗己阵所有天下无双精灵"
    }
   ],
   "chain": [
    {
     "name": "冰灵儿",
     "normalName": "拍拍爪",
     "superName": "净冰落",
     "normalEffect": "无",
     "superEffect": "治疗己阵所有天下无双精灵"
    },
    {
     "name": "冰奇布",
     "normalName": "猫爪拍拍",
     "superName": "净冰流云",
     "normalEffect": "无",
     "superEffect": "治疗己阵所有天下无双精灵"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "治疗己阵所有天下无双精灵"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "治疗己阵所有天下无双精灵"
    }
   },
   "art": "assets/pets/bingqibu_base.png",
   "artEvolved": "assets/pets/bingqibu_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/38875.html"
   ],
   "shopPrice": 916,
   "normalName": "拍拍爪",
   "superName": "净冰落",
   "passiveName": "寒冰不寒",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×55% + 目标最大生命 3%。",
   "superDesc": "治疗全体友方：超攻 ×90% + 目标最大生命 6%；为全体友方提供最大生命 8% 的护盾。",
   "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×30% + 目标最大生命 3%；受到的治疗效果提高 20%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 0.55,
      "hpPct": 0.03
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "heal",
      "target": "allAllies",
      "satkMult": 0.9,
      "hpPct": 0.06
     },
     {
      "type": "shield",
      "target": "allAllies",
      "hpPct": 0.08
     }
    ]
   },
   "passiveOp": {
    "name": "寒冰不寒",
    "triggers": {
     "turnStart": [
      {
       "type": "heal",
       "target": "lowestHpAllies",
       "satkMult": 0.3,
       "hpPct": 0.03
      }
     ]
    },
    "flags": {
     "healTakenMult": 1.2
    }
   }
  },
  {
   "id": "anying",
   "group": "经典",
   "name": "暗影",
   "evolvedName": "暗影大帝",
   "noEvolution": false,
   "element": "dark",
   "originElement": "暗",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "rare",
   "motion": "magic",
   "vfx": "dark",
   "flavor": "奥奇大陆早期的经典精灵，原系暗。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 1073,
    "patk": 76,
    "matk": 342,
    "pdef": 140,
    "mdef": 133,
    "satk": 303,
    "sdef": 133,
    "spd": 198
   },
   "growth": {
    "hp": 68.64,
    "patk": 4.32,
    "matk": 29.97,
    "pdef": 8.96,
    "mdef": 8.61,
    "satk": 22.77,
    "sdef": 8.59,
    "spd": 6.35
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "暗影",
     "normalName": "恶魔拳",
     "superName": "恶魔缠身",
     "passiveName": "暗夜魔王",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低物防、魔防、超防 15%，持续 2 回合（80% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使目标降低物防、魔防、超防 20%，持续 2 回合。",
     "passiveDesc": "每回合开始时使自身提升伤害 6%，持续整场（最多叠加 5 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "pdef",
         "mdef",
         "sdef"
        ],
        "pct": -0.15,
        "turns": 2,
        "chance": 0.8
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "pdef",
         "mdef",
         "sdef"
        ],
        "pct": -0.2,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "暗夜魔王",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damage",
         "pct": 0.06,
         "turns": 0,
         "maxStacks": 5
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "30%几率降低对方物防、魔防以及超防",
     "originSuperEffect": "无"
    },
    {
     "name": "暗影大帝",
     "normalName": "恶灵刃",
     "superName": "魔王裁决",
     "passiveName": "暗夜魔王",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使目标降低物防、魔防、超防 20%，持续 2 回合（85% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害；使目标降低物防、魔防、超防 25%，持续 3 回合；使目标暗蚀：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
     "passiveDesc": "每回合开始时使自身提升伤害 8%，持续整场（最多叠加 5 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "pdef",
         "mdef",
         "sdef"
        ],
        "pct": -0.2,
        "turns": 2,
        "chance": 0.85
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "pdef",
         "mdef",
         "sdef"
        ],
        "pct": -0.25,
        "turns": 3
       },
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "dark",
        "pctAtk": 0.25,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "暗夜魔王",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damage",
         "pct": 0.08,
         "turns": 0,
         "maxStacks": 5
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "80%几率降低对方物防、魔防以及超防",
     "originSuperEffect": "无"
    }
   ],
   "chain": [
    {
     "name": "暗影",
     "normalName": "恶魔拳",
     "superName": "恶魔缠身",
     "normalEffect": "30%几率降低对方物防、魔防以及超防",
     "superEffect": "无"
    },
    {
     "name": "暗影王",
     "normalName": "邪魔爪",
     "superName": "邪魔审判",
     "normalEffect": "60%几率降低对方物防、魔防以及超防",
     "superEffect": "无"
    },
    {
     "name": "暗影大帝",
     "normalName": "恶灵刃",
     "superName": "魔王裁决",
     "normalEffect": "80%几率降低对方物防、魔防以及超防",
     "superEffect": "无"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "30%几率降低对方物防、魔防以及超防",
     "superEffect": "无"
    },
    "evolved": {
     "normalEffect": "80%几率降低对方物防、魔防以及超防",
     "superEffect": "无"
    }
   },
   "art": "assets/pets/anying_base.png",
   "artEvolved": "assets/pets/anying_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/38878.html"
   ],
   "shopPrice": 924,
   "normalName": "恶魔拳",
   "superName": "恶魔缠身",
   "passiveName": "暗夜魔王",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低物防、魔防、超防 15%，持续 2 回合（80% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使目标降低物防、魔防、超防 20%，持续 2 回合。",
   "passiveDesc": "每回合开始时使自身提升伤害 6%，持续整场（最多叠加 5 层）。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": [
       "pdef",
       "mdef",
       "sdef"
      ],
      "pct": -0.15,
      "turns": 2,
      "chance": 0.8
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": [
       "pdef",
       "mdef",
       "sdef"
      ],
      "pct": -0.2,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "暗夜魔王",
    "triggers": {
     "turnStart": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damage",
       "pct": 0.06,
       "turns": 0,
       "maxStacks": 5
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "xiongmao",
   "group": "经典",
   "name": "熊猫小宝",
   "evolvedName": "功夫熊猫",
   "noEvolution": false,
   "element": "light",
   "originElement": "武",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "martial",
   "flavor": "奥奇大陆早期的经典精灵，原系武。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1065,
    "patk": 354,
    "matk": 78,
    "pdef": 132,
    "mdef": 132,
    "satk": 289,
    "sdef": 136,
    "spd": 199
   },
   "growth": {
    "hp": 68.09,
    "patk": 30.98,
    "matk": 4.45,
    "pdef": 8.51,
    "mdef": 8.53,
    "satk": 21.71,
    "sdef": 8.79,
    "spd": 6.31
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "熊猫小宝",
     "normalName": "长拳",
     "superName": "武道术",
     "passiveName": "武学宗师",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，回复造成伤害的 20%。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，回复造成伤害的 50%；使自身提升物攻 15%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "lifesteal": 0.2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3,
        "lifesteal": 0.5
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "武学宗师",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "30%几率吸收对方伤害来恢复自己血量"
    },
    {
     "name": "功夫熊猫",
     "normalName": "旋风神拳",
     "superName": "乾坤武道",
     "passiveName": "武学宗师",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，回复造成伤害的 25%。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，回复造成伤害的 60%；使自身提升物攻 20%，持续 2 回合；使自身提升减伤 15%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "lifesteal": 0.25
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "lifesteal": 0.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.2,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damageReduce",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "武学宗师",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "80%几率吸收对方伤害来恢复自己血量"
    }
   ],
   "chain": [
    {
     "name": "熊猫小宝",
     "normalName": "长拳",
     "superName": "武道术",
     "normalEffect": "无",
     "superEffect": "30%几率吸收对方伤害来恢复自己血量"
    },
    {
     "name": "熊猫小侠",
     "normalName": "鹤形拳",
     "superName": "功夫武道",
     "normalEffect": "无",
     "superEffect": "60%几率吸收对方伤害来恢复自己血量"
    },
    {
     "name": "功夫熊猫",
     "normalName": "旋风神拳",
     "superName": "乾坤武道",
     "normalEffect": "无",
     "superEffect": "80%几率吸收对方伤害来恢复自己血量"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "30%几率吸收对方伤害来恢复自己血量"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "80%几率吸收对方伤害来恢复自己血量"
    }
   },
   "art": "assets/pets/xiongmao_base.png",
   "artEvolved": "assets/pets/xiongmao_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/38860.html"
   ],
   "shopPrice": 932,
   "normalName": "长拳",
   "superName": "武道术",
   "passiveName": "武学宗师",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，回复造成伤害的 20%。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，回复造成伤害的 50%；使自身提升物攻 15%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "lifesteal": 0.2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3,
      "lifesteal": 0.5
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "武学宗师",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "qianniao",
   "group": "经典",
   "name": "飞鸟",
   "evolvedName": "千鸟丸",
   "noEvolution": false,
   "element": "grass",
   "originElement": "风",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "wind",
   "flavor": "奥奇大陆早期的经典精灵，原系风。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1167,
    "patk": 378,
    "matk": 85,
    "pdef": 144,
    "mdef": 149,
    "satk": 321,
    "sdef": 147,
    "spd": 227
   },
   "growth": {
    "hp": 74.77,
    "patk": 33.13,
    "matk": 4.82,
    "pdef": 9.36,
    "mdef": 9.55,
    "satk": 24.03,
    "sdef": 9.5,
    "spd": 7.21
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "飞鸟",
     "normalName": "瞬杀",
     "superName": "风斩",
     "passiveName": "忍者直觉",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，有 10% 概率一击必杀（Boss 免疫）。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +20%。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "instakill": 0.1
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "critBonus": 0.2
       }
      ]
     },
     "passiveOp": {
      "name": "忍者直觉",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "一定几率一击必杀",
     "originSuperEffect": "无"
    },
    {
     "name": "千鸟丸",
     "normalName": "飞羽瞬杀",
     "superName": "疾风影刃",
     "passiveName": "忍者直觉",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，有 15% 概率一击必杀（Boss 免疫）。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害，暴击率 +30%。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "instakill": 0.15
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7,
        "critBonus": 0.3
       }
      ]
     },
     "passiveOp": {
      "name": "忍者直觉",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "一定几率一击必杀",
     "originSuperEffect": "无"
    }
   ],
   "chain": [
    {
     "name": "飞鸟",
     "normalName": "瞬杀",
     "superName": "风斩",
     "normalEffect": "一定几率一击必杀",
     "superEffect": "无"
    },
    {
     "name": "飞鸟丸",
     "normalName": "流羽瞬杀",
     "superName": "疾风斩",
     "normalEffect": "一定几率一击必杀",
     "superEffect": "无"
    },
    {
     "name": "千鸟丸",
     "normalName": "飞羽瞬杀",
     "superName": "疾风影刃",
     "normalEffect": "一定几率一击必杀",
     "superEffect": "无"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "一定几率一击必杀",
     "superEffect": "无"
    },
    "evolved": {
     "normalEffect": "一定几率一击必杀",
     "superEffect": "无"
    }
   },
   "art": "assets/pets/qianniao_base.png",
   "artEvolved": "assets/pets/qianniao_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/37716.html"
   ],
   "shopPrice": 1280,
   "normalName": "瞬杀",
   "superName": "风斩",
   "passiveName": "忍者直觉",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，有 10% 概率一击必杀（Boss 免疫）。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +20%。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "instakill": 0.1
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "critBonus": 0.2
     }
    ]
   },
   "passiveOp": {
    "name": "忍者直觉",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.12,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "buzhi",
   "group": "经典",
   "name": "火舞",
   "evolvedName": "不知火",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "fire",
   "flavor": "奥奇大陆早期的经典精灵，原系火。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1073,
    "patk": 340,
    "matk": 76,
    "pdef": 134,
    "mdef": 139,
    "satk": 286,
    "sdef": 139,
    "spd": 206
   },
   "growth": {
    "hp": 68.67,
    "patk": 29.73,
    "matk": 4.38,
    "pdef": 8.69,
    "mdef": 8.91,
    "satk": 21.47,
    "sdef": 8.91,
    "spd": 6.61
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "火舞",
     "normalName": "炎刃",
     "superName": "火舞双残",
     "passiveName": "火舞",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并使目标烧伤：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
     "superDesc": "对横向一排的敌人造成 150% 超攻伤害，并使目标烧伤：每回合受到 40% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.25,
          "turns": 2
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "enemyRow",
        "mult": 1.5,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.4,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "火舞",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "击打横向敌方两精灵，并使其强烧伤"
    },
    {
     "name": "不知火",
     "normalName": "炎雀刀",
     "superName": "火舞连殇",
     "passiveName": "火舞",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，并使目标烧伤：每回合受到 30% 超攻的持续伤害，持续 2 回合。",
     "superDesc": "对横向一排的敌人造成 180% 超攻伤害，并使目标烧伤：每回合受到 50% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.3,
          "turns": 2
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "enemyRow",
        "mult": 1.8,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.5,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "火舞",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "击打横向敌方两精灵，并使其强烧伤"
    }
   ],
   "chain": [
    {
     "name": "火舞",
     "normalName": "炎刃",
     "superName": "火舞双残",
     "normalEffect": "无",
     "superEffect": "击打横向敌方两精灵，并使其强烧伤"
    },
    {
     "name": "不知火",
     "normalName": "炎雀刀",
     "superName": "火舞连殇",
     "normalEffect": "无",
     "superEffect": "击打横向敌方两精灵，并使其强烧伤"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "击打横向敌方两精灵，并使其强烧伤"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "击打横向敌方两精灵，并使其强烧伤"
    }
   },
   "art": "assets/pets/buzhi_base.png",
   "artEvolved": "assets/pets/buzhi_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/37906.html"
   ],
   "shopPrice": 948,
   "normalName": "炎刃",
   "superName": "火舞双残",
   "passiveName": "火舞",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并使目标烧伤：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
   "superDesc": "对横向一排的敌人造成 150% 超攻伤害，并使目标烧伤：每回合受到 40% 超攻的持续伤害，持续 3 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "burn",
        "pctAtk": 0.25,
        "turns": 2
       }
      ]
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "enemyRow",
      "mult": 1.5,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "burn",
        "pctAtk": 0.4,
        "turns": 3
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "火舞",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "huanxin",
   "group": "经典",
   "name": "心幻",
   "evolvedName": "幻心晴",
   "noEvolution": false,
   "element": "dark",
   "originElement": "幻化",
   "role": "control",
   "atkType": "matk",
   "rarity": "rare",
   "motion": "magic",
   "vfx": "normal",
   "flavor": "奥奇大陆早期的经典精灵，原系幻化。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 1402,
    "patk": 77,
    "matk": 317,
    "pdef": 161,
    "mdef": 195,
    "satk": 354,
    "sdef": 173,
    "spd": 207
   },
   "growth": {
    "hp": 90.95,
    "patk": 4.81,
    "matk": 25.59,
    "pdef": 9.47,
    "mdef": 11.93,
    "satk": 27.51,
    "sdef": 11.71,
    "spd": 6.61
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "心幻",
     "normalName": "织梦",
     "superName": "凌影境",
     "passiveName": "镜花水月",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低命中率 10%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害；使目标迷惑 1 回合（下一次行动攻击队友）（55% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "hitChance",
        "pct": -0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.8
       },
       {
        "type": "confuse",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.55
       }
      ]
     },
     "passiveOp": {
      "name": "镜花水月",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "一定几率迷惑对方，使其攻击队友"
    },
    {
     "name": "幻心晴",
     "normalName": "幻梦",
     "superName": "凌影虚空",
     "passiveName": "镜花水月",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使目标降低命中率 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 210% 超攻伤害；使目标迷惑 1 回合（下一次行动攻击队友）（75% 概率）；使目标气势 -15。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "hitChance",
        "pct": -0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.1
       },
       {
        "type": "confuse",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.75
       },
       {
        "type": "rage",
        "target": "hitTarget",
        "amount": -15
       }
      ]
     },
     "passiveOp": {
      "name": "镜花水月",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "高几率迷惑对方，使其攻击队友"
    }
   ],
   "chain": [
    {
     "name": "心幻",
     "normalName": "织梦",
     "superName": "凌影境",
     "normalEffect": "无",
     "superEffect": "一定几率迷惑对方，使其攻击队友"
    },
    {
     "name": "幻心晴",
     "normalName": "幻梦",
     "superName": "凌影虚空",
     "normalEffect": "无",
     "superEffect": "高几率迷惑对方，使其攻击队友"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "一定几率迷惑对方，使其攻击队友"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "高几率迷惑对方，使其攻击队友"
    }
   },
   "art": "assets/pets/huanxin_base.png",
   "artEvolved": "assets/pets/huanxin_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/37715.html"
   ],
   "shopPrice": 956,
   "normalName": "织梦",
   "superName": "凌影境",
   "passiveName": "镜花水月",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低命中率 10%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害；使目标迷惑 1 回合（下一次行动攻击队友）（55% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "hitChance",
      "pct": -0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1.8
     },
     {
      "type": "confuse",
      "target": "hitTarget",
      "turns": 1,
      "chance": 0.55
     }
    ]
   },
   "passiveOp": {
    "name": "镜花水月",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "wuyuetian",
   "group": "经典",
   "name": "武艺",
   "evolvedName": "武月天",
   "noEvolution": false,
   "element": "light",
   "originElement": "武",
   "role": "tank",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "martial",
   "flavor": "奥奇大陆早期的经典精灵，原系武。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1914,
    "patk": 276,
    "matk": 98,
    "pdef": 273,
    "mdef": 240,
    "satk": 303,
    "sdef": 232,
    "spd": 177
   },
   "growth": {
    "hp": 130.32,
    "patk": 19.35,
    "matk": 5.57,
    "pdef": 17.69,
    "mdef": 16.11,
    "satk": 21.88,
    "sdef": 16.27,
    "spd": 5.13
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "武艺",
     "normalName": "正形拳",
     "superName": "霸体正气",
     "passiveName": "正气",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害；为自身提供最大生命 20% 的护盾；使自身提升反伤 200%，持续 1 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.8
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "thorns",
        "pct": 2,
        "turns": 1
       }
      ]
     },
     "passiveOp": {
      "name": "正气",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "高概率反弹2倍伤害"
    },
    {
     "name": "武月天",
     "normalName": "正形神拳",
     "superName": "霸者横栏",
     "passiveName": "正气",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物防 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 210% 超攻伤害；为自身提供最大生命 25% 的护盾；使自身提升反伤 250%，持续 1 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.1
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.25
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "thorns",
        "pct": 2.5,
        "turns": 1
       }
      ]
     },
     "passiveOp": {
      "name": "正气",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "反弹2倍伤害"
    }
   ],
   "chain": [
    {
     "name": "武艺",
     "normalName": "正形拳",
     "superName": "霸体正气",
     "normalEffect": "无",
     "superEffect": "高概率反弹2倍伤害"
    },
    {
     "name": "武月天",
     "normalName": "正形神拳",
     "superName": "霸者横栏",
     "normalEffect": "无",
     "superEffect": "反弹2倍伤害"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "高概率反弹2倍伤害"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "反弹2倍伤害"
    }
   },
   "art": "assets/pets/wuyuetian_base.png",
   "artEvolved": "assets/pets/wuyuetian_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/36561.html"
   ],
   "shopPrice": 964,
   "normalName": "正形拳",
   "superName": "霸体正气",
   "passiveName": "正气",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害；为自身提供最大生命 20% 的护盾；使自身提升反伤 200%，持续 1 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1.8
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "thorns",
      "pct": 2,
      "turns": 1
     }
    ]
   },
   "passiveOp": {
    "name": "正气",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damageReduce",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "xingmiao",
   "group": "经典",
   "name": "喵喵",
   "evolvedName": "星喵",
   "noEvolution": false,
   "element": "light",
   "originElement": "机械",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "epic",
   "motion": "magic",
   "vfx": "metal",
   "flavor": "奥奇大陆早期的经典精灵，原系机械。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1156,
    "patk": 83,
    "matk": 367,
    "pdef": 147,
    "mdef": 145,
    "satk": 321,
    "sdef": 140,
    "spd": 220
   },
   "growth": {
    "hp": 73.93,
    "patk": 4.66,
    "matk": 32.11,
    "pdef": 9.4,
    "mdef": 9.38,
    "satk": 24.06,
    "sdef": 8.97,
    "spd": 7.02
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "喵喵",
     "normalName": "喵喵弹",
     "superName": "零食击",
     "passiveName": "零食口袋",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升魔攻 10%，持续 2 回合。",
     "superDesc": "对随机 3 名敌人造成 90% 超攻伤害；使自身提升魔攻 25%，持续 2 回合（50% 概率）；使自身提升暴击率 20%，持续 2 回合（50% 概率）。",
     "passiveDesc": "每回合开始时治疗自身：目标最大生命 4%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 0.9,
        "count": 3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.25,
        "turns": 2,
        "chance": 0.5
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.2,
        "turns": 2,
        "chance": 0.5
       }
      ]
     },
     "passiveOp": {
      "name": "零食口袋",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "self",
         "satkMult": 0,
         "hpPct": 0.04
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "有几率提高自身魔攻或提升自身暴击率"
    },
    {
     "name": "星喵",
     "normalName": "星喵爆弹",
     "superName": "疯狂零食雨",
     "passiveName": "零食口袋",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使自身提升魔攻 12%，持续 2 回合。",
     "superDesc": "对随机 4 名敌人造成 90% 超攻伤害；使自身提升魔攻 30%，持续 2 回合（60% 概率）；使自身提升暴击率 25%，持续 2 回合（60% 概率）。",
     "passiveDesc": "每回合开始时治疗自身：目标最大生命 6%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.12,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 0.9,
        "count": 4
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.3,
        "turns": 2,
        "chance": 0.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.25,
        "turns": 2,
        "chance": 0.6
       }
      ]
     },
     "passiveOp": {
      "name": "零食口袋",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "self",
         "satkMult": 0,
         "hpPct": 0.06
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "提高自身魔攻或提升自身暴击率"
    }
   ],
   "chain": [
    {
     "name": "喵喵",
     "normalName": "喵喵弹",
     "superName": "零食击",
     "normalEffect": "无",
     "superEffect": "有几率提高自身魔攻或提升自身暴击率"
    },
    {
     "name": "蓝喵",
     "normalName": "蓝喵飞弹",
     "superName": "零食如雨",
     "normalEffect": "无",
     "superEffect": "有几率提高自身魔攻或提升自身暴击率"
    },
    {
     "name": "星喵",
     "normalName": "星喵爆弹",
     "superName": "疯狂零食雨",
     "normalEffect": "无",
     "superEffect": "提高自身魔攻或提升自身暴击率"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "有几率提高自身魔攻或提升自身暴击率"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "提高自身魔攻或提升自身暴击率"
    }
   },
   "art": "assets/pets/xingmiao_base.png",
   "artEvolved": "assets/pets/xingmiao_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/41036.html"
   ],
   "shopPrice": 1312,
   "normalName": "喵喵弹",
   "superName": "零食击",
   "passiveName": "零食口袋",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升魔攻 10%，持续 2 回合。",
   "superDesc": "对随机 3 名敌人造成 90% 超攻伤害；使自身提升魔攻 25%，持续 2 回合（50% 概率）；使自身提升暴击率 20%，持续 2 回合（50% 概率）。",
   "passiveDesc": "每回合开始时治疗自身：目标最大生命 4%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "matk",
      "pct": 0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "randomEnemy",
      "mult": 0.9,
      "count": 3
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "matk",
      "pct": 0.25,
      "turns": 2,
      "chance": 0.5
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "critChance",
      "pct": 0.2,
      "turns": 2,
      "chance": 0.5
     }
    ]
   },
   "passiveOp": {
    "name": "零食口袋",
    "triggers": {
     "turnStart": [
      {
       "type": "heal",
       "target": "self",
       "satkMult": 0,
       "hpPct": 0.04
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "hadisi",
   "group": "经典",
   "name": "哈比",
   "evolvedName": "哈迪斯",
   "noEvolution": false,
   "element": "fire",
   "originElement": "美食",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "food",
   "flavor": "奥奇大陆早期的经典精灵，原系美食。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1088,
    "patk": 344,
    "matk": 75,
    "pdef": 130,
    "mdef": 130,
    "satk": 282,
    "sdef": 130,
    "spd": 201
   },
   "growth": {
    "hp": 69.68,
    "patk": 30.07,
    "matk": 4.3,
    "pdef": 8.43,
    "mdef": 8.36,
    "satk": 21.21,
    "sdef": 8.38,
    "spd": 6.42
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "哈比",
     "normalName": "美食落",
     "superName": "石子弹",
     "passiveName": "冒险家",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 20%，持续 2 回合（60% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，暴击率 +60%；使目标眩晕 1 回合（40% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.2,
        "turns": 2,
        "chance": 0.6
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2,
        "critBonus": 0.6
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.4
       }
      ]
     },
     "passiveOp": {
      "name": "冒险家",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "60%几率暴击，40%几率对敌人伤害减半但使对手进入睡眠状态"
    },
    {
     "name": "哈迪斯",
     "normalName": "美食天降",
     "superName": "石弹飞星",
     "passiveName": "冒险家",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物攻 25%，持续 2 回合（70% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，暴击率 +60%；使目标眩晕 1 回合（40% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.25,
        "turns": 2,
        "chance": 0.7
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5,
        "critBonus": 0.6
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.4
       }
      ]
     },
     "passiveOp": {
      "name": "冒险家",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高几率提高自身物攻",
     "originSuperEffect": "60%几率暴击，40%几率对敌人伤害减半但使敌方进入睡眠状态"
    }
   ],
   "chain": [
    {
     "name": "哈比",
     "normalName": "美食落",
     "superName": "石子弹",
     "normalEffect": "无",
     "superEffect": "60%几率暴击，40%几率对敌人伤害减半但使对手进入睡眠状态"
    },
    {
     "name": "哈迪斯",
     "normalName": "美食天降",
     "superName": "石弹飞星",
     "normalEffect": "高几率提高自身物攻",
     "superEffect": "60%几率暴击，40%几率对敌人伤害减半但使敌方进入睡眠状态"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "60%几率暴击，40%几率对敌人伤害减半但使对手进入睡眠状态"
    },
    "evolved": {
     "normalEffect": "高几率提高自身物攻",
     "superEffect": "60%几率暴击，40%几率对敌人伤害减半但使敌方进入睡眠状态"
    }
   },
   "art": "assets/pets/hadisi_base.png",
   "artEvolved": "assets/pets/hadisi_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/41037.html"
   ],
   "shopPrice": 980,
   "normalName": "美食落",
   "superName": "石子弹",
   "passiveName": "冒险家",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 20%，持续 2 回合（60% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，暴击率 +60%；使目标眩晕 1 回合（40% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.2,
      "turns": 2,
      "chance": 0.6
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2,
      "critBonus": 0.6
     },
     {
      "type": "stun",
      "target": "hitTarget",
      "turns": 1,
      "chance": 0.4
     }
    ]
   },
   "passiveOp": {
    "name": "冒险家",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "guiwang",
   "group": "经典",
   "name": "小鬼头",
   "evolvedName": "万圣鬼王",
   "noEvolution": false,
   "element": "dark",
   "originElement": "超能",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "epic",
   "motion": "melee",
   "vfx": "psychic",
   "flavor": "奥奇大陆早期的经典精灵，原系超能。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 1185,
    "patk": 371,
    "matk": 83,
    "pdef": 148,
    "mdef": 144,
    "satk": 325,
    "sdef": 141,
    "spd": 218
   },
   "growth": {
    "hp": 75.82,
    "patk": 32.44,
    "matk": 4.73,
    "pdef": 9.55,
    "mdef": 9.3,
    "satk": 24.28,
    "sdef": 9.16,
    "spd": 6.96
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小鬼头",
     "normalName": "吓人钟摆",
     "superName": "恐怖氛围",
     "passiveName": "暗夜威压",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；若己阵暗系精灵 ≥ 1 只，使自身气势 +50。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，敌方有暗系精灵时伤害 ×1.4。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "rage",
        "target": "self",
        "amount": 50,
        "cond": {
         "allyElement": "dark",
         "min": 1
        }
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3,
        "bonusIf": {
         "enemyElement": "dark",
         "mult": 1.4
        }
       }
      ]
     },
     "passiveOp": {
      "name": "暗夜威压",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "当己阵有暗系精灵时，恢复50气势",
     "originSuperEffect": "当敌阵有暗系精灵时，伤害增加40%"
    },
    {
     "name": "万圣鬼王",
     "normalName": "暗魂钟摆",
     "superName": "地狱赐灵",
     "passiveName": "暗夜威压",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；若己阵暗系精灵 ≥ 1 只，使自身气势 +50。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，敌方有暗系精灵时伤害 ×1.4。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "rage",
        "target": "self",
        "amount": 50,
        "cond": {
         "allyElement": "dark",
         "min": 1
        }
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "bonusIf": {
         "enemyElement": "dark",
         "mult": 1.4
        }
       }
      ]
     },
     "passiveOp": {
      "name": "暗夜威压",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "当己阵有暗系精灵时，恢复50气势",
     "originSuperEffect": "当敌阵有暗系精灵时，伤害增加40%"
    }
   ],
   "chain": [
    {
     "name": "小鬼头",
     "normalName": "吓人钟摆",
     "superName": "恐怖氛围",
     "normalEffect": "当己阵有暗系精灵时，恢复50气势",
     "superEffect": "当敌阵有暗系精灵时，伤害增加40%"
    },
    {
     "name": "鬼将军",
     "normalName": "恐怖钟摆",
     "superName": "地狱气息",
     "normalEffect": "当己阵有暗系精灵时，恢复50气势",
     "superEffect": "当敌阵有暗系精灵时，伤害增加40%"
    },
    {
     "name": "万圣鬼王",
     "normalName": "暗魂钟摆",
     "superName": "地狱赐灵",
     "normalEffect": "当己阵有暗系精灵时，恢复50气势",
     "superEffect": "当敌阵有暗系精灵时，伤害增加40%"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "当己阵有暗系精灵时，恢复50气势",
     "superEffect": "当敌阵有暗系精灵时，伤害增加40%"
    },
    "evolved": {
     "normalEffect": "当己阵有暗系精灵时，恢复50气势",
     "superEffect": "当敌阵有暗系精灵时，伤害增加40%"
    }
   },
   "art": "assets/pets/guiwang_base.png",
   "artEvolved": "assets/pets/guiwang_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/45271.html"
   ],
   "shopPrice": 1328,
   "normalName": "吓人钟摆",
   "superName": "恐怖氛围",
   "passiveName": "暗夜威压",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；若己阵暗系精灵 ≥ 1 只，使自身气势 +50。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，敌方有暗系精灵时伤害 ×1.4。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "rage",
      "target": "self",
      "amount": 50,
      "cond": {
       "allyElement": "dark",
       "min": 1
      }
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3,
      "bonusIf": {
       "enemyElement": "dark",
       "mult": 1.4
      }
     }
    ]
   },
   "passiveOp": {
    "name": "暗夜威压",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "nangua",
   "group": "经典",
   "name": "南瓜小鬼",
   "evolvedName": "南瓜魔",
   "noEvolution": false,
   "element": "fire",
   "originElement": "美食",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "food",
   "flavor": "奥奇大陆早期的经典精灵，原系美食。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1056,
    "patk": 336,
    "matk": 75,
    "pdef": 136,
    "mdef": 131,
    "satk": 288,
    "sdef": 131,
    "spd": 202
   },
   "growth": {
    "hp": 67.56,
    "patk": 29.41,
    "matk": 4.3,
    "pdef": 8.75,
    "mdef": 8.5,
    "satk": 21.65,
    "sdef": 8.45,
    "spd": 6.47
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "南瓜小鬼",
     "normalName": "南瓜弹",
     "superName": "小鬼之心",
     "passiveName": "孤魂",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；若己方仅剩自身，使自身气势 +50。",
     "superDesc": "对随机 2 名敌人造成 140% 超攻伤害；使随机 2 名敌人烧伤：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "rage",
        "target": "self",
        "amount": 50,
        "cond": {
         "selfOnlyAlive": true
        }
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 1.4,
        "count": 2
       },
       {
        "type": "dot",
        "target": "randomEnemy",
        "kind": "burn",
        "pctAtk": 0.25,
        "turns": 2,
        "count": 2
       }
      ]
     },
     "passiveOp": {
      "name": "孤魂",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damage",
         "pct": 0.15,
         "turns": 0,
         "cond": {
          "selfOnlyAlive": true
         }
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "当己阵只剩下自己时，发动技能前额外获得50气势",
     "originSuperEffect": "无"
    },
    {
     "name": "南瓜魔",
     "normalName": "骷髅南瓜雨",
     "superName": "天魔之怒",
     "passiveName": "孤魂",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；若己方仅剩自身，使自身气势 +50。",
     "superDesc": "对随机 3 名敌人造成 130% 超攻伤害；使随机 3 名敌人烧伤：每回合受到 30% 超攻的持续伤害，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "rage",
        "target": "self",
        "amount": 50,
        "cond": {
         "selfOnlyAlive": true
        }
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 1.3,
        "count": 3
       },
       {
        "type": "dot",
        "target": "randomEnemy",
        "kind": "burn",
        "pctAtk": 0.3,
        "turns": 2,
        "count": 3
       }
      ]
     },
     "passiveOp": {
      "name": "孤魂",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damage",
         "pct": 0.2,
         "turns": 0,
         "cond": {
          "selfOnlyAlive": true
         }
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "当己阵只剩下自己时，发动技能前额外获得50气势",
     "originSuperEffect": "无"
    }
   ],
   "chain": [
    {
     "name": "南瓜小鬼",
     "normalName": "南瓜弹",
     "superName": "小鬼之心",
     "normalEffect": "当己阵只剩下自己时，发动技能前额外获得50气势",
     "superEffect": "无"
    },
    {
     "name": "南瓜怪",
     "normalName": "南瓜鬼火",
     "superName": "怪物缠身",
     "normalEffect": "当己阵只剩下自己时，发动技能前额外获得50气势",
     "superEffect": "无"
    },
    {
     "name": "南瓜魔",
     "normalName": "骷髅南瓜雨",
     "superName": "天魔之怒",
     "normalEffect": "当己阵只剩下自己时，发动技能前额外获得50气势",
     "superEffect": "无"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "当己阵只剩下自己时，发动技能前额外获得50气势",
     "superEffect": "无"
    },
    "evolved": {
     "normalEffect": "当己阵只剩下自己时，发动技能前额外获得50气势",
     "superEffect": "无"
    }
   },
   "art": "assets/pets/nangua_base.png",
   "artEvolved": "assets/pets/nangua_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/45272.html"
   ],
   "shopPrice": 996,
   "normalName": "南瓜弹",
   "superName": "小鬼之心",
   "passiveName": "孤魂",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；若己方仅剩自身，使自身气势 +50。",
   "superDesc": "对随机 2 名敌人造成 140% 超攻伤害；使随机 2 名敌人烧伤：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "rage",
      "target": "self",
      "amount": 50,
      "cond": {
       "selfOnlyAlive": true
      }
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "randomEnemy",
      "mult": 1.4,
      "count": 2
     },
     {
      "type": "dot",
      "target": "randomEnemy",
      "kind": "burn",
      "pctAtk": 0.25,
      "turns": 2,
      "count": 2
     }
    ]
   },
   "passiveOp": {
    "name": "孤魂",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damage",
       "pct": 0.15,
       "turns": 0,
       "cond": {
        "selfOnlyAlive": true
       }
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "jifeng",
   "group": "经典",
   "name": "疾风弓手",
   "evolvedName": "疾风神射手",
   "noEvolution": false,
   "element": "grass",
   "originElement": "风",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "wind",
   "flavor": "奥奇大陆早期的经典精灵，原系风。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1059,
    "patk": 339,
    "matk": 72,
    "pdef": 129,
    "mdef": 133,
    "satk": 284,
    "sdef": 133,
    "spd": 203
   },
   "growth": {
    "hp": 67.79,
    "patk": 29.58,
    "matk": 4.17,
    "pdef": 8.33,
    "mdef": 8.64,
    "satk": 21.29,
    "sdef": 8.64,
    "spd": 6.46
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "疾风弓手",
     "normalName": "突射",
     "superName": "神灭弓",
     "passiveName": "专注",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升命中率、暴击率 10%，持续整场（最多叠加 5 层）。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，暴击率 +25%。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "hitChance",
         "critChance"
        ],
        "pct": 0.1,
        "turns": 0,
        "maxStacks": 5
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5,
        "critBonus": 0.25
       }
      ]
     },
     "passiveOp": {
      "name": "专注",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "每回合提升自身命中率和暴击率，可叠加提高",
     "originSuperEffect": "自身命中率越高，提升的暴击率越高"
    },
    {
     "name": "疾风神射手",
     "normalName": "疾风之箭",
     "superName": "疾风神灭弓",
     "passiveName": "专注",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升命中率、暴击率 12%，持续整场（最多叠加 5 层）。",
     "superDesc": "对同路最靠前的敌人造成 280% 超攻伤害，暴击率 +35%。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "hitChance",
         "critChance"
        ],
        "pct": 0.12,
        "turns": 0,
        "maxStacks": 5
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.8,
        "critBonus": 0.35
       }
      ]
     },
     "passiveOp": {
      "name": "专注",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.2,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "每回合提升自身命中率和暴击率，可叠加提高",
     "originSuperEffect": "自身命中率越高，提升的暴击率越高"
    }
   ],
   "chain": [
    {
     "name": "疾风弓手",
     "normalName": "突射",
     "superName": "神灭弓",
     "normalEffect": "每回合提升自身命中率和暴击率，可叠加提高",
     "superEffect": "自身命中率越高，提升的暴击率越高"
    },
    {
     "name": "疾风神射手",
     "normalName": "疾风之箭",
     "superName": "疾风神灭弓",
     "normalEffect": "每回合提升自身命中率和暴击率，可叠加提高",
     "superEffect": "自身命中率越高，提升的暴击率越高"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "每回合提升自身命中率和暴击率，可叠加提高",
     "superEffect": "自身命中率越高，提升的暴击率越高"
    },
    "evolved": {
     "normalEffect": "每回合提升自身命中率和暴击率，可叠加提高",
     "superEffect": "自身命中率越高，提升的暴击率越高"
    }
   },
   "art": "assets/pets/jifeng_base.png",
   "artEvolved": "assets/pets/jifeng_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/93689.html"
   ],
   "shopPrice": 1004,
   "normalName": "突射",
   "superName": "神灭弓",
   "passiveName": "专注",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升命中率、暴击率 10%，持续整场（最多叠加 5 层）。",
   "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，暴击率 +25%。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "hitChance",
       "critChance"
      ],
      "pct": 0.1,
      "turns": 0,
      "maxStacks": 5
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.5,
      "critBonus": 0.25
     }
    ]
   },
   "passiveOp": {
    "name": "专注",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "hitChance",
       "pct": 0.15,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "dahuangfeng",
   "group": "经典",
   "name": "豆叮蜂",
   "evolvedName": "大黄蜂",
   "noEvolution": false,
   "element": "light",
   "originElement": "武",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "martial",
   "flavor": "奥奇大陆早期的经典精灵，原系武。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1058,
    "patk": 338,
    "matk": 73,
    "pdef": 131,
    "mdef": 127,
    "satk": 292,
    "sdef": 131,
    "spd": 194
   },
   "growth": {
    "hp": 67.67,
    "patk": 29.56,
    "matk": 4.17,
    "pdef": 8.53,
    "mdef": 8.28,
    "satk": 21.88,
    "sdef": 8.43,
    "spd": 6.18
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "豆叮蜂",
     "normalName": "叮咬",
     "superName": "飞针",
     "passiveName": "蜂毒",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并使目标中毒：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，暴击率 +20%，并使目标中毒：每回合受到 35% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.25,
          "turns": 2
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3,
        "critBonus": 0.2,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.35,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "蜂毒",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "无"
    },
    {
     "name": "大黄蜂",
     "normalName": "蜇伤",
     "superName": "流影飞针",
     "passiveName": "蜂毒",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，并使目标中毒：每回合受到 30% 超攻的持续伤害，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，暴击率 +25%，并使目标中毒：每回合受到 45% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.3,
          "turns": 2
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "critBonus": 0.25,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.45,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "蜂毒",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "无"
    }
   ],
   "chain": [
    {
     "name": "豆叮蜂",
     "normalName": "叮咬",
     "superName": "飞针",
     "normalEffect": "无",
     "superEffect": "无"
    },
    {
     "name": "尖尾蜂",
     "normalName": "蛰咬",
     "superName": "怒气飞针",
     "normalEffect": "无",
     "superEffect": "无"
    },
    {
     "name": "大黄蜂",
     "normalName": "蜇伤",
     "superName": "流影飞针",
     "normalEffect": "无",
     "superEffect": "无"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "无"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "无"
    }
   },
   "art": "assets/pets/dahuangfeng_base.png",
   "artEvolved": "assets/pets/dahuangfeng_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/93690.html"
   ],
   "shopPrice": 1012,
   "normalName": "叮咬",
   "superName": "飞针",
   "passiveName": "蜂毒",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并使目标中毒：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，暴击率 +20%，并使目标中毒：每回合受到 35% 超攻的持续伤害，持续 3 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "poison",
        "pctAtk": 0.25,
        "turns": 2
       }
      ]
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3,
      "critBonus": 0.2,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "poison",
        "pctAtk": 0.35,
        "turns": 3
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "蜂毒",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "hitChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "yaoshi",
   "group": "经典",
   "name": "钥匙小蝌蚪",
   "evolvedName": "钥匙蛙",
   "noEvolution": false,
   "element": "water",
   "originElement": "水",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "water",
   "flavor": "奥奇大陆早期的经典精灵，原系水。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1076,
    "patk": 330,
    "matk": 76,
    "pdef": 128,
    "mdef": 126,
    "satk": 288,
    "sdef": 126,
    "spd": 202
   },
   "growth": {
    "hp": 68.87,
    "patk": 28.89,
    "matk": 4.31,
    "pdef": 8.28,
    "mdef": 8.17,
    "satk": 21.6,
    "sdef": 8.17,
    "spd": 6.41
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "钥匙小蝌蚪",
     "normalName": "丢",
     "superName": "丢你一钥匙",
     "passiveName": "幸运钥匙",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，无视 20% 防御。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升暴击率 30%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "ignoreDef": 0.2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.3,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "幸运钥匙",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "提升自身暴击率30%"
    },
    {
     "name": "钥匙蛙",
     "normalName": "我丢",
     "superName": "吃我一钥匙",
     "passiveName": "幸运钥匙",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，无视 25% 防御。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害；使自身提升暴击率 30%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "ignoreDef": 0.25
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.3,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "幸运钥匙",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "提升自身暴击率30%"
    }
   ],
   "chain": [
    {
     "name": "钥匙小蝌蚪",
     "normalName": "丢",
     "superName": "丢你一钥匙",
     "normalEffect": "无",
     "superEffect": "提升自身暴击率30%"
    },
    {
     "name": "钥匙蛙",
     "normalName": "我丢",
     "superName": "吃我一钥匙",
     "normalEffect": "无",
     "superEffect": "提升自身暴击率30%"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "提升自身暴击率30%"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "提升自身暴击率30%"
    }
   },
   "art": "assets/pets/yaoshi_base.png",
   "artEvolved": "assets/pets/yaoshi_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/93687.html"
   ],
   "shopPrice": 1020,
   "normalName": "丢",
   "superName": "丢你一钥匙",
   "passiveName": "幸运钥匙",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，无视 20% 防御。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升暴击率 30%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "ignoreDef": 0.2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "critChance",
      "pct": 0.3,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "幸运钥匙",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "delula",
   "group": "经典",
   "name": "德鲁拉",
   "evolvedName": "烈焰德鲁拉",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "fire",
   "flavor": "奥奇大陆早期的经典精灵，原系火。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1037,
    "patk": 332,
    "matk": 72,
    "pdef": 132,
    "mdef": 130,
    "satk": 288,
    "sdef": 130,
    "spd": 198
   },
   "growth": {
    "hp": 66.32,
    "patk": 29.05,
    "matk": 4.12,
    "pdef": 8.6,
    "mdef": 8.39,
    "satk": 21.66,
    "sdef": 8.41,
    "spd": 6.35
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "德鲁拉",
     "normalName": "火拳",
     "superName": "烈焰",
     "passiveName": "烈焰之心",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使目标降低物攻、物防 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标烧伤：每回合受到 35% 超攻的持续伤害，持续 3 回合；对目标造成 25% 超攻伤害，对烧伤目标伤害 ×1.5。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "patk",
         "pdef"
        ],
        "pct": -0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.35,
          "turns": 3
         }
        ]
       },
       {
        "type": "damage",
        "target": "hitTarget",
        "mult": 0.25,
        "bonusVs": {
         "status": "burn",
         "mult": 1.5
        }
       }
      ]
     },
     "passiveOp": {
      "name": "烈焰之心",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "降低对手物攻和物防",
     "originSuperEffect": "烧伤对手,给对手造成额外伤害"
    },
    {
     "name": "烈焰德鲁拉",
     "normalName": "火云拳",
     "superName": "真火烈焰",
     "passiveName": "烈焰之心",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使目标降低物攻、物防 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，并使目标烧伤：每回合受到 45% 超攻的持续伤害，持续 3 回合；对目标造成 35% 超攻伤害，对烧伤目标伤害 ×1.5。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "patk",
         "pdef"
        ],
        "pct": -0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.45,
          "turns": 3
         }
        ]
       },
       {
        "type": "damage",
        "target": "hitTarget",
        "mult": 0.35,
        "bonusVs": {
         "status": "burn",
         "mult": 1.5
        }
       }
      ]
     },
     "passiveOp": {
      "name": "烈焰之心",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "降低对手物攻和物防",
     "originSuperEffect": "烧伤对手,给对手造成额外伤害"
    }
   ],
   "chain": [
    {
     "name": "德鲁拉",
     "normalName": "火拳",
     "superName": "烈焰",
     "normalEffect": "降低对手物攻和物防",
     "superEffect": "烧伤对手,给对手造成额外伤害"
    },
    {
     "name": "烈焰德鲁拉",
     "normalName": "火云拳",
     "superName": "真火烈焰",
     "normalEffect": "降低对手物攻和物防",
     "superEffect": "烧伤对手,给对手造成额外伤害"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "降低对手物攻和物防",
     "superEffect": "烧伤对手,给对手造成额外伤害"
    },
    "evolved": {
     "normalEffect": "降低对手物攻和物防",
     "superEffect": "烧伤对手,给对手造成额外伤害"
    }
   },
   "art": "assets/pets/delula_base.png",
   "artEvolved": "assets/pets/delula_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/95172.html"
   ],
   "shopPrice": 1028,
   "normalName": "火拳",
   "superName": "烈焰",
   "passiveName": "烈焰之心",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使目标降低物攻、物防 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标烧伤：每回合受到 35% 超攻的持续伤害，持续 3 回合；对目标造成 25% 超攻伤害，对烧伤目标伤害 ×1.5。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": [
       "patk",
       "pdef"
      ],
      "pct": -0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "burn",
        "pctAtk": 0.35,
        "turns": 3
       }
      ]
     },
     {
      "type": "damage",
      "target": "hitTarget",
      "mult": 0.25,
      "bonusVs": {
       "status": "burn",
       "mult": 1.5
      }
     }
    ]
   },
   "passiveOp": {
    "name": "烈焰之心",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "lanyu",
   "group": "经典",
   "name": "小蓝鹰",
   "evolvedName": "蓝羽神鹰",
   "noEvolution": false,
   "element": "light",
   "originElement": "飞行",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "ranged",
   "vfx": "wind",
   "flavor": "奥奇大陆早期的经典精灵，原系飞行。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1037,
    "patk": 337,
    "matk": 75,
    "pdef": 127,
    "mdef": 125,
    "satk": 281,
    "sdef": 131,
    "spd": 200
   },
   "growth": {
    "hp": 66.38,
    "patk": 29.46,
    "matk": 4.29,
    "pdef": 8.17,
    "mdef": 8.1,
    "satk": 21.06,
    "sdef": 8.52,
    "spd": 6.35
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小蓝鹰",
     "normalName": "振翅",
     "superName": "振翅如风",
     "passiveName": "鹰眼",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 20%，持续 2 回合（60% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升暴击率 25%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.2,
        "turns": 2,
        "chance": 0.6
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.25,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "鹰眼",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高概率提升自身物攻",
     "originSuperEffect": "提升自身暴击率"
    },
    {
     "name": "蓝羽神鹰",
     "normalName": "风之羽",
     "superName": "羽之肃杀",
     "passiveName": "鹰眼",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物攻 25%，持续 2 回合（65% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害；使自身提升暴击率 30%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.25,
        "turns": 2,
        "chance": 0.65
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.3,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "鹰眼",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高概率提升自身物攻",
     "originSuperEffect": "提升自身暴击率"
    }
   ],
   "chain": [
    {
     "name": "小蓝鹰",
     "normalName": "振翅",
     "superName": "振翅如风",
     "normalEffect": "高概率提升自身物攻",
     "superEffect": "提升自身暴击率"
    },
    {
     "name": "蓝羽神鹰",
     "normalName": "风之羽",
     "superName": "羽之肃杀",
     "normalEffect": "高概率提升自身物攻",
     "superEffect": "提升自身暴击率"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "高概率提升自身物攻",
     "superEffect": "提升自身暴击率"
    },
    "evolved": {
     "normalEffect": "高概率提升自身物攻",
     "superEffect": "提升自身暴击率"
    }
   },
   "art": "assets/pets/lanyu_base.png",
   "artEvolved": "assets/pets/lanyu_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/86816.html"
   ],
   "shopPrice": 1036,
   "normalName": "振翅",
   "superName": "振翅如风",
   "passiveName": "鹰眼",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 20%，持续 2 回合（60% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升暴击率 25%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.2,
      "turns": 2,
      "chance": 0.6
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "critChance",
      "pct": 0.25,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "鹰眼",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "bingfeng",
   "group": "经典",
   "name": "冰甲",
   "evolvedName": "冰封盾",
   "noEvolution": false,
   "element": "water",
   "originElement": "冰",
   "role": "tank",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "ice",
   "flavor": "奥奇大陆早期的经典精灵，原系冰。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1887,
    "patk": 263,
    "matk": 96,
    "pdef": 271,
    "mdef": 239,
    "satk": 303,
    "sdef": 223,
    "spd": 170
   },
   "growth": {
    "hp": 128.42,
    "patk": 18.44,
    "matk": 5.45,
    "pdef": 17.62,
    "mdef": 15.97,
    "satk": 21.85,
    "sdef": 15.49,
    "spd": 4.92
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "冰甲",
     "normalName": "寒袭",
     "superName": "冰力十足",
     "passiveName": "冰甲",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；若敌方有冰系精灵，使自身提升物防、魔防 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 150% 超攻伤害；为全体友方提供最大生命 12% 的护盾；使同路全体敌人眩晕 1 回合（30% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "pdef",
         "mdef"
        ],
        "pct": 0.2,
        "turns": 2,
        "cond": {
         "enemyOrigin": "冰"
        }
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.5
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.12
       },
       {
        "type": "stun",
        "target": "laneAll",
        "turns": 1,
        "chance": 0.3
       }
      ]
     },
     "passiveOp": {
      "name": "冰甲",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "当敌阵有冰系精灵存在，提升自身物防和魔防",
     "originSuperEffect": "己阵创世团队精灵越多，进入创世领域概率越高"
    },
    {
     "name": "冰封盾",
     "normalName": "聚冻寒袭",
     "superName": "冰封万重山",
     "passiveName": "冰甲",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；若敌方有冰系精灵，使自身提升物防、魔防 25%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害；为全体友方提供最大生命 15% 的护盾；使同路全体敌人眩晕 1 回合（40% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "pdef",
         "mdef"
        ],
        "pct": 0.25,
        "turns": 2,
        "cond": {
         "enemyOrigin": "冰"
        }
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.8
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.15
       },
       {
        "type": "stun",
        "target": "laneAll",
        "turns": 1,
        "chance": 0.4
       }
      ]
     },
     "passiveOp": {
      "name": "冰甲",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "当敌阵有冰系精灵存在，提升自身物防和魔防",
     "originSuperEffect": "己阵创世团队精灵越多，进入创世领域概率越高"
    }
   ],
   "chain": [
    {
     "name": "冰甲",
     "normalName": "寒袭",
     "superName": "冰力十足",
     "normalEffect": "当敌阵有冰系精灵存在，提升自身物防和魔防",
     "superEffect": "己阵创世团队精灵越多，进入创世领域概率越高"
    },
    {
     "name": "冰封盾",
     "normalName": "聚冻寒袭",
     "superName": "冰封万重山",
     "normalEffect": "当敌阵有冰系精灵存在，提升自身物防和魔防",
     "superEffect": "己阵创世团队精灵越多，进入创世领域概率越高"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "当敌阵有冰系精灵存在，提升自身物防和魔防",
     "superEffect": "己阵创世团队精灵越多，进入创世领域概率越高"
    },
    "evolved": {
     "normalEffect": "当敌阵有冰系精灵存在，提升自身物防和魔防",
     "superEffect": "己阵创世团队精灵越多，进入创世领域概率越高"
    }
   },
   "art": "assets/pets/bingfeng_base.png",
   "artEvolved": "assets/pets/bingfeng_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/86814.html"
   ],
   "shopPrice": 1044,
   "normalName": "寒袭",
   "superName": "冰力十足",
   "passiveName": "冰甲",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；若敌方有冰系精灵，使自身提升物防、魔防 20%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 150% 超攻伤害；为全体友方提供最大生命 12% 的护盾；使同路全体敌人眩晕 1 回合（30% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "pdef",
       "mdef"
      ],
      "pct": 0.2,
      "turns": 2,
      "cond": {
       "enemyOrigin": "冰"
      }
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1.5
     },
     {
      "type": "shield",
      "target": "allAllies",
      "hpPct": 0.12
     },
     {
      "type": "stun",
      "target": "laneAll",
      "turns": 1,
      "chance": 0.3
     }
    ]
   },
   "passiveOp": {
    "name": "冰甲",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damageReduce",
       "pct": 0.12,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "shizhong",
   "group": "经典",
   "name": "发条企鹅",
   "evolvedName": "时钟企鹅",
   "noEvolution": false,
   "element": "dark",
   "originElement": "机械",
   "role": "control",
   "atkType": "matk",
   "rarity": "rare",
   "motion": "magic",
   "vfx": "metal",
   "flavor": "奥奇大陆早期的经典精灵，原系机械。",
   "look": {
    "primary": "#66549a",
    "secondary": "#b8a3ff",
    "accent": "#ffe08a",
    "dark": "#251c45",
    "belly": "#e5dcff"
   },
   "base": {
    "hp": 1320,
    "patk": 73,
    "matk": 311,
    "pdef": 159,
    "mdef": 197,
    "satk": 349,
    "sdef": 168,
    "spd": 201
   },
   "growth": {
    "hp": 85.61,
    "patk": 4.59,
    "matk": 25.04,
    "pdef": 9.34,
    "mdef": 11.96,
    "satk": 27.03,
    "sdef": 11.44,
    "spd": 6.41
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "发条企鹅",
     "normalName": "力击",
     "superName": "发条飞旋",
     "passiveName": "发条",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升速度 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使目标眩晕 1 回合（50% 概率）；使自身提升速度 20%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "spd",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.5
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "spd",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "发条",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "spd",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "无"
    },
    {
     "name": "时钟企鹅",
     "normalName": "飞轮",
     "superName": "齿轮双转",
     "passiveName": "发条",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使自身提升速度 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害；使目标眩晕 1 回合（60% 概率）；使自身提升速度 25%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "spd",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "spd",
        "pct": 0.25,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "发条",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "spd",
         "pct": 0.2,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "无"
    }
   ],
   "chain": [
    {
     "name": "发条企鹅",
     "normalName": "力击",
     "superName": "发条飞旋",
     "normalEffect": "无",
     "superEffect": "无"
    },
    {
     "name": "时钟企鹅",
     "normalName": "飞轮",
     "superName": "齿轮双转",
     "normalEffect": "无",
     "superEffect": "无"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "无"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "无"
    }
   },
   "art": "assets/pets/shizhong_base.png",
   "artEvolved": "assets/pets/shizhong_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/85169.html"
   ],
   "shopPrice": 1052,
   "normalName": "力击",
   "superName": "发条飞旋",
   "passiveName": "发条",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升速度 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使目标眩晕 1 回合（50% 概率）；使自身提升速度 20%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "spd",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2
     },
     {
      "type": "stun",
      "target": "hitTarget",
      "turns": 1,
      "chance": 0.5
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "spd",
      "pct": 0.2,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "发条",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "spd",
       "pct": 0.15,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "kasilong",
   "group": "经典",
   "name": "卡卡龙",
   "evolvedName": "卡斯龙",
   "noEvolution": false,
   "element": "water",
   "originElement": "龙",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "dragon",
   "flavor": "奥奇大陆早期的经典精灵，原系龙。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1013,
    "patk": 337,
    "matk": 74,
    "pdef": 129,
    "mdef": 125,
    "satk": 282,
    "sdef": 125,
    "spd": 193
   },
   "growth": {
    "hp": 64.91,
    "patk": 29.42,
    "matk": 4.19,
    "pdef": 8.37,
    "mdef": 8.1,
    "satk": 21.15,
    "sdef": 8.06,
    "spd": 6.19
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "卡卡龙",
     "normalName": "小龙打",
     "superName": "吹风袭",
     "passiveName": "龙威",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 10%，持续整场（最多叠加 5 层）；使目标降低物攻 10%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升闪避率 30%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.1,
        "turns": 0,
        "maxStacks": 5
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "patk",
        "pct": -0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.3,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "龙威",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "每次攻击吸收对手1000点物攻",
     "originSuperEffect": "无"
    },
    {
     "name": "卡斯龙",
     "normalName": "灵龙摆尾",
     "superName": "幻之无形",
     "passiveName": "龙威",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物攻 12%，持续整场（最多叠加 5 层）；使目标降低物攻 12%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害；使自身提升闪避率 35%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.12,
        "turns": 0,
        "maxStacks": 5
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "patk",
        "pct": -0.12,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.35,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "龙威",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "每次攻击吸收对手1000点物攻",
     "originSuperEffect": "无"
    }
   ],
   "chain": [
    {
     "name": "卡卡龙",
     "normalName": "小龙打",
     "superName": "吹风袭",
     "normalEffect": "每次攻击吸收对手1000点物攻",
     "superEffect": "无"
    },
    {
     "name": "卡斯龙",
     "normalName": "灵龙摆尾",
     "superName": "幻之无形",
     "normalEffect": "每次攻击吸收对手1000点物攻",
     "superEffect": "无"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "每次攻击吸收对手1000点物攻",
     "superEffect": "无"
    },
    "evolved": {
     "normalEffect": "每次攻击吸收对手1000点物攻",
     "superEffect": "无"
    }
   },
   "art": "assets/pets/kasilong_base.png",
   "artEvolved": "assets/pets/kasilong_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/83829.html"
   ],
   "shopPrice": 1060,
   "normalName": "小龙打",
   "superName": "吹风袭",
   "passiveName": "龙威",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物攻 10%，持续整场（最多叠加 5 层）；使目标降低物攻 10%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升闪避率 30%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.1,
      "turns": 0,
      "maxStacks": 5
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "patk",
      "pct": -0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "dodgeChance",
      "pct": 0.3,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "龙威",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "kapu",
   "group": "经典",
   "name": "卡拉",
   "evolvedName": "卡普",
   "noEvolution": false,
   "element": "water",
   "originElement": "冰",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "rare",
   "motion": "magic",
   "vfx": "ice",
   "flavor": "奥奇大陆早期的经典精灵，原系冰。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1039,
    "patk": 70,
    "matk": 329,
    "pdef": 125,
    "mdef": 128,
    "satk": 284,
    "sdef": 130,
    "spd": 191
   },
   "growth": {
    "hp": 66.5,
    "patk": 4.05,
    "matk": 28.79,
    "pdef": 8.14,
    "mdef": 8.23,
    "satk": 21.31,
    "sdef": 8.33,
    "spd": 6.09
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "卡拉",
     "normalName": "寒霜气",
     "superName": "寒冰·结",
     "passiveName": "星辉圣使",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升魔攻 25%，持续 2 回合（40% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，拥有星辉状态时伤害 ×1.25；使目标眩晕 1 回合（60% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.25,
        "turns": 2,
        "chance": 0.4,
        "tag": "star"
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3,
        "bonusIf": {
         "hasBuff": "star",
         "mult": 1.25
        }
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.6
       }
      ]
     },
     "passiveOp": {
      "name": "星辉圣使",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "matk",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "40%几率进入星辉状态，魔攻提升",
     "originSuperEffect": "冰封对手，若在星辉状态下时，同时提升大幅伤害"
    },
    {
     "name": "卡普",
     "normalName": "蔽日寒霜",
     "superName": "千冰·封",
     "passiveName": "星辉圣使",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使自身提升魔攻 30%，持续 2 回合（40% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，拥有星辉状态时伤害 ×1.3；使目标眩晕 1 回合（65% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "matk",
        "pct": 0.3,
        "turns": 2,
        "chance": 0.4,
        "tag": "star"
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "bonusIf": {
         "hasBuff": "star",
         "mult": 1.3
        }
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.65
       }
      ]
     },
     "passiveOp": {
      "name": "星辉圣使",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "matk",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "40%几率进入星辉状态，魔攻提升",
     "originSuperEffect": "冰封对手，若在星辉状态下时，同时提升大幅伤害"
    }
   ],
   "chain": [
    {
     "name": "卡拉",
     "normalName": "寒霜气",
     "superName": "寒冰·结",
     "normalEffect": "40%几率进入星辉状态，魔攻提升",
     "superEffect": "冰封对手，若在星辉状态下时，同时提升大幅伤害"
    },
    {
     "name": "卡普",
     "normalName": "蔽日寒霜",
     "superName": "千冰·封",
     "normalEffect": "40%几率进入星辉状态，魔攻提升",
     "superEffect": "冰封对手，若在星辉状态下时，同时提升大幅伤害"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "40%几率进入星辉状态，魔攻提升",
     "superEffect": "冰封对手，若在星辉状态下时，同时提升大幅伤害"
    },
    "evolved": {
     "normalEffect": "40%几率进入星辉状态，魔攻提升",
     "superEffect": "冰封对手，若在星辉状态下时，同时提升大幅伤害"
    }
   },
   "art": "assets/pets/kapu_base.png",
   "artEvolved": "assets/pets/kapu_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/55996.html"
   ],
   "shopPrice": 1068,
   "normalName": "寒霜气",
   "superName": "寒冰·结",
   "passiveName": "星辉圣使",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身提升魔攻 25%，持续 2 回合（40% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，拥有星辉状态时伤害 ×1.25；使目标眩晕 1 回合（60% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "matk",
      "pct": 0.25,
      "turns": 2,
      "chance": 0.4,
      "tag": "star"
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3,
      "bonusIf": {
       "hasBuff": "star",
       "mult": 1.25
      }
     },
     {
      "type": "stun",
      "target": "hitTarget",
      "turns": 1,
      "chance": 0.6
     }
    ]
   },
   "passiveOp": {
    "name": "星辉圣使",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "matk",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "busixing",
   "group": "经典",
   "name": "小不",
   "evolvedName": "星·不死星",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "tank",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "fire",
   "flavor": "奥奇大陆早期的经典精灵，原系火。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1907,
    "patk": 256,
    "matk": 88,
    "pdef": 253,
    "mdef": 235,
    "satk": 302,
    "sdef": 225,
    "spd": 173
   },
   "growth": {
    "hp": 129.77,
    "patk": 17.88,
    "matk": 5.06,
    "pdef": 16.51,
    "mdef": 15.73,
    "satk": 21.75,
    "sdef": 15.6,
    "spd": 4.99
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小不",
     "normalName": "火焰",
     "superName": "火焰旋风",
     "passiveName": "不死小强",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害，并使目标烧伤：每回合受到 30% 超攻的持续伤害，持续 2 回合；若己阵星神成员 ≥ 2 只，治疗自身：目标最大生命 10%。",
     "passiveDesc": "单次受到的伤害不超过自身最大生命的 90%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.3,
          "turns": 2
         }
        ]
       },
       {
        "type": "heal",
        "target": "self",
        "satkMult": 0,
        "hpPct": 0.1,
        "cond": {
         "allyTeam": "星神",
         "min": 2
        }
       }
      ]
     },
     "passiveOp": {
      "name": "不死小强",
      "triggers": {},
      "flags": {
       "damageCap": 0.9
      }
     },
     "originNormalEffect": "无",
     "originSuperEffect": "当己方星神精灵超过2只时，恢复自身血量"
    },
    {
     "name": "星·不死星",
     "normalName": "火海",
     "superName": "火海风暴",
     "passiveName": "不死小强",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物防 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，并使目标烧伤：每回合受到 40% 超攻的持续伤害，持续 3 回合；治疗自身：目标最大生命 15%。",
     "passiveDesc": "单次受到的伤害不超过自身最大生命的 85%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.4,
          "turns": 3
         }
        ]
       },
       {
        "type": "heal",
        "target": "self",
        "satkMult": 0,
        "hpPct": 0.15
       }
      ]
     },
     "passiveOp": {
      "name": "不死小强",
      "triggers": {},
      "flags": {
       "damageCap": 0.85
      }
     },
     "originNormalEffect": "不死小强，每次受到的伤害值少于自身血量上限",
     "originSuperEffect": "当己方星神精灵超过2只时，恢复自身血量"
    }
   ],
   "chain": [
    {
     "name": "小不",
     "normalName": "火焰",
     "superName": "火焰旋风",
     "normalEffect": "无",
     "superEffect": "当己方星神精灵超过2只时，恢复自身血量"
    },
    {
     "name": "不死星",
     "normalName": "火域",
     "superName": "火域螺旋",
     "normalEffect": "无",
     "superEffect": "当己方星神精灵超过2只时，恢复自身血量"
    },
    {
     "name": "星·不死星",
     "normalName": "火海",
     "superName": "火海风暴",
     "normalEffect": "不死小强，每次受到的伤害值少于自身血量上限",
     "superEffect": "当己方星神精灵超过2只时，恢复自身血量"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "当己方星神精灵超过2只时，恢复自身血量"
    },
    "evolved": {
     "normalEffect": "不死小强，每次受到的伤害值少于自身血量上限",
     "superEffect": "当己方星神精灵超过2只时，恢复自身血量"
    }
   },
   "art": "assets/pets/busixing_base.png",
   "artEvolved": "assets/pets/busixing_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/62019.html"
   ],
   "shopPrice": 1076,
   "normalName": "火焰",
   "superName": "火焰旋风",
   "passiveName": "不死小强",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害，并使目标烧伤：每回合受到 30% 超攻的持续伤害，持续 2 回合；若己阵星神成员 ≥ 2 只，治疗自身：目标最大生命 10%。",
   "passiveDesc": "单次受到的伤害不超过自身最大生命的 90%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "burn",
        "pctAtk": 0.3,
        "turns": 2
       }
      ]
     },
     {
      "type": "heal",
      "target": "self",
      "satkMult": 0,
      "hpPct": 0.1,
      "cond": {
       "allyTeam": "星神",
       "min": 2
      }
     }
    ]
   },
   "passiveOp": {
    "name": "不死小强",
    "triggers": {},
    "flags": {
     "damageCap": 0.9
    }
   }
  },
  {
   "id": "lanlong",
   "group": "经典",
   "name": "小蓝龙",
   "evolvedName": "星·蓝龙",
   "noEvolution": false,
   "element": "water",
   "originElement": "龙",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "rare",
   "motion": "magic",
   "vfx": "dragon",
   "flavor": "奥奇大陆早期的经典精灵，原系龙。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1052,
    "patk": 74,
    "matk": 323,
    "pdef": 127,
    "mdef": 127,
    "satk": 272,
    "sdef": 127,
    "spd": 197
   },
   "growth": {
    "hp": 67.42,
    "patk": 4.2,
    "matk": 28.27,
    "pdef": 8.23,
    "mdef": 8.13,
    "satk": 20.45,
    "sdef": 8.13,
    "spd": 6.28
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小蓝龙",
     "normalName": "聚龙压",
     "superName": "龙之波涛",
     "passiveName": "星龙",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低魔防、格挡率 15%，持续 2 回合（65% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升伤害 20%，持续 2 回合（60% 概率）。",
     "passiveDesc": "每回合开始时使自身提升魔攻 10%，持续整场（最多叠加 3 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "mdef",
         "blockChance"
        ],
        "pct": -0.15,
        "turns": 2,
        "chance": 0.65
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damage",
        "pct": 0.2,
        "turns": 2,
        "chance": 0.6
       }
      ]
     },
     "passiveOp": {
      "name": "星龙",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "matk",
         "pct": 0.1,
         "turns": 0,
         "maxStacks": 3
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高概率降低对手魔防和格挡率",
     "originSuperEffect": "无"
    },
    {
     "name": "星·蓝龙",
     "normalName": "星龙破邪",
     "superName": "蓝龙沧澜阵",
     "passiveName": "星龙",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使目标降低魔防、格挡率 20%，持续 2 回合（70% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害；使自身提升伤害 30%，持续 2 回合（70% 概率）。",
     "passiveDesc": "每回合开始时使自身提升魔攻 12%，持续整场（最多叠加 4 层）。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": [
         "mdef",
         "blockChance"
        ],
        "pct": -0.2,
        "turns": 2,
        "chance": 0.7
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damage",
        "pct": 0.3,
        "turns": 2,
        "chance": 0.7
       }
      ]
     },
     "passiveOp": {
      "name": "星龙",
      "triggers": {
       "turnStart": [
        {
         "type": "buff",
         "target": "self",
         "stat": "matk",
         "pct": 0.12,
         "turns": 0,
         "maxStacks": 4
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "高概率降低对手魔防和格挡率",
     "originSuperEffect": "高概率增加大幅伤害"
    }
   ],
   "chain": [
    {
     "name": "小蓝龙",
     "normalName": "聚龙压",
     "superName": "龙之波涛",
     "normalEffect": "高概率降低对手魔防和格挡率",
     "superEffect": "无"
    },
    {
     "name": "蓝龙",
     "normalName": "星龙压",
     "superName": "蓝龙生波阵",
     "normalEffect": "高概率降低对手魔防和格挡率",
     "superEffect": "高概率增加大幅伤害"
    },
    {
     "name": "星·蓝龙",
     "normalName": "星龙破邪",
     "superName": "蓝龙沧澜阵",
     "normalEffect": "高概率降低对手魔防和格挡率",
     "superEffect": "高概率增加大幅伤害"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "高概率降低对手魔防和格挡率",
     "superEffect": "无"
    },
    "evolved": {
     "normalEffect": "高概率降低对手魔防和格挡率",
     "superEffect": "高概率增加大幅伤害"
    }
   },
   "art": "assets/pets/lanlong_base.png",
   "artEvolved": "assets/pets/lanlong_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/62027.html"
   ],
   "shopPrice": 1084,
   "normalName": "聚龙压",
   "superName": "龙之波涛",
   "passiveName": "星龙",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低魔防、格挡率 15%，持续 2 回合（65% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升伤害 20%，持续 2 回合（60% 概率）。",
   "passiveDesc": "每回合开始时使自身提升魔攻 10%，持续整场（最多叠加 3 层）。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": [
       "mdef",
       "blockChance"
      ],
      "pct": -0.15,
      "turns": 2,
      "chance": 0.65
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "damage",
      "pct": 0.2,
      "turns": 2,
      "chance": 0.6
     }
    ]
   },
   "passiveOp": {
    "name": "星龙",
    "triggers": {
     "turnStart": [
      {
       "type": "buff",
       "target": "self",
       "stat": "matk",
       "pct": 0.1,
       "turns": 0,
       "maxStacks": 3
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "shiwang",
   "group": "经典",
   "name": "小飞狮",
   "evolvedName": "光明狮王",
   "noEvolution": false,
   "element": "light",
   "originElement": "光",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "light",
   "flavor": "奥奇大陆早期的经典精灵，原系光。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1018,
    "patk": 326,
    "matk": 69,
    "pdef": 128,
    "mdef": 128,
    "satk": 283,
    "sdef": 126,
    "spd": 189
   },
   "growth": {
    "hp": 65.12,
    "patk": 28.48,
    "matk": 3.97,
    "pdef": 8.33,
    "mdef": 8.29,
    "satk": 21.23,
    "sdef": 8.08,
    "spd": 6.01
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小飞狮",
     "normalName": "翼突",
     "superName": "翔空击",
     "passiveName": "天空守护",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升闪避率 10%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升闪避率 30%，持续 2 回合；使自身获得物理免疫（免疫物攻伤害），持续 1 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.3,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "physicalImmune",
        "pct": 1,
        "turns": 1
       }
      ]
     },
     "passiveOp": {
      "name": "天空守护",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "免疫所有精灵的近身攻击一回合"
    },
    {
     "name": "光明狮王",
     "normalName": "飞翼杀",
     "superName": "翔空飞翼",
     "passiveName": "天空守护",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升闪避率 12%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害；使自身提升闪避率 35%，持续 2 回合；使自身获得物理免疫（免疫物攻伤害），持续 1 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.12,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.35,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "physicalImmune",
        "pct": 1,
        "turns": 1
       }
      ]
     },
     "passiveOp": {
      "name": "天空守护",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "无",
     "originSuperEffect": "免疫所有精灵的近身攻击一回合"
    }
   ],
   "chain": [
    {
     "name": "小飞狮",
     "normalName": "翼突",
     "superName": "翔空击",
     "normalEffect": "无",
     "superEffect": "免疫所有精灵的近身攻击一回合"
    },
    {
     "name": "飞狮王",
     "normalName": "振翅破",
     "superName": "翔空振翅",
     "normalEffect": "无",
     "superEffect": "免疫所有精灵的近身攻击一回合"
    },
    {
     "name": "光明狮王",
     "normalName": "飞翼杀",
     "superName": "翔空飞翼",
     "normalEffect": "无",
     "superEffect": "免疫所有精灵的近身攻击一回合"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "免疫所有精灵的近身攻击一回合"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "免疫所有精灵的近身攻击一回合"
    }
   },
   "art": "assets/pets/shiwang_base.png",
   "artEvolved": "assets/pets/shiwang_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/65212.html"
   ],
   "shopPrice": 1092,
   "normalName": "翼突",
   "superName": "翔空击",
   "passiveName": "天空守护",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升闪避率 10%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升闪避率 30%，持续 2 回合；使自身获得物理免疫（免疫物攻伤害），持续 1 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "dodgeChance",
      "pct": 0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "dodgeChance",
      "pct": 0.3,
      "turns": 2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "physicalImmune",
      "pct": 1,
      "turns": 1
     }
    ]
   },
   "passiveOp": {
    "name": "天空守护",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "chinian",
   "group": "经典",
   "name": "小火兽",
   "evolvedName": "赤年兽",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "rare",
   "motion": "magic",
   "vfx": "fire",
   "flavor": "奥奇大陆早期的经典精灵，原系火。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1017,
    "patk": 72,
    "matk": 331,
    "pdef": 125,
    "mdef": 127,
    "satk": 272,
    "sdef": 129,
    "spd": 188
   },
   "growth": {
    "hp": 65.05,
    "patk": 4.03,
    "matk": 29.05,
    "pdef": 8.04,
    "mdef": 8.14,
    "satk": 20.46,
    "sdef": 8.33,
    "spd": 5.99
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小火兽",
     "normalName": "火滚击",
     "superName": "焰火落",
     "passiveName": "年兽",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身气势 +25（50% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升魔攻、伤害 25%，持续 2 回合（70% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "rage",
        "target": "self",
        "amount": 25,
        "chance": 0.5
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "matk",
         "damage"
        ],
        "pct": 0.25,
        "turns": 2,
        "chance": 0.7
       }
      ]
     },
     "passiveOp": {
      "name": "年兽",
      "triggers": {
       "start": [
        {
         "type": "rage",
         "target": "self",
         "amount": 20
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "较高概率增加自身25气势",
     "originSuperEffect": "高概率提升自身魔攻和伤害"
    },
    {
     "name": "赤年兽",
     "normalName": "暴炎滚滚",
     "superName": "怒炎天袭",
     "passiveName": "年兽",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使自身气势 +25（60% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害；使自身提升魔攻、伤害 30%，持续 2 回合（75% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "rage",
        "target": "self",
        "amount": 25,
        "chance": 0.6
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6
       },
       {
        "type": "buff",
        "target": "self",
        "stat": [
         "matk",
         "damage"
        ],
        "pct": 0.3,
        "turns": 2,
        "chance": 0.75
       }
      ]
     },
     "passiveOp": {
      "name": "年兽",
      "triggers": {
       "start": [
        {
         "type": "rage",
         "target": "self",
         "amount": 25
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "较高概率增加自身25气势",
     "originSuperEffect": "高概率提升自身魔攻和伤害"
    }
   ],
   "chain": [
    {
     "name": "小火兽",
     "normalName": "火滚击",
     "superName": "焰火落",
     "normalEffect": "较高概率增加自身25气势",
     "superEffect": "高概率提升自身魔攻和伤害"
    },
    {
     "name": "火炎兽",
     "normalName": "红炎滚滚",
     "superName": "炎火空落",
     "normalEffect": "较高概率增加自身25气势",
     "superEffect": "高概率提升自身魔攻和伤害"
    },
    {
     "name": "赤年兽",
     "normalName": "暴炎滚滚",
     "superName": "怒炎天袭",
     "normalEffect": "较高概率增加自身25气势",
     "superEffect": "高概率提升自身魔攻和伤害"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "较高概率增加自身25气势",
     "superEffect": "高概率提升自身魔攻和伤害"
    },
    "evolved": {
     "normalEffect": "较高概率增加自身25气势",
     "superEffect": "高概率提升自身魔攻和伤害"
    }
   },
   "art": "assets/pets/chinian_base.png",
   "artEvolved": "assets/pets/chinian_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/65211.html"
   ],
   "shopPrice": 1100,
   "normalName": "火滚击",
   "superName": "焰火落",
   "passiveName": "年兽",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使自身气势 +25（50% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升魔攻、伤害 25%，持续 2 回合（70% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "rage",
      "target": "self",
      "amount": 25,
      "chance": 0.5
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3
     },
     {
      "type": "buff",
      "target": "self",
      "stat": [
       "matk",
       "damage"
      ],
      "pct": 0.25,
      "turns": 2,
      "chance": 0.7
     }
    ]
   },
   "passiveOp": {
    "name": "年兽",
    "triggers": {
     "start": [
      {
       "type": "rage",
       "target": "self",
       "amount": 20
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "caishen",
   "group": "经典",
   "name": "财神小宝",
   "evolvedName": "财神小爷",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "support",
   "atkType": "matk",
   "rarity": "rare",
   "motion": "support",
   "vfx": "fire",
   "flavor": "奥奇大陆早期的经典精灵，原系火。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1287,
    "patk": 72,
    "matk": 266,
    "pdef": 150,
    "mdef": 194,
    "satk": 354,
    "sdef": 171,
    "spd": 218
   },
   "growth": {
    "hp": 83.39,
    "patk": 4.51,
    "matk": 22.59,
    "pdef": 9.07,
    "mdef": 11.87,
    "satk": 27.38,
    "sdef": 11.62,
    "spd": 6.62
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "财神小宝",
     "normalName": "点点钱",
     "superName": "大红包",
     "passiveName": "财气",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×50% + 目标最大生命 3%。",
     "superDesc": "治疗生命比例最低的 1 名友方：超攻 ×200% + 目标最大生命 10%；治疗生命比例最低的 1 名友方：目标最大生命 60%（30% 概率）。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 15%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.5,
        "hpPct": 0.03
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 2,
        "hpPct": 0.1
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0,
        "hpPct": 0.6,
        "chance": 0.3
       }
      ]
     },
     "passiveOp": {
      "name": "财气",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.35,
         "hpPct": 0.03
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.15
      }
     },
     "originNormalEffect": "无",
     "originSuperEffect": "治疗己方重伤精灵，一定概率恢复目标满血"
    },
    {
     "name": "财神小爷",
     "normalName": "很多钱",
     "superName": "给你大红包",
     "passiveName": "财气",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×65% + 目标最大生命 4%。",
     "superDesc": "治疗生命比例最低的 1 名友方：超攻 ×240% + 目标最大生命 12%；治疗生命比例最低的 1 名友方：目标最大生命 80%（35% 概率）；为生命比例最低的 1 名友方提供最大生命 12% 的护盾。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×45% + 目标最大生命 4%；受到的治疗效果提高 20%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.65,
        "hpPct": 0.04
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 2.4,
        "hpPct": 0.12
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0,
        "hpPct": 0.8,
        "chance": 0.35
       },
       {
        "type": "shield",
        "target": "lowestHpAllies",
        "hpPct": 0.12
       }
      ]
     },
     "passiveOp": {
      "name": "财气",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.45,
         "hpPct": 0.04
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.2
      }
     },
     "originNormalEffect": "无",
     "originSuperEffect": "治疗己方重伤精灵，一定概率恢复目标满血"
    }
   ],
   "chain": [
    {
     "name": "财神小宝",
     "normalName": "点点钱",
     "superName": "大红包",
     "normalEffect": "无",
     "superEffect": "治疗己方重伤精灵，一定概率恢复目标满血"
    },
    {
     "name": "财神小爷",
     "normalName": "很多钱",
     "superName": "给你大红包",
     "normalEffect": "无",
     "superEffect": "治疗己方重伤精灵，一定概率恢复目标满血"
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "无",
     "superEffect": "治疗己方重伤精灵，一定概率恢复目标满血"
    },
    "evolved": {
     "normalEffect": "无",
     "superEffect": "治疗己方重伤精灵，一定概率恢复目标满血"
    }
   },
   "art": "assets/pets/caishen_base.png",
   "artEvolved": "assets/pets/caishen_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/65207.html"
   ],
   "shopPrice": 1108,
   "normalName": "点点钱",
   "superName": "大红包",
   "passiveName": "财气",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×50% + 目标最大生命 3%。",
   "superDesc": "治疗生命比例最低的 1 名友方：超攻 ×200% + 目标最大生命 10%；治疗生命比例最低的 1 名友方：目标最大生命 60%（30% 概率）。",
   "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 15%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 0.5,
      "hpPct": 0.03
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 2,
      "hpPct": 0.1
     },
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 0,
      "hpPct": 0.6,
      "chance": 0.3
     }
    ]
   },
   "passiveOp": {
    "name": "财气",
    "triggers": {
     "turnStart": [
      {
       "type": "heal",
       "target": "lowestHpAllies",
       "satkMult": 0.35,
       "hpPct": 0.03
      }
     ]
    },
    "flags": {
     "healTakenMult": 1.15
    }
   }
  },
  {
   "id": "xiaoba",
   "group": "经典",
   "name": "八卟",
   "evolvedName": "小八",
   "noEvolution": false,
   "element": "grass",
   "originElement": "土",
   "role": "support",
   "atkType": "matk",
   "rarity": "rare",
   "motion": "support",
   "vfx": "earth",
   "flavor": "奥奇大陆早期的经典精灵，原系土。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1245,
    "patk": 73,
    "matk": 268,
    "pdef": 156,
    "mdef": 188,
    "satk": 362,
    "sdef": 165,
    "spd": 215
   },
   "growth": {
    "hp": 80.77,
    "patk": 4.62,
    "matk": 22.77,
    "pdef": 9.36,
    "mdef": 11.4,
    "satk": 27.99,
    "sdef": 11.17,
    "spd": 6.55
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "八卟",
     "normalName": "纠缠",
     "superName": "手摇鼓",
     "passiveName": "鼓声",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低物攻 12%，持续 2 回合。",
     "superDesc": "使全体友方提升物攻 15%，持续 2 回合；治疗全体友方：超攻 ×40% + 目标最大生命 3%。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "patk",
        "pct": -0.12,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "buff",
        "target": "allAllies",
        "stat": "patk",
        "pct": 0.15,
        "turns": 2
       },
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 0.4,
        "hpPct": 0.03
       }
      ]
     },
     "passiveOp": {
      "name": "鼓声",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "allAllies",
         "stat": "patk",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "小八",
     "normalName": "带你玩",
     "superName": "奋军鼓",
     "passiveName": "鼓声",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；使目标降低物攻 15%，持续 2 回合。",
     "superDesc": "使全体友方提升物攻、伤害 18%，持续 2 回合；治疗全体友方：超攻 ×55% + 目标最大生命 4%。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "patk",
        "pct": -0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "buff",
        "target": "allAllies",
        "stat": [
         "patk",
         "damage"
        ],
        "pct": 0.18,
        "turns": 2
       },
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 0.55,
        "hpPct": 0.04
       }
      ]
     },
     "passiveOp": {
      "name": "鼓声",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "allAllies",
         "stat": "patk",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "八卟",
     "normalName": "纠缠",
     "superName": "手摇鼓",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "八儿",
     "normalName": "求带玩",
     "superName": "英勇鼓",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "小八",
     "normalName": "带你玩",
     "superName": "奋军鼓",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/xiaoba_base.png",
   "artEvolved": "assets/pets/xiaoba_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/22825.html"
   ],
   "shopPrice": 1116,
   "normalName": "纠缠",
   "superName": "手摇鼓",
   "passiveName": "鼓声",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；使目标降低物攻 12%，持续 2 回合。",
   "superDesc": "使全体友方提升物攻 15%，持续 2 回合；治疗全体友方：超攻 ×40% + 目标最大生命 3%。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "patk",
      "pct": -0.12,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "buff",
      "target": "allAllies",
      "stat": "patk",
      "pct": 0.15,
      "turns": 2
     },
     {
      "type": "heal",
      "target": "allAllies",
      "satkMult": 0.4,
      "hpPct": 0.03
     }
    ]
   },
   "passiveOp": {
    "name": "鼓声",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "allAllies",
       "stat": "patk",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "dangdang",
   "group": "经典",
   "name": "当宝",
   "evolvedName": "当当",
   "noEvolution": false,
   "element": "water",
   "originElement": "水",
   "role": "tank",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "water",
   "flavor": "奥奇大陆早期的经典精灵，原系水。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1843,
    "patk": 253,
    "matk": 90,
    "pdef": 250,
    "mdef": 224,
    "satk": 302,
    "sdef": 224,
    "spd": 173
   },
   "growth": {
    "hp": 125.46,
    "patk": 17.6,
    "matk": 5.1,
    "pdef": 16.31,
    "mdef": 15.02,
    "satk": 21.65,
    "sdef": 15.64,
    "spd": 4.97
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "当宝",
     "normalName": "头击",
     "superName": "铁钟罩",
     "passiveName": "铁布衫",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
     "superDesc": "为全体友方提供最大生命 10% 的护盾；为自身提供最大生命 20% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.1
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.2
       }
      ]
     },
     "passiveOp": {
      "name": "铁布衫",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "当当",
     "normalName": "铁头功",
     "superName": "金钟罩",
     "passiveName": "铁布衫",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物防 20%，持续 2 回合。",
     "superDesc": "为全体友方提供最大生命 14% 的护盾；为自身提供最大生命 25% 的护盾；使自身提升减伤 15%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.14
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.25
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "damageReduce",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "铁布衫",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "当宝",
     "normalName": "头击",
     "superName": "铁钟罩",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "小当",
     "normalName": "铁头",
     "superName": "银钟罩",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "当当",
     "normalName": "铁头功",
     "superName": "金钟罩",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/dangdang_base.png",
   "artEvolved": "assets/pets/dangdang_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/22820.html"
   ],
   "shopPrice": 1124,
   "normalName": "头击",
   "superName": "铁钟罩",
   "passiveName": "铁布衫",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
   "superDesc": "为全体友方提供最大生命 10% 的护盾；为自身提供最大生命 20% 的护盾。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "shield",
      "target": "allAllies",
      "hpPct": 0.1
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.2
     }
    ]
   },
   "passiveOp": {
    "name": "铁布衫",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damageReduce",
       "pct": 0.12,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "xiaoshi",
   "group": "经典",
   "name": "实宝宝",
   "evolvedName": "飞天小实",
   "noEvolution": false,
   "element": "light",
   "originElement": "普通",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "rare",
   "motion": "melee",
   "vfx": "normal",
   "flavor": "奥奇大陆早期的经典精灵，原系普通。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1024,
    "patk": 322,
    "matk": 72,
    "pdef": 119,
    "mdef": 127,
    "satk": 272,
    "sdef": 121,
    "spd": 185
   },
   "growth": {
    "hp": 65.51,
    "patk": 28.15,
    "matk": 4.1,
    "pdef": 7.73,
    "mdef": 8.15,
    "satk": 20.5,
    "sdef": 7.87,
    "spd": 5.92
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "实宝宝",
     "normalName": "围观",
     "superName": "奶嘴星弹",
     "passiveName": "实诚",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升闪避率 10%，持续 2 回合。",
     "superDesc": "对随机 2 名敌人造成 130% 超攻伤害，并使目标眩晕 1 回合（20% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 1.3,
        "count": 2,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.2
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "实诚",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "飞天小实",
     "normalName": "我顶",
     "superName": "天外飞星",
     "passiveName": "实诚",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升闪避率 12%，持续 2 回合。",
     "superDesc": "对随机 3 名敌人造成 115% 超攻伤害，并使目标眩晕 1 回合（25% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.12,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 1.15,
        "count": 3,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.25
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "实诚",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "实宝宝",
     "normalName": "围观",
     "superName": "奶嘴星弹",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "小实",
     "normalName": "我踩",
     "superName": "宝宝星弹",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "飞天小实",
     "normalName": "我顶",
     "superName": "天外飞星",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/xiaoshi_base.png",
   "artEvolved": "assets/pets/xiaoshi_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/22817.html"
   ],
   "shopPrice": 1132,
   "normalName": "围观",
   "superName": "奶嘴星弹",
   "passiveName": "实诚",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升闪避率 10%，持续 2 回合。",
   "superDesc": "对随机 2 名敌人造成 130% 超攻伤害，并使目标眩晕 1 回合（20% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "dodgeChance",
      "pct": 0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "randomEnemy",
      "mult": 1.3,
      "count": 2,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.2
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "实诚",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "baoshiniao",
   "group": "经典",
   "name": "仔仔鸟",
   "evolvedName": "宝石鸟",
   "noEvolution": false,
   "element": "light",
   "originElement": "普通",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "normal",
   "flavor": "奥奇大陆早期的经典精灵，原系普通。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 1006,
    "patk": 318,
    "matk": 69,
    "pdef": 126,
    "mdef": 124,
    "satk": 275,
    "sdef": 124,
    "spd": 188
   },
   "growth": {
    "hp": 64.48,
    "patk": 27.76,
    "matk": 3.99,
    "pdef": 8.16,
    "mdef": 7.98,
    "satk": 20.57,
    "sdef": 7.94,
    "spd": 5.97
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "仔仔鸟",
     "normalName": "甩背包",
     "superName": "铜钱一枚",
     "passiveName": "宝石护体",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，无视 30% 防御。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +15%，目标生命低于 50% 时伤害 ×1.25。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "ignoreDef": 0.3
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "execute": {
         "threshold": 0.5,
         "mult": 1.25
        },
        "critBonus": 0.15
       }
      ]
     },
     "passiveOp": {
      "name": "宝石护体",
      "triggers": {
       "start": [
        {
         "type": "shield",
         "target": "self",
         "hpPct": 0.1
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "宝石鸟",
     "normalName": "背包要你命",
     "superName": "宝石一击",
     "passiveName": "宝石护体",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，无视 40% 防御。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害，暴击率 +20%，目标生命低于 50% 时伤害 ×1.35。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "ignoreDef": 0.4
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7,
        "execute": {
         "threshold": 0.5,
         "mult": 1.35
        },
        "critBonus": 0.2
       }
      ]
     },
     "passiveOp": {
      "name": "宝石护体",
      "triggers": {
       "start": [
        {
         "type": "shield",
         "target": "self",
         "hpPct": 0.15
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "仔仔鸟",
     "normalName": "甩背包",
     "superName": "铜钱一枚",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "宝宝鸟",
     "normalName": "炫影背包",
     "superName": "百元大钞",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "宝石鸟",
     "normalName": "背包要你命",
     "superName": "宝石一击",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/baoshiniao_base.png",
   "artEvolved": "assets/pets/baoshiniao_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/22819.html"
   ],
   "shopPrice": 880,
   "normalName": "甩背包",
   "superName": "铜钱一枚",
   "passiveName": "宝石护体",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，无视 30% 防御。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，暴击率 +15%，目标生命低于 50% 时伤害 ×1.25。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "ignoreDef": 0.3
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "execute": {
       "threshold": 0.5,
       "mult": 1.25
      },
      "critBonus": 0.15
     }
    ]
   },
   "passiveOp": {
    "name": "宝石护体",
    "triggers": {
     "start": [
      {
       "type": "shield",
       "target": "self",
       "hpPct": 0.1
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "huolima",
   "group": "经典",
   "name": "小马驹",
   "evolvedName": "火力马",
   "noEvolution": false,
   "element": "fire",
   "originElement": "火",
   "role": "attacker",
   "atkType": "matk",
   "rarity": "common",
   "motion": "magic",
   "vfx": "fire",
   "flavor": "奥奇大陆早期的经典精灵，原系火。",
   "look": {
    "primary": "#e8623c",
    "secondary": "#ffb45e",
    "accent": "#ffe4a0",
    "dark": "#5a2028",
    "belly": "#ffe2b0"
   },
   "base": {
    "hp": 1025,
    "patk": 70,
    "matk": 319,
    "pdef": 126,
    "mdef": 122,
    "satk": 265,
    "sdef": 122,
    "spd": 189
   },
   "growth": {
    "hp": 65.52,
    "patk": 3.95,
    "matk": 27.87,
    "pdef": 8.09,
    "mdef": 7.91,
    "satk": 19.89,
    "sdef": 7.81,
    "spd": 6.06
   },
   "learningPlan": {
    "hp": 0,
    "patk": 0,
    "matk": 255,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小马驹",
     "normalName": "火力",
     "superName": "火力爆发",
     "passiveName": "火力",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害，并使目标烧伤：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，并使目标烧伤：每回合受到 35% 超攻的持续伤害，持续 3 回合；使自身提升物攻 20%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.25,
          "turns": 2
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.35,
          "turns": 3
         }
        ]
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "火力",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "火力马",
     "normalName": "我顶",
     "superName": "飞焰",
     "passiveName": "火力",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害，并使目标烧伤：每回合受到 30% 超攻的持续伤害，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 260% 超攻伤害，并使目标烧伤：每回合受到 45% 超攻的持续伤害，持续 3 回合；使自身提升物攻 25%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.3,
          "turns": 2
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.6,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "burn",
          "pctAtk": 0.45,
          "turns": 3
         }
        ]
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "patk",
        "pct": 0.25,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "火力",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "小马驹",
     "normalName": "火力",
     "superName": "火力爆发",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "火力小马",
     "normalName": "我踩",
     "superName": "急火",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "火力马",
     "normalName": "我顶",
     "superName": "飞焰",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/huolima_base.png",
   "artEvolved": "assets/pets/huolima_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/22818.html"
   ],
   "shopPrice": 888,
   "normalName": "火力",
   "superName": "火力爆发",
   "passiveName": "火力",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害，并使目标烧伤：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害，并使目标烧伤：每回合受到 35% 超攻的持续伤害，持续 3 回合；使自身提升物攻 20%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "burn",
        "pctAtk": 0.25,
        "turns": 2
       }
      ]
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.3,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "burn",
        "pctAtk": 0.35,
        "turns": 3
       }
      ]
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "patk",
      "pct": 0.2,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "火力",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "jibingniao",
   "group": "经典",
   "name": "小冰鸟",
   "evolvedName": "极冰鸟",
   "noEvolution": false,
   "element": "water",
   "originElement": "冰",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "ice",
   "flavor": "奥奇大陆早期的经典精灵，原系冰。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1018,
    "patk": 313,
    "matk": 68,
    "pdef": 120,
    "mdef": 125,
    "satk": 275,
    "sdef": 123,
    "spd": 185
   },
   "growth": {
    "hp": 65.13,
    "patk": 27.27,
    "matk": 3.92,
    "pdef": 7.77,
    "mdef": 8.11,
    "satk": 20.59,
    "sdef": 7.91,
    "spd": 5.94
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小冰鸟",
     "normalName": "扑打",
     "superName": "霜冻",
     "passiveName": "寒霜",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并使目标眩晕 1 回合（25% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标眩晕 1 回合（50% 概率），使目标降低速度 20%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.25
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.5
         },
         {
          "type": "debuff",
          "target": "hitTarget",
          "stat": "spd",
          "pct": -0.2,
          "turns": 2
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "寒霜",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "极冰鸟",
     "normalName": "啄击",
     "superName": "天冻地结",
     "passiveName": "寒霜",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，并使目标眩晕 1 回合（30% 概率）。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，并使目标眩晕 1 回合（60% 概率），使目标降低速度 25%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.3
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.6
         },
         {
          "type": "debuff",
          "target": "hitTarget",
          "stat": "spd",
          "pct": -0.25,
          "turns": 2
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "寒霜",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "小冰鸟",
     "normalName": "扑打",
     "superName": "霜冻",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "寒冰鸟",
     "normalName": "扑腾",
     "superName": "碎冰缠绕",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "极冰鸟",
     "normalName": "啄击",
     "superName": "天冻地结",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/jibingniao_base.png",
   "artEvolved": "assets/pets/jibingniao_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/22831.html"
   ],
   "shopPrice": 896,
   "normalName": "扑打",
   "superName": "霜冻",
   "passiveName": "寒霜",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并使目标眩晕 1 回合（25% 概率）。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标眩晕 1 回合（50% 概率），使目标降低速度 20%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.25
       }
      ]
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.5
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "spd",
        "pct": -0.2,
        "turns": 2
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "寒霜",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "hitChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "tandan",
   "group": "经典",
   "name": "弹仔",
   "evolvedName": "弹弹",
   "noEvolution": false,
   "element": "grass",
   "originElement": "土",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "earth",
   "flavor": "奥奇大陆早期的经典精灵，原系土。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 960,
    "patk": 319,
    "matk": 69,
    "pdef": 126,
    "mdef": 124,
    "satk": 268,
    "sdef": 122,
    "spd": 191
   },
   "growth": {
    "hp": 61.46,
    "patk": 27.91,
    "matk": 3.93,
    "pdef": 8.09,
    "mdef": 8.05,
    "satk": 20.12,
    "sdef": 7.85,
    "spd": 6.06
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "弹仔",
     "normalName": "拳头",
     "superName": "小八卦掌",
     "passiveName": "格挡",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害；使自身提升反伤 120%，持续 1 回合；为自身提供最大生命 15% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.8
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "thorns",
        "pct": 1.2,
        "turns": 1
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.15
       }
      ]
     },
     "passiveOp": {
      "name": "格挡",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "blockChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "弹弹",
     "normalName": "太极拳",
     "superName": "先天八卦",
     "passiveName": "格挡",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物防 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 210% 超攻伤害；使自身提升反伤 150%，持续 1 回合；为自身提供最大生命 20% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "thorns",
        "pct": 1.5,
        "turns": 1
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.2
       }
      ]
     },
     "passiveOp": {
      "name": "格挡",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "blockChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "弹仔",
     "normalName": "拳头",
     "superName": "小八卦掌",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "小弹",
     "normalName": "长拳",
     "superName": "八卦掌",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "弹弹",
     "normalName": "太极拳",
     "superName": "先天八卦",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/tandan_base.png",
   "artEvolved": "assets/pets/tandan_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/22822.html"
   ],
   "shopPrice": 904,
   "normalName": "拳头",
   "superName": "小八卦掌",
   "passiveName": "格挡",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 180% 超攻伤害；使自身提升反伤 120%，持续 1 回合；为自身提供最大生命 15% 的护盾。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1.8
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "thorns",
      "pct": 1.2,
      "turns": 1
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.15
     }
    ]
   },
   "passiveOp": {
    "name": "格挡",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "blockChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "cizhuixie",
   "group": "经典",
   "name": "小沙蝎",
   "evolvedName": "刺锥蝎",
   "noEvolution": false,
   "element": "grass",
   "originElement": "土",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "earth",
   "flavor": "奥奇大陆早期的经典精灵，原系土。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1009,
    "patk": 315,
    "matk": 71,
    "pdef": 122,
    "mdef": 118,
    "satk": 262,
    "sdef": 124,
    "spd": 185
   },
   "growth": {
    "hp": 64.57,
    "patk": 27.65,
    "matk": 4.06,
    "pdef": 7.92,
    "mdef": 7.69,
    "satk": 19.69,
    "sdef": 8.04,
    "spd": 5.93
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小沙蝎",
     "normalName": "吓阻",
     "superName": "尾刺",
     "passiveName": "毒刺",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并使目标中毒：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标中毒：每回合受到 40% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.25,
          "turns": 2
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.4,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "毒刺",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "刺锥蝎",
     "normalName": "混乱钳击",
     "superName": "裂地强刺",
     "passiveName": "毒刺",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害，并使目标中毒：每回合受到 30% 超攻的持续伤害，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害，并使目标中毒：每回合受到 50% 超攻的持续伤害，持续 3 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.3,
          "turns": 2
         }
        ]
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.5,
          "turns": 3
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "毒刺",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "小沙蝎",
     "normalName": "吓阻",
     "superName": "尾刺",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "尖尾蝎",
     "normalName": "钳击",
     "superName": "剧毒尖刺",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "刺锥蝎",
     "normalName": "混乱钳击",
     "superName": "裂地强刺",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/cizhuixie_base.png",
   "artEvolved": "assets/pets/cizhuixie_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/22826.html"
   ],
   "shopPrice": 912,
   "normalName": "吓阻",
   "superName": "尾刺",
   "passiveName": "毒刺",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害，并使目标中毒：每回合受到 25% 超攻的持续伤害，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害，并使目标中毒：每回合受到 40% 超攻的持续伤害，持续 3 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "poison",
        "pctAtk": 0.25,
        "turns": 2
       }
      ]
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "poison",
        "pctAtk": 0.4,
        "turns": 3
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "毒刺",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "hitChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "guluniu",
   "group": "经典",
   "name": "咕咕牛",
   "evolvedName": "咕噜牦牛",
   "noEvolution": false,
   "element": "water",
   "originElement": "冰",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "ice",
   "flavor": "奥奇大陆早期的经典精灵，原系冰。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 970,
    "patk": 317,
    "matk": 69,
    "pdef": 122,
    "mdef": 120,
    "satk": 270,
    "sdef": 120,
    "spd": 185
   },
   "growth": {
    "hp": 62.07,
    "patk": 27.73,
    "matk": 3.9,
    "pdef": 7.95,
    "mdef": 7.77,
    "satk": 20.23,
    "sdef": 7.69,
    "spd": 5.91
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "咕咕牛",
     "normalName": "翻滚",
     "superName": "呵气成霜",
     "passiveName": "蛮力",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使目标降低物防 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使目标眩晕 1 回合（40% 概率）；使目标降低速度 20%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "pdef",
        "pct": -0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.4
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "spd",
        "pct": -0.2,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "蛮力",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "咕噜牦牛",
     "normalName": "坠骨锤",
     "superName": "寒光急冻",
     "passiveName": "蛮力",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使目标降低物防 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害；使目标眩晕 1 回合（50% 概率）；使目标降低速度 25%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "pdef",
        "pct": -0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5
       },
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.5
       },
       {
        "type": "debuff",
        "target": "hitTarget",
        "stat": "spd",
        "pct": -0.25,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "蛮力",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "咕咕牛",
     "normalName": "翻滚",
     "superName": "呵气成霜",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "咕噜牛",
     "normalName": "骨缒舞",
     "superName": "寒气逼人",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "咕噜牦牛",
     "normalName": "坠骨锤",
     "superName": "寒光急冻",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/guluniu_base.png",
   "artEvolved": "assets/pets/guluniu_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/22830.html"
   ],
   "shopPrice": 920,
   "normalName": "翻滚",
   "superName": "呵气成霜",
   "passiveName": "蛮力",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使目标降低物防 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使目标眩晕 1 回合（40% 概率）；使目标降低速度 20%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "pdef",
      "pct": -0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2
     },
     {
      "type": "stun",
      "target": "hitTarget",
      "turns": 1,
      "chance": 0.4
     },
     {
      "type": "debuff",
      "target": "hitTarget",
      "stat": "spd",
      "pct": -0.2,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "蛮力",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "mianduoli",
   "group": "经典",
   "name": "莉莉",
   "evolvedName": "绵多莉",
   "noEvolution": false,
   "element": "grass",
   "originElement": "土",
   "role": "support",
   "atkType": "matk",
   "rarity": "common",
   "motion": "support",
   "vfx": "earth",
   "flavor": "奥奇大陆早期的经典精灵，原系土。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1195,
    "patk": 72,
    "matk": 263,
    "pdef": 151,
    "mdef": 187,
    "satk": 349,
    "sdef": 169,
    "spd": 205
   },
   "growth": {
    "hp": 77.52,
    "patk": 4.52,
    "matk": 22.39,
    "pdef": 9.16,
    "mdef": 11.37,
    "satk": 27.07,
    "sdef": 11.43,
    "spd": 6.23
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "莉莉",
     "normalName": "羊毛球",
     "superName": "小夜曲",
     "passiveName": "白衣天使",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×55% + 目标最大生命 3%。",
     "superDesc": "治疗全体友方：超攻 ×90% + 目标最大生命 6%；使全体友方提升物防 12%，持续 2 回合。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 20%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.55,
        "hpPct": 0.03
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 0.9,
        "hpPct": 0.06
       },
       {
        "type": "buff",
        "target": "allAllies",
        "stat": "pdef",
        "pct": 0.12,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "白衣天使",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.35,
         "hpPct": 0.03
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.2
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "绵多莉",
     "normalName": "弹力毛球",
     "superName": "绵羊音",
     "passiveName": "白衣天使",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×70% + 目标最大生命 4%。",
     "superDesc": "治疗全体友方：超攻 ×110% + 目标最大生命 8%；使全体友方提升物防 15%，持续 2 回合；为生命比例最低的 1 名友方提供最大生命 10% 的护盾。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×45% + 目标最大生命 4%；受到的治疗效果提高 25%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.7,
        "hpPct": 0.04
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 1.1,
        "hpPct": 0.08
       },
       {
        "type": "buff",
        "target": "allAllies",
        "stat": "pdef",
        "pct": 0.15,
        "turns": 2
       },
       {
        "type": "shield",
        "target": "lowestHpAllies",
        "hpPct": 0.1
       }
      ]
     },
     "passiveOp": {
      "name": "白衣天使",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.45,
         "hpPct": 0.04
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.25
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "莉莉",
     "normalName": "羊毛球",
     "superName": "小夜曲",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "多莉",
     "normalName": "可爱毛球",
     "superName": "乐之声",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "绵多莉",
     "normalName": "弹力毛球",
     "superName": "绵羊音",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/mianduoli_base.png",
   "artEvolved": "assets/pets/mianduoli_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23906.html"
   ],
   "shopPrice": 928,
   "normalName": "羊毛球",
   "superName": "小夜曲",
   "passiveName": "白衣天使",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×55% + 目标最大生命 3%。",
   "superDesc": "治疗全体友方：超攻 ×90% + 目标最大生命 6%；使全体友方提升物防 12%，持续 2 回合。",
   "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 20%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 0.55,
      "hpPct": 0.03
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "heal",
      "target": "allAllies",
      "satkMult": 0.9,
      "hpPct": 0.06
     },
     {
      "type": "buff",
      "target": "allAllies",
      "stat": "pdef",
      "pct": 0.12,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "白衣天使",
    "triggers": {
     "turnStart": [
      {
       "type": "heal",
       "target": "lowestHpAllies",
       "satkMult": 0.35,
       "hpPct": 0.03
      }
     ]
    },
    "flags": {
     "healTakenMult": 1.2
    }
   }
  },
  {
   "id": "fenyangyang",
   "group": "经典",
   "name": "粉嘟嘟",
   "evolvedName": "粉洋洋",
   "noEvolution": false,
   "element": "grass",
   "originElement": "草",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "grass",
   "flavor": "奥奇大陆早期的经典精灵，原系草。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 965,
    "patk": 316,
    "matk": 66,
    "pdef": 121,
    "mdef": 119,
    "satk": 268,
    "sdef": 117,
    "spd": 184
   },
   "growth": {
    "hp": 61.73,
    "patk": 27.62,
    "matk": 3.83,
    "pdef": 7.83,
    "mdef": 7.74,
    "satk": 20.12,
    "sdef": 7.6,
    "spd": 5.86
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "粉嘟嘟",
     "normalName": "撞击",
     "superName": "粉红球",
     "passiveName": "晴天",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升速度 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使自身提升闪避率 20%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "spd",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "晴天",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "粉洋洋",
     "normalName": "全力撞击",
     "superName": "粉红飞球",
     "passiveName": "晴天",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升速度 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 250% 超攻伤害；使自身提升闪避率 25%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "spd",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.5
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.25,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "晴天",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "粉嘟嘟",
     "normalName": "撞击",
     "superName": "粉红球",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "粉绵绵",
     "normalName": "用力撞击",
     "superName": "粉红皮球",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "粉洋洋",
     "normalName": "全力撞击",
     "superName": "粉红飞球",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/fenyangyang_base.png",
   "artEvolved": "assets/pets/fenyangyang_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23917.html"
   ],
   "shopPrice": 936,
   "normalName": "撞击",
   "superName": "粉红球",
   "passiveName": "晴天",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升速度 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 220% 超攻伤害；使自身提升闪避率 20%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "spd",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "dodgeChance",
      "pct": 0.2,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "晴天",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "kayagongzhu",
   "group": "经典",
   "name": "丽雅",
   "evolvedName": "卡雅公主",
   "noEvolution": false,
   "element": "grass",
   "originElement": "风",
   "role": "support",
   "atkType": "matk",
   "rarity": "common",
   "motion": "support",
   "vfx": "wind",
   "flavor": "奥奇大陆早期的经典精灵，原系风。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1204,
    "patk": 71,
    "matk": 264,
    "pdef": 149,
    "mdef": 186,
    "satk": 348,
    "sdef": 164,
    "spd": 200
   },
   "growth": {
    "hp": 78,
    "patk": 4.48,
    "matk": 22.28,
    "pdef": 9.07,
    "mdef": 11.33,
    "satk": 27.03,
    "sdef": 11.13,
    "spd": 6.1
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "丽雅",
     "normalName": "风吟",
     "superName": "虔诚祝福",
     "passiveName": "圣音",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×55% + 目标最大生命 3%。",
     "superDesc": "治疗全体友方：超攻 ×95% + 目标最大生命 6%；净化全体友方的持续伤害、控制与减益。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 20%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.55,
        "hpPct": 0.03
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 0.95,
        "hpPct": 0.06
       },
       {
        "type": "cleanse",
        "target": "allAllies"
       }
      ]
     },
     "passiveOp": {
      "name": "圣音",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.35,
         "hpPct": 0.03
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.2
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "卡雅公主",
     "normalName": "月蚀",
     "superName": "天籁洗心",
     "passiveName": "圣音",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×70% + 目标最大生命 4%。",
     "superDesc": "治疗全体友方：超攻 ×115% + 目标最大生命 8%；净化全体友方的持续伤害、控制与减益；使全体友方提升减伤 10%，持续 2 回合。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×45% + 目标最大生命 4%；受到的治疗效果提高 25%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.7,
        "hpPct": 0.04
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 1.15,
        "hpPct": 0.08
       },
       {
        "type": "cleanse",
        "target": "allAllies"
       },
       {
        "type": "buff",
        "target": "allAllies",
        "stat": "damageReduce",
        "pct": 0.1,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "圣音",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.45,
         "hpPct": 0.04
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.25
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "丽雅",
     "normalName": "风吟",
     "superName": "虔诚祝福",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "卡丽雅",
     "normalName": "星落",
     "superName": "圣羽安神",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "卡雅公主",
     "normalName": "月蚀",
     "superName": "天籁洗心",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/kayagongzhu_base.png",
   "artEvolved": "assets/pets/kayagongzhu_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23942.html"
   ],
   "shopPrice": 944,
   "normalName": "风吟",
   "superName": "虔诚祝福",
   "passiveName": "圣音",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×55% + 目标最大生命 3%。",
   "superDesc": "治疗全体友方：超攻 ×95% + 目标最大生命 6%；净化全体友方的持续伤害、控制与减益。",
   "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 20%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 0.55,
      "hpPct": 0.03
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "heal",
      "target": "allAllies",
      "satkMult": 0.95,
      "hpPct": 0.06
     },
     {
      "type": "cleanse",
      "target": "allAllies"
     }
    ]
   },
   "passiveOp": {
    "name": "圣音",
    "triggers": {
     "turnStart": [
      {
       "type": "heal",
       "target": "lowestHpAllies",
       "satkMult": 0.35,
       "hpPct": 0.03
      }
     ]
    },
    "flags": {
     "healTakenMult": 1.2
    }
   }
  },
  {
   "id": "jiachong",
   "group": "经典",
   "name": "虫跳跳",
   "evolvedName": "甲虫力士",
   "noEvolution": false,
   "element": "grass",
   "originElement": "草",
   "role": "tank",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "grass",
   "flavor": "奥奇大陆早期的经典精灵，原系草。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 1790,
    "patk": 246,
    "matk": 88,
    "pdef": 246,
    "mdef": 233,
    "satk": 281,
    "sdef": 216,
    "spd": 165
   },
   "growth": {
    "hp": 121.73,
    "patk": 17.27,
    "matk": 5.06,
    "pdef": 15.92,
    "mdef": 15.46,
    "satk": 20.2,
    "sdef": 15.09,
    "spd": 4.76
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 255,
    "mdef": 0,
    "satk": 0,
    "sdef": 0
   },
   "forms": [
    {
     "name": "虫跳跳",
     "normalName": "跳冲",
     "superName": "十度力量",
     "passiveName": "坚甲",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害；使自身提升物防 30%，持续 2 回合；为自身提供最大生命 15% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.3,
        "turns": 2
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.15
       }
      ]
     },
     "passiveOp": {
      "name": "坚甲",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "甲虫力士",
     "normalName": "玄铁哑铃",
     "superName": "千钧力王",
     "passiveName": "坚甲",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升物防 20%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 230% 超攻伤害；使自身提升物防 35%，持续 2 回合；为自身提供最大生命 20% 的护盾。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.3
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "pdef",
        "pct": 0.35,
        "turns": 2
       },
       {
        "type": "shield",
        "target": "self",
        "hpPct": 0.2
       }
      ]
     },
     "passiveOp": {
      "name": "坚甲",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "damageReduce",
         "pct": 0.15,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "虫跳跳",
     "normalName": "跳冲",
     "superName": "十度力量",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "坚甲虫",
     "normalName": "猛爪击",
     "superName": "百吨之力",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "甲虫力士",
     "normalName": "玄铁哑铃",
     "superName": "千钧力王",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/jiachong_base.png",
   "artEvolved": "assets/pets/jiachong_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23944.html"
   ],
   "shopPrice": 952,
   "normalName": "跳冲",
   "superName": "十度力量",
   "passiveName": "坚甲",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升物防 15%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 200% 超攻伤害；使自身提升物防 30%，持续 2 回合；为自身提供最大生命 15% 的护盾。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "pdef",
      "pct": 0.3,
      "turns": 2
     },
     {
      "type": "shield",
      "target": "self",
      "hpPct": 0.15
     }
    ]
   },
   "passiveOp": {
    "name": "坚甲",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "damageReduce",
       "pct": 0.12,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "liren",
   "group": "经典",
   "name": "幼齿螳螂",
   "evolvedName": "利刃螳螂",
   "noEvolution": false,
   "element": "grass",
   "originElement": "草",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "grass",
   "flavor": "奥奇大陆早期的经典精灵，原系草。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 983,
    "patk": 306,
    "matk": 68,
    "pdef": 120,
    "mdef": 116,
    "satk": 259,
    "sdef": 120,
    "spd": 188
   },
   "growth": {
    "hp": 62.89,
    "patk": 26.82,
    "matk": 3.87,
    "pdef": 7.74,
    "mdef": 7.55,
    "satk": 19.43,
    "sdef": 7.72,
    "spd": 5.96
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "幼齿螳螂",
     "normalName": "跳冲",
     "superName": "幼齿尖刃",
     "passiveName": "利刃",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升暴击率 10%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，并使目标中毒：每回合受到 30% 超攻的持续伤害，持续 2 回合；对目标造成 25% 超攻伤害，对中毒目标伤害 ×1.4。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.3,
          "turns": 2
         }
        ]
       },
       {
        "type": "damage",
        "target": "hitTarget",
        "mult": 0.25,
        "bonusVs": {
         "status": "poison",
         "mult": 1.4
        }
       }
      ]
     },
     "passiveOp": {
      "name": "利刃",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "利刃螳螂",
     "normalName": "狂暴拳",
     "superName": "剧毒利刃",
     "passiveName": "利刃",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升暴击率 12%，持续 2 回合。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害，并使目标中毒：每回合受到 40% 超攻的持续伤害，持续 3 回合；对目标造成 35% 超攻伤害，对中毒目标伤害 ×1.4。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.12,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.4,
          "turns": 3
         }
        ]
       },
       {
        "type": "damage",
        "target": "hitTarget",
        "mult": 0.35,
        "bonusVs": {
         "status": "poison",
         "mult": 1.4
        }
       }
      ]
     },
     "passiveOp": {
      "name": "利刃",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "幼齿螳螂",
     "normalName": "跳冲",
     "superName": "幼齿尖刃",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "暴烈螳螂",
     "normalName": "爆裂掌",
     "superName": "十字毒刃",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "利刃螳螂",
     "normalName": "狂暴拳",
     "superName": "剧毒利刃",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/liren_base.png",
   "artEvolved": "assets/pets/liren_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/23945.html"
   ],
   "shopPrice": 960,
   "normalName": "跳冲",
   "superName": "幼齿尖刃",
   "passiveName": "利刃",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升暴击率 10%，持续 2 回合。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害，并使目标中毒：每回合受到 30% 超攻的持续伤害，持续 2 回合；对目标造成 25% 超攻伤害，对中毒目标伤害 ×1.4。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "critChance",
      "pct": 0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "poison",
        "pctAtk": 0.3,
        "turns": 2
       }
      ]
     },
     {
      "type": "damage",
      "target": "hitTarget",
      "mult": 0.25,
      "bonusVs": {
       "status": "poison",
       "mult": 1.4
      }
     }
    ]
   },
   "passiveOp": {
    "name": "利刃",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "xinglanlan",
   "group": "经典",
   "name": "小陨石",
   "evolvedName": "星蓝蓝",
   "noEvolution": false,
   "element": "grass",
   "originElement": "土",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "earth",
   "flavor": "奥奇大陆早期的经典精灵，原系土。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 972,
    "patk": 314,
    "matk": 65,
    "pdef": 119,
    "mdef": 119,
    "satk": 260,
    "sdef": 115,
    "spd": 179
   },
   "growth": {
    "hp": 62.16,
    "patk": 27.38,
    "matk": 3.77,
    "pdef": 7.68,
    "mdef": 7.7,
    "satk": 19.46,
    "sdef": 7.51,
    "spd": 5.73
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "小陨石",
     "normalName": "石裂",
     "superName": "飞石",
     "passiveName": "流星",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升超攻 12%，持续 2 回合。",
     "superDesc": "对随机 3 名敌人造成 100% 超攻伤害，并使目标眩晕 1 回合（20% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "satk",
        "pct": 0.12,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 1,
        "count": 3,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.2
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "流星",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "星蓝蓝",
     "normalName": "星石波",
     "superName": "无限石雨",
     "passiveName": "流星",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升超攻 15%，持续 2 回合。",
     "superDesc": "对随机 4 名敌人造成 100% 超攻伤害，并使目标眩晕 1 回合（25% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "satk",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "randomEnemy",
        "mult": 1,
        "count": 4,
        "onHit": [
         {
          "type": "stun",
          "target": "hitTarget",
          "turns": 1,
          "chance": 0.25
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "流星",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "hitChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "小陨石",
     "normalName": "石裂",
     "superName": "飞石",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "蓝小星",
     "normalName": "巨石破",
     "superName": "陨石雨",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "星蓝蓝",
     "normalName": "星石波",
     "superName": "无限石雨",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/xinglanlan_base.png",
   "artEvolved": "assets/pets/xinglanlan_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/24356.html"
   ],
   "shopPrice": 968,
   "normalName": "石裂",
   "superName": "飞石",
   "passiveName": "流星",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升超攻 12%，持续 2 回合。",
   "superDesc": "对随机 3 名敌人造成 100% 超攻伤害，并使目标眩晕 1 回合（20% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "satk",
      "pct": 0.12,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "randomEnemy",
      "mult": 1,
      "count": 3,
      "onHit": [
       {
        "type": "stun",
        "target": "hitTarget",
        "turns": 1,
        "chance": 0.2
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "流星",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "hitChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "kabuqinuo",
   "group": "经典",
   "name": "卡奇",
   "evolvedName": "卡布奇诺",
   "noEvolution": false,
   "element": "light",
   "originElement": "机械",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "metal",
   "flavor": "奥奇大陆早期的经典精灵，原系机械。",
   "look": {
    "primary": "#e7c060",
    "secondary": "#fff0a8",
    "accent": "#fffbe0",
    "dark": "#6d5528",
    "belly": "#fff8d8"
   },
   "base": {
    "hp": 968,
    "patk": 304,
    "matk": 69,
    "pdef": 119,
    "mdef": 115,
    "satk": 260,
    "sdef": 117,
    "spd": 185
   },
   "growth": {
    "hp": 61.96,
    "patk": 26.58,
    "matk": 3.92,
    "pdef": 7.71,
    "mdef": 7.42,
    "satk": 19.54,
    "sdef": 7.53,
    "spd": 5.91
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "卡奇",
     "normalName": "铁拳",
     "superName": "机械遁形",
     "passiveName": "机械核心",
     "normalDesc": "对同路最靠前的敌人造成 55% 物攻伤害（2 段），无视 20% 防御。",
     "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升闪避率 30%，持续 2 回合；使自身提升暴击率 15%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 0.55,
        "hits": 2,
        "ignoreDef": 0.2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.4
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.3,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.15,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "机械核心",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.08,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "卡布奇诺",
     "normalName": "铁拳连环",
     "superName": "脉流迷踪",
     "passiveName": "机械核心",
     "normalDesc": "对同路最靠前的敌人造成 50% 物攻伤害（3 段），无视 25% 防御。",
     "superDesc": "对同路最靠前的敌人造成 270% 超攻伤害；使自身提升闪避率 35%，持续 2 回合；使自身提升暴击率 20%，持续 2 回合。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 0.5,
        "hits": 3,
        "ignoreDef": 0.25
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 2.7
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.35,
        "turns": 2
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "critChance",
        "pct": 0.2,
        "turns": 2
       }
      ]
     },
     "passiveOp": {
      "name": "机械核心",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "critChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "卡奇",
     "normalName": "铁拳",
     "superName": "机械遁形",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "卡布奇",
     "normalName": "钢拳",
     "superName": "超导幻影",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "卡布奇诺",
     "normalName": "铁拳连环",
     "superName": "脉流迷踪",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/kabuqinuo_base.png",
   "artEvolved": "assets/pets/kabuqinuo_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/24357.html"
   ],
   "shopPrice": 976,
   "normalName": "铁拳",
   "superName": "机械遁形",
   "passiveName": "机械核心",
   "normalDesc": "对同路最靠前的敌人造成 55% 物攻伤害（2 段），无视 20% 防御。",
   "superDesc": "对同路最靠前的敌人造成 240% 超攻伤害；使自身提升闪避率 30%，持续 2 回合；使自身提升暴击率 15%，持续 2 回合。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 0.55,
      "hits": 2,
      "ignoreDef": 0.2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 2.4
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "dodgeChance",
      "pct": 0.3,
      "turns": 2
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "critChance",
      "pct": 0.15,
      "turns": 2
     }
    ]
   },
   "passiveOp": {
    "name": "机械核心",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "critChance",
       "pct": 0.08,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  },
  {
   "id": "mumu",
   "group": "经典",
   "name": "沐儿",
   "evolvedName": "沐沐",
   "noEvolution": false,
   "element": "water",
   "originElement": "水",
   "role": "support",
   "atkType": "matk",
   "rarity": "common",
   "motion": "support",
   "vfx": "water",
   "flavor": "奥奇大陆早期的经典精灵，原系水。",
   "look": {
    "primary": "#3f9ed8",
    "secondary": "#8fdcff",
    "accent": "#e6f9ff",
    "dark": "#1d3f63",
    "belly": "#d9f6ff"
   },
   "base": {
    "hp": 1193,
    "patk": 68,
    "matk": 254,
    "pdef": 148,
    "mdef": 183,
    "satk": 342,
    "sdef": 161,
    "spd": 203
   },
   "growth": {
    "hp": 77.36,
    "patk": 4.33,
    "matk": 21.59,
    "pdef": 8.97,
    "mdef": 11.14,
    "satk": 26.58,
    "sdef": 10.83,
    "spd": 6.16
   },
   "learningPlan": {
    "hp": 255,
    "patk": 0,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "沐儿",
     "normalName": "小十字",
     "superName": "天使之心",
     "passiveName": "天使之心",
     "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×55% + 目标最大生命 3%。",
     "superDesc": "治疗全体友方：超攻 ×95% + 目标最大生命 6%；为全体友方提供最大生命 8% 的护盾。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 20%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.55,
        "hpPct": 0.03
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 0.95,
        "hpPct": 0.06
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.08
       }
      ]
     },
     "passiveOp": {
      "name": "天使之心",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.35,
         "hpPct": 0.03
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.2
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "沐沐",
     "normalName": "十字波动",
     "superName": "天使之光",
     "passiveName": "天使之心",
     "normalDesc": "对同路最靠前的敌人造成 105% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×70% + 目标最大生命 4%。",
     "superDesc": "治疗全体友方：超攻 ×115% + 目标最大生命 8%；为全体友方提供最大生命 12% 的护盾；净化全体友方的持续伤害、控制与减益。",
     "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×45% + 目标最大生命 4%；受到的治疗效果提高 25%。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "heal",
        "target": "lowestHpAllies",
        "satkMult": 0.7,
        "hpPct": 0.04
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "heal",
        "target": "allAllies",
        "satkMult": 1.15,
        "hpPct": 0.08
       },
       {
        "type": "shield",
        "target": "allAllies",
        "hpPct": 0.12
       },
       {
        "type": "cleanse",
        "target": "allAllies"
       }
      ]
     },
     "passiveOp": {
      "name": "天使之心",
      "triggers": {
       "turnStart": [
        {
         "type": "heal",
         "target": "lowestHpAllies",
         "satkMult": 0.45,
         "hpPct": 0.04
        }
       ]
      },
      "flags": {
       "healTakenMult": 1.25
      }
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "沐儿",
     "normalName": "小十字",
     "superName": "天使之心",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "小沐",
     "normalName": "爱心十字",
     "superName": "天使之翼",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "沐沐",
     "normalName": "十字波动",
     "superName": "天使之光",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/mumu_base.png",
   "artEvolved": "assets/pets/mumu_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/24972.html"
   ],
   "shopPrice": 984,
   "normalName": "小十字",
   "superName": "天使之心",
   "passiveName": "天使之心",
   "normalDesc": "对同路最靠前的敌人造成 100% 魔攻伤害；治疗生命比例最低的 1 名友方：超攻 ×55% + 目标最大生命 3%。",
   "superDesc": "治疗全体友方：超攻 ×95% + 目标最大生命 6%；为全体友方提供最大生命 8% 的护盾。",
   "passiveDesc": "每回合开始时治疗生命比例最低的 1 名友方：超攻 ×35% + 目标最大生命 3%；受到的治疗效果提高 20%。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "heal",
      "target": "lowestHpAllies",
      "satkMult": 0.55,
      "hpPct": 0.03
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "heal",
      "target": "allAllies",
      "satkMult": 0.95,
      "hpPct": 0.06
     },
     {
      "type": "shield",
      "target": "allAllies",
      "hpPct": 0.08
     }
    ]
   },
   "passiveOp": {
    "name": "天使之心",
    "triggers": {
     "turnStart": [
      {
       "type": "heal",
       "target": "lowestHpAllies",
       "satkMult": 0.35,
       "hpPct": 0.03
      }
     ]
    },
    "flags": {
     "healTakenMult": 1.2
    }
   }
  },
  {
   "id": "huahudie",
   "group": "经典",
   "name": "青青虫",
   "evolvedName": "花蝴蝶",
   "noEvolution": false,
   "element": "grass",
   "originElement": "魔法",
   "role": "attacker",
   "atkType": "patk",
   "rarity": "common",
   "motion": "melee",
   "vfx": "normal",
   "flavor": "奥奇大陆早期的经典精灵，原系魔法。",
   "look": {
    "primary": "#5eb45e",
    "secondary": "#b8e67c",
    "accent": "#fff2a0",
    "dark": "#234b38",
    "belly": "#e7f6b8"
   },
   "base": {
    "hp": 936,
    "patk": 302,
    "matk": 67,
    "pdef": 116,
    "mdef": 121,
    "satk": 264,
    "sdef": 121,
    "spd": 177
   },
   "growth": {
    "hp": 59.89,
    "patk": 26.46,
    "matk": 3.89,
    "pdef": 7.47,
    "mdef": 7.8,
    "satk": 19.87,
    "sdef": 7.8,
    "spd": 5.68
   },
   "learningPlan": {
    "hp": 0,
    "patk": 255,
    "matk": 0,
    "pdef": 0,
    "mdef": 0,
    "satk": 255,
    "sdef": 0
   },
   "forms": [
    {
     "name": "青青虫",
     "normalName": "扭动",
     "superName": "草叶飞击",
     "passiveName": "蝶舞",
     "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升闪避率 10%，持续 2 回合。",
     "superDesc": "对同路全体敌人造成 135% 超攻伤害，并使目标中毒：每回合受到 20% 超攻的持续伤害，持续 2 回合（50% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.1,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneAll",
        "mult": 1.35,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.2,
          "turns": 2,
          "chance": 0.5
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "蝶舞",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.1,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    },
    {
     "name": "花蝴蝶",
     "normalName": "风之舞",
     "superName": "飞叶风暴",
     "passiveName": "蝶舞",
     "normalDesc": "对同路最靠前的敌人造成 105% 物攻伤害；使自身提升闪避率 12%，持续 2 回合。",
     "superDesc": "对同路全体敌人造成 160% 超攻伤害，并使目标中毒：每回合受到 25% 超攻的持续伤害，持续 2 回合（60% 概率）。",
     "passiveDesc": "没有额外的常驻效果。",
     "normalOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneFront",
        "mult": 1.05
       },
       {
        "type": "buff",
        "target": "self",
        "stat": "dodgeChance",
        "pct": 0.12,
        "turns": 2
       }
      ]
     },
     "superOp": {
      "actions": [
       {
        "type": "damage",
        "target": "laneAll",
        "mult": 1.6,
        "onHit": [
         {
          "type": "dot",
          "target": "hitTarget",
          "kind": "poison",
          "pctAtk": 0.25,
          "turns": 2,
          "chance": 0.6
         }
        ]
       }
      ]
     },
     "passiveOp": {
      "name": "蝶舞",
      "triggers": {
       "start": [
        {
         "type": "buff",
         "target": "self",
         "stat": "dodgeChance",
         "pct": 0.12,
         "turns": 0
        }
       ]
      },
      "flags": {}
     },
     "originNormalEffect": "",
     "originSuperEffect": ""
    }
   ],
   "chain": [
    {
     "name": "青青虫",
     "normalName": "扭动",
     "superName": "草叶飞击",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "小蝴蝶",
     "normalName": "蝶舞",
     "superName": "木叶飞散",
     "normalEffect": "",
     "superEffect": ""
    },
    {
     "name": "花蝴蝶",
     "normalName": "风之舞",
     "superName": "飞叶风暴",
     "normalEffect": "",
     "superEffect": ""
    }
   ],
   "originEffects": {
    "base": {
     "normalEffect": "",
     "superEffect": ""
    },
    "evolved": {
     "normalEffect": "",
     "superEffect": ""
    }
   },
   "art": "assets/pets/huahudie_base.png",
   "artEvolved": "assets/pets/huahudie_evolved.png",
   "sources": [
    "http://aoqi.100bt.com/jingling/26180.html"
   ],
   "shopPrice": 992,
   "normalName": "扭动",
   "superName": "草叶飞击",
   "passiveName": "蝶舞",
   "normalDesc": "对同路最靠前的敌人造成 100% 物攻伤害；使自身提升闪避率 10%，持续 2 回合。",
   "superDesc": "对同路全体敌人造成 135% 超攻伤害，并使目标中毒：每回合受到 20% 超攻的持续伤害，持续 2 回合（50% 概率）。",
   "passiveDesc": "没有额外的常驻效果。",
   "normalOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneFront",
      "mult": 1
     },
     {
      "type": "buff",
      "target": "self",
      "stat": "dodgeChance",
      "pct": 0.1,
      "turns": 2
     }
    ]
   },
   "superOp": {
    "actions": [
     {
      "type": "damage",
      "target": "laneAll",
      "mult": 1.35,
      "onHit": [
       {
        "type": "dot",
        "target": "hitTarget",
        "kind": "poison",
        "pctAtk": 0.2,
        "turns": 2,
        "chance": 0.5
       }
      ]
     }
    ]
   },
   "passiveOp": {
    "name": "蝶舞",
    "triggers": {
     "start": [
      {
       "type": "buff",
       "target": "self",
       "stat": "dodgeChance",
       "pct": 0.1,
       "turns": 0
      }
     ]
    },
    "flags": {}
   }
  }
 ]
};
});
