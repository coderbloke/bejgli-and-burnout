import type { ArtStyleId } from '../data/artStyles';
import type { Language, LocalizedComedyLines, LocalizedText } from '../i18n/types';

export type ComedyMode = 'sitcom' | 'spicy' | 'absurdist';

export type StageTheme =
  | 'mall'
  | 'advent_market'
  | 'krampus_village'
  | 'office_party'
  | 'parcel_hub'
  | 'kitchen_bakery'
  | 'living_room_tree'
  | 'xmas_eve_feast'
  | 'twixmas_limbo'
  | 'szilveszter_square';

export type TowerType =
  | 'bejgli_oven'
  | 'forralt_bor'
  | 'antler_puppy'
  | 'spreadsheet_elf'
  | 'fairy_lights'
  | 'polite_smile'
  | 'kurtos_cannon'
  | 'lentil_mortar';

export type TowerSpecId =
  | 'makos_slow'
  | 'dios_blast'
  | 'spiced_cauldron'
  | 'cozy_hearth'
  | 'therapy_floof'
  | 'zoomies_pacifier'
  | 'tax_wizard'
  | 'logistics_hub'
  | 'mega_knot'
  | 'strobe_overload'
  | 'passive_sniper'
  | 'group_chat_mute'
  | 'cinnamon_express'
  | 'caramel_sticky'
  | 'new_year_jackpot'
  | 'midnight_barrage';

export type EnemyType =
  | 'feral_cart'
  | 'early_shopper'
  | 'coupon_karen'
  | 'pop_diva_boss'
  | 'selfie_tourist'
  | 'overpriced_gluhwein'
  | 'coal_imp'
  | 'smalltalk_coworker'
  | 'secret_santa_mug'
  | 'tangled_parcel'
  | 'missing_screw'
  | 'wooden_spoon_boss'
  | 'krampus_boss'
  | 'hr_karaoke_boss'
  | 'flatpack_boss'
  | 'cracked_bejgli'
  | 'burnt_cookie'
  | 'tangled_garland'
  | 'nosy_relative'
  | 'cold_halaszle'
  | 'calendar_fog'
  | 'couch_leftover'
  | 'champagne_cork'
  | 'kitchen_critic_boss'
  | 'tilting_tree_boss'
  | 'family_debate_boss'
  | 'twixmas_void_boss'
  | 'midnight_clock_boss';

export type WalkerType =
  | 'stray_puppy'
  | 'carolers'
  | 'grandma_bejgli'
  | 'mikulas_helper'
  | 'chimney_sweep';

export type DilemmaCategory =
  | 'economic'
  | 'social'
  | 'psychological'
  | 'logistical'
  | 'cute'
  | 'culinary';

export type MiracleType =
  | 'unexpected_hug'
  | 'silent_night'
  | 'secret_santa'
  | 'szilveszter_fireworks';

export type GamePhase = 'title' | 'playing' | 'victory' | 'burnout';

export type GameSpeed = 1 | 2 | 3;

export interface Point {
  x: number;
  y: number;
}

export interface TowerLevelStats {
  level: 1 | 2 | 3;
  specId?: TowerSpecId;
  specName?: LocalizedText;
  upgradeCost: number;
  range: number;
  damage: number;
  fireRate: number;
  batteryCost: number;
  splashRadius?: number;
  slowFactor?: number;
  slowDuration?: number;
  stunDuration?: number;
  chainCount?: number;
  chainRange?: number;
  pierceCount?: number;
  burnDps?: number;
  burnDuration?: number;
  bossBonusMult?: number;
  silenceSpeed?: boolean;
  luckyBonusRatio?: number;
  luckySpiritBonus?: number;
  barrageCount?: number;
  buffFireRate?: number;
  buffRange?: number;
  batteryRechargePerSec?: number;
  preventsBurnout?: boolean;
  pulseBatteryHeal?: number;
  pulseSpiritGain?: number;
  waveSpiritGain?: number;
  waveIncome?: number;
  interestReduction?: number;
  summary: LocalizedText;
}

export interface TowerDef {
  type: TowerType;
  name: LocalizedText;
  shortName: LocalizedText;
  hotkey: string;
  role: LocalizedText;
  accent: string;
  icon: string;
  targetMode: 'first' | 'strongest' | 'aura' | 'pulse';
  canBurnOut: boolean;
  levels: [TowerLevelStats, TowerLevelStats];
  specs: [TowerLevelStats, TowerLevelStats];
  quips: LocalizedComedyLines;
}

