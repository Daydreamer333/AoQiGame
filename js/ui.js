/*
 * 微光驯灵录 - 界面层
 * 依赖 js/core.js 暴露的 window.AQ。
 */
(function () {
  'use strict';

  const AQ = window.AQ;
  if (!AQ) {
    document.body.innerHTML = '<p style="padding:24px">规则内核没有加载成功，请确认 js/core.js 存在。</p>';
    return;
  }
  const TOTAL_STAGES = AQ.STAGES.length;
  const TOTAL_PETS = AQ.PET_ORDER.length;
  const CHAPTER_NUMERALS = ['第一章', '第二章', '第三章', '第四章', '第五章', '第六章', '第七章', '第八章', '第九章', '第十章'];
  const CHAPTER_META = (() => {
    const list = [];
    AQ.STAGES.forEach(stage => {
      let chapter = list.find(item => item.id === stage.chapter);
      if (!chapter) {
        chapter = { id: stage.chapter, name: stage.chapterName, stages: [] };
        list.push(chapter);
      }
      chapter.stages.push(stage);
    });
    return list;
  })();

  // 当前进度所在的章节：第一个还有未通关关卡的章节；全通后停在最后一章。
  function defaultChapterId() {
    for (const chapter of CHAPTER_META) {
      if (chapter.stages.some(stage => !state.cleared.includes(stage.id))) return chapter.id;
    }
    return CHAPTER_META.length ? CHAPTER_META[CHAPTER_META.length - 1].id : 1;
  }
  // 默认 1× 现在是旧版 1× 的 75% 速度；顶部的倍速按钮相对这个新基准缩放。
  const BATTLE_BASE_SPEED = 0.75;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const fmt = n => Number(n).toLocaleString('en-US');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 极限战力悬停说明：列出真正能达到该数字的具体配置，避免“都拉满了还差一截”的误解。
  function peakPowerTitle(petId, evolved) {
    const build = AQ.maxPetPowerBuild(petId, evolved);
    if (!build) return '';
    const learn = AQ.LEARN_KEYS.filter(k => build.learning[k])
      .map(k => AQ.STAT_LABEL[k] + ' ' + build.learning[k]).join(' / ');
    return '极限战力配置：Lv.' + build.level + (build.evolved ? ' 最终形态' : ' 初始形态') +
      ' · 八项天赋 100 · 学习力 ' + learn +
      '（合计 ' + AQ.learningTotal(build.learning) + '，最多两项各 ' + AQ.MAX_LEARNING_STAT + '）' +
      ' · 星神：任意 3 种不同星神均为 Lv.3（星神战力只按装配数量和等级计，每个 Lv.3 = ' +
      (3 * AQ.STAR_GOD_POWER_PER_LEVEL).toLocaleString('en-US') + '，与种类无关）';
  }

  function starGodIconHtml(godId, cls) {
    const god = AQ.STAR_GOD_BY_ID[godId];
    if (!god) return '';
    return '<img class="sg-icon ' + (cls || '') + '" src="assets/star-gods/' + godId + '.png" alt="' +
      esc(god.name) + '图标" draggable="false">';
  }

  function starEssenceIconHtml(essenceId, cls) {
    const essence = AQ.STAR_ESSENCE_BY_ID[essenceId];
    if (!essence) return '';
    return '<img class="sg-icon ' + (cls || '') + '" src="assets/star-gods/essence-' + essenceId + '.png" alt="' +
      esc(essence.name) + '图标" draggable="false">';
  }

  const ui = {
    tab: 'adventure',
    modal: null,
    returnModal: null,
    soundOn: true,
    musicOn: true,
    musicVolume: 0.55,
    sfxVolume: 0.65,
    storageWarned: false,
    petFilter: 'all',
    petSort: 'power',
    shopTab: 'items',
    chapter: 0,
    formationPetPage: 0,
    codexOpen: false,
    signInPrompted: false,
    sweepChapter: 0
  };
  let state = null;
  let battle = null;
  let sweepTimer = null;
  let growthPopup = null;
  let growthQueue = [];
  let dragPayload = null;
  // 进入战斗前冒险页的位置，战斗结算返回时恢复。
  let adventureReturn = null;
  const FORMATION_PET_PAGE_SIZE = 10;

  const TABS = [
    { key: 'adventure', label: '冒险', glyph: '行', tip: '选择关卡并在战前调整阵型。战斗中按阵型队列自动行动；同路清完后按“下打中、中打上、上打中”转路。' },
    { key: 'formation', label: '编队', glyph: '阵', tip: '七种阵型各有五个可用格和不同的行动顺序。速度总和只决定谁先手，之后双方按各自队列交替行动。' },
    { key: 'shop', label: '精灵驿站', glyph: '驿', tip: '用金币购买学习力药水和伙伴契约；右上角宠物图鉴可查看全部精灵。' },
    { key: 'stargods', label: '星神馆', glyph: '神', tip: '用金币猎取紫色星神、大星元或无敌星元。每只精灵初始开放 1 个星神槽，Lv.15 和 Lv.25 再各解锁一个；星元可以提升星神等级。' },
    { key: 'gacha', label: '扭蛋屋', glyph: '蛋', tip: '用金币扭蛋，可能获得宠物、紫色星神、星元、养成道具与金币。无保底，每抽独立结算概率；每次扭蛋得 1 枚星愿徽章，可在兑换所兑换奖励。' }
  ];

  // ---------------------------------------------------------------------------
  // 本地存档和设置
  // ---------------------------------------------------------------------------

  function loadState() {
    try {
      const raw = localStorage.getItem(AQ.SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!AQ.validateSave(parsed)) return null;
      return AQ.migrateSave(parsed);
    } catch (err) {
      return null;
    }
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem('weiguang_xunling_settings_v1');
      if (raw) {
        const s = JSON.parse(raw);
        if (typeof s.soundOn === 'boolean') ui.soundOn = s.soundOn;
        if (typeof s.musicOn === 'boolean') ui.musicOn = s.musicOn;
        if (Number.isFinite(s.musicVolume)) ui.musicVolume = Math.max(0, Math.min(1, s.musicVolume));
        if (Number.isFinite(s.sfxVolume)) ui.sfxVolume = Math.max(0, Math.min(1, s.sfxVolume));
      }
    } catch (err) { /* 忽略损坏的设置 */ }
  }

  function saveSettings() {
    try {
      localStorage.setItem('weiguang_xunling_settings_v1', JSON.stringify({
        soundOn: ui.soundOn,
        musicOn: ui.musicOn,
        musicVolume: ui.musicVolume,
        sfxVolume: ui.sfxVolume
      }));
    } catch (err) { /* 忽略 */ }
  }

  function saveState() {
    if (!state) return;
    try {
      localStorage.setItem(AQ.SAVE_KEY, JSON.stringify(state));
    } catch (err) {
      if (!ui.storageWarned) {
        ui.storageWarned = true;
        toast('浏览器禁止了本地存档。请在菜单里复制或下载存档。', 'warn');
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 场景音乐与音效：均由 Web Audio 本地合成，不加载任何外部音频
  // ---------------------------------------------------------------------------

  function audioTrackName(scene) {
    const music = window.AQ_MUSIC;
    if (!music || typeof music.listTracks !== 'function') return '';
    const hit = music.listTracks().find(t => t.id === scene);
    return hit ? hit.name : '';
  }

  function currentMusicScene() {
    if (battle) return battle.stage && battle.stage.isBossStage ? 'boss' : 'battle';
    if (!state) return 'title';
    const start = $('#screen-start');
    if (start && !start.classList.contains('hidden')) return 'title';
    const byTab = { adventure: 'adventure', formation: 'formation', shop: 'shop', stargods: 'stargods', gacha: 'stargods' };
    return byTab[ui.tab] || 'adventure';
  }

  function syncMusic() {
    if (window.AQ_MUSIC) window.AQ_MUSIC.setScene(currentMusicScene());
  }

  function applyAudioSettings() {
    if (!window.AQ_MUSIC) return;
    window.AQ_MUSIC.configure({ enabled: ui.musicOn, volume: ui.musicVolume, sfxVolume: ui.sfxVolume });
  }

  function sfx(kind) {
    if (!ui.soundOn || !window.AQ_MUSIC) return;
    window.AQ_MUSIC.sfx(kind);
  }

  // ---------------------------------------------------------------------------
  // 提示条
  // ---------------------------------------------------------------------------

  function toast(message, kind) {
    const root = $('#toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'toast toast-' + (kind || 'info');
    el.textContent = message;
    root.appendChild(el);
    while (root.children.length > 4) root.removeChild(root.firstElementChild);
    window.setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 2800);
  }

  // ---------------------------------------------------------------------------
  // 精灵立绘：使用 assets/pets/ 下的 256×256 官方图鉴立绘；缺失时回退到 js/art.js 的 Q 版程序绘制
  // ---------------------------------------------------------------------------

  const petArtImages = {};
  function getPetArtImage(src, onReady) {
    if (!src) return null;
    let img = petArtImages[src];
    if (!img) {
      img = new Image();
      img._ready = false;
      img._waiters = [];
      img.onload = () => {
        img._ready = true;
        const waiters = img._waiters || [];
        img._waiters = [];
        waiters.forEach(fn => { try { fn(); } catch (err) { /* 忽略单次重绘失败 */ } });
      };
      img.onerror = () => { img._failed = true; img._waiters = []; };
      img.src = src;
      petArtImages[src] = img;
    }
    if (!img._ready && !img._failed && typeof onReady === 'function') img._waiters.push(onReady);
    return img;
  }

  // 每个形态使用 assets/pets/ 下的官方立绘（256x256 透明 PNG）。
  // 没有外部网络请求；图片在本地加载，加载完成后自动重绘到 canvas。
  function drawPetSprite(canvas, petId, evolved) {
    const def = AQ.PETS[petId];
    if (!def) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.width || 256, H = canvas.height || 256;
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const src = AQ.petArt(petId, evolved);
    if (!src) {
      if (window.AQ_ART && typeof window.AQ_ART.drawPetSprite === 'function') window.AQ_ART.drawPetSprite(canvas, petId, evolved);
      return;
    }
    const img = getPetArtImage(src, () => drawPetSprite(canvas, petId, evolved));
    if (!img || !img._ready) {
      if (img && img._failed && window.AQ_ART && typeof window.AQ_ART.drawPetSprite === 'function') window.AQ_ART.drawPetSprite(canvas, petId, evolved);
      return;
    }
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const scale = Math.min(W / iw, H / ih) * 0.96;
    const dw = iw * scale, dh = ih * scale;
    ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
  }

  function paintSprites(root) {
    $$('canvas.pet-canvas', root).forEach(cv => {
      drawPetSprite(cv, cv.dataset.pet, cv.dataset.evolved === '1');
    });
  }

  function spriteMarkup(petId, evolved, extraClass, pixelSize) {
    const def = AQ.PETS[petId] || {};
    const px = pixelSize || 256;
    return '<canvas class="pet-canvas ' + (extraClass || '') + '" data-pet="' + petId + '" data-evolved="' +
      (evolved ? '1' : '0') + '" data-motion="' + (def.motion || 'melee') + '" data-vfx="' + (def.vfx || 'normal') +
      '" width="' + px + '" height="' + px + '" aria-hidden="true"></canvas>';
  }

  // ---------------------------------------------------------------------------
  // 展示用小组件
  // ---------------------------------------------------------------------------

  function elemChip(el) {
    return '<span class="elem elem-' + el + '">' + AQ.ELEMENT_LABEL[el] + '</span>';
  }

  function starString(n) {
    return '★'.repeat(Math.max(0, n)) + '☆'.repeat(Math.max(0, 5 - n));
  }

  function canAfford(cost) {
    return !cost || !cost.coins || state.coins >= cost.coins;
  }

  function costText(cost) {
    const bits = [];
    if (cost && cost.coins) bits.push('金币 ' + fmt(cost.coins));
    return bits.join(' · ');
  }

  function rewardBits(reward, tile) {
    const bits = [];
    const add = (tone, label, value, icon, extraClass) => {
      const lead = icon || '<i class="reward-dot ' + tone + '"></i>';
      const cls = 'reward-chip' + (tile ? ' result-reward-tile' : '') + (extraClass ? ' ' + extraClass : '');
      const body = tile ? '<span>' + label + '</span><b>' + value + '</b>' : label + ' ' + value;
      bits.push('<span class="' + cls + '">' + lead + body + '</span>');
    };
    add('gold', '金币', fmt(reward.coins));
    if (reward.expFruit) {
      AQ.EXP_FRUITS.forEach(f => {
        const count = Number(reward.expFruit[f.id]) || 0;
        if (!count) return;
        const tone = f.id === 'small' ? 'green' : (f.id === 'big' ? 'gold' : 'violet');
        add(tone, esc(f.name), '×' + fmt(count), null, 'is-fruit');
      });
    }
    if (reward.learningPotion) add('green', '学习力药水', fmt(reward.learningPotion));
    if (reward.peerlessPotion) add('violet', '万众瞩目药', fmt(reward.peerlessPotion));
    if (reward.kingPotion) add('rose', '王者无敌药', fmt(reward.kingPotion));
    if (reward.starEssence) {
      AQ.STAR_ESSENCES.forEach(e => {
        const count = Number(reward.starEssence[e.id]) || 0;
        if (!count) return;
        add(null, esc(e.name), '×' + fmt(count), starEssenceIconHtml(e.id, 'reward-icon'), 'is-essence');
      });
    }
    return bits.join('');
  }

  function pageHead(kicker, title, sub, extra) {
    return '<div class="page-head">' +
      '<div class="page-head-copy"><div class="eyebrow small">' + kicker + '</div><h2>' + title + '</h2>' +
      (sub ? '<p class="page-sub">' + sub + '</p>' : '') + '</div>' +
      (extra || '') + '</div>';
  }

  function progressCard(label, value, percent) {
    return '<div class="progress-card"><div class="progress-head"><span>' + label + '</span><b>' + value + '</b></div>' +
      '<div class="progress-track"><i style="width:' + Math.max(0, Math.min(100, percent)) + '%"></i></div></div>';
  }

  // ---------------------------------------------------------------------------
  // 开始界面
  // ---------------------------------------------------------------------------

  function renderStartScreen() {
    const start = $('#screen-start');
    const hasSave = !!state;
    const saveLine = hasSave
      ? '<div class="save-preview"><span class="save-dot"></span>已有旅程：已通过 ' + state.cleared.length + ' / ' + TOTAL_STAGES + ' 关 · 队伍战力 ' + fmt(AQ.lineupPower(state)) + '</div>'
      : '';
    const trio = AQ.STARTERS.map(petId => {
      const d = AQ.PETS[petId];
      return '<div class="showcase-pet elem-' + d.element + '">' +
        '<div class="showcase-halo"></div>' + spriteMarkup(petId, false, 'showcase-canvas') +
        '<div class="showcase-name">' + d.name + '</div>' +
        '<div class="showcase-role">' + AQ.ELEMENT_LABEL[d.element] + ' · ' + AQ.ROLE_LABEL[d.role] + '</div></div>';
    }).join('');
    start.innerHTML =
      '<div class="start-bg" aria-hidden="true">' +
        ((window.AQ_ART_MAP && typeof window.AQ_ART_MAP.startBackdrop === 'function') ? window.AQ_ART_MAP.startBackdrop() : '') +
        '<i class="star s1"></i><i class="star s2"></i><i class="star s3"></i><i class="star s4"></i><i class="star s5"></i>' +
        '<i class="star s6"></i><i class="star s7"></i><i class="star s8"></i><i class="star s9"></i><i class="star s10"></i>' +
        '<i class="orbit o1"></i><i class="orbit o2"></i>' +
      '</div>' +
      '<div class="start-inner">' +
        '<div class="start-copy">' +
          '<div class="eyebrow"><i class="eyebrow-line"></i>单机精灵养成 · 回合制角色扮演</div>' +
          '<h1 class="hero-title">微光<span>驯灵录</span></h1>' +
          '<p class="hero-lead">五只精灵，七个阵型，一条从青芽草坡走到星陨王座的路。</p>' +
          '<p class="hero-desc">复刻早期页游的布阵、气势、超杀与三路推进；用 ' + TOTAL_PETS + ' 只经典精灵和 ' + TOTAL_STAGES + ' 道关卡，把收集、培养和推关装进一段完整的离线旅程。</p>' +
          '<div class="hero-actions">' +
            '<button class="btn btn-primary btn-xl" data-action="show-starter">' + (hasSave ? '开始新的旅程' : '开始新的旅程') + ' <span class="btn-arrow">→</span></button>' +
            (hasSave ? '<button class="btn btn-ghost btn-xl" data-action="continue">继续旅程</button>' : '') +
          '</div>' +
          saveLine +
          '<div class="start-meta"><span>本地自动存档</span><i></i><span>无需联网</span><i></i><span>经典页游画风复刻</span></div>' +
        '</div>' +
        '<div class="start-showcase">' +
          '<div class="showcase-frame">' +
            '<div class="showcase-topline"><span>今日伙伴</span><span class="mono">CLASSIC SPRITES</span></div>' +
            '<div class="showcase-stage"><div class="showcase-grid"></div><div class="showcase-trio">' + trio + '</div></div>' +
            '<div class="showcase-facts">' +
              '<div><b>' + TOTAL_PETS + '</b><span>经典精灵</span></div>' +
              '<div><b>7</b><span>九宫阵型</span></div>' +
              '<div><b>' + TOTAL_STAGES + '</b><span>试炼关卡</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="start-feature-row">' +
            '<div class="mini-feature"><i class="feature-dot gold"></i><div><b>战前布阵，战后自动</b><span>总速度、同路与转路，全都有讲究</span></div></div>' +
            '<div class="mini-feature"><i class="feature-dot cyan"></i><div><b>50 → 25 → 100</b><span>初始气势、出手受击回气、满气超杀</span></div></div>' +
          '</div>' +
        '</div>' +
        '<footer class="start-foot"><span>规则基线：2014-01 前后早期网页版的核心战斗骨架</span><span class="mono">A TURN-BASED SPIRIT ODYSSEY · CHAPTERS I–VII</span></footer>' +
      '</div>';
    paintSprites(start);
  }

  function showStartScreen() {
    $('#screen-start').classList.remove('hidden');
    $('#screen-game').classList.add('hidden');
    document.body.classList.remove('in-game');
    syncMusic();
  }

  function showGameScreen() {
    $('#screen-start').classList.add('hidden');
    $('#screen-game').classList.remove('hidden');
    document.body.classList.add('in-game');
  }

  // ---------------------------------------------------------------------------
  // 顶栏、标签、冒险、精灵、编队、商店
  // ---------------------------------------------------------------------------

  function renderTopbar() {
    const resources = [
      ['金币', state.coins || 0, 'gold']
    ].map(r => '<div class="resource-pill"><i class="res-dot ' + r[2] + '"></i><span>' + r[0] + '</span><b>' + fmt(r[1]) + '</b></div>').join('');
    $('#topbar').innerHTML =
      '<div class="topbar-inner">' +
        '<button class="brand" data-action="tab" data-tab="adventure" aria-label="回到冒险页">' +
          '<span class="brand-mark">✦</span><span class="brand-text">微光驯灵录<small>经典复刻</small></span>' +
        '</button>' +
        '<div class="resource-bar">' + resources + '</div>' +
        '<div class="topbar-actions">' +
          signInTopButtonHtml() +
          '<button class="top-btn" data-action="open-backpack" title="查看全部药水">背包</button>' +
          '<button class="top-btn" data-action="music-toggle" aria-pressed="' + (ui.musicOn ? 'true' : 'false') + '" title="切换背景音乐">' + (ui.musicOn ? '音乐 开' : '音乐 关') + '</button>' +
          '<button class="top-btn" data-action="sound-toggle" title="切换合成音效">' + (ui.soundOn ? '音效 开' : '音效 关') + '</button>' +
          '<button class="top-btn" data-action="open-menu" title="存档与菜单"><span class="top-btn-wide">存档 / </span>菜单</button>' +
        '</div>' +
      '</div>';
  }

  function renderTabs() {
    $('#tabs').innerHTML = TABS.map(tab =>
      '<button class="tab-btn' + (ui.tab === tab.key ? ' active' : '') + '" data-action="tab" data-tab="' + tab.key + '">' +
        '<span class="tab-glyph">' + tab.glyph + '</span><span class="tab-label">' + tab.label + '</span>' +
      '</button>'
    ).join('');
  }

  function renderView() {
    const view = $('#view');
    let html;
    if (ui.tab === 'formation') html = renderFormation();
    else if (ui.tab === 'shop') html = ui.codexOpen ? renderSpirits() : renderShop();
    else if (ui.tab === 'stargods') html = renderStarGods();
    else if (ui.tab === 'gacha') html = renderGacha();
    else { ui.tab = 'adventure'; html = renderAdventure(); }
    view.innerHTML = html;
    paintSprites(view);
    const tab = TABS.find(t => t.key === ui.tab) || TABS[0];
    const tipbar = $('#tipbar');
    if (ui.tab === 'formation') {
      tipbar.innerHTML = '';
      tipbar.classList.add('hidden');
      return;
    }
    tipbar.classList.remove('hidden');
    tipbar.innerHTML = '<span class="tip-glyph">TIP</span><span>' + tab.tip + '</span>';
  }

  function renderGame() {
    if (!state) { showStartScreen(); return; }
    showGameScreen();
    renderTopbar();
    renderTabs();
    renderView();
    syncMusic();
  }

  function chapterSwitchHtml(selectedId, currentId) {
    const tabs = CHAPTER_META.map(ch => {
      const done = ch.stages.filter(stage => state.cleared.includes(stage.id)).length;
      const passed = done === ch.stages.length;
      const status = passed ? 'passed' : (ch.id === currentId ? 'current' : 'locked');
      const statusText = status === 'passed' ? '已通' : (status === 'current' ? '当前' : '未解锁');
      const selected = ch.id === selectedId;
      const chapterIndex = CHAPTER_NUMERALS[ch.id - 1] || ('第' + ch.id + '章');
      return '<button type="button" class="chapter-tab' + (selected ? ' active' : '') + ' is-' + status +
        '" aria-pressed="' + (selected ? 'true' : 'false') + '" data-action="select-chapter" data-chapter="' + ch.id +
        '" aria-label="' + esc(chapterIndex + ' ' + ch.name + '，进度 ' + done + '/' + ch.stages.length + '，' + (passed ? '已通过' : (status === 'current' ? '当前章节' : '未解锁'))) + '">' +
        '<span class="chapter-tab-seal" aria-hidden="true">' + String(ch.id).padStart(2, '0') + '</span>' +
        '<span class="chapter-tab-copy"><b>' + esc(ch.name) + '</b><small><i class="chapter-tab-dot is-' + status + '" aria-hidden="true"></i>' + statusText + ' · ' + done + '/' + ch.stages.length + '</small></span>' +
      '</button>';
    }).join('');
    return '<div class="chapter-switch" id="chapter-switch">' +
      '<div class="chapter-switch-head"><span class="chapter-switch-title">章节切换</span><span class="chapter-switch-note">轻点岛屿或章节标签，查看对应关卡</span></div>' +
      '<div class="chapter-tabs" role="group" aria-label="章节切换">' + tabs + '</div>' +
    '</div>';
  }

  function stageCardHtml(stage) {
    const unlocked = AQ.isStageUnlocked(state, stage.id);
    const isCleared = state.cleared.includes(stage.id);
    const rw = AQ.stageRewards(stage.id);
    const reward = isCleared ? rw.repeat : rw.first;
    const unlock = AQ.STAGE_PET_UNLOCKS[stage.id];
    const unlockName = unlock ? AQ.petDisplayName(unlock.petId, !!unlock.evolved) : null;
    const elementChips = Array.from(new Set(stage.enemies.map(e => AQ.PETS[e.petId].element)))
      .map(el => '<span class="stage-elem elem-' + el + '">' + AQ.ELEMENT_LABEL[el] + '</span>').join('');
    const cls = 'stage-card ' + (isCleared ? 'is-cleared ' : '') + (stage.isBossStage ? 'is-boss ' : '') + (!unlocked ? 'is-locked ' : 'is-open');
    const attrs = ' data-stage="' + stage.id + '"' + (unlocked ? ' data-action="open-stage"' : ' disabled');
    const status = !unlocked ? '<span class="stage-status locked">未解锁</span>'
      : (isCleared ? '<span class="stage-status cleared">已通过</span>' : '<span class="stage-status open">可挑战</span>');
    return '<button type="button" class="' + cls + '"' + attrs + ' aria-label="第' + stage.id + '关 ' + stage.name + '">' +
      '<div class="stage-card-top"><span class="stage-card-tags"><span class="stage-no">STAGE ' + String(stage.id).padStart(2, '0') + '</span>' + (stage.isBossStage ? '<span class="stage-boss-chip">BOSS</span>' : '') + '</span>' + status + '</div>' +
      '<h3 class="stage-name">' + stage.name + '</h3>' +
      '<p class="stage-blurb">' + AQ.STAGE_BLURB[stage.id] + '</p>' +
      '<div class="stage-elements">' + elementChips + '<span class="stage-elem-count">' + stage.enemies.length + ' 名对手</span></div>' +
      '<div class="stage-meta"><span>推荐 Lv.' + stage.recommended + '</span><span>' + AQ.FORMATIONS[stage.formation].name + '</span></div>' +
      '<div class="stage-reward-line"><span class="reward-label">' + (isCleared ? '重复奖励' : '首通奖励') + '</span><div class="reward-row">' + rewardBits(reward) + '</div></div>' +
      (unlockName ? '<div class="stage-unlock ' + (isCleared ? 'already' : '') + '"><i></i>' + (isCleared ? '首通伙伴已加入：' : '首通伙伴：') + unlockName + (unlock ? ' Lv.' + unlock.level + (unlock.evolved ? ' · 已进化' : '') : '') + '</div>' : '') +
      '<div class="stage-cta">' + (!unlocked ? '通过第 ' + (stage.id - 1) + ' 关后解锁' : (isCleared ? '再次挑战' : '进入战前准备')) + ' <span>→</span></div>' +
    '</button>';
  }

  function renderAdventure() {
    const cleared = state.cleared.length;
    let html = pageHead('ADVENTURE / 冒险之路', '从草坡出发', '先布阵，再开战。',
      progressCard('通关进度', cleared + ' / ' + TOTAL_STAGES, cleared / TOTAL_STAGES * 100));
    const currentId = defaultChapterId();
    const selectedId = CHAPTER_META.some(ch => ch.id === ui.chapter) ? ui.chapter : currentId;
    ui.chapter = selectedId;
    if (window.AQ_ART_MAP && typeof window.AQ_ART_MAP.adventureMap === 'function') {
      html += window.AQ_ART_MAP.adventureMap(state, AQ, selectedId);
    }
    html += chapterSwitchHtml(selectedId, currentId);
    const ch = CHAPTER_META.find(item => item.id === selectedId) || CHAPTER_META[0];
    if (ch) {
      const done = ch.stages.filter(stage => state.cleared.includes(stage.id)).length;
      const chapterIndex = CHAPTER_NUMERALS[ch.id - 1] || ('第' + ch.id + '章');
      html += '<section class="chapter-block" id="chapter-' + ch.id + '" data-chapter="' + ch.id +
        '" aria-label="' + esc(chapterIndex + ' ' + ch.name + ' 关卡') + '"><div class="chapter-head">' +
        '<div><span class="chapter-index">' + chapterIndex + '</span><h3>' + esc(ch.name) + ' <small>CHAPTER ' + String(ch.id).padStart(2, '0') + '</small></h3></div>' +
        '<span class="chapter-progress">' + done + ' / ' + ch.stages.length + '</span></div><div class="stage-grid">' +
        ch.stages.map(stageCardHtml).join('') +
        '</div></section>';
    }
    return html;
  }

  function unlockHintFor(petId) {
    for (const sid of Object.keys(AQ.STAGE_PET_UNLOCKS)) {
      if (AQ.STAGE_PET_UNLOCKS[sid].petId === petId) return '首通第 ' + sid + ' 关后加入';
    }
    if (AQ.SHOP_ITEMS.some(item => item.kind === 'pet' && item.petId === petId)) return '可在精灵驿站签约';
    return '尚未相遇';
  }

  const PET_FILTERS = [
    { key: 'all', label: '全部' }, { key: 'owned', label: '已拥有' },
    { key: 'fire', label: '火' }, { key: 'water', label: '水' }, { key: 'grass', label: '草' },
    { key: 'light', label: '光' }, { key: 'dark', label: '暗' }
  ];
  const PET_SORTS = [
    { key: 'power', label: '极限战力' }, { key: 'rarity', label: '稀有度' }
  ];

  function petMatchesFilter(petId) {
    if (ui.petFilter === 'owned') return !!state.pets[petId];
    if (ui.petFilter === 'all') return true;
    return AQ.PETS[petId].element === ui.petFilter;
  }

  function spiritOrder(ids) {
    const sort = ui.petSort === 'rarity' ? 'rarity' : 'power';
    const rarityRank = petId => AQ.RARITY_ORDER.indexOf(AQ.rarityOf(petId));
    return ids.slice().sort((a, b) => {
      const ra = rarityRank(a), rb = rarityRank(b);
      const pa = AQ.maxPetPower(a), pb = AQ.maxPetPower(b);
      if (sort === 'rarity') return (rb - ra) || (pb - pa) || a.localeCompare(b);
      return (pb - pa) || (rb - ra) || a.localeCompare(b);
    });
  }

  function rarityChip(petId) {
    const rarity = AQ.rarityOf(petId);
    return '<span class="rarity-chip rarity-' + rarity + '">' + AQ.RARITY_INFO[rarity].label + '</span>';
  }

  function renderSpirits() {
    const ownedCount = Object.keys(state.pets).length;
    const lvl = AQ.shopPetLevel(state);
    const shown = spiritOrder(AQ.PET_ORDER.filter(petMatchesFilter));
    let html = pageHead('SPIRITS / 宠物图鉴', '宠物图鉴', TOTAL_PETS + ' 只 · 5 属性 · 5 定位',
      '<div class="codex-head-actions"><div class="head-stat"><span>已拥有</span><b>' + ownedCount + ' <small>/ ' + TOTAL_PETS + '</small></b></div>' +
      '<button type="button" class="btn btn-small btn-ghost codex-back-btn" data-action="close-codex">返回精灵驿站</button></div>');
    html += '<div class="filter-bar codex-filter-bar">' + PET_FILTERS.map(f =>
      '<button type="button" class="filter-pill' + (ui.petFilter === f.key ? ' active' : '') + '" data-action="pet-filter" data-filter="' + f.key + '">' + f.label + '</button>'
    ).join('') + '<span class="filter-count">显示 ' + shown.length + ' / ' + TOTAL_PETS + ' 只</span></div>';
    html += '<div class="codex-sort-bar"><span class="codex-sort-label">排序</span>' + PET_SORTS.map(s =>
      '<button type="button" class="filter-pill codex-sort-pill' + (ui.petSort === s.key ? ' active' : '') + '" data-action="pet-sort" data-sort="' + s.key + '">' + s.label + '</button>'
    ).join('') + '</div>';
    html += '<div class="roster-grid">';
    shown.forEach(petId => {
      const def = AQ.PETS[petId];
      const pet = state.pets[petId];
      if (pet) {
        const name = AQ.petDisplayName(petId, pet.evolved);
        html += '<button type="button" class="pet-card owned elem-' + def.element + '" data-action="open-pet" data-pet="' + petId + '">' +
          '<div class="pet-card-art">' + spriteMarkup(petId, pet.evolved, 'pet-card-canvas') +
            '<span class="pet-level">Lv.' + pet.level + '</span>' + (pet.evolved ? '<span class="pet-evolved-tag">已进化</span>' : '') + '</div>' +
          '<div class="pet-card-main"><div class="pet-name-row"><strong>' + name + '</strong>' + elemChip(def.element) + rarityChip(petId) + '</div>' +
            '<div class="pet-role-line">' + AQ.ROLE_LABEL[def.role] + ' · ' + AQ.ATK_LABEL[def.atkType] + ' <span class="stars-mini talent-mini">天赋·' + AQ.talentTierName(pet) + ' ' + AQ.talentScore(pet) + '</span></div>' +
            '<div class="pet-power">战力 ' + fmt(AQ.petPower(petId, pet)) + ' <small class="pet-max-power">极限 ' + fmt(AQ.maxPetPower(petId)) + '</small></div></div>' +
          '<span class="pet-card-arrow">→</span>' +
        '</button>';
      } else if (AQ.SHOP_ITEMS.some(item => item.kind === 'pet' && item.petId === petId)) {
        const evolved = !def.noEvolution && lvl >= AQ.EVOLVE_LEVEL;
        const sample = AQ.newPetState(petId, lvl, { source: 'shop', evolved });
        html += '<button type="button" class="pet-card is-contract elem-' + def.element + '" data-action="open-shop-pet" data-pet="' + petId + '" data-contract="1">' +
          '<div class="pet-card-art">' + spriteMarkup(petId, evolved, 'pet-card-canvas') +
            '<span class="pet-level">可签约</span>' + (evolved ? '<span class="pet-evolved-tag">已进化</span>' : '') + '</div>' +
          '<div class="pet-card-main"><div class="pet-name-row"><strong>' + AQ.petDisplayName(petId, evolved) + '</strong>' + elemChip(def.element) + rarityChip(petId) + '</div>' +
            '<div class="pet-role-line">' + AQ.ROLE_LABEL[def.role] + ' · ' + AQ.ATK_LABEL[def.atkType] + ' <span class="stars-mini talent-mini">天赋·' + AQ.talentTierName(sample) + ' ' + AQ.talentScore(sample) + '</span></div>' +
            '<div class="pet-power">极限战力 ' + fmt(AQ.maxPetPower(petId)) + ' <small class="pet-max-power">签约后 Lv.' + lvl + '</small></div></div>' +
          '<span class="pet-card-arrow">→</span>' +
        '</button>';
      } else {
        html += '<div class="pet-card is-unknown elem-' + def.element + '" data-pet="' + petId + '">' +
          '<div class="pet-card-art">' + spriteMarkup(petId, false, 'pet-card-canvas silhouette') + '<span class="pet-level">？？？</span></div>' +
          '<div class="pet-card-main"><div class="pet-name-row"><strong>未相遇的伙伴</strong>' + rarityChip(petId) + '</div>' +
            '<div class="pet-role-line">' + AQ.ELEMENT_LABEL[def.element] + ' · ' + AQ.ROLE_LABEL[def.role] + '</div>' +
            '<div class="pet-power pet-hint">' + unlockHintFor(petId) + '</div></div></div>';
      }
    });
    html += '</div>';
    if (!shown.length) html += '<div class="empty-state">这个筛选条件下还没有精灵。换个筛选看看。</div>';
    return html;
  }

  function currentFormation() {
    return AQ.FORMATIONS[state.lineup.formation];
  }

  function teamSpeedTotal() {
    return AQ.lineupMembers(state).reduce((sum, m) => sum + AQ.computeStats(m.petId, m).spd, 0);
  }

  function formationPillsHtml() {
    return '<div class="formation-pills">' + AQ.FORMATION_ORDER.map(key => {
      const f = AQ.FORMATIONS[key];
      return '<button type="button" class="formation-pill' + (state.lineup.formation === key ? ' active' : '') +
        '" data-action="formation" data-formation="' + key + '"><span class="pill-name">' + f.name + '</span>' +
        '<span class="pill-effect">' + f.effectText + '</span></button>';
    }).join('') + '</div>';
  }

  function boardHtml(showCaption) {
    const f = currentFormation();
    const placements = state.lineup.placements;
    const colLabels = '<span></span><span class="board-col-label">后排</span><span class="board-col-label">中排</span><span class="board-col-label">前排</span>';
    const rows = AQ.GRID_ROWS.map((row, rowIndex) => {
      const laneNames = ['上路', '中路', '下路'];
      return '<span class="lane-tag">' + laneNames[rowIndex] + '</span>' + row.map(slot => {
        const usable = f.slots.includes(slot);
        const petId = placements[String(slot)];
        if (petId && usable && state.pets[petId]) {
          const p = state.pets[petId];
          const cellPower = AQ.powerWithFormation(petId, p, state.lineup.formation);
          return '<div class="board-cell occupied" role="button" tabindex="0" data-action="open-pet" data-pet="' + petId + '" data-drop-slot="' + slot + '" data-drag-pet="' + petId + '" data-drag-from="' + slot + '" draggable="true" title="点击打开培养 · 拖到其他格移动/互换 · ' + AQ.petDisplayName(petId, p.evolved) + ' · 战力 ' + fmt(cellPower) + '">' +
            '<span class="cell-number">' + slot + '</span>' + spriteMarkup(petId, p.evolved, 'board-canvas') +
            '<span class="cell-name">' + AQ.petDisplayName(petId, p.evolved) + '</span><span class="cell-lv">Lv.' + p.level + ' · 战' + fmt(cellPower) + '</span>' +
            '<button type="button" class="cell-remove" data-action="remove-slot" data-slot="' + slot + '" title="撤下 ' + AQ.petDisplayName(petId, p.evolved) + '">×</button>' +
          '</div>';
        }
        if (usable) {
          return '<div class="board-cell usable empty" data-drop-slot="' + slot + '"><span class="cell-number">' + slot +
            '</span><span class="cell-plus">＋</span><span class="cell-empty-label">空位</span></div>';
        }
        return '<div class="board-cell unavailable"><span class="cell-number">' + slot + '</span><span class="cell-off">×</span></div>';
      }).join('');
    }).join('');
    return '<div class="board-shell"><div class="board-grid">' + colLabels + rows + '</div>' +
      (showCaption === false ? '' : '<p class="board-caption">拖拽布阵，格间互换；点击精灵培养，× 撤下。</p>') + '</div>';
  }

  function roleTagHtml(role) {
    const label = AQ.ROLE_LABEL[role];
    if (!label) return '';
    return '<span class="role-tag role-' + role + '" title="定位：' + label + '">' + label + '</span>';
  }

  function formationPetPageInfo() {
    const placed = new Set(Object.values(state.lineup.placements));
    const formationKey = state.lineup.formation;
    const powerOf = petId => AQ.powerWithFormation(petId, state.pets[petId], formationKey);
    const owned = Object.keys(state.pets).sort((a, b) => {
      const ap = placed.has(a) ? 1 : 0, bp = placed.has(b) ? 1 : 0;
      if (ap !== bp) return bp - ap;
      return powerOf(b) - powerOf(a);
    });
    const pages = Math.max(1, Math.ceil(owned.length / FORMATION_PET_PAGE_SIZE));
    const page = Math.min(Math.max(0, ui.formationPetPage || 0), pages - 1);
    ui.formationPetPage = page;
    return { placed, owned, powerOf, pages, page };
  }

  function formationPetPagerHtml(info) {
    if (!info.owned.length) return '';
    return '<div class="formation-pet-pager">' +
      '<button type="button" class="formation-page-btn" data-action="formation-pet-page" data-page="' + (info.page - 1) + '" aria-label="上一页"' + (info.page <= 0 ? ' disabled' : '') + '>‹</button>' +
      '<span class="formation-page-info">' + (info.page + 1) + ' / ' + info.pages + '</span>' +
      '<button type="button" class="formation-page-btn" data-action="formation-pet-page" data-page="' + (info.page + 1) + '" aria-label="下一页"' + (info.page >= info.pages - 1 ? ' disabled' : '') + '>›</button>' +
    '</div>';
  }

  function trayHtml(compact) {
    const info = formationPetPageInfo();
    if (!info.owned.length) return '<p class="empty-tray">还没有精灵。</p>';
    const start = info.page * FORMATION_PET_PAGE_SIZE;
    const shown = info.owned.slice(start, start + FORMATION_PET_PAGE_SIZE);
    return '<div class="tray-list">' + shown.map(petId => {
      const p = state.pets[petId];
      const inTeam = info.placed.has(petId);
      const trayPower = info.powerOf(petId);
      const def = AQ.PETS[petId] || {};
      return '<div class="tray-pet' + (inTeam ? ' is-placed' : '') + '" data-action="open-pet" data-pet="' + petId + '" data-drag-pet="' + petId + '" data-power="' + trayPower + '" data-status="' + (inTeam ? 'placed' : 'bench') + '" draggable="true"' +
        ' title="点击打开培养 · 拖到棋盘格上阵">' + spriteMarkup(petId, p.evolved, 'tray-canvas') +
        '<span class="tray-info"><span class="tray-name-row"><b>' + AQ.petDisplayName(petId, p.evolved) + '</b>' + roleTagHtml(def.role) + '</span><small>Lv.' + p.level + ' · 战' + fmt(trayPower) + (inTeam ? ' · 已上阵' : '') + '</small></span>' +
        (compact ? '' : '<button type="button" class="tray-mini-btn" data-action="place-pet" data-pet="' + petId + '">' + (inTeam ? '撤下' : '上阵') + '</button>') + '</div>';
    }).join('') + '</div>' + formationPetPagerHtml(info);
  }

  function formationEditorHtml() {
    const f = currentFormation();
    return '<div class="formation-editor formation-redesign">' +
      '<div class="formation-layout">' +
        '<section class="formation-board-pane" aria-label="阵型与布阵">' +
          '<div class="formation-topline">' +
            '<div class="formation-title"><h3>阵型</h3><span class="formation-current">' + f.name + ' · ' + f.effectText + '</span></div>' +
            '<div class="formation-power-group">' +
              '<div class="formation-speed"><span>全员速度</span><b>' + fmt(teamSpeedTotal()) + '</b></div>' +
              '<div class="formation-team-power"><span>战力</span><b>' + fmt(AQ.lineupPower(state)) + '</b></div>' +
            '</div>' +
          '</div>' +
          formationPillsHtml() +
          '<div class="formation-board-area">' + boardHtml(false) + '</div>' +
          '<div class="formation-board-actions">' +
            '<button type="button" class="btn btn-small btn-primary" data-action="auto-fill">自动上阵</button>' +
            '<button type="button" class="btn btn-small btn-ghost" data-action="clear-lineup">清空</button>' +
          '</div>' +
        '</section>' +
        '<aside class="formation-pet-pane" aria-label="我的精灵">' +
          '<div class="section-mini-head"><h3>我的精灵</h3><span>' + Object.keys(state.pets).length + ' 只</span></div>' +
          trayHtml() +
        '</aside>' +
      '</div>' +
      sweepPanelHtml() +
    '</div>';
  }

  function renderFormation() {
   return formationEditorHtml();
 }

  // ---------------------------------------------------------------------------
  // 章节扫荡：布阵页入口、扫荡弹窗与逐步揭示的扫荡过程
  // ---------------------------------------------------------------------------
  function sweepClearedChapters() {
    return CHAPTER_META.filter(ch => AQ.isChapterCleared(state, ch.id));
  }

  function sweepSelectedChapterId() {
    const list = sweepClearedChapters();
    if (!list.length) return 0;
    const wanted = Number(ui.sweepChapter) || 0;
    if (list.some(ch => ch.id === wanted)) return wanted;
    ui.sweepChapter = list[list.length - 1].id;
    return ui.sweepChapter;
  }

  function sweepChapterNumerals(chapterId) {
    return CHAPTER_NUMERALS[chapterId - 1] || ('第' + chapterId + '章');
  }

  function sweepPanelHtml() {
    const chapters = sweepClearedChapters();
    if (!chapters.length) return '';
    const chapterId = sweepSelectedChapterId();
    const ch = CHAPTER_META.find(c => c.id === chapterId) || chapters[chapters.length - 1];
    const status = AQ.sweepChapterStatus(state, ch.id);
    const anyRemaining = status.stages.some(st => st.remaining > 0);
    const remainText = status.remaining > 0
      ? '今日剩余 <b>' + fmt(status.remaining) + '</b> 次'
      : (anyRemaining ? '部分关卡仍有次数' : '今日次数已用完');
    const tabs = chapters.map(c => '<button type="button" class="sw-chapter-tab' + (c.id === ch.id ? ' active' : '') +
      '" data-action="select-sweep-chapter" data-chapter="' + c.id + '">' + sweepChapterNumerals(c.id) + ' · ' + esc(c.name) + '</button>').join('');
    const rows = status.stages.map(st => '<div class="sw-stage-row' + (st.remaining > 0 ? '' : ' is-empty') + '">' +
      '<span class="sw-stage-no">第 ' + st.stageId + ' 关</span>' +
      '<b class="sw-stage-name">' + esc(st.name) + '</b>' +
      (st.isBossStage ? '<span class="sw-stage-boss">BOSS</span>' : '') +
      '<span class="sw-stage-remain">今日剩余 <b>' + st.remaining + '</b> / ' + status.limit + ' 次</span>' +
    '</div>').join('');
    return '<section class="sw-panel" aria-label="章节扫荡">' +
      '<div class="sw-panel-head"><div class="sw-panel-title"><span class="eyebrow small">SWEEP / 章节扫荡</span><h3>章节扫荡</h3></div>' +
        '<div class="sw-chapter-tabs" role="tablist" aria-label="选择扫荡章节">' + tabs + '</div></div>' +
      '<div class="sw-panel-body">' +
        '<div class="sw-stage-list">' + rows + '</div>' +
        '<div class="sw-panel-action">' +
          '<div class="sw-action-main">' +
            '<button type="button" class="btn btn-primary sw-start-btn" data-action="start-chapter-sweep" data-chapter="' + ch.id + '"' + (anyRemaining ? '' : ' disabled') + '>开始扫荡</button>' +
            '<span class="sw-main-remain">' + remainText + '</span>' +
          '</div>' +
          '<small class="sw-panel-hint">依次扫荡本章各关 · 每 0.8 秒显示一关 · 扫荡中可随时停止</small>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function sweepResultItems(res) {
    const items = [];
    const push = (key, name, count, extra) => {
      const n = Math.floor(Number(count) || 0);
      if (n > 0) items.push(Object.assign({ key, name, count: n }, extra || {}));
    };
    const reward = res.reward || {};
    push('coins', '金币', reward.coins, { tone: 'gold', glyph: '金' });
    push('potion:learningPotion', '学习力药水', reward.learningPotion, { tone: 'green', glyph: '学' });
    push('potion:peerlessPotion', '万众瞩目药', reward.peerlessPotion, { tone: 'violet', glyph: '瞩' });
    push('potion:kingPotion', '王者无敌药', reward.kingPotion, { tone: 'rose', glyph: '王' });
    if (reward.starEssence) {
      AQ.STAR_ESSENCES.forEach(e => push('essence:' + e.id, e.name, reward.starEssence[e.id], {
        iconHtml: starEssenceIconHtml(e.id, 'sw-reward-icon')
      }));
    }
    if (reward.expFruit) {
      AQ.EXP_FRUITS.forEach(f => push('fruit:' + f.id, f.name, reward.expFruit[f.id], {
        tone: f.id === 'small' ? 'green' : (f.id === 'big' ? 'gold' : 'violet'), glyph: f.glyph
      }));
    }
    (res.randomDrops || []).forEach(d => {
      if (d.type === 'starGod') {
        push('starGod:' + d.id, '星神 · ' + d.name, 1, {
          iconHtml: '<img class="sw-reward-icon" src="assets/star-gods/' + d.id + '.png" alt="">'
        });
      } else if (d.type === 'pet') {
        push('pet:' + d.petId, '伙伴 · ' + d.name, 1, {
          iconHtml: '<img class="sw-reward-pet" src="' + esc(AQ.petArt(d.petId, false)) + '" alt="">', note: 'Lv.' + d.level
        });
      } else if (d.type === 'coins' || d.type === 'coin') {
        push('coins', '金币', d.count, { tone: 'gold', glyph: '金' });
      } else if (d.type === 'maxExpFruit') {
        push('fruit:max', '满级经验果', 1, { tone: 'violet', glyph: '满' });
      } else if (d.type === 'kingPotion') {
        push('potion:kingPotion', '王者无敌药', d.count, { tone: 'rose', glyph: '王' });
      } else if (d.type === 'peerlessPotion') {
        push('potion:peerlessPotion', '万众瞩目药', d.count, { tone: 'violet', glyph: '瞩' });
      } else if (d.type === 'learningPotion') {
        push('potion:learningPotion', '学习力药水', d.count, { tone: 'green', glyph: '学' });
      }
    });
    return items;
  }

  function sweepAggregateItems(entries) {
    const total = new Map();
    (entries || []).forEach(entry => {
      sweepResultItems(entry).forEach(it => {
        const prev = total.get(it.key);
        if (prev) prev.count += it.count;
        else total.set(it.key, Object.assign({}, it));
      });
    });
    return Array.from(total.values());
  }

  function sweepItemHtml(it) {
    const icon = it.iconHtml || '<span class="sw-item-glyph is-' + (it.tone || 'gold') + '">' + esc(it.glyph || '?') + '</span>';
    return '<span class="sw-item">' + icon +
      '<span class="sw-item-name">' + esc(it.name) + (it.note ? ' <em>' + esc(it.note) + '</em>' : '') + '</span>' +
      '<b>×' + fmt(it.count) + '</b></span>';
  }

  function sweepEntryHtml(entry, index, fresh) {
    const stage = AQ.STAGE_BY_ID[entry.stageId];
    const items = sweepResultItems(entry).map(sweepItemHtml).join('');
    const levelUps = (entry.levelUps || []);
    return '<article class="sw-sweep-row' + (fresh ? ' is-fresh' : '') + '" data-stage="' + entry.stageId + '">' +
      '<div class="sw-sweep-row-head"><span class="sw-step-no">' + String(index + 1).padStart(2, '0') + '</span>' +
        '<b>第 ' + entry.stageId + ' 关 · ' + esc(stage ? stage.name : '') + '</b><span class="sw-row-tag">已扫荡</span></div>' +
      '<div class="sw-sweep-items">' + (items || '<span class="sw-no-drop">没有物品掉落</span>') + '</div>' +
      '<div class="sw-sweep-row-foot">上阵精灵经验 +' + fmt(entry.battleExp || 0) +
        (levelUps.length ? ' · ' + levelUps.map(lu => esc(lu.name) + ' → Lv.' + lu.level).join('、') : '') + '</div>' +
    '</article>';
  }

  function sweepModalContent(m) {
    const ch = CHAPTER_META.find(c => c.id === m.chapterId);
    const total = m.queue.length;
    const done = m.entries.length;
    const chapterName = ch ? ch.name : '';
    let html = '<div class="sw-sweep-content">' +
      '<div class="sw-sweep-top">' +
        '<div><div class="eyebrow small">SWEEP / ' + (m.phase === 'done' ? '扫荡完成' : (m.phase === 'stopped' ? '已停止扫荡' : '扫荡中')) + '</div>' +
          '<h3>' + sweepChapterNumerals(m.chapterId) + ' · ' + esc(chapterName) + '</h3></div>' +
        '<div class="sw-sweep-counter"><b>' + done + '</b> / ' + total + ' 关</div>' +
      '</div>' +
      '<div class="sw-sweep-log">';
    if (!m.entries.length) {
      html += '<div class="sw-sweep-waiting"><span class="sw-spinner" aria-hidden="true"></span>准备扫荡…</div>';
    }
    m.entries.forEach((entry, index) => { html += sweepEntryHtml(entry, index, index === m.entries.length - 1); });
    if (m.phase === 'running') {
      const nextStage = AQ.STAGE_BY_ID[m.queue[m.cursor]];
      if (nextStage) {
        html += '<div class="sw-sweep-pending"><span class="sw-spinner" aria-hidden="true"></span>正在扫荡 第 ' + nextStage.id + ' 关「' + esc(nextStage.name) + '」…</div>';
      }
      html += '</div>' +
        '<div class="sw-sweep-controls"><span class="sw-sweep-hint">停止后已扫出的奖励会保留，未扫的关卡不扣次数。</span>' +
        '<button type="button" class="btn btn-ghost sw-stop-btn" data-action="stop-chapter-sweep">停止扫荡</button></div>' +
      '</div>';
      return html;
    }

    const totals = sweepAggregateItems(m.entries);
    const totalXp = m.entries.reduce((sum, entry) => sum + (Number(entry.battleExp) || 0), 0);
    const levelUpLines = [];
    m.entries.forEach(entry => (entry.levelUps || []).forEach(lu => {
      levelUpLines.push(esc(lu.name) + ' Lv.' + (lu.level - (lu.ups || 0)) + ' → Lv.' + lu.level);
    }));
    html += '</div>' +
      '<section class="sw-sweep-total">' +
        '<div class="sw-total-head"><span class="sw-total-mark">✦</span><div><h4>' +
          (m.phase === 'done' ? '扫荡完成 · 总产物' : '已停止扫荡 · 已获得产物') +
        '</h4><small>' + (m.phase === 'done' ? '本章 ' + total + ' 关已全部扫荡完毕' : '已扫荡 ' + done + ' / ' + total + ' 关，未扫的关卡没有扣除次数') + '</small></div></div>' +
        (totals.length ? '<div class="sw-total-items">' + totals.map(sweepItemHtml).join('') + '</div>' : '<p class="sw-no-drop">没有获得产物。</p>') +
        '<div class="sw-total-foot">上阵精灵经验 +' + fmt(totalXp) + (levelUpLines.length ? ' · 升级：' + levelUpLines.join('、') : '') + '</div>' +
      '</section>';
    const status = AQ.sweepChapterStatus(state, m.chapterId);
    const anyRemaining = status.stages.some(st => st.remaining > 0);
    html += '<div class="sw-sweep-actions">' +
      '<span class="sw-sweep-wallet">今日每关剩余次数见扫荡列表</span>' +
      '<button type="button" class="btn btn-ghost" data-action="close-modal">返回</button>' +
      '<button type="button" class="btn btn-primary" data-action="start-chapter-sweep" data-chapter="' + m.chapterId + '"' + (anyRemaining ? '' : ' disabled') + '>' + (anyRemaining ? '再扫荡一次' : '今日次数已用完') + '</button>' +
    '</div>' +
    '</div>';
    return html;
  }

  function cancelSweepTimer() {
    if (sweepTimer !== null) { window.clearTimeout(sweepTimer); sweepTimer = null; }
  }

  function scrollSweepToBottom() {
    const sc = document.querySelector('#modal-root .modal-scroll');
    if (sc) sc.scrollTop = sc.scrollHeight;
  }

  function scheduleSweepStep(delay) {
    cancelSweepTimer();
    sweepTimer = window.setTimeout(function () { sweepTimer = null; sweepStep(); }, delay);
  }

  function sweepStep() {
    const m = ui.modal;
    if (!m || m.type !== 'sweep' || m.phase !== 'running') return;
    if (m.cursor >= m.queue.length) { m.phase = 'done'; renderModal(); scrollSweepToBottom(); return; }
    const res = AQ.sweepStage(state, m.queue[m.cursor]);
    if (!res.ok) {
      m.phase = 'stopped';
      m.error = res.message || '';
      renderModal();
      scrollSweepToBottom();
      toast(res.message || '扫荡失败。', 'warn');
      return;
    }
    m.entries.push(res);
    m.cursor += 1;
    saveState();
    renderGame();
    if (m.cursor >= m.queue.length) m.phase = 'done';
    renderModal();
    scrollSweepToBottom();
    if (m.phase === 'running') scheduleSweepStep(AQ.SWEEP_STEP_INTERVAL_MS);
    else sfx('upgrade');
  }

  function handleStartSweep(chapterId) {
    if (!state) return;
    const ch = CHAPTER_META.find(c => c.id === Number(chapterId));
    if (!ch) return;
    if (!AQ.isChapterCleared(state, ch.id)) { toast('通关这一整章后才能扫荡。', 'warn'); return; }
    const status = AQ.sweepChapterStatus(state, ch.id);
    const queue = status.stages.filter(st => st.remaining > 0).map(st => st.stageId);
    if (!queue.length) { toast('本章每关今日扫荡次数都已用完。', 'warn'); return; }
    const previous = ui.modal;
    if (!previous || previous.type !== 'sweep') {
      ui.returnModal = previous && previous.type === 'prep' ? Object.assign({}, previous) : null;
    }
    cancelSweepTimer();
    ui.sweepChapter = ch.id;
    ui.modal = { type: 'sweep', chapterId: ch.id, queue, cursor: 0, entries: [], phase: 'running' };
    renderModal();
    sfx('click');
    scheduleSweepStep(320);
  }

  function handleStopSweep() {
    const m = ui.modal;
    if (!m || m.type !== 'sweep' || m.phase !== 'running') return;
    cancelSweepTimer();
    m.phase = 'stopped';
    renderModal();
    scrollSweepToBottom();
    sfx('click');
  }


  function renderShop() {
    let html = pageHead('SPIRIT STATION / 精灵驿站', '精灵驿站', '培养材料、伙伴契约与宠物图鉴。',
      '<div class="station-head-actions">' +
        '<div class="head-stat"><span>零钱</span><b>' + fmt(state.coins) + ' <small>金币</small></b></div>' +
        '<button type="button" class="btn btn-small btn-primary station-codex-btn" data-action="open-codex">宠物图鉴</button>' +
      '</div>');
    const materials = AQ.SHOP_ITEMS.filter(item => item.kind === 'item');
    const contracts = AQ.SHOP_ITEMS.filter(item => item.kind === 'pet' && !state.pets[item.petId]);
    if (ui.shopTab !== 'pets') ui.shopTab = 'items';
    html += '<div class="subtab-row">' +
      '<button type="button" class="subtab-btn' + (ui.shopTab === 'items' ? ' active' : '') + '" data-action="shop-tab" data-shop-tab="items">养成材料 <span>' + materials.length + '</span></button>' +
      '<button type="button" class="subtab-btn' + (ui.shopTab === 'pets' ? ' active' : '') + '" data-action="shop-tab" data-shop-tab="pets">伙伴契约 <span>' + contracts.length + '</span></button>' +
    '</div>';
    if (ui.shopTab === 'items') {
      html += '<div class="shop-grid">';
      materials.forEach(item => {
        const affordable = state.coins >= item.price;
        html += '<div class="shop-card">' +
          '<div class="shop-art"><span class="shop-item-glyph">' + ({ learning: '学' }[item.key] || '?') + '</span></div>' +
          '<div class="shop-info"><h3>' + item.name + '</h3><p>' + item.desc + '</p></div>' +
          '<button type="button" class="btn btn-small ' + (affordable ? 'btn-primary' : 'btn-ghost') + '" data-action="buy" data-key="' + item.key + '"' + (affordable ? '' : ' disabled') + '>' +
            (affordable ? '购买 · ' + fmt(item.price) + ' 金币' : '金币不足 · ' + fmt(item.price)) + '</button>' +
        '</div>';
      });
      html += '</div>';
    } else {
      if (!contracts.length) {
        html += '<div class="empty-state">精灵驿站里已经没有未签约的伙伴了。继续推关和培养吧。</div>';
      } else {
        const lvl = AQ.shopPetLevel(state);
        const joinedEvolved = lvl >= AQ.EVOLVE_LEVEL;
        html += '<div class="shop-contract-note">加入 <b>Lv.' + lvl + '</b>' + (joinedEvolved ? '（已进化）' : '') + ' · 初始天赋按稀有度</div>';
        html += '<div class="shop-grid shop-contract-grid">';
        contracts.forEach(item => {
          const p = AQ.PETS[item.petId];
          const affordable = state.coins >= item.price;
          const rarity = AQ.rarityOf(item.petId);
          const sample = AQ.newPetState(item.petId, lvl, { source: 'shop', evolved: joinedEvolved });
          html += '<div class="shop-card shop-pet" data-action="open-shop-pet" data-pet="' + item.petId + '" title="点击查看技能与属性">' +
            '<div class="shop-art">' + spriteMarkup(item.petId, joinedEvolved, 'shop-pet-canvas') + '</div>' +
            '<div class="shop-info"><h3>' + AQ.petDisplayName(item.petId, joinedEvolved) + ' <span class="rarity-chip rarity-' + rarity + '">' + AQ.RARITY_INFO[rarity].label + '</span></h3>' +
              '<p>' + item.desc + '</p>' +
              '<span class="shop-pet-meta">' + elemChip(p.element) + '<span>' + AQ.ROLE_LABEL[p.role] + ' · ' + AQ.ATK_LABEL[p.atkType] + ' · 初始天赋·' + AQ.talentTierName(sample) + '</span></span>' +
              '<button type="button" class="shop-pet-view" data-action="open-shop-pet" data-pet="' + item.petId + '">查看技能与属性 <span>→</span></button>' +
            '</div>' +
            '<button type="button" class="btn btn-small ' + (affordable ? 'btn-primary' : 'btn-ghost') + '" data-action="buy" data-key="' + item.key + '"' + (affordable ? '' : ' disabled') + '>' +
              (affordable ? '签约 · ' + fmt(item.price) + ' 金币' : '金币不足 · ' + fmt(item.price)) + '</button>' +
          '</div>';
        });
        html += '</div>';
      }
    }
    return html;
  }

  const STAR_GOD_EFFECT_LABELS = {
    hp: '生命', dodge: '闪避率', hit: '命中率', block: '格挡率', crit: '暴击率',
    patk: '物攻', matk: '魔攻', satk: '超攻', startRage: '起始气势',
    pdef: '物防', mdef: '魔防', sdef: '超防', critResist: '防暴率', breakChance: '破击率'
  };

  function godValueLabel(god, level) {
    const v = AQ.starGodValueAt(god, level);
    return god.maxBonus < 1 ? Math.round(v * 100) + '%' : fmt(v);
  }

  function starGodEffectText(god, level) {
    return (STAR_GOD_EFFECT_LABELS[god.effect] || god.effect) + ' +' + godValueLabel(god, level);
  }

  function starGodEffectSummaryHtml(god, level) {
    level = Math.max(1, Math.min(god.maxLevel, Number(level) || 1));
    const maxed = level >= god.maxLevel;
    return '<span class="sg-god-effects">' +
      '<span><em>星神效果</em>' + starGodEffectText(god, level) + '（Lv.' + level + '）</span>' +
      '<span><em>升级效果</em>' + (maxed ? '已达最高等级' : starGodEffectText(god, level + 1) + '（Lv.' + (level + 1) + '）') + '</span>' +
      '<span><em>满级效果</em>' + starGodEffectText(god, god.maxLevel) + '（Lv.' + god.maxLevel + '）</span>' +
    '</span>';
  }

  function starGodTooltipText(copy) {
    const god = AQ.STAR_GOD_BY_ID[copy.id];
    if (!god) return '';
    const expText = copy.level >= god.maxLevel
      ? '已满级'
      : fmt(copy.exp) + ' / ' + fmt(AQ.starGodExpNeeded(copy.level));
    return '满级效果：' + starGodEffectText(god, god.maxLevel) + '（Lv.' + god.maxLevel + '）\n星神经验：' + expText;
  }

  function starGodExpBarHtml(copy) {
    const god = AQ.STAR_GOD_BY_ID[copy.id];
    if (!god) return '';
    if (copy.level >= god.maxLevel) {
      return '<div class="sg-exp is-max"><div class="sg-exp-bar"><i style="width:100%"></i></div><small>已达最高等级 Lv.' + god.maxLevel + '</small></div>';
    }
    const need = AQ.starGodExpNeeded(copy.level);
    const pct = Math.max(0, Math.min(100, need > 0 ? copy.exp / need * 100 : 0));
    return '<div class="sg-exp"><div class="sg-exp-bar"><i style="width:' + pct.toFixed(1) + '%"></i></div>' +
      '<small>星神经验 ' + fmt(copy.exp) + ' / ' + fmt(need) + '</small></div>';
  }

  function ownedStarGodCardHtml(copy) {
    const god = AQ.STAR_GOD_BY_ID[copy.id];
    if (!god) return '';
    const equipped = !!AQ.starGodEquippedInfo(state, copy.uid);
    return '<article class="sg-inventory-card' + (equipped ? ' is-equipped' : '') + '" data-uid="' + esc(copy.uid) + '" data-god="' + god.id + '" title="' + esc(starGodTooltipText(copy)) + '">' +
      '<div class="sg-inventory-icon-wrap">' + starGodIconHtml(god.id, 'sg-inventory-icon') +
        (equipped ? '<span class="sg-equipped-flag">已装备</span>' : '') + '</div>' +
      '<b class="sg-inventory-name">' + esc(god.name) + '</b>' +
      '<span class="sg-inventory-level">Lv.' + copy.level + '</span>' +
      '<span class="sg-inventory-effect">' + starGodEffectText(god, copy.level) + '</span>' +
    '</article>';
  }

  function ownedStarEssenceCardHtml(essence) {
    const count = AQ.starEssenceOwned(state, essence.id);
    return '<article class="sg-essence-card" data-essence="' + essence.id + '">' +
      '<span class="sg-icon-badge sg-essence-badge">' + starEssenceIconHtml(essence.id) + '</span>' +
      '<div class="sg-essence-info"><b>' + esc(essence.name) + '</b><small>使用后 +' + fmt(essence.exp) + ' 星神经验</small></div>' +
      '<span class="sg-essence-count">×' + fmt(count) + '</span>' +
    '</article>';
  }

  function renderStarGods() {
    const copies = Array.isArray(state.starGods) ? state.starGods : [];
    const ownedEssences = AQ.STAR_ESSENCES.filter(e => AQ.starEssenceOwned(state, e.id) > 0);
    let html = pageHead('STAR GODS / 星神馆', '星神馆猎取', '紫色星神 · 大星元 · 无敌星元',
      '<div class="sg-head-tools"><button type="button" class="btn btn-small btn-primary" data-action="open-star-synthesize">星神合成</button>' +
      '<button type="button" class="btn btn-small btn-ghost" data-action="open-star-codex">星神图鉴</button></div>');
    html += '<section class="stargod-draw-panel">' +
      '<div class="sg-draw-copy"><span class="eyebrow small">HUNT / 随机猎取</span><h3>星神馆 · 金币猎取</h3>' +
      '<p>' + fmt(AQ.STAR_GOD_DRAW_COST) + ' 金币一次，' + fmt(AQ.STAR_GOD_TEN_DRAW_COST) + ' 十连。猎取结果会弹出展示；可能获得紫色星神、大星元或无敌星元，星元提升星神等级。</p>' +
      '<div class="sg-draw-actions">' +
        '<button type="button" class="btn btn-primary" data-action="draw-star-god" data-count="1"' + (state.coins >= AQ.STAR_GOD_DRAW_COST ? '' : ' disabled') + '>猎取一次 · ' + fmt(AQ.STAR_GOD_DRAW_COST) + ' 金币</button>' +
        '<button type="button" class="btn btn-ghost" data-action="draw-star-god" data-count="10"' + (state.coins >= AQ.STAR_GOD_TEN_DRAW_COST ? '' : ' disabled') + '>十连猎取 · ' + fmt(AQ.STAR_GOD_TEN_DRAW_COST) + ' 金币</button>' +
      '</div></div>' +
      '<div class="sg-draw-side"><span>我的金币</span><b>' + fmt(state.coins) + '</b></div>' +
    '</section>';
    html += '<section class="sg-owned-panel">' +
      '<div class="sg-owned-head"><div><span class="eyebrow small">MY STAR GODS</span><h3>已获星神与星元</h3></div></div>' +
      '<div class="sg-owned-section"><div class="sg-owned-section-head"><h4>星神</h4><span>精灵培养界面的星神槽可装备、更换和升级</span></div>';
    if (copies.length) {
      html += '<div class="sg-owned-gods">' + copies.map(ownedStarGodCardHtml).join('') + '</div>';
    } else {
      html += '<div class="sg-empty-note">尚未获得星神。点击上方按钮猎取，或挑战关卡。</div>';
    }
    html += '</div><div class="sg-owned-section"><div class="sg-owned-section-head"><h4>星元</h4><span>小怪与首领都会掉落，难度越高数量越多</span></div>';
    if (ownedEssences.length) {
      html += '<div class="sg-owned-essences">' + ownedEssences.map(ownedStarEssenceCardHtml).join('') + '</div>';
    } else {
      html += '<div class="sg-empty-note">尚未获得星元。去关卡战斗，获胜后就能获得星元。</div>';
    }
    html += '</div></section>' +
      '<div class="note-strip"><span>星神馆可将 2 份未装备星神合成为 1 份自选星神；点击精灵详情中的圆形星神槽可装备、更换或用星元升级。点击「星神图鉴」可查看全部星神。</span></div>';
    return html;
  }

  // ---------------------------------------------------------------------------
  // 弹窗：初始伙伴、战前准备、精灵详情、存档菜单
  // ---------------------------------------------------------------------------

  function openModal(spec) {
    ui.modal = spec;
    renderModal();
  }

  function closeModal() {
    if (ui.modal && ui.modal.type === 'sweep') cancelSweepTimer();
    const back = ui.returnModal;
    ui.returnModal = null;
    ui.modal = null;
    renderModal();
    if (back) {
      let next = back, nextReturn = null;
      if (back.backTo) {
        next = Object.assign({}, back);
        nextReturn = next.backTo;
        delete next.backTo;
      }
      ui.modal = next;
      if (nextReturn) ui.returnModal = nextReturn;
      renderModal();
    }
  }

  function rerenderModalKeepScroll() {
    const oldScroll = $('#modal-root .modal-scroll');
    const top = oldScroll ? oldScroll.scrollTop : 0;
    renderModal();
    const newScroll = $('#modal-root .modal-scroll');
    if (newScroll) newScroll.scrollTop = top;
  }

  function starGodPickerContent(petId, slot, replacing) {
    const pet = state.pets[petId];
    if (!pet) return '<p>还没有这只精灵。</p>';
    const needLv = AQ.STAR_GOD_SLOT_LEVELS[slot] || 1;
    const huntButton = '<div class="sg-picker-toolbar"><button type="button" class="btn btn-small btn-primary" data-action="goto-star-god-hall">猎取星神 →</button></div>';
    if (pet.level < needLv) return huntButton + '<p class="modal-intro">Lv.' + needLv + ' 解锁。</p>';
    const options = (state.starGods || []).filter(copy => {
      const god = AQ.STAR_GOD_BY_ID[copy.id];
      return god &&
        !AQ.starGodEquippedInfo(state, copy.uid) &&
        !(pet.starGods || []).some((it, i) => i !== slot && it && it.id === copy.id);
    });
    if (!options.length) {
      return huntButton + '<div class="sg-empty-note">没有未装备的星神可用。去星神馆猎取，或先给其他精灵卸下星神。</div>';
    }
    return huntButton + '<div class="sg-owned-gods sg-picker-inventory">' + options.map(copy => {
        const god = AQ.STAR_GOD_BY_ID[copy.id];
        return '<button type="button" class="sg-inventory-card sg-picker-inventory-card" data-action="equip-star-god" data-pet="' + petId + '" data-slot="' + slot + '" data-god="' + god.id + '" data-uid="' + esc(copy.uid) + '" title="' + esc(starGodTooltipText(copy)) + '">' +
          '<span class="sg-inventory-icon-wrap">' + starGodIconHtml(god.id, 'sg-inventory-icon') + '</span>' +
          '<b class="sg-inventory-name">' + esc(god.name) + '</b>' +
          '<span class="sg-inventory-level">Lv.' + copy.level + '</span>' +
          '<span class="sg-inventory-effect">' + starGodEffectText(god, copy.level) + '</span>' +
        '</button>';
      }).join('') + '</div>';
  }

  function starGodUpgradeContent(petId, slot) {
    const pet = state.pets[petId];
    const item = pet && pet.starGods && pet.starGods[slot];
    const copy = item && AQ.starGodCopy(state, item.uid);
    const god = copy && AQ.STAR_GOD_BY_ID[copy.id];
    if (!pet || !item || !copy || !god) return '<p class="modal-intro">这个星神槽还没有装备星神。</p>';
    const level = copy.level;
    const maxed = level >= god.maxLevel;
    const nextText = maxed ? '已达最高等级' : '升到 Lv.' + (level + 1) + ' 需要 ' + fmt(AQ.starGodExpNeeded(level)) + ' 经验';
    let html = '<div class="sg-upgrade-summary">' +
      '<span class="sg-icon-badge sg-upgrade-badge">' + starGodIconHtml(god.id) + '</span>' +
      '<div class="sg-upgrade-main"><span class="sg-quality">第 ' + (Number(slot) + 1) + ' 个槽位</span>' +
      '<h3>' + esc(god.name) + ' <em>Lv.' + level + ' / ' + god.maxLevel + '</em></h3></div></div>' +
      starGodEffectSummaryHtml(god, level) +
      '<div class="sg-upgrade-progress"><div class="sg-upgrade-progress-head"><span>星神经验</span><b>' + nextText + '</b></div>' +
      starGodExpBarHtml(copy) + '</div>' +
      '<div class="sg-essence-title"><h4>选择星元</h4><span>仅提升这份星神</span></div>' +
      '<div class="sg-picker-grid sg-essence-grid">';
    AQ.STAR_ESSENCES.forEach(essence => {
      const count = AQ.starEssenceOwned(state, essence.id);
      const disabled = maxed || count <= 0;
      const cta = maxed ? '已满级' : (count > 0 ? '使用 →' : '暂无');
      html += '<button type="button" class="sg-picker-card sg-essence-option" data-action="use-star-essence" data-pet="' + esc(petId) + '" data-slot="' + slot + '" data-essence="' + essence.id + '"' + (disabled ? ' disabled' : '') + '>' +
        '<span class="sg-picker-emblem sg-icon-badge sg-essence-thumb">' + starEssenceIconHtml(essence.id) + '</span>' +
        '<span class="sg-picker-info"><b>' + esc(essence.name) + ' <em>×' + fmt(count) + '</em></b><small>使用后 +' + fmt(essence.exp) + ' 星神经验</small></span>' +
        '<span class="sg-picker-cta">' + cta + '</span></button>';
    });
    html += '</div>' +
      '<p class="sg-upgrade-note">升级所需经验按当前等级线性增长：每次升级需要 <b>' + fmt(AQ.STAR_GOD_EXP_STEP) + ' × 当前等级</b> 经验。溢出经验会保留到下一级。</p>';
    return html;
  }

  function starGodSynthesizeContent(pickedUids, targetGodId) {
    const picked = Array.isArray(pickedUids) ? pickedUids : [];
    const spare = (state.starGods || []).filter(copy =>
      AQ.STAR_GOD_BY_ID[copy.id] && !AQ.starGodEquippedInfo(state, copy.uid));
    const chosen = picked.map(uid => spare.find(copy => copy.uid === uid)).filter(Boolean);
    const target = targetGodId && AQ.STAR_GOD_BY_ID[targetGodId];
    let html = '<p class="modal-intro">选择 2 份未装备的星神，合成 1 份自选 Lv.1 星神；材料的等级与经验不返还。</p>';
    html += '<div class="sg-synth-heading"><h4>材料星神</h4><span>已选 ' + chosen.length + ' / 2</span></div>';
    if (spare.length < 2) {
      html += '<div class="sg-empty-note">至少需要 2 份未装备的星神才能合成。可以先去猎取，或先卸下已装备的星神。</div>';
    } else {
      html += '<div class="sg-owned-gods sg-synth-sources">' + spare.map(copy => {
        const god = AQ.STAR_GOD_BY_ID[copy.id];
        const selected = picked.includes(copy.uid);
        const locked = picked.length >= 2 && !selected;
        return '<button type="button" class="sg-inventory-card sg-synth-source' + (selected ? ' is-selected' : '') +
          '" data-action="synth-source" data-uid="' + esc(copy.uid) + '" aria-pressed="' + (selected ? 'true' : 'false') + '"' +
          (locked ? ' disabled' : '') + '>' +
          '<span class="sg-inventory-icon-wrap">' + starGodIconHtml(god.id, 'sg-inventory-icon') +
            (selected ? '<span class="sg-synth-flag">已选</span>' : '') + '</span>' +
          '<b class="sg-inventory-name">' + esc(god.name) + '</b>' +
          '<span class="sg-inventory-level">Lv.' + copy.level + '</span>' +
          '<span class="sg-inventory-effect">' + starGodEffectText(god, copy.level) + '</span>' +
        '</button>';
      }).join('') + '</div>';
    }
    html += '<div class="sg-synth-heading"><h4>合成目标</h4><span>自选 1 种</span></div>' +
      '<div class="sg-codex-grid sg-synth-targets">' + AQ.STAR_GODS.map(god => {
        const selected = targetGodId === god.id;
        return '<button type="button" class="sg-codex-card sg-synth-target' + (selected ? ' is-selected' : '') +
          '" data-action="synth-target" data-god="' + god.id + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
          '<span class="sg-codex-head"><span class="sg-icon-badge sg-codex-icon">' + starGodIconHtml(god.id) + '</span>' +
            '<span class="sg-synth-name">' + esc(god.name) + '</span></span>' +
          '<span class="sg-synth-target-effect">' + starGodEffectText(god, 1) + '</span>' +
        '</button>';
      }).join('') + '</div>';
    const materialText = chosen.length
      ? chosen.map(copy => AQ.STAR_GOD_BY_ID[copy.id].name + ' Lv.' + copy.level).join(' + ')
      : '未选择';
    const ready = chosen.length === 2 && !!target;
    html += '<div class="sg-synth-confirm">' +
      '<div class="sg-synth-picked"><span>材料</span><b>' + esc(materialText) + '</b><span>目标</span><b>' +
        (target ? esc(target.name) : '未选择') + '</b></div>' +
      '<button type="button" class="btn btn-primary" data-action="confirm-star-synthesize"' +
        (ready ? '' : ' disabled') + '>合成星神</button>' +
    '</div>';
    return html;
  }

  function starCodexContent() {
    return '<p class="modal-intro">全部 ' + AQ.STAR_GODS.length + ' 种星神。Lv.3 即原版满级效果；星元可在精灵的星神槽中升级每一份星神。</p>' +
      '<div class="sg-codex-grid">' + AQ.STAR_GODS.map(god => {
        const owned = AQ.starGodOwnedCount(state, god.id);
        return '<article class="sg-codex-card' + (owned ? ' is-owned' : '') + '" data-god="' + god.id + '">' +
          '<div class="sg-codex-head"><span class="sg-icon-badge sg-codex-icon">' + starGodIconHtml(god.id) + '</span>' +
          '<div><h3>' + esc(god.name) + '</h3></div></div>' +
          starGodEffectSummaryHtml(god, 1) +
          '<div class="sg-codex-state">' + (owned
            ? '<b>已获得</b><span>每份星神等级独立</span>'
            : '<b>尚未获得</b><span>星神馆猎取或关卡掉落</span>') + '</div>' +
        '</article>';
      }).join('') + '</div>';
  }

  function starDrawResultContent(results) {
    results = results || [];
    const godResults = results.filter(r => r.kind !== 'essence');
    const essenceCount = results.length - godResults.length;
    const newCount = godResults.filter(r => r.isNew).length;
    const summaryBits = [];
    if (godResults.length) summaryBits.push(newCount ? '其中 ' + newCount + ' 种新星神' : '星神均为已拥有');
    if (essenceCount) summaryBits.push('星元 ' + essenceCount + ' 份');
    let html = '<div class="sg-draw-result-summary"><span class="eyebrow small">HUNT RESULT</span><b>获得 ' + results.length +
      ' 份奖励</b><small>' + summaryBits.join(' · ') + '</small></div>';
    if (results.length === 1) {
      const r = results[0];
      if (r.kind === 'essence') {
        const essence = AQ.STAR_ESSENCE_BY_ID[r.essenceId];
        html += '<article class="sg-draw-hero is-essence">' +
          '<span class="sg-draw-aura sg-icon-badge">' + starEssenceIconHtml(r.essenceId) + '</span>' +
          '<div class="sg-draw-hero-info"><span class="sg-draw-new-badge is-essence">星元</span>' +
          '<h3>' + esc(r.name) + ' <small>×' + fmt(r.count || 1) + '</small></h3>' +
          '<p>' + esc(essence ? essence.desc : '') + '</p>' +
          '<div class="sg-draw-meta"><span>+' + fmt(essence ? essence.exp : 0) + ' 星神经验</span></div></div></article>';
      } else {
      const god = AQ.STAR_GOD_BY_ID[r.id];
      const level = r.level || 1;
      html += '<article class="sg-draw-hero' + (r.isNew ? ' is-new' : '') + '">' +
        '<span class="sg-draw-aura sg-icon-badge">' + starGodIconHtml(r.id) + '</span>' +
        '<div class="sg-draw-hero-info"><span class="sg-draw-new-badge">' + (r.isNew ? 'NEW · 新星神' : '已拥有') + '</span>' +
        '<h3>' + esc(r.name) + '</h3>' +
        (god ? starGodEffectSummaryHtml(god, level) : '') +
        '<div class="sg-draw-meta"><span>Lv.' + level + ' / ' + (god ? god.maxLevel : '?') + '</span></div></div></article>';
      }
    } else {
      html += '<div class="sg-draw-result-grid">' + results.map(r => {
        if (r.kind === 'essence') {
          return '<article class="sg-draw-result-card is-essence" data-essence="' + r.essenceId + '">' +
            '<span class="sg-draw-card-icon sg-icon-badge">' + starEssenceIconHtml(r.essenceId) + '</span>' +
            '<b>' + esc(r.name) + '</b><small>+' + fmt(r.exp || 0) + ' 经验</small>' +
            '<em>星元 ×' + fmt(r.count || 1) + '</em></article>';
        }
        return '<article class="sg-draw-result-card' + (r.isNew ? ' is-new' : '') + '" data-god="' + r.id + '">' +
          '<span class="sg-draw-card-icon sg-icon-badge">' + starGodIconHtml(r.id) + '</span>' +
          '<b>' + esc(r.name) + '</b><small>Lv.' + (r.level || 1) + '</small>' +
          '<em>' + (r.isNew ? 'NEW' : '重复') + '</em></article>';
      }).join('') + '</div>';
    }
    html += '<div class="sg-draw-result-foot"><span>已收入星神馆的「已获星神与星元」列表。</span>' +
      '<button type="button" class="btn btn-primary" data-action="close-modal">收下奖励</button></div>';
    return html;
  }

 // ---------------------------------------------------------------------------
 // 每日签到：卡通签到板、顶栏入口与领取
 // ---------------------------------------------------------------------------

  function gachaPoolRowHtml(entry) {
    let sub = '';
    if (entry.kind === 'pet') {
      const total = AQ.PET_ORDER.filter(id => AQ.rarityOf(id) === entry.rarity).length;
      sub = total + ' 只均分 · 每只 ' + (entry.weight / 100 / total).toFixed(4) + '%';
    } else if (entry.kind === 'starGod') {
      sub = AQ.STAR_GODS.length + ' 种均分 · 每种 ' + (entry.weight / 100 / AQ.STAR_GODS.length).toFixed(4) + '% · Lv.1';
    } else if (entry.kind === 'essence') {
      const essence = AQ.STAR_ESSENCE_BY_ID[entry.essenceId];
      if (essence) sub = '星神经验 +' + fmt(essence.exp * entry.count);
    } else if (entry.kind === 'expFruit') {
      const fruit = AQ.EXP_FRUIT_BY_ID[entry.fruitId];
      if (fruit) sub = '每颗 +' + fmt(fruit.exp) + ' 经验';
    } else if (entry.kind === 'potion') {
      const meta = GACHA_POTION_META[entry.potionId];
      if (meta) sub = meta.hint;
    }
    return '<tr><td><b>' + esc(gachaPoolDisplayName(entry)) + '</b>' + (sub ? ' <span class="gg-sub">' + esc(sub) + '</span>' : '') + '</td><td>' + gachaRateText(entry.weight) + '</td></tr>';
  }

  function gachaPoolRowsHtml(groups) {
    return AQ.GACHA_POOL.filter(e => groups.indexOf(e.group) >= 0).map(gachaPoolRowHtml).join('');
  }

  function gachaPoolGroupSummary(groups) {
    return groups.map(id => gachaGroupLabel(id) + ' ' + gachaRateText(gachaGroupWeight(id))).join(' · ');
  }

  function gachaPoolModalContent() {
    const gs = AQ.gachaStatus(state);
    const grand = AQ.GACHA_EXCHANGE_BY_ID.grand;
    const remain = Math.max(0, grand.cost - gs.badges);
    const leftGroups = ['pet', 'starGod', 'essence'];
    const rightGroups = ['item', 'coins'];
    const rateLine = AQ.GACHA_GROUPS.map(g => g.name + ' ' + gachaRateText(gachaGroupWeight(g.id))).join(' + ');
    return '<div class="gg-pool-content">' +
      '<div class="gg-modal-topline">' +
        '<div class="gg-rule-box"><b>每抽独立结算，无保底、无概率递增；十连等同 10 次单抽，概率完全相同。</b><br>每次扭蛋固定获得 1 枚星愿徽章（十连 +10）。徽章可在「星愿兑换所」兑换奖励，<b>兑换不是保底</b>。抽到已拥有的宠物时，自动转化为星愿徽章。</div>' +
        '<div class="gg-ledger"><small>我的星愿徽章</small><b>' + fmt(gs.badges) + '</b><span>还差 ' + fmt(remain) + ' 枚兑换「星愿大奖」</span></div>' +
      '</div>' +
      '<div class="gg-pool-columns">' +
        '<div class="gg-table-card"><h4>宠物 · 星神 · 星元 <small>' + gachaPoolGroupSummary(leftGroups) + '</small></h4>' +
          '<table class="gg-prob"><thead><tr><th>奖励</th><th>概率</th></tr></thead><tbody>' + gachaPoolRowsHtml(leftGroups) + '</tbody></table></div>' +
        '<div class="gg-table-card"><h4>养成道具 · 金币 <small>' + gachaPoolGroupSummary(rightGroups) + '</small></h4>' +
          '<table class="gg-prob"><thead><tr><th>奖励</th><th>概率</th></tr></thead><tbody>' + gachaPoolRowsHtml(rightGroups) + '</tbody></table></div>' +
      '</div>' +
      '<div class="gg-rate-total"><span>概率按类别汇总：' + rateLine + '</span><b>合计 100.00%</b></div>' +
      '<p class="gg-note-line">宠物出现时，在该稀有度内等概率抽取；紫色星神在 ' + AQ.STAR_GODS.length + ' 种内等概率抽取。以上概率为四舍五入后的展示值，实际判定以同一份权重表为准（合计 100%）。<b>不存在保底、隐藏概率或“十连必出”</b>。</p>' +
      '<div class="gg-exchange-help"><h4>星愿兑换池</h4><div class="gg-xpool">' +
        AQ.GACHA_EXCHANGE.map(def => '<div class="gg-xpool-item' + (def.id === 'grand' ? ' is-grand' : '') + '"><span class="gg-xpool-cost">' + fmt(def.cost) + ' 星愿徽章</span><span class="gg-xpool-name">' + esc(def.name) + '</span><span class="gg-xpool-desc">' + esc(gachaExchangeDescription(def)) + '</span></div>').join('') +
      '</div></div>' +
      '<div class="gg-pool-footnote"><span>※ 兑换会扣除对应数量的徽章；累计扭蛋次数不会清零。兑换所常驻开放、不重置。</span><span>重复宠物转化：<b>' + gachaDuplicateRuleText() + '</b>（另加每次扭蛋的 1 枚）</span></div>' +
    '</div>';
  }

  function gachaResultIcon(result) {
    if (result.kind === 'pet') {
      const current = state.pets[result.petId];
      const evolved = current ? !!current.evolved : !!result.evolved;
      return '<img src="' + esc(AQ.petArt(result.petId, evolved)) + '" alt="">';
    }
    if (result.kind === 'starGod') return '<img src="assets/star-gods/' + result.id + '.png" alt="">';
    if (result.kind === 'essence') return '<img src="assets/star-gods/essence-' + result.essenceId + '.png" alt="">';
    if (result.kind === 'expFruit') {
      const fruit = AQ.EXP_FRUIT_BY_ID[result.fruitId];
      return '<span class="gg-pool-chip is-item">' + esc(fruit ? fruit.glyph : '果') + '</span>';
    }
    if (result.kind === 'potion') {
      const meta = GACHA_POTION_META[result.potionId] || { glyph: '药' };
      return '<span class="gg-pool-chip is-item">' + esc(meta.glyph) + '</span>';
    }
    if (result.kind === 'coins') return '<span class="gg-pool-chip">金</span>';
    return '';
  }

  function gachaResultCardHtml(r, i) {
    let cls = 'gg-result-card';
    let rarity = '';
    let corner = '';
    let name = '';
    let sub = '';
    if (r.kind === 'pet') {
      const info = AQ.RARITY_INFO[r.rarity] || { label: '宠物' };
      cls += ' is-' + r.rarity;
      rarity = info.label + '宠物';
      name = r.name;
      if (r.isNew) {
        corner = '<span class="gg-new">NEW</span>';
        sub = 'Lv.' + fmt(r.level || 1) + ' · 已加入队伍';
      } else {
        cls += ' is-dup';
        corner = '<span class="gg-res-tag">重复</span>';
        sub = '已拥有 → 星愿徽章 +' + fmt(r.badgeGain || 0);
      }
    } else if (r.kind === 'starGod') {
      const god = AQ.STAR_GOD_BY_ID[r.id];
      cls += ' is-god';
      rarity = '紫色星神';
      name = r.name;
      corner = r.isNew ? '<span class="gg-new">NEW</span>' : '<span class="gg-res-tag">已有</span>';
      sub = 'Lv.' + fmt(r.level || 1) + (god ? ' · ' + starGodEffectText(god, r.level || 1) : '');
    } else if (r.kind === 'essence') {
      rarity = '星元';
      name = r.name + (r.count > 1 ? ' ×' + fmt(r.count) : '');
      sub = '星神经验 +' + fmt(r.exp || 0);
    } else if (r.kind === 'expFruit') {
      rarity = '养成道具';
      name = r.name + ' ×' + fmt(r.count || 1);
      sub = '经验 +' + fmt(r.exp || 0);
    } else if (r.kind === 'potion') {
      rarity = '养成道具';
      name = r.name + (r.count > 1 ? ' ×' + fmt(r.count) : '');
      const meta = GACHA_POTION_META[r.potionId];
      sub = meta ? meta.hint : '';
    } else if (r.kind === 'coins') {
      rarity = '金币';
      name = r.name + ' ×' + fmt(r.amount || r.count || 0);
      sub = '已收入金币';
    }
    return '<article class="' + cls + '" style="--gg-i:' + i + '">' +
      '<span class="gg-rarity">' + esc(rarity) + '</span>' + corner +
      '<span class="gg-res-ico' + (r.kind === 'pet' ? ' is-pet' : '') + '">' + gachaResultIcon(r) + '</span>' +
      '<b>' + esc(name) + '</b><small>' + esc(sub) + '</small>' +
    '</article>';
  }

  function gachaResultContent(run) {
    const results = Array.isArray(run.results) ? run.results : [];
    const count = Number(run.count) || results.length || 1;
    const grand = AQ.GACHA_EXCHANGE_BY_ID.grand;
    const badgesAfter = Number(run.badgesAfter) || 0;
    const badgesBefore = Number(run.badgesBefore) || 0;
    const delta = Math.max(0, badgesAfter - badgesBefore);
    const remain = Math.max(0, grand.cost - badgesAfter);
    const progress = Math.max(0, Math.min(100, badgesAfter / grand.cost * 100));
    const againCost = AQ.gachaCost(count);
    const againDisabled = state.coins >= againCost ? '' : ' disabled';
    return '<div class="gg-result-content">' +
      '<div class="gg-result-meta">' +
        '<div class="gg-result-title">本次消耗 ' + fmt(run.cost || 0) + ' 金币 · 获得 ' + fmt(results.length) + ' 件奖励<small>' + (count > 1 ? '十连等于 10 次单抽，每抽独立结算概率，无保底。' : '每抽独立结算概率，无保底。') + '</small></div>' +
        '<div class="gg-result-badge"><span class="gg-badge-icon gg-badge-small">✦</span><span>星愿徽章</span><span><b>' + fmt(badgesBefore) + ' → ' + fmt(badgesAfter) + '</b></span><span class="gg-result-delta">本次 +' + fmt(delta) + '</span></div>' +
      '</div>' +
      '<div class="gg-result-grid' + (count === 1 ? ' is-single' : '') + '">' + results.map(gachaResultCardHtml).join('') + '</div>' +
      '<div class="gg-result-foot">' +
        '<div class="gg-result-progress">' +
          '<div class="gg-track-labels"><span>星愿徽章进度 <b>' + fmt(badgesAfter) + ' / ' + fmt(grand.cost) + '</b></span><span>' + (remain > 0 ? '还差 <b>' + fmt(remain) + ' 枚</b>兑换星愿大奖' : '星愿徽章已够兑换大奖') + '</span></div>' +
          '<div class="gg-track"><div class="gg-track-fill" style="width:' + progress.toFixed(1) + '%"></div></div>' +
          '<div class="gg-result-formula">本次徽章：基础 +' + fmt(AQ.GACHA_BADGES_PER_PULL * count) + '（每扭 1 次 +1）' + ((run.duplicateBadges || 0) > 0 ? ' + 重复宠物 +' + fmt(run.duplicateBadges) : '') + ' = +' + fmt(delta) + '</div>' +
        '</div>' +
        '<div class="gg-result-actions">' +
          '<button type="button" class="btn btn-ghost" data-action="close-modal">收下奖励</button>' +
          '<button type="button" class="btn btn-primary" data-action="gacha-draw" data-count="' + count + '"' + againDisabled + '>再扭 ' + fmt(count) + ' 次 · ' + fmt(againCost) + ' 金币</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function gachaExchangeModalContent(m) {
    const def = AQ.GACHA_EXCHANGE_BY_ID[m.exchangeId];
    if (!def) return '<p>兑换奖励不存在。</p>';
    const gs = AQ.gachaStatus(state);
    const remain = Math.max(0, def.cost - gs.badges);
    const needsPet = def.kind === 'grand' || def.kind === 'pet';
    const needsGod = def.kind === 'grand' || def.kind === 'starGod';
    const petList = needsPet ? AQ.gachaUnownedPetIds(state, def.petRarity) : [];
    const chosenPet = needsPet && petList.indexOf(m.petId) >= 0 ? m.petId : '';
    const chosenGod = needsGod && AQ.STAR_GOD_BY_ID[m.godId] ? m.godId : '';
    const godLevel = def.godLevel || 1;
    const enough = gs.badges >= def.cost;
    const canConfirm = enough && (!needsPet || !!chosenPet) && (!needsGod || !!chosenGod);
    let html = '<div class="gg-exchange-modal-content">' +
      '<div class="gg-exchange-summary">' +
        '<span class="gg-badge-icon gg-badge-small">✦</span>' +
        '<div class="gg-exchange-summary-copy"><b>' + esc(def.name) + '</b><span>' + esc(gachaExchangeDescription(def)) + '</span></div>' +
        '<div class="gg-exchange-cost">' + fmt(def.cost) + ' <small>星愿徽章</small><em>' + (enough ? '徽章足够' : '还差 ' + fmt(remain) + ' 枚') + '</em></div>' +
      '</div>';

    if (needsPet) {
      const rarityLabel = (AQ.RARITY_INFO[def.petRarity] || {}).label || '';
      html += '<section class="gg-exchange-pick">' +
        '<div class="gg-exchange-pick-head"><h3>选择' + rarityLabel + '精灵</h3><span>' + (petList.length ? '尚未拥有的 ' + petList.length + ' 只可选 · 点击选择' : '已拥有全部' + rarityLabel + '精灵') + '</span></div>';
      if (petList.length) {
        html += '<div class="gg-choice-grid is-pet">' + petList.map(id => {
          const pet = AQ.PETS[id];
          const selected = chosenPet === id;
          return '<button type="button" class="gg-choice' + (selected ? ' is-selected' : '') + '" data-action="gacha-pick-pet" data-pet="' + id + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
            '<img src="' + esc(AQ.petArt(id, false)) + '" alt="">' +
            '<b>' + esc(pet.name) + '</b>' +
            '<small>' + esc(rarityLabel) + '</small>' +
          '</button>';
        }).join('') + '</div>';
      } else {
        html += '<p class="gg-exchange-empty">已拥有全部' + esc(rarityLabel) + '精灵，暂时无法兑换这个奖励。</p>';
      }
      html += '</section>';
    }

    if (needsGod) {
      html += '<section class="gg-exchange-pick">' +
        '<div class="gg-exchange-pick-head"><h3>选择紫色星神</h3><span>自选 Lv.' + godLevel + ' 星神 ×1 · 14 种任选</span></div>' +
        '<div class="gg-choice-grid is-god">' + AQ.STAR_GODS.map(god => {
          const selected = chosenGod === god.id;
          return '<button type="button" class="gg-choice' + (selected ? ' is-selected' : '') + '" data-action="gacha-pick-god" data-god="' + god.id + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
            '<img src="assets/star-gods/' + god.id + '.png" alt="">' +
            '<b>' + esc(god.name) + '</b>' +
            '<small>Lv.' + godLevel + ' · ' + esc(starGodEffectText(god, godLevel)) + '</small>' +
          '</button>';
        }).join('') + '</div>' +
      '</section>';
    }

    let label = '确认兑换';
    if (!enough) label = '星愿徽章不足，还差 ' + fmt(remain) + ' 枚';
    else if (needsPet && !petList.length) label = '暂无可选精灵';
    else if (needsPet && !chosenPet) label = '请选择精灵';
    else if (needsGod && !chosenGod) label = '请选择星神';

    html += '<div class="gg-exchange-confirm">' +
      '<div class="gg-exchange-wallet">我的星愿徽章 <b>' + fmt(gs.badges) + '</b></div>' +
      '<button type="button" class="btn btn-ghost" data-action="close-modal">取消</button>' +
      '<button type="button" class="btn btn-primary" data-action="confirm-gacha-exchange"' + (canConfirm ? '' : ' disabled') + '>' + esc(label) + '</button>' +
    '</div>' +
    '<div class="gg-exchange-tip">兑换会立即扣除 ' + fmt(def.cost) + ' 枚星愿徽章；兑换不是保底，累计扭蛋次数不会清零。' +
      (needsPet ? ' 已选精灵：' + (chosenPet ? esc(AQ.PETS[chosenPet].name) : '未选择') : '') +
      (needsGod ? ' · 已选星神：' + (chosenGod ? esc(AQ.STAR_GOD_BY_ID[chosenGod].name) + ' Lv.' + godLevel : '未选择') : '') +
    '</div>' +
    '</div>';
    return html;
  }


  // ---------------------------------------------------------------------------
  // 星愿扭蛋屋：主页面、奖池弹窗、抽卡结果、兑换与扭蛋动画
  // ---------------------------------------------------------------------------
  const GACHA_POTION_META = {
    learningPotion: { glyph: '学', hint: '学习力上限 +30' },
    peerlessPotion: { glyph: '瞩', hint: '八项天赋低于 72 的抬到 72' },
    kingPotion: { glyph: '王', hint: '八项天赋全部抬到 100' }
  };
  let pendingGachaRun = null;
  let gachaAnimTimer = null;

  function gachaRateText(weight, digits) {
    return (weight / 100).toFixed(digits == null ? 2 : digits) + '%';
  }

  function gachaRateShort(weight) {
    return String(Number((weight / 100).toFixed(2))) + '%';
  }

  function gachaPoolDisplayName(entry) {
    const n = Math.max(1, Number(entry.count) || 1);
    return entry.name + (n > 1 ? ' ×' + fmt(n) : '');
  }

  function gachaGroupWeight(groupId) {
    return AQ.GACHA_POOL.reduce((sum, entry) => sum + (entry.group === groupId ? entry.weight : 0), 0);
  }

  function gachaGroupLabel(groupId) {
    const g = AQ.GACHA_GROUPS.find(item => item.id === groupId);
    return g ? g.name : groupId;
  }

  function gachaJoinedWithBreak(parts, breakAt) {
    if (!breakAt || breakAt >= parts.length) return parts.join(' · ');
    return parts.slice(0, breakAt).join(' · ') + '<br>' + parts.slice(breakAt).join(' · ');
  }

  function gachaDuplicateRuleText() {
    return AQ.RARITY_ORDER.map(k => AQ.RARITY_INFO[k].label + ' +' + AQ.GACHA_DUPLICATE_BADGES[k]).join(' · ') + ' 星愿徽章';
  }

  function gachaExchangeDescription(def) {
    if (def.kind === 'grand') return '自选史诗精灵 ×1 + 自选 Lv.3 紫色星神 ×1';
    if (def.kind === 'pet') return '自选稀有精灵 ×1';
    if (def.kind === 'starGod') return '自选紫色星神 Lv.1 ×1';
    if (def.kind === 'essence') {
      const essence = AQ.STAR_ESSENCE_BY_ID[def.essenceId];
      return (essence ? essence.name : '星元') + ' ×' + def.count;
    }
    return def.name;
  }

  function gachaPoolSummaryHtml() {
    const petEntries = AQ.GACHA_POOL.filter(e => e.group === 'pet');
    const essenceEntries = AQ.GACHA_POOL.filter(e => e.group === 'essence');
    const coinEntries = AQ.GACHA_POOL.filter(e => e.group === 'coins');
    const itemEntries = AQ.GACHA_POOL.filter(e => e.group === 'item');
    const epicIds = AQ.PET_ORDER.filter(id => AQ.rarityOf(id) === 'epic').slice(0, 3);
    const itemExpWeight = itemEntries.filter(e => e.kind === 'expFruit').reduce((s, e) => s + e.weight, 0);
    const itemLearningWeight = itemEntries.filter(e => e.potionId === 'learningPotion').reduce((s, e) => s + e.weight, 0);
    const itemTalentWeight = itemEntries.filter(e => e.potionId && e.potionId !== 'learningPotion').reduce((s, e) => s + e.weight, 0);
    const cards = [
      {
        id: 'pet', label: '宠物', weight: gachaGroupWeight('pet'),
        icons: epicIds.map(id => '<img src="' + esc(AQ.petArt(id, true)) + '" alt="">').join(''),
        desc: petEntries.map(e => (AQ.RARITY_INFO[e.rarity] ? AQ.RARITY_INFO[e.rarity].label : e.rarity) + ' ' + gachaRateText(e.weight)).join(' · ') + '<br>共 ' + fmt(AQ.PET_ORDER.length) + ' 只'
      },
      {
        id: 'god', label: '紫色星神', weight: gachaGroupWeight('starGod'),
        icons: AQ.STAR_GODS.slice(0, 3).map(g => '<img src="assets/star-gods/' + g.id + '.png" alt="">').join(''),
        desc: AQ.STAR_GODS.length + ' 种紫色星神均分<br>每份为 Lv.1 独立实例'
      },
      {
        id: 'essence', label: '星元', weight: gachaGroupWeight('essence'),
        icons: essenceEntries.map(e => '<img src="assets/star-gods/essence-' + e.essenceId + '.png" alt="">').join(''),
        desc: gachaJoinedWithBreak(essenceEntries.map(e => gachaPoolDisplayName(e) + ' ' + gachaRateShort(e.weight)), 2)
      },
      {
        id: 'coins', label: '金币', weight: gachaGroupWeight('coins'),
        icons: '<span class="gg-pool-chip">金</span><span class="gg-pool-chip">金</span><span class="gg-pool-chip">金</span>',
        desc: gachaJoinedWithBreak(coinEntries.map(e => '×' + fmt(e.count) + ' ' + gachaRateShort(e.weight)), 2)
      },
      {
        id: 'item', label: '养成道具', weight: gachaGroupWeight('item'),
        icons: '<span class="gg-pool-chip is-item">果</span><span class="gg-pool-chip is-item">药</span><span class="gg-pool-chip is-item">天</span>',
        desc: '经验果 ' + gachaRateShort(itemExpWeight) + ' · 学习力药水 ' + gachaRateShort(itemLearningWeight) + '<br>天赋药水 ' + gachaRateShort(itemTalentWeight)
      }
    ];
    return cards.map(card => '<article class="gg-pool-card is-' + card.id + '">' +
      '<div class="gg-pool-top"><span class="gg-pool-name">' + card.label + '</span><span class="gg-pool-rate">' + gachaRateText(card.weight) + '</span></div>' +
      '<div class="gg-pool-ico">' + card.icons + '</div>' +
      '<div class="gg-pool-desc">' + card.desc + '</div>' +
    '</article>').join('');
  }

  function renderGacha() {
    const gs = AQ.gachaStatus(state);
    const grand = AQ.GACHA_EXCHANGE_BY_ID.grand;
    const badges = gs.badges;
    const remain = Math.max(0, grand.cost - badges);
    const progress = Math.max(0, Math.min(100, badges / grand.cost * 100));
    const singleCost = AQ.GACHA_SINGLE_COST;
    const tenCost = AQ.GACHA_TEN_COST;
    const tenSave = singleCost * 10 - tenCost;
    const epicIds = AQ.PET_ORDER.filter(id => AQ.rarityOf(id) === 'epic');
    const rareIds = AQ.PET_ORDER.filter(id => AQ.rarityOf(id) === 'rare');
    const petHeroId = AQ.PETS.nuoya ? 'nuoya' : (epicIds[0] || AQ.PET_ORDER[0]);
    const godHero = AQ.STAR_GOD_BY_ID.warsaint ? 'warsaint' : AQ.STAR_GODS[0].id;
    const smallExchange = AQ.GACHA_EXCHANGE.filter(def => def.id !== 'grand');
    let html = pageHead('WISH GACHA / 星愿扭蛋', '星愿扭蛋屋', '少量金币扭一次 · 宠物、星神、星元与金币都能扭到',
      '<div class="gg-head-tools"><button type="button" class="btn btn-primary" data-action="open-gacha-pool">奖池与概率</button></div>');

    html += '<section class="gg-hero" aria-label="星愿扭蛋">' +
      '<div class="gg-hero-copy">' +
        '<span class="eyebrow small">WISH GACHA · 金币扭蛋</span>' +
        '<h3>星愿扭蛋</h3>' +
        '<p>' + fmt(singleCost) + ' 金币扭 1 次，<b>' + fmt(tenCost) + ' 金币扭 10 次</b>（9 折）。<br>每抽独立概率，<b>不设保底</b>；每次扭蛋获得 1 枚星愿徽章。</p>' +
        '<div class="gg-draw-actions">' +
          '<button type="button" class="btn btn-primary gg-draw-btn" data-action="gacha-draw" data-count="1"' + (state.coins >= singleCost ? '' : ' disabled') + '><span>扭蛋 1 次</span><small>' + fmt(singleCost) + ' 金币</small></button>' +
          '<button type="button" class="btn gg-draw-btn gg-ten-btn" data-action="gacha-draw" data-count="10"' + (state.coins >= tenCost ? '' : ' disabled') + '><span>扭蛋 10 次</span><small>' + fmt(tenCost) + ' 金币 · 省 ' + fmt(tenSave) + '</small></button>' +
        '</div>' +
        '<span class="gg-hero-note">无保底 · 无概率递增 · 十连 = 10 次单抽</span>' +
      '</div>' +
      '<div class="gg-hero-art" aria-hidden="true">' +
        '<span class="gg-float-one">✦</span><span class="gg-float-two">✦</span>' +
        '<div class="gg-machine"><div class="gg-machine-dome"></div><div class="gg-machine-base"></div><div class="gg-machine-shadow"></div></div>' +
      '</div>' +
      '<div class="gg-wallet">' +
        '<div class="gg-wallet-label">我的金币</div><div class="gg-wallet-value">' + fmt(state.coins) + '</div>' +
        '<div class="gg-wallet-divider"></div>' +
        '<div class="gg-wallet-label">星愿徽章</div><div class="gg-wallet-value gg-wallet-badge">' + fmt(badges) + '</div>' +
      '</div>' +
    '</section>';

    html += '<section class="gg-milestone" aria-label="星愿徽章进度">' +
      '<div class="gg-ms-id"><span class="gg-badge-icon">✦</span><div><b>星愿徽章</b><small>每扭 1 次 +1 枚</small></div></div>' +
      '<div class="gg-ms-mid">' +
        '<div class="gg-track"><div class="gg-track-fill" style="width:' + progress.toFixed(1) + '%"></div><i class="gg-track-mark is-60"></i><i class="gg-track-mark is-120"></i></div>' +
        '<div class="gg-track-labels"><span>' + (remain > 0 ? '距离星愿大奖还差 <b>' + fmt(remain) + ' 枚</b>' : '星愿徽章已攒够，可兑换星愿大奖') + '</span><span>已累计扭蛋 <b>' + fmt(gs.pulls) + '</b> 次 · 进度 ' + fmt(badges) + ' / ' + fmt(grand.cost) + '</span></div>' +
      '</div>' +
      '<div class="gg-ms-end"><strong>' + fmt(grand.cost) + '</strong><span>兑换大奖所需</span></div>' +
    '</section>';

    html += '<section class="gg-section">' +
      '<div class="gg-sec-head"><div><span class="eyebrow">POOL / 奖池速览</span><h3>可能扭到的奖励</h3></div>' +
      '<div class="gg-sec-tools"><span class="gg-sec-note">每抽独立概率 · 无保底</span><button type="button" class="btn btn-ghost btn-small" data-action="open-gacha-pool">查看完整奖池与概率</button></div></div>' +
      '<div class="gg-pool-grid">' + gachaPoolSummaryHtml() + '</div>' +
    '</section>';

    const grandAfford = badges >= grand.cost;
    const grandPetArt = AQ.petArt(petHeroId, true) || AQ.petArt(petHeroId, false);
    html += '<section class="gg-section">' +
      '<div class="gg-sec-head"><div><span class="eyebrow">EXCHANGE / 星愿兑换所</span><h3>用星愿徽章换想要的奖励</h3></div>' +
      '<span class="gg-sec-note">徽章兑换会扣除对应数量 · 常驻开放，不重置</span></div>' +
      '<div class="gg-exchange-grid">' +
        '<article class="gg-ex-card is-grand">' +
          '<div class="gg-ex-copy">' +
            '<div class="gg-ex-grand-name">' + esc(grand.name) + ' <span class="gg-tag">GRAND PRIZE</span></div>' +
            '<p class="gg-ex-grand-desc"><b>自选史诗精灵 ×1</b><br><b>+ 自选 Lv.3 紫色星神 ×1</b><br>史诗 ' + fmt(epicIds.length) + ' 选 1 · 星神 ' + fmt(AQ.STAR_GODS.length) + ' 选 1</p>' +
            '<div class="gg-ex-grand-foot">' +
              '<span class="gg-ex-grand-price">' + fmt(grand.cost) + ' <small>星愿徽章</small></span>' +
              '<button type="button" class="gg-ex-grand-btn" data-action="open-gacha-exchange" data-exchange="grand">' + (grandAfford ? '兑换' : '还差 ' + fmt(remain) + ' 枚') + '</button>' +
              '<small class="gg-ex-limit">每 ' + fmt(grand.cost) + ' 枚可兑换一次</small>' +
            '</div>' +
          '</div>' +
          '<div class="gg-ex-art">' +
            '<img src="' + esc(grandPetArt) + '" alt="">' +
            '<img class="gg-god-art" src="assets/star-gods/' + godHero + '.png" alt="">' +
            '<span class="gg-art-plus">+</span>' +
          '</div>' +
        '</article>' +
        smallExchange.map(def => {
          const afford = badges >= def.cost;
          let desc = '';
          if (def.id === 'rare-pet') desc = '自选稀有精灵 ×1<br>' + rareIds.length + ' 只稀有精灵任选（未拥有）';
          else if (def.id === 'star-god') desc = '自选紫色星神 Lv.1 ×1<br>' + AQ.STAR_GODS.length + ' 种星神任选';
          else if (def.kind === 'essence') {
            const essence = AQ.STAR_ESSENCE_BY_ID[def.essenceId];
            desc = (essence ? essence.name : '星元') + ' ×' + def.count + '<br>使用后各 +' + fmt(essence.exp) + ' 星神经验';
          }
          return '<article class="gg-ex-card">' +
            '<div class="gg-ex-top"><span class="gg-ex-name">' + esc(def.name) + '</span><span class="gg-ex-price">' + fmt(def.cost) + ' <small>徽章</small></span></div>' +
            '<div class="gg-ex-desc">' + desc + '</div>' +
            '<div><button type="button" class="gg-ex-btn' + (afford ? '' : ' is-locked') + '" data-action="open-gacha-exchange" data-exchange="' + esc(def.id) + '">' + (afford ? '兑换' : '还差 ' + fmt(def.cost - badges) + ' 枚') + '</button></div>' +
          '</article>';
        }).join('') +
      '</div>' +
      '<div class="gg-ex-foot-note"><span>※ 「未拥有」的自选宠物才能兑换；兑换后宠物直接加入队伍。</span><span>重复宠物自动转化：' + gachaDuplicateRuleText() + '</span></div>' +
    '</section>';
    return html;
  }


  function signInRewardItems(reward) {
    const items = [];
    if (reward.coins) items.push({ icon: 'coin', tone: 'gold', name: '金币', count: reward.coins });
    if (reward.expFruit) {
      AQ.EXP_FRUITS.forEach(f => {
        const count = Number(reward.expFruit[f.id]) || 0;
        if (count) items.push({ icon: 'fruit', tone: f.id === 'big' ? 'gold' : 'green', name: f.name, count });
      });
    }
    if (reward.learningPotion) items.push({ icon: 'potion', tone: 'mint', name: '学习力药水', count: reward.learningPotion });
    if (reward.peerlessPotion) items.push({ icon: 'potion', tone: 'violet', name: '万众瞩目药', count: reward.peerlessPotion });
    if (reward.kingPotion) items.push({ icon: 'potion', tone: 'rose', name: '王者无敌药', count: reward.kingPotion });
    return items;
  }

  function signInRewardText(reward) {
    return signInRewardItems(reward).map(it => it.name + ' ×' + fmt(it.count)).join('、');
  }

  function signInRewardArt(kind) {
    if (kind === 'coin') {
      return '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
        '<circle cx="24" cy="24" r="20" fill="#ffd45c" stroke="#9a5310" stroke-width="3"></circle>' +
        '<circle cx="24" cy="24" r="14.5" fill="#ffeb95" stroke="#e09b24" stroke-width="2"></circle>' +
        '<path d="M24 13.5l3.2 7 7.7.7-5.8 5 1.7 7.5-6.8-4.2-6.8 4.2 1.7-7.5-5.8-5 7.7-.7z" fill="#b86712"></path></svg>';
    }
    if (kind === 'potion') {
      return '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
        '<path d="M20 13h8v7l7.5 11.5a8 8 0 0 1-6.7 12.5H19.2a8 8 0 0 1-6.7-12.5L20 20z" fill="#c4f7d8" stroke="#256052" stroke-width="3" stroke-linejoin="round"></path>' +
        '<path d="M15.2 33q8.8 3 17.6 0l2.8 4.2a8 8 0 0 1-6.8 6.3H19.2a8 8 0 0 1-6.8-6.3z" fill="#60d59d"></path>' +
        '<rect x="18" y="6" width="12" height="8" rx="2.5" fill="#d69b58" stroke="#6d3d1b" stroke-width="2.5"></rect>' +
        '<path d="M23 25v8M19.5 28.5h7" stroke="#2a7e63" stroke-width="2.5" stroke-linecap="round"></path></svg>';
    }
    return '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<path d="M24 17c-3.5-4-10.7-3.2-13.6 3-3.8 8 2.9 19.3 10 22.6 1.6.7 2.6.7 3.6.7s2 0 3.6-.7c7.1-3.3 13.8-14.6 10-22.6-2.9-6.2-10.1-7-13.6-3z" fill="#ff8d70" stroke="#853624" stroke-width="3"></path>' +
      '<path d="M24 17c.2-5 2.6-8.1 7.8-9.3" fill="none" stroke="#6e4c24" stroke-width="3" stroke-linecap="round"></path>' +
      '<path d="M29 12.4c4.2-5.3 10.2-4.6 12-.6-3.4 4.8-8.3 5-12 .6z" fill="#7fcf62" stroke="#356331" stroke-width="2.2"></path>' +
      '<path d="M16.6 26.5c1-2.4 2.8-3.7 5-4.2" fill="none" stroke="#ffd5c6" stroke-width="2.5" stroke-linecap="round"></path></svg>';
  }

  function signInDayCardHtml(entry, status) {
    const day = entry.day;
    const claimed = status.claimedDays.indexOf(day) >= 0;
    const isToday = (status.canClaim || status.claimedToday) && status.day === day;
    const isGrand = day === 7;
    const items = signInRewardItems(entry.rewards);
    const stateText = claimed ? '已领取' : (isToday ? '今天可领取' : '待领取');
    const arts = items.map(item =>
      '<span class="signin-reward-item is-' + item.icon + ' tone-' + item.tone + '">' +
        '<span class="signin-reward-art">' + signInRewardArt(item.icon) + '</span>' +
        '<span class="signin-reward-name">' + esc(item.name) + '</span>' +
        '<b class="signin-reward-count">×' + fmt(item.count) + '</b>' +
      '</span>').join('');
    return '<li class="signin-day-card' + (claimed ? ' is-claimed' : '') + (isToday ? ' is-today' : '') + (isGrand ? ' is-grand' : '') +
      '" data-signin-day="' + day + '" aria-current="' + (isToday ? 'date' : 'false') + '" aria-label="第 ' + day + ' 天，' + esc(signInRewardText(entry.rewards)) + '，' + stateText + '">' +
      '<div class="signin-day-top"><span class="signin-day-number">第 ' + day + ' 天</span>' +
        (isGrand ? '<span class="signin-grand-badge">七日大奖</span>' : '') +
        (isToday ? '<span class="signin-today-tag">' + (status.claimedToday ? '今日已领' : '今日') + '</span>' : '') +
      '</div>' +
      '<div class="signin-day-rewards">' + arts + '</div>' +
      (claimed ? '<span class="signin-claimed-stamp" aria-hidden="true">已领取</span>' : '') +
    '</li>';
  }

  function signInModalContent() {
    const status = AQ.signInStatus(state);
    const claimedCount = status.claimedDays.length;
    const complete = status.cycleComplete;
    const dayEntry = AQ.SIGN_IN_REWARDS.find(entry => entry.day === status.day);
    const rewarded = status.claimedToday && dayEntry;
    const celebrating = !!(ui.modal && ui.modal.justClaimed && rewarded);
    let note = '';
    if (status.blocked) {
      note = '当前日期早于上次签到日期，暂时不能签到。请检查设备日期，原来的进度不会丢失。';
    } else if (status.claimedToday) {
      note = complete
        ? '七份好礼已全部收下，明天开启新的一轮。'
        : '连续签到第 ' + status.day + ' 天，明天可以领取第 ' + (status.day + 1) + ' 天奖励。';
    } else if (status.day === 7) {
      note = '领取后本轮圆满，明天开启新的一轮。';
    } else {
      note = status.claimedDays.length ? '好礼不停，明天记得回来继续签到。' : '新的一轮开始了，今天从第 1 天签到。';
    }
    const dots = AQ.SIGN_IN_REWARDS.map(entry =>
      '<i class="' + (status.claimedDays.indexOf(entry.day) >= 0 ? 'is-on' : '') + (entry.day === status.day && !status.blocked ? ' is-current' : '') + '"></i>').join('');
    const ctaText = status.canClaim ? '领取今日奖励 · 第 ' + status.day + ' 天' : (status.claimedToday ? '今日已签到' : '暂不可签到');
    const action = status.canClaim
      ? '<button type="button" class="btn btn-primary signin-claim-btn" data-action="claim-sign-in">' + ctaText + '</button>'
      : '<button type="button" class="btn signin-claim-btn" disabled>' + ctaText + '</button>';
    const live = celebrating
      ? '<div class="signin-live" role="status" aria-live="polite"><span class="signin-live-mark">✓</span><b>签到成功！</b><span>获得 ' + esc(signInRewardText(dayEntry.rewards)) + '</span></div>'
      : '<div class="signin-live" role="status" aria-live="polite"></div>';
    return '<div class="signin-board' + (celebrating ? ' is-celebrating' : '') + (status.blocked ? ' is-blocked' : '') + '">' +
      '<div class="signin-rays" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
      '<div class="signin-ribbon" aria-hidden="true"><span>✦</span> 七日连签 · 天天有礼 <span>✦</span></div>' +
      '<div class="signin-progress">' +
        '<div class="signin-progress-copy"><span class="signin-progress-kicker">本轮进度</span><b>' + claimedCount + ' / 7</b></div>' +
        '<div class="signin-progress-track" aria-hidden="true">' + dots + '</div>' +
      '</div>' +
      '<ol class="signin-days" aria-label="七日签到奖励">' + AQ.SIGN_IN_REWARDS.map(entry => signInDayCardHtml(entry, status)).join('') + '</ol>' +
      '<div class="signin-claim-zone">' +
        '<div class="signin-claim-copy"><span>DAILY GIFT</span><p>' + esc(note) + '</p></div>' + action +
      '</div>' + live +
    '</div>';
  }

  function signInTopButtonHtml() {
    const status = AQ.signInStatus(state);
    return '<button type="button" class="top-btn signin-top-btn' + (status.canClaim ? ' is-ready' : '') + '" data-action="open-sign-in" title="' + (status.canClaim ? '今日签到奖励待领取' : '查看每日签到') + '" aria-label="每日签到' + (status.canClaim ? '，今日可领取' : '') + '">' +
      '<span class="signin-top-icon" aria-hidden="true"></span><span class="signin-top-label">签到</span>' +
      (status.canClaim ? '<i class="signin-top-dot" aria-hidden="true"></i>' : '') +
    '</button>';
  }

  function openSignInModal() {
    if (!state || (battle && battle.playing)) return;
    ui.modal = { type: 'sign-in', justClaimed: false };
    renderModal();
  }

  function maybeShowDailySignIn() {
    if (!state || ui.signInPrompted) return;
    ui.signInPrompted = true;
    if ((battle && battle.playing) || ui.modal) return;
    if (AQ.signInStatus(state).canClaim) openSignInModal();
  }

  function handleClaimSignIn() {
    if (!ui.modal || ui.modal.type !== 'sign-in') return;
    const res = AQ.claimSignIn(state);
    if (!res.ok) {
      ui.modal.justClaimed = false;
      renderModal();
      toast(res.message || '暂时不能签到。', 'warn');
      return;
    }
    saveState();
    ui.modal.justClaimed = true;
    renderGame();
    renderModal();
    sfx('coin');
  }

  function renderModal() {
    const root = $('#modal-root');
    if (!ui.modal) {
      root.innerHTML = '';
      document.body.classList.remove('modal-open');
      return;
    }
    let size = 'modal-md', kicker = '', title = '', body = '', footer = '', headInline = '', extraClass = '';
    if (ui.modal.type === 'starter') {
      size = 'modal-lg';
      kicker = 'NEW JOURNEY';
      title = '选择你的第一位伙伴';
      body = starterModalContent();
    } else if (ui.modal.type === 'prep') {
      size = 'modal-xl';
      const stage = AQ.STAGE_BY_ID[ui.modal.stageId];
      kicker = 'STAGE ' + String(ui.modal.stageId).padStart(2, '0') + ' · 战前准备';
      title = stage ? stage.name : '战前准备';
      headInline = prepHeadInlineHtml(ui.modal.stageId);
      body = prepModalContent(ui.modal.stageId);
      footer = prepActionsHtml(ui.modal.stageId);
    } else if (ui.modal.type === 'formation') {
      size = 'modal-xl';
      kicker = 'FORMATION / 布阵';
      title = '布阵';
      body = formationEditorHtml();
      footer = '<div class="modal-actions prep-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">返回战前准备</button></div>';
    } else if (ui.modal.type === 'pet') {
      size = 'modal-xl';
      const p = state.pets[ui.modal.petId];
      kicker = 'SPIRIT DETAIL';
      title = p ? AQ.petDisplayName(ui.modal.petId, p.evolved) : '精灵详情';
      body = petModalContent(ui.modal.petId);
    } else if (ui.modal.type === 'enemy-pet') {
      size = 'modal-xl';
      const view = enemyPetView(ui.modal.stageId, ui.modal.slot);
      kicker = 'ENEMY SPIRIT';
      title = view ? '敌方·' + view.name : '敌方精灵';
      body = view
        ? petModalContent(view.petId, {
          pet: view.pet, readOnly: true, namePrefix: '敌方·', displayName: view.name
        })
        : '<p>找不到这只敌方精灵。</p>';
    } else if (ui.modal.type === 'shop-pet') {
      size = 'modal-xl';
      const contractPet = AQ.PETS[ui.modal.petId];
      const contractLvl = AQ.shopPetLevel(state);
      const contractJoinedEvolved = !!(contractPet && !contractPet.noEvolution && contractLvl >= AQ.EVOLVE_LEVEL);
      kicker = 'CONTRACT PREVIEW';
      title = contractPet ? AQ.petDisplayName(ui.modal.petId, contractJoinedEvolved) + ' · 契约预览' : '契约精灵预览';
      body = shopPetPreviewContent(ui.modal.petId);
    } else if (ui.modal.type === 'star-picker') {
      size = 'modal-md';
      const pickPet = state.pets[ui.modal.petId];
      kicker = 'STAR GOD SLOT ' + (Number(ui.modal.slot) + 1);
      title = (ui.modal.replacing ? '更换星神' : '装备星神') + ' · ' + (pickPet ? AQ.petDisplayName(ui.modal.petId, pickPet.evolved) : '');
      body = starGodPickerContent(ui.modal.petId, Number(ui.modal.slot), !!ui.modal.replacing);
    } else if (ui.modal.type === 'star-upgrade') {
      size = 'modal-md';
      const upPet = state.pets[ui.modal.petId];
      const upItem = upPet && upPet.starGods && upPet.starGods[Number(ui.modal.slot)];
      const upGod = upItem && AQ.STAR_GOD_BY_ID[upItem.id];
      kicker = 'STAR GOD UPGRADE';
      title = '升级星神' + (upGod ? ' · ' + upGod.name : '') + (upPet ? ' · ' + AQ.petDisplayName(ui.modal.petId, upPet.evolved) : '');
      body = starGodUpgradeContent(ui.modal.petId, Number(ui.modal.slot));
    } else if (ui.modal.type === 'star-codex') {
      size = 'modal-lg';
      kicker = 'STAR GOD CODEX';
      title = '星神图鉴';
      body = starCodexContent();
    } else if (ui.modal.type === 'star-synthesize') {
      size = 'modal-lg';
      kicker = 'STAR GOD SYNTHESIS';
      title = '星神合成';
      body = starGodSynthesizeContent(ui.modal.picked || [], ui.modal.targetGodId || null);
    } else if (ui.modal.type === 'star-draw-result') {
      size = (ui.modal.results && ui.modal.results.length > 1) ? 'modal-lg' : 'modal-md';
      kicker = 'STAR GOD HUNT';
      title = '猎取结果 · 获得奖励';
      body = starDrawResultContent(ui.modal.results);
    } else if (ui.modal.type === 'gacha-pool') {
      size = 'modal-xl';
      extraClass = 'gg-pool-modal';
      kicker = 'POOL & RATES / 奖池与概率';
      title = '星愿扭蛋 · 奖池与概率';
      body = gachaPoolModalContent();
    } else if (ui.modal.type === 'gacha-result') {
      size = (ui.modal.count === 10) ? 'modal-xl' : 'modal-md';
      extraClass = 'gg-result-modal';
      kicker = 'WISH GACHA RESULT / 扭蛋结果';
      title = '星愿扭蛋 · ' + (ui.modal.count === 10 ? '十连结果' : '扭蛋结果');
      body = gachaResultContent(ui.modal);
    } else if (ui.modal.type === 'gacha-exchange') {
      size = 'modal-xl';
      extraClass = 'gg-exchange-modal';
      kicker = 'WISH EXCHANGE / 星愿兑换所';
      const gachaDef = AQ.GACHA_EXCHANGE_BY_ID[ui.modal.exchangeId];
      title = (gachaDef ? gachaDef.name : '兑换') + ' · 兑换';
      body = gachaExchangeModalContent(ui.modal);
    } else if (ui.modal.type === 'sweep') {
      size = 'modal-lg';
      extraClass = 'sw-sweep-modal';
      kicker = 'SWEEP / 章节扫荡';
      title = '章节扫荡 · ' + (ui.modal.phase === 'done' ? '完成' : (ui.modal.phase === 'stopped' ? '已停止' : '进行中'));
      body = sweepModalContent(ui.modal);
    } else if (ui.modal.type === 'menu') {
      size = 'modal-md';
      kicker = 'SAVE / MENU';
      title = '存档与菜单';
      body = menuModalContent();
    } else if (ui.modal.type === 'backpack') {
      size = 'modal-md';
      kicker = 'BAG / 背包';
      title = '背包';
      body = backpackModalContent();
    } else if (ui.modal.type === 'sign-in') {
      size = 'modal-signin';
      kicker = 'DAILY CHECK-IN · 每日好礼';
      title = '每日签到';
      body = signInModalContent();
    }
    const backToPet = ui.modal.type === 'star-picker' || ui.modal.type === 'star-upgrade';
    const closeBtn = backToPet
      ? '<button type="button" class="modal-close" data-action="back-to-pet" data-pet="' + esc(ui.modal.petId) + '" aria-label="返回精灵">×</button>'
      : '<button type="button" class="modal-close" data-action="close-modal" aria-label="关闭弹窗">×</button>';
    root.innerHTML =
      '<div class="modal-overlay">' +
        '<section class="modal ' + size + (extraClass ? ' ' + extraClass : '') + (footer ? ' prep-modal' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
          '<div class="modal-head"><div><div class="modal-kicker">' + kicker + '</div><div class="modal-title-line"><h2>' + esc(title) + '</h2>' + headInline + '</div></div>' +
          closeBtn + '</div>' +
          '<div class="modal-scroll' + (footer ? ' prep-scroll' : '') + '">' + body + '</div>' + footer +
        '</section>' +
      '</div>';
    document.body.classList.add('modal-open');
    paintSprites(root);
  }

  function starterModalContent() {
    const warning = state
      ? '<div class="overwrite-warn"><b>当前已有旅程</b><span>选择伙伴后会开始新旅程，并覆盖现有本地存档（已通过 ' + state.cleared.length + ' / ' + TOTAL_STAGES + ' 关）。</span></div>'
      : '';
    const cards = AQ.STARTERS.map(petId => {
      const d = AQ.PETS[petId];
      return '<button type="button" class="starter-card elem-' + d.element + '" data-action="pick-starter" data-pet="' + petId + '">' +
        '<div class="starter-card-top">' + elemChip(d.element) + '<span>' + AQ.ROLE_LABEL[d.role] + ' · ' + AQ.ATK_LABEL[d.atkType] + '</span></div>' +
        '<div class="starter-art">' + spriteMarkup(petId, false, 'starter-canvas') + '</div>' +
        '<h3>' + d.name + '</h3>' +
        '<p class="starter-flavor">' + d.flavor + '</p>' +
        '<div class="starter-skill-line"><span>超杀</span>' + d.superName + '</div>' +
        '<div class="starter-skill-line"><span>被动</span>' + d.passiveName + '</div>' +
        '<div class="starter-cta">选择它 <span>→</span></div>' +
      '</button>';
    }).join('');
    return warning + '<div class="starter-choice-grid">' + cards + '</div>';
  }

  function enemySpeedFor(stage) {
    return stage.enemies.reduce((sum, e) => {
      const stats = AQ.computeStats(e.petId, AQ.enemyMember(e));
      return sum + stats.spd;
    }, 0);
  }

  // 战前准备里点敌方精灵时，用敌方实际成长参数临时拼出只读宠物面板。
  function enemyPetView(stageId, slot) {
    const stage = AQ.STAGE_BY_ID[Number(stageId)];
    if (!stage) return null;
    const enemy = stage.enemies.find(e => Number(e.slot) === Number(slot));
    if (!enemy) return null;
    const member = AQ.enemyMember(enemy);
    const def = AQ.PETS[member.petId];
    if (!def) return null;
    const talents = {};
    AQ.STAT_KEYS.forEach(k => { talents[k] = AQ.clamp(Number(member.talent) || 0, 0, 100); });
    const learning = {};
    AQ.LEARN_KEYS.forEach(k => { learning[k] = Math.max(0, Number(member.learning && member.learning[k]) || 0); });
    const starGods = [0, 1, 2].map(i => member.starGods && member.starGods[i] ? Object.assign({}, member.starGods[i]) : null);
    return {
      petId: member.petId,
      name: enemy.bossName || AQ.petDisplayName(member.petId, member.evolved),
      pet: {
        petId: member.petId, level: member.level, exp: 0, evolved: !!member.evolved,
        talents, talentPity: 0, learning, learningCap: AQ.MAX_LEARNING_TOTAL, starGods,
        scale: member.scale, attackScale: member.attackScale, hpScale: member.hpScale
      }
    };
  }

  function enemyBoardHtml(stage) {
    const f = AQ.FORMATIONS[stage.formation];
    const bySlot = {};
    stage.enemies.forEach(e => { bySlot[e.slot] = e; });
    // 和我方九宫格左右镜像：敌方“前排”放在最靠近战场中央的左侧，
    // 列顺序与战斗中的敌方格子 [[1,4,7],[2,5,8],[3,6,9]] 一致。
    const enemyGridRows = AQ.GRID_ROWS.map(row => row.slice().reverse());
    const colLabels = '<span></span><span class="board-col-label">前排</span><span class="board-col-label">中排</span><span class="board-col-label">后排</span>';
    const laneNames = ['上路', '中路', '下路'];
    const rows = enemyGridRows.map((row, rowIndex) =>
      '<span class="lane-tag">' + laneNames[rowIndex] + '</span>' + row.map(slot => {
        const e = bySlot[slot];
        const usable = f.slots.includes(slot);
        if (e) {
          const def = AQ.PETS[e.petId];
          const evolved = e.evolved == null ? e.level >= AQ.EVOLVE_LEVEL : !!e.evolved;
          const ep = AQ.powerWithFormation(e.petId, AQ.enemyMember(e), stage.formation);
          const displayName = e.bossName || AQ.petDisplayName(e.petId, evolved);
          return '<div class="enemy-board-cell occupied elem-' + def.element + (e.isBoss ? ' is-boss' : '') + '" role="button" tabindex="0" data-action="open-enemy-pet" data-stage="' + stage.id + '" data-enemy-slot="' + slot + '" title="点击查看 · ' + esc(displayName + ' · Lv.' + e.level + ' · ' + AQ.ROLE_LABEL[def.role] + ' · 战力 ' + fmt(ep)) + '">' +
            '<span class="cell-number">' + slot + '</span>' + spriteMarkup(e.petId, evolved, 'enemy-board-canvas') +
            '<span class="enemy-board-name">' + displayName + '</span>' +
            '<span class="enemy-board-meta">Lv.' + e.level + ' · 战' + fmt(ep) + '</span>' +
            (e.isBoss ? '<span class="enemy-board-boss">BOSS</span>' : '') + '</div>';
        }
        if (usable) {
          return '<div class="enemy-board-cell usable empty" data-enemy-slot="' + slot + '"><span class="cell-number">' + slot + '</span><span class="cell-off">·</span></div>';
        }
        return '<div class="enemy-board-cell unavailable" data-enemy-slot="' + slot + '"><span class="cell-number">' + slot + '</span><span class="cell-off">×</span></div>';
      }).join('')
    ).join('');
    return '<div class="enemy-board-grid">' + colLabels + rows + '</div>';
  }

  // 战前准备：无下拉、无外框选项的阵型页签。只显示当前阵型与效果，其余阵型
  // 仅保留名字；选中后阵型效果会即时显示在页签右侧。
  function prepFormationRailHtml() {
    return '<div class="formation-rail" role="tablist" aria-label="选择阵型">' + AQ.FORMATION_ORDER.map(key => {
      const f = AQ.FORMATIONS[key];
      const active = state.lineup.formation === key;
      return '<button type="button" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" class="formation-tab' + (active ? ' active' : '') +
        '" data-action="formation" data-formation="' + key + '" title="' + esc(f.name + ' · ' + f.effectText) + '">' + f.name + '</button>';
    }).join('') + '</div>';
  }

  // 双方全员速度与先手方，置于敌方布阵面板的阵型信息位置。
  function prepSpeedHtml(stage) {
    const enemySpeed = enemySpeedFor(stage);
    const mySpeed = teamSpeedTotal();
    const myFirst = mySpeed >= enemySpeed;
    return '<div class="prep-speed' + (myFirst ? '' : ' is-second') + '">' +
      '<span class="prep-speed-side"><span>我方全员速度</span><b>' + fmt(mySpeed) + '</b></span>' +
      '<span class="prep-speed-vs">VS</span>' +
      '<span class="prep-speed-side enemy"><span>敌方全员速度</span><b>' + fmt(enemySpeed) + '</b></span>' +
      '<span class="first-badge">' + (myFirst ? '我方先手' : '敌方先手') + '</span>' +
    '</div>';
  }

  function prepDeployHtml() {
    const members = AQ.lineupMembers(state);
    const f = currentFormation();
    return '<section class="prep-panel prep-deploy">' +
      '<div class="prep-panel-head">' +
        '<div class="prep-panel-title"><span class="prep-panel-index">01</span><h3>我方阵容</h3>' +
          '<span class="prep-team-power" title="我方阵容战力（含阵型加成，随上阵精灵实时计算）"><span>战力</span><b>' + fmt(AQ.lineupPower(state)) + '</b></span></div>' +
        '<span class="prep-form-now">' + f.name + ' · ' + f.effectText + '</span>' +
      '</div>' +
      prepFormationRailHtml() +
      boardHtml(false) +
      '<div class="prep-deploy-foot">' +
        '<span class="prep-team-count">上阵 <b>' + members.length + '</b> / 5</span>' +
        '<span class="prep-deploy-actions">' +
          '<button type="button" class="btn btn-small btn-ghost" data-action="open-formation-modal">布阵</button>' +
          '<button type="button" class="btn btn-small btn-primary" data-action="auto-fill">自动上阵</button>' +
          '<button type="button" class="btn btn-small btn-ghost" data-action="clear-lineup">清空</button>' +
        '</span>' +
      '</div>' +
    '</section>';
  }

  function prepEnemyHtml(stage) {
    const formation = AQ.FORMATIONS[stage.formation];
    const boss = stage.enemies.find(e => e.isBoss);
    const speed = prepSpeedHtml(stage);
    // 标题下保留和左侧阵型页签等高的速度条（或首领条），让敌我两个九宫格从同一高度开始、尺寸一致。
    const subbar = boss
      ? '<div class="prep-boss prep-boss-speed"><span class="prep-boss-tag">BOSS</span><div class="prep-boss-info"><small>' + esc(boss.bossTitle || '章节首领') + '</small><b>' +
        esc(boss.bossName || AQ.petDisplayName(boss.petId, boss.level >= AQ.EVOLVE_LEVEL)) + '</b></div>' + speed + '</div>'
      : '<div class="prep-enemy-rail">' + speed + '</div>';
    return '<section class="prep-panel prep-enemy-box">' +
      '<div class="prep-panel-head">' +
        '<div class="prep-panel-title"><span class="prep-panel-index">02</span><h3>敌方布阵</h3>' +
          '<span class="prep-team-power" title="推荐战力（含敌方阵型加成）"><span>推荐战力</span><b>' + fmt(AQ.recommendedPowerFor(stage)) + '</b></span></div>' +
        '<span class="prep-enemy-form">' + formation.name + ' · ' + formation.effectText + '</span>' +
      '</div>' +
      subbar + enemyBoardHtml(stage) +
    '</section>';
  }

  function prepRareDropsHtml(stage) {
    const c = AQ.rareDropChances(stage);
    const pct = v => Math.round(v * 100) + '%';
    const drops = [
      { cls: 'is-god', glyph: '星', name: '紫色星神', rate: pct(c.starGod), tip: '14 种星神中随机出现 1 种' }
    ];
    if (stage.isBossStage) {
      drops.push({ cls: 'is-maxfruit', glyph: '满', name: '满级经验果', rate: pct(c.maxExpFruit), tip: '直接让一只精灵升到 Lv.100；未进化会先在 50 级自动进化' });
      const petPool = AQ.EXTRA_SHOP_IDS.filter(id =>
        !state.pets[id] && (AQ.PETS[id].rarity === 'rare' || AQ.PETS[id].rarity === 'epic'));
      drops.push(petPool.length
        ? { cls: 'is-pet', glyph: '灵', name: '稀有伙伴', rate: pct(c.pet), tip: '随机出现 1 只尚未拥有的稀有 / 史诗伙伴' }
        : { cls: 'is-coin', glyph: '金', name: '金币 ×300', rate: pct(c.pet), tip: '稀有伙伴已全部拥有，改为 300 金币' });
    }
    drops.push({ cls: 'is-peerless', glyph: '药', name: '万众瞩目药', rate: pct(c.peerlessPotion), tip: '把八项中低于 72 的天赋抬到 72' });
    if (stage.isBossStage) {
      drops.push({ cls: 'is-king', glyph: '王', name: '王者无敌药', rate: pct(c.kingPotion), tip: '八项天赋直接抬到 100' });
    }
    drops.push({ cls: 'is-learning', glyph: '学', name: '学习力药水', rate: pct(c.learningPotion), tip: '每次掉落 1–2 瓶' });
    return '<div class="prep-rare">' +
      '<div class="prep-rare-head"><h4>稀有掉落</h4><span class="prep-rare-note">概率掉落</span></div>' +
      '<div class="rare-drop-list">' + drops.map(d =>
        '<div class="rare-drop ' + d.cls + '" title="' + esc(d.tip) + '">' +
          '<span class="rare-drop-glyph">' + d.glyph + '</span>' +
          '<span class="rare-drop-name">' + d.name + '</span>' +
          '<b class="rare-drop-rate">' + d.rate + '</b>' +
        '</div>').join('') + '</div>' +
    '</div>';
  }

  // 把一份关卡奖励（含星元、首通随机星神）渲染成等宽卡片：图标在上，名称与数值在下。
  // 只用于战前准备；冒险页和结算仍使用紧凑的 rewardBits。
  function prepRewardTiles(reward, guaranteedStarGod) {
    const tiles = [
      { cls: 'is-gold', glyph: '金', label: '金币', value: fmt(reward.coins) }
    ];
    if (guaranteedStarGod) {
      tiles.push({ cls: 'is-god', glyph: '星', label: '随机星神', value: '×1' });
    }
    if (reward.expFruit) {
      AQ.EXP_FRUITS.forEach(f => {
        const count = Number(reward.expFruit[f.id]) || 0;
        if (!count) return;
        tiles.push({
          cls: 'is-fruit-' + f.id, glyph: f.glyph, label: f.name, value: fmt(count)
        });
      });
    }
    if (reward.learningPotion) tiles.push({ cls: 'is-green', glyph: '学', label: '学习力药水', value: fmt(reward.learningPotion) });
    if (reward.peerlessPotion) tiles.push({ cls: 'is-violet', glyph: '瞩', label: '万众瞩目药', value: fmt(reward.peerlessPotion) });
    if (reward.kingPotion) tiles.push({ cls: 'is-rose', glyph: '王', label: '王者无敌药', value: fmt(reward.kingPotion) });
    if (reward.starEssence) {
      AQ.STAR_ESSENCES.forEach(e => {
        const count = Number(reward.starEssence[e.id]) || 0;
        if (!count) return;
        tiles.push({
          cls: 'is-essence is-essence-' + e.id,
          label: e.name,
          value: '×' + fmt(count),
          icon: '<img class="prep-reward-img" src="assets/star-gods/essence-' + e.id + '.png" alt="' + esc(e.name) + '图标" draggable="false">'
        });
      });
    }
    return '<div class="prep-reward-tiles">' + tiles.map(t =>
      '<div class="prep-reward-tile ' + t.cls + '">' +
        (t.icon || '<span class="prep-reward-glyph">' + t.glyph + '</span>') +
        '<small>' + t.label + '</small>' +
        '<b>' + t.value + '</b>' +
      '</div>').join('') + '</div>';
  }

  function prepRewardHtml(stage) {
    const isFirst = !state.cleared.includes(stage.id);
    const rw = AQ.stageRewards(stage.id);
    const reward = isFirst ? rw.first : rw.repeat;
    const unlock = AQ.STAGE_PET_UNLOCKS[stage.id];
    const unlockLine = (isFirst && unlock)
      ? '<div class="prep-unlock">首通伙伴：<b>' + AQ.petDisplayName(unlock.petId, !!unlock.evolved) + '</b> Lv.' + unlock.level + (unlock.evolved ? ' · 已进化' : '') + '（直接加入队伍）</div>'
      : '';
    return '<section class="prep-panel prep-reward">' +
      '<div class="prep-panel-head">' +
        '<div class="prep-panel-title"><span class="prep-panel-index">03</span><h3>' + (isFirst ? '首通奖励' : '重复奖励') + '</h3></div>' +
        '<span class="prep-reward-note">' + (isFirst ? '含首通额外奖励' : '已领取过首通') + '</span>' +
      '</div>' +
      prepRewardTiles(reward, isFirst) +
      unlockLine +
      prepRareDropsHtml(stage) +
    '</section>';
  }

  function prepHeadInlineHtml(stageId) {
    const stage = AQ.STAGE_BY_ID[stageId];
    if (!stage) return '';
    const tags = '<div class="prep-tags">' +
      '<span class="prep-tag is-level">推荐等级 Lv.' + stage.recommended + '</span>' +
      '<span class="prep-tag">第 ' + stage.chapter + ' 章 · ' + esc(stage.chapterName) + '</span>' +
      (stage.isBossStage ? '<span class="prep-tag is-boss">BOSS</span>' : '') +
    '</div>';
    return '<div class="prep-head-inline"><p class="prep-blurb">' + esc(AQ.STAGE_BLURB[stageId]) + '</p>' + tags + '</div>';
  }

  function prepModalContent(stageId) {
    const stage = AQ.STAGE_BY_ID[stageId];
    if (!stage) return '<p>关卡不存在。</p>';
    return '<div class="prep-grid">' + prepDeployHtml() + prepEnemyHtml(stage) + prepRewardHtml(stage) + '</div>';
  }

  function prepActionsHtml(stageId) {
    const members = AQ.lineupMembers(state);
    const prepStage = AQ.STAGE_BY_ID[stageId];
    let sweepAction = '';
    if (prepStage && AQ.isChapterCleared(state, prepStage.chapter)) {
      const sw = AQ.sweepChapterStatus(state, prepStage.chapter);
      const any = sw.stages.some(st => st.remaining > 0);
      const remain = sw.remaining > 0 ? '今日剩余 ' + fmt(sw.remaining) + ' 次' : (any ? '部分关卡仍有次数' : '今日次数已用完');
      sweepAction = '<button type="button" class="btn btn-ghost sw-prep-sweep-btn" data-action="start-chapter-sweep" data-chapter="' + prepStage.chapter + '"' + (any ? '' : ' disabled') + '>扫荡本章 · ' + remain + '</button>';
    }
    return '<div class="modal-actions prep-actions">' +
      (members.length ? '' : '<span class="modal-action-note">至少上阵一只精灵。</span>') +
      sweepAction +
      '<button type="button" class="btn btn-ghost" data-action="close-modal">返回</button>' +
      '<button type="button" class="btn btn-primary btn-lg" data-action="start-battle" data-stage="' + stageId + '"' + (members.length ? '' : ' disabled') + '>开始战斗 <span class="btn-arrow">→</span></button></div>';
  }

  function petFormTagsHtml(petId) {
    const def = AQ.PETS[petId];
    return elemChip(def.element) + rarityChip(petId) +
      '<span class="role-chip">' + AQ.ROLE_LABEL[def.role] + ' · ' + AQ.ATK_LABEL[def.atkType] + '</span>' +
      (def.group && def.group !== '经典' ? '<span class="role-chip">' + esc(def.group) + '</span>' : '');
  }

  function formComparisonCardHtml(petId, formEvolved, opts) {
    opts = opts || {};
    const def = AQ.PETS[petId];
    const evolved = !!formEvolved;
    const form = AQ.skillOf(petId, evolved) || def.forms[def.forms.length - 1];
    const baseForm = AQ.skillOf(petId, false) || def.forms[0];
    const skillRows = [
      { key: 'normal', tag: '普攻', cls: '' },
      { key: 'super', tag: '超杀', cls: 'super' },
      { key: 'passive', tag: '被动', cls: 'passive' }
    ].map(s => {
      const nameField = s.key + 'Name';
      const descField = s.key + 'Desc';
      const changed = evolved && baseForm && baseForm[nameField] !== form[nameField];
      return '<div class="skill-item"><span class="skill-tag ' + s.cls + '">' + s.tag + '</span><div>' +
        '<b>' + esc(form[nameField] || '') + (changed ? ' <span class="contract-skill-changed">变化</span>' : '') + '</b>' +
        '<p>' + esc(form[descField] || '') + '</p></div></div>';
    }).join('');
    const stepLabel = opts.stepLabel || (evolved ? '进化形态' : '初始形态');
    const flag = opts.flagText
      ? '<span class="contract-form-flag' + (opts.joinHere ? ' is-join' : '') + '">' + esc(opts.flagText) + '</span>'
      : '';
    return '<article class="contract-form-card elem-' + def.element + (evolved ? ' is-evolved' : ' is-base') + '">' +
      '<div class="contract-form-head"><span class="contract-form-step">' + esc(stepLabel) + '</span>' + flag + '</div>' +
      '<div class="contract-form-main">' +
        '<div class="contract-form-visual">' +
          '<div class="contract-form-tags">' + petFormTagsHtml(petId) + '</div>' +
          '<div class="contract-form-art">' + spriteMarkup(petId, evolved, 'contract-form-canvas') + '</div>' +
        '</div>' +
        '<div class="contract-form-info">' +
          '<div class="contract-form-name-row">' +
            '<h3>' + esc(form.name) + '</h3>' +
            '<div class="contract-form-peak" title="' + esc(peakPowerTitle(petId, evolved)) + '"><small>极限战力</small><b>' + fmt(AQ.maxPetPower(petId, evolved)) + '</b></div>' +
          '</div>' +
          '<div class="contract-form-skills">' +
            '<div class="skill-list">' + skillRows + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function shopPetPreviewFormHtml(petId, evolved, context) {
    const single = !!context.single;
    const formEvolved = !single && !!evolved;
    const joinHere = single || context.joinedEvolved === formEvolved;
    const flagText = joinHere ? '加入时为此形态' : (formEvolved ? '完成进化后' : '');
    return formComparisonCardHtml(petId, formEvolved, {
      stepLabel: single ? '最终形态' : (formEvolved ? '进化形态' : '初始形态'),
      flagText, joinHere
    });
  }

  function evolutionCompareHtml(petId) {
    return '<div class="contract-forms">' +
      formComparisonCardHtml(petId, false, { stepLabel: '进化前' }) +
      '<div class="contract-form-arrow" aria-hidden="true">→</div>' +
      formComparisonCardHtml(petId, true, { stepLabel: '进化后' }) +
    '</div>';
  }

  function shopPetPreviewContent(petId) {
    const def = AQ.PETS[petId];
    if (!def) return '<p>这只精灵不存在。</p>';
    const shopLevel = AQ.shopPetLevel(state);
    const single = !!def.noEvolution;
    const joinedEvolved = !single && shopLevel >= AQ.EVOLVE_LEVEL;
    const context = { joinedEvolved, single };
    const baseCard = shopPetPreviewFormHtml(petId, false, context);
    const evolvedCard = single ? '' : shopPetPreviewFormHtml(petId, true, context);
    const forms = single
      ? '<div class="contract-forms is-single">' + baseCard + '</div>'
      : '<div class="contract-forms">' + baseCard + '<div class="contract-form-arrow" aria-hidden="true">→</div>' + evolvedCard + '</div>';
    const item = AQ.SHOP_ITEMS.find(entry => entry.kind === 'pet' && entry.petId === petId);
    const affordable = !item || state.coins >= item.price;
    const buyButton = item
      ? '<button type="button" class="btn btn-primary btn-small" data-action="buy" data-key="' + esc(item.key) + '"' + (affordable ? '' : ' disabled') + '>' +
        (affordable ? '签约 · ' + fmt(item.price) + ' 金币' : '金币不足 · ' + fmt(item.price)) + '</button>'
      : '';
    const joinText = '加入时 Lv.' + shopLevel + ' · ' + (single ? '最终形态' : (joinedEvolved ? '已进化' : '初始形态'));
    return '<div class="contract-preview">' +
      forms +
      '<div class="contract-preview-actions"><span class="contract-preview-join">' + joinText + '</span>' + buyButton + '</div>' +
    '</div>';
  }

  function petModalContent(petId, options) {
    options = options || {};
    const def = AQ.PETS[petId];
    const pet = options.pet || state.pets[petId];
    if (!def || !pet) return '<p>还没有遇到这只精灵。</p>';
    const readOnly = !!options.readOnly;
    const name = (options.namePrefix || '') + (options.displayName || AQ.petDisplayName(petId, pet.evolved));
    const stats = AQ.computeStats(petId, pet);
    const maxLv = AQ.maxLevelFor(pet);
    const need = AQ.expNeeded(pet.level);
    const expPct = pet.level >= maxLv ? 100 : Math.min(100, pet.exp / need * 100);
    const expText = pet.level >= maxLv ? '已达当前上限' : pet.exp + ' / ' + need;
    const fruitButtons = AQ.EXP_FRUITS.map(f => {
      const count = AQ.expFruitOwned(state, f.id);
      const atMax = pet.level >= maxLv;
      const maxBlocked = pet.level >= AQ.MAX_LEVEL_EVOLVED && (pet.evolved || def.noEvolution);
      const disabled = count <= 0 || (f.id === 'max' ? maxBlocked : atMax);
      return '<button type="button" class="btn btn-xs ' + (disabled ? 'btn-ghost' : 'btn-primary') + '" data-action="use-exp-fruit" data-pet="' + petId + '" data-fruit="' + f.id + '" title="' + esc(f.desc) + '"' + (disabled ? ' disabled' : '') + '>' + esc(f.name) + ' ×' + fmt(count) + '</button>';
    }).join('');
    const totalLearn = AQ.LEARN_KEYS.reduce((sum, k) => sum + (pet.learning[k] || 0), 0);
    const learningCap = Number.isFinite(pet.learningCap) ? pet.learningCap : AQ.MAX_LEARNING_TOTAL;

    const statTiles = AQ.STAT_KEYS.map(k =>
      '<div class="stat-tile"><span>' + AQ.STAT_LABEL[k] + '</span><b>' + fmt(stats[k]) + '</b></div>'
    ).join('');
    const form = AQ.skillOf(petId, pet.evolved) || def.forms[0];
    const skillItems =
      '<div class="skill-item"><span class="skill-tag">普攻</span><div><b>' + form.normalName + '</b><p>' + form.normalDesc + '</p></div></div>' +
      '<div class="skill-item"><span class="skill-tag super">超杀</span><div><b>' + form.superName + '</b><p>' + form.superDesc + '</p></div></div>' +
      '<div class="skill-item"><span class="skill-tag passive">被动</span><div><b>' + form.passiveName + '</b><p>' + form.passiveDesc + '</p></div></div>';

    // 天赋：金币随机改造八项，有升有降，带保底；天赋药可一次抬高下限。
    const tScore = AQ.talentScore(pet);
    const tTierIdx = AQ.talentTierIndex(pet);
    const tTier = AQ.TALENT_TIERS[tTierIdx];
    const tCost = AQ.talentRerollCost(pet);
    const allTalentsMax = AQ.STAT_KEYS.every(k => (pet.talents[k] || 0) >= 100);
    const canRollTalent = !allTalentsMax && state.coins >= tCost;
    const fiveCost = tCost * 5;
    const canRollTalentFive = !allTalentsMax && state.coins >= fiveCost;
    const talentPity = pet.talentPity || 0;
    const talentPityText = talentPity >= AQ.TALENT_PITY_LIMIT
      ? '下次改造触发保底：八项至少 +2。'
      : '再连续 ' + (AQ.TALENT_PITY_LIMIT - talentPity) + ' 次没有整体提升，就会触发保底。';
    const nextTier = AQ.TALENT_TIERS[tTierIdx + 1];
    const talentMiniTiles = AQ.STAT_KEYS.map(k => {
      const v = pet.talents[k] || 0;
      return '<div class="talent-mini-tile"><span>' + AQ.STAT_LABEL[k] + '</span><b>' + v + '</b><i><em style="width:' + v + '%"></em></i></div>';
    }).join('');
    const peerlessNeeded = AQ.STAT_KEYS.some(k => (pet.talents[k] || 0) < AQ.PEERLESS_TALENT_FLOOR);
    const kingNeeded = AQ.STAT_KEYS.some(k => (pet.talents[k] || 0) < AQ.KING_TALENT_FLOOR);
    const canPeerless = peerlessNeeded && (state.peerlessPotion || 0) > 0;
    const canKing = kingNeeded && (state.kingPotion || 0) > 0;
    const talentCard = '<div class="growth-card talent-card"><div class="growth-head"><span class="growth-icon rose">赋</span><h4>天赋改造</h4><span class="growth-state">' + tTier.name + ' · ' + tScore + ' / 100</span></div>' +
      '<div class="talent-bar"><i style="width:' + tScore + '%"></i></div>' +
      '<p class="growth-desc">金币随机改造八项，有升有降；每点对应面板 +0.4%。' +
        (nextTier ? ' 到 ' + nextTier.min + ' 分进入「' + nextTier.name + '」。' : ' 已到最高阶段。') + '</p>' +
      '<div class="talent-mini-grid">' + talentMiniTiles + '</div>' +
      '<div class="talent-actions"><button type="button" class="btn btn-small ' + (canRollTalent ? 'btn-primary' : 'btn-ghost') + '" data-action="pet-action" data-op="roll-talent" data-pet="' + petId + '"' + (canRollTalent ? '' : ' disabled') + '>改造一次 · ' + fmt(tCost) + ' 金币</button>' +
        '<button type="button" class="btn btn-small ' + (canPeerless ? 'btn-primary' : 'btn-ghost') + '" data-action="pet-action" data-op="use-talent-peerless" data-pet="' + petId + '" title="八项低于 ' + AQ.PEERLESS_TALENT_FLOOR + ' 的抬到 ' + AQ.PEERLESS_TALENT_FLOOR + '，只升不降"' + (canPeerless ? '' : ' disabled') + '>万众瞩目药 ×' + (state.peerlessPotion || 0) + '</button>' +
        '<button type="button" class="btn btn-small ' + (canKing ? 'btn-primary' : 'btn-ghost') + '" data-action="pet-action" data-op="use-talent-king" data-pet="' + petId + '" title="八项直接抬到 100，只升不降"' + (canKing ? '' : ' disabled') + '>王者无敌药 ×' + (state.kingPotion || 0) + '</button></div>' +
      '<div class="growth-hint">' + (allTalentsMax ? '八项天赋都已经到达 100 的顶点。' : (canRollTalent ? talentPityText : '金币不足，改造需要 ' + fmt(tCost) + ' 金币。')) + ' 药水只升不降。</div></div>';

    const learnTiles = AQ.LEARN_KEYS.map(k => {
      const cur = pet.learning[k] || 0;
      const canMinus = cur > 0;
      const canPlus = totalLearn < learningCap && cur < AQ.MAX_LEARNING_STAT;
      return '<div class="learn-tile"><div class="learn-tile-head"><span>' + AQ.STAT_LABEL[k] + '</span><b>' + cur + '</b></div>' +
        '<div class="learn-controls"><button type="button" class="learn-btn" data-action="learn" data-pet="' + petId + '" data-stat="' + k + '" data-delta="-5"' + (canMinus ? '' : ' disabled') + '>−5</button>' +
        '<button type="button" class="learn-btn plus" data-action="learn" data-pet="' + petId + '" data-stat="' + k + '" data-delta="5"' + (canPlus ? '' : ' disabled') + '>+5</button></div></div>';
    }).join('');
    const learningPanel = '<section class="panel-box learning-panel"><div class="panel-title-row"><div><h4>学习力</h4><p>已分配 ' + totalLearn + ' / 学习力上限 ' + learningCap + ' / ' + AQ.MAX_LEARNING_TOTAL + ' · 单项上限 ' + AQ.MAX_LEARNING_STAT + ' · 1 点 = 对应面板 +1 · 速度不可分配</p></div>' +
      '<div class="panel-actions"><button type="button" class="btn btn-xs btn-primary" data-action="use-learning-potion" data-pet="' + petId + '"' + ((state.learningPotion || 0) > 0 && learningCap < AQ.MAX_LEARNING_TOTAL ? '' : ' disabled') + '>使用学习力药水 +' + AQ.LEARNING_POTION_GAIN + ' · 现有 ' + (state.learningPotion || 0) + '</button>' +
      '<button type="button" class="btn btn-xs btn-primary" data-action="pet-action" data-op="apply-plan" data-pet="' + petId + '"' + (learningCap > 0 ? '' : ' disabled') + '>推荐分配</button>' +
      '<button type="button" class="btn btn-xs btn-ghost" data-action="pet-action" data-op="reset-learning" data-pet="' + petId + '">重置</button></div></div>' +
      '<div class="learn-grid">' + learnTiles + '</div>' +
      (learningCap <= 0 ? '<p class="learn-empty-hint">初始学习力为 0。使用学习力药水（关卡奖励或精灵驿站购买）提升上限后，才能给这只精灵加点。</p>' : '') + '</section>';

    // 头像面板左侧：三个圆形星神槽，下方紧接技能介绍。
    const starGodOrbs = [0, 1, 2].map(slot => {
      const needLv = AQ.STAR_GOD_SLOT_LEVELS[slot];
      const item = pet.starGods && pet.starGods[slot];
      if (pet.level < needLv) {
        return '<div class="sg-orb-wrap"><div class="sg-orb is-locked" title="Lv.' + needLv + ' 解锁"><span class="sg-orb-circle">Lv.' + needLv + '</span><small>解锁</small></div></div>';
      }
      if (item && AQ.STAR_GOD_BY_ID[item.id]) {
        const god = AQ.STAR_GOD_BY_ID[item.id];
        return '<div class="sg-orb-wrap"><button type="button" class="sg-orb is-equipped" data-action="open-star-upgrade" data-pet="' + petId + '" data-slot="' + slot + '" title="升级星神 · ' + esc(god.name) + ' · ' + esc(god.desc) + '">' +
          '<span class="sg-orb-circle">' + starGodIconHtml(god.id) + '</span><small>' + esc(god.name) + ' Lv.' + item.level + '</small></button>' +
          '<button type="button" class="sg-orb-unequip" data-action="unequip-star-god" data-pet="' + petId + '" data-slot="' + slot + '" title="卸下 ' + esc(god.name) + '">×</button>' +
          '<div class="sg-orb-actions"><button type="button" class="sg-orb-btn" data-action="open-star-picker" data-pet="' + petId + '" data-slot="' + slot + '">更换</button>' +
          '<button type="button" class="sg-orb-btn is-primary" data-action="open-star-upgrade" data-pet="' + petId + '" data-slot="' + slot + '">升级</button></div></div>';
      }
      return '<div class="sg-orb-wrap"><button type="button" class="sg-orb is-empty" data-action="open-star-picker" data-pet="' + petId + '" data-slot="' + slot + '" title="点击装备星神">' +
        '<span class="sg-orb-circle">＋</span><small>空槽位</small></button></div>';
    }).join('');

    // 属性面板 + 天赋 + 学习力：八行并排显示，每行带天赋/学习力进度条。
    const growthRows = AQ.STAT_KEYS.map(k => {
      const statValue = stats[k] || 0;
      const talentValue = pet.talents[k] || 0;
      const learnable = AQ.LEARN_KEYS.includes(k);
      const learnValue = learnable ? (pet.learning[k] || 0) : 0;
      let learnCell;
      if (!learnable) {
        learnCell = '<div class="gr-cell gr-learn is-locked" title="速度不可分配"><b>—</b></div>';
      } else {
        const canMinus = learnValue > 0;
        const canPlus = totalLearn < learningCap && learnValue < AQ.MAX_LEARNING_STAT;
        learnCell = '<div class="gr-cell gr-learn">' +
          '<b class="gr-value">' + learnValue + '</b>' +
          '<div class="learn-controls"><button type="button" class="learn-btn" data-action="learn" data-pet="' + petId + '" data-stat="' + k + '" data-delta="-5"' + (canMinus ? '' : ' disabled') + '>−5</button>' +
          '<button type="button" class="learn-btn plus" data-action="learn" data-pet="' + petId + '" data-stat="' + k + '" data-delta="5"' + (canPlus ? '' : ' disabled') + '>+5</button></div></div>';
      }
      return '<div class="growth-row">' +
        '<span class="gr-name">' + AQ.STAT_LABEL[k] + '</span>' +
        '<span class="gr-stat">' + fmt(statValue) + '</span>' +
        '<div class="gr-cell gr-talent"><div class="gr-bar talent-bar"><em style="width:' + talentValue + '%"></em></div><b class="gr-value">' + talentValue + '</b></div>' +
        learnCell + '</div>';
    }).join('');
    const learningUnallocated = Math.max(0, learningCap - totalLearn);
    const learningPct = learningCap > 0 ? Math.min(100, totalLearn / learningCap * 100) : 0;
    const growthPanel = '<div class="growth-panel pet-growth-stack">' +
      '<section class="growth-unified"><div class="growth-unified-head"><span>属性</span><span>面板</span><div><span>天赋</span></div><div><span>学习力</span></div></div>' + growthRows + '</section>' +
      '<div class="growth-controls">' +
      '<section class="gc-block gc-talent"><div class="gc-head"><span>天赋改造</span><b>' + tTier.name + ' ' + tScore + '</b></div>' +
        '<div class="gc-bar"><i style="width:' + tScore + '%"></i></div>' +
        '<div class="gc-actions"><button type="button" class="btn btn-small ' + (canRollTalent ? 'btn-primary' : 'btn-ghost') + '" data-action="pet-action" data-op="roll-talent" data-pet="' + petId + '" title="' + (allTalentsMax ? '天赋已满' : '连续 ' + AQ.TALENT_PITY_LIMIT + ' 次未提升，下一次至少 +2') + '"' + (canRollTalent ? '' : ' disabled') + '>改造一次 · ' + fmt(tCost) + ' 金币</button>' +
          '<button type="button" class="btn btn-small ' + (canRollTalentFive ? 'btn-primary' : 'btn-ghost') + '" data-action="pet-action" data-op="roll-talent-five" data-pet="' + petId + '" title="连续改造五次，每次 ' + fmt(tCost) + ' 金币"' + (canRollTalentFive ? '' : ' disabled') + '>改造五次 · ' + fmt(fiveCost) + ' 金币</button>' +
          '<button type="button" class="btn btn-small ' + (canPeerless ? 'btn-primary' : 'btn-ghost') + '" data-action="pet-action" data-op="use-talent-peerless" data-pet="' + petId + '" title="八项低于 ' + AQ.PEERLESS_TALENT_FLOOR + ' 的抬到 ' + AQ.PEERLESS_TALENT_FLOOR + '"' + (canPeerless ? '' : ' disabled') + '>万众瞩目药 ×' + (state.peerlessPotion || 0) + '</button>' +
          '<button type="button" class="btn btn-small ' + (canKing ? 'btn-primary' : 'btn-ghost') + '" data-action="pet-action" data-op="use-talent-king" data-pet="' + petId + '" title="八项直接抬到 100"' + (canKing ? '' : ' disabled') + '>王者无敌药 ×' + (state.kingPotion || 0) + '</button></div></section>' +
      '<section class="gc-block gc-learning"><div class="gc-head gc-head-learning"><span>学习力</span><b>已分配 ' + totalLearn + ' / ' + learningCap + '</b><small class="gc-unallocated' + (learningUnallocated <= 0 ? ' is-zero' : '') + '">未分配 ' + learningUnallocated + '</small></div>' +
        '<div class="gc-bar learn-gc-bar"><i style="width:' + learningPct + '%"></i></div>' +
         '<div class="gc-actions"><button type="button" class="btn btn-small gc-action-wide ' + ((state.learningPotion || 0) > 0 && learningCap < AQ.MAX_LEARNING_TOTAL ? 'btn-primary' : 'btn-ghost') + '" data-action="use-learning-potion" data-pet="' + petId + '" title="上限 +' + AQ.LEARNING_POTION_GAIN + '，最高 ' + AQ.MAX_LEARNING_TOTAL + '"' + ((state.learningPotion || 0) > 0 && learningCap < AQ.MAX_LEARNING_TOTAL ? '' : ' disabled') + '>学习力药水 +' + AQ.LEARNING_POTION_GAIN + ' ×' + (state.learningPotion || 0) + '</button>' +
          '<button type="button" class="btn btn-small ' + (learningCap > 0 ? 'btn-primary' : 'btn-ghost') + '" data-action="pet-action" data-op="apply-plan" data-pet="' + petId + '"' + (learningCap > 0 ? '' : ' disabled') + '>推荐分配</button>' +
          '<button type="button" class="btn btn-small btn-ghost" data-action="pet-action" data-op="reset-learning" data-pet="' + petId + '">重置</button></div></section>' +
      '</div>' +
    '</div>';

    const html = '<div class="pet-modal-top' + (readOnly ? ' is-readonly' : '') + '">' +
      '<section class="pet-portrait elem-' + def.element + '">' +
        '<div class="pet-portrait-top"><div class="pet-portrait-chips">' + elemChip(def.element) + rarityChip(petId) + '<span class="role-chip">' + AQ.ROLE_LABEL[def.role] + ' · ' + AQ.ATK_LABEL[def.atkType] + '</span>' + (def.group && def.group !== '经典' ? '<span class="role-chip group-chip">' + esc(def.group) + '</span>' : '') + '</div></div>' +
        '<div class="pet-power-pair">' +
          '<span class="pet-power-chip" title="当前战力：等级、进化、天赋、学习力与已装备星神合计"><small>当前战力</small><b>' + fmt(AQ.petPower(petId, pet)) + '</b></span>' +
          '<span class="pet-power-chip is-peak" title="' + esc(peakPowerTitle(petId)) + '"><small>极限战力</small><b>' + fmt(AQ.maxPetPower(petId)) + '</b></span>' +
        '</div>' +
        '<div class="pet-portrait-art">' + spriteMarkup(petId, pet.evolved, 'pet-portrait-canvas') + (pet.evolved ? '<span class="evolved-ribbon">已进化</span>' : '') + '</div>' +
        '<h3 class="pet-big-name">' + name + '</h3>' +
        '<div class="hero-mini-stats"><div><small>等级</small><b>Lv.' + pet.level + ' <span>/ ' + maxLv + '</span></b></div><div><small>天赋</small><b class="talent-tier-text">' + AQ.talentTierName(pet) + ' <span>' + AQ.talentScore(pet) + '</span></b></div></div>' +
        '<div class="exp-row"><span>经验</span><div class="expbar"><i style="width:' + expPct + '%"></i></div><span>' + expText + '</span></div>' +
        '<div class="exp-fruit-row">' + fruitButtons + '</div>' +
      '</section>' +
      '<section class="pet-mid-panel panel-box">' +
        '<div class="sg-orbs-head"><b>星神</b></div>' +
        '<div class="sg-orbs-list">' + starGodOrbs + '</div>' +
        '<div class="portrait-skill-list">' + skillItems + '</div>' +
      '</section>' +
      growthPanel +
    '</div>';
    if (!readOnly) return html;
    return html.replace(/<button\b([^>]*)>/g, function (tag, attrs) {
      return /\bdisabled\b/.test(attrs) ? tag : '<button' + attrs + ' disabled>';
    });
  }

  function backpackModalContent() {
    const potionItems = [
      { key: 'learningPotion', name: '学习力药水', glyph: '学', tone: 'green', count: state.learningPotion || 0, desc: '学习力上限 +30（最高 510）' },
      { key: 'peerlessPotion', name: '万众瞩目药', glyph: '瞩', tone: 'violet', count: state.peerlessPotion || 0, desc: '八项天赋至少 72' },
      { key: 'kingPotion', name: '王者无敌药', glyph: '王', tone: 'gold', count: state.kingPotion || 0, desc: '八项天赋直接 100' }
    ].concat(AQ.EXP_FRUITS.map(f => ({
      key: 'fruit-' + f.id, name: f.name, glyph: f.glyph,
      tone: f.id === 'small' ? 'green' : (f.id === 'big' ? 'gold' : 'violet'),
      count: AQ.expFruitOwned(state, f.id), desc: f.desc
    })));
    const items = potionItems;
    return '<p class="modal-intro">全部药水</p>' +
      '<div class="backpack-grid">' + items.map(item =>
        '<div class="bag-card bag-' + item.tone + '"><div class="bag-icon">' + item.glyph + '</div>' +
          '<div class="bag-info"><div class="bag-head"><h3>' + item.name + '</h3><b>×' + fmt(item.count) + '</b></div>' +
          '<p>' + item.desc + '</p></div></div>'
      ).join('') + '</div>' +
      '<div class="bag-god-note"><span class="bag-god-mark">星</span><div><b>星神</b><small>每一份星神独立升级，可在星神馆查看已获得的星神与星元。</small></div></div>' +
      '<div class="modal-actions"><span class="modal-action-note">药水与经验果在精灵详情中使用</span>' +
        '<button type="button" class="btn btn-ghost" data-action="tab" data-tab="stargods">去星神馆</button>' +
        '<button type="button" class="btn btn-primary" data-action="close-modal">关闭</button></div>';
  }

  function audioMenuContent() {
    const pct = v => Math.round(v * 100) + '%';
    const scene = currentMusicScene();
    const track = audioTrackName(scene);
    return '<section class="menu-section audio-menu-section">' +
      '<div class="audio-menu-head"><div><h3>声音</h3>' +
        '<p>场景音乐与音效均为本地合成，首次点击页面后播放，切换场景会自动换曲。</p></div>' +
        (track ? '<span class="audio-now-tag">当前：' + esc(track) + '</span>' : '') +
      '</div>' +
      '<div class="audio-toggles">' +
        '<button type="button" class="btn btn-small ' + (ui.musicOn ? 'btn-primary' : 'btn-ghost') + '" data-action="music-toggle" aria-pressed="' + (ui.musicOn ? 'true' : 'false') + '">音乐 ' + (ui.musicOn ? '开' : '关') + '</button>' +
        '<button type="button" class="btn btn-small ' + (ui.soundOn ? 'btn-primary' : 'btn-ghost') + '" data-action="sound-toggle" aria-pressed="' + (ui.soundOn ? 'true' : 'false') + '">音效 ' + (ui.soundOn ? '开' : '关') + '</button>' +
      '</div>' +
      '<div class="audio-setting">' +
        '<div class="audio-setting-head"><label for="setting-music-volume">背景音乐音量</label><b data-audio-value="musicVolume">' + pct(ui.musicVolume) + '</b></div>' +
        '<input id="setting-music-volume" class="audio-range" type="range" min="0" max="100" step="5" value="' + Math.round(ui.musicVolume * 100) + '" data-audio-setting="musicVolume" aria-label="背景音乐音量">' +
      '</div>' +
      '<div class="audio-setting">' +
        '<div class="audio-setting-head"><label for="setting-sfx-volume">音效音量</label><b data-audio-value="sfxVolume">' + pct(ui.sfxVolume) + '</b></div>' +
        '<input id="setting-sfx-volume" class="audio-range" type="range" min="0" max="100" step="5" value="' + Math.round(ui.sfxVolume * 100) + '" data-audio-setting="sfxVolume" aria-label="音效音量">' +
      '</div>' +
    '</section>';
  }

  function menuModalContent() {
    const pretty = JSON.stringify(state);
    return '<div class="menu-grid">' +
      audioMenuContent() +
      '<section class="menu-section"><h3>本地存档</h3><p>游戏进度会自动保存在这个浏览器的本地存储里。换浏览器或清理站点数据前，先把下面的文本复制走。</p>' +
        '<label class="field-label" for="save-json">存档文本（可编辑后导入）</label>' +
        '<textarea id="save-json" class="save-textarea" spellcheck="false">' + esc(pretty) + '</textarea>' +
        '<div class="btn-row"><button type="button" class="btn btn-small btn-primary" data-action="copy-save">复制存档</button>' +
        '<button type="button" class="btn btn-small btn-ghost" data-action="download-save">下载 .json</button>' +
        '<button type="button" class="btn btn-small btn-ghost" data-action="import-save">导入文本框中的存档</button></div>' +
      '</section>' +
      '<section class="menu-section menu-danger-zone"><h3>重新开始</h3><p>想换一个初始伙伴或从头体验？选择新伙伴后会覆盖当前存档。建议先复制上面的文本。</p>' +
        '<button type="button" class="btn btn-small btn-danger" data-action="reset-game">选择新的初始伙伴</button></section>' +
      '<section class="menu-section"><h3>关于这个 Demo</h3><p>单机、离线、非商业的《奥奇传说》早期精灵复刻原型：80 条经典精灵线的名字、技能名与官方立绘来自 100bt 早期图鉴页，技能按早期页游规则适配；数值、关卡与界面为自拟。它不是官方游戏，也没有账号、联网、付费和运营内容。</p></section>' +
    '</div>';
  }

  // ---------------------------------------------------------------------------
  // 战斗界面和演出
  // ---------------------------------------------------------------------------

  function battleUnitHtml(u) {
    const cur = (battle && battle.units && battle.units[u.id]) ? battle.units[u.id] : u;
    const hpPct = Math.max(0, Math.min(100, cur.hp / u.maxHp * 100));
    const ragePct = Math.max(0, Math.min(100, cur.rage));
    const shieldStyle = cur.shield > 0 ? '' : ' style="display:none"';
    const vfxColor = AQ.VFX_COLOR[u.vfx] || AQ.ELEMENT_COLOR[u.element] || '#f4c964';
    return '<div class="unit side-' + u.side + ' elem-' + u.element + (cur.alive ? '' : ' is-dead') + (u.isBoss ? ' is-boss' : '') + '" data-uid="' + u.id + '" style="--elem-color:' + vfxColor + '" data-motion="' + (u.motion || 'melee') + '" data-vfx="' + (u.vfx || 'normal') + '" title="' +
      esc(u.name + ' · Lv.' + u.level + ' · 生命 ' + cur.hp + '/' + u.maxHp + ' · 气势 ' + cur.rage + ' · 护盾 ' + cur.shield) + '">' +
      '<div class="unit-sprite">' + spriteMarkup(u.petId, u.evolved, 'battle-canvas', 512) +
        '<span class="shield-badge"' + shieldStyle + '>盾 ' + cur.shield + '</span>' +
        (u.isBoss ? '<span class="unit-boss-mark">BOSS</span>' : '') + '</div>' +
      '<div class="unit-meta"><span class="unit-name">' + u.name + '</span><span class="unit-lv">Lv.' + u.level + '</span></div>' +
      '<div class="unit-hp"><i style="width:' + hpPct + '%"></i><span class="unit-hp-text">' + cur.hp + '/' + u.maxHp + '</span></div>' +
      '<div class="unit-rage' + (cur.rage >= 100 ? ' is-full' : '') + '"><i style="width:' + ragePct + '%"></i><span class="unit-rage-text">势 ' + cur.rage + '</span></div>' +
    '</div>';
  }

  function battleGridHtml(side) {
    const b = battle;
    // 我方在左、敌方在右：两边的“前排”都靠近战场中央，因此画出来的列顺序相反。
    const rows = side === 'player' ? AQ.GRID_ROWS : [[1, 4, 7], [2, 5, 8], [3, 6, 9]];
    const f = side === 'player' ? AQ.FORMATIONS[state.lineup.formation] : AQ.FORMATIONS[b.stage.formation];
    const bySlot = {};
    b.sim.initialUnits.filter(u => u.side === side).forEach(u => { bySlot[u.slot] = u; });
    let cells = '';
    rows.forEach(row => {
      row.forEach(slot => {
        const u = bySlot[slot];
        const usable = f.slots.includes(slot);
        cells += '<div class="battle-cell' + (usable ? ' usable' : '') + (u ? ' occupied elem-' + u.element : '') + '" data-battle-cell="' + side + '-' + slot + '">' +
          '<span class="cell-slot-mark">' + slot + '</span>' + (u ? battleUnitHtml(u) : '<span class="battle-empty-slot">·</span>') + '</div>';
      });
    });
    return '<div class="battle-grid-wrap"><div class="lane-labels"><span>上</span><span>中</span><span>下</span></div>' +
      '<div class="battle-grid battle-grid-' + side + '">' + cells + '</div></div>';
  }

  function buildBattleHtml() {
    const b = battle;
    const stage = b.stage;
    const myF = AQ.FORMATIONS[state.lineup.formation];
    const enF = AQ.FORMATIONS[stage.formation];
    const bossUnit = b.sim.initialUnits.find(u => u.isBoss);
    const speedButtons = [0.5, 1, 2, 4].map(s =>
      '<button type="button" class="battle-control-btn speed-btn' + (s === b.speed ? ' active' : '') + '" data-action="battle-speed" data-speed="' + s + '">' + (s === 0.5 ? '0.5× 慢放' : s + '×') + '</button>'
    ).join('');
    return '<div class="battle-screen">' +
      ((window.AQ_ART_MAP && typeof window.AQ_ART_MAP.battleBackdropUnified === 'function') ? window.AQ_ART_MAP.battleBackdropUnified() : '') +
      '<div class="battle-topbar"><div class="battle-title"><span class="stage-no">STAGE ' + String(stage.id).padStart(2, '0') + '</span>' + (bossUnit ? '<span class="battle-boss-tag">BOSS</span>' : '') +
        '<div><h2>' + stage.name + '</h2><p>' + stage.chapterName + ' · ' + (bossUnit ? '首领战 · ' : '') + '自动回合战斗</p></div></div>' +
        '<div class="battle-controls">' + speedButtons +
          '<button type="button" class="battle-control-btn" data-action="battle-log-toggle">战斗日志</button>' +
          '<button type="button" class="battle-control-btn danger" data-action="battle-skip">跳过演出</button></div></div>' +
      '<div class="battle-status"><div class="battle-status-metrics">' +
        '<div class="battle-power-totals"><span>我方战力 <b>' + fmt(b.sim.powerTotals.player) + '</b></span><i>VS</i><span>敌方战力 <b>' + fmt(b.sim.powerTotals.enemy) + '</b></span></div>' +
        '<div class="speed-totals"><span>全员速度 <b>' + fmt(b.sim.speedTotals.player) + '</b></span><i>:</i><span>敌方 <b>' + fmt(b.sim.speedTotals.enemy) + '</b></span><span class="first-badge">' + (b.sim.firstSide === 'player' ? '我方先手' : '敌方先手') + '</span></div></div>' +
        '<div class="battle-step-count" id="battle-step-count">行动 0 / ' + b.sim.steps.length + '</div></div>' +
      '<div class="battle-legend" aria-label="伤害数字颜色图例"><span><i class="legend-dot"></i>普通</span><span><i class="legend-dot super"></i>超杀</span><span><i class="legend-dot advantage"></i>克制 ×1.5</span><span><i class="legend-dot resist"></i>抵抗 ×0.75</span><span><i class="legend-dot crit"></i>暴击 ×1.5</span><span><i class="legend-dot blocked"></i>格挡 减半</span><span><i class="legend-dot reflect"></i>反伤</span><span><i class="legend-dot shield"></i>护盾</span></div>' +
      '<div class="battle-arena" id="battle-arena"><div class="battle-arena-glow"></div>' +
        '<div class="battle-stage">' +
          '<div class="battle-stage-plane">' +
            '<div class="battle-field player-field"><div class="field-label"><span>我方队伍</span><b>' + myF.name + '</b><small>' + myF.effectText + '</small></div>' + battleGridHtml('player') + '</div>' +
            '<div class="battle-center-mark"><span>VS</span></div>' +
            '<div class="battle-field enemy-field"><div class="field-label"><span>对方队伍</span><b>' + enF.name + '</b><small>' + enF.effectText + '</small></div>' +
              (bossUnit ? '<div class="boss-ribbon"><span>BOSS</span><b>' + esc(bossUnit.name) + '</b><small>Lv.' + bossUnit.level + '</small></div>' : '') +
              battleGridHtml('enemy') + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="battle-fx-layer" id="battle-fx-layer" aria-hidden="true"></div>' +
      '<div class="battle-cast" id="battle-cast"><span class="cast-idle">双方列阵，准备开战</span></div>' +
      '<div class="battle-log-panel hidden" id="battle-log-panel"><div class="battle-log-head">战斗记录 <span class="mono">BATTLE LOG</span></div><div class="battle-log-list" id="battle-log-list"></div></div>' +
    '</div>';
  }

  function findUnitEl(uid) {
    return document.querySelector('#battle-root [data-uid="' + uid + '"]');
  }

  function refreshUnit(uid) {
    if (!battle || !battle.units[uid]) return;
    const u = battle.units[uid];
    const card = findUnitEl(uid);
    if (!card) return;
    card.classList.toggle('is-dead', !u.alive);
    const hpFill = card.querySelector('.unit-hp i');
    if (hpFill) hpFill.style.width = Math.max(0, Math.min(100, u.hp / u.maxHp * 100)) + '%';
    const hpText = card.querySelector('.unit-hp-text');
    if (hpText) hpText.textContent = u.hp + '/' + u.maxHp;
    const shield = card.querySelector('.shield-badge');
    if (shield) {
      shield.style.display = u.shield > 0 ? '' : 'none';
      shield.textContent = '盾 ' + u.shield;
    }
    const rageFill = card.querySelector('.unit-rage i');
    if (rageFill) rageFill.style.width = Math.max(0, Math.min(100, u.rage)) + '%';
    const rageText = card.querySelector('.unit-rage-text');
    if (rageText) rageText.textContent = '势 ' + u.rage;
    const rageBar = card.querySelector('.unit-rage');
    if (rageBar) rageBar.classList.toggle('is-full', u.rage >= 100);
    card.title = u.name + ' · Lv.' + u.level + ' · 生命 ' + u.hp + '/' + u.maxHp + ' · 气势 ' + u.rage + ' · 护盾 ' + u.shield;
  }

  function refreshAllUnits() {
    if (!battle) return;
    Object.keys(battle.units).forEach(refreshUnit);
  }

  function updateStepCounter(current) {
    const el = $('#battle-step-count');
    if (el && battle) el.textContent = '行动 ' + Math.min(current, battle.sim.steps.length) + ' / ' + battle.sim.steps.length;
  }

  function clearBattleResult() {
    const old = $('#battle-result');
    if (old) old.remove();
  }

  function startBattle(stageId) {
    if (battle && battle.playing) return;
    const stage = AQ.STAGE_BY_ID[stageId];
    if (!stage) return;
    const members = AQ.lineupMembers(state);
    if (!members.length) {
      toast('至少上阵一只精灵才能开战。', 'warn');
      return;
    }
    if (!AQ.isStageUnlocked(state, stageId)) {
      toast('这一关还没有解锁。', 'warn');
      return;
    }
    const setup = AQ.stageBattleSetup(state, stage);
    let sim;
    try {
      const seed = (typeof window.__AQ_FORCE_SEED === 'number')
        ? (window.__AQ_FORCE_SEED >>> 0) || 1
        : (((Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0) || 1);
      sim = AQ.simulateBattle(setup, seed);
    } catch (err) {
      console.error(err);
      toast('战斗初始化失败：' + err.message, 'error');
      return;
    }
    if (!adventureReturn) {
      adventureReturn = { chapter: ui.chapter, scrollY: window.scrollY || 0 };
    }
    const units = {};
    sim.initialUnits.forEach(u => { units[u.id] = { ...u }; });
    battle = {
      stageId, stage, sim, units, speed: 1, skipRequested: false, playing: true,
      finished: false, aborted: false, logOpen: false, logged: new Set(), currentIndex: 0
    };
    const toastRoot = $('#toast-root');
    if (toastRoot) toastRoot.innerHTML = '';
    const root = $('#battle-root');
    root.classList.remove('hidden');
    document.body.classList.add('in-battle');
    syncMusic();
    root.innerHTML = buildBattleHtml();
    paintSprites(root);
    refreshAllUnits();
    updateStepCounter(0);
    window.scrollTo(0, 0);
    sfx('confirm');
    runBattleIntro();
  }

  function battleWait(ms) {
    const b = battle;
    if (!b) return Promise.resolve();
    const target = ms / ((b.speed || 1) * BATTLE_BASE_SPEED);
    return new Promise(resolve => {
      const start = performance.now();
      function tick() {
        if (!battle || battle !== b || b.skipRequested || b.aborted || performance.now() - start >= target) resolve();
        else window.setTimeout(tick, 25);
      }
      tick();
    });
  }

  function applyStepUpdates(updates) {
    if (!battle) return;
    Object.keys(updates).forEach(uid => {
      if (battle.units[uid]) Object.assign(battle.units[uid], updates[uid]);
    });
  }

  function animateUnit(uid, cls, ms) {
    const card = findUnitEl(uid);
    if (!card) return;
    card.classList.remove(cls);
    void card.offsetWidth;
    card.style.animationDuration = ms + 'ms';
    card.classList.add(cls);
    if (ms > 0) window.setTimeout(() => { if (card.isConnected) card.classList.remove(cls); }, ms);
  }

  function spawnFloat(uid, text, cls, tag) {
    const card = findUnitEl(uid);
    if (!card) return;
    const area = card.querySelector('.unit-sprite');
    if (!area) return;
    const el = document.createElement('span');
    el.className = 'float-text ' + String(cls || 'dmg').split(/\s+/).filter(Boolean).map(t => 'float-' + t).join(' ');
    const num = document.createElement('span');
    num.textContent = text;
    el.appendChild(num);
    if (tag) {
      const small = document.createElement('small');
      small.className = 'float-tag';
      small.textContent = tag;
      el.appendChild(small);
    }
    // 同一只精灵同时可能收到伤害、护盾扣除、回血、增益/减益等多个气泡。
    // 按现有气泡的实际高度向下排，避免它们共用同一个位置。
    let top = 1;
    area.querySelectorAll('.float-text').forEach(other => {
      const otherTop = Number(other.dataset.stackTop) || 0;
      top = Math.max(top, otherTop + (other.offsetHeight || 24) + 4);
    });
    el.dataset.stackTop = String(top);
    el.style.left = '50%';
    el.style.top = top + 'px';
    area.appendChild(el);
    window.setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 1600);
  }

  function setBattleCast(name, text) {
    const el = $('#battle-cast');
    if (!el) return;
    el.innerHTML = '<span class="cast-actor">' + esc(name) + '</span><span class="cast-arrow">›</span><span class="cast-skill">' + esc(text) + '</span>';
    el.classList.remove('pulse');
    void el.offsetWidth;
    el.classList.add('pulse');
  }

  // ---------------------------------------------------------------------------
  // 战斗特效：射弹、斩击、冲击、治疗、护盾、技能切入、屏幕闪白和镜头震动
  // 全部由 DOM + CSS 合成，无外部动画素材；时长随播放速度缩放。
  // ---------------------------------------------------------------------------

  function fxScaled(ms) {
    return Math.max(70, Math.round(ms / (((battle && battle.speed) || 1) * BATTLE_BASE_SPEED)));
  }

  function fxAppend(el, durationMs) {
    const layer = $('#battle-fx-layer');
    if (!layer) return;
    layer.appendChild(el);
    window.setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, durationMs + 180);
  }

  function unitFxPoint(uid) {
    const card = findUnitEl(uid);
    const layer = $('#battle-fx-layer');
    if (!card || !layer) return null;
    const cr = card.getBoundingClientRect();
    const lr = layer.getBoundingClientRect();
    return { x: cr.left + cr.width / 2 - lr.left, y: cr.top + cr.height * 0.38 - lr.top };
  }

  function fxProjectile(fromUid, toUid, color, type, big, durationBase, style) {
    const from = unitFxPoint(fromUid);
    const to = unitFxPoint(toUid);
    if (!from || !to) return;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const el = document.createElement('div');
    el.className = 'fx-projectile fx-proj-' + (type || 'orb') + (big ? ' is-big' : '') + (style && style !== 'orb' ? ' is-' + style : '');
    el.style.left = from.x + 'px';
    el.style.top = from.y + 'px';
    el.style.setProperty('--fx-dx', dx + 'px');
    el.style.setProperty('--fx-dy', dy + 'px');
    el.style.setProperty('--fx-color', color);
    let inner = '<i class="fx-proj-tail"></i><i class="fx-proj-core"></i>';
    if (style === 'volley') inner += '<i class="fx-proj-core fx-proj-core-alt1"></i><i class="fx-proj-core fx-proj-core-alt2"></i>';
    el.innerHTML = inner;
    if (style === 'arc') {
      const lift = Math.min(120, Math.max(45, Math.abs(dx) * 0.25));
      el.style.setProperty('--fx-mx', (dx * 0.5) + 'px');
      el.style.setProperty('--fx-my', (dy * 0.5 - lift) + 'px');
    } else if (style === 'zigzag') {
      const len = Math.hypot(dx, dy) || 1;
      const px = -dy / len, py = dx / len;
      const amp = Math.min(30, Math.max(10, len * 0.07));
      el.style.setProperty('--fx-z1x', (dx * 0.25 + px * amp) + 'px');
      el.style.setProperty('--fx-z1y', (dy * 0.25 + py * amp) + 'px');
      el.style.setProperty('--fx-z2x', (dx * 0.50 - px * amp) + 'px');
      el.style.setProperty('--fx-z2y', (dy * 0.50 - py * amp) + 'px');
      el.style.setProperty('--fx-z3x', (dx * 0.75 + px * amp) + 'px');
      el.style.setProperty('--fx-z3y', (dy * 0.75 + py * amp) + 'px');
    }
    const dur = fxScaled(durationBase || 360);
    el.style.animationDuration = dur + 'ms';
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  function fxImpact(uid, color, big, crit) {
    const p = unitFxPoint(uid);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'fx-impact' + (big ? ' is-big' : '') + (crit ? ' is-crit' : '');
    el.style.left = p.x + 'px';
    el.style.top = p.y + 'px';
    el.style.setProperty('--fx-color', color);
    let sparks = '';
    const count = big ? 11 : 7;
    for (let i = 0; i < count; i++) {
      sparks += '<i style="--ang:' + Math.round(i * 360 / count + Math.random() * 22) + 'deg;--dist:' + Math.round((big ? 50 : 30) + Math.random() * 15) + 'px"></i>';
    }
    el.innerHTML = '<b class="fx-impact-ring"></b>' + sparks;
    const dur = fxScaled(big ? 560 : 380);
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  function fxSlash(uid, color, big, variant) {
    const p = unitFxPoint(uid);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'fx-slash' + (big ? ' is-big' : '') + (variant ? ' is-' + variant : '');
    el.style.left = p.x + 'px';
    el.style.top = p.y + 'px';
    el.style.setProperty('--fx-color', color);
    el.innerHTML = (variant === 'spin' || variant === 'blink') ? '<i></i><i></i><i></i><i></i>' : '<i></i><i></i><i></i>';
    const dur = fxScaled(big ? 520 : 360);
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  function fxHealBurst(uid, color) {
    const p = unitFxPoint(uid);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'fx-heal-burst';
    el.style.left = p.x + 'px';
    el.style.top = p.y + 'px';
    el.style.setProperty('--fx-color', color || '#8ef0a8');
    el.innerHTML = '<i>＋</i><i>＋</i><i>＋</i><i>＋</i><b></b>';
    const dur = fxScaled(700);
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  function fxShieldBurst(uid, color) {
    const p = unitFxPoint(uid);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'fx-shield-burst';
    el.style.left = p.x + 'px';
    el.style.top = p.y + 'px';
    el.style.setProperty('--fx-color', color || '#8adfff');
    el.innerHTML = '<i></i><i></i>';
    const dur = fxScaled(640);
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  function fxCharge(uid, color, durationBase) {
    const p = unitFxPoint(uid);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'fx-charge';
    el.style.left = p.x + 'px';
    el.style.top = p.y + 'px';
    el.style.setProperty('--fx-color', color);
    el.innerHTML = '<i></i><i></i>';
    const dur = fxScaled(durationBase || 420);
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  // 增益：上升光带 + 扩散环；减益：下落暗带 + 收缩环。比纯文字箭头更明显。
  function fxAura(uid, color, down) {
    const p = unitFxPoint(uid);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'fx-buff-aura' + (down ? ' is-down' : '');
    el.style.left = p.x + 'px';
    el.style.top = p.y + 'px';
    el.style.setProperty('--fx-color', color || (down ? '#c4a2ff' : '#8ef0a8'));
    el.innerHTML = '<b></b><i></i><i></i><i></i><i></i>';
    const dur = fxScaled(down ? 600 : 680);
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  // 眩晕环：星点绕头旋转 + 虚线脉冲环。
  function fxStunOrbit(uid) {
    const p = unitFxPoint(uid);
    if (!p) return;
    const el = document.createElement('div');
    el.className = 'fx-stun-orbit';
    el.style.left = p.x + 'px';
    el.style.top = p.y + 'px';
    el.innerHTML = '<b></b><i>✦</i><i>✦</i><i>✦</i><i>✦</i>';
    const dur = fxScaled(820);
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  function fxScreenFlash(color, alpha, durationBase) {
    const el = document.createElement('div');
    el.className = 'fx-screen-flash';
    el.style.setProperty('--fx-color', color || '#ffffff');
    el.style.setProperty('--fx-alpha', alpha == null ? 0.25 : alpha);
    const dur = fxScaled(durationBase || 360);
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  function fxShake(durationBase) {
    const screen = $('#battle-root .battle-screen');
    if (!screen) return;
    const dur = fxScaled(durationBase || 340);
    screen.classList.remove('is-shaking');
    screen.style.setProperty('--shake-dur', dur + 'ms');
    void screen.offsetWidth;
    screen.classList.add('is-shaking');
    window.setTimeout(() => { if (screen.isConnected) screen.classList.remove('is-shaking'); }, dur + 30);
  }

  function fxAfterimage(actor, color) {
    const p = unitFxPoint(actor.id);
    if (!p) return;
    const cv = document.createElement('canvas');
    cv.width = 512; cv.height = 512;
    cv.className = 'pet-canvas fx-afterimage-canvas' + (actor.side === 'enemy' ? ' is-enemy' : '');
    cv.style.left = p.x + 'px';
    cv.style.top = p.y + 'px';
    cv.style.setProperty('--fx-color', color);
    drawPetSprite(cv, actor.petId, actor.evolved);
    const dur = fxScaled(380);
    cv.style.animationDuration = dur + 'ms';
    fxAppend(cv, dur);
  }

  function fxSkillCutin(actor, step) {
    const el = document.createElement('div');
    el.className = 'fx-skill-cutin cutin-' + actor.side;
    el.style.setProperty('--fx-color', (AQ.PETS[actor.petId] && AQ.VFX_COLOR[AQ.PETS[actor.petId].vfx]) || AQ.ELEMENT_COLOR[actor.element] || '#f4c964');
    el.innerHTML = '<div class="cutin-band"></div>' +
      '<div class="cutin-portrait"><span class="cutin-ring"></span>' + spriteMarkup(actor.petId, actor.evolved, 'cutin-canvas') + '</div>' +
      '<div class="cutin-text"><small>' + (step.kind === 'super' ? '超 杀' : '技 能') + '</small><b>' + esc(step.skillName) + '</b><span>' + esc(actor.name) + '</span></div>';
    const cutinCanvas = el.querySelector('canvas.pet-canvas');
    if (cutinCanvas) drawPetSprite(cutinCanvas, actor.petId, actor.evolved);
    const dur = fxScaled(1150);
    el.style.animationDuration = dur + 'ms';
    el.style.setProperty('--fx-dur', dur + 'ms');
    fxAppend(el, dur);
  }

  function meleeStyleFor(pet, isSuper) {
    const styles = ['lunge', 'spin', 'leap', 'blink'];
    const base = AQ.hashSeed((pet && pet.id) || '');
    return styles[(base + (isSuper ? 1 : 0)) % styles.length];
  }
  function rangedStyleFor(pet, isSuper) {
    const vfx = (pet && pet.vfx) || 'normal';
    const pool = {
      fire: ['arc'], earth: ['arc'], food: ['arc'], dragon: ['arc'],
      lightning: ['zigzag'], metal: ['zigzag'], martial: ['zigzag'],
      wind: ['volley'], ice: ['volley'], grass: ['volley'], water: ['volley'],
      light: ['beam'], psychic: ['beam'], dark: ['orb'], normal: ['orb']
    };
    const list = pool[vfx] || ['arc', 'zigzag', 'volley', 'beam'];
    return list[(AQ.hashSeed((pet && pet.id) || '') + (isSuper ? 1 : 0)) % list.length];
  }
  function startRangedPose(actorId, style, isSuper) {
    const card = findUnitEl(actorId);
    if (!card) return;
    const sprite = card.querySelector('.unit-sprite') || card;
    if (typeof sprite.animate !== 'function') {
      animateUnit(actorId, 'is-attacking', fxScaled(isSuper ? 560 : 320));
      return;
    }
    const dir = card.classList.contains('side-player') ? 1 : -1;
    const dur = fxScaled(isSuper ? 520 : 340);
    let frames;
    if (style === 'arc') {
      frames = [
        { transform: 'translate(0px, 0px) rotate(0deg)' },
        { transform: 'translate(' + (-dir * 8) + 'px, 4px) rotate(' + (-dir * 5) + 'deg)', offset: 0.35, easing: 'ease-out' },
        { transform: 'translate(' + (dir * 10) + 'px, -6px) rotate(' + (dir * 5) + 'deg)', offset: 0.68, easing: 'ease-in' },
        { transform: 'translate(0px, 0px) rotate(0deg)' }
      ];
    } else if (style === 'zigzag') {
      frames = [
        { transform: 'translate(0px, 0px)' },
        { transform: 'translate(-4px, 1px)', offset: 0.2 },
        { transform: 'translate(4px, -2px)', offset: 0.4 },
        { transform: 'translate(-3px, 1px)', offset: 0.6 },
        { transform: 'translate(2px, -1px)', offset: 0.8 },
        { transform: 'translate(0px, 0px)' }
      ];
    } else if (style === 'volley') {
      frames = [
        { transform: 'translate(0px, 0px)' },
        { transform: 'translateY(-8px) scale(1.04)', offset: 0.3 },
        { transform: 'translateY(0px)', offset: 0.55 },
        { transform: 'translateY(-5px)', offset: 0.75 },
        { transform: 'translateY(0px)' }
      ];
    } else if (style === 'beam') {
      frames = [
        { transform: 'translate(0px, 0px) scale(1)' },
        { transform: 'translate(' + (dir * 5) + 'px, 0px) scale(1.06)', offset: 0.28, easing: 'ease-out' },
        { transform: 'translate(' + (dir * 2) + 'px, 0px) scale(1)', offset: 0.57 },
        { transform: 'translate(0px, 0px) scale(1)' }
      ];
    } else {
      frames = [
        { transform: 'translate(0px, 0px) scale(1)' },
        { transform: 'translate(0px, -4px) scale(1.03)', offset: 0.35, easing: 'ease-out' },
        { transform: 'translate(0px, 0px) scale(1)' }
      ];
    }
    sprite.animate(frames, { duration: dur, easing: 'ease-in-out' });
  }

  // 近战：Web Animations 把单位卡移动到目标身边；四套动作由角色/回合轮换。
  function startMeleeDash(actorId, targetId, timing, style) {
    const card = findUnitEl(actorId);
    const targetCard = findUnitEl(targetId);
    if (!card || !targetCard) return false;
    style = style || 'lunge';
    const sprite = card.querySelector('.unit-sprite') || card;
    const targetSprite = targetCard.querySelector('.unit-sprite') || targetCard;
    const field = card.closest('.battle-field');
    if (field) field.classList.add('is-melee-top');
    if (typeof sprite.animate !== 'function') {
      const dur = fxScaled(timing.approach + timing.pause + timing.windup + timing.strike + timing.hold + timing.return);
      animateUnit(actorId, 'is-attacking', dur);
      window.setTimeout(() => { if (field) field.classList.remove('is-melee-top'); }, dur + 90);
      return false;
    }
    // 用未受 CSS 透视/缩放影响的布局坐标算位移：在 2.5D 舞台里
    // getBoundingClientRect 是屏幕透视后的盒子，直接拿来当本地 translate 会多走 1.1×。
    function layoutPoint(el) {
      let x = 0, y = 0, n = el;
      while (n) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
    }
    const ap = layoutPoint(sprite), tp = layoutPoint(targetSprite);
    const ax = ap.x, ay = ap.y;
    const tx = tp.x, ty = tp.y;
    const dir = tx >= ax ? 1 : -1;
    // 停在目标面前的距离跟随立绘本地宽度（透视之前）。
    const standoff = Math.max(36, sprite.offsetWidth * 0.82);
    const dx = tx - ax - dir * standoff;
    const dy = ty - ay;
    const a = fxScaled(timing.approach);
    const p = fxScaled(timing.pause);
    const w = fxScaled(timing.windup);
    const s = fxScaled(timing.strike);
    const h = fxScaled(timing.hold);
    const r = fxScaled(timing.return);
    const total = Math.max(260, a + p + w + s + h + r);
    const atReach = Math.max(0.04, a / total);
    const atPause = Math.max(atReach + 0.01, (a + p) / total);
    const atWindup = Math.max(atPause + 0.01, (a + p + w) / total);
    const atStrike = Math.max(atWindup + 0.01, (a + p + w + s) / total);
    const atHold = Math.max(atStrike + 0.01, (a + p + w + s + h) / total);
    card.classList.add('is-melee-moving');
    const move = (x, y, rot, sc) => ({ transform: 'translate(' + Math.round(x) + 'px, ' + Math.round(y) + 'px) rotate(' + rot + 'deg) scale(' + sc + ')' });
    let frames;
    if (style === 'spin') {
      frames = [
        move(0, 0, 0, 1),
        Object.assign(move(dx * 0.55, dy * 0.8, dir * 160, 1.03), { offset: Math.max(0.05, atReach * 0.7), easing: 'ease-out' }),
        Object.assign(move(dx, dy, dir * 360, 1.05), { offset: atReach, easing: 'ease-out' }),
        Object.assign(move(dx, dy, dir * 360, 1.05), { offset: atPause }),
        Object.assign(move(dx - dir * 12, dy - 6, dir * 430, 0.97), { offset: atWindup, easing: 'ease-in-out' }),
        Object.assign(move(dx + dir * 16, dy + 2, dir * 560, 1.08), { offset: atStrike, easing: 'cubic-bezier(0.1, 0.8, 0.25, 1)' }),
        Object.assign(move(dx + dir * 12, dy + 1, dir * 580, 1.04), { offset: atHold }),
        move(0, 0, dir * 720, 1)
      ];
    } else if (style === 'leap') {
      frames = [
        move(0, 0, 0, 1),
        Object.assign(move(dx * 0.35, dy * 0.55 - 86, -dir * 7, 1.05), { offset: Math.max(0.04, atReach * 0.55), easing: 'ease-out' }),
        Object.assign(move(dx, dy - 4, -dir * 4, 1.08), { offset: atReach, easing: 'ease-in' }),
        Object.assign(move(dx, dy - 4, -dir * 4, 1.08), { offset: atPause }),
        Object.assign(move(dx - dir * 8, dy - 30, -dir * 10, 1.02), { offset: atWindup, easing: 'ease-in-out' }),
        Object.assign(move(dx + dir * 12, dy + 10, dir * 4, 1.16), { offset: atStrike, easing: 'ease-in' }),
        Object.assign(move(dx + dir * 8, dy + 6, 0, 1.04), { offset: atHold }),
        move(0, 0, 0, 1)
      ];
    } else if (style === 'blink') {
      const fade = (x, y, rot, sc, op, offset, easing) => {
        const f = move(x, y, rot, sc);
        f.opacity = op;
        if (offset != null) f.offset = offset;
        if (easing) f.easing = easing;
        return f;
      };
      frames = [
        fade(0, 0, 0, 1, 1),
        fade(0, 0, dir * 20, 0.68, 0.35, Math.max(0.03, atReach * 0.5), 'ease-in'),
        fade(dx, dy, dir * 8, 1.04, 1, atReach, 'ease-out'),
        fade(dx, dy, dir * 8, 1.04, 1, atPause),
        fade(dx - dir * 18, dy - 6, -dir * 6, 0.95, 1, atWindup, 'ease-in-out'),
        fade(dx + dir * 22, dy + 1, dir * 9, 1.09, 1, atStrike, 'cubic-bezier(0.1, 0.8, 0.25, 1)'),
        fade(dx + dir * 16, dy, dir * 5, 1.03, 1, atHold),
        fade(0, 0, 0, 1, 1)
      ];
    } else {
      frames = [
        move(0, 0, 0, 1),
        Object.assign(move(dx, dy, dir * 5, 1.03), { offset: atReach, easing: 'ease-out' }),
        Object.assign(move(dx, dy, dir * 5, 1.03), { offset: atPause }),
        Object.assign(move(dx - dir * 14, dy - 8, -dir * 7, 0.97), { offset: atWindup, easing: 'ease-in-out' }),
        Object.assign(move(dx + dir * 18, dy + 2, dir * 8, 1.08), { offset: atStrike, easing: 'cubic-bezier(0.1, 0.8, 0.25, 1)' }),
        Object.assign(move(dx + dir * 14, dy + 1, dir * 5, 1.04), { offset: atHold }),
        move(0, 0, 0, 1)
      ];
    }
    const anim = sprite.animate(frames, { duration: total, easing: 'linear', fill: 'none' });
    const clean = () => {
      card.classList.remove('is-melee-moving');
      if (field) field.classList.remove('is-melee-top');
    };
    if (anim && anim.finished && anim.finished.then) anim.finished.then(clean).catch(() => clean());
    window.setTimeout(clean, total + 80);
    return true;
  }

  function effectTargetName(id) {
    const t = battle && battle.units ? battle.units[id] : null;
    return t ? t.name : '目标';
  }
  function statShort(stat) {
    return ({ patk: '物攻', matk: '魔攻', pdef: '物防', mdef: '魔防', satk: '超攻', sdef: '超防', spd: '速度', critChance: '暴击率', dodgeChance: '闪避率', blockChance: '格挡率', hitChance: '命中率', damage: '伤害', damageReduce: '减伤', lifesteal: '吸血', thorns: '反伤', healTaken: '受治疗', all: '全属性' })[stat] || stat;
  }
  const BUFF_RATE_STATS = { critChance: 1, dodgeChance: 1, blockChance: 1, hitChance: 1, critResist: 1, breakChance: 1 };
  const BATTLE_STATE_LABEL = { undefeated: '不败战神', warBlood: '战神·血脉', steelWill: '钢铁战甲', qilinAbsorb: '麒麟之护', foodie: '吃货', longxiao: '龙啸九天' };
  const BATTLE_COUNTER_LABEL = { pills: '大力丸', qinglongWrath: '青龙之怒', zhenyan: '真炎' };
  function buffValueText(ef) {
    const bits = [];
    if (ef.pct) bits.push((ef.pct > 0 ? '+' : '') + Math.round(ef.pct * 100) + '%');
    if (ef.flat) bits.push(BUFF_RATE_STATS[ef.stat] ? Math.round(ef.flat * 100) + '%' : (ef.flat > 0 ? '+' : '') + ef.flat);
    return bits.join(' ') || '+0%';
  }
  function describeStep(step) {
    if (!battle) return '';
    const actor = battle.units[step.actorId];
    const actorName = actor ? actor.name : '？';
    if (step.kind === 'stunned') return '<b>' + esc(actorName) + '</b> 正在眩晕，跳过本次行动。';
    if (step.kind === 'tick') {
      const parts = [];
      step.effects.forEach(ef => {
        if (ef.t === 'damage') {
          parts.push(esc(effectTargetName(ef.targetId)) + ' 受到 ' + ef.amount + ' 点持续伤害');
        } else if (ef.t === 'buff' || ef.t === 'debuff') {
          parts.push(esc(effectTargetName(ef.targetId)) + ' ' + statShort(ef.stat) + ' ' + buffValueText(ef));
        } else if (ef.t === 'heal') {
          parts.push(esc(effectTargetName(ef.targetId)) + ' 回复 ' + ef.amount + ' 点生命');
        } else if (ef.t === 'rage' || ef.t === 'rageDown') {
          parts.push(esc(effectTargetName(ef.targetId)) + ' 气势 ' + (ef.t === 'rage' ? '+' : '−') + ef.amount);
        } else if (ef.t === 'state') {
          parts.push(esc(effectTargetName(ef.targetId)) + ' 进入' + (ef.label || BATTLE_STATE_LABEL[ef.state] || ef.state) + '状态');
        } else if (ef.t === 'counter') {
          parts.push(esc(effectTargetName(ef.targetId)) + ' ' + (ef.label || BATTLE_COUNTER_LABEL[ef.name] || ef.name) + ' +' + ef.amount);
        }
      });
      if (!parts.length) parts.push('持续效果生效');
      return '<b>' + esc(actorName) + '</b> 的持续效果：' + parts.join('；') + '。';
    }
    const parts = [];
    step.effects.forEach(ef => {
      if (ef.t === 'damage') {
        const targetName = effectTargetName(ef.targetId);
        if (ef.dodged) {
          parts.push(esc(targetName) + (ef.immune ? ' 免疫了物理攻击' : ' 闪避了攻击'));
        } else {
          let s = esc(targetName) + ' 受到 ' + ef.amount + ' 点伤害';
          if (ef.element === 'advantage') s += '（克制 ×1.5）';
          else if (ef.element === 'resist') s += '（抵抗 ×0.75）';
          if (ef.crit) s += '（暴击）';
          if (ef.blocked) s += '（格挡 · 伤害减半）';
          if (ef.shieldLoss > 0) s += '（护盾吸收 ' + ef.shieldLoss + '）';
          if (ef.lethalSaved) s += '（免死保命）';
          if (ef.revived) s += '（复活）';
          if (ef.kind === 'reflect') s += '（反伤）';
          if (ef.kind === 'dot') s += '（持续伤害）';
          parts.push(s);
        }
      } else if (ef.t === 'heal') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 回复 ' + ef.amount + ' 点生命');
      } else if (ef.t === 'shield') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 获得 ' + ef.amount + ' 点护盾');
      } else if (ef.t === 'stun') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 眩晕');
      } else if (ef.t === 'seal') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 超杀被封印');
      } else if (ef.t === 'confuse') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 陷入迷惑');
      } else if (ef.t === 'rageDown') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 气势 −' + ef.amount);
      } else if (ef.t === 'rage') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 气势 +' + ef.amount);
      } else if (ef.t === 'buff' || ef.t === 'debuff') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' ' + statShort(ef.stat) + ' ' + buffValueText(ef));
      } else if (ef.t === 'dot') {
        const label = ({ poison: '中毒', burn: '烧伤', frost: '冻伤', pain: '痛苦', dark: '暗蚀' })[ef.kind] || '持续伤害';
        parts.push(esc(effectTargetName(ef.targetId)) + ' ' + label + '（每回合 ' + ef.amount + '，' + ef.turns + ' 回合）');
      } else if (ef.t === 'revive') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 复活并回复 ' + ef.hpAfter + ' 点生命');
      } else if (ef.t === 'cleanse') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 被净化');
      } else if (ef.t === 'instakill') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 被一击必杀');
      } else if (ef.t === 'passive') {
        parts.push(esc(ef.text || '被动触发'));
      } else if (ef.t === 'state') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 进入' + (ef.label || BATTLE_STATE_LABEL[ef.state] || ef.state) + '状态');
      } else if (ef.t === 'counter') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' ' + (ef.label || BATTLE_COUNTER_LABEL[ef.name] || ef.name) + ' +' + ef.amount);
      } else if (ef.t === 'maxHp') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 生命上限 +' + ef.amount);
      } else if (ef.t === 'absorbPool') {
        parts.push(esc(effectTargetName(ef.targetId)) + ' 获得 ' + ef.amount + ' 点伤害吸收');
      }
    });
    if (!parts.length) parts.push('没有命中任何目标');
    return '<b>' + esc(actorName) + '</b> 使用「' + esc(step.skillName) + '」：' + parts.join('；') + '。';
  }

  function logStep(step, index) {
    if (!battle || battle.logged.has(index)) return;
    battle.logged.add(index);
    const list = $('#battle-log-list');
    if (!list) return;
    const entry = document.createElement('div');
    entry.className = 'battle-log-entry side-' + step.side;
    entry.innerHTML = '<span class="log-index">' + (index + 1) + '</span><div>' + describeStep(step) + '</div>';
    list.appendChild(entry);
    list.scrollTop = list.scrollHeight;
  }

  function vfxColorFor(pet, actor) {
    return (pet && AQ.VFX_COLOR[pet.vfx]) || (actor && AQ.ELEMENT_COLOR[actor.element]) || '#f4c964';
  }
  function projectileFor(pet, isSuper, hitFx) {
    const effects = hitFx.map(h => h.kind);
    const hasStun = false;
    if (pet.vfx === 'lightning') return 'bolt';
    if (pet.vfx === 'wind') return isSuper ? 'slashwave' : 'wave';
    if (pet.vfx === 'ice') return isSuper ? 'shard' : 'orb';
    if (pet.vfx === 'earth') return 'rock';
    if (pet.vfx === 'metal') return 'bolt';
    if (pet.vfx === 'water') return isSuper ? 'wave' : 'orb';
    if (pet.vfx === 'grass') return isSuper ? 'slashwave' : 'bolt';
    if (pet.vfx === 'fire') return isSuper ? 'comet' : 'orb';
    if (pet.vfx === 'psychic') return isSuper ? 'ring' : 'orb';
    if (pet.vfx === 'dragon') return isSuper ? 'comet' : 'orb';
    if (pet.vfx === 'martial') return isSuper ? 'comet' : 'bolt';
    if (pet.vfx === 'food') return 'orb';
    return isSuper ? 'comet' : 'orb';
  }
  function petSkillAction(pet, isSuper) {
    const form = pet.forms ? pet.forms[pet.forms.length - 1] : null;
    const op = isSuper ? pet.superOp : pet.normalOp;
    const actions = op && op.actions ? op.actions : [];
    return actions;
  }

  async function playStep(step, index) {
    const b = battle;
    if (!b) return;
    logStep(step, index);
    updateStepCounter(index + 1);
    const actor = b.units[step.actorId];
    if (!actor) return;

    if (step.kind === 'stunned') {
      setBattleCast(actor.name, '眩晕中，跳过行动');
      animateUnit(actor.id, 'is-stunned', fxScaled(420));
      fxCharge(actor.id, '#b6a0ff', 360);
      fxStunOrbit(actor.id);
      spawnFloat(actor.id, '眩晕', 'status');
      await battleWait(300);
      applyStepUpdates(step.updates);
      refreshAllUnits();
      await battleWait(260);
      return;
    }
    if (step.kind === 'tick') {
      setBattleCast(actor.name, '持续效果');
      await battleWait(160);
      applyStepUpdates(step.updates);
      refreshAllUnits();
      step.effects.forEach(ef => {
        if (ef.t === 'damage') {
          spawnFloat(ef.targetId, String(ef.amount), 'dmg dot', '持续伤害');
          animateUnit(ef.targetId, 'is-hit', fxScaled(280));
          fxImpact(ef.targetId, '#c58bff', false, false);
        } else if (ef.t === 'heal') {
          spawnFloat(ef.targetId, '+' + ef.amount, 'heal');
          fxHealBurst(ef.targetId, '#8ef0a8');
        } else if (ef.t === 'buff' || ef.t === 'debuff') {
          spawnFloat(ef.targetId, statShort(ef.stat) + (ef.pct >= 0 ? '↑' : '↓'), 'status');
        } else if (ef.t === 'rage') {
          spawnFloat(ef.targetId, '气势 +' + ef.amount, 'status');
        } else if (ef.t === 'rageDown') {
          spawnFloat(ef.targetId, '气势 −' + ef.amount, 'status');
        }
      });
      await battleWait(260);
      return;
    }

    const isSuper = step.kind === 'super';
    const pet = AQ.PETS[actor.petId] || {};
    const color = vfxColorFor(pet, actor);
    const hitFx = step.effects.filter(ef => ef.t === 'damage' && ef.kind !== 'reflect');
    const healFx = step.effects.filter(ef => ef.t === 'heal');
    const shieldFx = step.effects.filter(ef => ef.t === 'shield');
    setBattleCast(actor.name, isSuper ? '超杀 · ' + step.skillName : step.skillName);

    if (isSuper) {
      animateUnit(actor.id, 'is-super-cast', fxScaled(1020));
      fxSkillCutin(actor, step);
      fxCharge(actor.id, color, 460);
      sfx('super');
      await battleWait(820);
    } else {
      sfx('hit');
      fxCharge(actor.id, color, 260);
      await battleWait(80);
    }

    const primaryHit = hitFx[0] || null;
    const motion = pet.motion || 'melee';
    const melee = !!primaryHit && motion === 'melee';
    const meleeStyle = melee ? meleeStyleFor(pet, isSuper) : '';
    const rangedStyle = melee ? '' : rangedStyleFor(pet, isSuper);

    let meleeTiming = null;
    if (melee) {
      fxAfterimage(actor, color);
      meleeTiming = isSuper
        ? { approach: 380, pause: 90, windup: 200, strike: 140, hold: 110, return: 340 }
        : { approach: 260, pause: 70, windup: 180, strike: 110, hold: 100, return: 260 };
      startMeleeDash(actor.id, primaryHit.targetId, meleeTiming, meleeStyle);
      // 先到目标面前停住、再后拉蓄力，蓄力完成才真正结算伤害。
      await battleWait(meleeTiming.approach + meleeTiming.pause + meleeTiming.windup);
    } else if (!isSuper) {
      startRangedPose(actor.id, rangedStyle, false);
      hitFx.forEach(h => fxProjectile(actor.id, h.targetId, color, projectileFor(pet, false, [h]), false, 250, rangedStyle));
      await battleWait(220);
    } else {
      startRangedPose(actor.id, rangedStyle, true);
      if (hitFx.length) {
        const hasStun = step.effects.some(ef => ef.t === 'stun');
        const hasDot = step.effects.some(ef => ef.t === 'dot');
        fxScreenFlash(color, 0.24, 420);
        fxShake(360);
        hitFx.forEach((h, hi) => {
          const projType = hasStun ? 'stun' : (pet.vfx === 'ice' ? 'shard' : (pet.vfx === 'earth' ? 'rock' : (pet.vfx === 'psychic' ? 'ring' : projectileFor(pet, true, [h]))));
          fxProjectile(actor.id, h.targetId, color, projType, true, 380 + hi * 40, rangedStyle);
        });
      } else if (healFx.length) {
        fxScreenFlash('#8ef0a8', 0.15, 420);
      } else if (shieldFx.length) {
        fxScreenFlash('#8adfff', 0.15, 420);
      }
      await battleWait(410);
    }

    applyStepUpdates(step.updates);
    refreshAllUnits();

    let healSound = false;
    let critFlash = false;
    step.effects.forEach(ef => {
      if (ef.t === 'damage') {
        if (ef.dodged) {
          spawnFloat(ef.targetId, '闪避', 'dodge');
          animateUnit(ef.targetId, 'is-dodging', fxScaled(300));
          const target = b.units[ef.targetId];
          if (target) fxAfterimage(target, '#dbe9f3');
        } else {
          let tone = 'dmg';
          let tag = '';
          if (ef.kind === 'reflect') {
            tone = 'dmg reflect';
            tag = '真实伤害';
          } else {
            if (ef.kind === 'super') { tone += ' super'; tag = '超杀'; }
            if (ef.element === 'advantage') { tone += ' advantage'; tag = (tag ? tag + ' · ' : '') + '克制 ×1.5'; }
            else if (ef.element === 'resist') { tone += ' resist'; tag = (tag ? tag + ' · ' : '') + '抵抗 ×0.75'; }
            if (ef.blocked) { tone += ' blocked'; tag = (tag ? tag + ' · ' : '') + '格挡 伤害减半'; }
            if (ef.crit) { tone += ' crit'; tag = (tag ? tag + ' · ' : '') + '暴击 ×1.5'; }
          }
          spawnFloat(ef.targetId, ef.kind === 'reflect' ? '反伤 ' + ef.amount : String(ef.amount), tone, tag);
          if (ef.shieldLoss > 0) spawnFloat(ef.targetId, '盾 −' + ef.shieldLoss, 'shieldbreak');
          if (ef.lethalSaved) spawnFloat(ef.targetId, '免死保命', 'status');
          if (ef.revived) spawnFloat(ef.targetId, '复活', 'heal');
          if (ef.dodged && ef.immune) spawnFloat(ef.targetId, '免疫', 'dodge');
          animateUnit(ef.targetId, 'is-hit', fxScaled(330));
          fxImpact(ef.targetId, color, isSuper || !!ef.crit, !!ef.crit);
          if (isSuper || actor.atkType === 'patk' || ef.kind === 'reflect') fxSlash(ef.targetId, color, isSuper || !!ef.crit, meleeStyle || '');
          if (ef.crit) critFlash = true;
        }
      } else if (ef.t === 'heal') {
        healSound = true;
        spawnFloat(ef.targetId, '+' + ef.amount, 'heal');
        animateUnit(ef.targetId, 'is-healing', fxScaled(380));
        fxHealBurst(ef.targetId, '#8ef0a8');
      } else if (ef.t === 'shield') {
        spawnFloat(ef.targetId, '盾 +' + ef.amount, 'shield');
        animateUnit(ef.targetId, 'is-shielded', fxScaled(360));
        fxShieldBurst(ef.targetId, '#8adfff');
      } else if (ef.t === 'stun') {
        spawnFloat(ef.targetId, '眩晕', 'status');
        animateUnit(ef.targetId, 'is-stunned', fxScaled(520));
        fxStunOrbit(ef.targetId);
        fxShieldBurst(ef.targetId, '#b6a0ff');
      } else if (ef.t === 'rageDown') {
        fxCharge(ef.targetId, '#b6a0ff', 320);
        spawnFloat(ef.targetId, '气势 −' + ef.amount, 'status');
      } else if (ef.t === 'rage') {
        spawnFloat(ef.targetId, '气势 +' + ef.amount, 'status');
      } else if (ef.t === 'buff') {
        spawnFloat(ef.targetId, statShort(ef.stat) + '↑', 'status');
        fxAura(ef.targetId, '#8ef0a8', false);
      } else if (ef.t === 'debuff') {
        spawnFloat(ef.targetId, statShort(ef.stat) + '↓', 'status');
        fxAura(ef.targetId, '#c4a2ff', true);
      } else if (ef.t === 'dot') {
        const label = ({ poison: '中毒', burn: '烧伤', frost: '冻伤', pain: '痛苦', dark: '暗蚀' })[ef.kind] || '持续伤害';
        spawnFloat(ef.targetId, label, 'status');
        fxImpact(ef.targetId, ef.kind === 'burn' ? '#ff8a4a' : (ef.kind === 'poison' ? '#9be36a' : (ef.kind === 'frost' ? '#9fe8ff' : '#c58bff')), false, false);
      } else if (ef.t === 'seal') {
        spawnFloat(ef.targetId, '超杀封印', 'status');
        fxShieldBurst(ef.targetId, '#ffd76a');
      } else if (ef.t === 'confuse') {
        spawnFloat(ef.targetId, '迷惑', 'status');
        fxShieldBurst(ef.targetId, '#d18cff');
      } else if (ef.t === 'revive') {
        spawnFloat(ef.targetId, '复活', 'heal');
        fxHealBurst(ef.targetId, '#ffe6a3');
      } else if (ef.t === 'cleanse') {
        spawnFloat(ef.targetId, '净化', 'status');
        fxShieldBurst(ef.targetId, '#b8f3ff');
      } else if (ef.t === 'instakill') {
        spawnFloat(ef.targetId, '一击必杀', 'status');
      } else if (ef.t === 'state') {
        spawnFloat(ef.targetId, BATTLE_STATE_LABEL[ef.state] || ef.label || '状态', 'status');
        fxAura(ef.targetId, '#c9b3ff', false);
      } else if (ef.t === 'counter') {
        spawnFloat(ef.targetId, (BATTLE_COUNTER_LABEL[ef.name] || ef.label || ef.name) + ' +' + ef.amount, 'status');
        fxAura(ef.targetId, '#ffe08a', false);
      } else if (ef.t === 'maxHp') {
        spawnFloat(ef.targetId, '上限 +' + ef.amount, 'heal');
        fxHealBurst(ef.targetId, '#b7f38a');
      } else if (ef.t === 'absorbPool') {
        spawnFloat(ef.targetId, '吸收 ' + ef.amount, 'shield');
        fxShieldBurst(ef.targetId, '#8adfff');
      } else if (ef.t === 'buffCopy') {
        spawnFloat(ef.sourceId || actor.id, '领悟增益', 'status');
        fxAura(ef.sourceId || actor.id, '#9fe6b0', false);
      } else if (ef.t === 'passive') {
        spawnFloat(ef.unitId || ef.targetId || actor.id, ef.text || '被动', 'status');
      }
    });
    if (critFlash) { fxScreenFlash('#ffe2a0', 0.16, 260); fxShake(240); }
    if (healSound) sfx('heal');
    const meleeTail = melee && meleeTiming
      ? meleeTiming.strike + meleeTiming.hold + meleeTiming.return
      : 0;
    await battleWait(melee ? meleeTail : (isSuper ? 620 : 400));
  }

  function runBattleIntro() {
    const b = battle;
    if (!b) return;
    const root = $('#battle-root');
    if (!root) { playBattle(); return; }
    const stage = b.stage;
    const bossUnit = b.sim.initialUnits.find(u => u.isBoss);
    const firstText = b.sim.firstSide === 'player' ? '我方先手' : '敌方先手';
    const total = fxScaled(1480);
    const el = document.createElement('div');
    el.id = 'battle-intro';
    el.className = 'battle-intro';
    el.style.setProperty('--intro-dur', total + 'ms');
    el.innerHTML =
      '<div class="intro-backdrop"></div><div class="intro-scan"></div>' +
      '<div class="intro-kicker">CHAPTER ' + String(stage.chapter).padStart(2, '0') + ' · ' + esc(stage.chapterName) + '</div>' +
      '<div class="intro-name">' + esc(stage.name) + '</div>' +
      '<div class="intro-vs-row"><span class="intro-side player"><small>我方战力</small><b>' + fmt(b.sim.powerTotals.player) + '</b></span>' +
        '<span class="intro-vs-mark">VS</span>' +
        '<span class="intro-side enemy"><small>敌方战力</small><b>' + fmt(b.sim.powerTotals.enemy) + '</b></span></div>' +
      '<div class="intro-hint">' + (bossUnit ? '首领战 · ' + esc(bossUnit.name) + ' · ' : '') + '全员速度 ' + fmt(b.sim.speedTotals.player) + ' : ' + fmt(b.sim.speedTotals.enemy) + ' · ' + firstText + '</div>' +
      '<div class="intro-slash s1"></div><div class="intro-slash s2"></div>';
    root.appendChild(el);
    window.setTimeout(() => { el.classList.add('is-out'); }, Math.max(0, total - 180));
    void (async () => {
      await battleWait(1300);
      if (battle !== b || b.aborted) return;
      await battleWait(170);
      if (el.parentNode) el.remove();
      if (battle !== b || b.aborted) return;
      playBattle();
    })();
  }

  async function runBattleOutro() {
    const b = battle;
    if (!b) return;
    if (!b.skipRequested) {
      const root = $('#battle-root');
      const winner = b.sim.winner;
      const title = winner === 'player' ? 'VICTORY' : (winner === 'enemy' ? 'DEFEAT' : 'DRAW');
      const sub = winner === 'player' ? '挑战成功' : (winner === 'enemy' ? '这次没有打过' : '势均力敌');
      const total = fxScaled(1200);
      const el = document.createElement('div');
      el.id = 'battle-outro';
      el.className = 'battle-outro ' + winner;
      el.style.setProperty('--outro-dur', total + 'ms');
      el.innerHTML = '<div class="outro-rays"></div><div class="outro-kicker">STAGE ' + String(b.stage.id).padStart(2, '0') + ' · ' + esc(b.stage.name) + '</div>' +
        '<div class="outro-title">' + title + '</div><div class="outro-sub">' + sub + '</div><div class="outro-line"></div>';
      if (root) root.appendChild(el);
      await battleWait(980);
      if (battle !== b || b.aborted) return;
      if (el.parentNode) el.remove();
      await battleWait(120);
      if (battle !== b || b.aborted) return;
    }
    if (battle === b) finishBattle();
  }

  async function playBattle() {
    const b = battle;
    if (!b) return;
    for (let i = 0; i < b.sim.steps.length; i++) {
      if (battle !== b || b.aborted) return;
      if (b.skipRequested) {
        for (let k = i; k < b.sim.steps.length; k++) {
          logStep(b.sim.steps[k], k);
          applyStepUpdates(b.sim.steps[k].updates);
        }
        updateStepCounter(b.sim.steps.length);
        refreshAllUnits();
        break;
      }
      await playStep(b.sim.steps[i], i);
    }
    if (battle !== b || b.aborted) return;
    await battleWait(300);
    if (battle !== b || b.aborted) return;
    await runBattleOutro();
  }

  function skipBattle() {
    if (!battle || !battle.playing) return;
    battle.skipRequested = true;
    sfx('click');
  }

  function setBattleSpeed(speed) {
    if (!battle || !battle.playing) return;
    if (![0.5, 1, 2, 4].includes(speed)) return;
    battle.speed = speed;
    $$('#battle-root [data-action="battle-speed"]').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.speed) === speed);
    });
    sfx('click');
  }

  function toggleBattleLog() {
    if (!battle) return;
    battle.logOpen = !battle.logOpen;
    const panel = $('#battle-log-panel');
    if (panel) panel.classList.toggle('hidden', !battle.logOpen);
    $$('#battle-root [data-action="battle-log-toggle"]').forEach(btn => btn.classList.toggle('is-active', battle.logOpen));
    const list = $('#battle-log-list');
    if (list && battle.logOpen) list.scrollTop = list.scrollHeight;
  }

  function resultMvpHtml(mvp) {
    if (!mvp) return '';
    const def = AQ.PETS[mvp.petId] || {};
    const rarity = (AQ.RARITY_INFO[def.rarity] || {}).label || '';
    const elementLabel = (AQ.ELEMENT_LABEL[mvp.element] || mvp.element || '') + '系';
    const st = mvp.stats || {};
    return '<section class="result-mvp" data-mvp-pet="' + esc(mvp.petId) + '" aria-label="MVP 战果">' +
      '<div class="result-mvp-stage">' +
        '<span class="result-mvp-halo" aria-hidden="true"></span>' +
        '<span class="result-mvp-spark s1" aria-hidden="true"></span>' +
        '<span class="result-mvp-spark s2" aria-hidden="true"></span>' +
        '<span class="result-mvp-spark s3" aria-hidden="true"></span>' +
        '<span class="result-mvp-badge"><b aria-hidden="true">★</b> MVP</span>' +
        spriteMarkup(mvp.petId, !!mvp.evolved, 'result-mvp-canvas') +
      '</div>' +
      '<div class="result-mvp-id">' +
        '<div class="result-mvp-eyebrow">全场最佳</div>' +
        '<div class="result-mvp-name">' + esc(mvp.name) + '</div>' +
        '<div class="result-mvp-meta"><span>Lv.' + esc(mvp.level) + '</span><i></i><span>' + esc(elementLabel) + '</span>' +
          (rarity ? '<i></i><span>' + esc(rarity) + '</span>' : '') + '</div>' +
        '<div class="result-mvp-note">综合贡献全队第一</div>' +
      '</div>' +
      '<div class="result-mvp-stats">' +
        '<div class="result-mvp-stat is-main"><div class="result-mvp-stat-label"><span>输出伤害</span><em>全队 ' + Math.round(Number(mvp.damageShare) || 0) + '%</em></div><div class="result-mvp-stat-value">' + fmt(st.damageDealt || 0) + '</div></div>' +
        '<div class="result-mvp-stat"><div class="result-mvp-stat-label"><span>击败</span></div><div class="result-mvp-stat-value">' + fmt(st.kills || 0) + '</div></div>' +
        '<div class="result-mvp-stat"><div class="result-mvp-stat-label"><span>承受伤害</span></div><div class="result-mvp-stat-value">' + fmt(st.damageTaken || 0) + '</div></div>' +
        '<div class="result-mvp-stat"><div class="result-mvp-stat-label"><span>最高单次伤害</span></div><div class="result-mvp-stat-value">' + fmt(st.maxHit || 0) + '</div></div>' +
      '</div>' +
    '</section>';
  }

  function finishBattle() {
    const b = battle;
    if (!b || b.finished) return;
    b.finished = true;
    b.playing = false;
    b.skipRequested = true;
    const winner = b.sim.winner;
    let summary = null;
    if (winner === 'player') {
      summary = AQ.grantVictory(state, b.stageId);
      saveState();
    }
    sfx(winner === 'player' ? 'win' : 'lose');
    clearBattleResult();
    const panel = document.createElement('div');
    panel.id = 'battle-result';
    panel.className = 'battle-result';
    let inner = '';
    if (winner === 'player') {
      const finalClear = state.cleared.length >= TOTAL_STAGES;
      const mvp = AQ.battleMvp(b.sim);
      const hasLevelUps = summary.levelUps.length > 0;
      const hasDrops = !!(summary.randomDrops && summary.randomDrops.length);
      const hasSide = hasLevelUps || hasDrops;
      inner += '<header class="result-head">' +
        '<div class="result-kicker">VICTORY</div>' +
        '<h2>' + (finalClear ? '星陨王座已攻克' : '挑战成功') + '</h2>' +
        '<p class="result-sub">' + (summary.first ? '首通奖励已经入账。' : '重复挑战奖励已经入账。') + '</p>' +
      '</header>';
      if (mvp) inner += resultMvpHtml(mvp);
      inner += '<div class="result-detail-grid' + (hasSide ? '' : ' is-solo') + '">';
      inner += '<div class="result-detail-main">';
      inner += '<div class="result-reward-box"><div class="result-section-title">本次奖励</div><div class="reward-row result-reward-grid">' + rewardBits(summary.reward, true) + '</div></div>';
      if (summary.unlockedPet) {
        const np = summary.unlockedPet;
        inner += '<div class="result-newpet">' + spriteMarkup(np.petId, !!np.evolved, 'result-pet-canvas') +
          '<div><span class="result-section-title">新伙伴加入</span><b>' + np.name + '</b><small>Lv.' + np.level + (np.evolved ? ' · 已进化' : '') + ' · 可到编队页调整站位</small></div></div>';
      }
      if (finalClear) inner += '<div class="result-final">全部 ' + TOTAL_STAGES + ' 关已经通过，七章旅程到这里完整落幕。可以继续刷材料、收集全部 ' + TOTAL_PETS + ' 只精灵，或者回到冒险页反复挑战。</div>';
      inner += '</div>';
      if (hasSide) {
        inner += '<div class="result-detail-side">';
        if (hasLevelUps) {
          inner += '<div class="result-levelups"><span class="result-section-title">等级提升</span><div class="result-levelup-list">' +
            summary.levelUps.map(x => '<span class="levelup-chip">' + x.name + ' +' + x.ups + ' 级 → Lv.' + x.level + (x.evolvedNow ? ' · 已自动进化' : '') + '</span>').join('') + '</div></div>';
        }
        if (hasDrops) {
          const dropChips = summary.randomDrops.map(d => {
            if (d.type === 'starGod') return '<span class="boss-drop-chip is-god">星神 · ' + esc(d.name) + '</span>';
            if (d.type === 'kingPotion') return '<span class="boss-drop-chip is-king">' + esc(d.name) + ' ×' + d.count + '</span>';
            if (d.type === 'pet') return '<span class="boss-drop-chip is-pet">稀有伙伴 · ' + esc(d.name) + ' Lv.' + d.level + '</span>';
            return '<span class="boss-drop-chip">' + esc(d.name) + ' ×' + d.count + '</span>';
          }).join('');
          inner += '<div class="result-random-drops"><span class="result-section-title">稀有掉落</span><div class="boss-drop-row">' + dropChips + '</div></div>';
        }
        inner += '</div>';
      }
      inner += '</div>';
    } else if (winner === 'enemy') {
      inner += '<div class="result-kicker">DEFEAT</div><h2>这次没打过</h2>' +
        '<p class="result-sub">本次不扣任何资源。回精灵页升级、进化、改造天赋、装备星神或调整站位，再回来试试。</p>' +
        '<div class="result-tip">提示：同路输出不足时，可以换阵型、换属性克制，或者把肉盾放到更靠前的位置。</div>';
    } else {
      inner += '<div class="result-kicker">DRAW</div><h2>势均力敌</h2><p class="result-sub">双方同时倒下了。本次不扣资源，可以再战一次。</p>';
    }
    inner += '<div class="result-actions"><button type="button" class="btn btn-ghost" data-action="battle-continue">返回冒险</button>' +
      '<button type="button" class="btn btn-primary" data-action="battle-retry">' + (winner === 'player' ? '再战一次' : '再试一次') + '</button></div>';
    panel.innerHTML = '<div class="result-card ' + winner + '">' + inner + '</div>';
    $('#battle-root').appendChild(panel);
    paintSprites(panel);
    if (summary) openGrowthPopupQueue(makePostBattlePopups(summary));
  }

  function leaveBattle() {
    if (battle && battle.playing) return;
    battle = null;
    growthPopup = null;
    growthQueue = [];
    renderGrowthPopup();
    const root = $('#battle-root');
    root.innerHTML = '';
    root.classList.add('hidden');
    document.body.classList.remove('in-battle');
    ui.tab = 'adventure';
    const back = adventureReturn;
    adventureReturn = null;
    if (back && CHAPTER_META.some(ch => ch.id === back.chapter)) ui.chapter = back.chapter;
    else ui.chapter = defaultChapterId();
    renderGame();
    window.scrollTo(0, back ? back.scrollY : 0);
  }

  function retryBattle() {
    if (!battle || battle.playing) return;
    const id = battle.stageId;
    clearBattleResult();
    battle = null;
    growthPopup = null;
    growthQueue = [];
    renderGrowthPopup();
    startBattle(id);
  }

  // ---------------------------------------------------------------------------
  // 交互动作
  // ---------------------------------------------------------------------------

  function afterGameChange() {
    saveState();
    renderGame();
    if (ui.modal) rerenderModalKeepScroll();
  }

  function beginGame(starterId) {
    if (!AQ.STARTERS.includes(starterId)) return;
    state = AQ.createGame(starterId);
    ui.chapter = 0;
    saveState();
    ui.modal = null;
    renderModal();
    ui.tab = 'adventure';
    renderGame();
    window.scrollTo(0, 0);
    sfx('confirm');
    toast('旅程开始：' + AQ.PETS[starterId].name + ' 加入了队伍。', 'success');
    ui.signInPrompted = false;
    maybeShowDailySignIn();
  }

  function enterSavedGame() {
    if (!state) return;
    ui.chapter = 0;
    ui.modal = null;
    renderModal();
    ui.tab = 'adventure';
    renderGame();
    window.scrollTo(0, 0);
    sfx('confirm');
    maybeShowDailySignIn();
  }

  function switchTab(tab) {
    if (!TABS.some(t => t.key === tab)) tab = 'adventure';
    if (battle && battle.playing) return;
    if (pendingGachaRun) return;
    if (sweepTimer || (ui.modal && ui.modal.type === 'sweep' && ui.modal.phase === 'running')) return;
    const returningToAdventure = tab === 'adventure' && ui.tab !== 'adventure';
    ui.tab = tab;
    if (returningToAdventure) ui.chapter = defaultChapterId();
    ui.codexOpen = false;
    ui.returnModal = null;
    if (ui.modal) { ui.modal = null; renderModal(); }
    renderGame();
    window.scrollTo(0, 0);
    sfx('click');
  }

  function selectChapter(chapterId, fromMap) {
    const id = Number(chapterId);
    if (!CHAPTER_META.some(ch => ch.id === id)) return;
    const changed = ui.chapter !== id;
    if (changed) {
      ui.chapter = id;
      renderGame();
      sfx('click');
      // 窄屏章节条会横向滚动：把刚选中的书签带回可见范围，但不滚动整页。
      const tabsEl = $('.chapter-tabs');
      const activeTab = tabsEl && tabsEl.querySelector('.chapter-tab.active');
      if (tabsEl && activeTab) {
        const tabsRect = tabsEl.getBoundingClientRect();
        const tabRect = activeTab.getBoundingClientRect();
        if (tabRect.left < tabsRect.left || tabRect.right > tabsRect.right) {
          tabsEl.scrollLeft += tabRect.left - tabsRect.left - (tabsRect.width - tabRect.width) / 2;
        }
      }
    }
    if (fromMap) {
      const selector = $('#chapter-switch');
      if (selector) {
        const topbar = $('#topbar');
        const offset = (topbar ? topbar.getBoundingClientRect().height : 0) + 12;
        const y = selector.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo(0, Math.max(0, y));
      }
    }
    if (changed || fromMap) {
      const tab = $('.chapter-tab[data-chapter="' + id + '"]');
      if (tab) tab.focus({ preventScroll: true });
    }
  }

  function openStageModal(stageId) {
    if (!AQ.isStageUnlocked(state, stageId)) {
      toast('这一关还没有解锁。', 'warn');
      return;
    }
    ui.returnModal = null;
    openModal({ type: 'prep', stageId });
    sfx('click');
  }

  function setFormationAction(key) {
    if (!AQ.FORMATIONS[key] || state.lineup.formation === key) return;
    AQ.setFormation(state, key);
    afterGameChange();
    sfx('click');
  }

  function removeSlotAction(slot) {
    AQ.removePlacement(state, slot);
    afterGameChange();
    sfx('click');
  }

  function togglePlacement(petId) {
    if (!state.pets[petId]) return;
    const placements = state.lineup.placements;
    const placedSlot = Object.keys(placements).find(slot => placements[slot] === petId);
    if (placedSlot) {
      AQ.removePlacement(state, placedSlot);
    } else {
      const f = currentFormation();
      const empty = f.slots.find(slot => !placements[String(slot)]);
      if (empty == null) {
        toast('当前阵型没有空位了，先点击已上阵的精灵撤下一只。', 'warn');
        return;
      }
      AQ.placePet(state, empty, petId);
    }
    afterGameChange();
    sfx('click');
  }

  // ---------------------------------------------------------------------------
  // 成长弹窗：升级、进化、天赋改造/天赋药都走一个独立的庆祝层
  // ---------------------------------------------------------------------------

  function growthEntryHtml(entry) {
    let sub;
    if (entry.isNew) sub = '<em class="growth-entry-tag">新伙伴加入</em><span>' + (entry.level ? 'Lv.' + entry.level : '') + (entry.evolved ? ' · 已进化' : '') + '</span>';
    else sub = '<span>Lv.' + entry.beforeLevel + ' → Lv.' + entry.afterLevel + '</span><em class="growth-entry-tag">+' + entry.ups + ' 级</em>';
    return '<div class="growth-entry">' + spriteMarkup(entry.petId, !!entry.evolved, 'growth-entry-canvas') +
      '<div class="growth-entry-main"><b>' + entry.name + '</b>' + sub + '</div></div>';
  }

  function talentCompareHtml(g) {
    if (!g.oldTalents || !g.newTalents) return '';
    const oldRows = AQ.STAT_KEYS.map(k => '<tr><th>' + AQ.STAT_LABEL[k] + '</th><td>' + (g.oldTalents[k] || 0) + '</td></tr>').join('');
    const newRows = AQ.STAT_KEYS.map(k => {
      const d = g.talentDeltas && g.talentDeltas[k] != null ? Number(g.talentDeltas[k]) : ((g.newTalents[k] || 0) - (g.oldTalents[k] || 0));
      const change = d === 0 ? '—' : (d > 0 ? '+' + d : String(d));
      const cls = d > 0 ? 'is-up' : (d < 0 ? 'is-down' : 'is-flat');
      return '<tr class="' + cls + '"><th>' + AQ.STAT_LABEL[k] + '</th><td>' + (g.newTalents[k] || 0) + '</td><td class="talent-delta">' + change + '</td></tr>';
    }).join('');
    return '<div class="talent-compare">' +
      '<div class="talent-table-wrap"><div class="talent-table-title">改造前 <span>原天赋</span></div>' +
        '<table class="talent-table"><thead><tr><th>属性</th><th>数值</th></tr></thead><tbody>' + oldRows + '</tbody></table></div>' +
      '<div class="talent-table-wrap"><div class="talent-table-title">改造后 <span>新天赋 / 变化</span></div>' +
        '<table class="talent-table"><thead><tr><th>属性</th><th>数值</th><th>变化</th></tr></thead><tbody>' + newRows + '</tbody></table></div>' +
    '</div>';
  }

  function renderGrowthPopup() {
    const root = $('#growth-root');
    if (!root) return;
    if (!growthPopup) {
      root.innerHTML = '';
      document.body.classList.remove('growth-open');
      return;
    }
    const g = growthPopup;
    let visual = '';
    let bigLine = '';
    if (g.kind === 'levelup') {
      visual = '<div class="growth-levelup-art">' + spriteMarkup(g.heroPetId, !!g.heroEvolved, 'growth-canvas') + '</div>' +
        '<div class="growth-entry-list">' + g.entries.map(growthEntryHtml).join('') + '</div>';
    } else if (g.kind === 'evolve') {
      visual = '<div class="growth-evolve-compare">' + evolutionCompareHtml(g.petId) + '</div>';
    } else if (g.kind === 'talent' && g.oldTalents && g.newTalents) {
      visual = '<div class="growth-solo growth-solo-talent"><div class="growth-sprite-frame is-evolved"><span class="growth-sprite-halo"></span>' + spriteMarkup(g.petId, !!g.evolved, 'growth-canvas') + '</div></div>' +
        talentCompareHtml(g);
      bigLine = g.bigLabel ? '<div class="growth-bigline">' + g.bigLabel + '</div>' : '';
      if (g.stageLine) bigLine += '<div class="growth-scoreline">' + esc(g.stageLine) + '</div>';
      if (g.powerLine) bigLine += '<div class="growth-scoreline">' + esc(g.powerLine) + '</div>';
    } else {
      visual = '<div class="growth-solo"><div class="growth-sprite-frame is-evolved"><span class="growth-sprite-halo"></span>' + spriteMarkup(g.petId, !!g.evolved, 'growth-canvas') + '</div></div>';
      bigLine = g.bigLabel ? '<div class="growth-bigline">' + g.bigLabel + '</div>' : '';
    }
    const lines = (g.lines || []).map(line => '<div class="growth-line">' + line + '</div>').join('');
    root.innerHTML =
      '<div class="growth-overlay"><section class="growth-popup-card growth-' + g.kind + (g.wide ? ' growth-wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(g.title) + '">' +
        '<div class="growth-burst-wrap" aria-hidden="true"><div class="growth-burst"></div></div>' +
        '<div class="growth-kicker">' + g.kicker + '</div>' +
        '<h2>' + g.title + '</h2>' +
        (g.subtitle ? '<p class="growth-sub">' + g.subtitle + '</p>' : '') +
        visual + bigLine +
        (lines ? '<div class="growth-lines">' + lines + '</div>' : '') +
        (g.note ? '<p class="growth-note">' + g.note + '</p>' : '') +
        '<button type="button" class="btn btn-primary btn-lg growth-ok" data-action="close-growth-popup">继续 <span class="btn-arrow">→</span></button>' +
      '</section></div>';
    document.body.classList.add('growth-open');
    paintSprites(root);
  }

  function openGrowthPopup(spec) {
    growthQueue = [];
    growthPopup = spec;
    renderGrowthPopup();
  }

  function openGrowthPopupQueue(specs) {
    growthQueue = (specs || []).filter(Boolean);
    growthPopup = growthQueue.shift() || null;
    renderGrowthPopup();
  }

  function closeGrowthPopup() {
    growthPopup = growthQueue.length ? growthQueue.shift() : null;
    renderGrowthPopup();
  }

  function makeAutoEvolutionPopup(petId, beforeLevel, afterLevel) {
    return {
      kind: 'evolve', kicker: 'EVOLUTION', title: '进化啦！', petId, wide: true
    };
  }

  function makeLevelUpPopupSpec(summary, excludeEvolved) {
    const levelUps = (summary.levelUps || []).filter(lu => !(excludeEvolved && lu.evolvedNow));
    const entries = levelUps.map(lu => {
      const p = state.pets[lu.petId];
      return {
        petId: lu.petId, name: lu.name, evolved: p ? p.evolved : false,
        beforeLevel: lu.level - lu.ups, afterLevel: lu.level, ups: lu.ups
      };
    });
    if (summary.unlockedPet) {
      const np = summary.unlockedPet;
      entries.push({ petId: np.petId, name: np.name, evolved: !!np.evolved, level: np.level, isNew: true });
    }
    (summary.randomDrops || []).filter(d => d.type === 'pet').forEach(d => {
      entries.push({ petId: d.petId, name: d.name, evolved: d.level >= AQ.EVOLVE_LEVEL && !AQ.PETS[d.petId].noEvolution, level: d.level, isNew: true });
    });
    if (!entries.length) return null;
    const first = entries[0];
    const hasNewPartner = !!summary.unlockedPet || (summary.randomDrops || []).some(d => d.type === 'pet');
    return {
      kind: 'levelup', kicker: 'LEVEL UP', title: hasNewPartner && !levelUps.length ? '新的伙伴加入了！' : '升级啦！',
      heroPetId: first.petId, heroEvolved: !!first.evolved, entries,
      subtitle: hasNewPartner && levelUps.length ? '一场战斗同时带来了等级提升和新伙伴。' : ''
    };
  }

  function makePostBattlePopups(summary) {
    const specs = [];
    (summary.levelUps || []).forEach(lu => {
      if (!lu.evolvedNow) return;
      specs.push(makeAutoEvolutionPopup(lu.petId, lu.level - lu.ups, lu.level));
    });
    const levelSpec = makeLevelUpPopupSpec(summary, true);
    if (levelSpec) specs.push(levelSpec);
    return specs;
  }

  function handlePetAction(op, petId) {
    if (!state.pets[petId]) return;
    const beforePet = state.pets[petId];
    const before = {
      power: AQ.petPower(petId, beforePet), name: AQ.petDisplayName(petId, beforePet.evolved),
      evolved: beforePet.evolved, level: beforePet.level,
      score: AQ.talentScore(beforePet), tier: AQ.talentTierName(beforePet),
      talents: beforePet.talents ? { ...beforePet.talents } : null
    };
    let res;
    if (op === 'evolve') res = AQ.evolvePet(state, petId);
    else if (op === 'roll-talent') res = AQ.rollTalent(state, petId);
    else if (op === 'roll-talent-five') res = AQ.rollTalentBatch(state, petId, 5);
    else if (op === 'use-talent-peerless') res = AQ.applyTalentPotion(state, petId, 'peerless');
    else if (op === 'use-talent-king') res = AQ.applyTalentPotion(state, petId, 'king');
    else if (op === 'apply-plan') res = AQ.applyLearningPlan(state, petId);
    else if (op === 'reset-learning') res = AQ.resetLearning(state, petId);
    else return;

    if (!res || !res.ok) {
      toast(res && res.message ? res.message : '现在还不能进行这个操作。', 'warn');
      return;
    }
    afterGameChange();
    sfx('upgrade');
    const afterPet = state.pets[petId];
    const afterPower = AQ.petPower(petId, afterPet);
    const afterName = AQ.petDisplayName(petId, afterPet.evolved);
    const afterTalents = afterPet.talents ? { ...afterPet.talents } : null;
    const talentDiffs = {};
    if (before.talents && afterTalents) {
      AQ.STAT_KEYS.forEach(k => { talentDiffs[k] = (afterTalents[k] || 0) - (before.talents[k] || 0); });
    }
    if (op === 'evolve') {
      openGrowthPopup(makeAutoEvolutionPopup(petId, before.level, afterPet.level));
    } else if (op === 'roll-talent' || op === 'roll-talent-five') {
      const isFive = op === 'roll-talent-five';
      openGrowthPopup({
        kind: 'talent', kicker: isFive ? 'TALENT REFORGE ×5' : 'TALENT REFORGE',
        title: (isFive ? '改造五次 · ' : '天赋改造') + (res.improved ? '提升！' : '完成'), petId, evolved: afterPet.evolved,
        bigLabel: before.score + ' → ' + res.newScore + ' 分',
        oldTalents: before.talents, newTalents: isFive ? res.newTalents : afterTalents,
        talentDeltas: isFive ? res.deltas : (res.deltas || talentDiffs),
        stageLine: before.tier + ' → ' + res.newName,
        powerLine: '战力 ' + fmt(before.power) + ' → ' + fmt(afterPower)
      });
    } else if (op === 'use-talent-peerless' || op === 'use-talent-king') {
      openGrowthPopup({
        kind: 'talent', kicker: 'TALENT ELIXIR', title: '天赋提升！', petId, evolved: afterPet.evolved,
        bigLabel: res.oldScore + ' → ' + res.newScore + ' 分',
        oldTalents: before.talents, newTalents: afterTalents, talentDeltas: talentDiffs,
        stageLine: res.oldName + ' → ' + res.newName,
        powerLine: '战力 ' + fmt(before.power) + ' → ' + fmt(afterPower)
      });
    } else if (op === 'apply-plan') toast('已按推荐方案分配学习力。', 'info');
    else if (op === 'reset-learning') toast('学习力已全部重置，可以重新分配。', 'info');
  }

  function handleUseLearningPotion(petId) {
    const res = AQ.useLearningPotion(state, petId);
    if (!res.ok) { toast(res.message || '现在不能使用学习力药水。', 'warn'); return; }
    afterGameChange();
    sfx('upgrade');
    toast('学习力上限提升到 ' + res.cap + '。可以继续加点或点“推荐分配”。', 'success');
  }

  function handleUseExpFruit(petId, kind) {
    const fruit = AQ.EXP_FRUIT_BY_ID[kind];
    const res = AQ.useExpFruit(state, petId, kind);
    if (!res.ok) { toast(res.message || '现在不能使用这个经验果。', 'warn'); return; }
    afterGameChange();
    sfx('upgrade');
    let msg = '使用了' + (fruit ? fruit.name : '经验果') + '。';
    if (res.levelsGained > 0) msg += ' 提升 ' + res.levelsGained + ' 级，当前 Lv.' + res.level + '。';
    else if (res.expGain > 0) msg += ' 获得 ' + fmt(res.expGain) + ' 经验。';
    if (res.evolvedNow) msg += ' 已自动进化。';
    toast(msg, 'success');
    if (res.evolvedNow) {
      openGrowthPopup(makeAutoEvolutionPopup(petId, res.level - res.levelsGained, res.level));
    }
  }

  function handleSynthToggleSource(uid) {
    const m = ui.modal;
    if (!m || m.type !== 'star-synthesize') return;
    if (!Array.isArray(m.picked)) m.picked = [];
    const i = m.picked.indexOf(uid);
    if (i >= 0) m.picked.splice(i, 1);
    else if (m.picked.length < 2) m.picked.push(uid);
    else return;
    rerenderModalKeepScroll();
    sfx('click');
  }

  function handleSynthPickTarget(godId) {
    const m = ui.modal;
    if (!m || m.type !== 'star-synthesize' || !AQ.STAR_GOD_BY_ID[godId]) return;
    m.targetGodId = godId;
    rerenderModalKeepScroll();
    sfx('click');
  }

  function handleConfirmStarSynthesize() {
    const m = ui.modal;
    if (!m || m.type !== 'star-synthesize') return;
    if (!Array.isArray(m.picked) || m.picked.length !== 2) {
      toast('请先选择 2 份材料星神。', 'warn');
      return;
    }
    if (!m.targetGodId) {
      toast('请选择要合成的星神。', 'warn');
      return;
    }
    const res = AQ.synthesizeStarGod(state, m.picked[0], m.picked[1], m.targetGodId);
    if (!res.ok) {
      toast(res.message || '星神合成失败。', 'warn');
      return;
    }
    ui.modal = null;
    renderModal();
    afterGameChange();
    sfx('upgrade');
    toast('星神合成成功：' + res.name + ' Lv.1 已加入星神馆。', 'success');
  }

  function handleDrawStarGod(count) {
    const res = AQ.drawStarGod(state, count);
    if (!res.ok) { toast(res.message || '星神猎取失败。', 'warn'); return; }
    ui.modal = { type: 'star-draw-result', results: res.results };
    afterGameChange();
    sfx('upgrade');
  }

  function gachaAnimDuration(run) {
    return run && run.count === 10 ? 2700 : 2200;
  }

  function startGachaAnimation(run) {
    pendingGachaRun = run;
    let root = $('#gacha-animation-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'gacha-animation-root';
      document.body.appendChild(root);
    }
    const count = run.count || 1;
    let sparkles = '';
    for (let i = 0; i < 12; i++) sparkles += '<i style="--gg-s:' + i + '"></i>';
    root.innerHTML = '<div class="gg-anim-overlay" role="dialog" aria-modal="true" aria-label="星愿扭蛋动画">' +
      '<div class="gg-anim-stage">' +
        '<div class="gg-anim-rays" aria-hidden="true"></div>' +
        '<div class="gg-anim-sparkles" aria-hidden="true">' + sparkles + '</div>' +
        '<div class="gg-anim-kicker">WISH GACHA</div>' +
        '<div class="gg-anim-title">' + (count === 10 ? '十连星愿' : '星愿扭蛋') + '</div>' +
        '<div class="gg-anim-machine" aria-hidden="true">' +
          '<div class="gg-anim-halo"></div>' +
          '<div class="gg-anim-dome"><span>✦</span><i class="gg-anim-ball b1"></i><i class="gg-anim-ball b2"></i><i class="gg-anim-ball b3"></i></div>' +
          '<div class="gg-anim-base"><b>★</b></div>' +
          '<div class="gg-anim-shadow"></div>' +
        '</div>' +
        '<div class="gg-anim-tip">' + (count === 10 ? '十颗星愿正在降临…' : '星愿正在回应…') + '</div>' +
        '<div class="gg-anim-count" aria-hidden="true">× ' + count + '</div>' +
        '<button type="button" class="gg-anim-skip" data-action="gacha-anim-skip">跳过动画</button>' +
      '</div>' +
    '</div>';
    document.body.classList.add('modal-open');
    if (gachaAnimTimer) window.clearTimeout(gachaAnimTimer);
    gachaAnimTimer = window.setTimeout(function () {
      gachaAnimTimer = null;
      finishGachaAnimation();
    }, gachaAnimDuration(run));
    sfx('coin');
  }

  function finishGachaAnimation() {
    if (!pendingGachaRun) return;
    const run = pendingGachaRun;
    pendingGachaRun = null;
    if (gachaAnimTimer) { window.clearTimeout(gachaAnimTimer); gachaAnimTimer = null; }
    const root = $('#gacha-animation-root');
    if (root) root.innerHTML = '';
    ui.modal = Object.assign({ type: 'gacha-result' }, run);
    renderModal();
    sfx('upgrade');
  }

  function handleGachaDraw(count) {
    if (!state || pendingGachaRun) return;
    count = count === 10 ? 10 : 1;
    const cost = AQ.gachaCost(count);
    if ((Number(state.coins) || 0) < cost) {
      toast('金币不足，扭蛋需要 ' + fmt(cost) + ' 金币。', 'warn');
      return;
    }
    if (ui.modal) { ui.modal = null; renderModal(); }
    const res = AQ.gachaDraw(state, count);
    if (!res.ok) { toast(res.message || '扭蛋失败。', 'warn'); return; }
    afterGameChange();
    startGachaAnimation(res);
  }

  function handleConfirmGachaExchange() {
    const m = ui.modal;
    if (!m || m.type !== 'gacha-exchange') return;
    const res = AQ.gachaExchange(state, m.exchangeId, { petId: m.petId, godId: m.godId });
    if (!res.ok) { toast(res.message || '兑换失败。', 'warn'); return; }
    ui.modal = null;
    renderModal();
    afterGameChange();
    sfx('upgrade');
    const parts = [];
    if (res.pet) parts.push(res.pet.name + ' Lv.' + res.pet.level + ' 已加入队伍');
    if (res.starGod) parts.push(res.starGod.name + ' Lv.' + res.starGod.level + ' 已收入星神馆');
    if (res.essence) parts.push(res.essence.name + ' ×' + res.essence.count + ' 已入账');
    toast('兑换成功：' + (parts.length ? parts.join('、') : res.name) + '。', 'success');
  }
  function handleUseStarEssence(petId, slot, essenceId) {
    const pet = state.pets[petId];
    const item = pet && pet.starGods && pet.starGods[slot];
    if (!item) { toast('这个星神槽还没有装备星神。', 'warn'); return; }
    const essence = AQ.STAR_ESSENCE_BY_ID[essenceId];
    const res = AQ.useStarEssence(state, item.uid, essenceId, 1);
    if (!res.ok) { toast(res.message || '现在不能使用这个星元。', 'warn'); return; }
    afterGameChange();
    sfx('upgrade');
    let msg = '使用了' + (essence ? essence.name : '星元') + '，星神获得 +' + fmt(res.expGain) + ' 经验。';
    if (res.levelsGained > 0) msg += ' 这份星神升到 Lv.' + res.level + '，等级与装备槽位已更新。';
    if (res.maxed) msg += ' 已达最高等级。';
    toast(msg, 'success');
  }

  function handleEquipStarGod(petId, slot, uid) {
    const res = AQ.equipStarGod(state, petId, slot, uid);
    if (!res.ok) { toast(res.message || '现在不能装备这个星神。', 'warn'); return; }
    ui.modal = { type: 'pet', petId };
    afterGameChange();
    sfx('upgrade');
  }

  function handleUnequipStarGod(petId, slot) {
    const res = AQ.unequipStarGod(state, petId, slot);
    if (!res.ok) { toast(res.message || '这个槽位没有星神。', 'warn'); return; }
    afterGameChange();
    sfx('click');
  }

  function handleLearn(petId, stat, delta) {
    if (!state.pets[petId]) return;
    const res = AQ.allocateLearning(state, petId, stat, delta);
    if (!res.ok) { toast(res.message || '学习力分配失败。', 'warn'); return; }
    afterGameChange();
    sfx('click');
  }

  function handleBuy(key) {
    const item = AQ.SHOP_ITEMS.find(i => i.key === key);
    const res = AQ.buyItem(state, key);
    if (!res.ok) { toast(res.message || '购买失败。', 'warn'); return; }
    saveState();
    if (item && item.kind === 'pet' && ui.modal && ui.modal.type === 'shop-pet') {
      ui.modal = null;
      renderModal();
    }
    renderGame();
    sfx('coin');
    if (item && item.kind === 'pet') {
      const pet = state.pets[item.petId];
      openGrowthPopup({
        kind: 'levelup', kicker: 'NEW PARTNER', title: '新的伙伴加入了！',
        heroPetId: item.petId, heroEvolved: !!pet.evolved,
        entries: [{ petId: item.petId, name: AQ.petDisplayName(item.petId, pet.evolved), evolved: pet.evolved, level: pet.level, isNew: true }],
        subtitle: '契约已经生效。可以到编队页把它放进阵容。'
      });
    } else if (item) toast('已购买：' + item.name, 'success');
  }

  function refreshAudioUi() {
    if (state) renderTopbar();
    if (ui.modal && ui.modal.type === 'menu') rerenderModalKeepScroll();
  }

  function toggleSound() {
    ui.soundOn = !ui.soundOn;
    saveSettings();
    applyAudioSettings();
    if (ui.soundOn) sfx('confirm');
    refreshAudioUi();
  }

  function toggleMusic() {
    ui.musicOn = !ui.musicOn;
    saveSettings();
    syncMusic();
    applyAudioSettings();
    refreshAudioUi();
  }

  async function copySave() {
    const ta = $('#save-json');
    if (!ta) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(ta.value);
      } else {
        ta.focus(); ta.select(); document.execCommand('copy');
      }
      toast('存档文本已复制。', 'success');
    } catch (err) {
      ta.focus(); ta.select();
      toast('自动复制失败，请手动复制文本框中的内容。', 'warn');
    }
  }

  function downloadSave() {
    const ta = $('#save-json');
    if (!ta) return;
    try {
      const blob = new Blob([ta.value], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const d = new Date();
      const pad = n => String(n).padStart(2, '0');
      a.href = url;
      a.download = 'weiguang-xunling-save-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes()) + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('存档文件已开始下载。', 'success');
    } catch (err) {
      toast('下载没有成功，请改用“复制存档”。', 'warn');
    }
  }

  function importSaveFromTextarea() {
    const ta = $('#save-json');
    if (!ta) return;
    let parsed;
    try { parsed = JSON.parse(ta.value); }
    catch (err) { toast('存档文本不是有效的 JSON。', 'error'); return; }
    if (!AQ.validateSave(parsed)) { toast('这个存档的结构或版本不正确，没有导入。', 'error'); return; }
    state = AQ.migrateSave(parsed);
    ui.chapter = 0;
    saveState();
    ui.modal = null;
    renderModal();
    ui.tab = 'adventure';
    renderGame();
    window.scrollTo(0, 0);
    sfx('confirm');
    toast('存档已导入。', 'success');
    ui.signInPrompted = false;
    maybeShowDailySignIn();
  }

  function handleAction(action, el) {
    const ds = el.dataset;
    switch (action) {
      case 'show-starter':
        openModal({ type: 'starter' });
        sfx('click');
        break;
      case 'continue':
        enterSavedGame();
        break;
      case 'open-sign-in':
        openSignInModal();
        sfx('click');
        break;
      case 'claim-sign-in':
        handleClaimSignIn();
        break;
      case 'pick-starter':
        beginGame(ds.pet);
        break;
      case 'close-modal':
        closeModal();
        sfx('click');
        break;
      case 'tab':
        switchTab(ds.tab);
        break;
      case 'open-stage':
        openStageModal(Number(ds.stage));
        break;
      case 'open-formation-modal':
        if (ui.modal && ui.modal.type === 'prep') ui.returnModal = { type: 'prep', stageId: ui.modal.stageId };
        else ui.returnModal = null;
        openModal({ type: 'formation' });
        sfx('click');
        break;
      case 'select-chapter':
        selectChapter(Number(ds.chapter), !!el.closest('.aoki-map'));
        break;
      case 'formation':
        setFormationAction(ds.formation);
        break;
      case 'formation-pet-page': {
        const total = Math.max(1, Math.ceil(Object.keys(state.pets).length / FORMATION_PET_PAGE_SIZE));
        const page = Number(ds.page);
        if (Number.isInteger(page) && page >= 0 && page < total) {
          ui.formationPetPage = page;
          renderView();
          sfx('click');
        }
        break;
      }
      case 'remove-slot':
        removeSlotAction(Number(ds.slot));
        break;
      case 'place-pet':
        togglePlacement(ds.pet);
        break;
      case 'auto-fill':
        AQ.autoFillLineup(state);
        afterGameChange();
        sfx('click');
        toast('已按战力自动上阵 5 只精灵。', 'info');
        break;
      case 'clear-lineup':
        state.lineup.placements = {};
        afterGameChange();
        sfx('click');
        break;
      case 'start-battle':
        ui.returnModal = null;
        ui.modal = null;
        renderModal();
        startBattle(Number(ds.stage));
        break;
      case 'open-pet':
        if (state.pets[ds.pet]) {
          if (ui.modal && ui.modal.type === 'prep') ui.returnModal = { type: 'prep', stageId: ui.modal.stageId };
          else if (ui.modal && ui.modal.type === 'formation') ui.returnModal = { type: 'formation', backTo: ui.returnModal || null };
          else if (!ui.modal) ui.returnModal = null;
          openModal({ type: 'pet', petId: ds.pet });
          sfx('click');
        }
        break;
      case 'open-enemy-pet':
        if (enemyPetView(ds.stage, ds.enemySlot)) {
          if (ui.modal && ui.modal.type === 'prep') ui.returnModal = { type: 'prep', stageId: ui.modal.stageId };
          else ui.returnModal = null;
          openModal({ type: 'enemy-pet', stageId: Number(ds.stage), slot: Number(ds.enemySlot) });
          sfx('click');
        }
        break;
      case 'open-shop-pet':
        if (AQ.PETS[ds.pet]) {
          ui.returnModal = null;
          openModal({ type: 'shop-pet', petId: ds.pet });
          sfx('click');
        }
        break;
      case 'open-star-picker':
        {
          const pickPet = state.pets[ds.pet];
          const pickSlot = Number(ds.slot);
          const replacing = !!(pickPet && pickPet.starGods && pickPet.starGods[pickSlot]);
          openModal({ type: 'star-picker', petId: ds.pet, slot: pickSlot, replacing });
        }
        sfx('click');
        break;
      case 'goto-star-god-hall':
        switchTab('stargods');
        break;
      case 'open-star-upgrade':
        openModal({ type: 'star-upgrade', petId: ds.pet, slot: Number(ds.slot) });
        sfx('click');
        break;
      case 'open-star-codex':
        openModal({ type: 'star-codex' });
        sfx('click');
        break;
      case 'open-star-synthesize':
        openModal({ type: 'star-synthesize', picked: [], targetGodId: null });
        sfx('click');
        break;
      case 'synth-source':
        handleSynthToggleSource(ds.uid);
        break;
      case 'synth-target':
        handleSynthPickTarget(ds.god);
        break;
      case 'confirm-star-synthesize':
        handleConfirmStarSynthesize();
        break;
      case 'back-to-pet':
        openModal({ type: 'pet', petId: ds.pet });
        sfx('click');
        break;
      case 'equip-star-god':
        handleEquipStarGod(ds.pet, Number(ds.slot), ds.uid);
        break;
      case 'unequip-star-god':
        handleUnequipStarGod(ds.pet, Number(ds.slot));
        break;
      case 'use-learning-potion':
        handleUseLearningPotion(ds.pet);
        break;
      case 'use-exp-fruit':
        handleUseExpFruit(ds.pet, ds.fruit);
        break;
      case 'draw-star-god':
        handleDrawStarGod(Number(ds.count));
        break;
      case 'open-gacha-pool':
        if (state) {
          ui.modal = { type: 'gacha-pool' };
          renderModal();
          sfx('click');
        }
        break;
      case 'gacha-draw':
        handleGachaDraw(Number(ds.count));
        break;
      case 'gacha-anim-skip':
        finishGachaAnimation();
        sfx('click');
        break;
      case 'open-gacha-exchange':
        if (state && AQ.GACHA_EXCHANGE_BY_ID[ds.exchange]) {
          ui.modal = { type: 'gacha-exchange', exchangeId: ds.exchange, petId: '', godId: '' };
          renderModal();
          sfx('click');
        }
        break;
      case 'gacha-pick-pet':
        if (ui.modal && ui.modal.type === 'gacha-exchange') {
          ui.modal.petId = ds.pet || '';
          rerenderModalKeepScroll();
          sfx('click');
        }
        break;
      case 'gacha-pick-god':
        if (ui.modal && ui.modal.type === 'gacha-exchange') {
          ui.modal.godId = ds.god || '';
          rerenderModalKeepScroll();
          sfx('click');
        }
        break;
      case 'confirm-gacha-exchange':
        handleConfirmGachaExchange();
        break;
      case 'select-sweep-chapter':
        if (sweepClearedChapters().some(ch => ch.id === Number(ds.chapter))) {
          ui.sweepChapter = Number(ds.chapter);
          renderGame();
          sfx('click');
        }
        break;
      case 'start-chapter-sweep':
        handleStartSweep(Number(ds.chapter));
        break;
      case 'stop-chapter-sweep':
        handleStopSweep();
        break;
      case 'use-star-essence':
        handleUseStarEssence(ds.pet, Number(ds.slot), ds.essence);
        break;
      case 'pet-action':
        handlePetAction(ds.op, ds.pet);
        break;
      case 'learn':
        handleLearn(ds.pet, ds.stat, Number(ds.delta));
        break;
      case 'buy':
        handleBuy(ds.key);
        break;
      case 'pet-filter':
        ui.petFilter = ds.filter || 'all';
        renderGame();
        sfx('click');
        break;
      case 'pet-sort':
        ui.petSort = ds.sort === 'rarity' ? 'rarity' : 'power';
        renderGame();
        sfx('click');
        break;
      case 'open-codex':
        ui.codexOpen = true;
        renderGame();
        window.scrollTo(0, 0);
        sfx('click');
        break;
      case 'close-codex':
        ui.codexOpen = false;
        renderGame();
        window.scrollTo(0, 0);
        sfx('click');
        break;
      case 'shop-tab':
        ui.shopTab = ds.shopTab === 'pets' ? 'pets' : 'items';
        renderGame();
        sfx('click');
        break;
      case 'close-growth-popup':
        closeGrowthPopup();
        sfx('click');
        break;
      case 'open-menu':
        openModal({ type: 'menu' });
        sfx('click');
        break;
      case 'open-backpack':
        openModal({ type: 'backpack' });
        sfx('click');
        break;
      case 'music-toggle':
        toggleMusic();
        break;
      case 'sound-toggle':
        toggleSound();
        break;
      case 'copy-save':
        copySave();
        break;
      case 'download-save':
        downloadSave();
        break;
      case 'import-save':
        importSaveFromTextarea();
        break;
      case 'reset-game':
        openModal({ type: 'starter' });
        sfx('click');
        break;
      case 'battle-speed':
        setBattleSpeed(Number(ds.speed));
        break;
      case 'battle-skip':
        skipBattle();
        break;
      case 'battle-log-toggle':
        toggleBattleLog();
        break;
      case 'battle-continue':
        leaveBattle();
        break;
      case 'battle-retry':
        retryBattle();
        break;
      default:
        break;
    }
  }

  function clearDragState() {
    dragPayload = null;
    $$('.board-cell.drag-over').forEach(el => el.classList.remove('drag-over'));
    $$('.is-dragging').forEach(el => el.classList.remove('is-dragging'));
  }

  document.addEventListener('dragstart', function (ev) {
    const el = ev.target.closest ? ev.target.closest('[data-drag-pet]') : null;
    if (!el) return;
    dragPayload = {
      petId: el.dataset.dragPet,
      sourceSlot: el.dataset.dragFrom ? Number(el.dataset.dragFrom) : null
    };
    if (ev.dataTransfer) {
      ev.dataTransfer.effectAllowed = 'move';
      try { ev.dataTransfer.setData('text/plain', JSON.stringify(dragPayload)); } catch (err) { /* 忽略 */ }
    }
    el.classList.add('is-dragging');
  });

  document.addEventListener('dragover', function (ev) {
    const cell = ev.target.closest ? ev.target.closest('.board-cell[data-drop-slot]') : null;
    if (!cell || !dragPayload) return;
    ev.preventDefault();
    if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move';
    $$('.board-cell.drag-over').forEach(el => { if (el !== cell) el.classList.remove('drag-over'); });
    cell.classList.add('drag-over');
  });

  document.addEventListener('dragleave', function (ev) {
    const cell = ev.target.closest ? ev.target.closest('.board-cell[data-drop-slot]') : null;
    if (!cell) return;
    if (!ev.relatedTarget || !cell.contains(ev.relatedTarget)) cell.classList.remove('drag-over');
  });

  document.addEventListener('drop', function (ev) {
    const cell = ev.target.closest ? ev.target.closest('.board-cell[data-drop-slot]') : null;
    if (!cell) return;
    ev.preventDefault();
    let payload = dragPayload;
    if (!payload && ev.dataTransfer) {
      try { payload = JSON.parse(ev.dataTransfer.getData('text/plain')); } catch (err) { payload = null; }
    }
    const targetSlot = Number(cell.dataset.dropSlot);
    clearDragState();
    if (!payload || !payload.petId || !state) return;
    const res = AQ.dropPetOnSlot(state, payload.petId, targetSlot, payload.sourceSlot);
    if (res.ok) {
      afterGameChange();
      sfx('click');
    } else {
      toast(res.message || '不能放到这里。', 'warn');
    }
  });

  document.addEventListener('dragend', function () {
    clearDragState();
  });

  document.addEventListener('input', function (ev) {
    const input = ev.target.closest ? ev.target.closest('[data-audio-setting]') : null;
    if (!input) return;
    const key = input.dataset.audioSetting;
    if (key !== 'musicVolume' && key !== 'sfxVolume') return;
    const value = Math.max(0, Math.min(100, Number(input.value) || 0));
    ui[key] = value / 100;
    saveSettings();
    applyAudioSettings();
    const setting = input.closest('.audio-setting');
    const out = setting ? setting.querySelector('[data-audio-value]') : null;
    if (out) out.textContent = value + '%';
  });

  document.addEventListener('click', function (ev) {
    const growthOverlay = ev.target.closest ? ev.target.closest('.growth-overlay') : null;
    if (growthOverlay && ev.target === growthOverlay) {
      closeGrowthPopup();
      return;
    }
    const overlay = ev.target.closest ? ev.target.closest('.modal-overlay') : null;
    if (overlay && ev.target === overlay) {
      closeModal();
      return;
    }
    const el = ev.target.closest ? ev.target.closest('[data-action]') : null;
    if (!el || el.disabled) return;
    if (el.dataset.action === 'select-chapter') ev.preventDefault();
    handleAction(el.dataset.action, el);
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    if (growthPopup) { closeGrowthPopup(); return; }
    if (pendingGachaRun) { finishGachaAnimation(); return; }
    if (ui.modal && ui.modal.type === 'sweep' && ui.modal.phase === 'running') { handleStopSweep(); return; }
    if (ui.modal) closeModal();
  });

  // ---------------------------------------------------------------------------
  // 启动
  // ---------------------------------------------------------------------------

  loadSettings();
  applyAudioSettings();
  state = loadState();
  renderStartScreen();
  showStartScreen();

})();
