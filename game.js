/* ============================================================================
 * CALLIGRAPHY CENTRIFUGE (G0906)
 * Complete 2D Physics Puzzle Game — HTML5 Canvas + CSS + Vanilla JavaScript
 * ========================================================================== */

(() => {
  'use strict';

  // ----------------------------- CONSTANTS ----------------------------------
  const CANVAS_W = 780;
  const CANVAS_H = 620;
  const CX = CANVAS_W / 2;
  const CY = CANVAS_H / 2;
  const CAULDRON_R = 62;
  const ROTOR_R = 114;
  const TRACK_START_R = 66;
  const TRACK_LAUNCH_R = 110;
  const COLLECTOR_R = 248;
  const COLLECTOR_THICKNESS = 26;
  const SPILL_R = 180;
  const SPILL_RADIUS = 26;
  const STORAGE_KEY = 'calligraphy_centrifuge_g0906_save_v1';

  const GAME_STATES = {
    MENU: 'MENU',
    LEVEL_SELECT: 'LEVEL_SELECT',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    LEVEL_COMPLETE: 'LEVEL_COMPLETE',
    GAME_OVER: 'GAME_OVER',
    VICTORY: 'VICTORY',
  };

  const ORE_TYPES = {
    jade: {
      id: 'jade',
      name: 'Jade',
      glyph: '翠',
      color: '#25805c',
      rimColor: '#154e37',
      glow: '#78dfb3',
      radius: 9.5,
      weight: 0.75,
      weightLabel: 'Light',
      releaseOmega: 2.2,
      launchSpeed: 285,
      airDrag: 0.14,
      tangentScale: 0.16,
      points: 120,
    },
    amber: {
      id: 'amber',
      name: 'Amber',
      glyph: '琥',
      color: '#d48019',
      rimColor: '#7a4508',
      glow: '#fad07a',
      radius: 10.5,
      weight: 0.92,
      weightLabel: 'Med-Lt',
      releaseOmega: 2.4,
      launchSpeed: 295,
      airDrag: 0.11,
      tangentScale: 0.13,
      points: 140,
    },
    cinnabar: {
      id: 'cinnabar',
      name: 'Cinnabar',
      glyph: '朱',
      color: '#c23325',
      rimColor: '#6d170f',
      glow: '#f4877c',
      radius: 11.5,
      weight: 1.05,
      weightLabel: 'Medium',
      releaseOmega: 2.55,
      launchSpeed: 305,
      airDrag: 0.08,
      tangentScale: 0.11,
      points: 150,
    },
    cobalt: {
      id: 'cobalt',
      name: 'Cobalt',
      glyph: '青',
      color: '#245a96',
      rimColor: '#123156',
      glow: '#7cb7f4',
      radius: 13,
      weight: 1.45,
      weightLabel: 'Heavy',
      releaseOmega: 3.15,
      launchSpeed: 340,
      airDrag: 0.05,
      tangentScale: 0.08,
      points: 200,
    },
    obsidian: {
      id: 'obsidian',
      name: 'Obsidian',
      glyph: '墨',
      color: '#342c44',
      rimColor: '#15101f',
      glow: '#a997d4',
      radius: 14.5,
      weight: 1.8,
      weightLabel: 'X-Heavy',
      releaseOmega: 3.85,
      launchSpeed: 375,
      airDrag: 0.03,
      tangentScale: 0.06,
      points: 260,
    },
  };

  // Structured Five-Level Configuration
  const LEVELS = [
    {
      id: 1,
      title: 'The First Spin',
      difficulty: 'Easy',
      description:
        'Learn clockwise and anticlockwise control. Spin steadily to send Cinnabar and Jade into the outer ring.',
      objectiveHint:
        'Hold A/D or ←/→ to spin. Centrifugal force pushes ores outward into their matching half of the outer ring.',
      tutorial:
        'Tip: Spin gently (<1.8 rad/s) to aim, then hold spin to fling the primed ore into its matching color arc!',
      timeLimit: 120,
      maxSeals: 5,
      nozzleCount: 1,
      maxNormalOmega: 3.35,
      dashOmega: 5.1,
      battery1Drain: 2.5,
      battery1Recharge: 22,
      battery2Drain: 18,
      battery2Recharge: 18,
      unifiedOuterRing: true,
      ores: ['cinnabar', 'jade', 'cinnabar', 'jade', 'cinnabar', 'jade'],
      finalSequenceOres: [],
      collectors: [
        {
          id: 'c1',
          label: 'Cinnabar Arc',
          accepts: ['cinnabar'],
          baseAngle: 0,
          span: deg(124),
          orbitSpeed: 0,
          color: '#c23325',
        },
        {
          id: 'c2',
          label: 'Jade Arc',
          accepts: ['jade'],
          baseAngle: Math.PI,
          span: deg(124),
          orbitSpeed: 0,
          color: '#25805c',
        },
      ],
      inkSpills: [],
      blockers: [],
      starThresholds: { two: 950, three: 1250 },
    },
    {
      id: 2,
      title: 'Ink and Alignment',
      difficulty: 'Easy–Medium',
      description:
        'Three ore types, two dedicated collector rings, cycling ink spills, and dual-battery awareness.',
      objectiveHint:
        'Match Warm ores (Cinnabar & Amber) to the Solar Ring and Jade to the Verdant Ring. Avoid wet ink spills!',
      tutorial:
        'Watch pulsing ink rings before spills activate. Pause spinning briefly whenever idle to recharge both batteries!',
      timeLimit: 110,
      maxSeals: 5,
      nozzleCount: 1,
      maxNormalOmega: 3.45,
      dashOmega: 5.25,
      battery1Drain: 7.5,
      battery1Recharge: 16,
      battery2Drain: 26,
      battery2Recharge: 13.5,
      unifiedOuterRing: false,
      ores: ['cinnabar', 'jade', 'amber', 'cinnabar', 'jade', 'amber', 'cinnabar', 'jade'],
      finalSequenceOres: [],
      collectors: [
        {
          id: 'c1',
          label: 'Solar Ring',
          accepts: ['cinnabar', 'amber'],
          baseAngle: deg(-36),
          span: deg(88),
          orbitSpeed: 0,
          color: '#c95c22',
        },
        {
          id: 'c2',
          label: 'Verdant Ring',
          accepts: ['jade'],
          baseAngle: deg(144),
          span: deg(88),
          orbitSpeed: 0,
          color: '#25805c',
        },
      ],
      inkSpills: [
        { angle: deg(-36), radius: SPILL_R, dry: 4.5, warn: 1.8, active: 2.7, offset: 0.8 },
        { angle: deg(144), radius: SPILL_R, dry: 4.5, warn: 1.8, active: 2.7, offset: 5.1 },
      ],
      blockers: [],
      starThresholds: { two: 1350, three: 1750 },
    },
    {
      id: 3,
      title: 'The Double Centrifuge',
      difficulty: 'Medium',
      description:
        'Twin split-lane nozzles, heavy Cobalt ore, and Spacebar high-speed dashes amid cycling ink hazards.',
      objectiveHint:
        'Operate both opposing lanes! Press SPACE for a High-Speed Dash to launch heavy Cobalt ores through open gaps.',
      tutorial:
        'Twin Nozzles! Light/Medium ores launch earlier; Heavy Cobalt needs top RPM or a SPACE High-Speed Dash.',
      timeLimit: 105,
      maxSeals: 4,
      nozzleCount: 2,
      maxNormalOmega: 3.5,
      dashOmega: 5.5,
      battery1Drain: 10,
      battery1Recharge: 14,
      battery2Drain: 29,
      battery2Recharge: 11.5,
      unifiedOuterRing: false,
      ores: ['jade', 'cinnabar', 'cobalt', 'jade', 'cinnabar', 'cobalt', 'jade', 'cinnabar', 'cobalt', 'cinnabar'],
      finalSequenceOres: [],
      collectors: [
        {
          id: 'c1',
          label: 'Cinnabar Ring',
          accepts: ['cinnabar'],
          baseAngle: deg(-15),
          span: deg(70),
          orbitSpeed: 0,
          color: '#c23325',
        },
        {
          id: 'c2',
          label: 'Jade Ring',
          accepts: ['jade'],
          baseAngle: deg(105),
          span: deg(70),
          orbitSpeed: 0,
          color: '#25805c',
        },
        {
          id: 'c3',
          label: 'Cobalt Ring',
          accepts: ['cobalt'],
          baseAngle: deg(225),
          span: deg(70),
          orbitSpeed: 0,
          color: '#245a96',
        },
      ],
      inkSpills: [
        { angle: deg(-15), radius: SPILL_R, dry: 4.2, warn: 1.7, active: 2.6, offset: 0.4 },
        { angle: deg(105), radius: SPILL_R, dry: 4.2, warn: 1.7, active: 2.6, offset: 3.3 },
        { angle: deg(225), radius: SPILL_R, dry: 4.2, warn: 1.7, active: 2.6, offset: 6.2 },
      ],
      blockers: [],
      starThresholds: { two: 1850, three: 2350 },
    },
    {
      id: 4,
      title: 'The Rotating Storm',
      difficulty: 'Medium–Hard',
      description:
        'Orbiting collector rings, patrolling brass blockers, four ore types, and strict energy reserves.',
      objectiveHint:
        'Collectors slowly orbit and brass shields patrol the mid-ring! Time your dashes between moving blockers and ink spills.',
      tutorial:
        'Orbiting Collectors & Moving Blockers! Lead your shots slightly and dash past the rotating brass shields.',
      timeLimit: 95,
      maxSeals: 4,
      nozzleCount: 1,
      maxNormalOmega: 3.5,
      dashOmega: 5.65,
      battery1Drain: 12.5,
      battery1Recharge: 12,
      battery2Drain: 33,
      battery2Recharge: 10,
      unifiedOuterRing: false,
      ores: [
        'jade',
        'amber',
        'cinnabar',
        'cobalt',
        'jade',
        'amber',
        'cinnabar',
        'cobalt',
        'jade',
        'amber',
        'cinnabar',
        'cobalt',
      ],
      finalSequenceOres: [],
      collectors: [
        {
          id: 'c1',
          label: 'Cinnabar Ring',
          accepts: ['cinnabar'],
          baseAngle: 0,
          span: deg(58),
          orbitSpeed: 0.2,
          color: '#c23325',
        },
        {
          id: 'c2',
          label: 'Jade Ring',
          accepts: ['jade'],
          baseAngle: Math.PI * 0.5,
          span: deg(58),
          orbitSpeed: 0.2,
          color: '#25805c',
        },
        {
          id: 'c3',
          label: 'Cobalt Ring',
          accepts: ['cobalt'],
          baseAngle: Math.PI,
          span: deg(58),
          orbitSpeed: 0.2,
          color: '#245a96',
        },
        {
          id: 'c4',
          label: 'Amber Ring',
          accepts: ['amber'],
          baseAngle: Math.PI * 1.5,
          span: deg(58),
          orbitSpeed: 0.2,
          color: '#d48019',
        },
      ],
      inkSpills: [
        { angle: deg(25), radius: SPILL_R + 6, dry: 3.4, warn: 1.4, active: 2.5, offset: 0 },
        { angle: deg(115), radius: SPILL_R + 6, dry: 3.4, warn: 1.4, active: 2.5, offset: 1.8 },
        { angle: deg(205), radius: SPILL_R + 6, dry: 3.4, warn: 1.4, active: 2.5, offset: 3.6 },
        { angle: deg(295), radius: SPILL_R + 6, dry: 3.4, warn: 1.4, active: 2.5, offset: 5.4 },
      ],
      blockers: [
        { radius: 154, baseAngle: 0, angularSpeed: -0.72, arcSpan: deg(24) },
        { radius: 154, baseAngle: Math.PI, angularSpeed: -0.72, arcSpan: deg(24) },
      ],
      starThresholds: { two: 2200, three: 2750 },
    },
    {
      id: 5,
      title: 'The Grand Calligraphy Machine',
      difficulty: 'Hard',
      description:
        'Twin split lanes, five mineral types, counter-rotating shields, frequent ink cycles, and the Obsidian finale.',
      objectiveHint:
        'Master the Grand Machine! Clear the mixed ores, then use precision SPACE dashes to separate the final X-Heavy Obsidian cores.',
      tutorial:
        'Final Scroll: Manage both batteries carefully. Final Obsidian cores demand full High-Speed Dashes!',
      timeLimit: 105,
      maxSeals: 4,
      nozzleCount: 2,
      maxNormalOmega: 3.55,
      dashOmega: 5.85,
      battery1Drain: 14,
      battery1Recharge: 11.5,
      battery2Drain: 34,
      battery2Recharge: 9.8,
      unifiedOuterRing: false,
      ores: [
        'jade',
        'cinnabar',
        'amber',
        'cobalt',
        'jade',
        'cinnabar',
        'amber',
        'cobalt',
        'jade',
        'cinnabar',
        'amber',
        'cobalt',
      ],
      finalSequenceOres: ['obsidian', 'obsidian', 'obsidian'],
      collectors: [
        {
          id: 'c1',
          label: 'Solar Ring',
          accepts: ['cinnabar', 'amber'],
          baseAngle: deg(0),
          span: deg(62),
          orbitSpeed: -0.24,
          color: '#c95c22',
        },
        {
          id: 'c2',
          label: 'Jade Ring',
          accepts: ['jade'],
          baseAngle: deg(90),
          span: deg(56),
          orbitSpeed: -0.24,
          color: '#25805c',
        },
        {
          id: 'c3',
          label: 'Cobalt Ring',
          accepts: ['cobalt'],
          baseAngle: deg(180),
          span: deg(56),
          orbitSpeed: -0.24,
          color: '#245a96',
        },
        {
          id: 'c4',
          label: 'Obsidian Ring',
          accepts: ['obsidian'],
          baseAngle: deg(270),
          span: deg(58),
          orbitSpeed: -0.24,
          color: '#4f3f69',
        },
      ],
      inkSpills: [
        { angle: deg(0), radius: SPILL_R + 4, dry: 3.0, warn: 1.3, active: 2.5, offset: 0.2 },
        { angle: deg(72), radius: SPILL_R + 4, dry: 3.0, warn: 1.3, active: 2.5, offset: 1.6 },
        { angle: deg(144), radius: SPILL_R + 4, dry: 3.0, warn: 1.3, active: 2.5, offset: 3.0 },
        { angle: deg(216), radius: SPILL_R + 4, dry: 3.0, warn: 1.3, active: 2.5, offset: 4.4 },
        { angle: deg(288), radius: SPILL_R + 4, dry: 3.0, warn: 1.3, active: 2.5, offset: 5.8 },
      ],
      blockers: [
        { radius: 152, baseAngle: 0, angularSpeed: 0.78, arcSpan: deg(22) },
        { radius: 152, baseAngle: Math.PI, angularSpeed: 0.78, arcSpan: deg(22) },
        { radius: 208, baseAngle: Math.PI * 0.5, angularSpeed: -0.56, arcSpan: deg(24) },
      ],
      starThresholds: { two: 2850, three: 3500 },
    },
  ];

  // ----------------------------- HELPERS ------------------------------------
  function deg(d) {
    return (d * Math.PI) / 180;
  }

  function normAngle(a) {
    let r = a % (Math.PI * 2);
    if (r < 0) r += Math.PI * 2;
    return r;
  }

  function angleDiff(a, b) {
    let d = normAngle(a - b);
    if (d > Math.PI) d -= Math.PI * 2;
    return d;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  // ----------------------------- SOUND ENGINE -------------------------------
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    unlock() {
      if (!this.enabled) return;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    tone(freq, duration, type = 'sine', volume = 0.08, slideTo = null) {
      if (!this.enabled) return;
      this.unlock();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    playLaunch(heavy = false) {
      this.tone(heavy ? 180 : 280, 0.14, 'triangle', 0.09, heavy ? 90 : 150);
    }

    playDash() {
      this.tone(240, 0.24, 'sawtooth', 0.06, 560);
      setTimeout(() => this.tone(480, 0.16, 'sine', 0.05, 720), 40);
    }

    playSuccess() {
      this.tone(523.25, 0.15, 'triangle', 0.09);
      setTimeout(() => this.tone(659.25, 0.18, 'triangle', 0.08), 65);
      setTimeout(() => this.tone(783.99, 0.24, 'sine', 0.07), 130);
    }

    playFail() {
      this.tone(175, 0.24, 'sawtooth', 0.08, 95);
    }

    playClang() {
      this.tone(410, 0.12, 'square', 0.05, 290);
    }

    playWin() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        setTimeout(() => this.tone(f, 0.28, 'triangle', 0.08), idx * 95);
      });
    }
  }

  // ----------------------------- PERSISTENCE --------------------------------
  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlockedLevel: clamp(Number(parsed.unlockedLevel) || 1, 1, LEVELS.length),
          stars: parsed.stars || {},
          bestScores: parsed.bestScores || {},
        };
      }
    } catch (_) {
      // Ignore storage errors
    }
    return { unlockedLevel: 1, stars: {}, bestScores: {} };
  }

  function writeSave(save) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch (_) {
      // Ignore storage errors
    }
  }

  // ----------------------------- DOM REFERENCES -----------------------------
  const dom = {
    hudTop: document.getElementById('hud-top'),
    gameStage: document.getElementById('game-stage'),
    canvas: document.getElementById('game-canvas'),
    tutorialBanner: document.getElementById('canvas-tutorial-banner'),
    hudLevelNum: document.getElementById('hud-level-num'),
    hudLevelName: document.getElementById('hud-level-name'),
    hudScore: document.getElementById('hud-score'),
    hudOresRemaining: document.getElementById('hud-ores-remaining'),
    hudSeals: document.getElementById('hud-seals'),
    hudTimer: document.getElementById('hud-timer'),
    hudProgressPct: document.getElementById('hud-progress-pct'),
    hudProgressFill: document.getElementById('hud-progress-fill'),
    hudObjectiveHint: document.getElementById('hud-objective-hint'),
    hudOreLegend: document.getElementById('hud-ore-legend'),
    hudRpm: document.getElementById('hud-rpm'),

    batteryIdleTag: document.getElementById('battery-idle-tag'),
    battery1Box: document.getElementById('battery1-box'),
    battery1Pct: document.getElementById('battery1-pct'),
    battery1Fill: document.getElementById('battery1-fill'),
    battery1Warn: document.getElementById('battery1-warn'),
    battery2Box: document.getElementById('battery2-box'),
    battery2Pct: document.getElementById('battery2-pct'),
    battery2Fill: document.getElementById('battery2-fill'),
    battery2Warn: document.getElementById('battery2-warn'),

    btnSound: document.getElementById('btn-sound'),
    soundIcon: document.getElementById('sound-icon'),
    btnRestart: document.getElementById('btn-restart'),
    btnPause: document.getElementById('btn-pause'),
    ctrlCcw: document.getElementById('ctrl-ccw'),
    ctrlCw: document.getElementById('ctrl-cw'),
    ctrlDash: document.getElementById('ctrl-dash'),
    ctrlSwap: document.getElementById('ctrl-swap'),

    screenMenu: document.getElementById('screen-menu'),
    screenLevels: document.getElementById('screen-levels'),
    screenPause: document.getElementById('screen-pause'),
    screenComplete: document.getElementById('screen-complete'),
    screenGameover: document.getElementById('screen-gameover'),
    screenVictory: document.getElementById('screen-victory'),

    menuPlayBtn: document.getElementById('menu-play-btn'),
    menuLevelsBtn: document.getElementById('menu-levels-btn'),
    menuHowtoBtn: document.getElementById('menu-howto-btn'),
    menuHowtoPanel: document.getElementById('menu-howto-panel'),

    levelsGrid: document.getElementById('levels-grid'),
    archiveStars: document.getElementById('archive-stars'),
    levelsResetBtn: document.getElementById('levels-reset-btn'),
    levelsBackBtn: document.getElementById('levels-back-btn'),

    pauseResumeBtn: document.getElementById('pause-resume-btn'),
    pauseRestartBtn: document.getElementById('pause-restart-btn'),
    pauseLevelsBtn: document.getElementById('pause-levels-btn'),
    pauseMenuBtn: document.getElementById('pause-menu-btn'),

    completeTitle: document.getElementById('complete-title'),
    completeStars: document.getElementById('complete-stars'),
    completeScore: document.getElementById('complete-score'),
    completeOres: document.getElementById('complete-ores'),
    completeBattery: document.getElementById('complete-battery'),
    completeTime: document.getElementById('complete-time'),
    completeNextBtn: document.getElementById('complete-next-btn'),
    completeReplayBtn: document.getElementById('complete-replay-btn'),
    completeLevelsBtn: document.getElementById('complete-levels-btn'),

    gameoverReason: document.getElementById('gameover-reason'),
    gameoverScore: document.getElementById('gameover-score'),
    gameoverOres: document.getElementById('gameover-ores'),
    gameoverRetryBtn: document.getElementById('gameover-retry-btn'),
    gameoverLevelsBtn: document.getElementById('gameover-levels-btn'),
    gameoverMenuBtn: document.getElementById('gameover-menu-btn'),

    victoryStarsDisplay: document.getElementById('victory-stars-display'),
    victoryScore: document.getElementById('victory-score'),
    victoryTotalScore: document.getElementById('victory-total-score'),
    victoryTotalStars: document.getElementById('victory-total-stars'),
    victoryLevelsBtn: document.getElementById('victory-levels-btn'),
    victoryReplayBtn: document.getElementById('victory-replay-btn'),
    victoryMenuBtn: document.getElementById('victory-menu-btn'),
  };

  // ----------------------------- GAME ENGINE STATE --------------------------
  const ctx = dom.canvas.getContext('2d');
  const sound = new SoundEngine();

  const app = {
    state: GAME_STATES.MENU,
    save: loadSave(),
    currentLevelIndex: 0,
    lastFrameTime: 0,
    keys: { left: false, right: false },
    mouseCtrl: { ccw: false, cw: false, canvasDir: 0 },
    level: null, // Active level simulation object
  };

  // ----------------------------- CANVAS SETUP -------------------------------
  function resizeCanvasHiDPI() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dom.canvas.width = CANVAS_W * dpr;
    dom.canvas.height = CANVAS_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvasHiDPI();
  window.addEventListener('resize', resizeCanvasHiDPI);

  // ----------------------------- STATE TRANSITIONS --------------------------
  function setScreenVisibility() {
    const inGame =
      app.state === GAME_STATES.PLAYING ||
      app.state === GAME_STATES.PAUSED ||
      app.state === GAME_STATES.LEVEL_COMPLETE ||
      app.state === GAME_STATES.GAME_OVER ||
      app.state === GAME_STATES.VICTORY;

    dom.hudTop.classList.toggle('hidden', !inGame);
    dom.gameStage.classList.toggle('hidden', !inGame);

    dom.screenMenu.classList.toggle('hidden', app.state !== GAME_STATES.MENU);
    dom.screenLevels.classList.toggle('hidden', app.state !== GAME_STATES.LEVEL_SELECT);
    dom.screenPause.classList.toggle('hidden', app.state !== GAME_STATES.PAUSED);
    dom.screenComplete.classList.toggle('hidden', app.state !== GAME_STATES.LEVEL_COMPLETE);
    dom.screenGameover.classList.toggle('hidden', app.state !== GAME_STATES.GAME_OVER);
    dom.screenVictory.classList.toggle('hidden', app.state !== GAME_STATES.VICTORY);
  }

  function showMenu() {
    app.state = GAME_STATES.MENU;
    clearInputStates();
    setScreenVisibility();
  }

  function showLevelSelect() {
    app.state = GAME_STATES.LEVEL_SELECT;
    clearInputStates();
    renderLevelSelect();
    setScreenVisibility();
  }

  function renderLevelSelect() {
    const totalStars = LEVELS.reduce((acc, lvl) => acc + (app.save.stars[lvl.id] || 0), 0);
    dom.archiveStars.textContent = `★ ${totalStars} / ${LEVELS.length * 3}`;

    dom.levelsGrid.innerHTML = '';
    LEVELS.forEach((cfg, idx) => {
      const unlocked = cfg.id <= app.save.unlockedLevel;
      const earnedStars = app.save.stars[cfg.id] || 0;
      const bestScore = app.save.bestScores[cfg.id] || 0;

      const card = document.createElement('div');
      card.className = `level-card ${unlocked ? 'unlocked' : 'locked'}`;

      const starsStr = '★'.repeat(earnedStars) + '☆'.repeat(3 - earnedStars);
      card.innerHTML = `
        <div>
          <div class="level-card-top">
            <span class="level-num">SCROLL 0${cfg.id}</span>
            <span class="diff-badge">${cfg.difficulty}</span>
          </div>
          <h3>${cfg.title}</h3>
          <p>${cfg.description}</p>
        </div>
        <div class="level-card-foot">
          <div>
            <div class="card-stars">${starsStr}</div>
            <div class="card-best">${bestScore > 0 ? `Best: ${bestScore}` : unlocked ? 'Ready' : 'Locked'}</div>
          </div>
          <button class="hud-btn ${unlocked ? 'hud-btn-primary' : ''}" type="button" ${
            unlocked ? '' : 'disabled'
          }>
            ${unlocked ? 'Play' : '🔒 Locked'}
          </button>
        </div>
      `;

      if (unlocked) {
        const btn = card.querySelector('button');
        btn.addEventListener('click', () => startLevel(idx));
      }
      dom.levelsGrid.appendChild(card);
    });
  }

  function clearInputStates() {
    app.keys.left = false;
    app.keys.right = false;
    app.mouseCtrl.ccw = false;
    app.mouseCtrl.cw = false;
    app.mouseCtrl.canvasDir = 0;
    dom.ctrlCcw.classList.remove('pressed');
    dom.ctrlCw.classList.remove('pressed');
  }

  // ----------------------------- LEVEL INITIALIZATION -----------------------
  function startLevel(levelIndex) {
    app.currentLevelIndex = clamp(levelIndex, 0, LEVELS.length - 1);
    const cfg = LEVELS[app.currentLevelIndex];
    clearInputStates();

    // Build ore objects inside the cauldron
    const mainOres = cfg.ores.map((typeId, idx) => createOreObject(typeId, idx, cfg.ores.length));
    const finalOres = cfg.finalSequenceOres.map((typeId, idx) =>
      createOreObject(typeId, idx, cfg.finalSequenceOres.length, true)
    );

    const totalOresCount = mainOres.length + finalOres.length;

    // Build nozzle tracks (1 or 2)
    const nozzles = [];
    for (let i = 0; i < cfg.nozzleCount; i++) {
      nozzles.push({
        index: i,
        angleOffset: i === 0 ? 0 : Math.PI,
        ore: null,
        slideRadius: TRACK_START_R,
        latchTimer: 0,
        latchBoost: i === 1 ? 0.35 : 0,
      });
    }

    // Build ink spills with cycle timers
    const inkSpills = cfg.inkSpills.map((s) => ({
      ...s,
      cycleTime: s.dry + s.warn + s.active,
      phaseTimer: s.offset % (s.dry + s.warn + s.active),
      state: 'dry', // 'dry' | 'warn' | 'active'
      warnProgress: 0,
      splatScale: 0,
    }));

    // Build moving blockers
    const blockers = cfg.blockers.map((b) => ({
      ...b,
      angle: b.baseAngle,
    }));

    // Build collectors
    const collectors = cfg.collectors.map((c) => ({
      ...c,
      angle: c.baseAngle,
      pulse: 0,
    }));

    app.level = {
      cfg,
      elapsed: 0,
      timeRemaining: cfg.timeLimit,
      score: 0,
      seals: cfg.maxSeals,
      maxSeals: cfg.maxSeals,
      separatedCount: 0,
      totalOresCount,
      finalSequenceTriggered: false,

      rotorAngle: -Math.PI / 2, // Start pointing straight up
      angularVelocity: 0,
      lastSpinDir: 1,
      dashTimer: 0,
      dashCooldown: 0,
      battery1: 100,
      battery2: 100,
      battery2WarnTimer: 0,
      isIdle: true,

      cauldronOres: mainOres,
      reserveFinalOres: finalOres,
      nozzles,
      activeNozzleIndex: 0,
      flyingOres: [],
      inkTrails: [],
      particles: [],
      floatingTexts: [],
      inkSpills,
      blockers,
      collectors,
      shakeTimer: 0,
      shakeIntensity: 0,
      bannerTimer: cfg.tutorial ? 9.5 : 0,
    };

    // Prime nozzles from cauldron
    refillNozzles();

    // Update static HUD elements
    dom.hudLevelNum.textContent = `LVL ${cfg.id}/${LEVELS.length}`;
    dom.hudLevelName.textContent = cfg.title;
    dom.hudObjectiveHint.textContent = cfg.objectiveHint;
    if (cfg.tutorial) {
      dom.tutorialBanner.textContent = cfg.tutorial;
      dom.tutorialBanner.classList.remove('hidden');
    } else {
      dom.tutorialBanner.classList.add('hidden');
    }

    renderSealsHUD();
    renderOreLegendHUD();
    updateDynamicHUD();

    app.state = GAME_STATES.PLAYING;
    setScreenVisibility();
  }

  function createOreObject(typeId, idx, total, isFinal = false) {
    const spec = ORE_TYPES[typeId];
    const angle = (idx / Math.max(1, total)) * Math.PI * 2 + (isFinal ? 0.4 : 0);
    const dist = 16 + ((idx * 17) % 28);
    return {
      uid: `${typeId}_${Math.random().toString(36).slice(2, 8)}`,
      typeId,
      spec,
      x: CX + Math.cos(angle) * dist,
      y: CY + Math.sin(angle) * dist,
      vx: 0,
      vy: 0,
      isFinal,
      trail: [],
    };
  }

  function refillNozzles() {
    const lvl = app.level;
    if (!lvl) return;

    // Trigger final sequence in Level 5 once main ores are exhausted
    if (
      !lvl.finalSequenceTriggered &&
      lvl.cauldronOres.length === 0 &&
      lvl.nozzles.every((n) => !n.ore) &&
      lvl.flyingOres.length === 0 &&
      lvl.reserveFinalOres.length > 0
    ) {
      lvl.finalSequenceTriggered = true;
      lvl.cauldronOres.push(...lvl.reserveFinalOres);
      lvl.reserveFinalOres = [];
      addFloatingText(CX, CY - 95, 'FINAL SEQUENCE: OBSIDIAN CORES!', '#342c44', 1.6);
      dom.tutorialBanner.textContent =
        'Final Separation Sequence! Use SPACE High-Speed Dashes to launch heavy Obsidian cores!';
      dom.tutorialBanner.classList.remove('hidden');
      lvl.bannerTimer = 6.5;
      sound.playDash();
    }

    for (const nozzle of lvl.nozzles) {
      if (!nozzle.ore && lvl.cauldronOres.length > 0) {
        const ore = lvl.cauldronOres.shift();
        nozzle.ore = ore;
        nozzle.slideRadius = TRACK_START_R;
        nozzle.latchTimer = 0.45;
      }
    }

    // Ensure activeNozzleIndex points to a loaded nozzle if available
    if (lvl.nozzles[lvl.activeNozzleIndex] && !lvl.nozzles[lvl.activeNozzleIndex].ore) {
      const loadedIdx = lvl.nozzles.findIndex((n) => Boolean(n.ore));
      if (loadedIdx !== -1) lvl.activeNozzleIndex = loadedIdx;
    }
  }

  // ----------------------------- ACTIONS ------------------------------------
  function triggerDash() {
    if (app.state !== GAME_STATES.PLAYING || !app.level) return;
    const lvl = app.level;
    const cost = lvl.cfg.battery2Drain;

    if (lvl.dashCooldown > 0) return;
    if (lvl.battery2 < cost) {
      lvl.battery2WarnTimer = 0.9;
      addFloatingText(CX, CY - 132, 'Insufficient Surge Energy!', '#b53226', 1.0);
      sound.playFail();
      return;
    }

    lvl.battery2 = Math.max(0, lvl.battery2 - cost);
    lvl.dashTimer = 0.48;
    lvl.dashCooldown = 0.35;

    // Determine spin direction for surge
    let dir = lvl.lastSpinDir || 1;
    if (Math.abs(lvl.angularVelocity) > 0.2) {
      dir = Math.sign(lvl.angularVelocity);
    } else if (app.keys.left || app.mouseCtrl.ccw || app.mouseCtrl.canvasDir < 0) {
      dir = -1;
    } else if (app.keys.right || app.mouseCtrl.cw || app.mouseCtrl.canvasDir > 0) {
      dir = 1;
    }
    lvl.lastSpinDir = dir;

    // Immediate rotational surge boost
    lvl.angularVelocity = dir * Math.max(Math.abs(lvl.angularVelocity) + 1.8, lvl.cfg.dashOmega);

    // Push only the currently armed nozzle's primed ore outward forcefully
    const armed = lvl.nozzles[lvl.activeNozzleIndex];
    if (armed && armed.ore) {
      armed.latchTimer = 0;
      armed.slideRadius = Math.max(armed.slideRadius, TRACK_LAUNCH_R - 2);
    }

    // Calligraphy burst particles
    spawnInkBurst(CX, CY, 22, '#1c140e', 170);
    spawnInkBurst(CX, CY, 12, '#d5a038', 145);
    lvl.shakeTimer = 0.16;
    lvl.shakeIntensity = 4;
    sound.playDash();
  }

  function cyclePrimedOre() {
    if (app.state !== GAME_STATES.PLAYING || !app.level) return;
    const lvl = app.level;

    // In twin-nozzle levels, toggle between armed lanes if the other lane holds an ore
    if (lvl.nozzles.length > 1) {
      const nextIdx = (lvl.activeNozzleIndex + 1) % lvl.nozzles.length;
      if (lvl.nozzles[nextIdx] && lvl.nozzles[nextIdx].ore) {
        lvl.activeNozzleIndex = nextIdx;
        addFloatingText(CX, CY - 82, `Lane ${nextIdx === 0 ? 'A' : 'B'} Armed`, '#4a2e18', 0.75);
        sound.tone(nextIdx === 0 ? 460 : 540, 0.08, 'sine', 0.05);
        return;
      }
    }

    const armed = lvl.nozzles[lvl.activeNozzleIndex];
    if (!armed || !armed.ore) return;

    if (lvl.cauldronOres.length > 0) {
      const oldOre = armed.ore;
      oldOre.x = CX + (Math.random() - 0.5) * 32;
      oldOre.y = CY + (Math.random() - 0.5) * 32;
      lvl.cauldronOres.push(oldOre);
      armed.ore = lvl.cauldronOres.shift();
      armed.slideRadius = TRACK_START_R;
      sound.tone(420, 0.08, 'sine', 0.05);
      renderOreLegendHUD();
    }
  }

  function togglePause() {
    if (app.state === GAME_STATES.PLAYING) {
      app.state = GAME_STATES.PAUSED;
      clearInputStates();
      setScreenVisibility();
    } else if (app.state === GAME_STATES.PAUSED) {
      app.state = GAME_STATES.PLAYING;
      setScreenVisibility();
    }
  }

  // ----------------------------- PHYSICS & SIMULATION -----------------------
  function updateSimulation(dt) {
    const lvl = app.level;
    if (!lvl) return;
    const cfg = lvl.cfg;

    lvl.elapsed += dt;
    lvl.timeRemaining -= dt;
    if (lvl.timeRemaining <= 0) {
      lvl.timeRemaining = 0;
      triggerGameOver('The studio hourglass ran dry before separation finished.');
      return;
    }

    if (lvl.bannerTimer > 0) {
      lvl.bannerTimer -= dt;
      if (lvl.bannerTimer <= 0) {
        dom.tutorialBanner.classList.add('hidden');
      }
    }

    if (lvl.dashCooldown > 0) lvl.dashCooldown -= dt;
    if (lvl.dashTimer > 0) lvl.dashTimer -= dt;
    if (lvl.battery2WarnTimer > 0) lvl.battery2WarnTimer -= dt;
    if (lvl.shakeTimer > 0) lvl.shakeTimer -= dt;

    // 1. Rotational Input & Battery 1 Drive Physics
    let inputDir = 0;
    if (app.keys.left || app.mouseCtrl.ccw || app.mouseCtrl.canvasDir < 0) inputDir -= 1;
    if (app.keys.right || app.mouseCtrl.cw || app.mouseCtrl.canvasDir > 0) inputDir += 1;

    const isDriving = inputDir !== 0;
    const isDashing = lvl.dashTimer > 0;
    lvl.isIdle = !isDriving && !isDashing;

    if (isDriving) {
      lvl.lastSpinDir = inputDir;
      // Drain Battery 1 while applying torque
      lvl.battery1 = Math.max(0, lvl.battery1 - cfg.battery1Drain * dt);

      // Low Battery 1 reduces drive torque significantly
      const powerRatio = lvl.battery1 > 1 ? 1.0 : 0.28;
      const accel = 5.6 * powerRatio;
      const targetMax = isDashing ? cfg.dashOmega : cfg.maxNormalOmega * (lvl.battery1 > 1 ? 1 : 0.48);

      lvl.angularVelocity += inputDir * accel * dt;
      if (!isDashing) {
        lvl.angularVelocity = clamp(lvl.angularVelocity, -targetMax, targetMax);
      }
    } else {
      // Crisp rotational damping when coasting so alignment feels responsive
      const damping = isDashing ? 1.1 : 3.8;
      if (Math.abs(lvl.angularVelocity) > 0.001) {
        const sign = Math.sign(lvl.angularVelocity);
        const nextMag = Math.max(0, Math.abs(lvl.angularVelocity) - damping * dt);
        lvl.angularVelocity = sign * nextMag;
      } else {
        lvl.angularVelocity = 0;
      }
    }

    // Recharge both batteries slowly when machine is idle (no drive/dash)
    if (lvl.isIdle) {
      lvl.battery1 = Math.min(100, lvl.battery1 + cfg.battery1Recharge * dt);
      lvl.battery2 = Math.min(100, lvl.battery2 + cfg.battery2Recharge * dt);
    } else if (!isDashing) {
      // Very gentle trickle for Battery 2 only if not dashing and spinning slow
      if (Math.abs(lvl.angularVelocity) < 1.2) {
        lvl.battery2 = Math.min(100, lvl.battery2 + cfg.battery2Recharge * 0.25 * dt);
      }
    }

    lvl.rotorAngle = normAngle(lvl.rotorAngle + lvl.angularVelocity * dt);

    // 2. Ink Trails generated by rotor rotation
    const absOmega = Math.abs(lvl.angularVelocity);
    if (absOmega > 0.35) {
      for (const nozzle of lvl.nozzles) {
        const tipAngle = lvl.rotorAngle + nozzle.angleOffset;
        const tipR = ROTOR_R - 4;
        lvl.inkTrails.push({
          x: CX + Math.cos(tipAngle) * tipR,
          y: CY + Math.sin(tipAngle) * tipR,
          life: 0.45 + Math.min(0.45, absOmega * 0.08),
          maxLife: 0.45 + Math.min(0.45, absOmega * 0.08),
          width: clamp(absOmega * 1.4, 1.5, 9),
          color: isDashing ? '#d5a038' : '#1c140e',
        });
      }
      if (isDashing && Math.random() < 0.55) {
        const a = Math.random() * Math.PI * 2;
        lvl.particles.push({
          x: CX + Math.cos(a) * (ROTOR_R + 4),
          y: CY + Math.sin(a) * (ROTOR_R + 4),
          vx: Math.cos(a + 1.2) * 85,
          vy: Math.sin(a + 1.2) * 85,
          r: 2 + Math.random() * 2.5,
          life: 0.35,
          maxLife: 0.35,
          color: '#1c140e',
        });
      }
    }

    // 3. Swirling Mixed Ores inside the Central Cauldron
    updateCauldronOres(dt);

    // 4. Nozzle Tracks Centrifugal Force & Launch
    updateNozzles(dt);

    // 5. Orbiting Collectors & Moving Blockers & Cycling Ink Spills
    for (const col of lvl.collectors) {
      if (col.orbitSpeed !== 0) {
        col.angle = normAngle(col.angle + col.orbitSpeed * dt);
      }
      if (col.pulse > 0) col.pulse = Math.max(0, col.pulse - dt * 2.5);
    }

    for (const blocker of lvl.blockers) {
      blocker.angle = normAngle(blocker.angle + blocker.angularSpeed * dt);
    }

    for (const spill of lvl.inkSpills) {
      spill.phaseTimer = (spill.phaseTimer + dt) % spill.cycleTime;
      if (spill.phaseTimer < spill.dry) {
        spill.state = 'dry';
        spill.warnProgress = 0;
        spill.splatScale = Math.max(0, spill.splatScale - dt * 4);
      } else if (spill.phaseTimer < spill.dry + spill.warn) {
        spill.state = 'warn';
        spill.warnProgress = (spill.phaseTimer - spill.dry) / spill.warn;
        spill.splatScale = Math.max(0.15, spill.splatScale - dt * 2);
      } else {
        spill.state = 'active';
        spill.warnProgress = 1;
        spill.splatScale = Math.min(1, spill.splatScale + dt * 6);
      }
    }

    // 6. Flying Ores & Collision Detection
    updateFlyingOres(dt);

    // 7. Visual Particles, Trails, Floating Texts
    for (let i = lvl.inkTrails.length - 1; i >= 0; i--) {
      lvl.inkTrails[i].life -= dt;
      if (lvl.inkTrails[i].life <= 0) lvl.inkTrails.splice(i, 1);
    }

    for (let i = lvl.particles.length - 1; i >= 0; i--) {
      const p = lvl.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= dt;
      if (p.life <= 0) lvl.particles.splice(i, 1);
    }

    for (let i = lvl.floatingTexts.length - 1; i >= 0; i--) {
      const ft = lvl.floatingTexts[i];
      ft.y -= 28 * dt;
      ft.life -= dt;
      if (ft.life <= 0) lvl.floatingTexts.splice(i, 1);
    }

    // 8. Check Win Condition
    if (
      lvl.separatedCount >= lvl.totalOresCount &&
      lvl.cauldronOres.length === 0 &&
      lvl.reserveFinalOres.length === 0 &&
      lvl.nozzles.every((n) => !n.ore) &&
      lvl.flyingOres.length === 0
    ) {
      triggerLevelComplete();
      return;
    }

    updateDynamicHUD();
  }

  function updateCauldronOres(dt) {
    const lvl = app.level;
    const ores = lvl.cauldronOres;
    const omega = lvl.angularVelocity;

    for (const ore of ores) {
      const dx = ore.x - CX;
      const dy = ore.y - CY;
      const dist = Math.hypot(dx, dy) || 0.001;
      const nx = dx / dist;
      const ny = dy / dist;
      // Tangent vector
      const tx = -ny;
      const ty = nx;

      // Swirling + centrifugal outward force proportional to weight * omega^2 * r
      const centrifugal = ore.spec.weight * omega * omega * (dist * 0.65);
      const swirl = omega * 42;
      const centerRestore = 18; // Gentle inward settling when idle

      ore.vx += (nx * (centrifugal - centerRestore) + tx * swirl) * dt;
      ore.vy += (ny * (centrifugal - centerRestore) + ty * swirl) * dt;

      ore.vx *= 0.91;
      ore.vy *= 0.91;
      ore.x += ore.vx * dt;
      ore.y += ore.vy * dt;

      // Constrain inside central cauldron wall
      const ndx = ore.x - CX;
      const ndy = ore.y - CY;
      const ndist = Math.hypot(ndx, ndy);
      const maxR = CAULDRON_R - ore.spec.radius - 3;
      if (ndist > maxR) {
        const scale = maxR / ndist;
        ore.x = CX + ndx * scale;
        ore.y = CY + ndy * scale;
        ore.vx *= 0.5;
        ore.vy *= 0.5;
      }
    }

    // Soft ore-to-ore collision inside cauldron
    for (let i = 0; i < ores.length; i++) {
      for (let j = i + 1; j < ores.length; j++) {
        const a = ores[i];
        const b = ores[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const minDist = a.spec.radius + b.spec.radius + 2;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.5;
          const nx = dx / dist;
          const ny = dy / dist;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
        }
      }
    }
  }

  function updateNozzles(dt) {
    const lvl = app.level;
    const absOmega = Math.abs(lvl.angularVelocity);

    for (let idx = 0; idx < lvl.nozzles.length; idx++) {
      const nozzle = lvl.nozzles[idx];
      if (nozzle.latchTimer > 0) nozzle.latchTimer = Math.max(0, nozzle.latchTimer - dt);
      if (!nozzle.ore) continue;
      const ore = nozzle.ore;

      // Only the armed nozzle advances to launch; secondary nozzle or newly loaded ore stays safely staged
      if (idx !== lvl.activeNozzleIndex || nozzle.latchTimer > 0) {
        nozzle.slideRadius += (TRACK_START_R - nozzle.slideRadius) * Math.min(1, dt * 8);
        continue;
      }

      const effectiveThreshold = ore.spec.releaseOmega;

      if (absOmega >= effectiveThreshold || lvl.dashTimer > 0.15) {
        // Centrifugal push outward along radial track
        const excess = Math.max(0.4, absOmega - effectiveThreshold * 0.72);
        const speed = (68 + excess * 46) / Math.sqrt(ore.spec.weight);
        nozzle.slideRadius += speed * dt;
      } else {
        // Gentle retention spring pulls ore back toward cauldron entrance when aiming slowly
        const targetIdleR = TRACK_START_R + clamp(absOmega / effectiveThreshold, 0, 1) * 14;
        nozzle.slideRadius += (targetIdleR - nozzle.slideRadius) * Math.min(1, dt * 6);
      }

      if (nozzle.slideRadius >= TRACK_LAUNCH_R) {
        // Launch ore out of the nozzle!
        const launchAngle = lvl.rotorAngle + nozzle.angleOffset;
        const launchX = CX + Math.cos(launchAngle) * TRACK_LAUNCH_R;
        const launchY = CY + Math.sin(launchAngle) * TRACK_LAUNCH_R;
        const radialV = ore.spec.launchSpeed + Math.max(0, absOmega - effectiveThreshold) * 26;
        const tangentialV = lvl.angularVelocity * ROTOR_R * ore.spec.tangentScale;

        const vx = Math.cos(launchAngle) * radialV - Math.sin(launchAngle) * tangentialV;
        const vy = Math.sin(launchAngle) * radialV + Math.cos(launchAngle) * tangentialV;

        lvl.flyingOres.push({
          uid: ore.uid,
          typeId: ore.typeId,
          spec: ore.spec,
          isFinal: ore.isFinal,
          x: launchX,
          y: launchY,
          vx,
          vy,
          trail: [{ x: launchX, y: launchY }],
          bouncedBlocker: false,
        });

        spawnInkBurst(launchX, launchY, 8, ore.spec.color, 90);
        sound.playLaunch(ore.spec.weight > 1.3);
        nozzle.ore = null;
        nozzle.slideRadius = TRACK_START_R;
        // Recoil damper after a dash launch so the next ore doesn't accidentally misfire
        if (lvl.dashTimer > 0) {
          lvl.dashTimer = 0;
          lvl.angularVelocity *= 0.45;
        }
        refillNozzles();
      }
    }
  }

  function updateFlyingOres(dt) {
    const lvl = app.level;

    for (let i = lvl.flyingOres.length - 1; i >= 0; i--) {
      const f = lvl.flyingOres[i];
      const dragFactor = Math.exp(-f.spec.airDrag * dt);
      f.vx *= dragFactor;
      f.vy *= dragFactor;
      f.x += f.vx * dt;
      f.y += f.vy * dt;

      f.trail.push({ x: f.x, y: f.y });
      if (f.trail.length > 16) f.trail.shift();

      const dx = f.x - CX;
      const dy = f.y - CY;
      const dist = Math.hypot(dx, dy);
      const ang = normAngle(Math.atan2(dy, dx));

      // 1. Check Active Ink Spill collision
      let hitSpill = false;
      for (const spill of lvl.inkSpills) {
        if (spill.state !== 'active') continue;
        const sx = CX + Math.cos(spill.angle) * spill.radius;
        const sy = CY + Math.sin(spill.angle) * spill.radius;
        const dSpill = Math.hypot(f.x - sx, f.y - sy);
        if (dSpill <= SPILL_RADIUS * spill.splatScale + f.spec.radius * 0.7) {
          handleOreFailure(f, 'Blotted by Ink Spill!', -50, sx, sy, '#1c140e');
          lvl.flyingOres.splice(i, 1);
          hitSpill = true;
          break;
        }
      }
      if (hitSpill) continue;

      // 2. Check Moving Brass Blocker collision
      let destroyed = false;
      for (const b of lvl.blockers) {
        if (Math.abs(dist - b.radius) <= 9 + f.spec.radius) {
          if (Math.abs(angleDiff(ang, b.angle)) <= b.arcSpan * 0.5 + 0.06) {
            // Reflect outward/inward off blocker arc normal
            const nx = dx / (dist || 1);
            const ny = dy / (dist || 1);
            const dot = f.vx * nx + f.vy * ny;
            if (dot > 0) {
              f.vx = f.vx - 2 * dot * nx;
              f.vy = f.vy - 2 * dot * ny;
              // Nudge inside blocker radius so it doesn't double-collide
              f.x = CX + nx * (b.radius - 11 - f.spec.radius);
              f.y = CY + ny * (b.radius - 11 - f.spec.radius);
              spawnInkBurst(f.x, f.y, 6, '#d5a038', 85);
              sound.playClang();
            } else {
              // Returning ore hits inner centrifuge hull -> recycle cleanly
              if (dist < ROTOR_R + 4) {
                recycleOreToCauldron(f);
                lvl.flyingOres.splice(i, 1);
                destroyed = true;
              }
            }
            break;
          }
        }
      }
      if (destroyed) continue;

      // If bounced back into the centrifuge drum, re-absorb gently without penalty
      if (dist < ROTOR_R - 6 && (f.vx * dx + f.vy * dy) < 0) {
        recycleOreToCauldron(f);
        lvl.flyingOres.splice(i, 1);
        continue;
      }

      // 3. Check Collector Ring Zone (at COLLECTOR_R)
      if (dist >= COLLECTOR_R - COLLECTOR_THICKNESS * 0.5 && dist <= COLLECTOR_R + COLLECTOR_THICKNESS * 0.65) {
        let matchedCollector = null;
        for (const col of lvl.collectors) {
          if (Math.abs(angleDiff(ang, col.angle)) <= col.span * 0.5) {
            matchedCollector = col;
            break;
          }
        }

        if (matchedCollector) {
          if (matchedCollector.accepts.includes(f.typeId)) {
            // SUCCESSFUL SEPARATION!
            const bonus = lvl.dashTimer > 0 ? 25 : 0;
            const gained = f.spec.points + bonus;
            lvl.score += gained;
            lvl.separatedCount += 1;
            matchedCollector.pulse = 1.0;

            spawnInkBurst(f.x, f.y, 16, f.spec.color, 130);
            spawnInkBurst(f.x, f.y, 8, '#d5a038', 95);
            addFloatingText(
              f.x,
              f.y - 10,
              `+${gained} ${f.spec.name}`,
              f.spec.color,
              1.1
            );
            sound.playSuccess();
            lvl.flyingOres.splice(i, 1);
            renderOreLegendHUD();
            refillNozzles();
            continue;
          } else {
            // WRONG COLLECTOR RING!
            handleOreFailure(f, 'Wrong Collector Ring!', -50, f.x, f.y, '#b53226');
            lvl.flyingOres.splice(i, 1);
            continue;
          }
        }
      }

      // 4. Out of Outer Parchment Arena Bounds
      if (dist > COLLECTOR_R + 48 || f.x < 10 || f.x > CANVAS_W - 10 || f.y < 10 || f.y > CANVAS_H - 10) {
        handleOreFailure(f, 'Missed Collector Ring!', -25, clamp(f.x, 40, CANVAS_W - 40), clamp(f.y, 40, CANVAS_H - 40), '#8c2d23');
        lvl.flyingOres.splice(i, 1);
      }
    }
  }

  function recycleOreToCauldron(flyingOre) {
    const lvl = app.level;
    const restored = {
      uid: flyingOre.uid,
      typeId: flyingOre.typeId,
      spec: flyingOre.spec,
      isFinal: flyingOre.isFinal,
      x: CX + (Math.random() - 0.5) * 24,
      y: CY + (Math.random() - 0.5) * 24,
      vx: 0,
      vy: 0,
      trail: [],
    };
    lvl.cauldronOres.push(restored);
    refillNozzles();
  }

  function handleOreFailure(flyingOre, message, scoreDelta, fx, fy, color) {
    const lvl = app.level;
    lvl.score = Math.max(0, lvl.score + scoreDelta);
    lvl.seals = Math.max(0, lvl.seals - 1);
    lvl.shakeTimer = 0.22;
    lvl.shakeIntensity = 6;

    spawnInkBurst(fx, fy, 18, color, 130);
    addFloatingText(fx, fy - 12, `${message} ${scoreDelta}`, '#b53226', 1.3);
    sound.playFail();
    renderSealsHUD();

    if (lvl.seals <= 0) {
      triggerGameOver('All Ink Seals were compromised by blotted or misdirected ores.');
      return;
    }

    // Recycle the lost ore so the player can still complete the separation
    recycleOreToCauldron(flyingOre);
    renderOreLegendHUD();
  }

  function triggerLevelComplete() {
    const lvl = app.level;
    const cfg = lvl.cfg;

    const avgBattery = Math.round((lvl.battery1 + lvl.battery2) / 2);
    const timeBonus = Math.round(lvl.timeRemaining * 4);
    const batteryBonus = avgBattery * 3;
    const sealBonus = lvl.seals * 50;
    const finalScore = lvl.score + timeBonus + batteryBonus + sealBonus;

    let stars = 1;
    if (finalScore >= cfg.starThresholds.three && lvl.seals >= cfg.maxSeals - 1) {
      stars = 3;
    } else if (finalScore >= cfg.starThresholds.two) {
      stars = 2;
    }

    // Persist progress
    const prevStars = app.save.stars[cfg.id] || 0;
    const prevBest = app.save.bestScores[cfg.id] || 0;
    app.save.stars[cfg.id] = Math.max(prevStars, stars);
    app.save.bestScores[cfg.id] = Math.max(prevBest, finalScore);
    if (cfg.id < LEVELS.length) {
      app.save.unlockedLevel = Math.max(app.save.unlockedLevel, cfg.id + 1);
    }
    writeSave(app.save);

    sound.playWin();
    clearInputStates();

    if (cfg.id === LEVELS.length) {
      // State 7: Final Victory!
      const totalStars = LEVELS.reduce((acc, l) => acc + (app.save.stars[l.id] || 0), 0);
      const totalScore = LEVELS.reduce((acc, l) => acc + (app.save.bestScores[l.id] || 0), 0);
      dom.victoryStarsDisplay.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      dom.victoryScore.textContent = finalScore;
      dom.victoryTotalScore.textContent = totalScore;
      dom.victoryTotalStars.textContent = `${totalStars} / ${LEVELS.length * 3}`;
      app.state = GAME_STATES.VICTORY;
    } else {
      // State 5: Level Completed
      dom.completeTitle.textContent = `Scroll ${cfg.id}: ${cfg.title}`;
      dom.completeStars.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      dom.completeScore.textContent = finalScore;
      dom.completeOres.textContent = `${lvl.separatedCount} / ${lvl.totalOresCount}`;
      dom.completeBattery.textContent = `${avgBattery}%`;
      dom.completeTime.textContent = formatTime(lvl.timeRemaining);
      app.state = GAME_STATES.LEVEL_COMPLETE;
    }
    setScreenVisibility();
  }

  function triggerGameOver(reason) {
    const lvl = app.level;
    clearInputStates();
    sound.playFail();
    dom.gameoverReason.textContent = reason;
    dom.gameoverScore.textContent = lvl.score;
    dom.gameoverOres.textContent = `${lvl.separatedCount} / ${lvl.totalOresCount}`;
    app.state = GAME_STATES.GAME_OVER;
    setScreenVisibility();
  }

  // ----------------------------- PARTICLES & TEXT ---------------------------
  function spawnInkBurst(x, y, count, color, speed) {
    const lvl = app.level;
    if (!lvl) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = speed * (0.35 + Math.random() * 0.85);
      lvl.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: 2 + Math.random() * 3.5,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7,
        color,
      });
    }
  }

  function addFloatingText(x, y, text, color, life = 1.0) {
    if (!app.level) return;
    app.level.floatingTexts.push({ x, y, text, color, life, maxLife: life });
  }

  // ----------------------------- HUD UPDATES --------------------------------
  function renderSealsHUD() {
    const lvl = app.level;
    if (!lvl) return;
    dom.hudSeals.innerHTML = '';
    for (let i = 0; i < lvl.maxSeals; i++) {
      const dot = document.createElement('span');
      dot.className = `seal-dot ${i >= lvl.seals ? 'lost' : ''}`;
      dom.hudSeals.appendChild(dot);
    }
  }

  function renderOreLegendHUD() {
    const lvl = app.level;
    if (!lvl) return;

    // Count remaining unseparated ores by type
    const counts = {};
    const addCount = (t) => {
      counts[t] = (counts[t] || 0) + 1;
    };
    lvl.cauldronOres.forEach((o) => addCount(o.typeId));
    lvl.reserveFinalOres.forEach((o) => addCount(o.typeId));
    lvl.nozzles.forEach((n) => {
      if (n.ore) addCount(n.ore.typeId);
    });
    lvl.flyingOres.forEach((f) => addCount(f.typeId));

    const uniqueTypes = Array.from(
      new Set([...lvl.cfg.ores, ...lvl.cfg.finalSequenceOres])
    );

    dom.hudOreLegend.innerHTML = '';
    uniqueTypes.forEach((typeId) => {
      const spec = ORE_TYPES[typeId];
      const rem = counts[typeId] || 0;
      const item = document.createElement('div');
      item.className = 'ore-legend-item';
      item.innerHTML = `
        <div class="ore-legend-left">
          <span class="ore-swatch" style="background:${spec.color}"></span>
          <strong>${spec.name}</strong>
          <span class="ore-weight-tag">(${spec.weightLabel})</span>
        </div>
        <span class="mono">${rem} left</span>
      `;
      dom.hudOreLegend.appendChild(item);
    });
  }

  function updateDynamicHUD() {
    const lvl = app.level;
    if (!lvl) return;

    const remaining = lvl.totalOresCount - lvl.separatedCount;
    const pct = Math.round((lvl.separatedCount / Math.max(1, lvl.totalOresCount)) * 100);

    dom.hudScore.textContent = lvl.score;
    dom.hudOresRemaining.textContent = `${remaining} / ${lvl.totalOresCount}`;
    dom.hudProgressPct.textContent = `${pct}%`;
    dom.hudProgressFill.style.width = `${pct}%`;

    dom.hudTimer.textContent = formatTime(lvl.timeRemaining);
    dom.hudTimer.classList.toggle('timer-warn', lvl.timeRemaining <= 15);

    const rpm = Math.round((Math.abs(lvl.angularVelocity) * 60) / (Math.PI * 2));
    dom.hudRpm.textContent = `${rpm} RPM`;

    // Battery 1
    const b1 = Math.round(lvl.battery1);
    dom.battery1Pct.textContent = `${b1}%`;
    dom.battery1Fill.style.width = `${b1}%`;
    const b1Low = b1 < 25;
    dom.battery1Box.classList.toggle('low-warning', b1Low);
    dom.battery1Warn.classList.toggle('hidden', !b1Low);

    // Battery 2
    const b2 = Math.round(lvl.battery2);
    dom.battery2Pct.textContent = `${b2}%`;
    dom.battery2Fill.style.width = `${b2}%`;
    const b2Low = b2 < lvl.cfg.battery2Drain || lvl.battery2WarnTimer > 0;
    dom.battery2Box.classList.toggle('low-warning', b2Low);
    dom.battery2Warn.classList.toggle('hidden', !b2Low);

    // Idle status pill
    dom.batteryIdleTag.textContent = lvl.isIdle ? 'IDLE CHARGING' : 'ACTIVE DRAIN';
    dom.batteryIdleTag.className = `status-pill ${lvl.isIdle ? 'idle' : 'active'}`;
  }

  // ----------------------------- RENDERING ----------------------------------
  function render() {
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    const lvl = app.level;
    if (!lvl) return;

    ctx.save();
    if (lvl.shakeTimer > 0) {
      const s = lvl.shakeIntensity * (lvl.shakeTimer / 0.22);
      ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
    }

    drawParchmentArenaBackground(lvl);
    drawCollectorRings(lvl);
    drawInkSpills(lvl);
    drawMovingBlockers(lvl);
    drawInkTrails(lvl);
    drawPredictionArcs(lvl);
    drawCentrifugeMachine(lvl);
    drawFlyingOres(lvl);
    drawParticlesAndTexts(lvl);
    drawLowBatteryCanvasWarning(lvl);

    ctx.restore();
  }

  function drawParchmentArenaBackground(lvl) {
    // Warm radial parchment vignette
    const grad = ctx.createRadialGradient(CX, CY, 40, CX, CY, 380);
    grad.addColorStop(0, '#fbf3df');
    grad.addColorStop(0.65, '#f0dfb9');
    grad.addColorStop(1, '#dcbf8a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Subtle decorative calligraphy compass circles
    ctx.save();
    ctx.strokeStyle = 'rgba(110, 74, 34, 0.14)';
    ctx.lineWidth = 1;
    [95, 148, 200, COLLECTOR_R].forEach((r) => {
      ctx.beginPath();
      ctx.arc(CX, CY, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Subtle 8-axis ink guidelines
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(CX + Math.cos(a) * (ROTOR_R + 12), CY + Math.sin(a) * (ROTOR_R + 12));
      ctx.lineTo(CX + Math.cos(a) * (COLLECTOR_R - 18), CY + Math.sin(a) * (COLLECTOR_R - 18));
      ctx.stroke();
    }

    // Outer scroll corner flourishes
    ctx.strokeStyle = 'rgba(122, 82, 36, 0.28)';
    ctx.lineWidth = 2;
    const pad = 18;
    ctx.strokeRect(pad, pad, CANVAS_W - pad * 2, CANVAS_H - pad * 2);
    ctx.strokeRect(pad + 5, pad + 5, CANVAS_W - (pad + 5) * 2, CANVAS_H - (pad + 5) * 2);

    // Unified subtle outer collector track in Level 1
    if (lvl.cfg.unifiedOuterRing) {
      ctx.beginPath();
      ctx.arc(CX, CY, COLLECTOR_R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(158, 111, 52, 0.28)';
      ctx.lineWidth = COLLECTOR_THICKNESS + 4;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCollectorRings(lvl) {
    for (const col of lvl.collectors) {
      const start = col.angle - col.span * 0.5;
      const end = col.angle + col.span * 0.5;

      ctx.save();
      // Outer brass housing groove
      ctx.beginPath();
      ctx.arc(CX, CY, COLLECTOR_R, start, end);
      ctx.strokeStyle = '#3a2412';
      ctx.lineWidth = COLLECTOR_THICKNESS + 6;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Colored collector channel
      ctx.beginPath();
      ctx.arc(CX, CY, COLLECTOR_R, start, end);
      ctx.strokeStyle = col.color;
      ctx.lineWidth = COLLECTOR_THICKNESS - 2 + col.pulse * 7;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Inner gold trim highlight
      ctx.beginPath();
      ctx.arc(CX, CY, COLLECTOR_R - COLLECTOR_THICKNESS * 0.35, start + 0.04, end - 0.04);
      ctx.strokeStyle = 'rgba(248, 224, 158, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw accepted ore emblem(s) at the center of the arc
      const badgeR = COLLECTOR_R + 28;
      const bx = CX + Math.cos(col.angle) * badgeR;
      const by = CY + Math.sin(col.angle) * badgeR;

      // Pill background for collector label
      ctx.fillStyle = 'rgba(248, 238, 214, 0.92)';
      ctx.strokeStyle = col.color;
      ctx.lineWidth = 1.8;
      const count = col.accepts.length;
      const pillW = count > 1 ? 66 : 44;
      drawRoundedRect(ctx, bx - pillW / 2, by - 13, pillW, 26, 13);
      ctx.fill();
      ctx.stroke();

      // Gem icon(s) inside pill
      col.accepts.forEach((typeId, idx) => {
        const spec = ORE_TYPES[typeId];
        const ox = count > 1 ? bx + (idx === 0 ? -13 : 13) : bx;
        drawOreOrb(ox, by, 7.5, spec, false);
      });

      ctx.restore();
    }
  }

  function drawInkSpills(lvl) {
    for (const spill of lvl.inkSpills) {
      const sx = CX + Math.cos(spill.angle) * spill.radius;
      const sy = CY + Math.sin(spill.angle) * spill.radius;

      ctx.save();
      if (spill.state === 'dry') {
        // Faint dry parchment stain
        ctx.beginPath();
        ctx.arc(sx, sy, SPILL_RADIUS * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(66, 41, 22, 0.2)';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (spill.state === 'warn') {
        // Pulsing warning ring & countdown arc
        const pulse = 0.5 + 0.5 * Math.sin(lvl.elapsed * 16);
        ctx.beginPath();
        ctx.arc(sx, sy, SPILL_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(181, 50, 38, ${0.12 + pulse * 0.16})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sx, sy, SPILL_RADIUS, -Math.PI / 2, -Math.PI / 2 + spill.warnProgress * Math.PI * 2);
        ctx.strokeStyle = '#b53226';
        ctx.lineWidth = 3.5;
        ctx.stroke();

        ctx.fillStyle = '#8b1e14';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', sx, sy);
      } else {
        // Active glossy sumi-e ink spill blot
        const r = SPILL_RADIUS * spill.splatScale;
        ctx.fillStyle = '#18110d';
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          const wobble = 1 + 0.16 * Math.sin(k * 2.7 + spill.angle * 3);
          const px = sx + Math.cos(a) * r * wobble;
          const py = sy + Math.sin(a) * r * wobble;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        // Wet ink sheen
        ctx.beginPath();
        ctx.arc(sx - r * 0.28, sy - r * 0.28, r * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 248, 232, 0.22)';
        ctx.fill();

        // Danger rim
        ctx.beginPath();
        ctx.arc(sx, sy, r + 2, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(181, 50, 38, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawMovingBlockers(lvl) {
    for (const b of lvl.blockers) {
      const start = b.angle - b.arcSpan * 0.5;
      const end = b.angle + b.arcSpan * 0.5;
      ctx.save();
      ctx.beginPath();
      ctx.arc(CX, CY, b.radius, start, end);
      ctx.strokeStyle = '#3c2512';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(CX, CY, b.radius, start, end);
      ctx.strokeStyle = '#c8953e';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawInkTrails(lvl) {
    ctx.save();
    for (const tr of lvl.inkTrails) {
      const alpha = (tr.life / tr.maxLife) * 0.52;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = tr.color;
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, tr.width * (tr.life / tr.maxLife), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPredictionArcs(lvl) {
    const nozzle = lvl.nozzles[lvl.activeNozzleIndex];
    if (!nozzle || !nozzle.ore) return;
    const ore = nozzle.ore;
    const launchAngle = lvl.rotorAngle + nozzle.angleOffset;
    const absOmega = Math.abs(lvl.angularVelocity);
    const effectiveThreshold = ore.spec.releaseOmega;
    const willLaunch = absOmega >= effectiveThreshold || lvl.dashTimer > 0.15;

    // Preview either current velocity or gentle radial aim guide
    const simOmega = willLaunch
      ? lvl.angularVelocity
      : (Math.sign(lvl.angularVelocity) || lvl.lastSpinDir) * effectiveThreshold * 0.45;
    const radialV = ore.spec.launchSpeed;
    const tangentialV = simOmega * ROTOR_R * ore.spec.tangentScale;

    let px = CX + Math.cos(launchAngle) * TRACK_LAUNCH_R;
    let py = CY + Math.sin(launchAngle) * TRACK_LAUNCH_R;
    let vx = Math.cos(launchAngle) * radialV - Math.sin(launchAngle) * tangentialV;
    let vy = Math.sin(launchAngle) * radialV + Math.cos(launchAngle) * tangentialV;

    ctx.save();
    const steps = willLaunch ? 15 : 8;
    const stepDt = 0.036;
    for (let s = 0; s < steps; s++) {
      const drag = Math.exp(-ore.spec.airDrag * stepDt);
      vx *= drag;
      vy *= drag;
      px += vx * stepDt;
      py += vy * stepDt;

      ctx.globalAlpha = (1 - s / steps) * (willLaunch ? 0.65 : 0.3);
      ctx.fillStyle = willLaunch ? ore.spec.color : '#4a2e18';
      ctx.beginPath();
      ctx.arc(px, py, willLaunch ? 3.2 : 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCentrifugeMachine(lvl) {
    ctx.save();

    // Outer shadow under centrifuge drum
    ctx.beginPath();
    ctx.arc(CX, CY + 4, ROTOR_R + 6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(28, 16, 6, 0.22)';
    ctx.fill();

    // Rotating Outer Brass Ring
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(lvl.rotorAngle);

    // Main rotor disk
    const diskGrad = ctx.createRadialGradient(0, 0, CAULDRON_R - 8, 0, 0, ROTOR_R);
    diskGrad.addColorStop(0, '#302116');
    diskGrad.addColorStop(0.58, '#8a602b');
    diskGrad.addColorStop(0.88, '#c69340');
    diskGrad.addColorStop(1, '#583918');
    ctx.beginPath();
    ctx.arc(0, 0, ROTOR_R, 0, Math.PI * 2);
    ctx.fillStyle = diskGrad;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#2a180b';
    ctx.stroke();

    // Decorative mechanical gear spokes & calligraphy engravings
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (CAULDRON_R + 2), Math.sin(a) * (CAULDRON_R + 2));
      ctx.lineTo(Math.cos(a) * (ROTOR_R - 8), Math.sin(a) * (ROTOR_R - 8));
      ctx.strokeStyle = 'rgba(32, 19, 9, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Brass rivets
      ctx.beginPath();
      ctx.arc(Math.cos(a + 0.2) * (ROTOR_R - 11), Math.sin(a + 0.2) * (ROTOR_R - 11), 3, 0, Math.PI * 2);
      ctx.fillStyle = '#f2cf7c';
      ctx.fill();
    }

    // Counterweight on opposite side if single nozzle
    if (lvl.nozzles.length === 1) {
      ctx.beginPath();
      ctx.arc(-ROTOR_R + 22, 0, 12, 0, Math.PI * 2);
      ctx.fillStyle = '#472d16';
      ctx.fill();
      ctx.strokeStyle = '#e4bc69';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Draw Nozzle Extraction Tracks
    for (let idx = 0; idx < lvl.nozzles.length; idx++) {
      const nozzle = lvl.nozzles[idx];
      const isArmed = idx === lvl.activeNozzleIndex;
      ctx.save();
      ctx.rotate(nozzle.angleOffset);

      // Brass chute walls
      ctx.fillStyle = isArmed ? '#22150c' : '#32251b';
      drawRoundedRect(ctx, TRACK_START_R - 6, -15, TRACK_LAUNCH_R - TRACK_START_R + 18, 30, 8);
      ctx.fill();
      ctx.strokeStyle = isArmed ? '#f0c766' : '#8d6e43';
      ctx.lineWidth = isArmed ? 2.5 : 1.5;
      ctx.stroke();

      // Glowing launch mouth chevron on armed lane
      ctx.beginPath();
      ctx.moveTo(ROTOR_R - 2, -11);
      ctx.lineTo(ROTOR_R + 10, 0);
      ctx.lineTo(ROTOR_R - 2, 11);
      ctx.closePath();
      ctx.fillStyle = isArmed ? (lvl.dashTimer > 0 ? '#70d2e8' : '#f0c766') : 'rgba(141, 110, 67, 0.45)';
      ctx.fill();

      // Primed Ore inside this nozzle track
      if (nozzle.ore) {
        drawOreOrb(nozzle.slideRadius, 0, nozzle.ore.spec.radius, nozzle.ore.spec, isArmed);
      }
      ctx.restore();
    }

    ctx.restore(); // End rotor transform

    // Central Ink Cauldron Bowl (Stationary glass-and-ink basin)
    const bowlGrad = ctx.createRadialGradient(CX - 10, CY - 10, 6, CX, CY, CAULDRON_R);
    bowlGrad.addColorStop(0, '#f7ebd2');
    bowlGrad.addColorStop(0.7, '#e2cb9d');
    bowlGrad.addColorStop(1, '#b58d52');
    ctx.beginPath();
    ctx.arc(CX, CY, CAULDRON_R, 0, Math.PI * 2);
    ctx.fillStyle = bowlGrad;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#362110';
    ctx.stroke();

    // Subtle swirling ink spiral inside cauldron
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(lvl.rotorAngle * 0.6);
    ctx.strokeStyle = 'rgba(28, 20, 14, 0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let t = 0; t < Math.PI * 3.5; t += 0.2) {
      const r = t * 4.5;
      if (r > CAULDRON_R - 8) break;
      const sx = Math.cos(t) * r;
      const sy = Math.sin(t) * r;
      if (t === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();

    // Draw Mixed Ores swirling in Cauldron
    for (const ore of lvl.cauldronOres) {
      drawOreOrb(ore.x, ore.y, ore.spec.radius, ore.spec, false);
    }

    ctx.restore();
  }

  function drawFlyingOres(lvl) {
    for (const f of lvl.flyingOres) {
      // Ink comet tail
      if (f.trail.length > 1) {
        ctx.save();
        for (let k = 1; k < f.trail.length; k++) {
          const t = k / f.trail.length;
          ctx.beginPath();
          ctx.moveTo(f.trail[k - 1].x, f.trail[k - 1].y);
          ctx.lineTo(f.trail[k].x, f.trail[k].y);
          ctx.strokeStyle = f.spec.color;
          ctx.globalAlpha = t * 0.55;
          ctx.lineWidth = f.spec.radius * 1.15 * t;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
        ctx.restore();
      }
      drawOreOrb(f.x, f.y, f.spec.radius, f.spec, true);
    }
  }

  function drawOreOrb(x, y, r, spec, highlight) {
    ctx.save();
    if (highlight) {
      ctx.shadowColor = spec.glow;
      ctx.shadowBlur = 10;
    }
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.15, x, y, r);
    g.addColorStop(0, spec.glow);
    g.addColorStop(0.55, spec.color);
    g.addColorStop(1, spec.rimColor);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#1c140e';
    ctx.stroke();

    // Calligraphy character glyph on larger/active ores
    if (r >= 9) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 248, 232, 0.9)';
      ctx.font = `700 ${Math.round(r * 0.95)}px Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(spec.glyph, x, y + 0.5);
    }
    ctx.restore();
  }

  function drawParticlesAndTexts(lvl) {
    ctx.save();
    for (const p of lvl.particles) {
      ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (const ft of lvl.floatingTexts) {
      ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.font = '700 15px "Cinzel", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#fbf3df';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.restore();
  }

  function drawLowBatteryCanvasWarning(lvl) {
    if (lvl.battery1 < 20) {
      ctx.save();
      ctx.globalAlpha = 0.65 + 0.35 * Math.sin(lvl.elapsed * 10);
      ctx.fillStyle = '#b53226';
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('LOW DRIVE BATTERY — RELEASE TO RECHARGE', CX, 38);
      ctx.restore();
    }
  }

  function drawRoundedRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  // ----------------------------- MAIN LOOP ----------------------------------
  function gameLoop(timestamp) {
    if (!app.lastFrameTime) app.lastFrameTime = timestamp;
    const rawDt = (timestamp - app.lastFrameTime) / 1000;
    app.lastFrameTime = timestamp;
    const dt = Math.min(rawDt, 0.05);

    if (app.state === GAME_STATES.PLAYING) {
      updateSimulation(dt);
    }
    if (
      app.state === GAME_STATES.PLAYING ||
      app.state === GAME_STATES.PAUSED ||
      app.state === GAME_STATES.LEVEL_COMPLETE ||
      app.state === GAME_STATES.GAME_OVER ||
      app.state === GAME_STATES.VICTORY
    ) {
      render();
    }

    requestAnimationFrame(gameLoop);
  }

  // ----------------------------- INPUT LISTENERS ----------------------------
  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      app.keys.left = true;
      dom.ctrlCcw.classList.add('pressed');
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      app.keys.right = true;
      dom.ctrlCw.classList.add('pressed');
    } else if (e.code === 'Space') {
      if (app.state === GAME_STATES.PLAYING) {
        e.preventDefault();
        triggerDash();
      }
    } else if (e.code === 'KeyQ') {
      if (app.state === GAME_STATES.PLAYING) {
        cyclePrimedOre();
      }
    } else if (e.code === 'KeyR') {
      if (
        app.state === GAME_STATES.PLAYING ||
        app.state === GAME_STATES.PAUSED ||
        app.state === GAME_STATES.GAME_OVER
      ) {
        startLevel(app.currentLevelIndex);
      }
    } else if (e.code === 'Escape') {
      if (app.state === GAME_STATES.PLAYING || app.state === GAME_STATES.PAUSED) {
        togglePause();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      app.keys.left = false;
      dom.ctrlCcw.classList.remove('pressed');
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      app.keys.right = false;
      dom.ctrlCw.classList.remove('pressed');
    }
  });

  // Mouse controls on HUD Machine Buttons
  function bindHoldButton(btn, prop) {
    const down = (e) => {
      e.preventDefault();
      sound.unlock();
      app.mouseCtrl[prop] = true;
      btn.classList.add('pressed');
    };
    const up = () => {
      app.mouseCtrl[prop] = false;
      btn.classList.remove('pressed');
    };
    btn.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
  }
  bindHoldButton(dom.ctrlCcw, 'ccw');
  bindHoldButton(dom.ctrlCw, 'cw');

  dom.ctrlDash.addEventListener('click', () => {
    sound.unlock();
    triggerDash();
  });
  dom.ctrlSwap.addEventListener('click', () => {
    sound.unlock();
    cyclePrimedOre();
  });

  // Direct Canvas Mouse Interaction: click ore in cauldron to prime it, or hold left/right of hub to spin
  dom.canvas.addEventListener('pointerdown', (e) => {
    if (app.state !== GAME_STATES.PLAYING || !app.level) return;
    sound.unlock();
    const rect = dom.canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;

    // Check if user clicked an ore inside the cauldron -> swap into armed nozzle
    const distFromCenter = Math.hypot(x - CX, y - CY);
    if (distFromCenter <= CAULDRON_R + 6) {
      for (let i = 0; i < app.level.cauldronOres.length; i++) {
        const ore = app.level.cauldronOres[i];
        if (Math.hypot(x - ore.x, y - ore.y) <= ore.spec.radius + 8) {
          const armed = app.level.nozzles[app.level.activeNozzleIndex];
          if (armed && armed.ore) {
            const old = armed.ore;
            old.x = ore.x;
            old.y = ore.y;
            app.level.cauldronOres.splice(i, 1, old);
            armed.ore = ore;
            armed.slideRadius = TRACK_START_R;
            sound.tone(480, 0.08, 'sine', 0.06);
          }
          return;
        }
      }
    } else if (distFromCenter <= ROTOR_R + 14 && app.level.nozzles.length > 1) {
      // Clicking a secondary nozzle track arms it directly
      const clickAng = Math.atan2(y - CY, x - CX);
      for (let idx = 0; idx < app.level.nozzles.length; idx++) {
        const nAng = app.level.rotorAngle + app.level.nozzles[idx].angleOffset;
        if (Math.abs(angleDiff(clickAng, nAng)) < 0.35 && app.level.nozzles[idx].ore) {
          app.level.activeNozzleIndex = idx;
          addFloatingText(CX, CY - 82, `Lane ${idx === 0 ? 'A' : 'B'} Armed`, '#4a2e18', 0.75);
          sound.tone(520, 0.08, 'sine', 0.05);
          return;
        }
      }
    }

    // Otherwise, hold left or right side of canvas to spin CCW / CW
    app.mouseCtrl.canvasDir = x < CX ? -1 : 1;
  });

  window.addEventListener('pointerup', () => {
    app.mouseCtrl.canvasDir = 0;
  });

  // Navigation & UI Buttons
  dom.btnSound.addEventListener('click', () => {
    sound.enabled = !sound.enabled;
    dom.soundIcon.textContent = sound.enabled ? '🔊' : '🔇';
    if (sound.enabled) sound.unlock();
  });

  dom.btnRestart.addEventListener('click', () => startLevel(app.currentLevelIndex));
  dom.btnPause.addEventListener('click', togglePause);

  dom.menuPlayBtn.addEventListener('click', () => {
    sound.unlock();
    startLevel(Math.min(app.save.unlockedLevel - 1, LEVELS.length - 1));
  });
  dom.menuLevelsBtn.addEventListener('click', () => {
    sound.unlock();
    showLevelSelect();
  });
  dom.menuHowtoBtn.addEventListener('click', () => {
    dom.menuHowtoPanel.classList.toggle('hidden');
  });

  dom.levelsBackBtn.addEventListener('click', showMenu);
  dom.levelsResetBtn.addEventListener('click', () => {
    app.save = { unlockedLevel: 1, stars: {}, bestScores: {} };
    writeSave(app.save);
    renderLevelSelect();
  });

  dom.pauseResumeBtn.addEventListener('click', togglePause);
  dom.pauseRestartBtn.addEventListener('click', () => startLevel(app.currentLevelIndex));
  dom.pauseLevelsBtn.addEventListener('click', showLevelSelect);
  dom.pauseMenuBtn.addEventListener('click', showMenu);

  dom.completeNextBtn.addEventListener('click', () => {
    startLevel(Math.min(app.currentLevelIndex + 1, LEVELS.length - 1));
  });
  dom.completeReplayBtn.addEventListener('click', () => startLevel(app.currentLevelIndex));
  dom.completeLevelsBtn.addEventListener('click', showLevelSelect);

  dom.gameoverRetryBtn.addEventListener('click', () => startLevel(app.currentLevelIndex));
  dom.gameoverLevelsBtn.addEventListener('click', showLevelSelect);
  dom.gameoverMenuBtn.addEventListener('click', showMenu);

  dom.victoryLevelsBtn.addEventListener('click', showLevelSelect);
  dom.victoryReplayBtn.addEventListener('click', () => startLevel(LEVELS.length - 1));
  dom.victoryMenuBtn.addEventListener('click', showMenu);

  // ----------------------------- STARTUP ------------------------------------
  showMenu();
  requestAnimationFrame(gameLoop);
})();
