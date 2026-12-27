import type { LocalizedText } from '../i18n/types';
import type { EnemyType, WalkerType, WaveDef } from '../types/game';

export type ChaosModifierId =
  | 'inflation_surge'
  | 'caffeine_rush'
  | 'social_exhaustion'
  | 'black_ice'
  | 'double_walkers'
  | 'miracle_surge'
  | 'tinsel_armor'
  | 'boss_reunion';

export interface ChaosModifierDef {
  id: ChaosModifierId;
  icon: string;
  name: LocalizedText;
  description: LocalizedText;
  enemySpeedMult?: number;
  enemyHpMult?: number;
  towerRateMult?: number;
  towerRangeMult?: number;
  batteryDrainMult?: number;
  rewardMult?: number;
  extraInterestRate?: number;
  slowBonusMult?: number;
  extraSlowResist?: number;
  extraWalker?: boolean;
  miracleCdMult?: number;
  bonusWaveSpirit?: number;
  bonusKillSpirit?: number;
}

export const CHAOS_MODIFIERS: ChaosModifierDef[] = [
  {
    id: 'inflation_surge',
    icon: '📈',
    name: { en: 'Festive Inflation', hu: 'Ünnepi Infláció' },
    description: {
      en: '+25%€ enemy loot, +5% Credit Card interest.',
      hu: '+25%€ ellenségjutalom, +5% hitelkártya-kamat.',
    },
    rewardMult: 1.25,
    extraInterestRate: 0.05,
  },
  {
    id: 'caffeine_rush',
    icon: '☕',
    name: { en: 'Espresso Eggnog', hu: 'Eszpresszós Tojáslikőr' },
    description: {
      en: 'Enemies +20% speed, towers +15% fire rate.',
      hu: 'Ellenségek +20% gyorsabbak, tornyok +15% tempó.',
    },
    enemySpeedMult: 1.2,
    towerRateMult: 1.15,
  },
  {
    id: 'social_exhaustion',
    icon: '🔋',
    name: { en: 'Peak Family Small-Talk', hu: 'Csúcs Családi Csevegés' },
    description: {
      en: 'Tower battery drains +35% faster, +5✨ Spirit/wave.',
      hu: 'Torony akksi +35%-kal gyorsabban merül, +5✨ Varázs/hullám.',
    },
    batteryDrainMult: 1.35,
    bonusWaveSpirit: 5,
  },
  {
    id: 'black_ice',
    icon: '🧊',
    name: { en: 'Black Ice Sidewalks', hu: 'Jeges Járdák' },
    description: {
      en: 'Slows are 25% stronger, enemies +20% HP.',
      hu: 'Lassítás 25%-kal erősebb, ellenségek +20% HP.',
    },
    slowBonusMult: 1.25,
    enemyHpMult: 1.2,
  },
  {
    id: 'double_walkers',
    icon: '🎁',
    name: { en: 'Holiday Generosity', hu: 'Ünnepi Nagylelkűség' },
    description: {
      en: 'Extra Friendly Walker every wave, enemies +25% HP.',
      hu: 'Extra Barátságos Járókelő minden hullámban, ellenségek +25% HP.',
    },
    extraWalker: true,
    enemyHpMult: 1.25,
  },
  {
    id: 'miracle_surge',
    icon: '🌌',
    name: { en: 'Northern Lights', hu: 'Sarki Fény' },
    description: {
      en: 'Miracle CDs recover 40% faster & +2✨ Spirit/kill.',
      hu: 'Csodák 40%-kal gyorsabban töltenek, +2✨ Varázs/ellenség.',
    },
    miracleCdMult: 1.4,
    bonusKillSpirit: 2,
  },
  {
    id: 'tinsel_armor',
    icon: '🛡️',
    name: { en: 'Extra Bubble Wrap', hu: 'Extra Buborékfólia' },
    description: {
      en: 'Enemies +20% Slow Resist, towers +12% range.',
      hu: 'Ellenségek +20% lassítás-ellenállás, tornyok +12% hatótáv.',
    },
    extraSlowResist: 0.2,
    towerRangeMult: 1.12,
  },
  {
    id: 'boss_reunion',
    icon: '🎉',
    name: { en: 'Holiday Rush Hour', hu: 'Ünnepi Csúcsforgalom' },
    description: {
      en: 'Enemies +15% speed & HP, +35%€ enemy loot!',
      hu: 'Ellenségek +15% sebesség és HP, +35%€ jutalom!',
    },
    enemySpeedMult: 1.15,
    enemyHpMult: 1.15,
    rewardMult: 1.35,
  },
];

const REGULAR_POOL_FAST: EnemyType[] = [
  'feral_cart',
  'coal_imp',
  'burnt_cookie',
  'champagne_cork',
  'cracked_bejgli',
];

const REGULAR_POOL_MID: EnemyType[] = [
  'early_shopper',
  'selfie_tourist',
  'overpriced_gluhwein',
  'smalltalk_coworker',
  'tangled_garland',
  'calendar_fog',
];

const REGULAR_POOL_TANK: EnemyType[] = [
  'coupon_karen',
  'secret_santa_mug',
  'tangled_parcel',
  'nosy_relative',
  'cold_halaszle',
  'couch_leftover',
];

