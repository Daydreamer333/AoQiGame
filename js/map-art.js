/*!
 * 微光驯灵录 · 场景原画（原创 · 内联 SVG / CSS 程序化绘制）
 * ---------------------------------------------------------------------------
 * window.AQ_ART_MAP = {
 *   adventureMap(state, AQ, selectedChapterId)  -> 冒险页世界地图（7 章浮空岛 + 章节旗标切换）
 *   battleBackdrop(stage)    -> 战斗页场景背景（7 章主题变体，绝对定位铺满）
 *   startBackdrop()          -> 开始页奇幻天空背景
 *   mapChapterMeta(state, AQ)-> 章节状态/进度元数据（辅助）
 *   chapterMeta
 * }
 * 所有图形均由本文件内联 SVG / styles-map.css 渐变绘制，不使用外部图片、字体或网络请求。
 * 不修改任何既有 DOM 或样式：只负责返回带 aoki-map-* / aoki-arena-* / aoki-start-* 前缀的 HTML。
 */
(function (root) {
  'use strict';

  var VERSION = '1.0.0';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  // ---------------------------------------------------------------------------
  // 基础工具
  // ---------------------------------------------------------------------------

  function n(v) {
    if (typeof v !== 'number' || !isFinite(v)) return '0';
    var r = Math.round(v * 100) / 100;
    return r === 0 ? '0' : String(r);
  }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // ---------------------------------------------------------------------------
  // 章节静态数据（与 js/core.js 的 7 章一致；AQ 缺失时作为兜底）
  // ---------------------------------------------------------------------------

  var CHAPTERS = [
    { id: 1, name: '初火原野', total: 4, tag: '青芽草坡 · 暖橙日出与篝火', short: '暖橙日出', theme: '#ffb347' },
    { id: 2, name: '潮风峡湾', total: 4, tag: '灯塔守望 · 潮声与白帆', short: '潮声白帆', theme: '#35c4d7' },
    { id: 3, name: '暮影遗迹', total: 4, tag: '紫暮断柱 · 会发光的传送门', short: '紫暮传送门', theme: '#a070ff' },
    { id: 4, name: '霜星高原', total: 6, tag: '极光雪山 · 冰晶与松林', short: '极光雪原', theme: '#8bdcff' },
    { id: 5, name: '苍穹回廊', total: 6, tag: '云上石阶 · 日轮金顶神殿', short: '云上日轮', theme: '#ffd15c' },
    { id: 6, name: '星海裂隙', total: 6, tag: '深紫星海 · 行星与晶体裂隙', short: '星海裂隙', theme: '#ff6ad5' },
    { id: 7, name: '终焉星庭', total: 6, tag: '星陨王座 · 皇冠与星环', short: '星陨王庭', theme: '#ffe08a' }
  ];
  var FALLBACK_RANGES = [[1, 4], [5, 8], [9, 12], [13, 18], [19, 24], [25, 30], [31, 36]];

  function rangeIds(i) {
    var out = [];
    for (var v = FALLBACK_RANGES[i][0]; v <= FALLBACK_RANGES[i][1]; v++) out.push(v);
    return out;
  }

  function stageChapter(stage) {
    if (!stage || typeof stage !== 'object') return 1;
    var ch = Number(stage.chapter);
    if (ch >= 1 && ch <= 7) return Math.floor(ch);
    var id = Number(stage.id);
    if (id >= 1 && id <= 36) {
      for (var i = 0; i < FALLBACK_RANGES.length; i++) {
        if (id >= FALLBACK_RANGES[i][0] && id <= FALLBACK_RANGES[i][1]) return i + 1;
      }
    }
    return 1;
  }

  function clearedLookup(state) {
    var map = {};
    var raw = state && state.cleared;
    if (Array.isArray(raw)) {
      for (var i = 0; i < raw.length; i++) {
        var num = Number(raw[i]);
        if (isFinite(num)) map[num] = true;
      }
    } else if (raw && typeof raw.length === 'number') {
      for (var j = 0; j < raw.length; j++) {
        var v = Number(raw[j]);
        if (isFinite(v)) map[v] = true;
      }
    }
    return map;
  }

  function buildChapterDefs(AQ) {
    var defs = CHAPTERS.map(function (c, i) {
      return { id: c.id, name: c.name, total: c.total, tag: c.tag, theme: c.theme, ids: rangeIds(i) };
    });
    var stages = AQ && Array.isArray(AQ.STAGES) ? AQ.STAGES : null;
    if (stages && stages.length) {
      var buckets = defs.map(function () { return { ids: [], names: [] }; });
      stages.forEach(function (s) {
        if (!s || typeof s !== 'object') return;
        var ch = Number(s.chapter);
        if (!(ch >= 1 && ch <= 7)) return;
        var b = buckets[ch - 1];
        var id = Number(s.id);
        if (isFinite(id)) b.ids.push(id);
        if (s.chapterName) b.names.push(String(s.chapterName));
      });
      defs.forEach(function (d, i) {
        if (buckets[i].ids.length) {
          d.ids = buckets[i].ids;
          d.total = buckets[i].ids.length;
          if (buckets[i].names.length) d.name = buckets[i].names[0];
        }
      });
    }
    return defs;
  }

  /**
   * 计算章节状态元数据。
   * @returns {Array<{id,name,total,done,ratio,status:'current'|'passed'|'locked',isCurrent,isPassed,isFinal,isComplete,tag,theme,anchor}>}
   */
  function mapChapterMeta(state, AQ) {
    var defs = buildChapterDefs(AQ);
    var cleared = clearedLookup(state);
    var doneList = defs.map(function (d) {
      var done = 0;
      for (var i = 0; i < d.ids.length; i++) if (cleared[d.ids[i]]) done++;
      return Math.min(done, d.total);
    });
    var passed = defs.map(function (d, i) { return d.total > 0 && doneList[i] >= d.total; });
    var currentIndex = -1;
    for (var k = 0; k < defs.length; k++) {
      if (!passed[k]) { currentIndex = k; break; }
    }
    var allClear = currentIndex === -1;
    return defs.map(function (d, i) {
      var status = passed[i] ? 'passed' : (i === currentIndex ? 'current' : 'locked');
      return {
        id: d.id, name: d.name, total: d.total, done: doneList[i],
        ratio: d.total > 0 ? doneList[i] / d.total : 0,
        status: status,
        isCurrent: status === 'current',
        isPassed: status === 'passed',
        isLocked: status === 'locked',
        isFinal: i === defs.length - 1,
        isComplete: allClear && i === defs.length - 1,
        allClear: allClear,
        tag: d.tag, theme: d.theme,
        anchor: '#chapter-' + d.id
      };
    });
  }

  // ---------------------------------------------------------------------------
  // 通用 SVG 小部件：四角星、云朵、飞鸟
  // ---------------------------------------------------------------------------

  function starPath(r) {
    var k = r * 0.18;
    var q = r * 0.36;
    return 'M0 ' + n(-r) +
      ' C' + n(k) + ' ' + n(-q) + ' ' + n(q) + ' ' + n(-k) + ' ' + n(r) + ' 0' +
      ' C' + n(q) + ' ' + n(k) + ' ' + n(k) + ' ' + n(q) + ' 0 ' + n(r) +
      ' C' + n(-k) + ' ' + n(q) + ' ' + n(-q) + ' ' + n(k) + ' ' + n(-r) + ' 0' +
      ' C' + n(-q) + ' ' + n(-k) + ' ' + n(-k) + ' ' + n(-q) + ' 0 ' + n(-r) + 'Z';
  }

  function sparkle(x, y, r, fill, cls, delay, opacity) {
    var attrs = 'd="' + starPath(r) + '" fill="' + (fill || '#ffffff') + '"';
    if (opacity != null) attrs += ' opacity="' + n(opacity) + '"';
    if (cls) {
      attrs += ' class="' + cls + '"';
      if (delay != null) attrs += ' style="--d:' + n(delay) + 's"';
    }
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><path ' + attrs + '/></g>';
  }

  function dot(x, y, r, fill, opacity) {
    return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + (fill || '#ffffff') + '"' + (opacity != null ? ' opacity="' + n(opacity) + '"' : '') + '/>';
  }

  function bird(x, y, s, color, flip) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n((flip ? -1 : 1) * s) + ' ' + n(s) + ')" opacity=".82">' +
      '<path d="M-11 1 C-7 -7 -3 -8 0 -2 C3 -8 7 -7 11 1" fill="none" stroke="' + (color || '#ffffff') + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</g>';
  }

  var CLOUD_PUFFS = [
    { x: -58, y: 6, rx: 21, ry: 15 },
    { x: -36, y: -2, rx: 23, ry: 18 },
    { x: -12, y: -13, rx: 24, ry: 20 },
    { x: 14, y: -17, rx: 23, ry: 19 },
    { x: 38, y: -7, rx: 23, ry: 17 },
    { x: 59, y: 3, rx: 20, ry: 14 },
    { x: -10, y: 8, rx: 50, ry: 15 },
    { x: 30, y: 7, rx: 36, ry: 14 }
  ];

  /**
   * 胖乎乎的多层白云（两层叠画：先用描边色画轮廓，再盖填色 + 阴影 + 高光）。
   * opts: { outline, fill, shade, opacity, noOutline, cls, delay, dur }
   */
  function cloud(cx, cy, s, opts) {
    opts = opts || {};
    var outline = opts.outline || '#9cc8ee';
    var fill = opts.fill || '#ffffff';
    var shade = opts.shade || '#cfe8fb';
    var opacity = opts.opacity == null ? 1 : opts.opacity;
    var parts = [];
    if (!opts.noOutline) {
      parts.push('<g fill="' + outline + '" stroke="' + outline + '" stroke-width="5">');
      for (var i = 0; i < CLOUD_PUFFS.length; i++) {
        var p = CLOUD_PUFFS[i];
        parts.push('<ellipse cx="' + p.x + '" cy="' + p.y + '" rx="' + p.rx + '" ry="' + p.ry + '"/>');
      }
      parts.push('</g>');
    }
    parts.push('<g fill="' + fill + '">');
    for (var j = 0; j < CLOUD_PUFFS.length; j++) {
      var q = CLOUD_PUFFS[j];
      parts.push('<ellipse cx="' + q.x + '" cy="' + q.y + '" rx="' + q.rx + '" ry="' + q.ry + '"/>');
    }
    parts.push('</g>');
    parts.push('<g fill="' + shade + '" opacity=".72">' +
      '<ellipse cx="-36" cy="14" rx="19" ry="5.5"/>' +
      '<ellipse cx="-8" cy="17" rx="26" ry="6"/>' +
      '<ellipse cx="27" cy="15" rx="24" ry="5.5"/>' +
      '<ellipse cx="54" cy="10" rx="12" ry="4"/>' +
      '</g>');
    parts.push('<g fill="#ffffff" opacity=".92">' +
      '<ellipse cx="-17" cy="-22" rx="9" ry="5" transform="rotate(-18 -17 -22)"/>' +
      '<ellipse cx="9" cy="-27" rx="7" ry="4" transform="rotate(-12 9 -27)"/>' +
      '</g>');
    var inner = parts.join('');
    if (opts.cls) {
      inner = '<g class="' + opts.cls + '" style="--d:' + n(opts.delay || 0) + 's;--dur:' + n(opts.dur || 24) + 's">' + inner + '</g>';
    }
    return '<g transform="translate(' + n(cx) + ' ' + n(cy) + ') scale(' + n(s) + ')" opacity="' + n(opacity) + '">' + inner + '</g>';
  }

  // ---------------------------------------------------------------------------
  // 世界地图：布局与配色
  // ---------------------------------------------------------------------------

  var MAP_W = 1200;
  var MAP_H = 430;

  // 岛屿草坡中心的全局坐标 / 旗标纵向位置（旗标高 56，宽 148）
  var NODES = [
    { cx: 100, cy: 304, flagY: 148, flagAbove: true },
    { cx: 264, cy: 142, flagY: 246, flagAbove: false },
    { cx: 430, cy: 300, flagY: 148, flagAbove: true },
    { cx: 594, cy: 146, flagY: 246, flagAbove: false },
    { cx: 756, cy: 302, flagY: 148, flagAbove: true },
    { cx: 914, cy: 144, flagY: 246, flagAbove: false },
    { cx: 1078, cy: 208, flagY: 338, flagAbove: false }
  ];

  function mapDefs() {
    return [
      '<defs>',
      // 天空与光晕
      '<linearGradient id="aqm-sky" x1="0" y1="0" x2="0" y2="1">',
      '  <stop offset="0" stop-color="#1d6ed8"/>',
      '  <stop offset="0.16" stop-color="#2c8bea"/>',
      '  <stop offset="0.34" stop-color="#4fb2f5"/>',
      '  <stop offset="0.52" stop-color="#84d3fb"/>',
      '  <stop offset="0.68" stop-color="#c3ecff"/>',
      '  <stop offset="0.84" stop-color="#ffe9bd"/>',
      '  <stop offset="1" stop-color="#ffd39c"/>',
      '</linearGradient>',
      '<radialGradient id="aqm-purpleGlow" gradientUnits="userSpaceOnUse" cx="960" cy="110" r="520">',
      '  <stop offset="0" stop-color="#7b46e0" stop-opacity="0.66"/>',
      '  <stop offset="0.45" stop-color="#7b46e0" stop-opacity="0.3"/>',
      '  <stop offset="1" stop-color="#7b46e0" stop-opacity="0"/>',
      '</radialGradient>',
      '<radialGradient id="aqm-warmGlow" gradientUnits="userSpaceOnUse" cx="110" cy="330" r="330">',
      '  <stop offset="0" stop-color="#ffcf66" stop-opacity="0.62"/>',
      '  <stop offset="0.55" stop-color="#ffcf66" stop-opacity="0.22"/>',
      '  <stop offset="1" stop-color="#ffcf66" stop-opacity="0"/>',
      '</radialGradient>',
      '<radialGradient id="aqm-sunGlow" gradientUnits="userSpaceOnUse" cx="1124" cy="64" r="240">',
      '  <stop offset="0" stop-color="#fff5b0" stop-opacity="0.95"/>',
      '  <stop offset="0.35" stop-color="#ffe27a" stop-opacity="0.55"/>',
      '  <stop offset="1" stop-color="#ffe27a" stop-opacity="0"/>',
      '</radialGradient>',
      '<radialGradient id="aqm-sun" cx="0.4" cy="0.36" r="0.72">',
      '  <stop offset="0" stop-color="#fffce9"/>',
      '  <stop offset="0.42" stop-color="#fff2a4"/>',
      '  <stop offset="0.78" stop-color="#ffd35e"/>',
      '  <stop offset="1" stop-color="#ffb23f"/>',
      '</radialGradient>',
      '<linearGradient id="aqm-cloudSea" x1="0" y1="0" x2="0" y2="1">',
      '  <stop offset="0" stop-color="#fff7e2" stop-opacity="0"/>',
      '  <stop offset="0.55" stop-color="#f6fcff" stop-opacity="0.72"/>',
      '  <stop offset="1" stop-color="#eefaff"/>',
      '</linearGradient>',
      '<linearGradient id="aqm-cloudSeaRight" x1="0" y1="0" x2="1" y2="0">',
      '  <stop offset="0.55" stop-color="#b58cff" stop-opacity="0"/>',
      '  <stop offset="1" stop-color="#b58cff" stop-opacity="0.32"/>',
      '</linearGradient>',
      '<filter id="aqm-glow" x="-80%" y="-80%" width="260%" height="260%">',
      '  <feGaussianBlur stdDeviation="4.5"/>',
      '</filter>',
      '<filter id="aqm-glowSoft" x="-100%" y="-100%" width="300%" height="300%">',
      '  <feGaussianBlur stdDeviation="9"/>',
      '</filter>',
      '<filter id="aqm-flagShadow" x="-30%" y="-40%" width="160%" height="200%">',
      '  <feDropShadow dx="0" dy="3" stdDeviation="2.2" flood-color="#2a1b45" flood-opacity="0.34"/>',
      '</filter>',
      // 路线与旗标
      '<linearGradient id="aqm-route" x1="0" y1="0" x2="1" y2="0">',
      '  <stop offset="0" stop-color="#ffe89a"/>',
      '  <stop offset="0.3" stop-color="#ffd05f"/>',
      '  <stop offset="0.55" stop-color="#ffb544"/>',
      '  <stop offset="0.8" stop-color="#ffd15e"/>',
      '  <stop offset="1" stop-color="#fff0a8"/>',
      '</linearGradient>',
      '<linearGradient id="aqm-flag-bg" x1="0" y1="0" x2="0" y2="1">',
      '  <stop offset="0" stop-color="#fffef8"/>',
      '  <stop offset="0.5" stop-color="#fff8e2"/>',
      '  <stop offset="1" stop-color="#ffe9b4"/>',
      '</linearGradient>',
      '<linearGradient id="aqm-seal-current" x1="0" y1="0" x2="0" y2="1">',
      '  <stop offset="0" stop-color="#ffe27d"/>',
      '  <stop offset="0.55" stop-color="#ffb13f"/>',
      '  <stop offset="1" stop-color="#ff842a"/>',
      '</linearGradient>',
      '<linearGradient id="aqm-seal-passed" x1="0" y1="0" x2="0" y2="1">',
      '  <stop offset="0" stop-color="#a9f0a8"/>',
      '  <stop offset="0.55" stop-color="#53c986"/>',
      '  <stop offset="1" stop-color="#239c62"/>',
      '</linearGradient>',
      '<linearGradient id="aqm-seal-locked" x1="0" y1="0" x2="0" y2="1">',
      '  <stop offset="0" stop-color="#d5dff2"/>',
      '  <stop offset="0.55" stop-color="#a2b1cc"/>',
      '  <stop offset="1" stop-color="#7b8aab"/>',
      '</linearGradient>',
      '<clipPath id="aqm-clip"><rect x="0" y="0" width="1200" height="430" rx="26"/></clipPath>',
      // 1 初火原野
      '<radialGradient id="aqm-g1-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffdc80" stop-opacity="0.58"/><stop offset="0.6" stop-color="#ffdc80" stop-opacity="0.2"/><stop offset="1" stop-color="#ffdc80" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="aqm-g1-sun" cx="0.42" cy="0.36" r="0.7"><stop offset="0" stop-color="#fffbe2"/><stop offset="0.5" stop-color="#ffe88a"/><stop offset="1" stop-color="#ffb347"/></radialGradient>',
      '<radialGradient id="aqm-g1-fireglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe08a" stop-opacity="0.95"/><stop offset="0.5" stop-color="#ff9a3d" stop-opacity="0.45"/><stop offset="1" stop-color="#ff7a2f" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="aqm-g1-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9f77a"/><stop offset="0.45" stop-color="#93dd55"/><stop offset="1" stop-color="#67bd3e"/></linearGradient>',
      '<linearGradient id="aqm-g1-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a35f"/><stop offset="0.45" stop-color="#b8733c"/><stop offset="1" stop-color="#7a4525"/></linearGradient>',
      // 2 潮风峡湾
      '<clipPath id="aqm-g2-tower"><path d="M37 10 L41.5 -46 L54.5 -46 L59 10 Z"/></clipPath>',
      '<radialGradient id="aqm-g2-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#8ff3ff" stop-opacity="0.56"/><stop offset="0.62" stop-color="#7fe9ff" stop-opacity="0.2"/><stop offset="1" stop-color="#7fe9ff" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="aqm-g2-lampglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff8c0" stop-opacity="0.95"/><stop offset="0.55" stop-color="#ffe27a" stop-opacity="0.5"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="aqm-g2-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9f8da"/><stop offset="0.45" stop-color="#64d9b8"/><stop offset="1" stop-color="#2ca896"/></linearGradient>',
      '<linearGradient id="aqm-g2-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48b4d4"/><stop offset="0.45" stop-color="#207fa9"/><stop offset="1" stop-color="#104a6c"/></linearGradient>',
      '<linearGradient id="aqm-g2-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6fbff"/><stop offset="0.45" stop-color="#45d8ee"/><stop offset="1" stop-color="#0f8fc4"/></linearGradient>',
      '<linearGradient id="aqm-g2-fall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaffff"/><stop offset="0.45" stop-color="#86f1ff"/><stop offset="1" stop-color="#2ec6ea"/></linearGradient>',
      '<linearGradient id="aqm-g2-lamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset="0.55" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffb44a"/></linearGradient>',
      '<linearGradient id="aqm-g2-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c8"/><stop offset="1" stop-color="#ffd68a"/></linearGradient>',
      // 3 暮影遗迹
      '<radialGradient id="aqm-g3-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#d58cff" stop-opacity="0.6"/><stop offset="0.55" stop-color="#a45cf0" stop-opacity="0.25"/><stop offset="1" stop-color="#a45cf0" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="aqm-g3-portalGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#b9f8ff" stop-opacity="0.9"/><stop offset="0.55" stop-color="#9c7bff" stop-opacity="0.5"/><stop offset="1" stop-color="#9c7bff" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="aqm-g3-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b2a6ee"/><stop offset="0.45" stop-color="#7868c4"/><stop offset="1" stop-color="#4c3d92"/></linearGradient>',
      '<linearGradient id="aqm-g3-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8867c6"/><stop offset="0.45" stop-color="#523591"/><stop offset="1" stop-color="#2a1750"/></linearGradient>',
      '<radialGradient id="aqm-g3-portal" cx="0.5" cy="0.45" r="0.68"><stop offset="0" stop-color="#fffdf0"/><stop offset="0.28" stop-color="#b6fcff"/><stop offset="0.55" stop-color="#57d9ff"/><stop offset="0.8" stop-color="#7b58ff"/><stop offset="1" stop-color="#47258f"/></radialGradient>',
      '<linearGradient id="aqm-g3-stone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f5edff"/><stop offset="0.55" stop-color="#c7b4f2"/><stop offset="1" stop-color="#8c78cf"/></linearGradient>',
      '<linearGradient id="aqm-g3-crystal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ff"/><stop offset="0.45" stop-color="#d483ff"/><stop offset="1" stop-color="#7a3fe0"/></linearGradient>',
      // 4 霜星高原
      '<radialGradient id="aqm-g4-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#d5fbff" stop-opacity="0.62"/><stop offset="0.58" stop-color="#a9e9ff" stop-opacity="0.24"/><stop offset="1" stop-color="#a9e9ff" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="aqm-g4-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#eefbff"/><stop offset="1" stop-color="#bfe6ff"/></linearGradient>',
      '<linearGradient id="aqm-g4-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6eaff"/><stop offset="0.45" stop-color="#6db6e8"/><stop offset="1" stop-color="#3a74b0"/></linearGradient>',
      '<linearGradient id="aqm-g4-peak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.5" stop-color="#e4f8ff"/><stop offset="1" stop-color="#9bd4f7"/></linearGradient>',
      '<linearGradient id="aqm-g4-ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4feff"/><stop offset="0.42" stop-color="#9cecff"/><stop offset="1" stop-color="#35b0ef"/></linearGradient>',
      '<linearGradient id="aqm-g4-auroraA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5fffc8" stop-opacity="0"/><stop offset="0.28" stop-color="#6effc9"/><stop offset="0.62" stop-color="#8fe9ff"/><stop offset="1" stop-color="#c7a6ff" stop-opacity="0"/></linearGradient>',
      '<linearGradient id="aqm-g4-auroraB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9bed" stop-opacity="0"/><stop offset="0.35" stop-color="#ff9bed"/><stop offset="0.72" stop-color="#c9a6ff"/><stop offset="1" stop-color="#9fe8ff" stop-opacity="0"/></linearGradient>',
      '<linearGradient id="aqm-g4-auroraC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a6ffe2" stop-opacity="0"/><stop offset="0.5" stop-color="#b6ffd9"/><stop offset="1" stop-color="#8fe9ff" stop-opacity="0"/></linearGradient>',
      // 5 苍穹回廊
      '<radialGradient id="aqm-g5-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffebaa" stop-opacity="0.68"/><stop offset="0.56" stop-color="#ffe08a" stop-opacity="0.26"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="aqm-g5-sun" cx="0.44" cy="0.38" r="0.72"><stop offset="0" stop-color="#fffbe8"/><stop offset="0.5" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffb23f"/></radialGradient>',
      '<linearGradient id="aqm-g5-marble" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff9e6"/><stop offset="0.5" stop-color="#ffedc2"/><stop offset="1" stop-color="#f2c878"/></linearGradient>',
      '<linearGradient id="aqm-g5-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a0"/><stop offset="0.5" stop-color="#e8ae5a"/><stop offset="1" stop-color="#a76a2a"/></linearGradient>',
      '<linearGradient id="aqm-g5-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="0.45" stop-color="#ffd15c"/><stop offset="1" stop-color="#e79a2e"/></linearGradient>',
      '<linearGradient id="aqm-g5-door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset="0.5" stop-color="#ffd76a"/><stop offset="1" stop-color="#ff9c3d"/></linearGradient>',
      // 6 星海裂隙
      '<radialGradient id="aqm-g6-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#c05cff" stop-opacity="0.64"/><stop offset="0.5" stop-color="#7b45e8" stop-opacity="0.28"/><stop offset="1" stop-color="#7b45e8" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="aqm-g6-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b994ff"/><stop offset="0.5" stop-color="#7a4cd6"/><stop offset="1" stop-color="#4c2a9e"/></linearGradient>',
      '<linearGradient id="aqm-g6-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b4cc9"/><stop offset="0.5" stop-color="#42208c"/><stop offset="1" stop-color="#1e0e48"/></linearGradient>',
      '<linearGradient id="aqm-g6-rift" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7ff"/><stop offset="0.3" stop-color="#ff8fe8"/><stop offset="0.65" stop-color="#b47aff"/><stop offset="1" stop-color="#63e8ff"/></linearGradient>',
      '<radialGradient id="aqm-g6-planet" cx="0.38" cy="0.35" r="0.75"><stop offset="0" stop-color="#ffd8fb"/><stop offset="0.4" stop-color="#ff8fe2"/><stop offset="0.75" stop-color="#b463e8"/><stop offset="1" stop-color="#5a2aa8"/></radialGradient>',
      '<linearGradient id="aqm-g6-crystal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ff"/><stop offset="0.5" stop-color="#e27bff"/><stop offset="1" stop-color="#7e3fe0"/></linearGradient>',
      '<linearGradient id="aqm-g6-ring" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd76a" stop-opacity="0"/><stop offset="0.3" stop-color="#ffd76a"/><stop offset="0.7" stop-color="#ff9fe8"/><stop offset="1" stop-color="#8fe8ff" stop-opacity="0"/></linearGradient>',
      '<linearGradient id="aqm-g6-meteor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9be8" stop-opacity="0"/><stop offset="1" stop-color="#fff6c8"/></linearGradient>',
      // 7 终焉星庭
      '<radialGradient id="aqm-g7-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe28a" stop-opacity="0.72"/><stop offset="0.42" stop-color="#ff9fe0" stop-opacity="0.3"/><stop offset="1" stop-color="#ff9fe0" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="aqm-g7-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8c4"/><stop offset="0.35" stop-color="#ffe07a"/><stop offset="0.72" stop-color="#ffb93f"/><stop offset="1" stop-color="#d98a25"/></linearGradient>',
      '<linearGradient id="aqm-g7-ivory" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf2"/><stop offset="0.55" stop-color="#fff1cd"/><stop offset="1" stop-color="#eccf93"/></linearGradient>',
      '<linearGradient id="aqm-g7-purple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c58cff"/><stop offset="0.5" stop-color="#7c42d8"/><stop offset="1" stop-color="#3b1d80"/></linearGradient>',
      '<linearGradient id="aqm-g7-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a56d8"/><stop offset="0.45" stop-color="#512c98"/><stop offset="1" stop-color="#28124d"/></linearGradient>',
      '<radialGradient id="aqm-g7-portal" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stop-color="#fffde8"/><stop offset="0.35" stop-color="#ffe98a"/><stop offset="0.7" stop-color="#ff9be2"/><stop offset="1" stop-color="#7a3fd8"/></radialGradient>',
      '<linearGradient id="aqm-g7-crown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7b8"/><stop offset="0.4" stop-color="#ffd458"/><stop offset="1" stop-color="#f09a26"/></linearGradient>',
      '</defs>'
    ].join('\n');
  }

  // ---------------------------------------------------------------------------
  // 世界地图：天空、太阳、彩虹、远景、云海
  // ---------------------------------------------------------------------------

  function mapSky() {
    var out = [];
    var i, a, r1, r2;

    out.push('<rect x="0" y="0" width="1200" height="430" fill="url(#aqm-sky)"/>');
    out.push('<rect x="0" y="0" width="1200" height="430" fill="url(#aqm-warmGlow)"/>');
    out.push('<rect x="0" y="0" width="1200" height="430" fill="url(#aqm-purpleGlow)"/>');
    out.push('<rect x="0" y="0" width="1200" height="430" fill="url(#aqm-sunGlow)"/>');

    // 星星点点（上半片天空 + 右侧星域）
    var stars = [
      [212, 32, 4.6, 0.6], [270, 60, 2.6, 1.4], [334, 24, 3.2, 2.2], [392, 68, 4.0, 0.2],
      [452, 34, 2.8, 1.1], [516, 72, 4.2, 1.8], [566, 36, 2.8, 0.9], [646, 58, 3.8, 2.5],
      [702, 24, 2.6, 1.6], [764, 64, 4.2, 0.4], [824, 38, 2.8, 1.9], [866, 86, 3.4, 0.8],
      [986, 26, 4.0, 1.2], [1190, 128, 3.6, 0.5], [1183, 188, 2.8, 1.7], [34, 112, 3.4, 2.0],
      [154, 104, 2.8, 0.7], [1012, 126, 3.0, 2.3], [956, 74, 2.6, 1.5], [236, 104, 2.4, 0.3],
      [596, 100, 3.0, 1.3], [1050, 118, 3.0, 0.9], [28, 186, 2.8, 1.9], [1174, 250, 3.0, 1.0],
      [1168, 302, 2.4, 0.2], [418, 92, 2.4, 2.4], [790, 94, 2.4, 1.0], [112, 66, 2.6, 1.1]
    ];
    for (i = 0; i < stars.length; i++) {
      var s = stars[i];
      out.push(sparkle(s[0], s[1], s[2], i % 3 === 0 ? '#fff5c6' : '#ffffff', 'aoki-map-tw', s[3], 0.85));
    }
    // 小光点
    for (i = 0; i < 26; i++) {
      var sx = 30 + ((i * 197 + 61) % 1140);
      var sy = 18 + ((i * 83 + 17) % 96);
      out.push(dot(sx, sy, 1.2 + (i % 3) * 0.35, '#ffffff', 0.55));
    }

    // 太阳 + 旋转光芒
    var sunX = 1124, sunY = 64;
    var rays = '';
    for (i = 0; i < 12; i++) {
      a = (i * 30 - 90) * Math.PI / 180;
      r1 = 50;
      r2 = i % 2 === 0 ? 73 : 63;
      rays += '<path d="M' + n(sunX + Math.cos(a - 0.12) * r1) + ' ' + n(sunY + Math.sin(a - 0.12) * r1) +
        ' L' + n(sunX + Math.cos(a) * r2) + ' ' + n(sunY + Math.sin(a) * r2) +
        ' L' + n(sunX + Math.cos(a + 0.12) * r1) + ' ' + n(sunY + Math.sin(a + 0.12) * r1) + ' Z" fill="#ffe17c" opacity=".85"/>';
    }
    out.push('<g class="aoki-map-sun">' +
      '<g class="aoki-map-sunrays">' + rays + '</g>' +
      '<circle cx="' + sunX + '" cy="' + sunY + '" r="80" fill="url(#aqm-sunGlow)"/>' +
      '<circle cx="' + sunX + '" cy="' + sunY + '" r="43" fill="url(#aqm-sun)" stroke="#ffd463" stroke-width="3"/>' +
      '<circle cx="' + sunX + '" cy="' + sunY + '" r="34" fill="none" stroke="#fffbe4" stroke-width="2.2" opacity=".8"/>' +
      '<ellipse cx="' + (sunX - 13) + '" cy="' + (sunY - 14) + '" rx="15" ry="9" fill="#ffffff" opacity=".45" transform="rotate(-30 ' + (sunX - 13) + ' ' + (sunY - 14) + ')"/>' +
      '</g>');

    // 彩虹光带（裁在画框内，只露上半弧）
    var rbColors = ['#ff8f86', '#ffb45e', '#ffe479', '#9fe884', '#7ddcff', '#b79dff'];
    var rbRadii = [420, 408, 396, 384, 372, 360];
    out.push('<g class="aoki-map-rainbow" opacity=".34">');
    for (i = 0; i < rbColors.length; i++) {
      out.push('<circle cx="540" cy="520" r="' + rbRadii[i] + '" fill="none" stroke="' + rbColors[i] + '" stroke-width="11.5"/>');
    }
    out.push('</g>');

    // 远处的浮岛剪影
    var farTone = { grass: '#c2e4ff', rock: '#93b4ee', tree: '#8fd8e1' };
    out.push(farIslet(354, 92, 0.68, farTone, false));
    out.push(farIslet(704, 74, 0.52, farTone, true));
    out.push(farIslet(58, 94, 0.58, farTone, false));
    out.push(farIslet(820, 72, 0.42, farTone, true));

    // 远山剪影
    out.push('<g opacity=".42" fill="#88b7ea">' +
      '<path d="M-10 430 L-10 386 C 18 370 40 378 60 358 C 76 344 96 350 112 368 C 134 352 164 360 182 382 C 204 372 228 380 244 396 L 282 430 Z"/>' +
      '<path d="M940 430 L 968 392 C 990 376 1012 382 1030 366 C 1048 350 1072 356 1086 374 C 1108 358 1140 364 1160 384 C 1180 372 1198 380 1210 398 L 1210 430 Z"/>' +
      '</g>');

    // 飞鸟
    out.push(bird(396, 60, 0.9, '#ffffff'));
    out.push(bird(420, 48, 0.72, '#fff6d8', true));
    out.push(bird(736, 96, 0.8, '#fff6d8'));
    out.push(bird(1002, 104, 0.85, '#ffffff', true));
    out.push(bird(76, 128, 0.7, '#fff6d8'));

    // 远处的淡云（无描边、低透明）
    out.push(cloud(72, 62, 0.74, { noOutline: true, fill: '#ffffff', opacity: 0.42, cls: 'aoki-map-cloud', delay: 0, dur: 30 }));
    out.push(cloud(452, 50, 0.68, { noOutline: true, fill: '#ffffff', opacity: 0.36, cls: 'aoki-map-cloud', delay: 4, dur: 26 }));
    out.push(cloud(848, 56, 0.62, { noOutline: true, fill: '#ffffff', opacity: 0.32, cls: 'aoki-map-cloud', delay: 2, dur: 28 }));
    out.push(cloud(1010, 114, 0.7, { noOutline: true, fill: '#ffffff', opacity: 0.34, cls: 'aoki-map-cloud', delay: 6, dur: 32 }));
    out.push(cloud(590, 112, 0.55, { noOutline: true, fill: '#ffffff', opacity: 0.34, cls: 'aoki-map-cloud', delay: 3, dur: 25 }));

    // 中景蓬松白云（带描边）
    out.push(cloud(38, 118, 0.8, { cls: 'aoki-map-cloud', delay: 1, dur: 24 }));
    out.push(cloud(180, 86, 0.62, { cls: 'aoki-map-cloud', delay: 5, dur: 28 }));
    out.push(cloud(340, 118, 0.52, { cls: 'aoki-map-cloud', delay: 2, dur: 26, opacity: 0.96 }));
    out.push(cloud(676, 42, 0.6, { cls: 'aoki-map-cloud', delay: 6, dur: 30 }));
    out.push(cloud(760, 118, 0.56, { cls: 'aoki-map-cloud', delay: 3, dur: 24 }));
    out.push(cloud(1062, 126, 0.62, { outline: '#d3c3f2', shade: '#b7a5e8', cls: 'aoki-map-cloud', delay: 4, dur: 28 }));
    out.push(cloud(1184, 232, 0.7, { outline: '#d9c8f0', shade: '#c2a9e8', cls: 'aoki-map-cloud', delay: 1, dur: 26 }));
    out.push(cloud(470, 216, 0.46, { cls: 'aoki-map-cloud', delay: 4, dur: 22, opacity: 0.9 }));

    // 底部云海
    out.push('<rect x="0" y="320" width="1200" height="110" fill="url(#aqm-cloudSea)"/>');
    out.push('<rect x="0" y="320" width="1200" height="110" fill="url(#aqm-cloudSeaRight)"/>');
    out.push(cloud(58, 412, 1.28, { outline: '#c2e2fa', fill: '#fffdf7', shade: '#dcefff', opacity: 0.97, cls: 'aoki-map-cloud', delay: 2, dur: 34 }));
    out.push(cloud(232, 426, 1.12, { outline: '#c2e2fa', fill: '#ffffff', shade: '#dcefff', opacity: 0.97, cls: 'aoki-map-cloud', delay: 7, dur: 30 }));
    out.push(cloud(430, 418, 1.2, { outline: '#c2e2fa', fill: '#fffdf7', shade: '#dcefff', opacity: 0.97, cls: 'aoki-map-cloud', delay: 4, dur: 36 }));
    out.push(cloud(640, 430, 1.05, { outline: '#c2e2fa', fill: '#ffffff', shade: '#dcefff', opacity: 0.97, cls: 'aoki-map-cloud', delay: 9, dur: 32 }));
    out.push(cloud(838, 418, 1.24, { outline: '#c6d7f8', fill: '#fffdf7', shade: '#dbe7fc', opacity: 0.97, cls: 'aoki-map-cloud', delay: 3, dur: 35 }));
    out.push(cloud(1042, 426, 1.16, { outline: '#cdd3f5', fill: '#ffffff', shade: '#dfe1fb', opacity: 0.97, cls: 'aoki-map-cloud', delay: 8, dur: 31 }));
    out.push(cloud(1190, 408, 1.18, { outline: '#d5cdf3', fill: '#fffaf3', shade: '#e2d8fb', opacity: 0.97, cls: 'aoki-map-cloud', delay: 5, dur: 33 }));

    return out.join('\n');
  }

  function farIslet(cx, cy, s, tone, flip) {
    return '<g transform="translate(' + n(cx) + ' ' + n(cy) + ') scale(' + n((flip ? -1 : 1) * s) + ' ' + n(s) + ')" opacity=".6">' +
      '<path d="M-36 0 C-36 -11 -19 -17 0 -16 C19 -17 36 -11 36 0 C36 8 21 12 5 13 L-9 13 C-25 12 -36 8 -36 0 Z" fill="' + tone.grass + '"/>' +
      '<path d="M-29 8 C-25 21 -17 29 -8 40 L-2 31 L4 46 L11 33 L19 37 C25 27 31 17 31 6 C17 13 -13 13 -29 8 Z" fill="' + tone.rock + '"/>' +
      '<path d="M0 12 C2 23 1 31 -2 40" stroke="#e4f6ff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>' +
      '<circle cx="-15" cy="-21" r="10" fill="' + tone.tree + '"/><circle cx="15" cy="-19" r="8" fill="' + tone.tree + '"/>' +
      '<rect x="-17" y="-14" width="3" height="9" fill="' + tone.rock + '"/><rect x="13" y="-12" width="3" height="7" fill="' + tone.rock + '"/>' +
      '</g>';
  }

  // ---------------------------------------------------------------------------
  // 世界地图：金色蜿蜒路线
  // ---------------------------------------------------------------------------

  // Catmull-Rom 转三次贝塞尔（返回 {d, segs}；segs 用于在路段中部放方向箭头）
  function smoothPath(pts, tension) {
    var t = tension == null ? 1 : tension;
    var d = 'M' + n(pts[0][0]) + ' ' + n(pts[0][1]);
    var segs = [];
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i];
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var p3 = pts[i + 2] || p2;
      var c1 = [p1[0] + (p2[0] - p0[0]) * t / 6, p1[1] + (p2[1] - p0[1]) * t / 6];
      var c2 = [p2[0] - (p3[0] - p1[0]) * t / 6, p2[1] - (p3[1] - p1[1]) * t / 6];
      d += ' C' + n(c1[0]) + ' ' + n(c1[1]) + ' ' + n(c2[0]) + ' ' + n(c2[1]) + ' ' + n(p2[0]) + ' ' + n(p2[1]);
      segs.push([p1, c1, c2, p2]);
    }
    return { d: d, segs: segs };
  }

  function bezPoint(seg, t) {
    var u = 1 - t;
    var x = u * u * u * seg[0][0] + 3 * u * u * t * seg[1][0] + 3 * u * t * t * seg[2][0] + t * t * t * seg[3][0];
    var y = u * u * u * seg[0][1] + 3 * u * u * t * seg[1][1] + 3 * u * t * t * seg[2][1] + t * t * t * seg[3][1];
    return [x, y];
  }

  function bezTangent(seg, t) {
    var u = 1 - t;
    var x = 3 * u * u * (seg[1][0] - seg[0][0]) + 6 * u * t * (seg[2][0] - seg[1][0]) + 3 * t * t * (seg[3][0] - seg[2][0]);
    var y = 3 * u * u * (seg[1][1] - seg[0][1]) + 6 * u * t * (seg[2][1] - seg[1][1]) + 3 * t * t * (seg[3][1] - seg[2][1]);
    return [x, y];
  }

  function mapRoute() {
    var pts = NODES.map(function (nd) { return [nd.cx, nd.cy]; });
    var sp = smoothPath(pts, 0.92);
    var out = [];
    out.push('<g class="aoki-map-route" fill="none" stroke-linecap="round" stroke-linejoin="round">');
    out.push('<path d="' + sp.d + '" stroke="#5a3414" stroke-width="13" opacity=".28" transform="translate(0 5)"/>');
    out.push('<path d="' + sp.d + '" stroke="#7a481b" stroke-width="11.5"/>');
    out.push('<path d="' + sp.d + '" stroke="url(#aqm-route)" stroke-width="7.4"/>');
    out.push('<path d="' + sp.d + '" stroke="#fff4bb" stroke-width="2.2" opacity=".7" transform="translate(0 -1.6)"/>');
    out.push('<path class="aoki-map-route-flow" d="' + sp.d + '" stroke="#fffdf0" stroke-width="3.2" stroke-dasharray="1.5 21"/>');
    out.push('</g>');

    // 方向箭头（只在岛与岛之间的空隙里；第 6 段会被第 7 岛遮住，跳过）
    for (var i = 0; i < sp.segs.length - 1; i++) {
      var seg = sp.segs[i];
      var p = bezPoint(seg, 0.5);
      var tan = bezTangent(seg, 0.5);
      var ang = Math.atan2(tan[1], tan[0]) * 180 / Math.PI;
      out.push('<g transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ') rotate(' + n(ang) + ')">' +
        '<path d="M-4.6 -6 L5 0 L-4.6 6" fill="none" stroke="#7a481b" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M-4.6 -6 L5 0 L-4.6 6" fill="none" stroke="#fff7d0" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>');
    }

    // 沿路光点
    var motes = [
      [146, 254, 5.2, 0.4], [198, 214, 4.2, 1.6], [318, 196, 4.8, 0.8], [352, 262, 4.4, 2.1],
      [470, 284, 4.6, 1.2], [512, 204, 4.8, 0.3], [540, 262, 4.0, 1.9], [668, 262, 5.0, 0.6],
      [686, 198, 4.2, 2.4], [804, 268, 4.4, 1.4], [842, 198, 4.8, 0.9], [952, 208, 5.0, 0.2],
      [986, 170, 4.0, 1.7], [1008, 300, 4.2, 2.2], [1132, 172, 5.0, 1.0], [1114, 268, 4.2, 0.5]
    ];
    for (var m = 0; m < motes.length; m++) {
      var mo = motes[m];
      out.push(sparkle(mo[0], mo[1], mo[2], m % 2 ? '#fff7c8' : '#ffffff', 'aoki-map-tw', mo[3], 0.95));
    }
    return out.join('\n');
  }

  // ---------------------------------------------------------------------------
  // 世界地图：章节旗标（奶油金边小旗 + 圆章）
  // ---------------------------------------------------------------------------

  function mapFlagHtml(c, i) {
    var nd = NODES[i];
    var cx = nd.cx;
    var top = nd.flagY;
    var x = cx - 74;
    var w = 148;
    var h = 56;
    var st = c.status;
    var seal = st === 'current' ? 'url(#aqm-seal-current)' : (st === 'passed' ? 'url(#aqm-seal-passed)' : 'url(#aqm-seal-locked)');
    var ink = st === 'current' ? '#c05a1c' : (st === 'passed' ? '#1c8557' : '#6d7b94');
    var barColor = st === 'current' ? '#ff9a3d' : (st === 'passed' ? '#3fbb7c' : '#a9b4c9');
    var stateText = st === 'current' ? '当前章节' : (st === 'passed' ? '已通过' : '未解锁');
    var ratio = c.total > 0 ? clamp(c.done / c.total, 0, 1) : 0;
    var fillW = 21 * ratio;
    var sy = top + 28;
    var sealX = cx - 55;
    var parts = [];

    if (nd.flagAbove) {
      parts.push('<path d="M' + n(cx - 9) + ' ' + n(top + 54) + ' L' + n(cx) + ' ' + n(top + 66) + ' L' + n(cx + 9) + ' ' + n(top + 54) + ' Z" fill="url(#aqm-flag-bg)" stroke="#6b3f17" stroke-width="3" stroke-linejoin="round"/>');
      parts.push('<circle cx="' + n(cx) + '" cy="' + n(top + 74) + '" r="4.2" fill="#ffe27a" stroke="#a3621f" stroke-width="1.8"/>');
      parts.push('<circle cx="' + n(cx) + '" cy="' + n(top + 74) + '" r="1.6" fill="#fffbe6"/>');
    } else {
      parts.push('<path d="M' + n(cx - 9) + ' ' + n(top + 2) + ' L' + n(cx) + ' ' + n(top - 10) + ' L' + n(cx + 9) + ' ' + n(top + 2) + ' Z" fill="url(#aqm-flag-bg)" stroke="#6b3f17" stroke-width="3" stroke-linejoin="round"/>');
      parts.push('<circle cx="' + n(cx) + '" cy="' + n(top - 17) + '" r="4.2" fill="#ffe27a" stroke="#a3621f" stroke-width="1.8"/>');
      parts.push('<circle cx="' + n(cx) + '" cy="' + n(top - 17) + '" r="1.6" fill="#fffbe6"/>');
    }

    // 旗面
    parts.push('<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" rx="16" fill="url(#aqm-flag-bg)" stroke="#6b3f17" stroke-width="3.2"/>');
    parts.push('<rect x="' + (x + 4.2) + '" y="' + (top + 4.2) + '" width="' + (w - 8.4) + '" height="' + (h - 8.4) + '" rx="12.4" fill="none" stroke="#fffdf3" stroke-width="1.7" opacity=".95"/>');
    // 角落小星
    parts.push('<path d="' + starPath(4.2) + '" fill="#e9bd67" opacity=".85" transform="translate(' + n(cx + 61) + ' ' + n(top + 14) + ')"/>');
    parts.push('<path d="' + starPath(2.6) + '" fill="#e9bd67" opacity=".7" transform="translate(' + n(cx + 55) + ' ' + n(top + 23) + ')"/>');

    // 圆章
    if (st === 'current') {
      parts.push('<circle class="aoki-map-seal-pulse" cx="' + n(sealX) + '" cy="' + n(sy) + '" r="20" fill="none" stroke="#ffc15c" stroke-width="2.2"/>');
      parts.push('<circle class="aoki-map-seal-pulse is-late" cx="' + n(sealX) + '" cy="' + n(sy) + '" r="20" fill="none" stroke="#ffe08a" stroke-width="2.2"/>');
    }
    parts.push('<circle cx="' + n(sealX) + '" cy="' + n(sy) + '" r="18.6" fill="#5c3712"/>');
    parts.push('<circle cx="' + n(sealX) + '" cy="' + n(sy) + '" r="15.8" fill="' + seal + '" stroke="#fff7da" stroke-width="2"/>');
    parts.push('<ellipse cx="' + n(sealX - 5.5) + '" cy="' + n(sy - 7) + '" rx="7" ry="3.6" fill="#ffffff" opacity=".4" transform="rotate(-28 ' + n(sealX - 5.5) + ' ' + n(sy - 7) + ')"/>');
    parts.push('<text x="' + n(sealX) + '" y="' + n(sy + 6.6) + '" text-anchor="middle" font-size="18.5" font-weight="900" fill="#ffffff" stroke="#7a3f15" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke">' + c.id + '</text>');

    // 状态小徽记（圆章右上角）
    var bx = sealX + 13, by = sy - 15;
    if (st === 'passed') {
      parts.push('<circle cx="' + n(bx) + '" cy="' + n(by) + '" r="7.4" fill="#219a61" stroke="#fff7da" stroke-width="1.8"/>');
      parts.push('<path d="M' + n(bx - 3.2) + ' ' + n(by + 0.2) + ' L' + n(bx - 0.8) + ' ' + n(by + 2.7) + ' L' + n(bx + 3.4) + ' ' + n(by - 2.4) + '" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>');
    } else if (st === 'current') {
      parts.push('<circle cx="' + n(bx) + '" cy="' + n(by) + '" r="7.4" fill="#ff9f2e" stroke="#fff7da" stroke-width="1.8"/>');
      parts.push('<path d="' + starPath(4.6) + '" fill="#fffbe8" transform="translate(' + n(bx) + ' ' + n(by) + ')"/>');
    } else {
      parts.push('<circle cx="' + n(bx) + '" cy="' + n(by) + '" r="7.4" fill="#69778f" stroke="#fff7da" stroke-width="1.8"/>');
      parts.push('<rect x="' + n(bx - 3.4) + '" y="' + n(by - 0.6) + '" width="6.8" height="5" rx="1.4" fill="#fff7da"/>');
      parts.push('<path d="M' + n(bx - 2.2) + ' ' + n(by - 0.6) + ' V' + n(by - 2.2) + ' A 2.2 2.2 0 0 1 ' + n(bx + 2.2) + ' ' + n(by - 2.2) + ' V' + n(by - 0.6) + '" fill="none" stroke="#fff7da" stroke-width="1.5"/>');
    }

    // 文本
    parts.push('<text x="' + n(cx - 32) + '" y="' + n(top + 18.6) + '" font-size="12" font-weight="700" fill="#b0762c" letter-spacing="1.1">第' + c.id + '章</text>');
    parts.push('<text x="' + n(cx - 32) + '" y="' + n(top + 38.6) + '" font-size="21" font-weight="900" fill="#3b2310" letter-spacing="0.3">' + esc(c.name) + '</text>');

    // 进度条 + 数字 + 状态
    parts.push('<rect x="' + n(cx - 32) + '" y="' + n(top + 45.6) + '" width="21" height="5.4" rx="2.7" fill="#e8d4a6"/>');
    if (fillW > 0.3) {
      parts.push('<rect x="' + n(cx - 32) + '" y="' + n(top + 45.6) + '" width="' + n(fillW) + '" height="5.4" rx="2.7" fill="' + barColor + '"/>');
    }
    parts.push('<text x="' + n(cx - 8.5) + '" y="' + n(top + 51.8) + '" font-size="11.8" font-weight="800" fill="#6b4318">' + c.done + '/' + c.total + '</text>');
    parts.push('<text x="' + n(cx + 66.5) + '" y="' + n(top + 51.8) + '" text-anchor="end" font-size="10.8" font-weight="800" fill="' + ink + '" letter-spacing="0.2">' + stateText + '</text>');

    // 焦点提示框
    parts.push('<rect class="aoki-map-focus" x="' + (x - 4) + '" y="' + (top - 4) + '" width="' + (w + 8) + '" height="' + (h + 8) + '" rx="19" fill="none" stroke="#fff6c8" stroke-width="3" stroke-dasharray="7 5"/>');

    var inner = '<g class="aoki-map-flag is-' + st + '" filter="url(#aqm-flagShadow)">' + parts.join('') + '</g>';

    // 当前章节：旗标上方的小星光
    if (st === 'current') {
      inner += '<g transform="translate(' + n(cx + 67) + ' ' + n(top - 7) + ')"><g class="aoki-map-bob">' +
        '<path d="' + starPath(8.4) + '" fill="#fff2a8" stroke="#b97b1f" stroke-width="1.6"/>' +
        '<path d="' + starPath(4) + '" fill="#ffffff"/>' +
        '</g></g>';
    }
    return inner;
  }

  // ---------------------------------------------------------------------------
  // 世界地图：七座主题浮空岛（全部原创手绘路径，坐标以岛屿草坡中心为原点）
  // ---------------------------------------------------------------------------

  function rayBurst(cx, cy, r0, r1, count, color, width, offset) {
    var s = '';
    for (var i = 0; i < count; i++) {
      var a = (i * 360 / count + (offset || 0)) * Math.PI / 180;
      s += '<path d="M' + n(cx + Math.cos(a) * r0) + ' ' + n(cy + Math.sin(a) * r0) + ' L' + n(cx + Math.cos(a) * r1) + ' ' + n(cy + Math.sin(a) * r1) + '" stroke="' + (color || '#ffe17c') + '" stroke-width="' + n(width || 4) + '" stroke-linecap="round"/>';
    }
    return s;
  }

  function starPath5(r, innerRatio) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var rad = i % 2 === 0 ? r : r * (innerRatio || 0.46);
      var a = (i * 36 - 90) * Math.PI / 180;
      pts.push(n(Math.cos(a) * rad) + ' ' + n(Math.sin(a) * rad));
    }
    return 'M' + pts.join(' L') + ' Z';
  }

  function star(x, y, r, fill, rot) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (rot ? ' rotate(' + n(rot) + ')' : '') + '"><path d="' + starPath(r) + '" fill="' + (fill || '#fff3a8') + '"/></g>';
  }

  // ---------------- 第 1 章 · 初火原野 ----------------
  function island1() {
    var puffs = [[-49, -27, 19], [-33, -42, 24], [-16, -30, 19], [-31, -15, 21]];
    var out = '';
    for (var i = 0; i < puffs.length; i++) out += '<circle cx="' + puffs[i][0] + '" cy="' + puffs[i][1] + '" r="' + puffs[i][2] + '"/>';
    var canopy = '<g fill="#2e6c2c" stroke="#2e6c2c" stroke-width="7">' + out + '</g>' +
      '<g fill="#66c948">' + out + '</g>' +
      '<circle cx="-38" cy="-37" r="14" fill="#8adf57"/>' +
      '<circle cx="-23" cy="-29" r="11" fill="#8adf57"/>' +
      '<ellipse cx="-44" cy="-36" rx="8" ry="5" fill="#c4f58a" opacity=".85" transform="rotate(-28 -44 -36)"/>' +
      '<ellipse cx="-30" cy="-48" rx="7" ry="4" fill="#c4f58a" opacity=".7" transform="rotate(-20 -30 -48)"/>';
    return `
  <g class="aoki-map-isle aoki-map-isle-1">
    <ellipse cx="-4" cy="2" rx="158" ry="110" fill="url(#aqm-g1-glow)"/>
    <!-- 暖橙日出 -->
    <g class="aoki-map-sunrise">
      ${rayBurst(4, -38, 32, 42, 12, '#ffd873', 3.2, -90)}
      <circle cx="4" cy="-38" r="34" fill="#ffe58a" opacity=".5"/>
      <circle cx="4" cy="-38" r="27" fill="url(#aqm-g1-sun)" stroke="#f2a13c" stroke-width="3"/>
      <circle cx="4" cy="-38" r="20" fill="none" stroke="#fffbe0" stroke-width="2" opacity=".7"/>
    </g>
    <!-- 远处的小火山 -->
    <g class="aoki-map-volcano">
      <path d="M38 2 C42 -12 50 -21 58 -31 C64 -22 70 -10 78 2 Z" fill="#f0a25f" stroke="#8c4a2a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M51 -20 C55 -25 58 -27 59 -30 C62 -26 64 -22 66 -17 C62 -19 57 -18 51 -20 Z" fill="#ffd36a"/>
      <circle cx="64" cy="-38" r="5" fill="#fff7e0" opacity=".85"/>
      <circle cx="72" cy="-46" r="3.4" fill="#fff7e0" opacity=".6"/>
      <circle cx="58" cy="-45" r="2.6" fill="#fff7e0" opacity=".55"/>
    </g>
    <!-- 浮空岩 -->
    <path d="M-58 24 C-66 36 -58 48 -46 54 L-38 66 C-34 76 -22 74 -20 63 L-12 76 C-6 88 8 86 11 73 L21 78 C32 84 42 72 39 61 L49 55 C60 48 64 36 56 24 Z" fill="url(#aqm-g1-rock)" stroke="#5a3319" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-50 28 C-54 40 -44 46 -36 52 L-26 64 L-16 56 L-24 36 L-30 30 Z" fill="#f0b572" opacity=".55"/>
    <path d="M22 30 L49 28 C56 38 50 48 42 52 L33 66 L25 56 Z" fill="#6c3a1f" opacity=".5"/>
    <path d="M-30 46 q 12 7 24 1 M-16 59 q 10 6 20 2 M16 50 q 10 4 20 -2 M28 62 q 6 3 10 0" fill="none" stroke="#7f4a24" stroke-width="2" stroke-linecap="round" opacity=".65"/>
    <path d="M-30 64 q -5 9 1 16 q 3 5 -1 9 M31 66 q 5 8 0 15 M-8 74 q 2 7 -2 12" fill="none" stroke="#7a4923" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="-29" cy="89" rx="4.5" ry="2.8" fill="#7fcf49" stroke="#3e6d20" stroke-width="1.6" transform="rotate(28 -29 89)"/>
    <ellipse cx="27" cy="84" rx="4" ry="2.5" fill="#7fcf49" stroke="#3e6d20" stroke-width="1.6" transform="rotate(-25 27 84)"/>
    <!-- 草坡 -->
    <path d="M-68 8 C-72 -10 -52 -24 -32 -21 C-24 -34 -4 -37 10 -26 C28 -33 50 -24 60 -8 C70 2 68 15 56 22 L44 30 L-48 30 C-60 25 -68 18 -68 8 Z" fill="url(#aqm-g1-grass)" stroke="#3e6d20" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-53 -9 C-45 -20 -29 -23 -18 -17 C-29 -15 -41 -8 -48 1 Z" fill="#e6ff9a" opacity=".7"/>
    <path d="M18 -18 C28 -25 41 -21 49 -12 C40 -15 28 -13 19 -8 Z" fill="#d8ff8c" opacity=".55"/>
    <!-- 树 -->
    <g class="aoki-map-tree">
      <path d="M-36 9 C-38 -1 -37 -10 -33 -20 L-27 -20 C-26 -10 -25 0 -24 9 Z" fill="#b06a32" stroke="#5a3319" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-33 -4 q -8 -4 -11 -12 q 8 3 12 8 Z" fill="#b06a32" stroke="#5a3319" stroke-width="2.2" stroke-linejoin="round"/>
      ${canopy}
      <circle cx="-49" cy="-26" r="3.6" fill="#ffaf3c" stroke="#a5551d" stroke-width="1.2"/><circle cx="-50.2" cy="-27.2" r="1" fill="#fff3c4"/>
      <circle cx="-33" cy="-45" r="3.4" fill="#ffaf3c" stroke="#a5551d" stroke-width="1.2"/><circle cx="-34.2" cy="-46.2" r="1" fill="#fff3c4"/>
      <circle cx="-14" cy="-31" r="3.2" fill="#ffaf3c" stroke="#a5551d" stroke-width="1.2"/><circle cx="-15.2" cy="-32.2" r="1" fill="#fff3c4"/>
      <circle cx="-30" cy="-12" r="3.2" fill="#ffaf3c" stroke="#a5551d" stroke-width="1.2"/>
    </g>
    <!-- 篝火 -->
    <g class="aoki-map-campfire">
      <ellipse cx="24" cy="0" rx="38" ry="32" fill="url(#aqm-g1-fireglow)"/>
      <ellipse cx="14" cy="10" rx="6" ry="4.4" fill="#c8b6a0" stroke="#6b4a33" stroke-width="2"/>
      <ellipse cx="24" cy="13" rx="7" ry="4.6" fill="#d9c8b2" stroke="#6b4a33" stroke-width="2"/>
      <ellipse cx="35" cy="12" rx="6.4" ry="4.4" fill="#c8b6a0" stroke="#6b4a33" stroke-width="2"/>
      <ellipse cx="42" cy="7" rx="5" ry="4" fill="#d9c8b2" stroke="#6b4a33" stroke-width="2"/>
      <path d="M12 8 L 38 4" stroke="#5a3319" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M12 8 L 38 4" stroke="#9a5a2c" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M16 3 L 35 11" stroke="#5a3319" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M16 3 L 35 11" stroke="#b06a32" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M24 -36 C 36 -25 40 -11 32 -1 C 28 5 20 5 17 -1 C 10 -10 14 -20 20 -24 C 20 -29 22 -33 24 -36 Z" fill="#ff7c2e" stroke="#a13c1a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M24 -23 C 32 -14 33 -5 28 1 C 24 5 19 2 18 -2 C 16 -10 21 -15 24 -23 Z" fill="#ffc43d"/>
      <path d="M24 -12 C 28 -8 29 -2 25 0.5 C 22 2.5 20 -1 20 -4 C 20 -8 22 -10 24 -12 Z" fill="#fff4a8"/>
      <circle cx="17" cy="-32" r="2.2" fill="#ffe37a"/><circle cx="34" cy="-34" r="1.8" fill="#ffd15c"/><circle cx="27" cy="-43" r="1.6" fill="#fff0a8"/>
    </g>
    <!-- 草丛、花与蘑菇 -->
    <g fill="none" stroke="#3e8a2c" stroke-width="2.2" stroke-linecap="round">
      <path d="M-56 4 q -2 -6 -5 -8 M-56 4 q 0 -7 2 -10 M-56 4 q 3 -5 6 -6"/>
      <path d="M-9 12 q -2 -5 -4 -7 M-9 12 q 0 -6 2 -8 M-9 12 q 3 -4 5 -5"/>
      <path d="M47 10 q -2 -5 -5 -7 M47 10 q 0 -6 2 -8 M47 10 q 3 -4 6 -5"/>
      <path d="M6 18 q -2 -4 -4 -6 M6 18 q 0 -5 2 -7 M6 18 q 3 -4 5 -4"/>
    </g>
    <g>
      <circle cx="-62" cy="14" r="4.6" fill="#fff5cf" stroke="#d9a63f" stroke-width="1.2"/><circle cx="-62" cy="14" r="1.8" fill="#ff9f3d"/>
      <circle cx="44" cy="17" r="4.4" fill="#fff5cf" stroke="#d9a63f" stroke-width="1.2"/><circle cx="44" cy="17" r="1.7" fill="#ff9f3d"/>
      <circle cx="12" cy="21" r="4" fill="#ffd7e2" stroke="#d77c8f" stroke-width="1.2"/><circle cx="12" cy="21" r="1.6" fill="#fff3a8"/>
      <circle cx="-18" cy="22" r="3.8" fill="#fff5cf" stroke="#d9a63f" stroke-width="1.2"/><circle cx="-18" cy="22" r="1.5" fill="#ff9f3d"/>
    </g>
    <g>
      <rect x="-54" y="13" width="4" height="8" rx="2" fill="#fff1d6" stroke="#8d5a30" stroke-width="1.6"/>
      <path d="M-61 14 C-61 5 -46 5 -46 14 Z" fill="#ff7a6a" stroke="#8d3a2a" stroke-width="2"/>
      <circle cx="-57" cy="10.5" r="1.5" fill="#fff6e8"/><circle cx="-51" cy="12" r="1.4" fill="#fff6e8"/>
      <circle cx="52" cy="5" r="8" fill="#63c548" stroke="#2e6c2c" stroke-width="2.6"/><circle cx="57" cy="2" r="6" fill="#7fd253" stroke="#2e6c2c" stroke-width="2.6"/>
    </g>
    <!-- 浮石 -->
    <g class="aoki-map-floatrocks">
      <path d="M-86 46 C-90 54 -84 61 -76 58 C-73 64 -65 61 -65 55 C-63 48 -72 42 -78 45 Z" fill="url(#aqm-g1-rock)" stroke="#5a3319" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-80 46 C-78 43 -74 43 -72 45 L-76 50 Z" fill="#8edb52"/>
      <path d="M68 64 C66 72 73 78 80 74 C85 80 93 76 91 69 C91 62 82 60 78 62 Z" fill="url(#aqm-g1-rock)" stroke="#5a3319" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="-70" cy="48" r="1.8" fill="#ffd977"/>
    </g>
    ${sparkle(-68, -58, 5, '#fff2a8', 'aoki-map-tw', 0.4)}
    ${sparkle(72, 40, 4.2, '#fff7d0', 'aoki-map-tw', 1.3)}
    ${sparkle(62, 34, 2.6, '#ffffff', 'aoki-map-tw', 2.1)}
    ${sparkle(-8, -74, 4, '#fff7d0', 'aoki-map-tw', 1.8)}
  </g>`;
  }

  // ---------------- 第 2 章 · 潮风峡湾 ----------------
  function island2() {
    return `
  <g class="aoki-map-isle aoki-map-isle-2">
    <ellipse cx="0" cy="2" rx="156" ry="108" fill="url(#aqm-g2-glow)"/>
    <!-- 浮空岩 -->
    <path d="M-58 22 C-66 36 -58 48 -46 54 L-38 68 C-32 78 -20 74 -18 64 L-8 78 C2 88 16 84 18 72 L30 76 C42 78 48 66 46 56 L56 50 C64 42 64 32 56 22 Z" fill="url(#aqm-g2-rock)" stroke="#0e3d59" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-50 28 C-56 40 -46 48 -38 54 L-28 66 L-18 58 L-26 38 L-32 30 Z" fill="#7fdcf2" opacity=".45"/>
    <path d="M22 30 L49 28 C56 38 50 50 42 54 L33 68 L26 58 Z" fill="#0b3552" opacity=".45"/>
    <path d="M-32 48 q 12 7 24 1 M-20 62 q 12 6 24 1 M18 52 q 8 4 18 -1 M26 66 q 7 4 12 0" fill="none" stroke="#0e4566" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <path d="M-40 55 q -4 9 0 14 M33 68 q 4 6 1 12 M-2 84 q 2 5 -1 9" fill="none" stroke="#0e4566" stroke-width="2.4" stroke-linecap="round"/>
    <!-- 草坡 -->
    <path d="M-64 8 C-68 -8 -50 -22 -30 -21 C-16 -31 10 -30 24 -21 C40 -29 60 -18 64 -4 C69 8 58 22 44 26 L-46 26 C-58 24 -65 17 -64 8 Z" fill="url(#aqm-g2-ground)" stroke="#155b5c" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-54 -9 C-46 -19 -30 -21 -20 -16 C-30 -14 -42 -7 -48 2 Z" fill="#dcfff0" opacity=".65"/>
    <!-- 小沙滩 + 泻湖 -->
    <ellipse cx="-8" cy="11" rx="44" ry="16" fill="url(#aqm-g2-sand)" stroke="#b98738" stroke-width="2.6"/>
    <ellipse cx="-10" cy="9" rx="35" ry="12" fill="url(#aqm-g2-water)" stroke="#0f5e80" stroke-width="3"/>
    <path d="M-35 7 q 5 -4 10 0 q 5 4 10 0 M-20 12 q 5 -4 10 0 q 5 4 10 0 M-4 6 q 5 -4 10 0 q 5 4 10 0 M-28 14 q 4 -3 8 0" fill="none" stroke="#e6fdff" stroke-width="2.1" stroke-linecap="round" opacity=".9"/>
    <ellipse cx="-24" cy="5" rx="10" ry="2.8" fill="#ffffff" opacity=".35"/>
    <!-- 瀑布 -->
    <g class="aoki-map-waterfall">
      <path d="M-27 14 C-28 28 -25 42 -23 58 L-8 60 C-6 44 -3 28 -1 14 Z" fill="url(#aqm-g2-fall)" stroke="#0f5e80" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M-20 20 C-21 32 -19 44 -17 56 M-10 20 C-10 34 -9 46 -8 58" stroke="#ffffff" stroke-width="2.4" opacity=".8" fill="none" stroke-linecap="round"/>
      <ellipse cx="-26" cy="61" rx="9" ry="5" fill="#ffffff" stroke="#7fdcef" stroke-width="2"/>
      <ellipse cx="-9" cy="64" rx="10" ry="5" fill="#ffffff" stroke="#7fdcef" stroke-width="2"/>
      <circle cx="-34" cy="56" r="2.4" fill="#ffffff"/><circle cx="2" cy="58" r="2" fill="#ffffff"/><circle cx="-19" cy="53" r="2.2" fill="#eaffff"/>
    </g>
    <!-- 灯塔 -->
    <g class="aoki-map-lighthouse">
      <circle cx="48" cy="-56" r="34" fill="url(#aqm-g2-lampglow)"/>
      <path d="M48 -56 L 4 -82 L 4 -42 Z" fill="#fff3a6" opacity=".26"/>
      <path d="M48 -56 L 92 -78 L 92 -38 Z" fill="#fff3a6" opacity=".2"/>
      <ellipse cx="48" cy="10" rx="19" ry="7.5" fill="#7bdcae" stroke="#155b5c" stroke-width="2.8"/>
      <path d="M37 10 L41.5 -46 L54.5 -46 L59 10 Z" fill="#fff8e8"/>
      <g clip-path="url(#aqm-g2-tower)">
        <rect x="32" y="-6" width="32" height="10" fill="#ff7c6e"/>
        <rect x="32" y="-27" width="32" height="9" fill="#ff7c6e"/>
        <rect x="32" y="5" width="32" height="7" fill="#ff7c6e"/>
      </g>
      <path d="M37 10 L41.5 -46 L54.5 -46 L59 10 Z" fill="none" stroke="#26556f" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M44 10 L44 3 A4 4 0 0 1 52 3 L52 10 Z" fill="#2a5874"/>
      <rect x="45.5" y="-40" width="5.5" height="8" rx="2.6" fill="#2a5874"/>
      <rect x="35" y="-53" width="26" height="7" rx="3" fill="#ffd15c" stroke="#26556f" stroke-width="2.8"/>
      <rect x="41" y="-64" width="14" height="12" rx="2" fill="url(#aqm-g2-lamp)" stroke="#26556f" stroke-width="2.8"/>
      <path d="M48 -64 V -52 M41 -58 H 55" stroke="#26556f" stroke-width="1.8"/>
      <path d="M38 -64 C 38 -76 58 -76 58 -64 Z" fill="#ff7c6e" stroke="#26556f" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M48 -72 V -82" stroke="#26556f" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M48 -81 L 60 -78 L 48 -74 Z" fill="#ffd15c" stroke="#26556f" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="48" cy="-73" r="2.6" fill="#ffe27a" stroke="#26556f" stroke-width="1.4"/>
    </g>
    <!-- 椰树 -->
    <g class="aoki-map-palm">
      <path d="M-44 11 C-46 -2 -42 -13 -36 -21" fill="none" stroke="#4a2a1a" stroke-width="7" stroke-linecap="round"/>
      <path d="M-44 11 C-46 -2 -42 -13 -36 -21" fill="none" stroke="#b9763f" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M-36 -21 C-50 -32 -60 -28 -66 -17 C-53 -21 -44 -18 -36 -21 Z" fill="#38c69a" stroke="#0f5e5c" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-36 -21 C-28 -36 -14 -38 -2 -30 C-16 -30 -26 -26 -36 -21 Z" fill="#4bd9aa" stroke="#0f5e5c" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-36 -21 C-46 -40 -38 -50 -28 -52 C-32 -42 -32 -30 -36 -21 Z" fill="#2fb58c" stroke="#0f5e5c" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-36 -21 C-22 -18 -14 -10 -12 0 C-20 -8 -28 -13 -36 -21 Z" fill="#38c69a" stroke="#0f5e5c" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="-39" cy="-18" r="3.4" fill="#8a5a2a" stroke="#4a2a1a" stroke-width="1.6"/><circle cx="-33" cy="-17" r="3.2" fill="#a86a32" stroke="#4a2a1a" stroke-width="1.6"/>
    </g>
    <!-- 帆船 -->
    <g class="aoki-map-sailboat" transform="translate(5 0) scale(0.95)">
      <path d="M-11 4 L 12 4 L 8 10 L -6 10 Z" fill="#ff8a6a" stroke="#7c3527" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M0 3 L 0 -14" stroke="#5b351f" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M1.4 -14 C 9 -9 13 -3 14 2 L 1.4 2 Z" fill="#fffdf4" stroke="#26556f" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-1.2 -10 C -6 -6 -9 -2 -10 2 L -1.2 2 Z" fill="#ffe6b0" stroke="#26556f" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M1.4 -8 L 9 -2 L 1.4 -2 Z" fill="#ff8a6a" opacity=".85"/>
      <path d="M-14 13 q 6 -3 12 0 q 6 3 12 0" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>
    </g>
    <!-- 贝壳、海星与浪花 -->
    <g class="aoki-map-shells">
      <path d="${starPath5(6.5, 0.46)}" fill="#ff9bb0" stroke="#a8425b" stroke-width="1.8" transform="translate(-42 19) rotate(12)"/>
      <circle cx="-42" cy="19" r="1.5" fill="#ffe7c4"/>
      <path d="M19 17 C 19 12 28 12 28 17 C 28 21 22 22 19 22 Z" fill="#ffe0c2" stroke="#a86a3c" stroke-width="1.8" transform="rotate(10 23 18)"/>
      <path d="M22 14 V 21 M25 14 V 20" stroke="#d29a63" stroke-width="1.4"/>
      <path d="M33 21 q 3 -6 7 -1" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="aoki-map-waves" fill="#9ff2ff" stroke="#19749a" stroke-width="2.4" stroke-linejoin="round">
      <path d="M-76 34 C-73 24 -62 22 -55 30 C-60 28 -66 30 -67 36 C-69 42 -77 42 -76 34 Z"/>
      <path d="M64 46 C 67 38 77 36 83 43 C 78 42 73 44 73 49 C 72 54 64 53 64 46 Z"/>
    </g>
    <!-- 浮石与气泡 -->
    <g class="aoki-map-floatrocks">
      <path d="M70 66 C 68 74 75 80 82 76 C 87 82 95 77 93 70 C 92 63 83 61 79 63 Z" fill="url(#aqm-g2-rock)" stroke="#0e3d59" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-76 64 C -82 72 -76 80 -68 78 C -64 84 -55 80 -56 73 C -55 66 -64 60 -70 63 Z" fill="url(#aqm-g2-rock)" stroke="#0e3d59" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="86" cy="52" r="3" fill="none" stroke="#c8f8ff" stroke-width="1.8"/>
      <circle cx="92" cy="44" r="2" fill="none" stroke="#c8f8ff" stroke-width="1.6"/>
      <circle cx="-68" cy="54" r="2.4" fill="none" stroke="#c8f8ff" stroke-width="1.6"/>
    </g>
    ${bird(-10, -62, 0.7, '#ffffff')}
    ${bird(8, -70, 0.55, '#ffffff', true)}
    ${sparkle(-68, -34, 4.4, '#eaffff', 'aoki-map-tw', 0.7)}
    ${sparkle(72, -48, 4, '#fff7d0', 'aoki-map-tw', 1.6)}
    ${sparkle(-2, -84, 3.6, '#ffffff', 'aoki-map-tw', 2.3)}
  </g>`;
  }

  // ---------------- 第 3 章 · 暮影遗迹 ----------------
  function island3() {
    return `
  <g class="aoki-map-isle aoki-map-isle-3">
    <ellipse cx="4" cy="-6" rx="160" ry="116" fill="url(#aqm-g3-glow)"/>
    <!-- 淡金圆月 -->
    <g class="aoki-map-moon">
      <circle cx="-60" cy="-54" r="24" fill="#ffe9a0" opacity=".22"/>
      <circle cx="-60" cy="-54" r="15" fill="#fff0b4" stroke="#e6b85c" stroke-width="2.4"/>
      <circle cx="-65" cy="-58" r="3.4" fill="#f0cf86" opacity=".8"/>
      <circle cx="-56" cy="-49" r="2.4" fill="#f0cf86" opacity=".8"/>
      <circle cx="-53" cy="-59" r="1.6" fill="#f0cf86" opacity=".7"/>
    </g>
    <!-- 紫暮云（放在传送门上方，避免遮住第 2 章旗标） -->
    ${cloud(-28, -60, 0.5, { outline: '#7a5cc9', fill: '#c3a9f6', shade: '#9d82e2', opacity: 0.88, cls: 'aoki-map-cloud', delay: 3, dur: 29 })}
    <!-- 浮空岩 -->
    <path d="M-60 22 C-64 36 -56 48 -44 54 L-36 68 C-30 80 -18 76 -16 64 L-6 80 C2 90 16 86 18 72 L30 78 C42 80 48 68 46 56 L56 50 C64 42 64 32 56 22 Z" fill="url(#aqm-g3-rock)" stroke="#25153f" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-52 28 C-58 40 -48 48 -40 54 L-30 68 L-20 60 L-28 38 L-34 30 Z" fill="#c0a4f4" opacity=".45"/>
    <path d="M22 30 L49 28 C56 38 50 50 42 54 L33 68 L26 58 Z" fill="#1a0c38" opacity=".45"/>
    <path d="M-34 46 l 8 8 l -4 9 l 10 6 M28 44 l -8 6 l 4 9 l -8 8 M-8 70 l 6 5 l -3 8" stroke="#ff8fe8" stroke-width="2.4" fill="none" stroke-linecap="round" filter="url(#aqm-glow)" opacity=".95"/>
    <path d="M-34 46 l 8 8 l -4 9 l 10 6 M28 44 l -8 6 l 4 9 l -8 8" stroke="#fff3ff" stroke-width="1" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M-40 56 q -4 8 0 14 M34 68 q 4 6 0 12" fill="none" stroke="#25153f" stroke-width="2.4" stroke-linecap="round"/>
    <!-- 暮色草坡 -->
    <path d="M-64 8 C-68 -8 -50 -22 -30 -20 C-16 -30 12 -30 26 -20 C44 -26 62 -14 62 0 C66 12 56 22 44 26 L-46 26 C-58 24 -65 17 -64 8 Z" fill="url(#aqm-g3-ground)" stroke="#2a1a4e" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-54 -9 C-46 -18 -31 -20 -21 -16 C-31 -14 -42 -8 -48 1 Z" fill="#e4d8ff" opacity=".5"/>
    <g fill="#d9ccff" opacity=".3">
      <rect x="-56" y="11" width="16" height="8" rx="3" transform="rotate(-8 -48 15)"/>
      <rect x="-36" y="16" width="15" height="7" rx="3" transform="rotate(5 -28 19)"/>
      <rect x="34" y="12" width="16" height="8" rx="3" transform="rotate(-6 42 16)"/>
      <rect x="48" y="18" width="12" height="6" rx="2.5" transform="rotate(8 54 21)"/>
      <rect x="-12" y="20" width="14" height="6" rx="2.5" transform="rotate(-3 -5 23)"/>
    </g>
    <!-- 光之传送门 -->
    <g class="aoki-map-portal">
      <ellipse cx="10" cy="-26" rx="42" ry="48" fill="url(#aqm-g3-portalGlow)" filter="url(#aqm-glow)"/>
      <path d="M-14 16 L-14 4 L 34 4 L 34 16 Z" fill="#8d7dcc" stroke="#2a1a4e" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-9 10 L-9 -40 A 19 21 0 0 1 29 -40 L 29 10" fill="none" stroke="#241440" stroke-width="15" stroke-linecap="round"/>
      <path d="M-9 10 L-9 -40 A 19 21 0 0 1 29 -40 L 29 10" fill="none" stroke="#ffd76a" stroke-width="9" stroke-linecap="round"/>
      <path d="M-9 10 L-9 -40 A 19 21 0 0 1 29 -40 L 29 10" fill="none" stroke="#fff6c8" stroke-width="3" stroke-linecap="round"/>
      <circle cx="-9" cy="-18" r="2.6" fill="#8b6bff" stroke="#2a1a4e" stroke-width="1.2"/>
      <circle cx="10" cy="-61.5" r="3" fill="#8b6bff" stroke="#2a1a4e" stroke-width="1.2"/>
      <circle cx="29" cy="-18" r="2.6" fill="#8b6bff" stroke="#2a1a4e" stroke-width="1.2"/>
      <path d="M-3 10 L-3 -39 A 13 15 0 0 1 23 -39 L 23 10 Z" fill="url(#aqm-g3-portal)"/>
      <ellipse cx="10" cy="-26" rx="8" ry="15" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".55" transform="rotate(20 10 -26)"/>
      <path d="M3 -6 C 9 -16 16 -8 14 -22 C 12 -36 5 -42 9 -50" stroke="#ffffff" stroke-width="2.2" fill="none" opacity=".8" stroke-linecap="round"/>
      ${sparkle(4, -36, 3.6, '#ffffff', 'aoki-map-tw', 0.5, 0.95)}
      ${sparkle(17, -20, 2.8, '#ffffff', 'aoki-map-tw', 1.5, 0.9)}
      ${sparkle(12, -48, 2.4, '#fff7c8', 'aoki-map-tw', 2.3, 0.9)}
      <circle cx="10" cy="-8" r="5" fill="#ffffff" opacity=".45"/>
    </g>
    <!-- 断柱（左） -->
    <g class="aoki-map-columns">
      <rect x="-51" y="9" width="22" height="7" rx="3" fill="url(#aqm-g3-stone)" stroke="#2a1a4e" stroke-width="2.6"/>
      <path d="M-48 -34 L-34 -34 L-34 9 L-48 9 Z" fill="url(#aqm-g3-stone)" stroke="#2a1a4e" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-44.5 -33 V 8 M-41 -33 V 8 M-37.5 -33 V 8" stroke="#8f7dcc" stroke-width="1.6" opacity=".8"/>
      <path d="M-53 -42 L-29 -42 L-29 -34 L-53 -34 Z" fill="url(#aqm-g3-stone)" stroke="#2a1a4e" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-51 -39 H -31" stroke="#fff6dc" stroke-width="2" opacity=".7"/>
      <path d="M-39 -34 L-23 -30 L-19 -24 L-28 -25 L-34 -30 Z" fill="#5b3a9a" stroke="#2a1a4e" stroke-width="2.4" stroke-linejoin="round" transform="translate(0 30)"/>
    </g>
    <!-- 倒下的石鼓 + 紫水晶（左下） -->
    <g class="aoki-map-crystal-cluster">
      <ellipse cx="-56" cy="34" rx="28" ry="14" fill="#c483ff" opacity=".35" filter="url(#aqm-glow)"/>
      <path d="M-67 32 L-72 8 L-66 -8 L-59 8 L-60 32 Z" fill="url(#aqm-g3-crystal)" stroke="#2b1650" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M-60 32 L-55 16 L-50 4 L-46 18 L-47 32 Z" fill="url(#aqm-g3-crystal)" stroke="#2b1650" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-72 32 L-80 20 L-82 8 L-74 16 L-70 32 Z" fill="url(#aqm-g3-crystal)" stroke="#2b1650" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-67 28 L-69 6 M-57 28 L-52 12" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".65"/>
      <ellipse cx="-58" cy="36" rx="20" ry="6" fill="url(#aqm-g3-stone)" stroke="#2a1a4e" stroke-width="2.6"/>
    </g>
    <!-- 枯树 + 断墙（右） -->
    <g class="aoki-map-deadtree">
      <path d="M44 12 C 42 2 46 -8 42 -18 C 40 -26 44 -32 50 -38" fill="none" stroke="#1f1038" stroke-width="6.2" stroke-linecap="round"/>
      <path d="M43 -14 C 35 -20 32 -28 28 -32 M43 -24 C 50 -28 57 -35 59 -42 M42 -31 C 38 -39 37 -45 38 -50" fill="none" stroke="#1f1038" stroke-width="4" stroke-linecap="round"/>
      <path d="M43 -14 C 35 -20 32 -28 28 -32 M43 -24 C 50 -28 57 -35 59 -42" fill="none" stroke="#705a9a" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
      <path d="M44 12 C 42 2 46 -8 42 -18 C 40 -26 44 -32 50 -38" fill="none" stroke="#6b5590" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
      <circle cx="28" cy="-32" r="3.2" fill="#ffd76a" filter="url(#aqm-glow)"/><circle cx="28" cy="-32" r="1.6" fill="#fffbe6"/>
      <circle cx="59" cy="-42" r="3" fill="#ff9be8" filter="url(#aqm-glow)"/><circle cx="59" cy="-42" r="1.5" fill="#fff0fb"/>
      <circle cx="38" cy="-50" r="2.4" fill="#9ff6ff" filter="url(#aqm-glow)"/><circle cx="38" cy="-50" r="1.2" fill="#ffffff"/>
    </g>
    <g class="aoki-map-ruin-wall">
      <path d="M54 20 L 54 4 L 59 -2 L 64 4 L 68 -3 L 73 3 L 73 20 Z" fill="url(#aqm-g3-stone)" stroke="#2a1a4e" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M59 7 H 69 M57 13 H 71" stroke="#8f7dcc" stroke-width="1.6" opacity=".8"/>
      <rect x="47" y="19" width="31" height="6" rx="2.6" fill="#6a51ad" stroke="#2a1a4e" stroke-width="2.4"/>
    </g>
    <!-- 右侧小水晶 -->
    <g class="aoki-map-crystal-cluster">
      <path d="M62 30 L 58 14 L 62 4 L 66 14 L 66 30 Z" fill="url(#aqm-g3-crystal)" stroke="#2b1650" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M66 30 L 71 20 L 74 12 L 77 21 L 75 30 Z" fill="url(#aqm-g3-crystal)" stroke="#2b1650" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M62 26 L 61 12" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity=".65"/>
    </g>
    <!-- 浮石、光点 -->
    <g class="aoki-map-floatrocks">
      <path d="M-84 42 C -90 52 -82 60 -73 57 C -69 63 -60 59 -62 52 C -61 44 -72 38 -78 42 Z" fill="url(#aqm-g3-rock)" stroke="#25153f" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M74 62 C 72 70 78 76 85 72 C 90 78 98 74 96 67 C 95 60 86 58 82 60 Z" fill="url(#aqm-g3-rock)" stroke="#25153f" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="-68" cy="46" r="2.6" fill="#ff9be8" filter="url(#aqm-glow)"/>
      <circle cx="92" cy="54" r="2.2" fill="#9ff6ff" filter="url(#aqm-glow)"/>
    </g>
    <circle cx="-22" cy="-52" r="3" fill="#ff9be8" opacity=".9" filter="url(#aqm-glow)"/>
    <circle cx="72" cy="-52" r="2.6" fill="#9ff6ff" opacity=".9" filter="url(#aqm-glow)"/>
    <circle cx="-42" cy="-26" r="2.2" fill="#fff0a8" opacity=".85"/>
    ${sparkle(-34, -50, 4.4, '#ffe9a0', 'aoki-map-tw', 0.9)}
    ${sparkle(70, -60, 4, '#ffd8fa', 'aoki-map-tw', 1.9)}
    ${sparkle(84, 6, 3.6, '#ffe9a0', 'aoki-map-tw', 0.4)}
  </g>`;
  }

  function pineTree(x, y, s) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(s) + ')">' +
      '<rect x="-3.4" y="2" width="6.8" height="12" rx="2" fill="#7a4a2c" stroke="#3c2a1f" stroke-width="2.2"/>' +
      '<path d="M0 -54 C 6 -44 12 -32 17 -24 L-17 -24 C-12 -32 -6 -44 0 -54 Z" fill="#2f9b98" stroke="#174c66" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<path d="M-12 -26 C -6 -29 6 -29 12 -26 C 8 -22 4 -23 0 -21 C -4 -23 -8 -22 -12 -26 Z" fill="#ffffff"/>' +
      '<path d="M0 -38 C 10 -28 17 -15 23 -6 L-23 -6 C-17 -15 -10 -28 0 -38 Z" fill="#3fb3a8" stroke="#174c66" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<path d="M-17 -8 C -9 -12 9 -12 17 -8 C 12 -3 6 -4 0 -2 C -6 -4 -12 -3 -17 -8 Z" fill="#ffffff"/>' +
      '<path d="M0 -22 C 11 -12 19 -1 25 8 L-25 8 C-19 -1 -11 -12 0 -22 Z" fill="#4fc2b3" stroke="#174c66" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<path d="M-19 6 C -10 1 10 1 19 6 C 13 11 6 10 0 11 C -6 10 -13 11 -19 6 Z" fill="#eafcff"/>' +
      '</g>';
  }

  // ---------------- 第 4 章 · 霜星高原 ----------------
  function island4() {
    return `
  <g class="aoki-map-isle aoki-map-isle-4">
    <ellipse cx="0" cy="-2" rx="168" ry="122" fill="url(#aqm-g4-glow)"/>
    <!-- 极光 -->
    <g class="aoki-map-aurora">
      <path d="M-102 -62 C -78 -102 -44 -76 -10 -94 C 22 -112 60 -100 102 -76" stroke="url(#aqm-g4-auroraA)" stroke-width="22" fill="none" stroke-linecap="round" opacity=".4" filter="url(#aqm-glow)"/>
      <path d="M-102 -62 C -78 -102 -44 -76 -10 -94 C 22 -112 60 -100 102 -76" stroke="url(#aqm-g4-auroraA)" stroke-width="13" fill="none" stroke-linecap="round" opacity=".92"/>
      <path d="M-94 -48 C -66 -84 -36 -60 -4 -78 C 26 -96 62 -84 98 -62" stroke="url(#aqm-g4-auroraB)" stroke-width="9" fill="none" stroke-linecap="round" opacity=".86"/>
      <path d="M-84 -82 C -56 -110 -26 -90 2 -104 C 28 -116 58 -108 84 -96" stroke="url(#aqm-g4-auroraC)" stroke-width="5" fill="none" stroke-linecap="round" opacity=".92"/>
    </g>
    ${sparkle(-62, -96, 3.2, '#ffffff', 'aoki-map-tw', 0.6, 0.95)}
    ${sparkle(-6, -108, 3.8, '#fff7c8', 'aoki-map-tw', 1.4, 0.95)}
    ${sparkle(54, -98, 2.8, '#ffffff', 'aoki-map-tw', 2.1, 0.9)}
    <!-- 雪峰 -->
    <g class="aoki-map-peaks">
      <path d="M-68 16 C -62 -2 -54 -20 -46 -42 C -38 -22 -30 -2 -22 16 Z" fill="url(#aqm-g4-peak)" stroke="#2b5c8e" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M-55 -24 C -52 -30 -49 -36 -46 -42 C -43 -36 -40 -29 -37 -24 C -41 -27 -44 -22 -48 -26 C -50 -23 -53 -23 -55 -24 Z" fill="#ffffff" stroke="#2b5c8e" stroke-width="2.4"/>
      <path d="M18 16 C 26 -4 35 -22 44 -44 C 52 -24 60 -4 68 16 Z" fill="url(#aqm-g4-peak)" stroke="#2b5c8e" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M34 -25 C 37 -31 41 -38 44 -44 C 47 -38 50 -31 53 -25 C 49 -28 46 -23 42 -27 C 39 -23 37 -25 34 -25 Z" fill="#ffffff" stroke="#2b5c8e" stroke-width="2.4"/>
      <path d="M-46 20 C -33 -8 -18 -48 0 -84 C 17 -52 33 -12 48 20 Z" fill="url(#aqm-g4-peak)" stroke="#2b5c8e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M0 -84 C 7 -68 14 -52 21 -36 C 13 -42 10 -32 3 -38 C 0 -34 -2 -34 -4 -38 C -11 -44 -14 -40 -19 -34 C -13 -52 -6 -68 0 -84 Z" fill="#ffffff" stroke="#2b5c8e" stroke-width="3"/>
      <path d="M0 -84 C 7 -70 15 -54 23 -38 C 29 -25 35 -12 40 -4 C 29 -11 21 -21 15 -32 C 11 -25 8 -17 6 -8 C 4 -25 2 -52 0 -84 Z" fill="#7fbde9" opacity=".6"/>
      <path d="M-31 -22 L -25 -33 L -19 -24 L -11 -37 M27 -30 L 32 -20 L 37 -28" fill="none" stroke="#82bfeb" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
    </g>
    <!-- 冰岩 -->
    <path d="M-58 22 C-64 36 -56 48 -44 54 L-36 66 C-30 76 -18 72 -16 62 L-8 74 C0 82 14 78 18 66 L30 72 C42 74 48 64 46 54 L56 48 C64 42 64 32 56 22 Z" fill="url(#aqm-g4-rock)" stroke="#28547d" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-50 28 C-56 40 -46 48 -38 54 L-28 64 L-18 58 L-26 38 L-32 30 Z" fill="#eafbff" opacity=".55"/>
    <path d="M24 30 L51 28 C58 38 52 48 44 54 L35 66 L28 58 Z" fill="#336a9c" opacity=".5"/>
    <path d="M-30 44 q 12 7 24 1 M-18 58 q 10 6 20 1 M20 48 q 8 4 18 -1" stroke="#2f6b9f" stroke-width="2" fill="none" stroke-linecap="round" opacity=".65"/>
    <path d="M-38 53 L-35 68 L-31 55 Z M-20 62 L-17 77 L-13 64 Z M8 67 L11 81 L15 67 Z M30 64 L33 77 L36 62 Z" fill="url(#aqm-g4-ice)" stroke="#2f6a9a" stroke-width="2.1" stroke-linejoin="round"/>
    <!-- 雪地 -->
    <path d="M-66 8 C-70 -10 -52 -24 -32 -22 C-18 -32 12 -32 28 -22 C46 -28 64 -16 64 0 C68 12 57 23 44 26 L-46 26 C-58 24 -67 17 -66 8 Z" fill="url(#aqm-g4-snow)" stroke="#2b5c8e" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-54 -10 C-46 -20 -30 -22 -20 -17 C-30 -15 -42 -8 -48 2 Z" fill="#ffffff" opacity=".95"/>
    <ellipse cx="-34" cy="20" rx="22" ry="5" fill="#bfe8fc" opacity=".65"/>
    <ellipse cx="38" cy="21" rx="18" ry="4.6" fill="#bfe8fc" opacity=".6"/>
    <!-- 松树 -->
    ${pineTree(-48, 14, 0.68)}
    ${pineTree(-28, 25, 0.4)}
    ${pineTree(52, 14, 0.64)}
    <!-- 冰湖 -->
    <ellipse cx="-2" cy="17" rx="17" ry="5.6" fill="#9ee9ff" stroke="#2f6a9a" stroke-width="2.4"/>
    <path d="M-10 16 h 7 M-2 19 h 9 M-7 13 h 4" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>
    <!-- 冰晶 -->
    <g class="aoki-map-icecrystal">
      <ellipse cx="16" cy="4" rx="19" ry="14" fill="#c8f8ff" opacity=".45" filter="url(#aqm-glow)"/>
      <path d="M16 13 L 11 -8 L 16 -25 L 21 -8 Z" fill="url(#aqm-g4-ice)" stroke="#2467a0" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M21 14 L 26 0 L 31 -10 L 33 3 L 30 14 Z" fill="url(#aqm-g4-ice)" stroke="#2467a0" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M11 14 L 5 4 L 3 -6 L 9 2 L 13 14 Z" fill="url(#aqm-g4-ice)" stroke="#2467a0" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M16 9 L 15 -7 M28 9 L 29 -1" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>
    </g>
    <!-- 漂浮冰块 -->
    <g class="aoki-map-floatrocks">
      <path d="M-82 44 L -76 36 L -66 40 L -62 50 L -70 58 L -80 54 Z" fill="url(#aqm-g4-rock)" stroke="#28547d" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-78 38 L -72 36 L -66 40 L -70 43 Z" fill="#ffffff"/>
      <path d="M74 56 L 80 47 L 90 51 L 93 61 L 84 68 L 76 64 Z" fill="url(#aqm-g4-rock)" stroke="#28547d" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M78 49 L 84 47 L 90 51 L 85 54 Z" fill="#ffffff"/>
    </g>
    ${sparkle(-66, -30, 3.8, '#ffffff', 'aoki-map-tw', 0.5)}
    ${sparkle(74, -40, 4.2, '#fff7c8', 'aoki-map-tw', 1.5)}
    ${sparkle(64, 42, 3.2, '#ffffff', 'aoki-map-tw', 2.4)}
    ${sparkle(-46, 44, 3, '#eaffff', 'aoki-map-tw', 0.9)}
    <circle cx="-70" cy="10" r="1.8" fill="#ffffff" opacity=".8"/><circle cx="70" cy="-4" r="1.6" fill="#ffffff" opacity=".8"/><circle cx="46" cy="-34" r="1.4" fill="#ffffff" opacity=".8"/>
  </g>`;
  }

  // ---------------- 第 5 章 · 苍穹回廊 ----------------
  function island5() {
    return `
  <g class="aoki-map-isle aoki-map-isle-5">
    <ellipse cx="0" cy="-8" rx="164" ry="118" fill="url(#aqm-g5-glow)"/>
    <!-- 日轮 -->
    <g class="aoki-map-sunwheel">
      <circle cx="0" cy="-18" r="56" fill="#ffe9a8" opacity=".38" filter="url(#aqm-glow)"/>
      <g class="aoki-map-spin-slow">${rayBurst(0, -18, 40, 50, 16, '#ffd76a', 4, -90)}</g>
      <circle cx="0" cy="-18" r="35" fill="none" stroke="#ffd15c" stroke-width="5"/>
      <circle cx="0" cy="-18" r="29" fill="url(#aqm-g5-sun)" stroke="#e9a335" stroke-width="3"/>
      <circle cx="0" cy="-18" r="22" fill="none" stroke="#fffbe0" stroke-width="2" opacity=".75"/>
    </g>
    <!-- 金云岩基 -->
    <path d="M-56 22 C-64 36 -56 48 -44 54 L-34 68 C-28 80 -16 76 -14 64 L-4 80 C4 90 18 86 20 72 L32 76 C44 78 50 66 48 56 L58 48 C64 40 64 30 56 22 Z" fill="url(#aqm-g5-rock)" stroke="#6b471b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-48 28 C-54 40 -44 48 -36 54 L-26 66 L-16 58 L-24 38 L-30 30 Z" fill="#fff0c0" opacity=".6"/>
    <path d="M24 30 L51 28 C58 38 52 48 44 54 L35 68 L28 58 Z" fill="#8a5a24" opacity=".42"/>
    <path d="M-30 46 q 12 7 24 1 M-18 60 q 10 6 20 1 M20 50 q 8 4 18 -1" stroke="#b47c33" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M-22 68 l 5 10 l -3 6 M26 70 l -4 8 l 2 7" stroke="#ffd76a" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M0 60 l 5 6 l -5 7 l -5 -7 Z" fill="#66e2ff" stroke="#6b471b" stroke-width="1.8"/>
    <!-- 环绕的云 -->
    ${cloud(-54, 48, 0.62, { outline: '#9abfe9', fill: '#fffef8', shade: '#d9ecff', cls: 'aoki-map-cloud', delay: 4, dur: 30 })}
    ${cloud(56, 48, 0.66, { outline: '#9abfe9', fill: '#fffef8', shade: '#d9ecff', cls: 'aoki-map-cloud', delay: 7, dur: 32 })}
    ${cloud(-10, 68, 0.55, { outline: '#9cc4ee', fill: '#ffffff', shade: '#e0f0ff', cls: 'aoki-map-cloud', delay: 2, dur: 28 })}
    ${cloud(28, 70, 0.48, { outline: '#9cc4ee', fill: '#ffffff', shade: '#e0f0ff', cls: 'aoki-map-cloud', delay: 6, dur: 34 })}
    <!-- 云上石台 -->
    <path d="M-62 8 C-68 -8 -50 -22 -30 -20 C-16 -30 12 -30 28 -20 C46 -28 64 -16 64 -2 C68 10 58 22 44 26 L-46 26 C-58 24 -66 17 -62 8 Z" fill="url(#aqm-g5-marble)" stroke="#7a5220" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-52 -10 C-44 -20 -30 -22 -20 -17 C-30 -14 -42 -8 -48 1 Z" fill="#fffdf2" opacity=".95"/>
    <path d="M-54 20 C-28 30 28 30 54 20" fill="none" stroke="#f0c060" stroke-width="3" opacity=".85"/>
    <!-- 金顶神殿 -->
    <g class="aoki-map-temple">
      <rect x="-34" y="0" width="68" height="9" rx="4" fill="#fff2cc" stroke="#7a5220" stroke-width="3"/>
      <path d="M-17 -46 C-17 -62 17 -62 17 -46 Z" fill="url(#aqm-g5-gold)" stroke="#7a5220" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-9 -52 C-6 -58 4 -58 8 -53" fill="none" stroke="#fffbe0" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
      <path d="M0 -58 V -61" stroke="#7a5220" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="0" cy="-63" r="4" fill="url(#aqm-g5-gold)" stroke="#7a5220" stroke-width="2"/>
      <path d="M-31 -35 L 0 -50 L 31 -35 Z" fill="#fff1c4" stroke="#7a5220" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="0" cy="-40" r="4.6" fill="#ffd15c" stroke="#7a5220" stroke-width="1.8"/>
      <rect x="-29" y="-36" width="58" height="9" rx="3" fill="#ffe2a0" stroke="#7a5220" stroke-width="2.8"/>
      <path d="M-28 -32 H 28" stroke="#fff9e2" stroke-width="2" opacity=".8"/>
      <g fill="#fff8e2" stroke="#7a5220" stroke-width="2.2">
        <rect x="-25" y="-27" width="5.2" height="27" rx="1.6"/>
        <rect x="-14" y="-27" width="5.2" height="27" rx="1.6"/>
        <rect x="8.8" y="-27" width="5.2" height="27" rx="1.6"/>
        <rect x="19.8" y="-27" width="5.2" height="27" rx="1.6"/>
      </g>
      <g fill="#ffd76a" stroke="#7a5220" stroke-width="1.6">
        <rect x="-27.5" y="-29" width="10.2" height="4" rx="1.6"/>
        <rect x="-16.5" y="-29" width="10.2" height="4" rx="1.6"/>
        <rect x="6.3" y="-29" width="10.2" height="4" rx="1.6"/>
        <rect x="17.3" y="-29" width="10.2" height="4" rx="1.6"/>
      </g>
      <path d="M-6 3 L-6 -13 C-6 -24 6 -24 6 -13 L 6 3 Z" fill="url(#aqm-g5-door)" stroke="#7a5220" stroke-width="2.6"/>
      <circle cx="0" cy="-10" r="3" fill="#fffbe0"/>
      <path d="M-20 -8 L-20 -15 C-20 -20 -15 -20 -15 -15 L-15 -8 Z" fill="#7be8ff" stroke="#7a5220" stroke-width="1.6"/>
      <path d="M15 -8 L15 -15 C15 -20 20 -20 20 -15 L20 -8 Z" fill="#7be8ff" stroke="#7a5220" stroke-width="1.6"/>
      <path d="M-29 -35 v 11 l 4 -3 l 4 3 v -11 Z" fill="#58b8ff" stroke="#7a5220" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M21 -35 v 11 l 4 -3 l 4 3 v -11 Z" fill="#58b8ff" stroke="#7a5220" stroke-width="1.6" stroke-linejoin="round"/>
    </g>
    <!-- 云上石阶 -->
    <g class="aoki-map-steps">
      <rect x="-15" y="8" width="30" height="6" rx="2.6" fill="#fff6d8" stroke="#7a5220" stroke-width="2.4"/>
      <rect x="-19" y="13" width="38" height="6" rx="2.6" fill="#fff2cc" stroke="#7a5220" stroke-width="2.4"/>
      <rect x="-23" y="18" width="46" height="6" rx="2.6" fill="#ffeec2" stroke="#7a5220" stroke-width="2.4"/>
    </g>
    <!-- 浮空拱门 -->
    <g class="aoki-map-arch">
      <ellipse cx="56" cy="-8" rx="30" ry="32" fill="#fff3b0" opacity=".5" filter="url(#aqm-glow)"/>
      ${cloud(56, 24, 0.38, { outline: '#9cc4ee', fill: '#ffffff', shade: '#e0f0ff', opacity: 0.96 })}
      <path d="M45 4 C 45 4 46 -24 56 -34 C 66 -24 67 4 67 4 Z" fill="#fff8e2" stroke="#7a5220" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 5 L 50 -18 A 6 8 0 0 1 62 -18 L 62 5 Z" fill="#7be8ff" stroke="#7a5220" stroke-width="2.2"/>
      <path d="M51 4 L 51 -17 A 5 7 0 0 1 61 -17 L 61 4" fill="none" stroke="#ffd76a" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="56" cy="-37" r="4.8" fill="#6fe4ff" stroke="#7a5220" stroke-width="2"/>
      <circle cx="56" cy="-37" r="1.8" fill="#ffffff"/>
      <path d="M48 8 C 48 14 46 18 42 22 M64 8 C 64 14 66 18 70 22" stroke="#7a5220" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    </g>
    <!-- 左侧浮星灯 -->
    ${sparkle(-58, -18, 12, '#ffe27a', 'aoki-map-tw', 0.5, 0.95)}
    ${sparkle(-58, -18, 5, '#ffffff', 'aoki-map-tw', 0.5, 0.95)}
    ${bird(-34, -56, 0.7, '#ffffff')}
    ${bird(-22, -64, 0.55, '#ffffff', true)}
    ${sparkle(66, -42, 4.6, '#fff7c8', 'aoki-map-tw', 1.1)}
    ${sparkle(-66, 20, 3.8, '#ffffff', 'aoki-map-tw', 1.9)}
    ${sparkle(30, 40, 4.2, '#ffe27a', 'aoki-map-tw', 2.4)}
    ${sparkle(-40, 36, 3.4, '#fff7c8', 'aoki-map-tw', 0.3)}
  </g>`;
  }

  // ---------------- 第 6 章 · 星海裂隙 ----------------
  function island6() {
    return `
  <g class="aoki-map-isle aoki-map-isle-6">
    <ellipse cx="4" cy="-6" rx="168" ry="128" fill="url(#aqm-g6-glow)"/>
    <!-- 星座 -->
    <g class="aoki-map-constellation" fill="none" stroke="#fff3c0" stroke-width="1.3" opacity=".6">
      <path d="M-76 -50 L -60 -66 L -40 -58 L -28 -74 L -10 -66"/>
      <path d="M 58 -76 L 74 -64 L 84 -46"/>
    </g>
    <circle cx="-76" cy="-50" r="2.2" fill="#fff7d2"/><circle cx="-60" cy="-66" r="2.8" fill="#fff7d2"/><circle cx="-40" cy="-58" r="2" fill="#fff7d2"/><circle cx="-28" cy="-74" r="2.4" fill="#fff7d2"/><circle cx="-10" cy="-66" r="1.8" fill="#fff7d2"/>
    ${sparkle(-88, -30, 3.6, '#ffffff', 'aoki-map-tw', 0.6)}
    ${sparkle(76, -28, 4.2, '#ffe9ff', 'aoki-map-tw', 1.5)}
    ${sparkle(22, -84, 4, '#fff7c8', 'aoki-map-tw', 2.3)}
    <!-- 星环（后） -->
    <g transform="rotate(-12 0 10)" opacity=".9">
      <ellipse cx="0" cy="10" rx="80" ry="23" fill="none" stroke="url(#aqm-g6-ring)" stroke-width="3.2" stroke-dasharray="2 9" stroke-linecap="round"/>
      <ellipse cx="0" cy="10" rx="80" ry="23" fill="none" stroke="#ffe58a" stroke-width="1" opacity=".4"/>
    </g>
    <!-- 行星 -->
    <g class="aoki-map-planet">
      <circle cx="42" cy="-58" r="24" fill="#ff8fe0" opacity=".3" filter="url(#aqm-glow)"/>
      <g transform="rotate(-18 42 -58)">
        <ellipse cx="42" cy="-58" rx="27" ry="7.5" fill="none" stroke="#2b1650" stroke-width="5"/>
        <ellipse cx="42" cy="-58" rx="27" ry="7.5" fill="none" stroke="#ffe6a0" stroke-width="2.6"/>
      </g>
      <circle cx="42" cy="-58" r="15.5" fill="url(#aqm-g6-planet)" stroke="#2b1650" stroke-width="3"/>
      <path d="M29 -62 C 36 -66 48 -66 54 -62" stroke="#ffe1a0" stroke-width="3" fill="none" opacity=".65" stroke-linecap="round"/>
      <path d="M28 -54 C 37 -50 48 -50 56 -54" stroke="#6f35c9" stroke-width="2.6" fill="none" opacity=".55" stroke-linecap="round"/>
      <ellipse cx="36" cy="-64" rx="5" ry="3.2" fill="#ffffff" opacity=".55" transform="rotate(-24 36 -64)"/>
      <g transform="rotate(-18 42 -58)">
        <path d="M15 -58 A 27 7.5 0 0 0 69 -58" fill="none" stroke="#2b1650" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M15 -58 A 27 7.5 0 0 0 69 -58" fill="none" stroke="#ffe6a0" stroke-width="3" stroke-linecap="round"/>
      </g>
    </g>
    <!-- 小卫星 -->
    <circle cx="-46" cy="-64" r="7.5" fill="#fff1c0" stroke="#7a4a1c" stroke-width="2.2"/>
    <circle cx="-48.5" cy="-66.5" r="2" fill="#e9c98a"/><circle cx="-43" cy="-62" r="1.4" fill="#e9c98a"/>
    <!-- 流星 -->
    <g class="aoki-map-meteors">
      <path d="M-86 -76 L -64 -62" stroke="url(#aqm-g6-meteor)" stroke-width="4.6" stroke-linecap="round"/>
      <circle cx="-61" cy="-60" r="5.4" fill="#fffbe6" filter="url(#aqm-glow)"/>
      <circle cx="-61" cy="-60" r="2.6" fill="#ffffff"/>
      <path d="M66 -88 L 80 -78" stroke="#9ff6ff" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
      <circle cx="82" cy="-76" r="3" fill="#eaffff"/>
    </g>
    <!-- 暗云 -->
    ${cloud(78, -16, 0.46, { outline: '#6a45c6', fill: '#b48cf5', shade: '#8a68e0', opacity: 0.78, cls: 'aoki-map-cloud', delay: 5, dur: 32 })}
    <!-- 浮空岩 -->
    <path d="M-60 22 C-66 36 -58 48 -46 54 L-38 68 L-28 64 L-20 82 L-10 70 L2 86 L14 74 L26 82 L34 62 L48 56 C60 46 64 34 56 22 Z" fill="url(#aqm-g6-rock)" stroke="#180c3e" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-52 28 C-58 40 -48 48 -40 54 L-30 66 L-20 60 L-28 38 L-34 30 Z" fill="#c7a6ff" opacity=".42"/>
    <path d="M24 30 L51 28 C58 38 52 48 44 54 L35 66 L28 58 Z" fill="#140a32" opacity=".5"/>
    <path d="M-44 36 l 8 9 l -5 9 l 11 7 M38 34 l -8 8 l 4 10 l -8 8 M-24 62 l 6 6 l -2 8" stroke="#ff8fe8" stroke-width="2.4" fill="none" stroke-linecap="round" filter="url(#aqm-glow)"/>
    <path d="M-44 36 l 8 9 l -5 9 l 11 7 M38 34 l -8 8 l 4 10 l -8 8" stroke="#fff3ff" stroke-width="1" fill="none" stroke-linecap="round" opacity=".85"/>
    <!-- 星紫草坡 -->
    <path d="M-64 8 C-68 -8 -50 -22 -30 -20 C-16 -30 12 -30 28 -20 C46 -26 64 -14 64 0 C68 12 56 22 44 26 L-46 26 C-58 24 -65 17 -64 8 Z" fill="url(#aqm-g6-ground)" stroke="#1c0f44" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-52 -10 C-44 -20 -28 -22 -18 -17 C-28 -14 -40 -8 -47 1 Z" fill="#e5d4ff" opacity=".5"/>
    <path d="M-54 12 q 7 -5 14 0 M-42 19 q 6 -4 12 0 M40 14 q 6 -5 12 0 M22 21 q 6 -4 12 0" fill="none" stroke="#ff9be8" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <!-- 晶体裂隙 -->
    <g class="aoki-map-rift">
      <path d="M4 2 L -4 12 L 5 22 L -3 34 L 7 44 L -2 56 L 8 66 L 0 78 L 6 88" fill="none" stroke="#ff6ad8" stroke-width="22" opacity=".55" filter="url(#aqm-glowSoft)"/>
      <path d="M4 2 L -4 12 L 5 22 L -3 34 L 7 44 L -2 56 L 8 66 L 0 78 L 6 88" fill="none" stroke="#2b1650" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M4 2 L -4 12 L 5 22 L -3 34 L 7 44 L -2 56 L 8 66 L 0 78 L 6 88" fill="none" stroke="url(#aqm-g6-rift)" stroke-width="7.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M4 2 L -4 12 L 5 22 L -3 34 L 7 44 L -2 56 L 8 66 L 0 78 L 6 88" fill="none" stroke="#fff8ff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
      ${sparkle(-8, 18, 4, '#fff0ff', 'aoki-map-tw', 0.4, 0.95)}
      ${sparkle(10, 38, 3.4, '#ffd8fa', 'aoki-map-tw', 1.3, 0.95)}
      ${sparkle(-2, 62, 3.8, '#d8fcff', 'aoki-map-tw', 2.2, 0.95)}
      <path d="M14 52 l 6 -5 l 4 6 l -5 6 Z" fill="#c98cff" stroke="#2b1650" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M-20 46 l 5 -4 l 3 6 l -4 5 Z" fill="#ff9be8" stroke="#2b1650" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M-10 72 l 4 -3 l 3 4 l -3 4 Z" fill="#9ff6ff" stroke="#2b1650" stroke-width="1.4" stroke-linejoin="round"/>
    </g>
    <!-- 水晶簇 -->
    <g class="aoki-map-crystal-cluster">
      <ellipse cx="-34" cy="-6" rx="24" ry="26" fill="#e58cff" opacity=".35" filter="url(#aqm-glow)"/>
      <path d="M-34 10 L -40 -16 L -33 -33 L -26 -14 Z" fill="url(#aqm-g6-crystal)" stroke="#2b1650" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M-26 11 L -22 -6 L -17 -15 L -15 0 L -18 11 Z" fill="url(#aqm-g6-crystal)" stroke="#2b1650" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-41 12 L -48 2 L -51 -8 L -44 0 L -39 12 Z" fill="url(#aqm-g6-crystal)" stroke="#2b1650" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-34 6 L -35 -12 M-20 6 L -18 -6" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
    </g>
    <g class="aoki-map-crystal-cluster">
      <ellipse cx="40" cy="-12" rx="24" ry="26" fill="#9ff6ff" opacity=".3" filter="url(#aqm-glow)"/>
      <path d="M40 6 L 34 -18 L 42 -38 L 50 -16 Z" fill="url(#aqm-g6-crystal)" stroke="#2b1650" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M49 8 L 55 -8 L 60 -18 L 62 -2 L 58 8 Z" fill="url(#aqm-g6-crystal)" stroke="#2b1650" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M32 8 L 26 -2 L 24 -12 L 31 -4 L 36 8 Z" fill="url(#aqm-g6-crystal)" stroke="#2b1650" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M42 2 L 42 -20 M56 2 L 58 -10" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
    </g>
    <!-- 星环（前弧） -->
    <g class="aoki-map-orbitfront">
      <path d="M-76 25 C -42 51 38 53 76 27" fill="none" stroke="#7a4a1c" stroke-width="6.4" stroke-linecap="round" opacity=".55"/>
      <path d="M-76 25 C -42 51 38 53 76 27" fill="none" stroke="#ffe08a" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M-76 25 C -42 51 38 53 76 27" fill="none" stroke="#fffbe6" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="2 10"/>
      <circle cx="78" cy="26" r="4.4" fill="#ffe58a" stroke="#7a4a1c" stroke-width="1.6"/>
    </g>
    <!-- 浮石与碎晶 -->
    <g class="aoki-map-floatrocks">
      <path d="M-78 44 L -74 34 L -64 36 L -58 46 L -64 56 L -74 54 Z" fill="url(#aqm-g6-rock)" stroke="#180c3e" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M74 62 L 80 52 L 90 56 L 93 66 L 84 74 L 76 70 Z" fill="url(#aqm-g6-rock)" stroke="#180c3e" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-88 78 L -84 68 L -78 72 L -79 82 Z" fill="url(#aqm-g6-crystal)" stroke="#180c3e" stroke-width="2"/>
      <path d="M62 42 L 66 32 L 71 38 L 68 46 Z" fill="url(#aqm-g6-crystal)" stroke="#180c3e" stroke-width="2"/>
      <circle cx="-70" cy="44" r="2.2" fill="#ff9be8" filter="url(#aqm-glow)"/>
      <circle cx="88" cy="60" r="2" fill="#9ff6ff" filter="url(#aqm-glow)"/>
    </g>
    ${sparkle(-70, 34, 3.6, '#ffffff', 'aoki-map-tw', 0.8)}
    ${sparkle(74, 38, 4.2, '#ffe9ff', 'aoki-map-tw', 1.7)}
    ${sparkle(-44, 78, 3.2, '#d8fcff', 'aoki-map-tw', 2.5)}
    ${sparkle(60, 88, 3, '#ffffff', 'aoki-map-tw', 0.2)}
  </g>`;
  }

  // ---------------- 第 7 章 · 终焉星庭 ----------------
  function island7() {
    return `
  <g class="aoki-map-isle aoki-map-isle-7">
    <ellipse cx="0" cy="-14" rx="176" ry="144" fill="url(#aqm-g7-glow)"/>
    <!-- 星芒 -->
    <g class="aoki-map-spin-slow" opacity=".55">${rayBurst(0, -34, 70, 100, 22, '#ffe28a', 3.2, -90)}</g>
    <!-- 星环（后） -->
    <g transform="rotate(-12 0 -26)">
      <ellipse cx="0" cy="-26" rx="92" ry="32" fill="none" stroke="#7a4a1c" stroke-width="6" opacity=".35"/>
      <ellipse cx="0" cy="-26" rx="92" ry="32" fill="none" stroke="#ffe08a" stroke-width="3.2" stroke-dasharray="3 9" stroke-linecap="round" opacity=".95"/>
      <ellipse cx="0" cy="-26" rx="99" ry="37" fill="none" stroke="#ffd76a" stroke-width="1.4" opacity=".55"/>
      <circle cx="-92" cy="-26" r="5" fill="#ffe58a" stroke="#7a4a1c" stroke-width="1.6"/>
      <circle cx="86" cy="-26" r="4.2" fill="#fff7c0" stroke="#7a4a1c" stroke-width="1.4"/>
      <circle cx="-8" cy="-58" r="4.6" fill="#ffd8fa" stroke="#7a4a1c" stroke-width="1.4"/>
      <circle cx="20" cy="6" r="3.6" fill="#9ff6ff" stroke="#7a4a1c" stroke-width="1.4"/>
      <circle cx="-40" cy="4" r="3.2" fill="#ffe58a"/>
    </g>
    <!-- 星月 -->
    <g class="aoki-map-moon">
      <circle cx="-72" cy="-82" r="22" fill="#ffe9a0" opacity=".28" filter="url(#aqm-glow)"/>
      <circle cx="-72" cy="-82" r="13.5" fill="#fff2bf" stroke="#e6b85c" stroke-width="2.4"/>
      <circle cx="-76" cy="-85" r="3" fill="#f0cf86" opacity=".8"/>
      <circle cx="-68" cy="-78" r="2.2" fill="#f0cf86" opacity=".8"/>
    </g>
    <!-- 星点 -->
    ${sparkle(-84, -54, 4.4, '#fff7c8', 'aoki-map-tw', 0.4)}
    ${sparkle(-58, -104, 4.8, '#ffe9ff', 'aoki-map-tw', 1.2)}
    ${sparkle(-36, -112, 3.4, '#ffffff', 'aoki-map-tw', 2.0)}
    ${sparkle(34, -116, 4.2, '#fff7c8', 'aoki-map-tw', 0.8)}
    ${sparkle(60, -96, 3.6, '#ffe9ff', 'aoki-map-tw', 1.7)}
    ${sparkle(84, -58, 4.6, '#fff7c8', 'aoki-map-tw', 2.4)}
    ${sparkle(92, -18, 3.4, '#ffffff', 'aoki-map-tw', 0.3)}
    ${sparkle(-92, -8, 3.6, '#ffe9ff', 'aoki-map-tw', 1.5)}
    ${sparkle(20, -90, 3, '#ffffff', 'aoki-map-tw', 2.7)}
    ${sparkle(-18, -92, 2.6, '#ffe9ff', 'aoki-map-tw', 1.0)}
    ${sparkle(52, 96, 3.6, '#ffe27a', 'aoki-map-tw', 0.9)}
    ${sparkle(-66, 84, 3.2, '#ffd8fa', 'aoki-map-tw', 2.2)}
    ${dot(-66, -40, 1.6, '#fff7d2', 0.8)} ${dot(70, -70, 1.8, '#fff7d2', 0.8)} ${dot(-46, -96, 1.4, '#fff7d2', 0.8)} ${dot(64, -110, 1.6, '#ffd8fa', 0.8)}
    <!-- 浮空岩 -->
    <path d="M-72 22 C-84 38 -74 52 -58 58 L-48 74 L-34 68 L-24 84 L-10 74 L 4 88 L 20 74 L 36 80 L 46 62 L 64 56 C78 46 82 34 70 22 Z" fill="url(#aqm-g7-rock)" stroke="#220f40" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M-62 30 C-70 42 -60 50 -48 56 L-38 70 L-26 62 L-36 40 L-44 32 Z" fill="#caa2ff" opacity=".42"/>
    <path d="M30 30 L62 28 C72 40 64 50 54 56 L44 70 L34 60 Z" fill="#170a35" opacity=".5"/>
    <path d="M-54 40 l 8 8 l -4 10 l 10 8 M46 42 l -8 8 l 4 10 l -8 8 M-16 62 l 6 6 l -2 8" stroke="#ffd76a" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M-34 50 l 5 6 l -5 7 l -5 -7 Z" fill="#ff8fe0" stroke="#ffd76a" stroke-width="1.4"/>
    <path d="M28 54 l 4 5 l -4 6 l -4 -6 Z" fill="#8ff3ff" stroke="#ffd76a" stroke-width="1.4"/>
    <path d="M4 66 l 4 5 l -4 6 l -4 -6 Z" fill="#ffe27a" stroke="#6b471b" stroke-width="1.4"/>
    <path d="M-22 78 q -3 8 0 14 M30 78 q 3 7 0 12" stroke="#220f40" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <!-- 环绕紫云 -->
    ${cloud(-44, 66, 0.52, { outline: '#c9a3ee', fill: '#fff8e6', shade: '#eedcff', cls: 'aoki-map-cloud', delay: 4, dur: 32 })}
    ${cloud(52, 64, 0.56, { outline: '#c9a3ee', fill: '#fff8e6', shade: '#eedcff', cls: 'aoki-map-cloud', delay: 8, dur: 34 })}
    ${cloud(-8, 86, 0.5, { outline: '#cfaeee', fill: '#fffaf0', shade: '#f0e2ff', cls: 'aoki-map-cloud', delay: 2, dur: 30 })}
    <!-- 神殿底座 -->
    <ellipse cx="0" cy="17" rx="68" ry="14" fill="#f6d98e" stroke="#6b471b" stroke-width="3.4"/>
    <ellipse cx="0" cy="13.5" rx="62" ry="11.5" fill="#fff0c0" stroke="#6b471b" stroke-width="2.6"/>
    <!-- 侧塔 -->
    <g class="aoki-map-towers">
      <rect x="-51" y="-48" width="14" height="58" rx="3" fill="url(#aqm-g7-ivory)" stroke="#6b471b" stroke-width="2.8"/>
      <rect x="-51" y="-37" width="14" height="3.6" fill="#ffd76a"/>
      <rect x="-51" y="-12" width="14" height="3.6" fill="#ffd76a"/>
      <path d="M-55 -48 L -44 -70 L -33 -48 Z" fill="url(#aqm-g7-purple)" stroke="#ffd76a" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="-44" cy="-72" r="3.4" fill="#ffe27a" stroke="#6b471b" stroke-width="1.6"/>
      <path d="M-44 -72 L -32 -68 L -44 -63 Z" fill="#ff8fe0" stroke="#6b471b" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M-46 -28 L-46 -37 C-46 -42 -38 -42 -38 -37 L-38 -28 Z" fill="#fff3a0" stroke="#6b471b" stroke-width="1.6"/>
      <rect x="37" y="-48" width="14" height="58" rx="3" fill="url(#aqm-g7-ivory)" stroke="#6b471b" stroke-width="2.8"/>
      <rect x="37" y="-37" width="14" height="3.6" fill="#ffd76a"/>
      <rect x="37" y="-12" width="14" height="3.6" fill="#ffd76a"/>
      <path d="M33 -48 L 44 -70 L 55 -48 Z" fill="url(#aqm-g7-purple)" stroke="#ffd76a" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="44" cy="-72" r="3.4" fill="#ffe27a" stroke="#6b471b" stroke-width="1.6"/>
      <path d="M44 -72 L 56 -68 L 44 -63 Z" fill="#ff8fe0" stroke="#6b471b" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M38 -28 L38 -37 C38 -42 46 -42 46 -37 L46 -28 Z" fill="#fff3a0" stroke="#6b471b" stroke-width="1.6"/>
    </g>
    <!-- 主殿 -->
    <g class="aoki-map-palace">
      <rect x="-30" y="-44" width="60" height="52" rx="3" fill="url(#aqm-g7-ivory)" stroke="#6b471b" stroke-width="3.2"/>
      <path d="M-30 -38 H 30 M-30 -3 H 30" stroke="#ffd76a" stroke-width="3"/>
      <g stroke="#e2b766" stroke-width="2.2" opacity=".9">
        <path d="M-23 -36 V 2 M-14 -36 V 2 M14 -36 V 2 M23 -36 V 2"/>
      </g>
      <rect x="-30" y="-44" width="60" height="7" rx="2" fill="#ffd76a" stroke="#6b471b" stroke-width="2.4"/>
      <path d="M-25 -20 L-25 -30 C-25 -36 -17 -36 -17 -30 L-17 -20 Z" fill="#ffec9a" stroke="#6b471b" stroke-width="2"/>
      <path d="M17 -20 L17 -30 C17 -36 25 -36 25 -30 L25 -20 Z" fill="#ffec9a" stroke="#6b471b" stroke-width="2"/>
      <path d="M-21 -20 V -30 M21 -20 V -30" stroke="#6b471b" stroke-width="1.4"/>
      <!-- 王座之门 -->
      <path d="M-10 7 L-10 -18 A 10 11 0 0 1 10 -18 L10 7 Z" fill="#6b471b"/>
      <path d="M-7.5 7 L-7.5 -18 A 7.5 8.5 0 0 1 7.5 -18 L7.5 7 Z" fill="url(#aqm-g7-portal)"/>
      ${sparkle(0, -10, 6, '#ffffff', 'aoki-map-tw', 0.6, 0.95)}
      <path d="M-17 -24 L-17 -34 L-13 -31 L-9 -34 L-9 -24 Z" fill="#8b4be0" stroke="#ffd76a" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M9 -24 L9 -34 L13 -31 L17 -34 L17 -24 Z" fill="#8b4be0" stroke="#ffd76a" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- 上层殿 -->
      <rect x="-19" y="-68" width="38" height="24" rx="2" fill="url(#aqm-g7-ivory)" stroke="#6b471b" stroke-width="2.8"/>
      <path d="M-12 -66 V -46 M-4 -66 V -46 M4 -66 V -46 M12 -66 V -46" stroke="#e2b766" stroke-width="2" opacity=".9"/>
      <path d="M-12 -24 L-12 -30 C-12 -34 -7 -34 -7 -30 L-7 -24 Z" fill="#ffec9a" stroke="#6b471b" stroke-width="1.6"/>
      <path d="M7 -24 L7 -30 C7 -34 12 -34 12 -30 L12 -24 Z" fill="#ffec9a" stroke="#6b471b" stroke-width="1.6"/>
      <!-- 紫金屋顶 -->
      <path d="M-28 -66 L 0 -90 L 28 -66 Z" fill="url(#aqm-g7-purple)" stroke="#ffd76a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-28 -66 H 28" stroke="#6b471b" stroke-width="4.6" stroke-linecap="round"/>
      <path d="M-28 -66 H 28" stroke="#ffe27a" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-16 -70 L 0 -85 L 16 -70" fill="none" stroke="#ffe58a" stroke-width="1.8" opacity=".85"/>
      <circle cx="0" cy="-74" r="4.4" fill="#ff9be2" stroke="#ffe58a" stroke-width="1.8"/>
      <!-- 尖塔 -->
      <path d="M0 -90 V -98" stroke="#7a4a1c" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M0 -90 V -98" stroke="#ffe27a" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="0" cy="-99" r="3.6" fill="#ffe27a" stroke="#6b471b" stroke-width="1.8"/>
    </g>
    <!-- 巨大的皇冠 -->
    <g class="aoki-map-crown">
      <ellipse cx="0" cy="-116" rx="48" ry="24" fill="#ffe58a" opacity=".45" filter="url(#aqm-glow)"/>
      <path d="M-25 -116 L -30 -131 L -18 -120 L -13 -134 L -5 -121 L 0 -140 L 5 -121 L 13 -134 L 18 -120 L 30 -131 L 25 -116 Z" fill="url(#aqm-g7-crown)" stroke="#6b471b" stroke-width="3" stroke-linejoin="round"/>
      <rect x="-25" y="-117" width="50" height="15" rx="5" fill="url(#aqm-g7-crown)" stroke="#6b471b" stroke-width="3"/>
      <circle cx="-30" cy="-132" r="3" fill="#fff3b0" stroke="#6b471b" stroke-width="1.4"/>
      <circle cx="-13" cy="-135" r="3" fill="#fff3b0" stroke="#6b471b" stroke-width="1.4"/>
      <circle cx="0" cy="-141" r="3.4" fill="#fff3b0" stroke="#6b471b" stroke-width="1.4"/>
      <circle cx="13" cy="-135" r="3" fill="#fff3b0" stroke="#6b471b" stroke-width="1.4"/>
      <circle cx="30" cy="-132" r="3" fill="#fff3b0" stroke="#6b471b" stroke-width="1.4"/>
      <circle cx="-16" cy="-109.5" r="3.4" fill="#ff8fe0" stroke="#6b471b" stroke-width="1.4"/>
      <circle cx="-6" cy="-109.5" r="3.4" fill="#8ff3ff" stroke="#6b471b" stroke-width="1.4"/>
      <circle cx="6" cy="-109.5" r="3.4" fill="#ff8fe0" stroke="#6b471b" stroke-width="1.4"/>
      <circle cx="16" cy="-109.5" r="3.4" fill="#8ff3ff" stroke="#6b471b" stroke-width="1.4"/>
      ${sparkle(0, -119, 6.4, '#fffbe6', 'aoki-map-tw', 0.5, 0.95)}
      <path d="M-22 -115 V -108 M22 -115 V -108" stroke="#fff7c8" stroke-width="1.6" opacity=".8"/>
    </g>
    <!-- 台阶与紫毯 -->
    <g class="aoki-map-steps">
      <rect x="-24" y="9" width="48" height="7" rx="3" fill="#fff3cf" stroke="#6b471b" stroke-width="2.6"/>
      <rect x="-30" y="15" width="60" height="7" rx="3" fill="#ffedbd" stroke="#6b471b" stroke-width="2.6"/>
      <rect x="-36" y="21" width="72" height="7" rx="3" fill="#ffe6aa" stroke="#6b471b" stroke-width="2.6"/>
      <path d="M-7 6 L 7 6 L 20 28 L -20 28 Z" fill="#7d44d0" stroke="#ffd76a" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M0 10 V 26" stroke="#ffd76a" stroke-width="1.4" stroke-dasharray="3 3" opacity=".8"/>
    </g>
    <!-- 火盆 -->
    <g class="aoki-map-braziers">
      <rect x="-34" y="-6" width="4" height="16" rx="2" fill="#ffd76a" stroke="#6b471b" stroke-width="1.8"/>
      <path d="M-39 -8 L -25 -8 L -28 -2 L -36 -2 Z" fill="url(#aqm-g7-gold)" stroke="#6b471b" stroke-width="2"/>
      <circle cx="-32" cy="-13" r="7" fill="#fff3a0" opacity=".55" filter="url(#aqm-glow)"/>
      <path d="M-32 -19 C -27 -14 -27 -9 -32 -7 C -37 -9 -37 -14 -32 -19 Z" fill="#ffe27a" stroke="#e89a2e" stroke-width="1.4"/>
      <rect x="30" y="-6" width="4" height="16" rx="2" fill="#ffd76a" stroke="#6b471b" stroke-width="1.8"/>
      <path d="M25 -8 L 39 -8 L 36 -2 L 28 -2 Z" fill="url(#aqm-g7-gold)" stroke="#6b471b" stroke-width="2"/>
      <circle cx="32" cy="-13" r="7" fill="#fff3a0" opacity=".55" filter="url(#aqm-glow)"/>
      <path d="M32 -19 C 37 -14 37 -9 32 -7 C 27 -9 27 -14 32 -19 Z" fill="#ffe27a" stroke="#e89a2e" stroke-width="1.4"/>
    </g>
    <!-- 浮石 -->
    <g class="aoki-map-floatrocks">
      <path d="M-80 40 L -76 28 L -66 30 L -60 40 L -66 50 L -76 48 Z" fill="url(#aqm-g7-rock)" stroke="#220f40" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-78 31 L -72 27 L -66 30 L -70 35 Z" fill="#ffe27a"/>
      <path d="M74 50 L 80 40 L 90 44 L 93 54 L 84 62 L 76 58 Z" fill="url(#aqm-g7-rock)" stroke="#220f40" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M78 42 L 84 40 L 90 44 L 85 48 Z" fill="#ff9be2"/>
      <path d="M8 94 l 6 -8 l 7 5 l 1 8 l -8 5 l -7 -3 Z" fill="url(#aqm-g7-rock)" stroke="#220f40" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M12 92 l 4 -4 l 5 4 l -4 4 Z" fill="#ffe27a"/>
    </g>
  </g>`;
  }

  var MAP_ISLAND_ART = [island1, island2, island3, island4, island5, island6, island7];

  function mapAnchor(c, i, selectedId) {
    var art = MAP_ISLAND_ART[i] ? MAP_ISLAND_ART[i](c) : '';
    var nd = NODES[i];
    var selected = c.id === selectedId;
    var stateText = c.status === 'current' ? '当前章节' : (c.status === 'passed' ? '已通过' : '未解锁');
    var cls = 'map-node aoki-map-node is-' + c.status + (selected ? ' is-selected' : '') + (i === 6 ? ' is-final' : '');
    var aria = '第' + c.id + '章 ' + c.name + '，进度 ' + c.done + '/' + c.total + '，' + stateText + '。点击切换并查看本章关卡。' + (selected ? '当前正在查看。' : '');
    var pulse = '';
    if (c.status === 'current') {
      pulse = '<ellipse class="aoki-map-pulse" cx="' + nd.cx + '" cy="' + n(nd.cy - 4) + '" rx="66" ry="30" fill="none" stroke="#fff3b4" stroke-width="3"/>' +
        '<ellipse class="aoki-map-pulse is-late" cx="' + nd.cx + '" cy="' + n(nd.cy - 4) + '" rx="66" ry="30" fill="none" stroke="#ffe58a" stroke-width="2.4"/>';
    }
    var selectedOutline = selected
      ? '<rect class="aoki-map-selected-outline" x="' + (nd.cx - 80) + '" y="' + (nd.flagY - 6) + '" width="160" height="68" rx="22" fill="none" stroke="' + (c.theme || '#ffe08a') + '" stroke-width="3.6" stroke-dasharray="9 6" stroke-linecap="round" aria-hidden="true"/>'
      : '';
    return '<a class="' + cls + '" href="#chapter-' + c.id + '" data-action="select-chapter" data-chapter="' + c.id + '" data-chapter-no="' + c.id +
      '" style="--map-theme:' + (c.theme || '#ffe08a') + '" aria-label="' + esc(aria) + '" tabindex="0"' + (selected ? ' aria-current="true"' : '') + '>' +
      '<title>' + esc('第' + c.id + '章 · ' + c.name + ' · ' + c.done + '/' + c.total + ' · ' + stateText + '（点击切换并查看本章关卡）') + '</title>' +
      pulse + '<g class="aoki-map-island" transform="translate(' + nd.cx + ' ' + nd.cy + ')">' + art + '</g>' + mapFlagHtml(c, i) + selectedOutline +
      '</a>';
  }

  function mapAnchors(meta, selectedId) {
    var out = [];
    for (var i = 0; i < meta.length; i++) out.push(mapAnchor(meta[i], i, selectedId));
    return out.join('\n');
  }

  function mapTitle() {
    return [
      '<g class="aoki-map-title" transform="translate(28 20)">',
      '  <circle cx="20" cy="26" r="19" fill="#fff6d6" stroke="#6b3f17" stroke-width="3"/>',
      '  <circle cx="20" cy="26" r="14.5" fill="url(#aqm-seal-current)" stroke="#fff9e6" stroke-width="2"/>',
      '  <path d="' + starPath(10.5) + '" fill="#fffbe8" stroke="#b0711e" stroke-width="1.4" transform="translate(20 26)"/>',
      '  <text x="48" y="28" font-size="25" font-weight="900" fill="#fff9e2" stroke="#5a3416" stroke-width="5.5" stroke-linejoin="round" paint-order="stroke" letter-spacing="2.5">奥奇大陆</text>',
      '  <text x="50" y="46" font-size="10.5" font-weight="800" fill="#fff6d0" stroke="#5a3416" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke" letter-spacing="2">七章冒险 · WONDER MAP</text>',
      '</g>'
    ].join('\n');
  }

  function mapLegend(meta) {
    var doneCount = 0;
    for (var i = 0; i < meta.length; i++) if (meta[i].status === 'passed') doneCount++;
    var totalDone = 0, totalStages = 0;
    for (var j = 0; j < meta.length; j++) { totalDone += meta[j].done; totalStages += meta[j].total; }
    var allClear = meta.length && meta[0].allClear;
    var hintText = allClear ? '七章全通 · 星陨王座已被攻克，旅途圆满！' : '已通过 ' + totalDone + '/' + totalStages + ' 关 · ' + doneCount + '/7 章　✦　轻点岛屿或旗标切换章节';
    return [
      '<g class="aoki-map-legend" transform="translate(24 402)">',
      '  <rect x="0" y="0" width="198" height="24" rx="12" fill="#3c2a63" opacity=".42"/>',
      '  <rect x="0" y="0" width="198" height="24" rx="12" fill="none" stroke="#fff3c8" stroke-width="1.2" opacity=".4"/>',
      '  <circle cx="17" cy="12" r="5" fill="#ffb13d" stroke="#fff7da" stroke-width="1.6"/>',
      '  <text x="27" y="16.2" font-size="11" font-weight="700" fill="#fffbe9">当前</text>',
      '  <circle cx="68" cy="12" r="5" fill="#3fbb7c" stroke="#fff7da" stroke-width="1.6"/>',
      '  <path d="M65.5 12.2 L67.4 14.2 L70.6 10.4" fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
      '  <text x="78" y="16.2" font-size="11" font-weight="700" fill="#fffbe9">已通过</text>',
      '  <circle cx="126" cy="12" r="5" fill="#8b98b3" stroke="#fff7da" stroke-width="1.6"/>',
      '  <text x="136" y="16.2" font-size="11" font-weight="700" fill="#fffbe9">未解锁</text>',
      '</g>',
      '<g class="aoki-map-hint" transform="translate(600 403)">',
      '  <rect x="-153" y="0" width="306" height="23" rx="11.5" fill="#3c2a63" opacity=".4"/>',
      '  <rect x="-153" y="0" width="306" height="23" rx="11.5" fill="none" stroke="#fff3c8" stroke-width="1.2" opacity=".34"/>',
      '  <text x="0" y="15.6" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fffbe9">' + hintText + '</text>',
      '</g>'
    ].join('\n');
  }

  function renderMap(meta, selectedId) {
    var allClear = !!(meta.length && meta[0].allClear);
    var currentId = 0;
    for (var i = 0; i < meta.length; i++) if (meta[i].status === 'current') currentId = meta[i].id;
    return [
      '<section class="aoki-map' + (allClear ? ' is-complete' : '') + '" data-current="' + currentId + '" aria-label="奥奇大陆 · 七章世界地图，点击章节旗标切换对应章节关卡">',
      '  <div class="aoki-map-scroll">',
      '    <div class="aoki-map-stage">',
      '      <svg class="aoki-map-svg" viewBox="0 0 1200 430" preserveAspectRatio="xMidYMid meet" role="group" aria-label="奥奇大陆七章世界地图">',
      mapDefs(),
      '      <g clip-path="url(#aqm-clip)">',
      mapSky(),
      mapRoute(),
      mapAnchors(meta, selectedId),
      '        <g class="aoki-map-foreground" aria-hidden="true">',
      cloud(118, 390, 0.66, { outline: '#b6d8f2', fill: '#ffffff', shade: '#d6ecfc', opacity: 0.96, cls: 'aoki-map-cloud', delay: 3, dur: 27 }),
      cloud(452, 392, 0.6, { outline: '#b6d8f2', fill: '#fffdf7', shade: '#d6ecfc', opacity: 0.95, cls: 'aoki-map-cloud', delay: 8, dur: 31 }),
      cloud(772, 388, 0.62, { outline: '#c0d7f5', fill: '#ffffff', shade: '#dce8fb', opacity: 0.95, cls: 'aoki-map-cloud', delay: 5, dur: 29 }),
      cloud(642, 396, 0.56, { outline: '#c0d7f5', fill: '#ffffff', shade: '#dce8fb', opacity: 0.92, cls: 'aoki-map-cloud', delay: 2, dur: 33 }),
      '        </g>',
      mapTitle(),
      mapLegend(meta),
      '        <rect x="0.75" y="0.75" width="1198.5" height="428.5" rx="25.5" fill="none" stroke="#fff3c4" stroke-width="1.5" opacity=".5"/>',
      '      </g>',
      '      </svg>',
      '    </div>',
      '  </div>',
      '</section>'
    ].join('\n');
  }

  // 极端兜底：正常情况下不会用到；任何构建异常都退回可点击的章节导航，绝不抛错。
  function fallbackMapHtml(selectedId) {
    var links = CHAPTERS.map(function (c) {
      return '<a class="map-node aoki-map-node' + (c.id === selectedId ? ' is-selected' : '') + '" href="#chapter-' + c.id + '" data-action="select-chapter" data-chapter="' + c.id + '" data-chapter-no="' + c.id + '">第' + c.id + '章 ' + esc(c.name) + '</a>';
    }).join('');
    return '<section class="aoki-map aoki-map-fallback" aria-label="七章世界地图"><div class="aoki-map-fallback-list">' + links + '</div></section>';
  }

  function adventureMap(state, AQ, selectedChapterId) {
    try {
      var meta = mapChapterMeta(state, AQ);
      return renderMap(meta, selectedChapterId);
    } catch (err) {
      try {
        if (root.console && root.console.warn) root.console.warn('[AQ_ART_MAP] adventureMap fallback:', err);
      } catch (ignore) {}
      try { return fallbackMapHtml(selectedChapterId); } catch (e2) { return ''; }
    }
  }

  /* ==== BATTLE-AND-START ==== */

  // ---------------------------------------------------------------------------
  // 战斗场景背景：7 章主题（1600×900，slice 铺满；HUD 区 y<160、九宫格 y≈370–670 保持低对比）
  // ---------------------------------------------------------------------------

  var arenaSeq = 0;

  var ARENA_PAL = {
    1: { top: ['#dcf99a', '#a8e665', '#7ccd4c'], rim: ['#f5bf76', '#c48647'], skirt: ['#d89d5a', '#aa6b37', '#6d4222'], line: '#4a3618', ring: '#f2ffbe' },
    2: { top: ['#c0f8e6', '#71e2c8', '#40bfb4'], rim: ['#ffe6ad', '#e2af63'], skirt: ['#3596ba', '#22718f', '#11485f'], line: '#0f4157', ring: '#eafff8' },
    3: { top: ['#b8abf2', '#7f6ecb', '#5a4ba0'], rim: ['#a18cdf', '#6f59b5'], skirt: ['#543a98', '#332169', '#1b103e'], line: '#21133f', ring: '#e9dcff' },
    4: { top: ['#ebfbff', '#c4ecff', '#9bd5f6'], rim: ['#aedbf4', '#68a9dc'], skirt: ['#64a7db', '#3a76b0', '#204b7e'], line: '#224b75', ring: '#ffffff' },
    5: { top: ['#fff7dc', '#ffe9b6', '#f4cf87'], rim: ['#ffe1a0', '#dfa953'], skirt: ['#d59d50', '#a36b2d', '#6d441c'], line: '#5a3b16', ring: '#fffbe9' },
    6: { top: ['#ad90f4', '#6b48cf', '#41299b'], rim: ['#b99cff', '#7050cc'], skirt: ['#4f2b9e', '#2e186d', '#160b39'], line: '#180b3a', ring: '#ffb8f4' },
    7: { top: ['#fff4cf', '#ffe09c', '#f0b85a'], rim: ['#ffe8a6', '#dca850'], skirt: ['#8b4bd0', '#5a2b9c', '#2f1352'], line: '#351a50', ring: '#fff8dc' }
  };

  function starField(x0, y0, x1, y1, count, seed, minR, maxR, colors, cls, opacity) {
    var out = [];
    var a = (seed || 1) >>> 0;
    function rnd() { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }
    for (var i = 0; i < count; i++) {
      var x = x0 + rnd() * (x1 - x0);
      var y = y0 + rnd() * (y1 - y0);
      var r = minR + rnd() * (maxR - minR);
      var col = colors[i % colors.length];
      var d = rnd() * 3.2;
      if (i % 3 === 0) {
        out.push('<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r * 0.36) + '" fill="' + col + '" opacity="' + n((opacity == null ? 0.8 : opacity) * 0.85) + '"/>');
      } else {
        out.push(sparkle(x, y, r, col, cls || 'aoki-arena-tw', d, opacity == null ? 0.85 : opacity));
      }
    }
    return out.join('');
  }

  function roundTree(x, y, s, leaf, leafHi, trunk, line) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + n(s) + ')">' +
      '<rect x="-4.5" y="-16" width="9" height="24" rx="3.5" fill="' + trunk + '" stroke="' + line + '" stroke-width="3"/>' +
      '<g fill="' + line + '" stroke="' + line + '" stroke-width="7"><circle cx="-15" cy="-28" r="17"/><circle cx="8" cy="-35" r="20"/><circle cx="23" cy="-22" r="15"/><circle cx="2" cy="-17" r="18"/></g>' +
      '<g fill="' + leaf + '"><circle cx="-15" cy="-28" r="17"/><circle cx="8" cy="-35" r="20"/><circle cx="23" cy="-22" r="15"/><circle cx="2" cy="-17" r="18"/></g>' +
      '<circle cx="-13" cy="-36" r="9" fill="' + leafHi + '" opacity=".85"/><circle cx="10" cy="-42" r="8" fill="' + leafHi + '" opacity=".85"/>' +
      '</g>';
  }

  function flower(x, y, r, petal, center, edge) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><g fill="' + petal + '" stroke="' + (edge || '#c99a44') + '" stroke-width="2">' +
      [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="' + n(-r * 0.82) + '" rx="' + n(r * 0.6) + '" ry="' + n(r * 0.78) + '" transform="rotate(' + a + ')"/>'; }).join('') +
      '</g><circle r="' + n(r * 0.44) + '" fill="' + center + '"/></g>';
  }

  function tuft(x, y, s, color) {
    return '<path d="M' + n(x) + ' ' + n(y) + ' q ' + n(-6 * s) + ' ' + n(-11 * s) + ' ' + n(-9 * s) + ' ' + n(-19 * s) +
      ' M' + n(x) + ' ' + n(y) + ' q ' + n(0) + ' ' + n(-13 * s) + ' ' + n(2 * s) + ' ' + n(-23 * s) +
      ' M' + n(x) + ' ' + n(y) + ' q ' + n(7 * s) + ' ' + n(-10 * s) + ' ' + n(11 * s) + ' ' + n(-16 * s) +
      '" fill="none" stroke="' + (color || '#4a9a3a') + '" stroke-width="' + n(4.6 * s) + '" stroke-linecap="round"/>';
  }

  function arenaBaseDefs(uid, sky, pal, extra) {
    var d = '<defs>';
    d += '<linearGradient id="' + uid + '-sky" x1="0" y1="0" x2="0" y2="1">';
    for (var i = 0; i < sky.length; i++) d += '<stop offset="' + sky[i][0] + '" stop-color="' + sky[i][1] + '"/>';
    d += '</linearGradient>';
    d += '<radialGradient id="' + uid + '-center" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity="0.34"/><stop offset="0.55" stop-color="#ffffff" stop-opacity="0.13"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>';
    d += '<linearGradient id="' + uid + '-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pal.top[0] + '"/><stop offset="0.55" stop-color="' + pal.top[1] + '"/><stop offset="1" stop-color="' + pal.top[2] + '"/></linearGradient>';
    d += '<linearGradient id="' + uid + '-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pal.rim[0] + '"/><stop offset="1" stop-color="' + pal.rim[1] + '"/></linearGradient>';
    d += '<linearGradient id="' + uid + '-skirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pal.skirt[0] + '"/><stop offset="0.55" stop-color="' + pal.skirt[1] + '"/><stop offset="1" stop-color="' + pal.skirt[2] + '"/></linearGradient>';
    d += extra || '';
    d += '</defs>';
    return d;
  }

  // 浮空竞技场平台：上方椭圆台面 + 土层边 + 岩底；backDecor 画在台面上、frontDecor 画在高光之后
  function arenaPlatform(uid, pal, backDecor, frontDecor) {
    var o = [];
    o.push('<g class="aoki-arena-platform">');
    o.push('<path d="M88 742 C 108 824 248 874 418 889 C 528 899 640 900 800 900 C 960 900 1072 899 1182 889 C 1352 874 1492 824 1512 742 Z" fill="url(#' + uid + '-skirt)" stroke="' + pal.line + '" stroke-width="7"/>');
    o.push('<path d="M230 852 C 350 882 520 895 650 897 M1370 852 C 1250 882 1080 895 950 897" fill="none" stroke="' + pal.skirt[2] + '" stroke-width="5" stroke-linecap="round" opacity=".85"/>');
    o.push('<ellipse cx="800" cy="734" rx="708" ry="142" fill="url(#' + uid + '-rim)" stroke="' + pal.line + '" stroke-width="7"/>');
    o.push('<ellipse cx="800" cy="708" rx="694" ry="128" fill="url(#' + uid + '-top)" stroke="' + pal.line + '" stroke-width="6"/>');
    o.push('<ellipse cx="800" cy="700" rx="612" ry="100" fill="none" stroke="' + pal.ring + '" stroke-width="3" opacity=".55"/>');
    if (backDecor) o.push(backDecor);
    o.push('<ellipse cx="800" cy="610" rx="570" ry="160" fill="url(#' + uid + '-center)"/>');
    if (frontDecor) o.push(frontDecor);
    o.push('</g>');
    return o.join('\n');
  }

  // ---------------- 第 1 章 · 初火原野（暖橙日出 · 草坡竞技场） ----------------
  function arenaScene1(uid) {
    var sky = [[0, '#2b82db'], [0.26, '#48a4ec'], [0.5, '#7ccbf9'], [0.68, '#c4edff'], [0.84, '#ffe8b8'], [1, '#ffd29a']];
    var pal = ARENA_PAL[1];
    var extra = [
      '<radialGradient id="' + uid + '-sunGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff3b0" stop-opacity="0.95"/><stop offset="0.45" stop-color="#ffe27a" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-sun" cx="0.42" cy="0.36" r="0.7"><stop offset="0" stop-color="#fffce8"/><stop offset="0.5" stop-color="#fff1a0"/><stop offset="1" stop-color="#ffb648"/></radialGradient>',
      '<radialGradient id="' + uid + '-warm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe6a8" stop-opacity="0.6"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="' + uid + '-volc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9766a"/><stop offset="0.55" stop-color="#8a5090"/><stop offset="1" stop-color="#5b4278"/></linearGradient>',
      '<linearGradient id="' + uid + '-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9edb84"/><stop offset="1" stop-color="#5fa87e"/></linearGradient>'
    ].join('');
    var o = [];
    o.push(arenaBaseDefs(uid, sky, pal, extra));
    o.push('<rect width="1600" height="900" fill="url(#' + uid + '-sky)"/>');
    o.push('<ellipse cx="255" cy="255" rx="430" ry="330" fill="url(#' + uid + '-warm)"/>');
    // 太阳
    o.push('<g class="aoki-arena-sun">' +
      '<circle cx="255" cy="250" r="200" fill="url(#' + uid + '-sunGlow)"/>' +
      '<g class="aoki-arena-rays">' + rayBurst(255, 250, 70, 92, 14, '#ffe17c', 6, -90) + '</g>' +
      '<circle cx="255" cy="250" r="56" fill="url(#' + uid + '-sun)" stroke="#ffd15c" stroke-width="4"/>' +
      '<circle cx="255" cy="250" r="44" fill="none" stroke="#fffbe4" stroke-width="3" opacity=".8"/>' +
      '<ellipse cx="239" cy="233" rx="18" ry="10" fill="#ffffff" opacity=".45" transform="rotate(-30 239 233)"/>' +
      '</g>');
    // 中央远山（低对比雾气）
    o.push('<path d="M330 640 C 420 564 502 600 590 574 C 690 544 760 588 850 568 C 960 544 1080 580 1270 620 L 1270 672 L 330 672 Z" fill="#8ac7d8" opacity=".5"/>');
    // 左侧小火山
    o.push('<g class="aoki-arena-volcano">' +
      '<path d="M-30 630 C 28 560 92 470 140 388 C 154 366 174 366 188 388 C 238 470 300 560 360 630 Z" fill="url(#' + uid + '-volc)" stroke="#4f3a6a" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M140 392 C 154 372 172 370 186 390 C 172 384 154 384 140 392 Z" fill="#ffd36a"/>' +
      '<ellipse cx="164" cy="396" rx="40" ry="16" fill="#ffb648" opacity=".7"/>' +
      '<path d="M165 400 C 150 452 196 498 174 558 C 164 586 146 604 126 624" fill="none" stroke="#ff8a2e" stroke-width="12" stroke-linecap="round" opacity=".85"/>' +
      '<path d="M165 400 C 150 452 196 498 174 558 C 164 586 146 604 126 624" fill="none" stroke="#ffe27a" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M184 430 C 196 470 210 500 204 540" fill="none" stroke="#ff8a2e" stroke-width="7" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M220 500 L 236 420 L 250 500 Z" fill="#7a5a9a" opacity=".35"/>' +
      '</g>');
    o.push(cloud(148, 345, 0.66, { outline: '#c9a8d8', fill: '#f6e6f4', shade: '#dcc2e8', opacity: 0.88, cls: 'aoki-arena-cloud', delay: 3, dur: 42 }));
    o.push(cloud(190, 292, 0.5, { outline: '#d4b8e0', fill: '#fbeef8', shade: '#e6d0ef', opacity: 0.8, cls: 'aoki-arena-cloud', delay: 8, dur: 48 }));
    o.push(roundTree(44, 630, 1.7, '#69c94d', '#a9ec6b', '#9a5d2e', '#2e6c2c'));
    o.push(pineTree(318, 628, 1.7));
    o.push(roundTree(-14, 660, 1.3, '#5ebd48', '#9fe363', '#9a5d2e', '#2e6c2c'));
    // 右侧山丘 + 风车
    o.push('<path d="M1110 650 C 1180 570 1270 540 1352 550 C 1444 520 1540 536 1620 574 L 1620 680 L 1110 680 Z" fill="url(#' + uid + '-hill)" stroke="#3f7a5a" stroke-width="5"/>');
    o.push('<g class="aoki-arena-windmill">' +
      '<path d="M1348 566 L 1356 464 L 1382 464 L 1390 566 Z" fill="#fff2ce" stroke="#6b4a27" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M1384 548 L 1385 480 L 1401 484 L 1398 556 Z" fill="#e8c78f" opacity=".75"/>' +
      '<path d="M1344 466 L 1369 426 L 1394 466 Z" fill="#ff9a5e" stroke="#6b4a27" stroke-width="5" stroke-linejoin="round"/>' +
      '<rect x="1360" y="532" width="16" height="34" rx="7" fill="#8a5a30" stroke="#6b4a27" stroke-width="3"/>' +
      '<g transform="translate(1369 470)">' +
        '<path d="M0 0 L -7 -46 L 7 -46 Z" fill="#fff7dd" stroke="#6b4a27" stroke-width="3.4" stroke-linejoin="round" transform="rotate(0)"/>' +
        '<path d="M0 0 L -7 -46 L 7 -46 Z" fill="#fff7dd" stroke="#6b4a27" stroke-width="3.4" stroke-linejoin="round" transform="rotate(90)"/>' +
        '<path d="M0 0 L -7 -46 L 7 -46 Z" fill="#fff7dd" stroke="#6b4a27" stroke-width="3.4" stroke-linejoin="round" transform="rotate(180)"/>' +
        '<path d="M0 0 L -7 -46 L 7 -46 Z" fill="#fff7dd" stroke="#6b4a27" stroke-width="3.4" stroke-linejoin="round" transform="rotate(270)"/>' +
        '<circle r="8" fill="#ffd76a" stroke="#6b4a27" stroke-width="3"/>' +
      '</g>' +
      '</g>');
    o.push(roundTree(1270, 630, 1.6, '#69c94d', '#a9ec6b', '#9a5d2e', '#2e6c2c'));
    o.push(roundTree(1490, 640, 1.35, '#5bbf47', '#a2e568', '#9a5d2e', '#2e6c2c'));
    o.push(roundTree(1568, 624, 1.7, '#69c94d', '#a9ec6b', '#9a5d2e', '#2e6c2c'));
    // 云与飞鸟
    o.push(cloud(420, 236, 1.0, { cls: 'aoki-arena-cloud', delay: 2, dur: 46 }));
    o.push(cloud(560, 320, 0.7, { opacity: 0.92, cls: 'aoki-arena-cloud', delay: 5, dur: 40 }));
    o.push(cloud(1046, 300, 0.66, { opacity: 0.92, cls: 'aoki-arena-cloud', delay: 7, dur: 44 }));
    o.push(cloud(1260, 232, 1.2, { cls: 'aoki-arena-cloud', delay: 4, dur: 50 }));
    o.push(cloud(1482, 352, 1.3, { cls: 'aoki-arena-cloud', delay: 9, dur: 52 }));
    o.push(cloud(96, 420, 1.15, { cls: 'aoki-arena-cloud', delay: 6, dur: 48 }));
    o.push(cloud(1050, 210, 0.72, { opacity: 0.9, cls: 'aoki-arena-cloud', delay: 1, dur: 42 }));
    o.push(cloud(770, 262, 0.62, { noOutline: true, opacity: 0.42, cls: 'aoki-arena-cloud', delay: 3, dur: 46 }));
    o.push(bird(470, 200, 1.5, '#ffffff'));
    o.push(bird(500, 178, 1.2, '#fff6d8', true));
    o.push(bird(1130, 360, 1.3, '#ffffff'));
    // 平台装饰
    var back = [
      '<ellipse cx="300" cy="760" rx="46" ry="14" fill="#fff6c8" opacity=".35"/>',
      tuft(214, 752, 2.0, '#3f8f2f'), tuft(372, 786, 1.7, '#3f8f2f'), tuft(1232, 756, 1.9, '#3f8f2f'),
      tuft(1392, 784, 1.7, '#3f8f2f'), tuft(538, 824, 1.5, '#3f8f2f'), tuft(1060, 826, 1.5, '#3f8f2f')
    ].join('');
    var front = [
      flower(274, 768, 12, '#fff5cf', '#ff9f3d'), flower(330, 794, 10, '#ffd7e2', '#fff3a8', '#d77c8f'),
      flower(1250, 770, 12, '#fff5cf', '#ff9f3d'), flower(1308, 792, 10, '#ffe2a0', '#ff8a3c'),
      flower(478, 816, 9, '#fff5cf', '#ff9f3d'), flower(1124, 818, 9, '#ffd7e2', '#fff3a8', '#d77c8f'),
      '<ellipse cx="162" cy="772" rx="18" ry="10" fill="#d5aa70" stroke="#6d421f" stroke-width="4"/><ellipse cx="157" cy="768" rx="7" ry="3.4" fill="#fff1c8" opacity=".6"/>',
      '<ellipse cx="1452" cy="762" rx="15" ry="8.5" fill="#d5aa70" stroke="#6d421f" stroke-width="4"/>',
      '<circle cx="1418" cy="806" r="11" fill="#ff7a6a" stroke="#8d3a2a" stroke-width="3"/><circle cx="1414" cy="802" r="3" fill="#fff6e8"/><rect x="1414" y="812" width="8" height="10" rx="3" fill="#fff1d6" stroke="#8d5a30" stroke-width="2.5"/>'
    ].join('');
    o.push(arenaPlatform(uid, pal, back, front));
    // 前景云
    o.push(cloud(48, 800, 1.7, { outline: '#c0dff5', fill: '#fffdf6', shade: '#d9ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 2, dur: 54 }));
    o.push(cloud(1556, 796, 1.7, { outline: '#c0dff5', fill: '#fffdf6', shade: '#d9ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 6, dur: 50 }));
    o.push(cloud(235, 888, 1.7, { outline: '#c0dff5', fill: '#ffffff', shade: '#d9ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 9, dur: 56 }));
    o.push(cloud(1368, 894, 1.8, { outline: '#c0dff5', fill: '#ffffff', shade: '#d9ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 4, dur: 58 }));
    return o.join('\n');
  }

  // ---------------- 第 2 章 · 潮风峡湾（海湾 · 灯塔 · 白帆） ----------------
  function arenaScene2(uid) {
    var sky = [[0, '#0f7cc9'], [0.26, '#1f9fdd'], [0.48, '#4fc9ef'], [0.68, '#93e4fa'], [0.84, '#d2f7ff'], [1, '#f4fdff']];
    var pal = ARENA_PAL[2];
    var extra = [
      '<radialGradient id="' + uid + '-sunGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fffde0" stop-opacity="0.95"/><stop offset="0.45" stop-color="#c8f8ff" stop-opacity="0.55"/><stop offset="1" stop-color="#c8f8ff" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-sun" cx="0.42" cy="0.36" r="0.7"><stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#edfdff"/><stop offset="1" stop-color="#8fe2f8"/></radialGradient>',
      '<linearGradient id="' + uid + '-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8be9f8"/><stop offset="0.35" stop-color="#4fcbea"/><stop offset="1" stop-color="#1878ad"/></linearGradient>',
      '<linearGradient id="' + uid + '-cliff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#54b8c9"/><stop offset="0.5" stop-color="#2b829d"/><stop offset="1" stop-color="#124c6b"/></linearGradient>',
      '<linearGradient id="' + uid + '-cliff2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fa8bd"/><stop offset="1" stop-color="#0f4360"/></linearGradient>',
      '<radialGradient id="' + uid + '-lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fffbe0" stop-opacity="0.98"/><stop offset="0.5" stop-color="#ffe680" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="' + uid + '-lighthouse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#ffe8c4"/></linearGradient>'
    ].join('');
    var o = [];
    o.push(arenaBaseDefs(uid, sky, pal, extra));
    o.push('<rect width="1600" height="900" fill="url(#' + uid + '-sky)"/>');
    // 太阳
    o.push('<g class="aoki-arena-sun">' +
      '<circle cx="252" cy="242" r="190" fill="url(#' + uid + '-sunGlow)"/>' +
      '<g class="aoki-arena-rays">' + rayBurst(252, 242, 66, 86, 14, '#e8fdff', 5.5, -90) + '</g>' +
      '<circle cx="252" cy="242" r="50" fill="url(#' + uid + '-sun)" stroke="#bdefff" stroke-width="4"/>' +
      '<circle cx="252" cy="242" r="39" fill="none" stroke="#ffffff" stroke-width="3" opacity=".85"/>' +
      '</g>');
    // 远处海面
    o.push('<rect x="0" y="512" width="1600" height="190" fill="url(#' + uid + '-sea)"/>');
    o.push('<path d="M0 514 H 1600" stroke="#e8fdff" stroke-width="4" opacity=".6"/>');
    // 远海小岛与帆
    o.push('<g opacity=".72">' + farIslet(610, 472, 1.6, { grass: '#a5ecd8', rock: '#4ea7c0', tree: '#52cdb5' }, false) + '</g>');
    o.push('<g opacity=".66">' + farIslet(900, 462, 1.25, { grass: '#a5ecd8', rock: '#4ea7c0', tree: '#52cdb5' }, true) + '</g>');
    o.push('<g opacity=".6">' + farIslet(1068, 486, 1.0, { grass: '#a5ecd8', rock: '#4ea7c0', tree: '#52cdb5' }, false) + '</g>');
    o.push('<g transform="translate(716 494) scale(1.5)"><path d="M-18 6 L 18 6 L 12 15 L -10 15 Z" fill="#ff9a7e" stroke="#5b3a24" stroke-width="3"/><path d="M0 6 L 0 -22" stroke="#5b3a24" stroke-width="3.4"/><path d="M2 -22 C 13 -14 19 -5 20 2 L 2 2 Z" fill="#fffdf4" stroke="#3a5d72" stroke-width="3"/><path d="M-2 -15 C -9 -9 -13 -3 -15 2 L -2 2 Z" fill="#ffe6b0" stroke="#3a5d72" stroke-width="3"/></g>');
    // 海面波纹
    var waves = '';
    for (var wi = 0; wi < 7; wi++) {
      var wx = 360 + wi * 185 + (wi % 2) * 42;
      waves += '<path d="M' + wx + ' ' + (528 + (wi % 3) * 14) + ' q 14 -8 28 0 q 14 8 28 0" fill="none" stroke="#e8fdff" stroke-width="4" stroke-linecap="round" opacity="' + (0.45 + (wi % 2) * 0.2) + '"/>';
    }
    o.push(waves);
    // 左侧悬崖 + 灯塔
    o.push('<g class="aoki-arena-lighthouse">' +
      '<path d="M-40 660 C 10 590 60 540 112 512 L 232 500 C 296 516 346 570 390 660 Z" fill="url(#' + uid + '-cliff)" stroke="#0d3c58" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M112 514 C 150 504 196 500 232 502 C 264 508 292 522 314 542 C 270 524 228 520 190 526 C 160 528 132 530 112 514 Z" fill="#7fe2a8" stroke="#155b5c" stroke-width="4"/>' +
      '<path d="M60 560 C 46 590 40 618 32 650 M170 540 C 160 574 156 610 150 648 M270 560 C 280 590 292 620 300 646" fill="none" stroke="#6fd2e0" stroke-width="4" opacity=".45" stroke-linecap="round"/>' +
      // 灯塔
      '<circle cx="158" cy="352" r="94" fill="url(#' + uid + '-lamp)"/>' +
      '<path d="M158 352 L 22 330 L 22 386 Z" fill="#fff3a6" opacity=".3"/>' +
      '<path d="M158 352 L 282 330 L 282 386 Z" fill="#fff3a6" opacity=".24"/>' +
      '<path d="M112 510 L 128 332 L 188 332 L 204 510 Z" fill="url(#' + uid + '-lighthouse)" stroke="#1f4f68" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M116 484 L 121 442 L 195 442 L 200 484 Z" fill="#ff7c6e"/>' +
      '<path d="M124 398 L 128 360 L 188 360 L 192 398 Z" fill="#ff7c6e"/>' +
      '<path d="M114 512 L 120 438 L 196 438 L 202 512 Z" fill="none" stroke="#1f4f68" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M134 510 L 134 486 A 20 20 0 0 1 174 486 L 174 510 Z" fill="#1f4f68"/>' +
      '<rect x="144" y="400" width="22" height="30" rx="10" fill="#1f4f68"/>' +
      '<rect x="110" y="316" width="98" height="22" rx="10" fill="#ffd15c" stroke="#1f4f68" stroke-width="5"/>' +
      '<rect x="130" y="282" width="62" height="36" rx="6" fill="#fff2a8" stroke="#1f4f68" stroke-width="5"/>' +
      '<path d="M161 282 V 318 M130 300 H 192 M139 284 L 151 318 M183 284 L 171 318" stroke="#1f4f68" stroke-width="3.4"/>' +
      '<path d="M126 282 C 126 252 196 252 196 282 Z" fill="#ff7c6e" stroke="#1f4f68" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M161 256 V 228" stroke="#1f4f68" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M161 230 L 194 240 L 161 250 Z" fill="#ffd15c" stroke="#1f4f68" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<circle cx="161" cy="256" r="8" fill="#ffe27a" stroke="#1f4f68" stroke-width="3.4"/>' +
      // 小屋
      '<path d="M232 496 L 240 456 L 286 456 L 294 496 Z" fill="#fff6e0" stroke="#1f4f68" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M226 458 L 263 428 L 300 458 Z" fill="#ff8a72" stroke="#1f4f68" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<rect x="254" y="472" width="16" height="24" rx="4" fill="#2a5874"/>' +
      '</g>');
    // 右侧海上拱岩 + 棕榈 + 帆船
    o.push('<g class="aoki-arena-searock">' +
      '<path d="M1300 660 C 1304 570 1340 508 1400 478 C 1462 446 1528 466 1564 518 C 1588 556 1604 606 1610 660 Z" fill="url(#' + uid + '-cliff2)" stroke="#0d3c58" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M1392 660 C 1392 606 1408 566 1446 544 C 1486 520 1522 542 1536 584 C 1544 610 1552 636 1556 660 Z" fill="#7fd8ee" stroke="#0d3c58" stroke-width="5"/>' +
      '<path d="M1396 664 C 1396 612 1414 572 1448 552 C 1480 532 1510 546 1524 580 C 1508 562 1486 556 1464 564 C 1430 578 1414 616 1408 664 Z" fill="#2b829d" stroke="#0d3c58" stroke-width="4"/>' +
      '<path d="M1352 512 C 1396 486 1460 484 1508 506 C 1458 500 1404 508 1364 528 Z" fill="#7fe2a8" stroke="#155b5c" stroke-width="3.4"/>' +
      '</g>');
    o.push('<g transform="translate(1512 500)"><path d="M0 0 C -4 -26 -18 -46 -36 -58" fill="none" stroke="#4a2a1a" stroke-width="9" stroke-linecap="round"/><path d="M0 0 C -4 -26 -18 -46 -36 -58" fill="none" stroke="#b9763f" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-36 -58 C -60 -74 -82 -68 -92 -52 C -72 -58 -52 -56 -36 -58 Z" fill="#43d2a8" stroke="#0f5e5c" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<path d="M-36 -58 C -26 -82 -4 -86 14 -74 C -8 -74 -24 -68 -36 -58 Z" fill="#63e6bc" stroke="#0f5e5c" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<path d="M-36 -58 C -48 -84 -34 -100 -18 -102 C -24 -88 -26 -72 -36 -58 Z" fill="#33ba96" stroke="#0f5e5c" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<circle cx="-38" cy="-52" r="5" fill="#8a5a2a" stroke="#4a2a1a" stroke-width="2.5"/></g>');
    // 大帆船
    o.push('<g transform="translate(1436 566) scale(1.9)">' +
      '<path d="M-24 8 L 26 8 L 18 20 L -14 20 Z" fill="#ff9a7a" stroke="#5b3a24" stroke-width="3"/><path d="M-22 11 L 24 11" stroke="#ffe27a" stroke-width="3"/>' +
      '<path d="M0 8 L 0 -38" stroke="#5b3a24" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M3 -38 C 20 -27 30 -11 32 4 L 3 4 Z" fill="#fffdf4" stroke="#2c5066" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-3 -28 C -16 -18 -24 -6 -27 4 L -3 4 Z" fill="#ffe6b0" stroke="#2c5066" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M3 -22 L 21 -6 L 3 -6 Z" fill="#ff8a6a" opacity=".9"/>' +
      '<path d="M-34 30 q 13 -7 26 0 q 13 7 26 0" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".8"/>' +
      '</g>');
    // 云与鸟
    o.push(cloud(432, 226, 1.0, { cls: 'aoki-arena-cloud', delay: 2, dur: 46 }));
    o.push(cloud(568, 316, 0.66, { opacity: 0.94, cls: 'aoki-arena-cloud', delay: 5, dur: 40 }));
    o.push(cloud(1028, 268, 0.7, { opacity: 0.94, cls: 'aoki-arena-cloud', delay: 7, dur: 44 }));
    o.push(cloud(1188, 204, 0.8, { opacity: 0.95, cls: 'aoki-arena-cloud', delay: 3, dur: 42 }));
    o.push(cloud(1268, 318, 1.15, { cls: 'aoki-arena-cloud', delay: 8, dur: 50 }));
    o.push(cloud(64, 420, 1.2, { cls: 'aoki-arena-cloud', delay: 6, dur: 48 }));
    o.push(cloud(792, 240, 0.56, { noOutline: true, opacity: 0.45, cls: 'aoki-arena-cloud', delay: 4, dur: 46 }));
    o.push(bird(464, 190, 1.5, '#ffffff'));
    o.push(bird(492, 170, 1.15, '#ffffff', true));
    o.push(bird(1096, 330, 1.3, '#ffffff'));
    o.push(bird(1128, 352, 1.0, '#eaffff', true));
    // 平台装饰：贝壳、海星、潮池
    var back = [
      '<ellipse cx="292" cy="756" rx="52" ry="15" fill="#b8fbff" opacity=".5" stroke="#2aa9bd" stroke-width="3"/>',
      '<ellipse cx="1306" cy="760" rx="46" ry="14" fill="#b8fbff" opacity=".5" stroke="#2aa9bd" stroke-width="3"/>',
      tuft(196, 752, 2.1, '#1c8a7e'), tuft(376, 786, 1.7, '#1c8a7e'), tuft(1228, 760, 2.0, '#1c8a7e'),
      tuft(1394, 784, 1.7, '#1c8a7e'), tuft(520, 824, 1.5, '#1c8a7e'), tuft(1076, 826, 1.5, '#1c8a7e')
    ].join('');
    var front = [
      '<g transform="translate(264 780) rotate(12)"><path d="' + starPath5(16, 0.46) + '" fill="#ff9bb0" stroke="#a8425b" stroke-width="3.4"/><circle r="3.4" fill="#ffe7c4"/></g>',
      '<g transform="translate(1330 786) rotate(-14)"><path d="' + starPath5(14, 0.46) + '" fill="#ffd36a" stroke="#a86a22" stroke-width="3.2"/><circle r="3" fill="#fff7d8"/></g>',
      '<g transform="translate(1252 766)"><path d="M0 10 C 0 -6 22 -6 22 10 C 22 19 8 21 0 21 Z" fill="#ffe6cb" stroke="#a86a3c" stroke-width="3.6"/><path d="M6 5 V 19 M12 4 V 19 M18 6 V 18" stroke="#d29a63" stroke-width="2.8"/></g>',
      '<g transform="translate(474 812)"><path d="M0 10 C 0 -4 20 -4 20 10 C 20 18 8 20 0 20 Z" fill="#ffe6cb" stroke="#a86a3c" stroke-width="3.4"/><path d="M6 5 V 18 M12 4 V 18" stroke="#d29a63" stroke-width="2.6"/></g>',
      '<ellipse cx="160" cy="772" rx="17" ry="9" fill="#2aa9bd" stroke="#0f4157" stroke-width="4"/><ellipse cx="157" cy="769" rx="7" ry="3" fill="#b8fbff" opacity=".7"/>',
      '<circle cx="1456" cy="798" r="8" fill="none" stroke="#eaffff" stroke-width="3.4"/><circle cx="1472" cy="780" r="5" fill="none" stroke="#eaffff" stroke-width="3"/>',
      '<circle cx="352" cy="804" r="6" fill="#fff7d8" opacity=".8"/><circle cx="384" cy="812" r="4" fill="#fff7d8" opacity=".7"/>'
    ].join('');
    o.push(arenaPlatform(uid, pal, back, front));
    o.push(cloud(48, 800, 1.7, { outline: '#bfe0f6', fill: '#fffef8', shade: '#d6ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 2, dur: 54 }));
    o.push(cloud(1556, 796, 1.7, { outline: '#bfe0f6', fill: '#fffef8', shade: '#d6ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 6, dur: 50 }));
    o.push(cloud(235, 888, 1.7, { outline: '#bfe0f6', fill: '#ffffff', shade: '#d6ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 9, dur: 56 }));
    o.push(cloud(1368, 894, 1.8, { outline: '#bfe0f6', fill: '#ffffff', shade: '#d6ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 4, dur: 58 }));
    return o.join('\n');
  }

  // ---------------- 第 3 章 · 暮影遗迹（紫暮 · 断柱 · 光之传送门） ----------------
  function arenaScene3(uid) {
    var sky = [[0, '#1d164d'], [0.28, '#34277a'], [0.5, '#5a3ba8'], [0.7, '#8d50c8'], [0.86, '#cf7bc9'], [1, '#ffb0c8']];
    var pal = ARENA_PAL[3];
    var extra = [
      '<radialGradient id="' + uid + '-moonGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff3c8" stop-opacity="0.75"/><stop offset="0.5" stop-color="#e8c8ff" stop-opacity="0.3"/><stop offset="1" stop-color="#e8c8ff" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-moon" cx="0.4" cy="0.36" r="0.7"><stop offset="0" stop-color="#fffde8"/><stop offset="0.6" stop-color="#fff0b8"/><stop offset="1" stop-color="#e8c078"/></radialGradient>',
      '<radialGradient id="' + uid + '-neb" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff8fe0" stop-opacity="0.35"/><stop offset="0.55" stop-color="#a06ae8" stop-opacity="0.18"/><stop offset="1" stop-color="#a06ae8" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-portal" cx="0.5" cy="0.45" r="0.65"><stop offset="0" stop-color="#fffde8"/><stop offset="0.3" stop-color="#aefcff"/><stop offset="0.62" stop-color="#66d8ff"/><stop offset="0.86" stop-color="#9a6cff"/><stop offset="1" stop-color="#4a2a9a"/></radialGradient>',
      '<radialGradient id="' + uid + '-portalGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#8ff6ff" stop-opacity="0.8"/><stop offset="0.55" stop-color="#b07bff" stop-opacity="0.35"/><stop offset="1" stop-color="#b07bff" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="' + uid + '-ruin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbb8f5"/><stop offset="0.55" stop-color="#8f79cc"/><stop offset="1" stop-color="#5b459a"/></linearGradient>',
      '<linearGradient id="' + uid + '-ruinDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b50b5"/><stop offset="1" stop-color="#35246e"/></linearGradient>',
      '<linearGradient id="' + uid + '-crystal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ff"/><stop offset="0.45" stop-color="#d483ff"/><stop offset="1" stop-color="#7a3fe0"/></linearGradient>',
      '<linearGradient id="' + uid + '-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b45a8"/><stop offset="1" stop-color="#2c1f66"/></linearGradient>'
    ].join('');
    var o = [];
    o.push(arenaBaseDefs(uid, sky, pal, extra));
    o.push('<rect width="1600" height="900" fill="url(#' + uid + '-sky)"/>');
    o.push('<ellipse cx="620" cy="370" rx="560" ry="300" fill="url(#' + uid + '-neb)"/>');
    o.push('<ellipse cx="1120" cy="480" rx="480" ry="240" fill="url(#' + uid + '-neb)" opacity=".7"/>');
    // 星
    o.push(starField(0, 60, 1600, 470, 46, 31, 2, 5.5, ['#ffffff', '#fff3c0', '#ffd8fa', '#cfe8ff'], 'aoki-arena-tw', 0.82));
    // 月亮
    o.push('<g class="aoki-arena-moon">' +
      '<circle cx="1336" cy="238" r="190" fill="url(#' + uid + '-moonGlow)"/>' +
      '<circle cx="1336" cy="238" r="86" fill="url(#' + uid + '-moon)" stroke="#e6bc6a" stroke-width="4"/>' +
      '<ellipse cx="1308" cy="208" rx="22" ry="16" fill="#f0d38e" opacity=".7"/><ellipse cx="1362" cy="262" rx="16" ry="12" fill="#f0d38e" opacity=".6"/><ellipse cx="1348" cy="206" rx="9" ry="7" fill="#f0d38e" opacity=".55"/><ellipse cx="1300" cy="268" rx="8" ry="6" fill="#f0d38e" opacity=".5"/>' +
      '</g>');
    // 中央远山
    o.push('<path d="M240 660 C 360 590 480 620 600 580 C 700 548 770 600 880 576 C 1010 548 1140 590 1360 634 L 1360 690 L 240 690 Z" fill="url(#' + uid + '-hill)" opacity=".72"/>');
    o.push('<path d="M0 660 C 100 596 220 580 340 616 L 430 660 Z" fill="url(#' + uid + '-hill)"/>');
    // 左侧遗迹传送门
    o.push('<g class="aoki-arena-gate">' +
      '<ellipse cx="214" cy="470" rx="170" ry="160" fill="url(#' + uid + '-portalGlow)"/>' +
      // 石台
      '<path d="M84 630 C 90 594 140 572 214 572 C 288 572 338 594 344 630 Z" fill="url(#' + uid + '-ruinDark)" stroke="#231444" stroke-width="6"/>' +
      // 拱
      '<path d="M140 600 L 140 432 A 74 70 0 0 1 288 432 L 288 600" fill="none" stroke="#231444" stroke-width="34" stroke-linecap="round"/>' +
      '<path d="M140 600 L 140 432 A 74 70 0 0 1 288 432 L 288 600" fill="none" stroke="url(#' + uid + '-ruin)" stroke-width="23" stroke-linecap="round"/>' +
      '<path d="M140 600 L 140 432 A 74 70 0 0 1 288 432 L 288 600" fill="none" stroke="#f4e9ff" stroke-width="5" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M162 600 L 162 438 A 54 52 0 0 1 270 438 L 270 600 Z" fill="url(#' + uid + '-portal)"/>' +
      '<ellipse cx="216" cy="490" rx="26" ry="48" fill="none" stroke="#ffffff" stroke-width="4" opacity=".6" transform="rotate(18 216 490)"/>' +
      '<path d="M190 560 C 206 532 236 540 232 502 C 228 468 210 456 220 424" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".8"/>' +
      sparkle(202, 468, 10, '#ffffff', 'aoki-arena-tw', 0.5, 0.95) + sparkle(244, 522, 8, '#fff3c0', 'aoki-arena-tw', 1.6, 0.95) +
      // 左右断柱
      '<path d="M48 640 L 54 456 L 86 448 L 94 640 Z" fill="url(#' + uid + '-ruin)" stroke="#231444" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M42 456 L 98 446 L 102 470 L 46 480 Z" fill="#d9c8ff" stroke="#231444" stroke-width="5"/>' +
      '<path d="M60 480 V 630 M72 478 V 630 M84 476 V 630" stroke="#7a63bd" stroke-width="3.4" opacity=".7"/>' +
      '<path d="M318 640 L 322 492 L 356 486 L 360 640 Z" fill="url(#' + uid + '-ruin)" stroke="#231444" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M316 490 L 352 478 L 364 500 L 334 514 Z" fill="#d9c8ff" stroke="#231444" stroke-width="5"/>' +
      // 漂浮石
      '<path d="M370 420 L 394 404 L 420 416 L 420 440 L 396 452 L 374 440 Z" fill="url(#' + uid + '-ruinDark)" stroke="#231444" stroke-width="5"/>' +
      '<path d="M24 430 L 42 418 L 62 428 L 60 448 L 42 458 L 26 448 Z" fill="url(#' + uid + '-ruinDark)" stroke="#231444" stroke-width="5"/>' +
      '</g>');
    // 左侧枯树
    o.push('<g class="aoki-arena-deadtree"><path d="M44 630 C 38 588 52 560 40 520 C 32 490 46 466 70 446" fill="none" stroke="#1c1038" stroke-width="12" stroke-linecap="round"/><path d="M42 530 C 20 512 12 488 10 464 M44 494 C 64 478 82 454 86 430 M40 556 C 22 552 8 538 0 520" fill="none" stroke="#1c1038" stroke-width="7" stroke-linecap="round"/><circle cx="10" cy="462" r="7" fill="#9ff6ff"/><circle cx="86" cy="428" r="7" fill="#ff9be8"/></g>');
    // 右侧残塔与水晶
    o.push('<g class="aoki-arena-ruintower">' +
      '<path d="M1366 640 L 1374 452 L 1396 430 L 1420 452 L 1426 410 L 1452 430 L 1460 444 L 1470 640 Z" fill="url(#' + uid + '-ruin)" stroke="#231444" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M1404 452 V 414 M1436 432 V 410" stroke="#231444" stroke-width="5"/>' +
      '<path d="M1400 520 L 1400 494 A 13 15 0 0 1 1426 494 L 1426 520 Z" fill="#ffd8fa" opacity=".85" stroke="#231444" stroke-width="4"/>' +
      '<path d="M1408 640 V 560 M1436 640 V 548 M1384 640 V 590" stroke="#7a63bd" stroke-width="4" opacity=".7"/>' +
      '</g>');
    o.push('<g class="aoki-arena-crystals">' +
      '<ellipse cx="1528" cy="576" rx="70" ry="60" fill="#d58cff" opacity=".28"/>' +
      '<path d="M1510 640 L 1498 548 L 1522 486 L 1544 550 L 1540 640 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M1540 640 L 1552 560 L 1574 512 L 1586 574 L 1572 640 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="5.5" stroke-linejoin="round"/>' +
      '<path d="M1498 640 L 1482 590 L 1470 552 L 1496 580 L 1512 640 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M1516 620 L 1514 516 M1558 620 L 1568 556" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity=".65"/>' +
      '</g>');
    o.push('<g class="aoki-arena-crystals">' +
      '<path d="M396 640 L 388 566 L 404 522 L 418 572 L 416 640 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M416 640 L 426 588 L 440 560 L 448 600 L 440 640 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="4.6" stroke-linejoin="round"/>' +
      '</g>');
    // 幽光
    o.push(sparkle(1236, 430, 14, '#9ff6ff', 'aoki-arena-tw', 0.8, 0.9) + sparkle(1170, 500, 8, '#ff9be8', 'aoki-arena-tw', 1.9, 0.85));
    o.push('<circle cx="1190" cy="408" r="9" fill="#9ff6ff" opacity=".8"/><circle cx="952" cy="322" r="6" fill="#ffd8fa" opacity=".75"/><circle cx="1304" cy="404" r="7" fill="#ffd8fa" opacity=".75"/>');
    // 紫云
    o.push(cloud(360, 296, 1.15, { outline: '#5a3f9e', fill: '#b294ea', shade: '#8467c8', opacity: 0.85, cls: 'aoki-arena-cloud', delay: 3, dur: 46 }));
    o.push(cloud(880, 236, 0.8, { noOutline: true, fill: '#d0b4f5', opacity: 0.36, cls: 'aoki-arena-cloud', delay: 6, dur: 42 }));
    o.push(cloud(1050, 360, 1.0, { outline: '#5a3f9e', fill: '#b294ea', shade: '#8467c8', opacity: 0.82, cls: 'aoki-arena-cloud', delay: 8, dur: 48 }));
    o.push(cloud(98, 428, 1.25, { outline: '#5a3f9e', fill: '#a98be6', shade: '#7d60c4', opacity: 0.9, cls: 'aoki-arena-cloud', delay: 5, dur: 44 }));
    o.push(cloud(1540, 440, 1.25, { outline: '#5a3f9e', fill: '#a98be6', shade: '#7d60c4', opacity: 0.9, cls: 'aoki-arena-cloud', delay: 1, dur: 50 }));
    // 平台：符文阵
    var back = [
      '<g opacity=".62"><circle cx="800" cy="706" r="88" fill="none" stroke="#aefcff" stroke-width="4" stroke-dasharray="10 10"/>' +
      '<circle cx="800" cy="706" r="66" fill="none" stroke="#ff9be8" stroke-width="3" opacity=".8"/>' +
      '<path d="' + starPath(46) + '" fill="none" stroke="#b6f8ff" stroke-width="3.4" transform="translate(800 706)"/>' +
      '<circle cx="800" cy="618" r="7" fill="#aefcff"/><circle cx="800" cy="794" r="7" fill="#aefcff"/>' +
      '<circle cx="712" cy="706" r="6" fill="#ffd8fa"/><circle cx="888" cy="706" r="6" fill="#ffd8fa"/></g>'
    ].join('');
    var front = [
      '<g class="aoki-arena-crystals">' +
      '<path d="M204 794 L 186 730 L 210 686 L 232 734 L 232 794 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M232 794 L 244 748 L 262 720 L 272 758 L 262 794 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="4.4" stroke-linejoin="round"/>' +
      '<path d="M180 794 L 166 760 L 156 730 L 178 750 L 196 794 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="4.2" stroke-linejoin="round"/>' +
      '<path d="M1368 792 L 1352 732 L 1374 692 L 1394 738 L 1394 792 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M1394 792 L 1408 752 L 1424 728 L 1432 764 L 1424 792 Z" fill="url(#' + uid + '-crystal)" stroke="#231444" stroke-width="4.4" stroke-linejoin="round"/>' +
      '</g>',
      '<path d="M430 804 L 454 790 L 468 804 L 446 818 Z" fill="#8f79cc" stroke="#231444" stroke-width="4"/>',
      '<path d="M1130 812 L 1156 796 L 1172 812 L 1146 824 Z" fill="#8f79cc" stroke="#231444" stroke-width="4"/>',
      '<circle cx="306" cy="790" r="6" fill="#aefcff" opacity=".8"/><circle cx="330" cy="800" r="4" fill="#ffd8fa" opacity=".8"/><circle cx="1304" cy="800" r="5" fill="#aefcff" opacity=".8"/><circle cx="1284" cy="786" r="4" fill="#ffd8fa" opacity=".8"/>'
    ].join('');
    o.push(arenaPlatform(uid, pal, back, front));
    o.push(cloud(40, 798, 1.65, { outline: '#6a54b8', fill: '#cbb6f2', shade: '#a08adf', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 2, dur: 54 }));
    o.push(cloud(1566, 796, 1.65, { outline: '#6a54b8', fill: '#cbb6f2', shade: '#a08adf', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 6, dur: 50 }));
    o.push(cloud(230, 890, 1.7, { outline: '#6a54b8', fill: '#d8c6f7', shade: '#b29ae6', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 9, dur: 56 }));
    o.push(cloud(1376, 894, 1.75, { outline: '#6a54b8', fill: '#d8c6f7', shade: '#b29ae6', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 4, dur: 58 }));
    return o.join('\n');
  }

  // ---------------- 第 4 章 · 霜星高原（极光 · 雪山 · 冰晶松林） ----------------
  function arenaScene4(uid) {
    var sky = [[0, '#1b5da6'], [0.28, '#3184c9'], [0.52, '#69bce9'], [0.72, '#abe5ff'], [0.88, '#dcf8ff'], [1, '#f6fdff']];
    var pal = ARENA_PAL[4];
    var extra = [
      '<radialGradient id="' + uid + '-sunGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="0.5" stop-color="#c8f6ff" stop-opacity="0.45"/><stop offset="1" stop-color="#c8f6ff" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-sun" cx="0.42" cy="0.36" r="0.7"><stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#f0fdff"/><stop offset="1" stop-color="#9fe2fa"/></radialGradient>',
      '<linearGradient id="' + uid + '-aur1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#58ffc4" stop-opacity="0"/><stop offset="0.22" stop-color="#63ffcf"/><stop offset="0.52" stop-color="#7fe8ff"/><stop offset="0.8" stop-color="#c4a6ff"/><stop offset="1" stop-color="#c4a6ff" stop-opacity="0"/></linearGradient>',
      '<linearGradient id="' + uid + '-aur2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9bed" stop-opacity="0"/><stop offset="0.3" stop-color="#ff9bed"/><stop offset="0.62" stop-color="#c9a6ff"/><stop offset="0.85" stop-color="#9fe8ff"/><stop offset="1" stop-color="#9fe8ff" stop-opacity="0"/></linearGradient>',
      '<linearGradient id="' + uid + '-aur3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a6ffe2" stop-opacity="0"/><stop offset="0.45" stop-color="#b6ffd9"/><stop offset="0.8" stop-color="#8fe9ff"/><stop offset="1" stop-color="#8fe9ff" stop-opacity="0"/></linearGradient>',
      '<linearGradient id="' + uid + '-snowmt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.4" stop-color="#e2f7ff"/><stop offset="1" stop-color="#86c2ea"/></linearGradient>',
      '<linearGradient id="' + uid + '-snowmtR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4fdff"/><stop offset="0.45" stop-color="#c8edff"/><stop offset="1" stop-color="#6caede"/></linearGradient>',
      '<linearGradient id="' + uid + '-ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4feff"/><stop offset="0.42" stop-color="#9cecff"/><stop offset="1" stop-color="#35b0ef"/></linearGradient>',
      '<filter id="' + uid + '-blur" x="-10%" y="-80%" width="120%" height="260%"><feGaussianBlur stdDeviation="16"/></filter>'
    ].join('');
    var o = [];
    o.push(arenaBaseDefs(uid, sky, pal, extra));
    o.push('<rect width="1600" height="900" fill="url(#' + uid + '-sky)"/>');
    // 极光
    o.push('<g class="aoki-arena-aurora">' +
      '<path d="M-80 330 C 120 200 300 330 480 246 C 640 170 770 260 930 214 C 1090 170 1260 246 1450 190 C 1530 166 1600 178 1680 160" fill="none" stroke="url(#' + uid + '-aur1)" stroke-width="56" opacity=".3" filter="url(#' + uid + '-blur)"/>' +
      '<path d="M-80 330 C 120 200 300 330 480 246 C 640 170 770 260 930 214 C 1090 170 1260 246 1450 190 C 1530 166 1600 178 1680 160" fill="none" stroke="url(#' + uid + '-aur1)" stroke-width="20" opacity=".8"/>' +
      '<path d="M-60 382 C 140 274 340 370 520 300 C 690 238 820 320 990 270 C 1170 220 1340 300 1640 242" fill="none" stroke="url(#' + uid + '-aur2)" stroke-width="34" opacity=".34" filter="url(#' + uid + '-blur)"/>' +
      '<path d="M-60 382 C 140 274 340 370 520 300 C 690 238 820 320 990 270 C 1170 220 1340 300 1640 242" fill="none" stroke="url(#' + uid + '-aur2)" stroke-width="11" opacity=".76"/>' +
      '<path d="M120 230 C 320 150 500 224 680 172 C 840 126 1004 190 1180 154" fill="none" stroke="url(#' + uid + '-aur3)" stroke-width="8" opacity=".7"/>' +
      '</g>');
    o.push(starField(0, 70, 1600, 400, 26, 44, 2, 5, ['#ffffff', '#eaffff', '#fff3c0'], 'aoki-arena-tw', 0.8));
    // 冰蓝太阳
    o.push('<g class="aoki-arena-sun">' +
      '<circle cx="252" cy="250" r="180" fill="url(#' + uid + '-sunGlow)"/>' +
      '<g class="aoki-arena-rays">' + rayBurst(252, 250, 62, 82, 14, '#e8fdff', 5.5, -90) + '</g>' +
      '<circle cx="252" cy="250" r="48" fill="url(#' + uid + '-sun)" stroke="#c2f0ff" stroke-width="4"/>' +
      '<circle cx="252" cy="250" r="37" fill="none" stroke="#ffffff" stroke-width="3" opacity=".85"/>' +
      '</g>');
    // 中央远雪峰
    o.push('<path d="M430 660 L 520 520 L 580 580 L 660 486 L 730 560 L 800 500 L 880 584 L 960 510 L 1040 590 L 1120 528 L 1200 660 Z" fill="#b6e2fa" opacity=".55"/>');
    o.push('<path d="M660 486 L 684 526 L 672 518 L 662 530 L 650 516 L 638 528 Z M960 510 L 982 544 L 970 536 L 960 548 L 948 534 L 938 544 Z" fill="#ffffff" opacity=".7"/>');
    // 左侧雪山群
    o.push('<g class="aoki-arena-snowpeaks">' +
      '<path d="M-50 640 L 60 318 L 132 416 L 222 276 L 330 462 L 388 396 L 490 640 Z" fill="url(#' + uid + '-snowmt)" stroke="#245b8c" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M222 276 L 268 356 L 244 338 L 226 362 L 204 334 L 180 356 Z" fill="#ffffff" stroke="#245b8c" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M60 318 L 92 372 L 76 358 L 60 378 L 42 356 L 26 372 Z" fill="#ffffff" stroke="#245b8c" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M388 396 L 414 438 L 398 428 L 386 444 L 372 426 L 360 438 Z" fill="#ffffff" stroke="#245b8c" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M222 276 L 268 356 L 250 344 L 238 372 L 230 394 L 232 420 L 252 474 L 300 560 L 330 640 L 400 640 L 300 362 Z" fill="#6aa6d8" opacity=".42"/>' +
      '<path d="M20 560 L 76 500 L 120 540 L 160 486 L 210 548 L 260 510 L 310 570 L 350 536 L 400 600 L -20 640 Z" fill="#e8faff" opacity=".75"/>' +
      '</g>');
    o.push(pineTree(-14, 648, 2.4));
    o.push(pineTree(372, 622, 2.1));
    o.push(pineTree(316, 660, 1.7));
    // 右侧雪山与冰晶
    o.push('<g class="aoki-arena-snowpeaks">' +
      '<path d="M1140 640 L 1230 452 L 1300 500 L 1412 320 L 1510 480 L 1570 418 L 1660 640 Z" fill="url(#' + uid + '-snowmtR)" stroke="#245b8c" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M1412 320 L 1454 390 L 1432 374 L 1414 398 L 1394 370 L 1370 392 Z" fill="#ffffff" stroke="#245b8c" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M1230 452 L 1258 502 L 1242 490 L 1228 508 L 1212 488 L 1198 500 Z" fill="#ffffff" stroke="#245b8c" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M1570 418 L 1594 458 L 1580 448 L 1568 464 L 1554 446 L 1542 458 Z" fill="#ffffff" stroke="#245b8c" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M1412 320 L 1454 390 L 1440 378 L 1428 410 L 1430 448 L 1476 530 L 1510 640 L 1600 640 L 1500 380 Z" fill="#5e9fd6" opacity=".38"/>' +
      '</g>');
    o.push(pineTree(1216, 646, 2.3));
    o.push(pineTree(1544, 634, 2.1));
    o.push(pineTree(1600, 656, 1.7));
    // 右侧冰晶簇
    o.push('<g class="aoki-arena-crystals">' +
      '<ellipse cx="1512" cy="588" rx="84" ry="70" fill="#c8f8ff" opacity=".35"/>' +
      '<path d="M1494 650 L 1478 558 L 1506 488 L 1534 560 L 1530 650 Z" fill="url(#' + uid + '-ice)" stroke="#2467a0" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M1530 650 L 1548 570 L 1574 520 L 1588 580 L 1572 650 Z" fill="url(#' + uid + '-ice)" stroke="#2467a0" stroke-width="5.5" stroke-linejoin="round"/>' +
      '<path d="M1480 650 L 1458 598 L 1444 556 L 1470 584 L 1494 650 Z" fill="url(#' + uid + '-ice)" stroke="#2467a0" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M1504 628 L 1500 514 M1548 628 L 1568 556 M1472 628 L 1458 576" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>' +
      '</g>');
    // 云与鸟
    o.push(cloud(430, 226, 1.0, { cls: 'aoki-arena-cloud', delay: 2, dur: 48 }));
    o.push(cloud(580, 316, 0.64, { opacity: 0.94, cls: 'aoki-arena-cloud', delay: 5, dur: 42 }));
    o.push(cloud(1010, 288, 0.68, { opacity: 0.94, cls: 'aoki-arena-cloud', delay: 7, dur: 44 }));
    o.push(cloud(1150, 232, 1.05, { cls: 'aoki-arena-cloud', delay: 3, dur: 46 }));
    o.push(cloud(1280, 344, 1.15, { cls: 'aoki-arena-cloud', delay: 8, dur: 52 }));
    o.push(cloud(86, 436, 1.2, { cls: 'aoki-arena-cloud', delay: 6, dur: 48 }));
    o.push(cloud(790, 250, 0.56, { noOutline: true, opacity: 0.5, cls: 'aoki-arena-cloud', delay: 1, dur: 46 }));
    o.push(bird(470, 188, 1.45, '#ffffff'));
    o.push(bird(496, 170, 1.1, '#ffffff', true));
    // 平台
    var back = [
      '<ellipse cx="800" cy="700" rx="580" ry="90" fill="#ffffff" opacity=".18"/>',
      '<path d="M140 720 C 170 706 220 706 250 720 C 280 734 330 734 360 720 L 380 760 C 330 782 190 784 136 760 Z" fill="#ffffff" opacity=".45"/>',
      '<path d="M1220 744 C 1250 730 1300 730 1330 744 C 1360 758 1410 758 1440 744 L 1460 774 C 1400 798 1280 798 1216 778 Z" fill="#ffffff" opacity=".4"/>',
      tuft(226, 762, 1.9, '#2b8b8e'), tuft(372, 792, 1.6, '#2b8b8e'), tuft(1246, 764, 1.9, '#2b8b8e'), tuft(1392, 792, 1.6, '#2b8b8e'),
      pineTree(190, 790, 1.15), pineTree(1410, 792, 1.15)
    ].join('');
    var front = [
      '<ellipse cx="244" cy="792" rx="24" ry="10" fill="#ffffff" opacity=".85"/><ellipse cx="1360" cy="798" rx="22" ry="9" fill="#ffffff" opacity=".85"/>',
      '<g class="aoki-arena-crystals">' +
      '<path d="M286 798 L 274 760 L 288 732 L 302 760 L 302 798 Z" fill="url(#' + uid + '-ice)" stroke="#2467a0" stroke-width="4.4" stroke-linejoin="round"/>' +
      '<path d="M302 798 L 312 770 L 324 750 L 330 774 L 324 798 Z" fill="url(#' + uid + '-ice)" stroke="#2467a0" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M1282 792 L 1270 752 L 1284 726 L 1298 754 L 1298 792 Z" fill="url(#' + uid + '-ice)" stroke="#2467a0" stroke-width="4.4" stroke-linejoin="round"/>' +
      '<path d="M1298 792 L 1308 764 L 1320 744 L 1326 768 L 1320 792 Z" fill="url(#' + uid + '-ice)" stroke="#2467a0" stroke-width="4" stroke-linejoin="round"/>' +
      '</g>',
      '<circle cx="470" cy="806" r="7" fill="#ffffff" opacity=".9"/><circle cx="494" cy="820" r="4" fill="#ffffff" opacity=".8"/><circle cx="1108" cy="808" r="6" fill="#ffffff" opacity=".9"/><circle cx="1136" cy="822" r="4" fill="#ffffff" opacity=".8"/>',
      '<path d="' + starPath(9) + '" fill="#ffffff" opacity=".9" transform="translate(858 812)"/>',
      '<path d="' + starPath(6) + '" fill="#ffffff" opacity=".8" transform="translate(906 824)"/>'
    ].join('');
    o.push(arenaPlatform(uid, pal, back, front));
    o.push(cloud(48, 800, 1.7, { outline: '#bfe0f6', fill: '#ffffff', shade: '#d8eefc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 2, dur: 54 }));
    o.push(cloud(1556, 796, 1.7, { outline: '#bfe0f6', fill: '#ffffff', shade: '#d8eefc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 6, dur: 50 }));
    o.push(cloud(235, 888, 1.7, { outline: '#bfe0f6', fill: '#ffffff', shade: '#d8eefc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 9, dur: 56 }));
    o.push(cloud(1368, 894, 1.8, { outline: '#bfe0f6', fill: '#ffffff', shade: '#d8eefc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 4, dur: 58 }));
    return o.join('\n');
  }

  // ---------------- 第 5 章 · 苍穹回廊（云上石阶 · 日轮金顶神殿） ----------------
  function arenaScene5(uid) {
    var sky = [[0, '#1f74d0'], [0.28, '#3a96e8'], [0.52, '#7ac7ff'], [0.72, '#c3e8ff'], [0.88, '#ffe9b8'], [1, '#ffd993']];
    var pal = ARENA_PAL[5];
    var extra = [
      '<radialGradient id="' + uid + '-sunGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff6b8" stop-opacity="0.98"/><stop offset="0.42" stop-color="#ffe27a" stop-opacity="0.6"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-sun" cx="0.44" cy="0.38" r="0.72"><stop offset="0" stop-color="#fffbe8"/><stop offset="0.5" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffb23f"/></radialGradient>',
      '<linearGradient id="' + uid + '-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7b8"/><stop offset="0.45" stop-color="#ffd15c"/><stop offset="1" stop-color="#e79a2e"/></linearGradient>',
      '<linearGradient id="' + uid + '-ivory" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf2"/><stop offset="0.55" stop-color="#fff1cd"/><stop offset="1" stop-color="#eccf93"/></linearGradient>',
      '<linearGradient id="' + uid + '-door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset="0.5" stop-color="#ffd76a"/><stop offset="1" stop-color="#ff9c3d"/></linearGradient>',
      '<linearGradient id="' + uid + '-cloudSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.55" stop-color="#fff9e8" stop-opacity="0.85"/><stop offset="1" stop-color="#f4e4c0"/></linearGradient>',
      '<linearGradient id="' + uid + '-stair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff9e6"/><stop offset="1" stop-color="#e8c078"/></linearGradient>'
    ].join('');
    var o = [];
    o.push(arenaBaseDefs(uid, sky, pal, extra));
    o.push('<rect width="1600" height="900" fill="url(#' + uid + '-sky)"/>');
    // 大日轮（右上）
    o.push('<g class="aoki-arena-sun">' +
      '<circle cx="1322" cy="262" r="290" fill="url(#' + uid + '-sunGlow)"/>' +
      '<g class="aoki-arena-rays">' + rayBurst(1322, 262, 96, 140, 20, '#ffe17c', 7, -90) + '</g>' +
      '<circle cx="1322" cy="262" r="90" fill="none" stroke="#ffe27a" stroke-width="8" opacity=".9"/>' +
      '<circle cx="1322" cy="262" r="76" fill="url(#' + uid + '-sun)" stroke="#f2b64a" stroke-width="5"/>' +
      '<circle cx="1322" cy="262" r="60" fill="none" stroke="#fffbe4" stroke-width="4" opacity=".8"/>' +
      '<ellipse cx="1298" cy="236" rx="24" ry="12" fill="#ffffff" opacity=".45" transform="rotate(-28 1298 236)"/>' +
      '</g>');
    // 云海地平线
    o.push('<rect x="0" y="500" width="1600" height="200" fill="url(#' + uid + '-cloudSea)"/>');
    o.push(cloud(520, 566, 1.6, { outline: '#c4def4', fill: '#fffcf2', shade: '#efe4cd', opacity: 0.96, cls: 'aoki-arena-cloud', delay: 4, dur: 52 }));
    o.push(cloud(800, 590, 1.5, { outline: '#c4def4', fill: '#fffcf2', shade: '#efe4cd', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 8, dur: 56 }));
    o.push(cloud(1090, 574, 1.6, { outline: '#c4def4', fill: '#fffcf2', shade: '#efe4cd', opacity: 0.96, cls: 'aoki-arena-cloud', delay: 2, dur: 50 }));
    // 远处浮空小岛
    o.push('<g opacity=".55">' + farIslet(700, 500, 1.8, { grass: '#fff0bd', rock: '#e0b068', tree: '#ffd76a' }, false) + '</g>');
    // 左侧浮空拱门 + 云上石阶
    o.push('<g class="aoki-arena-stairs">' +
      '<ellipse cx="110" cy="590" rx="150" ry="80" fill="#fff3c8" opacity=".5"/>' +
      '<g fill="url(#' + uid + '-stair)" stroke="#6b471b" stroke-width="6" stroke-linejoin="round">' +
      '<path d="M40 634 L 128 612 L 160 628 L 74 650 Z"/><path d="M58 610 L 144 588 L 174 604 L 90 626 Z"/><path d="M76 586 L 160 564 L 190 580 L 106 602 Z"/><path d="M96 562 L 176 540 L 204 556 L 124 578 Z"/><path d="M114 538 L 192 516 L 218 532 L 142 554 Z"/><path d="M132 514 L 208 492 L 232 508 L 158 530 Z"/><path d="M150 490 L 224 468 L 246 484 L 174 506 Z"/>' +
      '</g>' +
      '<g transform="translate(214 474)">' +
      '<ellipse cx="0" cy="0" rx="96" ry="96" fill="#fff3b0" opacity=".55"/>' +
      '<path d="M-46 62 C -46 62 -44 -22 -18 -52 C 8 -22 10 62 10 62 Z" fill="#fff8e2" stroke="#6b471b" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M-28 64 L -28 -14 A 18 22 0 0 1 4 -14 L 4 64 Z" fill="#7be8ff" stroke="#6b471b" stroke-width="5.2"/>' +
      '<path d="M-24 62 L -24 -14 A 15 19 0 0 1 1 -14 L 1 62" fill="none" stroke="#ffd76a" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="-14" cy="-62" r="12" fill="#6fe4ff" stroke="#6b471b" stroke-width="5"/>' +
      '<circle cx="-14" cy="-62" r="4.4" fill="#ffffff"/>' +
      '<path d="M-38 76 C -38 94 -44 106 -58 120 M 2 76 C 2 94 8 106 22 120" stroke="#6b471b" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85"/>' +
      '</g>' +
      '</g>');
    // 右侧金顶神殿
    o.push('<g transform="translate(1368 566) scale(1.9)">' +
      '<ellipse cx="0" cy="6" rx="74" ry="20" fill="#fff3c8" opacity=".85"/>' +
      '<path d="M-44 26 C -30 40 30 40 44 26 C 40 44 20 52 0 52 C -20 52 -40 44 -44 26 Z" fill="#f6dfa2" stroke="#6b471b" stroke-width="3"/>' +
      '<rect x="-34" y="0" width="68" height="9" rx="4" fill="#fff2cc" stroke="#6b471b" stroke-width="3"/>' +
      '<path d="M-17 -46 C -17 -62 17 -62 17 -46 Z" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-9 -52 C -6 -58 4 -58 8 -53" fill="none" stroke="#fffbe0" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M0 -58 V -64" stroke="#6b471b" stroke-width="3.4" stroke-linecap="round"/><circle cx="0" cy="-66" r="4.2" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="2.2"/>' +
      '<path d="M-31 -35 L 0 -50 L 31 -35 Z" fill="#fff1c4" stroke="#6b471b" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="-40" r="4.6" fill="#ffd15c" stroke="#6b471b" stroke-width="1.8"/>' +
      '<rect x="-29" y="-36" width="58" height="9" rx="3" fill="#ffe2a0" stroke="#6b471b" stroke-width="2.8"/>' +
      '<g fill="#fff8e2" stroke="#6b471b" stroke-width="2.2"><rect x="-25" y="-27" width="5.2" height="27" rx="1.6"/><rect x="-14" y="-27" width="5.2" height="27" rx="1.6"/><rect x="8.8" y="-27" width="5.2" height="27" rx="1.6"/><rect x="19.8" y="-27" width="5.2" height="27" rx="1.6"/></g>' +
      '<g fill="#ffd76a" stroke="#6b471b" stroke-width="1.6"><rect x="-27.5" y="-29" width="10.2" height="4" rx="1.6"/><rect x="-16.5" y="-29" width="10.2" height="4" rx="1.6"/><rect x="6.3" y="-29" width="10.2" height="4" rx="1.6"/><rect x="17.3" y="-29" width="10.2" height="4" rx="1.6"/></g>' +
      '<path d="M-6 3 L-6 -13 C-6 -24 6 -24 6 -13 L 6 3 Z" fill="url(#' + uid + '-door)" stroke="#6b471b" stroke-width="2.6"/>' +
      '<circle cx="0" cy="-10" r="3" fill="#fffbe0"/>' +
      '<path d="M-20 -8 L-20 -15 C-20 -20 -15 -20 -15 -15 L-15 -8 Z" fill="#7be8ff" stroke="#6b471b" stroke-width="1.6"/>' +
      '<path d="M15 -8 L15 -15 C15 -20 20 -20 20 -15 L20 -8 Z" fill="#7be8ff" stroke="#6b471b" stroke-width="1.6"/>' +
      '<path d="M-29 -35 v 11 l 4 -3 l 4 3 v -11 Z" fill="#58b8ff" stroke="#6b471b" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M21 -35 v 11 l 4 -3 l 4 3 v -11 Z" fill="#58b8ff" stroke="#6b471b" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<rect x="-15" y="8" width="30" height="6" rx="2.6" fill="#fff6d8" stroke="#6b471b" stroke-width="2.4"/>' +
      '<rect x="-19" y="13" width="38" height="6" rx="2.6" fill="#fff2cc" stroke="#6b471b" stroke-width="2.4"/>' +
      '<rect x="-23" y="18" width="46" height="6" rx="2.6" fill="#ffeec2" stroke="#6b471b" stroke-width="2.4"/>' +
      '</g>');
    // 云与鸟
    o.push(cloud(430, 226, 1.0, { cls: 'aoki-arena-cloud', delay: 2, dur: 48 }));
    o.push(cloud(572, 322, 0.64, { opacity: 0.94, cls: 'aoki-arena-cloud', delay: 5, dur: 42 }));
    o.push(cloud(1050, 300, 0.68, { opacity: 0.94, cls: 'aoki-arena-cloud', delay: 7, dur: 44 }));
    o.push(cloud(1120, 228, 0.85, { opacity: 0.95, cls: 'aoki-arena-cloud', delay: 3, dur: 46 }));
    o.push(cloud(80, 430, 1.2, { cls: 'aoki-arena-cloud', delay: 6, dur: 48 }));
    o.push(cloud(1560, 430, 1.2, { cls: 'aoki-arena-cloud', delay: 9, dur: 52 }));
    o.push(cloud(820, 240, 0.56, { noOutline: true, opacity: 0.45, cls: 'aoki-arena-cloud', delay: 1, dur: 46 }));
    o.push(bird(470, 196, 1.5, '#ffffff'));
    o.push(bird(498, 176, 1.15, '#fff6d8', true));
    o.push(bird(1114, 352, 1.3, '#ffffff'));
    // 平台
    var back = [
      '<g opacity=".6"><ellipse cx="800" cy="706" rx="560" ry="86" fill="none" stroke="#ffd76a" stroke-width="4"/><ellipse cx="800" cy="706" rx="500" ry="72" fill="none" stroke="#fff7d0" stroke-width="3" stroke-dasharray="4 16"/></g>',
      tuft(226, 760, 1.9, '#3f9a6a'), tuft(370, 790, 1.6, '#3f9a6a'), tuft(1242, 762, 1.9, '#3f9a6a'), tuft(1388, 790, 1.6, '#3f9a6a')
    ].join('');
    var front = [
      '<g class="aoki-arena-braziers">' +
      '<rect x="168" y="744" width="12" height="46" rx="5" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="4"/>' +
      '<path d="M148 738 L 200 738 L 188 758 L 160 758 Z" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="174" cy="726" r="26" fill="#fff3a0" opacity=".6"/><path d="M174 712 C 188 724 188 738 174 744 C 160 738 160 724 174 712 Z" fill="#ffe27a" stroke="#e89a2e" stroke-width="3.4"/>' +
      '<rect x="1420" y="744" width="12" height="46" rx="5" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="4"/>' +
      '<path d="M1400 738 L 1452 738 L 1440 758 L 1412 758 Z" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="1426" cy="726" r="26" fill="#fff3a0" opacity=".6"/><path d="M1426 712 C 1440 724 1440 738 1426 744 C 1412 738 1412 724 1426 712 Z" fill="#ffe27a" stroke="#e89a2e" stroke-width="3.4"/>' +
      '</g>',
      '<ellipse cx="250" cy="790" rx="26" ry="10" fill="#ffd76a" opacity=".8"/><ellipse cx="1350" cy="792" rx="24" ry="9" fill="#ffd76a" opacity=".8"/>',
      sparkle(312, 782, 12, '#fff7c8', 'aoki-arena-tw', 0.6, 0.95) + sparkle(1300, 786, 10, '#fff7c8', 'aoki-arena-tw', 1.6, 0.95) + sparkle(844, 804, 8, '#ffffff', 'aoki-arena-tw', 2.2, 0.9)
    ].join('');
    o.push(arenaPlatform(uid, pal, back, front));
    o.push(cloud(46, 798, 1.7, { outline: '#c4dbf3', fill: '#fffdf7', shade: '#e9e2cc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 2, dur: 54 }));
    o.push(cloud(1554, 796, 1.7, { outline: '#c4dbf3', fill: '#fffdf7', shade: '#e9e2cc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 6, dur: 50 }));
    o.push(cloud(235, 888, 1.7, { outline: '#c4dbf3', fill: '#fffef8', shade: '#efe6cc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 9, dur: 56 }));
    o.push(cloud(1366, 892, 1.8, { outline: '#c4dbf3', fill: '#fffef8', shade: '#efe6cc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 4, dur: 58 }));
    return o.join('\n');
  }

  // ---------------- 第 6 章 · 星海裂隙（深紫星海 · 行星 · 晶体裂隙） ----------------
  function arenaScene6(uid) {
    var sky = [[0, '#080424'], [0.22, '#150a40'], [0.45, '#2c1672'], [0.66, '#5426a8'], [0.82, '#9238c8'], [0.93, '#e060c0'], [1, '#ff8fd0']];
    var pal = ARENA_PAL[6];
    var extra = [
      '<radialGradient id="' + uid + '-nebA" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff6ad8" stop-opacity="0.42"/><stop offset="0.55" stop-color="#8a45e8" stop-opacity="0.22"/><stop offset="1" stop-color="#8a45e8" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-nebB" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#62e8ff" stop-opacity="0.34"/><stop offset="0.55" stop-color="#5a55e8" stop-opacity="0.16"/><stop offset="1" stop-color="#5a55e8" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-plan" cx="0.38" cy="0.34" r="0.74"><stop offset="0" stop-color="#ffe0fc"/><stop offset="0.36" stop-color="#ff96e6"/><stop offset="0.7" stop-color="#b464e8"/><stop offset="1" stop-color="#5126a6"/></radialGradient>',
      '<radialGradient id="' + uid + '-planGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff9be8" stop-opacity="0.6"/><stop offset="0.6" stop-color="#a06aff" stop-opacity="0.18"/><stop offset="1" stop-color="#a06aff" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-moon" cx="0.4" cy="0.36" r="0.7"><stop offset="0" stop-color="#fffde8"/><stop offset="0.6" stop-color="#fff0b8"/><stop offset="1" stop-color="#e8b870"/></radialGradient>',
      '<linearGradient id="' + uid + '-crystal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ff"/><stop offset="0.5" stop-color="#e27bff"/><stop offset="1" stop-color="#7e3fe0"/></linearGradient>',
      '<linearGradient id="' + uid + '-crystalB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8fdff"/><stop offset="0.5" stop-color="#7de8ff"/><stop offset="1" stop-color="#4a6ae8"/></linearGradient>',
      '<linearGradient id="' + uid + '-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6138b8"/><stop offset="0.5" stop-color="#341c7c"/><stop offset="1" stop-color="#190d40"/></linearGradient>',
      '<linearGradient id="' + uid + '-meteor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9be8" stop-opacity="0"/><stop offset="1" stop-color="#fff6c8"/></linearGradient>',
      '<filter id="' + uid + '-blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="10"/></filter>'
    ].join('');
    var o = [];
    o.push(arenaBaseDefs(uid, sky, pal, extra));
    o.push('<rect width="1600" height="900" fill="url(#' + uid + '-sky)"/>');
    o.push('<ellipse cx="560" cy="320" rx="620" ry="340" fill="url(#' + uid + '-nebA)"/>');
    o.push('<ellipse cx="1150" cy="450" rx="520" ry="300" fill="url(#' + uid + '-nebB)"/>');
    o.push(starField(0, 40, 1600, 520, 64, 61, 2, 6.5, ['#ffffff', '#ffe9ff', '#c8f8ff', '#fff3c0', '#ff9be8'], 'aoki-arena-tw', 0.86));
    // 行星
    o.push('<g class="aoki-arena-planet">' +
      '<circle cx="1330" cy="232" r="200" fill="url(#' + uid + '-planGlow)"/>' +
      '<g transform="rotate(-16 1330 232)">' +
        '<ellipse cx="1330" cy="232" rx="146" ry="38" fill="none" stroke="#1a0d44" stroke-width="20"/>' +
        '<ellipse cx="1330" cy="232" rx="146" ry="38" fill="none" stroke="#ffe6a0" stroke-width="9"/>' +
        '<ellipse cx="1330" cy="232" rx="162" ry="46" fill="none" stroke="#ff9be8" stroke-width="3" opacity=".7"/>' +
      '</g>' +
      '<circle cx="1330" cy="232" r="82" fill="url(#' + uid + '-plan)" stroke="#1a0d44" stroke-width="8"/>' +
      '<path d="M1262 212 C 1298 190 1362 186 1404 204" fill="none" stroke="#ffe6a0" stroke-width="10" opacity=".55" stroke-linecap="round"/>' +
      '<path d="M1258 248 C 1300 268 1362 270 1404 250" fill="none" stroke="#6f35c9" stroke-width="9" opacity=".5" stroke-linecap="round"/>' +
      '<path d="M1284 278 C 1316 296 1360 296 1392 280" fill="none" stroke="#ffb0f0" stroke-width="7" opacity=".6" stroke-linecap="round"/>' +
      '<ellipse cx="1298" cy="194" rx="22" ry="12" fill="#ffffff" opacity=".45" transform="rotate(-26 1298 194)"/>' +
      '<g transform="rotate(-16 1330 232)">' +
        '<path d="M1188 232 A 142 36 0 0 0 1472 232" fill="none" stroke="#1a0d44" stroke-width="22" stroke-linecap="round"/>' +
        '<path d="M1188 232 A 142 36 0 0 0 1472 232" fill="none" stroke="#ffe6a0" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="M1188 232 A 142 36 0 0 0 1472 232" fill="none" stroke="#fffbe6" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
      '</g>' +
      '</g>');
    // 小卫星
    o.push('<circle cx="226" cy="226" r="52" fill="#ffe9a0" opacity=".2"/><circle cx="226" cy="226" r="30" fill="url(#' + uid + '-moon)" stroke="#7a4a1c" stroke-width="5"/><circle cx="216" cy="216" r="7" fill="#e9c98a" opacity=".8"/><circle cx="236" cy="234" r="5" fill="#e9c98a" opacity=".8"/>');
    // 流星
    o.push('<g class="aoki-arena-meteors">' +
      '<path d="M360 140 L 470 206" stroke="url(#' + uid + '-meteor)" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="476" cy="210" r="13" fill="#fffbe6" filter="url(#' + uid + '-blur)"/><circle cx="476" cy="210" r="6" fill="#ffffff"/>' +
      '<path d="M920 120 L 984 158" stroke="#9ff6ff" stroke-width="6" stroke-linecap="round" opacity=".8"/>' +
      '<circle cx="988" cy="161" r="6" fill="#eaffff"/>' +
      '<path d="M1080 388 L 1136 428" stroke="#ff9be8" stroke-width="6" stroke-linecap="round" opacity=".8"/>' +
      '<circle cx="1140" cy="431" r="6" fill="#ffe6ff"/>' +
      '</g>');
    // 中央远山（暗晶体）
    o.push('<path d="M360 672 L 450 580 L 500 610 L 560 520 L 620 592 L 690 540 L 750 604 L 820 530 L 890 600 L 950 544 L 1020 610 L 1090 548 L 1160 600 L 1240 530 L 1320 632 L 1320 700 L 360 700 Z" fill="#2c1a6a" opacity=".78"/>');
    o.push('<path d="M560 520 L 574 548 L 566 560 L 574 582 L 560 556 L 548 568 Z M820 530 L 838 562 L 826 574 L 834 596 L 818 566 L 806 578 Z M1240 530 L 1256 560 L 1246 574 L 1252 596 L 1238 566 L 1226 580 Z" fill="#ff9be8" opacity=".55"/>');
    // 左侧晶体浮岛
    o.push('<g class="aoki-arena-crystal-isle">' +
      '<ellipse cx="190" cy="580" rx="190" ry="110" fill="#ff9be8" opacity=".16"/>' +
      '<path d="M-40 640 C 24 612 72 570 108 524 L 200 500 L 300 522 L 368 578 L 420 660 Z" fill="url(#' + uid + '-rock)" stroke="#160b38" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M150 536 L 160 478 L 186 448 L 202 500 L 196 548 Z" fill="url(#' + uid + '-crystal)" stroke="#160b38" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M196 552 L 216 500 L 238 474 L 246 518 L 236 562 Z" fill="url(#' + uid + '-crystal)" stroke="#160b38" stroke-width="5.5" stroke-linejoin="round"/>' +
      '<path d="M112 562 L 108 510 L 126 480 L 138 514 L 140 570 Z" fill="url(#' + uid + '-crystal)" stroke="#160b38" stroke-width="5.5" stroke-linejoin="round"/>' +
      '<path d="M250 580 L 268 544 L 288 524 L 294 554 L 282 584 Z" fill="url(#' + uid + '-crystalB)" stroke="#160b38" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M264 544 L 324 566 L 304 598 L 326 630 L 282 618 L 290 652" fill="none" stroke="#ff6ad8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>' +
      '<path d="M264 544 L 324 566 L 304 598 L 326 630 L 282 618 L 290 652" fill="none" stroke="#fff3ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</g>');
    // 右侧晶体浮岛
    o.push('<g class="aoki-arena-crystal-isle">' +
      '<ellipse cx="1440" cy="590" rx="190" ry="110" fill="#62e8ff" opacity=".14"/>' +
      '<path d="M1200 660 C 1250 602 1290 558 1344 528 L 1450 506 L 1540 534 L 1600 586 L 1660 660 Z" fill="url(#' + uid + '-rock)" stroke="#160b38" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M1456 540 L 1470 480 L 1498 448 L 1512 502 L 1504 552 Z" fill="url(#' + uid + '-crystalB)" stroke="#160b38" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M1392 566 L 1382 512 L 1400 474 L 1418 514 L 1420 576 Z" fill="url(#' + uid + '-crystal)" stroke="#160b38" stroke-width="5.5" stroke-linejoin="round"/>' +
      '<path d="M1512 566 L 1532 522 L 1554 500 L 1562 536 L 1548 576 Z" fill="url(#' + uid + '-crystal)" stroke="#160b38" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M1360 566 L 1318 590 L 1344 616 L 1318 648 L 1368 636 L 1364 668" fill="none" stroke="#62e8ff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>' +
      '<path d="M1360 566 L 1318 590 L 1344 616 L 1318 648 L 1368 636 L 1364 668" fill="none" stroke="#f4feff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</g>');
    // 暗云
    o.push(cloud(360, 300, 1.2, { outline: '#4a2d99', fill: '#8056d8', shade: '#5c38b4', opacity: 0.85, cls: 'aoki-arena-cloud', delay: 3, dur: 48 }));
    o.push(cloud(1010, 340, 0.86, { noOutline: true, fill: '#7a4fd0', opacity: 0.42, cls: 'aoki-arena-cloud', delay: 6, dur: 44 }));
    o.push(cloud(120, 448, 1.25, { outline: '#4a2d99', fill: '#744bd0', shade: '#5232a8', opacity: 0.9, cls: 'aoki-arena-cloud', delay: 5, dur: 46 }));
    o.push(cloud(1548, 420, 1.25, { outline: '#4a2d99', fill: '#744bd0', shade: '#5232a8', opacity: 0.9, cls: 'aoki-arena-cloud', delay: 1, dur: 52 }));
    o.push(cloud(840, 250, 0.7, { noOutline: true, fill: '#a475f2', opacity: 0.3, cls: 'aoki-arena-cloud', delay: 8, dur: 50 }));
    // 平台
    var back = [
      '<g opacity=".68"><circle cx="800" cy="706" r="90" fill="none" stroke="#ff9be8" stroke-width="4" stroke-dasharray="12 9"/><circle cx="800" cy="706" r="68" fill="none" stroke="#7de8ff" stroke-width="3"/><path d="' + starPath(48) + '" fill="none" stroke="#ffd8fa" stroke-width="3.4" transform="translate(800 706)"/></g>',
      '<g opacity=".8"><path d="M230 720 L 296 744 L 282 782 L 348 800 L 366 838" fill="none" stroke="#ff6ad8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M1370 720 L 1304 744 L 1318 782 L 1252 800 L 1234 838" fill="none" stroke="#62e8ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>'
    ].join('');
    var front = [
      '<g class="aoki-arena-crystals">' +
      '<ellipse cx="210" cy="760" rx="58" ry="44" fill="#e58cff" opacity=".3"/>' +
      '<path d="M196 790 L 180 734 L 204 692 L 226 738 L 226 790 Z" fill="url(#' + uid + '-crystal)" stroke="#160b38" stroke-width="5.5" stroke-linejoin="round"/>' +
      '<path d="M226 790 L 240 750 L 260 724 L 268 758 L 256 790 Z" fill="url(#' + uid + '-crystal)" stroke="#160b38" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M178 790 L 162 756 L 152 726 L 174 746 L 192 790 Z" fill="url(#' + uid + '-crystal)" stroke="#160b38" stroke-width="4.6" stroke-linejoin="round"/>' +
      '<path d="M1382 790 L 1366 734 L 1390 694 L 1412 740 L 1412 790 Z" fill="url(#' + uid + '-crystalB)" stroke="#160b38" stroke-width="5.5" stroke-linejoin="round"/>' +
      '<path d="M1412 790 L 1426 752 L 1446 726 L 1454 760 L 1442 790 Z" fill="url(#' + uid + '-crystalB)" stroke="#160b38" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M1364 790 L 1348 758 L 1338 728 L 1360 748 L 1378 790 Z" fill="url(#' + uid + '-crystalB)" stroke="#160b38" stroke-width="4.6" stroke-linejoin="round"/>' +
      '</g>',
      sparkle(470, 800, 10, '#ffb8f4', 'aoki-arena-tw', 0.5, 0.95) + sparkle(520, 822, 6, '#9ff6ff', 'aoki-arena-tw', 1.5, 0.9) +
      sparkle(1108, 802, 9, '#9ff6ff', 'aoki-arena-tw', 2.1, 0.95) + sparkle(1056, 824, 6, '#ffb8f4', 'aoki-arena-tw', 0.9, 0.9) +
      '<circle cx="320" cy="808" r="5" fill="#ffd8fa" opacity=".85"/><circle cx="342" cy="822" r="3.4" fill="#9ff6ff" opacity=".85"/><circle cx="1272" cy="810" r="5" fill="#9ff6ff" opacity=".85"/><circle cx="1246" cy="824" r="3.4" fill="#ffd8fa" opacity=".85"/>'
    ].join('');
    o.push(arenaPlatform(uid, pal, back, front));
    o.push(cloud(42, 800, 1.68, { outline: '#4a2f98', fill: '#a888ea', shade: '#7758c8', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 2, dur: 54 }));
    o.push(cloud(1560, 798, 1.68, { outline: '#4a2f98', fill: '#a888ea', shade: '#7758c8', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 6, dur: 50 }));
    o.push(cloud(232, 888, 1.7, { outline: '#4a2f98', fill: '#b896f0', shade: '#8262d0', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 9, dur: 56 }));
    o.push(cloud(1372, 894, 1.75, { outline: '#4a2f98', fill: '#b896f0', shade: '#8262d0', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 4, dur: 58 }));
    return o.join('\n');
  }

  // ---------------- 第 7 章 · 终焉星庭（紫金星空 · 皇冠日轮 · 星陨王座） ----------------
  function arenaScene7(uid) {
    var sky = [[0, '#1b0a39'], [0.22, '#2e1259'], [0.45, '#511f88'], [0.65, '#873696'], [0.8, '#c05a86'], [0.92, '#f0a062'], [1, '#ffcf7e']];
    var pal = ARENA_PAL[7];
    var extra = [
      '<radialGradient id="' + uid + '-sunGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff7c0" stop-opacity="0.98"/><stop offset="0.4" stop-color="#ffd76a" stop-opacity="0.66"/><stop offset="0.72" stop-color="#ff9fe0" stop-opacity="0.25"/><stop offset="1" stop-color="#ff9fe0" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-sun" cx="0.44" cy="0.38" r="0.72"><stop offset="0" stop-color="#fffbe8"/><stop offset="0.42" stop-color="#ffe88a"/><stop offset="0.78" stop-color="#ffd05a"/><stop offset="1" stop-color="#ffad3c"/></radialGradient>',
      '<linearGradient id="' + uid + '-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7b8"/><stop offset="0.42" stop-color="#ffd85c"/><stop offset="1" stop-color="#e09026"/></linearGradient>',
      '<linearGradient id="' + uid + '-ivory" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf2"/><stop offset="0.55" stop-color="#fff1cd"/><stop offset="1" stop-color="#eccf93"/></linearGradient>',
      '<linearGradient id="' + uid + '-purple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c58cff"/><stop offset="0.5" stop-color="#7c42d8"/><stop offset="1" stop-color="#3b1d80"/></linearGradient>',
      '<linearGradient id="' + uid + '-door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffde8"/><stop offset="0.42" stop-color="#ffe98a"/><stop offset="0.75" stop-color="#ff9be2"/><stop offset="1" stop-color="#7a3fd8"/></linearGradient>',
      '<linearGradient id="' + uid + '-neb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7fe0" stop-opacity="0.3"/><stop offset="0.6" stop-color="#ffb060" stop-opacity="0.16"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></linearGradient>',
      '<linearGradient id="' + uid + '-cloudSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9c0" stop-opacity="0"/><stop offset="0.6" stop-color="#ffe6c8" stop-opacity="0.8"/><stop offset="1" stop-color="#ffe3b0"/></linearGradient>'
    ].join('');
    var o = [];
    o.push(arenaBaseDefs(uid, sky, pal, extra));
    o.push('<rect width="1600" height="900" fill="url(#' + uid + '-sky)"/>');
    o.push('<ellipse cx="1280" cy="340" rx="600" ry="400" fill="url(#' + uid + '-sunGlow)" opacity=".7"/>');
    o.push('<rect x="0" y="380" width="1600" height="380" fill="url(#' + uid + '-neb)"/>');
    // 星星与金屑
    o.push(starField(0, 30, 1600, 520, 70, 71, 2, 6.5, ['#ffffff', '#fff3c0', '#ffe08a', '#ffd8fa', '#fffbe6'], 'aoki-arena-tw', 0.86));
    // 皇冠日轮（右上）
    o.push('<g class="aoki-arena-crownsun">' +
      '<circle cx="1326" cy="300" r="250" fill="url(#' + uid + '-sunGlow)"/>' +
      '<g class="aoki-arena-rays">' + rayBurst(1326, 300, 104, 150, 24, '#ffe17c', 7, -90) + '</g>' +
      '<circle cx="1326" cy="300" r="118" fill="none" stroke="#ffe27a" stroke-width="5" stroke-dasharray="3 16" stroke-linecap="round"/>' +
      '<circle cx="1326" cy="300" r="98" fill="none" stroke="#ffe8a0" stroke-width="7" opacity=".9"/>' +
      '<circle cx="1326" cy="300" r="80" fill="url(#' + uid + '-sun)" stroke="#f2b64a" stroke-width="5"/>' +
      '<circle cx="1326" cy="300" r="64" fill="none" stroke="#fffbe4" stroke-width="4" opacity=".8"/>' +
      '<g class="aoki-arena-crown">' +
      '<path d="M1290 232 L 1278 176 L 1308 200 L 1320 158 L 1336 194 L 1352 158 L 1364 200 L 1394 176 L 1382 232 Z" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="7" stroke-linejoin="round"/>' +
      '<rect x="1288" y="224" width="98" height="30" rx="10" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="7"/>' +
      '<circle cx="1278" cy="176" r="7" fill="#fff3b0" stroke="#6b471b" stroke-width="3.4"/><circle cx="1320" cy="156" r="7" fill="#fff3b0" stroke="#6b471b" stroke-width="3.4"/><circle cx="1336" cy="154" r="8" fill="#fff3b0" stroke="#6b471b" stroke-width="3.4"/><circle cx="1352" cy="156" r="7" fill="#fff3b0" stroke="#6b471b" stroke-width="3.4"/><circle cx="1394" cy="176" r="7" fill="#fff3b0" stroke="#6b471b" stroke-width="3.4"/>' +
      '<circle cx="1306" cy="239" r="7" fill="#ff8fe0" stroke="#6b471b" stroke-width="3"/><circle cx="1326" cy="239" r="7" fill="#8ff3ff" stroke="#6b471b" stroke-width="3"/><circle cx="1346" cy="239" r="7" fill="#ff8fe0" stroke="#6b471b" stroke-width="3"/><circle cx="1366" cy="239" r="7" fill="#8ff3ff" stroke="#6b471b" stroke-width="3"/>' +
      '</g>' +
      '</g>');
    // 旋转星环
    o.push('<g class="aoki-arena-orbit" opacity=".85"><ellipse cx="1326" cy="310" rx="210" ry="56" fill="none" stroke="#ffe08a" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round" transform="rotate(-14 1326 310)"/><ellipse cx="1326" cy="310" rx="238" ry="68" fill="none" stroke="#fff3c0" stroke-width="2.4" opacity=".6" transform="rotate(-14 1326 310)"/></g>');
    // 云海与远景王庭
    o.push('<rect x="0" y="500" width="1600" height="200" fill="url(#' + uid + '-cloudSea)"/>');
    o.push('<path d="M420 650 L 470 574 L 500 592 L 520 540 L 548 572 L 580 520 L 616 578 L 650 548 L 680 584 L 720 556 L 758 594 L 800 540 L 844 586 L 880 552 L 916 590 L 956 544 L 992 582 L 1036 522 L 1074 566 L 1110 528 L 1150 580 L 1200 540 L 1240 604 L 1280 646 Z" fill="#7a3a9c" opacity=".42"/>');
    o.push('<g opacity=".6" fill="#ffe58a"><circle cx="580" cy="542" r="4"/><circle cx="720" cy="570" r="3.4"/><circle cx="956" cy="558" r="4"/><circle cx="1036" cy="536" r="3.4"/><circle cx="1110" cy="542" r="3.4"/><circle cx="650" cy="560" r="2.8"/><circle cx="880" cy="566" r="2.8"/></g>');
    // 左侧星庭尖塔
    o.push('<g class="aoki-arena-palace-left">' +
      '<path d="M20 640 C 40 590 70 560 110 548 C 160 532 220 538 268 566 C 300 584 322 610 336 640 Z" fill="#5a2b9c" stroke="#2f1352" stroke-width="7" stroke-linejoin="round"/>' +
      '<rect x="88" y="512" width="88" height="126" rx="6" fill="url(#' + uid + '-ivory)" stroke="#6b471b" stroke-width="7"/>' +
      '<rect x="104" y="480" width="56" height="42" rx="4" fill="url(#' + uid + '-ivory)" stroke="#6b471b" stroke-width="6"/>' +
      '<path d="M98 480 L 132 422 L 166 480 Z" fill="url(#' + uid + '-purple)" stroke="#ffd76a" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M132 422 V 392" stroke="#6b471b" stroke-width="6" stroke-linecap="round"/><circle cx="132" cy="386" r="9" fill="#ffe27a" stroke="#6b471b" stroke-width="4"/>' +
      '<path d="M132 384 L 172 396 L 132 410 Z" fill="#ff8fe0" stroke="#6b471b" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M118 612 L 118 560 A 16 18 0 0 1 150 560 L 150 612 Z" fill="url(#' + uid + '-door)" stroke="#6b471b" stroke-width="5"/>' +
      '<path d="M166 560 L 166 536 A 9 10 0 0 1 184 536 L 184 560 Z" fill="#ffec9a" stroke="#6b471b" stroke-width="4"/>' +
      '<path d="M62 520 L 62 470 L 80 470 L 80 520 Z" fill="url(#' + uid + '-ivory)" stroke="#6b471b" stroke-width="5"/>' +
      '<path d="M54 470 L 71 436 L 88 470 Z" fill="url(#' + uid + '-purple)" stroke="#ffd76a" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M46 560 H 96 M46 572 H 96" stroke="#ffd76a" stroke-width="5"/>' +
      '</g>');
    // 右侧星庭拱门
    o.push('<g class="aoki-arena-palace-right">' +
      '<path d="M1380 640 L 1384 464 L 1408 438 L 1432 464 L 1432 640 Z" fill="url(#' + uid + '-ivory)" stroke="#6b471b" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M1520 640 L 1520 450 L 1544 424 L 1568 450 L 1568 640 Z" fill="url(#' + uid + '-ivory)" stroke="#6b471b" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M1408 438 A 84 80 0 0 1 1544 438 L 1544 460 A 68 66 0 0 0 1408 460 Z" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M1412 452 C 1430 476 1470 478 1490 464 C 1506 474 1526 464 1536 452" fill="none" stroke="#ffd76a" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="1476" cy="420" r="18" fill="#8ff3ff" stroke="#6b471b" stroke-width="6"/><circle cx="1470" cy="414" r="6" fill="#ffffff" opacity=".8"/>' +
      '<path d="M1398 500 L 1398 470 L 1412 470 L 1412 500 Z" fill="#ffec9a" stroke="#6b471b" stroke-width="4"/>' +
      '<path d="M1424 548 V 494 A 13 14 0 0 1 1450 494 V 548 Z" fill="url(#' + uid + '-door)" stroke="#6b471b" stroke-width="5"/>' +
      '<path d="M1532 560 V 500 A 12 14 0 0 1 1556 500 V 560 Z" fill="#ffec9a" stroke="#6b471b" stroke-width="5"/>' +
      '<path d="M1380 640 H 1440 M1512 640 H 1580" stroke="#ffd76a" stroke-width="8"/>' +
      '</g>');
    // 云与鸟
    o.push(cloud(430, 238, 1.05, { outline: '#c9a8ea', fill: '#fff2e6', shade: '#ecd4f2', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 2, dur: 48 }));
    o.push(cloud(572, 332, 0.66, { outline: '#c9a8ea', fill: '#fff2e6', shade: '#ecd4f2', opacity: 0.94, cls: 'aoki-arena-cloud', delay: 5, dur: 42 }));
    o.push(cloud(1044, 300, 0.68, { outline: '#c9a8ea', fill: '#fff2e6', shade: '#ecd4f2', opacity: 0.94, cls: 'aoki-arena-cloud', delay: 7, dur: 44 }));
    o.push(cloud(1140, 388, 0.9, { outline: '#d8b8ec', fill: '#fff6e8', shade: '#f0dcf2', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 3, dur: 46 }));
    o.push(cloud(700, 580, 1.5, { outline: '#d8b8ec', fill: '#fff8ec', shade: '#f2dfe9', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 8, dur: 52 }));
    o.push(cloud(940, 600, 1.45, { outline: '#d8b8ec', fill: '#fff8ec', shade: '#f2dfe9', opacity: 0.94, cls: 'aoki-arena-cloud', delay: 4, dur: 56 }));
    o.push(cloud(84, 436, 1.2, { outline: '#b894d8', fill: '#ffeede', shade: '#e2c4e8', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 6, dur: 48 }));
    o.push(cloud(1566, 462, 1.18, { outline: '#b894d8', fill: '#ffeede', shade: '#e2c4e8', opacity: 0.95, cls: 'aoki-arena-cloud', delay: 1, dur: 52 }));
    o.push(bird(600, 208, 1.5, '#fff6e0'));
    o.push(bird(628, 188, 1.15, '#fff6e0', true));
    o.push(bird(1130, 226, 1.35, '#fff6e0'));
    // 平台
    var back = [
      '<g opacity=".62"><ellipse cx="800" cy="706" rx="562" ry="86" fill="none" stroke="#fff3c0" stroke-width="4"/><ellipse cx="800" cy="706" rx="512" ry="74" fill="none" stroke="#8b4be0" stroke-width="5" stroke-dasharray="14 10"/></g>',
      '<g opacity=".55"><path d="' + starPath(54) + '" fill="none" stroke="#ffd76a" stroke-width="4" transform="translate(800 706)"/></g>',
      tuft(226, 762, 1.9, '#5a9a6a'), tuft(370, 790, 1.6, '#5a9a6a'), tuft(1242, 762, 1.9, '#5a9a6a'), tuft(1388, 790, 1.6, '#5a9a6a')
    ].join('');
    var front = [
      '<g class="aoki-arena-braziers">' +
      '<rect x="168" y="744" width="13" height="48" rx="5" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="4.4"/>' +
      '<path d="M144 738 L 204 738 L 190 760 L 158 760 Z" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="4.4" stroke-linejoin="round"/>' +
      '<circle cx="174" cy="724" r="30" fill="#fff3a0" opacity=".65"/><path d="M174 708 C 190 722 190 738 174 746 C 158 738 158 722 174 708 Z" fill="#ffe27a" stroke="#e89a2e" stroke-width="3.4"/>' +
      '<rect x="1418" y="744" width="13" height="48" rx="5" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="4.4"/>' +
      '<path d="M1394 738 L 1454 738 L 1440 760 L 1408 760 Z" fill="url(#' + uid + '-gold)" stroke="#6b471b" stroke-width="4.4" stroke-linejoin="round"/>' +
      '<circle cx="1424" cy="724" r="30" fill="#fff3a0" opacity=".65"/><path d="M1424 708 C 1440 722 1440 738 1424 746 C 1408 738 1408 722 1424 708 Z" fill="#ffe27a" stroke="#e89a2e" stroke-width="3.4"/>' +
      '</g>',
      '<g transform="translate(320 790)"><path d="M-16 14 L 16 14 L 10 0 L -10 0 Z" fill="url(#' + uid + '-purple)" stroke="#6b471b" stroke-width="4"/><path d="M-8 14 L -8 -6 L 8 -6 L 8 14 Z" fill="#ffe27a" stroke="#6b471b" stroke-width="4"/><circle cx="0" cy="-12" r="8" fill="#ffe27a" stroke="#6b471b" stroke-width="3.4"/></g>',
      '<g transform="translate(1290 790)"><path d="M-16 14 L 16 14 L 10 0 L -10 0 Z" fill="url(#' + uid + '-purple)" stroke="#6b471b" stroke-width="4"/><path d="M-8 14 L -8 -6 L 8 -6 L 8 14 Z" fill="#ffe27a" stroke="#6b471b" stroke-width="4"/><circle cx="0" cy="-12" r="8" fill="#ffe27a" stroke="#6b471b" stroke-width="3.4"/></g>',
      sparkle(486, 806, 12, '#fff7c8', 'aoki-arena-tw', 0.5, 0.95) + sparkle(1112, 808, 11, '#ffe9ff', 'aoki-arena-tw', 1.5, 0.95) + sparkle(850, 820, 9, '#fffbe6', 'aoki-arena-tw', 2.2, 0.9) + sparkle(744, 826, 6, '#ffe27a', 'aoki-arena-tw', 0.9, 0.9) +
      '<circle cx="424" cy="816" r="6" fill="#ffe27a" opacity=".9"/><circle cx="456" cy="830" r="4" fill="#fff7c8" opacity=".85"/><circle cx="1176" cy="818" r="6" fill="#ffe27a" opacity=".9"/><circle cx="1204" cy="830" r="4" fill="#ffd8fa" opacity=".85"/>'
    ].join('');
    o.push(arenaPlatform(uid, pal, back, front));
    o.push(cloud(44, 798, 1.68, { outline: '#d4b4e6', fill: '#fff6e8', shade: '#eedcf2', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 2, dur: 54 }));
    o.push(cloud(1560, 798, 1.68, { outline: '#d4b4e6', fill: '#fff6e8', shade: '#eedcf2', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 6, dur: 50 }));
    o.push(cloud(236, 888, 1.7, { outline: '#d4b4e6', fill: '#fffaf0', shade: '#f2e4f2', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 9, dur: 56 }));
    o.push(cloud(1368, 892, 1.75, { outline: '#d4b4e6', fill: '#fffaf0', shade: '#f2e4f2', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 4, dur: 58 }));
    return o.join('\n');
  }

  // ---------------- 统一战斗背景（7 章舞台美术重绘前先用一套） ----------------
  // 晴空 + 云海 + 草地竞技台，不带章节地标；只使用本地 SVG，不引入图片/外部资源。
  function arenaSceneUnified(uid) {
    var sky = [[0, '#1f74c7'], [0.24, '#3f99e1'], [0.5, '#82d2f5'], [0.7, '#cbedff'], [0.86, '#fff0c8'], [1, '#ffd49c']];
    var pal = {
      top: ['#e8ffc3', '#b8ea7e', '#82cf5a'],
      rim: ['#f3d391', '#c79656'],
      skirt: ['#cb9c60', '#9e6f43', '#6b4728'],
      line: '#4a3618', ring: '#f7ffd6'
    };
    var extra = [
      '<radialGradient id="' + uid + '-sunGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff3b0" stop-opacity="0.95"/><stop offset="0.45" stop-color="#ffe27a" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>',
      '<radialGradient id="' + uid + '-sun" cx="0.42" cy="0.36" r="0.7"><stop offset="0" stop-color="#fffce8"/><stop offset="0.5" stop-color="#fff1a0"/><stop offset="1" stop-color="#ffb648"/></radialGradient>',
      '<radialGradient id="' + uid + '-warm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe6a8" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="' + uid + '-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9edb84"/><stop offset="1" stop-color="#5fa87e"/></linearGradient>'
    ].join('');
    var o = [];
    o.push(arenaBaseDefs(uid, sky, pal, extra));
    o.push('<rect width="1600" height="900" fill="url(#' + uid + '-sky)"/>');
    o.push('<ellipse cx="800" cy="500" rx="740" ry="290" fill="url(#' + uid + '-center)"/>');
    o.push('<ellipse cx="1225" cy="220" rx="420" ry="300" fill="url(#' + uid + '-warm)"/>');
    // 太阳
    o.push('<g class="aoki-arena-sun">' +
      '<circle cx="1225" cy="185" r="190" fill="url(#' + uid + '-sunGlow)"/>' +
      '<g class="aoki-arena-rays">' + rayBurst(1225, 185, 64, 88, 14, '#ffe17c', 6, -90) + '</g>' +
      '<circle cx="1225" cy="185" r="52" fill="url(#' + uid + '-sun)" stroke="#ffd15c" stroke-width="4"/>' +
      '<circle cx="1225" cy="185" r="40" fill="none" stroke="#fffbe4" stroke-width="3" opacity=".8"/>' +
      '</g>');
    // 远山与中央雾带
    o.push('<path d="M0 610 C 160 520 330 548 470 580 C 620 526 770 560 900 578 C 1080 532 1260 548 1420 588 C 1510 562 1575 574 1600 584 L1600 710 L0 710 Z" fill="#8ccfe2" opacity=".52"/>');
    o.push('<path d="M0 648 C 220 590 390 614 550 634 C 720 594 900 612 1050 632 C 1230 598 1420 614 1600 642 L1600 760 L0 760 Z" fill="url(#' + uid + '-hill)" opacity=".7"/>');
    o.push('<ellipse cx="800" cy="660" rx="610" ry="95" fill="#d4f5e0" opacity=".2"/>');
    // 侧边树（只作氛围，不带章节主题地标）
    o.push(roundTree(72, 662, 1.75, '#69c94d', '#a9ec6b', '#9a5d2e', '#2e6c2c'));
    o.push(roundTree(1512, 664, 1.55, '#5bbf47', '#a2e568', '#9a5d2e', '#2e6c2c'));
    // 云
    o.push(cloud(404, 216, 1.0, { cls: 'aoki-arena-cloud', delay: 2, dur: 46 }));
    o.push(cloud(572, 288, 0.66, { opacity: 0.92, cls: 'aoki-arena-cloud', delay: 5, dur: 40 }));
    o.push(cloud(1010, 292, 0.72, { opacity: 0.92, cls: 'aoki-arena-cloud', delay: 7, dur: 44 }));
    o.push(cloud(1320, 224, 1.14, { cls: 'aoki-arena-cloud', delay: 4, dur: 50 }));
    o.push(cloud(1482, 356, 1.28, { cls: 'aoki-arena-cloud', delay: 9, dur: 52 }));
    o.push(cloud(92, 390, 1.06, { cls: 'aoki-arena-cloud', delay: 6, dur: 48 }));
    o.push(cloud(768, 244, 0.62, { noOutline: true, opacity: 0.42, cls: 'aoki-arena-cloud', delay: 3, dur: 46 }));
    o.push(bird(492, 182, 1.45, '#ffffff'));
    o.push(bird(524, 162, 1.15, '#fff6d8', true));
    o.push(bird(1100, 354, 1.25, '#ffffff'));
    // 平台细节
    var back = [
      '<ellipse cx="300" cy="760" rx="46" ry="14" fill="#fff6c8" opacity=".35"/>',
      tuft(214, 752, 2.0, '#3f8f2f'), tuft(372, 786, 1.7, '#3f8f2f'), tuft(1232, 756, 1.9, '#3f8f2f'),
      tuft(1392, 784, 1.7, '#3f8f2f'), tuft(538, 824, 1.5, '#3f8f2f'), tuft(1060, 826, 1.5, '#3f8f2f')
    ].join('');
    var front = [
      flower(274, 768, 12, '#fff5cf', '#ff9f3d'), flower(330, 794, 10, '#ffd7e2', '#fff3a8', '#d77c8f'),
      flower(1250, 770, 12, '#fff5cf', '#ff9f3d'), flower(1308, 792, 10, '#ffe2a0', '#ff8a3c'),
      flower(478, 816, 9, '#fff5cf', '#ff9f3d'), flower(1124, 818, 9, '#ffd7e2', '#fff3a8', '#d77c8f')
    ].join('');
    o.push(arenaPlatform(uid, pal, back, front));
    // 前景云
    o.push(cloud(48, 820, 1.7, { outline: '#c0dff5', fill: '#fffdf6', shade: '#d9ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 2, dur: 54 }));
    o.push(cloud(1556, 816, 1.7, { outline: '#c0dff5', fill: '#fffdf6', shade: '#d9ecfc', opacity: 0.97, cls: 'aoki-arena-cloud', delay: 6, dur: 50 }));
    o.push(cloud(235, 892, 1.65, { outline: '#c0dff5', fill: '#ffffff', shade: '#d9ecfc', opacity: 0.9, cls: 'aoki-arena-cloud', delay: 9, dur: 56 }));
    o.push(cloud(1368, 896, 1.75, { outline: '#c0dff5', fill: '#ffffff', shade: '#d9ecfc', opacity: 0.9, cls: 'aoki-arena-cloud', delay: 4, dur: 58 }));
    return o.join('\n');
  }

  function battleBackdropUnified() {
    try {
      arenaSeq += 1;
      var uid = 'aqu' + arenaSeq;
      return '<div class="aoki-arena-backdrop battle-unified-backdrop" data-battle-bg="unified" aria-hidden="true">' +
        '<svg class="aoki-arena-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false" role="presentation">' +
        arenaSceneUnified(uid) + '</svg></div>';
    } catch (err) {
      try { if (root.console && root.console.warn) root.console.warn('[AQ_ART_MAP] battleBackdropUnified fallback:', err); } catch (ignore) {}
      return '<div class="aoki-arena-backdrop battle-unified-backdrop" data-battle-bg="unified" aria-hidden="true"></div>';
    }
  }

  var ARENA_SCENES = [arenaScene1, arenaScene2, arenaScene3, arenaScene4, arenaScene5, arenaScene6, arenaScene7];

  function battleBackdrop(stage) {
    var ch = stageChapter(stage);
    try {
      var scene = ARENA_SCENES[ch - 1];
      if (typeof scene !== 'function') return '<div class="aoki-arena-backdrop aoki-arena-ch' + ch + '" data-chapter="' + ch + '" aria-hidden="true"></div>';
      arenaSeq += 1;
      var uid = 'aqb' + arenaSeq;
      return '<div class="aoki-arena-backdrop aoki-arena-ch' + ch + '" data-chapter="' + ch + '" aria-hidden="true">' +
        '<svg class="aoki-arena-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false" role="presentation">' +
        scene(uid) + '</svg></div>';
    } catch (err) {
      try { if (root.console && root.console.warn) root.console.warn('[AQ_ART_MAP] battleBackdrop fallback:', err); } catch (ignore) {}
      return '<div class="aoki-arena-backdrop aoki-arena-ch' + ch + '" data-chapter="' + ch + '" aria-hidden="true"></div>';
    }
  }

  // ---------------------------------------------------------------------------
  // 开始页背景：明亮奇幻天空 + 日轮 + 彩虹 + 云海 + 七章浮空岛全景
  // 复用地图的 7 座岛屿原画（mapDefs / island1..7），只做布局与氛围再创作。
  // ---------------------------------------------------------------------------
  function startBackdrop() {
    try {
      var o = [];
      o.push(mapDefs());
      o.push('<defs>');
      o.push('<linearGradient id="aqs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#237bdb"/><stop offset="0.2" stop-color="#3a95e8"/><stop offset="0.44" stop-color="#69c4f7"/><stop offset="0.64" stop-color="#a6e5ff"/><stop offset="0.82" stop-color="#ffeac0"/><stop offset="1" stop-color="#ffd8a6"/></linearGradient>');
      o.push('<radialGradient id="aqs-sunGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff8c4" stop-opacity="0.98"/><stop offset="0.42" stop-color="#ffe27a" stop-opacity="0.58"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>');
      o.push('<radialGradient id="aqs-sun" cx="0.42" cy="0.36" r="0.7"><stop offset="0" stop-color="#fffce8"/><stop offset="0.5" stop-color="#fff1a0"/><stop offset="1" stop-color="#ffb648"/></radialGradient>');
      o.push('<radialGradient id="aqs-warm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe6a8" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient>');
      o.push('<radialGradient id="aqs-cool" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#c8fbff" stop-opacity="0.5"/><stop offset="1" stop-color="#c8fbff" stop-opacity="0"/></radialGradient>');
      o.push('<linearGradient id="aqs-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d8" stop-opacity="0"/><stop offset="0.55" stop-color="#fff6e0" stop-opacity="0.72"/><stop offset="1" stop-color="#fff2d4"/></linearGradient>');
      o.push('<linearGradient id="aqs-fadeTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c66c8" stop-opacity="0.25"/><stop offset="1" stop-color="#1c66c8" stop-opacity="0"/></linearGradient>');
      o.push('<clipPath id="aqs-clip"><rect x="0" y="0" width="1600" height="1000"/></clipPath>');
      o.push('</defs>');
      o.push('<g clip-path="url(#aqs-clip)">');
      o.push('<rect width="1600" height="1000" fill="url(#aqs-sky)"/>');
      o.push('<rect width="1600" height="300" fill="url(#aqs-fadeTop)"/>');
      o.push('<ellipse cx="240" cy="330" rx="520" ry="330" fill="url(#aqs-warm)"/>');
      o.push('<ellipse cx="1380" cy="900" rx="620" ry="320" fill="url(#aqs-cool)"/>');
      // 星点
      o.push(starField(70, 12, 1530, 150, 24, 88, 2, 5.2, ['#ffffff', '#fff3c0', '#fffbe6'], 'aoki-start-tw', 0.86));
      o.push(starField(100, 690, 1510, 1000, 20, 89, 1.8, 4.4, ['#ffffff', '#fff7d8', '#ffe9ff'], 'aoki-start-tw', 0.72));
      // 彩虹（只露顶部拱弧）
      var rb = ['#ff8f86', '#ffb45e', '#ffe479', '#9fe884', '#7ddcff', '#b79dff'];
      var rr = [702, 690, 678, 666, 654, 642];
      o.push('<g class="aoki-start-rainbow" opacity=".42">');
      for (var i = 0; i < rb.length; i++) o.push('<circle cx="800" cy="770" r="' + rr[i] + '" fill="none" stroke="' + rb[i] + '" stroke-width="12.5"/>');
      o.push('</g>');
      // 太阳（右上）
      o.push('<g class="aoki-start-sun">' +
        '<circle cx="1350" cy="98" r="230" fill="url(#aqs-sunGlow)"/>' +
        '<g class="aoki-start-rays">' + rayBurst(1350, 98, 76, 104, 18, '#ffe17c', 6, -90) + '</g>' +
        '<circle cx="1350" cy="98" r="60" fill="url(#aqs-sun)" stroke="#ffd15c" stroke-width="4"/>' +
        '<circle cx="1350" cy="98" r="47" fill="none" stroke="#fffbe4" stroke-width="3" opacity=".85"/>' +
        '<ellipse cx="1332" cy="80" rx="19" ry="10" fill="#ffffff" opacity=".5" transform="rotate(-30 1332 80)"/>' +
        '</g>');
      // 远处浮岛剪影
      var farTone = { grass: '#c8e7ff', rock: '#98b8ee', tree: '#93dbe2' };
      o.push(farIslet(690, 72, 0.62, farTone, false));
      o.push(farIslet(1140, 58, 0.5, farTone, true));
      o.push(farIslet(250, 44, 0.48, farTone, false));
      o.push(farIslet(1480, 118, 0.5, farTone, true));
      // 顶部云
      o.push(cloud(246, 86, 1.05, { cls: 'aoki-start-cloud', delay: 2, dur: 46 }));
      o.push(cloud(486, 60, 0.82, { cls: 'aoki-start-cloud', delay: 6, dur: 40 }));
      o.push(cloud(1004, 72, 0.92, { cls: 'aoki-start-cloud', delay: 4, dur: 44 }));
      o.push(cloud(1172, 104, 0.72, { cls: 'aoki-start-cloud', delay: 8, dur: 42 }));
      o.push(cloud(1492, 148, 1.02, { cls: 'aoki-start-cloud', delay: 1, dur: 48 }));
      o.push(cloud(790, 142, 0.6, { noOutline: true, opacity: 0.5, cls: 'aoki-start-cloud', delay: 5, dur: 44 }));
      // 飞鸟
      o.push(bird(432, 106, 1.6, '#ffffff'));
      o.push(bird(468, 88, 1.25, '#fff6d8', true));
      o.push(bird(1084, 96, 1.45, '#ffffff'));
      o.push(bird(1120, 114, 1.1, '#fff6d8', true));
      // 左侧与右侧边角的云
      o.push(cloud(124, 296, 1.05, { cls: 'aoki-start-cloud', delay: 3, dur: 44 }));
      o.push(cloud(118, 706, 1.15, { cls: 'aoki-start-cloud', delay: 7, dur: 48 }));
      o.push(cloud(1508, 320, 0.95, { cls: 'aoki-start-cloud', delay: 5, dur: 42 }));
      o.push(cloud(1522, 728, 1.05, { cls: 'aoki-start-cloud', delay: 9, dur: 46 }));
      // 底部远山
      o.push('<path d="M60 930 L 150 842 L 214 880 L 286 810 L 360 872 L 430 830 L 510 890 L 590 820 L 660 880 L 730 838 L 804 892 L 880 824 L 950 882 L 1024 816 L 1094 880 L 1168 826 L 1240 890 L 1318 820 L 1394 878 L 1470 826 L 1550 884 L 1550 1000 L 60 1000 Z" fill="#8bc1ee" opacity=".46"/>');
      o.push('<path d="M60 950 L 190 890 L 290 920 L 400 862 L 500 918 L 610 880 L 720 930 L 830 872 L 940 928 L 1040 876 L 1150 930 L 1270 870 L 1380 930 L 1500 880 L 1560 930 L 1560 1000 L 60 1000 Z" fill="#72b4e4" opacity=".38"/>');
      // 底部云带（岛屿后方）
      o.push(cloud(210, 930, 1.5, { outline: '#c2e2fa', fill: '#fffdf7', shade: '#dcefff', opacity: 0.96, cls: 'aoki-start-cloud', delay: 2, dur: 52 }));
      o.push(cloud(520, 946, 1.45, { outline: '#c2e2fa', fill: '#ffffff', shade: '#dcefff', opacity: 0.96, cls: 'aoki-start-cloud', delay: 7, dur: 48 }));
      o.push(cloud(820, 948, 1.5, { outline: '#c6d7f8', fill: '#fffdf7', shade: '#dbe7fc', opacity: 0.96, cls: 'aoki-start-cloud', delay: 4, dur: 54 }));
      o.push(cloud(1110, 944, 1.4, { outline: '#cdd3f5', fill: '#ffffff', shade: '#dfe1fb', opacity: 0.96, cls: 'aoki-start-cloud', delay: 9, dur: 50 }));
      o.push(cloud(1400, 946, 1.45, { outline: '#d5cdf3', fill: '#fffaf3', shade: '#e2d8fb', opacity: 0.96, cls: 'aoki-start-cloud', delay: 5, dur: 56 }));
      // 七章浮空岛全景（底部一排 + 右侧星庭 + 左侧灯塔）
      o.push('<g transform="translate(545 842)">' + island3() + '</g>');
      o.push('<g transform="translate(300 812) scale(1.12)">' + island1() + '</g>');
      o.push('<g transform="translate(772 840)">' + island5() + '</g>');
      o.push('<g transform="translate(1000 834) scale(0.96)">' + island4() + '</g>');
      o.push('<g transform="translate(1218 844) scale(0.95)">' + island2() + '</g>');
      o.push('<g transform="translate(1418 840) scale(0.9)">' + island6() + '</g>');
      o.push('<g transform="translate(150 560) scale(0.8)">' + island2() + '</g>');
      o.push('<g transform="translate(1450 552) scale(1.35)">' + island7() + '</g>');
      // 前景云
      o.push('<rect x="0" y="900" width="1600" height="100" fill="url(#aqs-fade)"/>');
      o.push(cloud(50, 986, 1.9, { outline: '#c2e2fa', fill: '#fffdf7', shade: '#dcefff', opacity: 0.98, cls: 'aoki-start-cloud', delay: 3, dur: 56 }));
      o.push(cloud(330, 996, 1.8, { outline: '#c2e2fa', fill: '#ffffff', shade: '#dcefff', opacity: 0.98, cls: 'aoki-start-cloud', delay: 8, dur: 52 }));
      o.push(cloud(640, 992, 1.9, { outline: '#c6d7f8', fill: '#fffdf7', shade: '#dbe7fc', opacity: 0.98, cls: 'aoki-start-cloud', delay: 5, dur: 58 }));
      o.push(cloud(930, 998, 1.8, { outline: '#cdd3f5', fill: '#ffffff', shade: '#dfe1fb', opacity: 0.98, cls: 'aoki-start-cloud', delay: 1, dur: 54 }));
      o.push(cloud(1220, 996, 1.9, { outline: '#d5cdf3', fill: '#fffaf3', shade: '#e2d8fb', opacity: 0.98, cls: 'aoki-start-cloud', delay: 6, dur: 60 }));
      o.push(cloud(1520, 982, 1.85, { outline: '#d5cdf3', fill: '#fffaf3', shade: '#e2d8fb', opacity: 0.98, cls: 'aoki-start-cloud', delay: 4, dur: 56 }));
      // 微光与金色光点
      o.push(sparkle(206, 746, 12, '#fff7c8', 'aoki-start-tw', 0.5, 0.95));
      o.push(sparkle(486, 716, 10, '#ffffff', 'aoki-start-tw', 1.5, 0.9));
      o.push(sparkle(700, 706, 12, '#fff7c8', 'aoki-start-tw', 2.1, 0.95));
      o.push(sparkle(906, 710, 9, '#ffffff', 'aoki-start-tw', 0.8, 0.9));
      o.push(sparkle(1132, 720, 11, '#ffe9ff', 'aoki-start-tw', 1.7, 0.95));
      o.push(sparkle(1308, 718, 10, '#fff7c8', 'aoki-start-tw', 2.5, 0.9));
      o.push(sparkle(672, 226, 9, '#ffffff', 'aoki-start-tw', 0.9, 0.9));
      o.push(sparkle(902, 168, 11, '#fff7c8', 'aoki-start-tw', 1.9, 0.9));
      o.push(sparkle(1216, 170, 8, '#ffffff', 'aoki-start-tw', 2.8, 0.9));
      o.push(sparkle(120, 186, 9, '#fff7c8', 'aoki-start-tw', 1.2, 0.9));
      o.push('<g fill="#ffe27a"><circle cx="360" cy="700" r="4.4" opacity=".85"/><circle cx="400" cy="684" r="3" opacity=".7"/><circle cx="580" cy="694" r="3.6" opacity=".8"/><circle cx="862" cy="684" r="3.2" opacity=".75"/><circle cx="1064" cy="702" r="4" opacity=".8"/><circle cx="1240" cy="700" r="3" opacity=".7"/><circle cx="118" cy="450" r="3.4" opacity=".75"/><circle cx="1504" cy="480" r="3.6" opacity=".75"/></g>');
      o.push('</g>');
      // 关键：开始页复用了地图的岛屿原画与 defs，这里把 aqm-* 统一改名成 aqsm-*，
      // 避免“开始页仍留在隐藏 DOM 里”时与冒险地图的 aqm-* 定义重复（重复 id 在 display:none 子树里
      // 会导致冒险地图引用到不可见定义，旗标/渐变失效）。
      var inner = o.join('\n').replace(/aqm-/g, 'aqsm-');
      return '<div class="aoki-start-scene" aria-hidden="true"><svg class="aoki-start-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" focusable="false" role="presentation">' + inner + '</svg></div>';
    } catch (err) {
      try { if (root.console && root.console.warn) root.console.warn('[AQ_ART_MAP] startBackdrop fallback:', err); } catch (ignore) {}
      return '<div class="aoki-start-scene" aria-hidden="true"></div>';
    }
  }

  var api = {
    version: VERSION,
    adventureMap: adventureMap,
    battleBackdrop: function (stage) { return battleBackdrop(stage); },
    battleBackdropUnified: function () { return battleBackdropUnified(); },
    startBackdrop: function () { return startBackdrop(); },
    mapChapterMeta: mapChapterMeta,
    chapterMeta: CHAPTERS
  };

  try { root.AQ_ART_MAP = api; } catch (e) {}
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
