import type { ComedyLines, ComedyMode } from '../types/game';

export interface ComedyModeMeta {
  id: ComedyMode;
  label: string;
  badge: string;
  tagline: string;
  sample: string;
  accent: string;
}

export const COMEDY_MODES: ComedyModeMeta[] = [
  {
    id: 'sitcom',
    label: 'Cozy Sitcom Satire',
    badge: 'Warm & Cheeky',
    tagline: 'Relatable family roasts, tangled lights, and genuinely sweet payoffs.',
    sample: '"November 2nd? The pumpkins aren’t even cold yet!"',
    accent: '#c85a32',
  },
  {
    id: 'spicy',
    label: 'Spicy Adult Reality',
    badge: 'Dry & Relatable',
    tagline: 'Burnout, credit-card panic, mandatory fun, and hard-earned peace.',
    sample: '"My inbox says Happy Holidays. My soul says out-of-office until 2028."',
    accent: '#9b2c3b',
  },
  {
    id: 'absurdist',
    label: 'Absurdist Holiday Chaos',
    badge: 'Unhinged Cute',
    tagline: 'Sentient carts, weaponized bejgli, and cosmic Mariah defrosting.',
    sample: '"ALERT: The mall speakers have achieved musical sentience."',
    accent: '#4a55a2',
  },
];

export function pickLine(mode: ComedyMode, lines: ComedyLines, seed?: number): string {
  const pool = lines[mode];
  if (pool.length === 0) return '';
  if (seed !== undefined) {
    return pool[Math.abs(Math.floor(seed)) % pool.length];
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

export const VICTORY_COPY: ComedyLines = {
  sitcom: [
    'You survived the premature mall! The tinsel is back in its box… until December 1st. Go sip a warm Forralt Bor.',
    'The parking lot is quiet, the fairy lights are untangled (mostly), and your sanity made it home in one piece.',
  ],
  spicy: [
    'Miracle achieved: you left the mall without buying a €40 singing reindeer or texting your ex in the parking lot.',
    'Stage 1 cleared. Your wallet is still sweating, but your nervous system has been granted a 48-hour truce.',
  ],
  absurdist: [
    'The Pop Diva has returned to her cryogenic snowglobe! The shopping carts bow respectfully and roll themselves to the corral.',
    'VICTORY! Granny’s bejgli achieved structural density previously seen only in neutron stars.',
  ],
};

export const BURNOUT_COPY: ComedyLines = {
  sitcom: [
    'You hid in the bathroom next to the spare wrapping paper. Deep breath—there’s always another slice of bejgli.',
    'The mall jingle won this round. Grab a cozy blanket, adjust your towers, and give November a polite rematch.',
  ],
  spicy: [
    'Social battery critically depleted. You agreed to host both sides of the family *and* bring homemade pastries.',
    'Burnout achieved. Your brain is now playing a 10-hour loop of sleigh bells while checking your bank app.',
  ],
  absurdist: [
    'A rogue shopping cart parked itself on your sofa and declared itself Lord of the Scented Candles.',
    'The Pop Diva hit a high note so bright it turned your gingerbread house into disco dust. Retry!',
  ],
};

export const WAVE_START_BANNERS: ComedyLines = {
  sitcom: [
    'Storefront alert: more early-holiday shoppers incoming!',
    'Brace the ovens—someone put glitter on the parking lot!',
    'Keep it cozy, keep it steady!',
  ],
  spicy: [
    'Another wave of "just one quick errand." Sure.',
    'Reminder: retail therapy is not tax-deductible.',
    'Deep breaths. You are not responsible for their coupon drama.',
  ],
  absurdist: [
    'The tinsel fog thickens! Deploy emergency pastries!',
    'Warning: elevated levels of aggressive whistling detected!',
    'Sleigh-bell telemetry is off the charts!',
  ],
};
