import type { Language, LocalizedComedyLines, LocalizedText } from '../i18n/types';
import type { ComedyMode } from '../types/game';

export interface ComedyModeMeta {
  id: ComedyMode;
  label: LocalizedText;
  badge: LocalizedText;
  tagline: LocalizedText;
  sample: LocalizedText;
  accent: string;
}

export const COMEDY_MODES: ComedyModeMeta[] = [
  {
    id: 'sitcom',
    label: { en: 'Cozy Sitcom Satire', hu: 'Kényelmes Szitkom Szatíra' },
    badge: { en: 'Warm & Cheeky', hu: 'Meleg és Csípős' },
    tagline: {
      en: 'Relatable family roasts, tangled lights, and genuinely sweet payoffs.',
      hu: 'Ismerős családi poénok, gubancos fények és valóban szívmelengető pillanatok.',
    },
    sample: {
      en: '"November 2nd? The pumpkins aren’t even cold yet!"',
      hu: '„November 2.? Még a sütőtökök sem hűltek ki!”',
    },
    accent: '#c85a32',
  },
  {
    id: 'spicy',
    label: { en: 'Spicy Adult Reality', hu: 'Csípős Felnőtt Valóság' },
    badge: { en: 'Dry & Relatable', hu: 'Száraz és Találó' },
    tagline: {
      en: 'Burnout, credit-card panic, mandatory fun, and hard-earned peace.',
      hu: 'Kiégés, hitelkártya-pánik, kötelező jókedv és nehezen kiharcolt béke.',
    },
    sample: {
      en: '"My inbox says Happy Holidays. My soul says out-of-office until 2028."',
      hu: '„Az emailem boldog ünnepeket kíván. A lelkem 2028-ig szabadságon van.”',
    },
    accent: '#9b2c3b',
  },
  {
    id: 'absurdist',
    label: { en: 'Absurdist Holiday Chaos', hu: 'Abszurd Ünnepi Káosz' },
    badge: { en: 'Unhinged Cute', hu: 'Észvesztően Cuki' },
    tagline: {
      en: 'Sentient carts, weaponized bejgli, and cosmic Mariah defrosting.',
      hu: 'Öntudatos bevásárlókocsik, fegyveres bejgli és kozmikus popdíva-olvadás.',
    },
    sample: {
      en: '"ALERT: The mall speakers have achieved musical sentience."',
      hu: '„RIADÓ: A pláza hangszórói zenei öntudatra ébredtek.”',
    },
    accent: '#4a55a2',
  },
];

