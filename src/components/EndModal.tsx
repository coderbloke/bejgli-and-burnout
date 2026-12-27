import { t } from '../i18n/translations';
import type { GameSnapshot } from '../types/game';

interface EndModalProps {
  snap: GameSnapshot;
  message: string;
  onReplay: () => void;
  onTitle: () => void;
}

export function EndModal({ snap, message, onReplay, onTitle }: EndModalProps) {
  const victory = snap.phase === 'victory';
  const lang = snap.language;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h2 className={`modal-title ${victory ? 'victory' : ''}`}>
          {victory ? t(lang, 'victoryTitle') : t(lang, 'burnoutTitle')}
        </h2>
        <p className="modal-copy">{message}</p>

        <div className="end-stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="end-stat">
            <div className="end-stat-val">
              {snap.stats.wavesCompleted}/{snap.totalWaves}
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
              {snap.stats.sanityRemaining}/{snap.stats.maxSanity}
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

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="primary-btn" onClick={onReplay}>
            {victory ? t(lang, 'playAgain') : t(lang, 'tryAgain')}
          </button>
          <button type="button" className="secondary-btn" onClick={onTitle}>
            {t(lang, 'backToTitleEnd')}
          </button>
        </div>
      </div>
    </div>
  );
}
