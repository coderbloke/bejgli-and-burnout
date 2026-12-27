import type { MiracleDef, MiracleType } from '../types/game';

export const MIRACLE_ORDER: MiracleType[] = [
  'unexpected_hug',
  'silent_night',
  'secret_santa',
  'szilveszter_fireworks',
];

export const MIRACLE_DEFS: Record<MiracleType, MiracleDef> = {
  unexpected_hug: {
    type: 'unexpected_hug',
    hotkey: 'Q',
    icon: '🤗',
    name: { en: 'Unexpected Hug', hu: 'Váratlan Ölelés' },
    description: {
      en: '+3 Sanity & +50% Social Battery to all towers',
      hu: '+3 Józan Ész és +50% Akksi minden toronynak',
    },
    cost: 35,
    cooldown: 20,
    accent: '#e07a5f',
  },
  silent_night: {
    type: 'silent_night',
    hotkey: 'W',
    icon: '❄️',
    name: { en: 'Silent Night', hu: 'Csendes Éj' },
    description: {
      en: 'Freeze ALL stressors & silence boss aura (4.5s)',
      hu: 'Mindenki megfagy és a főnök aura elhallgat (4.5 mp)',
    },
    cost: 45,
    cooldown: 25,
    accent: '#4ea8de',
  },
  secret_santa: {
    type: 'secret_santa',
    hotkey: 'E',
    icon: '🎁',
    name: { en: 'Secret Santa Jackpot', hu: 'Titkos Mikulás Jackpot' },
    description: {
      en: '+115€ Budget & forgives 25€ card debt',
      hu: '+115€ Büdzsé és elenged 25€ tartozást',
    },
    cost: 40,
    cooldown: 28,
    accent: '#2d6a4f',
  },
  szilveszter_fireworks: {
    type: 'szilveszter_fireworks',
    hotkey: 'R',
    icon: '🎆',
    name: { en: 'Szilveszter Fireworks', hu: 'Szilveszteri Tűzijáték' },
    description: {
      en: '180 global dmg (360 vs Boss) + 1.5s stun!',
      hu: '180 globális sebzés (360 főnök ellen) + 1.5 mp bénítás!',
    },
    cost: 65,
    cooldown: 32,
    accent: '#9b2c3b',
  },
};
