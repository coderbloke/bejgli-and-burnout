import { applyArtStyle, type ArtStyleId, loadInitialArtStyle } from '../data/artStyles';
import { BURNOUT_COPY, pickLine, VICTORY_COPY, WAVE_START_BANNERS } from '../data/comedy';
import { buildSmoothPath, type SmoothPathData } from './pathSpline';
import { DILEMMA_CARDS } from '../data/dilemmas';
import { ENEMY_DEFS } from '../data/enemies';
import {
  type ChaosModifierDef,
  generateEndlessWave,
  pickNextChaosModifier,
} from '../data/endless';
import { MIRACLE_DEFS, MIRACLE_ORDER } from '../data/miracles';
import { LOGICAL_HEIGHT, LOGICAL_WIDTH, PAD_RADIUS, STAGE_1, STAGES } from '../data/stages';
import { getTowerStats, TOWER_DEFS } from '../data/towers';
import { WALKER_DEFS } from '../data/walkers';
import { loadInitialLanguage, loc, saveLanguage, t } from '../i18n/translations';
import type { Language } from '../i18n/types';
import type {
  ComedyMode,
  DilemmaCardDef,
  EnemyInstance,
  EnemyType,
  FloatingText,
  GamePhase,
  GameSnapshot,
  GameSpeed,
  GameStats,
  LightningArc,
  MiracleType,
  Particle,
  Point,
  Projectile,
  PulseRing,
  SelectedUnitSnapshot,
  SoundEventType,
  StageDef,
  WaveDef,
  TowerInstance,
  TowerLevelStats,
  TowerSpecId,
  TowerType,
  WalkerInstance,
  WalkerReward,
  WalkerType,
} from '../types/game';

interface PendingSpawn {
  time: number;
  enemyType: EnemyType;
  hpScale: number;
}

interface PendingWalker {
  time: number;
  walkerType: WalkerType;
}

const SELL_REFUND_RATIO = 0.75;
const AUTO_WAVE_DELAY = 9.0;
const MAX_SPIRIT = 100;
const MAX_CREDIT_DEBT = 600;
const BASE_INTEREST_RATE = 0.15;
const MIN_INTEREST_RATE = 0.03;
const PEP_TALK_COST = 15;
const PEP_TALK_COOLDOWN = 4.0;
const DILEMMA_WAVES = new Set([2, 4, 6, 8, 10, 12, 14]);
const RAINBOW_COLORS = ['#ffe066', '#ff8fa3', '#74c0fc', '#8ce99a', '#e599f7'];

const UNLOCKED_KEY = 'bejgli_unlocked_stage';
const CLEARED_KEY = 'bejgli_cleared_stages';
const BEST_ENDLESS_KEY = 'bejgli_best_endless_wave';

function loadBestEndlessWave(): number {
  try {
    const val = Number(window.localStorage.getItem(BEST_ENDLESS_KEY));
    if (Number.isFinite(val) && val > 0) return Math.floor(val);
  } catch {
    // ignore storage errors
  }
  return 0;
}

function saveBestEndlessWave(wave: number): void {
  try {
    window.localStorage.setItem(BEST_ENDLESS_KEY, String(wave));
  } catch {
    // ignore storage errors
  }
}

function loadUnlockedStage(): number {
  try {
    const val = Number(window.localStorage.getItem(UNLOCKED_KEY));
    if (Number.isFinite(val) && val >= 1) return Math.min(STAGES.length, Math.floor(val));
  } catch {
    // ignore storage errors
  }
  return 1;
}

function saveUnlockedStage(num: number): void {
  try {
    window.localStorage.setItem(UNLOCKED_KEY, String(num));
  } catch {
    // ignore storage errors
  }
}

