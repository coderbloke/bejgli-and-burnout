import type { StageDef } from '../types/game';

export const STAGE_1: StageDef = {
  id: 'premature_mall',
  stageNumber: 1,
  dateLabel: { en: 'Early November', hu: 'November eleje' },
  name: {
    en: 'Premature Mall & Black Friday Lot',
    hu: 'Korai Pláza és Black Friday Parkoló',
  },
  subtitle: {
    en: 'Defend your Cozy Home Sanctuary before the decorations even know Halloween ended.',
    hu: 'Védd meg az Otthoni Menedéket, mielőtt a díszek rájönnek, hogy alig múlt el október.',
  },
  startingBudget: 230,
  startingSanity: 20,
  startingSpirit: 20,
  path: [
    { x: -30, y: 120 },
    { x: 185, y: 120 },
    { x: 255, y: 140 },
    { x: 270, y: 200 },
    { x: 270, y: 315 },
    { x: 250, y: 375 },
    { x: 185, y: 395 },
    { x: 125, y: 415 },
    { x: 115, y: 485 },
    { x: 165, y: 525 },
    { x: 440, y: 525 },
    { x: 500, y: 485 },
    { x: 510, y: 210 },
    { x: 545, y: 145 },
    { x: 640, y: 140 },
    { x: 700, y: 180 },
    { x: 705, y: 345 },
    { x: 745, y: 405 },
    { x: 865, y: 405 },
    { x: 965, y: 405 },
  ],
  buildPads: [
    { x: 115, y: 200 },
    { x: 195, y: 200 },
    { x: 185, y: 305 },
    { x: 350, y: 195 },
    { x: 355, y: 310 },
    { x: 345, y: 440 },
    { x: 255, y: 455 },
    { x: 430, y: 435 },
    { x: 425, y: 280 },
    { x: 595, y: 245 },
    { x: 595, y: 355 },
    { x: 600, y: 470 },
    { x: 790, y: 220 },
    { x: 795, y: 315 },
  ],
  waves: [
    {
      waveNumber: 1,
      title: { en: 'The Very First Wreath', hu: 'Az Első Korai Koszorú' },
      rewardBonus: 22,
      groups: [
        { enemyType: 'early_shopper', count: 6, interval: 1.35, delay: 0.2, hpScale: 0.85 },
      ],
    },
    {
      waveNumber: 2,
      title: { en: 'Loose Shopping Carts', hu: 'Elszabadult Bevásárlókocsik' },
      rewardBonus: 24,
      groups: [
        { enemyType: 'feral_cart', count: 8, interval: 0.85, delay: 0.2, hpScale: 0.9 },
      ],
      walkers: [{ walkerType: 'stray_puppy', delay: 2.2 }],
    },
    {
      waveNumber: 3,
      title: { en: 'Just One Quick Errand', hu: 'Csak Egy Gyors Kör' },
      rewardBonus: 26,
      groups: [
        { enemyType: 'early_shopper', count: 6, interval: 1.15, delay: 0.2 },
        { enemyType: 'feral_cart', count: 5, interval: 0.8, delay: 3.0 },
      ],
    },
    {
      waveNumber: 4,
      title: { en: 'Coupon Binder Appears', hu: 'Felbukkan a Kuponos Mappa' },
      rewardBonus: 30,
      groups: [
        { enemyType: 'coupon_karen', count: 2, interval: 2.8, delay: 0.5 },
        { enemyType: 'early_shopper', count: 6, interval: 1.05, delay: 1.5 },
      ],
      walkers: [{ walkerType: 'grandma_bejgli', delay: 2.8 }],
    },
    {
      waveNumber: 5,
      title: { en: 'Scented Candle Surge', hu: 'Illatgyertya-roham' },
      rewardBonus: 34,
      groups: [
        { enemyType: 'feral_cart', count: 12, interval: 0.68, delay: 0.2, hpScale: 1.08 },
        { enemyType: 'coupon_karen', count: 2, interval: 2.5, delay: 3.5, hpScale: 1.08 },
      ],
    },
    {
      waveNumber: 6,
      title: { en: 'Escalator Traffic Jam', hu: 'Mozgólépcső Dugó' },
      rewardBonus: 36,
      groups: [
        { enemyType: 'early_shopper', count: 10, interval: 0.95, delay: 0.2, hpScale: 1.18 },
        { enemyType: 'coupon_karen', count: 3, interval: 2.2, delay: 2.5, hpScale: 1.15 },
      ],
      walkers: [{ walkerType: 'carolers', delay: 2.0 }],
    },
    {
      waveNumber: 7,
      title: { en: 'Parking Spot Duel', hu: 'Parkolóhely-párbaj' },
      rewardBonus: 40,
      groups: [
        { enemyType: 'feral_cart', count: 14, interval: 0.56, delay: 0.2, hpScale: 1.25 },
        { enemyType: 'early_shopper', count: 8, interval: 0.9, delay: 2.2, hpScale: 1.25 },
      ],
    },
    {
      waveNumber: 8,
      title: { en: 'Expired 2019 Flyers', hu: '2019-es Lejárt Szórólapok' },
      rewardBonus: 44,
      groups: [
        { enemyType: 'coupon_karen', count: 5, interval: 2.0, delay: 0.3, hpScale: 1.3 },
        { enemyType: 'feral_cart', count: 10, interval: 0.65, delay: 3.0, hpScale: 1.3 },
      ],
      walkers: [{ walkerType: 'mikulas_helper', delay: 2.4 }],
    },
    {
      waveNumber: 9,
      title: { en: 'Midnight Doorbuster Rehearsal', hu: 'Éjféli Kapunyitás Főpróba' },
      rewardBonus: 48,
      groups: [
        { enemyType: 'early_shopper', count: 14, interval: 0.72, delay: 0.2, hpScale: 1.42 },
        { enemyType: 'feral_cart', count: 12, interval: 0.5, delay: 4.0, hpScale: 1.42 },
      ],
    },
    {
      waveNumber: 10,
      title: { en: 'Manager Called Twice', hu: 'Kétszer Hívták a Főnököt' },
      rewardBonus: 52,
      groups: [
        { enemyType: 'coupon_karen', count: 6, interval: 1.75, delay: 0.2, hpScale: 1.5 },
        { enemyType: 'early_shopper', count: 10, interval: 0.75, delay: 2.0, hpScale: 1.52 },
      ],
      walkers: [{ walkerType: 'chimney_sweep', delay: 2.0 }],
    },
    {
      waveNumber: 11,
      title: { en: 'Feral Cart Stampede', hu: 'Bevásárlókocsi Csorda' },
      rewardBonus: 56,
      groups: [
        { enemyType: 'feral_cart', count: 22, interval: 0.42, delay: 0.2, hpScale: 1.6 },
        { enemyType: 'coupon_karen', count: 4, interval: 1.9, delay: 2.8, hpScale: 1.6 },
      ],
    },
    {
      waveNumber: 12,
      title: { en: 'Speakers Warm Up… Uh Oh', hu: 'Bemelegítenek a Hangszórók…' },
      rewardBonus: 60,
      groups: [
        { enemyType: 'early_shopper', count: 16, interval: 0.64, delay: 0.2, hpScale: 1.72 },
        { enemyType: 'coupon_karen', count: 6, interval: 1.65, delay: 1.8, hpScale: 1.72 },
      ],
      walkers: [{ walkerType: 'stray_puppy', delay: 1.6 }, { walkerType: 'carolers', delay: 5.5 }],
    },
    {
      waveNumber: 13,
      title: { en: 'Black Friday Eve Madness', hu: 'Black Friday Előesti Őrület' },
      rewardBonus: 65,
      groups: [
        { enemyType: 'feral_cart', count: 18, interval: 0.45, delay: 0.2, hpScale: 1.85 },
        { enemyType: 'early_shopper', count: 12, interval: 0.65, delay: 2.2, hpScale: 1.85 },
        { enemyType: 'coupon_karen', count: 5, interval: 1.6, delay: 4.5, hpScale: 1.85 },
      ],
    },
    {
      waveNumber: 14,
      title: { en: 'Ice Cracking in the Lobby', hu: 'Reped a Jég az Előtérben' },
      rewardBonus: 72,
      groups: [
        { enemyType: 'coupon_karen', count: 8, interval: 1.4, delay: 0.2, hpScale: 2.0 },
        { enemyType: 'feral_cart', count: 16, interval: 0.42, delay: 2.0, hpScale: 1.95 },
      ],
      walkers: [{ walkerType: 'grandma_bejgli', delay: 2.2 }],
    },
    {
      waveNumber: 15,
      title: { en: 'BOSS: The Great Defrosting!', hu: 'FŐNÖK: A Nagy Kiolvadás!' },
      rewardBonus: 120,
      groups: [
        { enemyType: 'early_shopper', count: 8, interval: 0.85, delay: 0.2, hpScale: 1.9 },
        { enemyType: 'pop_diva_boss', count: 1, interval: 1.0, delay: 2.5, hpScale: 1.0 },
        { enemyType: 'feral_cart', count: 14, interval: 0.55, delay: 4.0, hpScale: 1.85 },
        { enemyType: 'coupon_karen', count: 4, interval: 2.0, delay: 6.5, hpScale: 1.95 },
      ],
      walkers: [{ walkerType: 'chimney_sweep', delay: 3.5 }],
      bossIntro: {
        sitcom: {
          en: ['Uh oh… the first piano note just echoed across the parking lot!'],
          hu: ['Jaj ne… az első zongorahang végigvisszhangzott a parkolón!'],
        },
        spicy: {
          en: ['WARNING: The Defrosting Christmas Pop Diva has entered the budget.'],
          hu: ['RIADÓ: A Kiolvadó Karácsonyi Popdíva belépett a költségvetésedbe.'],
        },
        absurdist: {
          en: ['DEFROSTING COMPLETE! She boosts nearby shoppers with pure earworm energy!'],
          hu: ['KIOLVADÁS KÉSZ! Tiszta dallamtapadás-energiával gyorsítja a közelieket!'],
        },
      },
    },
  ],
};

export const LOGICAL_WIDTH = 960;
export const LOGICAL_HEIGHT = 600;
export const PAD_RADIUS = 26;
