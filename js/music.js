/*
 * 微光驯灵录 - 场景音乐引擎
 *
 * 所有曲目均由本文件内的原创乐句实时合成，不加载任何外部音频、网络资源或原版音源。
 * 场景：title / adventure / spirits / formation / shop / stargods / battle / boss
 * 依赖：Web Audio API（不支持时静默降级，不影响游戏本身）。
 * 可单独在 Node 中 require，用于校验曲谱数据（require 时不会访问 AudioContext）。
 */
(function () {
  'use strict';

  const hasWindow = typeof window !== 'undefined';
  const hasDocument = typeof document !== 'undefined';
  const AudioCtor = hasWindow ? (window.AudioContext || window.webkitAudioContext) : null;

  const FADE_SECONDS = 0.32;
  const LOOKAHEAD_SECONDS = 0.34;
  const TICK_MS = 32;
  const MASTER_GAIN = 0.9;

  function clamp(v, min, max) {
    const n = Number(v);
    if (!Number.isFinite(n)) return min;
    return Math.max(min, Math.min(max, n));
  }

  // 音量先做轻微听感曲线，避免滑块线性变化时“低音量调不动”。
  function volumeToGain(v) {
    return Math.pow(clamp(v, 0, 1), 1.35);
  }

  // ---------------------------------------------------------------------------
  // 音高、和弦与编曲小工具
  // ---------------------------------------------------------------------------

  const NOTE_PC = {
    C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6,
    G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
  };

  const CHORD_TYPES = {
    '': [0, 4, 7],
    m: [0, 3, 7],
    '7': [0, 4, 7, 10],
    m7: [0, 3, 7, 10],
    maj7: [0, 4, 7, 11],
    add9: [0, 4, 7, 14],
    madd9: [0, 3, 7, 14],
    sus4: [0, 5, 7],
    sus2: [0, 2, 7],
    '6': [0, 4, 7, 9],
    m6: [0, 3, 7, 9],
    dim: [0, 3, 6],
    aug: [0, 4, 8],
    maj9: [0, 4, 7, 11, 14],
    m9: [0, 3, 7, 10, 14],
    '9': [0, 4, 7, 10, 14]
  };

  function normalizePitchText(text) {
    return String(text).trim().replace(/♯/g, '#').replace(/♭/g, 'b');
  }

  function noteToMidi(name) {
    const s = normalizePitchText(name);
    const m = /^([A-Ga-g])([#b]?)(-?\d+)$/.exec(s);
    if (!m) throw new Error('无法识别音符：' + name);
    const pc = NOTE_PC[m[1].toUpperCase() + m[2]];
    if (pc == null) throw new Error('无法识别音符：' + name);
    return 12 * (Number(m[3]) + 1) + pc;
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (Number(midi) - 69) / 12);
  }

  function lowMidiForPc(pc, low) {
    return low + ((pc - (low % 12) + 12) % 12);
  }

  function parseChord(symbol) {
    const raw = normalizePitchText(symbol);
    const parts = raw.split('/');
    const m = /^([A-G][#b]?)(.*)$/.exec(parts[0]);
    if (!m) throw new Error('无法识别和弦：' + symbol);
    const rootPc = NOTE_PC[m[1]];
    const suffix = m[2] || '';
    if (!CHORD_TYPES[suffix]) throw new Error('未知和弦类型：' + symbol);
    let bassPc = rootPc;
    if (parts[1]) {
      if (!(parts[1] in NOTE_PC)) throw new Error('无法识别转位低音：' + symbol);
      bassPc = NOTE_PC[parts[1]];
    }
    return {
      name: raw,
      rootPc,
      bassPc,
      intervals: CHORD_TYPES[suffix].slice()
    };
  }

  function makePadNotes(chord) {
    const base = lowMidiForPc(chord.rootPc, 48);
    const notes = chord.intervals.map(i => base + i);
    notes.push(base + 12);
    return Array.from(new Set(notes)).sort((a, b) => a - b);
  }

  function makeArpPool(chord, baseOctave) {
    const base = 12 * (baseOctave + 1) + chord.rootPc;
    const pool = [];
    for (let oct = 0; oct < 3; oct++) {
      chord.intervals.forEach(i => pool.push(base + oct * 12 + i));
    }
    return Array.from(new Set(pool)).sort((a, b) => a - b).slice(0, 10);
  }

  // 和弦伴奏的固定节奏型。step 以 16 分音符为单位（3/4 一小节为 12 步）。
  const BASS_PATTERNS = {
    none: [],
    long: [
      { step: 0, deg: 0, len: 8 }, { step: 8, deg: 2, len: 8 }
    ],
    long3: [
      { step: 0, deg: 0, len: 6 }, { step: 6, deg: 2, len: 6 }
    ],
    walk: [
      { step: 0, deg: 0, len: 4 }, { step: 4, deg: 1, len: 4 },
      { step: 8, deg: 2, len: 4 }, { step: 12, deg: 1, len: 4 }
    ],
    pulse: [
      { step: 0, deg: 0, len: 4 }, { step: 4, deg: 0, len: 4 },
      { step: 8, deg: 2, len: 4 }, { step: 12, deg: 0, len: 4 }
    ],
    drive: [
      { step: 0, deg: 0, len: 2 }, { step: 2, deg: 0, len: 2 },
      { step: 4, deg: 2, len: 2 }, { step: 6, deg: 0, len: 2 },
      { step: 8, deg: 3, len: 2 }, { step: 10, deg: 0, len: 2 },
      { step: 12, deg: 2, len: 2 }, { step: 14, deg: 0, len: 2 }
    ],
    boss: [
      { step: 0, deg: 0, len: 2 }, { step: 2, deg: 0, len: 2 },
      { step: 4, deg: 3, len: 2 }, { step: 6, deg: 0, len: 2 },
      { step: 8, deg: 0, len: 2 }, { step: 10, deg: 2, len: 2 },
      { step: 12, deg: 3, len: 2 }, { step: 14, deg: 2, len: 2 }
    ]
  };

  // 琶音型：steps 为进入位置，notes 为取用和弦音池的序号（越界时回绕）。
  const ARP_PATTERNS = {
    none: null,
    glass: {
      steps: [0, 2, 4, 6, 8, 10, 12, 14],
      notes: [0, 2, 1, 3, 2, 4, 3, 5]
    },
    harp: {
      steps: [0, 2, 4, 6, 8, 10, 12, 14],
      notes: [0, 1, 2, 3, 4, 5, 6, 7]
    },
    celesta: {
      steps: [0, 3, 6, 8, 11, 14],
      notes: [0, 2, 4, 3, 5, 2]
    },
    pizz: {
      steps: [0, 2, 4, 6, 8, 10, 12, 14],
      notes: [0, 2, 1, 3, 4, 6, 5, 3]
    },
    off: {
      steps: [2, 6, 10, 14],
      notes: [0, 2, 4, 3]
    },
    pulse: {
      steps: [0, 2, 4, 6, 8, 10, 12, 14],
      notes: [0, 0, 2, 0, 1, 0, 3, 0]
    },
    drive16: {
      steps: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
      notes: [0, 2, 4, 2, 1, 3, 5, 3, 2, 4, 6, 4, 3, 5, 7, 5]
    },
    waltz: {
      steps: [0, 2, 4, 6, 8, 10],
      notes: [0, 1, 2, 3, 4, 5]
    }
  };

  // 鼓型。level 控制整套鼓的响度；每个声部的具体音量在 DRUM_LEVELS 中。
  const DRUM_PATTERNS = {
    none: { level: 0, insts: {} },
    soft: {
      level: 0.58,
      insts: { kick: [0, 8], rim: [4, 12], shaker: [0, 2, 4, 6, 8, 10, 12, 14] }
    },
    light: {
      level: 0.66,
      insts: { kick: [0, 8], rim: [4, 12], shaker: [0, 2, 4, 6, 8, 10, 12, 14] }
    },
    tick: {
      level: 0.58,
      insts: { kick: [0, 8], rim: [12], shaker: [0, 2, 4, 6, 8, 10, 12, 14] }
    },
    folk: {
      level: 0.82,
      insts: {
        kick: [0, 8], snare: [4, 12],
        shaker: [0, 2, 4, 6, 8, 10, 12, 14], tamb: [2, 6, 10, 14]
      }
    },
    bounce: {
      level: 0.8,
      insts: {
        kick: [0, 8], rim: [4, 12], shaker: [0, 2, 4, 6, 8, 10, 12, 14],
        tamb: [6, 14]
      }
    },
    march: {
      level: 0.9,
      insts: {
        kick: [0, 8, 10], snare: [4, 12], ghost: [14, 15],
        hat: [0, 2, 4, 6, 8, 10, 12, 14]
      }
    },
    battle: {
      level: 0.95,
      insts: {
        crash: [0], kick: [0, 6, 8, 11], snare: [4, 12],
        hat: [0, 2, 4, 6, 8, 10, 12], openhat: [14]
      }
    },
    boss: {
      level: 1,
      insts: {
        crash: [0], kick: [0, 2, 6, 8, 10, 14], snare: [4, 12],
        hat: [0, 2, 4, 6, 8, 10, 12, 14], tom: [13, 15]
      }
    },
    waltz: {
      level: 0.55,
      insts: { kick: [0], rim: [4, 8], shaker: [2, 6, 10] }
    }
  };

  // 各声部合成音色的包络参数（纯数据，Node 校验也可读取）。
  const PAD_VARIANTS = {
    warm: {
      attack: 0.32, decay: 0.28, sustain: 0.82, release: 0.62, cutoff: 1350,
      oscs: [['triangle', 0.52, 0], ['sawtooth', 0.22, -7], ['triangle', 0.28, 7]]
    },
    strings: {
      attack: 0.16, decay: 0.2, sustain: 0.88, release: 0.36, cutoff: 2300,
      oscs: [['sawtooth', 0.3, -6], ['sawtooth', 0.3, 6], ['triangle', 0.42, 0]]
    },
    choir: {
      attack: 0.42, decay: 0.25, sustain: 0.86, release: 0.85, cutoff: 1400,
      oscs: [['triangle', 0.5, 0], ['sawtooth', 0.2, -8], ['sawtooth', 0.18, 8]],
      vib: { rate: 4.6, depth: 4.2 }
    }
  };

  const LEAD_VARIANTS = {
    flute: {
      attack: 0.055, decay: 0.12, sustain: 0.84, release: 0.22, cutoff: 3000,
      oscs: [['triangle', 0.68, 0], ['sine', 0.34, 4]], vib: { rate: 5.1, depth: 7 }
    },
    glass: {
      attack: 0.045, decay: 0.25, sustain: 0.8, release: 0.55, cutoff: 5000,
      oscs: [['sine', 0.62, 0], ['triangle', 0.28, 4], ['sine', 0.1, 4, 2]],
      vib: { rate: 4.4, depth: 4.2 }
    },
    horn: {
      attack: 0.045, decay: 0.09, sustain: 0.86, release: 0.2,
      cutoff: 1800, cutoffStart: 700, cutoffTime: 0.12,
      oscs: [['sawtooth', 0.48, 0], ['square', 0.14, -4], ['triangle', 0.3, 5]],
      vib: { rate: 4.6, depth: 4 }
    },
    hero: {
      attack: 0.022, decay: 0.09, sustain: 0.84, release: 0.18, cutoff: 3600,
      oscs: [['sawtooth', 0.48, 0], ['sawtooth', 0.22, -7], ['triangle', 0.36, 5]],
      vib: { rate: 5.3, depth: 5 }
    },
    brass: {
      attack: 0.036, decay: 0.1, sustain: 0.86, release: 0.2,
      cutoff: 3200, cutoffStart: 800, cutoffTime: 0.1,
      oscs: [['sawtooth', 0.5, 0], ['square', 0.16, -5], ['triangle', 0.32, 5]],
      vib: { rate: 4.8, depth: 4.5 }
    }
  };

  // ---------------------------------------------------------------------------
  // 八首场景曲（全部为本作原创旋律与编曲）
  // 旋律写法：'音名:拍数'，可用 r:拍数 表示休止；每行严格填满一个 4/4 或 3/4 小节。
  // ---------------------------------------------------------------------------

  const DEFAULT_MIX = { pad: 0.11, arp: 0.055, lead: 0.095, bass: 0.115, drums: 0.88 };

  const TRACK_DEFS = {
    title: {
      name: '云冠之诗',
      sceneLabel: '开始页',
      blurb: '晴空、浮岛与启程前的晨光',
      bpm: 82,
      meter: 4,
      reverb: 0.36,
      arpOctave: 4,
      arpPatch: 'bell',
      leadPatch: 'flute',
      padPatch: 'warm',
      form: ['intro', 'A', 'B', 'A2'],
      mix: { pad: 0.105, arp: 0.06, lead: 0.095, bass: 0.1, drums: 0.62 },
      phrases: {
        intro: { chords: ['Cadd9', 'Am7', 'Fmaj7', 'Gsus4'], arp: 'glass', bass: 'long', pad: true, drums: 'soft' },
        A: {
          chords: ['Cadd9', 'G/B', 'Am7', 'Fmaj7'],
          arp: 'glass', bass: 'long', pad: true, drums: 'soft',
          melody: [
            'E5:.5 G5:.5 A5:.5 G5:.5 E5:.5 D5:.5 C5:1',
            'D5:.5 G5:.5 B5:1 A5:.5 G5:.5 D5:1',
            'E5:.5 A5:.5 C6:1 B5:.5 A5:.5 E5:1',
            'F5:.5 A5:.5 C6:1 A5:.5 G5:.5 F5:1'
          ]
        },
        B: {
          chords: ['Am7', 'Fmaj7', 'C/E', 'Gsus4'],
          arp: 'glass', bass: 'long', pad: true, drums: 'soft',
          melody: [
            'A5:1 G5:.5 E5:.5 C5:.5 E5:.5 G5:1',
            'F5:.5 A5:.5 C6:1 A5:.5 G5:.5 F5:1',
            'G5:.5 C6:.5 E6:1 D6:.5 C6:.5 G5:1',
            'D6:.5 B5:.5 G5:1 A5:.5 B5:.5 D6:1'
          ]
        },
        A2: {
          chords: ['Fmaj7', 'C/E', 'Dm7', 'Gsus4'],
          arp: 'glass', bass: 'long', pad: true, drums: 'soft',
          melody: [
            'A5:.5 C6:.5 A5:.5 F5:.5 A5:1 C6:1',
            'G5:.5 E5:.5 C5:1 E5:.5 G5:.5 C6:1',
            'F5:.5 A5:.5 D6:1 C6:.5 A5:.5 F5:1',
            'G5:.5 B5:.5 D6:1 B5:.5 A5:.5 G5:1'
          ]
        }
      }
    },

    adventure: {
      name: '浮岛行记',
      sceneLabel: '冒险地图',
      blurb: '笛声与拨弦写成的七章旅途',
      bpm: 104,
      meter: 4,
      reverb: 0.24,
      arpOctave: 3,
      arpPatch: 'pluck',
      leadPatch: 'flute',
      padPatch: 'strings',
      form: ['intro', 'A', 'B', 'A2'],
      mix: { pad: 0.075, arp: 0.055, lead: 0.1, bass: 0.115, drums: 0.86 },
      phrases: {
        intro: { chords: ['D', 'G/D', 'D', 'A'], arp: 'harp', bass: 'long', pad: true, drums: 'light' },
        A: {
          chords: ['D', 'A/C#', 'Bm7', 'G'],
          arp: 'harp', bass: 'walk', pad: true, drums: 'folk',
          melody: [
            'D5:.5 F#5:.5 A5:1 B5:.5 A5:.5 F#5:1',
            'E5:.5 G5:.5 A5:.5 G5:.5 E5:.5 C#5:.5 E5:1',
            'D5:.5 F#5:.5 B5:1 A5:.5 F#5:.5 D5:1',
            'E5:.5 G5:.5 B5:1 A5:.5 G5:.5 E5:1'
          ]
        },
        B: {
          chords: ['G', 'D/F#', 'Em7', 'A'],
          arp: 'harp', bass: 'walk', pad: true, drums: 'folk',
          melody: [
            'B5:1 G5:.5 A5:.5 B5:1 D6:1',
            'A5:1 F#5:.5 A5:.5 D6:1 A5:1',
            'G5:.5 B5:.5 E5:1 G5:.5 B5:.5 A5:1',
            'A5:.5 B5:.5 C#6:1 B5:.5 A5:.5 E5:1'
          ]
        },
        A2: {
          chords: ['D', 'G', 'A', 'D'],
          arp: 'harp', bass: 'walk', pad: true, drums: 'folk',
          melody: [
            'D5:.5 F#5:.5 A5:1 B5:.5 A5:.5 F#5:1',
            'E5:.5 G5:.5 B5:1 A5:.5 G5:.5 E5:1',
            'E5:.5 A5:.5 C#6:1 B5:.5 A5:.5 E5:1',
            'F#5:.5 A5:.5 D6:1 A5:.5 F#5:.5 D5:1'
          ]
        }
      }
    },

    spirits: {
      name: '星契图鉴',
      sceneLabel: '精灵图鉴',
      blurb: '木琴、星铃与翻页时的轻风',
      bpm: 88,
      meter: 4,
      reverb: 0.32,
      arpOctave: 4,
      arpPatch: 'bell',
      leadPatch: 'mallet',
      padPatch: 'warm',
      form: ['intro', 'A', 'B', 'A2'],
      mix: { pad: 0.1, arp: 0.052, lead: 0.092, bass: 0.09, drums: 0.58 },
      phrases: {
        intro: { chords: ['Fmaj7', 'Dm7', 'Bbmaj7', 'Cadd9'], arp: 'celesta', bass: 'long', pad: true, drums: 'soft' },
        A: {
          chords: ['Fmaj7', 'Dm7', 'Gm7', 'Cadd9'],
          arp: 'celesta', bass: 'long', pad: true, drums: 'tick',
          melody: [
            'A4:.5 C5:.5 F5:1 E5:.5 C5:.5 A4:1',
            'D5:.5 F5:.5 A5:1 G5:.5 F5:.5 D5:1',
            'G4:.5 Bb4:.5 D5:1 F5:.5 D5:.5 Bb4:1',
            'C5:.5 E5:.5 G5:1 E5:.5 D5:.5 C5:1'
          ]
        },
        B: {
          chords: ['Bbmaj7', 'C7', 'Am7', 'Dm7'],
          arp: 'celesta', bass: 'long', pad: true, drums: 'tick',
          melody: [
            'D5:1 F5:.5 Bb5:.5 A5:1 F5:1',
            'E5:.5 G5:.5 C6:1 Bb5:.5 G5:.5 E5:1',
            'C5:.5 E5:.5 A5:1 G5:.5 E5:.5 C5:1',
            'D5:.5 F5:.5 A5:1 G5:.5 F5:.5 D5:1'
          ]
        },
        A2: {
          chords: ['Fmaj7', 'Dm7', 'Bbmaj7', 'Cadd9'],
          arp: 'celesta', bass: 'long', pad: true, drums: 'tick',
          melody: [
            'A4:.5 C5:.5 F5:1 E5:.5 C5:.5 A4:1',
            'D5:.5 F5:.5 A5:1 G5:.5 F5:.5 D5:1',
            'G4:.5 Bb4:.5 D5:1 F5:.5 D5:.5 Bb4:1',
            'C5:.5 E5:.5 G5:1 A5:.5 G5:.5 F5:1'
          ]
        }
      }
    },

    formation: {
      name: '列阵待发',
      sceneLabel: '编队布阵',
      blurb: '小军鼓与号角，把五个位置排成一线',
      bpm: 96,
      meter: 4,
      reverb: 0.24,
      arpOctave: 3,
      arpPatch: 'pluck',
      leadPatch: 'horn',
      padPatch: 'strings',
      form: ['intro', 'A', 'B', 'A2'],
      mix: { pad: 0.085, arp: 0.052, lead: 0.092, bass: 0.115, drums: 0.88 },
      phrases: {
        intro: { chords: ['Dm', 'Bb', 'F', 'C'], arp: 'off', bass: 'pulse', pad: true, drums: 'march' },
        A: {
          chords: ['Dm', 'Bb', 'F', 'C'],
          arp: 'off', bass: 'walk', pad: true, drums: 'march',
          melody: [
            'A4:.5 D5:.5 F5:1 E5:.5 D5:.5 A4:1',
            'Bb4:.5 D5:.5 F5:1 E5:.5 D5:.5 Bb4:1',
            'C5:.5 F5:.5 A5:1 G5:.5 F5:.5 C5:1',
            'D5:.5 E5:.5 G5:1 E5:.5 D5:.5 C5:1'
          ]
        },
        B: {
          chords: ['Bb', 'F/A', 'Gm7', 'A'],
          arp: 'off', bass: 'walk', pad: true, drums: 'march',
          melody: [
            'D5:1 F5:.5 Bb5:.5 A5:1 F5:1',
            'C5:1 F5:.5 A5:.5 G5:1 F5:1',
            'D5:.5 G5:.5 Bb5:1 A5:.5 G5:.5 D5:1',
            'E5:.5 A5:.5 D6:1 C#6:.5 A5:.5 E5:1'
          ]
        },
        A2: {
          chords: ['Dm', 'Bb', 'F', 'C'],
          arp: 'pulse', bass: 'walk', pad: true, drums: 'march',
          melody: [
            'A4:.5 D5:.5 F5:1 E5:.5 D5:.5 A4:1',
            'Bb4:.5 D5:.5 F5:1 E5:.5 D5:.5 Bb4:1',
            'C5:.5 F5:.5 A5:1 G5:.5 F5:.5 C5:1',
            'D5:.5 E5:.5 G5:1 E5:.5 D5:.5 C5:1'
          ]
        }
      }
    },

    shop: {
      name: '暖风集市',
      sceneLabel: '补给店',
      blurb: '轻快拨弦、木管与金币叮当的午后',
      bpm: 116,
      meter: 4,
      reverb: 0.2,
      arpOctave: 3,
      arpPatch: 'pluck',
      leadPatch: 'flute',
      padPatch: 'warm',
      form: ['intro', 'A', 'B', 'A2'],
      mix: { pad: 0.08, arp: 0.062, lead: 0.094, bass: 0.115, drums: 0.86 },
      phrases: {
        intro: { chords: ['G', 'Em7', 'Cadd9', 'D'], arp: 'pizz', bass: 'long', pad: true, drums: 'bounce' },
        A: {
          chords: ['G', 'D/F#', 'Em7', 'Cadd9'],
          arp: 'pizz', bass: 'walk', pad: true, drums: 'bounce',
          melody: [
            'B4:.5 D5:.5 G5:1 F#5:.5 E5:.5 D5:1',
            'A4:.5 D5:.5 F#5:1 E5:.5 D5:.5 A4:1',
            'G4:.5 B4:.5 E5:1 D5:.5 B4:.5 G4:1',
            'C5:.5 E5:.5 G5:1 E5:.5 D5:.5 C5:1'
          ]
        },
        B: {
          chords: ['Cadd9', 'G/B', 'Am7', 'D7'],
          arp: 'pizz', bass: 'walk', pad: true, drums: 'bounce',
          melody: [
            'E5:.5 G5:.5 C6:1 B5:.5 G5:.5 E5:1',
            'D5:.5 G5:.5 B5:1 A5:.5 G5:.5 D5:1',
            'C5:.5 E5:.5 A5:1 G5:.5 E5:.5 C5:1',
            'D5:.5 F#5:.5 A5:1 C6:1 A5:1'
          ]
        },
        A2: {
          chords: ['G', 'D/F#', 'Em7', 'D7'],
          arp: 'pizz', bass: 'walk', pad: true, drums: 'bounce',
          melody: [
            'B4:.5 D5:.5 G5:1 F#5:.5 E5:.5 D5:1',
            'A4:.5 D5:.5 F#5:1 E5:.5 D5:.5 A4:1',
            'G4:.5 B4:.5 E5:1 D5:.5 B4:.5 G4:1',
            'D5:.5 F#5:.5 A5:1 G5:.5 F#5:.5 D5:1'
          ]
        }
      }
    },

    stargods: {
      name: '星穹回廊',
      sceneLabel: '星神馆',
      blurb: '三拍子、星铃与合唱垫音，像走进一座会发光的观星台',
      bpm: 88,
      meter: 3,
      reverb: 0.43,
      arpOctave: 4,
      arpPatch: 'bell',
      leadPatch: 'glass',
      padPatch: 'choir',
      form: ['intro', 'A', 'B', 'A2'],
      mix: { pad: 0.1, arp: 0.058, lead: 0.092, bass: 0.095, drums: 0.52 },
      phrases: {
        intro: { chords: ['Dadd9', 'Bm7', 'Gmaj7', 'Asus4'], arp: 'waltz', bass: 'long3', pad: true, drums: 'waltz' },
        A: {
          chords: ['Dadd9', 'Bm7', 'Gmaj7', 'A'],
          arp: 'waltz', bass: 'long3', pad: true, drums: 'waltz',
          melody: [
            'F#5:1.5 A5:.5 D6:1',
            'C#6:1 B5:.5 A5:.5 F#5:1',
            'B5:1.5 A5:.5 G5:1',
            'E5:1 A5:.5 C#6:.5 E6:1'
          ]
        },
        B: {
          chords: ['Bm7', 'Gmaj7', 'Em7', 'A'],
          arp: 'waltz', bass: 'long3', pad: true, drums: 'waltz',
          melody: [
            'D6:1 B5:.5 F#5:.5 D5:1',
            'G5:1 B5:.5 D6:.5 B5:1',
            'E5:1 G5:.5 B5:1.5',
            'A5:1.5 C#6:.5 E6:1'
          ]
        },
        A2: {
          chords: ['Dadd9', 'F#m7', 'Gmaj7', 'A'],
          arp: 'waltz', bass: 'long3', pad: true, drums: 'waltz',
          melody: [
            'F#5:1 A5:.5 D6:.5 F#6:1',
            'E6:1 C#6:.5 A5:.5 F#5:1',
            'D6:1 B5:.5 A5:.5 G5:1',
            'C#6:1.5 B5:.5 A5:1'
          ]
        }
      }
    },

    battle: {
      name: '星原激斗',
      sceneLabel: '普通战斗',
      blurb: '疾走鼓点、铜管主旋律与十六分琶音',
      bpm: 152,
      meter: 4,
      reverb: 0.23,
      arpOctave: 4,
      arpPatch: 'pulse',
      leadPatch: 'hero',
      padPatch: 'strings',
      form: ['intro', 'A', 'B', 'A2'],
      mix: { pad: 0.072, arp: 0.05, lead: 0.1, bass: 0.115, drums: 0.95 },
      phrases: {
        intro: { chords: ['Am', 'F', 'C', 'G'], arp: 'off', bass: 'drive', pad: true, drums: 'battle' },
        A: {
          chords: ['Am', 'F', 'C', 'G'],
          arp: 'drive16', bass: 'drive', pad: true, drums: 'battle',
          melody: [
            'A4:.5 A4:.5 C5:.5 E5:.5 A5:1 G5:.5 E5:.5',
            'F5:.5 E5:.5 C5:.5 A4:.5 C5:1 E5:1',
            'G5:.5 E5:.5 C5:.5 E5:.5 G5:1 A5:.5 G5:.5',
            'D5:.5 G5:.5 B5:1 A5:.5 G5:.5 D5:1'
          ]
        },
        B: {
          chords: ['F', 'G', 'Am', 'Em'],
          arp: 'drive16', bass: 'drive', pad: true, drums: 'battle',
          melody: [
            'C6:1 A5:.5 F5:.5 A5:.5 C6:.5 D6:1',
            'B5:.5 D6:.5 B5:.5 G5:.5 A5:.5 B5:.5 D6:1',
            'E6:.5 C6:.5 A5:.5 E5:.5 A5:1 C6:.5 E6:.5',
            'D6:.5 B5:.5 G5:.5 B5:.5 E5:1 G5:1'
          ]
        },
        A2: {
          chords: ['Am', 'F', 'C', 'G'],
          arp: 'drive16', bass: 'drive', pad: true, drums: 'battle',
          melody: [
            'A5:1 A5:.5 C6:.5 E6:1 D6:.5 C6:.5',
            'A5:.5 F5:.5 A5:.5 C6:.5 D6:1 C6:1',
            'G5:.5 E5:.5 G5:.5 C6:.5 B5:1 G5:1',
            'D6:.5 B5:.5 G5:.5 A5:.5 B5:1 G5:1'
          ]
        }
      }
    },

    boss: {
      name: '王座前的决意',
      sceneLabel: '首领战',
      blurb: '厚重的合唱、急速低音与铜管号角，为正面对决而奏',
      bpm: 162,
      meter: 4,
      reverb: 0.32,
      arpOctave: 4,
      arpPatch: 'pulse',
      leadPatch: 'brass',
      padPatch: 'choir',
      form: ['intro', 'A', 'B', 'A2'],
      mix: { pad: 0.095, arp: 0.046, lead: 0.1, bass: 0.118, drums: 1 },
      phrases: {
        intro: { chords: ['Dm', 'Dm', 'Bb', 'A'], arp: 'drive16', bass: 'boss', pad: true, drums: 'boss' },
        A: {
          chords: ['Dm', 'Bb', 'F', 'C'],
          arp: 'drive16', bass: 'boss', pad: true, drums: 'boss',
          melody: [
            'D5:1 F5:.5 A5:.5 D6:1 C6:.5 A5:.5',
            'Bb5:1 A5:.5 F5:.5 D5:1 F5:1',
            'A5:.5 C6:.5 F6:1 E6:.5 D6:.5 C6:1',
            'G5:.5 C6:.5 E6:1 D6:.5 C6:.5 G5:1'
          ]
        },
        B: {
          chords: ['Bb', 'F/A', 'Gm', 'A'],
          arp: 'drive16', bass: 'boss', pad: true, drums: 'boss',
          melody: [
            'D6:1 Bb5:.5 D6:.5 F6:1 D6:1',
            'C6:1 A5:.5 C6:.5 F6:1 C6:1',
            'Bb5:.5 D6:.5 G5:.5 Bb5:.5 D6:1 G6:1',
            'E6:1 C#6:.5 E6:.5 A5:2'
          ]
        },
        A2: {
          chords: ['Dm', 'Bb', 'C', 'Dm'],
          arp: 'drive16', bass: 'boss', pad: true, drums: 'boss',
          melody: [
            'A5:.5 D6:.5 F6:1 E6:.5 D6:.5 A5:1',
            'Bb5:.5 D6:.5 F6:1 E6:.5 D6:.5 Bb5:1',
            'G5:.5 C6:.5 E6:1 D6:.5 C6:.5 G5:1',
            'A5:.5 D6:.5 F6:.5 E6:.5 D6:1 D6:1'
          ]
        }
      }
    }
  };

  const TRACK_KEYS = Object.keys(TRACK_DEFS);

  // ---------------------------------------------------------------------------
  // 编译曲谱并校验（无需 AudioContext）
  // ---------------------------------------------------------------------------

  function compileMelodyBar(text, stepsPerBar, where) {
    const events = [];
    let step = 0;
    String(text).trim().split(/\s+/).forEach(token => {
      if (!token) return;
      const sep = token.indexOf(':');
      if (sep < 0) throw new Error(where + ' 音符缺少拍数：' + token);
      const name = token.slice(0, sep);
      const beats = Number(token.slice(sep + 1));
      const lenSteps = Math.round(beats * 4);
      if (!Number.isFinite(beats) || lenSteps <= 0) throw new Error(where + ' 拍数无效：' + token);
      if (name !== 'r' && name !== 'R') {
        events.push({ step, midi: noteToMidi(name), len: lenSteps });
      }
      step += lenSteps;
    });
    if (step !== stepsPerBar) {
      throw new Error(where + ' 拍数不齐：' + (step / 4) + ' / ' + (stepsPerBar / 4) + ' 拍');
    }
    return events;
  }

  function compilePhrase(phraseName, phrase, stepsPerBar) {
    if (!phrase || !Array.isArray(phrase.chords) || !phrase.chords.length) {
      throw new Error('乐句 ' + phraseName + ' 缺少和弦');
    }
    const chords = phrase.chords.map(parseChord);
    let melody = null;
    if (phrase.melody) {
      if (!Array.isArray(phrase.melody) || phrase.melody.length !== chords.length) {
        throw new Error('乐句 ' + phraseName + ' 的旋律小节数不匹配');
      }
      melody = phrase.melody.map((line, idx) =>
        compileMelodyBar(line, stepsPerBar, phraseName + ' 第 ' + (idx + 1) + ' 小节')
      );
    }
    return {
      chords,
      chordsRaw: phrase.chords.slice(),
      melody,
      arp: phrase.arp || 'none',
      bass: phrase.bass || 'none',
      drums: phrase.drums || 'none',
      pad: phrase.pad !== false
    };
  }

  function compileTrack(id, def) {
    if (!def || !def.name) throw new Error(id + ' 缺少曲名');
    if (!(def.bpm >= 60 && def.bpm <= 190)) throw new Error(id + ' 的 BPM 超出 60–190');
    if (!(def.meter === 3 || def.meter === 4)) throw new Error(id + ' 的拍号必须是 3 或 4');
    if (!Array.isArray(def.form) || def.form.length < 2) throw new Error(id + ' 的曲式过短');
    if (!def.phrases) throw new Error(id + ' 缺少乐句');
    if (def.leadPatch !== 'mallet' && !LEAD_VARIANTS[def.leadPatch]) throw new Error(id + ' 的主奏音色无效：' + def.leadPatch);
    if (!PAD_VARIANTS[def.padPatch]) throw new Error(id + ' 的铺底音色无效：' + def.padPatch);
    if (!['bell', 'mallet', 'pluck', 'pulse'].includes(def.arpPatch)) throw new Error(id + ' 的琶音音色无效：' + def.arpPatch);

    const stepsPerBar = def.meter * 4;
    const stepDur = 60 / def.bpm / 4;
    const compiledPhrases = {};
    def.form.forEach(name => {
      if (!compiledPhrases[name]) {
        if (!def.phrases[name]) throw new Error(id + ' 找不到乐句 ' + name);
        compiledPhrases[name] = compilePhrase(name, def.phrases[name], stepsPerBar);
      }
    });

    const bars = [];
    def.form.forEach(phraseName => {
      const phrase = compiledPhrases[phraseName];
      phrase.chords.forEach((chord, idx) => {
        const arp = phrase.arp || 'none';
        const bass = phrase.bass || 'none';
        const drums = phrase.drums || 'none';
        if (!(arp in ARP_PATTERNS)) throw new Error(id + ' 未知琶音型：' + arp);
        if (!BASS_PATTERNS[bass]) throw new Error(id + ' 未知贝斯型：' + bass);
        if (!DRUM_PATTERNS[drums]) throw new Error(id + ' 未知鼓型：' + drums);
        bars.push({
          phrase: phraseName,
          barInPhrase: idx,
          chord,
          chordName: phrase.chordsRaw[idx],
          melody: phrase.melody ? phrase.melody[idx] : null,
          arp,
          bass,
          drums,
          pad: phrase.pad,
          arpPool: makeArpPool(chord, def.arpOctave == null ? 4 : def.arpOctave),
          padNotes: makePadNotes(chord)
        });
      });
    });

    const track = Object.assign({}, def, {
      id,
      stepsPerBar,
      stepDur,
      barDur: stepsPerBar * stepDur,
      phrases: compiledPhrases,
      bars,
      totalBars: bars.length,
      duration: bars.length * stepsPerBar * stepDur,
      mix: Object.assign({}, DEFAULT_MIX, def.mix || {})
    });
    track.melodyNoteCount = bars.reduce((sum, bar) => sum + (bar.melody ? bar.melody.length : 0), 0);
    return track;
  }

  const tracks = {};
  const loadIssues = [];
  TRACK_KEYS.forEach(id => {
    try {
      tracks[id] = compileTrack(id, TRACK_DEFS[id]);
    } catch (err) {
      loadIssues.push(id + ': ' + err.message);
    }
  });
  if (loadIssues.length && typeof console !== 'undefined') {
    console.error('[AQ_MUSIC] 曲谱加载失败：' + loadIssues.join('；'));
  }

  function getValidation() {
    const issues = loadIssues.slice();
    const names = new Set();
    TRACK_KEYS.forEach(id => {
      const t = tracks[id];
      if (!t) {
        issues.push('缺少可播放曲目：' + id);
        return;
      }
      if (!t.name) issues.push(id + ' 缺少曲名');
      if (names.has(t.name)) issues.push('曲名重复：' + t.name);
      names.add(t.name);
      if (t.bars.length < 8) issues.push(id + ' 的小节数过少');
      if (new Set(t.form).size < 2) issues.push(id + ' 曲式没有对比段');
      if (t.totalBars !== t.bars.length) issues.push(id + ' 小节计数错误');
      t.bars.forEach((bar, idx) => {
        const where = id + ' 第 ' + (idx + 1) + ' 小节';
        if (!bar.chord || !bar.chord.intervals || !bar.chord.intervals.length) issues.push(where + ' 和弦无效');
        if (!(bar.arp in ARP_PATTERNS)) issues.push(where + ' 琶音型不存在');
        if (!BASS_PATTERNS[bar.bass]) issues.push(where + ' 贝斯型不存在');
        if (!DRUM_PATTERNS[bar.drums]) issues.push(where + ' 鼓型不存在');
        if (bar.arp in ARP_PATTERNS && ARP_PATTERNS[bar.arp]) {
          ARP_PATTERNS[bar.arp].steps.forEach(step => {
            if (step >= t.stepsPerBar) issues.push(where + ' 琶音越界');
          });
        }
        if (bar.melody) {
          bar.melody.forEach(ev => {
            if (!Number.isInteger(ev.midi) || ev.midi < 36 || ev.midi > 96) issues.push(where + ' 旋律音高越界');
            if (ev.step < 0 || ev.step + ev.len > t.stepsPerBar) issues.push(where + ' 旋律越界');
          });
        }
      });
    });
    return issues;
  }

  function listTracks() {
    return TRACK_KEYS.filter(id => tracks[id]).map(id => {
      const t = tracks[id];
      return {
        id,
        name: t.name,
        sceneLabel: t.sceneLabel,
        blurb: t.blurb,
        bpm: t.bpm,
        meter: t.meter,
        bars: t.totalBars,
        melodyNotes: t.melodyNoteCount,
        duration: Math.round(t.duration * 10) / 10
      };
    });
  }

  // ---------------------------------------------------------------------------
  // 运行状态与音频图
  // ---------------------------------------------------------------------------

  const playback = {
    enabled: true,
    volume: 0.55,
    sfxVolume: 0.65,
    desired: 'title',
    ctx: null,
    graph: null,
    current: null,
    pending: null,
    seq: 0
  };

  function isPageHidden() {
    return hasDocument && !!document.hidden;
  }

  function resolveTrackKey(key) {
    if (key && tracks[key]) return key;
    if (tracks.title) return 'title';
    return TRACK_KEYS.find(id => tracks[id]) || null;
  }

  function makeNoiseBuffer(ctx) {
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function makeImpulse(ctx) {
    const seconds = 2.3;
    const len = Math.max(1, Math.floor(ctx.sampleRate * seconds));
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3.1);
      }
    }
    return buf;
  }

  function holdParam(param, now) {
    try {
      if (typeof param.cancelAndHoldAtTime === 'function') {
        param.cancelAndHoldAtTime(now);
        return;
      }
    } catch (err) { /* 旧浏览器回退 */ }
    const current = Number(param.value) || 0;
    param.cancelScheduledValues(now);
    param.setValueAtTime(current, now);
  }

  function rampParam(param, target, now, seconds) {
    holdParam(param, now);
    param.linearRampToValueAtTime(target, now + Math.max(0.005, seconds));
  }

  function ensureContext() {
    if (playback.ctx) return playback.ctx;
    if (!AudioCtor) return null;
    try {
      const ctx = new AudioCtor();
      const graph = {};
      graph.musicFade = ctx.createGain();
      graph.musicFade.gain.value = 0.0001;
      graph.musicVol = ctx.createGain();
      graph.musicVol.gain.value = volumeToGain(playback.volume);
      graph.sfxVol = ctx.createGain();
      graph.sfxVol.gain.value = volumeToGain(playback.sfxVolume);

      graph.sum = ctx.createGain();
      graph.sum.gain.value = 1;
      graph.compressor = ctx.createDynamicsCompressor();
      graph.compressor.threshold.value = -15;
      graph.compressor.knee.value = 18;
      graph.compressor.ratio.value = 3.2;
      graph.compressor.attack.value = 0.006;
      graph.compressor.release.value = 0.2;
      graph.master = ctx.createGain();
      graph.master.gain.value = MASTER_GAIN;
      graph.analyser = ctx.createAnalyser();
      graph.analyser.fftSize = 256;
      graph.analyser.smoothingTimeConstant = 0.3;
      graph.levelBuf = new Float32Array(graph.analyser.fftSize);

      graph.musicFade.connect(graph.musicVol);
      graph.musicVol.connect(graph.sum);
      graph.sfxVol.connect(graph.sum);
      graph.sum.connect(graph.compressor);
      graph.compressor.connect(graph.master);
      graph.master.connect(graph.analyser);
      graph.analyser.connect(ctx.destination);

      graph.reverb = ctx.createConvolver();
      graph.reverb.buffer = makeImpulse(ctx);
      graph.reverb.connect(graph.musicFade);
      graph.noise = makeNoiseBuffer(ctx);

      playback.ctx = ctx;
      playback.graph = graph;

      try {
        ctx.addEventListener('statechange', () => {
          if (ctx.state === 'running' && !isPageHidden()) refreshPlayback();
        });
      } catch (err) { /* 忽略 */ }

      return ctx;
    } catch (err) {
      return null;
    }
  }

  // ---------------------------------------------------------------------------
  // 实时合成音色
  // ---------------------------------------------------------------------------

  function connectOut(session, node) {
    node.connect(session.dry);
    node.connect(session.wet);
  }

  function addSource(session, src, when, stopAt, offset) {
    session.sources.add(src);
    src.onended = function () {
      session.sources.delete(src);
      try { src.disconnect(); } catch (err) { /* 忽略 */ }
    };
    try {
      if (offset != null) src.start(when, offset);
      else src.start(when);
    } catch (err) {
      session.sources.delete(src);
      return;
    }
    try { src.stop(stopAt); } catch (err) { /* 忽略重复 stop */ }
  }

  function adsr(gainParam, when, dur, peak, attack, decay, sustain, release) {
    const a = Math.min(Math.max(0.005, attack), Math.max(0.005, dur * 0.5));
    const tA = when + a;
    const tD = Math.min(when + a + Math.max(0.001, decay), when + dur);
    const sustainLevel = Math.max(0.0001, peak * sustain);
    gainParam.setValueAtTime(0.0001, when);
    gainParam.linearRampToValueAtTime(Math.max(0.0001, peak), tA);
    gainParam.linearRampToValueAtTime(sustainLevel, tD);
    gainParam.setValueAtTime(sustainLevel, when + dur);
    gainParam.exponentialRampToValueAtTime(0.0001, when + dur + release);
  }

  function addVibrato(session, oscs, when, stopAt, rate, depthCents, delay) {
    if (!depthCents || !oscs.length) return;
    const ctx = playback.ctx;
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = rate;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(0.0001, when);
    depth.gain.linearRampToValueAtTime(depthCents, when + Math.max(0.02, delay || 0.12));
    lfo.connect(depth);
    oscs.forEach(osc => depth.connect(osc.detune));
    addSource(session, lfo, when, stopAt);
  }

  function playPad(session, midi, when, dur, vel, variant) {
    const ctx = playback.ctx;
    const cfg = PAD_VARIANTS[variant] || PAD_VARIANTS.warm;
    const freq = midiToFreq(midi);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cfg.cutoff;
    filter.Q.value = 0.55;
    const amp = ctx.createGain();
    filter.connect(amp);
    connectOut(session, amp);

    const stopAt = when + dur + cfg.release + 0.08;
    const oscs = [];
    cfg.oscs.forEach(def => {
      const osc = ctx.createOscillator();
      osc.type = def[0];
      osc.frequency.value = freq;
      osc.detune.value = def[2];
      const g = ctx.createGain();
      g.gain.value = def[1];
      osc.connect(g).connect(filter);
      addSource(session, osc, when, stopAt);
      oscs.push(osc);
    });
    adsr(amp.gain, when, dur, vel, cfg.attack, cfg.decay, cfg.sustain, cfg.release);
    if (cfg.vib) addVibrato(session, oscs, when, stopAt, cfg.vib.rate, cfg.vib.depth, 0.25);
  }

  function playLead(session, midi, when, dur, vel, variant) {
    const ctx = playback.ctx;
    const cfg = LEAD_VARIANTS[variant] || LEAD_VARIANTS.flute;
    const freq = midiToFreq(midi);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.65;
    if (cfg.cutoffStart != null) {
      filter.frequency.setValueAtTime(cfg.cutoffStart, when);
      filter.frequency.linearRampToValueAtTime(cfg.cutoff, when + (cfg.cutoffTime || 0.1));
    } else {
      filter.frequency.value = cfg.cutoff;
    }
    const amp = ctx.createGain();
    filter.connect(amp);
    connectOut(session, amp);

    const stopAt = when + dur + cfg.release + 0.07;
    const oscs = [];
    cfg.oscs.forEach(def => {
      const osc = ctx.createOscillator();
      osc.type = def[0];
      osc.frequency.value = freq * (def[3] || 1);
      osc.detune.value = def[2];
      const g = ctx.createGain();
      g.gain.value = def[1];
      osc.connect(g).connect(filter);
      addSource(session, osc, when, stopAt);
      oscs.push(osc);
    });
    adsr(amp.gain, when, dur, vel, cfg.attack, cfg.decay, cfg.sustain, cfg.release);
    if (cfg.vib) addVibrato(session, oscs, when, stopAt, cfg.vib.rate, cfg.vib.depth, 0.14);
  }

  function playStruck(session, midi, when, dur, vel, kind) {
    const ctx = playback.ctx;
    const freq = midiToFreq(midi);
    let decay, filterFreq, partials, attack;
    if (kind === 'bell') {
      decay = Math.max(0.6, Math.min(2.3, dur * 2.05));
      filterFreq = 6200;
      attack = 0.005;
      partials = [['sine', 1, 0.68], ['sine', 2, 0.26], ['sine', 3.01, 0.1], ['sine', 4.17, 0.045]];
    } else {
      decay = Math.max(0.3, Math.min(1.25, dur * 1.9));
      filterFreq = 4800;
      attack = 0.006;
      partials = [['sine', 1, 0.68], ['triangle', 1, 0.33], ['sine', 4, 0.09]];
    }
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq;
    const amp = ctx.createGain();
    filter.connect(amp);
    connectOut(session, amp);

    partials.forEach(def => {
      const osc = ctx.createOscillator();
      osc.type = def[0];
      osc.frequency.value = freq * def[1];
      osc.detune.value = def[1] === 1 ? (kind === 'bell' ? 0 : 3) : 0;
      const g = ctx.createGain();
      g.gain.value = def[2];
      osc.connect(g).connect(filter);
      addSource(session, osc, when, when + decay + 0.08);
    });
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(vel, when + attack);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + decay);
  }

  function playPluck(session, midi, when, dur, vel) {
    const ctx = playback.ctx;
    const freq = midiToFreq(midi);
    const decay = Math.max(0.26, Math.min(1.3, dur * 2.0));
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.8;
    filter.frequency.setValueAtTime(2700, when);
    filter.frequency.exponentialRampToValueAtTime(780, when + Math.min(0.3, decay * 0.6));
    const amp = ctx.createGain();
    filter.connect(amp);
    connectOut(session, amp);
    [['triangle', 1, 0.62, 0], ['sawtooth', 1, 0.26, 4]].forEach(def => {
      const osc = ctx.createOscillator();
      osc.type = def[0];
      osc.frequency.value = freq;
      osc.detune.value = def[3];
      const g = ctx.createGain();
      g.gain.value = def[2];
      osc.connect(g).connect(filter);
      addSource(session, osc, when, when + decay + 0.08);
    });
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(vel, when + 0.005);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + decay);
  }

  function playPulse(session, midi, when, dur, vel) {
    const ctx = playback.ctx;
    const freq = midiToFreq(midi);
    const decay = Math.max(0.075, Math.min(0.24, dur * 1.4 + 0.04));
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1900;
    filter.Q.value = 0.7;
    const amp = ctx.createGain();
    filter.connect(amp);
    connectOut(session, amp);
    [['square', 0.2, -5], ['sawtooth', 0.38, 5]].forEach(def => {
      const osc = ctx.createOscillator();
      osc.type = def[0];
      osc.frequency.value = freq;
      osc.detune.value = def[2];
      const g = ctx.createGain();
      g.gain.value = def[1];
      osc.connect(g).connect(filter);
      addSource(session, osc, when, when + decay + 0.06);
    });
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.linearRampToValueAtTime(vel, when + 0.004);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + decay);
  }

  function playBass(session, midi, when, dur, vel, short) {
    const ctx = playback.ctx;
    const freq = midiToFreq(midi);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = short ? 520 : 650;
    filter.Q.value = 0.75;
    const amp = ctx.createGain();
    filter.connect(amp);
    connectOut(session, amp);
    [['triangle', 0.68, 0], ['sine', 0.34, 0], ['sawtooth', 0.12, -4]].forEach(def => {
      const osc = ctx.createOscillator();
      osc.type = def[0];
      osc.frequency.value = freq;
      osc.detune.value = def[2];
      const g = ctx.createGain();
      g.gain.value = def[1];
      osc.connect(g).connect(filter);
      addSource(session, osc, when, when + dur + (short ? 0.12 : 0.22));
    });
    if (short) {
      adsr(amp.gain, when, dur, vel, 0.008, 0.09, 0.45, 0.08);
    } else {
      adsr(amp.gain, when, dur, vel, 0.018, 0.12, 0.76, 0.16);
    }
  }

  // --- 鼓与打击乐 -------------------------------------------------------------

  const DRUM_LEVELS = {
    kick: 0.42, snare: 0.19, ghost: 0.07, hat: 0.04, openhat: 0.055,
    shaker: 0.026, tamb: 0.03, rim: 0.065, tom: 0.18, crash: 0.105
  };

  function noiseHit(session, when, duration, filterType, freq, q, peak, attack, decay, vel) {
    const ctx = playback.ctx;
    const out = ctx.createGain();
    out.gain.value = vel;
    connectOut(session, out);
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(peak, when + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, when + attack + decay);
    const src = ctx.createBufferSource();
    src.buffer = playback.graph.noise;
    src.loop = true;
    src.connect(filter).connect(env).connect(out);
    addSource(session, src, when, when + attack + decay + 0.04, Math.random() * 1.1);
    return out;
  }

  function playKick(session, when, vel) {
    const ctx = playback.ctx;
    const out = ctx.createGain();
    out.gain.value = vel;
    connectOut(session, out);
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, when);
    osc.frequency.exponentialRampToValueAtTime(46, when + 0.12);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(1, when + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, when + 0.27);
    osc.connect(env).connect(out);
    addSource(session, osc, when, when + 0.31);
    noiseHit(session, when, 0.001, 'highpass', 1300, 0.7, 0.16, 0.002, 0.028, vel);
  }

  function playSnare(session, when, vel) {
    const ctx = playback.ctx;
    const out = ctx.createGain();
    out.gain.value = vel;
    connectOut(session, out);
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 1900;
    band.Q.value = 0.55;
    const noiseEnv = ctx.createGain();
    noiseEnv.gain.setValueAtTime(0.0001, when);
    noiseEnv.gain.linearRampToValueAtTime(0.72, when + 0.002);
    noiseEnv.gain.exponentialRampToValueAtTime(0.0001, when + 0.152);
    const noise = ctx.createBufferSource();
    noise.buffer = playback.graph.noise;
    noise.loop = true;
    noise.connect(band).connect(noiseEnv).connect(out);
    addSource(session, noise, when, when + 0.19, Math.random() * 1.1);
    const body = ctx.createOscillator();
    body.type = 'triangle';
    body.frequency.setValueAtTime(185, when);
    body.frequency.exponentialRampToValueAtTime(135, when + 0.06);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(0.48, when + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, when + 0.11);
    body.connect(env).connect(out);
    addSource(session, body, when, when + 0.14);
  }

  function playHat(session, when, vel, open) {
    const ctx = playback.ctx;
    const out = ctx.createGain();
    out.gain.value = vel;
    connectOut(session, out);
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = open ? 6200 : 7600;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(0.75, when + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, when + (open ? 0.16 : 0.045));
    const src = ctx.createBufferSource();
    src.buffer = playback.graph.noise;
    src.loop = true;
    src.connect(filter).connect(env).connect(out);
    addSource(session, src, when, when + (open ? 0.19 : 0.075), Math.random() * 1.1);
  }

  function playShaker(session, when, vel) {
    noiseHit(session, when, 0.001, 'bandpass', 6300, 0.9, 0.7, 0.018, 0.065, vel);
  }

  function playTamb(session, when, vel) {
    noiseHit(session, when, 0.001, 'highpass', 4300, 0.7, 0.55, 0.006, 0.14, vel);
  }

  function playRim(session, when, vel) {
    const ctx = playback.ctx;
    const out = ctx.createGain();
    out.gain.value = vel;
    connectOut(session, out);
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1550, when);
    osc.frequency.exponentialRampToValueAtTime(980, when + 0.035);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(1, when + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, when + 0.055);
    osc.connect(env).connect(out);
    addSource(session, osc, when, when + 0.08);
  }

  function playTom(session, when, vel) {
    const ctx = playback.ctx;
    const out = ctx.createGain();
    out.gain.value = vel;
    connectOut(session, out);
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(175, when);
    osc.frequency.exponentialRampToValueAtTime(92, when + 0.12);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(1, when + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, when + 0.26);
    osc.connect(env).connect(out);
    addSource(session, osc, when, when + 0.3);
  }

  function playCrash(session, when, vel) {
    noiseHit(session, when, 0.001, 'highpass', 4600, 0.7, 0.8, 0.012, 1.35, vel);
  }

  function triggerDrum(session, inst, when, level) {
    const vel = level * (DRUM_LEVELS[inst] || 0);
    if (vel <= 0) return;
    if (inst === 'kick') playKick(session, when, vel);
    else if (inst === 'snare') playSnare(session, when, vel);
    else if (inst === 'ghost') playSnare(session, when, vel);
    else if (inst === 'hat') playHat(session, when, vel, false);
    else if (inst === 'openhat') playHat(session, when, vel, true);
    else if (inst === 'shaker') playShaker(session, when, vel);
    else if (inst === 'tamb') playTamb(session, when, vel);
    else if (inst === 'rim') playRim(session, when, vel);
    else if (inst === 'tom') playTom(session, when, vel);
    else if (inst === 'crash') playCrash(session, when, vel);
  }

  // ---------------------------------------------------------------------------
  // 编曲调度：每小节按谱面把声部排入 Web Audio 时间线
  // ---------------------------------------------------------------------------

  function bassNoteMidi(chord, degree, bassMidi) {
    if (degree === 0) return bassMidi;
    let semis;
    if (degree === 3) semis = 12;
    else semis = chord.intervals[Math.min(degree, chord.intervals.length - 1)];
    const pc = (chord.rootPc + semis) % 12;
    let midi = bassMidi + ((pc - (bassMidi % 12) + 12) % 12);
    if (midi < bassMidi + 2) midi += 12;
    return midi;
  }

  function scheduleBar(session, bar, when) {
    const track = session.track;
    const stepDur = track.stepDur;
    const stepsPerBar = track.stepsPerBar;
    const mix = track.mix;

    // 铺底和弦
    if (bar.pad) {
      const padVel = mix.pad / Math.sqrt(Math.max(1, bar.padNotes.length));
      bar.padNotes.forEach(midi => {
        playPad(session, midi, when, Math.max(0.15, stepsPerBar * stepDur * 0.985), padVel, track.padPatch);
      });
    }

    // 贝斯
    const bassPattern = BASS_PATTERNS[bar.bass] || [];
    const bassMidi = lowMidiForPc(bar.chord.bassPc, 36);
    bassPattern.forEach(note => {
      if (note.step >= stepsPerBar) return;
      const midi = bassNoteMidi(bar.chord, note.deg, bassMidi);
      const durSec = Math.max(0.04, note.len * stepDur * 0.9);
      playBass(session, midi, when + note.step * stepDur, durSec, mix.bass, note.len <= 2);
    });

    // 琶音
    const arp = ARP_PATTERNS[bar.arp];
    if (arp) {
      const arpDuration = Math.max(0.14, stepDur * 2.8);
      arp.steps.forEach((step, idx) => {
        if (step >= stepsPerBar) return;
        const poolIdx = arp.notes[idx % arp.notes.length] % bar.arpPool.length;
        const midi = bar.arpPool[poolIdx];
        const accent = step % 4 === 0 ? 1 : (step % 2 === 0 ? 0.82 : 0.68);
        const vel = mix.arp * accent;
        const at = when + step * stepDur;
        if (track.arpPatch === 'bell') playStruck(session, midi, at, arpDuration, vel, 'bell');
        else if (track.arpPatch === 'mallet') playStruck(session, midi, at, arpDuration, vel, 'mallet');
        else if (track.arpPatch === 'pulse') playPulse(session, midi, at, arpDuration, vel);
        else playPluck(session, midi, at, arpDuration, vel);
      });
    }

    // 主奏旋律
    if (bar.melody) {
      bar.melody.forEach(ev => {
        const durSec = Math.max(0.08, ev.len * stepDur * 0.95);
        const vel = mix.lead * (ev.len >= 4 ? 1 : 0.94);
        if (track.leadPatch === 'mallet') playStruck(session, ev.midi, when + ev.step * stepDur, durSec, vel, 'mallet');
        else playLead(session, ev.midi, when + ev.step * stepDur, durSec, vel, track.leadPatch);
      });
    }

    // 鼓组
    const drum = DRUM_PATTERNS[bar.drums] || DRUM_PATTERNS.none;
    const drumLevel = mix.drums * drum.level;
    Object.keys(drum.insts).forEach(inst => {
      drum.insts[inst].forEach(step => {
        if (step >= stepsPerBar) return;
        triggerDrum(session, inst, when + step * stepDur, drumLevel);
      });
    });
  }

  function pumpSession(session) {
    if (!session || session.disposed || playback.current !== session) return;
    const ctx = playback.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (session.nextBarTime < now - 0.25) {
      // 定时器被浏览器短暂节流时，跳过已经错过的完整小节，避免一瞬间补播。
      while (session.nextBarTime < now - 0.02) {
        session.nextBarTime += session.track.barDur;
        session.barIndex = (session.barIndex + 1) % session.track.bars.length;
      }
    }
    while (session.nextBarTime < now + LOOKAHEAD_SECONDS) {
      const bar = session.track.bars[session.barIndex];
      scheduleBar(session, bar, session.nextBarTime);
      session.barIndex = (session.barIndex + 1) % session.track.bars.length;
      session.nextBarTime += session.track.barDur;
    }
  }

  function startSession(key, fadeIn) {
    const ctx = playback.ctx;
    const track = tracks[key];
    if (!ctx || !track || ctx.state !== 'running') return null;
    const now = ctx.currentTime;
    const dry = ctx.createGain();
    dry.gain.value = 1;
    dry.connect(playback.graph.musicFade);
    const wet = ctx.createGain();
    wet.gain.value = track.reverb;
    wet.connect(playback.graph.reverb);

    const session = {
      key,
      track,
      dry,
      wet,
      sources: new Set(),
      timer: null,
      nextBarTime: now + 0.07,
      barIndex: 0,
      disposed: false
    };
    playback.current = session;
    rampParam(playback.graph.musicFade.gain, 1, now, fadeIn == null ? 0.32 : fadeIn);
    pumpSession(session);
    session.timer = setInterval(() => pumpSession(session), TICK_MS);
    return session;
  }

  function stopSession(session, fade) {
    if (!session || session.disposed) return;
    session.disposed = true;
    if (session.timer) clearInterval(session.timer);
    session.timer = null;
    const ctx = playback.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const fadeSec = Math.max(0.03, fade == null ? FADE_SECONDS : fade);
    const end = now + fadeSec;
    if (playback.graph) rampParam(playback.graph.musicFade.gain, 0.0001, now, fadeSec);
    session.sources.forEach(src => {
      try { src.stop(end + 0.04); } catch (err) { /* 已经结束 */ }
    });
    const dry = session.dry;
    const wet = session.wet;
    setTimeout(() => {
      try { dry.disconnect(); } catch (err) { /* 忽略 */ }
      try { wet.disconnect(); } catch (err) { /* 忽略 */ }
    }, Math.round((fadeSec + 0.35) * 1000));
  }

  function cancelPendingSwitch() {
    if (!playback.pending) return;
    clearTimeout(playback.pending.timer);
    playback.pending = null;
  }

  function refreshPlayback() {
    if (isPageHidden()) return;
    if (!playback.enabled) {
      cancelPendingSwitch();
      if (playback.current) {
        stopSession(playback.current, 0.2);
        playback.current = null;
      }
      return;
    }
    const ctx = playback.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const key = resolveTrackKey(playback.desired);
    if (!key) return;
    if (playback.pending) {
      if (playback.pending.key === key) return;
      cancelPendingSwitch();
    }
    if (playback.current && playback.current.key === key) return;

    if (playback.current) {
      stopSession(playback.current, FADE_SECONDS);
      playback.current = null;
      const token = ++playback.seq;
      const timer = setTimeout(() => {
        if (!playback.pending || playback.pending.token !== token) return;
        playback.pending = null;
        if (isPageHidden() || !playback.enabled || !playback.ctx || playback.ctx.state !== 'running') return;
        const nextKey = resolveTrackKey(playback.desired);
        if (nextKey !== key) {
          refreshPlayback();
          return;
        }
        startSession(nextKey, 0.26);
      }, Math.round(FADE_SECONDS * 1000) + 35);
      playback.pending = { key, token, timer };
      return;
    }
    startSession(key, 0.38);
  }

  function setScene(scene) {
    if (!tracks[scene]) return;
    if (playback.desired === scene) return;
    playback.desired = scene;
    refreshPlayback();
  }

  function unlock() {
    if (!playback.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;
    if (ctx.state === 'running') {
      refreshPlayback();
      return;
    }
    try {
      const p = ctx.resume();
      if (p && typeof p.then === 'function') p.then(() => refreshPlayback(), () => {});
    } catch (err) { /* 自动播放策略会拦住，下一次点击再试 */ }
  }

  function configure(opts) {
    if (!opts || typeof opts !== 'object') return;
    const prevEnabled = playback.enabled;
    if (typeof opts.enabled === 'boolean') playback.enabled = opts.enabled;
    if (opts.volume != null) playback.volume = clamp(opts.volume, 0, 1);
    if (opts.sfxVolume != null) playback.sfxVolume = clamp(opts.sfxVolume, 0, 1);
    if (playback.ctx && playback.graph) {
      const now = playback.ctx.currentTime;
      rampParam(playback.graph.musicVol.gain, volumeToGain(playback.volume), now, 0.08);
      rampParam(playback.graph.sfxVol.gain, volumeToGain(playback.sfxVolume), now, 0.08);
    }
    if (!playback.enabled) {
      refreshPlayback();
      return;
    }
    if (!prevEnabled) {
      unlock();
      return;
    }
    if (playback.ctx && playback.ctx.state === 'running') refreshPlayback();
  }

  // ---------------------------------------------------------------------------
  // 短音效（沿用原作的合成“哒 / 叮 / 胜负”提示音，只改为共用同一个 AudioContext）
  // ---------------------------------------------------------------------------

  const SFX_TONES = {
    click: [[520, 0, 0.05, 'triangle', 0.025]],
    confirm: [[523, 0, 0.08, 'triangle', 0.035], [784, 0.07, 0.12, 'triangle', 0.035]],
    hit: [[150, 0, 0.08, 'square', 0.022]],
    super: [[330, 0, 0.08, 'sawtooth', 0.025], [660, 0.06, 0.16, 'triangle', 0.03]],
    heal: [[660, 0, 0.1, 'sine', 0.03], [880, 0.08, 0.15, 'sine', 0.025]],
    upgrade: [[523, 0, 0.07, 'triangle', 0.03], [659, 0.07, 0.07, 'triangle', 0.03], [784, 0.14, 0.14, 'triangle', 0.035]],
    win: [[523, 0, 0.1, 'triangle', 0.035], [659, 0.1, 0.1, 'triangle', 0.035], [784, 0.2, 0.12, 'triangle', 0.04], [1047, 0.33, 0.28, 'triangle', 0.04]],
    lose: [[392, 0, 0.14, 'sine', 0.03], [330, 0.14, 0.16, 'sine', 0.03], [262, 0.3, 0.3, 'sine', 0.03]],
    coin: [[880, 0, 0.06, 'square', 0.025], [1320, 0.06, 0.09, 'square', 0.02]]
  };

  function playSfxTones(kind) {
    const ctx = playback.ctx;
    if (!ctx || !playback.graph || ctx.state !== 'running') return;
    const tones = SFX_TONES[kind] || [];
    if (!tones.length) return;
    const now = ctx.currentTime + 0.005;
    tones.forEach(t => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = t[3];
        osc.frequency.setValueAtTime(t[0], now + t[1]);
        gain.gain.setValueAtTime(0.0001, now + t[1]);
        gain.gain.exponentialRampToValueAtTime(t[4], now + t[1] + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + t[1] + t[2]);
        osc.connect(gain).connect(playback.graph.sfxVol);
        osc.start(now + t[1]);
        osc.stop(now + t[1] + t[2] + 0.02);
      } catch (err) { /* 忽略单个音效失败 */ }
    });
  }

  function sfx(kind) {
    if (!AudioCtor) return;
    const ctx = ensureContext();
    if (!ctx) return;
    if (ctx.state !== 'running') {
      try {
        const p = ctx.resume();
        if (p && typeof p.then === 'function') p.then(() => playSfxTones(kind), () => {});
      } catch (err) { /* 忽略 */ }
      return;
    }
    playSfxTones(kind);
  }

  function getLevel() {
    if (!playback.graph || !playback.ctx || playback.ctx.state !== 'running') return 0;
    try {
      const analyser = playback.graph.analyser;
      const buf = playback.graph.levelBuf;
      if (typeof analyser.getFloatTimeDomainData === 'function') {
        analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        return Math.sqrt(sum / buf.length);
      }
    } catch (err) { /* 忽略 */ }
    return 0;
  }

  function getState() {
    const current = playback.current;
    return {
      supported: !!AudioCtor,
      enabled: playback.enabled,
      contextState: playback.ctx ? playback.ctx.state : 'none',
      scene: playback.desired,
      currentKey: current ? current.key : null,
      currentTrackName: current ? current.track.name : '',
      trackName: current ? current.track.name : '',
      switching: !!playback.pending,
      switchingTo: playback.pending ? playback.pending.key : null,
      playing: !!(current && current.timer),
      volume: playback.volume,
      sfxVolume: playback.sfxVolume,
      level: getLevel()
    };
  }

  // ---------------------------------------------------------------------------
  // 导出与浏览器事件
  // ---------------------------------------------------------------------------

  const api = {
    listTracks,
    setScene,
    configure,
    unlock,
    sfx,
    getState,
    getValidation
  };

  if (hasWindow) {
    window.AQ_MUSIC = api;
    window.addEventListener('pointerdown', function () {
      if (playback.enabled) unlock();
    }, true);
    window.addEventListener('keydown', function () {
      if (playback.enabled) unlock();
    }, true);
    if (hasDocument) {
      document.addEventListener('visibilitychange', function () {
        const ctx = playback.ctx;
        if (!ctx) return;
        if (document.hidden) {
          try { ctx.suspend(); } catch (err) { /* 忽略 */ }
        } else {
          try {
            const p = ctx.resume();
            if (p && typeof p.then === 'function') p.then(() => {
              refreshPlayback();
              if (playback.current) pumpSession(playback.current);
            }, () => {});
          } catch (err) { /* 忽略 */ }
        }
      });
    }
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