export interface TowerInstance {
  id: string;
  padIndex: number;
  type: TowerType;
  x: number;
  y: number;
  level: 1 | 2 | 3;
  specId: TowerSpecId | null;
  totalSpent: number;
  cooldown: number;
  barrageRemaining: number;
  barrageTimer: number;
  angle: number;
  recoil: number;
  buffedFireRate: number;
  buffedRange: number;
  isBuffed: boolean;
  isRangeBuffed: boolean;
  hearthProtected: boolean;
  battery: number;
  burnedOut: boolean;
  pepTalkCooldown: number;
  kills: number;
  damageDealt: number;
  auraPulse: number;
  quipText: string;
  barkText: string;
  barkTimer: number;
}

export interface EnemyDef {
  type: EnemyType;
  icon: string;
  name: LocalizedText;
  description: LocalizedText;
  perks: LocalizedText[];
  maxHp: number;
  speed: number;
  reward: number;
  sanityDamage: number;
  spiritReward: number;
  radius: number;
  isBoss?: boolean;
  speedAuraRadius?: number;
  speedAuraBonus?: number;
  slowResist?: number;
  leakBudgetLoss?: number;
  batteryDrainRadius?: number;
  batteryDrainPerSec?: number;
  budgetDrainInterval?: number;
  budgetDrainAmount?: number;
  spawnMinionType?: EnemyType;
  spawnMinionInterval?: number;
  spawnMinionCount?: number;
  burnoutSpeedBonus?: number;
  splitMinionType?: EnemyType;
  splitCount?: number;
  quips: LocalizedComedyLines;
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
  stunTimer: number;
  silenceTimer: number;
  burnTimer: number;
  burnDps: number;
  luckyTimer: number;
  luckyBonusRatio: number;
  luckySpiritBonus: number;
  earwormBoostTimer: number;
  earwormBoostFactor: number;
  wobblePhase: number;
  hitFlash: number;
  speechText: string;
  speechTimer: number;
  speechMode: ComedyMode;
  isBoss: boolean;
  splitHalfTriggered: boolean;
  specialTimer: number;
}

export interface WalkerReward {
  budget?: number;
  sanity?: number;
  spirit?: number;
  batteryAll?: number;
  cureNearestBurnout?: boolean;
  cureAllBurnout?: boolean;
  debtDelta?: number;
  reduceMiracleCooldowns?: number;
}

export interface WalkerDef {
  type: WalkerType;
  name: LocalizedText;
  description: LocalizedText;
  perks: LocalizedText[];
  icon: string;
  speed: number;
  maxCheer: number;
  radius: number;
  greetReward: WalkerReward;
  arrivalReward: WalkerReward;
  greetQuips: LocalizedComedyLines;
  startledQuips: LocalizedComedyLines;
}

export interface WalkerInstance {
  id: string;
  type: WalkerType;
  x: number;
  y: number;
  segmentIndex: number;
  distanceAlongPath: number;
  speed: number;
  cheer: number;
  maxCheer: number;
  greeted: boolean;
  autoGreeted: boolean;
  wobblePhase: number;
  speechText: string;
  speechTimer: number;
  hurtCooldown: number;
}

export interface DilemmaEffect {
  budgetDelta?: number;
  sanityDelta?: number;
  spiritDelta?: number;
  debtDelta?: number;
  batteryAllDelta?: number;
  fireRateBoostNextWave?: number;
  spawnWalkerNextWave?: WalkerType;
  reduceMiracleCooldowns?: number;
}

export interface DilemmaChoice {
  id: string;
  label: LocalizedText;
  reaction: LocalizedComedyLines;
  effects: DilemmaEffect;
}

export interface DilemmaCardDef {
  id: string;
  category: DilemmaCategory;
  icon: string;
  title: LocalizedText;
  prompt: LocalizedComedyLines;
  choices: DilemmaChoice[];
}

export interface Projectile {
  id: string;
  kind: 'bejgli' | 'kurtos' | 'lentil' | 'stapler';
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  targetId: string;
  progress: number;
  duration: number;
  damage: number;
  splashRadius: number;
  slowFactor: number;
  slowDuration: number;
  burnDps: number;
  burnDuration: number;
  luckyBonusRatio: number;
  luckySpiritBonus: number;
  pierceLeft: number;
  hitIds: Set<string>;
  sourceTowerId: string;
  spin: number;
  life: number;
}

export interface LightningArc {
  id: string;
  points: Point[];
  life: number;
  maxLife: number;
  color: string;
  width?: number;
}

