import type { EnemyDef, EnemyType } from '../types/game';

export const ENEMY_DEFS: Record<EnemyType, EnemyDef> = {
  feral_cart: {
    type: 'feral_cart',
    name: 'Feral Black Friday Cart',
    maxHp: 58,
    speed: 96,
    reward: 8,
    sanityDamage: 1,
    radius: 14,
    quips: {
      sitcom: ['*SQUEEEAK*', 'Wait for me!', 'Broken wheel!'],
      spicy: ['40% off nothing!', 'No brakes!', 'Impulse buy!'],
      absurdist: ['HONK OF SAVINGS', 'FREE-RANGE METAL', 'NYOOOOM'],
    },
  },
  early_shopper: {
    type: 'early_shopper',
    name: 'Panic-Buying Shopper',
    maxHp: 118,
    speed: 64,
    reward: 12,
    sanityDamage: 1,
    radius: 16,
    quips: {
      sitcom: ['It’s Nov 2nd!', 'Last mug left!', 'Need more tape!'],
      spicy: ['Put it on credit', 'Do I even like them?', 'Skip the queue'],
      absurdist: ['GIFT TOWER TILT', 'SCENTED EMERGENCY', 'TINSEL GOBLIN'],
    },
  },
  coupon_karen: {
    type: 'coupon_karen',
    name: 'Expired-Coupon Bargainer',
    maxHp: 280,
    speed: 44,
    reward: 22,
    sanityDamage: 2,
    radius: 19,
    quips: {
      sitcom: ['Manager, please!', 'It says 2019!', 'Still valid!'],
      spicy: ['Read the fine print', 'I’ll wait all day', '1-star incoming'],
      absurdist: ['ANCIENT PARCHMENT', 'COUPON IMMORTAL', 'EXPIRED POWER'],
    },
  },
  pop_diva_boss: {
    type: 'pop_diva_boss',
    name: 'The Defrosting Christmas Pop Diva',
    maxHp: 3200,
    speed: 34,
    reward: 180,
    sanityDamage: 5,
    radius: 30,
    isBoss: true,
    speedAuraRadius: 145,
    speedAuraBonus: 0.35,
    quips: {
      sitcom: ['I’m back, darling~', 'Hit the high note!', 'Snowflakes forever!'],
      spicy: ['Royalties rising…', 'Resistance is futile', 'Peak retail loop'],
      absurdist: ['THAWING: 100%', 'MAXIMUM WHISTLE NOTE', 'BOW TO JINGLE'],
    },
  },
};
