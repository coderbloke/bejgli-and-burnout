export type ComedyMode = 'sitcom' | 'spicy' | 'absurdist';

export type TowerType = 'bejgli_oven' | 'forralt_bor' | 'fairy_lights';

export type EnemyType =
  | 'feral_cart'
  | 'early_shopper'
  | 'coupon_karen'
  | 'pop_diva_boss';

export type GamePhase = 'title' | 'playing' | 'victory' | 'burnout';

export type GameSpeed = 1 | 2 | 3;

export interface Point {
  x: number;
  y: number;
}

export interface ComedyLines {
  sitcom: string[];
  spicy: string[];
  absurdist: string[];
}

export interface TowerLevelStats {
  level: 1 | 2 | 3;
  upgradeCost: number; // cost to reach this level (for level 1, base build cost)
  range: number;
  damage: number;
  fireRate: number; // shots per second (0 for aura-only support)
  splashRadius?: number;
  slowFactor?: number; // e.g., 0.30 = 30% slow
  slowDuration?: number; // seconds
  chainCount?: number;
  chainRange?: number;
  buffFireRate?: number; // e.g., 0.22 = +22% fire rate
  buffRange?: number; // e.g., 0.10 = +10% range
  summary: string;
}

export interface TowerDef {
  type: TowerType;
  name: string;
  shortName: string;
  hotkey: string;
  role: string;
  accent: string;
  icon: string;
  levels: [TowerLevelStats, TowerLevelStats, TowerLevelStats];
  quips: ComedyLines;
}

export interface TowerInstance {
  id: string;
  padIndex: number;
  type: TowerType;
  x: number;
  y: number;
  level: 1 | 2 | 3;
  totalSpent: number;
  cooldown: number;
  angle: number;
  recoil: number; // 0..1 visual bounce
  buffedFireRate: number; // multiplier >= 1
  buffedRange: number; // multiplier >= 1
  isBuffed: boolean;
  kills: number;
  damageDealt: number;
  auraPulse: number;
  quipText: string;
}

export interface EnemyDef {
  type: EnemyType;
  name: string;
  maxHp: number;
  speed: number; // px/sec on logical 960x600 canvas
  reward: number; // EUR
  sanityDamage: number;
  radius: number;
  isBoss?: boolean;
  speedAuraRadius?: number;
  speedAuraBonus?: number; // e.g. 0.35 = +35%
  quips: ComedyLines;
}

export interface EnemyInstance {
  id: string;
  type: EnemyType;
  x: number;
  y: number;
  segmentIndex: number;
  distanceAlongPath: number;
  hp: number;
  maxHp: number;
  baseSpeed: number;
  slowTimer: number;
  slowFactor: number;
  earwormBoostTimer: number;
  earwormBoostFactor: number;
  wobblePhase: number;
  hitFlash: number;
  speechText: string;
  speechTimer: number;
  speechMode: ComedyMode;
  isBoss: boolean;
}

export interface Projectile {
  id: string;
  kind: 'bejgli';
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  targetId: string;
  progress: number; // 0..1
  duration: number; // seconds
  damage: number;
  splashRadius: number;
  slowFactor: number;
  slowDuration: number;
  sourceTowerId: string;
  spin: number;
}

export interface LightningArc {
  id: string;
  points: Point[];
  life: number;
  maxLife: number;
  color: string;
}

export interface FloatingText {
  id: string;
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  scale: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  life: number;
  maxLife: number;
  kind: 'spark' | 'crumb' | 'steam' | 'snow' | 'note' | 'smoke' | 'confetti';
}

export interface WaveSpawnGroup {
  enemyType: EnemyType;
  count: number;
  interval: number; // seconds between spawns
  delay: number; // seconds after wave start
  hpScale?: number;
}

export interface WaveDef {
  waveNumber: number; // 1..15
  title: string;
  rewardBonus: number;
  groups: WaveSpawnGroup[];
  bossIntro?: ComedyLines;
}

export interface StageDef {
  id: string;
  stageNumber: number;
  dateLabel: string;
  name: string;
  subtitle: string;
  startingBudget: number;
  startingSanity: number;
  path: Point[];
  buildPads: Point[];
  waves: WaveDef[];
}

export interface GameStats {
  wavesCompleted: number;
  enemiesSoothed: number;
  budgetEarned: number;
  budgetSpent: number;
  sanityRemaining: number;
  maxSanity: number;
  bossDefeated: boolean;
  elapsedSeconds: number;
}

export interface GameSnapshot {
  phase: GamePhase;
  comedyMode: ComedyMode;
  stageId: string;
  stageName: string;
  stageDateLabel: string;
  budget: number;
  sanity: number;
  maxSanity: number;
  wave: number; // 0 before wave 1 sent, 1..15 during/after
  totalWaves: number;
  waveActive: boolean;
  waveTitle: string;
  waveCountdown: number;
  enemiesRemaining: number;
  paused: boolean;
  speed: GameSpeed;
  selectedBuildType: TowerType | null;
  selectedTower: TowerInstance | null;
  hoveredPadIndex: number | null;
  activeBanner: {
    text: string;
    tone: 'info' | 'boss' | 'warm';
  } | null;
  bossState: {
    name: string;
    hp: number;
    maxHp: number;
  } | null;
  stats: GameStats;
  sellRefundRatio: number;
  canSendEarly: boolean;
  earlyWaveBonus: number;
}
