(() => {
  'use strict';

  const CHESSGROUND_URL = 'https://cdn.jsdelivr.net/npm/@lichess-org/chessground@10.1.1/dist/chessground.min.js';
  const CHESSJS_URL = 'https://cdn.jsdelivr.net/npm/chess.js@1.4.0/dist/esm/chess.js';
  const TRAINER_VERSION = '1.0.12';
  const TRAINER_BUILD = '20261205-2325';
  const SET_ALGORITHM_VERSION = 'wp-gen-5';
  const BANK = window.CTT_BANK || { version: 'missing', candidates: [] };
  const candidates = Array.isArray(BANK.candidates) ? BANK.candidates : [];
  const candidateById = new Map(candidates.map(c => [c.id, c]));
  const POS_BANK = window.CTT_POS_BANK || { version: 'missing', problems: [] };
  const posProblems = Array.isArray(POS_BANK.problems) ? POS_BANK.problems : [];
  const posById = new Map(posProblems.map(p => [p.id, p]));
  const POS_SOURCES = (Array.isArray(POS_BANK.sources) ? POS_BANK.sources : []).map(s => ({ key: s.key || String(s.source || '').split(/[,(]/)[0].trim(), label: s.source, count: s.count, topicThemes: s.topicThemes !== false }));
  const posSourceByKey = new Map(POS_SOURCES.map(s => [s.key, s]));

  const RATING_CONVERSION_SOURCE = 'ChessGoals rating comparison';
  const RATING_CONVERSION_VERSION = 'chessgoals-2026-07-v1';
  const RATING_CONVERSION_DATE = 'July 2026';
  const CHESSGOALS_ROWS = Object.freeze([{"blitz":500,"chessComBullet":550,"chessComRapid":815,"uscf":925,"fide":null,"lichessBlitz":1090,"lichessBullet":1060,"lichessRapid":1290,"lichessClassical":1505},{"blitz":600,"chessComBullet":615,"chessComRapid":905,"uscf":1000,"fide":null,"lichessBlitz":1160,"lichessBullet":1120,"lichessRapid":1360,"lichessClassical":1540},{"blitz":700,"chessComBullet":685,"chessComRapid":995,"uscf":1075,"fide":null,"lichessBlitz":1225,"lichessBullet":1180,"lichessRapid":1425,"lichessClassical":1575},{"blitz":800,"chessComBullet":760,"chessComRapid":1085,"uscf":1150,"fide":null,"lichessBlitz":1290,"lichessBullet":1240,"lichessRapid":1490,"lichessClassical":1610},{"blitz":900,"chessComBullet":840,"chessComRapid":1170,"uscf":1220,"fide":null,"lichessBlitz":1360,"lichessBullet":1305,"lichessRapid":1555,"lichessClassical":1650},{"blitz":1000,"chessComBullet":920,"chessComRapid":1255,"uscf":1285,"fide":null,"lichessBlitz":1425,"lichessBullet":1375,"lichessRapid":1615,"lichessClassical":1690},{"blitz":1100,"chessComBullet":1010,"chessComRapid":1340,"uscf":1350,"fide":1660,"lichessBlitz":1490,"lichessBullet":1445,"lichessRapid":1680,"lichessClassical":1730},{"blitz":1150,"chessComBullet":1055,"chessComRapid":1380,"uscf":1385,"fide":1665,"lichessBlitz":1525,"lichessBullet":1480,"lichessRapid":1710,"lichessClassical":1750},{"blitz":1200,"chessComBullet":1100,"chessComRapid":1420,"uscf":1415,"fide":1670,"lichessBlitz":1555,"lichessBullet":1515,"lichessRapid":1740,"lichessClassical":1770},{"blitz":1250,"chessComBullet":1145,"chessComRapid":1460,"uscf":1445,"fide":1675,"lichessBlitz":1590,"lichessBullet":1550,"lichessRapid":1765,"lichessClassical":1795},{"blitz":1300,"chessComBullet":1195,"chessComRapid":1500,"uscf":1475,"fide":1685,"lichessBlitz":1620,"lichessBullet":1585,"lichessRapid":1795,"lichessClassical":1815},{"blitz":1350,"chessComBullet":1240,"chessComRapid":1540,"uscf":1510,"fide":1700,"lichessBlitz":1655,"lichessBullet":1625,"lichessRapid":1825,"lichessClassical":1835},{"blitz":1400,"chessComBullet":1290,"chessComRapid":1580,"uscf":1540,"fide":1710,"lichessBlitz":1685,"lichessBullet":1660,"lichessRapid":1850,"lichessClassical":1860},{"blitz":1450,"chessComBullet":1340,"chessComRapid":1620,"uscf":1570,"fide":1725,"lichessBlitz":1720,"lichessBullet":1700,"lichessRapid":1880,"lichessClassical":1880},{"blitz":1500,"chessComBullet":1385,"chessComRapid":1655,"uscf":1600,"fide":1740,"lichessBlitz":1755,"lichessBullet":1735,"lichessRapid":1905,"lichessClassical":1900},{"blitz":1550,"chessComBullet":1435,"chessComRapid":1690,"uscf":1630,"fide":1760,"lichessBlitz":1785,"lichessBullet":1775,"lichessRapid":1935,"lichessClassical":1925},{"blitz":1600,"chessComBullet":1485,"chessComRapid":1730,"uscf":1655,"fide":1780,"lichessBlitz":1820,"lichessBullet":1815,"lichessRapid":1960,"lichessClassical":1945},{"blitz":1650,"chessComBullet":1540,"chessComRapid":1765,"uscf":1685,"fide":1800,"lichessBlitz":1850,"lichessBullet":1855,"lichessRapid":1990,"lichessClassical":1970},{"blitz":1700,"chessComBullet":1590,"chessComRapid":1800,"uscf":1715,"fide":1820,"lichessBlitz":1885,"lichessBullet":1890,"lichessRapid":2015,"lichessClassical":1990},{"blitz":1750,"chessComBullet":1640,"chessComRapid":1835,"uscf":1745,"fide":1840,"lichessBlitz":1915,"lichessBullet":1930,"lichessRapid":2040,"lichessClassical":2015},{"blitz":1800,"chessComBullet":1690,"chessComRapid":1870,"uscf":1775,"fide":1865,"lichessBlitz":1950,"lichessBullet":1970,"lichessRapid":2065,"lichessClassical":2035},{"blitz":1850,"chessComBullet":1745,"chessComRapid":1900,"uscf":1805,"fide":1890,"lichessBlitz":1980,"lichessBullet":2010,"lichessRapid":2090,"lichessClassical":2055},{"blitz":1900,"chessComBullet":1795,"chessComRapid":1935,"uscf":1835,"fide":1915,"lichessBlitz":2015,"lichessBullet":2050,"lichessRapid":2115,"lichessClassical":2080},{"blitz":1950,"chessComBullet":1850,"chessComRapid":1965,"uscf":1860,"fide":1940,"lichessBlitz":2045,"lichessBullet":2095,"lichessRapid":2140,"lichessClassical":2100},{"blitz":2000,"chessComBullet":1900,"chessComRapid":1995,"uscf":1890,"fide":1965,"lichessBlitz":2080,"lichessBullet":2135,"lichessRapid":2165,"lichessClassical":2120},{"blitz":2100,"chessComBullet":2005,"chessComRapid":2055,"uscf":1950,"fide":2020,"lichessBlitz":2145,"lichessBullet":2215,"lichessRapid":2215,"lichessClassical":2165},{"blitz":2200,"chessComBullet":2110,"chessComRapid":2110,"uscf":2010,"fide":2075,"lichessBlitz":2210,"lichessBullet":2300,"lichessRapid":2260,"lichessClassical":2205},{"blitz":2300,"chessComBullet":2215,"chessComRapid":2165,"uscf":2070,"fide":2135,"lichessBlitz":2275,"lichessBullet":2380,"lichessRapid":2310,"lichessClassical":2245},{"blitz":2400,"chessComBullet":2320,"chessComRapid":2215,"uscf":2130,"fide":2190,"lichessBlitz":2340,"lichessBullet":2465,"lichessRapid":2355,"lichessClassical":2280},{"blitz":2500,"chessComBullet":2425,"chessComRapid":2260,"uscf":2195,"fide":2245,"lichessBlitz":2410,"lichessBullet":2550,"lichessRapid":2400,"lichessClassical":2320},{"blitz":2600,"chessComBullet":2530,"chessComRapid":2300,"uscf":2255,"fide":2300,"lichessBlitz":2475,"lichessBullet":2635,"lichessRapid":2445,"lichessClassical":2350},{"blitz":2700,"chessComBullet":2630,"chessComRapid":2340,"uscf":2325,"fide":2350,"lichessBlitz":2540,"lichessBullet":2715,"lichessRapid":2490,"lichessClassical":2385},{"blitz":2800,"chessComBullet":2725,"chessComRapid":2375,"uscf":2390,"fide":2400,"lichessBlitz":2610,"lichessBullet":2800,"lichessRapid":2530,"lichessClassical":2415},{"blitz":2900,"chessComBullet":2825,"chessComRapid":2405,"uscf":2460,"fide":2445,"lichessBlitz":2675,"lichessBullet":2885,"lichessRapid":2575,"lichessClassical":2440},{"blitz":3000,"chessComBullet":2915,"chessComRapid":2430,"uscf":2535,"fide":2485,"lichessBlitz":2745,"lichessBullet":2970,"lichessRapid":2615,"lichessClassical":2465}]);
  const RATING_SYSTEM_FIELD = Object.freeze({
    'Chess.com Blitz':'blitz','Chess.com Rapid':'chessComRapid','Chess.com Bullet':'chessComBullet',
    'Lichess Blitz':'lichessBlitz','Lichess Rapid':'lichessRapid','Lichess Bullet':'lichessBullet','Lichess Classical':'lichessClassical',
    'USCF':'uscf','FIDE':'fide'
  });
  const RATING_TYPICAL_HALF_RANGE = Object.freeze({
    'Chess.com Rapid':115,'Chess.com Bullet':135,'Lichess Blitz':70,'Lichess Rapid':90,'Lichess Bullet':115,'Lichess Classical':90,'USCF':120,'FIDE':75
  });
  // Anchor chosen for this trainer: USCF 2000 -> Lichess puzzle target 2000.
  // ChessGoals maps USCF 2000 to about Chess.com Blitz 2183 by interpolation.
  const PUZZLE_TARGET_BASELINE_OFFSET = 183.3333333333;

  const STORAGE = {
    attempts: 'imz.attempts.v1',
    completions: 'imz.completions.v1',
    session: 'imz.session.v2',
    settings: 'imz.settings.v2',
    profile: 'imz.profile.v1',
    events: 'imz.events.v1',
    seen: 'imz.seen.v1',
    flags: 'imz.flags.v1',
    positional: 'imz.positional.v1',
    mode: 'imz.mode.v1',
  };

  const BASE_THEME_QUOTAS = Object.freeze({
    'Fork': 21,
    'Double Attack': 16,
    'Pin': 14,
    'Remove the Defender': 14,
    'Deflection': 26,
    'Attraction / Decoy': 14,
    'Intermediate Moves': 14,
    'Discovered Attack': 12,
    'Discovered Check': 10,
    'Counter-Threats': 10,
    'Interference': 15,
    'Clearance': 10,
    'Counter-Tactics': 10,
    'Skewer': 10,
    'X-Ray': 8,
    'Blocking': 8,
    'Promotion': 8,
    'Open the King': 8,
    'Double Check': 5,
    'Windmill': 4,
    'Underpromotion': 3,
  });
  const THEMES = Object.keys(BASE_THEME_QUOTAS);
  const MERGED_THEMES = Object.freeze({'Distraction':'Deflection','Throwing a Bomb':'Interference','Annihilation':'Remove the Defender','Destroying':'Open the King','Remove the defender':'Remove the Defender','Open the king':'Open the King'}); // retired or renamed theme -> current theme
  const CORE_CALIBRATION_THEMES = [
    'Fork','Double Attack','Pin','Remove the Defender','Deflection','Attraction / Decoy',
    'Intermediate Moves','Discovered Attack','Discovered Check','Interference','Clearance','Skewer','X-Ray'
  ];
  const TRANSFER_EXCLUDED_RARE = new Set(['Windmill','Underpromotion']);
  const SRS_INTERVAL_DAYS = [1, 3, 7, 14, 30];
  const PROGRESS_CHECK_SIZE = 20;
  const CALIBRATION_SIZE = 24;
  const PUZZLE_LEVEL_METHOD_VERSION = 'first-exposure-logistic-v1';
  const CALIBRATION_METHOD_VERSION = 'adaptive-24-v1';
  const PROGRESS_CHECK_DELAY_DAYS = 1;
  const DELAYED_PROGRESS_DAYS = 30;
  const PROGRESS_CHECK_VERSION = 'progress-2-optional';
  const GRADUATION_RULE_VERSION = 'graduation-2-optional-checks';
  const GRADUATION_THRESHOLDS = Object.freeze({
    combinedProgressAccuracy: 0.90,
    eachProgressAccuracy: 0.85,
    trainingAccuracy: 0.95,
    speedImprovement: 0.20,
  });

  const themeIndex = new Map(THEMES.map(t => [t, []]));
  for (const c of candidates) {
    const eligible = c.eligible || {};
    for (const theme of Object.keys(eligible)) if (themeIndex.has(theme)) themeIndex.get(theme).push(c);
  }
  // Fill the scarcest motifs first so a Windmill candidate is not consumed earlier as a generic Discovered Check, etc.
  const THEME_SELECTION_ORDER = [...THEMES].sort((a,b) => (themeIndex.get(a)?.length || 0) - (themeIndex.get(b)?.length || 0));
  const CURATED_GAMES = new Set(candidates.filter(c => c.curatedTheme).map(c => c.gameUrl).filter(Boolean));

  const DEFAULT_SETTINGS = Object.freeze({
    settingsVersion: 4,
    boardTheme: 'brown',
    pieceSet: 'cburnett',
    coordinates: 'outside',
    boardSize: 'auto',
    moveInput: 'both',
    showDests: true,
    lastMove: true,
    checkHighlight: true,
    animation: 'normal',
    appearance: 'dark',
    showTimer: true,
    revealTheme: true,
    sounds: false,
    sessionSize: 10,
    autoAdvanceMs: 5000,
    puzzleTimeLimitSec: 60,
    posSessionSize: 10,
    posDifficulty: 'standard',
    posActiveCap: 25,
    mixedSessionSize: 20,
    mixedPositionalShare: 33,
    posSources: [],
  });
  const BOARD_THEMES = ['brown','blue','green','gray','purple','slate'];
  const PIECE_SETS = ['cburnett','modern','outline'];
  const BOARD_SIZES = ['compact','standard','large','auto'];
  // Time limit per tactics puzzle, in seconds. 0 = no limit.
  const TIME_LIMITS = [0,30,60,90,120,180,300];

  let Chessground;
  let Chess;
  let ground;
  let chess;
  let settings = loadSettings();
  let profile = loadProfile();
  let session = null;
  let pendingSession = null;
  let currentPuzzle = null;
  let currentAssignment = null;
  let solverColor = null;
  let solutionIndex = 1;
  let puzzleStartPerf = 0;
  let puzzleStartIso = null;
  let puzzlePausedAccumulatedMs = 0;
  let puzzlePauseStartedPerf = 0;
  let puzzleResolved = false;
  let puzzleFinalElapsedMs = null;
  let puzzleTimedOut = false;   // the current tactics puzzle ran out of time
  let timeoutReveal = null;     // remaining solution moves still to be played on the board after a timeout
  let pendingPromotion = null;
  let interactionLocked = true;
  let ticker = null;
  let autoAdvanceTimer = null;
  let opponentMoveTimer = null;
  let pendingOpponentReply = false;
  let activeHintMove = null;
  let audioContext = null;

  const el = id => document.getElementById(id);
  const boardEl = el('board');
  const boardStage = el('boardStage');
  const feedbackEl = el('feedback');
  const homePanel = el('homePanel');
  const loadingOverlay = el('loadingOverlay');
  const loadingText = el('loadingText');
  const promotionDialog = el('promotionDialog');
  const settingsDialog = el('settingsDialog');
  const gettingStartedDialog = el('gettingStartedDialog');
  const settingsForm = el('settingsForm');
  const playerDialog = el('playerDialog');
  const pausedOverlay = el('pausedOverlay');

  function nowIso() { return new Date().toISOString(); }
  function uuid() { return crypto?.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`; }
  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
  function round25(n) { return Math.round(n / 25) * 25; }
  function safeParse(json, fallback) { try { return JSON.parse(json); } catch { return fallback; } }
  function escapeHtml(value) { return String(value ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
  function colorName(turn) { return turn === 'w' ? 'white' : 'black'; }
  function boardFen() { return chess.fen().split(' ')[0]; }
  function formatMs(ms, tenths = false) {
    if (!Number.isFinite(ms)) return '—';
    const total = Math.max(0, ms) / 1000;
    const min = Math.floor(total / 60);
    const sec = total - min * 60;
    return `${min}:${sec.toFixed(tenths ? 1 : 0).padStart(tenths ? 4 : 2, '0')}`;
  }
  function formatSessionMs(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return h ? `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}` : `${m}:${String(sec).padStart(2,'0')}`;
  }
  function median(values) {
    if (!values.length) return null;
    const a = [...values].sort((x,y) => x-y), mid = Math.floor(a.length / 2);
    return a.length % 2 ? a[mid] : (a[mid-1] + a[mid]) / 2;
  }
  function hash32(text) {
    let h = 2166136261;
    for (let i = 0; i < String(text).length; i += 1) { h ^= String(text).charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function seededShuffle(array, seedText) {
    const a = [...array], rand = mulberry32(hash32(seedText));
    for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function randomSeed() { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`; }
  function daysFromNow(days) { return new Date(Date.now() + days * 86400000).toISOString(); }
  function clampEnum(value, allowed, fallback) { return allowed.includes(value) ? value : fallback; }

  function normalizeSettings(candidate) {
    const c = candidate && typeof candidate === 'object' ? candidate : {};
    const priorSettingsVersion = Number(c.settingsVersion) || 0;
    const candidateAdvance = Number(c.autoAdvanceMs);
    let migratedAutoAdvance = candidateAdvance;
    if (priorSettingsVersion < 3 && candidateAdvance === 0) migratedAutoAdvance = 2000;
    // v0.4.5 changes the product default from 2 seconds to 3 seconds.
    // Existing profiles still using the old 2-second default are migrated once; 2 seconds remains selectable.
    if (priorSettingsVersion < 4 && migratedAutoAdvance === 2000) migratedAutoAdvance = 3000;
    // v0.5.2 replaces the old Fit window mode with responsive Auto sizing.
    // Existing users on Fit window are migrated automatically; explicit Compact/Standard/Large choices are preserved.
    // v0.6.3 changes the default from 3 to 5 seconds; settings still on the old default move once.
    if (priorSettingsVersion < 8 && migratedAutoAdvance === 3000) migratedAutoAdvance = 5000;
    const migratedBoardSize = c.boardSize === 'fit' ? 'auto' : c.boardSize;
    // v0.6.14 changes the default tactics session from 40 to 10 puzzles; settings still on the old default move once.
    // 40 remains selectable.
    let migratedSessionSize = Number(c.sessionSize);
    if (priorSettingsVersion < 9 && migratedSessionSize === 40) migratedSessionSize = 10;
    // Time limit per tactics puzzle: new setting, default 1 minute. A profile saved before it existed gets the default.
    const rawLimit = c.puzzleTimeLimitSec;
    const limitGiven = (typeof rawLimit === 'number' || (typeof rawLimit === 'string' && rawLimit !== '')) && TIME_LIMITS.includes(Number(rawLimit));
    return {
      settingsVersion: 10,
      boardTheme: clampEnum(c.boardTheme, BOARD_THEMES, DEFAULT_SETTINGS.boardTheme),
      pieceSet: clampEnum(c.pieceSet, PIECE_SETS, DEFAULT_SETTINGS.pieceSet),
      coordinates: clampEnum(c.coordinates, ['outside','inside','off'], DEFAULT_SETTINGS.coordinates),
      boardSize: clampEnum(migratedBoardSize, BOARD_SIZES, DEFAULT_SETTINGS.boardSize),
      moveInput: clampEnum(c.moveInput, ['both','drag','click'], DEFAULT_SETTINGS.moveInput),
      showDests: typeof c.showDests === 'boolean' ? c.showDests : DEFAULT_SETTINGS.showDests,
      lastMove: typeof c.lastMove === 'boolean' ? c.lastMove : DEFAULT_SETTINGS.lastMove,
      checkHighlight: typeof c.checkHighlight === 'boolean' ? c.checkHighlight : DEFAULT_SETTINGS.checkHighlight,
      animation: clampEnum(c.animation, ['off','fast','normal'], DEFAULT_SETTINGS.animation),
      appearance: clampEnum(c.appearance, ['system','dark','light'], DEFAULT_SETTINGS.appearance),
      showTimer: typeof c.showTimer === 'boolean' ? c.showTimer : DEFAULT_SETTINGS.showTimer,
      revealTheme: typeof c.revealTheme === 'boolean' ? c.revealTheme : DEFAULT_SETTINGS.revealTheme,
      sounds: typeof c.sounds === 'boolean' ? c.sounds : DEFAULT_SETTINGS.sounds,
      sessionSize: [0,10,20,30,40,60].includes(migratedSessionSize) ? migratedSessionSize : DEFAULT_SETTINGS.sessionSize,
      autoAdvanceMs: [0,1000,2000,3000,4000,5000].includes(migratedAutoAdvance) ? migratedAutoAdvance : DEFAULT_SETTINGS.autoAdvanceMs,
      puzzleTimeLimitSec: limitGiven ? Number(rawLimit) : DEFAULT_SETTINGS.puzzleTimeLimitSec,
      posSessionSize: [5,10,15,20].includes(Number(c.posSessionSize)) ? Number(c.posSessionSize) : DEFAULT_SETTINGS.posSessionSize,
      posDifficulty: clampEnum(c.posDifficulty, ['easier','standard','harder'], DEFAULT_SETTINGS.posDifficulty),
      posActiveCap: [15,25,40].includes(Number(c.posActiveCap)) ? Number(c.posActiveCap) : DEFAULT_SETTINGS.posActiveCap,
      mixedSessionSize: [10,20,30,40].includes(Number(c.mixedSessionSize)) ? Number(c.mixedSessionSize) : DEFAULT_SETTINGS.mixedSessionSize,
      mixedPositionalShare: [25,33,50].includes(Number(c.mixedPositionalShare)) ? Number(c.mixedPositionalShare) : DEFAULT_SETTINGS.mixedPositionalShare,
      posSources: Array.isArray(c.posSources) ? [...new Set(c.posSources.filter(k => typeof k === 'string' && posSourceByKey.has(k)))].sort() : [],
    };
  }
  function loadSettings() { return normalizeSettings(safeParse(localStorage.getItem(STORAGE.settings), DEFAULT_SETTINGS)); }
  function saveSettings() { localStorage.setItem(STORAGE.settings, JSON.stringify(settings)); }
  function stableSettingsJson(value = settings) {
    const normalized = normalizeSettings(value), ordered = {};
    for (const key of Object.keys(DEFAULT_SETTINGS).sort()) ordered[key] = normalized[key];
    return JSON.stringify(ordered);
  }
  function settingsProfileId(value = settings) { return `s5-${hash32(stableSettingsJson(value)).toString(16).padStart(8,'0')}`; }

  function ratingSystemField(system) { return RATING_SYSTEM_FIELD[system] || null; }
  function normalizedBlitzFromRating(system, rating) {
    const field = ratingSystemField(system);
    if (!field) return { value:null, clamped:false, mapped:false };
    if (field === 'blitz') return { value:clamp(Number(rating),500,3000), clamped:Number(rating)<500||Number(rating)>3000, mapped:true };
    const pts = CHESSGOALS_ROWS.filter(r => Number.isFinite(r[field])).map(r => ({source:r[field], blitz:r.blitz}));
    const x = Number(rating);
    if (x <= pts[0].source) return { value:pts[0].blitz, clamped:x < pts[0].source, mapped:true };
    if (x >= pts[pts.length-1].source) return { value:pts[pts.length-1].blitz, clamped:x > pts[pts.length-1].source, mapped:true };
    for (let i=0;i<pts.length-1;i++) {
      const a=pts[i], b=pts[i+1];
      if (x >= a.source && x <= b.source) {
        const f=(x-a.source)/(b.source-a.source || 1);
        return { value:a.blitz + f*(b.blitz-a.blitz), clamped:false, mapped:true };
      }
    }
    return { value:null, clamped:false, mapped:false };
  }
  function estimateInitialPuzzleTarget(system, rating) {
    const normalized = normalizedBlitzFromRating(system, rating);
    if (!normalized.mapped || !Number.isFinite(normalized.value)) {
      return { puzzleTarget:round25(clamp(Number(rating)||2000,1000,2600)), normalizedBlitz:null, mapped:false, clamped:false, source:'User rating (unmapped)' };
    }
    const puzzleTarget=round25(clamp(normalized.value-PUZZLE_TARGET_BASELINE_OFFSET,1000,2600));
    return { puzzleTarget, normalizedBlitz:Math.round(normalized.value), mapped:true, clamped:normalized.clamped, source:`${RATING_CONVERSION_SOURCE}, ${RATING_CONVERSION_DATE}` };
  }
  function conversionStatusText(p) {
    if (!p) return '';
    if (!p.ratingConversionMapped) return 'No published conversion is available for this rating source; calibration is strongly recommended.';
    const spread=RATING_TYPICAL_HALF_RANGE[p.ratingSystem];
    const spreadText=spread?` Typical comparison spread: about ±${spread}.`:'';
    const clampText=p.ratingConversionClamped?' The entered rating is outside the published comparison range, so the nearest published endpoint was used.':'';
    return `ChessGoals ${RATING_CONVERSION_DATE} estimate: roughly Chess.com Blitz ${p.normalizedChessComBlitz}; starting puzzle target ${p.initialTarget}.${spreadText}${clampText}`;
  }

  // v0.6.13: Distraction was merged into Deflection and Throwing a Bomb into Interference; Annihilation was
  // renamed Remove the Defender and Destroying renamed Open the King. Stored sets, reviews,
  // sessions and flags written earlier are rewritten on load; attempt history is left as recorded.
  function canonicalTheme(t){return MERGED_THEMES[t]||t;}
  function migrateThemeNames(v){
    if(Array.isArray(v)){for(const x of v)migrateThemeNames(x);return v;}
    if(!v||typeof v!=='object')return v;
    for(const k of Object.keys(v)){
      if(k==='theme'&&typeof v[k]==='string')v[k]=canonicalTheme(v[k]);
      else if(k==='themeQuotas'&&v[k]&&typeof v[k]==='object'&&!Array.isArray(v[k])){const q=v[k];for(const [from,to] of Object.entries(MERGED_THEMES))if(from in q){q[to]=(q[to]||0)+(Number(q[from])||0);delete q[from];}}
      else if(v[k]&&typeof v[k]==='object')migrateThemeNames(v[k]);
    }
    return v;
  }
  function normalizeProfile(p) {
    if (!p || typeof p !== 'object') return null;
    migrateThemeNames(p);
    p.id ||= uuid(); p.name ||= 'Player'; p.ratingSystem ||= 'USCF'; p.rating = clamp(Number(p.rating) || 2000, 500, 3000);
    const estimate=estimateInitialPuzzleTarget(p.ratingSystem,p.rating);
    if (p.ratingConversionVersion !== RATING_CONVERSION_VERSION || !Number.isFinite(Number(p.initialTarget))) {
      p.initialTarget=estimate.puzzleTarget;
      p.normalizedChessComBlitz=estimate.normalizedBlitz;
      p.ratingConversionMapped=estimate.mapped;
      p.ratingConversionClamped=estimate.clamped;
      p.ratingConversionSource=estimate.source;
      p.ratingConversionVersion=RATING_CONVERSION_VERSION;
    } else {
      p.initialTarget=clamp(Number(p.initialTarget),1000,2600);
      if (p.normalizedChessComBlitz==null && estimate.mapped) p.normalizedChessComBlitz=estimate.normalizedBlitz;
      if (p.ratingConversionMapped==null) p.ratingConversionMapped=estimate.mapped;
      if (p.ratingConversionClamped==null) p.ratingConversionClamped=estimate.clamped;
      p.ratingConversionSource ||= estimate.source;
    }
    p.calibrationSeen ||= [];
    p.archivedPlans ||= [];
    p.srs ||= [];
    if (p.activeSet && !p.progressChecks) p.progressChecks = migrateLegacyProgressState(p);
    return p;
  }
  function loadProfile() { return normalizeProfile(safeParse(localStorage.getItem(STORAGE.profile), null)); }
  function saveProfile() { if (profile) localStorage.setItem(STORAGE.profile, JSON.stringify(profile)); else localStorage.removeItem(STORAGE.profile); }
  function getAttempts() { const v = safeParse(localStorage.getItem(STORAGE.attempts), []); return Array.isArray(v) ? v : []; }
  function getCompletions() { const v = safeParse(localStorage.getItem(STORAGE.completions), []); return Array.isArray(v) ? v : []; }
  function getEvents() { const v = safeParse(localStorage.getItem(STORAGE.events), []); return Array.isArray(v) ? v : []; }
  function appendImmutable(key, item) { const v = safeParse(localStorage.getItem(key), []); const a = Array.isArray(v) ? v : []; a.push(Object.freeze({...item})); localStorage.setItem(key, JSON.stringify(a)); }
  function appendAttempt(a) { appendImmutable(STORAGE.attempts, a); renderHistory(); renderStats(); }
  function appendCompletion(c) { appendImmutable(STORAGE.completions, c); }
  function appendSessionEvent(e) { appendImmutable(STORAGE.events, e); }
  function saveSession() { if (session?.active) localStorage.setItem(STORAGE.session, JSON.stringify(session)); else localStorage.removeItem(STORAGE.session); }
  function loadStoredSession() { const s = safeParse(localStorage.getItem(STORAGE.session), null); return s?.active && Array.isArray(s.assignments) ? migrateThemeNames(s) : null; }


  // JSON.parse(null) returns null rather than throwing, so a browser that has never written the
  // first-display ledger must still get an array here. Without this guard, seenPuzzleIds() threw
  // inside loadCurrentPuzzle before the board was drawn (blank board on resume, "Next puzzle" and
  // auto-advance appearing dead because the next puzzle never finished loading).
  function getSeen(){ const v=safeParse(localStorage.getItem(STORAGE.seen), []); return Array.isArray(v)?v:[]; }
  function saveSeen(rows){ localStorage.setItem(STORAGE.seen, JSON.stringify(rows)); }
  // v0.5.6: curation ledger. Puzzles the user flags as unsuitable are recorded here (append-only, kept in
  // backups, independent of the profile) and are never selected again for training, calibration or checks.
  function getFlags(){ const v=safeParse(localStorage.getItem(STORAGE.flags), []); return Array.isArray(v)?v:[]; }
  function saveFlags(rows){ localStorage.setItem(STORAGE.flags, JSON.stringify(rows)); }
  function flaggedPuzzleIds(){ return new Set(getFlags().map(f=>f?.puzzleId).filter(Boolean)); }
  function seenPuzzleIds(){
    const ids=new Set(getSeen().map(x=>x?.puzzleId).filter(Boolean));
    // Legacy builds did not have a first-display ledger. Any puzzle with a scored attempt
    // is necessarily already seen and must never become rating-eligible again.
    for(const a of getAttempts()) if(a?.puzzleId) ids.add(a.puzzleId);
    return ids;
  }
  function markPuzzleFirstDisplayed(){
    if(!session?.active||!currentPuzzle)return false;
    const seenIds=seenPuzzleIds();
    if(seenIds.has(currentPuzzle.id)) return false;
    const rec={seenId:uuid(),schemaVersion:1,puzzleId:currentPuzzle.id,firstShownAt:nowIso(),sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,progressMilestoneKey:session.progressMilestoneKey||null,sessionPosition:session.position+1,trainerVersion:TRAINER_VERSION};
    const rows=getSeen();rows.push(rec);saveSeen(rows);return true;
  }
  function firstExposureModeEligible(a){
    if(!a)return false;
    if(a.mode==='calibration'||a.mode==='transfer')return true;
    if(a.mode==='mixed')return a.puzzleKind!=='positional';
    return a.mode==='training'&&Number(a.cycle)===1;
  }
  function eligibleFirstExposureAttempts(attempts=getAttempts()){
    const ordered=[...attempts].sort((a,b)=>Date.parse(a.finishedAt||a.startedAt||0)-Date.parse(b.finishedAt||b.startedAt||0));
    const legacySeen=new Set(), out=[];
    for(const a of ordered){
      if(!a?.puzzleId||!Number.isFinite(Number(a.rating)))continue;
      if(typeof a.puzzleLevelEligible==='boolean'){
        if(a.puzzleLevelEligible)out.push(a);
        continue;
      }
      // Conservative legacy migration: only the earliest scored attempt for a puzzle,
      // and only in modes that were intended to present new material.
      if(legacySeen.has(a.puzzleId))continue;
      legacySeen.add(a.puzzleId);
      if(firstExposureModeEligible(a))out.push(a);
    }
    return out;
  }
  function puzzleLevelPrior(){
    const n=Number(profile?.initialTarget ?? profile?.calibratedTarget ?? profile?.activeSet?.targetPuzzleRating ?? 1800);
    return clamp(Number.isFinite(n)?n:1800,800,3000);
  }
  function estimatePuzzleLevelFromAttempts(attempts=getAttempts()){
    const rows=eligibleFirstExposureAttempts(attempts), prior=puzzleLevelPrior(), scale=200, priorSigma=250, logit80=Math.log(4);
    let t=prior;
    for(let iter=0;iter<20;iter++){
      let g=-(t-prior)/(priorSigma*priorSigma), h=-1/(priorSigma*priorSigma);
      for(const a of rows){
        const r=Number(a.rating);if(!Number.isFinite(r))continue;
        const z=logit80+(t-r)/scale,p=1/(1+Math.exp(-z)),y=a.result==='correct'?1:0;
        g+=(y-p)/scale;h-=p*(1-p)/(scale*scale);
      }
      const step=g/h;if(!Number.isFinite(step))break;
      t=clamp(t-step,800,3000);if(Math.abs(step)<0.01)break;
    }
    let curvature=1/(priorSigma*priorSigma);
    for(const a of rows){const r=Number(a.rating);if(!Number.isFinite(r))continue;const z=logit80+(t-r)/scale,p=1/(1+Math.exp(-z));curvature+=p*(1-p)/(scale*scale);}
    const se=curvature>0?Math.sqrt(1/curvature):null;
    const rounded=Math.round(t/25)*25;
    return {methodVersion:PUZZLE_LEVEL_METHOD_VERSION,raw:t,rounded,n:rows.length,standardError:se,prior};
  }
  function invalidateCurrentFirstExposure(reason){
    if(!session?.active||!session.currentFirstExposureEligible||session.currentAttemptRecorded)return;
    session.currentFirstExposureEligible=false;
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'first-exposure-invalidated',sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,puzzleId:currentPuzzle?.id||session.assignments?.[session.position]?.id||null,sessionPosition:session.position+1,reason,createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    saveSession();
  }

  function themeQuotasForTarget(target) {
    const q = {...BASE_THEME_QUOTAS};
    if (target < 1500) {
      Object.assign(q, {'Windmill':0,'Underpromotion':0,'Double Check':2,'Counter-Tactics':5,'Blocking':5,'Open the King':4,'X-Ray':5,'Promotion':5,'Counter-Threats':8,'Interference':9,'Clearance':8});
      Object.assign(q, {'Fork':31,'Double Attack':24,'Pin':20,'Skewer':14,'Remove the Defender':18,'Deflection':29,'Attraction / Decoy':17});
    } else if (target < 1800) {
      Object.assign(q, {'Windmill':1,'Underpromotion':1,'Interference':12,'Double Check':3,'Counter-Tactics':7,'Open the King':6,'X-Ray':6,'Blocking':6,'Promotion':6});
      Object.assign(q, {'Fork':26,'Double Attack':20,'Pin':17,'Remove the Defender':17,'Deflection':28,'Attraction / Decoy':16,'Intermediate Moves':16});
    }
    const total = Object.values(q).reduce((a,b) => a+b,0);
    if (total !== 240) console.warn('Theme quota total is', total, q);
    return q;
  }

  const CONF_PENALTY = { curated: -80, high: 0, highmed: 35, medium: 80, lowmed: 150 };
  function candidateScore(c, theme, target, seed) {
    const conf = c.eligible?.[theme] || 'medium';
    const distance = Math.abs(c.rating - target);
    const quality = Math.max(0, 100 - c.popularity) * 4 + Math.max(0, c.rd - 60) * 1.2 - Math.min(c.plays, 20000) / 2000;
    const jitter = (hash32(`${seed}|${theme}|${c.id}`) % 1000) / 1000 * 18;
    return distance + (CONF_PENALTY[conf] ?? 100) + quality + jitter;
  }
  function selectForTheme(theme, count, target, seed, usedIds, usedGames, excludedIds = new Set(), options = {}) {
    const pool = themeIndex.get(theme) || [], selected = [];
    const excludedGames = options.excludedGames || new Set();
    const windows = options.windows || [200,350,500,750,1100,1800];
    for (const windowSize of windows) {
      if (selected.length >= count) break;
      const available = pool.filter(c => !usedIds.has(c.id) && !excludedIds.has(c.id) && !usedGames.has(c.gameUrl) && !excludedGames.has(c.gameUrl) && Math.abs(c.rating-target) <= windowSize && (!options.nonCuratedOnly || !c.curatedTheme));
      available.sort((a,b) => candidateScore(a,theme,target,seed) - candidateScore(b,theme,target,seed));
      for (const c of available) {
        if (selected.length >= count) break;
        selected.push({id:c.id, theme}); usedIds.add(c.id); if (c.gameUrl) usedGames.add(c.gameUrl);
      }
    }
    return selected;
  }
  function curatedBaselineAvailable(target, excludedIds, excludedGames = new Set()) {
    if (target < 1950 || target > 2050) return null;
    const curated = candidates.filter(c => c.curatedTheme && !excludedIds.has(c.id) && !excludedGames.has(c.gameUrl));
    if (curated.length !== 240) return null;
    const counts = {};
    for (const c of curated) counts[c.curatedTheme] = (counts[c.curatedTheme] || 0) + 1;
    for (const [theme,n] of Object.entries(BASE_THEME_QUOTAS)) if ((counts[theme] || 0) !== n) return null;
    return curated.map(c => ({id:c.id, theme:c.curatedTheme}));
  }
  function generateTrainingSet(target, seed, excludedIds = new Set()) {
    const quotas = themeQuotasForTarget(target);
    const excludedGames = new Set([...excludedIds].map(id => candidateById.get(id)?.gameUrl).filter(Boolean));
    let assignments = null, source = 'generated';
    if (Object.values(quotas).reduce((a,b)=>a+b,0) === 240) assignments = curatedBaselineAvailable(target, excludedIds, excludedGames);
    if (assignments) source = 'curated-2000-baseline';
    else {
      assignments = []; const usedIds = new Set(), usedGames = new Set();
      for (const theme of THEME_SELECTION_ORDER) {
        const need = quotas[theme] || 0;
        const got = selectForTheme(theme, need, target, seed, usedIds, usedGames, excludedIds, {excludedGames});
        assignments.push(...got);
        if (got.length < need) console.warn(`Theme ${theme}: requested ${need}, selected ${got.length}`);
      }
      if (assignments.length !== 240) throw new Error(`Could only generate ${assignments.length} of 240 training puzzles.`);
    }
    assignments = seededShuffle(assignments, `${seed}|set-order`);
    return {
      id: `IMZ-${target}-${hash32(seed).toString(16).slice(0,6).toUpperCase()}`,
      schemaVersion: 1,
      algorithmVersion: SET_ALGORITHM_VERSION,
      bankVersion: BANK.version,
      createdAt: nowIso(),
      targetPuzzleRating: target,
      seed,
      size: assignments.length,
      source,
      themeQuotas: quotas,
      assignments,
    };
  }
  function scaledTransferQuotas(trainingQuotas, total = 120) {
    const eligible = Object.entries(trainingQuotas).filter(([t,n]) => n > 0 && !TRANSFER_EXCLUDED_RARE.has(t));
    const sum = eligible.reduce((a,[,n])=>a+n,0);
    const raw = eligible.map(([t,n]) => ({t, exact:n/sum*total, base:Math.floor(n/sum*total)}));
    let remain = total - raw.reduce((a,x)=>a+x.base,0);
    raw.sort((a,b)=>(b.exact-b.base)-(a.exact-a.base));
    for (let i=0; i<remain; i++) raw[i%raw.length].base += 1;
    return Object.fromEntries(raw.map(x=>[x.t,x.base]));
  }
  function generateTransferReserve(target, seed, excludedIds, trainingQuotas) {
    const excludedGames = new Set([...excludedIds].map(id => candidateById.get(id)?.gameUrl).filter(Boolean));
    const quotas = scaledTransferQuotas(trainingQuotas, 120), usedIds = new Set(), usedGames = new Set(), assignments=[];
    for (const theme of Object.keys(quotas)) assignments.push(...selectForTheme(theme, quotas[theme], target, `${seed}|transfer`, usedIds, usedGames, excludedIds, {excludedGames}));
    if (assignments.length < 120) {
      const all = candidates.filter(c => !usedIds.has(c.id) && !excludedIds.has(c.id) && !usedGames.has(c.gameUrl) && !excludedGames.has(c.gameUrl));
      all.sort((a,b)=>candidateScore(a,Object.keys(a.eligible||{})[0]||'Fork',target,`${seed}|transfer-fallback`)-candidateScore(b,Object.keys(b.eligible||{})[0]||'Fork',target,`${seed}|transfer-fallback`));
      for (const c of all) {
        if (assignments.length >= 120) break;
        const theme = Object.keys(c.eligible || {}).find(t => !TRANSFER_EXCLUDED_RARE.has(t));
        if (!theme) continue;
        assignments.push({id:c.id,theme}); usedIds.add(c.id); if (c.gameUrl) usedGames.add(c.gameUrl);
      }
    }
    return { createdAt:nowIso(), seed:`${seed}|transfer`, targetPuzzleRating:target, available:seededShuffle(assignments,`${seed}|transfer-order`), used:[] };
  }
  const CALIBRATION_EXPLORATION = Object.freeze([0,150,-150,100,-100,50,-50,0,125,-125,75,-75,0,100,-100,50,-50,0,75,-75,50,-50,25,-25]);
  function generateAdaptiveCalibrationAssignment(initialTarget, seed, index, sessionAttempts=[], excludedIds=new Set(), existingAssignments=[]){
    const estimated=sessionAttempts.length?estimateCalibrationTarget(sessionAttempts,initialTarget):initialTarget;
    const target=clamp(estimated+(CALIBRATION_EXPLORATION[index]||0),1000,2600);
    const theme=CORE_CALIBRATION_THEMES[index%CORE_CALIBRATION_THEMES.length];
    const usedIds=new Set(existingAssignments.map(a=>a.id)),usedGames=new Set(existingAssignments.map(a=>candidateById.get(a.id)?.gameUrl).filter(Boolean));
    const excludedGames=new Set([...CURATED_GAMES,...[...excludedIds].map(id=>candidateById.get(id)?.gameUrl).filter(Boolean)]);
    const got=selectForTheme(theme,1,target,`${seed}|adaptive-cal|${index}`,usedIds,usedGames,excludedIds,{windows:[100,200,350,500,800,1200],nonCuratedOnly:true,excludedGames});
    if(!got.length)throw new Error(`Could not select adaptive calibration puzzle ${index+1}.`);
    return {...got[0],calibrationTarget:target,calibrationEstimateBefore:estimated,calibrationIndex:index+1};
  }
  function estimateCalibrationTarget(attempts, initialTarget) {
    let t = initialTarget;
    const rows = attempts.filter(a => a.mode === 'calibration' && Number.isFinite(a.rating));
    if (!rows.length) return initialTarget;
    const logit80 = Math.log(4), scale = 200;
    for (let iter=0; iter<12; iter++) {
      let num=0, den=0;
      for (const a of rows) {
        const z = logit80 + (t - a.rating)/scale;
        const p = 1/(1+Math.exp(-z));
        const y = a.result === 'correct' ? 1 : 0;
        num += y-p; den += p*(1-p);
      }
      if (den < 0.01) break;
      const delta = clamp(scale*num/den, -125, 125);
      t += delta;
      if (Math.abs(delta) < 1) break;
    }
    return round25(clamp(t, initialTarget-350, initialTarget+350));
  }

  function progressMilestone(key,label,triggerCycle,status='locked',dueAt=null) {
    return {key,label,triggerCycle,status,dueAt,createdAt:nowIso(),completedAt:null,sessionId:null,summary:null};
  }
  function createProgressCheckState(setId) {
    return {
      version:PROGRESS_CHECK_VERSION,setId,createdAt:nowIso(),
      milestones:{
        baseline:progressMilestone('baseline','Baseline',0,'due',nowIso()),
        cycle2:progressMilestone('cycle2','After Cycle 2',2),
        cycle4:progressMilestone('cycle4','After Cycle 4',4),
        cycle6:progressMilestone('cycle6','After Cycle 6',6),
        delayed:progressMilestone('delayed','30-day follow-up',null),
      }
    };
  }
  function migrateLegacyProgressState(p) {
    const state=createProgressCheckState(p.activeSet?.id||null);
    const setId=p.activeSet?.id;
    const trainingAttempts=getAttempts().filter(a=>a.mode==='training'&&a.setId===setId);
    const legacyChecks=getAttempts().filter(a=>a.mode==='transfer'&&a.setId===setId);
    const hasTraining=trainingAttempts.length>0;
    state.migratedFromLegacy=true;
    if(hasTraining||legacyChecks.length){state.milestones.baseline.status='skipped-legacy';state.milestones.baseline.dueAt=null;}
    const cycle=p.trainingState?.cycle||1,index=p.trainingState?.index||0,size=p.activeSet?.size||240;
    for(const [key,n] of [['cycle2',2],['cycle4',4],['cycle6',6]]){
      if(cycle>n||(cycle===n&&index>=size)){state.milestones[key].status='skipped-legacy';state.milestones[key].dueAt=null;}
    }
    return state;
  }
  function planContexts() {
    const out=[];
    if(profile?.activeSet) out.push({kind:'active',archiveIndex:null,setId:profile.activeSet.id,activeSet:profile.activeSet,trainingState:profile.trainingState,transfer:profile.transfer,progressChecks:profile.progressChecks});
    (profile?.archivedPlans||[]).forEach((a,i)=>{if(a?.activeSet)out.push({kind:'archived',archiveIndex:i,setId:a.activeSet.id,activeSet:a.activeSet,trainingState:a.trainingState,transfer:a.transfer,progressChecks:a.progressChecks});});
    return out;
  }
  function planContextBySetId(setId) { return planContexts().find(x=>x.setId===setId)||null; }
  function allReservedPuzzleIds() {
    const ids=new Set(profile?.calibrationSeen||[]);
    for(const id of flaggedPuzzleIds()) ids.add(id);
    for(const a of getAttempts()) if(a?.puzzleId) ids.add(a.puzzleId);
    for(const ctx of planContexts()) {
      for(const a of ctx.activeSet?.assignments||[]) ids.add(a.id);
      for(const a of ctx.transfer?.available||[]) ids.add(a.id);
      for(const a of ctx.transfer?.used||[]) ids.add(a.id);
    }
    return ids;
  }
  function refreshScheduledProgressChecks() {
    if(!profile)return false;let changed=false,now=Date.now();
    for(const ctx of planContexts()){
      for(const m of Object.values(ctx.progressChecks?.milestones||{})){
        if(m.status==='scheduled'&&m.dueAt&&Date.parse(m.dueAt)<=now){m.status='due';changed=true;}
      }
    }
    if(changed)saveProfile();return changed;
  }
  function dueProgressChecks() {
    refreshScheduledProgressChecks();const due=[];
    for(const ctx of planContexts()) for(const m of Object.values(ctx.progressChecks?.milestones||{})) if(m.status==='due') due.push({ctx,milestone:m});
    due.sort((a,b)=>Date.parse(a.milestone.dueAt||0)-Date.parse(b.milestone.dueAt||0));return due;
  }
  function progressCheckDueCount(){return dueProgressChecks().length*PROGRESS_CHECK_SIZE;}
  function progressCheckDueValue(){const due=dueProgressChecks();if(!due.length)return '0';if(due.length===1&&due[0].milestone.key==='baseline')return 'optional baseline check';return `${due.length*PROGRESS_CHECK_SIZE} puzzles`;}
  function progressCheckPlanStatusText(){const due=dueProgressChecks();if(!due.length)return 'progress check: 0 due';if(due.length===1&&due[0].milestone.key==='baseline')return 'optional baseline check available';return `progress check: ${due.length*PROGRESS_CHECK_SIZE} due`;}
  function activeScheduledProgressCheck(){
    refreshScheduledProgressChecks();
    const ctx=planContexts().find(x=>x.kind==='active');if(!ctx)return null;
    return Object.values(ctx.progressChecks?.milestones||{}).find(m=>m.status==='scheduled'&&['cycle2','cycle4','cycle6'].includes(m.key))||null;
  }
  function scheduleCycleProgressCheck(cycle){
    if(!profile?.progressChecks)return;const key=`cycle${cycle}`,m=profile.progressChecks.milestones?.[key];
    if(!m||m.status!=='locked')return;m.status='scheduled';m.triggeredAt=nowIso();m.dueAt=daysFromNow(PROGRESS_CHECK_DELAY_DAYS);saveProfile();
  }
  function scheduleDelayedProgressForArchived(archived){
    const m=archived?.progressChecks?.milestones?.delayed;if(!m||m.status==='completed')return;
    m.status='scheduled';m.triggeredAt=archived.archivedAt;m.dueAt=new Date(Date.parse(archived.archivedAt)+DELAYED_PROGRESS_DAYS*86400000).toISOString();
  }
  function progressCheckSummaryFromAttempts(rows){
    const completions=new Map(getCompletions().map(c=>[c.attemptId,c]));
    const times=rows.map(a=>completions.get(a.attemptId)?.totalElapsedMs??a.elapsedMs).filter(Number.isFinite);
    const n=rows.length,correct=rows.filter(a=>a.result==='correct').length,med=median(times);
    return {n,correct,accuracy:n?correct/n:null,medianElapsedMs:med,timeBasis:'total time to complete each puzzle'};
  }
  function trainingCycleSummary(setId,cycle){return progressCheckSummaryFromAttempts(getAttempts().filter(a=>a.mode==='training'&&a.setId===setId&&a.cycle===cycle));}
  function progressMilestoneAttempts(m){const ids=new Set(m?.summary?.attemptIds||[]);return ids.size?getAttempts().filter(a=>ids.has(a.attemptId)):[];}
  function evaluateGraduation(triggerKey){
    if(!profile?.activeSet||!profile.progressChecks)return null;
    const triggerCycle=triggerKey==='cycle4'?4:triggerKey==='cycle6'?6:null;if(!triggerCycle)return null;
    const ms=profile.progressChecks.milestones||{};
    const orderedKeys=['baseline','cycle2','cycle4','cycle6'];
    const triggerIndex=orderedKeys.indexOf(triggerKey);
    const completed=orderedKeys.slice(0,triggerIndex+1).map(key=>ms[key]).filter(m=>m?.summary);
    if(completed.length<2)return null;
    const latestTwo=completed.slice(-2);
    const combinedRows=latestTwo.flatMap(m=>progressMilestoneAttempts(m));
    const combined=progressCheckSummaryFromAttempts(combinedRows),training=trainingCycleSummary(profile.activeSet.id,triggerCycle);
    const speedReference=completed[0],current=ms[triggerKey];
    if(!current?.summary)return null;
    const referenceMedian=speedReference.summary.medianElapsedMs,currentMedian=current.summary.medianElapsedMs;
    const speedImprovement=(Number.isFinite(referenceMedian)&&referenceMedian>0&&Number.isFinite(currentMedian))?1-currentMedian/referenceMedian:null;
    const eachAccuracies=latestTwo.map(m=>m.summary.accuracy);
    const eachOkay=eachAccuracies.every(x=>Number.isFinite(x)&&x>=GRADUATION_THRESHOLDS.eachProgressAccuracy);
    const eligible=combined.n>=PROGRESS_CHECK_SIZE*2&&combined.accuracy>=GRADUATION_THRESHOLDS.combinedProgressAccuracy&&eachOkay&&training.n>=profile.activeSet.size&&training.accuracy>=GRADUATION_THRESHOLDS.trainingAccuracy&&Number.isFinite(speedImprovement)&&speedImprovement>=GRADUATION_THRESHOLDS.speedImprovement;
    const evaluation={evaluationId:uuid(),ruleVersion:GRADUATION_RULE_VERSION,setId:profile.activeSet.id,triggerKey,triggerCycle,evaluatedAt:nowIso(),eligible,thresholds:{...GRADUATION_THRESHOLDS},metrics:{combinedProgressN:combined.n,combinedProgressAccuracy:combined.accuracy,eachProgressAccuracy:eachAccuracies,progressKeys:latestTwo.map(m=>m.key),speedReferenceKey:speedReference.key,speedReferenceMedianElapsedMs:referenceMedian,currentProgressMedianElapsedMs:currentMedian,speedImprovement,trainingN:training.n,trainingAccuracy:training.accuracy}};
    profile.graduationEvaluations ||= [];profile.graduationEvaluations.push(evaluation);
    if(eligible)profile.graduationRecommendation={setId:profile.activeSet.id,status:'pending',createdAt:nowIso(),evaluationId:evaluation.evaluationId,triggerKey,metrics:evaluation.metrics};
    saveProfile();return evaluation;
  }
  function graduationPending(){return Boolean(profile?.activeSet&&profile?.graduationRecommendation?.setId===profile.activeSet.id&&profile.graduationRecommendation.status==='pending');}
  function deferGraduation(){if(!graduationPending())return;profile.graduationRecommendation.status='deferred';profile.graduationRecommendation.deferredAt=nowIso();saveProfile();renderAll();}
  function formatWhen(iso){if(!iso)return'';try{return new Date(iso).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});}catch{return iso;}}

  function archiveCurrentPlan(reason='replaced') {
    if (!profile?.activeSet) return null;
    profile.archivedPlans ||= [];
    const archived={archivedAt:nowIso(),archiveReason:reason,activeSet:profile.activeSet,trainingState:profile.trainingState,transfer:profile.transfer,progressChecks:profile.progressChecks};
    if(reason==='graduated')scheduleDelayedProgressForArchived(archived);
    profile.archivedPlans.push(archived);return archived;
  }
  function installNewPlan(target, options={}) {
    if (!profile) throw new Error('Create a player profile first.');
    if (profile.activeSet && !options.skipConfirm && !confirm('Replace the current active training set? The old exact set and plan state will be archived, and all attempt history will remain intact.')) return false;
    const seed=randomSeed(), excluded=allReservedPuzzleIds();
    const set=generateTrainingSet(target,seed,excluded);
    set.ratingBasis={
      enteredSystem:profile.ratingSystem, enteredRating:profile.rating,
      normalizedChessComBlitz:profile.normalizedChessComBlitz ?? null,
      initialPuzzleTarget:profile.initialTarget, calibratedPuzzleTarget:profile.calibratedTarget ?? null,
      conversionSource:profile.ratingConversionSource || null, conversionVersion:profile.ratingConversionVersion || null,
      targetUsed:target
    };
    const reserveExcluded=new Set(excluded);for(const a of set.assignments)reserveExcluded.add(a.id);
    const transfer=generateTransferReserve(target,seed,reserveExcluded,set.themeQuotas);
    if(profile.activeSet)archiveCurrentPlan(options.archiveReason||'replaced');
    profile.activeSet=set;
    profile.trainingState={setId:set.id,cycle:1,cycleOrder:seededShuffle(set.assignments.map(a=>a.id),`${set.seed}|cycle|1`),index:0,startedAt:null};
    profile.transfer=transfer;
    profile.progressChecks=createProgressCheckState(set.id);
    profile.graduationRecommendation=null;
    profile.updatedAt=nowIso();
    saveProfile(); renderAll();
    return true;
  }

  function uciParts(uci) { return {from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci.length>4?uci[4]:undefined}; }
  function playUci(uci) { const m=uciParts(uci); try { return chess.move({from:m.from,to:m.to,promotion:m.promotion}); } catch(e) { console.error('Could not apply UCI',uci,currentPuzzle?.id,e); return null; } }
  function legalDests() {
    const map=new Map(); if (!chess) return map;
    let moves=[]; try { moves=chess.moves({verbose:true}); } catch { return map; }
    for (const m of moves) { if (!map.has(m.from)) map.set(m.from,[]); if (!map.get(m.from).includes(m.to)) map.get(m.from).push(m.to); }
    return map;
  }
  function promotionOptions(from,to) { try { return chess.moves({square:from,verbose:true}).filter(m=>m.to===to&&m.promotion).map(m=>m.promotion); } catch { return []; } }
  function updatePromotionChoices(){
    if(!promotionDialog)return;
    for(const p of PIECE_SETS)promotionDialog.classList.remove(`piece-set-${p}`);
    promotionDialog.classList.add(`piece-set-${settings.pieceSet}`);
    const color=chess?.turn()==='b'?'black':'white';
    const typeMap={q:'queen',r:'rook',b:'bishop',n:'knight'};
    promotionDialog.querySelectorAll('[data-promotion]').forEach(btn=>{
      const piece=btn.querySelector('piece.promotion-piece');
      if(!piece)return;
      piece.className=`promotion-piece ${color} ${typeMap[btn.dataset.promotion]}`;
    });
  }
  // v0.6.5: drop any square left selected from a previous move so the next click selects rather than deselects.
  // Chessground caches the board's position on screen. Widening the solution column moves the board sideways
  // without resizing it, so it must re-measure or every click lands on the wrong square.
  function remeasureBoard(){requestAnimationFrame(()=>requestAnimationFrame(()=>{if(ground&&typeof ground.redrawAll==='function')ground.redrawAll();}));}
  function setWideAside(on){const g=document.querySelector('.main-grid');if(!g||g.classList.contains('wide-aside')===Boolean(on))return;g.classList.toggle('wide-aside',Boolean(on));scheduleAutoBoardSize();remeasureBoard();}
  function clearBoardSelection(){try{if(ground&&typeof ground.selectSquare==='function')ground.selectSquare(null);}catch(e){console.debug(e);}}
  function animationConfig() { if(settings.animation==='off')return{enabled:false,duration:0}; if(settings.animation==='fast')return{enabled:true,duration:80}; return{enabled:true,duration:160}; }
  function setFeedback(kind,html) { feedbackEl.hidden=false; feedbackEl.className=`feedback ${kind}`; feedbackEl.innerHTML=html; scheduleAutoBoardSize(); }
  function blankBoard() {
    // v0.5.5: while paused the opaque Paused overlay hides the position, so the pieces are left in
    // place and only interaction is switched off. Previously the FEN was replaced with an empty
    // board and restored on resume, which made every piece fade out and pop back in around the
    // overlay toggle; now pause/resume is just the overlay fading in and out. When there is no
    // position to keep (idle, cleared data), the board really is emptied.
    if(!ground)return;
    const keep=Boolean(chess&&session?.active);
    ground.set({fen:keep?boardFen():'8/8/8/8/8/8/8/8',...(keep?{}:{lastMove:undefined,check:undefined}),orientation:solverColor||'white',animation:{enabled:false,duration:0},movable:{color:undefined,dests:new Map(),free:false},draggable:{enabled:false},selectable:{enabled:false},premovable:{enabled:false},drawable:{enabled:true,autoShapes:[]}});
  }
  function syncBoard({lastMove=null,userCanMove=false}={}) {
    if(!ground||!chess)return;
    if(session?.paused){blankBoard();return;}
    if(ana){anaSync();return;}
    if(pos?.viewer&&isPosCurrent()&&!pos.replay){posShowNode(pos.viewer.cur,false);return;}
    const turn=colorName(chess.turn()); const canMove=userCanMove&&!interactionLocked&&turn===solverColor;
    const hintShape=activeHintMove?uciParts(activeHintMove):null;
    ground.set({fen:boardFen(),orientation:solverColor||'white',turnColor:turn,lastMove,coordinates:settings.coordinates!=='off',coordinatesOnSquares:settings.coordinates==='inside',animation:animationConfig(),movable:{free:false,color:canMove?solverColor:undefined,dests:canMove?legalDests():new Map(),showDests:settings.showDests,rookCastle:false,events:{after:onUserMove}},premovable:{enabled:false},draggable:{enabled:settings.moveInput==='both'||settings.moveInput==='drag',showGhost:true},selectable:{enabled:settings.moveInput==='both'||settings.moveInput==='click'},highlight:{lastMove:settings.lastMove,check:settings.checkHighlight},drawable:{enabled:true,autoShapes:hintShape?[{orig:hintShape.from,dest:hintShape.to,brush:puzzleTimedOut?'green':'yellow'}]:(isPosCurrent()&&pos.hintSquare&&pos.phase==='solve'?[{orig:pos.hintSquare,brush:'yellow'}]:[])}});
  }
  function refreshBoardAfterUiChange({lastMove=null,userCanMove=false}={}) {
    // Chessground can be asked to render in the same task that closes a modal or
    // hides the home panel. On some browsers the board's layout is not final yet,
    // which can leave a correctly-running session with an empty board until a later
    // resize/redraw (pause/resume used to trigger that redraw). Re-sync on the next
    // two animation frames, after layout has settled, and ask Chessground to redraw.
    const refresh=()=>{
      if(!ground||!chess||!session?.active)return;
      if(session.paused){blankBoard();return;}
      syncBoard({lastMove,userCanMove});
      if(typeof ground.redrawAll==='function')ground.redrawAll();
    };
    requestAnimationFrame(()=>requestAnimationFrame(refresh));
  }
  function currentElapsed(){
    if(!puzzleStartPerf)return 0;
    const activePause=session?.paused&&puzzlePauseStartedPerf?performance.now()-puzzlePauseStartedPerf:0;
    return Math.max(0,performance.now()-puzzleStartPerf-puzzlePausedAccumulatedMs-activePause);
  }
  function sessionElapsedMs(){
    if(!session)return 0;
    const end=session.active?Date.now():Date.parse(session.completedAt||nowIso());
    const activePause=session.paused&&session.pausedAtEpochMs?Math.max(0,end-session.pausedAtEpochMs):0;
    return Math.max(0,end-session.startedEpochMs-(session.accumulatedPausedMs||0)-activePause);
  }
  function playFeedbackSound(kind){if(!settings.sounds)return;try{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;if(!audioContext)audioContext=new Ctx();if(audioContext.state==='suspended')audioContext.resume();const osc=audioContext.createOscillator(),gain=audioContext.createGain(),now=audioContext.currentTime;osc.type='sine';osc.frequency.value=kind==='bad'?220:kind==='complete'?660:440;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.055,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+.11);osc.connect(gain);gain.connect(audioContext.destination);osc.start(now);osc.stop(now+.12);}catch(e){console.debug(e);}}

  function currentSetId(){ return currentAssignment?.setId || session?.setId || profile?.activeSet?.id || null; }
  function logCurrentAttempt(result,wrongMove=null,extra=null){
    if(!session||!currentPuzzle||session.currentAttemptRecorded)return session?.currentAttemptId||null;
    const elapsedMs=Math.round(currentElapsed()), snapshot=normalizeSettings(settings), id=uuid();
    const eligible=Boolean(session.currentFirstExposureEligible&&firstExposureModeEligible({mode:session.type,cycle:session.cycle}));
    const before=estimatePuzzleLevelFromAttempts();
    const a={attemptId:id,schemaVersion:5,puzzleKind:'tactic',sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,progressMilestoneKey:session.progressMilestoneKey||null,calibrationPurpose:session.calibrationPurpose||null,setPosition:session.setPositionBase!=null?session.setPositionBase+session.position+1:null,sessionPosition:session.position+1,puzzleId:currentPuzzle.id,rating:currentPuzzle.rating,theme:currentAssignment.theme,lichessThemes:currentPuzzle.lichessThemes,result,wrongMove,elapsedMs,startedAt:puzzleStartIso,finishedAt:nowIso(),firstExposure:eligible,puzzleLevelEligible:eligible,puzzleLevelMethodVersion:PUZZLE_LEVEL_METHOD_VERSION,puzzleLevelBefore:eligible?before.rounded:null,settingsVersion:snapshot.settingsVersion,settingsProfile:settingsProfileId(snapshot),settingsJson:stableSettingsJson(snapshot),bankVersion:BANK.version,source:'Lichess CC0 puzzle database',trainerVersion:TRAINER_VERSION};
    if(extra)Object.assign(a,extra);
    const projected=eligible?estimatePuzzleLevelFromAttempts([...getAttempts(),a]):before;
    a.puzzleLevelAfter=eligible?projected.rounded:null;a.puzzleLevelSampleAfter=eligible?projected.n:null;
    appendAttempt(a);session.currentFirstExposureEligible=false;session.currentAttemptRecorded=true;session.currentAttemptResult=result;session.currentAttemptId=id;saveSession();renderProfile();return id;
  }
  function logCompletion(){
    if(!session?.currentAttemptId||session.completionRecorded)return;
    const total=Math.round(currentElapsed()); const attempt=getAttempts().find(a=>a.attemptId===session.currentAttemptId);
    appendCompletion({completionId:uuid(),schemaVersion:1,attemptId:session.currentAttemptId,sessionId:session.id,puzzleId:currentPuzzle.id,totalElapsedMs:total,correctionElapsedMs:attempt?Math.max(0,total-attempt.elapsedMs):null,completedAt:nowIso(),trainerVersion:TRAINER_VERSION});
    session.completionRecorded=true; saveSession();
  }

  function clearHint(){
    activeHintMove=null;
    if(ground&&chess&&!session?.paused)syncBoard({userCanMove:!interactionLocked});
  }
  function hintPromotionText(uci){
    const promo=uci?.[4];
    if(!promo)return '';
    return ` Promote to ${({q:'a queen',r:'a rook',b:'a bishop',n:'a knight'})[promo]||'the indicated piece'}.`;
  }
  // v0.6.11: in positional problems Hint highlights the piece the book moves next. Using it before the
  // answer is complete scores the attempt as a miss. Not offered in Mixed mode, where an enabled Hint button
  // before the first move would give away that the puzzle is positional.
  function posHintAvailable(){return Boolean(isPosCurrent()&&session?.active&&session.type!=='mixed'&&pos.phase==='solve'&&!pos.multipleChoice&&!pos.replay);}
  function showHint(){
    if(isPosCurrent()&&!pos.replay&&posHintAvailable()){
      const book=pos.problem.tree[pos.mainIdx];if(!book?.u)return;
      pos.hintUsed=true;pos.hintSquare=book.u.slice(0,2);
      appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'hint-used',sessionId:session.id,mode:session.type,puzzleId:pos.problem.id,sessionPosition:session.position+1,solutionIndex:pos.mainIdx,expectedMove:book.u,elapsedMs:Math.round(currentElapsed()),createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
      setFeedback('warn','<strong>Hint:</strong> the highlighted piece is the one to move. This problem now counts as missed.');
      syncBoard({userCanMove:true});renderSessionControls();return;
    }
    if(isPosCurrent()&&pos.replay){if(session?.paused||pendingOpponentReply)return;activeHintMove=pos.problem.tree[pos.replay.idx]?.u||null;if(!activeHintMove)return;setFeedback('warn','<strong>Hint:</strong> the book move is shown by the arrow.');syncBoard({userCanMove:true});renderSessionControls();return;}
    if(!session?.active||session.paused||puzzleResolved||!session.currentAttemptRecorded||pendingOpponentReply||interactionLocked||!currentPuzzle)return;
    const expected=currentPuzzle.moves[solutionIndex];
    if(!expected)return;
    activeHintMove=expected;
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'hint-used',sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,puzzleId:currentPuzzle.id,sessionPosition:session.position+1,solutionIndex,expectedMove:expected,elapsedMs:Math.round(currentElapsed()),createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    setFeedback('warn',`<strong>Hint:</strong> The next move is shown on the board.${hintPromotionText(expected)}`);
    syncBoard({userCanMove:true});
    renderSessionControls();
  }

  function onUserMove(orig,dest){if(interactionLocked||!currentPuzzle||!chess){syncBoard({userCanMove:false});return;}const promotions=promotionOptions(orig,dest);if(promotions.length){interactionLocked=true;pendingPromotion={orig,dest,promotions};syncBoard({userCanMove:false});updatePromotionChoices();promotionDialog.showModal();return;}evaluateMove(`${orig}${dest}`);}
  // v0.6.16: any move that checkmates is a correct answer (the Lichess rule), e.g. promoting to a queen where the
  // stored line promotes to a rook. A mating move ends the puzzle even if the stored line is longer.
  function deliversMate(uci){if(!chess||!Chess)return false;try{const c=new Chess(chess.fen()),m=uciParts(uci);c.move({from:m.from,to:m.to,promotion:m.promotion});return c.isCheckmate();}catch{return false;}}
  function evaluateMove(candidateUci){
    if(ana){anaApply(candidateUci);return;}
    if(isPosCurrent()){if(pos.replay)posReplayMove(candidateUci);else posEvaluateMove(candidateUci);return;}
    if(!currentPuzzle)return; activeHintMove=null; const expected=currentPuzzle.moves[solutionIndex]; if(!expected)return;
    const altMate=candidateUci!==expected&&deliversMate(candidateUci);
    if(candidateUci!==expected&&!altMate){if(!session.currentAttemptRecorded)logCurrentAttempt('failed',candidateUci);interactionLocked=false;playFeedbackSound('bad');setFeedback('bad','<strong>Incorrect.</strong> First-pass result recorded as failed. Find the correct move before continuing, or use Hint.');syncBoard({userCanMove:true});renderSessionControls();return;}
    const moved=playUci(candidateUci);if(!moved){setFeedback('bad',`<strong>Internal move error.</strong> Restart puzzle ${escapeHtml(currentPuzzle.id)}.`);interactionLocked=true;syncBoard({userCanMove:false});return;}
    const mp=uciParts(candidateUci);solutionIndex+=1;interactionLocked=true;syncBoard({lastMove:[mp.from,mp.to],userCanMove:false});
    if(altMate||solutionIndex>=currentPuzzle.moves.length){finishPuzzle();return;}setFeedback('neutral','Correct.');pendingOpponentReply=true;renderSessionControls();opponentMoveTimer=window.setTimeout(playOpponentMove,settings.animation==='off'?80:330);
  }
  function playOpponentMove(){opponentMoveTimer=null;activeHintMove=null;if(session?.paused)return;if(!currentPuzzle||solutionIndex>=currentPuzzle.moves.length){pendingOpponentReply=false;finishPuzzle();return;}pendingOpponentReply=false;const uci=currentPuzzle.moves[solutionIndex],p=uciParts(uci),m=playUci(uci);if(!m){setFeedback('bad',`<strong>Internal move error.</strong> Could not play reply ${escapeHtml(uci)}.`);interactionLocked=true;return;}solutionIndex+=1;interactionLocked=false;syncBoard({lastMove:[p.from,p.to],userCanMove:true});setFeedback(session.currentAttemptRecorded?'warn':'neutral',session.currentAttemptRecorded?'Correction mode: continue until the full line is correct. Use Hint if needed.':'Correct. Find the next move.');renderSessionControls();}
  function sideToMoveText(){return `<strong>${solverColor==='black'?'Black':'White'} to move.</strong>`;}
  function themeAfterSolve(){return settings.revealTheme?`Theme: <strong>${escapeHtml(currentAssignment.theme)}</strong>`:'Theme reveal is off';}

  function addOrResetSrs(assignment){
    if(!profile)return; profile.srs ||= []; const existing=profile.srs.find(x=>x.puzzleId===assignment.id);
    if(existing){existing.theme=assignment.theme;existing.stage=0;existing.dueAt=daysFromNow(1);existing.lastResult='failed';existing.updatedAt=nowIso();}
    else profile.srs.push({puzzleId:assignment.id,theme:assignment.theme,stage:0,dueAt:daysFromNow(1),lastResult:'failed',createdAt:nowIso(),setId:assignment.setId||profile.activeSet?.id||null});
  }
  function updateSrsFromReview(assignment,result){
    if(!profile)return; profile.srs ||= []; const ix=profile.srs.findIndex(x=>x.puzzleId===assignment.id); if(ix<0)return; const item=profile.srs[ix];
    if(result==='failed'){item.stage=0;item.dueAt=daysFromNow(1);item.lastResult='failed';item.updatedAt=nowIso();}
    else {const next=item.stage+1;if(next>=SRS_INTERVAL_DAYS.length){profile.srs.splice(ix,1);}else{item.stage=next;item.dueAt=daysFromNow(SRS_INTERVAL_DAYS[next]);item.lastResult='correct';item.updatedAt=nowIso();}}
  }
  function applyPuzzleCompletionEffects(){
    if(session.progressApplied)return; const result=session.currentAttemptResult||'correct';
    if(session.type==='training'&&profile?.trainingState){profile.trainingState.index=Math.min(profile.activeSet.size,profile.trainingState.index+1);if(!profile.trainingState.startedAt)profile.trainingState.startedAt=nowIso();if(result==='failed')addOrResetSrs(currentAssignment);}
    else if(session.type==='review')updateSrsFromReview(currentAssignment,result);
    else if(session.type==='mixed'){if(currentAssignment.isReview)updateSrsFromReview(currentAssignment,result);else if(result==='failed')addOrResetSrs({...currentAssignment,setId:currentAssignment.setId||null});}
    else if(session.type==='calibration'&&session.assignments.length<CALIBRATION_SIZE){
      try{
        const rows=getAttempts().filter(a=>a.sessionId===session.id);
        const excluded=allReservedPuzzleIds();for(const a of session.assignments)excluded.add(a.id);
        const next=generateAdaptiveCalibrationAssignment(session.calibrationInitialTarget||profile.initialTarget,session.calibrationSeed||profile.pendingCalibration?.seed||session.id,session.assignments.length,rows,excluded,session.assignments);
        session.assignments.push(next);profile.calibrationSeen ||= [];profile.calibrationSeen.push(next.id);
      }catch(e){console.error(e);setFeedback('bad',`Adaptive calibration could not select the next puzzle: ${escapeHtml(e.message)}`);}
    }
    session.progressApplied=true; saveProfile(); saveSession(); renderProfile(); renderHome();
  }
  function finishPuzzle(){
    pendingOpponentReply=false;activeHintMove=null;if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}interactionLocked=true;puzzleResolved=true;puzzleFinalElapsedMs=Math.round(currentElapsed());if(!session.currentAttemptRecorded)logCurrentAttempt('correct');logCompletion();applyPuzzleCompletionEffects();session.resolvedCurrent=true;saveSession();
    const result=session.currentAttemptResult||'correct',attempt=getAttempts().find(a=>a.attemptId===session.currentAttemptId),elapsed=attempt?.elapsedMs;
    playFeedbackSound('complete');
    if(result==='correct')setFeedback('good',`<strong>Correct.</strong>&nbsp; ${formatMs(elapsed)} &nbsp;•&nbsp; ${themeAfterSolve()} &nbsp;•&nbsp; rating ${currentPuzzle.rating}`);
    else setFeedback('warn',`<strong>Corrected.</strong>&nbsp; First-pass result remains failed. ${themeAfterSolve()} &nbsp;•&nbsp; rating ${currentPuzzle.rating}`);
    syncBoard({userCanMove:false});el('nextPuzzleBtn').disabled=false;el('restartPuzzleBtn').disabled=true;scheduleAutoAdvance();renderStats();renderSessionControls();
  }
  // Time limit per tactics puzzle (Settings). When the puzzle clock reaches the limit the puzzle is marked as
  // missed (if it was not already), the correct move is shown with an arrow, the line is written out, and the player presses
  // Next puzzle to continue (auto-advance does not apply, so there is time to look at the answer).
  // The clock is the puzzle timer: it stops while the session is paused and does not apply to positional problems.
  function puzzleTimeLimitMs(){return (Number(settings.puzzleTimeLimitSec)||0)*1000;}
  function timeLimitActive(){return Boolean(puzzleTimeLimitMs()>0&&session?.active&&currentPuzzle&&!isPosCurrent()&&puzzleStartPerf);}
  function timeLimitText(){const sec=Number(settings.puzzleTimeLimitSec)||0;return sec%60===0?`${sec/60}-minute`:`${sec}-second`;}
  function remainingSolutionSan(){
    const out=[];try{const c=new Chess(chess.fen());for(let i=solutionIndex;i<currentPuzzle.moves.length;i++){const m=uciParts(currentPuzzle.moves[i]),white=c.turn()==='w',n=c.moveNumber();const mv=c.move({from:m.from,to:m.to,promotion:m.promotion});if(!mv)break;out.push((white?`${n}.`:(out.length?'':`${n}...`))+mv.san);}}catch(e){console.debug(e);}
    return out.join(' ');
  }
  function checkTimeLimit(){
    if(!timeLimitActive()||session.paused||puzzleResolved||session.resolvedCurrent||puzzleTimedOut)return;
    if(currentElapsed()>=puzzleTimeLimitMs())expireCurrentPuzzle();
  }
  function expireCurrentPuzzle(){
    if(ana)anaExit();
    clearAutoAdvance();if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}
    if(promotionDialog?.open)promotionDialog.close();
    pendingPromotion=null;pendingOpponentReply=false;activeHintMove=null;clearBoardSelection();interactionLocked=true;
    // If the opponent's reply was still on its way, play it now so the arrow is drawn for the solver's move.
    let expiryLastMove=null;
    while(solutionIndex%2===0&&solutionIndex<currentPuzzle.moves.length){const u=currentPuzzle.moves[solutionIndex],q=uciParts(u);if(!playUci(u))break;solutionIndex+=1;expiryLastMove=[q.from,q.to];}
    const alreadyMissed=Boolean(session.currentAttemptRecorded);
    puzzleTimedOut=true;puzzleResolved=true;puzzleFinalElapsedMs=Math.min(Math.round(currentElapsed()),puzzleTimeLimitMs());
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'time-limit-expired',sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,puzzleId:currentPuzzle.id,sessionPosition:session.position+1,solutionIndex,limitSec:Number(settings.puzzleTimeLimitSec),alreadyMissed,elapsedMs:puzzleFinalElapsedMs,createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    if(!alreadyMissed)logCurrentAttempt('failed',null,{timedOut:true});
    logCompletion();applyPuzzleCompletionEffects();session.resolvedCurrent=true;saveSession();
    const line=remainingSolutionSan();
    playFeedbackSound('bad');
    setFeedback('bad',`<div class="fb-detail" style="font-size:.86rem;line-height:1.45"><strong>Time expired</strong> (${escapeHtml(timeLimitText())} limit). ${alreadyMissed?'The puzzle was already marked as missed.':'The puzzle is marked as missed.'} The arrow shows the correct move.${line?` Solution: <strong>${escapeHtml(line)}</strong>`:''} &nbsp;•&nbsp; ${themeAfterSolve()} &nbsp;•&nbsp; rating ${currentPuzzle.rating}<br>Time limit can be changed in Settings.</div>`);
    timeoutReveal=null;activeHintMove=currentPuzzle.moves[solutionIndex]||null;
    syncBoard({lastMove:expiryLastMove,userCanMove:false});el('nextPuzzleBtn').disabled=false;el('restartPuzzleBtn').disabled=true;renderStats();renderSessionControls();
  }
  function playTimeoutReveal(){
    opponentMoveTimer=null;
    if(!timeoutReveal||!session?.active||session.paused||ana||!currentPuzzle){return;}
    const uci=timeoutReveal.moves[timeoutReveal.i];
    if(!uci){timeoutReveal=null;return;}
    const p=uciParts(uci),m=playUci(uci);
    if(!m){timeoutReveal=null;return;}
    timeoutReveal.i+=1;solutionIndex+=1;syncBoard({lastMove:[p.from,p.to],userCanMove:false});
    if(timeoutReveal.i>=timeoutReveal.moves.length){timeoutReveal=null;return;}
    opponentMoveTimer=window.setTimeout(playTimeoutReveal,settings.animation==='off'?500:900);
  }
  // Small control in the Puzzle time box: hides or shows the running clock. Same setting as
  // "Show puzzle timer while solving" in Settings. Hiding the clock does not turn the time limit off.
  const TIMER_TOGGLE_STYLE='appearance:none;-webkit-appearance:none;background:transparent;border:0;padding:0 2px;margin:0;line-height:1;cursor:pointer;';
  function toggleTimerVisible(){settings.showTimer=!settings.showTimer;saveSettings();const box=el('showTimerSetting');if(box)box.checked=settings.showTimer;tick();}
  function renderTimerToggle(){const b=el('timerToggleBtn');if(!b)return;const shown=Boolean(settings.showTimer),label=shown?'Hide the timer':'Show the timer';const lab=el('puzzleTimerLabel'),labelPx=lab?getComputedStyle(lab).fontSize:'.8em';if(b.dataset.shown!==String(shown)){b.dataset.shown=String(shown);b.textContent=shown?'✕':'show';b.title=label;b.setAttribute('aria-label',label);b.classList.toggle('is-hidden',!shown);b.style.cssText=TIMER_TOGGLE_STYLE+(shown?'color:#ff5f52;font-weight:800;':`color:inherit;opacity:.8;font-weight:500;font-size:${labelPx};text-decoration:underline;`);}}
  function clearAutoAdvance(){if(autoAdvanceTimer)window.clearTimeout(autoAdvanceTimer);autoAdvanceTimer=null;}
  function scheduleAutoAdvance(){clearAutoAdvance();if(!session?.active||session.paused||!puzzleResolved||puzzleTimedOut||!settings.autoAdvanceMs||isPosCurrent())return;autoAdvanceTimer=window.setTimeout(()=>{autoAdvanceTimer=null;advancePuzzle();},settings.autoAdvanceMs);}

  function sessionLabel(type){return ({training:'Training',calibration:'Calibration',review:'SRS review',transfer:'Progress check',positional:'Positional',mixed:'Mixed'})[type]||type;}
  function startSessionObject(s){
    if(pendingSession?.active&&!confirm('A saved session is available. Start this new session instead? Existing attempts remain preserved, but the saved session itself will be replaced.'))return false;
    clearAutoAdvance();pendingSession=null;session={...s,id:uuid(),createdAt:nowIso(),startedEpochMs:Date.now(),active:true,paused:false,pausedAtEpochMs:null,accumulatedPausedMs:0,position:0,currentAttemptRecorded:false,currentAttemptResult:null,currentAttemptId:null,resolvedCurrent:false,completionRecorded:false,progressApplied:false,currentFirstExposureEligible:false,currentSeenMarkedPuzzleId:null};saveSession();renderAll();loadCurrentPuzzle(true);return true;
  }
  function renderSessionControls(){placeProfileInfo();
    // v0.5.5: every control stays in the layout at all times and is greyed out when not
    // applicable, so the row below the board never changes height and the Auto board size stays put.
    const active=Boolean(session?.active);
    el('pauseSessionBtn').disabled=!active;
    el('endSessionBtn').disabled=!active;
    el('pauseSessionBtn').textContent=session?.paused?'Resume':'Pause';
    const posNow=isPosCurrent();
    const hintEligible=Boolean(active&&((posNow&&(pos.replay||posHintAvailable()))||(!posNow&&session?.currentAttemptRecorded&&!puzzleResolved)));
    el('hintBtn').disabled=Boolean(!hintEligible||ana||session?.paused||pendingOpponentReply||interactionLocked);
    const nextEligible=Boolean(active&&!session.paused&&!pendingOpponentReply&&(puzzleResolved||session.resolvedCurrent||(posNow&&pos.phase==='revealed'&&!pos.replay)));
    el('nextPuzzleBtn').disabled=!nextEligible;
    el('restartPuzzleBtn').disabled=Boolean(!active||ana||session.paused||!currentPuzzle||(posNow?(pos.replay||pos.multipleChoice&&pos.phase!=='solve'||(pos.phase!=='solve'&&pos.auto!=='miss'&&pos.auto!=='partial')):puzzleResolved)||pendingOpponentReply);
    el('flagPuzzleBtn').disabled=Boolean(!active||ana||session.paused||!currentPuzzle||pendingOpponentReply||(currentPuzzle&&flaggedPuzzleIds().has(currentPuzzle.id)));
    const ab=el('analyzeBtn');ab.disabled=!(ana||anaAvailable());ab.textContent=ana?'Close analysis':'Analyze';ab.classList.toggle('active-tool',Boolean(ana));
    boardStage.closest('.board-card')?.classList.toggle('session-active',active);
  }
  function pauseSession(){
    if(!session?.active||session.paused)return;
    if(ana)anaExit();
    clearAutoAdvance();
    if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}
    session.paused=true;session.pausedAtEpochMs=Date.now();
    if(puzzleStartPerf)puzzlePauseStartedPerf=performance.now();
    interactionLocked=true;saveSession();
    if(pausedOverlay)pausedOverlay.hidden=false;
    blankBoard();renderPosPanel();renderProgress();renderSessionControls();tick();
  }
  function resumeSession(){
    if(!session?.active||!session.paused)return;
    const now=Date.now();
    session.accumulatedPausedMs=(session.accumulatedPausedMs||0)+Math.max(0,now-(session.pausedAtEpochMs||now));
    session.paused=false;session.pausedAtEpochMs=null;
    if(puzzlePauseStartedPerf){puzzlePausedAccumulatedMs+=Math.max(0,performance.now()-puzzlePauseStartedPerf);puzzlePauseStartedPerf=0;}
    if(pausedOverlay)pausedOverlay.hidden=true;
    if(puzzleResolved){interactionLocked=true;syncBoard({userCanMove:false});if(timeoutReveal&&!isPosCurrent())opponentMoveTimer=window.setTimeout(playTimeoutReveal,400);else scheduleAutoAdvance();}
    else if(isPosCurrent()){
      interactionLocked=Boolean(pendingOpponentReply||pos.phase!=='solve'||pos.multipleChoice);syncBoard({userCanMove:!interactionLocked});renderPosPanel();
      if(pendingOpponentReply)opponentMoveTimer=window.setTimeout(posPlayReply,settings.animation==='off'?80:180);
    }
    else if(currentPuzzle){
      interactionLocked=Boolean(pendingOpponentReply);syncBoard({userCanMove:!pendingOpponentReply});
      if(pendingOpponentReply)opponentMoveTimer=window.setTimeout(playOpponentMove,settings.animation==='off'?80:180);
    }
    saveSession();renderProgress();renderSessionControls();tick();
  }
  function togglePauseSession(){if(session?.paused)resumeSession();else pauseSession();}
  function restoreUnusedSessionAssignments(){
    if(!profile||!session)return;
    const unseenTail=session.assignments.slice(session.position+1);
    if(session.type==='calibration'){
      const unusedIds=new Set(unseenTail.map(a=>a.id));
      profile.calibrationSeen=(profile.calibrationSeen||[]).filter(id=>!unusedIds.has(id));
      delete profile.pendingCalibration;
    }else if(session.type==='transfer'){
      const ctx=planContextBySetId(session.progressSetId||session.setId);const reserve=ctx?.transfer;
      if(reserve){const unusedIds=new Set(unseenTail.map(a=>a.id));const returning=(reserve.used||[]).filter(a=>unusedIds.has(a.id)).map(({firstSeenAt,progressMilestoneKey,...a})=>a);reserve.used=(reserve.used||[]).filter(a=>!unusedIds.has(a.id));reserve.available=[...returning,...(reserve.available||[])];}
      const m=ctx?.progressChecks?.milestones?.[session.progressMilestoneKey];if(m&&m.status==='in-progress'){m.status='due';m.sessionId=null;m.startedAt=null;}
    }
    if(session.type==='calibration'&&session.calibrationPurpose==='next-set'&&profile?.graduationRecommendation?.status==='recalibrating')profile.graduationRecommendation.status='pending';
    saveProfile();
  }
  function endSessionEarly(){
    if(!session?.active)return;
    anaQuiet();
    if((session.resolvedCurrent||puzzleResolved)&&session.position>=session.assignments.length-1){finishSession();return;}
    const unfinished=Boolean(currentPuzzle&&!session.resolvedCurrent&&!puzzleResolved);
    const failureAlreadyRecorded=unfinished&&session.currentAttemptRecorded;
    // v0.5.5: no confirmation prompt. Ending with an unfinished puzzle is harmless (it is not scored and
    // stays available), and the outcome is stated in the message box afterwards.
    if(unfinished&&!session.currentAttemptRecorded)invalidateCurrentFirstExposure('session-ended-before-score');
    clearAutoAdvance();if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}
    const activeElapsedMs=sessionElapsedMs();
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'session-ended',sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,puzzleId:currentPuzzle?.id||null,sessionPosition:session.position+1,unfinishedPuzzle:unfinished,firstPassFailurePreserved:failureAlreadyRecorded,activeElapsedMs,createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    restoreUnusedSessionAssignments();
    session.active=false;session.endedEarly=true;session.completedAt=nowIso();session.activeElapsedMs=activeElapsedMs;session.paused=false;session.pausedAtEpochMs=null;
    localStorage.removeItem(STORAGE.session);pendingSession=null;currentPuzzle=null;currentAssignment=null;pos=null;renderPosPanel();interactionLocked=true;puzzleResolved=false;puzzleFinalElapsedMs=null;puzzleTimedOut=false;timeoutReveal=null;pendingOpponentReply=false;puzzleStartPerf=0;puzzlePauseStartedPerf=0;puzzlePausedAccumulatedMs=0;
    if(pausedOverlay)pausedOverlay.hidden=true;el('nextPuzzleBtn').disabled=true;el('hintBtn').disabled=true;el('restartPuzzleBtn').disabled=true;activeHintMove=null;blankBoard();
    const done=getAttempts().filter(a=>a.sessionId===session.id).length,label=escapeHtml(sessionLabel(session.type));
    if(unfinished&&!failureAlreadyRecorded)setFeedback('neutral',`<strong>${label} session ended.</strong>&nbsp; ${done} completed puzzle${done===1?'':'s'} saved. The unfinished puzzle was not scored and stays available for a later session.`);
    else if(failureAlreadyRecorded)setFeedback('neutral',`<strong>${label} session ended.</strong>&nbsp; ${done} completed puzzle${done===1?'':'s'} saved. The first-pass failure already recorded for the current puzzle is kept; the unfinished correction adds no score.`);
    else setFeedback('neutral',`<strong>${label} session ended.</strong>&nbsp; ${done} completed puzzle${done===1?'':'s'} saved.`);
    renderAll();tick();
  }
  function assignmentMap(){return new Map((profile?.activeSet?.assignments||[]).map(a=>[a.id,a]));}
  function skipOptionalBaselineWhenTrainingStarts(){
    const m=profile?.progressChecks?.milestones?.baseline;
    if(!m||m.status!=='due'||!profile?.activeSet)return false;
    const hasCurrentTraining=getAttempts().some(a=>a.mode==='training'&&a.setId===profile.activeSet.id);
    if(hasCurrentTraining)return false;
    m.status='skipped';m.skippedAt=nowIso();m.skipReason='training-started-without-baseline';m.dueAt=null;
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'progress-check-skipped',setId:profile.activeSet.id,progressMilestoneKey:'baseline',reason:m.skipReason,createdAt:m.skippedAt,trainerVersion:TRAINER_VERSION});
    saveProfile();
    return true;
  }
  function startTrainingSession(){
    if(!profile?.activeSet||!profile.trainingState)return;
    if(graduationPending()){renderAll();return;}
    skipOptionalBaselineWhenTrainingStarts();
    const st=profile.trainingState;if(st.index>=profile.activeSet.size){startNextCycle();return;}
    const count=settings.sessionSize===0?profile.activeSet.size-st.index:Math.min(settings.sessionSize,profile.activeSet.size-st.index),map=assignmentMap(),ids=st.cycleOrder.slice(st.index,st.index+count),assignments=ids.map(id=>{const a=map.get(id);return a?{...a,setId:profile.activeSet.id}:null;}).filter(Boolean);
    startSessionObject({type:'training',label:`Cycle ${st.cycle}`,assignments,setId:profile.activeSet.id,cycle:st.cycle,setPositionBase:st.index});
  }
  function startNextCycle(){
    if(!profile?.activeSet||!profile.trainingState)return;
    if(graduationPending()){renderAll();return;}
    profile.trainingState.cycle+=1;profile.trainingState.index=0;profile.trainingState.startedAt=nowIso();profile.trainingState.cycleOrder=seededShuffle(profile.activeSet.assignments.map(a=>a.id),`${profile.activeSet.seed}|cycle|${profile.trainingState.cycle}`);saveProfile();renderAll();startTrainingSession();
  }
  function dueReviews(){return (profile?.srs||[]).filter(x=>Date.parse(x.dueAt)<=Date.now()).sort((a,b)=>Date.parse(a.dueAt)-Date.parse(b.dueAt));}
  function startReviewSession(){
    const due=dueReviews().slice(0,20);if(!due.length)return;startSessionObject({type:'review',label:'Spaced review',assignments:due.map(x=>({id:x.puzzleId,theme:x.theme,srsStage:x.stage,setId:x.setId||null})),setId:null});
  }
  function startProgressCheckSession(){
    const due=dueProgressChecks();if(!due.length)return;
    const {ctx,milestone}=due[0],reserve=ctx.transfer;if(!reserve?.available)return;
    if(reserve.available.length<PROGRESS_CHECK_SIZE){alert('Not enough unseen progress-check puzzles remain in this set. Export a backup and report this condition.');return;}
    const picked=reserve.available.slice(0,PROGRESS_CHECK_SIZE).map(a=>({...a,setId:ctx.setId}));
    const ok=startSessionObject({type:'transfer',label:'Progress check',assignments:picked,setId:ctx.setId,progressSetId:ctx.setId,progressMilestoneKey:milestone.key,progressPlanKind:ctx.kind,progressArchiveIndex:ctx.archiveIndex});if(!ok)return;
    reserve.available.splice(0,PROGRESS_CHECK_SIZE);reserve.used.push(...picked.map(a=>({...a,firstSeenAt:nowIso(),progressMilestoneKey:milestone.key})));
    milestone.status='in-progress';milestone.startedAt=nowIso();milestone.sessionId=session.id;saveProfile();renderAll();
  }
  function startCalibration(options={}){
    if(!profile)return;const purpose=options.purpose||'initial',initialTarget=options.initialTarget||profile.initialTarget,seed=randomSeed(),excluded=allReservedPuzzleIds();let first;
    try{first=generateAdaptiveCalibrationAssignment(initialTarget,seed,0,[],excluded,[]);}catch(e){alert(e.message);return;}
    const ok=startSessionObject({type:'calibration',label:purpose==='next-set'?'Next-set recalibration':'24-puzzle calibration',assignments:[first],calibrationInitialTarget:initialTarget,calibrationPurpose:purpose,calibrationSourceSetId:options.sourceSetId||null,calibrationSeed:seed,calibrationMethodVersion:CALIBRATION_METHOD_VERSION});if(!ok)return;
    profile.calibrationSeen ||= [];profile.calibrationSeen.push(first.id);profile.pendingCalibration={seed,initialTarget,startedAt:nowIso(),purpose,sourceSetId:options.sourceSetId||null,methodVersion:CALIBRATION_METHOD_VERSION};if(purpose==='next-set'&&profile.graduationRecommendation)profile.graduationRecommendation.status='recalibrating';saveProfile();renderAll();
  }
  function startNextSetRecalibration(){if(!graduationPending())return;const target=profile.activeSet?.targetPuzzleRating||profile.calibratedTarget||profile.initialTarget;startCalibration({purpose:'next-set',initialTarget:target,sourceSetId:profile.activeSet.id});}
  function startNewSessionFromSaved(){
    if(!pendingSession?.active)return;
    if(!profile?.activeSet||!profile?.trainingState){alert('No training set is available for a new training session.');return;}
    if(!confirm('Start a new training session instead of resuming the saved session? Completed attempts remain preserved. The saved session itself will be closed.'))return;
    const abandoned=pendingSession;
    session={...abandoned};
    if(session.currentFirstExposureEligible&&!session.currentAttemptRecorded){session.currentFirstExposureEligible=false;appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'first-exposure-invalidated',sessionId:session.id,mode:session.type,setId:session.setId||null,cycle:session.cycle||null,puzzleId:session.assignments?.[session.position]?.id||null,sessionPosition:(session.position||0)+1,reason:'saved-session-replaced-before-score',createdAt:nowIso(),trainerVersion:TRAINER_VERSION});}
    restoreUnusedSessionAssignments();
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'session-ended',sessionId:abandoned.id,mode:abandoned.type,setId:abandoned.setId||null,cycle:abandoned.cycle||null,puzzleId:abandoned.assignments?.[abandoned.position]?.id||null,sessionPosition:(abandoned.position||0)+1,unfinishedPuzzle:!abandoned.resolvedCurrent,firstPassFailurePreserved:Boolean(abandoned.currentAttemptRecorded&&abandoned.currentAttemptResult==='failed'),reason:'replaced-by-new-session',createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    pendingSession=null;session=null;localStorage.removeItem(STORAGE.session);renderAll();
    startTrainingSession();
  }
  function resumeSavedSession(){if(!pendingSession?.active)return;clearAutoAdvance();session={paused:false,pausedAtEpochMs:null,accumulatedPausedMs:0,...pendingSession};if(session.currentFirstExposureEligible&&!session.currentAttemptRecorded){session.currentFirstExposureEligible=false;appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'first-exposure-invalidated',sessionId:session.id,mode:session.type,setId:session.setId||null,cycle:session.cycle||null,puzzleId:session.assignments?.[session.position]?.id||null,sessionPosition:(session.position||0)+1,reason:'session-resumed-after-interruption',createdAt:nowIso(),trainerVersion:TRAINER_VERSION});}if(session.paused){session.accumulatedPausedMs=(session.accumulatedPausedMs||0)+Math.max(0,Date.now()-(session.pausedAtEpochMs||Date.now()));session.paused=false;session.pausedAtEpochMs=null;}pendingSession=null;if(pausedOverlay)pausedOverlay.hidden=true;renderAll();if(session.resolvedCurrent){advancePuzzle();}else loadCurrentPuzzle(true);}
  function posDefaultGrade(){return pos.auto==='miss'?'miss':pos.auto==='partial'?'move':'full';}
  function advancePuzzle(){
    anaQuiet();clearAutoAdvance();if(!session?.active)return;
    if(isPosCurrent()&&pos.phase==='revealed'&&!session.currentAttemptRecorded&&!session.paused){pos.replay=null;posGrade(posDefaultGrade());}
    if(!session.resolvedCurrent&&!puzzleResolved)return;
    if(session.position>=session.assignments.length-1){finishSession();return;}
    session.position+=1;session.currentAttemptRecorded=false;session.currentAttemptResult=null;session.currentAttemptId=null;session.resolvedCurrent=false;session.completionRecorded=false;session.progressApplied=false;session.currentFirstExposureEligible=false;session.currentSeenMarkedPuzzleId=null;saveSession();loadCurrentPuzzle(true);
  }
  function finishSession(){
    anaQuiet();clearAutoAdvance();if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}const activeElapsedMs=sessionElapsedMs();appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'session-completed',sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,progressMilestoneKey:session.progressMilestoneKey||null,activeElapsedMs,createdAt:nowIso(),trainerVersion:TRAINER_VERSION});session.active=false;session.completedAt=nowIso();session.activeElapsedMs=activeElapsedMs;session.paused=false;session.pausedAtEpochMs=null;localStorage.removeItem(STORAGE.session);currentPuzzle=null;currentAssignment=null;pos=null;renderPosPanel();interactionLocked=true;puzzleResolved=false;puzzleFinalElapsedMs=null;puzzleTimedOut=false;timeoutReveal=null;pendingOpponentReply=false;puzzleStartPerf=0;puzzlePauseStartedPerf=0;puzzlePausedAccumulatedMs=0;if(pausedOverlay)pausedOverlay.hidden=true;el('nextPuzzleBtn').disabled=true;el('restartPuzzleBtn').disabled=true;el('flagPuzzleBtn').disabled=true;blankBoard();
    if(session.type==='calibration'&&profile){
      const a=getAttempts().filter(x=>x.sessionId===session.id),estimated=estimateCalibrationTarget(a,session.calibrationInitialTarget||profile.initialTarget),purpose=session.calibrationPurpose||'initial';profile.calibratedTarget=estimated;profile.lastCalibration={completedAt:nowIso(),purpose,sourceSetId:session.calibrationSourceSetId||null,initialTarget:session.calibrationInitialTarget||profile.initialTarget,estimatedTarget:estimated,attemptIds:a.map(x=>x.attemptId)};delete profile.pendingCalibration;saveProfile();
      if(purpose==='next-set'){
        try{const ok=installNewPlan(estimated,{skipConfirm:true,archiveReason:'graduated'});if(ok)setFeedback('good',`<strong>Recalibration complete.</strong>&nbsp; Your new 240-puzzle set is ready at puzzle target <strong>${estimated}</strong>. An optional baseline progress check is available before Cycle 1.`);}catch(e){if(profile.graduationRecommendation)profile.graduationRecommendation.status='pending';saveProfile();alert(`Recalibration finished, but the new set could not be generated: ${e.message}`);}
      }else setFeedback('good',`<strong>Calibration complete.</strong>&nbsp; Estimated puzzle target: <strong>${estimated}</strong>. Generate the 240-puzzle set when ready.`);
    }else if(session.type==='transfer'&&profile){
      const ctx=planContextBySetId(session.progressSetId||session.setId),m=ctx?.progressChecks?.milestones?.[session.progressMilestoneKey],rows=getAttempts().filter(x=>x.sessionId===session.id);
      if(m){const summary=progressCheckSummaryFromAttempts(rows);m.status='completed';m.completedAt=nowIso();m.sessionId=session.id;m.summary={...summary,attemptIds:rows.map(x=>x.attemptId)};saveProfile();if(ctx.kind==='active'&&['cycle4','cycle6'].includes(m.key))evaluateGraduation(m.key);}
      setFeedback('good',`<strong>Progress check complete.</strong>&nbsp; ${rows.filter(x=>x.result==='correct').length}/${rows.length} correct. These new-puzzle results are kept separate from training.`);
    }else if(session.type==='positional'||session.type==='mixed'){
      const rows=getAttempts().filter(x=>x.sessionId===session.id),pr=rows.filter(isPosAttempt),tr=rows.filter(x=>!isPosAttempt(x));
      const parts=[];if(tr.length)parts.push(`tactics ${tr.filter(x=>x.result==='correct').length}/${tr.length} correct`);if(pr.length)parts.push(`positional ${pr.filter(x=>x.result==='correct').length}/${pr.length} passed`);
      setFeedback('good',`<strong>${escapeHtml(sessionLabel(session.type))} session complete.</strong>&nbsp; ${parts.join(' · ')||'No puzzles completed'}. ${escapeHtml(posRatingText())}.`);
    }else{
      if(session.type==='training'&&profile?.trainingState&&profile.trainingState.index>=profile.activeSet.size&&[2,4,6].includes(session.cycle))scheduleCycleProgressCheck(session.cycle);
      const rows=getAttempts().filter(x=>x.sessionId===session.id),right=rows.filter(x=>x.result==='correct').length;
      setFeedback('good',`<strong>${escapeHtml(sessionLabel(session.type))} session complete.</strong>&nbsp; ${rows.length?`${right} of ${rows.length} correct on the first try.`:'No puzzles completed.'}`);
    }
    renderAll();
  }

  function loadCurrentPuzzle(resetTimer=true){
    activeHintMove=null;puzzleTimedOut=false;timeoutReveal=null;if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}
    clearAutoAdvance();if(!session?.active)return;currentAssignment=session.assignments[session.position];
    if(currentAssignment?.kind==='positional'){loadPositionalProblem(resetTimer);return;}
    pos=null;renderPosPanel();currentPuzzle=candidateById.get(currentAssignment?.id);if(!currentPuzzle){setFeedback('bad','Puzzle data is missing from the candidate bank.');return;}
    clearBoardSelection();chess=new Chess(currentPuzzle.fen);const setup=currentPuzzle.moves[0],sp=uciParts(setup),sm=playUci(setup);if(!sm){setFeedback('bad',`Could not initialize puzzle ${escapeHtml(currentPuzzle.id)}.`);return;}
    solverColor=colorName(chess.turn());solutionIndex=1;if(resetTimer){puzzleStartPerf=performance.now();puzzleStartIso=nowIso();puzzlePausedAccumulatedMs=0;puzzlePauseStartedPerf=0;}puzzleResolved=false;puzzleFinalElapsedMs=null;pendingPromotion=null;pendingOpponentReply=false;interactionLocked=false;session.resolvedCurrent=false;session.completionRecorded=false;session.progressApplied=false;if(session.currentSeenMarkedPuzzleId!==currentPuzzle.id){
      // Bookkeeping must never prevent the board from being drawn. If the ledger is unreadable,
      // treat this presentation as not rating-eligible and keep going.
      try{session.currentFirstExposureEligible=markPuzzleFirstDisplayed();}catch(e){console.error('First-display ledger error',e);session.currentFirstExposureEligible=false;}
      session.currentSeenMarkedPuzzleId=currentPuzzle.id;
    }
    saveSession();
    el('nextPuzzleBtn').disabled=true;el('restartPuzzleBtn').disabled=false;if(pausedOverlay)pausedOverlay.hidden=true;homePanel.hidden=true;setFeedback(session.currentAttemptRecorded?'warn':'neutral',session.currentAttemptRecorded?`${sideToMoveText()} Correction mode: this presentation is already recorded as failed. Solve the line correctly.`:`${sideToMoveText()}<br><span class="nowrap">Find the best move.</span>`);const setupLast=session.type==='mixed'?null:[sp.from,sp.to];syncBoard({lastMove:setupLast,userCanMove:true});refreshBoardAfterUiChange({lastMove:setupLast,userCanMove:true});renderProgress();renderStats();renderSessionControls();
  }
  function findReplacementPuzzle(theme,rating,extraExcluded=new Set()){
    // Same ChessMood theme, closest available rating, never a puzzle already seen, reserved or flagged.
    const excluded=allReservedPuzzleIds();for(const id of extraExcluded)excluded.add(id);
    const usedGames=new Set((profile?.activeSet?.assignments||[]).map(a=>candidateById.get(a.id)?.gameUrl).filter(Boolean));
    const pick=selectForTheme(theme,1,rating,randomSeed(),new Set(),usedGames,excluded,{windows:[50,100,150,250,400,700,1200]});
    return pick[0]||null;
  }
  function flagCurrentPuzzle(){
    if(session?.active&&!session.paused&&currentPuzzle&&(puzzleResolved||session.resolvedCurrent)){flagResolvedPuzzle();return;}
    if(isPosCurrent()){flagPositional();return;}
    if(!session?.active||session.paused||!currentPuzzle||!currentAssignment)return;
    const flagged=currentPuzzle,assignment=currentAssignment,position=session.position;
    if(session.currentFirstExposureEligible&&!session.currentAttemptRecorded)invalidateCurrentFirstExposure('puzzle-flagged');
    clearAutoAdvance();if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}
    if(promotionDialog?.open)promotionDialog.close();pendingPromotion=null;pendingOpponentReply=false;activeHintMove=null;
    const rows=getFlags();rows.push(Object.freeze({flagId:uuid(),schemaVersion:1,puzzleId:flagged.id,theme:assignment.theme,rating:flagged.rating,lichessThemes:flagged.lichessThemes,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,sessionId:session.id,sessionPosition:position+1,attemptRecorded:Boolean(session.currentAttemptRecorded),createdAt:nowIso(),trainerVersion:TRAINER_VERSION}));saveFlags(rows);
    if(profile?.srs)profile.srs=profile.srs.filter(x=>x.puzzleId!==flagged.id);
    let replacement=null;
    if(session.type!=='review'){
      const extra=new Set(session.assignments.map(a=>a.id));
      replacement=findReplacementPuzzle(assignment.theme,flagged.rating,extra);
    }
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'puzzle-flagged',sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,puzzleId:flagged.id,replacementPuzzleId:replacement?.id||null,sessionPosition:position+1,elapsedMs:Math.round(currentElapsed()),createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    const resetCurrent=()=>{session.currentAttemptRecorded=false;session.currentAttemptResult=null;session.currentAttemptId=null;session.resolvedCurrent=false;session.completionRecorded=false;session.progressApplied=false;session.currentFirstExposureEligible=false;session.currentSeenMarkedPuzzleId=null;};
    if(replacement){
      const next={...assignment,id:replacement.id,theme:assignment.theme,replacedPuzzleId:flagged.id};
      session.assignments[position]=next;
      if(session.type==='training'&&profile?.activeSet){
        const set=profile.activeSet,ix=set.assignments.findIndex(a=>a.id===flagged.id);
        if(ix>=0)set.assignments[ix]={...set.assignments[ix],id:replacement.id,replacedPuzzleId:flagged.id,replacedAt:nowIso()};
        const st=profile.trainingState;if(st?.cycleOrder){const cx=st.cycleOrder.indexOf(flagged.id);if(cx>=0)st.cycleOrder[cx]=replacement.id;}
      }else if(session.type==='calibration'&&profile){
        profile.calibrationSeen ||= [];profile.calibrationSeen.push(replacement.id);
      }else if(session.type==='transfer'&&profile){
        const ctx=planContextBySetId(session.progressSetId||session.setId),reserve=ctx?.transfer;
        if(reserve?.used){const ux=reserve.used.findIndex(a=>a.id===flagged.id);if(ux>=0)reserve.used[ux]={...reserve.used[ux],id:replacement.id,replacedPuzzleId:flagged.id};}
      }
      saveProfile();resetCurrent();saveSession();
      loadCurrentPuzzle(true);
      setFeedback('neutral',`<strong>Puzzle ${escapeHtml(flagged.id)} flagged</strong> and replaced with a new ${escapeHtml(assignment.theme)} puzzle (rating ${candidateById.get(replacement.id)?.rating??"?"}). ${sideToMoveText()}<br><span class="nowrap">Find the best move.</span>`);
      renderProfile();
      return;
    }
    // No replacement (spaced review, or the theme pool is exhausted): drop the puzzle and move on.
    saveProfile();
    if(session.type==='review'){session.assignments.splice(position,1);}
    if(session.type==='review'&&position>=session.assignments.length){session.position=Math.max(0,session.assignments.length-1);session.resolvedCurrent=true;saveSession();if(!session.assignments.length){session.assignments.push(assignment);session.position=0;}finishSession();setFeedback('neutral',`<strong>Puzzle ${escapeHtml(flagged.id)} flagged</strong> and removed from spaced review. Session complete.`);return;}
    if(session.type==='review'){resetCurrent();saveSession();loadCurrentPuzzle(true);setFeedback('neutral',`<strong>Puzzle ${escapeHtml(flagged.id)} flagged</strong> and removed from spaced review. ${sideToMoveText()}<br><span class="nowrap">Find the best move.</span>`);return;}
    session.resolvedCurrent=true;saveSession();
    if(position>=session.assignments.length-1){finishSession();}else{advancePuzzle();}
    setFeedback('warn',`<strong>Puzzle ${escapeHtml(flagged.id)} flagged.</strong> No unused ${escapeHtml(assignment.theme)} puzzle near rating ${flagged.rating} is available, so it was skipped rather than replaced.`);
  }
  // v0.6.2: flag a puzzle after it has been solved. The result already recorded stays in the history; the puzzle is
  // excluded from all future selection and removed from spaced review. In a tactics training set it is replaced
  // (same theme, similar rating) for later cycles; the current session simply continues with Next.
  function flagResolvedPuzzle(){
    if(!currentPuzzle||flaggedPuzzleIds().has(currentPuzzle.id))return;
    clearAutoAdvance();
    const pz=isPosCurrent()?pos.problem:null,assignment=currentAssignment,position=session.position;
    const rating=pz?Math.round(posProblemRating(pz.id).r):currentPuzzle.rating;
    const rows=getFlags();rows.push(Object.freeze({flagId:uuid(),schemaVersion:1,puzzleKind:pz?'positional':'tactic',puzzleId:currentPuzzle.id,theme:pz?pz.th:assignment.theme,rating,lichessThemes:pz?null:currentPuzzle.lichessThemes,source:pz?pz.src:null,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,sessionId:session.id,sessionPosition:position+1,attemptRecorded:Boolean(session.currentAttemptRecorded),afterSolving:true,createdAt:nowIso(),trainerVersion:TRAINER_VERSION}));saveFlags(rows);
    let note='';
    if(pz){const st=getPosState();delete st.srs[pz.id];savePosState(st);note='It is removed from positional review and will not be selected again.';}
    else{
      if(profile?.srs)profile.srs=profile.srs.filter(x=>x.puzzleId!==currentPuzzle.id);
      note='It will not be selected again and is removed from spaced review.';
      if(session.type==='training'&&profile?.activeSet){
        const set=profile.activeSet,ix=set.assignments.findIndex(a=>a.id===currentPuzzle.id);
        const rep=ix>=0?findReplacementPuzzle(assignment.theme,currentPuzzle.rating,new Set(session.assignments.map(a=>a.id))):null;
        if(rep){set.assignments[ix]={...set.assignments[ix],id:rep.id,replacedPuzzleId:currentPuzzle.id,replacedAt:nowIso()};const st=profile.trainingState;if(st?.cycleOrder){const cx=st.cycleOrder.indexOf(currentPuzzle.id);if(cx>=0)st.cycleOrder[cx]=rep.id;}note=`From the next cycle it is replaced in your set by another ${escapeHtml(assignment.theme)} puzzle (rating ${candidateById.get(rep.id)?.rating??'?'}).`;}
        else if(ix>=0)note+=' No unused puzzle of the same theme and rating was available, so it stays in the set for now.';
      }
      saveProfile();
    }
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'puzzle-flagged',sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,puzzleId:currentPuzzle.id,puzzleKind:pz?'positional':'tactic',afterSolving:true,sessionPosition:position+1,createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    setFeedback('neutral',`<strong>${escapeHtml(pz?posLabel(pz):`Puzzle ${currentPuzzle.id}`)} flagged.</strong> Your result is kept. ${note} Press <b>Next puzzle</b> to continue.`);
    renderProfile();renderSessionControls();
  }
  function restartCurrentPuzzle(){
    if(isPosCurrent()){if(session?.active&&!session.paused)restartPositional();return;}
    if(!session?.active||!currentPuzzle||session.paused||puzzleResolved)return;
    if(!session.currentAttemptRecorded)invalidateCurrentFirstExposure('puzzle-restarted-before-score');
    clearAutoAdvance();
    if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}
    if(promotionDialog?.open)promotionDialog.close();
    pendingPromotion=null;
    pendingOpponentReply=false;
    activeHintMove=null;

    const preserveFailure=Boolean(session.currentAttemptRecorded);
    currentAssignment=session.assignments[session.position];
    currentPuzzle=candidateById.get(currentAssignment?.id);
    if(!currentPuzzle){setFeedback('bad','Puzzle data is missing from the candidate bank.');return;}

    chess=new Chess(currentPuzzle.fen);
    const setup=currentPuzzle.moves[0],sp=uciParts(setup),sm=playUci(setup);
    if(!sm){setFeedback('bad',`Could not restart puzzle ${escapeHtml(currentPuzzle.id)}.`);interactionLocked=true;syncBoard({userCanMove:false});return;}

    solverColor=colorName(chess.turn());
    solutionIndex=1;
    if(!preserveFailure&&!(puzzleTimeLimitMs()>0)){
      puzzleStartPerf=performance.now();
      puzzleStartIso=nowIso();
      puzzlePausedAccumulatedMs=0;
      puzzlePauseStartedPerf=0;
    }
    puzzleResolved=false;
    puzzleFinalElapsedMs=null;
    interactionLocked=false;
    session.resolvedCurrent=false;
    session.completionRecorded=false;
    session.progressApplied=false;
    saveSession();

    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'puzzle-restarted',sessionId:session.id,mode:session.type,setId:currentSetId(),cycle:session.cycle||null,puzzleId:currentPuzzle.id,sessionPosition:session.position+1,afterFirstPassFailure:preserveFailure,elapsedMs:Math.round(currentElapsed()),createdAt:nowIso(),trainerVersion:TRAINER_VERSION});

    el('nextPuzzleBtn').disabled=true;
    el('restartPuzzleBtn').disabled=false;
    if(pausedOverlay)pausedOverlay.hidden=true;
    homePanel.hidden=true;
    if(preserveFailure)setFeedback('warn','<strong>Puzzle restarted.</strong> The first-pass result remains failed. Solve the line again from the beginning; correction time continues.');
    else setFeedback('neutral',`<strong>Puzzle restarted.</strong> ${sideToMoveText()}<br><span class="nowrap">Find the best move.</span>`);
    syncBoard({lastMove:session.type==='mixed'?null:[sp.from,sp.to],userCanMove:true});
    renderProgress();
    renderStats();
    renderSessionControls();
  }

  // =====================================================================================
  // v0.6.0 Positional training and Mixed mode
  // -------------------------------------------------------------------------------------
  // Positional problems come from window.CTT_POS_BANK (positional_bank.js). Their attempts are
  // stored in the same append-only attempts ledger with puzzleKind:'positional' and
  // puzzleLevelEligible:false, so they never touch the tactics puzzle level. The positional
  // rating is a Glicko-1 replay over first-exposure positional attempts (both the player and
  // the problem are updated), so it is always reproducible from the ledger and from backups.
  // The spaced-review ladder lives in ctt.positional.v1.
  // =====================================================================================
  const POS_RATING_METHOD='glicko1-replay-v1';
  const POS_PLAYER_START=1900, POS_PLAYER_RD0=350, POS_PLAYER_RD_FLOOR=60, POS_PROBLEM_RD_FLOOR=80, POS_RD_GROWTH_C=18;
  const POS_LADDER_DAYS=[1,3,7,21];
  const POS_GRADUATED_DAYS=[60,120,240];
  const POS_PASS_SCORE=0.75;
  const POS_CALIBRATION_SIZE=20;
  const POS_CAL_OFFSETS=[0,200,-200,100,-100,250,-250,50,-50,150,-150,0,200,-200,100,-100,50,-50,150,-150];
  const POS_DIFFICULTY_OFFSET=Object.freeze({easier:-175,standard:-75,harder:25});
  const POS_GRADES=Object.freeze({
    full:{score:1,label:'Had the move and the idea'},
    move:{score:0.6,label:'Right move, missed the plan'},
    same:{score:0.5,label:'Different move, same idea'},
    miss:{score:0,label:'Missed it'},
  });
  let pos=null;
  let posRatingCache={key:null,value:null};

  function getTrainingMode(){return 'tactics';}
  function setTrainingMode(v){localStorage.setItem(STORAGE.mode,['tactics','positional','mixed'].includes(v)?v:'tactics');}
  function getPosState(){const v=safeParse(localStorage.getItem(STORAGE.positional),null);const s=(v&&typeof v==='object'&&!Array.isArray(v))?v:{};s.schemaVersion=1;if(!s.srs||typeof s.srs!=='object'||Array.isArray(s.srs))s.srs={};return s;}
  function savePosState(s){localStorage.setItem(STORAGE.positional,JSON.stringify(s));}
  function isPosAttempt(a){return a?.puzzleKind==='positional';}
  function isPosCurrent(){return Boolean(pos&&currentAssignment?.kind==='positional');}
  function posSourceShort(src){return String(src||'').split(/[,(]/)[0].trim()||'Problem';}
  function posKey(p){return p?.sk||posSourceShort(p?.src);}
  function posSourceAllowed(p){const keys=settings.posSources||[];return !keys.length||keys.length>=POS_SOURCES.length||keys.includes(posKey(p));}
  function posTopicThemes(p){return posSourceByKey.get(posKey(p))?.topicThemes!==false;}
  function posActiveSourcesText(){const keys=settings.posSources||[];return (!keys.length||keys.length>=POS_SOURCES.length)?POS_SOURCES.map(s=>s.key).join(', '):keys.join(', ');}
  function posLabel(p){return `${posSourceShort(p.src)} ${p.n}`;}

  // ---- Glicko-1 --------------------------------------------------------------------
  const GLICKO_Q=Math.log(10)/400;
  function glickoG(rd){return 1/Math.sqrt(1+3*GLICKO_Q*GLICKO_Q*rd*rd/(Math.PI*Math.PI));}
  function glickoUpdate(r,rd,ro,rdo,s){
    const g=glickoG(rdo),E=1/(1+Math.pow(10,-g*(r-ro)/400)),d2=1/(GLICKO_Q*GLICKO_Q*g*g*E*(1-E));
    const denom=1/(rd*rd)+1/d2;
    return {r:r+GLICKO_Q/denom*g*(s-E),rd:Math.sqrt(1/denom),expected:E};
  }
  function growRd(rd,days){return Math.min(POS_PLAYER_RD0,Math.sqrt(rd*rd+POS_RD_GROWTH_C*POS_RD_GROWTH_C*Math.max(0,days)));}
  function posRatings(attempts=null){
    const all=attempts||getAttempts();
    const rows=all.filter(a=>isPosAttempt(a)&&a.positionalRatingEligible).sort((a,b)=>Date.parse(a.finishedAt||0)-Date.parse(b.finishedAt||0));
    const key=`${rows.length}|${rows.map(a=>a.attemptId).slice(-3).join(',')}`;
    if(posRatingCache.key===key)return posRatingCache.value;
    let player={r:POS_PLAYER_START,rd:POS_PLAYER_RD0,n:0,lastAt:null};
    const problems=new Map();
    for(const a of rows){
      const bank=posById.get(a.puzzleId);
      const prob=problems.get(a.puzzleId)||{r:Number(bank?.r??a.rating??1900),rd:Number(bank?.rd??250),n:0};
      const t=Date.parse(a.finishedAt)||Date.now();
      const prd=player.lastAt==null?player.rd:growRd(player.rd,(t-player.lastAt)/86400000);
      const s=clamp(Number(a.score)||0,0,1);
      const up=glickoUpdate(player.r,prd,prob.r,prob.rd,s),uq=glickoUpdate(prob.r,prob.rd,player.r,prd,1-s);
      player={r:up.r,rd:Math.max(POS_PLAYER_RD_FLOOR,up.rd),n:player.n+1,lastAt:t};
      problems.set(a.puzzleId,{r:uq.r,rd:Math.max(POS_PROBLEM_RD_FLOOR,uq.rd),n:prob.n+1});
    }
    const rdNow=player.lastAt==null?player.rd:growRd(player.rd,(Date.now()-player.lastAt)/86400000);
    const value={player:{...player,rdNow},problems,method:POS_RATING_METHOD};
    posRatingCache={key,value};
    return value;
  }
  function posProblemRating(id,ratings=posRatings()){const x=ratings.problems.get(id);if(x)return x;const p=posById.get(id);return {r:Number(p?.r??1900),rd:Number(p?.rd??250),n:0};}
  // v0.6.12: both rating lines show the uncertainty (±) and the change from the starting estimate (▲/▼).
  function deltaArrow(d){d=Math.round(d);return d>0?` ▲${d}`:d<0?` ▼${Math.abs(d)}`:'';}
  function tacticsRatingText(level=estimatePuzzleLevelFromAttempts()){
    const pm=Number.isFinite(level.standardError)?` ±${Math.round(level.standardError/5)*5}`:'';
    if(!level.n)return `Tactics rating ${level.rounded}${pm} (starting estimate)`;
    return `Tactics rating ${level.rounded}${pm}${deltaArrow(level.rounded-level.prior)} · based on ${level.n} first attempt${level.n===1?'':'s'}`;
  }
  function posRatingText(pl=posRatings().player){
    const r=Math.round(pl.r/5)*5,rd=Math.round(pl.rdNow??pl.rd);
    if(!pl.n)return `Positional rating ${r} ±${rd} (starting estimate)`;
    return `Positional rating ${r} ±${rd}${deltaArrow(r-POS_PLAYER_START)} · based on ${pl.n} first attempt${pl.n===1?'':'s'}${pl.n<POS_CALIBRATION_SIZE?' (calibrating)':''}`;
  }

  // ---- Spaced review ladder -------------------------------------------------------------
  function posSrsApply(state,id,{score,theme}){
    const pass=score>=POS_PASS_SCORE,now=nowIso();
    let it=state.srs[id];const isNew=!it;
    if(isNew)it=state.srs[id]={puzzleId:id,theme,stage:0,graduated:false,introducedAt:now,reviews:0,passes:0,fails:0};
    it.reviews+=1;if(pass)it.passes+=1;else it.fails+=1;it.lastScore=score;it.lastResult=pass?'pass':'fail';it.updatedAt=now;
    if(!pass){it.stage=0;it.graduated=false;delete it.gstage;it.dueAt=daysFromNow(POS_LADDER_DAYS[0]);return {item:it,event:'reset'};}
    if(isNew){it.stage=1;it.dueAt=daysFromNow(POS_LADDER_DAYS[1]);return {item:it,event:'advanced'};}
    if(it.graduated){it.gstage=Math.min((it.gstage??0)+1,POS_GRADUATED_DAYS.length-1);it.dueAt=daysFromNow(POS_GRADUATED_DAYS[it.gstage]);return {item:it,event:'long-term'};}
    const next=(it.stage||0)+1;
    if(next>=POS_LADDER_DAYS.length){it.graduated=true;it.graduatedAt=now;it.gstage=0;it.stage=POS_LADDER_DAYS.length;it.dueAt=daysFromNow(POS_GRADUATED_DAYS[0]);return {item:it,event:'graduated'};}
    it.stage=next;it.dueAt=daysFromNow(POS_LADDER_DAYS[next]);return {item:it,event:'advanced'};
  }
  function posDue(state=getPosState(),{mixed=false}={}){
    const now=Date.now(),fl=flaggedPuzzleIds();
    return Object.values(state.srs).filter(x=>x&&posById.has(x.puzzleId)&&!fl.has(x.puzzleId)&&posSourceAllowed(posById.get(x.puzzleId))&&Date.parse(x.dueAt)<=now&&(!mixed||posById.get(x.puzzleId).pt!=='evaluate')).sort((a,b)=>Date.parse(a.dueAt)-Date.parse(b.dueAt));
  }
  function posActiveCount(state=getPosState()){return Object.values(state.srs).filter(x=>x&&!x.graduated&&posById.has(x.puzzleId)).length;}
  function posGraduatedCount(state=getPosState()){return Object.values(state.srs).filter(x=>x&&x.graduated&&posById.has(x.puzzleId)).length;}
  function posNextDue(state=getPosState()){const t=Object.values(state.srs).filter(x=>x&&posById.has(x.puzzleId)).map(x=>Date.parse(x.dueAt)).filter(Number.isFinite).sort((a,b)=>a-b)[0];return t?new Date(t).toISOString():null;}
  function posUnseen({mixed=false,excludeIds=new Set()}={}){
    const st=getPosState(),fl=flaggedPuzzleIds(),tried=new Set(getAttempts().filter(isPosAttempt).map(a=>a.puzzleId));
    return posProblems.filter(p=>posSourceAllowed(p)&&!st.srs[p.id]&&!tried.has(p.id)&&!fl.has(p.id)&&!excludeIds.has(p.id)&&(!mixed||p.pt!=='evaluate'));
  }
  function posThemeWeightFn(){
    const agg=new Map();
    for(const a of getAttempts())if(isPosAttempt(a)&&a.positionalRatingEligible){const g=agg.get(a.theme)||{s:0,n:0};g.s+=clamp(Number(a.score)||0,0,1);g.n+=1;agg.set(a.theme,g);}
    return theme=>{const g=agg.get(theme)||{s:0,n:0};const rate=(g.s+1)/(g.n+2);return 1+2*(1-rate);};
  }
  function posTargetFor(index,player=posRatings().player){
    if(index<POS_CALIBRATION_SIZE)return {target:player.r+POS_CAL_OFFSETS[index%POS_CAL_OFFSETS.length],calibration:true};
    return {target:player.r+(POS_DIFFICULTY_OFFSET[settings.posDifficulty]??-75),calibration:false};
  }
  function pickNewPositional(count,{mixed=false,excludeIds=new Set(),lastTheme=null}={}){
    const player=posRatings().player,weightOf=posThemeWeightFn(),pool=posUnseen({mixed,excludeIds}),out=[];let prev=lastTheme;
    for(let i=0;i<count&&pool.length;i+=1){
      const {target,calibration}=posTargetFor(player.n+i,player);
      const weights=pool.map(p=>{const d=(p.r-target)/150,topic=posTopicThemes(p);return (topic?weightOf(p.th):1)*Math.exp(-d*d)*(topic&&p.th===prev?0.25:1)+1e-12;});
      let x=Math.random()*weights.reduce((a,b)=>a+b,0),j=0;
      for(;j<weights.length-1;j+=1){x-=weights[j];if(x<=0)break;}
      const p=pool.splice(j,1)[0];
      out.push({kind:'positional',id:p.id,theme:p.th,isNew:true,target:Math.round(target),calibration});prev=posTopicThemes(p)?p.th:prev;
    }
    return out;
  }
  function posReviewAssignment(x){return {kind:'positional',id:x.puzzleId,theme:posById.get(x.puzzleId)?.th||x.theme,isNew:false,srsStage:x.stage,graduated:Boolean(x.graduated)};}
  function posPlannedCount(){
    const st=getPosState(),size=settings.posSessionSize,due=Math.min(size,posDue(st).length);
    return due+Math.max(0,Math.min(size-due,settings.posActiveCap-posActiveCount(st),posUnseen().length));
  }
  function buildPositionalAssignments(){
    const st=getPosState(),size=settings.posSessionSize;
    const due=posDue(st).slice(0,size).map(posReviewAssignment);
    const room=Math.max(0,Math.min(size-due.length,settings.posActiveCap-posActiveCount(st)));
    return [...due,...pickNewPositional(room,{excludeIds:new Set(due.map(a=>a.id))})];
  }
  function pickNewTactics(count,extraExcluded=new Set()){
    const target=clamp(estimatePuzzleLevelFromAttempts().rounded,1000,2800);
    const excluded=allReservedPuzzleIds();for(const id of extraExcluded)excluded.add(id);
    const usedIds=new Set(),usedGames=new Set((profile?.activeSet?.assignments||[]).map(a=>candidateById.get(a.id)?.gameUrl).filter(Boolean));
    const themes=Object.entries(BASE_THEME_QUOTAS).filter(([t])=>!TRANSFER_EXCLUDED_RARE.has(t));
    const total=themes.reduce((a,[,n])=>a+n,0),seed=randomSeed(),out=[];
    for(let guard=0;out.length<count&&guard<count*8;guard+=1){
      let x=Math.random()*total,theme=themes[0][0];
      for(const [t,n] of themes){x-=n;if(x<=0){theme=t;break;}}
      const got=selectForTheme(theme,1,target,`${seed}|mixed|${guard}`,usedIds,usedGames,excluded,{windows:[100,200,350,500,800]});
      if(got.length)out.push({kind:'tactic',id:got[0].id,theme:got[0].theme,isReview:false,mixedTarget:target});
    }
    return out;
  }
  function buildMixedAssignments(){
    const size=settings.mixedSessionSize,nPos=Math.round(size*settings.mixedPositionalShare/100),st=getPosState();
    const posDueItems=posDue(st,{mixed:true}).slice(0,nPos).map(posReviewAssignment);
    const room=Math.max(0,Math.min(nPos-posDueItems.length,settings.posActiveCap-posActiveCount(st)));
    const posItems=[...posDueItems,...pickNewPositional(room,{mixed:true,excludeIds:new Set(posDueItems.map(a=>a.id))})];
    const nTac=size-posItems.length,fl=flaggedPuzzleIds();
    const tacDue=dueReviews().filter(x=>candidateById.has(x.puzzleId)&&!fl.has(x.puzzleId)).slice(0,Math.floor(nTac/2)).map(x=>({kind:'tactic',id:x.puzzleId,theme:x.theme,isReview:true,srsStage:x.stage,setId:x.setId||null}));
    const tacNew=pickNewTactics(nTac-tacDue.length,new Set(tacDue.map(a=>a.id)));
    return seededShuffle([...posItems,...tacDue,...tacNew],randomSeed());
  }
  function startPositionalSession(){
    const assignments=buildPositionalAssignments();
    if(!assignments.length){renderAll();return;}
    startSessionObject({type:'positional',label:'Positional',assignments,setId:null});
  }
  function startMixedSession(){
    const assignments=buildMixedAssignments();
    if(!assignments.length){alert('No puzzles are available for a mixed session.');return;}
    startSessionObject({type:'mixed',label:'Mixed',assignments,setId:null});
  }

  // ---- Solving a positional problem ------------------------------------------------------
  function posSideName(){return solverColor==='black'?'Black':'White';}
  function loadPositionalProblem(resetTimer=true){
    activeHintMove=null;
    const a=currentAssignment,p=posById.get(a?.id);
    if(!p){setFeedback('bad','Positional problem data is missing from the positional bank.');return;}
    const samePuzzle=pos?.problem?.id===p.id;
    currentPuzzle={id:p.id,kind:'positional',rating:Math.round(posProblemRating(p.id).r),fen:p.fen};
    chess=new Chess(p.fen);solverColor=colorName(chess.turn());solutionIndex=0;
    if(resetTimer){puzzleStartPerf=performance.now();puzzleStartIso=nowIso();puzzlePausedAccumulatedMs=0;puzzlePauseStartedPerf=0;}
    puzzleResolved=false;puzzleFinalElapsedMs=null;pendingPromotion=null;pendingOpponentReply=false;
    const mixed=session.type==='mixed',multipleChoice=Boolean(p.choices&&!mixed);
    interactionLocked=multipleChoice;
    session.resolvedCurrent=false;session.completionRecorded=false;session.progressApplied=false;
    if(session.currentSeenMarkedPuzzleId!==p.id){
      try{session.currentFirstExposureEligible=markPuzzleFirstDisplayed();}catch(e){console.error('First-display ledger error',e);session.currentFirstExposureEligible=false;}
      session.currentSeenMarkedPuzzleId=p.id;
    }
    saveSession();
    clearBoardSelection();
    const hintCarry=samePuzzle&&Boolean(pos?.hintUsed);
    pos={hintUsed:hintCarry,hintSquare:null,problem:p,assignment:a,phase:'solve',auto:null,played:[],mainIdx:0,ownDone:0,firstMoveMs:null,viewer:null,choice:null,grade:null,attempt:null,multipleChoice};
    el('nextPuzzleBtn').disabled=true;if(pausedOverlay)pausedOverlay.hidden=true;homePanel.hidden=true;
    const side=sideToMoveText();
    if(mixed)setFeedback('neutral',`${side}<br><span class="nowrap">Find the best move.</span>`);
    else if(multipleChoice)setFeedback('neutral',`${side} Choose your evaluation in the panel on the right.`);
    else setFeedback('neutral',p.ask>1?`${side} Play ${p.ask} moves.`:side);
    renderPosPanel();
    syncBoard({lastMove:null,userCanMove:!interactionLocked});refreshBoardAfterUiChange({lastMove:null,userCanMove:!interactionLocked});
    renderProgress();renderStats();renderSessionControls();
  }
  // v0.6.11: a first move that is one of Stockfish 19's top three (depth 30/35, stored in the bank as p.sf) and
  // rated no more than 0.30 pawn below the book move counts as a correct alternative.
  function posEngineAlt(p,uci){const sf=p.sf;if(!sf||!Array.isArray(sf.moves))return null;return sf.moves.find(m=>m.u===uci&&Number(m.cp)>=Number(sf.book)-30)||null;}
  function posCp(v){const x=Number(v)/100;return `${x>0?'+':x<0?'−':''}${Math.abs(x).toFixed(2)}`;}
  function posEvaluateMove(uci){
    if(!pos||pos.phase!=='solve'||!session?.active)return;
    const p=pos.problem,i=pos.mainIdx,book=p.tree[i];
    if(pos.firstMoveMs==null)pos.firstMoveMs=Math.round(currentElapsed());
    const moved=playUci(uci);if(!moved){syncBoard({userCanMove:true});return;}
    pos.played.push(uci);pos.hintSquare=null;
    const mp=uciParts(uci),first=i===0,matchBook=Boolean(book&&book.u===uci),matchAlt=first&&!matchBook&&p.alts.some(x=>x.u===uci);
    const engAlt=first&&!matchBook&&!matchAlt?posEngineAlt(p,uci):null;
    if(engAlt){pos.ownDone+=1;pos.auto='match';pos.engineAlt=engAlt;finishPosMoves(mp);return;}
    if(!matchBook&&!matchAlt){pos.auto=first?'miss':'partial';finishPosMoves(mp);return;}
    pos.ownDone+=1;
    if(matchAlt){pos.auto='match';pos.altPlayed=uci;finishPosMoves(mp);return;}
    const reply=p.tree[i+1],nextOwn=p.tree[i+2];
    if(pos.ownDone>=p.ask||!reply?.u||!nextOwn?.u){pos.auto='match';finishPosMoves(mp);return;}
    interactionLocked=true;pendingOpponentReply=true;syncBoard({lastMove:[mp.from,mp.to],userCanMove:false});
    setFeedback('neutral','Correct.');renderSessionControls();
    opponentMoveTimer=window.setTimeout(posPlayReply,settings.animation==='off'?80:330);
  }
  function posPlayReply(){
    opponentMoveTimer=null;if(!pos||session?.paused)return;
    const reply=pos.problem.tree[pos.mainIdx+1];pendingOpponentReply=false;
    if(!reply?.u||!playUci(reply.u)){pos.auto='match';finishPosMoves(null);return;}
    pos.mainIdx+=2;interactionLocked=false;const rp=uciParts(reply.u);
    syncBoard({lastMove:[rp.from,rp.to],userCanMove:true});setFeedback('neutral','Correct. Find the next move.');renderSessionControls();
  }
  function finishPosMoves(mp){
    interactionLocked=true;pendingOpponentReply=false;pos.phase='moves-done';
    syncBoard({lastMove:mp?[mp.from,mp.to]:null,userCanMove:false});
    const lead=session.type==='mixed'?'<strong>Positional problem.</strong> ':'';
    const alt=pos.altPlayed?pos.problem.alts.find(x=>x.u===pos.altPlayed):null;
    const ea=pos.engineAlt;
    const msg=pos.auto==='match'&&ea?`<strong>${escapeHtml(ea.s)} is Stockfish's choice</strong> (${posCp(ea.cp)}, book move ${escapeHtml(pos.problem.first.s)} ${posCp(pos.problem.sf.book)}), so it counts as correct.`:pos.auto==='match'?(alt?`<strong>${escapeHtml(alt.s)} is an alternative the book also approves.</strong>`:`<strong>That matches the book${pos.problem.ask>1?' line':' move'}.</strong>`)
      :pos.auto==='partial'?'<strong>Your first move matches the book; a later move differs.</strong>'
      :'<strong>The book chose a different move.</strong>';
    if(pos.auto==='match'){pos.revealLead=`${lead}${msg}`;posReveal();return;}
    setFeedback(pos.auto==='miss'?'warn':'good',`${lead}${msg} Note your plan if you like, then press <b>Show solution</b> and grade yourself.`);
    renderPosPanel();renderSessionControls();
  }
  function posReveal(){
    if(!pos||(pos.phase!=='moves-done'&&pos.phase!=='answered'))return;
    pos.phase=pos.phase==='answered'?'graded':'revealed';
    buildPosViewer();posShowNode(-1);renderPosPanel();renderSessionControls();
    if(pos.phase==='revealed'){const bm=`<strong>${escapeHtml(pos.problem.first.s)}${escapeHtml(pos.problem.first.y||'')}</strong>`;
      if(pos.hintUsed){posGrade('miss');setFeedback('warn',`${pos.auto==='match'?'<strong>That matches the book.</strong> ':''}You used the hint, so this problem counts as missed and comes back for review. The solution and the author’s comments are open on the right.`);return;}
      if(pos.auto==='match'){setFeedback('good',`${pos.revealLead||'<strong>Correct.</strong>'} The solution and the author’s comments are open on the right; step through with ▶ ◀ or ← →, then grade yourself.`);}
      else setFeedback('warn',`The book’s move ${bm} is shown by the arrow. Step through the solution with ▶ ◀ or ← →, then grade yourself. <b>Restart</b> lets you play it yourself.`);}
  }
  function posChoose(index){
    if(!pos||pos.phase!=='solve'||!pos.multipleChoice||session?.paused)return;
    const opt=pos.problem.choices.options[index];if(!opt)return;
    const ok=Boolean(opt.ok||pos.problem.sfEither);
    pos.choice=index;pos.firstMoveMs=Math.round(currentElapsed());pos.auto=ok?'mc-correct':'mc-wrong';pos.phase='answered';
    posRecordAttempt(ok?1:0,null);
    posReveal();
  }
  function posGrade(key){
    if(!pos||pos.phase!=='revealed'||session?.paused)return;
    const g=POS_GRADES[key];if(!g)return;
    const score=(pos.auto==='partial'&&key==='full')?0.8:g.score;
    pos.grade=key;posRecordAttempt(score,key);pos.phase='graded';renderPosPanel();renderSessionControls();
  }
  function posRecordAttempt(score,selfGrade){
    if(!session||!pos||session.currentAttemptRecorded)return;
    if(pos.engineUsed||pos.hintUsed)score=0;
    const p=pos.problem,a=pos.assignment,id=uuid(),snapshot=normalizeSettings(settings),total=Math.round(currentElapsed());
    const eligible=Boolean(session.currentFirstExposureEligible&&a.isNew);
    const before=posRatings(),probBefore=posProblemRating(p.id,before);
    const planText=null; // v0.6.10: the plan box was removed
    const attempt={attemptId:id,schemaVersion:6,puzzleKind:'positional',sessionId:session.id,mode:session.type,setId:null,cycle:null,progressMilestoneKey:null,sessionPosition:session.position+1,
      puzzleId:p.id,problemSource:p.src,problemNumber:p.n,promptType:p.pt,rating:Math.round(probBefore.r),theme:p.th,
      result:score>=POS_PASS_SCORE?'correct':'failed',score,autoResult:pos.auto,selfGrade,movesPlayed:[...pos.played],bookMove:p.first.s,choice:pos.choice,planText,
      elapsedMs:pos.firstMoveMs??total,totalElapsedMs:total,isReview:!a.isNew,srsStageBefore:a.srsStage??null,calibration:Boolean(a.calibration),
      firstExposure:eligible,puzzleLevelEligible:false,positionalRatingEligible:eligible,positionalRatingMethod:POS_RATING_METHOD,
      positionalRatingBefore:Math.round(before.player.r),positionalRdBefore:Math.round(before.player.rdNow),
      startedAt:puzzleStartIso,finishedAt:nowIso(),settingsVersion:snapshot.settingsVersion,settingsProfile:settingsProfileId(snapshot),settingsJson:stableSettingsJson(snapshot),
      bankVersion:POS_BANK.version,source:p.src,trainerVersion:TRAINER_VERSION,engineUsedBeforeAnswer:Boolean(pos.engineUsed),hintUsed:Boolean(pos.hintUsed),engineAlternative:pos.engineAlt?.s||null};
    if(eligible){const after=posRatings([...getAttempts(),attempt]);attempt.positionalRatingAfter=Math.round(after.player.r);attempt.positionalRdAfter=Math.round(after.player.rd);attempt.problemRatingAfter=Math.round(posProblemRating(p.id,after).r);}
    appendAttempt(attempt);posRatingCache={key:null,value:null};
    session.currentFirstExposureEligible=false;session.currentAttemptRecorded=true;session.currentAttemptResult=attempt.result;session.currentAttemptId=id;
    const st=getPosState(),srs=posSrsApply(st,p.id,{score,theme:p.th});savePosState(st);
    pos.attempt=attempt;pos.srsEvent=srs;
    puzzleResolved=true;puzzleFinalElapsedMs=total;session.resolvedCurrent=true;session.completionRecorded=true;session.progressApplied=true;saveSession();
    const days=Math.round((Date.parse(srs.item.dueAt)-Date.now())/86400000);
    const when=days<=1?'tomorrow':`in ${days} days`;
    const graded=selfGrade?POS_GRADES[selfGrade].label:(score?'Correct evaluation':'Wrong evaluation');
    const ratingText=eligible?` Positional rating ${attempt.positionalRatingBefore} → <strong>${attempt.positionalRatingAfter}</strong>; problem ${attempt.rating} → ${attempt.problemRatingAfter}.`:' Review result (ratings are only updated on first attempts).';
    const srsText=srs.event==='graduated'?` <strong>Graduated</strong> — next long-term review ${when}.`:` Next review ${when}.`;
    playFeedbackSound(score>=POS_PASS_SCORE?'complete':'bad');
    setFeedback(score>=POS_PASS_SCORE?'good':'warn',`<strong>${escapeHtml(graded)}.</strong>${ratingText}${srsText}`);
    el('nextPuzzleBtn').disabled=false;renderProfile();renderStats();renderSessionControls();
  }
  function restartPositional(){
    if(!pos)return;
    if(pos.phase!=='solve'){posStartReplay();return;}
    if(!session.currentAttemptRecorded)invalidateCurrentFirstExposure('puzzle-restarted-before-score');
    clearAutoAdvance();if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'puzzle-restarted',sessionId:session.id,mode:session.type,setId:null,cycle:null,puzzleId:pos.problem.id,puzzleKind:'positional',sessionPosition:session.position+1,afterFirstPassFailure:false,elapsedMs:Math.round(currentElapsed()),createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    loadPositionalProblem(false);
    setFeedback('neutral',`<strong>Problem restarted.</strong> ${sideToMoveText()} This attempt no longer counts toward your positional rating.`);
  }
  function flagPositional(){
    if(!pos||!session?.active||session.paused)return;
    const p=pos.problem,a=pos.assignment,position=session.position;
    if(session.currentFirstExposureEligible&&!session.currentAttemptRecorded)invalidateCurrentFirstExposure('puzzle-flagged');
    clearAutoAdvance();if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}
    if(promotionDialog?.open)promotionDialog.close();pendingPromotion=null;pendingOpponentReply=false;
    const rows=getFlags();rows.push(Object.freeze({flagId:uuid(),schemaVersion:1,puzzleKind:'positional',puzzleId:p.id,theme:p.th,rating:Math.round(posProblemRating(p.id).r),source:p.src,mode:session.type,setId:null,cycle:null,sessionId:session.id,sessionPosition:position+1,attemptRecorded:Boolean(session.currentAttemptRecorded),createdAt:nowIso(),trainerVersion:TRAINER_VERSION}));saveFlags(rows);
    const st=getPosState();delete st.srs[p.id];savePosState(st);
    const replacement=a.isNew?pickNewPositional(1,{mixed:session.type==='mixed',excludeIds:new Set(session.assignments.map(x=>x.id))})[0]||null:null;
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'puzzle-flagged',sessionId:session.id,mode:session.type,setId:null,cycle:null,puzzleId:p.id,puzzleKind:'positional',replacementPuzzleId:replacement?.id||null,sessionPosition:position+1,elapsedMs:Math.round(currentElapsed()),createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    const resetCurrent=()=>{session.currentAttemptRecorded=false;session.currentAttemptResult=null;session.currentAttemptId=null;session.resolvedCurrent=false;session.completionRecorded=false;session.progressApplied=false;session.currentFirstExposureEligible=false;session.currentSeenMarkedPuzzleId=null;};
    if(replacement){
      session.assignments[position]={...replacement,replacedPuzzleId:p.id};resetCurrent();saveSession();loadCurrentPuzzle(true);
      setFeedback('neutral',`<strong>${escapeHtml(posLabel(p))} flagged</strong> and replaced with another new problem. ${sideToMoveText()} ${session.type==='mixed'?'<br><span class="nowrap">Find the best move.</span>':'Solve as before.'}`);
      renderProfile();return;
    }
    session.assignments.splice(position,1);resetCurrent();
    if(position>=session.assignments.length){session.position=Math.max(0,session.assignments.length-1);saveSession();finishSession();setFeedback('neutral',`<strong>${escapeHtml(posLabel(p))} flagged</strong> and removed. Session complete.`);return;}
    saveSession();loadCurrentPuzzle(true);
    setFeedback('neutral',`<strong>${escapeHtml(posLabel(p))} flagged</strong> and removed from positional training. ${sideToMoveText()}<br><span class="nowrap">Find the best move.</span>`);
  }

  // ---- Annotated solution viewer -----------------------------------------------------------
  function buildPosViewer(){
    const p=pos.problem,nodes=[];
    const renderLine=(line,beforeId,depth)=>{
      let html='',prevId=null,needNum=true;
      line.forEach((nd,idx)=>{
        const before=idx===0?beforeId:prevId,id=nodes.length;
        nodes.push({nd,before,next:null,depth});if(prevId!=null)nodes[prevId].next=id;
        if(nd.b){html+=`<span class="pc">${escapeHtml(nd.b)}</span> `;needNum=true;}
        const num=nd.w?`${nd.n}.`:(needNum?`${nd.n}...`:'');
        html+=`<span class="pm${depth?'':' main'}" data-node="${id}" role="button" tabindex="-1">${num?`<span class="pn">${num}</span>`:''}${escapeHtml(nd.s)}${nd.y?`<span class="py">${escapeHtml(nd.y)}</span>`:''}</span> `;
        needNum=false;
        if(nd.a){html+=`<span class="pc">${escapeHtml(nd.a)}</span> `;needNum=true;}
        if(nd.v?.length){
          for(const alt of nd.v){const inner=renderLine(alt,before,depth+1);html+=depth===0?`<div class="pv">${inner}</div>`:`<span class="pvi">( ${inner})</span> `;}
          needNum=true;
        }
        prevId=id;
      });
      return html;
    };
    const body=renderLine(p.tree,-1,0).replace(/<\/span> <span class="pc">([,.;:)])/g,'</span><span class="pc">$1');
    el('posMoves').innerHTML=`${p.intro?`<p class="pc intro">${p.intro.length>220?`<span class="intro-label">${escapeHtml(posSourceShort(p.src))}’s solution</span>`:''}${escapeHtml(p.intro)}</p>${p.intro.length>220?'<p class="intro-label">Moves (click to see the position)</p>':''}`:''}${body}`;
    pos.viewer={nodes,cur:-1};
    const meta=[];
    const alts=p.alts.filter(a=>a.note);
    if(alts.length)meta.push(`<strong>Also accepted as a first move:</strong> ${alts.map(a=>escapeHtml(a.s)).join(', ')}.`);
    if(p.eng?.dis&&p.eng.top){const eng=p.eng.v==='SF19'?`Stockfish 19 (depth ${p.eng.d||30})`:'Stockfish (depth 22)';meta.push(`<strong>Engine note:</strong> ${eng} prefers ${escapeHtml(p.eng.top)}${p.sf?` (${posCp(p.sf.moves[0].cp)})`:''}; it rates the book move ${escapeHtml(p.first.s)}${p.sf?` (${posCp(p.sf.book)})`:''} about ${(Math.abs(p.eng.loss)/100).toFixed(2)} pawns weaker.`);}
    if(p.sfEither)meta.push(`<strong>Engine note:</strong> Stockfish 19 (depth ${p.eng?.d||30}) rates ${escapeHtml(p.first.s)} as good as its own first choice, so either answer counts as correct here.`);
    const pr=posProblemRating(p.id);
    meta.push(`${escapeHtml(posLabel(p))} · ${escapeHtml(p.th)} · problem rating ${Math.round(pr.r)}${pr.n?'':' (provisional)'}`);
    if(p.game)meta.push(escapeHtml(p.game));
    el('posMeta').innerHTML=meta.map(x=>`<div>${x}</div>`).join('');
  }
  function posShowNode(id,scroll=true){
    if(!pos?.viewer||!ground)return;
    const nodes=pos.viewer.nodes;id=Number.isFinite(id)?id:-1;if(id>=nodes.length)id=nodes.length-1;pos.viewer.cur=id;
    const nd=id>=0?nodes[id].nd:null,fen=nd?nd.f:pos.problem.fen.split(' ')[0];
    const lm=nd?.u?[nd.u.slice(0,2),nd.u.slice(2,4)]:undefined;
    // v0.6.4: arrow for the next move of the current line (at the start: the book's key move).
    const nextId=id<0?(nodes.length?0:null):nodes[id].next;const nextU=nextId!=null?nodes[nextId]?.nd?.u:null;
    const endEl=el('posLineEnd');if(endEl)endEl.hidden=!(id>=0&&nextId==null);
    const arrows=nextU?[{orig:nextU.slice(0,2),dest:nextU.slice(2,4),brush:'green'}]:[];
    if(!session?.paused&&!ana)ground.set({fen,orientation:solverColor||'white',lastMove:lm,check:false,coordinates:settings.coordinates!=='off',coordinatesOnSquares:settings.coordinates==='inside',animation:animationConfig(),movable:{color:undefined,dests:new Map(),free:false},draggable:{enabled:false},selectable:{enabled:false},premovable:{enabled:false},highlight:{lastMove:settings.lastMove,check:false},drawable:{enabled:true,autoShapes:arrows}});
    const box=el('posMoves');box.querySelectorAll('.pm.current').forEach(n=>n.classList.remove('current'));
    if(id>=0){const span=box.querySelector(`[data-node="${id}"]`);if(span){span.classList.add('current');if(scroll){const b=box.getBoundingClientRect(),s=span.getBoundingClientRect();if(s.top<b.top||s.bottom>b.bottom)box.scrollTop+=s.top-b.top-b.height/3;}}}
  }
  function posNav(dir){
    const v=pos?.viewer;if(!v)return;const nodes=v.nodes;let id=v.cur;
    if(dir==='start')id=-1;
    else if(dir==='prev')id=id>=0?nodes[id].before:-1;
    else if(dir==='next')id=id<0?(nodes.length?0:-1):(nodes[id].next??id);
    else if(dir==='end'){if(id<0&&nodes.length)id=0;while(id>=0&&nodes[id].next!=null)id=nodes[id].next;}
    posShowNode(id);anaFollowViewer();
  }

  // ---- Panel rendering -------------------------------------------------------------------
  // v0.6.5: correction replay after a wrong response (like tactics correction mode). The score already
  // determined by the wrong move stays; the player now has to play the book move(s) from the start.
  function posStartReplay(){
    if(!pos||pos.replay)return;
    if(typeof anaQuiet==='function')anaQuiet();
    clearAutoAdvance();if(opponentMoveTimer){window.clearTimeout(opponentMoveTimer);opponentMoveTimer=null;}pendingOpponentReply=false;
    pos.replay={idx:0,own:0};activeHintMove=null;
    chess=new Chess(pos.problem.fen);interactionLocked=false;clearBoardSelection();
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'puzzle-correction-replay',sessionId:session.id,mode:session.type,puzzleId:pos.problem.id,puzzleKind:'positional',phase:pos.phase,sessionPosition:session.position+1,createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    syncBoard({lastMove:null,userCanMove:true});
    setFeedback('warn',`<strong>Correction.</strong> ${sideToMoveText()} Play the book ${pos.problem.ask>1?'line':'move'} from the starting position (Hint shows it). Your result is unchanged.`);
    renderPosPanel();renderSessionControls();
  }
  function posReplayMove(uci){
    const r=pos.replay,tree=pos.problem.tree,exp=tree[r.idx];
    const ok=exp&&(exp.u===uci||(r.idx===0&&pos.problem.alts.some(a=>a.u===uci)));
    activeHintMove=null;
    if(!ok){playFeedbackSound('bad');setFeedback('bad','<strong>Not the book move.</strong> Try again, or use Hint.');syncBoard({userCanMove:true});renderSessionControls();return;}
    playUci(uci);r.own+=1;const mp=uciParts(uci);
    const reply=tree[r.idx+1],next=tree[r.idx+2];
    if(r.own>=pos.problem.ask||exp.u!==uci||!reply?.u||!next?.u){
      interactionLocked=true;syncBoard({lastMove:[mp.from,mp.to],userCanMove:false});
      setFeedback('good','<strong>Correct — that is the book’s solution.</strong> The annotated solution is back on the board in a moment.');
      window.setTimeout(()=>{if(!pos||!pos.replay)return;pos.replay=null;if(pos.viewer)posShowNode(pos.viewer.cur,false);else syncBoard({userCanMove:false});renderPosPanel();renderSessionControls();
        if(pos.phase==='moves-done')setFeedback('neutral','Press <b>Show solution</b> to read the comments and grade yourself.');
        else if(pos.phase==='revealed')setFeedback('neutral','Grade yourself in the panel when you are ready.');},1400);
      renderSessionControls();return;
    }
    interactionLocked=true;pendingOpponentReply=true;syncBoard({lastMove:[mp.from,mp.to],userCanMove:false});setFeedback('good','Correct.');renderSessionControls();
    opponentMoveTimer=window.setTimeout(()=>{opponentMoveTimer=null;pendingOpponentReply=false;if(!pos?.replay)return;playUci(reply.u);r.idx+=2;interactionLocked=false;const rp=uciParts(reply.u);syncBoard({lastMove:[rp.from,rp.to],userCanMove:true});setFeedback('neutral','Correct. Find the next move.');renderSessionControls();},settings.animation==='off'?80:330);
  }
  // v0.6.12: on wide screens the right-hand card is capped at the window height. When the first column would overflow,
  // only the solution move list gives way (down to 110 px); every other block keeps its natural height.
  let fitDashFrame=0;
  function scheduleFitDash(){if(fitDashFrame)return;fitDashFrame=requestAnimationFrame(()=>{fitDashFrame=0;fitDashCols();});}
  function fitDashCols(){
    const mv=el('posMoves');if(!mv)return;
    const col=mv.closest('.dash-col');
    if(!document.body.classList.contains('layout-wide')||!col||el('posPanel').hidden||el('posSolution').hidden){mv.style.removeProperty('max-height');return;}
    mv.style.maxHeight='none';
    const over=col.scrollHeight-col.clientHeight;
    if(over>0)mv.style.maxHeight=`${Math.max(110,Math.floor(mv.offsetHeight-over-2))}px`;
  }
  function renderPosPanel(){scheduleFitDash();
    const panel=el('posPanel');
    if(!pos||!session?.active||!isPosCurrent()){panel.hidden=true;setWideAside(false);return;}
    const p=pos.problem,mixed=session.type==='mixed';
    if(mixed&&pos.phase==='solve'){panel.hidden=true;return;}
    panel.hidden=false;
    const revealed=pos.phase==='revealed'||pos.phase==='graded';
    el('posKicker').textContent=`${pos.assignment.isNew?(pos.assignment.calibration?'New problem · calibration':'New problem'):(pos.assignment.graduated?'Long-term review':'Review')}`;
    el('posTitle').textContent=revealed?`${posLabel(p)} · ${p.th}`:`${posSideName()} to play`;
    el('posPrompt').textContent=p.prompt.replace(/\s*\.\s*$/,'.');
    const choices=el('posChoices');
    if(pos.multipleChoice){
      choices.hidden=false;
      choices.innerHTML=p.choices.options.map((o,i)=>{const cls=pos.choice==null?'':o.ok?' chosen-ok':(pos.choice===i?' chosen-bad':'');return `<button type="button" class="button secondary${cls}" data-choice="${i}" ${pos.phase!=='solve'||session.paused?'disabled':''}>${escapeHtml(o.label)}</button>`;}).join('');
    }else{choices.hidden=true;choices.innerHTML='';}
    setWideAside(revealed);panel.classList.toggle('revealed',revealed);
    el('posRevealBtn').hidden=pos.phase!=='moves-done';
    const grade=el('posGrade');
    if(pos.phase==='revealed'||(pos.phase==='graded'&&pos.grade)){
      grade.hidden=false;
      const keys=(pos.auto==='miss')?['same','miss']:['full','move'];
      el('posGradeButtons').innerHTML=keys.map(k=>`<button type="button" class="button ${k==='full'||k==='same'?'primary':'secondary'}${pos.grade===k?' selected':''}" data-grade="${k}" ${pos.phase!=='revealed'?'disabled':''}>${escapeHtml(POS_GRADES[k].label)}</button>`).join('');
      el('posGradeHint').textContent=(pos.auto==='miss'?'Only choose "same idea" if your move carries out the plan the book explains.':'Full credit only if your plan matched the book’s idea.')+(pos.phase==='revealed'?` Next puzzle without grading records “${POS_GRADES[posDefaultGrade()].label}”.`:'')+(pos.engineUsed?' The engine was used before answering, so this counts as 0.':'');
    }else grade.hidden=true;
    el('posSolution').hidden=!revealed;
  }

  // =====================================================================================
  // v0.6.3 Analysis board with Stockfish (after a puzzle is resolved)
  // -------------------------------------------------------------------------------------
  // The engine is Stockfish 19 "lite single-threaded" (npm package `stockfish`, GPLv3), fetched from jsDelivr and
  // started as a Web Worker from a Blob, so it also works when index.html is opened straight from disk. The worker
  // reads the .wasm location from its URL fragment. Analysis never records attempts or changes ratings.
  // =====================================================================================
  const SF_VERSION = '19.0.0';
  // v0.6.7: the engine ships with the app (stockfish_engine.js, loaded on first use). jsDelivr refuses to serve the
  // stockfish npm package (it exceeds jsDelivr's package-size limit: HTTP 403), so the CDN route used in v0.6.3 never
  // worked outside the test harness. A <script> tag also works from file://, where fetch() of local files does not.
  const SF_LOCAL_SCRIPT = 'stockfish_engine.js';
  function sfLoadBundle(){
    if(window.CTT_SF)return Promise.resolve(window.CTT_SF);
    return new Promise((resolve,reject)=>{const tag=document.createElement('script');tag.src=SF_LOCAL_SCRIPT;tag.async=true;tag.onload=()=>window.CTT_SF?resolve(window.CTT_SF):reject(new Error('engine file loaded but empty'));tag.onerror=()=>reject(new Error(`${SF_LOCAL_SCRIPT} is missing next to index.html`));document.head.appendChild(tag);});
  }
  const ANA_DEPTH = 24, ANA_MULTIPV = 3;
  let ana = null;          // {startFen, savedFen, history:[{uci,san,fen}], cursor, lines:{}, depth, status}
  // v0.6.17: history is the whole line entered so far and cursor is how many of its moves are on the board, so the
  // replay buttons (#anaNav) can step back and forward without losing moves. A different move played from an
  // earlier point replaces the rest of the line.
  let sf = null;           // {worker, ready, searching, pendingFen, gen}
  let anaRenderTimer = 0;

  async function sfEnsure(){
    if(sf?.worker)return sf;
    sf={worker:null,ready:false,searching:false,pendingFen:null,currentFen:null,failed:null};
    try{
      const bundle=await sfLoadBundle();
      // The worker carries the engine binary itself and answers its own request for it: from file:// a worker
      // (opaque origin) may not fetch Blob URLs created by the page, so nothing may depend on a fetch.
      const prelude='const __cttB=atob(__CTT_WASM_B64),__cttU=new Uint8Array(__cttB.length);for(let i=0;i<__cttB.length;i++)__cttU[i]=__cttB.charCodeAt(i);'
        +'const __cttFetch=self.fetch.bind(self);self.fetch=function(u,o){if(String(u).indexOf("ctt-wasm:")===0)return Promise.resolve(new Response(__cttU,{status:200,headers:{"Content-Type":"application/wasm"}}));return __cttFetch(u,o);};\n';
      const blob=new Blob(['const __CTT_WASM_B64="',bundle.wasm,'";\n',prelude,bundle.js],{type:'application/javascript'});
      // The fragment tells the engine where its .wasm is. (A trailing ",worker" would mark a helper thread and skip start-up.)
      const url=URL.createObjectURL(blob)+'#'+encodeURIComponent('ctt-wasm:stockfish-19-lite-single.wasm');
      const w=new Worker(url);
      sf.worker=w;
      w.onmessage=e=>sfLine(String(e.data??''));
      w.onerror=e=>{sf.failed=e.message||'engine error';anaStatus(`Engine error: ${sf.failed}`);};
      w.postMessage('uci');
      w.postMessage(`setoption name MultiPV value ${ANA_MULTIPV}`);
      w.postMessage('isready');
    }catch(err){sf.failed=err.message||String(err);anaStatus(`Stockfish could not be started (${escapeHtml(sf.failed)}).`);}
    return sf;
  }
  function sfLine(line){
    if(line==='readyok'){sf.ready=true;if(sf.pendingFen&&!sf.searching)sfStart(sf.pendingFen);return;}
    if(line.startsWith('bestmove')){sf.searching=false;if(sf.pendingFen)sfStart(sf.pendingFen);else anaScheduleRender();return;}
    if(!line.startsWith('info ')||!ana||sf.currentFen!==ana.fen)return;
    const depth=Number((line.match(/ depth (\d+)/)||[])[1]),mpv=Number((line.match(/ multipv (\d+)/)||[])[1]||1);
    const sc=line.match(/ score (cp|mate) (-?\d+)/),pv=(line.match(/ pv (.+)$/)||[])[1];
    if(!depth||!sc||!pv||line.includes(' lowerbound')||line.includes(' upperbound'))return;
    ana.lines[mpv]={depth,kind:sc[1],value:Number(sc[2]),pv:pv.trim().split(/\s+/)};
    ana.depth=Math.max(ana.depth||0,depth);
    anaScheduleRender();
  }
  function sfStart(fen){
    if(!sf?.worker)return;
    if(!sf.ready||sf.searching){sf.pendingFen=fen;if(sf.searching)sf.worker.postMessage('stop');return;}
    sf.pendingFen=null;sf.currentFen=fen;sf.searching=true;
    sf.worker.postMessage(`position fen ${fen}`);
    sf.worker.postMessage(`go depth ${ANA_DEPTH}`);
  }
  function sfStop(){if(!sf?.worker)return;sf.pendingFen=null;if(sf.searching)sf.worker.postMessage('stop');}

  function anaAvailable(){
    if(!session?.active||session.paused||!currentPuzzle||pendingOpponentReply)return false;
    if(isPosCurrent()&&pos.replay)return false;
    return true;
  }
  // Before the puzzle is answered the analysis board is a thinking aid: moving pieces makes the attempt unrated,
  // and turning the engine on counts as a failed attempt (tactics: first-pass failure; positional: score 0).
  function anaPreSolve(){
    if(isPosCurrent())return pos.phase==='solve';
    return !(puzzleResolved||session.resolvedCurrent);
  }
  function anaStartFen(){
    if(isPosCurrent())return pos.problem.fen;
    const c=new Chess(currentPuzzle.fen),m=uciParts(currentPuzzle.moves[0]);
    c.move({from:m.from,to:m.to,promotion:m.promotion});
    return c.fen();
  }
  async function anaEnter(){
    if(ana||!anaAvailable())return;
    if(isPosCurrent()&&pos.replay){pos.replay=null;activeHintMove=null;}
    clearAutoAdvance();
    const pre=anaPreSolve();
    const startFen=pre?(chess?.fen()||anaStartFen()):anaStartFen();
    ana={startFen,savedFen:chess?.fen()||startFen,fen:startFen,history:[],cursor:0,lines:{},depth:0,lastMove:null,pre,engineOn:!pre,prevLocked:interactionLocked};
    if(pre)invalidateCurrentFirstExposure('analysis-board-before-answer');
    chess=new Chess(startFen);
    interactionLocked=false;clearBoardSelection();
    appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'analysis-opened',sessionId:session.id,mode:session.type,puzzleId:currentPuzzle.id,sessionPosition:session.position+1,createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
    if(pre)setFeedback('warn','<strong>Analysis board.</strong> Move pieces for either side to think it through; this attempt is now unrated. <b>Show evaluation</b> turns on Stockfish but counts the puzzle as failed.');
    else setFeedback('neutral','<strong>Analysis board.</strong> Move for either side; Stockfish evaluates each position (right-hand panel). Nothing here is scored.');
    anaSync();anaRender();renderSessionControls();
    if(ana?.engineOn){await sfEnsure();if(ana)anaAnalyse();}
  }
  async function anaEngineOn(){
    if(!ana||ana.engineOn)return;
    if(ana.pre&&anaPreSolve()){
      if(isPosCurrent())pos.engineUsed=true;
      else if(!session.currentAttemptRecorded)logCurrentAttempt('failed','engine');
      appendSessionEvent({eventId:uuid(),schemaVersion:1,eventType:'engine-before-answer',sessionId:session.id,mode:session.type,puzzleId:currentPuzzle.id,sessionPosition:session.position+1,createdAt:nowIso(),trainerVersion:TRAINER_VERSION});
      setFeedback('warn','<strong>Evaluation on.</strong> This puzzle now counts as failed; close the analysis board to finish it.');
    }
    ana.engineOn=true;anaRender();
    await sfEnsure();if(ana)anaAnalyse();
  }
  function anaExit(){
    if(!ana)return;
    sfStop();
    const saved=ana.savedFen,pre=ana.pre,prevLocked=ana.prevLocked;ana=null;anaStatus('');
    try{chess=new Chess(saved);}catch{}
    clearBoardSelection();
    const resolved=isPosCurrent()?['revealed','graded'].includes(pos.phase):Boolean(puzzleResolved||session.resolvedCurrent);
    if(resolved){interactionLocked=true;if(isPosCurrent()&&pos.viewer)posShowNode(pos.viewer.cur,false);else syncBoard({userCanMove:false});setFeedback('neutral','Analysis closed. Press <b>Next puzzle</b> to continue.');}
    else{
      interactionLocked=pre?prevLocked:(isPosCurrent()?true:prevLocked);
      syncBoard({userCanMove:!interactionLocked});
      const failed=isPosCurrent()?pos.engineUsed:session.currentAttemptRecorded;
      setFeedback(failed?'warn':'neutral',`Back to the puzzle. ${sideToMoveText()} ${failed?'The attempt counts as failed; play the solution to finish.':'<br><span class="nowrap">Find the best move.</span>'}`);
    }
    renderSessionControls();
  }
  function anaAnalyse(){if(!ana)return;ana.lines={};ana.depth=0;ana.fen=chess.fen();anaRender();if(chess.isGameOver()||!ana.engineOn)return;sfStart(ana.fen);}
  function anaApply(uci){
    if(!ana)return;
    const m=uciParts(uci);let mv=null;
    try{mv=chess.move({from:m.from,to:m.to,promotion:m.promotion});}catch{mv=null;}
    if(!mv){anaSync();return;}
    const nxt=ana.history[ana.cursor];
    if(!(nxt&&nxt.uci===uci)){ana.history.length=ana.cursor;ana.history.push({uci,san:mv.san,fen:chess.fen()});}
    ana.cursor+=1;ana.lastMove=[m.from,m.to];
    anaSync();anaAnalyse();
  }
  function anaGoto(n){
    if(!ana)return;
    n=Math.max(0,Math.min(ana.history.length,n));
    if(n===ana.cursor)return;
    ana.cursor=n;const last=n?ana.history[n-1]:null;
    chess=new Chess(last?last.fen:ana.startFen);ana.lastMove=anaLastMove(last);
    clearBoardSelection();anaSync();anaAnalyse();
  }
  // v0.6.18: with the analysis board open over a solved positional problem, choosing a move in the book solution
  // (a click in the move list or its own step buttons) puts that position on the analysis board: the line becomes
  // the book moves from the problem position up to the chosen move, and the engine evaluates it.
  function anaFollowViewer(){
    if(!ana||!pos?.viewer||!isPosCurrent())return;
    const nodes=pos.viewer.nodes,path=[];
    for(let i=pos.viewer.cur;i>=0;i=nodes[i].before)path.unshift(nodes[i].nd);
    let c=new Chess(pos.problem.fen);const hist=[];
    for(const nd of path){
      try{
        if(nd.u){const p=uciParts(nd.u),mv=c.move({from:p.from,to:p.to,promotion:p.promotion});if(!mv)break;hist.push({uci:nd.u,san:mv.san,fen:c.fen()});}
        else{const f=c.fen().split(' ');f[1]=f[1]==='w'?'b':'w';f[3]='-';if(f[1]==='w')f[5]=String(Number(f[5])+1);c=new Chess(f.join(' '));hist.push({uci:'0000',san:nd.s||'--',fen:c.fen()});} // a "pass" in the book line
      }catch{break;}
    }
    ana.startFen=pos.problem.fen;ana.history=hist;ana.cursor=hist.length;chess=c;
    ana.lastMove=anaLastMove(hist[hist.length-1]);
    clearBoardSelection();anaSync();anaAnalyse();
  }
  function anaLastMove(h){return h&&h.uci!=='0000'?[h.uci.slice(0,2),h.uci.slice(2,4)]:null;}
  function anaNav(dir){if(!ana)return;anaGoto({start:0,prev:ana.cursor-1,next:ana.cursor+1,end:ana.history.length}[dir]??ana.cursor);}
  // Undo removes the move on the board (and anything after it) from the line; the replay buttons only step through it.
  function anaUndo(){if(!ana||!ana.cursor)return;const n=ana.cursor-1;ana.history.length=n;ana.cursor=n+1;anaGoto(n);}
  function anaReset(){if(!ana)return;ana.history=[];ana.cursor=0;ana.lastMove=null;chess=new Chess(ana.startFen);clearBoardSelection();anaSync();anaAnalyse();}
  function anaSync(){
    if(!ground||!ana||!chess)return;
    const turn=colorName(chess.turn());
    ground.set({fen:chess.fen().split(' ')[0],orientation:solverColor||'white',turnColor:turn,lastMove:ana.lastMove||undefined,check:settings.checkHighlight&&chess.inCheck()?turn:false,coordinates:settings.coordinates!=='off',coordinatesOnSquares:settings.coordinates==='inside',animation:animationConfig(),movable:{free:false,color:turn,dests:legalDests(),showDests:settings.showDests,rookCastle:false,events:{after:onUserMove}},premovable:{enabled:false},draggable:{enabled:settings.moveInput==='both'||settings.moveInput==='drag',showGhost:true},selectable:{enabled:settings.moveInput==='both'||settings.moveInput==='click'},highlight:{lastMove:settings.lastMove,check:settings.checkHighlight},drawable:{enabled:true,autoShapes:anaArrows()}});
  }
  function anaArrows(){return [];} // v0.6.10: no engine arrows on the board
  function anaScore(l,fen){
    // UCI scores are from the side to move; show them from White's point of view.
    const whiteToMove=fen.split(' ')[1]==='w',sign=whiteToMove?1:-1;
    if(l.kind==='mate'){const v=l.value*sign;return v>0?`#${v}`:`#−${Math.abs(v)}`;}
    const v=l.value*sign/100;return `${v>0?'+':v<0?'−':''}${Math.abs(v).toFixed(2)}`;
  }
  function anaPvSan(fen,pv,max=8){
    const c=new Chess(fen),out=[];let first=true;
    for(const u of pv.slice(0,max)){
      const p=uciParts(u);let mv=null;const num=c.moveNumber(),white=c.turn()==='w';
      try{mv=c.move({from:p.from,to:p.to,promotion:p.promotion});}catch{break;}
      if(!mv)break;
      out.push(white?`${num}.${mv.san}`:(first?`${num}...${mv.san}`:mv.san));first=false;
    }
    return out.join(' ')+(pv.length>max?' …':'');
  }
  function anaScheduleRender(){if(anaRenderTimer)return;anaRenderTimer=window.setTimeout(()=>{anaRenderTimer=0;anaRender();anaSyncArrowsOnly();},150);}
  function anaSyncArrowsOnly(){if(ground&&ana)ground.set({drawable:{enabled:true,autoShapes:anaArrows()}});}
  function anaStatus(html){const p=el('anaPanel');anaNavRender();if(!ana){p.hidden=true;p.innerHTML='';return;}p.hidden=false;p.innerHTML=`<div class="ana-head"><strong>Analysis board</strong><span class="ana-tools">${anaToolButtons()}</span></div><div class="ana-line">${html}</div>`;}
  function anaToolButtons(){return `<button type="button" class="ana-btn" data-ana="reset" title="Clear the moves and return to the starting position">⟲ Start</button><button type="button" class="ana-btn" data-ana="undo" title="Take back the move on the board (removes it from the line)" ${ana?.cursor?'':'disabled'}>↶ Undo</button><button type="button" class="ana-btn" data-ana="exit" title="Close analysis">✕ Close</button>`;}
  function anaNavRender(){
    const nav=el('anaNav');if(!nav)return;
    if(!ana){nav.hidden=true;return;}
    nav.hidden=false;
    const n=ana.cursor,len=ana.history.length;
    nav.querySelectorAll('[data-ananav]').forEach(b=>{const back=b.dataset.ananav==='start'||b.dataset.ananav==='prev';b.disabled=back?n===0:n>=len;});
    el('anaNavCount').textContent=len?`Move ${n} of ${len}`:'No moves yet';
  }
  function anaMovesHtml(){return ana.history.map((h,i)=>`<span class="${i===ana.cursor-1?'ana-mv-cur':i>=ana.cursor?'ana-mv-later':''}">${escapeHtml(h.san)}</span>`).join(' ');}
  function anaRender(){
    if(!ana)return;
    if(sf?.failed){anaStatus(`Stockfish could not be started (${escapeHtml(sf.failed)}).`);return;}
    const moves=ana.history.length?anaMovesHtml():(ana.pre?'Current puzzle position — move pieces for either side':'Starting position — make any move for either side');
    let body;
    if(chess.isCheckmate())body='Checkmate.';
    else if(chess.isDraw()||chess.isStalemate())body='Draw.';
    else if(!ana.engineOn)body=`Engine off. <button type="button" class="ana-btn ana-engine" data-ana="engine">Show evaluation</button>${ana.pre?' <span class="ana-warn">(counts this puzzle as failed)</span>':''}`;
    else if(!sf?.ready&&!Object.keys(ana.lines).length)body='Starting Stockfish…';
    else{
      const ls=[1,2,3].slice(0,ANA_MULTIPV).map(k=>ana.lines[k]).filter(Boolean);
      body=ls.length?ls.map(l=>`<div class="ana-pv" title="${escapeHtml(anaPvSan(ana.fen,l.pv,20))}"><span class="ana-eval">${anaScore(l,ana.fen)}</span> ${escapeHtml(anaPvSan(ana.fen,l.pv,12))}</div>`).join(''):'Thinking…';
      body=`<span class="ana-depth">Stockfish 19 · depth ${ana.depth||0}</span><br>${body}`;
    }
    anaStatus(`<span class="ana-moves">${moves}</span><br>${body}`);
  }
  function anaQuiet(){if(!ana)return;sfStop();ana=null;anaStatus('');}

  function renderProgress(){
    if(session?.active){el('modeValue').textContent=session.paused?'Paused':sessionLabel(session.type);const total=session.type==='calibration'?CALIBRATION_SIZE:session.assignments.length;el('progressValue').textContent=`${session.position+1} / ${total}`;}
    else{el('modeValue').textContent='Idle';el('progressValue').textContent='—';}
    const idle=!session?.active;el('modeValue').hidden=false;el('trainingModeSelect').hidden=true;el('trainingModeSelect').value=getTrainingMode();
  }
  function renderStats(){const attempts=getAttempts(),sessionAttempts=session?attempts.filter(a=>a.sessionId===session.id):[];const completed=sessionAttempts.length,correct=sessionAttempts.filter(a=>a.result==='correct').length;el('completedStat').textContent=String(completed);el('accuracyStat').textContent=completed?`${(100*correct/completed).toFixed(1)}%`:'—';const med=median(sessionAttempts.map(a=>a.elapsedMs).filter(Number.isFinite));el('medianStat').textContent=med==null?'—':formatMs(med);}
  function renderHistory(){const attempts=getAttempts().slice(-12).reverse(),body=el('historyBody');if(!attempts.length){body.innerHTML='<tr><td colspan="5" class="empty">No attempts yet.</td></tr>';return;}body.innerHTML=attempts.map(a=>{const isPos=isPosAttempt(a),partial=isPos&&a.result!=='correct'&&Number(a.score)>0;return `<tr><td>${escapeHtml(sessionLabel(a.mode||'training'))}</td><td class="${a.result==='correct'?'result-good':partial?'result-partial':'result-bad'}">${a.result==='correct'?'Correct':partial?'Partial':a.timedOut?'Timed out':'Failed'}</td><td>${escapeHtml(isPos?`${posSourceShort(a.problemSource)} ${a.problemNumber}`:a.puzzleId)}</td><td>${settings.revealTheme?escapeHtml(isPos?(a.theme||''):canonicalTheme(a.theme||'')):'<span class="theme-hidden">Hidden</span>'}</td><td>${formatMs(isPos?(a.totalElapsedMs??a.elapsedMs):a.elapsedMs)}</td></tr>`;}).join('');}
  // v0.6.15: where the player stands in the current cycle (count, percent, puzzles left, sessions left at the
  // current session size). trainingState.index advances per completed puzzle, so this is live during a session.
  function cycleStanding(){
    if(!profile?.activeSet||!profile.trainingState)return null;
    const st=profile.trainingState,size=profile.activeSet.size,done=Math.max(0,Math.min(st.index,size)),left=size-done,per=settings.sessionSize;
    return {cycle:st.cycle,size,done,left,pct:size?Math.floor(done/size*100):0,per,sessionsLeft:left?(per===0?1:Math.ceil(left/per)):0};
  }
  function cycleStandingText(s=cycleStanding()){
    if(!s)return '';
    if(!s.left)return `Cycle ${s.cycle}: all ${s.size} done (100%)`;
    const sess=s.per===0?'1 tactics session to finish the cycle':(s.sessionsLeft===1?'1 tactics session to go':`${s.sessionsLeft} tactics sessions to go at ${s.per} per session`);
    return `Cycle ${s.cycle}: ${s.done} of ${s.size} done (${s.pct}%) · ${s.left} left · ${sess}`;
  }
  function cycleBarInner(s=cycleStanding()){return s?`<i style="width:${(s.size?s.done/s.size*100:0).toFixed(1)}%"></i>`:'';}
  function renderProfile(){
    const card=el('profileCard');el('profilePositional').textContent=posProblems.length?posRatingText():'';if(!profile){card.classList.add('empty-profile');el('profileName').textContent='No player profile';el('profileRating').textContent='Use Profile to set one up.';el('profilePuzzleLevel').textContent='';el('profileSet').textContent='No training set generated.';el('planText').textContent='Themes stay hidden. Create a profile, calibrate, and generate a personalized set.';renderModePlanText();return;}
    card.classList.remove('empty-profile');const name=profile.name||'Player';el('profileName').textContent=name;const target=profile.calibratedTarget||profile.initialTarget;el('profileRating').textContent=`${profile.ratingSystem} ${profile.rating} · training target ${target}${profile.calibratedTarget?' (calibrated)':' (estimate)'}`;const level=estimatePuzzleLevelFromAttempts();const delta=level.rounded-level.prior,arrow=delta>0?` ▲${delta}`:delta<0?` ▼${Math.abs(delta)}`:'';el('profilePuzzleLevel').textContent=tacticsRatingText(level);
    if(profile.activeSet&&profile.trainingState){const st=profile.trainingState;el('profileSet').innerHTML=`${escapeHtml(cycleStandingText())}<i class="cycle-bar" aria-hidden="true">${cycleBarInner()}</i><span class="set-id" style="display:block;margin-top:6px">Tactics set: ${escapeHtml(profile.activeSet.id)} · ${profile.activeSet.size} puzzles</span>`;const due=dueReviews().length;const nFlag=flaggedPuzzleIds().size;el('planText').innerHTML=`Spaced reviews due now: <b>${due}</b><br>Progress check due: <b>${escapeHtml(progressCheckDueValue())}</b>${nFlag?`<br>Flagged as unsuitable: <b>${nFlag}</b>`:''}`; }
    else{el('profileSet').textContent=profile.calibratedTarget?`Calibration target ${profile.calibratedTarget}; no set generated yet.`:'No training set generated yet.';el('planText').textContent='Calibration and training pools are kept separate. Calibration puzzles are excluded from future training and progress checks.';}
    renderModePlanText();placeProfileInfo();
  }
  // v0.6.11: the player card holds name, USCF/target, Tactics rating and Positional rating. During a session on
  // wide screens the Set / Cycle line moves beside the board, under the message; otherwise it stays in the card.
  // v0.6.19: the Set / Cycle line describes the tactics set, which only Training sessions work through. During a
  // Positional or Mixed session the box beside the board shows that session's own standing instead, and the
  // tactics line stays in the player card.
  function sessionInfoHtml(){
    if(!session?.active||!posProblems.length||!['positional','mixed'].includes(session.type))return '';
    const st=getPosState(),due=posDue(st).length,active=posActiveCount(st),unseen=posUnseen().length;
    const standing=`${due} due for review · ${active} in the active set (limit ${settings.posActiveCap}) · ${unseen} not yet seen`;
    if(session.type==='positional')return `Positional problems: ${standing}<br>Positional sessions take up to ${settings.posSessionSize} problems, due reviews first.`;
    const nPos=session.assignments.filter(x=>x.kind==='positional').length;
    return `Mixed session: ${session.assignments.length} puzzles, ${nPos} of them positional. The tactics are new puzzles and due reviews, not puzzles from the tactics set.<br>Positional problems: ${standing}`;
  }
  function placeProfileInfo(){
    const box=el('puzzleInfo'),card=el('profileCard'),setLine=el('profileSet');if(!box||!card||!setLine)return;
    let info=el('sessionInfo');if(!info){info=document.createElement('span');info.id='sessionInfo';box.prepend(info);}
    const beside=document.body.classList.contains('layout-wide')&&Boolean(session?.active);
    const own=beside?sessionInfoHtml():'';
    info.innerHTML=own;
    if(beside&&!own){if(setLine.parentElement!==box)box.append(setLine);}
    else if(setLine.parentElement!==card)card.append(setLine);
    box.hidden=!beside||!(own||setLine.textContent.trim());
  }
  function renderModePlanText(){
    const mode=getTrainingMode();if(mode==='tactics'||!posProblems.length)return;
    const st=getPosState(),due=posDue(st).length,active=posActiveCount(st),grad=posGraduatedCount(st),unseen=posUnseen().length,pl=posRatings().player,t=Math.round(posTargetFor(pl.n,pl).target/5)*5;
    const posText=`Positional: ${due} due · ${active} in the active set (limit ${settings.posActiveCap}) · ${grad} graduated · ${unseen} not yet seen. New problems are chosen near ${t}, favoring your weaker themes.`;
    el('planText').textContent=mode==='positional'?posText:`Mixed sessions interleave tactics (new puzzles near your tactics level ${estimatePuzzleLevelFromAttempts().rounded}, plus due tactic reviews) with positional problems. The kind of puzzle is hidden until after your first move. ${posText}`;
  }
  function hideHomeButtons(){['startPositionalBtn','startMixedBtn','setupPlayerBtn','resumeSessionBtn','startNewSessionBtn','startTrainingBtn','nextCycleBtn','startCalibrationBtn','generateSetBtn','startReviewBtn','startTransferBtn','createNextSetBtn','continueCurrentSetBtn'].forEach(id=>el(id).hidden=true);}
  function renderHome(){
    if(session?.active){homePanel.hidden=true;return;}homePanel.hidden=false;hideHomeButtons();
    const cycleBar=el('cycleProgress');if(cycleBar)cycleBar.hidden=true;
    if(pendingSession?.active){el('homeTitle').textContent='Saved session available';el('homeSubtitle').textContent=`${sessionLabel(pendingSession.type)} · ${pendingSession.position+1} of ${pendingSession.assignments.length}. Resume where you left off, or choose another session deliberately.`;el('resumeSessionBtn').hidden=false;el('startNewSessionBtn').hidden=false;return;}
    const trainingMode=getTrainingMode();
    if(trainingMode==='positional'){renderHomePositional();return;}
    if(trainingMode==='mixed'){renderHomeMixed();return;}
    if(!profile){el('homeTitle').textContent='Set up a player profile';el('homeSubtitle').textContent='Enter an approximate playing rating, then calibrate or generate a set.';el('setupPlayerBtn').hidden=false;return;}
    if(!profile.activeSet){el('homeTitle').textContent=profile.calibratedTarget?`Calibration complete — target ${profile.calibratedTarget}`:`${profile.name||'Player'} is ready to calibrate`;el('homeSubtitle').textContent=profile.calibratedTarget?'Generate the 240-puzzle set when you are ready.':'Calibration is recommended; quick generate uses the rating only as a starting estimate.';el('startCalibrationBtn').hidden=false;el('generateSetBtn').hidden=false;return;}
    if(graduationPending()){const g=profile.graduationRecommendation,m=g.metrics||{};el('homeTitle').textContent='Ready for a new set';const pct=Number.isFinite(m.combinedProgressAccuracy)?`${(m.combinedProgressAccuracy*100).toFixed(0)}%`:'';const faster=Number.isFinite(m.speedImprovement)?`${(m.speedImprovement*100).toFixed(0)}% faster`:'';el('homeSubtitle').textContent=`Your recent results on new puzzles (${pct}${pct&&faster?' · ':''}${faster}) suggest this level is becoming too easy. Recalibrate for a fresh set, or continue the current one.`;el('createNextSetBtn').hidden=false;el('continueCurrentSetBtn').hidden=false;return;}

    const dueChecks=dueProgressChecks();
    const scheduled=activeScheduledProgressCheck();
    const st=profile.trainingState,due=dueReviews().length;
    let subtitle='';
    if(st.index>=profile.activeSet.size){el('homeTitle').textContent=`Cycle ${st.cycle} complete`;subtitle=`All ${profile.activeSet.size} training puzzles completed. Start the next cycle when you choose.`;el('nextCycleBtn').hidden=false;}
    else{el('homeTitle').textContent=`Cycle ${st.cycle} ready`;subtitle=`${cycleStandingText()}.`;el('startTrainingBtn').hidden=false;}
    if(cycleBar){cycleBar.innerHTML=cycleBarInner();cycleBar.hidden=false;}
    if(due){el('startReviewBtn').hidden=false;el('startReviewBtn').textContent=`Review due (${due})`;}

    if(dueChecks.length){
      const d=dueChecks[0],key=d.milestone.key;
      el('startTransferBtn').hidden=false;
      el('startTransferBtn').textContent=key==='baseline'?'Take baseline progress check':`Start progress check (${PROGRESS_CHECK_SIZE})`;
      if(key==='baseline')subtitle += ' Optional: take a 20-puzzle baseline progress check now to establish starting performance. If you start Cycle 1 instead, the baseline check will be skipped.';
      else if(key==='delayed')subtitle += ' A 20-puzzle 30-day progress check for an earlier set is due. You may take it now or continue normal training.';
      else subtitle += ' A 20-puzzle progress check is due. You may take it now or continue normal training; it will remain due.';
    }else if(scheduled){
      subtitle += ` Your next progress check becomes available ${formatWhen(scheduled.dueAt)}; training continues normally in the meantime.`;
    }
    el('homeSubtitle').textContent=subtitle;
  }
  function renderHomePositional(){
    if(!posProblems.length){el('homeTitle').textContent='Positional bank not loaded';el('homeSubtitle').textContent='positional_bank.js is missing next to index.html.';return;}
    const st=getPosState(),due=posDue(st).length,active=posActiveCount(st),unseen=posUnseen().length,planned=posPlannedCount(),next=posNextDue(st);
    el('homeTitle').textContent='Positional training';
    let sub=`${posRatingText()} · ${due} due · active set ${active}/${settings.posActiveCap} · ${unseen} not yet seen (${posActiveSourcesText()}).`;
    if(planned){sub+=` Sessions take up to ${settings.posSessionSize} problems, due reviews first.`;el('startPositionalBtn').hidden=false;el('startPositionalBtn').textContent=`Start session (${planned})`;}
    else sub+=` Nothing to do right now${next?` — next review ${formatWhen(next)}`:''}.${active>=settings.posActiveCap?' The active set is full; new problems enter as problems graduate (or raise the limit in Settings).':''}`;
    el('homeSubtitle').textContent=sub;
  }
  function renderHomeMixed(){
    el('homeTitle').textContent='Mixed training';
    const level=estimatePuzzleLevelFromAttempts().rounded;
    el('homeSubtitle').textContent=`Tactics and positional problems in one session (${settings.mixedSessionSize} puzzles, about ${settings.mixedPositionalShare}% positional). You are not told which kind until after your first move. Tactics level ${level}${profile?'':' (no player profile yet — using a starting estimate)'} · ${posRatingText()}.`;
    el('startMixedBtn').hidden=false;
  }
  let autoBoardResizeFrame=0;
  // v0.6.8: wide layout (1500 px+ window, Auto board size). The message box moves beside the board, the page
  // fills the window and the right-hand area splits into two columns (see styles.css). The board size is the
  // smaller of what fits vertically (status row + control row reserved) and what fits horizontally while leaving
  // the right-hand area room for its two columns.
  const WIDE_LAYOUT_MIN=1500, WIDE_SIDE_PX=340, WIDE_ASIDE_MIN=660, WIDE_ASIDE_ONE_COL=360, WIDE_BOARD_MAX=1100, WIDE_BOARD_MIN=420;
  function wideLayoutWanted(){return settings.boardSize==='auto'&&window.innerWidth>=WIDE_LAYOUT_MIN;}
  function updateAutoBoardSize(){
    autoBoardResizeFrame=0;
    const wide=wideLayoutWanted();
    if(document.body.classList.contains('layout-wide')!==wide){document.body.classList.toggle('layout-wide',wide);placeProfileInfo();remeasureBoard();}
    const boardCard=boardStage.closest('.board-card');
    if(settings.boardSize!=='auto'||window.matchMedia('(max-width: 980px)').matches){boardStage.style.removeProperty('--auto-board-size');boardCard.style.removeProperty('--board-px');return;}
    const viewportHeight=window.visualViewport?.height||window.innerHeight;
    const cardTop=boardCard.getBoundingClientRect().top+window.scrollY;
    const px=v=>parseFloat(v)||0;
    const outer=node=>{if(!node)return 0;const cs=getComputedStyle(node);return node.offsetHeight+px(cs.marginTop)+px(cs.marginBottom);};
    const displayed=node=>node&&node.offsetHeight>0?outer(node):0;
    const cardStyle=getComputedStyle(boardCard);
    const controlRow=displayed(boardCard.querySelector('.solve-actions'))||displayed(boardCard.querySelector('.home-actions'));
    const meta=outer(boardCard.querySelector('.board-meta'));
    const padY=px(cardStyle.paddingTop)+px(cardStyle.paddingBottom)+px(cardStyle.borderTopWidth)+px(cardStyle.borderBottomWidth);
    if(wide){
      document.documentElement.style.setProperty('--dash-top',`${Math.round(cardTop)}px`);
      const grid=boardCard.parentElement;const gs=getComputedStyle(grid);
      const padX=px(cardStyle.paddingLeft)+px(cardStyle.paddingRight)+px(cardStyle.borderLeftWidth)+px(cardStyle.borderRightWidth);
      const colGap=px(getComputedStyle(boardCard).columnGap)||16;
      const byHeight=Math.floor(viewportHeight-cardTop-meta-controlRow-padY-16);
      const room=grid.clientWidth-px(gs.columnGap)-WIDE_SIDE_PX-colGap-padX;
      // Prefer leaving the right-hand area wide enough for two columns; if that would cost board height, give it
      // only its single-column minimum instead.
      const byWidth=Math.floor(room-WIDE_ASIDE_MIN>=byHeight?room-WIDE_ASIDE_MIN:room-WIDE_ASIDE_ONE_COL);
      const size=Math.max(WIDE_BOARD_MIN,Math.min(byHeight,byWidth,WIDE_BOARD_MAX));
      boardStage.style.removeProperty('--auto-board-size');
      boardCard.style.setProperty('--side-px',`${WIDE_SIDE_PX}px`);
      const prev=boardCard.style.getPropertyValue('--board-px');boardCard.style.setProperty('--board-px',`${size}px`);if(prev!==`${size}px`)remeasureBoard();
      return;
    }
    boardCard.style.removeProperty('--board-px');
    // v0.5.5/v0.6.8: reserve a fixed amount below the board instead of measuring whatever happens to be rendered:
    // the status row, the message slot at its minimum height (four lines; the idle home text uses the same slot),
    // the control row, card padding and a small bottom margin. A longer message grows the box downward rather than
    // shrinking the board or showing a scrollbar.
    const fb=getComputedStyle(feedbackEl);
    const messageSlot=(px(fb.minHeight)||px(fb.height))+px(fb.marginTop)+px(fb.marginBottom);
    const reserved=meta+messageSlot+controlRow+padY;
    const availableHeight=Math.max(240,Math.floor(viewportHeight-cardTop-reserved-16));
    const prev=boardStage.style.getPropertyValue('--auto-board-size');boardStage.style.setProperty('--auto-board-size',`${availableHeight}px`);if(prev!==`${availableHeight}px`)remeasureBoard();
  }
  function scheduleAutoBoardSize(){if(autoBoardResizeFrame)cancelAnimationFrame(autoBoardResizeFrame);autoBoardResizeFrame=requestAnimationFrame(updateAutoBoardSize);}
  function carrySessionMessageToHome(){
    // On desktop the feedback box is hidden while idle (the home panel uses its slot), so a completion message
    // such as "Calibration complete — estimated target 1850" is shown at the start of the home text instead.
    if(session?.active||feedbackEl.hidden)return;
    const msg=feedbackEl.textContent.replace(/\s+/g,' ').trim();
    if(!msg)return;
    const sub=el('homeSubtitle');
    if(!sub.textContent.startsWith(msg))sub.textContent=`${msg} ${sub.textContent}`.trim();
  }
  function renderAll(){renderProgress();renderStats();renderHistory();renderProfile();renderHome();carrySessionMessageToHome();populatePlayerStatus();renderSessionControls();scheduleAutoBoardSize();}

  function boardThemeLabel(v){return({brown:'Brown',blue:'Blue',green:'Green',gray:'Gray',purple:'Purple',slate:'Slate'})[v]||v;}
  function pieceSetLabel(v){return({cburnett:'Cburnett',modern:'Modern SVG',outline:'Outline SVG'})[v]||v;}
  function resolvedAppearance(){if(settings.appearance!=='system')return settings.appearance;return window.matchMedia?.('(prefers-color-scheme: light)').matches?'light':'dark';}
  function applySettingsToUi(){document.documentElement.dataset.appearance=resolvedAppearance();updatePromotionChoices();for(const t of BOARD_THEMES)boardStage.classList.remove(`board-theme-${t}`);for(const p of PIECE_SETS)boardStage.classList.remove(`piece-set-${p}`);for(const s of BOARD_SIZES)boardStage.classList.remove(`board-size-${s}`);boardStage.classList.add(`board-theme-${settings.boardTheme}`,`piece-set-${settings.pieceSet}`,`board-size-${settings.boardSize}`);renderHistory();scheduleAutoBoardSize();if(ground&&chess){if(session?.paused)blankBoard();else syncBoard({userCanMove:!interactionLocked&&!puzzleResolved});}}
  function populateSettingsForm(value=settings){const s=normalizeSettings(value);el('boardThemeSetting').value=s.boardTheme;el('pieceSetSetting').value=s.pieceSet;el('coordinatesSetting').value=s.coordinates;el('boardSizeSetting').value=s.boardSize;el('moveInputSetting').value=s.moveInput;el('showDestsSetting').checked=s.showDests;el('lastMoveSetting').checked=s.lastMove;el('checkHighlightSetting').checked=s.checkHighlight;el('animationSetting').value=s.animation;el('appearanceSetting').value=s.appearance;el('showTimerSetting').checked=s.showTimer;el('revealThemeSetting').checked=s.revealTheme;el('soundsSetting').checked=s.sounds;el('sessionSizeSetting').value=String(s.sessionSize);el('autoAdvanceSetting').value=String(s.autoAdvanceMs);el('timeLimitSetting').value=String(s.puzzleTimeLimitSec);el('posSessionSizeSetting').value=String(s.posSessionSize);el('posDifficultySetting').value=s.posDifficulty;el('posActiveCapSetting').value=String(s.posActiveCap);el('mixedSessionSizeSetting').value=String(s.mixedSessionSize);el('mixedShareSetting').value=String(s.mixedPositionalShare);renderSourceChecks(s.posSources);}
  function renderSourceChecks(selected){const box=el('posSourcesSetting');if(!box)return;const all=!selected?.length;box.innerHTML=POS_SOURCES.map(s=>`<label class="toggle-row source-check"><span>${escapeHtml(s.key)} <small>(${s.count})</small></span><input type="checkbox" value="${escapeHtml(s.key)}" ${all||selected.includes(s.key)?'checked':''} /></label>`).join('');}
  function readSourceChecks(){const box=el('posSourcesSetting');if(!box)return [];const on=[...box.querySelectorAll('input:checked')].map(i=>i.value);return (on.length===0||on.length===POS_SOURCES.length)?[]:on;}
  function readSettingsForm(){return normalizeSettings({settingsVersion:10,boardTheme:el('boardThemeSetting').value,pieceSet:el('pieceSetSetting').value,coordinates:el('coordinatesSetting').value,boardSize:el('boardSizeSetting').value,moveInput:el('moveInputSetting').value,showDests:el('showDestsSetting').checked,lastMove:el('lastMoveSetting').checked,checkHighlight:el('checkHighlightSetting').checked,animation:el('animationSetting').value,appearance:el('appearanceSetting').value,showTimer:el('showTimerSetting').checked,revealTheme:el('revealThemeSetting').checked,sounds:el('soundsSetting').checked,sessionSize:Number(el('sessionSizeSetting').value),autoAdvanceMs:Number(el('autoAdvanceSetting').value),puzzleTimeLimitSec:Number(el('timeLimitSetting').value),posSessionSize:Number(el('posSessionSizeSetting').value),posDifficulty:el('posDifficultySetting').value,posActiveCap:Number(el('posActiveCapSetting').value),mixedSessionSize:Number(el('mixedSessionSizeSetting').value),mixedPositionalShare:Number(el('mixedShareSetting').value),posSources:readSourceChecks()});}
  function openSettings(){populateSettingsForm();settingsDialog.showModal();}
  function closeSettings(){if(settingsDialog.open)settingsDialog.close();}
  function openGettingStarted(){gettingStartedDialog.showModal();}
  function closeGettingStarted(){if(gettingStartedDialog.open)gettingStartedDialog.close();}
  function openPlayerFromHelp(){closeGettingStarted();openPlayer();}

  function populatePlayerForm(){el('playerNameSetting').value=profile?.name||'';el('ratingSystemSetting').value=profile?.ratingSystem||'USCF';el('playerRatingSetting').value=String(profile?.rating||2000);populatePlayerStatus();}
  function populatePlayerStatus(){const box=el('profileStatusBox');if(!box)return;if(!profile){box.hidden=true;return;}box.hidden=false;const target=profile.calibratedTarget||profile.initialTarget,level=estimatePuzzleLevelFromAttempts(),delta=level.rounded-level.prior,deltaText=delta>0?` ▲${delta}`:delta<0?` ▼${Math.abs(delta)}`:'';const conversion=conversionStatusText(profile);box.innerHTML=`<strong>Current:</strong> ${escapeHtml(profile.ratingSystem)} ${profile.rating} · training target ${target}${profile.calibratedTarget?' (calibrated)':' (estimate)'}${profile.activeSet?` · active set <strong>${escapeHtml(profile.activeSet.id)}</strong>`:''}<br>${escapeHtml(tacticsRatingText(level))}${posProblems.length?`<br>${escapeHtml(posRatingText())}`:''}${conversion?`<br>${escapeHtml(conversion)}`:''}`;}
  function saveProfileFromForm(){const rating=clamp(Number(el('playerRatingSetting').value)||2000,500,3000),system=el('ratingSystemSetting').value,name=el('playerNameSetting').value.trim()||'Player';if(!profile)profile={id:uuid(),createdAt:nowIso(),calibrationSeen:[],archivedPlans:[],srs:[]};const previous={rating:profile.rating,ratingSystem:profile.ratingSystem,initialTarget:profile.initialTarget};const changed=profile.rating!==rating||profile.ratingSystem!==system;const estimate=estimateInitialPuzzleTarget(system,rating);profile.name=name;profile.ratingSystem=system;profile.rating=rating;profile.initialTarget=estimate.puzzleTarget;profile.normalizedChessComBlitz=estimate.normalizedBlitz;profile.ratingConversionMapped=estimate.mapped;profile.ratingConversionClamped=estimate.clamped;profile.ratingConversionSource=estimate.source;profile.ratingConversionVersion=RATING_CONVERSION_VERSION;profile.updatedAt=nowIso();if(changed)delete profile.calibratedTarget;saveProfile();renderAll();return {profile,changed,previous,estimate};}
  function openPlayer(){populatePlayerForm();playerDialog.showModal();}
  function closePlayer(){if(playerDialog.open)playerDialog.close();}
  function quickGenerateFromDialog(){saveProfileFromForm();const target=profile.calibratedTarget||profile.initialTarget;try{if(installNewPlan(target))closePlayer();}catch(e){alert(e.message);}}
  function calibrateFromDialog(){saveProfileFromForm();closePlayer();startCalibration({purpose:'initial'});}
  function showRatingChangePrompt(){if(!profile?.activeSet)return;closePlayer();const dlg=el('ratingChangeDialog');el('ratingChangeText').textContent=`Your current puzzle set was generated for your previous rating. Your new estimated puzzle target is ${profile.initialTarget}. Would you like to create a new set for the updated rating?`;dlg.showModal();}
  function closeRatingChangePrompt(){const dlg=el('ratingChangeDialog');if(dlg.open)dlg.close();}
  function generateNewSetForRating(){closeRatingChangePrompt();try{installNewPlan(profile.calibratedTarget||profile.initialTarget,{skipConfirm:true});}catch(e){alert(e.message);}}
  function generateSetFromHome(){const target=profile?.calibratedTarget||profile?.initialTarget;if(!target)return;try{installNewPlan(target);}catch(e){alert(e.message);}}
  function resetPlayer(){if(!profile)return;if(!confirm('Reset the player profile, active set, calibration record, spaced-review queue and progress-check assessment state? Historical attempt/completion records will NOT be deleted.'))return;profile=null;saveProfile();pendingSession=null;session=null;localStorage.removeItem(STORAGE.session);closePlayer();renderAll();}

  function toCsvCell(value){if(value==null)return'';const s=typeof value==='object'?JSON.stringify(value):String(value);return/[",\n\r]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;}
  function downloadBlob(filename,content,mime){const blob=new Blob([content],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),500);}
  function closeDataMenu(){const m=document.querySelector('.data-menu');if(m)m.removeAttribute('open');}

  function exportCsv(){const attempts=getAttempts();if(!attempts.length){alert('No attempts to export yet.');return;}const completions=new Map(getCompletions().map(c=>[c.attemptId,c]));const headers=['attemptId','schemaVersion','sessionId','mode','setId','cycle','progressMilestoneKey','calibrationPurpose','setPosition','sessionPosition','puzzleId','rating','theme','lichessThemes','result','wrongMove','timedOut','elapsedMs','firstExposure','puzzleLevelEligible','puzzleLevelBefore','puzzleLevelAfter','puzzleLevelSampleAfter','puzzleLevelMethodVersion','completionTotalElapsedMs','correctionElapsedMs','startedAt','finishedAt','completedAt','settingsVersion','settingsProfile','settingsJson','bankVersion','source','trainerVersion','puzzleKind','problemSource','problemNumber','promptType','score','autoResult','selfGrade','movesPlayed','bookMove','choice','planText','totalElapsedMs','isReview','srsStageBefore','calibration','positionalRatingEligible','positionalRatingBefore','positionalRatingAfter','positionalRdAfter','problemRatingAfter'];const lines=[headers.join(',')];for(const a of attempts){const c=completions.get(a.attemptId)||{};const row={...a,completionTotalElapsedMs:c.totalElapsedMs,correctionElapsedMs:c.correctionElapsedMs,completedAt:c.completedAt};lines.push(headers.map(h=>toCsvCell(row[h])).join(','));}downloadBlob(`intermezzo-attempts-${new Date().toISOString().slice(0,10)}.csv`,lines.join('\r\n'),'text/csv;charset=utf-8');}
  function exportJson(){const backup={backupSchemaVersion:7,exportedAt:nowIso(),trainerVersion:TRAINER_VERSION,bankVersion:BANK.version,positionalBankVersion:POS_BANK.version,positional:getPosState(),trainingMode:getTrainingMode(),settings,profile,attempts:getAttempts(),completions:getCompletions(),events:getEvents(),seen:getSeen(),flags:getFlags(),session:session?.active?session:pendingSession};downloadBlob(`intermezzo-backup-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(backup,null,2),'application/json');}
  async function importJsonFile(file){try{const data=JSON.parse(await file.text());if(!data||!Array.isArray(data.attempts))throw new Error('Not a recognized Intermezzo backup.');if(!confirm('Import this backup and replace the trainer data currently stored in this browser?'))return;localStorage.setItem(STORAGE.attempts,JSON.stringify(data.attempts||[]));localStorage.setItem(STORAGE.completions,JSON.stringify(data.completions||[]));localStorage.setItem(STORAGE.events,JSON.stringify(data.events||[]));localStorage.setItem(STORAGE.seen,JSON.stringify(data.seen||[]));if(Array.isArray(data.flags))localStorage.setItem(STORAGE.flags,JSON.stringify(data.flags));if(data.positional&&typeof data.positional==='object')localStorage.setItem(STORAGE.positional,JSON.stringify(data.positional));else localStorage.removeItem(STORAGE.positional);if(data.trainingMode)setTrainingMode(data.trainingMode);posRatingCache={key:null,value:null};if(data.settings){settings=normalizeSettings(data.settings);saveSettings();}profile=normalizeProfile(data.profile||null);saveProfile();if(data.session?.active)localStorage.setItem(STORAGE.session,JSON.stringify(data.session));else localStorage.removeItem(STORAGE.session);pendingSession=loadStoredSession();session=null;applySettingsToUi();renderAll();alert('Backup imported.');}catch(e){alert(`Could not import backup: ${e.message}`);}finally{el('importJsonFile').value='';}}
  function clearAllData(){if(!confirm('Delete ALL locally stored attempts, completion events, player/set plan and current session? Settings will be kept. Export a backup first if you may want the data later.'))return;clearAutoAdvance();for(const k of [STORAGE.attempts,STORAGE.completions,STORAGE.events,STORAGE.seen,STORAGE.session,STORAGE.profile,STORAGE.positional])localStorage.removeItem(k);posRatingCache={key:null,value:null};pos=null;renderPosPanel();profile=null;session=null;pendingSession=null;currentPuzzle=null;currentAssignment=null;interactionLocked=true;puzzleResolved=false;puzzleFinalElapsedMs=null;puzzleTimedOut=false;timeoutReveal=null;pendingOpponentReply=false;puzzleStartPerf=0;puzzlePauseStartedPerf=0;puzzlePausedAccumulatedMs=0;if(pausedOverlay)pausedOverlay.hidden=true;feedbackEl.hidden=true;el('nextPuzzleBtn').disabled=true;el('hintBtn').disabled=true;el('restartPuzzleBtn').disabled=true;activeHintMove=null;if(ground)ground.set({fen:'8/8/8/8/8/8/8/8',movable:{color:undefined,dests:new Map()}});renderAll();}

  // v0.6.9 puzzle rating in the board header. In mixed mode it stays hidden until the first move, because the
  // tactics and positional rating scales would otherwise give the puzzle type away.
  function puzzleRatingText(){
    if(!session?.active||!currentPuzzle)return '—';
    if(session.type==='mixed'){
      const started=isPosCurrent()?(pos.played.length>0||pos.phase!=='solve'):(solutionIndex>1||puzzleResolved||session.currentAttemptRecorded);
      if(!started)return '?';
    }
    const r=Number(currentPuzzle.rating);
    return Number.isFinite(r)?String(Math.round(r)):'—';
  }
  function tick(){renderTimerToggle();const rv=el('puzzleRatingValue');if(rv){const t=puzzleRatingText();if(rv.textContent!==t)rv.textContent=t;}if(currentPuzzle&&session?.active&&puzzleStartPerf){const elapsed=puzzleResolved&&Number.isFinite(puzzleFinalElapsedMs)?puzzleFinalElapsedMs:currentElapsed();const pt=el('puzzleTimer'),limitMs=puzzleTimeLimitMs(),counting=limitMs>0&&!isPosCurrent()&&!puzzleResolved;let txt=(settings.showTimer||puzzleResolved)?formatMs(elapsed):'Hidden';if(counting&&settings.showTimer)txt=formatMs(Math.max(0,limitMs-elapsed)+999-((Math.max(0,limitMs-elapsed)+999)%1000));const concealed=!settings.showTimer;pt.textContent=concealed?'\u200b':txt;const pl=el('puzzleTimerLabel'),lt=concealed?'Timer hidden':counting?'Time left':'Time';if(pl&&pl.textContent!==lt)pl.textContent=lt;pt.classList.toggle('time-low',counting&&limitMs-elapsed<=10000);pt.classList.toggle('time-out',Boolean(puzzleResolved&&puzzleTimedOut));checkTimeLimit();}else{const hid=!settings.showTimer,idleLabel=hid?'Timer hidden':'Time';el('puzzleTimer').textContent=hid?'\u200b':'0:00';el('puzzleTimer').hidden=false;el('puzzleTimer').classList.remove('time-low','time-out');const pl=el('puzzleTimerLabel');if(pl&&pl.textContent!==idleLabel)pl.textContent=idleLabel;}if(session)el('sessionTimer').textContent=formatSessionMs(Number.isFinite(session.activeElapsedMs)&&!session.active?session.activeElapsedMs:sessionElapsedMs());else el('sessionTimer').textContent='0:00';}

  function bindUi(){
    el('gettingStartedBtn').addEventListener('click',openGettingStarted);el('closeGettingStartedBtn').addEventListener('click',closeGettingStarted);el('helpCloseBtn').addEventListener('click',closeGettingStarted);el('helpOpenPlayerBtn').addEventListener('click',openPlayerFromHelp);el('playerBtn').addEventListener('click',openPlayer);el('timerToggleBtn')?.addEventListener('click',toggleTimerVisible);el('setupPlayerBtn').addEventListener('click',openPlayer);el('settingsBtn').addEventListener('click',openSettings);el('resumeSessionBtn').addEventListener('click',resumeSavedSession);el('startNewSessionBtn').addEventListener('click',startNewSessionFromSaved);el('startTrainingBtn').addEventListener('click',startTrainingSession);el('nextCycleBtn').addEventListener('click',startNextCycle);el('startCalibrationBtn').addEventListener('click',()=>startCalibration({purpose:'initial'}));el('generateSetBtn').addEventListener('click',generateSetFromHome);el('startReviewBtn').addEventListener('click',startReviewSession);el('startTransferBtn').addEventListener('click',startProgressCheckSession);el('nextPuzzleBtn').addEventListener('click',advancePuzzle);el('restartPuzzleBtn').addEventListener('click',restartCurrentPuzzle);el('flagPuzzleBtn').addEventListener('click',flagCurrentPuzzle);el('hintBtn').addEventListener('click',showHint);el('pauseSessionBtn').addEventListener('click',togglePauseSession);el('endSessionBtn').addEventListener('click',endSessionEarly);el('exportCsvBtn').addEventListener('click',exportCsv);el('exportJsonBtn').addEventListener('click',exportJson);el('importJsonBtn').addEventListener('click',()=>el('importJsonFile').click());el('importJsonFile').addEventListener('change',e=>{const f=e.target.files?.[0];if(f)importJsonFile(f);});el('clearDataBtn').addEventListener('click',clearAllData);
    settingsForm.addEventListener('submit',e=>{e.preventDefault();settings=readSettingsForm();saveSettings();applySettingsToUi();closeSettings();renderAll();if(puzzleResolved)scheduleAutoAdvance();});el('resetSettingsBtn').addEventListener('click',()=>populateSettingsForm(DEFAULT_SETTINGS));el('cancelSettingsBtn').addEventListener('click',closeSettings);el('closeSettingsBtn').addEventListener('click',closeSettings);
    el('closePlayerBtn').addEventListener('click',closePlayer);el('saveProfileBtn').addEventListener('click',()=>{const result=saveProfileFromForm();populatePlayerStatus();if(result.changed&&profile?.activeSet)showRatingChangePrompt();});el('profileQuickSetBtn').addEventListener('click',quickGenerateFromDialog);el('profileCalibrateBtn').addEventListener('click',calibrateFromDialog);el('deleteProfileBtn').addEventListener('click',resetPlayer);
    el('startPositionalBtn').addEventListener('click',startPositionalSession);el('startMixedBtn').addEventListener('click',startMixedSession);
    el('trainingModeSelect').addEventListener('change',e=>{setTrainingMode(e.target.value);feedbackEl.hidden=true;renderAll();});
    el('posRevealBtn').addEventListener('click',posReveal);
    el('analyzeBtn').addEventListener('click',()=>{if(ana)anaExit();else anaEnter();});
    el('anaNav').addEventListener('click',e=>{const b=e.target.closest('[data-ananav]');if(b&&!b.disabled)anaNav(b.dataset.ananav);});
    el('anaPanel').addEventListener('click',e=>{const b=e.target.closest('[data-ana]');if(!b)return;({reset:anaReset,undo:anaUndo,exit:anaExit,engine:anaEngineOn})[b.dataset.ana]?.();});
    el('posChoices').addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b)posChoose(Number(b.dataset.choice));});
    el('posGradeButtons').addEventListener('click',e=>{const b=e.target.closest('[data-grade]');if(b)posGrade(b.dataset.grade);});
    el('posMoves').addEventListener('click',e=>{const m=e.target.closest('[data-node]');if(m){posShowNode(Number(m.dataset.node),false);anaFollowViewer();}});
    document.querySelectorAll('[data-posnav]').forEach(b=>b.addEventListener('click',()=>posNav(b.dataset.posnav)));
    document.addEventListener('keydown',e=>{if(ana&&!session?.paused){const t=e.target;if(t&&(t.tagName==='TEXTAREA'||t.tagName==='INPUT'||t.tagName==='SELECT'))return;if(document.querySelector('dialog[open]'))return;const k={ArrowLeft:'prev',ArrowRight:'next',Home:'start',End:'end'}[e.key];if(k){e.preventDefault();anaNav(k);}return;}if(!pos?.viewer||!isPosCurrent()||session?.paused)return;const t=e.target;if(t&&(t.tagName==='TEXTAREA'||t.tagName==='INPUT'||t.tagName==='SELECT'||t.isContentEditable))return;if(document.querySelector('dialog[open]'))return;const map={ArrowLeft:'prev',ArrowRight:'next',Home:'start',End:'end'};if(map[e.key]){e.preventDefault();posNav(map[e.key]);}});
    el('createNextSetBtn').addEventListener('click',startNextSetRecalibration);el('continueCurrentSetBtn').addEventListener('click',deferGraduation);
    el('keepCurrentSetBtn').addEventListener('click',closeRatingChangePrompt);el('closeRatingChangeBtn').addEventListener('click',closeRatingChangePrompt);el('generateNewRatingSetBtn').addEventListener('click',generateNewSetForRating);
    promotionDialog.querySelectorAll('[data-promotion]').forEach(btn=>btn.addEventListener('click',e=>{e.preventDefault();if(!pendingPromotion){promotionDialog.close();return;}const promotion=btn.dataset.promotion,{orig,dest}=pendingPromotion;pendingPromotion=null;promotionDialog.close();evaluateMove(`${orig}${dest}${promotion}`);}));promotionDialog.addEventListener('cancel',e=>{e.preventDefault();promotionDialog.close();pendingPromotion=null;interactionLocked=false;syncBoard({userCanMove:true});});
    window.matchMedia?.('(prefers-color-scheme: light)').addEventListener?.('change',()=>{if(settings.appearance==='system')applySettingsToUi();});
    // v0.6.8: while the analysis board or a positional problem panel is open it gets the first right-hand column to
    // itself (two-column layout on wide screens); the player card and session stats move to the second column.
    const arrangeDash=()=>{const main=document.querySelector('.dash-col-main'),side=document.querySelector('.dash-col-side');if(!main||!side)return;const busy=!el('anaPanel').hidden||!el('posPanel').hidden;const pc=el('profileCard'),sg=document.querySelector('.stats-grid');if(busy&&pc.parentElement!==side){side.prepend(pc,sg);}else if(!busy&&pc.parentElement!==main){main.append(pc,sg);}};
    const dashObserver=new MutationObserver(arrangeDash);for(const id of ['anaPanel','posPanel'])dashObserver.observe(el(id),{attributes:true,attributeFilter:['hidden']});arrangeDash();
    if('ResizeObserver' in window){const fitObs=new ResizeObserver(scheduleFitDash);[el('anaPanel'),document.querySelector('.dash-cols'),el('posGrade')].filter(Boolean).forEach(n=>fitObs.observe(n));}
    window.addEventListener('resize',scheduleFitDash,{passive:true});
    window.addEventListener('resize',scheduleAutoBoardSize,{passive:true});
    window.visualViewport?.addEventListener('resize',scheduleAutoBoardSize,{passive:true});
    // v0.6.5: Chessground caches the board's screen bounds; when the board changes size without a window resize
    // (e.g. the solution column widening), clicks would land on the wrong squares until it re-measures.
    if('ResizeObserver' in window){let rf=0,lastW=0;new ResizeObserver(entries=>{const w=Math.round(entries[0]?.contentRect?.width||0);if(w===lastW)return;lastW=w;if(rf)cancelAnimationFrame(rf);rf=requestAnimationFrame(()=>{rf=0;if(ground&&typeof ground.redrawAll==='function')ground.redrawAll();});}).observe(boardStage);}
    if('ResizeObserver' in window){const observer=new ResizeObserver(scheduleAutoBoardSize);[document.querySelector('.topbar'),document.querySelector('.board-meta'),homePanel,feedbackEl,document.querySelector('.solve-actions')].filter(Boolean).forEach(node=>observer.observe(node));}
  }

  // Surface unexpected runtime errors in the feedback box instead of failing silently. A thrown
  // error mid-update otherwise leaves the board, buttons and auto-advance in a half-updated state
  // with no visible explanation.
  function reportRuntimeError(message){
    try{
      if(!feedbackEl)return;
      const text=String(message||'Unknown error').slice(0,300);
      setFeedback('bad',`<strong>Internal error.</strong> ${escapeHtml(text)}<br><small>Open the browser console (F12) for details. Try Restart current puzzle, or Pause/Resume, or reload the page and resume the saved session.</small>`);
    }catch(e){console.debug(e);}
  }
  window.addEventListener('error',e=>{console.error(e.error||e.message);reportRuntimeError(e.error?.message||e.message);});
  window.addEventListener('unhandledrejection',e=>{console.error(e.reason);reportRuntimeError(e.reason?.message||String(e.reason));});

  window.addEventListener('beforeunload',()=>{if(session?.active&&session.currentFirstExposureEligible&&!session.currentAttemptRecorded)invalidateCurrentFirstExposure('page-closed-before-score');});

  document.addEventListener('click', (event)=>{
    const menu=document.querySelector('.data-menu');
    if(!menu)return;
    if(menu.contains(event.target)){
      if(event.target.closest('.data-menu-item')) setTimeout(closeDataMenu,0);
      return;
    }
    closeDataMenu();
  });

  async function init(){
    // Show the build stamp so it is obvious which files the browser actually loaded.
    const eyebrow=document.querySelector('.eyebrow');if(eyebrow)eyebrow.title=`v${TRAINER_VERSION} · build ${TRAINER_BUILD}`;console.info(`Intermezzo v${TRAINER_VERSION} build ${TRAINER_BUILD} · positional bank ${POS_BANK.version} (${posProblems.length} problems)`);
    bindUi();applySettingsToUi();renderAll();
    if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./service-worker.js').catch(err=>console.debug('Service worker registration failed',err));
    if(candidates.length<1000){loadingText.textContent=`Candidate-bank error: only ${candidates.length} puzzles found.`;return;}
    try{const[cgModule,chessModule]=await Promise.all([import(CHESSGROUND_URL),import(CHESSJS_URL)]);Chessground=cgModule.Chessground;Chess=chessModule.Chess;ground=Chessground(boardEl,{fen:'8/8/8/8/8/8/8/8',orientation:'white',viewOnly:false,coordinates:settings.coordinates!=='off',coordinatesOnSquares:settings.coordinates==='inside',animation:animationConfig(),movable:{color:undefined,dests:new Map(),free:false,showDests:settings.showDests,rookCastle:false,events:{after:onUserMove}},draggable:{enabled:settings.moveInput==='both'||settings.moveInput==='drag',showGhost:true},selectable:{enabled:settings.moveInput==='both'||settings.moveInput==='click'},premovable:{enabled:false},highlight:{lastMove:settings.lastMove,check:settings.checkHighlight},drawable:{enabled:true}});loadingOverlay.classList.add('hidden');applySettingsToUi();}
    catch(err){console.error(err);loadingText.innerHTML='Could not load Chessground/chess.js. The first launch needs internet access to fetch Chessground/chess.js. On an HTTPS deployment, the service worker caches them for later offline use.';return;}
    pendingSession=loadStoredSession();session=null;feedbackEl.hidden=true;renderAll();ticker=setInterval(tick,100);tick();
  }

  init();
})();