function loadClearedStages(): string[] {
  try {
    const raw = window.localStorage.getItem(CLEARED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === 'string');
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function saveClearedStages(ids: string[]): void {
  try {
    window.localStorage.setItem(CLEARED_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

function dist(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function makeArcPoints(from: Point, to: Point, segments = 5): Point[] {
  const pts: Point[] = [from];
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  for (let i = 1; i < segments; i++) {
    const frac = i / segments;
    const jitter = (Math.random() - 0.5) * 18;
    pts.push({
      x: from.x + dx * frac + nx * jitter,
      y: from.y + dy * frac + ny * jitter,
    });
  }
  pts.push(to);
  return pts;
}

export class GameEngine {
  stage: StageDef = STAGE_1;
  smoothPath: SmoothPathData = buildSmoothPath(STAGE_1.path);
  artStyle: ArtStyleId = loadInitialArtStyle();
  unlockedStageNumber: number = loadUnlockedStage();
  clearedStageIds: string[] = loadClearedStages();
  reviewerUnlockAll = false;
  endlessMode = false;
  endlessYear = 1;
  directEndless = false;
  bestEndlessWave: number = loadBestEndlessWave();
  activeModifier: ChaosModifierDef | null = null;
  currentWaveDef: WaveDef | null = null;
  private onSound?: (event: SoundEventType) => void;

  phase: GamePhase = 'title';
  language: Language = loadInitialLanguage();
  comedyMode: ComedyMode = 'sitcom';

  budget = STAGE_1.startingBudget;
  sanity = STAGE_1.startingSanity;
  maxSanity = STAGE_1.startingSanity;
  spirit = STAGE_1.startingSpirit;
  maxSpirit = MAX_SPIRIT;
  creditDebt = 0;

  wave = 0;
  waveActive = false;
  waveTimer = 0;
  waveCountdown = 0;
  pendingSpawns: PendingSpawn[] = [];
  pendingWalkers: PendingWalker[] = [];

  activeDilemma: DilemmaCardDef | null = null;
  seenDilemmaIds: Set<string> = new Set();
  nextWaveFireRateBoost = 0;
  activeWaveFireRateBoost = 0;
  bonusWalkerNextWave: WalkerType | null = null;

  paused = false;
  modalPaused = false;
  speed: GameSpeed = 1;
  time = 0;
  silentNightTimer = 0;

  towers: TowerInstance[] = [];
  enemies: EnemyInstance[] = [];
  walkers: WalkerInstance[] = [];
  projectiles: Projectile[] = [];
  arcs: LightningArc[] = [];
  pulseRings: PulseRing[] = [];
  floatingTexts: FloatingText[] = [];
  particles: Particle[] = [];
  snowflakes: { x: number; y: number; r: number; speed: number; drift: number }[] = [];

  miracleCooldowns: Record<MiracleType, number> = {
    unexpected_hug: 0,
    silent_night: 0,
    secret_santa: 0,
    szilveszter_fireworks: 0,
  };

  selectedBuildType: TowerType | null = null;
  selectedTowerId: string | null = null;
  selectedUnit: { kind: 'enemy' | 'walker'; id: string } | null = null;
  hoveredPadIndex: number | null = null;
  pointerPos: Point = { x: -100, y: -100 };

  activeBanner: { text: string; tone: 'info' | 'boss' | 'warm'; timer: number } | null = null;
  endMessage = '';

  stats: GameStats = this.createInitialStats(STAGE_1);

  private idCounter = 1;
  private smokeCooldown = 0;
  private finaleFireworkTimer = 0;
  midnightCountdown: number | null = null;
  private onSnapshot?: (snap: GameSnapshot) => void;
  private snapshotAccum = 0;

  setSoundHandler(handler: (event: SoundEventType) => void): void {
    this.onSound = handler;
  }

  private emitSound(event: SoundEventType): void {
    this.onSound?.(event);
  }

  constructor(onSnapshot?: (snap: GameSnapshot) => void) {
    this.onSnapshot = onSnapshot;
    applyArtStyle(this.artStyle);
    this.seedSnow();
  }

  private createInitialStats(stage: StageDef): GameStats {
    return {
      wavesCompleted: 0,
      enemiesSoothed: 0,
      budgetEarned: stage.startingBudget,
      budgetSpent: 0,
      sanityRemaining: stage.startingSanity,
      maxSanity: stage.startingSanity,
      miraclesCast: 0,
      interestPaid: 0,
      walkersGreeted: 0,
      walkersSaved: 0,
      dilemmasResolved: 0,
      bossDefeated: false,
      elapsedSeconds: 0,
    };
  }

  private nextId(prefix: string): string {
    return `${prefix}_${this.idCounter++}`;
  }

  private seedSnow(): void {
    this.snowflakes = [];
    for (let i = 0; i < 65; i++) {
      this.snowflakes.push({
        x: Math.random() * LOGICAL_WIDTH,
        y: Math.random() * LOGICAL_HEIGHT,
        r: 1.2 + Math.random() * 2.4,
        speed: 18 + Math.random() * 28,
        drift: 8 + Math.random() * 14,
      });
    }
  }

  private triggerTowerBark(tower: TowerInstance, duration = 4.6): void {
    const quip = pickLine(this.comedyMode, TOWER_DEFS[tower.type].quips, this.language);
    tower.quipText = quip;
    tower.barkText = quip;
    tower.barkTimer = duration;
  }

  setModalPaused(val: boolean): void {
    this.modalPaused = val;
    this.emitSnapshot(true);
  }

  setReviewerUnlockAll(val: boolean): void {
    this.reviewerUnlockAll = val;
    this.emitSnapshot(true);
  }

  selectStage(stageId: string): void {
    const found = STAGES.find((s) => s.id === stageId);
    if (!found) return;
    if (!this.reviewerUnlockAll && found.stageNumber > this.unlockedStageNumber) return;
    this.stage = found;
    this.smoothPath = buildSmoothPath(this.stage.path);
    this.emitSnapshot(true);
  }

  setArtStyle(style: ArtStyleId): void {
    applyArtStyle(style);
    this.artStyle = style;
    this.emitSnapshot(true);
  }

  setLanguage(lang: Language): void {
    this.language = lang;
    saveLanguage(lang);
    for (const tower of this.towers) {
      tower.quipText = pickLine(this.comedyMode, TOWER_DEFS[tower.type].quips, lang);
      if (tower.barkTimer > 0) tower.barkText = tower.quipText;
    }
    for (const enemy of this.enemies) {
      if (enemy.speechTimer > 0) {
        enemy.speechText = pickLine(this.comedyMode, ENEMY_DEFS[enemy.type].quips, lang);
      }
    }
    for (const walker of this.walkers) {
      if (walker.speechTimer > 0) {
        walker.speechText = pickLine(this.comedyMode, WALKER_DEFS[walker.type].greetQuips, lang);
      }
    }
    if (this.phase === 'victory') {
      this.endMessage = pickLine(this.comedyMode, VICTORY_COPY, lang);
    } else if (this.phase === 'burnout') {
      this.endMessage = pickLine(this.comedyMode, BURNOUT_COPY, lang);
    }
    this.emitSnapshot(true);
  }

  setComedyMode(mode: ComedyMode): void {
    this.comedyMode = mode;
    for (const tower of this.towers) {
      tower.quipText = pickLine(mode, TOWER_DEFS[tower.type].quips, this.language);
      if (tower.barkTimer > 0) tower.barkText = tower.quipText;
    }
    for (const enemy of this.enemies) {
      if (enemy.speechTimer > 0) {
        enemy.speechText = pickLine(mode, ENEMY_DEFS[enemy.type].quips, this.language);
      }
      enemy.speechMode = mode;
    }
    for (const walker of this.walkers) {
      if (walker.speechTimer > 0) {
        walker.speechText = pickLine(mode, WALKER_DEFS[walker.type].greetQuips, this.language);
      }
    }
    if (this.phase === 'victory') {
      this.endMessage = pickLine(mode, VICTORY_COPY, this.language);
    } else if (this.phase === 'burnout') {
      this.endMessage = pickLine(mode, BURNOUT_COPY, this.language);
    }
    this.emitSnapshot(true);
  }

  startGame(stageId?: string): void {
    if (stageId) {
      const found = STAGES.find((s) => s.id === stageId);
      if (found) {
        this.stage = found;
        this.smoothPath = buildSmoothPath(this.stage.path);
      }
    }
    this.endlessMode = false;
    this.directEndless = false;
    this.endlessYear = 1;
    this.activeModifier = null;
    this.currentWaveDef = null;
    this.phase = 'playing';
    this.budget = this.stage.startingBudget;
    this.sanity = this.stage.startingSanity;
    this.maxSanity = this.stage.startingSanity;
    this.spirit = this.stage.startingSpirit;
    this.creditDebt = 0;
    this.wave = 0;
    this.waveActive = false;
    this.waveTimer = 0;
    this.waveCountdown = 0;
    this.pendingSpawns = [];
    this.pendingWalkers = [];
    this.activeDilemma = null;
    this.seenDilemmaIds = new Set();
    this.nextWaveFireRateBoost = 0;
    this.activeWaveFireRateBoost = 0;
    this.bonusWalkerNextWave = null;
    this.paused = false;
    this.modalPaused = false;
    this.speed = 1;
    this.silentNightTimer = 0;
    this.towers = [];
    this.enemies = [];
    this.walkers = [];
    this.projectiles = [];
    this.arcs = [];
    this.pulseRings = [];
    this.floatingTexts = [];
    this.particles = [];
    this.miracleCooldowns = {
      unexpected_hug: 0,
      silent_night: 0,
      secret_santa: 0,
      szilveszter_fireworks: 0,
    };
    this.selectedBuildType = 'bejgli_oven';
    this.selectedTowerId = null;
    this.selectedUnit = null;
    this.midnightCountdown = null;
    this.finaleFireworkTimer = 0;
    this.stats = this.createInitialStats(this.stage);
    this.endMessage = '';
    this.showBanner(t(this.language, 'bannerStart'), 'warm', 6.5);
    this.emitSnapshot(true);
  }

  startEndlessGame(stageId?: string): void {
    this.startGame(stageId);
    this.endlessMode = true;
    this.directEndless = true;
    this.endlessYear = 2;
    this.budget = Math.max(this.stage.startingBudget, 380);
    this.spirit = Math.max(this.stage.startingSpirit, 35);
    this.activeModifier = pickNextChaosModifier();
    this.showBanner(
      `♾️ ${this.language === 'hu' ? 'Végtelen 2. Év!' : 'Endless Year 2+!'} ${this.activeModifier.icon} ${loc(this.activeModifier.name, this.language)}`,
      'boss',
      6.5,
    );
    this.emitSnapshot(true);
  }

  continueIntoEndless(): void {
    if (this.phase !== 'victory') return;
    this.endlessMode = true;
    this.directEndless = false;
    this.endlessYear = 2;
    this.activeModifier = pickNextChaosModifier();
    this.phase = 'playing';
    this.paused = false;
    this.modalPaused = false;
    this.midnightCountdown = null;
    this.finaleFireworkTimer = 0;
    this.waveCountdown = AUTO_WAVE_DELAY;
    this.showBanner(
      `♾️ ${this.language === 'hu' ? 'Folytatás: Végtelen 2. Év+!' : 'Continuing into Endless Year 2+!'} ${this.activeModifier.icon} ${loc(this.activeModifier.name, this.language)}`,
      'boss',
      6.8,
    );
    this.emitSnapshot(true);
  }

  startNextStage(): void {
    const idx = STAGES.findIndex((s) => s.id === this.stage.id);
    if (idx >= 0 && idx < STAGES.length - 1) {
      this.startGame(STAGES[idx + 1].id);
    } else {
      this.returnToTitle();
    }
  }

  returnToTitle(): void {
    this.phase = 'title';
    this.activeDilemma = null;
    this.modalPaused = false;
    this.selectedBuildType = null;
    this.selectedTowerId = null;
    this.selectedUnit = null;
    this.midnightCountdown = null;
    this.finaleFireworkTimer = 0;
    this.emitSnapshot(true);
  }

  togglePause(): void {
    if (this.phase !== 'playing') return;
    this.paused = !this.paused;
    this.emitSnapshot(true);
  }

  setSpeed(speed: GameSpeed): void {
    this.speed = speed;
    this.emitSnapshot(true);
  }

  selectBuildType(type: TowerType | null): void {
    this.selectedBuildType = this.selectedBuildType === type ? null : type;
    if (this.selectedBuildType) {
      this.selectedTowerId = null;
    }
    this.emitSnapshot(true);
  }

  clearSelection(): void {
    this.selectedBuildType = null;
    this.selectedTowerId = null;
    this.selectedUnit = null;
    this.emitSnapshot(true);
  }

  clearSelectedUnit(): void {
    this.selectedUnit = null;
    this.emitSnapshot(true);
  }

  showBanner(text: string, tone: 'info' | 'boss' | 'warm', duration = 5.5): void {
    this.activeBanner = { text, tone, timer: duration };
  }

  getEffectiveInterestRate(): number {
    let reduction = 0;
    for (const tw of this.towers) {
      const s = getTowerStats(tw);
      if (s.interestReduction) reduction += s.interestReduction;
    }
    const extra = this.activeModifier?.extraInterestRate ?? 0;
    return Math.max(MIN_INTEREST_RATE, BASE_INTEREST_RATE - reduction + extra);
  }

  borrowCredit(amount: 120 | 250): boolean {
    if (this.phase !== 'playing') return false;
    if (this.creditDebt >= MAX_CREDIT_DEBT) {
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: LOGICAL_WIDTH / 2,
        y: 90,
        vy: -24,
        text: t(this.language, 'cardMaxed'),
        color: '#ff8787',
        life: 1.6,
        maxLife: 1.6,
        scale: 1.05,
      });
      return false;
    }
    const granted = Math.min(amount, MAX_CREDIT_DEBT - this.creditDebt);
    this.creditDebt += granted;
    this.budget += granted;
    this.stats.budgetEarned += granted;
    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: LOGICAL_WIDTH / 2,
      y: 92,
      vy: -24,
      text: `💳 +${granted}€`,
      color: '#ffd166',
      life: 1.6,
      maxLife: 1.6,
      scale: 1.15,
    });
    this.emitSnapshot(true);
    return true;
  }

  repayCredit(amount: number | 'all'): boolean {
    if (this.phase !== 'playing' || this.creditDebt <= 0) return false;
    const desired = amount === 'all' ? this.creditDebt : amount;
    const payable = Math.min(desired, this.creditDebt, this.budget);
    if (payable <= 0) return false;
    this.budget -= payable;
    this.creditDebt -= payable;
    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: LOGICAL_WIDTH / 2,
      y: 92,
      vy: -24,
      text: `💳 -${payable}€`,
      color: '#8ce99a',
      life: 1.5,
      maxLife: 1.5,
      scale: 1.1,
    });
    this.emitSnapshot(true);
    return true;
  }

  resolveDilemma(choiceId: string): boolean {
    if (!this.activeDilemma) return false;
    const choice = this.activeDilemma.choices.find((c) => c.id === choiceId);
    if (!choice) return false;

    const fx = choice.effects;
    if (fx.budgetDelta) {
      if (fx.budgetDelta > 0) {
        this.budget += fx.budgetDelta;
        this.stats.budgetEarned += fx.budgetDelta;
      } else {
        this.budget = Math.max(0, this.budget + fx.budgetDelta);
        this.stats.budgetSpent += Math.abs(fx.budgetDelta);
      }
    }
    if (fx.sanityDelta) {
      this.sanity = Math.max(1, Math.min(this.maxSanity, this.sanity + fx.sanityDelta));
      this.stats.sanityRemaining = this.sanity;
    }
    if (fx.spiritDelta) {
      this.spirit = Math.max(0, Math.min(this.maxSpirit, this.spirit + fx.spiritDelta));
    }
    if (fx.debtDelta) {
      this.creditDebt = Math.max(0, Math.min(MAX_CREDIT_DEBT, this.creditDebt + fx.debtDelta));
    }
    if (fx.batteryAllDelta) {
      for (const tw of this.towers) {
        if (!TOWER_DEFS[tw.type].canBurnOut) continue;
        tw.battery = Math.max(5, Math.min(100, tw.battery + fx.batteryAllDelta));
        if (tw.battery >= 40) tw.burnedOut = false;
      }
    }
    if (fx.fireRateBoostNextWave) this.nextWaveFireRateBoost += fx.fireRateBoostNextWave;
    if (fx.spawnWalkerNextWave) this.bonusWalkerNextWave = fx.spawnWalkerNextWave;
    if (fx.reduceMiracleCooldowns) {
      for (const m of MIRACLE_ORDER) {
        this.miracleCooldowns[m] = Math.max(0, this.miracleCooldowns[m] - fx.reduceMiracleCooldowns);
      }
    }

    this.stats.dilemmasResolved += 1;
    const reaction = pickLine(this.comedyMode, choice.reaction, this.language);
    this.showBanner(`${this.activeDilemma.icon} ${reaction}`, 'warm', 6.2);
    this.activeDilemma = null;
    this.waveCountdown = AUTO_WAVE_DELAY;
    this.emitSnapshot(true);
    return true;
  }

  castMiracle(type: MiracleType): boolean {
    if (this.phase !== 'playing') return false;
    const def = MIRACLE_DEFS[type];
    if (this.miracleCooldowns[type] > 0 || this.spirit < def.cost) {
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: LOGICAL_WIDTH / 2,
        y: 120,
        vy: -22,
        text: `${t(this.language, 'needSpirit')}: ${def.cost}✨`,
        color: '#ffccd5',
        life: 1.2,
        maxLife: 1.2,
        scale: 1.0,
      });
      return false;
    }

    this.spirit -= def.cost;
    this.miracleCooldowns[type] = def.cooldown;
    this.stats.miraclesCast += 1;

    if (type === 'unexpected_hug') {
      this.sanity = Math.min(this.maxSanity, this.sanity + 3);
      for (const tw of this.towers) {
        tw.battery = Math.min(100, tw.battery + 50);
        tw.burnedOut = false;
        this.pulseRings.push({
          x: tw.x, y: tw.y, radius: 8, maxRadius: 68, life: 0.55, maxLife: 0.55, color: '#ffb4a2', kind: 'hug',
        });
      }
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: LOGICAL_WIDTH / 2, y: 150, vy: -24,
        text: `🤗 +3 ${t(this.language, 'bannerSanity')} · +50% ⚡`,
        color: '#ffccd5', life: 2.0, maxLife: 2.0, scale: 1.2,
      });
      this.showBanner(loc(def.name, this.language), 'warm', 4.5);
    } else if (type === 'silent_night') {
      this.silentNightTimer = 4.5;
      for (const e of this.enemies) {
        e.stunTimer = Math.max(e.stunTimer, 4.5);
        e.silenceTimer = Math.max(e.silenceTimer, 4.5);
      }
      this.pulseRings.push({
        x: LOGICAL_WIDTH / 2, y: LOGICAL_HEIGHT / 2, radius: 30, maxRadius: 560, life: 0.9, maxLife: 0.9, color: '#90e0ef', kind: 'silent',
      });
      this.showBanner(`❄️ ${t(this.language, 'bannerFrozen')}`, 'info', 4.8);
    } else if (type === 'secret_santa') {
      this.budget += 115;
      this.stats.budgetEarned += 115;
      let forgiven = 0;
      if (this.creditDebt > 0) {
        forgiven = Math.min(25, this.creditDebt);
        this.creditDebt -= forgiven;
      }
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: LOGICAL_WIDTH / 2, y: 150, vy: -24,
        text: forgiven > 0 ? `🎁 +115€ (-${forgiven}€)` : '🎁 +115€!',
        color: '#8ce99a', life: 2.0, maxLife: 2.0, scale: 1.25,
      });
      this.showBanner(loc(def.name, this.language), 'warm', 4.5);
    } else if (type === 'szilveszter_fireworks') {
      for (let f = 0; f < 6; f++) {
        const fx = 160 + Math.random() * 640;
        const fy = 120 + Math.random() * 360;
        this.pulseRings.push({
          x: fx, y: fy, radius: 10, maxRadius: 120, life: 0.65, maxLife: 0.65,
          color: RAINBOW_COLORS[f % RAINBOW_COLORS.length], kind: 'firework',
        });
        for (let k = 0; k < 16; k++) {
          const ang = (Math.PI * 2 * k) / 16;
          this.particles.push({
            x: fx, y: fy,
            vx: Math.cos(ang) * (55 + Math.random() * 85),
            vy: Math.sin(ang) * (55 + Math.random() * 85),
            radius: 3.8, color: RAINBOW_COLORS[(k + f) % RAINBOW_COLORS.length],
            life: 0.85, maxLife: 0.85, kind: 'confetti',
          });
        }
      }
      for (const e of [...this.enemies]) {
        const dmg = e.isBoss ? 360 : 180;
        e.stunTimer = Math.max(e.stunTimer, 1.5);
        this.applyDamage(e, dmg, null);
      }
      this.showBanner(`🎆 ${loc(def.name, this.language)}!`, 'boss', 4.5);
    }

    this.emitSound('miracle');
    this.emitSnapshot(true);
    return true;
  }

  pepTalkSelectedTower(): boolean {
    const tower = this.towers.find((tw) => tw.id === this.selectedTowerId);
    if (!tower || !TOWER_DEFS[tower.type].canBurnOut) return false;
    if (tower.pepTalkCooldown > 0 || this.budget < PEP_TALK_COST) return false;

    this.budget -= PEP_TALK_COST;
    this.stats.budgetSpent += PEP_TALK_COST;
    tower.battery = Math.min(100, tower.battery + 60);
    tower.burnedOut = false;
    tower.pepTalkCooldown = PEP_TALK_COOLDOWN;
    tower.recoil = 0.55;
    this.triggerTowerBark(tower, 4.4);

    this.pulseRings.push({
      x: tower.x, y: tower.y, radius: 8, maxRadius: 52, life: 0.45, maxLife: 0.45, color: '#ffe066', kind: 'hug',
    });
    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: tower.x, y: tower.y - 32, vy: -28,
      text: `☕ ${t(this.language, 'bannerPepTalk')}`,
      color: '#ffe066', life: 1.3, maxLife: 1.3, scale: 1.0,
    });
    this.emitSnapshot(true);
    return true;
  }

  getEarlyWaveBonus(): number {
    if (this.phase !== 'playing' || this.activeDilemma) return 0;
    if (this.wave === 0) return 0;
    if (this.waveActive || (!this.endlessMode && this.wave >= this.stage.waves.length)) return 0;
    return Math.max(5, Math.round(this.waveCountdown * 3));
  }

  sendNextWave(): void {
    if (this.phase !== 'playing' || this.activeDilemma) return;
    if (this.waveActive || (!this.endlessMode && this.wave >= this.stage.waves.length)) return;

    const bonus = this.getEarlyWaveBonus();
    if (bonus > 0) {
      this.budget += bonus;
      this.stats.budgetEarned += bonus;
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: LOGICAL_WIDTH / 2, y: 84, vy: -24,
        text: `${t(this.language, 'bannerEarlyCall')} +${bonus}€`,
        color: '#ffd166', life: 1.8, maxLife: 1.8, scale: 1.15,
      });
    }

    this.activeWaveFireRateBoost = this.nextWaveFireRateBoost;
    this.nextWaveFireRateBoost = 0;

    this.wave += 1;
    let waveDef: WaveDef;
    if (this.endlessMode && (this.directEndless || this.wave > this.stage.waves.length)) {
      const endlessIdx = this.directEndless ? this.wave : this.wave - this.stage.waves.length;
      if (!this.activeModifier || (endlessIdx > 1 && (endlessIdx - 1) % 3 === 0)) {
        this.activeModifier = pickNextChaosModifier(this.activeModifier?.id);
      }
      this.endlessYear = 2 + Math.floor(Math.max(0, endlessIdx - 1) / 10);
      waveDef = generateEndlessWave(
        this.wave,
        endlessIdx,
        this.endlessYear,
        this.activeModifier,
        this.directEndless,
      );
    } else {
      waveDef = this.stage.waves[this.wave - 1];
    }
    this.currentWaveDef = waveDef;
    this.waveActive = true;
    this.waveTimer = 0;
    this.waveCountdown = 0;
    this.pendingSpawns = [];
    this.pendingWalkers = [];

    for (const group of waveDef.groups) {
      for (let i = 0; i < group.count; i++) {
        this.pendingSpawns.push({
          time: group.delay + i * group.interval,
          enemyType: group.enemyType,
          hpScale: group.hpScale ?? 1,
        });
      }
    }
    this.pendingSpawns.sort((a, b) => a.time - b.time);

    if (waveDef.walkers) {
      for (const ws of waveDef.walkers) {
        this.pendingWalkers.push({ time: ws.delay, walkerType: ws.walkerType });
      }
    }
    if (this.bonusWalkerNextWave) {
      this.pendingWalkers.push({ time: 1.1, walkerType: this.bonusWalkerNextWave });
      this.bonusWalkerNextWave = null;
    }
    this.pendingWalkers.sort((a, b) => a.time - b.time);

    if (waveDef.bossIntro) {
      this.emitSound('boss_spawn');
      this.showBanner(pickLine(this.comedyMode, waveDef.bossIntro, this.language), 'boss', 7.2);
    } else {
      this.emitSound('wave_start');
      const quip = pickLine(this.comedyMode, WAVE_START_BANNERS, this.language);
      this.showBanner(
        `${t(this.language, 'waveLabel')} ${this.wave}: ${loc(waveDef.title, this.language)} — ${quip}`,
        'info',
        5.5,
      );
    }
    this.emitSnapshot(true);
  }

  findPadAt(x: number, y: number): number | null {
    for (let i = 0; i < this.stage.buildPads.length; i++) {
      if (dist({ x, y }, this.stage.buildPads[i]) <= PAD_RADIUS + 8) return i;
    }
    return null;
  }

  findWalkerAt(x: number, y: number): WalkerInstance | null {
    for (const w of this.walkers) {
      if (dist({ x, y }, w) <= 34) return w;
    }
    return null;
  }

  findEnemyAt(x: number, y: number): EnemyInstance | null {
    let best: EnemyInstance | null = null;
    let bestDist = Infinity;
    for (const e of this.enemies) {
      const hitR = ENEMY_DEFS[e.type].radius + 14;
      const d = dist({ x, y }, e);
      if (d <= hitR) {
        if (e.isBoss && (!best || !best.isBoss)) {
          best = e;
          bestDist = d;
        } else if ((!best || !best.isBoss) && d < bestDist) {
          best = e;
          bestDist = d;
        }
      }
    }
    return best;
  }

  handlePointerMove(x: number, y: number): void {
    this.pointerPos = { x, y };
    const pad = this.findPadAt(x, y);
    if (pad !== this.hoveredPadIndex) {
      this.hoveredPadIndex = pad;
      this.emitSnapshot(true);
    }
  }

  handleCanvasClick(x: number, y: number): void {
    if (this.phase !== 'playing' || this.activeDilemma) return;

    // 1. Check Friendly Cute Walkers first (greet + inspect!)
    const walker = this.findWalkerAt(x, y);
    if (walker) {
      this.selectedUnit = { kind: 'walker', id: walker.id };
      this.selectedTowerId = null;
      if (!walker.greeted) {
        this.greetWalker(walker, false);
      } else {
        this.emitSnapshot(true);
      }
      return;
    }

    // 2. Check Build Pads / Placed Towers
    const padIndex = this.findPadAt(x, y);
    if (padIndex !== null) {
      const existing = this.towers.find((tw) => tw.padIndex === padIndex);
      if (existing) {
        this.selectedTowerId = existing.id;
        this.selectedBuildType = null;
        this.selectedUnit = null;
        this.emitSnapshot(true);
        return;
      }
      if (this.selectedBuildType) {
        this.buildTower(padIndex, this.selectedBuildType);
        return;
      }
    }

    // 3. Check Enemies & Bosses (inspect stats, perks & active statuses!)
    const enemy = this.findEnemyAt(x, y);
    if (enemy) {
      this.selectedUnit = { kind: 'enemy', id: enemy.id };
      this.selectedTowerId = null;
      this.emitSnapshot(true);
      return;
    }

    this.selectedTowerId = null;
    this.selectedUnit = null;
    this.emitSnapshot(true);
  }

  private applyWalkerReward(reward: WalkerReward, x: number, y: number, prefix: string): void {
    const parts: string[] = [];
    if (reward.budget) {
      this.budget += reward.budget;
      this.stats.budgetEarned += reward.budget;
      parts.push(`+${reward.budget}€`);
    }
    if (reward.sanity) {
      this.sanity = Math.min(this.maxSanity, this.sanity + reward.sanity);
      this.stats.sanityRemaining = this.sanity;
      parts.push(`+${reward.sanity}❤️`);
    }
    if (reward.spirit) {
      this.spirit = Math.min(this.maxSpirit, this.spirit + reward.spirit);
      parts.push(`+${reward.spirit}✨`);
    }
    if (reward.batteryAll) {
      for (const tw of this.towers) {
        if (!TOWER_DEFS[tw.type].canBurnOut) continue;
        tw.battery = Math.min(100, tw.battery + reward.batteryAll);
        if (tw.battery >= 40) tw.burnedOut = false;
      }
      parts.push(`+${reward.batteryAll}%⚡`);
    }
    if (reward.cureAllBurnout) {
      for (const tw of this.towers) tw.burnedOut = false;
    } else if (reward.cureNearestBurnout) {
      let nearest: TowerInstance | null = null;
      let bestD = Infinity;
      for (const tw of this.towers) {
        if (tw.burnedOut || tw.battery < 90) {
          const d = dist({ x, y }, tw);
          if (d < bestD) { bestD = d; nearest = tw; }
        }
      }
      if (nearest) {
        nearest.burnedOut = false;
        nearest.battery = Math.min(100, nearest.battery + 45);
      }
    }
    if (reward.debtDelta && this.creditDebt > 0) {
      const reduced = Math.min(this.creditDebt, Math.abs(reward.debtDelta));
      this.creditDebt -= reduced;
      parts.push(`-${reduced}€💳`);
    }
    if (reward.reduceMiracleCooldowns) {
      for (const m of MIRACLE_ORDER) {
        this.miracleCooldowns[m] = Math.max(0, this.miracleCooldowns[m] - reward.reduceMiracleCooldowns);
      }
      parts.push(`-${reward.reduceMiracleCooldowns}s CD`);
    }

    this.floatingTexts.push({
      id: this.nextId('txt'),
      x, y: y - 24, vy: -26,
      text: `${prefix} ${parts.join(' ')}`,
      color: '#a9e34b', life: 1.9, maxLife: 1.9, scale: 1.08,
    });
  }

  private greetWalker(walker: WalkerInstance, auto: boolean): void {
    this.emitSound('walker_greet');
    if (walker.greeted) return;
    walker.greeted = true;
    walker.autoGreeted = auto;
    this.stats.walkersGreeted += 1;

    const def = WALKER_DEFS[walker.type];
    walker.speechText = pickLine(this.comedyMode, def.greetQuips, this.language);
    walker.speechTimer = 5.2;

    this.applyWalkerReward(def.greetReward, walker.x, walker.y, `${def.icon}`);
    this.pulseRings.push({
      x: walker.x, y: walker.y, radius: 10, maxRadius: 60, life: 0.5, maxLife: 0.5, color: '#8ce99a', kind: 'walker',
    });
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8;
      this.particles.push({
        x: walker.x, y: walker.y - 6,
        vx: Math.cos(ang) * (24 + Math.random() * 28),
        vy: Math.sin(ang) * (24 + Math.random() * 28) - 18,
        radius: 3.5, color: i % 2 === 0 ? '#ff8fa3' : '#ffe066',
        life: 0.85, maxLife: 0.85, kind: 'heart',
      });
    }
    this.emitSnapshot(true);
  }

  buildTower(padIndex: number, type: TowerType): boolean {
    if (this.towers.some((tw) => tw.padIndex === padIndex)) return false;
    const def = TOWER_DEFS[type];
    const cost = def.levels[0].upgradeCost;
    if (this.budget < cost) {
      const pad = this.stage.buildPads[padIndex];
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: pad.x, y: pad.y - 20, vy: -28,
        text: `${t(this.language, 'bannerNeed')} ${cost}€`,
        color: '#ff8787', life: 1.2, maxLife: 1.2, scale: 1,
      });
      return false;
    }

    const pad = this.stage.buildPads[padIndex];
    this.budget -= cost;
    this.stats.budgetSpent += cost;

    const tower: TowerInstance = {
      id: this.nextId('twr'), padIndex, type, x: pad.x, y: pad.y,
      level: 1, specId: null, totalSpent: cost, cooldown: 0.15,
      barrageRemaining: 0, barrageTimer: 0, angle: 0, recoil: 0.35,
      buffedFireRate: 1, buffedRange: 1, isBuffed: false, isRangeBuffed: false,
      hearthProtected: false, battery: 100, burnedOut: false, pepTalkCooldown: 0,
      kills: 0, damageDealt: 0, auraPulse: Math.random() * Math.PI * 2,
      quipText: pickLine(this.comedyMode, def.quips, this.language),
      barkText: '', barkTimer: 0,
    };
    this.triggerTowerBark(tower, 4.6);
    this.towers.push(tower);
    this.selectedTowerId = tower.id;
    this.selectedUnit = null;
    this.recomputeAuras();
    this.emitSound('build');

    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12;
      this.particles.push({
        x: pad.x, y: pad.y,
        vx: Math.cos(ang) * (35 + Math.random() * 45),
        vy: Math.sin(ang) * (35 + Math.random() * 45),
        radius: 3 + Math.random() * 2, color: i % 2 === 0 ? '#ffd166' : def.accent,
        life: 0.45, maxLife: 0.45, kind: 'spark',
      });
    }

    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: pad.x, y: pad.y - 26, vy: -26,
      text: `-${cost}€`, color: '#ffe0b2', life: 1.1, maxLife: 1.1, scale: 0.95,
    });
    this.emitSnapshot(true);
    return true;
  }

  upgradeSelectedTower(specId?: TowerSpecId): boolean {
    const tower = this.towers.find((tw) => tw.id === this.selectedTowerId);
    if (!tower || tower.level >= 3) return false;
    const def = TOWER_DEFS[tower.type];

    const nextStats: TowerLevelStats =
      tower.level === 1
        ? def.levels[1]
        : def.specs.find((s) => s.specId === specId) ?? def.specs[0];

    if (this.budget < nextStats.upgradeCost) return false;

    this.budget -= nextStats.upgradeCost;
    this.stats.budgetSpent += nextStats.upgradeCost;
    tower.level = nextStats.level;
    tower.specId = nextStats.specId ?? null;
    tower.totalSpent += nextStats.upgradeCost;
    tower.battery = Math.min(100, tower.battery + 35);
    tower.burnedOut = false;
    tower.recoil = 0.65;
    this.triggerTowerBark(tower, 4.8);
    this.recomputeAuras();
    this.emitSound('upgrade');

    for (let i = 0; i < 16; i++) {
      const ang = (Math.PI * 2 * i) / 16;
      this.particles.push({
        x: tower.x, y: tower.y,
        vx: Math.cos(ang) * (40 + Math.random() * 55),
        vy: Math.sin(ang) * (40 + Math.random() * 55),
        radius: 3.2, color: i % 2 === 0 ? '#fff3bf' : '#ffd43b',
        life: 0.55, maxLife: 0.55, kind: 'spark',
      });
    }
    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: tower.x, y: tower.y - 30, vy: -28,
      text: nextStats.specName ? `★ ${loc(nextStats.specName, this.language)}` : `Lv.${tower.level}!`,
      color: '#ffd166', life: 1.5, maxLife: 1.5, scale: 1.05,
    });
    this.emitSnapshot(true);
    return true;
  }

  sellSelectedTower(): boolean {
    const idx = this.towers.findIndex((tw) => tw.id === this.selectedTowerId);
    if (idx === -1) return false;
    const tower = this.towers[idx];
    const refund = Math.round(tower.totalSpent * SELL_REFUND_RATIO);
    this.budget += refund;
    this.stats.budgetEarned += refund;
    this.towers.splice(idx, 1);
    this.selectedTowerId = null;
    this.recomputeAuras();
    this.emitSound('sell');

    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: tower.x, y: tower.y - 24, vy: -26,
      text: `+${refund}€`, color: '#8ce99a', life: 1.2, maxLife: 1.2, scale: 1.05,
    });
    this.emitSnapshot(true);
    return true;
  }

  private recomputeAuras(): void {
    for (const tw of this.towers) {
      tw.buffedFireRate = 1;
      tw.buffedRange = 1;
      tw.isBuffed = false;
      tw.isRangeBuffed = false;
      tw.hearthProtected = false;
    }

    for (const sup of this.towers) {
      const sStats = getTowerStats(sup);
      if (sup.type === 'forralt_bor') {
        for (const target of this.towers) {
          if (target.id === sup.id || target.type === 'forralt_bor') continue;
          if (dist(sup, target) <= sStats.range) {
            target.buffedFireRate = Math.max(target.buffedFireRate, 1 + (sStats.buffFireRate ?? 0));
            target.buffedRange = Math.max(target.buffedRange, 1 + (sStats.buffRange ?? 0));
            target.isBuffed = true;
            if (sStats.preventsBurnout) {
              target.hearthProtected = true;
              target.burnedOut = false;
            }
          }
        }
      } else if (sup.type === 'spreadsheet_elf') {
        for (const target of this.towers) {
          if (target.id === sup.id || target.type === 'spreadsheet_elf') continue;
          if (dist(sup, target) <= sStats.range) {
            target.buffedRange = Math.max(target.buffedRange, 1 + (sStats.buffRange ?? 0));
            target.isRangeBuffed = true;
          }
        }
      }
    }
  }

  tick(rawDt: number): void {
    const dt = Math.min(rawDt, 0.05);
    this.time += dt;
    this.updateAmbientParticles(dt);

    // REAL-TIME bubble & banner decay (unaffected by 2x/3x speed!)
    if (!this.modalPaused && !this.activeDilemma) {
      if (this.activeBanner) {
        this.activeBanner.timer -= dt;
        if (this.activeBanner.timer <= 0) this.activeBanner = null;
      }
      for (const tw of this.towers) {
        if (tw.barkTimer > 0) tw.barkTimer = Math.max(0, tw.barkTimer - dt);
      }
      for (const e of this.enemies) {
        if (e.speechTimer > 0) e.speechTimer = Math.max(0, e.speechTimer - dt);
      }
      for (const w of this.walkers) {
        if (w.speechTimer > 0) w.speechTimer = Math.max(0, w.speechTimer - dt);
      }
    }

    if (this.phase === 'victory' && this.stage.theme === 'szilveszter_square') {
      this.finaleFireworkTimer -= dt;
      if (this.finaleFireworkTimer <= 0) {
        this.spawnFinaleFirework();
        this.finaleFireworkTimer = 0.55 + Math.random() * 0.45;
      }
      this.updatePulseRings(dt);
      this.updateEffectParticles(dt);
    }

    if (this.phase !== 'playing' || this.paused || this.modalPaused || this.activeDilemma) {
      this.snapshotAccum += dt;
      if (this.snapshotAccum >= 0.2) {
        this.snapshotAccum = 0;
        this.emitSnapshot(false);
      }
      return;
    }

    const simDt = dt * this.speed;
    this.stats.elapsedSeconds += simDt;

    if (this.silentNightTimer > 0) {
      this.silentNightTimer = Math.max(0, this.silentNightTimer - simDt);
    }

    for (const m of MIRACLE_ORDER) {
      if (this.miracleCooldowns[m] > 0) {
        this.miracleCooldowns[m] = Math.max(0, this.miracleCooldowns[m] - simDt * (this.activeModifier?.miracleCdMult ?? 1));
      }
    }

    if (!this.waveActive && this.wave > 0 && (this.endlessMode || this.wave < this.stage.waves.length)) {
      this.waveCountdown -= simDt;
      if (this.waveCountdown <= 0) this.sendNextWave();
    }

    if (this.waveActive) {
      this.waveTimer += simDt;
      while (this.pendingSpawns.length > 0 && this.pendingSpawns[0].time <= this.waveTimer) {
        const next = this.pendingSpawns.shift()!;
        this.spawnEnemy(next.enemyType, next.hpScale);
      }
      while (this.pendingWalkers.length > 0 && this.pendingWalkers[0].time <= this.waveTimer) {
        const nextW = this.pendingWalkers.shift()!;
        this.spawnWalker(nextW.walkerType);
      }
    }

    this.updateEnemies(simDt);
    this.updateWalkers(simDt);
    this.updateTowers(simDt);
    this.updateProjectiles(simDt);
    this.updateArcs(simDt);
    this.updatePulseRings(simDt);
    this.updateFloatingTexts(dt); // float texts also stay readable at real-time speed!
    this.updateEffectParticles(simDt);

    // Szilveszter Midnight Countdown tracks final boss HP from 10 down to 1!
    if (this.stage.theme === 'szilveszter_square' && this.wave >= this.stage.waves.length) {
      const clockBoss = this.enemies.find((e) => e.type === 'midnight_clock_boss');
      if (clockBoss) {
        const ratio = Math.max(0, Math.min(1, clockBoss.hp / Math.max(1, clockBoss.maxHp)));
        this.midnightCountdown = Math.max(1, Math.min(10, Math.ceil(ratio * 10)));
      }
    }

    if (this.waveActive && this.pendingSpawns.length === 0 && this.enemies.length === 0) {
      this.completeWave();
    }

    this.snapshotAccum += dt;
    if (this.snapshotAccum >= 0.08) {
      this.snapshotAccum = 0;
      this.emitSnapshot(false);
    }
  }

  private drawDilemmaCard(): DilemmaCardDef {
    const unseen = DILEMMA_CARDS.filter((c) => !this.seenDilemmaIds.has(c.id));
    const pool = unseen.length > 0 ? unseen : DILEMMA_CARDS;
    const card = pool[Math.floor(Math.random() * pool.length)];
    this.seenDilemmaIds.add(card.id);
    return card;
  }

  private spawnFinaleFirework(): void {
    const fx = 120 + Math.random() * (LOGICAL_WIDTH - 240);
    const fy = 80 + Math.random() * 290;
    const color = RAINBOW_COLORS[Math.floor(Math.random() * RAINBOW_COLORS.length)];
    this.pulseRings.push({
      x: fx, y: fy, radius: 8, maxRadius: 72 + Math.random() * 38,
      life: 0.9, maxLife: 0.9, color, kind: 'firework',
    });
    for (let i = 0; i < 20; i++) {
      const ang = (Math.PI * 2 * i) / 20 + Math.random() * 0.2;
      const spd = 45 + Math.random() * 115;
      this.particles.push({
        x: fx, y: fy,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        radius: 3 + Math.random() * 2.5,
        color: RAINBOW_COLORS[(i + Math.floor(Math.random() * 3)) % RAINBOW_COLORS.length],
        life: 0.95 + Math.random() * 0.35, maxLife: 1.3,
        kind: i % 3 === 0 ? 'spark' : 'confetti',
      });
    }
  }

  private completeWave(): void {
    const waveDef = this.currentWaveDef ?? this.stage.waves[this.wave - 1];
    this.emitSound('wave_clear');
    this.waveActive = false;
    this.activeWaveFireRateBoost = 0;
    this.stats.wavesCompleted = this.wave;
    this.budget += waveDef.rewardBonus;
    this.stats.budgetEarned += waveDef.rewardBonus;

    let elfIncome = 0;
    let puppySpirit = 0;
    for (const tw of this.towers) {
      const s = getTowerStats(tw);
      if (s.waveIncome) elfIncome += s.waveIncome;
      if (s.waveSpiritGain) puppySpirit += s.waveSpiritGain;
      tw.battery = Math.min(100, tw.battery + 25);
      if (tw.battery >= 40) tw.burnedOut = false;
    }

    if (elfIncome > 0) {
      this.budget += elfIncome;
      this.stats.budgetEarned += elfIncome;
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: LOGICAL_WIDTH / 2 - 120, y: 138, vy: -20,
        text: `📊 ${t(this.language, 'bannerElfIncome')} +${elfIncome}€`,
        color: '#8ce99a', life: 2.2, maxLife: 2.2, scale: 1.05,
      });
    }

    const totalWaveSpirit = puppySpirit + (this.activeModifier?.bonusWaveSpirit ?? 0);
    if (totalWaveSpirit > 0) {
      this.spirit = Math.min(this.maxSpirit, this.spirit + totalWaveSpirit);
    }

    if (this.creditDebt > 0) {
      const rate = this.getEffectiveInterestRate();
      const interest = Math.max(1, Math.ceil(this.creditDebt * rate));
      const paidNow = Math.min(this.budget, interest);
      const rolledOver = interest - paidNow;
      this.budget -= paidNow;
      this.stats.interestPaid += paidNow;
      if (rolledOver > 0) {
        this.creditDebt = Math.min(MAX_CREDIT_DEBT + 200, this.creditDebt + rolledOver);
      }
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: LOGICAL_WIDTH / 2 + 120, y: 138, vy: -20,
        text: `💳 ${t(this.language, 'bannerInterest')} -${interest}€`,
        color: '#ff8787', life: 2.4, maxLife: 2.4, scale: 1.05,
      });
    }

    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: LOGICAL_WIDTH / 2, y: 108, vy: -22,
      text: `${t(this.language, 'bannerWaveClear')} +${waveDef.rewardBonus}€`,
      color: '#ffd166', life: 2.2, maxLife: 2.2, scale: 1.25,
    });

    if (this.endlessMode) {
      if (this.wave > this.bestEndlessWave) {
        this.bestEndlessWave = this.wave;
        saveBestEndlessWave(this.bestEndlessWave);
      }
      const endlessIdx = this.directEndless ? this.wave : this.wave - this.stage.waves.length;
      if (endlessIdx > 0 && endlessIdx % 3 === 0) {
        this.activeDilemma = this.drawDilemmaCard();
        this.emitSound('dilemma');
      }
      this.waveCountdown = AUTO_WAVE_DELAY;
      this.emitSnapshot(true);
      return;
    }

    if (this.wave >= this.stage.waves.length) {
      this.emitSound('victory');
      this.phase = 'victory';
      this.stats.sanityRemaining = this.sanity;
      if (!this.clearedStageIds.includes(this.stage.id)) {
        this.clearedStageIds = [...this.clearedStageIds, this.stage.id];
        saveClearedStages(this.clearedStageIds);
      }
      if (this.stage.stageNumber >= this.unlockedStageNumber && this.unlockedStageNumber < STAGES.length) {
        this.unlockedStageNumber = this.stage.stageNumber + 1;
        saveUnlockedStage(this.unlockedStageNumber);
      }
      if (this.stage.theme === 'szilveszter_square') {
        this.midnightCountdown = 0;
        for (let f = 0; f < 5; f++) this.spawnFinaleFirework();
        this.finaleFireworkTimer = 0.45;
      }
      this.endMessage = pickLine(this.comedyMode, VICTORY_COPY, this.language);
      this.spawnCelebrationConfetti();
      this.emitSnapshot(true);
      return;
    }

    if (DILEMMA_WAVES.has(this.wave)) {
      this.activeDilemma = this.drawDilemmaCard();
      this.emitSound('dilemma');
    }
    this.waveCountdown = AUTO_WAVE_DELAY;
    this.emitSnapshot(true);
  }

  private spawnWalker(type: WalkerType): void {
    const def = WALKER_DEFS[type];
    const start = this.smoothPath.points[0];
    this.walkers.push({
      id: this.nextId('wlk'), type, x: start.x, y: start.y,
      segmentIndex: 0, distanceAlongPath: 0, speed: def.speed,
      cheer: def.maxCheer, maxCheer: def.maxCheer,
      greeted: false, autoGreeted: false, wobblePhase: Math.random() * Math.PI * 2,
      speechText: loc(def.name, this.language), speechTimer: 4.8, hurtCooldown: 0,
    });
  }

  private spawnEnemy(
    type: EnemyType,
    hpScale: number,
    atPos?: Point,
    segmentIndex = 0,
    distanceAlongPath = 0,
  ): void {
    const def = ENEMY_DEFS[type];
    const maxHp = Math.round(def.maxHp * hpScale);
    const start = atPos ?? this.smoothPath.points[0];
    const showBubble = def.isBoss || Boolean(atPos) || Math.random() < 0.36;
    this.enemies.push({
      id: this.nextId('enm'), type, x: start.x, y: start.y,
      segmentIndex, distanceAlongPath, hp: maxHp, maxHp, baseSpeed: def.speed,
      slowTimer: 0, slowFactor: 0, stunTimer: 0, silenceTimer: 0,
      burnTimer: 0, burnDps: 0, luckyTimer: 0, luckyBonusRatio: 0, luckySpiritBonus: 0,
      earwormBoostTimer: 0, earwormBoostFactor: 0,
      wobblePhase: Math.random() * Math.PI * 2, hitFlash: 0,
      speechText: showBubble ? pickLine(this.comedyMode, def.quips, this.language) : '',
      speechTimer: showBubble ? (def.isBoss ? 6.5 : 5.0) : 0,
      speechMode: this.comedyMode,
      isBoss: Boolean(def.isBoss),
      splitHalfTriggered: false,
      specialTimer: def.budgetDrainInterval ?? def.spawnMinionInterval ?? 4.5,
    });
  }

  private updateWalkers(dt: number): void {
    for (let i = this.walkers.length - 1; i >= 0; i--) {
      const w = this.walkers[i];
      w.wobblePhase += dt * 7;
      if (w.hurtCooldown > 0) w.hurtCooldown = Math.max(0, w.hurtCooldown - dt);

      if (w.hurtCooldown <= 0 && this.silentNightTimer <= 0) {
        const bumper = this.enemies.find((e) => e.stunTimer <= 0 && dist(w, e) <= 32);
        if (bumper) {
          w.cheer = Math.max(0, w.cheer - 26);
          w.hurtCooldown = 1.45;
          w.speechText = pickLine(this.comedyMode, WALKER_DEFS[w.type].startledQuips, this.language);
          w.speechTimer = 4.6;
          if (w.cheer <= 0) {
            this.floatingTexts.push({
              id: this.nextId('txt'), x: w.x, y: w.y - 20, vy: -24,
              text: `${WALKER_DEFS[w.type].icon} ${t(this.language, 'walkerRetreated')}`,
              color: '#ffe0b2', life: 1.9, maxLife: 1.9, scale: 0.95,
            });
            if (this.selectedUnit?.kind === 'walker' && this.selectedUnit.id === w.id) {
              this.selectedUnit = null;
            }
            this.walkers.splice(i, 1);
            continue;
          }
        }
      }

      let remainingMove = w.speed * dt;
      while (remainingMove > 0 && w.segmentIndex < this.smoothPath.points.length - 1) {
        const nextPt = this.smoothPath.points[w.segmentIndex + 1];
        const dx = nextPt.x - w.x;
        const dy = nextPt.y - w.y;
        const segDist = Math.hypot(dx, dy);
        if (segDist <= remainingMove) {
          w.x = nextPt.x; w.y = nextPt.y; w.distanceAlongPath += segDist;
          remainingMove -= segDist; w.segmentIndex += 1;
        } else {
          w.x += (dx / segDist) * remainingMove; w.y += (dy / segDist) * remainingMove;
          w.distanceAlongPath += remainingMove; remainingMove = 0;
        }
      }

      if (w.segmentIndex >= this.smoothPath.points.length - 1) {
        const def = WALKER_DEFS[w.type];
        this.stats.walkersSaved += 1;
        this.applyWalkerReward(def.arrivalReward, 865, 350, `💚 ${def.icon}`);
        if (this.selectedUnit?.kind === 'walker' && this.selectedUnit.id === w.id) {
          this.selectedUnit = null;
        }
        this.walkers.splice(i, 1);
      }
    }
  }

  private updateEnemies(dt: number): void {
    const anyTowerBurnedOut = this.towers.some((tw) => tw.burnedOut);

    if (this.silentNightTimer <= 0) {
      for (const e of this.enemies) {
        if (e.silenceTimer > 0 || e.stunTimer > 0) continue;
        const def = ENEMY_DEFS[e.type];

        // Boss Earworm Speed Aura
        if (def.speedAuraRadius && def.speedAuraBonus) {
          for (const other of this.enemies) {
            if (other.id === e.id) continue;
            if (dist(e, other) <= def.speedAuraRadius) {
              other.earwormBoostTimer = 0.25;
              other.earwormBoostFactor = def.speedAuraBonus;
            }
          }
        }

        // Social Battery Drain Aura (Small-Talk Coworker & HR Karaoke Overlord)
        if (def.batteryDrainRadius && def.batteryDrainPerSec) {
          for (const tw of this.towers) {
            if (!TOWER_DEFS[tw.type].canBurnOut || tw.hearthProtected) continue;
            if (dist(e, tw) <= def.batteryDrainRadius) {
              this.spendBattery(tw, def.batteryDrainPerSec * dt);
            }
          }
        }

        // Wooden Spoon Vendor Boss Budget Tax
        if (def.budgetDrainInterval && def.budgetDrainAmount) {
          e.specialTimer -= dt;
          if (e.specialTimer <= 0) {
            e.specialTimer = def.budgetDrainInterval;
            if (this.budget > 0) {
              const taken = Math.min(this.budget, def.budgetDrainAmount);
              this.budget -= taken;
              this.floatingTexts.push({
                id: this.nextId('txt'), x: e.x, y: e.y - 34, vy: -24,
                text: `🥄 -${taken}€`, color: '#ff8787', life: 1.7, maxLife: 1.7, scale: 1.05,
              });
              this.pulseRings.push({
                x: e.x, y: e.y, radius: 12, maxRadius: 72, life: 0.45, maxLife: 0.45, color: '#ff8787', kind: 'drain',
              });
            }
          }
        }

        // Grand Krampus Minion Summon
        if (def.spawnMinionType && def.spawnMinionInterval && def.spawnMinionCount) {
          e.specialTimer -= dt;
          if (e.specialTimer <= 0) {
            e.specialTimer = def.spawnMinionInterval;
            for (let m = 0; m < def.spawnMinionCount; m++) {
              this.spawnEnemy(
                def.spawnMinionType,
                1.45,
                { x: e.x + (Math.random() - 0.5) * 20, y: e.y + (Math.random() - 0.5) * 20 },
                e.segmentIndex,
                e.distanceAlongPath,
              );
            }
          }
        }
      }
    }

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      const def = ENEMY_DEFS[e.type];
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 5);
      if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);
      if (e.stunTimer > 0) e.stunTimer = Math.max(0, e.stunTimer - dt);
      if (e.silenceTimer > 0) e.silenceTimer = Math.max(0, e.silenceTimer - dt);
      if (e.luckyTimer > 0) e.luckyTimer = Math.max(0, e.luckyTimer - dt);
      if (e.earwormBoostTimer > 0) e.earwormBoostTimer = Math.max(0, e.earwormBoostTimer - dt);

      if (e.burnTimer > 0) {
        e.burnTimer = Math.max(0, e.burnTimer - dt);
        this.applyDamage(e, e.burnDps * dt, null);
        if (e.hp <= 0) continue;
      }

      if (e.speechTimer <= 0 && e.isBoss && Math.random() < dt * 0.14) {
        e.speechText = pickLine(this.comedyMode, def.quips, this.language);
        e.speechTimer = 6.0;
      }

      if (e.stunTimer > 0 || this.silentNightTimer > 0) continue;

      e.wobblePhase += dt * (e.isBoss ? 5 : 9);

      let speedMult = this.activeModifier?.enemySpeedMult ?? 1;
      if (e.slowTimer > 0) {
        const totalResist = Math.min(0.8, (def.slowResist ?? 0) + (this.activeModifier?.extraSlowResist ?? 0));
        const boostedSlow = Math.min(0.82, e.slowFactor * (this.activeModifier?.slowBonusMult ?? 1));
        const effectiveSlow = boostedSlow * (1 - totalResist);
        speedMult *= 1 - effectiveSlow;
      }
      if (e.earwormBoostTimer > 0 && e.silenceTimer <= 0) {
        speedMult *= 1 + e.earwormBoostFactor;
      }
      if (def.burnoutSpeedBonus && anyTowerBurnedOut && e.silenceTimer <= 0) {
        speedMult *= 1 + def.burnoutSpeedBonus;
      }

      let remainingMove = e.baseSpeed * speedMult * dt;
      while (remainingMove > 0 && e.segmentIndex < this.smoothPath.points.length - 1) {
        const nextPt = this.smoothPath.points[e.segmentIndex + 1];
        const dx = nextPt.x - e.x;
        const dy = nextPt.y - e.y;
        const segDist = Math.hypot(dx, dy);
        if (segDist <= remainingMove) {
          e.x = nextPt.x; e.y = nextPt.y; e.distanceAlongPath += segDist;
          remainingMove -= segDist; e.segmentIndex += 1;
        } else {
          e.x += (dx / segDist) * remainingMove; e.y += (dy / segDist) * remainingMove;
          e.distanceAlongPath += remainingMove; remainingMove = 0;
        }
      }

      if (e.segmentIndex >= this.smoothPath.points.length - 1) {
        const dmg = def.sanityDamage;
        this.sanity = Math.max(0, this.sanity - dmg);
        this.stats.sanityRemaining = this.sanity;
        if (def.leakBudgetLoss && this.budget > 0) {
          const loss = Math.min(this.budget, def.leakBudgetLoss);
          this.budget -= loss;
          this.floatingTexts.push({
            id: this.nextId('txt'), x: 865, y: 332, vy: -26,
            text: `-${loss}€`, color: '#ffa94d', life: 1.7, maxLife: 1.7, scale: 1.1,
          });
        }
        this.floatingTexts.push({
          id: this.nextId('txt'), x: 895, y: 360, vy: -28,
          text: `-${dmg} ${t(this.language, 'bannerSanity')}!`,
          color: '#ff6b6b', life: 1.8, maxLife: 1.8, scale: 1.2,
        });
        if (this.selectedUnit?.kind === 'enemy' && this.selectedUnit.id === e.id) {
          this.selectedUnit = null;
        }
        this.enemies.splice(i, 1);

        this.emitSound('sanity_hit');
        if (this.sanity <= 0) {
          this.emitSound('burnout_end');
          this.phase = 'burnout';
          this.endMessage = pickLine(this.comedyMode, BURNOUT_COPY, this.language);
          this.emitSnapshot(true);
          return;
        }
      }
    }
  }

  private spendBattery(tower: TowerInstance, amount: number): void {
    if (amount <= 0 || !TOWER_DEFS[tower.type].canBurnOut || tower.hearthProtected) return;
    const scaled = amount * (this.activeModifier?.batteryDrainMult ?? 1);
    tower.battery = Math.max(0, tower.battery - scaled);
    if (tower.battery <= 0 && !tower.burnedOut) {
      tower.burnedOut = true;
      this.emitSound('burnout');
      this.triggerTowerBark(tower, 4.4);
      this.floatingTexts.push({
        id: this.nextId('txt'), x: tower.x, y: tower.y - 28, vy: -22,
        text: `🚽 ${t(this.language, 'bannerBurnout')}`,
        color: '#ffa94d', life: 1.6, maxLife: 1.6, scale: 0.95,
      });
    }
  }

  private updateTowers(dt: number): void {
    const waveBoostMult = (1 + this.activeWaveFireRateBoost) * (this.activeModifier?.towerRateMult ?? 1);
    const modRangeMult = this.activeModifier?.towerRangeMult ?? 1;

    for (const sup of this.towers) {
      const sStats = getTowerStats(sup);

      if (sup.type === 'forralt_bor' || sup.type === 'antler_puppy') {
        for (const w of this.walkers) {
          if (!w.greeted && dist(sup, w) <= sStats.range) {
            this.greetWalker(w, true);
          }
        }
      }

      if (sup.type === 'forralt_bor') {
        const recharge = sStats.batteryRechargePerSec ?? 0;
        if (recharge > 0) {
          for (const target of this.towers) {
            if (target.id === sup.id || !TOWER_DEFS[target.type].canBurnOut) continue;
            if (dist(sup, target) <= sStats.range) {
              target.battery = Math.min(100, target.battery + recharge * dt);
              if (target.battery >= 40 || sStats.preventsBurnout) target.burnedOut = false;
            }
          }
        }
        if (Math.random() < dt * 3.5) {
          this.particles.push({
            x: sup.x + (Math.random() - 0.5) * 14, y: sup.y - 14,
            vx: (Math.random() - 0.5) * 10, vy: -16 - Math.random() * 14,
            radius: 3 + Math.random() * 2.5, color: 'rgba(255, 240, 220, 0.72)',
            life: 0.9, maxLife: 0.9, kind: 'steam',
          });
        }
      }
    }

    for (const tower of this.towers) {
      const def = TOWER_DEFS[tower.type];
      const stats = getTowerStats(tower);
      tower.recoil = Math.max(0, tower.recoil - dt * 3.5);
      tower.auraPulse += dt * 2.2;
      if (tower.pepTalkCooldown > 0) tower.pepTalkCooldown = Math.max(0, tower.pepTalkCooldown - dt);

      if (stats.fireRate <= 0) continue;

      if (tower.barrageRemaining > 0) {
        tower.barrageTimer -= dt;
        if (tower.barrageTimer <= 0) {
          tower.barrageRemaining -= 1;
          tower.barrageTimer = 0.16;
          const target = this.pickTarget(tower, stats.range * tower.buffedRange, def.targetMode);
          if (target) this.spawnLentilMortar(tower, target, stats, true);
        }
      }

      if (tower.cooldown > 0) tower.cooldown -= dt;

      const range = stats.range * tower.buffedRange * modRangeMult;
      const burnoutMult = tower.burnedOut ? 0.5 : 1;

      if (tower.type === 'antler_puppy') {
        const hasEnemyInRange = this.enemies.some((e) => dist(tower, e) <= range);
        const hasTiredTower = this.towers.some(
          (tw) => tw.id !== tower.id && TOWER_DEFS[tw.type].canBurnOut && tw.battery < 90 && dist(tower, tw) <= range,
        );
        if (!hasEnemyInRange && !hasTiredTower) continue;
        if (tower.cooldown > 0) continue;

        tower.cooldown = 1 / (stats.fireRate * tower.buffedFireRate * waveBoostMult);
        tower.recoil = 1;
        this.pulseRings.push({
          x: tower.x, y: tower.y, radius: 12, maxRadius: range, life: 0.55, maxLife: 0.55, color: '#ffd166', kind: 'puppy',
        });

        for (const tw of this.towers) {
          if (tw.id === tower.id || !TOWER_DEFS[tw.type].canBurnOut) continue;
          if (dist(tower, tw) <= range) {
            tw.battery = Math.min(100, tw.battery + (stats.pulseBatteryHeal ?? 12));
            tw.burnedOut = false;
          }
        }

        let calmedAny = false;
        for (const e of [...this.enemies]) {
          if (dist(tower, e) <= range) {
            calmedAny = true;
            e.silenceTimer = Math.max(e.silenceTimer, 3.0);
            if (stats.slowFactor) {
              e.slowFactor = Math.max(e.slowFactor, stats.slowFactor);
              e.slowTimer = Math.max(e.slowTimer, stats.slowDuration ?? 2.2);
            }
            this.applyDamage(e, stats.damage, tower);
          }
        }
        if (calmedAny && stats.pulseSpiritGain) {
          this.spirit = Math.min(this.maxSpirit, this.spirit + stats.pulseSpiritGain);
        }
        continue;
      }

      const target = this.pickTarget(tower, range, def.targetMode);
      if (!target) continue;

      tower.angle = Math.atan2(target.y - tower.y, target.x - tower.x);
      if (tower.cooldown > 0) continue;

      tower.cooldown = 1 / (stats.fireRate * tower.buffedFireRate * burnoutMult * waveBoostMult);
      tower.recoil = 1;
      this.spendBattery(tower, stats.batteryCost);

      if (tower.type === 'bejgli_oven') {
        this.emitSound('shot');
    this.projectiles.push({
          id: this.nextId('prj'), kind: 'bejgli',
          x: tower.x, y: tower.y - 10, startX: tower.x, startY: tower.y - 10,
          targetX: target.x, targetY: target.y, vx: 0, vy: 0, targetId: target.id,
          progress: 0, duration: Math.max(0.28, dist(tower, target) / 330),
          damage: stats.damage, splashRadius: stats.splashRadius ?? 56,
          slowFactor: stats.slowFactor ?? 0.3, slowDuration: stats.slowDuration ?? 2.1,
          burnDps: 0, burnDuration: 0, luckyBonusRatio: 0, luckySpiritBonus: 0,
          pierceLeft: 0, hitIds: new Set(), sourceTowerId: tower.id, spin: 0, life: 2,
        });
      } else if (tower.type === 'fairy_lights') {
        this.fireChainLightning(
          tower, target, stats.damage, stats.chainCount ?? 2, stats.chainRange ?? 105, stats.stunDuration ?? 0,
        );
      } else if (tower.type === 'polite_smile') {
        const isTanky = target.isBoss || target.type === 'coupon_karen' || target.type === 'secret_santa_mug';
        const dmg = Math.round(stats.damage * (isTanky ? stats.bossBonusMult ?? 1.5 : 1));
        this.emitSound('shot');
    this.arcs.push({
          id: this.nextId('arc'),
          points: [{ x: tower.x, y: tower.y - 10 }, { x: target.x, y: target.y }],
          life: 0.22, maxLife: 0.22, color: '#f3d9fa', width: 3,
        });
        if (stats.silenceSpeed) target.silenceTimer = Math.max(target.silenceTimer, 4.0);
        if (stats.slowFactor) {
          target.slowFactor = Math.max(target.slowFactor, stats.slowFactor);
          target.slowTimer = Math.max(target.slowTimer, stats.slowDuration ?? 4.0);
        }
        this.applyDamage(target, dmg, tower);
      } else if (tower.type === 'kurtos_cannon') {
        const dx = target.x - tower.x;
        const dy = target.y - tower.y;
        const len = Math.hypot(dx, dy) || 1;
        this.emitSound('shot');
    this.projectiles.push({
          id: this.nextId('prj'), kind: 'kurtos',
          x: tower.x, y: tower.y - 4, startX: tower.x, startY: tower.y - 4,
          targetX: target.x, targetY: target.y,
          vx: (dx / len) * 300, vy: (dy / len) * 300, targetId: target.id,
          progress: 0, duration: 1, damage: stats.damage, splashRadius: 24,
          slowFactor: stats.slowFactor ?? 0, slowDuration: stats.slowDuration ?? 0,
          burnDps: stats.burnDps ?? 0, burnDuration: stats.burnDuration ?? 0,
          luckyBonusRatio: 0, luckySpiritBonus: 0, pierceLeft: stats.pierceCount ?? 4,
          hitIds: new Set(), sourceTowerId: tower.id, spin: 0, life: 0.9,
        });
      } else if (tower.type === 'lentil_mortar') {
        this.spawnLentilMortar(tower, target, stats, false);
        if (stats.barrageCount && stats.barrageCount > 1) {
          tower.barrageRemaining = stats.barrageCount - 1;
          tower.barrageTimer = 0.16;
        }
      } else if (tower.type === 'spreadsheet_elf') {
        this.emitSound('shot');
    this.arcs.push({
          id: this.nextId('arc'),
          points: [{ x: tower.x, y: tower.y - 10 }, { x: target.x, y: target.y }],
          life: 0.1, maxLife: 0.1, color: '#b2f2bb', width: 2,
        });
        this.applyDamage(target, stats.damage, tower);
      }
    }
  }

  private spawnLentilMortar(
    tower: TowerInstance,
    target: EnemyInstance,
    stats: TowerLevelStats,
    jitter: boolean,
  ): void {
    const tx = target.x + (jitter ? (Math.random() - 0.5) * 44 : 0);
    const ty = target.y + (jitter ? (Math.random() - 0.5) * 44 : 0);
    this.emitSound('shot');
    this.projectiles.push({
      id: this.nextId('prj'), kind: 'lentil',
      x: tower.x, y: tower.y - 12, startX: tower.x, startY: tower.y - 12,
      targetX: tx, targetY: ty, vx: 0, vy: 0, targetId: target.id,
      progress: 0, duration: 0.58, damage: stats.damage,
      splashRadius: stats.splashRadius ?? 68, slowFactor: 0, slowDuration: 0,
      burnDps: 0, burnDuration: 0,
      luckyBonusRatio: stats.luckyBonusRatio ?? 0.25,
      luckySpiritBonus: stats.luckySpiritBonus ?? 2,
      pierceLeft: 0, hitIds: new Set(), sourceTowerId: tower.id, spin: 0, life: 2,
    });
  }

  private pickTarget(
    tower: Point,
    range: number,
    mode: 'first' | 'strongest' | 'aura' | 'pulse',
  ): EnemyInstance | null {
    let best: EnemyInstance | null = null;
    for (const e of this.enemies) {
      if (dist(tower, e) > range) continue;
      if (!best) { best = e; continue; }
      if (mode === 'strongest') {
        if (e.hp > best.hp) best = e;
      } else if (e.distanceAlongPath > best.distanceAlongPath) {
        best = e;
      }
    }
    return best;
  }

  private fireChainLightning(
    tower: TowerInstance,
    first: EnemyInstance,
    damage: number,
    maxTargets: number,
    chainRange: number,
    stunDuration: number,
  ): void {
    const hitIds = new Set<string>();
    let currentPos: Point = { x: tower.x, y: tower.y - 14 };
    let currentTarget: EnemyInstance | null = first;
    let dmg = damage;

    for (let hop = 0; hop < maxTargets && currentTarget; hop++) {
      hitIds.add(currentTarget.id);
      const color = RAINBOW_COLORS[(hop + Math.floor(this.time * 4)) % RAINBOW_COLORS.length];
      this.emitSound('shot');
    this.arcs.push({
        id: this.nextId('arc'),
        points: makeArcPoints(currentPos, { x: currentTarget.x, y: currentTarget.y }, 5),
        life: 0.17, maxLife: 0.17, color,
      });
      if (stunDuration > 0) {
        currentTarget.stunTimer = Math.max(currentTarget.stunTimer, stunDuration);
      }
      this.applyDamage(currentTarget, dmg, tower);
      currentPos = { x: currentTarget.x, y: currentTarget.y };
      dmg = Math.max(6, Math.round(dmg * 0.82));

      let next: EnemyInstance | null = null;
      let bestDist = chainRange;
      for (const candidate of this.enemies) {
        if (hitIds.has(candidate.id) || candidate.hp <= 0) continue;
        const d = dist(currentPos, candidate);
        if (d <= bestDist) { bestDist = d; next = candidate; }
      }
      currentTarget = next;
    }
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      const sourceTower = this.towers.find((tw) => tw.id === p.sourceTowerId) ?? null;

      if (p.kind === 'kurtos') {
        p.x += p.vx * dt; p.y += p.vy * dt; p.spin += dt * 16; p.life -= dt;
        for (const e of [...this.enemies]) {
          if (p.hitIds.has(e.id)) continue;
          if (dist(p, e) <= ENEMY_DEFS[e.type].radius + 12) {
            p.hitIds.add(e.id);
            p.pierceLeft -= 1;
            if (p.slowFactor > 0) {
              e.slowFactor = Math.max(e.slowFactor, p.slowFactor);
              e.slowTimer = Math.max(e.slowTimer, p.slowDuration);
            }
            if (p.burnDps > 0) {
              e.burnDps = Math.max(e.burnDps, p.burnDps);
              e.burnTimer = Math.max(e.burnTimer, p.burnDuration);
            }
            this.applyDamage(e, p.damage, sourceTower);
            if (p.pierceLeft <= 0) break;
          }
        }
        if (
          p.pierceLeft <= 0 || p.life <= 0 ||
          p.x < -30 || p.x > LOGICAL_WIDTH + 30 || p.y < -30 || p.y > LOGICAL_HEIGHT + 30
        ) {
          this.projectiles.splice(i, 1);
        }
        continue;
      }

      if (p.kind === 'bejgli') {
        const liveTarget = this.enemies.find((e) => e.id === p.targetId);
        if (liveTarget) { p.targetX = liveTarget.x; p.targetY = liveTarget.y; }
      }

      p.progress += dt / p.duration;
      p.spin += dt * 11;
      const frac = Math.min(1, p.progress);
      p.x = p.startX + (p.targetX - p.startX) * frac;
      p.y = p.startY + (p.targetY - p.startY) * frac;

      if (p.progress >= 1) {
        for (const enemy of [...this.enemies]) {
          if (dist(p, enemy) <= p.splashRadius) {
            if (p.luckyBonusRatio > 0) {
              enemy.luckyTimer = 6.0;
              enemy.luckyBonusRatio = Math.max(enemy.luckyBonusRatio, p.luckyBonusRatio);
              enemy.luckySpiritBonus = Math.max(enemy.luckySpiritBonus, p.luckySpiritBonus);
            }
            if (p.slowFactor > 0) {
              enemy.slowFactor = Math.max(enemy.slowFactor, p.slowFactor);
              enemy.slowTimer = Math.max(enemy.slowTimer, p.slowDuration);
            }
            this.applyDamage(enemy, p.damage, sourceTower);
          }
        }
        const burstCount = p.kind === 'lentil' ? 18 : 12;
        for (let k = 0; k < burstCount; k++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 25 + Math.random() * 72;
          this.particles.push({
            x: p.targetX, y: p.targetY,
            vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
            radius: p.kind === 'lentil' ? 3.5 : 2.5 + Math.random() * 2.5,
            color: p.kind === 'lentil'
              ? RAINBOW_COLORS[k % RAINBOW_COLORS.length]
              : k % 3 === 0 ? '#4b3621' : k % 2 === 0 ? '#d99b52' : '#f5deb3',
            life: 0.48 + Math.random() * 0.25, maxLife: 0.72,
            kind: p.kind === 'lentil' ? 'confetti' : 'crumb',
          });
        }
        this.projectiles.splice(i, 1);
      }
    }
  }

  private applyDamage(enemy: EnemyInstance, amount: number, source: TowerInstance | null): void {
    if (enemy.hp <= 0) return;
    enemy.hp -= amount;
    enemy.hitFlash = 1;
    if (source) source.damageDealt += amount;

    const def = ENEMY_DEFS[enemy.type];
    // Flat-Pack Manual Boss 50% HP Split!
    if (def.splitMinionType && def.splitCount && !enemy.splitHalfTriggered && enemy.hp > 0 && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.splitHalfTriggered = true;
      for (let s = 0; s < def.splitCount; s++) {
        this.spawnEnemy(
          def.splitMinionType,
          1.2,
          { x: enemy.x + (Math.random() - 0.5) * 32, y: enemy.y + (Math.random() - 0.5) * 32 },
          enemy.segmentIndex,
          enemy.distanceAlongPath,
        );
      }
      this.showBanner(`🔩 ${loc(def.name, this.language)} — ${def.splitCount}×!`, 'boss', 4.0);
    }

    if (enemy.hp <= 0) {
      const isLucky = enemy.luckyTimer > 0;
      const bonusEur = isLucky ? Math.max(2, Math.round(def.reward * enemy.luckyBonusRatio)) : 0;
      const totalEur = Math.max(1, Math.round((def.reward + bonusEur) * (this.activeModifier?.rewardMult ?? 1)));
      const spiritGain = def.spiritReward + (isLucky ? enemy.luckySpiritBonus : 0) + (this.activeModifier?.bonusKillSpirit ?? 0);
      this.emitSound('soothe');

      // Flat-Pack Manual Boss defeat split!
      if (def.splitMinionType && def.splitCount) {
        for (let s = 0; s < def.splitCount; s++) {
          this.spawnEnemy(
            def.splitMinionType,
            1.2,
            { x: enemy.x + (Math.random() - 0.5) * 36, y: enemy.y + (Math.random() - 0.5) * 36 },
            enemy.segmentIndex,
            enemy.distanceAlongPath,
          );
        }
      }

      this.budget += totalEur;
      this.stats.budgetEarned += totalEur;
      this.spirit = Math.min(this.maxSpirit, this.spirit + spiritGain);
      this.stats.enemiesSoothed += 1;
      if (source) {
        source.kills += 1;
        if (source.kills % 10 === 0 && source.barkTimer <= 0) {
          this.triggerTowerBark(source, 4.4);
        }
      }
      if (def.isBoss) this.stats.bossDefeated = true;

      this.floatingTexts.push({
        id: this.nextId('txt'), x: enemy.x, y: enemy.y - 16, vy: -26,
        text: isLucky ? `+${totalEur}€ ✨` : `+${totalEur}€`,
        color: isLucky ? '#8ce99a' : '#ffe066',
        life: 1.3, maxLife: 1.3, scale: def.isBoss ? 1.4 : isLucky ? 1.1 : 0.95,
      });

      const burstCount = def.isBoss ? 32 : 9;
      for (let i = 0; i < burstCount; i++) {
        const ang = (Math.PI * 2 * i) / burstCount + Math.random() * 0.3;
        const spd = 30 + Math.random() * (def.isBoss ? 120 : 55);
        this.particles.push({
          x: enemy.x, y: enemy.y,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          radius: def.isBoss ? 4.5 : 3,
          color: def.isBoss || isLucky ? RAINBOW_COLORS[i % RAINBOW_COLORS.length] : '#fff3bf',
          life: def.isBoss ? 1.0 : 0.45, maxLife: def.isBoss ? 1.0 : 0.45,
          kind: def.isBoss || isLucky ? 'confetti' : 'spark',
        });
      }

      if (this.selectedUnit?.kind === 'enemy' && this.selectedUnit.id === enemy.id) {
        this.selectedUnit = null;
      }

      const idx = this.enemies.findIndex((e) => e.id === enemy.id);
      if (idx !== -1) this.enemies.splice(idx, 1);
    }
  }

  private updateArcs(dt: number): void {
    for (let i = this.arcs.length - 1; i >= 0; i--) {
      this.arcs[i].life -= dt;
      if (this.arcs[i].life <= 0) this.arcs.splice(i, 1);
    }
  }

  private updatePulseRings(dt: number): void {
    for (let i = this.pulseRings.length - 1; i >= 0; i--) {
      const r = this.pulseRings[i];
      r.life -= dt;
      r.radius = r.maxRadius * (1 - Math.max(0, r.life / r.maxLife));
      if (r.life <= 0) this.pulseRings.splice(i, 1);
    }
  }

  private updateFloatingTexts(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const f = this.floatingTexts[i];
      f.y += f.vy * dt;
      f.life -= dt;
      if (f.life <= 0) this.floatingTexts.splice(i, 1);
    }
  }

  private updateEffectParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.kind === 'crumb') p.vy += 90 * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  private updateAmbientParticles(dt: number): void {
    for (const s of this.snowflakes) {
      s.y += s.speed * dt;
      s.x += Math.sin(this.time * 0.9 + s.drift) * s.drift * dt;
      if (s.y > LOGICAL_HEIGHT + 8) { s.y = -8; s.x = Math.random() * LOGICAL_WIDTH; }
      if (s.x < -8) s.x = LOGICAL_WIDTH + 8;
      if (s.x > LOGICAL_WIDTH + 8) s.x = -8;
    }

    this.smokeCooldown -= dt;
    if (this.smokeCooldown <= 0) {
      this.smokeCooldown = 0.42;
      this.particles.push({
        x: 918, y: 318, vx: -8 + Math.random() * 6, vy: -20 - Math.random() * 8,
        radius: 4 + Math.random() * 3, color: 'rgba(245, 240, 232, 0.55)',
        life: 2.2, maxLife: 2.2, kind: 'smoke',
      });
    }
  }

  private spawnCelebrationConfetti(): void {
    for (let i = 0; i < 65; i++) {
      this.particles.push({
        x: LOGICAL_WIDTH * 0.2 + Math.random() * LOGICAL_WIDTH * 0.6,
        y: 120 + Math.random() * 160,
        vx: (Math.random() - 0.5) * 160, vy: -120 - Math.random() * 100,
        radius: 4 + Math.random() * 3, color: RAINBOW_COLORS[i % RAINBOW_COLORS.length],
        life: 2.8, maxLife: 2.8, kind: 'confetti',
      });
    }
  }

  private buildSelectedUnitSnapshot(): SelectedUnitSnapshot | null {
    if (!this.selectedUnit) return null;
    if (this.selectedUnit.kind === 'enemy') {
      const e = this.enemies.find((en) => en.id === this.selectedUnit?.id);
      if (!e) return null;
      const def = ENEMY_DEFS[e.type];
      const statuses: string[] = [];
      if (e.slowTimer > 0) statuses.push(t(this.language, 'statusSlowed'));
      if (e.stunTimer > 0 || this.silentNightTimer > 0) statuses.push(t(this.language, 'statusStunned'));
      if (e.burnTimer > 0) statuses.push(t(this.language, 'statusBurning'));
      if (e.luckyTimer > 0) statuses.push(t(this.language, 'statusLucky'));
      if (e.silenceTimer > 0) statuses.push(t(this.language, 'statusSilenced'));
      if (e.earwormBoostTimer > 0 && e.silenceTimer <= 0) statuses.push(t(this.language, 'statusBoosted'));

      return {
        id: e.id, kind: 'enemy', unitType: e.type, icon: def.icon,
        name: loc(def.name, this.language),
        description: loc(def.description, this.language),
        perks: def.perks.map((p) => loc(p, this.language)),
        currentBar: Math.max(0, Math.ceil(e.hp)),
        maxBar: e.maxHp,
        speed: e.baseSpeed,
        reward: def.reward,
        sanityDamage: def.sanityDamage,
        isBoss: e.isBoss,
        activeStatuses: statuses,
      };
    }

    const w = this.walkers.find((wk) => wk.id === this.selectedUnit?.id);
    if (!w) return null;
    const def = WALKER_DEFS[w.type];
    return {
      id: w.id, kind: 'walker', unitType: w.type, icon: def.icon,
      name: loc(def.name, this.language),
      description: loc(def.description, this.language),
      perks: def.perks.map((p) => loc(p, this.language)),
      currentBar: Math.max(0, Math.ceil(w.cheer)),
      maxBar: w.maxCheer,
      speed: w.speed,
      greeted: w.greeted,
      activeStatuses: [],
    };
  }

  getSnapshot(): GameSnapshot {
    const selectedTower = this.towers.find((tw) => tw.id === this.selectedTowerId) ?? null;
    const boss = this.enemies.find((e) => e.isBoss);
    const waveDef =
      this.currentWaveDef ??
      (this.wave > 0 && this.wave <= this.stage.waves.length
        ? this.stage.waves[this.wave - 1]
        : null);
    const stageIdx = STAGES.findIndex((s) => s.id === this.stage.id);

    return {
      phase: this.phase,
      language: this.language,
      artStyle: this.artStyle,
      comedyMode: this.comedyMode,
      stageId: this.stage.id,
      stageNumber: this.stage.stageNumber,
      stageName: loc(this.stage.name, this.language),
      stageDateLabel: loc(this.stage.dateLabel, this.language),
      unlockedStageNumber: this.unlockedStageNumber,
      clearedStageIds: [...this.clearedStageIds],
      reviewerUnlockAll: this.reviewerUnlockAll,
      hasNextStage: !this.endlessMode && stageIdx >= 0 && stageIdx < STAGES.length - 1,
      endlessMode: this.endlessMode,
      endlessYear: this.endlessYear,
      bestEndlessWave: this.bestEndlessWave,
      activeModifier: this.activeModifier
        ? {
            id: this.activeModifier.id,
            icon: this.activeModifier.icon,
            name: loc(this.activeModifier.name, this.language),
            description: loc(this.activeModifier.description, this.language),
          }
        : null,
      budget: this.budget,
      sanity: this.sanity,
      maxSanity: this.maxSanity,
      spirit: this.spirit,
      maxSpirit: this.maxSpirit,
      creditDebt: this.creditDebt,
      maxCreditDebt: MAX_CREDIT_DEBT,
      interestRate: this.getEffectiveInterestRate(),
      wave: this.wave,
      totalWaves: this.stage.waves.length,
      waveActive: this.waveActive,
      waveTitle: waveDef ? loc(waveDef.title, this.language) : t(this.language, 'readyLot'),
      waveCountdown: Math.max(0, this.waveCountdown),
      enemiesRemaining: this.enemies.length + this.pendingSpawns.length,
      activeWalkersCount: this.walkers.length,
      paused: this.paused,
      speed: this.speed,
      silentNightActive: this.silentNightTimer > 0,
      nextWaveFireRateBoost: this.nextWaveFireRateBoost,
      activeWaveFireRateBoost: this.activeWaveFireRateBoost,
      selectedBuildType: this.selectedBuildType,
      selectedTower: selectedTower ? { ...selectedTower } : null,
      selectedUnit: this.buildSelectedUnitSnapshot(),
      hoveredPadIndex: this.hoveredPadIndex,
      miracles: MIRACLE_ORDER.map((type) => ({
        type,
        cooldownRemaining: Math.ceil(this.miracleCooldowns[type]),
        ready: this.miracleCooldowns[type] <= 0 && this.spirit >= MIRACLE_DEFS[type].cost,
      })),
      activeDilemma: this.activeDilemma,
      activeBanner: this.activeBanner
        ? { text: this.activeBanner.text, tone: this.activeBanner.tone }
        : null,
      bossState: boss
        ? {
            name: loc(ENEMY_DEFS[boss.type].name, this.language),
            hp: Math.max(0, Math.ceil(boss.hp)),
            maxHp: boss.maxHp,
          }
        : null,
      midnightCountdown: this.midnightCountdown,
      isFinalCampaignStage: !this.endlessMode && this.stage.stageNumber === STAGES.length,
      stats: { ...this.stats, sanityRemaining: this.sanity },
      sellRefundRatio: SELL_REFUND_RATIO,
      pepTalkCost: PEP_TALK_COST,
      canSendEarly:
        this.phase === 'playing' &&
        !this.waveActive &&
        !this.activeDilemma &&
        (this.endlessMode || this.wave < this.stage.waves.length),
      earlyWaveBonus: this.getEarlyWaveBonus(),
    };
  }

  private emitSnapshot(force: boolean): void {
    if (!this.onSnapshot) return;
    if (force || this.phase === 'playing') {
      this.onSnapshot(this.getSnapshot());
    }
  }
}

export { LOGICAL_WIDTH, LOGICAL_HEIGHT, PAD_RADIUS };