const BOSS_POOL: EnemyType[] = [
  'pop_diva_boss',
  'wooden_spoon_boss',
  'krampus_boss',
  'hr_karaoke_boss',
  'flatpack_boss',
  'kitchen_critic_boss',
  'tilting_tree_boss',
  'family_debate_boss',
  'twixmas_void_boss',
  'midnight_clock_boss',
];

const WALKER_POOL: WalkerType[] = [
  'stray_puppy',
  'carolers',
  'grandma_bejgli',
  'mikulas_helper',
  'chimney_sweep',
];

export function pickNextChaosModifier(currentId?: ChaosModifierId): ChaosModifierDef {
  const pool = currentId
    ? CHAOS_MODIFIERS.filter((m) => m.id !== currentId)
    : CHAOS_MODIFIERS;
  return pool[Math.floor(Math.random() * pool.length)] ?? CHAOS_MODIFIERS[0];
}

export function generateEndlessWave(
  waveNumber: number,
  endlessIndex: number,
  endlessYear: number,
  modifier: ChaosModifierDef,
  directStart: boolean,
): WaveDef {
  const step = Math.max(1, endlessIndex);
  const baseScale = directStart
    ? 0.92 * Math.pow(1.13, step - 1)
    : 1.95 * Math.pow(1.11, step - 1);
  const hpMul = Number((baseScale * (modifier.enemyHpMult ?? 1)).toFixed(2));

  const fastType = REGULAR_POOL_FAST[(step * 2) % REGULAR_POOL_FAST.length];
  const midType = REGULAR_POOL_MID[(step * 3 + 1) % REGULAR_POOL_MID.length];
  const tankType = REGULAR_POOL_TANK[(step + 2) % REGULAR_POOL_TANK.length];
  const isBossWave = waveNumber % 5 === 0;

  const groups: WaveDef['groups'] = [
    {
      enemyType: midType,
      count: Math.min(24, 7 + Math.floor(step * 0.7)),
      interval: Math.max(0.45, 0.95 - step * 0.015),
      delay: 0.2,
      hpScale: hpMul,
    },
    {
      enemyType: fastType,
      count: Math.min(28, 8 + Math.floor(step * 0.8)),
      interval: Math.max(0.36, 0.7 - step * 0.012),
      delay: 2.2,
      hpScale: Number((hpMul * 0.95).toFixed(2)),
    },
    {
      enemyType: tankType,
      count: Math.min(12, 2 + Math.floor(step * 0.45)),
      interval: Math.max(1.1, 1.95 - step * 0.025),
      delay: 3.4,
      hpScale: Number((hpMul * 1.05).toFixed(2)),
    },
  ];

  let bossIntro: WaveDef['bossIntro'];
  if (isBossWave) {
    const bossIdx = Math.floor(waveNumber / 5 - 1) % BOSS_POOL.length;
    const bossType = BOSS_POOL[(bossIdx + BOSS_POOL.length) % BOSS_POOL.length];
    const bossScale = Number(
      ((directStart ? 0.52 : 0.95) * Math.pow(1.1, Math.max(0, Math.floor(step / 5))) * (modifier.enemyHpMult ?? 1)).toFixed(2),
    );
    groups.push({
      enemyType: bossType,
      count: 1,
      interval: 1.0,
      delay: 2.8,
      hpScale: bossScale,
    });
    bossIntro = {
      sitcom: {
        en: [`YEAR ${endlessYear} REUNION: A Holiday Boss crashed Wave ${waveNumber}!`],
        hu: [`${endlessYear}. ÉV TALÁLKOZÓ: Egy ünnepi főnök berobbant a ${waveNumber}. hullámba!`],
      },
      spicy: {
        en: [`Endless Boss Wave ${waveNumber}! Chaos Modifier active: ${modifier.name.en}.`],
        hu: [`Végtelen Főnök Hullám ${waveNumber}! Aktív káosz: ${modifier.name.hu}.`],
      },
      absurdist: {
        en: [`ENCORE BOSS! The calendar refuses to turn past January 1st!`],
        hu: [`RÁADÁS FŐNÖK! A naptár nem hajlandó átlapozni január 1-jén!`],
      },
    };
  }

  const walkers: WaveDef['walkers'] = [];
  if (modifier.extraWalker || step % 2 === 0) {
    walkers.push({
      walkerType: WALKER_POOL[step % WALKER_POOL.length],
      delay: 2.1,
    });
  }
  if (modifier.extraWalker && step % 2 === 0) {
    walkers.push({
      walkerType: WALKER_POOL[(step + 2) % WALKER_POOL.length],
      delay: 5.0,
    });
  }

  return {
    waveNumber,
    title: {
      en: `Year ${endlessYear} · Wave ${waveNumber}${isBossWave ? ' (Boss!)' : ''}`,
      hu: `${endlessYear}. év · ${waveNumber}. hullám${isBossWave ? ' (Főnök!)' : ''}`,
    },
    rewardBonus: Math.min(180, (isBossWave ? 95 : 42) + step * 3),
    groups,
    walkers: walkers.length > 0 ? walkers : undefined,
    bossIntro,
  };
}