export interface PulseRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'puppy' | 'firework' | 'hug' | 'silent' | 'walker' | 'drain';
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
  kind: 'spark' | 'crumb' | 'steam' | 'snow' | 'note' | 'smoke' | 'confetti' | 'heart';
}

export interface MiracleDef {
  type: MiracleType;
  hotkey: string;
  icon: string;
  name: LocalizedText;
  description: LocalizedText;
  cost: number;
  cooldown: number;
  accent: string;
}

export interface MiracleState {
  type: MiracleType;
  cooldownRemaining: number;
  ready: boolean;
}

export interface WaveSpawnGroup {
  enemyType: EnemyType;
  count: number;
  interval: number;
  delay: number;
  hpScale?: number;
}

export interface WaveWalkerSpawn {
  walkerType: WalkerType;
  delay: number;
}

export interface WaveDef {
  waveNumber: number;
  title: LocalizedText;
  rewardBonus: number;
  groups: WaveSpawnGroup[];
  walkers?: WaveWalkerSpawn[];
  bossIntro?: LocalizedComedyLines;
}

export interface StageDef {
  id: string;
  stageNumber: number;
  theme: StageTheme;
  bossType: EnemyType;
  dateLabel: LocalizedText;
  name: LocalizedText;
  subtitle: LocalizedText;
  startBadge: LocalizedText;
  goalBadge: LocalizedText;
  startingBudget: number;
  startingSanity: number;
  startingSpirit: number;
  path: Point[];
  buildPads: Point[];
  waves: WaveDef[];
}

export interface SelectedUnitSnapshot {
  id: string;
  kind: 'enemy' | 'walker';
  unitType: string;
  icon: string;
  name: string;
  description: string;
  perks: string[];
  currentBar: number;
  maxBar: number;
  speed: number;
  reward?: number;
  sanityDamage?: number;
  isBoss?: boolean;
  greeted?: boolean;
  activeStatuses: string[];
  greetSummary?: string;
  arrivalSummary?: string;
}

export interface GameStats {
  wavesCompleted: number;
  enemiesSoothed: number;
  budgetEarned: number;
  budgetSpent: number;
  sanityRemaining: number;
  maxSanity: number;
  miraclesCast: number;
  interestPaid: number;
  walkersGreeted: number;
  walkersSaved: number;
  dilemmasResolved: number;
  bossDefeated: boolean;
  elapsedSeconds: number;
}

export type SoundEventType =
  | 'build'
  | 'upgrade'
  | 'sell'
  | 'shot'
  | 'soothe'
  | 'walker_greet'
  | 'burnout'
  | 'miracle'
  | 'wave_start'
  | 'wave_clear'
  | 'boss_spawn'
  | 'sanity_hit'
  | 'dilemma'
  | 'victory'
  | 'burnout_end';

export interface ChaosModifierSnapshot {
  id: string;
  icon: string;
  name: string;
  description: string;
}

export interface GameSnapshot {
  phase: GamePhase;
  language: Language;
  artStyle: ArtStyleId;
  comedyMode: ComedyMode;
  stageId: string;
  stageNumber: number;
  stageName: string;
  stageDateLabel: string;
  unlockedStageNumber: number;
  clearedStageIds: string[];
  reviewerUnlockAll: boolean;
  hasNextStage: boolean;
  endlessMode: boolean;
  endlessYear: number;
  bestEndlessWave: number;
  activeModifier: ChaosModifierSnapshot | null;
  budget: number;
  sanity: number;
  maxSanity: number;
  spirit: number;
  maxSpirit: number;
  creditDebt: number;
  maxCreditDebt: number;
  interestRate: number;
  wave: number;
  totalWaves: number;
  waveActive: boolean;
  waveTitle: string;
  waveCountdown: number;
  enemiesRemaining: number;
  activeWalkersCount: number;
  paused: boolean;
  speed: GameSpeed;
  silentNightActive: boolean;
  nextWaveFireRateBoost: number;
  activeWaveFireRateBoost: number;
  selectedBuildType: TowerType | null;
  selectedTower: TowerInstance | null;
  selectedUnit: SelectedUnitSnapshot | null;
  hoveredPadIndex: number | null;
  miracles: MiracleState[];
  activeDilemma: DilemmaCardDef | null;
  activeBanner: {
    text: string;
    tone: 'info' | 'boss' | 'warm';
  } | null;
  bossState: {
    name: string;
    hp: number;
    maxHp: number;
  } | null;
  midnightCountdown: number | null;
  isFinalCampaignStage: boolean;
  stats: GameStats;
  sellRefundRatio: number;
  pepTalkCost: number;
  canSendEarly: boolean;
  earlyWaveBonus: number;
}
