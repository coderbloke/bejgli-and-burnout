import { useState } from 'react';
import { t } from '../i18n/translations';
import type { GameSnapshot } from '../types/game';
import {
  buildShareSummaryText,
  computeSurvivalRank,
  downloadReportCardPng,
} from '../utils/reportCard';

interface EndModalProps {
  snap: GameSnapshot;
  message: string;
  onReplay: () => void;
  onNextStage: () => void;
  onContinueEndless: () => void;
  onTitle: () => void;
}

export function EndModal({
  snap,
  message,
  onReplay,
  onNextStage,
  onContinueEndless,
  onTitle,
}: EndModalProps) {
  const [copied, setCopied] = useState(false);
  const victory = snap.phase === 'victory';
  const lang = snap.language;
  const finaleVictory = victory && snap.isFinalCampaignStage;
  const rank = computeSurvivalRank(snap);

  const handleCopy = async () => {
    const text = buildShareSummaryText(snap);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // fallback via prompt if clipboard blocked
      window.prompt(lang === 'hu' ? 'Másold ki:' : 'Copy summary:', text);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="end-rank-banner">
          <span className="end-rank-grade" style={{ background: rank.accent }}>
            {rank.grade}
          </span>
          <span className="end-rank-title">{rank.title[lang]}</span>
        </div>

        <h2 className={`modal-title ${victory ? 'victory' : ''}`}>
          {finaleVictory
            ? lang === 'hu'
              ? '🎆 00:00 Boldog Új Évet! Kampány teljesítve!'
              : '🎆 00:00 Happy New Year! Campaign Complete!'
            : snap.endlessMode
              ? lang === 'hu'
                ? `♾️ Végtelen ${snap.endlessYear}. Év — ${snap.stats.wavesCompleted}. hullám!`
                : `♾️ Endless Year ${snap.endlessYear} — Wave ${snap.stats.wavesCompleted}!`
              : victory
                ? `🎉 ${lang === 'hu' ? `${snap.stageNumber}. pálya túlélve!` : `Stage ${snap.stageNumber} Survived!`}`
                : t(lang, 'burnoutTitle')}
        </h2>

        <p className="end-rank-quip">“{rank.quip[lang]}”</p>
        <p className="modal-copy">
          {finaleVictory
            ? lang === 'hu'
              ? 'Túlélted az egész novemberi plázát, a karácsonyi rohanást és a szilveszteri éjféli káoszt — józan ésszel és egy meleg tál lencsével!'
              : 'You survived the premature malls, the advent queues, the family debates, and the midnight fireworks — with your sanity intact!'
            : message}
        </p>

        {snap.endlessMode && snap.bestEndlessWave > 0 && (
          <div style={{ marginBottom: 10 }}>
            <span className="best-endless-pill">
              🏆 {t(lang, 'bestEndlessLabel')}: {snap.bestEndlessWave}
            </span>
          </div>
        )}

        <div className="end-stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="end-stat">
            <div className="end-stat-val">
              {snap.endlessMode
                ? `${snap.stats.wavesCompleted}/∞`
                : `${snap.stats.wavesCompleted}/${snap.totalWaves}`}
            </div>
            <div className="end-stat-label">{t(lang, 'wavesCleared')}</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{snap.stats.enemiesSoothed}</div>
            <div className="end-stat-label">{t(lang, 'enemiesSoothed')}</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{snap.stats.budgetSpent}€</div>
            <div className="end-stat-label">{t(lang, 'holidaySpend')}</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">
              {snap.stats.sanityRemaining}/{snap.maxSanity}
            </div>
            <div className="end-stat-label">{t(lang, 'sanityLeft')}</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{snap.stats.miraclesCast}</div>
            <div className="end-stat-label">{t(lang, 'miraclesCastLabel')}</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{snap.stats.interestPaid}€</div>
            <div className="end-stat-label">{t(lang, 'interestPaidLabel')}</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{snap.stats.walkersGreeted}</div>
            <div className="end-stat-label">{t(lang, 'walkersGreetedLabel')}</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{snap.stats.dilemmasResolved}</div>
            <div className="end-stat-label">{t(lang, 'dilemmasLabel')}</div>
          </div>
        </div>

        <div className="report-actions">
          <button
            type="button"
            className="report-btn"
            onClick={() => downloadReportCardPng(snap)}
          >
            {t(lang, 'downloadReportBtn')}
          </button>
          <button
            type="button"
            className={`report-btn ${copied ? 'copied' : ''}`}
            onClick={handleCopy}
          >
            {copied ? t(lang, 'copiedBtn') : t(lang, 'copySummaryBtn')}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          {victory && !snap.endlessMode && (
            <button type="button" className="endless-cta-btn" onClick={onContinueEndless}>
              {t(lang, 'continueEndlessBtn')}
            </button>
          )}
          {victory && snap.hasNextStage && (
            <button type="button" className="primary-btn" onClick={onNextStage}>
              {t(lang, 'nextStageBtn')} #{snap.stageNumber + 1} →
            </button>
          )}
          <button
            type="button"
            className={victory && snap.hasNextStage ? 'secondary-btn' : 'primary-btn'}
            onClick={onReplay}
          >
            {victory
              ? lang === 'hu'
                ? 'Újra játszom'
                : 'Replay Stage'
              : t(lang, 'tryAgain')}
          </button>
          <button type="button" className="secondary-btn" onClick={onTitle}>
            {t(lang, 'backToTitleEnd')}
          </button>
        </div>
      </div>
    </div>
  );
}
