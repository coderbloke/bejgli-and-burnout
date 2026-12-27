import type { LocalizedText } from '../i18n/types';
import { t } from '../i18n/translations';
import type { GameSnapshot } from '../types/game';

export interface SurvivalRank {
  grade: 'S+' | 'A' | 'B+' | 'C' | 'D';
  title: LocalizedText;
  quip: LocalizedText;
  accent: string;
}

export function computeSurvivalRank(snap: GameSnapshot): SurvivalRank {
  const won = snap.phase === 'victory';
  const endlessHigh = snap.endlessMode && snap.stats.wavesCompleted >= 12;
  const sanityRatio = snap.stats.sanityRemaining / Math.max(1, snap.maxSanity);

  if ((won && sanityRatio >= 0.85 && snap.stats.interestPaid === 0) || (snap.endlessMode && snap.stats.wavesCompleted >= 20)) {
    return {
      grade: 'S+',
      title: { en: 'Supreme Bejgli Sovereign', hu: 'Legfőbb Bejgli-uralkodó' },
      quip: {
        en: 'Zero cracks, calm pulse, and Granny is genuinely bragging about you.',
        hu: 'Nulla repedés, nyugodt pulzus — Nagyi őszintén dicsekszik veled!',
      },
      accent: '#b58318',
    };
  }
  if (won || endlessHigh) {
    return {
      grade: 'A',
      title: { en: 'Zen Holiday Strategist', hu: 'Ünnepi Zen Stratéga' },
      quip: {
        en: 'Made it through the chaos with warm mittens and functional boundaries.',
        hu: 'Átvészelted a káoszt meleg kesztyűben és stabil idegrendszerrel.',
      },
      accent: '#2d6a4f',
    };
  }
  if (snap.stats.wavesCompleted >= 10) {
    return {
      grade: 'B+',
      title: { en: 'Heroic Duct-Tape Planner', hu: 'Hősies Cellux-túlélő' },
      quip: {
        en: 'The tree leaned a little, but your morale held stronger than expected!',
        hu: 'Kicsit ferde lett a fa, de a lelkesedésed végig kitartott!',
      },
      accent: '#2b6cb0',
    };
  }
  if (snap.stats.wavesCompleted >= 5) {
    return {
      grade: 'C',
      title: { en: 'Mildly Caffeinated Survivor', hu: 'Enyhén Koffeines Túlélő' },
      quip: {
        en: 'Try pairing Forralt Bor + Antler Pup so fewer towers hide in the WC!',
        hu: 'Tipp: tegyél Forralt Bort és Kutyit, hogy kevesebben meneküljenek WC!-re.',
      },
      accent: '#c85a32',
    };
  }
  return {
    grade: 'D',
    title: { en: 'Early November Casualty', hu: 'November Eleji Áldozat' },
    quip: {
      en: 'Those feral shopping carts came out swinging. Grab a bejgli and rematch!',
      hu: 'Vadul indultak azok a bevásárlókocsik. Egyél egy szelet bejglit és újra!',
    },
    accent: '#9b2c3b',
  };
}

function drawCardRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function renderReportCardDataUrl(snap: GameSnapshot): string {
  const w = 900;
  const h = 520;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const lang = snap.language;
  const hu = lang === 'hu';
  const rank = computeSurvivalRank(snap);

  // Festive midnight pine background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#132a3a');
  bg.addColorStop(0.55, '#1d3c50');
  bg.addColorStop(1, '#2f1c2e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle snow dots
  ctx.fillStyle = 'rgba(255, 250, 230, 0.25)';
  for (let i = 0; i < 48; i++) {
    const sx = (i * 83 + 19) % w;
    const sy = (i * 59 + 11) % h;
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 3) + 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Parchment postcard frame
  ctx.fillStyle = '#fdf6e9';
  drawCardRect(ctx, 28, 28, w - 56, h - 56, 24);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#e6a82e';
  ctx.stroke();

  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(155, 44, 59, 0.35)';
  drawCardRect(ctx, 38, 38, w - 76, h - 76, 18);
  ctx.stroke();

  // Header
  ctx.fillStyle = '#9b2c3b';
  ctx.font = "700 16px 'Baloo 2', 'Nunito', sans-serif";
  ctx.textAlign = 'left';
  ctx.fillText(
    hu ? '🎄 ÜNNEPI TÚLÉLŐ JELENTÉS' : '🎄 HOLIDAY SURVIVAL REPORT CARD',
    62,
    78,
  );

  ctx.fillStyle = '#1f3b4d';
  ctx.font = "800 34px 'Baloo 2', 'Nunito', sans-serif";
  ctx.fillText(
    hu ? 'Bejgli és Kiégés' : 'Bejgli & Burnout',
    62,
    118,
  );

  const stageLine = snap.endlessMode
    ? hu
      ? `♾️ Végtelen ${snap.endlessYear}. Év · #${snap.stageNumber}: ${snap.stageName}`
      : `♾️ Endless Year ${snap.endlessYear} · #${snap.stageNumber}: ${snap.stageName}`
    : `#${snap.stageNumber}: ${snap.stageName}`;
  ctx.fillStyle = '#6c5b4f';
  ctx.font = "700 17px 'Nunito', sans-serif";
  ctx.fillText(stageLine, 62, 146, 560);

  if (snap.activeModifier) {
    ctx.fillStyle = '#861942';
    ctx.font = "700 15px 'Nunito', sans-serif";
    ctx.fillText(
      `${snap.activeModifier.icon} ${snap.activeModifier.name} — ${snap.activeModifier.description}`,
      62,
      172,
      560,
    );
  }

  // Wax-seal Rank badge on top right
  ctx.save();
  ctx.fillStyle = rank.accent;
  ctx.beginPath();
  ctx.arc(w - 135, 118, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#ffd43b';
  ctx.stroke();
  ctx.fillStyle = '#fff9eb';
  ctx.font = "800 44px 'Baloo 2', 'Nunito', sans-serif";
  ctx.textAlign = 'center';
  ctx.fillText(rank.grade, w - 135, 132);
  ctx.restore();

  // Rank title & quip
  ctx.fillStyle = rank.accent;
  ctx.font = "800 22px 'Baloo 2', 'Nunito', sans-serif";
  ctx.textAlign = 'left';
  ctx.fillText(`${rank.title[lang]}`, 62, 212);

  ctx.fillStyle = '#4f4036';
  ctx.font = "italic 600 16px 'Nunito', sans-serif";
  ctx.fillText(`“${rank.quip[lang]}”`, 62, 238, w - 124);

  // 8 Stat Tiles (4 x 2)
  const tiles = [
    {
      label: t(lang, 'wavesCleared'),
      val: snap.endlessMode
        ? `${snap.stats.wavesCompleted} / ∞`
        : `${snap.stats.wavesCompleted}/${snap.totalWaves}`,
    },
    { label: t(lang, 'enemiesSoothed'), val: String(snap.stats.enemiesSoothed) },
    { label: t(lang, 'holidaySpend'), val: `${snap.stats.budgetSpent}€` },
    { label: t(lang, 'sanityLeft'), val: `${snap.stats.sanityRemaining}/${snap.maxSanity}` },
    { label: t(lang, 'miraclesCastLabel'), val: String(snap.stats.miraclesCast) },
    { label: t(lang, 'interestPaidLabel'), val: `${snap.stats.interestPaid}€` },
    { label: t(lang, 'walkersGreetedLabel'), val: String(snap.stats.walkersGreeted) },
    { label: t(lang, 'dilemmasLabel'), val: String(snap.stats.dilemmasResolved) },
  ];

  const tileW = 180;
  const tileH = 74;
  const gap = 18;
  const startX = 62;
  const startY = 266;

  tiles.forEach((tile, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const tx = startX + col * (tileW + gap);
    const ty = startY + row * (tileH + gap);

    ctx.fillStyle = '#fffdf8';
    drawCardRect(ctx, tx, ty, tileW, tileH, 14);
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#dfd0b6';
    ctx.stroke();

    ctx.fillStyle = '#1f3b4d';
    ctx.font = "800 26px 'Baloo 2', 'Nunito', sans-serif";
    ctx.textAlign = 'center';
    ctx.fillText(tile.val, tx + tileW / 2, ty + 38, tileW - 14);

    ctx.fillStyle = '#6c5b4f';
    ctx.font = "700 12px 'Nunito', sans-serif";
    ctx.fillText(tile.label, tx + tileW / 2, ty + 59, tileW - 14);
  });

  // Footer
  ctx.fillStyle = '#8b735f';
  ctx.font = "700 13px 'Nunito', sans-serif";
  ctx.textAlign = 'center';
  const modeStr = snap.comedyMode.toUpperCase();
  ctx.fillText(
    `${hu ? 'Bejgli és Kiégés: Ünnepi Toronyvédelem' : 'Bejgli & Burnout: Holiday Defense'} · ${modeStr} · ${new Date().toISOString().slice(0, 10)}`,
    w / 2,
    h - 52,
  );

  return canvas.toDataURL('image/png');
}

export function downloadReportCardPng(snap: GameSnapshot): boolean {
  const url = renderReportCardDataUrl(snap);
  if (!url) return false;
  const link = document.createElement('a');
  link.href = url;
  link.download = `bejgli-survival-report-${snap.stageNumber}${snap.endlessMode ? '-endless' : ''}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}

export function buildShareSummaryText(snap: GameSnapshot): string {
  const lang = snap.language;
  const rank = computeSurvivalRank(snap);
  const hu = lang === 'hu';
  const header = snap.endlessMode
    ? hu
      ? `🎄 Bejgli és Kiégés — Végtelen ${snap.endlessYear}. Év`
      : `🎄 Bejgli & Burnout — Endless Year ${snap.endlessYear}`
    : hu
      ? `🎄 Bejgli és Kiégés — #${snap.stageNumber}: ${snap.stageName}`
      : `🎄 Bejgli & Burnout — #${snap.stageNumber}: ${snap.stageName}`;

  const lines = [
    header,
    `${hu ? 'Értékelés' : 'Rank'}: ${rank.grade} — ${rank.title[lang]}`,
    `“${rank.quip[lang]}”`,
    `🌊 ${t(lang, 'wavesCleared')}: ${snap.stats.wavesCompleted}${snap.endlessMode ? ' / ∞' : `/${snap.totalWaves}`}`,
    `🎯 ${t(lang, 'enemiesSoothed')}: ${snap.stats.enemiesSoothed}`,
    `❤️ ${t(lang, 'sanityLeft')}: ${snap.stats.sanityRemaining}/${snap.maxSanity} · 💶 ${snap.stats.budgetSpent}€`,
    `✨ ${t(lang, 'miraclesCastLabel')}: ${snap.stats.miraclesCast} · 💳 ${t(lang, 'interestPaidLabel')}: ${snap.stats.interestPaid}€`,
    `👋 ${t(lang, 'walkersGreetedLabel')}: ${snap.stats.walkersGreeted} · 🃏 ${t(lang, 'dilemmasLabel')}: ${snap.stats.dilemmasResolved}`,
  ];
  return lines.join('\n');
}
