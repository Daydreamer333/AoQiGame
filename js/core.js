/*
 * 微光驯灵录 - 规则内核
 * 无依赖；浏览器里挂到 window.AQ，Node 里可以 require。
 *
 * 规则口径见 RULES.md。这里只负责数据、战斗和养成计算，不碰 DOM。
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AQ = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 基础常量
  // ---------------------------------------------------------------------------

  const VERSION = 1;
  const SAVE_KEY = 'weiguang_xunling_save_v1';
  const STAT_KEYS = ['hp', 'patk', 'matk', 'pdef', 'mdef', 'satk', 'sdef', 'spd'];
  const LEARN_KEYS = ['hp', 'patk', 'matk', 'pdef', 'mdef', 'satk', 'sdef'];
  const STAT_LABEL = {
    hp: '生命', patk: '物攻', matk: '魔攻', pdef: '物防',
    mdef: '魔防', satk: '超攻', sdef: '超防', spd: '速度'
  };
  const ELEMENT_LABEL = { fire: '火', water: '水', grass: '草', light: '光', dark: '暗' };
  const ROLE_LABEL = { attacker: '输出', tank: '肉盾', support: '辅助', control: '控制', balance: '平衡' };
  const ATK_LABEL = { patk: '物攻', matk: '魔攻' };
  const ELEMENT_BEATS = {
    fire: ['grass'],
    grass: ['water'],
    water: ['fire'],
    light: ['dark'],
    dark: ['light']
  };
  const ELEMENT_COLOR = {
    fire: '#ff814b', water: '#4bb8ff', grass: '#77d66b',
    light: '#ffd76a', dark: '#b28cff'
  };
  // 经典精灵的原系别用于技能弹道/命中特效配色；五属性仍决定克制关系。
  const VFX_COLOR = {
    fire: '#ff7a45', water: '#4bb8ff', grass: '#7ed957', light: '#ffd76a', dark: '#b28cff',
    lightning: '#ffe066', wind: '#8fe3c2', ice: '#9fe8ff', earth: '#d6a35c', martial: '#ff9b6a',
    metal: '#b9c7d6', food: '#ffb35c', dragon: '#ffcf5a', normal: '#e8e1c8', psychic: '#d18cff'
  };

  const MAX_LEVEL_BASE = 50;
  const MAX_LEVEL_EVOLVED = 100;
  const MAX_STAR = 5;
  const MAX_SKILL = 5;
  const MAX_TALENT = 100;
  const MAX_LEARNING_TOTAL = 510;
  const MAX_LEARNING_STAT = 255;
  const EVOLVE_LEVEL = 50;
  const EVOLVE_COST = { coins: 300, starDust: 2 };
  const MAX_BATTLE_STEPS = 600;
  const BOSS_SUPER_MULT = 2.5;
  const BOSS_NO_DAMAGE_SUPER_MULT = 2.2;
  const BOSS_SUPER_TANK_MULT = 0.8;

  // 经验果：小/大经验果按固定经验结算，满级经验果直接把精灵送到 Lv.100。
  // 数值按 100 级经验曲线设计：小果约等于关卡中后段一次出战经验，大果约五倍。
  const EXP_FRUIT_SMALL_EXP = 3000;
  const EXP_FRUIT_BIG_EXP = 15000;
  const EXP_FRUITS = [
    { id: 'small', name: '小经验果', exp: EXP_FRUIT_SMALL_EXP, glyph: '小', desc: '使用后增加 ' + EXP_FRUIT_SMALL_EXP.toLocaleString('en-US') + ' 经验。' },
    { id: 'big', name: '大经验果', exp: EXP_FRUIT_BIG_EXP, glyph: '大', desc: '使用后增加 ' + EXP_FRUIT_BIG_EXP.toLocaleString('en-US') + ' 经验。' },
    { id: 'max', name: '满级经验果', exp: 0, glyph: '满', desc: '直接升到 Lv.100；未进化的精灵会先在 50 级完成进化。' }
  ];
  const EXP_FRUIT_BY_ID = {};
  EXP_FRUITS.forEach(f => { EXP_FRUIT_BY_ID[f.id] = f; });

  const STAR_COST = {
    2: { coins: 100, starDust: 2 },
    3: { coins: 220, starDust: 3 },
    4: { coins: 380, starDust: 5 },
    5: { coins: 600, starDust: 8 }
  };
  const SKILL_COST = {
    2: { coins: 80, skillBook: 1 },
    3: { coins: 140, skillBook: 2 },
    4: { coins: 220, skillBook: 3 },
    5: { coins: 320, skillBook: 4 }
  };

  // ---------------------------------------------------------------------------
  // 阵型：可用格来自 2013-09 的阵型解析；效果数值是 Demo 数据
  // ---------------------------------------------------------------------------

  const FORMATION_ORDER = ['block', 'pdef', 'mage', 'phys', 'super', 'crit', 'dodge'];
  const FORMATIONS = {
    block: {
      key: 'block', name: '格挡阵', slots: [2, 4, 5, 6, 8],
      effectText: '格挡率 +10%', bonus: { block: 0.10 }
    },
    pdef: {
      key: 'pdef', name: '物防阵', slots: [1, 3, 4, 6, 8],
      effectText: '物防 +10%', bonus: { pdefPct: 0.10 }
    },
    mage: {
      key: 'mage', name: '魔攻阵', slots: [1, 4, 5, 6, 9],
      effectText: '魔攻 +10%', bonus: { matkPct: 0.10 }
    },
    phys: {
      key: 'phys', name: '物攻阵', slots: [1, 4, 5, 8, 9],
      effectText: '物攻 +10%', bonus: { patkPct: 0.10 }
    },
    super: {
      key: 'super', name: '超攻阵', slots: [1, 2, 3, 5, 8],
      effectText: '超攻 +10%', bonus: { satkPct: 0.10 }
    },
    crit: {
      key: 'crit', name: '暴击阵', slots: [2, 3, 4, 6, 7],
      effectText: '暴击率 +10%', bonus: { crit: 0.10 }
    },
    dodge: {
      key: 'dodge', name: '闪避阵', slots: [2, 4, 6, 7, 9],
      effectText: '闪避率 +10%', bonus: { dodge: 0.10 }
    }
  };

  // 九宫格在界面里的显示顺序（和早期截图一致）
  const GRID_ROWS = [[7, 4, 1], [8, 5, 2], [9, 6, 3]];
  const LANE_LABEL = ['上路', '中路', '下路'];

  const RARITY_ORDER = ['common', 'rare', 'epic'];
  const RARITY_INFO = {
    common: { label: '常见', statMult: 1.00, color: '#9cb2c4' },
    rare: { label: '稀有', statMult: 1.05, color: '#62d6e8' },
    epic: { label: '史诗', statMult: 1.10, color: '#f4c964' }
  };

  // ---------------------------------------------------------------------------
  // 天赋阶段、星神与学习力/天赋药水
  // ---------------------------------------------------------------------------

  const TALENT_TIERS = [
    { key: 'trash', name: '一无是处', min: 0 },
    { key: 'common', name: '十分常见', min: 20 },
    { key: 'uncommon', name: '百里挑一', min: 40 },
    { key: 'rare', name: '千载难逢', min: 55 },
    { key: 'peerless', name: '万众瞩目', min: 70 },
    { key: 'king', name: '王者无敌', min: 88 }
  ];
  const TALENT_TIER_MID = [10, 30, 47, 62, 78, 94];
  // 天赋改造每次金币一致；低阶段提升更大，高阶段更难。
  const TALENT_REROLL_COST = 100;
  const TALENT_REROLL_COSTS = [TALENT_REROLL_COST, TALENT_REROLL_COST, TALENT_REROLL_COST, TALENT_REROLL_COST, TALENT_REROLL_COST, TALENT_REROLL_COST];
  const TALENT_PITY_LIMIT = 5;
  const LEARNING_POTION_GAIN = 30;
  const PEERLESS_TALENT_FLOOR = 72;
  const KING_TALENT_FLOOR = 100;

  // 每只宠物 3 个星神槽：初始 1 个，Lv.15 / Lv.25 解锁剩下两个。
  const STAR_GOD_SLOT_LEVELS = [1, 15, 25];
  const STAR_GOD_DRAW_COST = 200;
  const STAR_GOD_TEN_DRAW_COST = 2000;
  // 星元数值：小星元 100、大星元 500；无敌星元恰好补满 Lv.1 星神到 Lv.3。
  const STAR_GOD_EXP_STEP = 500;
  const STAR_ESSENCES = [
    { id: 'small', name: '小星元', exp: 100, desc: '使用后增加 100 点星神经验。' },
    { id: 'big', name: '大星元', exp: 500, desc: '使用后增加 500 点星神经验。' },
    { id: 'invincible', name: '无敌星元', exp: STAR_GOD_EXP_STEP * 3, desc: '使用后增加 1,500 点星神经验，足以把 Lv.1 星神直接升到 Lv.3。' }
  ];
  const STAR_ESSENCE_BY_ID = {};
  STAR_ESSENCES.forEach(e => { STAR_ESSENCE_BY_ID[e.id] = e; });
  // 星神馆猎取结果：紫色星神 70% / 大星元 25% / 无敌星元 5%，概率依次降低。
  const STAR_GOD_HUNT_TABLE = [
    { kind: 'starGod', rate: 0.70, label: '紫色星神' },
    { kind: 'essence', essenceId: 'big', rate: 0.25, label: '大星元' },
    { kind: 'essence', essenceId: 'invincible', rate: 0.05, label: '无敌星元' }
  ];

  // 星愿扭蛋屋：单抽/十连金币、星愿徽章与兑换所。无保底、无概率递增。
  // GACHA_POOL 是扭蛋概率的唯一数据源：weight 合计 10000 = 100%，每抽独立结算。
  const GACHA_SINGLE_COST = 50;
  const GACHA_TEN_COST = 450;
  const GACHA_BADGES_PER_PULL = 1;
  const GACHA_GRAND_COST = 120;
  const GACHA_POOL = [
    { id: 'pet_epic', group: 'pet', kind: 'pet', rarity: 'epic', weight: 10, count: 1, name: '史诗宠物' },
    { id: 'pet_rare', group: 'pet', kind: 'pet', rarity: 'rare', weight: 40, count: 1, name: '稀有宠物' },
    { id: 'pet_common', group: 'pet', kind: 'pet', rarity: 'common', weight: 100, count: 1, name: '常见宠物' },
    { id: 'star_god', group: 'starGod', kind: 'starGod', weight: 450, count: 1, name: '紫色星神' },
    { id: 'essence_small', group: 'essence', kind: 'essence', essenceId: 'small', weight: 1400, count: 2, name: '小星元' },
    { id: 'essence_big', group: 'essence', kind: 'essence', essenceId: 'big', weight: 500, count: 1, name: '大星元' },
    { id: 'essence_invincible', group: 'essence', kind: 'essence', essenceId: 'invincible', weight: 100, count: 1, name: '无敌星元' },
    { id: 'fruit_small', group: 'item', kind: 'expFruit', fruitId: 'small', weight: 1600, count: 3, name: '小经验果' },
    { id: 'fruit_big', group: 'item', kind: 'expFruit', fruitId: 'big', weight: 800, count: 1, name: '大经验果' },
    { id: 'potion_learning', group: 'item', kind: 'potion', potionId: 'learningPotion', weight: 400, count: 1, name: '学习力药水' },
    { id: 'potion_peerless', group: 'item', kind: 'potion', potionId: 'peerlessPotion', weight: 180, count: 1, name: '万众瞩目药' },
    { id: 'potion_king', group: 'item', kind: 'potion', potionId: 'kingPotion', weight: 20, count: 1, name: '王者无敌药' },
    { id: 'coin_30', group: 'coins', kind: 'coins', weight: 2200, count: 30, name: '金币' },
    { id: 'coin_58', group: 'coins', kind: 'coins', weight: 1400, count: 58, name: '金币' },
    { id: 'coin_88', group: 'coins', kind: 'coins', weight: 600, count: 88, name: '金币' },
    { id: 'coin_188', group: 'coins', kind: 'coins', weight: 200, count: 188, name: '金币' }
  ];
  const GACHA_POOL_TOTAL_WEIGHT = GACHA_POOL.reduce((sum, entry) => sum + entry.weight, 0);
  const GACHA_GROUPS = [
    { id: 'pet', name: '宠物' },
    { id: 'starGod', name: '紫色星神' },
    { id: 'essence', name: '星元' },
    { id: 'item', name: '养成道具' },
    { id: 'coins', name: '金币' }
  ];
  const GACHA_DUPLICATE_BADGES = { common: 2, rare: 5, epic: 15 };
  const GACHA_EXCHANGE = [
    { id: 'grand', name: '星愿大奖', cost: GACHA_GRAND_COST, kind: 'grand', petRarity: 'epic', godLevel: 3 },
    { id: 'rare-pet', name: '稀有伙伴自选', cost: 60, kind: 'pet', petRarity: 'rare' },
    { id: 'star-god', name: '紫色星神自选', cost: 40, kind: 'starGod', godLevel: 1 },
    { id: 'essence-big', name: '星元补给', cost: 20, kind: 'essence', essenceId: 'big', count: 2 }
  ];
  const GACHA_EXCHANGE_BY_ID = {};
 GACHA_EXCHANGE.forEach(entry => { GACHA_EXCHANGE_BY_ID[entry.id] = entry; });

  // 章节扫荡：通关整章后，每关每日可扫荡 10 次。次数按本地日历日重置。
  const SWEEP_DAILY_LIMIT = 10;
  const SWEEP_STEP_INTERVAL_MS = 800;

  function sweepChapterStageIds(chapterId) {
    return STAGES.filter(stage => stage.chapter === Number(chapterId)).map(stage => stage.id);
  }

  function isChapterCleared(state, chapterId) {
    const ids = sweepChapterStageIds(chapterId);
    const cleared = state && Array.isArray(state.cleared) ? state.cleared : [];
    return ids.length > 0 && ids.every(id => cleared.includes(id));
  }

  function sweepUsed(state, stageId, dayKey) {
    if (!state || !state.sweep || typeof state.sweep !== 'object') return 0;
    const today = dayKey == null ? signInDayKey(new Date()) : String(dayKey);
    if (state.sweep.date !== today || !state.sweep.used) return 0;
    return clamp(Math.floor(Number(state.sweep.used[String(stageId)]) || 0), 0, SWEEP_DAILY_LIMIT);
  }

  function sweepRemaining(state, stageId, dayKey) {
    return Math.max(0, SWEEP_DAILY_LIMIT - sweepUsed(state, stageId, dayKey));
  }

  function ensureSweepState(state, dayKey) {
    const today = dayKey == null ? signInDayKey(new Date()) : String(dayKey);
    if (!state || typeof state !== 'object') return { date: today, used: {} };
    if (!state.sweep || typeof state.sweep !== 'object' || state.sweep.date !== today) {
      state.sweep = { date: today, used: {} };
    }
    if (!state.sweep.used || typeof state.sweep.used !== 'object') state.sweep.used = {};
    Object.keys(state.sweep.used).forEach(key => {
      const n = clamp(Math.floor(Number(state.sweep.used[key]) || 0), 0, SWEEP_DAILY_LIMIT);
      if (n > 0) state.sweep.used[key] = n; else delete state.sweep.used[key];
    });
    return state.sweep;
  }

  function sweepChapterStatus(state, chapterId, dayKey) {
    const today = dayKey == null ? signInDayKey(new Date()) : String(dayKey);
    const stageList = STAGES.filter(stage => stage.chapter === Number(chapterId));
    const cleared = stageList.length > 0 && stageList.every(stage => (state.cleared || []).includes(stage.id));
    const stages = stageList.map(stage => {
      const used = sweepUsed(state, stage.id, today);
      return {
        stageId: stage.id, name: stage.name, isBossStage: !!stage.isBossStage,
        used, remaining: Math.max(0, SWEEP_DAILY_LIMIT - used)
      };
    });
    return {
      chapterId: Number(chapterId), cleared, limit: SWEEP_DAILY_LIMIT, stages,
      remaining: stages.length ? Math.min(...stages.map(stage => stage.remaining)) : 0
    };
  }

  // 扫荡一次单关：等同一次重复通关，发放重复奖励/稀有掉落/上阵精灵经验，但不改 cleared。
  // opts: { dayKey, rng } 仅用于测试/调用方固定日期与随机种子。
  function sweepStage(state, stageId, opts) {
    opts = opts || {};
    const id = Number(stageId);
    const stage = STAGE_BY_ID[id];
    if (!stage) return { ok: false, message: '关卡不存在' };
    if (!isChapterCleared(state, stage.chapter)) return { ok: false, message: '通关整章后才能扫荡' };
    const today = opts.dayKey == null ? signInDayKey(new Date()) : String(opts.dayKey);
    const used = sweepUsed(state, id, today);
    if (used >= SWEEP_DAILY_LIMIT) return { ok: false, message: '本关今日扫荡次数已用完' };
    ensureSweepState(state, today);
    state.sweep.used[String(id)] = used + 1;
    const grant = grantVictory(state, id, opts.rng);
    return Object.assign({
      ok: true, stageId: id, chapter: stage.chapter, used: used + 1,
      remaining: Math.max(0, SWEEP_DAILY_LIMIT - used - 1), dayKey: today
    }, grant);
  }


  // 1:1 采用 2014-03《奥奇传说紫色星神大全》截图中的 14 种紫色星神。
  // 统一最高 3 级；Lv.3 达到原版满级效果，Lv.1 / Lv.2 按满级值线性分配（整数四舍五入）。
  const STAR_GODS = [
    { id: 'longlife', name: '长生诀', effect: 'hp', maxBonus: 2000, maxLevel: 3, desc: 'Lv.3 满级：生命 +2,000。' },
    { id: 'glow', name: '荧光闪烁', effect: 'dodge', maxBonus: 0.12, maxLevel: 3, desc: 'Lv.3 满级：闪避率 +12%。' },
    { id: 'hundred', name: '百发百中', effect: 'hit', maxBonus: 0.24, maxLevel: 3, desc: 'Lv.3 满级：命中率 +24%。' },
    { id: 'body', name: '霸体', effect: 'block', maxBonus: 0.18, maxLevel: 3, desc: 'Lv.3 满级：格挡率 +18%。' },
    { id: 'lucky', name: '幸运到爆', effect: 'crit', maxBonus: 0.18, maxLevel: 3, desc: 'Lv.3 满级：暴击率 +18%。' },
    { id: 'warsaint', name: '战圣', effect: 'patk', maxBonus: 1050, maxLevel: 3, desc: 'Lv.3 满级：物攻 +1,050。' },
    { id: 'magicemp', name: '魔皇', effect: 'matk', maxBonus: 1050, maxLevel: 3, desc: 'Lv.3 满级：魔攻 +1,050。' },
    { id: 'starmoon', name: '星月辉煌', effect: 'satk', maxBonus: 1050, maxLevel: 3, desc: 'Lv.3 满级：超攻 +1,050。' },
    { id: 'aura', name: '霸气', effect: 'startRage', maxBonus: 40, maxLevel: 3, desc: 'Lv.3 满级：起始气势 +40。' },
    { id: 'immortalshield', name: '不朽神盾', effect: 'pdef', maxBonus: 950, maxLevel: 3, desc: 'Lv.3 满级：物防 +950。' },
    { id: 'taboo', name: '禁忌领域', effect: 'mdef', maxBonus: 950, maxLevel: 3, desc: 'Lv.3 满级：魔防 +950。' },
    { id: 'invincible', name: '无敌防御', effect: 'sdef', maxBonus: 950, maxLevel: 3, desc: 'Lv.3 满级：超防 +950。' },
    { id: 'unyielding', name: '刚武不屈', effect: 'critResist', maxBonus: 0.30, maxLevel: 3, desc: 'Lv.3 满级：防暴率 +30%。' },
    { id: 'worldbreaker', name: '破尽天下', effect: 'breakChance', maxBonus: 0.30, maxLevel: 3, desc: 'Lv.3 满级：破击率 +30%。' }
  ];
  const STAR_GOD_BY_ID = {};
  STAR_GODS.forEach(g => { STAR_GOD_BY_ID[g.id] = g; });

  function starGodValueAt(god, level) {
    if (!god) return 0;
    const lv = clamp(Math.floor(Number(level) || 1), 1, god.maxLevel);
    const raw = god.maxBonus * lv / god.maxLevel;
    return god.maxBonus < 1 ? Math.round(raw * 10000) / 10000 : Math.round(raw);
  }

  function emptyStarEssence() {
    const out = {};
    STAR_ESSENCES.forEach(e => { out[e.id] = 0; });
    return out;
  }

  function ensureStarEssenceState(state) {
    if (!state.starEssence || typeof state.starEssence !== 'object') state.starEssence = {};
    STAR_ESSENCES.forEach(e => {
      state.starEssence[e.id] = Math.max(0, Math.floor(Number(state.starEssence[e.id]) || 0));
    });
    return state.starEssence;
  }

  function addStarEssence(state, essenceId, count) {
    if (!STAR_ESSENCE_BY_ID[essenceId]) return false;
    ensureStarEssenceState(state);
    const n = Math.floor(Number(count) || 0);
    if (n <= 0) return false;
    state.starEssence[essenceId] += n;
    return true;
  }

  function starEssenceOwned(state, essenceId) {
    return Math.max(0, Math.floor(Number(state && state.starEssence && state.starEssence[essenceId]) || 0));
  }

  function emptyExpFruits() {
    const out = {};
    EXP_FRUITS.forEach(f => { out[f.id] = 0; });
    return out;
  }

  function ensureExpFruitState(state) {
    if (!state) return {};
    if (!state.expFruits || typeof state.expFruits !== 'object') state.expFruits = emptyExpFruits();
    EXP_FRUITS.forEach(f => {
      state.expFruits[f.id] = Math.max(0, Math.floor(Number(state.expFruits[f.id]) || 0));
    });
    return state.expFruits;
  }

  function addExpFruit(state, kind, count) {
    if (!EXP_FRUIT_BY_ID[kind]) return false;
    const n = Math.floor(Number(count) || 0);
    if (n <= 0) return false;
    ensureExpFruitState(state);
    state.expFruits[kind] += n;
    return true;
  }

  function expFruitOwned(state, kind) {
    return Math.max(0, Math.floor(Number(state && state.expFruits && state.expFruits[kind]) || 0));
  }

  // 每日签到：一轮七天，连续领取推进；缺失的日期不补签。奖励表是唯一数据源。
  const SIGN_IN_REWARDS = [
    { day: 1, rewards: { coins: 50 } },
    { day: 2, rewards: { coins: 100 } },
    { day: 3, rewards: { expFruit: { small: 1 } } },
    { day: 4, rewards: { coins: 150 } },
    { day: 5, rewards: { learningPotion: 1 } },
    { day: 6, rewards: { coins: 200 } },
    { day: 7, rewards: { expFruit: { big: 1 }, coins: 300 } }
  ];

  // 按设备本地日历取日期键，不能用 toISOString（那是 UTC 日期）。
  function signInDayKey(date) {
    const d = date instanceof Date ? date : new Date(date == null ? Date.now() : date);
    if (!(d instanceof Date) || !Number.isFinite(d.getTime())) return '';
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  // 日期差只按年月日计算，避免夏令时的 23/25 小时日和毫秒差造成漏签误判。
  function signInDayOrdinal(dayKey) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dayKey || ''));
    if (!m) return null;
    const year = Number(m[1]), month = Number(m[2]), day = Number(m[3]);
    const d = new Date(0);
    d.setUTCFullYear(year, month - 1, day);
    d.setUTCHours(0, 0, 0, 0);
    if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) return null;
    return Math.round(d.getTime() / 86400000);
  }

  function readDailySignIn(state) {
    const ds = state && state.dailySignIn;
    const lastDate = ds && typeof ds.lastDate === 'string' ? ds.lastDate : '';
    const streak = Math.floor(Number(ds && ds.streak) || 0);
    if (signInDayOrdinal(lastDate) === null || streak < 1 || streak > 7) return { lastDate: '', streak: 0 };
    return { lastDate, streak };
  }

  function ensureDailySignInState(state) {
    if (!state) return null;
    state.dailySignIn = readDailySignIn(state);
    return state.dailySignIn;
  }

  function signInDays(from, to) {
    const out = [];
    for (let i = from; i <= to; i++) out.push(i);
    return out;
  }

  // 纯查询：不改变存档。dayKey 省略时取本地今天，传字符串仅供测试/跨日调用。
  function signInStatus(state, dayKey) {
    const today = dayKey == null ? signInDayKey(new Date()) : String(dayKey);
    const todayOrd = signInDayOrdinal(today);
    if (todayOrd === null) {
      return { today, day: 1, canClaim: false, claimedToday: false, claimedDays: [], cycleComplete: false, blocked: true };
    }
    const ds = readDailySignIn(state);
    if (!ds.lastDate) {
      return { today, day: 1, canClaim: true, claimedToday: false, claimedDays: [], cycleComplete: false, blocked: false };
    }
    const diff = todayOrd - signInDayOrdinal(ds.lastDate);
    if (diff < 0) {
      return { today, day: ds.streak, canClaim: false, claimedToday: false, claimedDays: signInDays(1, ds.streak), cycleComplete: ds.streak === 7, blocked: true };
    }
    if (diff === 0) {
      return { today, day: ds.streak, canClaim: false, claimedToday: true, claimedDays: signInDays(1, ds.streak), cycleComplete: ds.streak === 7, blocked: false };
    }
    if (diff === 1) {
      if (ds.streak === 7) return { today, day: 1, canClaim: true, claimedToday: false, claimedDays: [], cycleComplete: false, blocked: false };
      return { today, day: ds.streak + 1, canClaim: true, claimedToday: false, claimedDays: signInDays(1, ds.streak), cycleComplete: false, blocked: false };
    }
    return { today, day: 1, canClaim: true, claimedToday: false, claimedDays: [], cycleComplete: false, blocked: false };
  }

  function claimSignIn(state, dayKey) {
    const status = signInStatus(state, dayKey);
    if (!status.canClaim) {
      let reason = 'unavailable', message = '暂时不能签到。';
      if (status.blocked) { reason = 'date-blocked'; message = '当前日期早于上次签到日期，暂时不能签到。'; }
      else if (status.claimedToday) { reason = 'already-claimed'; message = '今天已经签到过了，明天再来。'; }
      return { ok: false, reason, message, status };
    }
    const entry = SIGN_IN_REWARDS.find(item => item.day === status.day);
    if (!entry) return { ok: false, reason: 'unavailable', message: '签到奖励缺失。', status };
    const reward = entry.rewards;
    // 所有奖励落到原有资源字段与背包，经验果继续复用 addExpFruit。
    if (reward.coins) state.coins = Math.max(0, Math.floor(Number(state.coins) || 0)) + reward.coins;
    if (reward.learningPotion) state.learningPotion = Math.max(0, Math.floor(Number(state.learningPotion) || 0)) + reward.learningPotion;
    if (reward.expFruit) {
      ensureExpFruitState(state);
      EXP_FRUITS.forEach(f => { if (reward.expFruit[f.id]) addExpFruit(state, f.id, reward.expFruit[f.id]); });
    }
    state.dailySignIn = { lastDate: status.today, streak: status.day };
    return { ok: true, day: status.day, rewards: reward, status: signInStatus(state, status.today) };
  }

  function starGodExpNeeded(level) {
    return STAR_GOD_EXP_STEP * Math.max(1, Math.floor(Number(level) || 1));
  }

  function starGodBonuses(equipped) {
    const flat = {};
    STAT_KEYS.forEach(k => { flat[k] = 0; });
    const out = {
      flat,
      hitChance: 0, dodgeChance: 0, blockChance: 0, critChance: 0,
      critResist: 0, breakChance: 0, startRage: 0
    };
    (equipped || []).forEach(item => {
      if (!item || !item.id) return;
      const god = STAR_GOD_BY_ID[item.id];
      if (!god) return;
      const value = starGodValueAt(god, item.level);
      if (Object.prototype.hasOwnProperty.call(flat, god.effect)) flat[god.effect] += value;
      else if (god.effect === 'hit') out.hitChance += value;
      else if (god.effect === 'dodge') out.dodgeChance += value;
      else if (god.effect === 'block') out.blockChance += value;
      else if (god.effect === 'crit') out.critChance += value;
      else if (god.effect === 'critResist') out.critResist += value;
      else if (god.effect === 'breakChance') out.breakChance += value;
      else if (god.effect === 'startRage') out.startRage += value;
    });
    return out;
  }

  // 星神战力只看装配数量和等级：每份每级 +340，单个 Lv.3 = 1,020，三格满级共 3,060（约占总战力 15%）。
  // 与星神种类无关，因此任意三种不同的 Lv.3 星神都能达到同一个极限战力；
  // 命中、防暴、攻击、生命等效果仍照常进入战斗与面板，只是不再折算成不同的战力数值。
  const STAR_GOD_POWER_PER_LEVEL = 340;
  function starGodPowerBonus(equipped) {
    let total = 0;
    (equipped || []).forEach(item => {
      if (!item || !item.id) return;
      const god = STAR_GOD_BY_ID[item.id];
      if (!god) return;
      const level = clamp(Math.floor(Number(item.level) || 1), 1, god.maxLevel);
      total += level * STAR_GOD_POWER_PER_LEVEL;
    });
    return total;
  }

  function talentScore(petState) {
    if (!petState || !petState.talents) return 0;
    const sum = STAT_KEYS.reduce((s, k) => s + (Number(petState.talents[k]) || 0), 0);
    return Math.round(sum / STAT_KEYS.length);
  }

  function talentTierIndexForScore(score) {
    let idx = 0;
    TALENT_TIERS.forEach((t, i) => { if (score >= t.min) idx = i; });
    return idx;
  }

  function talentTierIndex(petState) {
    return talentTierIndexForScore(talentScore(petState));
  }

  function talentTierName(petState) {
    return TALENT_TIERS[talentTierIndex(petState)].name;
  }

  function initialTalents(petId, source, rarity) {
    let tierIndex;
    if (source === 'starter') tierIndex = 2;        // 百里挑一
    else if (source === 'boss') tierIndex = 3;      // 千载难逢
    else if (source === 'shop') tierIndex = rarity === 'epic' ? 3 : (rarity === 'rare' ? 2 : 1);
    else tierIndex = 1;                             // 小怪掉落：十分常见
    const mid = TALENT_TIER_MID[tierIndex];
    const offsets = [-7, -5, -3, -1, 1, 3, 5, 7];
    const rng = mulberry32(hashSeed('talent-' + petId + '-' + tierIndex));
    for (let i = offsets.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [offsets[i], offsets[j]] = [offsets[j], offsets[i]];
    }
    const talents = {};
    STAT_KEYS.forEach((k, i) => { talents[k] = clamp(mid + offsets[i], 0, 100); });
    return talents;
  }

  function rarityOf(petId) {
    return (PETS[petId] && PETS[petId].rarity) || 'common';
  }

  // ---------------------------------------------------------------------------
  // 经典名册：80 条奥奇传说早期精灵线（154 个形态）
  // 形态名、技能名与特效原文来自 100bt 早期图鉴页（见 js/classic_data.js 与 README/RULES）。
  // 数值、五属性映射与技能动作由本作规则适配；形态立绘位于 assets/pets/。
  // ---------------------------------------------------------------------------

  const CLASSIC = (typeof module === 'object' && module.exports && typeof require === 'function')
    ? require('./classic_data.js')
    : ((typeof globalThis !== 'undefined' ? globalThis : window).AQ_CLASSIC || null);
  if (!CLASSIC || !Array.isArray(CLASSIC.roster)) throw new Error('缺少 js/classic_data.js：请确认它在 core.js 之前加载。');

  const PETS = {};
  const PET_ORDER = [];
  const STARTERS = (CLASSIC.starters || ['kula', 'baobao', 'lanlan']).slice();
  const EXTRA_PET_IDS = [];
  const EXTRA_STAGE_UNLOCK_ORDER = [
    'huolima', 'lanbodi', 'miqilin', 'lingfeng', 'jifeng', 'lanyu',
    'luobotu', 'xiongmao', 'huahudie', 'mumu', 'huwang', 'xingge',
    'akalis', 'shenglong', 'shiwang', 'busixing', 'lanlong', 'chinian',
    'qinglong', 'zhuque', 'baihu', 'qilin', 'xuanwu', 'dishi'
  ];
  const EXTRA_SHOP_IDS = [];
  const STAGE_PET_UNLOCKS = {
    // 首通伙伴也随等级上限一起放宽：加入时接近当章推荐等级，方便直接轮换。
    1: { petId: 'taige', level: 12 },
    2: { petId: 'dangdang', level: 18 },
    4: { petId: 'sagu', level: 28 },
    8: { petId: 'xingchen', level: 66, evolved: true },
    10: { petId: 'xiaoyou', level: 84, evolved: true },
    12: { petId: 'faerma', level: 96, evolved: true }
  };

  (function buildClassicRoster() {
    CLASSIC.roster.forEach(spec => {
      const forms = spec.forms.map(f => Object.assign({}, f));
      const p = {
        id: spec.id,
        group: spec.group || '经典',
        name: spec.name,
        evolvedName: spec.evolvedName || spec.name,
        noEvolution: !!spec.noEvolution || forms.length < 2,
        element: spec.element,
        originElement: spec.originElement,
        specialty: spec.specialty || '',
        role: spec.role,
        baseRole: spec.baseRole || spec.role,
        atkType: spec.atkType,
        rarity: spec.rarity || 'common',
        motion: spec.motion || 'melee',
        vfx: spec.vfx || 'normal',
        flavor: spec.flavor || '',
        look: spec.look,
        base: spec.base,
        growth: spec.growth,
        learningPlan: spec.learningPlan,
        forms,
        chain: spec.chain || [],
        originEffects: spec.originEffects || null,
        art: spec.art || '',
        artEvolved: spec.artEvolved || '',
        sources: spec.sources || [],
        shopPrice: spec.shopPrice || 500,
        // 兼容旧调用点：默认取初始形态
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
      if (PETS[p.id]) throw new Error('重复的精灵 id: ' + p.id);
      PETS[p.id] = p;
      PET_ORDER.push(p.id);
      if (!STARTERS.includes(p.id)) EXTRA_PET_IDS.push(p.id);
    });
    if (PET_ORDER.length !== 80) throw new Error('经典名册数量应为 80 条精灵线，当前 ' + PET_ORDER.length);
    STARTERS.forEach(id => { if (!PETS[id]) throw new Error('初始伙伴不存在: ' + id); });
    EXTRA_STAGE_UNLOCK_ORDER.forEach(id => { if (!PETS[id]) throw new Error('首通伙伴不存在: ' + id); });
    PET_ORDER.forEach(id => {
      if (!STARTERS.includes(id) && !EXTRA_STAGE_UNLOCK_ORDER.includes(id) && !Object.values(STAGE_PET_UNLOCKS).some(u => u.petId === id)) {
        EXTRA_SHOP_IDS.push(id);
      }
    });
  })();

  // 敌方成长参数统一从定位生成：肉盾带生命/防御星神，物理输出带物攻，
  // 魔法输出/辅助/控制带魔攻或超攻。学习力按模板比例缩放，避免逐关手填 8 项。
  function scaledLearningFor(petId, fraction) {
    const plan = (PETS[petId] && PETS[petId].learningPlan) || {};
    const f = clamp(Number(fraction) || 0, 0, 1);
    const out = emptyLearning();
    LEARN_KEYS.forEach(k => {
      out[k] = Math.max(0, Math.round((Number(plan[k]) || 0) * f / 5) * 5);
    });
    return out;
  }

  function starGodLoadoutFor(petId, count, level) {
    const def = PETS[petId];
    if (!def) return [];
    const role = def.baseRole || def.role;
    let ids;
    if (role === 'tank') ids = ['longlife', 'immortalshield', 'taboo'];
    else if (role === 'support') ids = ['starmoon', 'magicemp', 'longlife'];
    else if (def.atkType === 'matk') ids = ['magicemp', 'starmoon', 'longlife'];
    else ids = ['warsaint', 'starmoon', 'longlife'];
    return ids.slice(0, clamp(Math.floor(count) || 0, 0, 3)).map(id => ({
      uid: 'enemy-' + petId + '-' + id,
      id,
      level: clamp(Math.floor(level) || 1, 1, 3)
    }));
  }

  // ---------------------------------------------------------------------------
  // 关卡：沿用原 36 关骨架，敌方换成 80 条经典精灵线；数值是 Demo 平衡数据
  // ---------------------------------------------------------------------------

  const STAGES = [
    {
      id: 1, chapter: 1, chapterName: '初火原野', name: '青芽草坡', recommended: 1,
      formation: 'block',
      enemies: [{ petId: 'ember', slot: 5, level: 1, scale: 0.55 }]
    },
    {
      id: 2, chapter: 1, chapterName: '初火原野', name: '溪谷双影', recommended: 3,
      formation: 'block',
      enemies: [
        { petId: 'cinder', slot: 2, level: 2, scale: 0.82 },
        { petId: 'bubble', slot: 5, level: 2, scale: 0.82 }
      ]
    },
    {
      id: 3, chapter: 1, chapterName: '初火原野', name: '岩台哨兵', recommended: 5,
      formation: 'phys',
      enemies: [
        { petId: 'cinder', slot: 4, level: 3, scale: 0.82 },
        { petId: 'ember', slot: 5, level: 3, scale: 0.82 },
        { petId: 'bubble', slot: 8, level: 2, scale: 0.82 }
      ]
    },
    {
      id: 4, chapter: 1, chapterName: '初火原野', name: '荒原追逐', recommended: 6,
      formation: 'crit',
      enemies: [
        { petId: 'thorn', slot: 2, level: 4, scale: 0.92 },
        { petId: 'ember', slot: 4, level: 4, scale: 0.92 },
        { petId: 'bubble', slot: 6, level: 3, scale: 0.92 }
      ]
    },
    {
      id: 5, chapter: 2, chapterName: '潮风峡湾', name: '潮声回廊', recommended: 7,
      formation: 'block',
      enemies: [
        { petId: 'tideguard', slot: 2, level: 5, scale: 0.94 },
        { petId: 'bubble', slot: 4, level: 5, scale: 0.94 },
        { petId: 'sprout', slot: 6, level: 4, scale: 0.94 },
        { petId: 'cinder', slot: 8, level: 4, scale: 0.94 }
      ]
    },
    {
      id: 6, chapter: 2, chapterName: '潮风峡湾', name: '风鳍守望', recommended: 9,
      formation: 'super',
      enemies: [
        { petId: 'cinder', slot: 2, level: 6, scale: 0.95 },
        { petId: 'tideguard', slot: 5, level: 6, scale: 0.95 },
        { petId: 'bubble', slot: 3, level: 5, scale: 0.95 },
        { petId: 'thorn', slot: 8, level: 5, scale: 0.95 }
      ]
    },
    {
      id: 7, chapter: 2, chapterName: '潮风峡湾', name: '流萤苔原', recommended: 10,
      formation: 'mage',
      enemies: [
        { petId: 'sprout', slot: 1, level: 7, scale: 0.97 },
        { petId: 'dawn', slot: 4, level: 6, scale: 0.97 },
        { petId: 'thorn', slot: 5, level: 6, scale: 0.97 },
        { petId: 'bubble', slot: 9, level: 6, scale: 0.97 }
      ]
    },
    {
      id: 8, chapter: 2, chapterName: '潮风峡湾', name: '晨星高台', recommended: 12,
      formation: 'crit',
      enemies: [
        { petId: 'dawn', slot: 2, level: 7, scale: 0.98 },
        { petId: 'shade', slot: 3, level: 7, scale: 0.98 },
        { petId: 'ember', slot: 4, level: 7, scale: 0.98 },
        { petId: 'cinder', slot: 6, level: 6, scale: 0.98 }
      ]
    },
    {
      id: 9, chapter: 3, chapterName: '暮影遗迹', name: '暮色石门', recommended: 14,
      formation: 'block',
      enemies: [
        { petId: 'shade', slot: 2, level: 8, scale: 0.97 },
        { petId: 'mira', slot: 4, level: 8, scale: 0.97 },
        { petId: 'cinder', slot: 6, level: 8, scale: 0.97 },
        { petId: 'bubble', slot: 8, level: 7, scale: 0.97 }
      ]
    },
    {
      id: 10, chapter: 3, chapterName: '暮影遗迹', name: '暗影回廊', recommended: 16,
      formation: 'dodge',
      enemies: [
        { petId: 'shade', slot: 2, level: 10, scale: 0.93 },
        { petId: 'mira', slot: 4, level: 9, scale: 0.93 },
        { petId: 'tideguard', slot: 6, level: 9, scale: 0.93 },
        { petId: 'thorn', slot: 7, level: 9, scale: 0.93 },
        { petId: 'dawn', slot: 9, level: 8, scale: 0.93 }
      ]
    },
    {
      id: 11, chapter: 3, chapterName: '暮影遗迹', name: '残月之台', recommended: 18,
      formation: 'crit',
      enemies: [
        { petId: 'mira', slot: 2, level: 11, scale: 0.95 },
        { petId: 'shade', slot: 3, level: 11, scale: 0.95 },
        { petId: 'dawn', slot: 4, level: 10, scale: 0.95 },
        { petId: 'tideguard', slot: 6, level: 10, scale: 0.95 },
        { petId: 'cinder', slot: 7, level: 10, scale: 0.95 }
      ]
    },
    {
      id: 12, chapter: 3, chapterName: '暮影遗迹', name: '星火之台', recommended: 20,
      formation: 'dodge',
      enemies: [
        { petId: 'cinder', slot: 2, level: 13, scale: 1.02 },
        { petId: 'tideguard', slot: 4, level: 13, scale: 1.02 },
        { petId: 'shade', slot: 6, level: 13, scale: 1.02 },
        { petId: 'mira', slot: 7, level: 12, scale: 1.02 },
        { petId: 'dawn', slot: 9, level: 12, scale: 1.02 }
      ]
    }
  ];

  // 第 1–12 关保留原关卡结构，敌方换成经典精灵；第 4 章起从完整名册抽取。
  const OLD_STAGE_PET_MAP = {
    ember: 'baobao', bubble: 'lanlan', sprout: 'mumu', cinder: 'sagu', tideguard: 'dangdang',
    thorn: 'jiachong', dawn: 'xingchen', shade: 'xiuer', mira: 'faerma'
  };
  STAGES.forEach(stage => {
    stage.enemies.forEach(e => { if (OLD_STAGE_PET_MAP[e.petId]) e.petId = OLD_STAGE_PET_MAP[e.petId]; });
  });

  // 第 1–3 章按“玩家把当关经验全部投入主力”的理论等级逐关抬高。
  // 第一章玩家上阵数量少，敌方等级压在 Lv.30 内：3 → 10 → 22 → 28。
  // 敌方不是白板：从前三章开始就带天赋、学习力与星神，并逐关线性加强。
  const EARLY_STAGE_LEVELS = [3, 10, 20, 26, 34, 44, 54, 64, 76, 84, 92, 98];
  STAGES.forEach(stage => {
    if (stage.id > 12) return;
    const i = stage.id;
    stage.recommended = EARLY_STAGE_LEVELS[i - 1];
    const talent = Math.min(100, Math.round(48 + (i - 1) * 1.6));
    const learningFraction = clamp(0.12 + (i - 1) * 0.04, 0.12, 0.55);
    const godCount = i <= 4 ? 1 : (i <= 8 ? 2 : 3);
    const godLevel = i <= 4 ? 1 : 2;
    const skillLevel = 1 + Math.floor((i - 1) / 6);
    stage.enemies.forEach(e => {
      e.level = stage.recommended;
      e.evolved = stage.recommended >= EVOLVE_LEVEL;
      e.talent = talent;
      e.learning = scaledLearningFor(e.petId, learningFraction);
      e.starGods = starGodLoadoutFor(e.petId, godCount, godLevel);
      e.skillLevel = skillLevel;
    });
  });

  // ---------------------------------------------------------------------------
  // 新章节：第 4-7 章，共 24 关。敌方队伍从完整名册中按定位抽取，关卡逐个变强。
  // ---------------------------------------------------------------------------

  (function buildHighStages() {
    const chapters = [
      {
        id: 4, name: '霜星高原', stageList: [
          ['霜线边哨', '高原边缘的哨塔亮起微光，寒气里藏着第一道考验。'],
          ['雪凇林道', '挂满霜凇的林道上，敌人的脚步声被雪放得很轻。'],
          ['冻风栈桥', '木板在风里轻响，站稳脚跟再往前。'],
          ['极光冰湖', '湖面倒映着极光，也倒映着即将出手的对手。'],
          ['白夜祭坛', '这里没有真正的夜，只有被祭坛照亮的雪。'],
          ['寒星主峰', '霜星高原的最高处，主峰守卫已经列阵。']
        ]
      },
      {
        id: 5, name: '苍穹回廊', stageList: [
          ['浮云阶', '石阶悬在云上，抬头只能看见更远的风。'],
          ['雷鼓云台', '云层深处传来鼓点，像雷霆在催促来者。'],
          ['风眼回廊', '回廊中央安静得反常，风都绕着这里走。'],
          ['群星栈道', '脚下是星，身旁也是星，别在光里迷路。'],
          ['天穹试炼', '试炼没有退路，只有越来越默契的对手。'],
          ['日轮机库', '旧日的日轮还在转动，机库守卫守在光里。']
        ]
      },
      {
        id: 6, name: '星海裂隙', stageList: [
          ['裂隙入口', '天空裂开一道细缝，星屑从缝隙里落下来。'],
          ['镜星海', '海面像一面镜子，每个倒影都在看着你。'],
          ['引力环带', '脚步变重了，但前方没有停下来的理由。'],
          ['陨星断层', '断裂的星岩漂浮着，每一块都写满旧日回声。'],
          ['幻星长廊', '长廊里的星星忽明忽暗，真假难辨。'],
          ['星核熔炉', '整片裂隙的热量都汇集在熔炉深处。']
        ]
      },
      {
        id: 7, name: '终焉星庭', stageList: [
          ['终焉门廊', '门廊尽头是最后一章，门内的星光不再温柔。'],
          ['回响星海', '每一场战斗的回响，都在这里重新汇聚。'],
          ['万灵长阶', '长阶上站着无数熟悉的身影，它们曾与你并肩。'],
          ['星庭回廊', '星庭的回廊没有尽头，只有不断出现的守卫。'],
          ['王座前庭', '王座已近在眼前，最后的守卫守在门前。'],
          ['星陨王座', '所有星光汇聚于此。击败王座守卫，完成这段旅程。']
        ]
      }
    ];
    // 前三章结束理论满级；第 4 章起敌我等级都按 Lv.100 结算，靠天赋/学习力/星神继续拔高。
    const recs = new Array(24).fill(MAX_LEVEL_EVOLVED);
    const formationCycle = ['pdef', 'phys', 'mage', 'super', 'crit', 'dodge'];
    const pool = PET_ORDER.filter(id => !STARTERS.includes(id));
    const roleKey = id => PETS[id].baseRole || PETS[id].role;
    const rolePool = {
      attacker: pool.filter(id => roleKey(id) === 'attacker'),
      tank: pool.filter(id => roleKey(id) === 'tank'),
      support: pool.filter(id => roleKey(id) === 'support'),
      control: pool.filter(id => roleKey(id) === 'control')
    };
    function pick(poolArr, start, count) {
      const out = [];
      for (let i = 0; i < count; i++) out.push(poolArr[(start + i) % poolArr.length]);
      return out;
    }
    let n = 0;
    chapters.forEach(ch => {
      ch.stageList.forEach(([name, blurb], localIndex) => {
        const id = 13 + n;
        const rec = recs[n];
        const formationKey = formationCycle[n % formationCycle.length];
        const slots = FORMATIONS[formationKey].slots.slice().sort((a, b) => a - b);
        const attackers = pick(rolePool.attacker, n * 2, 2);
        const tank = pick(rolePool.tank, n, 1)[0];
        const support = pick(rolePool.support, n * 2, 1)[0];
        const control = pick(rolePool.control, n * 2, 1)[0];
        const team = [tank, attackers[0], attackers[1], support, control];
        // 中后期成长分四段：满级后先补天赋/学习力，再到星神，最后几章全部拉满。
        let enemyTalent, enemyLearning, enemyGodCount, enemyGodLevel, enemySkillLevel, enemyScale;
        if (id <= 18) {
          enemyTalent = 65 + (id - 13) * 3;
          enemyLearning = 0.55 + (id - 13) * 0.025;
          enemyGodCount = 2; enemyGodLevel = 2; enemySkillLevel = 2; enemyScale = 0.72;
        } else if (id <= 24) {
          enemyTalent = Math.round(82 + (id - 19) * 2.4);
          enemyLearning = 0.72 + (id - 19) * 0.025;
          enemyGodCount = 3; enemyGodLevel = 2; enemySkillLevel = 3; enemyScale = 0.82;
        } else if (id <= 30) {
          enemyTalent = Math.min(100, 96 + (id - 25));
          enemyLearning = 0.88 + (id - 25) * 0.02;
          enemyGodCount = 3; enemyGodLevel = 3; enemySkillLevel = 4; enemyScale = 0.70;
        } else {
          enemyTalent = 100;
          enemyLearning = 1;
          enemyGodCount = 3; enemyGodLevel = 3; enemySkillLevel = MAX_SKILL; enemyScale = 0.80;
        }
        const rawEnemies = team.map((petId, i) => ({
          petId, slot: slots[i], level: rec, talent: enemyTalent,
          evolved: rec >= EVOLVE_LEVEL, skillLevel: enemySkillLevel,
          learning: scaledLearningFor(petId, enemyLearning),
          starGods: starGodLoadoutFor(petId, enemyGodCount, enemyGodLevel),
          scale: enemyScale
        }));
        const enemies = rawEnemies;
        STAGES.push({
          id, chapter: ch.id, chapterName: ch.name, name, blurb, recommended: rec,
          formation: formationKey, enemies
        });
        n++;
      });
    });

    EXTRA_STAGE_UNLOCK_ORDER.forEach((petId, i) => {
      const stage = STAGES.find(s => s.id === 13 + i);
      const level = clamp(stage.recommended - 2, 13, MAX_LEVEL_EVOLVED);
      STAGE_PET_UNLOCKS[13 + i] = {
        petId,
        level,
        evolved: level >= EVOLVE_LEVEL && !PETS[petId].noEvolution
      };
    });
  })();

  // ---------------------------------------------------------------------------
  // 章节首领：每章最后一关都是 Boss 关。
  // 七章章末全部是单形体 Boss：用 hpScale 撑起 5 打 1 的血量，并用
  // attackScale / 独立 superMult 补足单人行动次数少的问题。Boss 不再带随从。
  // 数值按三初始档自动推进到该关的典型养成校准：普通攻击只削血，
  // 超杀秒掉典型非肉盾；满养成肉盾再经 BOSS_SUPER_TANK_MULT 后能扛住一次。
  // ---------------------------------------------------------------------------

  (function applyBossStages() {
    const bossSpecs = {
      4: { petId: 'sagu', level: 24, evolved: false, talent: 55, learning: 0.20, gods: [1, 1], skillLevel: 1, hpScale: 1.8, attackScale: 2.40, superMult: 1.97, bossName: '荒原巨兽·撒古特', bossTitle: '第一章首领' },
      8: { petId: 'xiuer', level: 68, evolved: true, talent: 70, learning: 0.45, gods: [2, 2], skillLevel: 2, hpScale: 4.2, attackScale: 0.90, superMult: 1.76, bossName: '晨星守卫·修尔', bossTitle: '第二章首领' },
      12: { petId: 'faerma', level: 98, evolved: true, talent: 80, learning: 0.60, gods: [3, 2], skillLevel: 3, hpScale: 4.2, attackScale: 0.78, superMult: 1.37, bossName: '星火祭司·法尔玛', bossTitle: '第三章首领' },
      18: { petId: 'dangdang', level: 100, evolved: true, talent: 88, learning: 0.75, gods: [3, 2], skillLevel: 3, hpScale: 3.7, attackScale: 2.04, superMult: 1.23, bossName: '寒星领主·当当', bossTitle: '第四章首领' },
      24: { petId: 'guiwang', level: 100, evolved: true, talent: 94, learning: 0.88, gods: [3, 3], skillLevel: 4, hpScale: 4.0, attackScale: 0.52, superMult: 1.78, bossName: '日轮机皇·万圣鬼王', bossTitle: '第五章首领' },
      30: { petId: 'anying', level: 100, evolved: true, talent: 100, learning: 1, gods: [3, 3], skillLevel: 4, hpScale: 4.2, attackScale: 0.59, superMult: 1.77, bossName: '星海暗皇·暗影大帝', bossTitle: '第六章首领' },
      36: { petId: 'zhuque', level: 100, evolved: true, talent: 100, learning: 1, gods: [3, 3], skillLevel: MAX_SKILL, hpScale: 4.0, attackScale: 0.67, superMult: 1.65, bossName: '星陨之王·朱雀', bossTitle: '终章首领' }
    };
    Object.keys(bossSpecs).forEach(key => {
      const stageId = Number(key);
      const spec = bossSpecs[key];
      const stage = STAGES.find(s => s.id === stageId);
      const boss = {
        petId: spec.petId, slot: 5, level: spec.level, talent: spec.talent,
        evolved: !!spec.evolved, skillLevel: spec.skillLevel,
        attackScale: spec.attackScale, superMult: spec.superMult, hpScale: spec.hpScale, scale: 1,
        learning: scaledLearningFor(spec.petId, spec.learning),
        starGods: starGodLoadoutFor(spec.petId, spec.gods[0], spec.gods[1]),
        isBoss: true, bossName: spec.bossName, bossTitle: spec.bossTitle
      };
      stage.formation = 'block';
      stage.enemies = [boss];
      stage.isBossStage = true;
      stage.bossMode = 'solo';
    });
  })();

  const STAGE_BY_ID = {};
  STAGES.forEach(s => { STAGE_BY_ID[s.id] = s; });

  const STAGE_BLURB = {
    1: '原野边缘，一只迷路的小爆正在虚张声势。',
    2: '溪谷里传来两道脚印，撒古和小蓝挡在路中央。',
    3: '岩台上立着旧日的哨兵，它们不会主动让路。',
    4: '风里有东西在追着你，转身应战吧。',
    5: '潮声被走廊放大，水汽让每一步都变得沉重。',
    6: '风鳍的守望者守在崖口，注意同路结伴的敌人。',
    7: '流萤停在苔原上，像一场安静的试炼。',
    8: '高台离星星很近，星辰和修尔第一次并肩出现。',
    9: '暮色把石门压成一道细缝，暗影从里面涌出来。',
    10: '回廊里没有回声，只有越来越近的脚步声。',
    11: '残月照在石台上，这里已经是遗迹深处。',
    12: '星火台上的守卫守着通往高原的旧路，王座还在更远的星庭深处。'
  };
  STAGES.forEach(stage => { if (stage.blurb) STAGE_BLURB[stage.id] = stage.blurb; });

  // 战斗结束后上阵精灵自动领取的关卡经验。前三章依次投入后，总经验正好能把
  // 1 级精灵送到 100 级；之后各关继续提供更多经验，方便追赶新伙伴与商店契约。
  // 第一章结束只到 Lv.30（避免少量上阵宠物等级超前），后面两章再把总经验推到 Lv.100。
  const EARLY_STAGE_EXP = [1390, 2258, 2662, 2332, 8154, 12114, 16874, 22434, 28794, 28152, 28714, 23002];
  function stageExp(stageId) {
    const i = Number(stageId);
    if (!STAGE_BY_ID[i]) return 0;
    if (i <= 12) return EARLY_STAGE_EXP[i - 1];
    return Math.round(14000 + 1400 * (i - 12));
  }

  // 关卡奖励：所有数值为 Demo 自拟
  function stageRewards(stageId) {
    const i = Number(stageId);
    const stage = STAGE_BY_ID && STAGE_BY_ID[i];
    const isBoss = !!(stage && stage.isBossStage);
    const essenceTier = Math.floor((i - 1) / 6);
    const repeatEssence = {
      small: 1 + essenceTier + (isBoss ? 2 : 0),
      big: Math.floor(i / 12) + (isBoss ? 1 : 0),
      invincible: (isBoss && i >= 18) ? 1 + Math.floor(i / 36) : 0
    };
    // 经验果是掉落道具：普通关以小心果为主，Boss 关额外给大经验果；
    // 满级经验果只进入 Boss 的稀有掉落池，不在这里固定发放。
    const repeatFruit = {
      small: 1 + Math.floor((i - 1) / 6) + (isBoss ? 3 : 0),
      big: Math.floor(i / 9) + (isBoss ? 1 : 0),
      max: 0
    };
    const base = {
      coins: Math.round(40 + 18 * i + 0.6 * i * i),
      learningPotion: 1 + Math.floor(i / 8),
      starEssence: repeatEssence,
      expFruit: repeatFruit
    };
    const firstBonus = {
      coins: Math.round(base.coins * 0.65),
      learningPotion: 1 + Math.floor(i / 6),
      peerlessPotion: 0,
      kingPotion: 0,
      starEssence: {
        small: Math.ceil(repeatEssence.small * 0.5),
        big: repeatEssence.big > 0 ? Math.max(1, Math.floor(repeatEssence.big * 0.5)) : 0,
        invincible: repeatEssence.invincible
      },
      expFruit: {
        small: Math.ceil(repeatFruit.small * 0.5),
        big: repeatFruit.big > 0 ? Math.max(1, Math.floor(repeatFruit.big * 0.5)) : 0,
        max: 0
      }
    };
    if (isBoss) {
      // 首领首通必掉 1 瓶万众瞩目药；第 30/36 关再各给 1 瓶王者无敌药。
      firstBonus.peerlessPotion += 1;
      if (i >= 30) firstBonus.kingPotion += 1;
    }
    return {
      repeat: base,
      first: {
        coins: base.coins + firstBonus.coins,
        learningPotion: base.learningPotion + firstBonus.learningPotion,
        peerlessPotion: firstBonus.peerlessPotion,
        kingPotion: firstBonus.kingPotion,
        starEssence: {
          small: repeatEssence.small + firstBonus.starEssence.small,
          big: repeatEssence.big + firstBonus.starEssence.big,
          invincible: repeatEssence.invincible + firstBonus.starEssence.invincible
        },
        expFruit: {
          small: repeatFruit.small + firstBonus.expFruit.small,
          big: repeatFruit.big + firstBonus.expFruit.big,
          max: 0
        }
      }
    };
  }

  const SHOP_ITEMS = [
    { key: 'learning', name: '学习力药水', desc: '让一只宠物的学习力上限 +30（最高 510）。', price: 120, kind: 'item', resource: 'learningPotion' }
  ].concat(STARTERS.map(id => ({
    key: 'contract-' + id,
    name: PETS[id].name + '契约',
    desc: '与另一位初始伙伴签订契约，直接加入队伍。',
    price: 350,
    kind: 'pet',
    petId: id
  }))).concat(EXTRA_SHOP_IDS.map(id => {
    const p = PETS[id];
    return {
      key: 'contract-' + id,
      name: p.name + '契约',
      desc: '在星庭旅途中遇见的伙伴。签下契约后直接加入队伍。',
      price: p.shopPrice,
      kind: 'pet',
      petId: id
    };
  }));

  // ---------------------------------------------------------------------------
  // 确定性随机与基础工具
  // ---------------------------------------------------------------------------

  function mulberry32(seed) {
    let a = (Number(seed) || 1) >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(input) {
    const str = String(input);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function round(v) { return Math.round(v); }
  function pct(v) { return Math.round(v * 100) + '%'; }
  function laneOf(slot) { return (Number(slot) - 1) % 3; }
  function rowOf(slot) { return Math.floor((Number(slot) - 1) / 3); }
  function emptyLearning() {
    const o = {};
    LEARN_KEYS.forEach(k => { o[k] = 0; });
    return o;
  }
  function learningTotal(learning) {
    if (!learning) return 0;
    return LEARN_KEYS.reduce((sum, k) => sum + (Number(learning[k]) || 0), 0);
  }
  function elementMultiplier(attacker, defender) {
    const beats = ELEMENT_BEATS[attacker] || [];
    if (beats.includes(defender)) return 1.5;
    const reverse = ELEMENT_BEATS[defender] || [];
    if (reverse.includes(attacker)) return 0.75;
    return 1;
  }

  // ---------------------------------------------------------------------------
  // 面板计算
  // ---------------------------------------------------------------------------

  function expNeeded(level) {
    return Math.round(60 + 8 * level + 0.4 * level * level);
  }
  function maxLevelFor(petState) {
    return MAX_LEVEL_EVOLVED;
  }
  function starMultiplier(star) { return 1 + 0.08 * (clamp(star, 1, MAX_STAR) - 1); }
  function talentMultiplier(talent) { return 1 + 0.004 * clamp(talent, 0, MAX_TALENT); }
  function evolutionMultiplier(petId, evolved) {
    const def = PETS[petId];
    return (evolved || (def && def.noEvolution)) ? 1.35 : 1;
  }
  function skillMultiplier(skillLevel) { return 1 + 0.10 * (clamp(skillLevel, 1, MAX_SKILL) - 1); }

  function computeStats(petId, g) {
    const def = PETS[petId];
    if (!def) throw new Error('未知精灵: ' + petId);
    g = g || {};
    const level = clamp(Number(g.level) || 1, 1, maxLevelFor({ petId, evolved: !!g.evolved }));
    const evoMul = evolutionMultiplier(petId, !!g.evolved);
    const scale = g.scale == null ? 1 : Number(g.scale);
    const attackScale = g.attackScale == null ? 1 : Math.max(0, Number(g.attackScale) || 0);
    const hpScale = g.hpScale == null ? 1 : Math.max(0, Number(g.hpScale) || 0);
    const starBonuses = starGodBonuses(g.starGods);
    const out = {};
    STAT_KEYS.forEach(k => {
      // 天赋按八项分别生效；旧存档没有 talents 时退回到单值 talent。
      const talentValue = g.talents ? clamp(Number(g.talents[k]) || 0, 0, 100) : clamp(Number(g.talent) || 0, 0, 100);
      const raw = (def.base[k] + def.growth[k] * (level - 1)) * (1 + 0.004 * talentValue) * evoMul * scale + (starBonuses.flat[k] || 0);
      const learn = LEARN_KEYS.includes(k) ? Number(g.learning && g.learning[k]) || 0 : 0;
      const value = raw + learn;
      out[k] = Math.max(1, Math.round(k === 'hp' && hpScale !== 1 ? value * hpScale : value));
    });
    if (attackScale !== 1) {
      out.patk = Math.max(1, Math.round(out.patk * attackScale));
      out.matk = Math.max(1, Math.round(out.matk * attackScale));
      out.satk = Math.max(1, Math.round(out.satk * attackScale));
    }
    return out;
  }

  function powerOfStats(stats) {
    return Math.round(
      stats.hp * 0.25 +
      stats.patk + stats.matk + stats.satk +
      (stats.pdef + stats.mdef + stats.sdef) * 0.6 +
      stats.spd * 2
    );
  }

  // 满配战力占比：等级 50% + 天赋 20%（基础面板整体 ×0.43）、学习力 15%（×6）、星神 15%（每级 340）。
  // 面板数值已按官方参考量级（如诺亚满天赋超攻 14,328）放大，所以基础系数从 1.33 收到 0.43，保持总量约 2 万。
  // 等级与天赋本来约为 2.5:1，同乘一个系数即可保持 50:20。
  const POWER_BASE_SCALE = 0.43;
  const LEARNING_POWER_SCALE = 6;
  function combinePower(basePower, learnPower, godPower) {
    return Math.round(
      basePower * POWER_BASE_SCALE +
      (learnPower - basePower) * LEARNING_POWER_SCALE +
      (godPower || 0)
    );
  }

  // ---------------------------------------------------------------------------
  // 技能与战斗内核 v2：通用动作系统
  // ---------------------------------------------------------------------------
  // 每个技能由 actions 数组描述，动作类型包括 damage / heal / shield / buff /
  // debuff / dot / stun / seal / confuse / rage / cleanse。被动由 triggers
  // (start / turnStart / afterNormal / afterSuper / onDamaged / onDeath) 与 flags
  // (revive / damageCap / absorb / thorns / immuneNegative / lethalSave) 组成。
  // 目标选择器：laneFront / laneAll / allEnemies / randomEnemy / lowestHpEnemy /
  // enemyRow / self / allAllies / laneAllies / lowestHpAllies / randomAlly /
  // otherAllies / hitTarget。
  // ---------------------------------------------------------------------------

  function formOf(petId, evolved) {
    const def = PETS[petId];
    if (!def) return null;
    if (!def.forms || !def.forms.length) return null;
    return def.forms[evolved ? def.forms.length - 1 : 0];
  }

  function petFormIndex(petState) {
    if (!petState) return 0;
    const def = PETS[petState.petId];
    if (!def || !def.forms || !def.forms.length) return 0;
    if (petState.evolved) return def.forms.length - 1;
    return 0;
  }

  function petDisplayName(petId, evolved) {
    const f = formOf(petId, evolved);
    return f ? f.name : (PETS[petId] ? PETS[petId].name : '');
  }

  function skillDef(petId, evolved) {
    const f = formOf(petId, evolved);
    return f ? { normalName: f.normalName, superName: f.superName, passiveName: f.passiveName } : { normalName: '', superName: '', passiveName: '' };
  }

  function skillOf(petId, evolved) {
    return formOf(petId, evolved);
  }

  function petArt(petId, evolved) {
    const def = PETS[petId];
    if (!def) return '';
    return evolved && def.artEvolved ? def.artEvolved : def.art;
  }

  function passiveOf(unit) {
    const form = formOf(unit.petId, unit.evolved);
    return (form && form.passiveOp) || {};
  }

  function passiveFlags(unit) {
    const p = passiveOf(unit);
    return p.flags || {};
  }

  function makeBattleUnit(side, id, member) {
    const def = PETS[member.petId];
    if (!def) throw new Error('未知精灵: ' + member.petId);
    const evolved = !!member.evolved;
    const form = formOf(member.petId, evolved) || def.forms[0];
    const statOpts = {
      level: member.level || 1,
      talents: member.talents || null,
      talent: member.talent || 0,
      evolved,
      learning: member.learning,
      scale: member.scale == null ? 1 : member.scale,
      attackScale: member.attackScale == null ? 1 : member.attackScale,
      hpScale: member.hpScale == null ? 1 : member.hpScale,
      starGods: member.starGods || []
    };
    const stats = computeStats(member.petId, statOpts);
    // 战力要拆开算：等级/天赋基础 ×1.33、学习力增量 ×6、星神按数量/等级单独加。
    const statsNoGods = computeStats(member.petId, { ...statOpts, starGods: [] });
    const statsNoGodsNoLearn = computeStats(member.petId, { ...statOpts, starGods: [], learning: {} });
    const godBonuses = starGodBonuses(member.starGods || []);
    const godPower = starGodPowerBonus(member.starGods || []);
    return {
      id, side,
      petId: member.petId,
      slot: Number(member.slot),
      lane: laneOf(member.slot),
      name: member.bossName || form.name,
      isBoss: !!member.isBoss,
      superMult: member.superMult == null ? null : Number(member.superMult),
      level: Number(member.level) || 1,
      star: Number(member.star) || 1,
      evolved,
      // 技能升级已取消：己方永远按技能 1 级结算；敌方保留内部技能等级作为关卡难度。
      skillLevel: side === 'player' ? 1 : (Number(member.skillLevel) || 1),
      element: def.element,
      originElement: def.originElement || '',
      group: def.group || '',
      specialty: def.specialty || '',
      tags: (form.tags || []).slice(),
      role: def.role,
      baseRole: def.baseRole || def.role,
      atkType: def.atkType,
      motion: def.motion || 'melee',
      vfx: def.vfx || 'normal',
      ...stats,
      statsNoGods,
      statsNoGodsNoLearn,
      power: combinePower(powerOfStats(statsNoGodsNoLearn), powerOfStats(statsNoGods), godPower),
      starGodPowerBonus: godPower,
      maxHp: stats.hp,
      hp: stats.hp,
      rage: clamp(50 + (godBonuses.startRage || 0), 0, 100),
      shield: 0,
      stun: 0,
      seal: 0,
      confuse: 0,
      alive: true,
      critChance: 0.05 + godBonuses.critChance,
      dodgeChance: godBonuses.dodgeChance,
      blockChance: godBonuses.blockChance,
      hitChance: godBonuses.hitChance,
      critResist: godBonuses.critResist,
      breakChance: godBonuses.breakChance,
      buffs: [],
      dots: [],
      counters: {},
      states: {},
      flags: {
        lethalSaveUsed: false,
        firstHitUsed: false,
        reviveUsed: false,
        onDeathDone: false,
        undefeatedUsed: false,
        warBloodConverted: 0
      }
    };
  }

  function applyFormationBonus(unit, formation) {
    const b = formation.bonus || {};
    if (b.pdefPct) unit.pdef = Math.round(unit.pdef * (1 + b.pdefPct));
    if (b.matkPct) unit.matk = Math.round(unit.matk * (1 + b.matkPct));
    if (b.patkPct) unit.patk = Math.round(unit.patk * (1 + b.patkPct));
    if (b.satkPct) unit.satk = Math.round(unit.satk * (1 + b.satkPct));
    if (b.crit) unit.critChance = Math.round((unit.critChance + b.crit) * 10000) / 10000;
    if (b.dodge) unit.dodgeChance = Math.round((unit.dodgeChance + b.dodge) * 10000) / 10000;
    if (b.block) unit.blockChance = Math.round((unit.blockChance + b.block) * 10000) / 10000;
  }

  // 带阵型加成计算某个养成状态的面板/战力（不会修改原始宠物状态）
  function statsWithFormation(petId, petState, formationKey) {
    const stats = computeStats(petId, petState);
    const u = {
      ...stats,
      critChance: 0.05 + (petState.formationCrit || 0),
      dodgeChance: 0, blockChance: 0
    };
    const f = FORMATIONS[formationKey];
    if (f) applyFormationBonus(u, f);
    return u;
  }

  function powerWithFormation(petId, petState, formationKey) {
    // 阵型加成后：基础（等级+天赋）整体 ×1.33，学习力增量 ×6，星神按数量/等级固定计入。
    const noGod = { ...petState, starGods: [] };
    const withLearn = powerOfStats(statsWithFormation(petId, noGod, formationKey));
    const noLearn = powerOfStats(statsWithFormation(petId, { ...noGod, learning: {} }, formationKey));
    return combinePower(noLearn, withLearn, starGodPowerBonus(petState.starGods || []));
  }

  function validateTeamSetup(sideSetup, sideName) {
    if (!sideSetup || !FORMATIONS[sideSetup.formation]) throw new Error(sideName + '阵型无效');
    const f = FORMATIONS[sideSetup.formation];
    const members = sideSetup.members || [];
    if (members.length > 5) throw new Error(sideName + '最多 5 只精灵');
    const slots = new Set();
    members.forEach(m => {
      const slot = Number(m.slot);
      if (!f.slots.includes(slot)) throw new Error(sideName + '精灵位置 ' + m.slot + ' 不在 ' + f.name + ' 的可用格中');
      if (slots.has(slot)) throw new Error(sideName + '位置 ' + slot + ' 重复');
      slots.add(slot);
      if (!PETS[m.petId]) throw new Error('未知精灵: ' + m.petId);
    });
  }

  // 返回目标的查找顺序：先同路，再按“下打中、中打上、上打中”的转路规则，最后是剩余一路。
  function laneSearchOrder(lane) {
    if (lane === 0) return [0, 1, 2]; // 上 -> 中 -> 下
    if (lane === 1) return [1, 0, 2]; // 中 -> 上 -> 下
    return [2, 1, 0];                 // 下 -> 中 -> 上
  }

  function pickLaneTarget(actor, enemies) {
    for (const lane of laneSearchOrder(actor.lane)) {
      const cands = enemies.filter(u => u.alive && u.lane === lane).sort((a, b) => a.slot - b.slot);
      if (cands.length) return cands[0];
    }
    return null;
  }

  function pickLaneGroup(actor, enemies) {
    for (const lane of laneSearchOrder(actor.lane)) {
      const cands = enemies.filter(u => u.alive && u.lane === lane).sort((a, b) => a.slot - b.slot);
      if (cands.length) return cands;
    }
    return [];
  }

  function pickLowestHpEnemy(enemies) {
    return enemies.filter(u => u.alive).sort((a, b) => {
      const ra = a.hp / a.maxHp, rb = b.hp / b.maxHp;
      if (Math.abs(ra - rb) > 1e-9) return ra - rb;
      return a.slot - b.slot;
    })[0] || null;
  }

  /*
   * setup = {
   *   player: { formation: 'block', members: [{petId, slot, level, talent, evolved, learning, skillLevel}] },
   *   enemy:  { formation: 'block', members: [...] }
   * }
   * options.noRandom: 测试用，关闭闪避/格挡/暴击判定与概率触发。
   */
  function simulateBattle(setup, seed, options) {
    options = options || {};
    validateTeamSetup(setup.player, '我方');
    validateTeamSetup(setup.enemy, '敌方');
    const rng = mulberry32(seed == null ? 1 : seed);
    const noRandom = !!options.noRandom;

    const sides = {
      player: { formation: FORMATIONS[setup.player.formation], units: [], order: [], ptr: 0, totalSpeed: 0, initialTotalSpeed: 0, totalPower: 0 },
      enemy: { formation: FORMATIONS[setup.enemy.formation], units: [], order: [], ptr: 0, totalSpeed: 0, initialTotalSpeed: 0, totalPower: 0 }
    };

    function other(side) { return side === 'player' ? 'enemy' : 'player'; }
    function living(side) { return sides[side].units.filter(u => u.alive); }
    function livingCount(side) { return living(side).length; }
    function unitsOf(side) { return sides[side].units; }
    function opponents(side) { return unitsOf(other(side)); }

    function chanceOk(chance) {
      if (chance == null || chance >= 1) return true;
      if (chance <= 0) return false;
      if (noRandom) return false;
      return rng() < chance;
    }

    // 有效属性：基础面板 + 增益/减益（pct 与 flat 叠加）。
    function eff(unit, stat) {
      const base = Number(unit[stat]) || 0;
      let pct = 0, flat = 0;
      const buffs = unit.buffs || [];
      for (let i = 0; i < buffs.length; i++) {
        const b = buffs[i];
        if (b.stat === stat || b.stat === 'all') { pct += b.pct || 0; flat += b.flat || 0; }
      }
      return base * (1 + pct) + flat;
    }
    function buffSum(unit, stat) {
      let sum = 0;
      const buffs = unit.buffs || [];
      for (let i = 0; i < buffs.length; i++) if (buffs[i].stat === stat) sum += (buffs[i].pct || 0);
      return sum;
    }
    function hasBuff(unit, key) {
      return (unit.buffs || []).some(b => b.key === key || (b.tag && b.tag === key) || b.stat === key || (b.key && b.key.indexOf(':' + key + ':') >= 0));
    }
    function hasState(unit, key) {
      return !!(unit && unit.states && unit.states[key]);
    }
    function countAlive(side, predicate) {
      return living(side).filter(predicate).length;
    }

    function condOk(cond, actor, target) {
      if (!cond) return true;
      if (cond.allyElement && living(actor.side).filter(u => u.element === cond.allyElement).length < (cond.min || 1)) return false;
      if (cond.allyOrigin && living(actor.side).filter(u => u.originElement === cond.allyOrigin).length < (cond.min || 1)) return false;
      if (cond.allyTeam && living(actor.side).filter(u => u.group === cond.allyTeam).length < (cond.min || 1)) return false;
      if (cond.enemyElement && !living(other(actor.side)).some(u => u.element === cond.enemyElement)) return false;
      if (cond.enemyOrigin && !living(other(actor.side)).some(u => u.originElement === cond.enemyOrigin)) return false;
      if (cond.enemyTeam && !living(other(actor.side)).some(u => u.group === cond.enemyTeam)) return false;
      if (cond.allyTag && countAlive(actor.side, u => (u.tags || []).indexOf(cond.allyTag) >= 0) < (cond.min || 1)) return false;
      if (cond.enemyTag && !living(other(actor.side)).some(u => (u.tags || []).indexOf(cond.enemyTag) >= 0)) return false;
      if (cond.enemySpecialty && !living(other(actor.side)).some(u => u.specialty === cond.enemySpecialty)) return false;
      if (cond.selfState && !hasState(actor, cond.selfState)) return false;
      if (cond.targetState && (!target || !hasState(target, cond.targetState))) return false;
      if (cond.selfOnlyAlive && living(actor.side).length !== 1) return false;
      if (cond.allyCountAtLeast && living(actor.side).length < cond.allyCountAtLeast) return false;
      if (cond.enemyCountAtLeast && living(other(actor.side)).length < cond.enemyCountAtLeast) return false;
      if (cond.selfHpBelow != null && actor.hp / actor.maxHp >= cond.selfHpBelow) return false;
      if (cond.targetHpBelow != null && (!target || target.hp / target.maxHp >= cond.targetHpBelow)) return false;
      if (cond.hasBuff && !hasBuff(actor, cond.hasBuff)) return false;
      if (cond.targetHasDot && (!target || !(target.dots || []).length)) return false;
      if (cond.targetStatus === 'stun' && (!target || target.stun <= 0)) return false;
      if (cond.targetStatus === 'seal' && (!target || target.seal <= 0)) return false;
      return true;
    }
    function condMult(cond, actor, target) {
      if (!cond) return 1;
      if (cond.mult == null) return 1;
      return condOk(cond, actor, target) ? cond.mult : 1;
    }

    function snapshotAll() {
      const out = {};
      ['player', 'enemy'].forEach(side => {
        sides[side].units.forEach(u => {
          out[u.id] = { hp: u.hp, shield: u.shield, rage: u.rage, stun: u.stun, seal: u.seal, confuse: u.confuse, alive: u.alive };
        });
      });
      return out;
    }
    function buildStep(actor, kind, skillName, effects) {
      return { actorId: actor.id, side: actor.side, kind, skillName, effects, updates: snapshotAll() };
    }

    // ---------------------------------------------------------------------
    // 目标选择
    // ---------------------------------------------------------------------
    const ENEMY_SELECTORS = new Set(['laneFront', 'laneAll', 'allEnemies', 'randomEnemy', 'lowestHpEnemy', 'highestHpEnemy', 'enemyRow']);
    function shuffled(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    function resolveTargets(actor, selector, ctx) {
      selector = selector || 'laneFront';
      if (selector === 'hitTarget') {
        // 允许从已阵亡的命中目标身上复制增益（伤害结算后目标可能已死）。
        if (ctx && ctx.hitTarget) return [ctx.hitTarget];
        // 顶层动作里写 hitTarget 时，按“同路最靠前”的主目标处理。
        const sideForHit = ctx && ctx.confused ? actor.side : other(actor.side);
        let listForHit = living(sideForHit);
        if (ctx && ctx.confused) listForHit = listForHit.filter(u => u.id !== actor.id);
        const mainTarget = pickLaneTarget(actor, listForHit);
        return mainTarget ? [mainTarget] : [];
      }
      const enemySelector = ENEMY_SELECTORS.has(selector);
      let enemySide = other(actor.side);
      if (enemySelector && ctx && ctx.confused) enemySide = actor.side;
      let enemies = living(enemySide);
      if (enemySelector && ctx && ctx.confused) enemies = enemies.filter(u => u.id !== actor.id);
      if (enemySelector && ctx && ctx.confused && !enemies.length) enemies = [actor];
      const allies = living(actor.side);
      const count = ctx ? (ctx.count != null ? ctx.count : (ctx.actionCount != null ? ctx.actionCount : null)) : null;
      switch (selector) {
        case 'self': return [actor];
        case 'allEnemies': return enemies;
        case 'laneFront': { const t = pickLaneTarget(actor, enemies); return t ? [t] : []; }
        case 'laneAll': return pickLaneGroup(actor, enemies);
        case 'randomEnemy': {
          const n = count || (ctx && ctx.actionCount) || 1;
          return shuffled(enemies).slice(0, n);
        }
        case 'lowestHpEnemy': {
          const sorted = enemies.slice().sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp || a.slot - b.slot);
          return sorted.slice(0, count || 1);
        }
        case 'highestHpEnemy': {
          const sorted = enemies.slice().sort((a, b) => b.hp / b.maxHp - a.hp / a.maxHp || a.slot - b.slot);
          return sorted.slice(0, count || 1);
        }
        case 'enemyRow': {
          const t = pickLaneTarget(actor, enemies);
          if (!t) return [];
          const row = rowOf(t.slot);
          const list = enemies.filter(u => rowOf(u.slot) === row).sort((a, b) => a.slot - b.slot);
          return list.length ? list : pickLaneGroup(actor, enemies);
        }
        case 'allAllies': return allies;
        case 'laneAllies': return allies.filter(u => u.lane === actor.lane);
        case 'lowestHpAllies': {
          const sorted = allies.slice().sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp || a.slot - b.slot);
          return sorted.slice(0, count || 1);
        }
        case 'randomAlly': {
          const n = count || 1;
          return shuffled(allies).slice(0, n);
        }
        case 'otherAllies': return allies.filter(u => u.id !== actor.id);
        default: return [];
      }
    }
    function resolveActionTargets(actor, action, ctx, fallback) {
      let selector = action.target || fallback;
      if (action.targetIf && condOk(action.targetIf.cond, actor, null)) selector = action.targetIf.target || selector;
      let targets = resolveTargets(actor, selector, ctx);
      if (action.tagFilter) targets = targets.filter(t => (t.tags || []).indexOf(action.tagFilter) >= 0);
      return targets;
    }

    // ---------------------------------------------------------------------
    // 基础效果：治疗、护盾、气势、增益、持续伤害、控制
    // ---------------------------------------------------------------------
    function healUnit(source, target, rawAmount, effects) {
      if (!target.alive || target.hp <= 0) return 0;
      let amount = Math.round(rawAmount);
      const mult = (1 + buffSum(target, 'healTaken')) * (passiveFlags(target).healTakenMult || 1);
      amount = Math.round(amount * Math.max(0, mult));
      const before = target.hp;
      target.hp = Math.min(target.maxHp, target.hp + Math.max(0, amount));
      const actual = target.hp - before;
      if (actual > 0) effects.push({ t: 'heal', sourceId: source ? source.id : null, targetId: target.id, amount: actual, hpAfter: target.hp });
      return actual;
    }

    function addShield(target, rawAmount, effects) {
      if (!target.alive || target.isBoss) return;
      const add = Math.max(0, Math.round(rawAmount));
      if (!add) return;
      target.shield = Math.min(target.maxHp * 2, target.shield + add);
      effects.push({ t: 'shield', targetId: target.id, amount: add, shieldAfter: target.shield });
    }

    function addBuffRaw(target, stat, pct, flat, turns, key, tag, sourceId, effects) {
      const permanent = turns === 0;
      if (turns == null) turns = 2;
      if (passiveFlags(target).immuneNegative && (pct < 0 || flat < 0)) return;
      if (!permanent) {
        const same = (target.buffs || []).filter(b => b.key === key);
        // 由调用方处理 maxStacks；这里只推入。
      }
      target.buffs.push({ stat, pct: pct || 0, flat: flat || 0, turns: permanent ? 0 : turns, permanent, key: key || stat, tag: tag || null, sourceId: sourceId || null });
      if (effects) {
        effects.push({
          t: (pct < 0 || flat < 0) ? 'debuff' : 'buff', targetId: target.id, stat, pct: pct || 0, flat: flat || 0,
          turns: permanent ? 0 : turns, key: tag || key || stat
        });
      }
    }

    function applyBuffAction(actor, target, action, effects) {
      if (!target.alive) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      let spec = action;
      if (Array.isArray(action.oneOf) && action.oneOf.length) {
        spec = Object.assign({}, action, action.oneOf[noRandom ? 0 : Math.floor(rng() * action.oneOf.length)]);
      }
      let pct = spec.pct || 0;
      const flat = spec.flat || 0;
      if (action.perEnemySpecialty) {
        const count = living(other(actor.side)).filter(u => u.specialty === action.perEnemySpecialty.name).length;
        if (!count) return;
        pct = Math.min(action.perEnemySpecialty.maxPct == null ? Infinity : action.perEnemySpecialty.maxPct, count * action.perEnemySpecialty.pct);
      }
      if (action.perAllyOrigin) {
        const count = living(actor.side).filter(u => u.originElement === action.perAllyOrigin.origin).length;
        if (!count) return;
        pct = Math.min(action.perAllyOrigin.maxPct == null ? Infinity : action.perAllyOrigin.maxPct, count * action.perAllyOrigin.pct);
      }
      const stats = Array.isArray(spec.stat)
        ? spec.stat
        : (spec.stat === 'all'
          ? ['patk', 'matk', 'pdef', 'mdef', 'satk', 'sdef', 'spd']
          : [spec.stat || 'patk']);
      stats.forEach(stat => {
        const key = action.key || ((pct || 0) < 0 || flat < 0 ? 'down:' : 'up:') + stat + ':' + actor.id;
        const maxStacks = action.maxStacks || 0;
        let flatValue = flat;
        if (maxStacks > 0) {
          const same = target.buffs.filter(b => b.key === key);
          while (same.length >= maxStacks) {
            const oldest = same.shift();
            const idx = target.buffs.indexOf(oldest);
            if (idx >= 0) target.buffs.splice(idx, 1);
          }
        }
        if (action.flatCap != null) {
          const used = target.buffs.filter(b => b.key === key).reduce((sum, b) => sum + (b.flat || 0), 0);
          const allowed = action.flatCap - used;
          if (allowed <= 0) return;
          if (flatValue > allowed) flatValue = allowed;
        }
        addBuffRaw(target, stat, pct, flatValue, action.turns == null ? 2 : action.turns, key, action.tag || null, actor.id, effects);
      });
    }

    function applyDotAction(actor, target, action, effects) {
      if (!target.alive) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      if (passiveFlags(target).immuneNegative) return;
      let dmg;
      if (action.dmgByCounter) dmg = ((actor.counters && actor.counters[action.dmgByCounter.name]) || 0) * (action.dmgByCounter.per || 0);
      else if (action.dmg != null) dmg = action.dmg;
      else {
        const statKey = action.stat || 'satk';
        dmg = eff(actor, statKey) * (action.pctAtk == null ? 0.3 : action.pctAtk) * skillMultiplier(actor.skillLevel);
      }
      dmg = Math.max(1, Math.round(dmg));
      const turns = action.turns == null ? 2 : action.turns;
      const kind = action.kind || 'poison';
      // 同一来源同种持续伤害刷新，不叠加层数，避免数值失控。
      const existing = target.dots.find(d => d.kind === kind && d.sourceId === actor.id);
      if (existing) { existing.dmg = Math.max(existing.dmg, dmg); existing.turns = Math.max(existing.turns, turns); }
      else target.dots.push({ kind, dmg, turns, sourceId: actor.id, sourcePetId: actor.petId });
      effects.push({ t: 'dot', targetId: target.id, kind, amount: dmg, turns });
    }

    function applyStunAction(actor, target, action, effects) {
      if (!target.alive || passiveFlags(target).immuneNegative) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      const turns = Math.max(1, action.turns || 1);
      target.stun = Math.max(target.stun, turns);
      effects.push({ t: 'stun', targetId: target.id, turns: target.stun });
    }
    function applySealAction(actor, target, action, effects) {
      if (!target.alive || passiveFlags(target).immuneNegative) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      const turns = Math.max(1, action.turns || 1);
      target.seal = Math.max(target.seal, turns);
      effects.push({ t: 'seal', targetId: target.id, turns: target.seal });
    }
    function applyConfuseAction(actor, target, action, effects) {
      if (!target.alive || passiveFlags(target).immuneNegative) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      const turns = Math.max(1, action.turns || 1);
      target.confuse = Math.max(target.confuse, turns);
      effects.push({ t: 'confuse', targetId: target.id, turns: target.confuse });
    }
    function applyRageAction(actor, target, action, effects) {
      if (!target.alive) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      const amount = Math.round(action.amount || 0);
      const before = target.rage;
      target.rage = clamp(target.rage + amount, 0, 100);
      if (amount >= 0) effects.push({ t: 'rage', targetId: target.id, amount, rageAfter: target.rage });
      else effects.push({ t: 'rageDown', targetId: target.id, amount: -amount, rageAfter: target.rage });
      return target.rage - before;
    }
    function applyCleanseAction(actor, target, action, effects) {
      if (!target.alive) return;
      if (!condOk(action.cond, actor, target)) return;
      target.dots = [];
      target.stun = 0; target.seal = 0; target.confuse = 0;
      target.buffs = target.buffs.filter(b => !((b.pct || 0) < 0 || (b.flat || 0) < 0));
      effects.push({ t: 'cleanse', targetId: target.id });
    }

    // 吸收属性：按目标当前有效属性的百分比（或固定值）扣减目标并等量加给施法者。
    function applyStealAction(actor, target, action, effects) {
      if (!target.alive || !actor.alive) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      if (passiveFlags(target).immuneNegative) return;
      const stats = Array.isArray(action.stat) ? action.stat : [action.stat || 'patk'];
      stats.forEach(stat => {
        let amount = action.flat != null ? action.flat : eff(target, stat) * (action.pct == null ? 1 : action.pct);
        amount = Math.round(amount);
        if (!(amount > 0)) return;
        amount = Math.min(amount, Math.max(0, Math.round(eff(target, stat) - 1)));
        if (!(amount > 0)) return;
        const turns = action.turns == null ? 0 : action.turns;
        addBuffRaw(target, stat, 0, -amount, turns, 'steal-down:' + stat + ':' + actor.id, 'steal', actor.id, effects);
        addBuffRaw(actor, stat, 0, amount, turns, 'steal-up:' + stat + ':' + target.id, 'steal', actor.id, effects);
        effects.push({ t: 'steal', sourceId: actor.id, targetId: target.id, stat, amount });
      });
    }

    // 属性转化：把一项有效属性的一定比例转化为另一项属性的固定加成。
    function applyConvertAction(actor, target, action, effects) {
      if (!target.alive) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      const froms = Array.isArray(action.from) ? action.from : [action.from];
      const tos = Array.isArray(action.to) ? action.to : [action.to];
      let pct = action.pct;
      if (action.pctByCounter) {
        const count = (actor.counters && actor.counters[action.pctByCounter.name]) || 0;
        const values = action.pctByCounter.values || [];
        pct = values[Math.min(count, values.length - 1)] || 0;
      }
      if (!pct) return;
      const count = Math.max(froms.length, tos.length);
      for (let i = 0; i < count; i++) {
        const from = froms[froms.length === 1 ? 0 : i];
        const to = tos[tos.length === 1 ? 0 : i];
        if (!from || !to) continue;
        const amount = Math.round(eff(target, from) * pct);
        if (amount > 0) {
          addBuffRaw(target, to, 0, amount, action.turns == null ? 0 : action.turns, 'convert:' + from + ':' + to + ':' + actor.id, 'convert', actor.id, effects);
        }
      }
    }

    // 领悟/复制目标身上的全部正向增益。
    function applyCopyBuffAction(actor, target, action, effects) {
      if (!target) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      (target.buffs || []).forEach(b => {
        if (!((b.pct || 0) > 0 || (b.flat || 0) > 0)) return;
        addBuffRaw(actor, b.stat, b.pct || 0, b.flat || 0, b.turns, 'copy:' + b.key + ':' + target.id, 'copy', actor.id, effects);
      });
      effects.push({ t: 'buffCopy', sourceId: actor.id, targetId: target.id });
    }

    // 道具/状态标记：isActive 判定和 tickBuffs 中的回合衰减共用 unit.states。
    function applyStateAction(actor, target, action, ctx, effects) {
      if (!target || !target.alive) return false;
      if (!condOk(action.cond, actor, target)) return false;
      if (!chanceOk(action.chance)) return false;
      const existed = !!target.states[action.state];
      const state = Object.assign({}, action.data || {});
      state.turns = action.turns != null ? action.turns : (existed ? (target.states[action.state].turns || 0) : 0);
      if (action.stacks) {
        state.stacks = (existed ? (target.states[action.state].stacks || 1) : 0) + action.stacks;
        if (action.maxStacks) state.stacks = Math.min(action.maxStacks, state.stacks);
      }
      target.states[action.state] = existed ? Object.assign(target.states[action.state], state) : state;
      effects.push({
        t: 'state', targetId: target.id, state: action.state, label: action.label || action.state,
        turns: state.turns || 0, stacks: state.stacks || 1
      });
      if (!existed && action.then && action.then.length) runActions(actor, action.then, ctx, effects);
      return !existed;
    }

    function applyCounterAction(actor, target, action, ctx, effects) {
      if (!target.alive) return 0;
      if (!condOk(action.cond, actor, target)) return 0;
      if (!chanceOk(action.chance)) return 0;
      const before = target.counters[action.name] || 0;
      const max = action.max == null ? Infinity : action.max;
      const next = Math.max(0, Math.min(max, before + (action.amount == null ? 1 : action.amount)));
      target.counters[action.name] = next;
      effects.push({ t: 'counter', targetId: target.id, name: action.name, value: next, amount: next - before, label: action.label || action.name });
      if (next !== before && action.then && action.then.length) runActions(actor, action.then, ctx, effects);
      return next - before;
    }

    // 血量上限与当前血量一起提升（麒麟的叠加效果）。
    function applyGrowHpAction(actor, target, action, effects) {
      if (!target.alive) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      const key = action.key || 'growHp';
      const used = target.flags[key] || 0;
      if (action.maxStacks && used >= action.maxStacks) return;
      const add = Math.round(action.flat || 0);
      if (!(add > 0)) return;
      target.flags[key] = used + 1;
      target.maxHp += add;
      target.hp = Math.min(target.maxHp, target.hp + add);
      effects.push({ t: 'maxHp', targetId: target.id, amount: add, maxHpAfter: target.maxHp, hpAfter: target.hp });
    }

    // 吸收伤害的护盾池：接下来最多 amount 点伤害转为指定属性的永久加成。
    function applyAbsorbPoolAction(actor, target, action, effects) {
      if (!target.alive) return;
      if (!condOk(action.cond, actor, target)) return;
      if (!chanceOk(action.chance)) return;
      const amount = Math.max(0, Math.round(action.amount || 0));
      if (!amount) return;
      target.states.absorbPool = { remaining: amount, stat: action.stat || 'patk', turns: action.turns == null ? 0 : action.turns };
      effects.push({ t: 'absorbPool', targetId: target.id, amount, stat: action.stat || 'patk' });
    }

    // ---------------------------------------------------------------------
    // 伤害结算
    // ---------------------------------------------------------------------
    function processDeaths(ctx, effects) {
      let guard = 0;
      while (ctx.dead && ctx.dead.length && guard++ < 20) {
        const dead = ctx.dead.shift();
        if (dead.flags.onDeathDone) continue;
        dead.flags.onDeathDone = true;
        const p = passiveOf(dead);
        const onDeath = p.onDeath || (p.triggers && p.triggers.onDeath);
        if (onDeath && onDeath.length) {
          runActions(dead, onDeath, { ...ctx, noThorns: true, onDeathCtx: true }, effects);
        }
      }
    }

    function applyDamage(source, target, spec, ctx, effects) {
      spec = spec || {};
      ctx = ctx || {};
      const kind = ctx.kind || 'normal';
      const trueDmg = !!spec.trueDamage || kind === 'reflect' || kind === 'dot';
      const pf = passiveFlags(target);
      const elemMult = trueDmg ? 1 : elementMultiplier(source.element, target.element);
      const elementRelation = elemMult > 1 ? 'advantage' : (elemMult < 1 ? 'resist' : 'neutral');
      const skillLvScale = skillMultiplier(source.skillLevel);

      // 1) 闪避
      if (!trueDmg && source.atkType === 'patk' && hasBuff(target, 'physicalImmune')) {
        effects.push({
          t: 'damage', sourceId: source.id, targetId: target.id, amount: 0, hpLoss: 0, shieldLoss: 0,
          dodged: true, immune: true, blocked: false, crit: false, lethalSaved: false, revived: false, kind, element: 'neutral'
        });
        return { dodged: true, crit: false, blocked: false, hpLoss: 0, shieldLoss: 0, lethalSaved: false, revived: false, killed: false };
      }
      const canDodge = !trueDmg && !spec.cannotDodge && ctx.allowDodge !== false;
      if (canDodge && !noRandom) {
        const dodge = Math.max(0, eff(target, 'dodgeChance') - eff(source, 'hitChance'));
        if (rng() < dodge) {
          effects.push({
            t: 'damage', sourceId: source.id, targetId: target.id, amount: 0, hpLoss: 0, shieldLoss: 0,
            dodged: true, blocked: false, crit: false, lethalSaved: false, revived: false, kind, element: 'neutral'
          });
          return { dodged: true, crit: false, blocked: false, hpLoss: 0, shieldLoss: 0, lethalSaved: false, revived: false, killed: false };
        }
      }

      // 2) 基础伤害
      let statKey = spec.stat;
      if (!statKey) statKey = kind === 'super' ? 'satk' : (source.atkType === 'patk' ? 'patk' : 'matk');
      if (statKey === 'atk') statKey = source.atkType === 'patk' ? 'patk' : 'matk';
      const defKey = statKey === 'patk' ? 'pdef' : (statKey === 'matk' ? 'mdef' : 'sdef');
      const atkVal = Math.max(1, eff(source, statKey));
      const defVal = Math.max(1, eff(target, defKey));
      let raw;
      if (spec.fixed != null) raw = spec.fixed;
      else {
        raw = atkVal * (spec.mult == null ? 1 : spec.mult) * skillLvScale - defVal * 0.45 * (1 - (spec.ignoreDef || 0));
        if (spec.flat) raw += spec.flat;
      }
      let dmg = Math.max(1, raw);
      if (spec.chanceBonus && !trueDmg && chanceOk(spec.chanceBonus.chance)) dmg *= spec.chanceBonus.mult || 1.3;
      if (spec.scaleByCounter) {
        const count = (source.counters && source.counters[spec.scaleByCounter.name]) || 0;
        dmg *= 1 + (spec.scaleByCounter.per || 0) * count;
      }

      // 3) 伤害乘区
      if (!trueDmg) {
        dmg *= elemMult;
        dmg *= Math.max(0.1, 1 + buffSum(source, 'damage') - buffSum(target, 'damageReduce'));
        if (spec.bonusIf) dmg *= condMult(spec.bonusIf, source, target);
        if (spec.bonusVs) {
          const bs = spec.bonusVs;
          let ok = false;
          if (bs.status === 'stun') ok = target.stun > 0;
          else if (bs.status === 'seal') ok = target.seal > 0;
          else ok = (target.dots || []).some(d => d.kind === bs.status);
          if (ok) dmg *= bs.mult || 1;
        }
        if (spec.execute && target.hp / target.maxHp < spec.execute.threshold) dmg *= spec.execute.mult || 1;
        if (kind === 'super' && pf.superTakenMult) dmg *= pf.superTakenMult;
        if (kind === 'super' && source.isBoss) {
          dmg *= source.superMult == null ? BOSS_SUPER_MULT : source.superMult;
          if ((target.baseRole || target.role) === 'tank') dmg *= BOSS_SUPER_TANK_MULT;
        }
        if (spec.bonusIfTarget && condOk(spec.bonusIfTarget, source, target)) dmg *= spec.bonusIfTarget.mult || 1;
      }
      // 持续/状态减伤与吸收：战神·血脉、钢铁战甲、麒麟的定时吸收。
      if (target.states.warBlood) dmg *= 0.5;
      if (target.states.steelWill) dmg *= 0.5;
      let stateAbsorbed = 0;
      if (target.states.qilinAbsorb) {
        stateAbsorbed = dmg * (target.states.qilinAbsorb.pct || 0.3);
        dmg -= stateAbsorbed;
      }

      // 4) 吸收伤害并转化为属性
      let absorbed = 0;
      if (pf.absorb && !trueDmg) {
        absorbed = dmg * (pf.absorb.pct || 0);
        dmg -= absorbed;
      }

      // 5) 格挡 / 暴击
      let blocked = false, crit = false;
      if (!trueDmg && !noRandom) {
        if (!spec.cannotBlock && rng() < Math.max(0, eff(target, 'blockChance') - eff(source, 'breakChance'))) {
          blocked = true; dmg *= 0.5;
        }
        let critChance = eff(source, 'critChance') + (spec.critBonus || 0) - eff(target, 'critResist');
        if (spec.guaranteedCrit) critChance = 1;
        if (rng() < Math.max(0, critChance)) { crit = true; dmg *= 1.5; }
      }

      let amount = Math.max(1, Math.round(dmg));

      // 6) 首次受伤减伤
      let firstHitTriggered = false;
      if (!trueDmg && pf.firstHitMult && !target.flags.firstHitUsed) {
        amount = Math.max(1, Math.round(amount * pf.firstHitMult));
        firstHitTriggered = true;
      }

      // 7) 一击必杀（Boss 免疫）
      if (spec.instakill && !target.isBoss && !noRandom && rng() < spec.instakill) {
        amount = target.hp + target.shield;
        effects.push({ t: 'instakill', targetId: target.id });
      }

      // 8) 单次受伤上限
      if (pf.damageCap) amount = Math.min(amount, Math.max(1, Math.round(target.maxHp * pf.damageCap)));

      // 8.5) 定时吸收池（小炎“炎灭火舞”：吸收至多 2200 点伤害并转化为物攻）
      let absorbedByPool = 0;
      if (target.states.absorbPool && target.states.absorbPool.remaining > 0) {
        const pool = target.states.absorbPool;
        absorbedByPool = Math.min(amount, pool.remaining);
        amount -= absorbedByPool;
        pool.remaining -= absorbedByPool;
        if (absorbedByPool > 0) {
          addBuffRaw(target, pool.stat || 'patk', 0, absorbedByPool, 0, 'absorbPool:' + target.id, 'absorbPool', source.id, effects);
        }
        if (pool.remaining <= 0) delete target.states.absorbPool;
      }

      // 9) 护盾吸收
      const shieldLoss = Math.min(target.shield, amount);
      target.shield -= shieldLoss;
      let hpLoss = amount - shieldLoss;
      const hpBeforeLethal = target.hp;

      // 10) 免死 / 复活
      let lethalSaved = false, revived = false;
      let reviveHpPct = 1;
      if (hpLoss >= target.hp) {
        if (target.states.undefeated && !target.flags.undefeatedUsed) {
          target.flags.undefeatedUsed = true;
          target.hp = target.maxHp;
          target.alive = true;
          revived = true;
        } else if (pf.revive && !target.flags.reviveUsed) {
          target.flags.reviveUsed = true;
          target.hp = Math.max(1, Math.round(target.maxHp * (pf.revive.hpPct || 0.3)));
          target.alive = true;
          revived = true;
          reviveHpPct = pf.revive.hpPct || 0.3;
        } else if (pf.lethalSave && !target.flags.lethalSaveUsed) {
          target.flags.lethalSaveUsed = true;
          hpLoss = Math.max(0, target.hp - 1);
          target.hp = 1;
          target.alive = true;
          lethalSaved = true;
        } else {
          hpLoss = target.hp;
          target.hp = 0;
          target.alive = false;
        }
      } else {
        target.hp -= hpLoss;
      }

      if (hpLoss > 0 && firstHitTriggered) target.flags.firstHitUsed = true;

      // 被敌方的一次普通攻击/超杀命中后，目标 +25 气势（护盾全吸收也算命中；闪避不算）。
      if (target.alive && (ctx.kind === 'normal' || ctx.kind === 'super')) {
        target.rage = clamp(target.rage + 25, 0, 100);
      }

      effects.push({
        t: 'damage', sourceId: source.id, targetId: target.id, amount, hpLoss, shieldLoss,
        dodged: false, blocked, crit, lethalSaved, revived, kind, element: elementRelation
      });
      // 战果统计：伤害/承伤按实际扣掉的护盾与生命计，多段伤害逐次记作一次命中。
      const actualDamage = shieldLoss + Math.min(hpLoss, hpBeforeLethal);
      if (source.side !== target.side && source.battleStats && target.battleStats && actualDamage > 0) {
        source.battleStats.damageDealt += actualDamage;
        if (actualDamage > source.battleStats.maxHit) source.battleStats.maxHit = actualDamage;
        target.battleStats.damageTaken += actualDamage;
        if (!target.alive) source.battleStats.kills += 1;
      }
      if (lethalSaved) effects.push({ t: 'passive', unitId: target.id, text: '免死：保留 1 点生命' });
      if (revived) effects.push({ t: 'revive', targetId: target.id, hpAfter: target.hp, hpPct: reviveHpPct });

      // 11) 吸收转化
      if (absorbed > 0 && target.alive && pf.absorb) {
        const stat = pf.absorb.stat || 'patk';
        addBuffRaw(target, stat, 0, Math.round(absorbed), 0, 'absorb:' + stat + ':' + source.id, 'absorb', source.id, effects);
      }
      if (stateAbsorbed > 0 && target.alive) {
        addBuffRaw(target, 'patk', 0, Math.round(stateAbsorbed), 0, 'qilinAbsorb:' + source.id, 'qilinAbsorb', source.id, effects);
      }
      // 战神·血脉：实际损失的生命转为物攻，整场最多 8000。
      if (target.alive && target.states.warBlood && hpLoss > 0) {
        const cap = target.states.warBlood.convertCap || 8000;
        const used = target.flags.warBloodConverted || 0;
        const add = Math.min(hpLoss, Math.max(0, cap - used));
        if (add > 0) {
          target.flags.warBloodConverted = used + add;
          addBuffRaw(target, 'patk', 0, add, 0, 'warBlood:' + target.id, 'warBlood', target.id, effects);
        }
      }
      // 钢铁战甲：被攻击后回复自身生命（解析约 20% 最大生命）。
      if (target.alive && target.states.steelWill && (ctx.kind === 'normal' || ctx.kind === 'super')) {
        healUnit(target, target, target.maxHp * (target.states.steelWill.healPct || 0.2), effects);
      }

      // 12) 吸血
      const ls = (spec.lifesteal || 0) + buffSum(source, 'lifesteal');
      if (ls > 0 && source.alive && !revived) {
        healUnit(source, source, amount * ls, effects);
      }

      // 13) 反伤（真实伤害，不再触发反伤）
      if (target.alive && source.alive && !ctx.noThorns && !trueDmg) {
        let tp = 0;
        if (pf.thorns) tp += crit ? (pf.thorns.critPct || 0) : (pf.thorns.normalPct || 0);
        tp += buffSum(target, 'thorns');
        if (tp > 0) {
          const reflectDmg = Math.max(1, Math.round(amount * tp));
          applyDamage(target, source, { fixed: reflectDmg, trueDamage: true }, { ...ctx, kind: 'reflect', noThorns: true, allowDodge: false }, effects);
        }
      }

      // 14) 死亡登记
      if (!target.alive) {
        if (!ctx.dead) ctx.dead = [];
        ctx.dead.push(target);
      }

      // 15) 受击被动
      if (target.alive && !trueDmg && !ctx.onDamagedGuard) {
        const p = passiveOf(target);
        const onDamaged = p.onDamaged || (p.triggers && p.triggers.onDamaged);
        if (onDamaged && onDamaged.length) {
          runActions(target, onDamaged, { ...ctx, onDamagedGuard: true }, effects);
        }
      }

      return { dodged: false, crit, blocked, hpLoss, shieldLoss, lethalSaved, revived, killed: !target.alive, amount };
    }

    // ---------------------------------------------------------------------
    // 动作执行
    // ---------------------------------------------------------------------
    function runActions(actor, actions, ctx, effects) {
      if (!actions || !actions.length) return;
      for (let i = 0; i < actions.length; i++) {
        const action = actions[i];
        if (!action) continue;
        const actionCtx = { ...ctx, actionCount: action.count };
        switch (action.type) {
          case 'damage': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'laneFront');
            for (const target of targets) {
              if (!target.alive) continue;
              if (action.cond && !condOk(action.cond, actor, target)) continue;
              if (!chanceOk(action.chance)) continue;
              const hits = Math.max(1, action.hits || 1);
              let landed = 0;
              for (let h = 0; h < hits; h++) {
                if (!target.alive) break;
                if (action.cond && !condOk(action.cond, actor, target)) break;
                const res = applyDamage(actor, target, action, { ...actionCtx, kind: actionCtx.kind || 'normal' }, effects);
                if (!res.dodged) landed++;
              }
              if (landed > 0 && action.onHit && action.onHit.length) {
                runActions(actor, action.onHit, { ...actionCtx, hitTarget: target, kind: 'effect' }, effects);
              }
              if (landed > 0 && action.selfOnHit && action.selfOnHit.length) {
                runActions(actor, action.selfOnHit, { ...actionCtx, kind: 'effect' }, effects);
              }
            }
            break;
          }
          case 'heal': {
            if (!chanceOk(action.chance)) break;
            const targets = resolveActionTargets(actor, action, actionCtx, 'lowestHpAllies');
            targets.forEach(target => {
              if (!target.alive) return;
              if (action.cond && !condOk(action.cond, actor, target)) return;
              const amount = (action.flat || 0) + Math.max(1, eff(actor, action.stat || 'satk')) * (action.satkMult || 0) * skillMultiplier(actor.skillLevel) + target.maxHp * (action.hpPct || 0);
              healUnit(actor, target, amount, effects);
            });
            break;
          }
          case 'shield': {
            if (!chanceOk(action.chance)) break;
            const targets = resolveActionTargets(actor, action, actionCtx, 'self');
            targets.forEach(target => {
              if (!target.alive) return;
              if (action.cond && !condOk(action.cond, actor, target)) return;
              const amount = (action.flat || 0) + target.maxHp * (action.hpPct || 0) + Math.max(1, eff(actor, action.stat || 'satk')) * (action.satkMult || 0) * skillMultiplier(actor.skillLevel);
              addShield(target, amount, effects);
            });
            break;
          }
          case 'buff':
          case 'debuff': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'self');
            targets.forEach(target => applyBuffAction(actor, target, action, effects));
            break;
          }
          case 'dot': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'laneFront');
            targets.forEach(target => applyDotAction(actor, target, action, effects));
            break;
          }
          case 'stun': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'laneFront');
            targets.forEach(target => applyStunAction(actor, target, action, effects));
            break;
          }
          case 'seal': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'laneFront');
            targets.forEach(target => applySealAction(actor, target, action, effects));
            break;
          }
          case 'confuse': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'laneFront');
            targets.forEach(target => applyConfuseAction(actor, target, action, effects));
            break;
          }
          case 'rage': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'self');
            targets.forEach(target => applyRageAction(actor, target, action, effects));
            break;
          }
          case 'cleanse': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'self');
            targets.forEach(target => applyCleanseAction(actor, target, action, effects));
            break;
          }
          case 'steal': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'laneFront');
            targets.forEach(target => applyStealAction(actor, target, action, effects));
            break;
          }
          case 'convert': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'self');
            targets.forEach(target => applyConvertAction(actor, target, action, effects));
            break;
          }
          case 'copyBuff': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'laneFront');
            targets.forEach(target => applyCopyBuffAction(actor, target, action, effects));
            break;
          }
          case 'state': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'self');
            targets.forEach(target => applyStateAction(actor, target, action, actionCtx, effects));
            break;
          }
          case 'counter': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'self');
            targets.forEach(target => applyCounterAction(actor, target, action, actionCtx, effects));
            break;
          }
          case 'growHp': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'self');
            targets.forEach(target => applyGrowHpAction(actor, target, action, effects));
            break;
          }
          case 'absorbPool': {
            const targets = resolveActionTargets(actor, action, actionCtx, 'self');
            targets.forEach(target => applyAbsorbPoolAction(actor, target, action, effects));
            break;
          }
          default:
            break;
        }
        if (actionCtx.dead && actionCtx.dead.length) processDeaths(actionCtx, effects);
      }
    }

    function runPassive(actor, trigger, ctx, effects) {
      const p = passiveOf(actor);
      const actions = p[trigger] || (p.triggers && p.triggers[trigger]);
      if (actions && actions.length) runActions(actor, actions, ctx || {}, effects);
    }

    // ---------------------------------------------------------------------
    // 初始化：阵型、面板、开场被动
    // ---------------------------------------------------------------------
    ['player', 'enemy'].forEach(side => {
      const f = sides[side].formation;
      const members = side === 'player' ? setup.player.members : setup.enemy.members;
      const units = members.map((m, i) => makeBattleUnit(side, (side === 'player' ? 'p' : 'e') + i, m));
      units.forEach(u => {
        u.battleStats = { damageDealt: 0, damageTaken: 0, kills: 0, maxHit: 0 };
        if (!f.slots.includes(u.slot)) throw new Error('位置不合法');
        applyFormationBonus(u, f);
        const formPower = stats => {
          const s = { ...stats, critChance: u.critChance, dodgeChance: u.dodgeChance, blockChance: u.blockChance };
          applyFormationBonus(s, f);
          return powerOfStats(s);
        };
        u.power = combinePower(formPower(u.statsNoGodsNoLearn), formPower(u.statsNoGods), u.starGodPowerBonus || 0);
      });
      sides[side].units = units;
      sides[side].order = units.slice().sort((a, b) => a.slot - b.slot);
      sides[side].initialTotalSpeed = units.reduce((sum, u) => sum + u.spd, 0);
      sides[side].totalSpeed = sides[side].initialTotalSpeed;
      sides[side].totalPower = units.reduce((sum, u) => sum + u.power, 0);
    });

    // 开场被动（加气势、开场护盾、开场增益等）。放在快照之前，界面能直接看到。
    ['player', 'enemy'].forEach(side => {
      sides[side].units.forEach(u => {
        const initEffects = [];
        runPassive(u, 'start', { noThorns: true }, initEffects);
      });
    });

    const initialUnits = [];
    ['player', 'enemy'].forEach(side => {
      sides[side].units.forEach(u => initialUnits.push(clone(u)));
    });

    const firstSide = sides.player.initialTotalSpeed >= sides.enemy.initialTotalSpeed ? 'player' : 'enemy';

    // ---------------------------------------------------------------------
    // 回合循环
    // ---------------------------------------------------------------------
    const steps = [];
    let ended = false;
    let winner = null;
    let endReason = 'wipe';
    let guard = 0;

    // 一个「回合」= 双方所有存活精灵各按自己的攻击位（阵型队列顺序）行动一次。
    // 先手方先动，双方按攻击位交替取人；一方人数较少时不会提前回头多动。
    function buildRoundQueue() {
      const sidesInOrder = firstSide === 'player' ? [sides.player.order, sides.enemy.order] : [sides.enemy.order, sides.player.order];
      const queues = sidesInOrder.map(order => order.filter(u => u.alive));
      const roundQueue = [];
      const longest = Math.max(queues[0].length, queues[1].length);
      for (let i = 0; i < longest; i++) {
        if (queues[0][i]) roundQueue.push(queues[0][i]);
        if (queues[1][i]) roundQueue.push(queues[1][i]);
      }
      return roundQueue;
    }
    let roundQueue = [];
    let roundCursor = 0;

    function tickBuffs(unit) {
      if (unit.buffs && unit.buffs.length) {
        unit.buffs.forEach(b => { if (!b.permanent && b.turns > 0) b.turns -= 1; });
        unit.buffs = unit.buffs.filter(b => b.permanent || b.turns > 0);
      }
      if (unit.states) {
        Object.keys(unit.states).forEach(key => {
          const state = unit.states[key];
          if (state.turns > 0) {
            state.turns -= 1;
            if (state.turns <= 0) delete unit.states[key];
          }
        });
      }
    }

    while (guard++ < MAX_BATTLE_STEPS) {
      const pAlive = livingCount('player');
      const eAlive = livingCount('enemy');
      if (!pAlive || !eAlive) {
        ended = true;
        winner = pAlive ? 'player' : (eAlive ? 'enemy' : 'draw');
        break;
      }

      // 按本回合的攻击位队列取下一只；队列走完才开始新回合（重建存活队列）。
      if (roundCursor >= roundQueue.length) {
        roundQueue = buildRoundQueue();
        roundCursor = 0;
      }
      const actor = roundQueue[roundCursor++];
      if (!actor) {
        ended = true;
        winner = 'draw';
        break;
      }
      if (!actor.alive) continue; // 本回合开始后被击杀的精灵跳过
      const turnSide = actor.side;

      const enemySide = other(turnSide);
      const opposing = opponents(turnSide);
      const team = unitsOf(turnSide);
      const allies = unitsOf(turnSide).filter(u => u.alive);

      // 0) 持续伤害与回合开始被动
      const tickEffects = [];
      if (actor.dots && actor.dots.length) {
        const dotCtx = { kind: 'dot', allowDodge: false, noThorns: true, dead: [] };
        const dots = actor.dots.slice();
        for (const dot of dots) {
          if (!actor.alive) break;
          const src = sides.player.units.concat(sides.enemy.units).find(u => u.id === dot.sourceId) || actor;
          applyDamage(src, actor, { fixed: dot.dmg, trueDamage: true }, { ...dotCtx, kind: 'dot' }, tickEffects);
          dot.turns -= 1;
        }
        actor.dots = actor.dots.filter(d => d.turns > 0);
        if (dotCtx.dead.length) processDeaths(dotCtx, tickEffects);
      }
      if (actor.alive) {
        runPassive(actor, 'turnStart', { noThorns: true, dead: [] }, tickEffects);
      }
      if (tickEffects.length) steps.push(buildStep(actor, 'tick', '持续效果', tickEffects));
      if (!actor.alive) continue;

      // 1) 眩晕：跳过这一次行动，消耗 1 层
      if (actor.stun > 0) {
        actor.stun -= 1;
        tickBuffs(actor);
        steps.push(buildStep(actor, 'stunned', '眩晕', [{ t: 'stunSkip', targetId: actor.id }]));
        continue;
      }

      const sealed = actor.seal > 0;
      const isSuper = actor.rage >= 100 && !sealed;
      if (sealed) actor.seal -= 1;
      const confused = actor.confuse > 0;
      if (confused) actor.confuse -= 1;

      const effects = [];
      const form = formOf(actor.petId, actor.evolved) || PETS[actor.petId].forms[0];
      const skill = isSuper ? form.superOp : form.normalOp;
      const skillName = isSuper ? form.superName : form.normalName;
      const ctx = { kind: isSuper ? 'super' : 'normal', confused, dead: [], noThorns: false };
      let actions = (skill && skill.actions) ? skill.actions : [{ type: 'damage', target: 'laneFront', mult: 1 }];
      // Boss 超杀必须有伤害：当当等原本只有护盾/增益的超杀，额外补一段伤害并保留原有效果。
      if (isSuper && actor.isBoss && !actions.some(a => a.type === 'damage')) {
        actions = [{ type: 'damage', target: 'laneFront', mult: BOSS_NO_DAMAGE_SUPER_MULT }].concat(actions);
      }

      runActions(actor, actions, ctx, effects);
      if (ctx.dead && ctx.dead.length) processDeaths(ctx, effects);

      // 行动后的气势
      if (actor.alive) {
        if (isSuper) actor.rage = 0;
        else actor.rage = clamp(actor.rage + 25, 0, 100);
        // 普攻/超杀后的被动
        const afterTrigger = isSuper ? 'afterSuper' : 'afterNormal';
        const afterCtx = { noThorns: true, dead: [] };
        runPassive(actor, afterTrigger, afterCtx, effects);
        if (afterCtx.dead && afterCtx.dead.length) processDeaths(afterCtx, effects);
      }
      tickBuffs(actor);
      steps.push(buildStep(actor, isSuper ? 'super' : 'normal', skillName, effects));

      const pAfter = livingCount('player');
      const eAfter = livingCount('enemy');
      if (!pAfter || !eAfter) {
        ended = true;
        winner = pAfter ? 'player' : (eAfter ? 'enemy' : 'draw');
        break;
      }
    }

    if (!ended) {
      const pRatio = living('player').reduce((s, u) => s + u.hp / u.maxHp, 0);
      const eRatio = living('enemy').reduce((s, u) => s + u.hp / u.maxHp, 0);
      winner = pRatio > eRatio ? 'player' : (eRatio > pRatio ? 'enemy' : 'draw');
      endReason = 'timeout';
    }

    const finalUnits = [];
    ['player', 'enemy'].forEach(side => {
      sides[side].units.forEach(u => finalUnits.push({
        id: u.id, side: u.side, petId: u.petId, slot: u.slot, name: u.name,
        hp: u.hp, maxHp: u.maxHp, rage: u.rage, shield: u.shield, alive: u.alive,
        battleStats: { ...u.battleStats }
      }));
    });

    return {
      seed: seed == null ? 1 : seed,
      firstSide,
      speedTotals: { player: sides.player.initialTotalSpeed, enemy: sides.enemy.initialTotalSpeed },
      powerTotals: { player: sides.player.totalPower, enemy: sides.enemy.totalPower },
      initialUnits,
      steps,
      actions: steps.length,
      winner,
      endReason,
      finalUnits
    };
  }

  // 结算 MVP：综合贡献 = 有效伤害 + 有效承伤×0.35 + 击败×600 + 最高单次×0.25；
  // 同分先比伤害，再按站位顺序。只从优胜方的我方单位中选出。
  function battleMvp(sim) {
    if (!sim || !Array.isArray(sim.finalUnits)) return null;
    const initialById = {};
    (sim.initialUnits || []).forEach(u => { initialById[u.id] = u; });
    const nonNeg = n => Math.max(0, Number(n) || 0);
    const rows = sim.finalUnits.filter(u => u.side === 'player').map(u => {
      const raw = u.battleStats || {};
      const stats = {
        damageDealt: nonNeg(raw.damageDealt),
        damageTaken: nonNeg(raw.damageTaken),
        kills: nonNeg(raw.kills),
        maxHit: nonNeg(raw.maxHit)
      };
      const init = initialById[u.id] || {};
      return {
        unitId: u.id, slot: u.slot, petId: u.petId, name: init.name || u.name || '',
        evolved: !!init.evolved, level: init.level || 1, element: init.element || '',
        stats,
        score: stats.damageDealt + stats.damageTaken * 0.35 + stats.kills * 600 + stats.maxHit * 0.25
      };
    });
    if (!rows.length) return null;
    const totalDamage = rows.reduce((sum, row) => sum + row.stats.damageDealt, 0);
    rows.sort((a, b) => b.score - a.score || b.stats.damageDealt - a.stats.damageDealt || a.slot - b.slot);
    const mvp = rows[0];
    mvp.totalDamage = totalDamage;
    mvp.damageShare = totalDamage > 0 ? Math.round(mvp.stats.damageDealt / totalDamage * 100) : 0;
    return mvp;
  }

  // ---------------------------------------------------------------------------
  // 存档与养成
  // ---------------------------------------------------------------------------

  function newPetState(petId, level, opts) {
    const def = PETS[petId];
    opts = opts || {};
    const lvl = clamp(Number(level) || 1, 1, MAX_LEVEL_EVOLVED);
    const evolved = !def.noEvolution && (!!opts.evolved || lvl >= EVOLVE_LEVEL);
    const source = opts.source || 'normal';
    const talents = opts.talents
      ? STAT_KEYS.reduce((o, k) => { o[k] = clamp(Math.round(Number(opts.talents[k]) || 0), 0, 100); return o; }, {})
      : initialTalents(petId, source, def.rarity);
    return {
      petId,
      level: lvl,
      exp: 0,
      evolved,
      talents,
      talentPity: 0,
      // 初始不拉满学习力：新宠学习力上限为 0，靠学习力药水逐步提升。
      learning: emptyLearning(),
      learningCap: clamp(Number(opts.learningCap) || 0, 0, MAX_LEARNING_TOTAL),
      starGods: [null, null, null]
    };
  }

  function createGame(starterId) {
    if (!STARTERS.includes(starterId)) throw new Error('初始精灵无效');
    const state = {
      version: VERSION,
      coins: 100,
      learningPotion: 2,
      peerlessPotion: 0,
      kingPotion: 0,
      expFruits: emptyExpFruits(),
      starGods: [],
      starEssence: emptyStarEssence(),
      dailySignIn: { lastDate: '', streak: 0 },
      gacha: { badges: 0, pulls: 0 },
      sweep: { date: '', used: {} },
      pets: {},
      lineup: { formation: 'block', placements: {} },
      cleared: [],
      starterId,
      createdAt: Date.now()
    };
    state.pets[starterId] = newPetState(starterId, 1, { source: 'starter' });
    // 格挡阵 5 号格可用，居中且容易看见
    state.lineup.placements['5'] = starterId;
    return state;
  }

  function petPower(petId, petState) {
    const st = petState || {};
    const noGod = { ...st, starGods: [] };
    const noLearn = powerOfStats(computeStats(petId, { ...noGod, learning: {} }));
    const withLearn = powerOfStats(computeStats(petId, noGod));
    return combinePower(noLearn, withLearn, starGodPowerBonus(st.starGods || []));
  }

  // 极限战力：Lv.100、指定形态、八项天赋 100、510 学习力按推荐分配（最多两项各 255），
  // 三个星神槽装满 3 种不同的 Lv.3 星神（星神战力只按数量与等级计，与种类无关）。
  // 返回具体配置，界面据此把“怎么才能达到极限”说清楚（学习力不是七项全满）。
  const MAX_PET_POWER_CACHE = {};
  function maxPetPowerBuild(petId, evolved) {
    const def = PETS[petId];
    if (!def) return null;
    const formEvolved = evolved !== false || !!def.noEvolution;
    const cacheKey = petId + (formEvolved ? ':evolved' : ':base');
    if (MAX_PET_POWER_CACHE[cacheKey]) return MAX_PET_POWER_CACHE[cacheKey];
    const talents = {};
    STAT_KEYS.forEach(k => { talents[k] = 100; });
    const learning = {};
    LEARN_KEYS.forEach(k => { learning[k] = Number(def.learningPlan && def.learningPlan[k]) || 0; });
    const starGods = STAR_GODS.slice(0, 3).map(god => ({ id: god.id, level: god.maxLevel }));
    const baseOpts = { level: MAX_LEVEL_EVOLVED, evolved: formEvolved, talents, starGods: [] };
    const statPower = combinePower(
      powerOfStats(computeStats(petId, { ...baseOpts, learning: {} })),
      powerOfStats(computeStats(petId, { ...baseOpts, learning })),
      0
    );
    const godPower = starGodPowerBonus(starGods);
    const build = {
      power: statPower + godPower, statPower, godPower,
      level: MAX_LEVEL_EVOLVED, evolved: formEvolved,
      talents: { ...talents }, learning: { ...learning },
      starGods: starGods.map(g => ({ id: g.id, name: STAR_GOD_BY_ID[g.id].name, level: g.level }))
    };
    MAX_PET_POWER_CACHE[cacheKey] = build;
    return build;
  }
  function maxPetPower(petId, evolved) {
    const build = maxPetPowerBuild(petId, evolved);
    return build ? build.power : 0;
  }

  function lineupMembers(state) {
    const f = FORMATIONS[state.lineup.formation];
    return Object.keys(state.lineup.placements)
      .map(Number)
      .filter(slot => f.slots.includes(slot) && state.pets[state.lineup.placements[slot]])
      .sort((a, b) => a - b)
      .map(slot => {
        const petId = state.lineup.placements[slot];
        const p = state.pets[petId];
        return {
          petId, slot, level: p.level, exp: p.exp, skillLevel: 1,
          evolved: p.evolved, learning: { ...p.learning }, learningCap: p.learningCap,
          talents: p.talents ? { ...p.talents } : null, talent: p.talent || 0,
          starGods: (p.starGods || [null, null, null]).map(g => g ? { ...g } : null)
        };
      });
  }

  function lineupPower(state) {
    return lineupMembers(state).reduce((sum, m) => sum + powerWithFormation(m.petId, m, state.lineup.formation), 0);
  }

  function autoFillLineup(state) {
    const f = FORMATIONS[state.lineup.formation];
    const owned = Object.keys(state.pets).sort((a, b) => petPower(b, state.pets[b]) - petPower(a, state.pets[a]));
    const placements = {};
    f.slots.slice(0, Math.min(5, owned.length)).forEach((slot, i) => {
      placements[String(slot)] = owned[i];
    });
    state.lineup.placements = placements;
    return state;
  }

  function setFormation(state, key) {
    if (!FORMATIONS[key]) throw new Error('阵型无效');
    const oldSlots = Object.keys(state.lineup.placements)
      .map(Number).sort((a, b) => a - b);
    const petsInOrder = oldSlots.map(slot => state.lineup.placements[slot]).filter(Boolean);
    const newF = FORMATIONS[key];
    const placements = {};
    petsInOrder.slice(0, newF.slots.length).forEach((petId, i) => {
      placements[String(newF.slots[i])] = petId;
    });
    state.lineup.formation = key;
    state.lineup.placements = placements;
    return state;
  }

  function placePet(state, slot, petId) {
    const f = FORMATIONS[state.lineup.formation];
    slot = Number(slot);
    if (!f.slots.includes(slot)) return { ok: false, message: '这个格子不在当前阵型可用范围内' };
    if (!state.pets[petId]) return { ok: false, message: '还没有这只精灵' };
    for (const s of Object.keys(state.lineup.placements)) {
      if (state.lineup.placements[s] === petId) delete state.lineup.placements[s];
    }
    state.lineup.placements[String(slot)] = petId;
    return { ok: true };
  }

  function removePlacement(state, slot) {
    delete state.lineup.placements[String(slot)];
    return state;
  }

  // 拖拽落点：拖到空格就是移动；拖到已有精灵的格子就互换；
  // 从候补席拖到已有精灵的格子则把原占位者换下。
  function dropPetOnSlot(state, petId, targetSlot, sourceSlot) {
    const f = FORMATIONS[state.lineup.formation];
    targetSlot = Number(targetSlot);
    if (!f.slots.includes(targetSlot)) return { ok: false, message: '这个格子不在当前阵型可用范围内' };
    if (!state.pets[petId]) return { ok: false, message: '还没有这只精灵' };
    const placements = state.lineup.placements;
    const targetPet = placements[String(targetSlot)] || null;
    if (targetPet === petId) return { ok: true, action: 'same' };
    let currentSlot = null;
    for (const s of Object.keys(placements)) {
      if (placements[s] === petId) { currentSlot = Number(s); break; }
    }
    if (targetPet && currentSlot != null) {
      placements[String(currentSlot)] = targetPet;
      placements[String(targetSlot)] = petId;
      return { ok: true, action: 'swap' };
    }
    if (currentSlot != null) delete placements[String(currentSlot)];
    placements[String(targetSlot)] = petId;
    return { ok: true, action: targetPet ? 'replace' : 'move' };
  }

  function firstEmptySlot(state) {
    const f = FORMATIONS[state.lineup.formation];
    return f.slots.find(slot => !state.lineup.placements[String(slot)]);
  }

  function addPet(state, petId, level, opts) {
    if (!PETS[petId]) throw new Error('未知精灵: ' + petId);
    if (state.pets[petId]) return false;
    state.pets[petId] = newPetState(petId, level || 1, opts);
    const empty = firstEmptySlot(state);
    if (empty) state.lineup.placements[String(empty)] = petId;
    return true;
  }

  function isStageUnlocked(state, stageId) {
    return stageId === 1 || state.cleared.includes(stageId - 1);
  }

  function enemyMember(e) {
    // 升星系统已取消：把旧敌方配置中的星级倍率合并进 scale，玩家不再看到星级。
    const starFactor = starMultiplier(e.star || 1);
    return {
      petId: e.petId, slot: e.slot, level: e.level, star: 1,
      talent: e.talent || 0, evolved: e.evolved == null ? (e.level >= EVOLVE_LEVEL) : !!e.evolved,
      learning: e.learning || emptyLearning(), skillLevel: e.skillLevel || 1,
      scale: (e.scale == null ? 1 : e.scale) * starFactor,
      attackScale: e.attackScale == null ? 1 : e.attackScale,
      superMult: e.superMult == null ? null : Number(e.superMult),
      hpScale: e.hpScale == null ? 1 : e.hpScale,
      starGods: Array.isArray(e.starGods) ? e.starGods.map(g => g ? { ...g } : null) : [],
      isBoss: !!e.isBoss, bossName: e.bossName || null
    };
  }

  function enemyPowerFor(stage) {
    if (!stage) return 0;
    return stage.enemies.reduce((sum, e) => {
      const m = enemyMember(e);
      return sum + powerWithFormation(m.petId, m, stage.formation);
    }, 0);
  }

  // 战前准备只展示一个“推荐战力”：把敌方阵容战力向上取整到整百，
  // 既是这条关卡的强度参考，也避免界面再展示我方/敌方两份战力做对比。
  function recommendedPowerFor(stage) {
    if (typeof stage === 'number' || typeof stage === 'string') stage = STAGE_BY_ID[Number(stage)];
    if (!stage) return 0;
    const raw = Math.ceil(enemyPowerFor(stage) / 100) * 100;
    if (!stage.isBossStage) return raw;
    // 单宠 Boss 的实际战力公式会把 5 打 1 的血量/攻击强化折算得过低；
    // 展示推荐时把它托到相邻普通关之上，避免 Boss 的推荐战力倒挂。
    let neighbor = 0;
    [stage.id - 1, stage.id + 1].forEach(id => {
      const adjacent = STAGE_BY_ID[id];
      if (adjacent && !adjacent.isBossStage) neighbor = Math.max(neighbor, Math.ceil(enemyPowerFor(adjacent) / 100) * 100);
    });
    if (!neighbor) return raw;
    return Math.max(raw, Math.ceil(neighbor * 1.05 / 100) * 100);
  }

  function stageBattleSetup(state, stage) {
    const members = lineupMembers(state);
    return {
      player: { formation: state.lineup.formation, members },
      enemy: {
        formation: stage.formation,
        members: stage.enemies.map(enemyMember)
      }
    };
  }

  function addExpToPet(pet, amount) {
    const beforeLevel = pet.level;
    if (!pet.evolved && pet.petId && PETS[pet.petId] && !PETS[pet.petId].noEvolution && pet.level >= EVOLVE_LEVEL) {
      pet.evolved = true;
    }
    pet.exp += Math.max(0, Math.round(amount));
    while (pet.level < maxLevelFor(pet)) {
      const need = expNeeded(pet.level);
      if (pet.exp < need) break;
      pet.exp -= need;
      pet.level += 1;
      if (!pet.evolved && pet.petId && PETS[pet.petId] && !PETS[pet.petId].noEvolution && pet.level >= EVOLVE_LEVEL) {
        pet.evolved = true;
      }
    }
    if (pet.level >= maxLevelFor(pet)) pet.exp = 0;
    return pet.level - beforeLevel;
  }

  // 经验果在精灵详情中使用。小/大果只增加经验；
  // 满级果是 Boss 稀有掉落，直接到 Lv.100，途中在 50 级自动进化。
  function useExpFruit(state, petId, kind) {
    const fruit = EXP_FRUIT_BY_ID[kind];
    if (!fruit) return { ok: false, message: '经验果不存在' };
    const pet = state && state.pets && state.pets[petId];
    if (!pet) return { ok: false, message: '未拥有该精灵' };
    ensureExpFruitState(state);
    if (state.expFruits[kind] <= 0) return { ok: false, message: '没有' + fruit.name };
    const def = PETS[petId];
    const beforeLevel = pet.level;
    const beforeEvolved = !!pet.evolved;

    if (kind === 'max') {
      const finalForm = !!pet.evolved || !!(def && def.noEvolution);
      if (finalForm && pet.level >= MAX_LEVEL_EVOLVED) {
        return { ok: false, message: '这只精灵已经满级了' };
      }
      state.expFruits[kind] -= 1;
      let evolvedNow = false;
      if (!finalForm) {
        pet.evolved = true;
        evolvedNow = !beforeEvolved;
      }
      pet.level = MAX_LEVEL_EVOLVED;
      pet.exp = 0;
      return {
        ok: true, kind, expGain: 0, levelsGained: pet.level - beforeLevel,
        level: pet.level, evolvedNow, maxed: true
      };
    }

    if (pet.level >= MAX_LEVEL_EVOLVED) {
      return {
        ok: false,
        message: '这只精灵已经满级了'
      };
    }
    state.expFruits[kind] -= 1;
    const ups = addExpToPet(pet, fruit.exp);
    const evolvedNow = !beforeEvolved && !!pet.evolved;
    return {
      ok: true, kind, expGain: fruit.exp, levelsGained: ups,
      level: pet.level, exp: pet.exp, evolvedNow,
      atCap: pet.level >= MAX_LEVEL_EVOLVED
    };
  }

  // 首领稀有掉落的概率按章节分段：1–12 关 / 13–24 关 / 25–36 关。
  // 战前准备直接读取这份数据展示“稀有掉落”，rollRareDrops 也用同一份数据判定。
  function bossDropChances(stage) {
    const id = stage && typeof stage === 'object' ? Number(stage.id) : Number(stage);
    return {
      starGod: id <= 12 ? 0.50 : (id <= 24 ? 0.70 : 0.90),
      kingPotion: id <= 12 ? 0.04 : (id <= 24 ? 0.07 : 0.10),
      peerlessPotion: id <= 12 ? 0.05 : (id <= 24 ? 0.08 : 0.10),
      learningPotion: id <= 12 ? 0.20 : (id <= 24 ? 0.30 : 0.40),
      pet: id <= 12 ? 0.05 : (id <= 24 ? 0.08 : 0.10),
      maxExpFruit: id <= 12 ? 0.02 : (id <= 24 ? 0.035 : 0.05)
    };
  }

  // 普通关也会掉稀有奖励，但只有三种：紫色星神、万众瞩目药、学习力药水。
  // 每一档都严格低于同章节段的首领关概率，也不掉稀有伙伴 / 王者无敌药。
  function normalDropChances(stage) {
    const id = stage && typeof stage === 'object' ? Number(stage.id) : Number(stage);
    return {
      starGod: id <= 12 ? 0.16 : (id <= 24 ? 0.24 : 0.30),
      peerlessPotion: id <= 12 ? 0.01 : (id <= 24 ? 0.02 : 0.03),
      learningPotion: id <= 12 ? 0.08 : (id <= 24 ? 0.12 : 0.15)
    };
  }

  function rareDropChances(stage) {
    if (typeof stage === 'number' || typeof stage === 'string') stage = STAGE_BY_ID[Number(stage)];
    if (!stage) return {};
    return stage.isBossStage ? bossDropChances(stage) : normalDropChances(stage);
  }

  function rollRareDrops(state, stage, rng, opts) {
    ensureStarGodState(state);
    const drops = [];
    const random = typeof rng === 'function' ? rng : Math.random;
    const chances = rareDropChances(stage);
    const isBoss = !!stage.isBossStage;
    let starGodDropped = false;
    if (random() < chances.starGod) {
      const god = STAR_GODS[Math.min(STAR_GODS.length - 1, Math.floor(random() * STAR_GODS.length))];
      const copy = createStarGodCopy(state, god.id);
      starGodDropped = true;
      drops.push({ type: 'starGod', id: god.id, uid: copy.uid, name: god.name, count: 1 });
    }
    if (isBoss && random() < chances.kingPotion) {
      state.kingPotion = (state.kingPotion || 0) + 1;
      drops.push({ type: 'kingPotion', name: '王者无敌药', count: 1 });
    }
    if (random() < chances.peerlessPotion) {
      state.peerlessPotion = (state.peerlessPotion || 0) + 1;
      drops.push({ type: 'peerlessPotion', name: '万众瞩目药', count: 1 });
    }
    if (random() < chances.learningPotion) {
      const count = 1 + Math.floor(random() * 2);
      state.learningPotion = (state.learningPotion || 0) + count;
      drops.push({ type: 'learningPotion', name: '学习力药水', count });
    }
    // 首通和重复挑战都会走这里：每个 Boss 都有概率掉星神、三种药水或稀有伙伴。
    if (isBoss && random() < chances.pet) {
      const pool = EXTRA_SHOP_IDS.filter(id => !state.pets[id] && (PETS[id].rarity === 'rare' || PETS[id].rarity === 'epic'));
      if (pool.length) {
        const petId = pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))];
        const level = clamp(stage.recommended - 4, 1, MAX_LEVEL_EVOLVED);
        addPet(state, petId, level, { source: 'boss', evolved: level >= EVOLVE_LEVEL && !PETS[petId].noEvolution });
      drops.push({ type: 'pet', petId, name: petDisplayName(petId, level >= EVOLVE_LEVEL), level, count: 1 });
      } else {
        state.coins = (state.coins || 0) + 300;
        drops.push({ type: 'coins', name: '金币', count: 300 });
      }
    }
    if (isBoss && random() < chances.maxExpFruit) {
      ensureExpFruitState(state);
      state.expFruits.max += 1;
      drops.push({ type: 'maxExpFruit', name: '满级经验果', count: 1 });
    }
    if (opts && opts.firstClear && !starGodDropped) {
      const god = STAR_GODS[Math.min(STAR_GODS.length - 1, Math.floor(random() * STAR_GODS.length))];
      const copy = createStarGodCopy(state, god.id);
      drops.push({ type: 'starGod', id: god.id, uid: copy.uid, name: god.name, count: 1, guaranteed: true });
    }
    return drops;
  }

  function grantVictory(state, stageId, rng) {
    const stage = STAGE_BY_ID[stageId];
    if (!stage) throw new Error('关卡不存在');
    const isFirst = !state.cleared.includes(stageId);
    const rw = stageRewards(stageId);
    const reward = isFirst ? rw.first : rw.repeat;
    state.coins += reward.coins;
    if (reward.starEssence) {
      STAR_ESSENCES.forEach(e => { addStarEssence(state, e.id, reward.starEssence[e.id] || 0); });
    }
    state.learningPotion = (state.learningPotion || 0) + (reward.learningPotion || 0);
    state.peerlessPotion = (state.peerlessPotion || 0) + (reward.peerlessPotion || 0);
    state.kingPotion = (state.kingPotion || 0) + (reward.kingPotion || 0);
    const fruitReward = reward.expFruit || {};
    EXP_FRUITS.forEach(f => { addExpFruit(state, f.id, fruitReward[f.id] || 0); });

    const battleExp = stageExp(stageId);
    const levelUps = [];
    Object.keys(state.lineup.placements).forEach(slot => {
      const petId = state.lineup.placements[slot];
      const pet = state.pets[petId];
      if (!pet) return;
      const beforeEvolved = !!pet.evolved;
      const beforeName = petDisplayName(petId, beforeEvolved);
      const ups = addExpToPet(pet, battleExp);
      const evolvedNow = !beforeEvolved && !!pet.evolved;
      if (ups > 0 || evolvedNow) levelUps.push({
        petId, name: petDisplayName(petId, pet.evolved), beforeName,
        ups, level: pet.level, evolvedNow
      });
    });

    let unlockedPet = null;
    if (isFirst) {
      state.cleared.push(stageId);
      const unlock = STAGE_PET_UNLOCKS[stageId];
      if (unlock && !state.pets[unlock.petId]) {
        addPet(state, unlock.petId, unlock.level, { ...unlock, source: stage.isBossStage ? 'boss' : 'normal' });
        const unlocked = state.pets[unlock.petId];
        unlockedPet = {
          petId: unlock.petId, name: petDisplayName(unlock.petId, unlocked.evolved),
          level: unlocked.level, evolved: unlocked.evolved
        };
      }
    }
    const randomDrops = rollRareDrops(state, stage, rng, { firstClear: isFirst });
    return { first: isFirst, reward, battleExp, levelUps, unlockedPet, randomDrops };
  }

  // ---------------------------------------------------------------------------
  // 星神馆：随机猎取、装备、升级（技能升级与升星已取消）
  // ---------------------------------------------------------------------------

  function ensureStarGodState(state) {
    if (!state.pets) state.pets = {};
    if (!Array.isArray(state.starGods)) state.starGods = [];
    ensureStarEssenceState(state);
    return state.starGods;
  }

  function nextStarGodUid(state) {
    const copies = state.starGods || [];
    const used = new Set(copies.map(c => c && c.uid).filter(Boolean));
    let next = 1;
    copies.forEach(c => {
      const m = /^sg-(\d+)$/.exec(c && c.uid || '');
      if (m) next = Math.max(next, Number(m[1]) + 1);
    });
    while (used.has('sg-' + next)) next++;
    return 'sg-' + next;
  }

  // 每份星神都是独立实例：自己的等级与经验，不与其他同名星神共享。
  function createStarGodCopy(state, godId, opts) {
    ensureStarGodState(state);
    const god = STAR_GOD_BY_ID[godId];
    if (!god) return null;
    opts = opts || {};
    const level = clamp(Math.floor(Number(opts.level) || 1), 1, god.maxLevel);
    const exp = level >= god.maxLevel
      ? 0
      : clamp(Math.floor(Number(opts.exp) || 0), 0, starGodExpNeeded(level) - 1);
    let uid = opts.uid && typeof opts.uid === 'string' ? opts.uid : '';
    if (!uid || state.starGods.some(c => c.uid === uid)) uid = nextStarGodUid(state);
    const copy = { uid, id: godId, level, exp };
    state.starGods.push(copy);
    return copy;
  }

  function starGodCopy(state, uid) {
    ensureStarGodState(state);
    return state.starGods.find(c => c.uid === uid) || null;
  }

  function resolveStarGodCopy(state, idOrUid) {
    ensureStarGodState(state);
    return state.starGods.find(c => c.uid === idOrUid) ||
      state.starGods.find(c => c.id === idOrUid) || null;
  }

  function starGodEquippedInfo(state, uid) {
    if (!uid || !state.pets) return null;
    for (const petId of Object.keys(state.pets)) {
      const slots = state.pets[petId].starGods || [];
      for (let slot = 0; slot < 3; slot++) {
        if (slots[slot] && slots[slot].uid === uid) return { petId, slot };
      }
    }
    return null;
  }

  function starGodOwnedCount(state, godId) {
    return ensureStarGodState(state).filter(c => c.id === godId).length;
  }

  function starGodLevel(state, idOrUid) {
    const copy = resolveStarGodCopy(state, idOrUid);
    return copy ? copy.level : 1;
  }

  function starGodExp(state, idOrUid) {
    const copy = resolveStarGodCopy(state, idOrUid);
    return copy ? copy.exp : 0;
  }

  function starGodSpareCount(state, godId) {
    return ensureStarGodState(state).filter(c => c.id === godId && !starGodEquippedInfo(state, c.uid)).length;
  }

  function addStarGod(state, godId, count) {
    if (!STAR_GOD_BY_ID[godId]) return false;
    ensureStarGodState(state);
    const n = Math.max(1, Math.floor(Number(count) || 1));
    for (let i = 0; i < n; i++) createStarGodCopy(state, godId);
    return true;
  }

  // 星神合成：消耗 2 份未装备的星神，获得 1 份自选星神（Lv.1）。
  // 已装备的星神不参与合成，避免合成后留下无效的装备槽引用。
  function synthesizeStarGod(state, firstUid, secondUid, targetGodId) {
    ensureStarGodState(state);
    const target = STAR_GOD_BY_ID[targetGodId];
    if (!target) return { ok: false, message: '请选择要合成的星神' };
    if (!firstUid || !secondUid) return { ok: false, message: '需要选择 2 份星神作为材料' };
    if (firstUid === secondUid) return { ok: false, message: '两份材料不能是同一份星神' };
    const first = state.starGods.find(c => c.uid === firstUid);
    const second = state.starGods.find(c => c.uid === secondUid);
    if (!first || !second) return { ok: false, message: '材料星神不存在，可能已被使用' };
    for (const copy of [first, second]) {
      if (starGodEquippedInfo(state, copy.uid)) {
        return { ok: false, message: '已装备的星神不能用于合成，请先卸下' };
      }
    }
    const consumed = [first, second].map(copy => ({
      uid: copy.uid, id: copy.id, name: STAR_GOD_BY_ID[copy.id] ? STAR_GOD_BY_ID[copy.id].name : copy.id,
      level: copy.level, exp: copy.exp
    }));
    const created = createStarGodCopy(state, targetGodId);
    // 先创建新实例再移除材料，新实例始终拿到一个全新的 uid，不会复用材料编号。
    state.starGods = state.starGods.filter(c => c.uid === created.uid || (c.uid !== firstUid && c.uid !== secondUid));
    return {
      ok: true, uid: created.uid, godId: targetGodId, name: target.name,
      consumed, copy: { uid: created.uid, id: created.id, level: created.level, exp: created.exp }
    };
  }

  function drawStarGod(state, count, rng) {
    ensureStarGodState(state);
    count = count === 10 ? 10 : 1;
    const cost = count === 10 ? STAR_GOD_TEN_DRAW_COST : STAR_GOD_DRAW_COST;
    if ((state.coins || 0) < cost) return { ok: false, message: '金币不足，猎取星神需要 ' + cost + ' 金币' };
    const random = typeof rng === 'function' ? rng : Math.random;
    state.coins -= cost;
    const results = [];
    for (let i = 0; i < count; i++) {
      const roll = random();
      let cursor = 0;
      let picked = STAR_GOD_HUNT_TABLE[STAR_GOD_HUNT_TABLE.length - 1];
      for (const entry of STAR_GOD_HUNT_TABLE) {
        cursor += entry.rate;
        if (roll < cursor) { picked = entry; break; }
      }
      if (picked.kind === 'starGod') {
        const god = STAR_GODS[Math.min(STAR_GODS.length - 1, Math.floor(random() * STAR_GODS.length))];
        const wasOwned = starGodOwnedCount(state, god.id) > 0;
        const copy = createStarGodCopy(state, god.id);
        results.push({
          kind: 'starGod', id: god.id, uid: copy.uid, name: god.name,
          isNew: !wasOwned, level: copy.level, owned: starGodOwnedCount(state, god.id)
        });
      } else {
        const essence = STAR_ESSENCE_BY_ID[picked.essenceId];
        addStarEssence(state, essence.id, 1);
        results.push({
          kind: 'essence', essenceId: essence.id, name: essence.name,
          exp: essence.exp, count: 1
        });
      }
    }
    return { ok: true, cost, results };
  }

  // 星愿扭蛋：一次/十连都按同一张 GACHA_POOL 权重表逐抽独立结算。
  function ensureGachaState(state) {
    if (!state || typeof state !== 'object') return { badges: 0, pulls: 0 };
    if (!state.gacha || typeof state.gacha !== 'object') state.gacha = {};
    state.gacha.badges = Math.max(0, Math.floor(Number(state.gacha.badges) || 0));
    state.gacha.pulls = Math.max(0, Math.floor(Number(state.gacha.pulls) || 0));
    return state.gacha;
  }

  function gachaStatus(state) {
    const g = ensureGachaState(state);
    return { badges: g.badges, pulls: g.pulls };
  }

  function gachaCost(count) {
    return count === 10 ? GACHA_TEN_COST : GACHA_SINGLE_COST;
  }

  function gachaPoolEntryForRoll(roll) {
    let cursor = 0;
    for (const entry of GACHA_POOL) {
      cursor += entry.weight;
      if (roll < cursor) return entry;
    }
    return GACHA_POOL[GACHA_POOL.length - 1];
  }

  function gachaPetsOfRarity(rarity) {
    return PET_ORDER.filter(id => PETS[id] && rarityOf(id) === rarity);
  }

  // 兑换自选只列尚未拥有的精灵（宠物存档三种稀有度各只有一只）。
  function gachaUnownedPetIds(state, rarity) {
    const owned = state && state.pets ? state.pets : {};
    return gachaPetsOfRarity(rarity).filter(id => !owned[id]);
  }

  function gachaDraw(state, count, rng) {
    ensureGachaState(state);
    count = count === 10 ? 10 : 1;
    const cost = gachaCost(count);
    if ((Number(state.coins) || 0) < cost) return { ok: false, message: '金币不足，扭蛋需要 ' + cost + ' 金币' };
    const random = typeof rng === 'function' ? rng : Math.random;
    const badgesBefore = state.gacha.badges;
    const pullsBefore = state.gacha.pulls;
    state.coins -= cost;
    state.gacha.pulls += count;
    state.gacha.badges += GACHA_BADGES_PER_PULL * count;
    const results = [];
    let duplicateBadges = 0;

    for (let i = 0; i < count; i++) {
      const entry = gachaPoolEntryForRoll(random() * GACHA_POOL_TOTAL_WEIGHT);
      if (entry.kind === 'pet') {
        const candidates = gachaPetsOfRarity(entry.rarity);
        const petId = candidates[Math.min(candidates.length - 1, Math.floor(random() * candidates.length))];
        if (state.pets[petId]) {
          const gain = GACHA_DUPLICATE_BADGES[entry.rarity] || 0;
          state.gacha.badges += gain;
          duplicateBadges += gain;
          results.push({
            kind: 'pet', poolId: entry.id, rarity: entry.rarity, petId,
            name: petDisplayName(petId, !!state.pets[petId].evolved),
            isNew: false, duplicate: true, badgeGain: gain
          });
        } else {
          const level = shopPetLevel(state);
          const evolved = level >= EVOLVE_LEVEL && !PETS[petId].noEvolution;
          addPet(state, petId, level, { evolved, source: 'shop' });
          results.push({
            kind: 'pet', poolId: entry.id, rarity: entry.rarity, petId,
            name: petDisplayName(petId, evolved), isNew: true, duplicate: false,
            level, evolved
          });
        }
      } else if (entry.kind === 'starGod') {
        const god = STAR_GODS[Math.min(STAR_GODS.length - 1, Math.floor(random() * STAR_GODS.length))];
        const wasOwned = starGodOwnedCount(state, god.id) > 0;
        const copy = createStarGodCopy(state, god.id);
        results.push({
          kind: 'starGod', poolId: entry.id, id: god.id, uid: copy.uid, name: god.name,
          level: copy.level, isNew: !wasOwned
        });
      } else if (entry.kind === 'essence') {
        const essence = STAR_ESSENCE_BY_ID[entry.essenceId];
        addStarEssence(state, entry.essenceId, entry.count);
        results.push({
          kind: 'essence', poolId: entry.id, essenceId: entry.essenceId, name: essence.name,
          count: entry.count, exp: essence.exp * entry.count
        });
      } else if (entry.kind === 'expFruit') {
        const fruit = EXP_FRUIT_BY_ID[entry.fruitId];
        addExpFruit(state, entry.fruitId, entry.count);
        results.push({
          kind: 'expFruit', poolId: entry.id, fruitId: entry.fruitId, name: fruit.name,
          count: entry.count, exp: fruit.exp * entry.count
        });
      } else if (entry.kind === 'potion') {
        state[entry.potionId] = (Number(state[entry.potionId]) || 0) + entry.count;
        results.push({
          kind: 'potion', poolId: entry.id, potionId: entry.potionId, name: entry.name, count: entry.count
        });
      } else if (entry.kind === 'coins') {
        state.coins += entry.count;
        results.push({ kind: 'coins', poolId: entry.id, name: entry.name, amount: entry.count, count: entry.count });
      }
    }

    return {
      ok: true, count, cost, results,
      badgesBefore, badgesAfter: state.gacha.badges,
      pullsBefore, pullsAfter: state.gacha.pulls,
      duplicateBadges
    };
  }

  // 星愿兑换所：用徽章兑换，不是保底。自选宠物必须尚未拥有且在指定稀有度内。
  function gachaExchange(state, exchangeId, choice) {
    ensureGachaState(state);
    const def = GACHA_EXCHANGE_BY_ID[exchangeId];
    if (!def) return { ok: false, message: '兑换奖励不存在' };
    if (state.gacha.badges < def.cost) {
      return { ok: false, message: '星愿徽章不足，还差 ' + (def.cost - state.gacha.badges) + ' 枚' };
    }
    choice = choice || {};
    const needsPet = def.kind === 'grand' || def.kind === 'pet';
    const needsGod = def.kind === 'grand' || def.kind === 'starGod';
    if (needsPet) {
      if (!choice.petId) return { ok: false, message: '请选择要兑换的精灵' };
      if (!PETS[choice.petId] || rarityOf(choice.petId) !== def.petRarity) return { ok: false, message: '这只精灵不在可兑换范围内' };
      if (state.pets[choice.petId]) return { ok: false, message: '已拥有这只精灵，请选择未拥有的精灵' };
    }
    if (needsGod && !STAR_GOD_BY_ID[choice.godId]) return { ok: false, message: '请选择要兑换的星神' };

    state.gacha.badges -= def.cost;
    const out = { ok: true, exchangeId, name: def.name, cost: def.cost, badgesAfter: state.gacha.badges };
    if (needsPet) {
      const level = shopPetLevel(state);
      const evolved = level >= EVOLVE_LEVEL && !PETS[choice.petId].noEvolution;
      addPet(state, choice.petId, level, { evolved, source: 'shop' });
      out.pet = { petId: choice.petId, name: petDisplayName(choice.petId, evolved), level, evolved };
    }
    if (needsGod) {
      const god = STAR_GOD_BY_ID[choice.godId];
      const copy = createStarGodCopy(state, choice.godId, { level: def.godLevel || 1 });
      out.starGod = { uid: copy.uid, id: choice.godId, name: god.name, level: copy.level };
    }
    if (def.kind === 'essence') {
      addStarEssence(state, def.essenceId, def.count);
      const essence = STAR_ESSENCE_BY_ID[def.essenceId];
      out.essence = { essenceId: def.essenceId, name: essence.name, count: def.count, exp: essence.exp * def.count };
    }
    return out;
  }

  // 消耗一份星元为指定星神实例增加经验；溢出经验保留到下一级，可连续升级。
  function useStarEssence(state, idOrUid, essenceId, count) {
    ensureStarGodState(state);
    const entry = resolveStarGodCopy(state, idOrUid);
    const god = entry && STAR_GOD_BY_ID[entry.id];
    const essence = STAR_ESSENCE_BY_ID[essenceId];
    const used = count == null ? 1 : Math.floor(Number(count));
    if (!entry || !god) return { ok: false, message: '还没有获得这份星神' };
    if (!essence) return { ok: false, message: '星元不存在' };
    if (!Number.isFinite(used) || used < 1) return { ok: false, message: '要使用的星元数量无效' };
    if (entry.level >= god.maxLevel) return { ok: false, message: '这个星神已经升到最高等级' };
    if (starEssenceOwned(state, essenceId) < used) return { ok: false, message: essence.name + '不足' };
    const beforeLevel = entry.level;
    const beforeExp = Math.max(0, Number(entry.exp) || 0);
    const expGain = essence.exp * used;
    state.starEssence[essenceId] -= used;
    entry.exp = beforeExp + expGain;
    while (entry.level < god.maxLevel && entry.exp >= starGodExpNeeded(entry.level)) {
      entry.exp -= starGodExpNeeded(entry.level);
      entry.level += 1;
    }
    let overflow = 0;
    if (entry.level >= god.maxLevel) {
      overflow = entry.exp;
      entry.exp = 0;
    }
    // 只同步这个星神实例所在的槽位；同名其他星神不受影响。
    Object.values(state.pets).forEach(pet => {
      (pet.starGods || []).forEach(item => {
        if (item && item.uid === entry.uid) item.level = entry.level;
      });
    });
    return {
      ok: true, uid: entry.uid, godId: entry.id, essenceId, used, expGain,
      beforeLevel, beforeExp, level: entry.level,
      levelsGained: entry.level - beforeLevel,
      exp: entry.exp, expNeeded: starGodExpNeeded(entry.level),
      maxed: entry.level >= god.maxLevel, overflow
    };
  }

  function equipStarGod(state, petId, slot, idOrUid) {
    ensureStarGodState(state);
    const pet = state.pets[petId];
    if (!pet) return { ok: false, message: '未拥有该精灵' };
    let copy = state.starGods.find(c => c.uid === idOrUid) || null;
    if (!copy) {
      const sameType = state.starGods.filter(c => c.id === idOrUid);
      copy = sameType.find(c => !starGodEquippedInfo(state, c.uid)) || (sameType.length === 1 ? sameType[0] : null);
    }
    if (!copy) return { ok: false, message: '没有找到可装备的星神（这份星神可能已装备）' };
    const god = STAR_GOD_BY_ID[copy.id];
    if (!god) return { ok: false, message: '星神不存在' };
    slot = Number(slot);
    if (!Number.isInteger(slot) || slot < 0 || slot > 2) return { ok: false, message: '星神槽位无效' };
    if ((pet.level || 1) < STAR_GOD_SLOT_LEVELS[slot]) {
      return { ok: false, message: '这个星神槽需要精灵达到 Lv.' + STAR_GOD_SLOT_LEVELS[slot] + ' 才解锁' };
    }
    if (!pet.starGods) pet.starGods = [null, null, null];
    for (let i = 0; i < 3; i++) {
      if (i !== slot && pet.starGods[i] && pet.starGods[i].id === copy.id) {
        return { ok: false, message: '同一只精灵不能重复装备相同的星神' };
      }
    }
    const equippedAt = starGodEquippedInfo(state, copy.uid);
    if (equippedAt) {
      if (equippedAt.petId === petId && equippedAt.slot === slot) return { ok: true, action: 'same' };
      const holder = state.pets[equippedAt.petId];
      return { ok: false, message: '这份星神已经装备在 ' + (holder ? petDisplayName(equippedAt.petId, holder.evolved) : '其他精灵') + ' 身上' };
    }
    pet.starGods[slot] = { uid: copy.uid, id: copy.id, level: copy.level };
    return { ok: true, action: 'equip', uid: copy.uid };
  }

  function unequipStarGod(state, petId, slot) {
    const pet = state.pets[petId];
    slot = Number(slot);
    if (!pet || !pet.starGods || !pet.starGods[slot]) return { ok: false, message: '这个槽位没有装备星神' };
    pet.starGods[slot] = null;
    return { ok: true };
  }

  // ---------------------------------------------------------------------------
  // 天赋：金币随机改造（各项可升可降），保底与阶段
  // ---------------------------------------------------------------------------

  function talentRerollCost(petState) {
    return TALENT_REROLL_COST;
  }

  function rollTalent(state, petId, rng) {
    const pet = state.pets[petId];
    if (!pet) return { ok: false, message: '未拥有该精灵' };
    if (!pet.talents) return { ok: false, message: '天赋数据缺失' };
    const allMax = STAT_KEYS.every(k => (pet.talents[k] || 0) >= 100);
    if (allMax) return { ok: false, message: '天赋已经达到王者无敌的顶点' };
    const cost = talentRerollCost(pet);
    if (state.coins < cost) return { ok: false, message: '金币不足，天赋改造需要 ' + cost + ' 金币' };
    const random = typeof rng === 'function' ? rng : Math.random;
    const oldScore = talentScore(pet);
    const oldTier = talentTierIndex(pet);
    const forced = (pet.talentPity || 0) >= TALENT_PITY_LIMIT;
    const ranges = [
      { min: -1, max: 8 }, { min: -1, max: 7 }, { min: -2, max: 5 },
      { min: -2, max: 4 }, { min: -3, max: 3 }, { min: -3, max: 2 }
    ];
    const range = ranges[Math.min(oldTier, ranges.length - 1)];
    state.coins -= cost;
    const deltas = {};
    STAT_KEYS.forEach(k => {
      let delta;
      if (forced) delta = 2 + Math.floor(random() * 4);
      else delta = range.min + Math.floor(random() * (range.max - range.min + 1));
      const before = Number(pet.talents[k]) || 0;
      const after = clamp(before + delta, 0, 100);
      pet.talents[k] = after;
      deltas[k] = after - before;
    });
    const newScore = talentScore(pet);
    const improved = newScore > oldScore;
    if (improved) pet.talentPity = 0;
    else if (forced) pet.talentPity = 0;
    else pet.talentPity = (pet.talentPity || 0) + 1;
    const newTier = talentTierIndex(pet);
    return {
      ok: true, cost, forced, improved,
      oldScore, newScore, oldTier, newTier, deltas,
      oldName: TALENT_TIERS[oldTier].name, newName: TALENT_TIERS[newTier].name,
      pity: pet.talentPity
    };
  }

  function rollTalentBatch(state, petId, times, rng) {
    const pet = state.pets[petId];
    if (!pet) return { ok: false, message: '未拥有该精灵' };
    if (!pet.talents) return { ok: false, message: '天赋数据缺失' };
    times = Math.max(1, Math.min(10, Math.floor(Number(times) || 5)));
    const beforeTalents = { ...pet.talents };
    const oldScore = talentScore(pet);
    const oldTier = talentTierIndex(pet);
    const totalCost = talentRerollCost(pet) * times;
    if (state.coins < totalCost) return { ok: false, message: '金币不足，' + times + ' 次改造需要 ' + totalCost + ' 金币' };
    let count = 0;
    let cost = 0;
    let anyForced = false;
    for (let i = 0; i < times; i++) {
      const r = rollTalent(state, petId, rng);
      if (!r.ok) {
        if (!count) return r;
        break;
      }
      count++;
      cost += r.cost;
      anyForced = anyForced || !!r.forced;
    }
    const afterTalents = { ...pet.talents };
    const deltas = {};
    STAT_KEYS.forEach(k => { deltas[k] = (afterTalents[k] || 0) - (beforeTalents[k] || 0); });
    const newScore = talentScore(pet);
    const newTier = talentTierIndex(pet);
    return {
      ok: true, count, cost, forced: anyForced, improved: newScore > oldScore,
      oldScore, newScore, oldTier, newTier,
      oldName: TALENT_TIERS[oldTier].name, newName: TALENT_TIERS[newTier].name,
      oldTalents: beforeTalents, newTalents: afterTalents, deltas,
      pity: pet.talentPity
    };
  }

  function applyTalentPotion(state, petId, kind) {
    const pet = state.pets[petId];
    if (!pet) return { ok: false, message: '未拥有该精灵' };
    const isKing = kind === 'king';
    const field = isKing ? 'kingPotion' : 'peerlessPotion';
    const floor = isKing ? KING_TALENT_FLOOR : PEERLESS_TALENT_FLOOR;
    const label = isKing ? '王者无敌药' : '万众瞩目药';
    if ((state[field] || 0) <= 0) return { ok: false, message: '没有' + label };
    if (!pet.talents) return { ok: false, message: '天赋数据缺失' };
    const oldScore = talentScore(pet);
    const oldTier = talentTierIndex(pet);
    const need = STAT_KEYS.some(k => (pet.talents[k] || 0) < floor);
    if (!need) return { ok: false, message: '当前天赋已经达到' + label + '的效果' };
    state[field] -= 1;
    STAT_KEYS.forEach(k => {
      pet.talents[k] = Math.max(Number(pet.talents[k]) || 0, floor);
    });
    pet.talentPity = 0;
    return {
      ok: true, oldScore, newScore: talentScore(pet),
      oldTier, newTier: talentTierIndex(pet),
      oldName: TALENT_TIERS[oldTier].name, newName: TALENT_TIERS[talentTierIndex(pet)].name
    };
  }

  function useLearningPotion(state, petId) {
    const pet = state.pets[petId];
    if (!pet) return { ok: false, message: '未拥有该精灵' };
    if ((state.learningPotion || 0) <= 0) return { ok: false, message: '没有学习力药水' };
    const cap = Number.isFinite(pet.learningCap) ? pet.learningCap : MAX_LEARNING_TOTAL;
    if (cap >= MAX_LEARNING_TOTAL) return { ok: false, message: '学习力上限已经满了' };
    state.learningPotion -= 1;
    pet.learningCap = Math.min(MAX_LEARNING_TOTAL, cap + LEARNING_POTION_GAIN);
    return { ok: true, cap: pet.learningCap };
  }

  function evolvePet(state, petId) {
    const pet = state.pets[petId];
    if (!pet) return { ok: false, message: '未拥有该精灵' };
    if (PETS[petId].noEvolution) return { ok: false, message: '已是最终形态，无需进化' };
    if (pet.evolved) return { ok: false, message: '已经进化过了' };
    if (pet.level < EVOLVE_LEVEL) return { ok: false, message: '需要达到 ' + EVOLVE_LEVEL + ' 级' };
    pet.evolved = true;
    return { ok: true };
  }

  function allocateLearning(state, petId, stat, delta) {
    const pet = state.pets[petId];
    if (!pet) return { ok: false, message: '未拥有该精灵' };
    if (!LEARN_KEYS.includes(stat)) return { ok: false, message: '该属性不能分配学习力' };
    delta = Math.trunc(delta);
    if (!delta) return { ok: true };
    if (delta < 0) {
      const take = Math.min(-delta, pet.learning[stat] || 0);
      pet.learning[stat] = (pet.learning[stat] || 0) - take;
      return { ok: true };
    }
    const total = learningTotal(pet.learning);
    const cap = Number.isFinite(pet.learningCap) ? pet.learningCap : MAX_LEARNING_TOTAL;
    const roomTotal = cap - total;
    const roomStat = MAX_LEARNING_STAT - (pet.learning[stat] || 0);
    const add = Math.min(delta, roomTotal, roomStat);
    if (add <= 0) {
      return { ok: false, message: roomStat <= 0 ? '该项学习力已满' : (roomTotal <= 0 ? '当前学习力已达上限，使用学习力药水可提升' : '学习力已用完') };
    }
    pet.learning[stat] = (pet.learning[stat] || 0) + add;
    return { ok: true, added: add };
  }

  function applyLearningPlan(state, petId) {
    const def = PETS[petId];
    const pet = state.pets[petId];
    if (!def || !pet) return { ok: false, message: '未拥有该精灵' };
    const cap = Number.isFinite(pet.learningCap) ? pet.learningCap : MAX_LEARNING_TOTAL;
    const plan = def.learningPlan || {};
    const out = emptyLearning();
    let remaining = cap;
    LEARN_KEYS.forEach(k => {
      const take = Math.min(plan[k] || 0, remaining, MAX_LEARNING_STAT);
      out[k] = take;
      remaining -= take;
    });
    pet.learning = out;
    return { ok: true };
  }

  function resetLearning(state, petId) {
    const pet = state.pets[petId];
    if (!pet) return { ok: false, message: '未拥有该精灵' };
    pet.learning = emptyLearning();
    return { ok: true };
  }

  // 商店伙伴的加入等级随通关进度提高：新档 Lv.3，36 关全通时 Lv.100。
  function shopPetLevel(state) {
    const cleared = state && state.cleared ? state.cleared.length : 0;
    return clamp(3 + Math.floor(cleared * 97 / 36), 3, MAX_LEVEL_EVOLVED);
  }

  function buyItem(state, key) {
    const item = SHOP_ITEMS.find(i => i.key === key);
    if (!item) return { ok: false, message: '商品不存在' };
    if (state.coins < item.price) return { ok: false, message: '金币不足' };
    if (item.kind === 'item') {
      state.coins -= item.price;
      state[item.resource] = (state[item.resource] || 0) + 1;
      return { ok: true };
    }
    if (item.kind === 'pet') {
      if (state.pets[item.petId]) return { ok: false, message: '已经拥有这只精灵' };
      if (!PETS[item.petId]) return { ok: false, message: '这只精灵不存在' };
      state.coins -= item.price;
      const level = shopPetLevel(state);
      const evolved = level >= EVOLVE_LEVEL && !PETS[item.petId].noEvolution;
      addPet(state, item.petId, level, {
        evolved,
        source: 'shop'
      });
      return { ok: true, petId: item.petId, level, evolved };
    }
    return { ok: false, message: '未知商品类型' };
  }

  // 旧 54 只原创精灵 -> 经典名册的迁移映射（旧存档仍可继续玩）
  const LEGACY_STARTER_MAP = { ember: 'kula', bubble: 'lanlan', sprout: 'mumu' };
  const LEGACY_PET_MAP = {
    "ember": "kula",
    "bubble": "lanlan",
    "sprout": "mumu",
    "cinder": "sagu",
    "tideguard": "dangdang",
    "thorn": "jiachong",
    "dawn": "xingchen",
    "shade": "xiuer",
    "mira": "faerma",
    "x01": "baobao",
    "x02": "rexue",
    "x03": "aixin",
    "x04": "lianjin",
    "x05": "anhei",
    "x06": "duola",
    "x07": "chaoneng",
    "x08": "nuoya",
    "x09": "longyan",
    "x10": "arui",
    "x11": "dishi",
    "x12": "qilin",
    "x13": "zhuque",
    "x14": "xuanwu",
    "x15": "qinglong",
    "x16": "baihu",
    "x17": "huwang",
    "x18": "lanbodi",
    "x19": "sanyes",
    "x20": "lingfeng",
    "x21": "miqilin",
    "x22": "shenglong",
    "x23": "akalis",
    "x24": "kaise",
    "x25": "haidisi",
    "x26": "xingge",
    "x27": "luosa",
    "x28": "taige",
    "x29": "xiaoyou",
    "x30": "dianweifu",
    "x31": "luobotu",
    "x32": "bingqibu",
    "x33": "anying",
    "x34": "xiongmao",
    "x35": "qianniao",
    "x36": "buzhi",
    "x37": "huanxin",
    "x38": "wuyuetian",
    "x39": "xingmiao",
    "x40": "hadisi",
    "x41": "guiwang",
    "x42": "nangua",
    "x43": "jifeng",
    "x44": "dahuangfeng",
    "x45": "yaoshi"
  };

  function validateSave(raw) {
    if (!raw || raw.version !== VERSION) return false;
    if (!raw.pets || !raw.lineup || !FORMATIONS[raw.lineup.formation]) return false;
    if (!Array.isArray(raw.cleared)) return false;
    if (!STARTERS.includes(raw.starterId) && !LEGACY_STARTER_MAP[raw.starterId]) return false;
    for (const id of Object.keys(raw.pets)) {
      if (!PETS[id] && !LEGACY_PET_MAP[id]) return false;
      const p = raw.pets[id];
      if (!p || typeof p.level !== 'number' || p.level < 1 || !p.learning) return false;
    }
    return Object.keys(raw.pets).length > 0;
  }

  // 旧存档迁移：先按 id 映射到经典名册，再整理旧升星/技能/天赋字段。
  function migrateSave(raw) {
    if (!raw || typeof raw !== 'object' || !raw.pets) return raw;
    if (LEGACY_STARTER_MAP[raw.starterId]) raw.starterId = LEGACY_STARTER_MAP[raw.starterId];
    const remapped = {};
    Object.keys(raw.pets).forEach(oldId => {
      const newId = PETS[oldId] ? oldId : LEGACY_PET_MAP[oldId];
      if (!newId || !PETS[newId]) return;
      if (!remapped[newId]) remapped[newId] = raw.pets[oldId];
    });
    raw.pets = remapped;
    if (raw.lineup && raw.lineup.placements && typeof raw.lineup.placements === 'object') {
      const placements = {};
      Object.keys(raw.lineup.placements).forEach(slot => {
        const oldId = raw.lineup.placements[slot];
        const newId = PETS[oldId] ? oldId : LEGACY_PET_MAP[oldId];
        if (newId && raw.pets[newId]) placements[slot] = newId;
      });
      raw.lineup.placements = placements;
    }
    const oldStarGods = raw.starGods;
    const copies = [];
    let nextStarUid = 1;
    const usedStarUids = new Set();
    function starUidForMigration() {
      let uid;
      do { uid = 'sg-' + nextStarUid++; } while (usedStarUids.has(uid));
      usedStarUids.add(uid);
      return uid;
    }
    function addMigratedStarGod(src, fallbackId) {
      const srcObj = src && typeof src === 'object' ? src : {};
      const godId = srcObj.id || srcObj.godId || fallbackId;
      const def = STAR_GOD_BY_ID[godId];
      if (!def) return null;
      const level = clamp(Math.floor(Number(srcObj.level) || 1), 1, def.maxLevel);
      const exp = level >= def.maxLevel
        ? 0
        : clamp(Math.floor(Number(srcObj.exp) || 0), 0, starGodExpNeeded(level) - 1);
      let uid = typeof srcObj.uid === 'string' ? srcObj.uid : '';
      if (uid && usedStarUids.has(uid)) uid = '';
      if (!uid) uid = starUidForMigration();
      else usedStarUids.add(uid);
      const copy = { uid, id: godId, level, exp };
      copies.push(copy);
      return copy;
    }
    if (oldStarGods && !Array.isArray(oldStarGods) && typeof oldStarGods === 'object') {
      // 旧版按种类共享等级/份数：拆成独立实例，每个实例继承旧等级，槽位仍然有效。
      STAR_GODS.forEach(god => {
        const e = oldStarGods[god.id];
        if (!e || typeof e !== 'object') return;
        const owned = Math.max(0, Math.floor(Number(e.owned) || 0));
        const level = clamp(Math.floor(Number(e.level) || 1), 1, god.maxLevel);
        const exp = level >= god.maxLevel
          ? 0
          : clamp(Math.floor(Number(e.exp) || 0), 0, starGodExpNeeded(level) - 1);
        for (let i = 0; i < owned; i++) addMigratedStarGod({ level, exp }, god.id);
      });
    } else if (Array.isArray(oldStarGods)) {
      oldStarGods.forEach(src => { if (src && typeof src === 'object') addMigratedStarGod(src); });
    }
    raw.starGods = copies;
    if (!raw.starEssence || typeof raw.starEssence !== 'object') raw.starEssence = {};
    STAR_ESSENCES.forEach(e => {
      raw.starEssence[e.id] = Math.max(0, Math.floor(Number(raw.starEssence[e.id]) || 0));
    });
    ensureExpFruitState(raw);
    if (typeof raw.learningPotion !== 'number') raw.learningPotion = 2;
    if (typeof raw.peerlessPotion !== 'number') raw.peerlessPotion = 0;
    if (typeof raw.kingPotion !== 'number') raw.kingPotion = 0;
    const equippedCopyUids = new Set();
    Object.keys(raw.pets).forEach(id => {
      const p = raw.pets[id];
      const def = PETS[id];
      if (!p.talents) {
        const old = clamp(Number(p.talent) || 40, 0, 100);
        p.talents = {};
        STAT_KEYS.forEach(k => { p.talents[k] = old; });
      } else {
        STAT_KEYS.forEach(k => { p.talents[k] = clamp(Number(p.talents[k]) || 0, 0, 100); });
      }
      p.talentPity = Number.isFinite(p.talentPity) ? p.talentPity : 0;
      p.learning = p.learning || emptyLearning();
      LEARN_KEYS.forEach(k => { p.learning[k] = clamp(Number(p.learning[k]) || 0, 0, MAX_LEARNING_STAT); });
      if (!Number.isFinite(p.learningCap)) p.learningCap = Math.min(MAX_LEARNING_TOTAL, learningTotal(p.learning));
      p.learningCap = clamp(p.learningCap, 0, MAX_LEARNING_TOTAL);
      const oldSlots = Array.isArray(p.starGods) ? p.starGods : [];
      p.starGods = [0, 1, 2].map(i => {
        const it = oldSlots[i];
        if (!it) return null;
        const godId = it.id || it.godId;
        const def = STAR_GOD_BY_ID[godId];
        if (!def) return null;
        let copy = it.uid ? copies.find(c => c.uid === it.uid && c.id === godId) : null;
        if (copy && equippedCopyUids.has(copy.uid)) copy = null;
        if (!copy) {
          const slotLevel = clamp(Math.floor(Number(it.level) || 1), 1, def.maxLevel);
          copy = copies.find(c => c.id === godId && !equippedCopyUids.has(c.uid) && c.level === slotLevel);
          if (!copy) copy = copies.find(c => c.id === godId && !equippedCopyUids.has(c.uid));
        }
        if (!copy) copy = addMigratedStarGod({ level: it.level }, godId);
        equippedCopyUids.add(copy.uid);
        return { uid: copy.uid, id: copy.id, level: copy.level };
      });
      delete p.star;
      delete p.talent;
      p.skillLevel = 1; // 技能升级已取消
      p.evolved = !!p.evolved;
      if (def && def.noEvolution) p.evolved = false;
      p.level = clamp(Number(p.level) || 1, 1, maxLevelFor(p));
      if (!p.evolved && def && !def.noEvolution && p.level >= EVOLVE_LEVEL) p.evolved = true;
    });
    ensureDailySignInState(raw);
    ensureGachaState(raw);
    ensureSweepState(raw);
    return raw;
  }

  // ---------------------------------------------------------------------------
  // 导出
  // ---------------------------------------------------------------------------

  return {
    VERSION, SAVE_KEY, STAT_KEYS, LEARN_KEYS, STAT_LABEL, ELEMENT_LABEL, ROLE_LABEL, ATK_LABEL,
    ELEMENT_COLOR, VFX_COLOR, FORMATION_ORDER, FORMATIONS, GRID_ROWS, LANE_LABEL, CLASSIC_ROSTER: CLASSIC.roster,
    RARITY_ORDER, RARITY_INFO, rarityOf, EXTRA_PET_IDS, EXTRA_STAGE_UNLOCK_ORDER, EXTRA_SHOP_IDS,
    PET_ORDER, STARTERS, PETS, STAGES, STAGE_BY_ID, STAGE_BLURB, STAGE_PET_UNLOCKS, SHOP_ITEMS,
    MAX_LEVEL_BASE, MAX_LEVEL_EVOLVED, MAX_STAR, MAX_SKILL, MAX_TALENT,
    MAX_LEARNING_TOTAL, MAX_LEARNING_STAT, EVOLVE_LEVEL, EVOLVE_COST,
    EXP_FRUITS, EXP_FRUIT_BY_ID, EXP_FRUIT_SMALL_EXP, EXP_FRUIT_BIG_EXP,
    TALENT_TIERS, TALENT_TIER_MID, TALENT_REROLL_COST, TALENT_REROLL_COSTS, TALENT_PITY_LIMIT, LEARNING_POTION_GAIN,
    PEERLESS_TALENT_FLOOR, KING_TALENT_FLOOR, STAR_GOD_SLOT_LEVELS, STAR_GOD_DRAW_COST,
    STAR_GOD_TEN_DRAW_COST, STAR_GODS, STAR_GOD_BY_ID, starGodValueAt, starGodBonuses, STAR_GOD_HUNT_TABLE,
    STAR_ESSENCES, STAR_ESSENCE_BY_ID, STAR_GOD_EXP_STEP, emptyStarEssence,
    SIGN_IN_REWARDS, signInDayKey, signInStatus, claimSignIn,
    GACHA_SINGLE_COST, GACHA_TEN_COST, GACHA_BADGES_PER_PULL, GACHA_GRAND_COST,
    GACHA_POOL, GACHA_POOL_TOTAL_WEIGHT, GACHA_GROUPS, GACHA_DUPLICATE_BADGES,
    GACHA_EXCHANGE, GACHA_EXCHANGE_BY_ID, gachaCost, gachaStatus, gachaDraw,
    gachaExchange, gachaUnownedPetIds, gachaPoolEntryForRoll,
    SWEEP_DAILY_LIMIT, SWEEP_STEP_INTERVAL_MS, isChapterCleared, sweepUsed,
    sweepRemaining, sweepChapterStatus, sweepStage,
    starEssenceOwned, addStarEssence, starGodExp, starGodExpNeeded, useStarEssence,
    starGodPowerBonus, STAR_GOD_POWER_PER_LEVEL, POWER_BASE_SCALE, LEARNING_POWER_SCALE,
    starGodOwnedCount, starGodLevel, starGodSpareCount,
    starGodCopy, starGodEquippedInfo,
    talentScore, talentTierIndexForScore, talentTierIndex, talentTierName, initialTalents,
    talentRerollCost, rollTalent, rollTalentBatch, applyTalentPotion, useLearningPotion, addStarGod, synthesizeStarGod,
    drawStarGod, equipStarGod, unequipStarGod, migrateSave,
    learningTotal,
    mulberry32, hashSeed, clamp, laneOf, rowOf, elementMultiplier,
    expNeeded, maxLevelFor, computeStats, powerOfStats, petPower, maxPetPower, maxPetPowerBuild, petDisplayName,
    formOf, petFormIndex, skillDef, skillOf, petArt, evolutionMultiplier,
    powerWithFormation, statsWithFormation, enemyPowerFor, recommendedPowerFor,
    bossDropChances, normalDropChances, rareDropChances, enemyMember, shopPetLevel,
    simulateBattle, validateTeamSetup, battleMvp, stageRewards, stageExp, stageBattleSetup,
    newPetState, createGame, lineupMembers, lineupPower, autoFillLineup, setFormation,
    placePet, removePlacement, dropPetOnSlot, addPet, isStageUnlocked, grantVictory,
    evolvePet,
    allocateLearning, applyLearningPlan, resetLearning, buyItem, validateSave,
    addExpToPet, useExpFruit, ensureExpFruitState, addExpFruit, expFruitOwned
  };
});