export function pickLine(
  mode: ComedyMode,
  lines: LocalizedComedyLines,
  lang: Language = 'en',
  seed?: number,
): string {
  const pool = lines[mode][lang];
  if (pool.length === 0) return '';
  if (seed !== undefined) {
    return pool[Math.abs(Math.floor(seed)) % pool.length];
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

export const VICTORY_COPY: LocalizedComedyLines = {
  sitcom: {
    en: [
      'You survived the premature mall! The tinsel is back in its box… until December 1st. Go sip a warm Forralt Bor.',
      'The parking lot is quiet, the fairy lights are untangled (mostly), and your sanity made it home in one piece.',
    ],
    hu: [
      'Túlélted a korai plázát! A girland visszakerült a dobozba… december 1-jéig. Dőlj hátra egy meleg forralt borral!',
      'Csendes a parkoló, a fényfüzér majdnem ki van bogozva, és a józan eszed is egyben hazaért.',
    ],
  },
  spicy: {
    en: [
      'Miracle achieved: you left the mall without buying a €40 singing reindeer or texting your ex in the parking lot.',
      'Stage 1 cleared. Your wallet is still sweating, but your nervous system has been granted a 48-hour truce.',
    ],
    hu: [
      'Valódi csoda: úgy távoztál a plázából, hogy nem vettél 15 ezerért éneklő rénszarvast, és nem írtál az exednek sem.',
      '1. pálya kipipálva. A pénztárcád még izzad, de az idegrendszered kapott 48 óra tűzszünetet.',
    ],
  },
  absurdist: {
    en: [
      'The Pop Diva has returned to her cryogenic snowglobe! The shopping carts bow respectfully and roll themselves to the corral.',
      'VICTORY! Granny’s bejgli achieved structural density previously seen only in neutron stars.',
    ],
    hu: [
      'A Popdíva visszatért a kriogén hógömbjébe! A bevásárlókocsik tisztelettel meghajolnak és maguktól beállnak a helyükre.',
      'GYŐZELEM! Nagyi bejglije elérte a neutroncsillagokra jellemző sűrűséget.',
    ],
  },
};

export const BURNOUT_COPY: LocalizedComedyLines = {
  sitcom: {
    en: [
      'You hid in the bathroom next to the spare wrapping paper. Deep breath—there’s always another slice of bejgli.',
      'The mall jingle won this round. Grab a cozy blanket, adjust your towers, and give November a polite rematch.',
    ],
    hu: [
      'Bemenekültél a fürdőszobába a tartalék csomagolópapír mellé. Mély levegő — mindig marad még egy szelet bejgli!',
      'Most a plázazene nyert. Húzz magadra egy takarót, állítsd át a tornyokat, és kérj udvarias visszavágót Novembertől.',
    ],
  },
  spicy: {
    en: [
      'Social battery critically depleted. You agreed to host both sides of the family *and* bring homemade pastries.',
      'Burnout achieved. Your brain is now playing a 10-hour loop of sleigh bells while checking your bank app.',
    ],
    hu: [
      'Szociális akksi 0%. Beleegyeztél, hogy mindkét család fele nálad vacsorázik, és még sütsz is házi bejglit.',
      'Kiégés teljesítve. Az agyad most 10 órás csilingelő loopot játszik, miközben a banki appot frissítgeted.',
    ],
  },
  absurdist: {
    en: [
      'A rogue shopping cart parked itself on your sofa and declared itself Lord of the Scented Candles.',
      'The Pop Diva hit a high note so bright it turned your gingerbread house into disco dust. Retry!',
    ],
    hu: [
      'Egy elszabadult bevásárlókocsi beparkolt a kanapédra, és kikiáltotta magát az Illatgyertyák Urának.',
      'A Popdíva olyan magas hangot fogott, hogy a mézeskalács-házad diszkóporrá változott. Újra!',
    ],
  },
};

export const WAVE_START_BANNERS: LocalizedComedyLines = {
  sitcom: {
    en: [
      'Storefront alert: more early-holiday shoppers incoming!',
      'Brace the ovens—someone put glitter on the parking lot!',
      'Keep it cozy, keep it steady!',
    ],
    hu: [
      'Kirakatriadó: újabb korai karácsonyi vásárlók közelednek!',
      'Készítsétek a sütőt — valaki csillámport szórt a parkolóra!',
      'Csak nyugisan, meleg szívvel!',
    ],
  },
  spicy: {
    en: [
      'Another wave of "just one quick errand." Sure.',
      'Reminder: retail therapy is not tax-deductible.',
      'Deep breaths. You are not responsible for their coupon drama.',
    ],
    hu: [
      'Újabb hullám „csak egy gyors körre ugrok be” típusú emberből. Persze.',
      'Emlékeztető: a plázaterápia nem írható le adóalapként.',
      'Mély levegő. Nem a te hibád, ha lejárt a kuponjuk.',
    ],
  },
  absurdist: {
    en: [
      'The tinsel fog thickens! Deploy emergency pastries!',
      'Warning: elevated levels of aggressive whistling detected!',
      'Sleigh-bell telemetry is off the charts!',
    ],
    hu: [
      'Sűrűsödik a csillámköd! Vészhelyzeti bejgli bevetésre kész!',
      'Figyelem: kritikus szintű agresszív fütyörészés észlelhető!',
      'A csengő-telemetria kiakasztotta a műszert!',
    ],
  },
};
