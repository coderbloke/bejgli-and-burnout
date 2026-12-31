import type { ComedyMode } from '../types/game';
import type { Language, LocalizedComedyLines, LocalizedText } from './types';

export const LANG_STORAGE_KEY = 'bejgli_lang';

export function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'hu') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function saveLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
}

export function loc(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export function pickLocalizedLine(
  mode: ComedyMode,
  lang: Language,
  bank: LocalizedComedyLines,
  seed?: number,
): string {
  const pool = bank[mode][lang];
  if (pool.length === 0) return '';
  if (seed !== undefined) {
    return pool[Math.abs(Math.floor(seed)) % pool.length];
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

export const UI_STRINGS = {
  gameTitle: { en: 'Bejgli & Burnout', hu: 'Bejgli és Kiégés' },
  gameSubtitleName: { en: 'Holiday Defense', hu: 'Ünnepi Toronyvédelem' },
  titleSub: {
    en: 'Guard your Cozy Home Sanctuary from feral Black Friday carts, coupon drama, and the defrosting Christmas Pop Diva. Greet cute friendly walkers and navigate 22 Holiday Dilemmas!',
    hu: 'Védd meg az Otthoni Menedékedet az elvadult Black Friday kocsiktól, a kupondrámától és a kiolvadó karácsonyi popdívától. Köszöntsd a cuki járókelőket, és döntsd el a 22 Ünnepi Dilemmát!',
  },
  pickComedyMode: {
    en: 'Pick Your Comedy Mode (switchable anytime)',
    hu: 'Válassz humorstílust (bármikor váltható)',
  },
  startStageBtn: {
    en: 'Start Stage 1: Premature Mall →',
    hu: '1. pálya indítása: Korai Pláza →',
  },
  howtoTowers: {
    en: '8 Towers + Tier-3 Branches',
    hu: '8 Torony + 3. szintű ágak',
  },
  howtoBattery: {
    en: 'Social Battery & Credit Card',
    hu: 'Szociális Akksi és Hitelkártya',
  },
  howtoCredit: {
    en: '5 Friendly Cute Walkers',
    hu: '5 Cuki Barátságos Járókelő',
  },
  howtoMiracles: {
    en: '22 Holiday Dilemma Cards',
    hu: '22 Ünnepi Dilemma Kártya',
  },
  backToTitle: { en: '← Title', hu: '← Főmenü' },
  budgetTitle: { en: 'Holiday Budget', hu: 'Ünnepi Büdzsé' },
  sanityTitle: { en: 'Remaining Sanity', hu: 'Maradék Józan Ész' },
  spiritTitle: {
    en: 'Holiday Spirit (fuels Q/W/E/R Miracles)',
    hu: 'Ünnepi Varázs (Q/W/E/R Csodákhoz)',
  },
  creditBtn: { en: 'Card', hu: 'Kártya' },
  waveLabel: { en: 'Wave', hu: 'Hullám' },
  readyLot: { en: 'Ready in the Parking Lot', hu: 'Rajtra kész a parkolóban' },
  pause: { en: 'Pause', hu: 'Szünet' },
  resume: { en: 'Resume', hu: 'Folytat' },
  sendWave1: { en: 'Send Wave 1', hu: '1. hullám indítása' },
  sendWaveEarly: { en: 'Send Wave', hu: 'Következő' },
  leftSuffix: { en: 'Left', hu: 'maradt' },
  arsenalHeading: { en: 'Holiday Arsenal', hu: 'Ünnepi Arzenál' },
  inspectorHint: {
    en: 'Click a glowing pad to build, a waving friend to greet, or any tower to upgrade, pep-talk, or sell.',
    hu: 'Kattints egy világító helyre az építéshez, integető barátra a köszöntéshez, vagy toronyra a fejlesztéshez.',
  },
  hotkeysHint: {
    en: '1–8 towers · Q/W/E/R miracles · Space pause · Esc cancel',
    hu: '1–8 tornyok · Q/W/E/R csodák · Szóköz szünet · Esc mégse',
  },
  statDamage: { en: 'Dmg', hu: 'Sebzés' },
  statRange: { en: 'Range', hu: 'Hatótáv' },
  statRate: { en: 'Rate', hu: 'Tempó' },
  statSoothed: { en: 'Soothed', hu: 'Megnyugtatva' },
  statSpeedBuff: { en: 'Speed+', hu: 'Tempó+' },
  statRangeBuff: { en: 'Range+', hu: 'Táv+' },
  statWaveIncome: { en: 'Wave+', hu: 'Hullám+' },
  statInterestCut: { en: 'Card-', hu: 'Kamat-' },
  statBattery: { en: 'Social Battery', hu: 'Szociális Akksi' },
  burnedOutBadge: { en: 'Hiding in Bathroom! (-50% rate)', hu: 'Vécében bujkál! (-50% tempó)' },
  auraWarmed: { en: 'Warmed by Forralt Bor Aura', hu: 'Forralt Bor aura melegíti' },
  auraRangeBoost: { en: 'Optimized by Spreadsheet Elf', hu: 'Manó táblázata optimalizálja' },
  hearthProtected: { en: 'Burnout-proof (Cozy Lounge)', hu: 'Kiégés ellen védve (Melegedő)' },
  neverBurnsOut: { en: 'Always cheerful (no burnout)', hu: 'Mindig lelkes (nem ég ki)' },
  pepTalkBtn: { en: '☕ Pep Talk', hu: '☕ Lelkesítés' },
  upgradeLv2: { en: 'Upgrade Lv.2', hu: 'Fejlesztés 2. sz.' },
  chooseSpec: { en: 'Choose Tier-3 Specialization:', hu: 'Válassz 3. szintű irányt:' },
  maxMastery: { en: '★ Max Holiday Mastery', hu: '★ Teljes Ünnepi Mesterfok' },
  sellTower: { en: 'Sell Tower', hu: 'Eladás' },
  miraclesHeading: { en: 'Heartwarming Miracles', hu: 'Szívmelengető Csodák' },
  creditModalTitle: { en: 'Holiday Emergency Credit Card', hu: 'Ünnepi Vészhelyzeti Hitelkártya' },
  creditModalSub: {
    en: 'Future You will totally understand why you needed that extra oven right now.',
    hu: 'A Jövőbeli Éned biztosan megérti, miért kellett még egy bejglisütő pont most.',
  },
  currentDebt: { en: 'Current Debt', hu: 'Aktuális Tartozás' },
  creditLimit: { en: 'Credit Limit', hu: 'Hitelkeret' },
  interestPerWave: { en: 'Interest / Wave', hu: 'Kamat / Hullám' },
  elfDiscountNote: {
    en: 'Spreadsheet Elves reduce interest down to 3% min!',
    hu: 'A Táblázatkezelő Manók akár 3%-ig csökkentik a kamatot!',
  },
  borrowBtn120: { en: 'Borrow +120€', hu: 'Kölcsön +120€' },
  borrowBtn250: { en: 'Borrow +250€', hu: 'Kölcsön +250€' },
  repayBtn50: { en: 'Repay 50€', hu: 'Törlesztés 50€' },
  repayAllBtn: { en: 'Pay Off All', hu: 'Teljes törlesztés' },
  closeBtn: { en: 'Close', hu: 'Bezárás' },
  victoryTitle: { en: '🎉 Stage 1 Survived!', hu: '🎉 1. pálya túlélve!' },
  burnoutTitle: { en: '😵 Holiday Burnout!', hu: '😵 Ünnepi Kiégés!' },
  wavesCleared: { en: 'Waves Cleared', hu: 'Túlélve (hullám)' },
  enemiesSoothed: { en: 'Stressors Soothed', hu: 'Megnyugtatott stresszor' },
  holidaySpend: { en: 'Holiday Spend', hu: 'Ünnepi költés' },
  sanityLeft: { en: 'Sanity Left', hu: 'Maradék józan ész' },
  miraclesCastLabel: { en: 'Miracles Cast', hu: 'Elsütött csodák' },
  interestPaidLabel: { en: 'Interest Paid', hu: 'Kifizetett kamat' },
  walkersGreetedLabel: { en: 'Friends Greeted', hu: 'Köszöntött barátok' },
  dilemmasLabel: { en: 'Dilemmas Faced', hu: 'Ünnepi dilemmák' },
  playAgain: { en: 'Play Stage 1 Again', hu: 'Újra az 1. pályán' },
  tryAgain: { en: 'Try Again', hu: 'Próbáld újra' },
  backToTitleEnd: { en: 'Back to Title', hu: 'Vissza a főmenübe' },
  bannerStart: {
    en: 'Place a tower on any glowing pad, then press Send Wave!',
    hu: 'Építs tornyot egy világító helyre, aztán indítsd az 1. hullámot!',
  },
  bannerWaveClear: { en: 'Wave Clear!', hu: 'Hullám kész!' },
  bannerEarlyCall: { en: 'Early Call', hu: 'Korai indítás' },
  bannerInterest: { en: 'Card Interest', hu: 'Kártyakamat' },
  bannerElfIncome: { en: 'Elf Budget', hu: 'Manó bevétel' },
  bannerBurnout: { en: 'Burnout!', hu: 'Kiégett!' },
  bannerNeed: { en: 'Need', hu: 'Kell' },
  bannerPepTalk: { en: 'Pep Talk!', hu: 'Felfrissült!' },
  bannerLucky: { en: 'Lucky!', hu: 'Szerencse!' },
  bannerSanity: { en: 'Sanity', hu: 'Józan ész' },
  bannerFrozen: { en: 'Silent Night!', hu: 'Csendes Éj!' },
  walkerArrived: { en: 'arrived safely!', hu: 'biztonságban megérkezett!' },
  walkerGreeted: { en: 'Greeted!', hu: 'Köszöntve!' },
  walkerRetreated: { en: 'slipped home safely', hu: 'óvatosan hazatért' },
  dilemmaKicker: { en: 'Holiday Dilemma', hu: 'Ünnepi Dilemma' },
  dilemmaHint: { en: 'Pick a choice (or press A / B / C)', hu: 'Válassz egy opciót (vagy A / B / C)' },
  catEconomic: { en: 'Economic', hu: 'Pénzügyi' },
  catSocial: { en: 'Social', hu: 'Társasági' },
  catPsychological: { en: 'Psychological', hu: 'Pszichológiai' },
  catLogistical: { en: 'Logistical', hu: 'Logisztikai' },
  catCute: { en: 'Cute & Warm', hu: 'Cuki és Meleg' },
  catCulinary: { en: 'Culinary', hu: 'Kulináris' },
  fxBatteryAll: { en: 'All ⚡', hu: 'Minden ⚡' },
  fxDebt: { en: 'Debt', hu: 'Tartozás' },
  fxRateNextWave: { en: 'Rate next wave', hu: 'Tempó köv. hull.' },
  fxExtraWalker: { en: 'Extra friend', hu: 'Extra barát' },
  fxMiracleCd: { en: 'Miracle CDs', hu: 'Csoda újratöltés' },
  titleKicker: {
    en: 'Stages 1–10 + Endless · 4 Art Styles · v0.7',
    hu: '1–10. pálya + Végtelen · 4 Stílus · v0.7',
  },
  stageSelectHeading: {
    en: 'Select Holiday Stage',
    hu: 'Válassz ünnepi pályát',
  },
  reviewerUnlockLabel: {
    en: '🔓 Unlock all stages (Review mode)',
    hu: '🔓 Összes pálya feloldása (Teszt mód)',
  },
  stageClearedBadge: { en: '✓ Cleared', hu: '✓ Kész' },
  stageLockedBadge: { en: '🔒 Locked', hu: '🔒 Zárva' },
  startSelectedStage: { en: 'Start Stage', hu: 'Pálya indítása' },
  startEndlessBtn: { en: 'Endless Year 2+', hu: 'Végtelen 2. Év+' },
  continueEndlessBtn: {
    en: '♾️ Continue into Endless Year 2+!',
    hu: '♾️ Folytatás: Végtelen 2. Év+!',
  },
  bestEndlessLabel: { en: 'Best Endless Wave', hu: 'Végtelen rekord' },
  endlessYearShort: { en: 'Yr', hu: 'Év' },
  musicToggleTitle: { en: 'Toggle Music (M)', hu: 'Zene be/ki (M)' },
  sfxToggleTitle: { en: 'Toggle Sound Effects', hu: 'Hangok be/ki' },
  downloadReportBtn: {
    en: '📥 Download Report Card (PNG)',
    hu: '📥 Túlélő Jelentés letöltése (PNG)',
  },
  copySummaryBtn: {
    en: '📋 Copy Summary',
    hu: '📋 Összefoglaló másolása',
  },
  copiedBtn: { en: '✓ Copied!', hu: '✓ Másolva!' },
  nextStageBtn: { en: 'Next Stage', hu: 'Következő pálya' },
  helpBtnLabel: { en: 'Help', hu: 'Súgó' },
  helpModalTitle: {
    en: 'Holiday Survival Cheat Sheet',
    hu: 'Ünnepi Túlélő Kisokos',
  },
  helpTabBasics: { en: 'TD 101', hu: 'Alapok' },
  helpTabResources: { en: 'Resources', hu: 'Erőforrások' },
  helpTabStats: { en: 'Stats & Perks', hu: 'Statok és Jelek' },
  helpTabTowers: { en: 'Towers', hu: 'Tornyok' },
  helpTabFriends: { en: 'Friends & Keys', hu: 'Barátok és Gombok' },
  towerPreviewBadge: { en: 'Build Preview', hu: 'Építés előnézet' },
  towerPreviewTapHint: {
    en: 'Tap any glowing (+) pad on the map to build.',
    hu: 'Koppints egy világító (+) helyre a pályán az építéshez.',
  },
  statHealBattery: { en: 'Heal ⚡', hu: 'Töltés ⚡' },
  statLuckyLoot: { en: 'Lucky', hu: 'Szerencse' },
  inspectorIdleHint: {
    en: 'Tip: Click any enemy, boss, or waving friend on the road to inspect their perks & live stats.',
    hu: 'Tipp: Kattints bármelyik ellenségre, főnökre vagy integető barátra az úton, hogy lásd a képességeit!',
  },
  unitKindEnemy: { en: 'Stressor', hu: 'Stresszor' },
  unitKindBoss: { en: 'Stage Boss', hu: 'Pályafőnök' },
  unitKindWalker: { en: 'Friendly Walker', hu: 'Barátságos Járókelő' },
  unitHpLabel: { en: 'Patience (HP)', hu: 'Türelem (HP)' },
  unitCheerLabel: { en: 'Cheer', hu: 'Jókedv' },
  unitSpeedLabel: { en: 'Speed', hu: 'Sebesség' },
  unitRewardLabel: { en: 'Reward', hu: 'Jutalom' },
  unitSanityDmgLabel: { en: 'Sanity Hit', hu: 'Ész-sebzés' },
  statusSlowed: { en: 'Slowed', hu: 'Lassítva' },
  statusStunned: { en: 'Frozen/Stunned', hu: 'Fagyasztva' },
  statusBurning: { en: 'Caramel Burn', hu: 'Karamell égés' },
  statusLucky: { en: 'Lucky Mark', hu: 'Szerencsejel' },
  statusSilenced: { en: 'Aura Silenced', hu: 'Aura némítva' },
  statusBoosted: { en: 'Speed Boosted', hu: 'Gyorsítva' },
  canvasStartBadge: { en: 'NOV 2ND LOT', hu: 'NOV 2. PLÁZA' },
  canvasSanctuaryBadge: { en: 'SANCTUARY', hu: 'OTTHONI MENEDÉK' },
  shop1: { en: 'TINSEL EMPORIUM', hu: 'KARÁCSONYDÍSZ BT.' },
  shop2: { en: 'SCENTED CANDLES', hu: 'ILLATGYERTYA KFT.' },
  shop3: { en: 'GIFT WRAP INC.', hu: 'CSOMAGOLÁS RT.' },
  canvasBurnoutTag: { en: 'WC!', hu: 'WC!' },
  noDebt: { en: 'Debt-free! For now.', hu: 'Tartozásmentes! Egyelőre.' },
  notEnoughBudget: { en: 'Not enough €', hu: 'Nincs elég €' },
  cardMaxed: { en: 'Card limit reached!', hu: 'Hitelkeret betelt!' },
  needSpirit: { en: 'Need Spirit', hu: 'Kell Varázs' },
  artStyleHeading: {
    en: 'Visual Art Style (switchable anytime)',
    hu: 'Vizuális stílus (bármikor váltható)',
  },
  settingsBtnLabel: { en: 'Settings', hu: 'Beállítások' },
  settingsModalTitle: { en: 'Game Settings', hu: 'Játékbeállítások' },
  settingsPausedNote: {
    en: 'Paused while open — pick a style to transform the whole game live!',
    hu: 'Szüneteltetve — válassz stílust, és az egész játék élőben átalakul!',
  },
  audioHeading: { en: 'Audio', hu: 'Hangok' },
  musicLabel: { en: 'Music', hu: 'Zene' },
  sfxLabel: { en: 'SFX', hu: 'Effektek' },
  languageHeading: { en: 'Language', hu: 'Nyelv' },
  comedyHeading: { en: 'Comedy Mode', hu: 'Humorstílus' },
  styleActiveBadge: { en: '✓ Active', hu: '✓ Aktív' },
} satisfies Record<string, LocalizedText>;

export type UiStringKey = keyof typeof UI_STRINGS;

export function t(lang: Language, key: UiStringKey): string {
  return UI_STRINGS[key][lang];
}
