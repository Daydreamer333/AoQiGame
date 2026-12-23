/*
 * 微光驯灵录 - Q 版卡通精灵绘制器（奥奇传说早期页游风）
 * 纯 Canvas 矢量路径程序化绘制：不加载外部图片 / 字体 / 网络资源，不依赖 DOM 结构。
 *
 * 公开接口（IIFE，挂到 window.AQ_ART）：
 *   window.AQ_ART.drawPetSprite(canvas, petId, evolved)
 *     - 读取 window.AQ.PETS[petId] 与 look { kind, primary, secondary, accent, dark, belly }
 *     - 清空画布并按 192×192 设计稿绘制（如果画布尺寸不同，会等比缩放适配）
 *     - AQ 未加载或 petId 未知时静默清空画布并返回
 *     - 只有静态画面；动画由 CSS 负责
 */
(function () {
  'use strict';

  var W = 192, H = 192;
  var TAU = Math.PI * 2;
  var PI = Math.PI;

  // ===========================================================================
  // 颜色工具
  // ===========================================================================
  function hexToRgb(hex) {
    var h = String(hex || '').replace('#', '').trim();
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    var n = parseInt(h, 16);
    if (!isFinite(n)) return [244, 160, 100];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function toHex(r, g, b) {
    function c(v) { var s = Math.max(0, Math.min(255, Math.round(v))).toString(16); return s.length < 2 ? '0' + s : s; }
    return '#' + c(r) + c(g) + c(b);
  }
  function safeHex(c, fallback) {
    return (typeof c === 'string' && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(c.trim())) ? c.trim() : fallback;
  }
  function mix(a, b, t) {
    var x = hexToRgb(a), y = hexToRgb(b);
    t = t == null ? 0.5 : t;
    return toHex(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t);
  }
  function alpha(c, a) {
    var v = hexToRgb(c);
    return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')';
  }
  function lighten(c, t) { return mix(c, '#fff9ea', t == null ? 0.4 : t); }
  function darken(c, t) { return mix(c, '#171024', t == null ? 0.3 : t); }

  // ===========================================================================
  // 确定性随机 & 变体识别
  // ===========================================================================
  function hashStr(str) {
    var h = 2166136261 >>> 0;
    var s = String(str || '');
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function makeRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // 经典奥奇名册（80 条精灵线）id → 六类剪影映射（look 里没有 kind 时使用）
  // 依据官方立绘/名字/元素人工归类；立绘正常的精灵以官方图为主，AQ_ART 作为兜底与占位补齐。
  var CLASSIC_KIND = {
    kula: 'beast', baobao: 'beast', lanlan: 'blob',
    rexue: 'beast', aixin: 'wisp', lianjin: 'beast', anhei: 'wisp', duola: 'blob', chaoneng: 'beast',
    nuoya: 'wisp', xiuer: 'beast', longyan: 'beast', arui: 'beast', dishi: 'bird',
    qilin: 'beast', zhuque: 'bird', xuanwu: 'shell', qinglong: 'beast', baihu: 'beast',
    huwang: 'beast', sagu: 'plant', lanbodi: 'blob', sanyes: 'plant', xingchen: 'wisp', lingfeng: 'beast',
    miqilin: 'blob', shenglong: 'beast', akalis: 'bird', kaise: 'beast', haidisi: 'beast',
    faerma: 'beast', xingge: 'shell', luosa: 'beast', taige: 'beast', xiaoyou: 'wisp',
    dianweifu: 'bird', luobotu: 'beast', bingqibu: 'blob', anying: 'bird', xiongmao: 'beast',
    qianniao: 'bird', buzhi: 'beast', huanxin: 'wisp', wuyuetian: 'beast', xingmiao: 'beast',
    hadisi: 'beast', guiwang: 'wisp', nangua: 'wisp', jifeng: 'beast', dahuangfeng: 'blob',
    yaoshi: 'blob', delula: 'beast', lanyu: 'bird', bingfeng: 'shell', shizhong: 'bird',
    kasilong: 'beast', kapu: 'blob', busixing: 'wisp', lanlong: 'beast', shiwang: 'beast',
    chinian: 'beast', caishen: 'blob', xiaoba: 'beast', dangdang: 'blob', xiaoshi: 'beast',
    baoshiniao: 'bird', huolima: 'beast', jibingniao: 'bird', tandan: 'blob', cizhuixie: 'shell',
    guluniu: 'beast', mianduoli: 'beast', fenyangyang: 'beast', kayagongzhu: 'plant', jiachong: 'shell',
    liren: 'plant', xinglanlan: 'blob', kabuqinuo: 'beast', mumu: 'beast', huahudie: 'bird'
  };
  var VALID_KINDS = { beast: 1, blob: 1, plant: 1, shell: 1, bird: 1, wisp: 1 };

  // 没写进表里的新精灵：按名字 / 分组 / 元素 / 动作做稳定启发式（保证永远有 kind）
  function inferKind(pet) {
    var id = String(pet.id || '').toLowerCase();
    if (CLASSIC_KIND[id]) return CLASSIC_KIND[id];
    if (pet.look && VALID_KINDS[pet.look.kind]) return pet.look.kind;
    var nm = String(pet.name || '') + ' ' + String(pet.evolvedName || '') + ' ' + String(pet.group || '') + ' ' + id;
    if (/龟|贝|甲|蟹|蝎|蚌|螺|盾|壳|虫|兽甲/.test(nm)) return 'shell';
    if (/蝶|蛾|蝠|鳐|鸟|雀|鹰|鹤|鸡|鸭|鹅|企鹅|鹊|燕|蜂|翅|翼/.test(nm) || /wind|dragon/.test(String(pet.vfx || '')) && /飞|羽/.test(nm)) return 'bird';
    if (/花|草|叶|芽|藤|树|木|菇|菌|蕨|萝|苗|果/.test(nm)) return 'plant';
    if (/幽|鬼|魂|灵|梦|幻|魔|巫|烛|灯|烟|月|星/.test(nm)) return 'wisp';
    if (/球|团|露|珠|泡|冻|蛋|蛙|蟾|蝌|蚪|豚|企|鱼|熊|羊|牛|猪|兔|鼠|企鹅/.test(nm)) return 'blob';
    return 'beast';
  }

  // 按名字做确定性造型变体（不改变 kind 的大轮廓，只强化“这只精灵”的识别）
  function kindVariant(kind, name) {
    var n = String(name || '');
    if (kind === 'beast') {
      if (/兔/.test(n)) return 'rabbit';
      if (/鹿/.test(n)) return 'deer';
      if (/犬|狗/.test(n)) return 'dog';
      if (/猫|豹|喵/.test(n)) return 'cat';
      if (/绒焰|赤鬃|狮|羊|绵/.test(n)) return 'lion';
      return 'fox';
    }
    if (kind === 'bird') {
      if (/蝠/.test(n)) return 'bat';
      if (/蛾|蝶/.test(n)) return 'moth';
      if (/鳐/.test(n)) return 'ray';
      return 'bird';
    }
    if (kind === 'plant') {
      if (/菇|伞/.test(n)) return 'mushroom';
      if (/花/.test(n)) return 'flower';
      if (/蕨/.test(n)) return 'fern';
      return 'sprout';
    }
    if (kind === 'shell') {
      if (/晶/.test(n)) return 'crystal';
      if (/日|冕/.test(n)) return 'sun';
      if (/贝|珠/.test(n)) return 'scallop';
      return 'turtle';
    }
    if (kind === 'blob') {
      if (/蛙|蟾|蝌蚪/.test(n)) return 'frog';
      if (/虾/.test(n)) return 'shrimp';
      if (/墨/.test(n)) return 'ink';
      if (/苔/.test(n)) return 'moss';
      return 'jelly';
    }
    if (kind === 'wisp') {
      if (/烛|炉/.test(n)) return 'candle';
      if (/萤/.test(n)) return 'firefly';
      if (/镜|曜/.test(n)) return 'mirror';
      if (/月/.test(n)) return 'moon';
      if (/枝/.test(n)) return 'branch';
      return 'ghost';
    }
    return 'default';
  }

  // ===========================================================================
  // 元素配色（眼睛、腮红、装饰用；身体主色始终来自 look）
  // ===========================================================================
  var ELEM = {
    fire: {
      irisTop: '#742015', irisMid: '#f05a2a', irisLow: '#ffd65c', irisRim: '#54160f',
      glow: '#ffb347', blush: '#ff7a5e', mouth: '#84282b', tongue: '#ff9d86',
      nose: '#5a2430', flameOuter: '#ff7c2e', flameMid: '#ffb23f', flameCore: '#fff2a6',
      beak: '#ffc247', beakShade: '#e28228', foot: '#ffb648', spark: '#ffe08a', wingA: '#ffb35c', wingB: '#ff7a3a'
    },
    water: {
      irisTop: '#123f79', irisMid: '#2b9fe6', irisLow: '#b4f4ff', irisRim: '#0d2f5e',
      glow: '#7fe0ff', blush: '#ff92ad', mouth: '#7b2b45', tongue: '#ff9fb4',
      nose: '#26415f', flameOuter: '#56c7f2', flameMid: '#9fe7ff', flameCore: '#f0fdff',
      beak: '#ffd049', beakShade: '#e69a2f', foot: '#ffca57', spark: '#d6f8ff', wingA: '#9be7ff', wingB: '#4eb9ee'
    },
    grass: {
      irisTop: '#1c5732', irisMid: '#45b95b', irisLow: '#dbf77e', irisRim: '#143d28',
      glow: '#c8f57a', blush: '#ff9c85', mouth: '#6e2c33', tongue: '#ffa192',
      nose: '#2e4a38', flameOuter: '#8ed95f', flameMid: '#c9f28b', flameCore: '#fbffd2',
      beak: '#ffcf52', beakShade: '#e39a31', foot: '#ffcd5a', spark: '#f4ffc4', wingA: '#b6ed7d', wingB: '#6fce68'
    },
    light: {
      irisTop: '#7e511e', irisMid: '#e8a72f', irisLow: '#fff3a6', irisRim: '#5d3d1d',
      glow: '#fff2a8', blush: '#ff9f8e', mouth: '#7c3038', tongue: '#ffa9a0',
      nose: '#5e4131', flameOuter: '#ffe066', flameMid: '#fff3a3', flameCore: '#ffffff',
      beak: '#ffc247', beakShade: '#e08d2a', foot: '#ffc54d', spark: '#fff7c2', wingA: '#fff8dc', wingB: '#ffe27a'
    },
    dark: {
      irisTop: '#2b1857', irisMid: '#7f55d8', irisLow: '#ffd77a', irisRim: '#1b103c',
      glow: '#c9a4ff', blush: '#d978a0', mouth: '#3a1d48', tongue: '#e58db1',
      nose: '#2b2047', flameOuter: '#8b5be2', flameMid: '#c7a4ff', flameCore: '#fff0b8',
      beak: '#c9a4ff', beakShade: '#7e5bc4', foot: '#9c84d8', spark: '#e7d2ff', wingA: '#c2a3ff', wingB: '#7654ba'
    }
  };

  // ===========================================================================
  // 路径基元（全部假定调用方已 beginPath）
  // ===========================================================================
  function pEll(ctx, cx, cy, rx, ry, rot) {
    rot = rot || 0;
    if (rot) ctx.moveTo(cx + Math.cos(rot) * rx, cy + Math.sin(rot) * rx);
    else ctx.moveTo(cx + rx, cy);
    ctx.ellipse(cx, cy, rx, ry, rot, 0, TAU);
  }
  function pCir(ctx, cx, cy, r) {
    ctx.moveTo(cx + r, cy);
    ctx.arc(cx, cy, r, 0, TAU);
  }
  function pPoly(ctx, pts) {
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
  }
  function pRoundPoly(ctx, pts, r) {
    var n = pts.length;
    for (var i = 0; i < n; i++) {
      var prev = pts[(i - 1 + n) % n], cur = pts[i], next = pts[(i + 1) % n];
      var v1x = prev[0] - cur[0], v1y = prev[1] - cur[1];
      var v2x = next[0] - cur[0], v2y = next[1] - cur[1];
      var l1 = Math.hypot(v1x, v1y) || 1, l2 = Math.hypot(v2x, v2y) || 1;
      var rr = Math.min(r == null ? 4 : r, l1 / 2, l2 / 2);
      var p1x = cur[0] + v1x / l1 * rr, p1y = cur[1] + v1y / l1 * rr;
      var p2x = cur[0] + v2x / l2 * rr, p2y = cur[1] + v2y / l2 * rr;
      if (i === 0) ctx.moveTo(p1x, p1y); else ctx.lineTo(p1x, p1y);
      ctx.quadraticCurveTo(cur[0], cur[1], p2x, p2y);
    }
    ctx.closePath();
  }
  function pRR(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r == null ? 8 : r, w / 2, h / 2));
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  // Catmull-Rom 平滑曲线（closed 或 open）
  function pSmooth(ctx, pts, closed, tension) {
    var n = pts.length;
    if (n < 2) return;
    var k = (tension == null ? 1 : tension) / 6;
    var i, p0, p1, p2, p3;
    ctx.moveTo(pts[0][0], pts[0][1]);
    if (closed) {
      for (i = 0; i < n; i++) {
        p0 = pts[(i - 1 + n) % n]; p1 = pts[i]; p2 = pts[(i + 1) % n]; p3 = pts[(i + 2) % n];
        ctx.bezierCurveTo(
          p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k,
          p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k,
          p2[0], p2[1]
        );
      }
      ctx.closePath();
    } else {
      for (i = 0; i < n - 1; i++) {
        p0 = pts[Math.max(0, i - 1)]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[Math.min(n - 1, i + 2)];
        ctx.bezierCurveTo(
          p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k,
          p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k,
          p2[0], p2[1]
        );
      }
    }
  }
  function pCloud(ctx, circles, grow) {
    var g = grow || 0;
    for (var i = 0; i < circles.length; i++) {
      var c = circles[i];
      ctx.moveTo(c[0] + c[2] + g, c[1]);
      ctx.arc(c[0], c[1], c[2] + g, 0, TAU);
    }
  }
  // 四角星（闪光）
  function pStar4(ctx, cx, cy, r, pinch) {
    var k = pinch == null ? 0.16 : pinch;
    ctx.moveTo(cx, cy - r);
    ctx.quadraticCurveTo(cx + r * k, cy - r * k, cx + r, cy);
    ctx.quadraticCurveTo(cx + r * k, cy + r * k, cx, cy + r);
    ctx.quadraticCurveTo(cx - r * k, cy + r * k, cx - r, cy);
    ctx.quadraticCurveTo(cx - r * k, cy - r * k, cx, cy - r);
    ctx.closePath();
  }
  // 五角星
  function pStar5(ctx, cx, cy, R, r, rot) {
    var a0 = (rot == null ? -PI / 2 : rot);
    for (var i = 0; i < 10; i++) {
      var a = a0 + i * PI / 5;
      var rr = i % 2 === 0 ? R : r;
      var x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
  function pLeaf(ctx, len, wid) { // 基点 (0,0)，叶尖朝 -y
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-wid * 0.92, -len * 0.26, -wid * 0.68, -len * 0.72, 0, -len);
    ctx.bezierCurveTo(wid * 0.68, -len * 0.72, wid * 0.92, -len * 0.26, 0, 0);
    ctx.closePath();
  }
  function pLeafBetween(ctx, x0, y0, x1, y1, width, bend) {
    var dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    var nx = -dy / len, ny = dx / len;
    var b = bend == null ? 0 : bend;
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(x0 + dx * 0.24 + nx * width * 0.92, y0 + dy * 0.24 + ny * width * 0.92,
      x0 + dx * 0.72 + nx * width * (0.62 + b), y0 + dy * 0.72 + ny * width * (0.62 + b), x1, y1);
    ctx.bezierCurveTo(x0 + dx * 0.72 - nx * width * (0.62 - b), y0 + dy * 0.72 - ny * width * (0.62 - b),
      x0 + dx * 0.24 - nx * width * 0.92, y0 + dy * 0.24 - ny * width * 0.92, x0, y0);
    ctx.closePath();
  }
  // 水滴（尖朝上）
  function pDrop(ctx, cx, cy, r) {
    ctx.moveTo(cx, cy - r * 1.66);
    ctx.bezierCurveTo(cx + r * 0.30, cy - r * 1.12, cx + r * 1.02, cy - r * 0.52, cx + r * 1.02, cy + r * 0.20);
    ctx.arc(cx, cy + r * 0.20, r * 1.02, 0, PI);
    ctx.bezierCurveTo(cx - r * 1.02, cy - r * 0.52, cx - r * 0.30, cy - r * 1.12, cx, cy - r * 1.66);
    ctx.closePath();
  }
  // 火焰：base 在 (cx, baseY)，向上 h，宽 w，sway 让火尖摆动
  function flamePts(cx, baseY, w, h, sway) {
    sway = sway || 0;
    return [
      [cx, baseY],
      [cx + w * 0.40, baseY - h * 0.05],
      [cx + w * 0.55, baseY - h * 0.28],
      [cx + w * 0.44, baseY - h * 0.54],
      [cx + w * 0.30 + sway, baseY - h * 0.76],
      [cx + w * 0.24 + sway, baseY - h * 1.00],
      [cx + w * 0.10 + sway * 0.6, baseY - h * 0.70],
      [cx - w * 0.02, baseY - h * 0.66],
      [cx - w * 0.14 - sway * 0.35, baseY - h * 0.84],
      [cx - w * 0.22 - sway * 0.5, baseY - h * 0.66],
      [cx - w * 0.42, baseY - h * 0.54],
      [cx - w * 0.55, baseY - h * 0.30],
      [cx - w * 0.46, baseY - h * 0.08],
      [cx - w * 0.26, baseY + h * 0.015]
    ];
  }

  // ===========================================================================
  // 绘制辅助
  // ===========================================================================
  // 填充 -> 裁剪内阴影/高光 -> 描边
  function paint(ctx, build, fill, ink, lw, clipFn) {
    ctx.beginPath(); build(ctx);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (clipFn) {
      ctx.save();
      ctx.beginPath(); build(ctx); ctx.clip();
      clipFn(ctx);
      ctx.restore();
    }
    if (ink && lw) {
      ctx.beginPath(); build(ctx);
      ctx.strokeStyle = ink; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.stroke();
    }
  }
  function strokePath(ctx, build, color, lw, cap) {
    ctx.save();
    ctx.beginPath(); build(ctx);
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = cap || 'round';
    ctx.stroke();
    ctx.restore();
  }
  function fillOval(ctx, x, y, rx, ry, color, rot, a) {
    ctx.save();
    if (a != null) ctx.globalAlpha = a;
    ctx.beginPath(); pEll(ctx, x, y, rx, ry, rot); ctx.fillStyle = color; ctx.fill();
    ctx.restore();
  }

  // 柔边椭圆地面阴影
  function drawShadow(ctx, S, opt) {
    opt = opt || {};
    var cx = opt.cx == null ? 96 : opt.cx;
    var cy = opt.cy == null ? 175 : opt.cy;
    var rx = opt.rx == null ? 58 : opt.rx;
    var ry = opt.ry == null ? 9 : opt.ry;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, rx * 0.10, 0, 0, rx);
    g.addColorStop(0, 'rgba(38, 26, 58, 0.30)');
    g.addColorStop(0.55, 'rgba(38, 26, 58, 0.18)');
    g.addColorStop(1, 'rgba(38, 26, 58, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // 毛团 / 云朵 / 蓬松尾巴：圆链并集 + 统一描边（先铺描边色，再铺底色）
  function drawCloud(ctx, S, circles, fill, opt) {
    opt = opt || {};
    var lw = opt.lw == null ? S.lw : opt.lw;
    var ink = opt.ink || S.ink;
    var shade = opt.shade || mix(fill, S.dark, opt.shadeAmt == null ? 0.30 : opt.shadeAmt);
    var hi = opt.hi || mix(fill, '#fff9e8', 0.55);
    var sa = opt.shadeAlpha == null ? 0.85 : opt.shadeAlpha;
    var ha = opt.hiAlpha == null ? 0.72 : opt.hiAlpha;
    if (opt.behind) {
      // 仅补充底色（用于被遮挡的过渡）
    }
    ctx.save();
    ctx.beginPath(); pCloud(ctx, circles, lw); ctx.fillStyle = ink; ctx.fill();
    ctx.beginPath(); pCloud(ctx, circles, 0); ctx.fillStyle = fill; ctx.fill();
    ctx.save();
    ctx.beginPath(); pCloud(ctx, circles, 0); ctx.clip();
    var i, c;
    for (i = 0; i < circles.length; i++) {
      c = circles[i];
      ctx.beginPath(); pCir(ctx, c[0] + c[2] * 0.17, c[1] + c[2] * 0.32, c[2] * 0.80);
      ctx.fillStyle = alpha(shade, sa); ctx.fill();
    }
    for (i = 0; i < circles.length; i++) {
      c = circles[i];
      if (c[2] < 8) continue;
      ctx.beginPath(); pEll(ctx, c[0] - c[2] * 0.32, c[1] - c[2] * 0.42, c[2] * 0.42, c[2] * 0.22, -0.58);
      ctx.fillStyle = alpha(hi, ha); ctx.fill();
    }
    ctx.restore();
    if (opt.tuft) {
      // 少量毛流弧线
      ctx.save();
      ctx.strokeStyle = alpha(ink, 0.55); ctx.lineWidth = opt.tuftW || 3; ctx.lineCap = 'round';
      for (i = 0; i < opt.tuft.length; i++) {
        var t = opt.tuft[i];
        ctx.beginPath(); ctx.moveTo(t[0], t[1]); ctx.quadraticCurveTo(t[2], t[3], t[4], t[5]); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // 叶片（基点 -> 叶尖）
  function drawLeaf(ctx, S, x, y, len, wid, angle, fill, opt) {
    opt = opt || {};
    var lw = opt.lw == null ? 5 : opt.lw;
    var sh = mix(fill, S.dark, opt.shade == null ? 0.30 : opt.shade);
    var hi = mix(fill, '#fff9e6', 0.5);
    ctx.save();
    ctx.translate(x, y); ctx.rotate(angle || 0);
    paint(ctx, function (c) { pLeaf(c, len, wid); }, fill, opt.ink || S.ink, lw, function (c) {
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(wid * 0.92, -len * 0.26, wid * 0.68, -len * 0.72, 0, -len);
      c.lineTo(wid * 1.3, -len * 1.1); c.lineTo(wid * 1.3, len * 0.1); c.closePath();
      c.fillStyle = alpha(sh, 0.66); c.fill();
      if (opt.tip) {
        c.beginPath(); c.ellipse(0, -len * 0.86, wid * 0.52, len * 0.20, 0, 0, TAU);
        c.fillStyle = alpha(opt.tip, 0.9); c.fill();
      }
      c.beginPath(); c.ellipse(-wid * 0.32, -len * 0.48, wid * 0.20, len * 0.32, 0.24, 0, TAU);
      c.fillStyle = alpha(hi, 0.55); c.fill();
    });
    if (opt.vein !== false && len > 16) {
      ctx.save();
      ctx.strokeStyle = opt.veinColor || alpha(S.ink, 0.55);
      ctx.lineWidth = opt.veinW || 2.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -len * 0.08);
      ctx.quadraticCurveTo(wid * 0.12, -len * 0.50, 0, -len * 0.84); ctx.stroke();
      if (opt.sideVeins) {
        ctx.lineWidth = (opt.veinW || 2.8) * 0.72;
        var k, yy, xx;
        for (k = 1; k <= 3; k++) {
          yy = -len * (0.24 + k * 0.16);
          xx = wid * (0.36 + k * 0.06);
          ctx.beginPath(); ctx.moveTo(0, yy + len * 0.04); ctx.quadraticCurveTo(xx * 0.5, yy, xx, yy - len * 0.09); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, yy + len * 0.04); ctx.quadraticCurveTo(-xx * 0.5, yy, -xx, yy - len * 0.09); ctx.stroke();
        }
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // 羽毛（x0,y0 -> x1,y1）
  function drawFeather(ctx, S, x0, y0, x1, y1, width, fill, opt) {
    opt = opt || {};
    var lw = opt.lw == null ? 5.2 : opt.lw;
    var dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    var ang = Math.atan2(dy, dx);
    paint(ctx, function (c) { pLeafBetween(c, x0, y0, x1, y1, width, opt.bend || 0); }, fill, opt.ink || S.ink, lw, function (c) {
      c.beginPath();
      c.moveTo(x0, y0);
      c.lineTo(x0 + dx * 0.3, y0 + dy * 0.3);
      c.lineTo(x1 - dy / len * width * 0.7, y1 + dx / len * width * 0.7);
      c.lineTo(x1, y1);
      c.closePath();
      c.save(); c.translate(x0, y0); c.rotate(ang); c.fillStyle = alpha(mix(fill, S.dark, 0.28), 0.52);
      c.beginPath(); c.rect(0, 0, len, width * 1.4); c.fill(); c.restore();
      if (opt.tip) {
        c.beginPath(); c.ellipse(x0 + dx * 0.92, y0 + dy * 0.92, width * 0.62, len * 0.15, ang, 0, TAU);
        c.fillStyle = alpha(opt.tip, 0.92); c.fill();
      }
      c.beginPath(); c.ellipse(x0 + dx * 0.42, y0 + dy * 0.42 - width * 0.32, width * 0.24, len * 0.22, ang, 0, TAU);
      c.fillStyle = 'rgba(255,255,255,0.42)'; c.fill();
    });
    ctx.save();
    ctx.strokeStyle = alpha(S.ink, 0.42); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0 + dx * 0.20, y0 + dy * 0.20);
    ctx.quadraticCurveTo(x0 + dx * 0.58, y0 + dy * 0.58 - width * 0.18, x0 + dx * 0.86, y0 + dy * 0.86); ctx.stroke();
    ctx.restore();
  }

  // 火焰
  function drawFlame(ctx, S, cx, baseY, w, h, sway, opt) {
    opt = opt || {};
    var E = S.E;
    var col = opt.colors || { outer: E.flameOuter, mid: E.flameMid, core: E.flameCore };
    var lw = opt.lw == null ? 5.2 : opt.lw;
    paint(ctx, function (c) { pSmooth(c, flamePts(cx, baseY, w, h, sway), true, 1); }, col.outer, opt.ink || S.ink, lw, function (c) {
      c.beginPath(); c.ellipse(cx + w * 0.18, baseY - h * 0.16, w * 0.46, h * 0.22, 0.1, 0, TAU);
      c.fillStyle = alpha(mix(col.outer, S.dark, 0.3), 0.55); c.fill();
      c.beginPath(); c.ellipse(cx - w * 0.22, baseY - h * 0.36, w * 0.16, h * 0.20, 0.5, 0, TAU);
      c.fillStyle = alpha('#ffffff', 0.30); c.fill();
    });
    paint(ctx, function (c) { pSmooth(c, flamePts(cx + w * 0.03, baseY - h * 0.02, w * 0.62, h * 0.66, sway * 0.5), true, 1); }, col.mid, null, 0);
    paint(ctx, function (c) { pSmooth(c, flamePts(cx + w * 0.05, baseY - h * 0.04, w * 0.32, h * 0.40, sway * 0.35), true, 1); }, col.core, null, 0);
  }

  // 水滴
  function drawDroplet(ctx, S, cx, cy, r, fill, opt) {
    opt = opt || {};
    fill = fill || S.secondary;
    var lw = opt.lw == null ? 4.8 : opt.lw;
    paint(ctx, function (c) { pDrop(c, cx, cy, r); }, fill, opt.ink || S.ink, lw, function (c) {
      c.beginPath(); c.ellipse(cx + r * 0.34, cy + r * 0.56, r * 0.78, r * 0.46, -0.25, 0, TAU);
      c.fillStyle = alpha(mix(fill, S.dark, 0.32), 0.55); c.fill();
      c.beginPath(); c.ellipse(cx - r * 0.34, cy + r * 0.02, r * 0.22, r * 0.42, 0.35, 0, TAU);
      c.fillStyle = 'rgba(255,255,255,0.82)'; c.fill();
      c.beginPath(); c.arc(cx - r * 0.10, cy + r * 0.38, r * 0.13, 0, TAU);
      c.fillStyle = 'rgba(255,255,255,0.75)'; c.fill();
    });
  }

  // 四角星闪光
  function drawStar4(ctx, S, x, y, r, fill, opt) {
    opt = opt || {};
    var ink = opt.ink === false ? null : (opt.inkColor || S.ink);
    var lw = opt.lw == null ? 3.2 : opt.lw;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(opt.rot || 0);
    paint(ctx, function (c) { pStar4(c, 0, 0, r, opt.pinch == null ? 0.16 : opt.pinch); }, fill, ink, ink ? lw : 0, function (c) {
      if (opt.hi === false) return;
      c.beginPath(); c.ellipse(r * 0.18, r * 0.24, r * 0.56, r * 0.56, 0, 0, TAU);
      c.fillStyle = 'rgba(120, 80, 20, 0.18)'; c.fill();
      c.beginPath(); c.ellipse(-r * 0.12, -r * 0.16, r * 0.16, r * 0.24, -0.5, 0, TAU);
      c.fillStyle = 'rgba(255,255,255,0.9)'; c.fill();
    });
    ctx.restore();
  }

  // 泡泡
  function drawBubble(ctx, S, x, y, r, opt) {
    opt = opt || {};
    var lw = opt.lw == null ? 3.2 : opt.lw;
    var fill = opt.fill || mix(S.secondary, '#ffffff', 0.55);
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
    ctx.fillStyle = alpha(fill, opt.alpha == null ? 0.55 : opt.alpha); ctx.fill();
    ctx.strokeStyle = opt.ink || S.ink; ctx.lineWidth = lw; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r * 0.66, 0.2 * PI, 0.74 * PI);
    ctx.strokeStyle = alpha(S.E.glow, 0.95); ctx.lineWidth = Math.max(1.8, r * 0.20); ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.arc(x - r * 0.34, y - r * 0.34, r * 0.24, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.02, y - r * 0.50, r * 0.10, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill();
    ctx.restore();
  }

  // 宝石（切面菱形）
  function drawGem(ctx, S, x, y, r, color, opt) {
    opt = opt || {};
    var c = color || S.accent;
    var w = r * 0.92, h = r * 1.22;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(opt.rot || 0);
    function shape(cc) {
      cc.moveTo(0, -h);
      cc.lineTo(w, -h * 0.28);
      cc.lineTo(w * 0.86, h * 0.42);
      cc.lineTo(0, h);
      cc.lineTo(-w * 0.86, h * 0.42);
      cc.lineTo(-w, -h * 0.28);
      cc.closePath();
    }
    paint(ctx, shape, c, opt.ink || S.ink, opt.lw == null ? 4 : opt.lw, function (cc) {
      cc.beginPath(); cc.moveTo(0, -h); cc.lineTo(w, -h * 0.28); cc.lineTo(w * 0.86, h * 0.42); cc.lineTo(0, h); cc.closePath();
      cc.fillStyle = alpha(mix(c, S.dark, 0.38), 0.62); cc.fill();
      cc.beginPath(); cc.moveTo(-w * 0.36, -h * 0.94); cc.lineTo(w * 0.30, -h * 0.90); cc.lineTo(w * 0.18, -h * 0.28); cc.lineTo(-w * 0.44, -h * 0.30); cc.closePath();
      cc.fillStyle = 'rgba(255,255,255,0.58)'; cc.fill();
      cc.beginPath(); cc.moveTo(-w * 0.70, -h * 0.22); cc.lineTo(-w * 0.10, -h * 0.20); cc.lineTo(-w * 0.14, h * 0.44); cc.lineTo(-w * 0.60, h * 0.28); cc.closePath();
      cc.fillStyle = 'rgba(255,255,255,0.28)'; cc.fill();
      // 中心棱线
      cc.strokeStyle = alpha(S.ink, 0.34); cc.lineWidth = 2.2;
      cc.beginPath(); cc.moveTo(0, -h); cc.lineTo(-w * 0.08, h * 0.94); cc.stroke();
      cc.beginPath(); cc.moveTo(-w, -h * 0.28); cc.lineTo(w, -h * 0.28); cc.stroke();
    });
    ctx.beginPath(); ctx.ellipse(-w * 0.32, -h * 0.46, r * 0.20, r * 0.10, -0.6, 0, TAU);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
    ctx.restore();
  }

  // 小皇冠（进化用）
  function drawCrown(ctx, S, cx, cy, w, h, tilt) {
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(tilt || 0);
    var hw = w / 2;
    function shape(c) {
      c.moveTo(-hw, 0);
      c.lineTo(-hw * 1.02, -h * 0.46);
      c.lineTo(-hw * 0.74, -h * 0.30);
      c.lineTo(-hw * 0.52, -h * 0.82);
      c.lineTo(-hw * 0.26, -h * 0.36);
      c.lineTo(0, -h);
      c.lineTo(hw * 0.26, -h * 0.36);
      c.lineTo(hw * 0.52, -h * 0.82);
      c.lineTo(hw * 0.74, -h * 0.30);
      c.lineTo(hw * 1.02, -h * 0.46);
      c.lineTo(hw, 0);
      c.closePath();
    }
    var gold = mix('#ffd84a', S.accent, 0.22);
    paint(ctx, shape, gold, S.ink, 4.8, function (c) {
      c.beginPath(); c.rect(-w, -h * 1.05, w * 2, h * 0.62); c.fillStyle = alpha('#fff6bf', 0.46); c.fill();
      c.beginPath(); c.rect(-w, -h * 0.14, w * 2, h * 0.24); c.fillStyle = alpha(S.goldShade, 0.40); c.fill();
      c.beginPath(); c.moveTo(0, -h); c.lineTo(hw * 0.54, -h * 0.80); c.lineTo(hw * 0.28, -h * 0.34); c.lineTo(0, 0); c.closePath();
      c.fillStyle = alpha(S.goldShade, 0.22); c.fill();
      // 高光棱
      c.beginPath(); c.moveTo(-hw * 0.52, -h * 0.80); c.lineTo(-hw * 0.40, -h * 0.46); c.lineTo(-hw * 0.46, -h * 0.40); c.lineTo(-hw * 0.60, -h * 0.76); c.closePath();
      c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
      c.beginPath(); c.moveTo(0, -h); c.lineTo(hw * 0.10, -h * 0.64); c.lineTo(hw * 0.02, -h * 0.60); c.closePath();
      c.fillStyle = 'rgba(255,255,255,0.66)'; c.fill();
    });
    // 底箍
    paint(ctx, function (c) { pRR(c, -hw - 1.5, -h * 0.26, w + 3, h * 0.34, h * 0.14); }, mix(gold, '#fff6c4', 0.46), S.ink, 4.2, function (c) {
      c.beginPath(); c.rect(-w, -h * 0.26, w * 2, h * 0.12); c.fillStyle = 'rgba(255,255,255,0.52)'; c.fill();
      c.beginPath(); c.rect(-w, h * 0.0, w * 2, h * 0.1); c.fillStyle = alpha(S.goldShade, 0.42); c.fill();
    });
    // 尖顶小珠
    var tips = [[-hw * 0.52, -h * 0.82], [0, -h], [hw * 0.52, -h * 0.82]];
    for (var i = 0; i < tips.length; i++) {
      ctx.beginPath(); ctx.arc(tips[i][0], tips[i][1], i === 1 ? 4.2 : 3.4, 0, TAU);
      ctx.fillStyle = i === 1 ? '#fffbe8' : S.accent; ctx.fill();
      ctx.strokeStyle = S.ink; ctx.lineWidth = 2.6; ctx.stroke();
    }
    // 主宝石与侧宝石
    drawGem(ctx, S, 0, -h * 0.09, h * 0.20, S.primary, { lw: 3.2 });
    ctx.beginPath(); ctx.arc(-hw * 0.62, -h * 0.09, h * 0.085, 0, TAU); ctx.fillStyle = S.accent; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.beginPath(); ctx.arc(hw * 0.62, -h * 0.09, h * 0.085, 0, TAU); ctx.fillStyle = S.accent; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.restore();
  }

  // 光环（椭圆环）
  function drawHalo(ctx, S, cx, cy, rx, ry, rot, opt) {
    opt = opt || {};
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(rot || 0);
    var lw = opt.lw == null ? 6 : opt.lw;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.strokeStyle = S.ink; ctx.lineWidth = lw + 4.4; ctx.stroke();
    ctx.strokeStyle = opt.color || S.gold; ctx.lineWidth = lw; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, PI * 1.08, PI * 1.56);
    ctx.strokeStyle = S.goldHi; ctx.lineWidth = lw * 0.44; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }

  // 月牙（开口朝右）
  function drawCrescent(ctx, S, cx, cy, r, fill, opt) {
    opt = opt || {};
    var lw = opt.lw == null ? 3.8 : opt.lw;
    var d = r * 0.48, r2 = r * 0.84;
    var ix = (d * d + r * r - r2 * r2) / (2 * d);
    var iy = Math.sqrt(Math.max(0, r * r - ix * ix));
    var aTop = Math.atan2(-iy, ix), aBot = Math.atan2(iy, ix);
    var bTop = Math.atan2(-iy, ix - d), bBot = Math.atan2(iy, ix - d);
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(opt.rot || 0);
    paint(ctx, function (c) {
      c.moveTo(Math.cos(aTop) * r, Math.sin(aTop) * r);
      c.arc(0, 0, r, aTop, aBot, true);
      c.arc(d, 0, r2, bBot, bTop + TAU, false);
      c.closePath();
    }, fill, opt.ink === false ? null : (opt.ink || S.ink), opt.ink === false ? 0 : lw, function (c) {
      c.beginPath(); c.arc(0, 0, r, PI * 0.25, PI * 0.85);
      c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = r * 0.16; c.lineCap = 'round'; c.stroke();
      c.beginPath(); c.ellipse(-r * 0.42, r * 0.18, r * 0.10, r * 0.26, 0.4, 0, TAU);
      c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
    });
    ctx.restore();
  }

  // 爱心（爱心梦梦的主题元素 / 通用装饰）
  function drawHeart(ctx, S, x, y, r, fill, opt) {
    opt = opt || {};
    var lw = opt.lw == null ? 3.6 : opt.lw;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(opt.rot || 0);
    function shape(c) {
      c.moveTo(0, r * 0.92);
      c.bezierCurveTo(-r * 1.25, r * 0.10, -r * 1.02, -r * 0.86, -r * 0.42, -r * 0.66);
      c.bezierCurveTo(-r * 0.16, -r * 0.56, -r * 0.02, -r * 0.36, 0, -r * 0.18);
      c.bezierCurveTo(r * 0.02, -r * 0.36, r * 0.16, -r * 0.56, r * 0.42, -r * 0.66);
      c.bezierCurveTo(r * 1.02, -r * 0.86, r * 1.25, r * 0.10, 0, r * 0.92);
      c.closePath();
    }
    paint(ctx, shape, fill, opt.ink === false ? null : (opt.ink || S.ink), opt.ink === false ? 0 : lw, function (c) {
      c.beginPath(); c.ellipse(r * 0.18, r * 0.32, r * 0.74, r * 0.56, 0.2, 0, TAU);
      c.fillStyle = alpha(S.dark, 0.16); c.fill();
      c.beginPath(); c.ellipse(-r * 0.42, -r * 0.28, r * 0.26, r * 0.16, -0.6, 0, TAU);
      c.fillStyle = 'rgba(255,255,255,0.82)'; c.fill();
      c.beginPath(); c.arc(-r * 0.18, -r * 0.06, r * 0.09, 0, TAU);
      c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
    });
    ctx.restore();
  }

  // ===========================================================================
  // 眼睛 / 嘴 / 鼻 / 腮红
  // ===========================================================================
  function drawEye(ctx, S, cx, cy, rx, ry, side, opt) {
    opt = opt || {};
    var E = S.E;
    var tilt = (opt.tilt == null ? 0.075 : opt.tilt) * side;
    if (opt.glow) {
      var gg = ctx.createRadialGradient(cx, cy, rx * 0.35, cx, cy, rx * 2.2);
      gg.addColorStop(0, alpha(E.glow, 0.50));
      gg.addColorStop(0.55, alpha(E.glow, 0.22));
      gg.addColorStop(1, alpha(E.glow, 0));
      ctx.save(); ctx.fillStyle = gg; ctx.beginPath(); ctx.ellipse(cx, cy, rx * 2.4, ry * 2.1, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(tilt);
    // 眼眶
    ctx.beginPath(); ctx.ellipse(0, 0, rx + 3.4, ry + 3.4, 0, 0, TAU); ctx.fillStyle = S.ink; ctx.fill();
    // 眼白
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.fillStyle = '#fffdf6'; ctx.fill();
    // 虹膜裁剪
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, 0.6, rx, ry, 0, 0, TAU); ctx.clip();
    var irx = rx * 0.86, iry = ry * 0.935, icy = ry * 0.055;
    var g = ctx.createLinearGradient(0, icy - iry, 0, icy + iry);
    g.addColorStop(0, E.irisTop); g.addColorStop(0.40, E.irisMid); g.addColorStop(0.84, E.irisLow); g.addColorStop(1, lighten(E.irisLow, 0.4));
    ctx.beginPath(); ctx.ellipse(0, icy, irx, iry, 0, 0, TAU); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = rx * 0.13; ctx.strokeStyle = alpha(E.irisTop, 0.9); ctx.stroke();
    // 虹膜内部
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, icy, irx, iry, 0, 0, TAU); ctx.clip();
    // 下半月高光
    var lg = ctx.createRadialGradient(0, iry * 0.72, 1, 0, iry * 0.72, irx * 0.92);
    lg.addColorStop(0, 'rgba(255,255,255,0.75)'); lg.addColorStop(0.45, alpha(E.irisLow, 0.6)); lg.addColorStop(1, alpha(E.irisLow, 0));
    ctx.beginPath(); ctx.ellipse(0, iry * 0.64, irx * 0.84, iry * 0.44, 0, 0, TAU); ctx.fillStyle = lg; ctx.fill();
    // 瞳孔
    ctx.beginPath(); ctx.ellipse(0, -ry * 0.03, rx * 0.43, ry * 0.52, 0, 0, TAU);
    ctx.fillStyle = mix(E.irisTop, '#160e26', 0.58); ctx.fill();
    // 瞳孔底部的元素色反光
    ctx.beginPath(); ctx.ellipse(0, ry * 0.30, rx * 0.27, ry * 0.17, 0, 0, TAU);
    ctx.fillStyle = alpha(E.irisLow, 0.92); ctx.fill();
    ctx.restore();
    // 上眼睑 / 睫毛粗线
    ctx.strokeStyle = S.eyeLash; ctx.lineWidth = ry * 0.35; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.92, ry * 0.90, 0, PI * 1.06, PI * 1.94); ctx.stroke();
    // 下眼线细线
    ctx.strokeStyle = alpha(S.ink, 0.5); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.93, ry * 0.91, 0, PI * 0.14, PI * 0.86); ctx.stroke();
    ctx.restore(); // 裁剪
    // 两个白色高光点
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(-rx * 0.35, -ry * 0.38, rx * 0.30, ry * 0.27, -0.52, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(rx * 0.36, ry * 0.40, rx * 0.155, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.beginPath(); ctx.arc(-rx * 0.04, -ry * 0.64, rx * 0.085, 0, TAU); ctx.fill();
    // 外眼角小睫毛
    var ox = side < 0 ? -1 : 1;
    ctx.strokeStyle = S.eyeLash; ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(3.2, rx * 0.26);
    ctx.beginPath();
    ctx.moveTo(ox * rx * 0.86, -ry * 0.70);
    ctx.quadraticCurveTo(ox * rx * 1.14, -ry * 0.94, ox * rx * 1.28, -ry * 1.04);
    ctx.stroke();
    ctx.lineWidth = Math.max(2.4, rx * 0.20);
    ctx.beginPath();
    ctx.moveTo(ox * rx * 0.97, -ry * 0.40);
    ctx.quadraticCurveTo(ox * rx * 1.24, -ry * 0.50, ox * rx * 1.38, -ry * 0.46);
    ctx.stroke();
    ctx.restore();
  }

  function drawBrows(ctx, S, x1, y1, x2, y2, x3, y3, x4, y4, opt) {
    // 左右各一条弧线： (x1,y1) 外端 -> 控制 (x2,y2) -> 内端 (x3,y3)；镜像由调用方给出
    opt = opt || {};
    ctx.save();
    ctx.strokeStyle = opt.color || alpha(S.ink, 0.9);
    ctx.lineWidth = opt.lw || 4.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(x2, y2, x3, y3); ctx.stroke();
    ctx.restore();
  }

  function drawNose(ctx, S, x, y, w, h) {
    var E = S.E;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - w * 0.5, y - h * 0.34);
    ctx.quadraticCurveTo(x, y - h * 0.62, x + w * 0.5, y - h * 0.34);
    ctx.quadraticCurveTo(x + w * 0.44, y + h * 0.30, x, y + h * 0.52);
    ctx.quadraticCurveTo(x - w * 0.44, y + h * 0.30, x - w * 0.5, y - h * 0.34);
    ctx.closePath();
    ctx.fillStyle = E.nose; ctx.fill();
    ctx.strokeStyle = S.ink; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x - w * 0.13, y - h * 0.16, w * 0.14, h * 0.12, -0.4, 0, TAU);
    ctx.fillStyle = 'rgba(255,255,255,0.78)'; ctx.fill();
    ctx.restore();
  }

  function drawBlush(ctx, S, x, y, rx, ry, rot) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, 1, 0, 0, rx);
    g.addColorStop(0, alpha(S.E.blush, 0.62));
    g.addColorStop(0.62, alpha(S.E.blush, 0.42));
    g.addColorStop(1, alpha(S.E.blush, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.66)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - rx * 0.28, y + ry * 0.08); ctx.lineTo(x - rx * 0.02, y - ry * 0.40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + rx * 0.14, y + ry * 0.24); ctx.lineTo(x + rx * 0.38, y - ry * 0.18); ctx.stroke();
    ctx.restore();
  }

  // 嘴型：open / fang / smug / omega / smile / tiny
  function drawMouth(ctx, S, x, y, w, style, opt) {
    opt = opt || {};
    var E = S.E;
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (style === 'omega') {
      ctx.strokeStyle = S.ink; ctx.lineWidth = opt.lw || 4.6;
      ctx.beginPath();
      ctx.moveTo(x - w * 0.50, y - 2);
      ctx.quadraticCurveTo(x - w * 0.42, y + w * 0.24, x - w * 0.16, y + w * 0.20);
      ctx.quadraticCurveTo(x - w * 0.02, y + w * 0.17, x, y - 2);
      ctx.quadraticCurveTo(x + w * 0.02, y + w * 0.17, x + w * 0.16, y + w * 0.20);
      ctx.quadraticCurveTo(x + w * 0.42, y + w * 0.24, x + w * 0.50, y - 2);
      ctx.stroke();
      if (opt.fang) {
        ctx.beginPath(); ctx.moveTo(x + w * 0.22, y + w * 0.13); ctx.lineTo(x + w * 0.36, y + w * 0.13); ctx.lineTo(x + w * 0.28, y + w * 0.42); ctx.closePath();
        ctx.fillStyle = S.white; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 2.6; ctx.stroke();
      }
    } else if (style === 'smile') {
      ctx.strokeStyle = S.ink; ctx.lineWidth = opt.lw || 4.6;
      ctx.beginPath(); ctx.moveTo(x - w * 0.42, y - 1); ctx.quadraticCurveTo(x, y + w * 0.42, x + w * 0.42, y - 1); ctx.stroke();
      if (opt.fang) {
        ctx.beginPath(); ctx.moveTo(x + w * 0.20, y + w * 0.11); ctx.lineTo(x + w * 0.34, y + w * 0.11); ctx.lineTo(x + w * 0.27, y + w * 0.40); ctx.closePath();
        ctx.fillStyle = S.white; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 2.6; ctx.stroke();
      }
    } else if (style === 'tiny') {
      ctx.strokeStyle = S.ink; ctx.lineWidth = opt.lw || 4.2;
      ctx.beginPath(); ctx.moveTo(x - w * 0.32, y); ctx.quadraticCurveTo(x, y + w * 0.32, x + w * 0.32, y); ctx.stroke();
    } else {
      // open / fang / smug：张开的开心小嘴
      var smug = style === 'smug';
      var skew = smug ? w * 0.10 : 0;
      function mouthPath(c) {
        c.moveTo(x - w * 0.50, y - 3 + skew);
        c.quadraticCurveTo(x - w * 0.34, y + w * 0.40, x + w * 0.04, y + w * 0.48 + skew);
        c.quadraticCurveTo(x + w * 0.40, y + w * 0.40, x + w * 0.50, y - 3 - skew);
        c.quadraticCurveTo(x + w * 0.18, y + w * 0.11, x - w * 0.18, y + w * 0.11);
        c.closePath();
      }
      ctx.beginPath(); mouthPath(ctx); ctx.fillStyle = E.mouth; ctx.fill();
      ctx.save(); ctx.clip();
      ctx.beginPath(); ctx.ellipse(x + w * 0.02, y + w * 0.47, w * 0.30, w * 0.24, 0, 0, TAU);
      ctx.fillStyle = E.tongue; ctx.fill();
      ctx.restore();
      ctx.beginPath(); mouthPath(ctx); ctx.strokeStyle = S.ink; ctx.lineWidth = opt.lw || 4.4; ctx.stroke();
      if (style === 'fang' || smug) {
        // 小虎牙
        ctx.beginPath(); ctx.moveTo(x + w * 0.22, y + w * 0.09); ctx.lineTo(x + w * 0.36, y + w * 0.09); ctx.lineTo(x + w * 0.29, y + w * 0.31); ctx.closePath();
        ctx.fillStyle = S.white; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 2.4; ctx.stroke();
      }
      if (opt.twoFangs) {
        ctx.beginPath(); ctx.moveTo(x - w * 0.22, y + w * 0.09); ctx.lineTo(x - w * 0.36, y + w * 0.09); ctx.lineTo(x - w * 0.29, y + w * 0.31); ctx.closePath();
        ctx.fillStyle = S.white; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 2.4; ctx.stroke();
      }
    }
    ctx.restore();
  }

  // 元素标志（额头 / 壳心 / 胸前）
  function drawElementMark(ctx, S, x, y, size, opt) {
    opt = opt || {};
    var el = opt.element || S.element;
    var lw = opt.lw == null ? 3.8 : opt.lw;
    if (el === 'fire') {
      drawFlame(ctx, S, x, y + size * 0.60, size * 0.86, size * 1.52, size * 0.12, { lw: lw });
    } else if (el === 'water') {
      drawDroplet(ctx, S, x, y + size * 0.12, size * 0.46, opt.fill || mix(S.secondary, '#d8f8ff', 0.4), { lw: lw });
    } else if (el === 'grass') {
      var c1 = opt.fill || S.secondary, c2 = mix(S.secondary, S.accent, 0.35);
      drawLeaf(ctx, S, x - size * 0.06, y + size * 0.52, size * 1.05, size * 0.50, -0.52, c1, { lw: lw, veinW: 2.2 });
      drawLeaf(ctx, S, x + size * 0.10, y + size * 0.50, size * 0.92, size * 0.46, 0.52, c2, { lw: lw, veinW: 2.2 });
    } else if (el === 'light') {
      drawStar4(ctx, S, x, y, size * 0.96, '#fff9d8', { lw: lw, rot: 0.06 });
      drawStar4(ctx, S, x + size * 0.72, y - size * 0.66, size * 0.30, '#fffbe8', { ink: false, ink: false, lw: 0, hi: false });
    } else {
      drawCrescent(ctx, S, x - size * 0.10, y, size * 0.86, opt.fill || S.accent, { lw: lw, rot: -0.28 });
      drawStar4(ctx, S, x + size * 0.62, y - size * 0.42, size * 0.30, S.accent, { ink: false, lw: 0, hi: false });
    }
  }

  // ===========================================================================
  // 进化：元素光翼（画在最底层）
  // ===========================================================================
  function drawWings(ctx, S, opt) {
    opt = opt || {};
    var rootY = opt.y == null ? 124 : opt.y;
    var k = opt.scale == null ? 1 : opt.scale;
    var sides = opt.single ? [opt.single] : [-1, 1];
    for (var si = 0; si < sides.length; si++) {
      ctx.save();
      ctx.translate(opt.cx == null ? 96 : opt.cx, rootY);
      ctx.scale(sides[si] * k, k);
      if (S.element === 'fire') drawFlameWing(ctx, S);
      else if (S.element === 'water') drawFinWing(ctx, S);
      else if (S.element === 'grass') drawLeafWing(ctx, S);
      else if (S.element === 'dark') drawBatWing(ctx, S);
      else drawFeatherWing(ctx, S);
      ctx.restore();
    }
  }
  function drawFeatherWing(ctx, S) {
    var light = S.element === 'light';
    var a = light ? '#fffdf2' : S.secondary;
    var b = light ? mix('#ffe27a', S.accent, 0.35) : mix(S.secondary, '#ffffff', 0.22);
    var c = light ? S.secondary : S.primary;
    drawFeather(ctx, S, 18, 2, 68, -46, 12, b, { tip: S.accent, lw: 5 });
    drawFeather(ctx, S, 20, 8, 80, -24, 14, a, { tip: S.gold, lw: 5.2 });
    drawFeather(ctx, S, 22, 14, 78, 4, 14, b, { tip: S.gold, lw: 5.2 });
    drawFeather(ctx, S, 20, 20, 62, 26, 12, a, { tip: S.accent, lw: 5 });
    drawFeather(ctx, S, 20, 10, 48, -26, 10, c, { tip: a, lw: 4.2 });
    drawFeather(ctx, S, 22, 16, 50, 6, 10, c, { tip: a, lw: 4.2 });
  }
  function drawFlameWing(ctx, S) {
    ctx.save(); ctx.translate(23, 12); ctx.rotate(1.22); drawFlame(ctx, S, 0, 0, 24, 52, 3, { lw: 5 }); ctx.restore();
    ctx.save(); ctx.translate(23, 10); ctx.rotate(0.84); drawFlame(ctx, S, 0, 0, 30, 68, 4, { lw: 5.2 }); ctx.restore();
    ctx.save(); ctx.translate(25, 12); ctx.rotate(0.44); drawFlame(ctx, S, 0, 0, 27, 56, 3, { lw: 5 }); ctx.restore();
    ctx.save(); ctx.translate(24, 16); ctx.rotate(1.56); drawFlame(ctx, S, 0, 0, 23, 48, 2, { lw: 4.8 }); ctx.restore();
    fillOval(ctx, 76, -30, 4, 4, S.E.flameCore, 0, 0.95);
    fillOval(ctx, 52, -50, 3.2, 3.2, S.E.flameCore, 0, 0.9);
  }
  function drawLeafWing(ctx, S) {
    drawLeaf(ctx, S, 22, 12, 70, 23, 0.86, S.secondary, { lw: 5.2, sideVeins: true, veinW: 2.6 });
    drawLeaf(ctx, S, 22, 16, 66, 21, 0.36, S.primary, { lw: 5.2, sideVeins: true, veinW: 2.6 });
    drawLeaf(ctx, S, 22, 18, 58, 20, 1.30, S.secondary, { lw: 5.2, sideVeins: true, veinW: 2.4 });
    drawLeaf(ctx, S, 22, 20, 44, 15, 1.78, mix(S.primary, S.secondary, 0.4), { lw: 4.8 });
  }
  function drawFinWing(ctx, S) {
    var c1 = mix(S.secondary, '#c4f6ff', 0.36);
    var c2 = mix(S.primary, S.secondary, 0.42);
    drawLeaf(ctx, S, 20, 10, 66, 22, 0.96, c2, { lw: 5.2, sideVeins: true, veinW: 2.6 });
    drawLeaf(ctx, S, 20, 14, 72, 23, 0.56, c1, { lw: 5.2, sideVeins: true, veinW: 2.6 });
    drawLeaf(ctx, S, 20, 16, 60, 21, 1.38, c2, { lw: 5.2, sideVeins: true, veinW: 2.4 });
    drawLeaf(ctx, S, 20, 18, 44, 17, 1.82, c1, { lw: 4.8 });
    drawBubble(ctx, S, 72, -20, 6.5, { lw: 2.8 });
    drawBubble(ctx, S, 62, 18, 4.6, { lw: 2.6 });
  }
  function drawBatWing(ctx, S) {
    var fill = mix(S.primary, '#6b3fba', 0.42);
    var fillD = mix(fill, S.dark, 0.38);
    var pts = [[18, 0], [32, -18], [52, -36], [72, -46], [77, -34], [71, -22], [80, -14], [74, -2], [76, 10], [63, 8], [58, 22], [47, 14], [39, 28], [30, 16], [22, 22]];
    paint(ctx, function (c) { pSmooth(c, pts, true, 0.62); }, fill, S.ink, 5.4, function (c) {
      c.beginPath(); c.moveTo(12, 14); c.quadraticCurveTo(44, 8, 90, 6); c.lineTo(90, 34); c.lineTo(12, 34); c.closePath();
      c.fillStyle = alpha(fillD, 0.62); c.fill();
      c.strokeStyle = alpha(S.ink, 0.55); c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(28, 0); c.quadraticCurveTo(48, -22, 72, -42); c.stroke();
      c.beginPath(); c.moveTo(30, 6); c.quadraticCurveTo(50, 2, 76, -12); c.stroke();
      c.beginPath(); c.moveTo(34, 12); c.quadraticCurveTo(46, 10, 62, 18); c.stroke();
      c.beginPath(); c.moveTo(34, -20); c.quadraticCurveTo(48, -32, 66, -42); c.strokeStyle = alpha(S.E.glow, 0.55); c.lineWidth = 4; c.stroke();
    });
    drawStar4(ctx, S, 60, -22, 6, S.accent, { ink: false, lw: 0, hi: false, rot: 0.2 });
    drawStar4(ctx, S, 74, 0, 4, S.accent, { ink: false, lw: 0, hi: false });
  }

  // ===========================================================================
  // 自带元素光点（少量静态闪光，不跑动画）
  // ===========================================================================
  var SPARK_SPOTS = [
    [28, 40], [34, 72], [28, 108], [38, 144], [164, 40], [160, 72], [164, 108], [156, 144],
    [52, 24], [140, 22], [30, 90], [162, 90], [60, 162], [132, 162], [26, 60], [166, 126],
    [44, 132], [148, 132], [44, 30], [150, 30]
  ];
  function drawAmbient(ctx, S, opt) {
    opt = opt || {};
    var ev = S.evolved;
    var E = S.E;
    var rng = S.rng;
    var want = (ev ? 8 : 3) + (opt.extra || 0);
    var picked = [];
    var pool = SPARK_SPOTS.slice();
    // 洗牌
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    for (var p = 0; p < pool.length && picked.length < want; p++) {
      var x = pool[p][0] + (rng() - 0.5) * 12;
      var y = pool[p][1] + (rng() - 0.5) * 10;
      if (x < 22) x = 22; if (x > 170) x = 170;
      if (y < 22) y = 22; if (y > 170) y = 170;
      var dup = false;
      for (var q = 0; q < picked.length; q++) {
        if (Math.hypot(picked[q][0] - x, picked[q][1] - y) < 15) { dup = true; break; }
      }
      if (dup) continue;
      picked.push([x, y, rng(), rng()]);
    }
    var el = S.element;
    for (var k = 0; k < picked.length; k++) {
      var px = picked[k][0], py = picked[k][1], r1 = picked[k][2], r2 = picked[k][3];
      if (el === 'fire') {
        if (r1 < 0.46) {
          var rr = 2.6 + r2 * 2.6;
          var g = ctx.createRadialGradient(px, py, 0, px, py, rr * 2.4);
          g.addColorStop(0, alpha('#fff2a6', 0.95)); g.addColorStop(0.4, alpha(E.flameMid, 0.7)); g.addColorStop(1, alpha(E.flameOuter, 0));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, rr * 2.4, 0, TAU); ctx.fill();
          ctx.beginPath(); ctx.arc(px, py, rr * 0.62, 0, TAU); ctx.fillStyle = '#fff6c8'; ctx.fill();
        } else {
          drawStar4(ctx, S, px, py, 4.2 + r2 * 3.2, E.flameCore, { ink: false, lw: 0, hi: false, rot: 0.2 * (r1 - 0.5) });
        }
      } else if (el === 'water') {
        if (S.petId === 'aixin') {
          drawHeart(ctx, S, px, py, 4.4 + r2 * 3.4, r1 < 0.5 ? mix(S.E.blush, '#ff86ad', 0.45) : '#ffd3e0', { lw: 2.4, rot: (r1 - 0.5) * 0.7 });
        } else if (r1 < 0.62) drawBubble(ctx, S, px, py, 3.2 + r2 * 3.6, { lw: 2.4 + r2 * 0.6 });
        else drawStar4(ctx, S, px, py, 4.4 + r2 * 2.6, '#e8fcff', { ink: false, lw: 0, hi: false });
      } else if (el === 'grass') {
        if (r1 < 0.42) {
          drawLeaf(ctx, S, px, py + 6, 12 + r2 * 8, 6.5 + r2 * 2.4, 0.5 + r1 * 1.6, r2 < 0.5 ? S.secondary : mix(S.secondary, S.accent, 0.4), { lw: 2.6, vein: false, shade: 0.16 });
        } else if (r1 < 0.74) {
          drawStar4(ctx, S, px, py, 4.4 + r2 * 3.2, '#f6ffc8', { ink: false, lw: 0, hi: false });
        } else {
          ctx.beginPath(); ctx.arc(px, py, 2.2 + r2 * 1.8, 0, TAU); ctx.fillStyle = alpha('#f6ffd0', 0.92); ctx.fill();
        }
      } else if (el === 'light') {
        if (r1 < 0.72) drawStar4(ctx, S, px, py, 5 + r2 * 4.4, r2 < 0.5 ? '#fffbe4' : '#ffe98e', { ink: r2 > 0.72, inkColor: alpha(S.gold, 0.7), lw: 2.2, hi: false, rot: (r1 - 0.36) * 0.5 });
        else { ctx.beginPath(); ctx.arc(px, py, 2.4 + r2 * 2, 0, TAU); ctx.fillStyle = alpha('#fffbe4', 0.95); ctx.fill(); }
      } else {
        if (r1 < 0.58) drawStar4(ctx, S, px, py, 4.2 + r2 * 3.6, r2 < 0.5 ? S.E.spark : S.accent, { ink: false, lw: 0, hi: false, rot: 0.2 });
        else {
          ctx.beginPath(); ctx.arc(px, py, 2.2 + r2 * 2.2, 0, TAU); ctx.fillStyle = alpha(S.E.spark, 0.85); ctx.fill();
        }
      }
    }
  }

  // ===========================================================================
  // 兽型 beast
  // ===========================================================================
  function drawBeast(ctx, S) {
    var ev = S.evolved;
    var v = S.variant;

    // 进化光翼
    if (ev) drawWings(ctx, S, { y: 126, scale: 1 });

    // 小狮的鬃毛（在尾巴后面，尾巴 + 举起的手在它前面）
    if (v === 'lion') drawLionMane(ctx, S);

    // 进化：左侧副尾
    if (ev) {
      drawCloud(ctx, S, [[67, 158, 10], [55, 152, 12], [47, 141, 12], [44, 128, 9], [48, 117, 7]], S.secondary, { lw: 5.2, shadeAmt: 0.28 });
    }

    // 主尾
    var tail = ev
      ? [[122, 156, 16], [137, 155, 18], [149, 148, 18], [157, 138, 16], [161, 126, 14], [161, 112, 12], [157, 99, 9]]
      : [[126, 155, 15], [140, 154, 17], [151, 148, 17], [159, 138, 15], [163, 126, 13], [164, 113, 11], [161, 102, 8]];
    drawCloud(ctx, S, tail, S.primary, {
      lw: ev ? 6.4 : 6, shadeAmt: 0.30,
      tuft: [[146, 143, 150, 137, 156, 133], [154, 123, 158, 118, 162, 113]],
      tuftW: 3.2
    });
    drawTailTip(ctx, S, ev ? 158 : 160, ev ? 96 : 99, ev ? 1.08 : 0.92);

    // 脚
    drawBeastFeet(ctx, S);

    // 身体
    paint(ctx, function (c) {
      c.moveTo(96, 108);
      c.bezierCurveTo(118, 106, 132, 121, 131, 142);
      c.bezierCurveTo(130, 159, 116, 170, 96, 170);
      c.bezierCurveTo(76, 170, 62, 159, 61, 142);
      c.bezierCurveTo(60, 121, 74, 106, 96, 108);
      c.closePath();
    }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(112, 160, 34, 24, -0.12, 0, TAU); c.fillStyle = alpha(S.pShade, 0.88); c.fill();
      c.beginPath(); c.ellipse(130, 148, 15, 22, 0.1, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.36); c.fill();
      c.beginPath(); c.ellipse(76, 122, 15, 7, -0.5, 0, TAU); c.fillStyle = alpha(S.pHi, 0.78); c.fill();
      c.beginPath(); c.ellipse(69, 132, 3.2, 5.5, 0.1, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill();
    });
    // 肚皮
    paint(ctx, function (c) { pEll(c, 96, 148, 22, 20, 0); }, S.belly, null, 0, function (c) {
      c.beginPath(); c.ellipse(102, 162, 24, 14, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.55); c.fill();
      c.beginPath(); c.ellipse(86, 137, 10, 5, -0.5, 0, TAU); c.fillStyle = alpha('#ffffff', 0.45); c.fill();
    });

    // 胸口绒毛 / 进化大围脖
    if (ev) {
      drawCloud(ctx, S, [[72, 124, 12], [85, 129, 13], [97, 133, 14], [109, 129, 13], [120, 124, 12]], mix(S.belly, '#ffffff', 0.28), { lw: 5.2, shadeAmt: 0.22 });
    } else {
      drawCloud(ctx, S, [[83, 123, 9], [96, 127, 10], [109, 123, 9]], mix(S.belly, '#ffffff', 0.25), { lw: 4.8, shadeAmt: 0.22 });
    }

    // 手手
    drawBeastArms(ctx, S);

    // 腮边毛簇
    if (v === 'fox' || v === 'lion' || v === 'cat') drawBeastCheekTufts(ctx, S);

    // 耳朵 / 鹿角
    drawBeastEars(ctx, S);

    // 头
    paint(ctx, function (c) { pEll(c, 96, 82, 51, 46, 0); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(118, 116, 54, 30, -0.10, 0, TAU); c.fillStyle = alpha(S.pShade, 0.86); c.fill();
      c.beginPath(); c.ellipse(140, 100, 20, 26, 0.15, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.32); c.fill();
      c.beginPath(); c.ellipse(64, 54, 28, 12, -0.62, 0, TAU); c.fillStyle = alpha(S.pHi, 0.86); c.fill();
      c.beginPath(); c.ellipse(48, 66, 4.4, 7.4, 0.15, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.62)'; c.fill();
    });
    if (v === 'rabbit') drawRabbitEars(ctx, S);

    // 口鼻浅色区
    paint(ctx, function (c) { pEll(c, 96, 110, 23, 15.5, 0); }, mix(S.belly, '#ffffff', 0.22), null, 0, function (c) {
      c.beginPath(); c.ellipse(96, 124, 24, 9, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.5); c.fill();
      c.beginPath(); c.ellipse(86, 101, 9, 4, -0.25, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fill();
    });

    // 额头元素标志
    drawElementMark(ctx, S, 96, ev ? 55 : 54, ev ? 19 : 17, { lw: 3.6 });

    // 腮红
    drawBlush(ctx, S, 57, 108, 12, 6.8, -0.12);
    drawBlush(ctx, S, 135, 108, 12, 6.8, 0.12);

    // 眼睛
    drawEye(ctx, S, 73, 87, 15.5, 18.5, -1, { glow: ev && S.element === 'dark' });
    drawEye(ctx, S, 119, 87, 15.5, 18.5, 1, { glow: ev && S.element === 'dark' });

    // 眉毛（自信 / 机灵感的短弧）
    if (S.element === 'fire' || S.element === 'dark') {
      drawBrows(ctx, S, 61, 65, 72, 62, 84, 65.5);
      drawBrows(ctx, S, 131, 65, 120, 62, 108, 65.5);
    } else {
      drawBrows(ctx, S, 61, 66, 72, 62, 84, 64.5);
      drawBrows(ctx, S, 131, 66, 120, 62, 108, 64.5);
    }

    // 鼻子 & 嘴
    drawNose(ctx, S, 96, 104, 10, 7.5);
    var mouthStyle = (v === 'lion') ? 'fang' : (S.element === 'fire' ? 'fang' : S.element === 'dark' ? 'smug' : S.element === 'water' ? 'omega' : 'open');
    drawMouth(ctx, S, 96, 112, 22, mouthStyle, { fang: mouthStyle === 'omega' && S.element === 'dark', lw: 4.4 });

    // 进化：皇冠 + 胸前宝石
    if (ev) {
      drawCrown(ctx, S, 96, 43, 50, 27, 0);
      drawGem(ctx, S, 96, 142, 9, S.accent, { lw: 3.4 });
      // 手臂金环
      ctx.save();
      ctx.strokeStyle = S.ink; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(130, 127); ctx.lineTo(134, 123); ctx.stroke();
      ctx.strokeStyle = S.gold; ctx.lineWidth = 4.6; ctx.stroke();
      ctx.restore();
    }
  }

  function drawTailTip(ctx, S, x, y, k) {
    var E = S.E;
    if (S.element === 'fire') {
      drawFlame(ctx, S, x, y + 7 * k, 30 * k, 40 * k, 5 * k, { lw: 5.4 });
      // 火星
      fillOval(ctx, x + 18 * k, y - 20 * k, 3.4 * k, 3.4 * k, E.flameCore, 0, 0.95);
      fillOval(ctx, x - 15 * k, y - 28 * k, 2.6 * k, 2.6 * k, E.flameMid, 0, 0.95);
    } else if (S.element === 'water') {
      drawDroplet(ctx, S, x, y - 6 * k, 12 * k, mix(S.secondary, '#e6fbff', 0.35), { lw: 5 });
      drawBubble(ctx, S, x + 15 * k, y - 24 * k, 4.6 * k, { lw: 2.6 });
      drawBubble(ctx, S, x - 14 * k, y - 16 * k, 3.4 * k, { lw: 2.4 });
    } else if (S.element === 'grass') {
      drawLeaf(ctx, S, x - 2 * k, y + 9 * k, 42 * k, 20 * k, 0.36, S.secondary, { lw: 5.2, sideVeins: true, veinW: 2.4 });
      drawLeaf(ctx, S, x - 2 * k, y + 9 * k, 34 * k, 16 * k, -0.48, mix(S.secondary, S.accent, 0.28), { lw: 5 });
      fillOval(ctx, x + 16 * k, y - 22 * k, 3 * k, 3 * k, S.accent, 0, 0.95);
    } else if (S.element === 'light') {
      drawStar4(ctx, S, x, y - 8 * k, 16 * k, '#fff8d2', { lw: 4, rot: 0.08 });
      drawStar4(ctx, S, x + 15 * k, y - 25 * k, 6.5 * k, S.gold, { ink: false, lw: 0, hi: false });
      drawStar4(ctx, S, x - 14 * k, y - 20 * k, 4.6 * k, '#fffbe8', { ink: false, lw: 0, hi: false });
    } else {
      drawFlame(ctx, S, x - 2 * k, y + 8 * k, 26 * k, 34 * k, 4 * k, { lw: 5.2, colors: { outer: '#8b5be2', mid: '#c7a4ff', core: '#fff0b8' } });
      drawCrescent(ctx, S, x + 8 * k, y - 18 * k, 11 * k, S.accent, { lw: 3.8, rot: -0.3 });
    }
  }

  function drawBeastFeet(ctx, S) {
    [[74, 164, 1], [118, 164, -1]].forEach(function (f) {
      var cx = f[0], cy = f[1];
      paint(ctx, function (c) { pEll(c, cx, cy, 19.5, 12, 0); }, S.secondary, S.ink, S.lw, function (c) {
        c.beginPath(); c.ellipse(cx + 3, cy + 7, 17, 7, 0, 0, TAU); c.fillStyle = alpha(S.sShade, 0.7); c.fill();
        c.beginPath(); c.ellipse(cx - 5, cy - 4.5, 9, 3.6, -0.12, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fill();
      });
      ctx.save();
      ctx.strokeStyle = alpha(S.ink, 0.82); ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      [-6.5, 5.5].forEach(function (dx) {
        ctx.beginPath(); ctx.moveTo(cx + dx, cy + 2.5); ctx.quadraticCurveTo(cx + dx + (dx < 0 ? -1 : 1.5), cy + 7.5, cx + dx + (dx < 0 ? 0.5 : 1), cy + 10.5); ctx.stroke();
      });
      ctx.restore();
    });
  }

  function drawBeastArms(ctx, S) {
    var ev = S.evolved;
    // 左臂（自然下垂）
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = S.ink; ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(72, 133); ctx.quadraticCurveTo(64, 137, 59, 143); ctx.stroke();
    ctx.strokeStyle = S.primary; ctx.lineWidth = 13.6;
    ctx.beginPath(); ctx.moveTo(72, 133); ctx.quadraticCurveTo(64, 137, 59, 143); ctx.stroke();
    ctx.restore();
    paint(ctx, function (c) { pEll(c, 55, 146, 11.5, 12.5, 0.35); }, S.secondary, S.ink, 5.4, function (c) {
      c.beginPath(); c.ellipse(58, 152, 10, 6, 0.3, 0, TAU); c.fillStyle = alpha(S.sShade, 0.65); c.fill();
      c.beginPath(); c.ellipse(51, 141, 5, 3, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fill();
    });
    ctx.save();
    ctx.strokeStyle = alpha(S.ink, 0.8); ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(52, 150); ctx.quadraticCurveTo(53, 155, 55, 157); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(60, 151); ctx.quadraticCurveTo(61, 155, 62, 156); ctx.stroke();
    ctx.restore();

    // 右臂（举起挥手）
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = S.ink; ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(120, 135); ctx.quadraticCurveTo(129, 129, 136, 121); ctx.stroke();
    ctx.strokeStyle = S.primary; ctx.lineWidth = 13.6;
    ctx.beginPath(); ctx.moveTo(120, 135); ctx.quadraticCurveTo(129, 129, 136, 121); ctx.stroke();
    ctx.restore();
    paint(ctx, function (c) { pEll(c, 140, 116, 12.5, 13, -0.42); }, S.secondary, S.ink, 5.4, function (c) {
      c.beginPath(); c.ellipse(144, 122, 11, 6.5, -0.4, 0, TAU); c.fillStyle = alpha(S.sShade, 0.6); c.fill();
      c.beginPath(); c.ellipse(135, 110, 5.4, 3.2, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.42)'; c.fill();
    });
    // 掌心肉垫
    fillOval(ctx, 140, 117, 6, 4.6, mix(S.E.blush, S.belly, 0.5), -0.42, 0.92);
    [[133, 110.5, 2.7], [140, 107, 2.9], [147, 110, 2.7]].forEach(function (t) {
      fillOval(ctx, t[0], t[1], t[2], t[2] * 0.9, mix(S.E.blush, S.belly, 0.5), 0, 0.92);
    });
  }

  function drawBeastCheekTufts(ctx, S) {
    var sides = [-1, 1];
    for (var i = 0; i < 2; i++) {
      var sd = sides[i];
      ctx.save();
      ctx.translate(96, 82); ctx.scale(sd, 1);
      paint(ctx, function (c) {
        pSmooth(c, [[-36, -10], [-56, -9], [-68, 1], [-58, 5], [-64, 13], [-52, 12], [-48, 23], [-35, 16]], true, 0.9);
      }, S.primary, S.ink, S.lw - 0.4, function (c) {
        c.beginPath(); c.ellipse(-54, 16, 18, 8, 0.3, 0, TAU); c.fillStyle = alpha(S.pShade, 0.8); c.fill();
        c.beginPath(); c.ellipse(-56, 0, 9, 3.4, -0.4, 0, TAU); c.fillStyle = alpha(S.pHi, 0.74); c.fill();
      });
      ctx.restore();
    }
  }

  function drawLionMane(ctx, S) {
    var circles = [];
    [[52, 110, 18], [42, 94, 17], [42, 74, 14], [56, 120, 14], [142, 110, 18], [152, 94, 17], [152, 74, 14], [138, 120, 14]].forEach(function (c) { circles.push(c); });
    drawCloud(ctx, S, circles, S.secondary, {
      lw: 6.2, shadeAmt: 0.28,
      tuft: [[44, 100, 38, 104, 36, 110], [148, 100, 154, 104, 156, 110]], tuftW: 3
    });
  }

  // 尖耳（fox / cat / lion）—— 局部坐标以头中心为原点，向左画后镜像
  function drawBeastEars(ctx, S) {
    var v = S.variant;
    var ev = S.evolved;
    if (v === 'rabbit') return; // 兔耳画在头部之上（见 drawRabbitEars）
    if (v === 'dog') {
      [-1, 1].forEach(function (sd) {
        ctx.save();
        ctx.translate(96, 80); ctx.scale(sd, 1);
        paint(ctx, function (c) { pSmooth(c, [[-62, -6], [-72, 16], [-72, 40], [-62, 54], [-48, 44], [-42, 22], [-44, 0]], true, 0.95); }, S.secondary, S.ink, S.lw, function (c) {
          c.beginPath(); c.ellipse(-60, 40, 11, 16, 0.1, 0, TAU); c.fillStyle = alpha(S.sShade, 0.66); c.fill();
          c.beginPath(); c.ellipse(-56, 14, 9, 10, -0.2, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill();
        });
        ctx.restore();
      });
      return;
    }
    if (v === 'deer') drawDeerAntlers(ctx, S);
    // 尖耳高度按 hash 做少量差异
    var rng = makeRng(hashStr(S.petId + ':ear'));
    var len = (v === 'cat' ? 0.76 : (rng() < 0.5 ? 0.96 : 1.04));
    var wide = (v === 'cat' ? 1.06 : 1);
    [-1, 1].forEach(function (sd) {
      ctx.save();
      ctx.translate(96, 82); ctx.scale(sd, 1);
      // 外耳
      function earPath(c) {
        c.moveTo(-23, -16);
        c.bezierCurveTo(-29, -38 * len, -40, -56 * len, -54, -66 * len);
        c.bezierCurveTo(-63 * wide, -47 * len, -68 * wide, -28, -65, -6);
        c.bezierCurveTo(-58, 6, -40, 6, -23, -16);
        c.closePath();
      }
      paint(ctx, earPath, S.primary, S.ink, S.lw, function (c) {
        // 耳尖渐变亮色
        var g = c.createLinearGradient(-40, -66 * len, -52, -10);
        g.addColorStop(0, alpha(mix(S.primary, S.secondary, 0.85), 0.96));
        g.addColorStop(0.52, alpha(S.secondary, 0.34));
        g.addColorStop(1, alpha(S.secondary, 0));
        c.fillStyle = g; c.beginPath(); c.rect(-90, -80, 70, 90); c.fill();
        c.beginPath(); c.ellipse(-64, -12, 7, 20, 0.25, 0, TAU); c.fillStyle = alpha(S.pShade, 0.8); c.fill();
        c.beginPath(); c.ellipse(-46, -44, 8, 4, -0.9, 0, TAU); c.fillStyle = alpha(S.pHi, 0.72); c.fill();
      });
      // 内耳
      paint(ctx, function (c) {
        c.moveTo(-34, -16);
        c.bezierCurveTo(-38, -32 * len, -45, -44 * len, -52, -54 * len);
        c.bezierCurveTo(-56, -40 * len, -58, -25, -55, -11);
        c.bezierCurveTo(-49, -5, -40, -7, -34, -16);
        c.closePath();
      }, S.innerEar, S.ink, 3.4, function (c) {
        c.beginPath(); c.ellipse(-45, -18, 5, 11, 0.1, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.40); c.fill();
        c.beginPath(); c.ellipse(-46, -36 * len, 4.6, 9, 0.2, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill();
      });
      ctx.restore();
    });
  }

  function drawDeerAntlers(ctx, S) {
    var gold = mix(S.secondary, '#d9a441', 0.55);
    function antler(c) {
      // 左角（本地镜像）
      c.moveTo(-30, -32);
      c.quadraticCurveTo(-33, -46, -43, -54);
      c.quadraticCurveTo(-50, -59, -54, -66);
      c.moveTo(-33, -42);
      c.quadraticCurveTo(-45, -41, -55, -48);
      c.moveTo(-37, -50);
      c.quadraticCurveTo(-40, -58, -37, -66);
    }
    [-1, 1].forEach(function (sd) {
      ctx.save();
      ctx.translate(96, 82); ctx.scale(sd, 1);
      // 描边 + 填色（圆头粗线）
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); antler(ctx); ctx.strokeStyle = S.ink; ctx.lineWidth = 11.5; ctx.stroke();
      ctx.beginPath(); antler(ctx); ctx.strokeStyle = gold; ctx.lineWidth = 5.2; ctx.stroke();
      ctx.beginPath(); antler(ctx); ctx.strokeStyle = alpha('#fff4c2', 0.65); ctx.lineWidth = 1.8; ctx.stroke();
      // 角尖圆珠
      [[-54, -66], [-55, -48], [-37, -66]].forEach(function (t) {
        ctx.beginPath(); ctx.arc(t[0], t[1], 4.4, 0, TAU); ctx.fillStyle = gold; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 3; ctx.stroke();
      });
      // 小鹿耳（横向）
      drawLeaf(ctx, S, -48, -24, 26, 12, -0.95, S.secondary, { lw: 4.6, vein: true, veinW: 2 });
      ctx.restore();
    });
  }

  // 兔耳：长耳朵竖在头顶（画在头部之后，耳根压在头上）
  function drawRabbitEars(ctx, S) {
    [-1, 1].forEach(function (sd) {
      ctx.save();
      ctx.translate(96 + sd * 25, 64); ctx.scale(sd, 1); ctx.rotate(-0.10);
      paint(ctx, function (c) { pEll(c, 0, -22, 14.5, 30, 0); }, S.primary, S.ink, S.lw, function (c) {
        c.beginPath(); c.ellipse(-3, -42, 10, 18, 0, 0, TAU); c.fillStyle = alpha(mix(S.primary, S.secondary, 0.9), 0.9); c.fill();
        c.beginPath(); c.ellipse(-4, -26, 5, 17, 0.1, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fill();
        c.beginPath(); c.ellipse(6, 2, 12, 9, 0, 0, TAU); c.fillStyle = alpha(S.pShade, 0.6); c.fill();
      });
      paint(ctx, function (c) { pEll(c, 0, -21, 8.4, 21, 0); }, S.innerEar, S.ink, 3.6, function (c) {
        c.beginPath(); c.ellipse(0, -32, 4.6, 10, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fill();
        c.beginPath(); c.ellipse(2, -10, 6.2, 8, 0, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.34); c.fill();
      });
      ctx.restore();
    });
  }

  // ===========================================================================
  // 水滴 / 团子 blob
  // ===========================================================================
  function blobBodyPath(c, S) {
    if (S.variant === 'frog') { pEll(c, 96, 104, 57, 55, 0); return; }
    c.moveTo(96, 35);
    c.bezierCurveTo(128, 35, 151, 64, 152, 102);
    c.bezierCurveTo(153, 137, 131, 167, 96, 167);
    c.bezierCurveTo(61, 167, 39, 137, 40, 102);
    c.bezierCurveTo(41, 64, 64, 35, 96, 35);
    c.closePath();
  }

  // 环绕的星轨（进化用）
  function drawOrbit(ctx, S, cx, cy, rx, ry, opt) {
    opt = opt || {};
    var lw = opt.lw || 5;
    var col = opt.color || S.gold;
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(opt.rot || 0);
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.strokeStyle = alpha(S.ink, 0.92); ctx.lineWidth = lw + 4.2; ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, PI * 1.04, PI * 1.55);
    ctx.strokeStyle = 'rgba(255,255,255,0.68)'; ctx.lineWidth = Math.max(2, lw * 0.46); ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, PI * 0.08, PI * 0.5);
    ctx.strokeStyle = alpha(mix(col, S.dark, 0.35), 0.8); ctx.lineWidth = Math.max(2, lw * 0.42); ctx.lineCap = 'round'; ctx.stroke();
    drawStar4(ctx, S, rx * 0.95, -ry * 0.30, 6.6, '#fffbe4', { lw: 2.6 });
    drawStar4(ctx, S, -rx * 0.92, ry * 0.36, 5.2, '#fffbe4', { lw: 2.4 });
    ctx.restore();
  }

  function drawFishTail(ctx, S, x, y, k) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(k, k);
    paint(ctx, function (c) {
      pSmooth(c, [[-8, 2], [10, -20], [32, -30], [29, -14], [36, 0], [29, 14], [32, 30], [10, 20]], true, 0.82);
    }, S.secondary, S.ink, 5.4, function (c) {
      c.beginPath(); c.ellipse(12, 16, 23, 13, 0.2, 0, TAU); c.fillStyle = alpha(S.sShade, 0.72); c.fill();
      c.beginPath(); c.ellipse(8, -10, 12, 4, -0.35, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.45)'; c.fill();
      c.strokeStyle = alpha(S.ink, 0.55); c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(2, 0); c.quadraticCurveTo(15, -9, 27, -16); c.stroke();
      c.beginPath(); c.moveTo(2, 2); c.quadraticCurveTo(16, 3, 31, 2); c.stroke();
      c.beginPath(); c.moveTo(2, 4); c.quadraticCurveTo(15, 11, 27, 17); c.stroke();
    });
    ctx.restore();
  }

  function drawBlobSideFins(ctx, S, frog, ev) {
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 114); ctx.scale(sd, 1);
      if (frog) {
        paint(ctx, function (c) { pEll(c, -55, 16, 12.5, 10, -0.4); }, S.secondary, S.ink, 5.4, function (c) {
          c.beginPath(); c.ellipse(-56, 20, 10, 5, -0.2, 0, TAU); c.fillStyle = alpha(S.sShade, 0.6); c.fill();
        });
        ctx.save(); ctx.strokeStyle = alpha(S.ink, 0.75); ctx.lineWidth = 2.8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-62, 18); ctx.lineTo(-66, 22); ctx.moveTo(-55, 21); ctx.lineTo(-56, 26); ctx.moveTo(-48, 19); ctx.lineTo(-46, 23); ctx.stroke();
        ctx.restore();
      } else {
        drawLeaf(ctx, S, -44, 14, ev ? 36 : 32, 16, -1.28, S.secondary, { lw: 5.2, vein: false });
        drawLeaf(ctx, S, -44, 0, ev ? 30 : 26, 13.5, -0.86, mix(S.secondary, S.primary, 0.34), { lw: 4.8, vein: false });
        if (ev) drawLeaf(ctx, S, -42, 24, 28, 13, -1.62, mix(S.secondary, S.accent, 0.25), { lw: 4.6, vein: false });
      }
      ctx.restore();
    });
  }

  function drawFrogFeet(ctx, S) {
    [[74, 159], [118, 159]].forEach(function (f) {
      var cx = f[0], cy = f[1];
      paint(ctx, function (c) { pEll(c, cx, cy, 17, 10, 0); }, S.secondary, S.ink, S.lw, function (c) {
        c.beginPath(); c.ellipse(cx + 2, cy + 5, 15, 6, 0, 0, TAU); c.fillStyle = alpha(S.sShade, 0.7); c.fill();
        c.beginPath(); c.ellipse(cx - 4, cy - 3, 7, 3, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.38)'; c.fill();
      });
      ctx.save(); ctx.strokeStyle = alpha(S.ink, 0.75); ctx.lineWidth = 3; ctx.lineCap = 'round';
      [-6, 5].forEach(function (dx) {
        ctx.beginPath(); ctx.moveTo(cx + dx, cy + 3); ctx.lineTo(cx + dx + (dx < 0 ? -1 : 1), cy + 8); ctx.stroke();
      });
      ctx.restore();
    });
  }

  function drawBlobTop(ctx, S, ev) {
    var k = ev ? 1.06 : 1;
    if (S.element === 'fire') {
      drawFlame(ctx, S, 96, 48, 33 * k, 34 * k, 5, { lw: 5.6 });
      drawFlame(ctx, S, 69, 46, 17, 20, 2, { lw: 4.4 });
      drawFlame(ctx, S, 123, 46, 17, 20, -2, { lw: 4.4 });
    } else if (S.element === 'water') {
      drawDroplet(ctx, S, 96, 34, 12.5 * k, mix(S.secondary, '#e8fbff', 0.4), { lw: 5.2 });
      drawDroplet(ctx, S, 72, 42, 6.6, mix(S.secondary, '#e8fbff', 0.55), { lw: 4 });
      drawBubble(ctx, S, 120, 37, 5.4, { lw: 2.8 });
    } else if (S.element === 'grass') {
      drawLeaf(ctx, S, 94, 44, 32 * k, 17, -0.60, S.secondary, { lw: 5.2, sideVeins: false, veinW: 2.2, tip: S.accent });
      drawLeaf(ctx, S, 98, 44, 32 * k, 17, 0.60, mix(S.secondary, S.accent, 0.3), { lw: 5.2, sideVeins: false, veinW: 2.2, tip: S.accent });
      paint(ctx, function (c) { pEll(c, 96, 24, 7.8, 7.8, 0); }, S.accent, S.ink, 4.2, function (c) {
        c.beginPath(); c.ellipse(99, 27, 6, 4.4, 0.3, 0, TAU); c.fillStyle = alpha(S.aShade, 0.6); c.fill();
        c.beginPath(); c.ellipse(93.4, 21, 3, 2.4, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fill();
      });
    } else if (S.element === 'light') {
      drawHalo(ctx, S, 96, 27, 26, 7.4, -0.05, { lw: 5.2 });
      drawStar4(ctx, S, 96, 31, 13.5, '#fff8d8', { lw: 3.6 });
      drawStar4(ctx, S, 125, 43, 5.6, S.gold, { ink: false, lw: 0, hi: false });
      drawStar4(ctx, S, 68, 40, 4.4, '#fffbe8', { ink: false, lw: 0, hi: false });
    } else {
      drawFlame(ctx, S, 96, 48, 32 * k, 33 * k, 4, { lw: 5.4, colors: { outer: '#8b5be2', mid: '#c7a4ff', core: '#fff0b8' } });
      drawCrescent(ctx, S, 96, 25, 12.5, S.accent, { lw: 3.8, rot: -0.28 });
      drawStar4(ctx, S, 121, 42, 5, S.accent, { ink: false, lw: 0, hi: false });
    }
  }

  function drawBlob(ctx, S) {
    var ev = S.evolved;
    var v = S.variant;
    var E = S.E;
    var frog = v === 'frog';

    if (ev) {
      drawWings(ctx, S, { y: 112, scale: 0.98 });
    }

    // 水 / 虾：鱼尾；墨团：墨滴
    if ((v === 'jelly' || v === 'shrimp') && S.element === 'water') drawFishTail(ctx, S, 139, 144, ev ? 1.02 : 0.94);
    if (v === 'ink') {
      paint(ctx, function (c) { pDrop(c, 42, 160, 8); }, S.primary, S.ink, 4.8, null);
      paint(ctx, function (c) { pDrop(c, 154, 154, 6.5); }, S.primary, S.ink, 4.8, null);
    }
    drawBlobSideFins(ctx, S, frog, ev);
    if (frog) drawFrogFeet(ctx, S);

    var yb = frog ? -8 : 0;
    paint(ctx, function (c) { blobBodyPath(c, S); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(102, 160 + yb, 64, 36, 0, 0, TAU); c.fillStyle = alpha(S.pShade, 0.74); c.fill();
      c.beginPath(); c.ellipse(147, 122 + yb, 22, 62, 0.06, 0, TAU); c.fillStyle = alpha(S.pShade, 0.72); c.fill();
      c.beginPath(); c.ellipse(143, 88 + yb, 15, 36, 0.24, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.3); c.fill();
      // 果冻下腹透光
      var bg = c.createLinearGradient(0, 112 + yb, 0, 172 + yb);
      bg.addColorStop(0, alpha(S.belly, 0)); bg.addColorStop(0.5, alpha(S.belly, 0.68)); bg.addColorStop(1, alpha(S.belly, 0.95));
      c.beginPath(); c.ellipse(96, 150 + yb, 43, 31, 0, 0, TAU); c.fillStyle = bg; c.fill();
      // 玻璃感高光
      var hg = c.createRadialGradient(62, 68 + yb, 2, 68, 72 + yb, 44);
      hg.addColorStop(0, 'rgba(255,255,255,0.82)'); hg.addColorStop(0.52, alpha(S.pHi, 0.42)); hg.addColorStop(1, alpha(S.pHi, 0));
      c.beginPath(); c.ellipse(68, 70 + yb, 35, 25, -0.55, 0, TAU); c.fillStyle = hg; c.fill();
      c.beginPath(); c.ellipse(56, 90 + yb, 6, 11, 0.18, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fill();
      c.beginPath(); c.ellipse(65, 63 + yb, 9.5, 5, -0.65, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.9)'; c.fill();
      c.beginPath(); c.arc(47, 106 + yb, 2.7, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.72)'; c.fill();
      c.beginPath(); c.ellipse(96, 164 + yb * 0.5, 30, 3.6, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.32)'; c.fill();
      if (v === 'moss') {
        c.fillStyle = alpha(mix(S.primary, S.accent, 0.42), 0.8);
        c.beginPath(); c.ellipse(66, 64, 15, 9, -0.45, 0, TAU); c.fill();
        c.beginPath(); c.ellipse(116, 58, 13, 8, 0.3, 0, TAU); c.fill();
        c.beginPath(); c.ellipse(134, 98, 8, 13, 0.2, 0, TAU); c.fill();
        c.fillStyle = alpha(S.accent, 0.9);
        [[64, 62, 2.4], [70, 67, 2], [116, 57, 2.1], [135, 95, 2]].forEach(function (d) { c.beginPath(); c.arc(d[0], d[1], d[2], 0, TAU); c.fill(); });
      }
      if (v === 'ink') {
        c.strokeStyle = alpha(S.pHi, 0.8); c.lineWidth = 4.6; c.lineCap = 'round';
        c.beginPath(); c.arc(92, 100, 26, PI * 0.12, PI * 0.5); c.stroke();
      }
    });

    drawStar4(ctx, S, 124, 64 + yb, 5, '#fffbe8', { ink: false, lw: 0, hi: false, rot: 0.2 });

    // 脸
    var eyeY = frog ? 96 : 98;
    drawBlush(ctx, S, frog ? 51 : 52, frog ? 117 : 116, 11, 6.2, -0.14);
    drawBlush(ctx, S, frog ? 141 : 140, frog ? 117 : 116, 11, 6.2, 0.14);
    drawEye(ctx, S, 71, eyeY, 15.4, 18.4, -1, { glow: ev && S.element === 'dark' });
    drawEye(ctx, S, 121, eyeY, 15.4, 18.4, 1, { glow: ev && S.element === 'dark' });
    drawBrows(ctx, S, 57, 72, 69, 68, 83, 71, null, { lw: 4 });
    drawBrows(ctx, S, 135, 72, 123, 68, 109, 71, null, { lw: 4 });

    if (frog) {
      fillOval(ctx, 89, 108, 2.2, 1.8, alpha(S.ink, 0.85), 0.3);
      fillOval(ctx, 103, 108, 2.2, 1.8, alpha(S.ink, 0.85), -0.3);
      drawMouth(ctx, S, 96, 118, 31, 'smile', { fang: true, lw: 4.6 });
    } else {
      var ms = S.element === 'fire' ? 'fang' : S.element === 'dark' ? 'smug' : 'open';
      if (S.element !== 'dark') {
        paint(ctx, function (c) { pEll(c, 96, 131, 21, 13, 0); }, alpha(mix(S.belly, '#ffffff', 0.35), 0.55), null, 0, null);
      }
      drawMouth(ctx, S, 96, 127, 20, ms, { lw: 4.2 });
    }

    // 霜虾：长触角
    if (v === 'shrimp') {
      [-1, 1].forEach(function (sd) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = S.ink; ctx.lineWidth = 7.4;
        ctx.beginPath(); ctx.moveTo(96 + sd * 15, 48); ctx.quadraticCurveTo(96 + sd * 26, 18, 96 + sd * 46, 16); ctx.stroke();
        ctx.strokeStyle = S.secondary; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(96 + sd * 15, 48); ctx.quadraticCurveTo(96 + sd * 26, 18, 96 + sd * 46, 16); ctx.stroke();
        ctx.beginPath(); ctx.arc(96 + sd * 46, 16, 4.6, 0, TAU); ctx.fillStyle = S.accent; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 2.8; ctx.stroke();
        ctx.restore();
      });
    }

    drawBlobTop(ctx, S, ev);
    if (ev) {
      drawCrown(ctx, S, 96, 46, 48, 26, 0);
      drawGem(ctx, S, 96, 147 + yb, 9, S.accent, { lw: 3.4 });
    }
  }

  // ===========================================================================
  // 草系 plant
  // ===========================================================================
  function drawPlantMantle(ctx, S, ev) {
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 0); ctx.scale(sd, 1);
      if (ev) {
        drawLeaf(ctx, S, -28, 136, 64, 25, -1.02, S.secondary, { lw: 5.4, sideVeins: true, veinW: 2.6, tip: S.accent });
        drawLeaf(ctx, S, -30, 146, 54, 23, -1.38, mix(S.primary, S.secondary, 0.45), { lw: 5.2, sideVeins: true, veinW: 2.4 });
        drawLeaf(ctx, S, -30, 152, 44, 20, -1.68, S.secondary, { lw: 5, sideVeins: true, veinW: 2.2 });
        drawLeaf(ctx, S, -26, 124, 46, 20, -0.72, mix(S.primary, S.secondary, 0.35), { lw: 5, sideVeins: true, veinW: 2.2, tip: S.accent });
      } else {
        drawLeaf(ctx, S, -26, 134, 50, 22, -0.98, S.secondary, { lw: 5.2, sideVeins: true, veinW: 2.4 });
        drawLeaf(ctx, S, -28, 144, 42, 20, -1.38, mix(S.primary, S.secondary, 0.42), { lw: 5, sideVeins: true, veinW: 2.2 });
      }
      ctx.restore();
    });
  }

  function drawPlantFeet(ctx, S) {
    [[74, 165], [118, 165]].forEach(function (f) {
      var cx = f[0], cy = f[1];
      paint(ctx, function (c) {
        pSmooth(c, [[cx - 18, cy + 3], [cx - 17, cy - 6], [cx - 6, cy - 9], [cx + 8, cy - 8], [cx + 17, cy - 2], [cx + 16, cy + 7], [cx + 4, cy + 11], [cx - 9, cy + 10]], true, 0.9);
      }, S.secondary, S.ink, S.lw - 0.1, function (c) {
        c.beginPath(); c.ellipse(cx + 2, cy + 9, 18, 6, 0, 0, TAU); c.fillStyle = alpha(S.sShade, 0.7); c.fill();
        c.beginPath(); c.ellipse(cx - 6, cy - 4, 8, 3.4, -0.1, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fill();
      });
      ctx.save(); ctx.strokeStyle = alpha(S.ink, 0.75); ctx.lineWidth = 3; ctx.lineCap = 'round';
      [-5, 5].forEach(function (dx) {
        ctx.beginPath(); ctx.moveTo(cx + dx, cy + 3); ctx.quadraticCurveTo(cx + dx + (dx < 0 ? -1 : 1), cy + 7, cx + dx, cy + 9.5); ctx.stroke();
      });
      ctx.restore();
    });
  }

  function drawBlossom(ctx, S, cx, cy, r, col) {
    var layers = [
      { n: 5, dist: 0.62, rx: 0.56, ry: 0.38, fill: col.petalsShade, rot: 0.2, lw: 5.2 },
      { n: 5, dist: 0.44, rx: 0.50, ry: 0.34, fill: col.petals, rot: -0.22, lw: 4.8 }
    ];
    for (var li = 0; li < layers.length; li++) {
      var layer = layers[li];
      for (var i = 0; i < layer.n; i++) {
        (function (px, py, a, layer) {
          paint(ctx, function (c) { pEll(c, px, py, r * layer.rx, r * layer.ry, a + PI / 2); }, layer.fill, S.ink, layer.lw, function (c) {
            c.beginPath(); c.ellipse(px + Math.cos(a) * r * 0.14, py + Math.sin(a) * r * 0.16, r * layer.rx * 0.7, r * layer.ry * 0.7, a + PI / 2, 0, TAU);
            c.fillStyle = alpha(S.dark, 0.15); c.fill();
            c.beginPath(); c.ellipse(px - Math.cos(a) * r * 0.16, py - Math.sin(a) * r * 0.2, r * layer.rx * 0.30, r * layer.ry * 0.22, a + PI / 2, 0, TAU);
            c.fillStyle = 'rgba(255,255,255,0.65)'; c.fill();
          });
        })(cx + Math.cos(-PI / 2 + layer.rot + i * TAU / layer.n) * r * layer.dist,
           cy + Math.sin(-PI / 2 + layer.rot + i * TAU / layer.n) * r * layer.dist,
           -PI / 2 + layer.rot + i * TAU / layer.n, layer);
      }
    }
    paint(ctx, function (c) { pEll(c, cx, cy, r * 0.30, r * 0.30, 0); }, col.center, S.ink, 4.4, function (c) {
      c.beginPath(); c.ellipse(cx + r * 0.07, cy + r * 0.09, r * 0.26, r * 0.20, 0, 0, TAU); c.fillStyle = alpha(S.aShade, 0.5); c.fill();
      c.beginPath(); c.ellipse(cx - r * 0.10, cy - r * 0.10, r * 0.11, r * 0.08, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.85)'; c.fill();
    });
    [[0, 0, 2.2], [r * 0.13, r * 0.10, 1.8], [-r * 0.12, r * 0.12, 1.8]].forEach(function (d) {
      ctx.beginPath(); ctx.arc(cx + d[0], cy + d[1], d[2], 0, TAU); ctx.fillStyle = '#fff8d8'; ctx.fill();
    });
  }

  function drawPlantTop(ctx, S, ev) {
    var v = S.variant;
    var k = ev ? 1.06 : 1;
    if (v === 'flower') {
      drawLeaf(ctx, S, 88, 47, 30, 15, -0.9, S.secondary, { lw: 5, sideVeins: true, veinW: 2.2 });
      drawLeaf(ctx, S, 104, 47, 30, 15, 0.9, S.secondary, { lw: 5, sideVeins: true, veinW: 2.2 });
      drawBlossom(ctx, S, 96, ev ? 35 : 33, ev ? 20 : 17.5, {
        petals: mix(S.accent, '#fff7e2', 0.30), petalsShade: mix(S.primary, '#e98e6a', 0.22),
        center: mix(S.primary, '#ffb72e', 0.55)
      });
    } else if (v === 'fern') {
      drawLeaf(ctx, S, 96, 48, 35 * k, 15, 0, S.secondary, { lw: 5.2, sideVeins: true, veinW: 2.2, tip: S.accent });
      drawLeaf(ctx, S, 96, 50, 35 * k, 15, -0.68, mix(S.primary, S.secondary, 0.45), { lw: 5, sideVeins: true, veinW: 2.2 });
      drawLeaf(ctx, S, 96, 50, 35 * k, 15, 0.68, mix(S.primary, S.secondary, 0.45), { lw: 5, sideVeins: true, veinW: 2.2 });
      drawLeaf(ctx, S, 96, 55, 28, 12, -1.3, S.secondary, { lw: 4.8, sideVeins: true, veinW: 2 });
      drawLeaf(ctx, S, 96, 55, 28, 12, 1.3, S.secondary, { lw: 4.8, sideVeins: true, veinW: 2 });
    } else {
      ctx.save(); ctx.lineCap = 'round';
      ctx.strokeStyle = S.ink; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(96, 51); ctx.quadraticCurveTo(95, 42, 96, 34); ctx.stroke();
      ctx.strokeStyle = mix(S.secondary, S.primary, 0.35); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(96, 51); ctx.quadraticCurveTo(95, 42, 96, 34); ctx.stroke();
      ctx.restore();
      drawLeaf(ctx, S, 96, 40, 32 * k, 18, -0.66, S.secondary, { lw: 5.4, sideVeins: false, veinW: 2.4, tip: S.accent });
      drawLeaf(ctx, S, 96, 40, 32 * k, 18, 0.66, mix(S.primary, S.secondary, 0.42), { lw: 5.4, sideVeins: false, veinW: 2.4, tip: S.accent });
      drawLeaf(ctx, S, 96, 44, 24, 13, -1.25, mix(S.secondary, S.accent, 0.2), { lw: 4.8, sideVeins: false, veinW: 2 });
      drawLeaf(ctx, S, 96, 44, 24, 13, 1.25, mix(S.secondary, S.accent, 0.2), { lw: 4.8, sideVeins: false, veinW: 2 });
      if (S.element === 'grass') {
        paint(ctx, function (c) { pEll(c, 96, 23, 8.2, 8.2, 0); }, S.accent, S.ink, 4.2, function (c) {
          c.beginPath(); c.ellipse(99, 27, 6.2, 4.4, 0.3, 0, TAU); c.fillStyle = alpha(S.aShade, 0.62); c.fill();
          c.beginPath(); c.ellipse(93.2, 19.6, 3.2, 2.5, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fill();
        });
        drawLeaf(ctx, S, 96, 29, 12, 6, -1.72, S.secondary, { lw: 3.2, vein: false });
        drawLeaf(ctx, S, 96, 29, 12, 6, 1.72, S.secondary, { lw: 3.2, vein: false });
      } else {
        drawElementMark(ctx, S, 96, 25, 15, { lw: 3.6 });
      }
    }
  }

  function drawPlantArms(ctx, S) {
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = S.ink; ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(72, 134); ctx.quadraticCurveTo(64, 138, 59, 144); ctx.stroke();
    ctx.strokeStyle = S.primary; ctx.lineWidth = 13.6;
    ctx.beginPath(); ctx.moveTo(72, 134); ctx.quadraticCurveTo(64, 138, 59, 144); ctx.stroke();
    ctx.restore();
    paint(ctx, function (c) { pEll(c, 55, 147, 11.3, 12.2, 0.35); }, S.secondary, S.ink, 5.4, function (c) {
      c.beginPath(); c.ellipse(58, 153, 10, 6, 0.3, 0, TAU); c.fillStyle = alpha(S.sShade, 0.65); c.fill();
      c.beginPath(); c.ellipse(51, 142, 5, 3, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fill();
    });
    ctx.save(); ctx.strokeStyle = alpha(S.ink, 0.8); ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(52, 151); ctx.quadraticCurveTo(53, 156, 55, 158); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(60, 152); ctx.quadraticCurveTo(61, 156, 62, 157); ctx.stroke();
    ctx.restore();

    // 右臂举起，握着一片小叶子
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = S.ink; ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(120, 136); ctx.quadraticCurveTo(129, 130, 136, 122); ctx.stroke();
    ctx.strokeStyle = S.primary; ctx.lineWidth = 13.6;
    ctx.beginPath(); ctx.moveTo(120, 136); ctx.quadraticCurveTo(129, 130, 136, 122); ctx.stroke();
    ctx.restore();
    drawLeaf(ctx, S, 137, 117, 31, 15, 0.42, S.secondary, { lw: 4.8, sideVeins: true, veinW: 2.2, tip: S.accent });
    paint(ctx, function (c) { pEll(c, 140, 117, 11.6, 12.4, -0.42); }, S.secondary, S.ink, 5.4, function (c) {
      c.beginPath(); c.ellipse(144, 122, 10, 6, -0.4, 0, TAU); c.fillStyle = alpha(S.sShade, 0.6); c.fill();
      c.beginPath(); c.ellipse(135, 111, 5, 3, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.42)'; c.fill();
    });
  }

  function drawThornVines(ctx, S) {
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 0); ctx.scale(sd, 1);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      function vine(c) {
        c.moveTo(-30, 160);
        c.bezierCurveTo(-46, 154, -56, 144, -54, 130);
        c.bezierCurveTo(-52, 120, -44, 114, -40, 104);
      }
      ctx.beginPath(); vine(ctx); ctx.strokeStyle = S.ink; ctx.lineWidth = 8.6; ctx.stroke();
      ctx.beginPath(); vine(ctx); ctx.strokeStyle = S.secondary; ctx.lineWidth = 3.8; ctx.stroke();
      [[-55, 140, -1], [-49, 120, -1], [-38, 154, 1]].forEach(function (t) {
        ctx.beginPath();
        ctx.moveTo(t[0], t[1]);
        ctx.lineTo(t[0] + t[2] * 13, t[1] - 7);
        ctx.lineTo(t[0] + t[2] * 2, t[1] + 7);
        ctx.closePath();
        ctx.fillStyle = S.accent; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 3; ctx.stroke();
      });
      ctx.restore();
    });
  }

  function drawPlant(ctx, S) {
    var ev = S.evolved;
    var v = S.variant;
    if (v === 'mushroom') { drawMushroomPlant(ctx, S); return; }
    var thorn = S.petId === 'thorn';

    if (ev) drawWings(ctx, S, { y: 128, scale: 1 });
    drawPlantMantle(ctx, S, ev);
    drawPlantFeet(ctx, S);

    paint(ctx, function (c) {
      c.moveTo(96, 110);
      c.bezierCurveTo(117, 108, 130, 122, 129, 142);
      c.bezierCurveTo(128, 158, 115, 169, 96, 169);
      c.bezierCurveTo(77, 169, 64, 158, 63, 142);
      c.bezierCurveTo(62, 122, 75, 108, 96, 110);
      c.closePath();
    }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(112, 160, 34, 24, -0.12, 0, TAU); c.fillStyle = alpha(S.pShade, 0.86); c.fill();
      c.beginPath(); c.ellipse(128, 148, 14, 22, 0.12, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.34); c.fill();
      c.beginPath(); c.ellipse(76, 122, 15, 7, -0.5, 0, TAU); c.fillStyle = alpha(S.pHi, 0.8); c.fill();
    });
    paint(ctx, function (c) { pEll(c, 96, 149, 21, 19, 0); }, S.belly, null, 0, function (c) {
      c.beginPath(); c.ellipse(101, 163, 24, 14, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.5); c.fill();
      c.beginPath(); c.ellipse(86, 138, 10, 5, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.45)'; c.fill();
    });

    // 叶领 / 进化蓬松领
    var collarFill = mix(S.secondary, S.accent, 0.18);
    if (ev) {
      drawCloud(ctx, S, [[78, 123, 11], [87, 128, 12], [96, 131, 12], [105, 128, 12], [114, 123, 11]], collarFill, { lw: 5, shadeAmt: 0.22 });
      drawLeaf(ctx, S, 86, 128, 25, 12, -2.55, collarFill, { lw: 4.4, veinW: 2 });
      drawLeaf(ctx, S, 106, 128, 25, 12, -0.59, collarFill, { lw: 4.4, veinW: 2 });
    } else {
      drawCloud(ctx, S, [[84, 124, 9], [96, 128, 10], [108, 124, 9]], collarFill, { lw: 4.6, shadeAmt: 0.22 });
    }

    drawPlantArms(ctx, S);

    // 叶耳
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 0); ctx.scale(sd, 1);
      drawLeaf(ctx, S, -44, 96, ev ? 46 : 40, ev ? 23 : 20, -1.08, S.secondary, { lw: 5.6, sideVeins: true, veinW: 2.6, tip: S.accent });
      drawLeaf(ctx, S, -46, 102, ev ? 30 : 26, 15, -1.46, mix(S.primary, S.secondary, 0.4), { lw: 5, sideVeins: false, veinW: 2.2 });
      ctx.restore();
    });

    drawPlantTop(ctx, S, ev);

    // 头
    paint(ctx, function (c) { pEll(c, 96, 86, 50, 45, 0); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(118, 118, 52, 28, -0.1, 0, TAU); c.fillStyle = alpha(S.pShade, 0.86); c.fill();
      c.beginPath(); c.ellipse(138, 102, 19, 25, 0.15, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.3); c.fill();
      c.beginPath(); c.ellipse(64, 58, 27, 12, -0.62, 0, TAU); c.fillStyle = alpha(S.pHi, 0.86); c.fill();
      c.beginPath(); c.ellipse(48, 70, 4.2, 7.2, 0.15, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fill();
    });

    // 口周浅色
    paint(ctx, function (c) { pEll(c, 96, 114, 21, 14, 0); }, mix(S.belly, '#ffffff', 0.24), null, 0, function (c) {
      c.beginPath(); c.ellipse(96, 126, 22, 8, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.46); c.fill();
      c.beginPath(); c.ellipse(86, 106, 8, 3.6, -0.25, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill();
    });

    drawElementMark(ctx, S, 96, 58, ev ? 16 : 14, { lw: 3.4 });

    drawBlush(ctx, S, 57, 110, 12, 6.6, -0.12);
    drawBlush(ctx, S, 135, 110, 12, 6.6, 0.12);

    drawEye(ctx, S, 74, 91, 15.3, 18.3, -1, { glow: ev && S.element === 'dark' });
    drawEye(ctx, S, 118, 91, 15.3, 18.3, 1, { glow: ev && S.element === 'dark' });

    drawBrows(ctx, S, 62, 70, 73, 66, 85, 69, null, { lw: 4.1 });
    drawBrows(ctx, S, 130, 70, 119, 66, 107, 69, null, { lw: 4.1 });

    drawNose(ctx, S, 96, 107, 8.6, 6.4);
    var ms = S.element === 'dark' ? 'smug' : 'open';
    drawMouth(ctx, S, 96, 116, 21, ms, { lw: 4.3 });
    if (thorn) {
      ctx.save();
      ctx.beginPath(); ctx.moveTo(104.5, 120.5); ctx.lineTo(108.5, 120.5); ctx.lineTo(106.5, 126); ctx.closePath();
      ctx.fillStyle = S.white; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.restore();
      drawThornVines(ctx, S);
    }

    if (ev) {
      drawCrown(ctx, S, 96, 47, 46, 25, 0);
      drawGem(ctx, S, 96, 143, 8.6, S.accent, { lw: 3.4 });
    }
  }

  function drawMushroomCap(ctx, S, ev) {
    function capPath(c) {
      c.moveTo(32, 76);
      c.bezierCurveTo(30, 44, 56, 18, 96, 18);
      c.bezierCurveTo(136, 18, 162, 44, 160, 76);
      c.bezierCurveTo(157, 88, 148, 94, 136, 94);
      c.bezierCurveTo(124, 94, 118, 88, 108, 92);
      c.bezierCurveTo(100, 95, 92, 95, 84, 92);
      c.bezierCurveTo(74, 88, 68, 94, 56, 94);
      c.bezierCurveTo(44, 94, 35, 88, 32, 76);
      c.closePath();
    }
    paint(ctx, capPath, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(118, 88, 60, 22, 0.05, 0, TAU); c.fillStyle = alpha(S.pShade, 0.85); c.fill();
      c.beginPath(); c.ellipse(150, 62, 18, 34, 0.2, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.32); c.fill();
      c.beginPath(); c.ellipse(62, 40, 28, 12, -0.55, 0, TAU); c.fillStyle = alpha(S.pHi, 0.86); c.fill();
      c.beginPath(); c.ellipse(46, 52, 4.4, 7.4, 0.15, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.62)'; c.fill();
    });
    var spots = ev
      ? [[62, 44, 11], [136, 52, 12], [70, 72, 9], [128, 74, 8.5], [44, 68, 6], [104, 30, 7]]
      : [[64, 46, 11], [134, 56, 11], [72, 73, 8.5], [122, 76, 8]];
    spots.forEach(function (s, i) {
      paint(ctx, function (c) { pEll(c, s[0], s[1], s[2], s[2] * 0.86, 0.1 * (i - 2)); }, i % 2 ? S.accent : mix(S.accent, S.secondary, 0.4), S.ink, 3.6, function (c) {
        c.beginPath(); c.ellipse(s[0] + s[2] * 0.16, s[1] + s[2] * 0.2, s[2] * 0.74, s[2] * 0.6, 0, 0, TAU); c.fillStyle = alpha(S.dark, 0.16); c.fill();
        c.beginPath(); c.ellipse(s[0] - s[2] * 0.3, s[1] - s[2] * 0.34, s[2] * 0.28, s[2] * 0.2, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
      });
    });
    // 盖沿菌褶
    paint(ctx, function (c) {
      c.moveTo(42, 88); c.quadraticCurveTo(50, 98, 62, 98); c.quadraticCurveTo(70, 98, 76, 93);
      c.quadraticCurveTo(96, 102, 116, 93); c.quadraticCurveTo(122, 98, 130, 98); c.quadraticCurveTo(142, 98, 150, 88);
      c.quadraticCurveTo(140, 102, 128, 102); c.quadraticCurveTo(118, 102, 110, 97); c.quadraticCurveTo(96, 106, 82, 97);
      c.quadraticCurveTo(74, 102, 64, 102); c.quadraticCurveTo(52, 102, 42, 88); c.closePath();
    }, S.belly, S.ink, 3.6, null);
    drawElementMark(ctx, S, 96, ev ? 64 : 62, ev ? 20 : 17, { lw: 3.6 });
    if (ev) drawCrown(ctx, S, 96, 40, 44, 22, 0);
  }

  function drawMushroomPlant(ctx, S) {
    var ev = S.evolved;
    if (ev) drawWings(ctx, S, { y: 132, scale: 0.98 });
    [[76, 160], [116, 160]].forEach(function (f) {
      var cx = f[0], cy = f[1];
      paint(ctx, function (c) { pEll(c, cx, cy, 16, 10, 0); }, S.secondary, S.ink, S.lw - 0.2, function (c) {
        c.beginPath(); c.ellipse(cx + 2, cy + 5, 14, 6, 0, 0, TAU); c.fillStyle = alpha(S.sShade, 0.7); c.fill();
        c.beginPath(); c.ellipse(cx - 4, cy - 3, 7, 3, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fill();
      });
      ctx.save(); ctx.strokeStyle = alpha(S.ink, 0.75); ctx.lineWidth = 3; ctx.lineCap = 'round';
      [-5, 5].forEach(function (dx) { ctx.beginPath(); ctx.moveTo(cx + dx, cy + 3); ctx.lineTo(cx + dx, cy + 8); ctx.stroke(); });
      ctx.restore();
    });
    // 菌柄 / 头（合为一体）
    paint(ctx, function (c) { pEll(c, 96, 122, 44, 39, 0); }, S.secondary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(112, 152, 44, 22, -0.05, 0, TAU); c.fillStyle = alpha(S.sShade, 0.86); c.fill();
      c.beginPath(); c.ellipse(132, 128, 14, 24, 0.12, 0, TAU); c.fillStyle = alpha(S.sDeep, 0.34); c.fill();
      c.beginPath(); c.ellipse(66, 102, 22, 9, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.42)'; c.fill();
    });
    paint(ctx, function (c) { pEll(c, 96, 151, 24, 14, 0); }, alpha(S.belly, 0.78), null, 0, function (c) {
      c.beginPath(); c.ellipse(100, 161, 24, 8, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.4); c.fill();
    });
    drawBlush(ctx, S, 59, 133, 10.5, 6, -0.12);
    drawBlush(ctx, S, 133, 133, 10.5, 6, 0.12);
    drawEye(ctx, S, 76, 117, 14.5, 17.3, -1, { glow: ev });
    drawEye(ctx, S, 116, 117, 14.5, 17.3, 1, { glow: ev });
    drawBrows(ctx, S, 65, 95, 76, 91, 88, 94, null, { lw: 4 });
    drawBrows(ctx, S, 127, 95, 116, 91, 104, 94, null, { lw: 4 });
    drawNose(ctx, S, 96, 133, 8, 5.8);
    drawMouth(ctx, S, 96, 141, 19, S.element === 'dark' ? 'smug' : 'open', { lw: 4.2 });
    drawMushroomCap(ctx, S, ev);
    if (ev) drawGem(ctx, S, 96, 148, 8.4, S.accent, { lw: 3.4 });
  }

  // ===========================================================================
  // 龟 / 甲壳 shell
  // ===========================================================================
  function pShellDome(c) {
    c.moveTo(57, 118);
    c.bezierCurveTo(55, 84, 78, 62, 114, 62);
    c.bezierCurveTo(150, 62, 173, 86, 171, 118);
    c.bezierCurveTo(170, 142, 152, 160, 126, 165);
    c.bezierCurveTo(108, 168, 86, 168, 72, 161);
    c.bezierCurveTo(60, 152, 56, 136, 57, 118);
    c.closePath();
  }
  function pShellRim(c) {
    c.moveTo(58, 128);
    c.bezierCurveTo(64, 150, 88, 167, 114, 168);
    c.bezierCurveTo(140, 168, 162, 150, 171, 124);
    c.bezierCurveTo(156, 138, 136, 145, 114, 145);
    c.bezierCurveTo(90, 145, 72, 140, 58, 128);
    c.closePath();
  }

  function drawScute(ctx, S, cx, cy, r, rot, fill, opt) {
    opt = opt || {};
    paint(ctx, function (c) {
      var pts = [];
      for (var i = 0; i < 6; i++) {
        var a = (rot || 0) + i * PI / 3;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      pRoundPoly(c, pts, r * 0.32);
    }, fill, S.ink, opt.lw == null ? 4.2 : opt.lw, function (c) {
      c.beginPath(); c.ellipse(cx + r * 0.18, cy + r * 0.32, r * 0.8, r * 0.7, 0, 0, TAU); c.fillStyle = alpha(S.dark, 0.15); c.fill();
      c.beginPath(); c.ellipse(cx - r * 0.28, cy - r * 0.36, r * 0.34, r * 0.2, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.52)'; c.fill();
    });
  }

  function drawShellPattern(ctx, S) {
    var v = S.variant;
    if (v === 'crystal') {
      // 晶棱：大宝石 + 周围晶面
      drawScute(ctx, S, 132, 104, 22, 0.16, mix(S.primary, S.secondary, 0.66));
      [[102, 84, 11, 0.3], [154, 78, 11, -0.2], [158, 118, 9, 0.4], [142, 136, 10, 0.1], [102, 130, 11, -0.3]].forEach(function (p) {
        drawGem(ctx, S, p[0], p[1], p[2], mix(S.secondary, '#fffbe8', 0.45), { lw: 3.2, rot: p[3] });
      });
      drawGem(ctx, S, 132, 102, 17, mix('#fff6d0', S.accent, 0.5), { lw: 4 });
    } else if (v === 'sun') {
      // 日轮：太阳纹章
      drawScute(ctx, S, 132, 102, 22, 0.12, mix(S.primary, S.secondary, 0.62));
      for (var i = 0; i < 8; i++) {
        ctx.save(); ctx.translate(132, 102); ctx.rotate(i * TAU / 8 + 0.2);
        paint(ctx, function (c) { pSmooth(c, [[0, -13], [5.5, -22], [0, -30], [-5.5, -22]], true, 0.8); }, i % 2 ? S.accent : S.gold, S.ink, 3.2, null);
        ctx.restore();
      }
      paint(ctx, function (c) { pEll(c, 132, 102, 11.5, 11.5, 0); }, S.accent, S.ink, 4, function (c) {
        c.beginPath(); c.arc(136, 106, 9.5, 0, TAU); c.fillStyle = alpha(S.aShade, 0.55); c.fill();
        c.beginPath(); c.ellipse(128, 97, 4, 2.6, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.85)'; c.fill();
      });
      [[98, 128, 12, 0.2], [152, 78, 10.5, -0.1], [159, 130, 9.5, 0.3], [103, 86, 10, 0.1]].forEach(function (p) {
        drawScute(ctx, S, p[0], p[1], p[2], p[3], mix(S.primary, S.secondary, 0.5));
      });
    } else if (v === 'scallop') {
      // 扇贝：放射棱线 + 珍珠
      ctx.save(); ctx.strokeStyle = alpha(S.ink, 0.48); ctx.lineWidth = 3; ctx.lineCap = 'round';
      [[94, 152], [102, 160], [114, 164], [130, 164], [146, 158], [158, 146], [164, 132], [166, 114]].forEach(function (p) {
        ctx.beginPath(); ctx.moveTo(128, 102); ctx.quadraticCurveTo((128 + p[0]) / 2, (102 + p[1]) / 2 - 6, p[0], p[1]); ctx.stroke();
      });
      ctx.restore();
      drawScute(ctx, S, 128, 100, 21, 0.1, mix(S.primary, S.secondary, 0.55));
      paint(ctx, function (c) { pCir(c, 128, 100, 14.5); }, '#fffaf0', S.ink, 4.2, function (c) {
        var g = c.createRadialGradient(122, 94, 2, 128, 100, 17);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.52, alpha(S.belly, 0.92)); g.addColorStop(1, alpha(mix(S.primary, S.secondary, 0.5), 0.85));
        c.fillStyle = g; c.fill();
        c.beginPath(); c.ellipse(122, 93, 4.4, 3, -0.6, 0, TAU); c.fillStyle = '#ffffff'; c.fill();
      });
      drawScute(ctx, S, 150, 80, 11, -0.1, mix(S.primary, S.secondary, 0.5));
    } else {
      // 龟甲六边形
      [[132, 108, 20, 0.14, mix(S.primary, S.secondary, 0.68)],
       [134, 72, 11.5, 0.2, mix(S.primary, S.secondary, 0.46)],
       [158, 104, 10.5, 0.1, mix(S.primary, S.secondary, 0.46)],
       [141, 134, 11, 0.16, mix(S.primary, S.secondary, 0.5)],
       [104, 132, 11.5, 0.02, mix(S.primary, S.secondary, 0.52)],
       [102, 86, 10.5, 0.1, mix(S.primary, S.secondary, 0.44)]].forEach(function (p) {
        drawScute(ctx, S, p[0], p[1], p[2], p[3], p[4]);
      });
      drawElementMark(ctx, S, 133, 107, 21, { lw: 3.8 });
    }
  }

  function drawShellSpikes(ctx, S) {
    var gold = S.variant === 'sun';
    var crystal = S.variant === 'crystal';
    var sp = [[100, 82, 92, 50, 15], [124, 68, 125, 34, 16], [148, 76, 158, 48, 14]];
    sp.forEach(function (q, i) {
      var bx = q[0], by = q[1], tx = q[2], ty = q[3], hw = q[4];
      var fill = crystal ? mix(S.secondary, '#fffbe8', 0.5) : (gold ? mix(S.gold, S.accent, 0.3) : mix(S.secondary, S.accent, 0.35));
      paint(ctx, function (c) {
        c.moveTo(bx - hw, by);
        c.quadraticCurveTo(bx - hw * 0.5, (by + ty) * 0.5, tx, ty);
        c.quadraticCurveTo(bx + hw * 0.5, (by + ty) * 0.5, bx + hw, by);
        c.closePath();
      }, fill, S.ink, 5.4, function (c) {
        c.beginPath(); c.moveTo(bx - hw * 0.55, by); c.quadraticCurveTo(bx - hw * 0.2, (by + ty) * 0.55, tx, ty); c.lineTo(bx, by); c.closePath();
        c.fillStyle = 'rgba(255,255,255,0.5)'; c.fill();
        c.beginPath(); c.moveTo(bx + hw * 0.2, by); c.quadraticCurveTo(bx + hw * 0.6, (by + ty) * 0.6, tx, ty); c.lineTo(bx + hw, by); c.closePath();
        c.fillStyle = alpha(S.dark, 0.18); c.fill();
      });
    });
  }

  function drawShellFeet(ctx, S) {
    [[60, 166, 16, 10], [132, 168, 17, 10]].forEach(function (f) {
      var cx = f[0], cy = f[1], rx = f[2], ry = f[3];
      paint(ctx, function (c) { pEll(c, cx, cy, rx, ry, 0); }, S.secondary, S.ink, S.lw - 0.1, function (c) {
        c.beginPath(); c.ellipse(cx + 2, cy + 5, rx * 0.86, ry * 0.6, 0, 0, TAU); c.fillStyle = alpha(S.sShade, 0.68); c.fill();
        c.beginPath(); c.ellipse(cx - 4, cy - 3.4, rx * 0.46, ry * 0.32, -0.12, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.42)'; c.fill();
      });
      ctx.save(); ctx.strokeStyle = alpha(S.ink, 0.8); ctx.lineWidth = 3; ctx.lineCap = 'round';
      [-5, 4.5].forEach(function (dx) {
        ctx.beginPath(); ctx.moveTo(cx + dx, cy + 2.5); ctx.quadraticCurveTo(cx + dx + (dx < 0 ? -1 : 1.5), cy + 6, cx + dx + (dx < 0 ? 0.5 : 1), cy + 8.4); ctx.stroke();
      });
      ctx.restore();
      fillOval(ctx, cx - rx * 0.52, cy + ry * 0.42, 2.4, 2, S.accent, 0, 0.95);
      fillOval(ctx, cx + rx * 0.42, cy + ry * 0.5, 2.4, 2, S.accent, 0, 0.95);
    });
  }

  function drawShellHeadTopper(ctx, S, ev) {
    if (S.element === 'fire') {
      drawFlame(ctx, S, 76, 53, 26, ev ? 32 : 28, 4, { lw: 5.2 });
      drawFlame(ctx, S, 96, 54, 13, 16, 2, { lw: 4 });
    } else if (S.element === 'water') {
      drawDroplet(ctx, S, 76, 40, 10.5, mix(S.secondary, '#e8fbff', 0.35), { lw: 4.8 });
      drawBubble(ctx, S, 96, 42, 5, { lw: 2.6 });
    } else if (S.element === 'grass') {
      drawLeaf(ctx, S, 74, 54, 30, 15, -0.5, S.secondary, { lw: 5, sideVeins: true, veinW: 2.2, tip: S.accent });
      drawLeaf(ctx, S, 80, 54, 28, 14, 0.45, mix(S.primary, S.secondary, 0.4), { lw: 5, sideVeins: true, veinW: 2.2, tip: S.accent });
      paint(ctx, function (c) { pEll(c, 79, 28, 6.5, 6.5, 0); }, S.accent, S.ink, 3.8, null);
    } else if (S.element === 'light') {
      drawHalo(ctx, S, 72, 28, ev ? 30 : 24, ev ? 8.4 : 6.8, -0.06, { lw: 5 });
      drawStar4(ctx, S, 78, 38, 11.5, '#fff8d8', { lw: 3.4 });
    } else {
      drawFlame(ctx, S, 77, 53, 24, 28, 3, { lw: 5, colors: { outer: '#8b5be2', mid: '#c7a4ff', core: '#fff0b8' } });
      drawCrescent(ctx, S, 78, 34, 10, S.accent, { lw: 3.6, rot: -0.25 });
    }
  }

  function drawShellArms(ctx, S) {
    // 左臂（头下）
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = S.ink; ctx.lineWidth = 21;
    ctx.beginPath(); ctx.moveTo(58, 124); ctx.quadraticCurveTo(50, 128, 46, 134); ctx.stroke();
    ctx.strokeStyle = S.secondary; ctx.lineWidth = 11.4;
    ctx.beginPath(); ctx.moveTo(58, 124); ctx.quadraticCurveTo(50, 128, 46, 134); ctx.stroke();
    ctx.restore();
    paint(ctx, function (c) { pEll(c, 43, 136, 10.6, 11.6, 0.35); }, S.secondary, S.ink, 5.2, function (c) {
      c.beginPath(); c.ellipse(46, 142, 9, 5.4, 0.3, 0, TAU); c.fillStyle = alpha(S.sShade, 0.62); c.fill();
      c.beginPath(); c.ellipse(39, 131, 4.6, 2.8, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.42)'; c.fill();
    });
    ctx.save(); ctx.strokeStyle = alpha(S.ink, 0.75); ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(41, 140); ctx.quadraticCurveTo(42, 144.5, 44, 146); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(48, 141); ctx.quadraticCurveTo(49, 144.5, 50, 145.5); ctx.stroke();
    ctx.restore();

    // 右臂：搭在壳沿，举爪
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = S.ink; ctx.lineWidth = 21;
    ctx.beginPath(); ctx.moveTo(146, 158); ctx.quadraticCurveTo(154, 152, 160, 148); ctx.stroke();
    ctx.strokeStyle = S.secondary; ctx.lineWidth = 11.4;
    ctx.beginPath(); ctx.moveTo(146, 158); ctx.quadraticCurveTo(154, 152, 160, 148); ctx.stroke();
    ctx.restore();
    paint(ctx, function (c) { pEll(c, 163, 145, 10.8, 11.8, -0.35); }, S.secondary, S.ink, 5.2, function (c) {
      c.beginPath(); c.ellipse(166, 151, 9, 5.4, -0.3, 0, TAU); c.fillStyle = alpha(S.sShade, 0.62); c.fill();
      c.beginPath(); c.ellipse(159, 140, 4.6, 2.8, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.42)'; c.fill();
    });
    fillOval(ctx, 163, 145, 4.6, 3.6, mix(S.E.blush, S.belly, 0.5), -0.35, 0.9);
    [[157, 139.5, 2.2], [163, 137, 2.4], [168.6, 139.8, 2.2]].forEach(function (t) {
      fillOval(ctx, t[0], t[1], t[2], t[2] * 0.9, mix(S.E.blush, S.belly, 0.5), 0, 0.9);
    });
  }

  function drawShell(ctx, S) {
    var ev = S.evolved;
    if (ev) drawWings(ctx, S, { y: 110, scale: 0.98 });
    // 小尾巴
    paint(ctx, function (c) { pSmooth(c, [[152, 148], [164, 148], [179, 158], [164, 163], [150, 158]], true, 0.8); }, S.secondary, S.ink, 5.2, function (c) {
      c.beginPath(); c.ellipse(162, 160, 14, 8, 0, 0, TAU); c.fillStyle = alpha(S.sShade, 0.6); c.fill();
    });
    if (ev) drawShellSpikes(ctx, S);

    // 腹甲
    paint(ctx, function (c) { pEll(c, 82, 149, 43, 23, 0); }, S.belly, S.ink, 5.4, function (c) {
      c.beginPath(); c.ellipse(86, 162, 42, 14, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.7); c.fill();
      c.beginPath(); c.ellipse(62, 138, 12, 5, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill();
    });
    drawShellFeet(ctx, S);

    // 壳底
    paint(ctx, pShellDome, S.primary, null, 0, function (c) {
      c.beginPath(); c.ellipse(120, 160, 66, 36, 0, 0, TAU); c.fillStyle = alpha(S.pShade, 0.8); c.fill();
      c.beginPath(); c.ellipse(162, 112, 20, 44, 0.08, 0, TAU); c.fillStyle = alpha(S.pShade, 0.7); c.fill();
      c.beginPath(); c.ellipse(160, 92, 12, 24, 0.25, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.28); c.fill();
      c.beginPath(); c.ellipse(88, 74, 26, 12, -0.45, 0, TAU); c.fillStyle = alpha(S.pHi, 0.86); c.fill();
      c.beginPath(); c.ellipse(72, 88, 4.4, 7.4, -0.15, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fill();
    });
    ctx.save();
    ctx.beginPath(); pShellDome(ctx); ctx.clip();
    drawShellPattern(ctx, S);
    ctx.restore();
    // 壳沿
    paint(ctx, pShellRim, S.secondary, S.ink, 5.2, function (c) {
      c.beginPath(); c.ellipse(116, 162, 52, 16, 0, 0, TAU); c.fillStyle = alpha(S.sShade, 0.62); c.fill();
      c.beginPath(); c.ellipse(92, 144, 24, 5, -0.15, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill();
      c.strokeStyle = alpha(S.ink, 0.5); c.lineWidth = 3; c.lineCap = 'round';
      [[84, 144, 86, 162], [112, 148, 112, 167], [140, 146, 138, 162]].forEach(function (p) {
        c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.stroke();
      });
    });
    // 壳整圈描边（压住花纹边缘）
    ctx.save(); ctx.beginPath(); pShellDome(ctx); ctx.strokeStyle = S.ink; ctx.lineWidth = S.lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();

    // 头部小饰（在头后）
    drawShellHeadTopper(ctx, S, ev);

    // 头
    paint(ctx, function (c) { pEll(c, 72, 84, 42, 37, 0); }, S.secondary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(94, 114, 42, 24, -0.08, 0, TAU); c.fillStyle = alpha(S.sShade, 0.84); c.fill();
      c.beginPath(); c.ellipse(106, 100, 14, 22, 0.15, 0, TAU); c.fillStyle = alpha(S.sDeep, 0.3); c.fill();
      c.beginPath(); c.ellipse(52, 60, 22, 10, -0.55, 0, TAU); c.fillStyle = alpha(S.sHi, 0.84); c.fill();
      c.beginPath(); c.ellipse(38, 72, 4, 6.6, 0.15, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.62)'; c.fill();
    });
    // 口鼻浅色
    paint(ctx, function (c) { pEll(c, 72, 106, 19, 12.5, 0); }, mix(S.belly, '#ffffff', 0.24), null, 0, function (c) {
      c.beginPath(); c.ellipse(72, 117, 20, 7, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.45); c.fill();
      c.beginPath(); c.ellipse(64, 99, 7, 3, -0.25, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill();
    });
    drawBlush(ctx, S, 44, 104, 8.8, 5.2, -0.14);
    drawBlush(ctx, S, 100, 104, 8.8, 5.2, 0.14);
    drawEye(ctx, S, 56, 88, 13.4, 16.2, -1, { glow: false });
    drawEye(ctx, S, 88, 88, 13.4, 16.2, 1, { glow: false });
    drawBrows(ctx, S, 46, 68, 55, 64, 66, 67, null, { lw: 3.8 });
    drawBrows(ctx, S, 98, 68, 89, 64, 78, 67, null, { lw: 3.8 });
    drawNose(ctx, S, 72, 102, 7.6, 5.8);
    var ms = S.element === 'fire' ? 'fang' : S.element === 'dark' ? 'smug' : 'open';
    drawMouth(ctx, S, 72, 111, 18, ms, { lw: 4 });

    drawShellArms(ctx, S);

    if (ev) drawCrown(ctx, S, 72, 52, 42, 24, 0);
  }

  // ===========================================================================
  // 鸟 / 翼 bird（含 蝠 / 蛾 / 鳐 变体）
  // ===========================================================================
  function drawBirdFeet(ctx, S) {
    [[84, 160], [110, 160]].forEach(function (f) {
      var cx = f[0], by = f[1];
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      function leg(c) {
        c.moveTo(cx, by - 3); c.lineTo(cx, by + 7);
        c.moveTo(cx, by + 7); c.lineTo(cx - 8.5, by + 11.5);
        c.moveTo(cx, by + 7); c.lineTo(cx, by + 13.6);
        c.moveTo(cx, by + 7); c.lineTo(cx + 8.5, by + 11.5);
      }
      ctx.beginPath(); leg(ctx); ctx.strokeStyle = S.ink; ctx.lineWidth = 8.6; ctx.stroke();
      ctx.beginPath(); leg(ctx); ctx.strokeStyle = S.E.foot; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.restore();
      fillOval(ctx, cx - 9.6, by + 12.8, 2.5, 2.1, S.accent, 0, 0.95);
      fillOval(ctx, cx, by + 15, 2.6, 2.3, S.accent, 0, 0.95);
      fillOval(ctx, cx + 9.6, by + 12.8, 2.5, 2.1, S.accent, 0, 0.95);
    });
  }

  function drawBirdCrest(ctx, S, ev) {
    if (S.element === 'light') {
      drawHalo(ctx, S, 96, ev ? 27 : 28, ev ? 32 : 27, ev ? 8.8 : 7.2, -0.05, { lw: 5 });
      var tips = ev ? [[82, 20], [96, 11], [111, 20], [76, 27], [116, 28]] : [[86, 17], [99, 12], [112, 18]];
      for (var i = 0; i < tips.length; i++) {
        drawFeather(ctx, S, 96, 47, tips[i][0], tips[i][1], 8.6, '#fffdf2', { tip: S.gold, lw: 4.8 });
      }
    } else if (S.element === 'fire') {
      drawFlame(ctx, S, 96, 52, 30, ev ? 38 : 33, 4, { lw: 5.2 });
      drawFlame(ctx, S, 115, 51, 16, 22, 2, { lw: 4.4 });
      fillOval(ctx, 80, 22, 2.8, 2.8, S.E.flameCore, 0, 0.92);
    } else if (S.element === 'water') {
      drawLeaf(ctx, S, 88, 48, 28, 12, -0.52, S.secondary, { lw: 5, vein: false });
      drawLeaf(ctx, S, 104, 48, 28, 12, 0.52, mix(S.secondary, S.primary, 0.3), { lw: 5, vein: false });
      drawDroplet(ctx, S, 96, 35, 11.5, mix(S.secondary, '#e8fbff', 0.4), { lw: 4.8 });
      drawBubble(ctx, S, 119, 32, 5, { lw: 2.6 });
    } else if (S.element === 'grass') {
      drawLeaf(ctx, S, 96, 46, 33, 16, -0.6, S.secondary, { lw: 5.2, sideVeins: false, veinW: 2.2, tip: S.accent });
      drawLeaf(ctx, S, 96, 46, 33, 16, 0.6, mix(S.primary, S.secondary, 0.4), { lw: 5.2, sideVeins: false, veinW: 2.2, tip: S.accent });
      paint(ctx, function (c) { pEll(c, 96, 24, 7, 7, 0); }, S.accent, S.ink, 4, null);
    } else {
      drawFlame(ctx, S, 96, 52, 28, 32, 3, { lw: 5, colors: { outer: '#8b5be2', mid: '#c7a4ff', core: '#fff0b8' } });
      drawCrescent(ctx, S, 96, 25, 11.5, S.accent, { lw: 3.6, rot: -0.28 });
    }
  }

  function drawBirdWings(ctx, S, ev) {
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 124); ctx.scale(sd, 1);
      if (ev) {
        drawFeather(ctx, S, 14, -2, 62, -46, 11, S.secondary, { tip: S.gold, lw: 5 });
        drawFeather(ctx, S, 14, 19, 50, 40, 11, mix(S.secondary, S.primary, 0.4), { tip: S.accent, lw: 5 });
      }
      drawFeather(ctx, S, 16, 0, 72, -36, 11.5, S.secondary, { tip: S.accent, lw: 5.2 });
      drawFeather(ctx, S, 17, 6, 76, -10, 13, mix(S.secondary, S.primary, 0.3), { tip: S.accent, lw: 5.2 });
      drawFeather(ctx, S, 17, 11, 70, 14, 12.5, S.secondary, { tip: S.accent, lw: 5.2 });
      drawFeather(ctx, S, 15, 16, 56, 30, 11, mix(S.secondary, S.primary, 0.45), { tip: S.accent, lw: 5 });
      drawFeather(ctx, S, 14, 8, 42, -18, 9, S.primary, { tip: S.secondary, lw: 4.4 });
      drawFeather(ctx, S, 15, 14, 40, 8, 9, mix(S.primary, S.secondary, 0.4), { tip: S.secondary, lw: 4.4 });
      ctx.restore();
    });
  }

  function drawBirdTail(ctx, S, ev) {
    var tails = ev
      ? [[118, 150, 168, 126, 11.5, S.secondary], [118, 152, 172, 146, 12, mix(S.secondary, S.primary, 0.25)], [118, 154, 162, 166, 12, S.secondary], [116, 156, 146, 176, 11, S.primary]]
      : [[120, 150, 168, 136, 11, S.secondary], [120, 152, 168, 154, 12, mix(S.secondary, S.primary, 0.3)], [118, 154, 154, 172, 11.5, S.secondary]];
    for (var i = 0; i < tails.length; i++) {
      var t = tails[i];
      drawFeather(ctx, S, t[0], t[1], t[2], t[3], t[4], t[5], { tip: S.accent, lw: 5 });
    }
  }

  function drawBird(ctx, S) {
    var ev = S.evolved;
    if (S.variant === 'bat') { drawBat(ctx, S); return; }
    if (S.variant === 'moth') { drawMoth(ctx, S); return; }
    if (S.variant === 'ray') { drawRay(ctx, S); return; }

    drawBirdCrest(ctx, S, ev);
    if (ev) drawWings(ctx, S, { y: 128, scale: 0.98 });
    drawBirdTail(ctx, S, ev);
    drawBirdWings(ctx, S, ev);
    drawBirdFeet(ctx, S);

    // 身体
    paint(ctx, function (c) { pEll(c, 96, 130, 35, 34, 0); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(108, 156, 34, 20, -0.1, 0, TAU); c.fillStyle = alpha(S.pShade, 0.85); c.fill();
      c.beginPath(); c.ellipse(126, 138, 10, 22, 0.1, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.32); c.fill();
      c.beginPath(); c.ellipse(76, 108, 14, 7, -0.5, 0, TAU); c.fillStyle = alpha(S.pHi, 0.8); c.fill();
    });
    paint(ctx, function (c) { pEll(c, 96, 138, 23, 24, 0); }, S.belly, null, 0, function (c) {
      c.beginPath(); c.ellipse(102, 158, 26, 12, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.5); c.fill();
      c.beginPath(); c.ellipse(84, 122, 10, 6, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.5)'; c.fill();
    });
    // 围脖
    if (ev) {
      drawCloud(ctx, S, [[76, 116, 10], [86, 120, 11], [96, 123, 12], [106, 120, 11], [116, 116, 10]], mix(S.belly, '#ffffff', 0.3), { lw: 5, shadeAmt: 0.2 });
    } else {
      drawCloud(ctx, S, [[84, 120, 8.5], [96, 124, 9.5], [108, 120, 8.5]], mix(S.belly, '#ffffff', 0.25), { lw: 4.6, shadeAmt: 0.2 });
    }

    // 头
    paint(ctx, function (c) { pEll(c, 96, 80, 47, 41, 0); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(118, 112, 48, 26, -0.1, 0, TAU); c.fillStyle = alpha(S.pShade, 0.84); c.fill();
      c.beginPath(); c.ellipse(136, 96, 16, 24, 0.15, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.3); c.fill();
      c.beginPath(); c.ellipse(66, 56, 25, 11, -0.6, 0, TAU); c.fillStyle = alpha(S.pHi, 0.86); c.fill();
      c.beginPath(); c.ellipse(52, 68, 4, 6.8, 0.15, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fill();
    });
    drawElementMark(ctx, S, 96, 53, ev ? 15 : 13, { lw: 3.2 });
    drawBlush(ctx, S, 58, 103, 10.5, 6, -0.12);
    drawBlush(ctx, S, 134, 103, 10.5, 6, 0.12);
    drawEye(ctx, S, 74, 83, 14.4, 17.2, -1, { glow: ev && S.element === 'dark' });
    drawEye(ctx, S, 118, 83, 14.4, 17.2, 1, { glow: ev && S.element === 'dark' });

    // 喙
    paint(ctx, function (c) { pEll(c, 96, 113, 7.6, 5.6, 0); }, S.E.beakShade, S.ink, 4.2, null);
    paint(ctx, function (c) { pSmooth(c, [[96, 96], [107, 99], [107, 103], [96, 112], [85, 103], [85, 99]], true, 0.86); }, S.E.beak, S.ink, 4.6, function (c) {
      c.beginPath(); c.ellipse(99, 106, 7, 5, 0.2, 0, TAU); c.fillStyle = alpha(S.E.beakShade, 0.72); c.fill();
      c.beginPath(); c.ellipse(91, 99.5, 4.4, 2.2, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.74)'; c.fill();
    });
    fillOval(ctx, 93.5, 101, 1.7, 1.2, alpha(S.ink, 0.8), 0.2);

    if (ev) {
      drawCrown(ctx, S, 96, 44, 46, 25, 0);
      drawGem(ctx, S, 96, 141, 8.8, S.accent, { lw: 3.4 });
    }
  }

  // ---------- 蝠：夜蝠 / 电尾蝠 ----------
  function drawBatWings(ctx, S, ev) {
    var fill = mix(S.element === 'dark' ? '#4a2b92' : S.primary, S.secondary, 0.34);
    var fillD = mix(fill, S.dark, 0.36);
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 112); ctx.scale(sd, 1);
      var pts = ev
        ? [[6, 4], [18, -20], [38, -46], [62, -62], [78, -44], [70, -28], [82, -12], [76, 4], [80, 20], [64, 16], [58, 34], [44, 24], [34, 42], [22, 28], [12, 32]]
        : [[8, 4], [20, -16], [40, -38], [62, -52], [74, -36], [66, -22], [76, -8], [70, 6], [74, 18], [60, 14], [54, 30], [42, 22], [34, 36], [22, 24], [12, 28]];
      paint(ctx, function (c) { pSmooth(c, pts, true, 0.62); }, fill, S.ink, 5.4, function (c) {
        c.beginPath(); c.moveTo(4, 14); c.quadraticCurveTo(36, 8, 88, 6); c.lineTo(88, 48); c.lineTo(4, 48); c.closePath(); c.fillStyle = alpha(fillD, 0.62); c.fill();
        c.strokeStyle = alpha(S.ink, 0.55); c.lineWidth = 2.8; c.lineCap = 'round';
        c.beginPath(); c.moveTo(18, -4); c.quadraticCurveTo(38, -26, 60, -50); c.stroke();
        c.beginPath(); c.moveTo(20, 4); c.quadraticCurveTo(42, -2, 73, -18); c.stroke();
        c.beginPath(); c.moveTo(24, 12); c.quadraticCurveTo(40, 12, 58, 22); c.stroke();
        c.beginPath(); c.moveTo(24, -22); c.quadraticCurveTo(40, -40, 60, -52); c.strokeStyle = alpha(S.E.glow, 0.6); c.lineWidth = 4; c.stroke();
      });
      drawStar4(ctx, S, 52, -26, 6.2, S.accent, { ink: false, lw: 0, hi: false, rot: 0.2 });
      drawStar4(ctx, S, 66, 0, 4.2, S.accent, { ink: false, lw: 0, hi: false });
      if (ev) drawStar4(ctx, S, 40, 22, 4.6, S.accent, { ink: false, lw: 0, hi: false });
      ctx.restore();
    });
  }

  function drawBatTail(ctx, S, ev) {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = S.ink; ctx.lineWidth = 8.4;
    ctx.beginPath(); ctx.moveTo(116, 156); ctx.quadraticCurveTo(136, 170, 152, 156); ctx.quadraticCurveTo(160, 148, 166, 136); ctx.stroke();
    ctx.strokeStyle = S.secondary; ctx.lineWidth = 3.8;
    ctx.beginPath(); ctx.moveTo(116, 156); ctx.quadraticCurveTo(136, 170, 152, 156); ctx.quadraticCurveTo(160, 148, 166, 136); ctx.stroke();
    ctx.restore();
    drawStar4(ctx, S, 166, 132, ev ? 9 : 7.4, S.accent, { lw: 3.2, rot: 0.2 });
  }

  function drawBatEars(ctx, S) {
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 84); ctx.scale(sd, 1);
      paint(ctx, function (c) {
        c.moveTo(-20, -22);
        c.bezierCurveTo(-26, -44, -38, -60, -50, -68);
        c.bezierCurveTo(-60, -50, -62, -28, -56, -6);
        c.bezierCurveTo(-46, 4, -32, -2, -20, -22);
        c.closePath();
      }, S.primary, S.ink, S.lw, function (c) {
        c.beginPath(); c.ellipse(-34, -44, 12, 20, 0.5, 0, TAU); c.fillStyle = alpha(S.pHi, 0.55); c.fill();
        c.beginPath(); c.ellipse(-58, -14, 8, 16, 0.2, 0, TAU); c.fillStyle = alpha(S.pShade, 0.8); c.fill();
      });
      paint(ctx, function (c) {
        c.moveTo(-29, -22);
        c.bezierCurveTo(-33, -40, -41, -52, -48, -58);
        c.bezierCurveTo(-53, -44, -53, -28, -49, -12);
        c.bezierCurveTo(-43, -8, -35, -12, -29, -22);
        c.closePath();
      }, S.innerEar, S.ink, 3.4, null);
      ctx.restore();
    });
  }

  function drawBat(ctx, S) {
    var ev = S.evolved;
    if (ev) drawWings(ctx, S, { y: 120, scale: 0.94 });
    drawBatWings(ctx, S, ev);
    drawBatTail(ctx, S, ev);
    drawBatEars(ctx, S);

    // 小脚
    [[80, 164, 9, 6.5], [112, 164, 9, 6.5]].forEach(function (f) {
      paint(ctx, function (c) { pEll(c, f[0], f[1], f[2], f[3], 0); }, S.secondary, S.ink, 5, null);
      ctx.save(); ctx.strokeStyle = alpha(S.ink, 0.8); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      [-3.4, 0.6, 3.6].forEach(function (dx) { ctx.beginPath(); ctx.moveTo(f[0] + dx, f[1] + 2.4); ctx.lineTo(f[0] + dx, f[1] + 6); ctx.stroke(); });
      ctx.restore();
    });

    // 身体
    paint(ctx, function (c) { pEll(c, 96, 137, 28, 27, 0); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(103, 156, 27, 16, 0, 0, TAU); c.fillStyle = alpha(S.pShade, 0.85); c.fill();
      c.beginPath(); c.ellipse(70, 122, 12, 6, -0.5, 0, TAU); c.fillStyle = alpha(S.pHi, 0.75); c.fill();
    });
    paint(ctx, function (c) { pEll(c, 96, 140, 17.5, 19, 0); }, S.belly, null, 0, function (c) {
      c.beginPath(); c.ellipse(100, 155, 19, 10, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.5); c.fill();
      c.beginPath(); c.ellipse(85, 127, 7, 4, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.45)'; c.fill();
    });
    // 小爪手
    [[64, 139, 9, 10, 0.35], [128, 139, 9, 10, -0.35]].forEach(function (p) {
      paint(ctx, function (c) { pEll(c, p[0], p[1], p[2], p[3], p[4]); }, S.secondary, S.ink, 5, function (c) {
        c.beginPath(); c.ellipse(p[0] + (p[4] > 0 ? 2 : -2), p[1] + 5, 7, 4, p[4], 0, TAU); c.fillStyle = alpha(S.sShade, 0.6); c.fill();
      });
    });
    // 围脖
    if (ev) {
      drawCloud(ctx, S, [[78, 116, 9], [87, 120, 10], [96, 124, 11], [105, 120, 10], [114, 116, 9]], mix(S.belly, '#ffffff', 0.28), { lw: 4.8, shadeAmt: 0.2 });
    } else {
      drawCloud(ctx, S, [[85, 120, 8], [96, 124, 9], [107, 120, 8]], mix(S.belly, '#ffffff', 0.24), { lw: 4.4, shadeAmt: 0.2 });
    }

    // 头
    paint(ctx, function (c) { pEll(c, 96, 84, 45, 40, 0); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(117, 114, 46, 26, -0.1, 0, TAU); c.fillStyle = alpha(S.pShade, 0.84); c.fill();
      c.beginPath(); c.ellipse(134, 100, 15, 22, 0.15, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.3); c.fill();
      c.beginPath(); c.ellipse(66, 60, 24, 11, -0.6, 0, TAU); c.fillStyle = alpha(S.pHi, 0.86); c.fill();
      c.beginPath(); c.ellipse(52, 72, 4, 6.6, 0.15, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fill();
    });
    drawElementMark(ctx, S, 96, 57, ev ? 15 : 13, { lw: 3.2 });
    drawBlush(ctx, S, 58, 105, 10.5, 6, -0.12);
    drawBlush(ctx, S, 134, 105, 10.5, 6, 0.12);
    drawEye(ctx, S, 75, 87, 14.4, 17.2, -1, { glow: ev && S.element === 'dark' });
    drawEye(ctx, S, 117, 87, 14.4, 17.2, 1, { glow: ev && S.element === 'dark' });
    drawBrows(ctx, S, 63, 66, 74, 62, 86, 65.5, null, { lw: 4.2 });
    drawBrows(ctx, S, 129, 66, 118, 62, 106, 65.5, null, { lw: 4.2 });
    drawNose(ctx, S, 96, 103, 7, 5.2);
    drawMouth(ctx, S, 96, 111, 19, 'fang', { lw: 4.2, twoFangs: true });

    if (ev) {
      drawCrown(ctx, S, 96, 48, 44, 24, 0);
      drawGem(ctx, S, 96, 141, 8.6, S.accent, { lw: 3.4 });
    }
  }

  // ---------- 蛾：焰蛾 / 星蛾 / 花蝴蝶 ----------
  function drawMothWingSide(ctx, S, ev) {
    // 下翅
    paint(ctx, function (c) {
      pSmooth(c, [[2, 8], [24, 14], [48, 30], [48, 52], [30, 62], [10, 50], [-6, 30]], true, 0.9);
    }, mix(S.primary, S.secondary, 0.35), S.ink, 5.2, function (c) {
      c.beginPath(); c.ellipse(28, 50, 26, 16, 0.2, 0, TAU); c.fillStyle = alpha(S.pShade, 0.7); c.fill();
      c.beginPath(); c.ellipse(22, 26, 12, 8, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill();
      c.beginPath(); c.arc(30, 42, 6.5, 0, TAU); c.fillStyle = alpha(S.accent, 0.9); c.fill();
      c.strokeStyle = alpha(S.ink, 0.7); c.lineWidth = 2.6; c.stroke();
      c.beginPath(); c.arc(30, 42, 2.4, 0, TAU); c.fillStyle = S.goldHi; c.fill();
    });
    // 上翅
    paint(ctx, function (c) {
      pSmooth(c, [[-8, -2], [8, -34], [34, -52], [60, -56], [74, -44], [74, -26], [62, -8], [40, 8], [10, 14]], true, 0.9);
    }, S.primary, S.ink, 5.4, function (c) {
      c.beginPath(); c.ellipse(50, -22, 36, 30, 0.2, 0, TAU); c.fillStyle = alpha(S.secondary, 0.85); c.fill();
      c.beginPath(); c.ellipse(42, -48, 28, 12, -0.2, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill();
      c.beginPath(); c.ellipse(20, 8, 26, 12, 0.2, 0, TAU); c.fillStyle = alpha(S.pShade, 0.5); c.fill();
      // 大眼斑
      c.beginPath(); c.arc(48, -26, 13.5, 0, TAU); c.fillStyle = S.accent; c.fill(); c.strokeStyle = S.ink; c.lineWidth = 3.6; c.stroke();
      c.beginPath(); c.arc(48, -26, 8.6, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.92); c.fill();
      c.beginPath(); c.arc(48, -26, 4.6, 0, TAU); c.fillStyle = S.goldHi; c.fill();
      c.beginPath(); c.arc(43.5, -30.5, 2.4, 0, TAU); c.fillStyle = '#ffffff'; c.fill();
      c.fillStyle = alpha(S.accent, 0.92);
      [[22, -36, 4], [34, -10, 3.4], [62, -44, 3], [66, -15, 2.8]].forEach(function (d) { c.beginPath(); c.arc(d[0], d[1], d[2], 0, TAU); c.fill(); });
      c.strokeStyle = alpha(S.ink, 0.4); c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(4, 6); c.quadraticCurveTo(26, -12, 42, -44); c.stroke();
      c.beginPath(); c.moveTo(10, 8); c.quadraticCurveTo(44, 0, 70, -34); c.stroke();
    });
    if (ev) {
      // 进化：翅缘金色纹 + 星点
      ctx.save();
      ctx.strokeStyle = alpha(S.gold, 0.9); ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(16, -34); ctx.quadraticCurveTo(36, -56, 62, -52); ctx.stroke();
      ctx.restore();
      drawStar4(ctx, S, 58, -40, 5.6, '#fffbe4', { ink: false, lw: 0, hi: false, rot: 0.2 });
      drawStar4(ctx, S, 14, -18, 4.4, '#fffbe4', { ink: false, lw: 0, hi: false });
    }
  }

  function drawMothAntennae(ctx, S, ev) {
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.lineCap = 'round';
      function stem(c) {
        c.moveTo(96 + sd * 8, 52);
        c.bezierCurveTo(96 + sd * 13, 40, 96 + sd * 20, 28, 96 + sd * 31, 22);
      }
      ctx.beginPath(); stem(ctx); ctx.strokeStyle = S.ink; ctx.lineWidth = 7.4; ctx.stroke();
      ctx.beginPath(); stem(ctx); ctx.strokeStyle = S.secondary; ctx.lineWidth = 3.4; ctx.stroke();
      // 绒羽小齿
      var barbs = [[12, 40, 5], [17, 32, 5.4], [23, 26, 5]];
      for (var i = 0; i < barbs.length; i++) {
        var bx = 96 + sd * barbs[i][0], by = barbs[i][1];
        fillOval(ctx, bx + sd * 3.4, by - 3, barbs[i][2], 2.4, sd > 0 ? S.accent : S.accent, 0.6, 0.95);
        fillOval(ctx, bx - sd * 3.4, by - 1, barbs[i][2], 2.4, S.accent, -0.6, 0.95);
      }
      // 顶端小球
      ctx.beginPath(); ctx.arc(96 + sd * 32, 21, 5.2, 0, TAU); ctx.fillStyle = S.accent; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.arc(96 + sd * 30.4, 19.4, 1.7, 0, TAU); ctx.fillStyle = '#fffbe8'; ctx.fill();
      ctx.restore();
    });
  }

  function drawMoth(ctx, S) {
    var ev = S.evolved;
    if (ev) drawWings(ctx, S, { y: 122, scale: 0.94 });
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 112); ctx.scale(sd, 1);
      drawMothWingSide(ctx, S, ev);
      ctx.restore();
    });
    drawMothAntennae(ctx, S, ev);

    // 小脚
    [[87, 166, 7.6, 5.6], [105, 166, 7.6, 5.6]].forEach(function (f) {
      paint(ctx, function (c) { pEll(c, f[0], f[1], f[2], f[3], 0); }, S.secondary, S.ink, 4.6, null);
    });
    // 身体（绒绒的蛾身）
    paint(ctx, function (c) { pEll(c, 96, 139, 23, 29, 0); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(104, 162, 22, 14, 0, 0, TAU); c.fillStyle = alpha(S.pShade, 0.84); c.fill();
      c.beginPath(); c.ellipse(80, 120, 10, 6, -0.5, 0, TAU); c.fillStyle = alpha(S.pHi, 0.8); c.fill();
      c.fillStyle = alpha(S.belly, 0.86);
      for (var i = 0; i < 4; i++) { c.beginPath(); c.ellipse(96, 126 + i * 11, 21 - i * 1.2, 4.4, 0, 0, TAU); c.fill(); }
      c.fillStyle = alpha(S.pShade, 0.42);
      for (var j = 0; j < 4; j++) { c.beginPath(); c.ellipse(96, 130 + j * 11, 21 - j * 1.2, 2.2, 0, Math.PI * 1.05, Math.PI * 1.95); c.fill(); }
    });

    // 头
    paint(ctx, function (c) { pEll(c, 96, 84, 44, 39, 0); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(117, 112, 44, 24, -0.1, 0, TAU); c.fillStyle = alpha(S.pShade, 0.84); c.fill();
      c.beginPath(); c.ellipse(134, 100, 14, 21, 0.15, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.3); c.fill();
      c.beginPath(); c.ellipse(66, 60, 24, 11, -0.6, 0, TAU); c.fillStyle = alpha(S.pHi, 0.86); c.fill();
      c.beginPath(); c.ellipse(52, 72, 4, 6.6, 0.15, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fill();
    });
    // 绒领
    drawCloud(ctx, S, [[80, 114, 9], [88, 118, 10], [96, 121, 10.5], [104, 118, 10], [112, 114, 9]], mix(S.belly, S.secondary, 0.35), { lw: 4.6, shadeAmt: 0.2 });
    drawElementMark(ctx, S, 96, 58, ev ? 14 : 12.5, { lw: 3.2 });
    drawBlush(ctx, S, 59, 105, 10, 5.8, -0.12);
    drawBlush(ctx, S, 133, 105, 10, 5.8, 0.12);
    drawEye(ctx, S, 76, 87, 14, 17, -1, { glow: ev && S.element === 'dark' });
    drawEye(ctx, S, 116, 87, 14, 17, 1, { glow: ev && S.element === 'dark' });
    drawNose(ctx, S, 96, 104, 6.6, 4.8);
    drawMouth(ctx, S, 96, 112, 18, S.element === 'dark' ? 'smug' : 'open', { lw: 4.1 });

    if (ev) {
      drawCrown(ctx, S, 96, 46, 42, 23, 0);
      drawGem(ctx, S, 96, 136, 8.4, S.accent, { lw: 3.4 });
    }
  }

  // ---------- 鳐：潮鳐 / 渊鳐 ----------
  function drawRay(ctx, S) {
    var ev = S.evolved;
    // 尾巴
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = S.ink; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(96, 148); ctx.quadraticCurveTo(104, 166, 130, 171); ctx.quadraticCurveTo(146, 173, 154, 164); ctx.stroke();
    ctx.strokeStyle = S.secondary; ctx.lineWidth = 4.2; ctx.stroke();
    ctx.restore();
    drawDroplet(ctx, S, 158, 160, 6.2, mix(S.secondary, '#e6fbff', 0.4), { lw: 4 });
    if (ev) drawWings(ctx, S, { y: 118, scale: 0.92 });

    // 头鳍
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 0); ctx.scale(sd, 1);
      drawLeaf(ctx, S, -32, 88, ev ? 32 : 28, ev ? 15 : 13, -0.72, S.secondary, { lw: 5, vein: false, tip: S.accent });
      ctx.restore();
    });
    // 大翼
    [-1, 1].forEach(function (sd) {
      ctx.save(); ctx.translate(96, 118); ctx.scale(sd, 1);
      paint(ctx, function (c) {
        pSmooth(c, [[2, -8], [24, -30], [52, -46], [76, -46], [82, -28], [72, -4], [54, 16], [32, 30], [10, 34], [0, 22]], true, 0.92);
      }, S.primary, S.ink, S.lw, function (c) {
        c.beginPath(); c.ellipse(40, 36, 52, 20, -0.15, 0, TAU); c.fillStyle = alpha(S.pShade, 0.78); c.fill();
        c.beginPath(); c.ellipse(74, 8, 16, 32, 0.2, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.3); c.fill();
        c.beginPath(); c.ellipse(26, -34, 28, 10, -0.5, 0, TAU); c.fillStyle = alpha(S.pHi, 0.82); c.fill();
        c.beginPath(); c.ellipse(22, 4, 22, 15, 0.3, 0, TAU); c.fillStyle = alpha(S.secondary, 0.75); c.fill();
        c.beginPath(); c.ellipse(58, -22, 16, 8, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.42)'; c.fill();
        c.fillStyle = alpha(S.accent, 0.88);
        [[40, -22, 3.4], [58, -8, 3.8], [48, 10, 3.2], [66, -32, 2.6], [28, 22, 2.6]].forEach(function (d) { c.beginPath(); c.arc(d[0], d[1], d[2], 0, TAU); c.fill(); });
        c.strokeStyle = alpha(S.ink, 0.42); c.lineWidth = 2.8; c.lineCap = 'round';
        c.beginPath(); c.moveTo(6, 2); c.quadraticCurveTo(34, -10, 70, -40); c.stroke();
        c.beginPath(); c.moveTo(8, 10); c.quadraticCurveTo(38, 8, 74, -12); c.stroke();
        c.beginPath(); c.moveTo(10, 18); c.quadraticCurveTo(32, 22, 56, 12); c.stroke();
      });
      ctx.restore();
    });
    // 身体
    paint(ctx, function (c) { pEll(c, 96, 117, 39, 36, 0); }, S.primary, S.ink, S.lw, function (c) {
      c.beginPath(); c.ellipse(104, 144, 38, 18, 0, 0, TAU); c.fillStyle = alpha(S.pShade, 0.75); c.fill();
      c.beginPath(); c.ellipse(72, 88, 20, 9, -0.55, 0, TAU); c.fillStyle = alpha(S.pHi, 0.86); c.fill();
    });
    paint(ctx, function (c) { pEll(c, 96, 132, 23, 20, 0); }, S.belly, null, 0, function (c) {
      c.beginPath(); c.ellipse(100, 148, 25, 10, 0, 0, TAU); c.fillStyle = alpha(S.bShade, 0.46); c.fill();
      c.beginPath(); c.ellipse(86, 122, 10, 5, -0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.5)'; c.fill();
    });
    drawBlush(ctx, S, 61, 120, 10, 5.8, -0.14);
    drawBlush(ctx, S, 131, 120, 10, 5.8, 0.14);
    drawEye(ctx, S, 78, 102, 13.8, 16.6, -1);
    drawEye(ctx, S, 114, 102, 13.8, 16.6, 1);
    drawBrows(ctx, S, 67, 82, 77, 78, 89, 81, null, { lw: 3.8 });
    drawBrows(ctx, S, 125, 82, 115, 78, 103, 81, null, { lw: 3.8 });
    drawElementMark(ctx, S, 96, 72, ev ? 14 : 12.5, { lw: 3.2 });
    fillOval(ctx, 92.4, 122, 1.8, 1.3, alpha(S.ink, 0.7), 0.2);
    fillOval(ctx, 99.6, 122, 1.8, 1.3, alpha(S.ink, 0.7), -0.2);
    drawMouth(ctx, S, 96, 128, 17, S.element === 'dark' ? 'smug' : 'open', { lw: 4 });

    if (ev) {
      drawCrown(ctx, S, 96, 62, 44, 24, 0);
      drawGem(ctx, S, 96, 138, 8.6, S.accent, { lw: 3.4 });
    }
  }

  // ===========================================================================
  // 幽灵 / 灵体 wisp
  // ===========================================================================
  function wispPts(ev) {
    return [
      [96, 26],
      [124, 30], [146, 54], [151, 84],
      [153, 104], [147, 122], [138, 132],
      [152, 138], [161, 150], [152, 160],
      [138, 156], [127, 148],
      [131, 162], [122, 172], [110, 168], [104, 154],
      [100, 168], [94, 175], [86, 170], [82, 156],
      [74, 166], [62, 170], [56, 160], [58, 148],
      [44, 153], [31, 148], [34, 134],
      [40, 122], [42, 104], [42, 84],
      [43, 52], [64, 30]
    ];
  }

  function drawWispBackdrop(ctx, S, ev) {
    var v = S.variant;
    if (v === 'moon') {
      // 巨大的月牙光环
      drawCrescent(ctx, S, 100, 86, 68, mix(S.secondary, '#fff0bc', 0.35), { lw: 5.4, rot: 0.25 });
    } else if (v === 'mirror') {
      drawHalo(ctx, S, 96, 88, 66, 70, 0, { lw: 6, color: mix(S.gold, S.accent, 0.4) });
    }
  }

  function drawWispTop(ctx, S, ev) {
    var v = S.variant;
    var k = ev ? 1.06 : 1;
    if (v === 'candle') {
      // 蜡烛座 + 火苗
      paint(ctx, function (c) { pRR(c, 82, 36, 28, 14, 6); }, mix(S.accent, '#fff2c0', 0.3), S.ink, 4.6, function (c) {
        c.beginPath(); c.rect(82, 42, 28, 8); c.fillStyle = alpha(S.aShade, 0.55); c.fill();
        c.beginPath(); c.ellipse(90, 40, 5, 2.2, -0.2, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
      });
      drawFlame(ctx, S, 96, 38, 24, ev ? 25.5 : 26.5, 3, { lw: 5 });
      drawFlame(ctx, S, 118, 38, 13, 15, 1.5, { lw: 4 });
    } else if (v === 'firefly') {
      [-1, 1].forEach(function (sd) {
        ctx.save(); ctx.lineCap = 'round';
        ctx.strokeStyle = S.ink; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(96 + sd * 12, 40); ctx.quadraticCurveTo(96 + sd * 22, 24, 96 + sd * 35, 20); ctx.stroke();
        ctx.strokeStyle = S.secondary; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(96 + sd * 12, 40); ctx.quadraticCurveTo(96 + sd * 22, 24, 96 + sd * 35, 20); ctx.stroke();
        ctx.restore();
        var gx = 96 + sd * 35, gy = 19;
        var g = ctx.createRadialGradient(gx, gy, 1, gx, gy, 14);
        g.addColorStop(0, alpha(S.E.glow, 0.9)); g.addColorStop(0.5, alpha(S.E.glow, 0.4)); g.addColorStop(1, alpha(S.E.glow, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, 14, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(gx, gy, 5.6, 0, TAU); ctx.fillStyle = '#fffbe0'; ctx.fill(); ctx.strokeStyle = S.ink; ctx.lineWidth = 3; ctx.stroke();
      });
      if (S.element === 'light') drawHalo(ctx, S, 96, 27, 27, 7, -0.05, { lw: 5 });
      else drawElementMark(ctx, S, 96, 32, 16, { lw: 3.8 });
    } else if (v === 'branch') {
      [-1, 1].forEach(function (sd) {
        ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        function br(c) {
          c.moveTo(96 + sd * 10, 46);
          c.bezierCurveTo(96 + sd * 18, 38, 96 + sd * 26, 34, 96 + sd * 36, 24);
          c.moveTo(96 + sd * 22, 36);
          c.quadraticCurveTo(96 + sd * 34, 36, 96 + sd * 43, 30);
          c.moveTo(96 + sd * 29, 30);
          c.quadraticCurveTo(96 + sd * 30, 24, 96 + sd * 26, 21);
        }
        ctx.beginPath(); br(ctx); ctx.strokeStyle = S.ink; ctx.lineWidth = 8.6; ctx.stroke();
        ctx.beginPath(); br(ctx); ctx.strokeStyle = mix(S.secondary, S.primary, 0.25); ctx.lineWidth = 3.8; ctx.stroke();
        ctx.restore();
        drawLeaf(ctx, S, 96 + sd * 43, 31, 13, 7, sd * 1.25, S.secondary, { lw: 2.8, vein: false });
        drawLeaf(ctx, S, 96 + sd * 26, 23, 11, 6.5, sd * -0.2, S.accent, { lw: 2.8, vein: false });
        drawLeaf(ctx, S, 96 + sd * 33, 28, 11, 6, sd * 0.8, mix(S.secondary, S.accent, 0.3), { lw: 2.6, vein: false });
      });
      paint(ctx, function (c) { pEll(c, 96, 26, 7, 7, 0); }, S.accent, S.ink, 4, null);
    } else if (v === 'moon') {
      drawFlame(ctx, S, 96, 42, 24 * k, 26 * k, 3, { lw: 5, colors: { outer: '#8b5be2', mid: '#c7a4ff', core: '#fff0b8' } });
      drawStar4(ctx, S, 96, 20, 8.5, S.accent, { lw: 3 });
    } else {
      // 默认：元素头饰
      if (S.element === 'fire') {
        drawFlame(ctx, S, 96, 48, 32 * k, 32 * k, 5, { lw: 5.4 });
        drawFlame(ctx, S, 68, 44, 16, 20, 2, { lw: 4.2 });
        drawFlame(ctx, S, 124, 44, 16, 20, -2, { lw: 4.2 });
      } else if (S.element === 'water') {
        drawDroplet(ctx, S, 96, 38, 12.5 * k, mix(S.secondary, '#e8fbff', 0.4), { lw: 5 });
        drawDroplet(ctx, S, 72, 42, 6.2, mix(S.secondary, '#e8fbff', 0.55), { lw: 3.8 });
        drawBubble(ctx, S, 120, 36, 5.2, { lw: 2.8 });
      } else if (S.element === 'grass') {
        drawLeaf(ctx, S, 94, 44, 32 * k, 17, -0.6, S.secondary, { lw: 5.2, sideVeins: false, veinW: 2.2, tip: S.accent });
        drawLeaf(ctx, S, 98, 44, 32 * k, 17, 0.6, mix(S.secondary, S.accent, 0.3), { lw: 5.2, sideVeins: false, veinW: 2.2, tip: S.accent });
        paint(ctx, function (c) { pEll(c, 96, 24, 7.6, 7.6, 0); }, S.accent, S.ink, 4.2, null);
      } else if (S.element === 'light') {
        drawHalo(ctx, S, 96, 27, 28, 7.4, -0.05, { lw: 5 });
        drawStar4(ctx, S, 96, 36, 13.5, '#fff8d8', { lw: 3.6 });
        drawStar4(ctx, S, 124, 42, 5.4, S.gold, { ink: false, lw: 0, hi: false });
      } else {
        drawFlame(ctx, S, 96, 46, 30 * k, 32 * k, 4, { lw: 5.2, colors: { outer: '#8b5be2', mid: '#c7a4ff', core: '#fff0b8' } });
        drawCrescent(ctx, S, 96, 24, 13, S.accent, { lw: 3.8, rot: -0.28 });
      }
    }
  }

  // 爱心梦梦：爱心头饰（用 look 主色 + 粉色爱心点缀）
  function drawAixinTop(ctx, S, ev) {
    drawBubble(ctx, S, 68, 37, 5.4, { lw: 2.6 });
    drawBubble(ctx, S, 124, 35, 4.4, { lw: 2.4 });
    drawHeart(ctx, S, 119, 28, 9.5, '#ffd3e0', { lw: 3, rot: 0.25 });
    drawHeart(ctx, S, 74, 27, 8, mix(S.E.blush, '#ff9ec0', 0.5), { lw: 3, rot: -0.25 });
    drawHeart(ctx, S, 96, 33, ev ? 17 : 15.5, mix('#ff8fb4', S.E.blush, 0.25), { lw: 5, rot: -0.03 });
  }

  function drawWisp(ctx, S) {
    var ev = S.evolved;
    var v = S.variant;
    var E = S.E;

    if (v === 'moon' || v === 'mirror') drawWispBackdrop(ctx, S, ev);
    if (ev) {
      drawWings(ctx, S, { y: 120, scale: 0.92 });
      drawOrbit(ctx, S, 96, 110, 78, 19, { color: S.element === 'light' ? S.gold : mix(S.secondary, '#ffffff', 0.35), lw: 4.6, rot: -0.06 });
    }

    // 黑暗幽灵：小角（在身后）
    if (S.element === 'dark' && v !== 'branch' && v !== 'candle') {
      [-1, 1].forEach(function (sd) {
        ctx.save(); ctx.translate(96, 0); ctx.scale(sd, 1);
        paint(ctx, function (c) {
          c.moveTo(-20, 44);
          c.bezierCurveTo(-28, 34, -36, 24, -44, 14);
          c.bezierCurveTo(-38, 24, -32, 38, -34, 50);
          c.closePath();
        }, S.secondary, S.ink, 5.2, function (c) {
          c.beginPath(); c.ellipse(-37, 26, 5, 10, 0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.42)'; c.fill();
        });
        ctx.restore();
      });
    }

    // 幽灵身体 + 飘忽下摆
    paint(ctx, function (c) { pSmooth(c, wispPts(ev), true, 0.92); }, S.primary, S.ink, S.lw, function (c) {
      // 顶光 / 体积
      c.beginPath(); c.ellipse(64, 56, 30, 16, -0.6, 0, TAU); c.fillStyle = alpha(S.pHi, 0.84); c.fill();
      c.beginPath(); c.ellipse(50, 76, 4.6, 8, 0.12, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.62)'; c.fill();
      c.beginPath(); c.ellipse(124, 108, 30, 44, 0.12, 0, TAU); c.fillStyle = alpha(S.pShade, 0.78); c.fill();
      c.beginPath(); c.ellipse(146, 96, 12, 28, 0.2, 0, TAU); c.fillStyle = alpha(S.pDeep, 0.34); c.fill();
      // 下半身轻透
      var bg = c.createLinearGradient(0, 108, 0, 176);
      bg.addColorStop(0, alpha(S.belly, 0)); bg.addColorStop(0.55, alpha(S.belly, 0.55)); bg.addColorStop(1, alpha(S.belly, 0.88));
      c.beginPath(); c.ellipse(96, 146, 46, 34, 0, 0, TAU); c.fillStyle = bg; c.fill();
      // 下摆阴影与高光
      c.beginPath(); c.ellipse(96, 172, 40, 8, 0, 0, TAU); c.fillStyle = alpha(S.pShade, 0.5); c.fill();
      c.beginPath(); c.ellipse(62, 140, 10, 16, 0.5, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.32)'; c.fill();
    });
    // 灵体微光（高层次：下摆的小星点）
    drawStar4(ctx, S, 70, 150, 5.4, '#fffbe8', { ink: false, lw: 0, hi: false, rot: 0.2 });
    drawStar4(ctx, S, 124, 144, 4.4, '#fffbe8', { ink: false, lw: 0, hi: false, rot: -0.2 });

    // 飘浮的小手
    [[29, 116, 10.5, 11.5, 0.35, -1], [163, 107, 10.5, 11.5, -0.35, 1]].forEach(function (p) {
      var cx = p[0], cy = p[1];
      paint(ctx, function (c) { pEll(c, cx, cy, p[2], p[3], p[4]); }, S.secondary, S.ink, 5.2, function (c) {
        c.beginPath(); c.ellipse(cx + p[5] * 2, cy + 5.4, 8, 4.6, p[4], 0, TAU); c.fillStyle = alpha(S.sShade, 0.62); c.fill();
        c.beginPath(); c.ellipse(cx - p[5] * 2.6, cy - 4.4, 5, 3, -0.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.45)'; c.fill();
      });
      // 小指头
      fillOval(ctx, cx - p[5] * 6, cy - 8.3, 3, 2.6, S.secondary, 0.2, 1);
    });

    // 脸
    drawBlush(ctx, S, 55, 104, 11.5, 6.4, -0.14);
    drawBlush(ctx, S, 137, 104, 11.5, 6.4, 0.14);
    // 发光眼（wisp 特有）
    drawEye(ctx, S, 74, 84, 15.4, 18.4, -1, { glow: true });
    drawEye(ctx, S, 118, 84, 15.4, 18.4, 1, { glow: true });
    // 额头元素印
    if (S.petId === 'aixin') {
      drawHeart(ctx, S, 96, 51, 11, mix(S.E.blush, '#ff7fa8', 0.55), { lw: 3.4 });
    } else if (S.element === 'dark') {
      // 第三只眼似的小宝石
      drawGem(ctx, S, 96, 51, 7.6, S.accent, { lw: 3.2 });
      drawStar4(ctx, S, 96, 39, 5.2, S.accent, { ink: false, lw: 0, hi: false });
    } else {
      drawElementMark(ctx, S, 96, 51, ev ? 15 : 13, { lw: 3.2 });
    }
    var ms = S.element === 'fire' ? 'fang' : S.element === 'dark' ? 'smug' : 'open';
    drawMouth(ctx, S, 96, 108, 19, ms, { lw: 4.2 });

    if (S.petId === 'aixin') drawAixinTop(ctx, S, ev);
    else drawWispTop(ctx, S, ev);

    if (ev) {
      drawCrown(ctx, S, 96, 42, 46, 25, 0);
      drawGem(ctx, S, 96, 136, 8.8, S.accent, { lw: 3.4 });
      // 两侧灵火
      drawFlame(ctx, S, 26, 150, 16, 24, 2, { lw: 4.2, colors: { outer: E.flameOuter, mid: E.flameMid, core: E.flameCore } });
      drawFlame(ctx, S, 166, 150, 16, 24, -2, { lw: 4.2, colors: { outer: E.flameOuter, mid: E.flameMid, core: E.flameCore } });
    }
  }

  // ===========================================================================
  // 风格上下文 & 入口
  // ===========================================================================
  function createStyle(pet, evolved) {
    var L = pet.look || {};
    var look = {
      kind: VALID_KINDS[L.kind] ? L.kind : inferKind(pet),
      primary: safeHex(L.primary, '#f6a15c'),
      secondary: safeHex(L.secondary, '#ffcf9a'),
      accent: safeHex(L.accent, '#ffe9a8'),
      dark: safeHex(L.dark, '#5b3340'),
      belly: safeHex(L.belly, '#fff0cc')
    };
    var element = ELEM[pet.element] ? pet.element : 'fire';
    var E = ELEM[element];
    var ink = mix(look.dark, '#15101f', 0.36);
    var S = {
      petId: pet.id || '',
      name: pet.name || '',
      evolvedName: pet.evolvedName || '',
      group: pet.group || '',
      classic: !VALID_KINDS[L.kind],
      element: element,
      kind: look.kind,
      evolved: !!evolved,
      L: look,
      E: E,
      primary: look.primary,
      secondary: look.secondary,
      accent: look.accent,
      dark: look.dark,
      belly: look.belly,
      ink: ink,
      inkSoft: mix(ink, look.primary, 0.30),
      pShade: mix(look.primary, look.dark, 0.30),
      pDeep: mix(look.primary, look.dark, 0.56),
      pHi: mix(look.primary, '#fff8e6', 0.46),
      pSpec: mix(look.primary, '#ffffff', 0.82),
      sShade: mix(look.secondary, look.dark, 0.26),
      sDeep: mix(look.secondary, look.dark, 0.48),
      sHi: mix(look.secondary, '#ffffff', 0.58),
      aShade: mix(look.accent, look.dark, 0.22),
      bShade: mix(look.belly, look.dark, 0.18),
      bHi: mix(look.belly, '#ffffff', 0.55),
      white: '#fffdf5',
      eyeLash: mix(ink, '#1a1228', 0.22),
      gold: mix('#ffd24a', look.accent, 0.30),
      goldShade: '#d98f23',
      goldHi: '#fff3ae',
      innerEar: mix(look.belly, '#ff9fa4', 0.52),
      lw: evolved ? 6.5 : 6.1,
      lwThin: 3.8
    };
    S.variant = kindVariant(S.kind, S.name + ' ' + S.evolvedName + ' ' + S.group);
    S.rng = makeRng(hashStr(S.petId + '|' + S.kind + (evolved ? '|ev' : '|base')));
    S.hash = hashStr(S.petId);
    return S;
  }

  function render(ctx, pet, evolved) {
    var S = createStyle(pet, evolved);
    drawShadow(ctx, S, S.kind === 'wisp' ? { cy: 178, rx: 46, ry: 7 } : {});
    if (S.kind === 'blob') drawBlob(ctx, S);
    else if (S.kind === 'plant') drawPlant(ctx, S);
    else if (S.kind === 'shell') drawShell(ctx, S);
    else if (S.kind === 'bird') drawBird(ctx, S);
    else if (S.kind === 'wisp') drawWisp(ctx, S);
    else drawBeast(ctx, S);
    drawAmbient(ctx, S);
  }

  function drawPetSprite(canvas, petId, evolved) {
    if (!canvas || typeof canvas.getContext !== 'function') return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var cw = canvas.width || 0, ch = canvas.height || 0;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, cw, ch);
    ctx.restore();
    if (!cw || !ch) return;
    var AQ = (typeof window !== 'undefined' && window.AQ) || null;
    if (!AQ || !AQ.PETS) return;
    var pet = AQ.PETS[petId];
    if (!pet || !pet.look) return;
    var scale = Math.min(cw / W, ch / H);
    var ox = (cw - W * scale) / 2, oy = (ch - H * scale) / 2;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
    render(ctx, pet, !!evolved);
    ctx.restore();
  }

  // 调试辅助：返回某只精灵最终采用的六类剪影（look.kind 优先，否则经典名册映射 / 启发式）
  function kindOf(petId) {
    var AQ = (typeof window !== 'undefined' && window.AQ) || null;
    if (!AQ || !AQ.PETS || !AQ.PETS[petId]) return '';
    var pet = AQ.PETS[petId];
    if (pet.look && VALID_KINDS[pet.look.kind]) return pet.look.kind;
    return inferKind(pet);
  }

  if (typeof window !== 'undefined') {
    window.AQ_ART = { drawPetSprite: drawPetSprite, kindOf: kindOf };
  }
})();
