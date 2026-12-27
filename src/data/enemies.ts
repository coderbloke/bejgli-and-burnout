import type { EnemyDef, EnemyType } from '../types/game';

export const ENEMY_DEFS: Record<EnemyType, EnemyDef> = {
  feral_cart: {
    type: 'feral_cart',
    name: { en: 'Feral Black Friday Cart', hu: 'Elvadult Black Friday Kocsi' },
    maxHp: 58,
    speed: 96,
    reward: 8,
    sanityDamage: 1,
    spiritReward: 1,
    radius: 14,
    quips: {
      sitcom: {
        en: ['*SQUEEEAK*', 'Wait for me!', 'Broken wheel!'],
        hu: ['*NYIIÍK*', 'Várjatok!', 'Rossz a kerék!'],
      },
      spicy: {
        en: ['40% off nothing!', 'No brakes!', 'Impulse buy!'],
        hu: ['40% semmiből!', 'Nincs fék!', 'Impulzusvétel!'],
      },
      absurdist: {
        en: ['HONK OF SAVINGS', 'FREE-RANGE METAL', 'NYOOOOM'],
        hu: ['AKCIÓ-DUDA', 'SZABADTARTÁSÚ FÉM', 'NYÚÚÚM'],
      },
    },
  },
  early_shopper: {
    type: 'early_shopper',
    name: { en: 'Panic-Buying Shopper', hu: 'Pánikvásárló' },
    maxHp: 118,
    speed: 64,
    reward: 12,
    sanityDamage: 1,
    spiritReward: 1,
    radius: 16,
    quips: {
      sitcom: {
        en: ['It’s Nov 2nd!', 'Last mug left!', 'Need more tape!'],
        hu: ['Már nov. 2.!', 'Utolsó bögre!', 'Kell még cellux!'],
      },
      spicy: {
        en: ['Put it on credit', 'Do I even like them?', 'Skip the queue'],
        hu: ['Mehet hitelre', 'Szeretem egyáltalán?', 'Kikerülöm a sort'],
      },
      absurdist: {
        en: ['GIFT TOWER TILT', 'SCENTED EMERGENCY', 'TINSEL GOBLIN'],
        hu: ['DŐL A TORONY', 'ILLATVÉSZHELYZET', 'BOÁTGOBLIN'],
      },
    },
  },
  coupon_karen: {
    type: 'coupon_karen',
    name: { en: 'Expired-Coupon Bargainer', hu: 'Lejárt Kuponos Alkudozó' },
    maxHp: 280,
    speed: 44,
    reward: 22,
    sanityDamage: 2,
    spiritReward: 2,
    radius: 19,
    quips: {
      sitcom: {
        en: ['Manager, please!', 'It says 2019!', 'Still valid!'],
        hu: ['A főnököt!', '2019-es, de jó!', 'Érvényes még!'],
      },
      spicy: {
        en: ['Read the fine print', 'I’ll wait all day', '1-star incoming'],
        hu: ['Apróbetűs rész!', 'Egész nap várok', '1 csillag jön'],
      },
      absurdist: {
        en: ['ANCIENT PARCHMENT', 'COUPON IMMORTAL', 'EXPIRED POWER'],
        hu: ['ŐSI TEKERCS', 'HALHATATLAN KUPON', 'LEJÁRT ERŐ'],
      },
    },
  },
  pop_diva_boss: {
    type: 'pop_diva_boss',
    name: {
      en: 'The Defrosting Christmas Pop Diva',
      hu: 'A Kiolvadó Karácsonyi Popdíva',
    },
    maxHp: 3200,
    speed: 34,
    reward: 180,
    sanityDamage: 5,
    spiritReward: 30,
    radius: 30,
    isBoss: true,
    speedAuraRadius: 145,
    speedAuraBonus: 0.35,
    quips: {
      sitcom: {
        en: ['I’m back, darling~', 'Hit the high note!', 'Snowflakes forever!'],
        hu: ['Visszatértem, drágám~', 'Magas hang jön!', 'Örök hópelyhek!'],
      },
      spicy: {
        en: ['Royalties rising…', 'Resistance is futile', 'Peak retail loop'],
        hu: ['Nő a jogdíj…', 'Felesleges küzdeni', 'Végtelen plázazene'],
      },
      absurdist: {
        en: ['THAWING: 100%', 'MAXIMUM WHISTLE NOTE', 'BOW TO JINGLE'],
        hu: ['OLVADÁS: 100%', 'MAX FÜTYI-REGISZTER', 'TÉRDRE A CSENGŐ ELŐTT'],
      },
    },
  },
};
