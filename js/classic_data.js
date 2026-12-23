/* 自动生成：node tools/build_classic_data.js；请改 tools/classic_ops.js 或 log/roster_raw.json 后重新生成。 */
(function (root, factory) {
  const data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  root.AQ_CLASSIC = data;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return {
 "generatedAt": "2026-12-22T15:08:00.930Z",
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
   "rarity": "rare",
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
    "hp": 517,
    "patk": 170,
    "matk": 36,
    "pdef": 65,
    "mdef": 63,
    "satk": 142,
    "sdef": 67,
    "spd": 96
   },
   "growth": {
    "hp": 33.11,
    "patk": 14.88,
    "matk": 2.07,
    "pdef": 4.22,
    "mdef": 4.09,
    "satk": 10.62,
    "sdef": 4.32,
    "spd": 3.06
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
   "shopPrice": 620,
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
   "rarity": "rare",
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
    "hp": 510,
    "patk": 172,
    "matk": 36,
    "pdef": 64,
    "mdef": 64,
    "satk": 144,
    "sdef": 64,
    "spd": 100
   },
   "growth": {
    "hp": 32.61,
    "patk": 15.08,
    "matk": 2.05,
    "pdef": 4.15,
    "mdef": 4.14,
    "satk": 10.79,
    "sdef": 4.11,
    "spd": 3.21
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
   "shopPrice": 628,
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
   "rarity": "rare",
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
    "hp": 553,
    "patk": 34,
    "matk": 122,
    "pdef": 67,
    "mdef": 85,
    "satk": 161,
    "sdef": 79,
    "spd": 94
   },
   "growth": {
    "hp": 35.84,
    "patk": 2.1,
    "matk": 10.37,
    "pdef": 4.09,
    "mdef": 5.16,
    "satk": 12.44,
    "sdef": 5.31,
    "spd": 2.85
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
   "shopPrice": 636,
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
   "rarity": "rare",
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
    "hp": 529,
    "patk": 167,
    "matk": 38,
    "pdef": 66,
    "mdef": 66,
    "satk": 139,
    "sdef": 65,
    "spd": 101
   },
   "growth": {
    "hp": 33.87,
    "patk": 14.59,
    "matk": 2.15,
    "pdef": 4.24,
    "mdef": 4.28,
    "satk": 10.39,
    "sdef": 4.18,
    "spd": 3.22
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
   "shopPrice": 644,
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
   "rarity": "rare",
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
    "hp": 560,
    "patk": 33,
    "matk": 127,
    "pdef": 69,
    "mdef": 85,
    "satk": 160,
    "sdef": 76,
    "spd": 97
   },
   "growth": {
    "hp": 36.27,
    "patk": 2.09,
    "matk": 10.77,
    "pdef": 4.2,
    "mdef": 5.19,
    "satk": 12.38,
    "sdef": 5.1,
    "spd": 2.94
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
   "shopPrice": 652,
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
   "rarity": "rare",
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
    "hp": 752,
    "patk": 103,
    "matk": 37,
    "pdef": 106,
    "mdef": 95,
    "satk": 117,
    "sdef": 93,
    "spd": 68
   },
   "growth": {
    "hp": 51.18,
    "patk": 7.18,
    "matk": 2.12,
    "pdef": 6.88,
    "mdef": 6.32,
    "satk": 8.44,
    "sdef": 6.49,
    "spd": 1.97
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
   "shopPrice": 660,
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
   "rarity": "rare",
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
    "hp": 522,
    "patk": 37,
    "matk": 166,
    "pdef": 66,
    "mdef": 64,
    "satk": 140,
    "sdef": 64,
    "spd": 102
   },
   "growth": {
    "hp": 33.39,
    "patk": 2.13,
    "matk": 14.54,
    "pdef": 4.24,
    "mdef": 4.13,
    "satk": 10.49,
    "sdef": 4.12,
    "spd": 3.24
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
   "shopPrice": 668,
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
   "rarity": "rare",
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
    "hp": 736,
    "patk": 102,
    "matk": 37,
    "pdef": 106,
    "mdef": 96,
    "satk": 121,
    "sdef": 90,
    "spd": 68
   },
   "growth": {
    "hp": 50.07,
    "patk": 7.13,
    "matk": 2.09,
    "pdef": 6.91,
    "mdef": 6.43,
    "satk": 8.74,
    "sdef": 6.28,
    "spd": 1.95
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
   "shopPrice": 676,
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
   "rarity": "rare",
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
    "hp": 526,
    "patk": 168,
    "matk": 37,
    "pdef": 66,
    "mdef": 65,
    "satk": 144,
    "sdef": 66,
    "spd": 99
   },
   "growth": {
    "hp": 33.7,
    "patk": 14.7,
    "matk": 2.1,
    "pdef": 4.24,
    "mdef": 4.17,
    "satk": 10.78,
    "sdef": 4.25,
    "spd": 3.17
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
   "shopPrice": 684,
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
   "rarity": "rare",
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
    "hp": 536,
    "patk": 38,
    "matk": 166,
    "pdef": 66,
    "mdef": 65,
    "satk": 147,
    "sdef": 64,
    "spd": 100
   },
   "growth": {
    "hp": 34.28,
    "patk": 2.16,
    "matk": 14.5,
    "pdef": 4.23,
    "mdef": 4.21,
    "satk": 11.03,
    "sdef": 4.15,
    "spd": 3.18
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
   "shopPrice": 692,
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
   "rarity": "rare",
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
    "hp": 532,
    "patk": 171,
    "matk": 37,
    "pdef": 63,
    "mdef": 64,
    "satk": 146,
    "sdef": 65,
    "spd": 101
   },
   "growth": {
    "hp": 34.02,
    "patk": 14.99,
    "matk": 2.12,
    "pdef": 4.08,
    "mdef": 4.12,
    "satk": 10.92,
    "sdef": 4.22,
    "spd": 3.23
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
   "shopPrice": 700,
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
   "rarity": "rare",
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
    "hp": 522,
    "patk": 163,
    "matk": 37,
    "pdef": 64,
    "mdef": 64,
    "satk": 144,
    "sdef": 65,
    "spd": 101
   },
   "growth": {
    "hp": 33.39,
    "patk": 14.27,
    "matk": 2.13,
    "pdef": 4.14,
    "mdef": 4.12,
    "satk": 10.79,
    "sdef": 4.17,
    "spd": 3.22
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
   "shopPrice": 708,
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
   "rarity": "rare",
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
    "hp": 516,
    "patk": 164,
    "matk": 37,
    "pdef": 64,
    "mdef": 65,
    "satk": 143,
    "sdef": 65,
    "spd": 99
   },
   "growth": {
    "hp": 33.03,
    "patk": 14.35,
    "matk": 2.12,
    "pdef": 4.13,
    "mdef": 4.17,
    "satk": 10.7,
    "sdef": 4.16,
    "spd": 3.16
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
   "shopPrice": 716,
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
   "rarity": "rare",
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
    "hp": 527,
    "patk": 173,
    "matk": 36,
    "pdef": 66,
    "mdef": 65,
    "satk": 144,
    "sdef": 66,
    "spd": 99
   },
   "growth": {
    "hp": 33.72,
    "patk": 15.12,
    "matk": 2.04,
    "pdef": 4.26,
    "mdef": 4.17,
    "satk": 10.8,
    "sdef": 4.25,
    "spd": 3.16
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
   "shopPrice": 724,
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
   "rarity": "rare",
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
    "hp": 741,
    "patk": 105,
    "matk": 36,
    "pdef": 105,
    "mdef": 97,
    "satk": 119,
    "sdef": 89,
    "spd": 69
   },
   "growth": {
    "hp": 50.41,
    "patk": 7.38,
    "matk": 2.07,
    "pdef": 6.83,
    "mdef": 6.46,
    "satk": 8.58,
    "sdef": 6.19,
    "spd": 1.99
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
   "shopPrice": 732,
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
   "rarity": "rare",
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
    "hp": 521,
    "patk": 36,
    "matk": 169,
    "pdef": 66,
    "mdef": 66,
    "satk": 139,
    "sdef": 66,
    "spd": 101
   },
   "growth": {
    "hp": 33.31,
    "patk": 2.08,
    "matk": 14.8,
    "pdef": 4.27,
    "mdef": 4.28,
    "satk": 10.46,
    "sdef": 4.29,
    "spd": 3.21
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
   "shopPrice": 740,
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
   "rarity": "rare",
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
    "hp": 772,
    "patk": 108,
    "matk": 38,
    "pdef": 106,
    "mdef": 94,
    "satk": 120,
    "sdef": 88,
    "spd": 68
   },
   "growth": {
    "hp": 52.51,
    "patk": 7.57,
    "matk": 2.16,
    "pdef": 6.89,
    "mdef": 6.29,
    "satk": 8.66,
    "sdef": 6.12,
    "spd": 1.96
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
   "shopPrice": 748,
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
   "rarity": "rare",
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
    "hp": 519,
    "patk": 168,
    "matk": 37,
    "pdef": 65,
    "mdef": 65,
    "satk": 142,
    "sdef": 67,
    "spd": 97
   },
   "growth": {
    "hp": 33.24,
    "patk": 14.69,
    "matk": 2.1,
    "pdef": 4.21,
    "mdef": 4.19,
    "satk": 10.65,
    "sdef": 4.32,
    "spd": 3.11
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
   "shopPrice": 756,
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
   "rarity": "rare",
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
    "hp": 514,
    "patk": 163,
    "matk": 37,
    "pdef": 67,
    "mdef": 63,
    "satk": 140,
    "sdef": 65,
    "spd": 97
   },
   "growth": {
    "hp": 32.87,
    "patk": 14.3,
    "matk": 2.09,
    "pdef": 4.3,
    "mdef": 4.09,
    "satk": 10.48,
    "sdef": 4.21,
    "spd": 3.08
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
   "shopPrice": 764,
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
    "hp": 534,
    "patk": 171,
    "matk": 38,
    "pdef": 69,
    "mdef": 70,
    "satk": 150,
    "sdef": 70,
    "spd": 103
   },
   "growth": {
    "hp": 34.18,
    "patk": 14.99,
    "matk": 2.2,
    "pdef": 4.48,
    "mdef": 4.5,
    "satk": 11.28,
    "sdef": 4.49,
    "spd": 3.28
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
    "hp": 776,
    "patk": 112,
    "matk": 39,
    "pdef": 108,
    "mdef": 99,
    "satk": 122,
    "sdef": 94,
    "spd": 73
   },
   "growth": {
    "hp": 52.83,
    "patk": 7.81,
    "matk": 2.24,
    "pdef": 7.03,
    "mdef": 6.57,
    "satk": 8.78,
    "sdef": 6.55,
    "spd": 2.09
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
    "hp": 540,
    "patk": 175,
    "matk": 39,
    "pdef": 67,
    "mdef": 70,
    "satk": 149,
    "sdef": 70,
    "spd": 103
   },
   "growth": {
    "hp": 34.56,
    "patk": 15.36,
    "matk": 2.23,
    "pdef": 4.31,
    "mdef": 4.51,
    "satk": 11.15,
    "sdef": 4.51,
    "spd": 3.29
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
    "hp": 557,
    "patk": 177,
    "matk": 38,
    "pdef": 66,
    "mdef": 69,
    "satk": 147,
    "sdef": 67,
    "spd": 106
   },
   "growth": {
    "hp": 35.66,
    "patk": 15.49,
    "matk": 2.17,
    "pdef": 4.28,
    "mdef": 4.45,
    "satk": 11.04,
    "sdef": 4.33,
    "spd": 3.38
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
    "hp": 596,
    "patk": 34,
    "matk": 126,
    "pdef": 73,
    "mdef": 92,
    "satk": 175,
    "sdef": 83,
    "spd": 103
   },
   "growth": {
    "hp": 38.62,
    "patk": 2.14,
    "matk": 10.72,
    "pdef": 4.44,
    "mdef": 5.6,
    "satk": 13.55,
    "sdef": 5.59,
    "spd": 3.14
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
    "hp": 555,
    "patk": 179,
    "matk": 39,
    "pdef": 69,
    "mdef": 67,
    "satk": 148,
    "sdef": 70,
    "spd": 102
   },
   "growth": {
    "hp": 35.52,
    "patk": 15.62,
    "matk": 2.22,
    "pdef": 4.47,
    "mdef": 4.35,
    "satk": 11.1,
    "sdef": 4.53,
    "spd": 3.24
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
    "hp": 557,
    "patk": 38,
    "matk": 179,
    "pdef": 69,
    "mdef": 68,
    "satk": 154,
    "sdef": 68,
    "spd": 105
   },
   "growth": {
    "hp": 35.67,
    "patk": 2.19,
    "matk": 15.68,
    "pdef": 4.46,
    "mdef": 4.41,
    "satk": 11.56,
    "sdef": 4.4,
    "spd": 3.36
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
    "hp": 773,
    "patk": 112,
    "matk": 38,
    "pdef": 110,
    "mdef": 101,
    "satk": 129,
    "sdef": 92,
    "spd": 72
   },
   "growth": {
    "hp": 52.61,
    "patk": 7.81,
    "matk": 2.19,
    "pdef": 7.14,
    "mdef": 6.73,
    "satk": 9.27,
    "sdef": 6.42,
    "spd": 2.07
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
    "hp": 559,
    "patk": 178,
    "matk": 38,
    "pdef": 67,
    "mdef": 69,
    "satk": 152,
    "sdef": 67,
    "spd": 104
   },
   "growth": {
    "hp": 35.81,
    "patk": 15.56,
    "matk": 2.19,
    "pdef": 4.3,
    "mdef": 4.43,
    "satk": 11.37,
    "sdef": 4.29,
    "spd": 3.32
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
    "hp": 784,
    "patk": 109,
    "matk": 38,
    "pdef": 109,
    "mdef": 102,
    "satk": 126,
    "sdef": 97,
    "spd": 71
   },
   "growth": {
    "hp": 53.38,
    "patk": 7.65,
    "matk": 2.16,
    "pdef": 7.09,
    "mdef": 6.79,
    "satk": 9.09,
    "sdef": 6.75,
    "spd": 2.03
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
    "hp": 557,
    "patk": 178,
    "matk": 37,
    "pdef": 66,
    "mdef": 70,
    "satk": 151,
    "sdef": 69,
    "spd": 102
   },
   "growth": {
    "hp": 35.66,
    "patk": 15.57,
    "matk": 2.14,
    "pdef": 4.28,
    "mdef": 4.51,
    "satk": 11.3,
    "sdef": 4.46,
    "spd": 3.27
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
    "hp": 623,
    "patk": 36,
    "matk": 146,
    "pdef": 73,
    "mdef": 91,
    "satk": 160,
    "sdef": 80,
    "spd": 99
   },
   "growth": {
    "hp": 40.46,
    "patk": 2.25,
    "matk": 11.82,
    "pdef": 4.3,
    "mdef": 5.54,
    "satk": 12.4,
    "sdef": 5.42,
    "spd": 3.15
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
    "hp": 550,
    "patk": 171,
    "matk": 37,
    "pdef": 67,
    "mdef": 67,
    "satk": 148,
    "sdef": 70,
    "spd": 101
   },
   "growth": {
    "hp": 35.21,
    "patk": 14.95,
    "matk": 2.14,
    "pdef": 4.32,
    "mdef": 4.29,
    "satk": 11.12,
    "sdef": 4.52,
    "spd": 3.23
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
    "hp": 790,
    "patk": 109,
    "matk": 37,
    "pdef": 111,
    "mdef": 96,
    "satk": 123,
    "sdef": 94,
    "spd": 72
   },
   "growth": {
    "hp": 53.77,
    "patk": 7.6,
    "matk": 2.14,
    "pdef": 7.23,
    "mdef": 6.4,
    "satk": 8.88,
    "sdef": 6.56,
    "spd": 2.07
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
    "hp": 540,
    "patk": 173,
    "matk": 39,
    "pdef": 67,
    "mdef": 67,
    "satk": 148,
    "sdef": 70,
    "spd": 106
   },
   "growth": {
    "hp": 34.58,
    "patk": 15.15,
    "matk": 2.2,
    "pdef": 4.32,
    "mdef": 4.35,
    "satk": 11.07,
    "sdef": 4.49,
    "spd": 3.4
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
   "rarity": "rare",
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
    "hp": 586,
    "patk": 34,
    "matk": 137,
    "pdef": 70,
    "mdef": 88,
    "satk": 155,
    "sdef": 79,
    "spd": 91
   },
   "growth": {
    "hp": 38.05,
    "patk": 2.15,
    "matk": 11.03,
    "pdef": 4.14,
    "mdef": 5.37,
    "satk": 12.08,
    "sdef": 5.34,
    "spd": 2.89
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
   "shopPrice": 892,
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
   "rarity": "common",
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
    "hp": 494,
    "patk": 164,
    "matk": 36,
    "pdef": 61,
    "mdef": 61,
    "satk": 140,
    "sdef": 60,
    "spd": 92
   },
   "growth": {
    "hp": 31.59,
    "patk": 14.32,
    "matk": 2.03,
    "pdef": 3.93,
    "mdef": 3.92,
    "satk": 10.48,
    "sdef": 3.88,
    "spd": 2.93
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
   "shopPrice": 640,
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
   "rarity": "common",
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
    "hp": 506,
    "patk": 164,
    "matk": 35,
    "pdef": 63,
    "mdef": 61,
    "satk": 139,
    "sdef": 62,
    "spd": 92
   },
   "growth": {
    "hp": 32.38,
    "patk": 14.39,
    "matk": 2,
    "pdef": 4.04,
    "mdef": 3.92,
    "satk": 10.42,
    "sdef": 4.03,
    "spd": 2.94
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
   "shopPrice": 648,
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
    "hp": 572,
    "patk": 34,
    "matk": 122,
    "pdef": 71,
    "mdef": 86,
    "satk": 162,
    "sdef": 76,
    "spd": 97
   },
   "growth": {
    "hp": 37.1,
    "patk": 2.15,
    "matk": 10.37,
    "pdef": 4.28,
    "mdef": 5.22,
    "satk": 12.53,
    "sdef": 5.14,
    "spd": 2.95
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
   "rarity": "epic",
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
    "hp": 541,
    "patk": 38,
    "matk": 173,
    "pdef": 70,
    "mdef": 67,
    "satk": 153,
    "sdef": 67,
    "spd": 100
   },
   "growth": {
    "hp": 34.6,
    "patk": 2.18,
    "matk": 15.11,
    "pdef": 4.52,
    "mdef": 4.35,
    "satk": 11.48,
    "sdef": 4.34,
    "spd": 3.2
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
   "shopPrice": 1264,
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
    "hp": 517,
    "patk": 172,
    "matk": 38,
    "pdef": 64,
    "mdef": 64,
    "satk": 141,
    "sdef": 66,
    "spd": 96
   },
   "growth": {
    "hp": 33.12,
    "patk": 15.06,
    "matk": 2.16,
    "pdef": 4.14,
    "mdef": 4.15,
    "satk": 10.57,
    "sdef": 4.27,
    "spd": 3.07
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
    "hp": 544,
    "patk": 176,
    "matk": 39,
    "pdef": 68,
    "mdef": 69,
    "satk": 149,
    "sdef": 69,
    "spd": 105
   },
   "growth": {
    "hp": 34.8,
    "patk": 15.42,
    "matk": 2.24,
    "pdef": 4.36,
    "mdef": 4.44,
    "satk": 11.18,
    "sdef": 4.42,
    "spd": 3.36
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
    "hp": 520,
    "patk": 165,
    "matk": 37,
    "pdef": 65,
    "mdef": 67,
    "satk": 139,
    "sdef": 67,
    "spd": 100
   },
   "growth": {
    "hp": 33.26,
    "patk": 14.4,
    "matk": 2.12,
    "pdef": 4.21,
    "mdef": 4.31,
    "satk": 10.4,
    "sdef": 4.32,
    "spd": 3.2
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
    "hp": 612,
    "patk": 34,
    "matk": 138,
    "pdef": 70,
    "mdef": 85,
    "satk": 155,
    "sdef": 76,
    "spd": 91
   },
   "growth": {
    "hp": 39.71,
    "patk": 2.1,
    "matk": 11.17,
    "pdef": 4.14,
    "mdef": 5.2,
    "satk": 12.01,
    "sdef": 5.11,
    "spd": 2.89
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
    "hp": 771,
    "patk": 111,
    "matk": 39,
    "pdef": 110,
    "mdef": 97,
    "satk": 123,
    "sdef": 94,
    "spd": 72
   },
   "growth": {
    "hp": 52.5,
    "patk": 7.8,
    "matk": 2.25,
    "pdef": 7.13,
    "mdef": 6.49,
    "satk": 8.81,
    "sdef": 6.56,
    "spd": 2.07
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
   "shopPrice": 1304,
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
    "hp": 554,
    "patk": 39,
    "matk": 176,
    "pdef": 70,
    "mdef": 70,
    "satk": 154,
    "sdef": 67,
    "spd": 105
   },
   "growth": {
    "hp": 35.46,
    "patk": 2.23,
    "matk": 15.4,
    "pdef": 4.51,
    "mdef": 4.5,
    "satk": 11.53,
    "sdef": 4.3,
    "spd": 3.36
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
   "rarity": "epic",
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
    "hp": 560,
    "patk": 177,
    "matk": 39,
    "pdef": 67,
    "mdef": 67,
    "satk": 146,
    "sdef": 67,
    "spd": 104
   },
   "growth": {
    "hp": 35.83,
    "patk": 15.47,
    "matk": 2.21,
    "pdef": 4.34,
    "mdef": 4.3,
    "satk": 10.92,
    "sdef": 4.32,
    "spd": 3.3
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
   "shopPrice": 1320,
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
    "hp": 562,
    "patk": 176,
    "matk": 39,
    "pdef": 70,
    "mdef": 68,
    "satk": 154,
    "sdef": 67,
    "spd": 104
   },
   "growth": {
    "hp": 35.97,
    "patk": 15.39,
    "matk": 2.24,
    "pdef": 4.53,
    "mdef": 4.41,
    "satk": 11.52,
    "sdef": 4.35,
    "spd": 3.3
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
    "hp": 515,
    "patk": 164,
    "matk": 37,
    "pdef": 66,
    "mdef": 64,
    "satk": 141,
    "sdef": 64,
    "spd": 99
   },
   "growth": {
    "hp": 32.97,
    "patk": 14.35,
    "matk": 2.1,
    "pdef": 4.28,
    "mdef": 4.15,
    "satk": 10.56,
    "sdef": 4.13,
    "spd": 3.16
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
    "hp": 550,
    "patk": 175,
    "matk": 38,
    "pdef": 67,
    "mdef": 70,
    "satk": 147,
    "sdef": 70,
    "spd": 105
   },
   "growth": {
    "hp": 35.17,
    "patk": 15.35,
    "matk": 2.16,
    "pdef": 4.33,
    "mdef": 4.49,
    "satk": 11.05,
    "sdef": 4.49,
    "spd": 3.36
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
   "shopPrice": 1344,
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
    "hp": 532,
    "patk": 170,
    "matk": 37,
    "pdef": 67,
    "mdef": 65,
    "satk": 147,
    "sdef": 66,
    "spd": 97
   },
   "growth": {
    "hp": 34.06,
    "patk": 14.88,
    "matk": 2.1,
    "pdef": 4.3,
    "mdef": 4.16,
    "satk": 11.01,
    "sdef": 4.24,
    "spd": 3.11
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
    "hp": 538,
    "patk": 165,
    "matk": 38,
    "pdef": 64,
    "mdef": 63,
    "satk": 144,
    "sdef": 63,
    "spd": 100
   },
   "growth": {
    "hp": 34.42,
    "patk": 14.44,
    "matk": 2.15,
    "pdef": 4.14,
    "mdef": 4.08,
    "satk": 10.79,
    "sdef": 4.09,
    "spd": 3.2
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
    "hp": 542,
    "patk": 174,
    "matk": 38,
    "pdef": 70,
    "mdef": 68,
    "satk": 151,
    "sdef": 68,
    "spd": 104
   },
   "growth": {
    "hp": 34.68,
    "patk": 15.19,
    "matk": 2.16,
    "pdef": 4.5,
    "mdef": 4.39,
    "satk": 11.33,
    "sdef": 4.4,
    "spd": 3.32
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
   "shopPrice": 1368,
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
   "rarity": "epic",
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
    "hp": 547,
    "patk": 178,
    "matk": 40,
    "pdef": 67,
    "mdef": 66,
    "satk": 148,
    "sdef": 70,
    "spd": 105
   },
   "growth": {
    "hp": 35.04,
    "patk": 15.56,
    "matk": 2.26,
    "pdef": 4.31,
    "mdef": 4.27,
    "satk": 11.12,
    "sdef": 4.49,
    "spd": 3.35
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
   "shopPrice": 1376,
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
   "rarity": "epic",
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
    "hp": 781,
    "patk": 109,
    "matk": 40,
    "pdef": 112,
    "mdef": 99,
    "satk": 126,
    "sdef": 92,
    "spd": 71
   },
   "growth": {
    "hp": 53.15,
    "patk": 7.63,
    "matk": 2.26,
    "pdef": 7.29,
    "mdef": 6.61,
    "satk": 9.04,
    "sdef": 6.41,
    "spd": 2.04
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
   "shopPrice": 1384,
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
   "rarity": "epic",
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
    "hp": 620,
    "patk": 34,
    "matk": 146,
    "pdef": 75,
    "mdef": 92,
    "satk": 164,
    "sdef": 80,
    "spd": 95
   },
   "growth": {
    "hp": 40.26,
    "patk": 2.16,
    "matk": 11.77,
    "pdef": 4.39,
    "mdef": 5.63,
    "satk": 12.71,
    "sdef": 5.38,
    "spd": 3.01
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
   "shopPrice": 1392,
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
   "rarity": "epic",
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
    "hp": 543,
    "patk": 180,
    "matk": 39,
    "pdef": 69,
    "mdef": 67,
    "satk": 151,
    "sdef": 67,
    "spd": 104
   },
   "growth": {
    "hp": 34.72,
    "patk": 15.74,
    "matk": 2.24,
    "pdef": 4.48,
    "mdef": 4.34,
    "satk": 11.32,
    "sdef": 4.31,
    "spd": 3.31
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
   "shopPrice": 1400,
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
   "rarity": "epic",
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
    "hp": 556,
    "patk": 38,
    "matk": 176,
    "pdef": 67,
    "mdef": 68,
    "satk": 152,
    "sdef": 69,
    "spd": 102
   },
   "growth": {
    "hp": 35.55,
    "patk": 2.17,
    "matk": 15.4,
    "pdef": 4.35,
    "mdef": 4.4,
    "satk": 11.4,
    "sdef": 4.45,
    "spd": 3.25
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
   "shopPrice": 1408,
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
    "hp": 812,
    "patk": 109,
    "matk": 38,
    "pdef": 108,
    "mdef": 101,
    "satk": 129,
    "sdef": 95,
    "spd": 74
   },
   "growth": {
    "hp": 55.24,
    "patk": 7.61,
    "matk": 2.16,
    "pdef": 7.03,
    "mdef": 6.7,
    "satk": 9.26,
    "sdef": 6.65,
    "spd": 2.13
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
   "shopPrice": 1416,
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
   "rarity": "epic",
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
    "hp": 566,
    "patk": 40,
    "matk": 174,
    "pdef": 68,
    "mdef": 68,
    "satk": 146,
    "sdef": 68,
    "spd": 106
   },
   "growth": {
    "hp": 36.21,
    "patk": 2.26,
    "matk": 15.19,
    "pdef": 4.42,
    "mdef": 4.37,
    "satk": 10.98,
    "sdef": 4.37,
    "spd": 3.38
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
   "shopPrice": 1424,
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
    "hp": 550,
    "patk": 176,
    "matk": 38,
    "pdef": 70,
    "mdef": 69,
    "satk": 153,
    "sdef": 68,
    "spd": 102
   },
   "growth": {
    "hp": 35.19,
    "patk": 15.38,
    "matk": 2.15,
    "pdef": 4.5,
    "mdef": 4.48,
    "satk": 11.47,
    "sdef": 4.37,
    "spd": 3.25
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
   "shopPrice": 1432,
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
   "rarity": "epic",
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
    "hp": 547,
    "patk": 38,
    "matk": 179,
    "pdef": 67,
    "mdef": 68,
    "satk": 147,
    "sdef": 69,
    "spd": 101
   },
   "growth": {
    "hp": 34.98,
    "patk": 2.17,
    "matk": 15.62,
    "pdef": 4.32,
    "mdef": 4.37,
    "satk": 11,
    "sdef": 4.48,
    "spd": 3.23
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
   "shopPrice": 1440,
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
   "rarity": "epic",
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
    "hp": 611,
    "patk": 34,
    "matk": 127,
    "pdef": 71,
    "mdef": 93,
    "satk": 168,
    "sdef": 82,
    "spd": 103
   },
   "growth": {
    "hp": 39.63,
    "patk": 2.14,
    "matk": 10.74,
    "pdef": 4.31,
    "mdef": 5.64,
    "satk": 13.01,
    "sdef": 5.53,
    "spd": 3.15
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
   "shopPrice": 1448,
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
   "rarity": "epic",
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
    "hp": 599,
    "patk": 36,
    "matk": 129,
    "pdef": 74,
    "mdef": 90,
    "satk": 174,
    "sdef": 79,
    "spd": 103
   },
   "growth": {
    "hp": 38.81,
    "patk": 2.22,
    "matk": 10.94,
    "pdef": 4.5,
    "mdef": 5.48,
    "satk": 13.46,
    "sdef": 5.37,
    "spd": 3.14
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
   "shopPrice": 1456,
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
    "hp": 787,
    "patk": 107,
    "matk": 38,
    "pdef": 107,
    "mdef": 96,
    "satk": 128,
    "sdef": 96,
    "spd": 74
   },
   "growth": {
    "hp": 53.54,
    "patk": 7.51,
    "matk": 2.18,
    "pdef": 6.97,
    "mdef": 6.41,
    "satk": 9.24,
    "sdef": 6.68,
    "spd": 2.12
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
   "shopPrice": 1464,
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
    "hp": 515,
    "patk": 162,
    "matk": 36,
    "pdef": 60,
    "mdef": 64,
    "satk": 137,
    "sdef": 61,
    "spd": 93
   },
   "growth": {
    "hp": 32.95,
    "patk": 14.16,
    "matk": 2.06,
    "pdef": 3.89,
    "mdef": 4.1,
    "satk": 10.31,
    "sdef": 3.96,
    "spd": 2.98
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
   "shopPrice": 872,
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
    "hp": 497,
    "patk": 157,
    "matk": 34,
    "pdef": 62,
    "mdef": 61,
    "satk": 136,
    "sdef": 61,
    "spd": 93
   },
   "growth": {
    "hp": 31.83,
    "patk": 13.71,
    "matk": 1.97,
    "pdef": 4.03,
    "mdef": 3.94,
    "satk": 10.16,
    "sdef": 3.92,
    "spd": 2.95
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
    "hp": 514,
    "patk": 35,
    "matk": 160,
    "pdef": 63,
    "mdef": 61,
    "satk": 133,
    "sdef": 61,
    "spd": 95
   },
   "growth": {
    "hp": 32.87,
    "patk": 1.98,
    "matk": 13.98,
    "pdef": 4.06,
    "mdef": 3.97,
    "satk": 9.98,
    "sdef": 3.92,
    "spd": 3.04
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
    "hp": 511,
    "patk": 157,
    "matk": 34,
    "pdef": 60,
    "mdef": 63,
    "satk": 138,
    "sdef": 62,
    "spd": 93
   },
   "growth": {
    "hp": 32.71,
    "patk": 13.69,
    "matk": 1.97,
    "pdef": 3.9,
    "mdef": 4.07,
    "satk": 10.34,
    "sdef": 3.97,
    "spd": 2.98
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
    "hp": 488,
    "patk": 162,
    "matk": 35,
    "pdef": 64,
    "mdef": 63,
    "satk": 136,
    "sdef": 62,
    "spd": 97
   },
   "growth": {
    "hp": 31.25,
    "patk": 14.19,
    "matk": 2,
    "pdef": 4.11,
    "mdef": 4.09,
    "satk": 10.23,
    "sdef": 3.99,
    "spd": 3.08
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
    "hp": 512,
    "patk": 160,
    "matk": 36,
    "pdef": 62,
    "mdef": 60,
    "satk": 133,
    "sdef": 63,
    "spd": 94
   },
   "growth": {
    "hp": 32.77,
    "patk": 14.03,
    "matk": 2.06,
    "pdef": 4.02,
    "mdef": 3.9,
    "satk": 9.99,
    "sdef": 4.08,
    "spd": 3.01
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
    "hp": 492,
    "patk": 161,
    "matk": 35,
    "pdef": 62,
    "mdef": 61,
    "satk": 137,
    "sdef": 61,
    "spd": 94
   },
   "growth": {
    "hp": 31.46,
    "patk": 14.06,
    "matk": 1.98,
    "pdef": 4.03,
    "mdef": 3.94,
    "satk": 10.26,
    "sdef": 3.9,
    "spd": 3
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
   "rarity": "epic",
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
    "hp": 584,
    "patk": 35,
    "matk": 129,
    "pdef": 74,
    "mdef": 91,
    "satk": 171,
    "sdef": 83,
    "spd": 100
   },
   "growth": {
    "hp": 37.87,
    "patk": 2.21,
    "matk": 10.94,
    "pdef": 4.48,
    "mdef": 5.56,
    "satk": 13.24,
    "sdef": 5.59,
    "spd": 3.05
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
   "shopPrice": 1528,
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
    "hp": 494,
    "patk": 162,
    "matk": 34,
    "pdef": 62,
    "mdef": 61,
    "satk": 137,
    "sdef": 60,
    "spd": 94
   },
   "growth": {
    "hp": 31.6,
    "patk": 14.14,
    "matk": 1.96,
    "pdef": 4.01,
    "mdef": 3.96,
    "satk": 10.3,
    "sdef": 3.89,
    "spd": 3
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
   "rarity": "epic",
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
    "hp": 597,
    "patk": 36,
    "matk": 130,
    "pdef": 74,
    "mdef": 92,
    "satk": 173,
    "sdef": 82,
    "spd": 99
   },
   "growth": {
    "hp": 38.69,
    "patk": 2.22,
    "matk": 11.05,
    "pdef": 4.5,
    "mdef": 5.62,
    "satk": 13.4,
    "sdef": 5.52,
    "spd": 3.02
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
   "shopPrice": 1544,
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
    "hp": 714,
    "patk": 98,
    "matk": 35,
    "pdef": 98,
    "mdef": 93,
    "satk": 112,
    "sdef": 86,
    "spd": 66
   },
   "growth": {
    "hp": 48.58,
    "patk": 6.89,
    "matk": 2.02,
    "pdef": 6.35,
    "mdef": 6.17,
    "satk": 8.06,
    "sdef": 6.02,
    "spd": 1.9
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
    "hp": 508,
    "patk": 158,
    "matk": 35,
    "pdef": 62,
    "mdef": 60,
    "satk": 134,
    "sdef": 62,
    "spd": 97
   },
   "growth": {
    "hp": 32.5,
    "patk": 13.86,
    "matk": 2,
    "pdef": 4,
    "mdef": 3.9,
    "satk": 10.04,
    "sdef": 3.99,
    "spd": 3.08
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
    "hp": 505,
    "patk": 163,
    "matk": 34,
    "pdef": 62,
    "mdef": 62,
    "satk": 135,
    "sdef": 60,
    "spd": 93
   },
   "growth": {
    "hp": 32.29,
    "patk": 14.23,
    "matk": 1.96,
    "pdef": 3.99,
    "mdef": 4,
    "satk": 10.11,
    "sdef": 3.9,
    "spd": 2.98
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
    "hp": 506,
    "patk": 159,
    "matk": 36,
    "pdef": 62,
    "mdef": 60,
    "satk": 136,
    "sdef": 61,
    "spd": 97
   },
   "growth": {
    "hp": 32.41,
    "patk": 13.9,
    "matk": 2.05,
    "pdef": 4.03,
    "mdef": 3.88,
    "satk": 10.22,
    "sdef": 3.94,
    "spd": 3.09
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
   "rarity": "epic",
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
    "hp": 594,
    "patk": 35,
    "matk": 127,
    "pdef": 74,
    "mdef": 91,
    "satk": 171,
    "sdef": 80,
    "spd": 101
   },
   "growth": {
    "hp": 38.5,
    "patk": 2.16,
    "matk": 10.74,
    "pdef": 4.46,
    "mdef": 5.55,
    "satk": 13.23,
    "sdef": 5.39,
    "spd": 3.06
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
   "shopPrice": 1584,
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
    "hp": 486,
    "patk": 157,
    "matk": 35,
    "pdef": 60,
    "mdef": 63,
    "satk": 137,
    "sdef": 63,
    "spd": 92
   },
   "growth": {
    "hp": 31.08,
    "patk": 13.73,
    "matk": 2.02,
    "pdef": 3.88,
    "mdef": 4.05,
    "satk": 10.31,
    "sdef": 4.05,
    "spd": 2.95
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
