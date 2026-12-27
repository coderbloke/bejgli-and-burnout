import { t } from '../i18n/translations';
import type { GameSnapshot } from '../types/game';

interface CreditCardModalProps {
  snap: GameSnapshot;
  onBorrow: (amount: 120 | 250) => void;
  onRepay: (amount: number | 'all') => void;
  onClose: () => void;
}

export function CreditCardModal({ snap, onBorrow, onRepay, onClose }: CreditCardModalProps) {
  const ratePct = Math.round(snap.interestRate * 100);
  const nextInterest = snap.creditDebt > 0 ? Math.max(1, Math.ceil(snap.creditDebt * snap.interestRate)) : 0;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title" style={{ fontSize: '1.55rem' }}>
          💳 {t(snap.language, 'creditModalTitle')}
        </h2>
        <p className="modal-copy" style={{ marginBottom: 14 }}>
          {t(snap.language, 'creditModalSub')}
        </p>

        <div className="end-stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 12 }}>
          <div className="end-stat">
            <div className="end-stat-val" style={{ color: snap.creditDebt > 0 ? '#9b2c3b' : '#2d6a4f' }}>
              {snap.creditDebt}€
            </div>
            <div className="end-stat-label">{t(snap.language, 'currentDebt')}</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{snap.maxCreditDebt}€</div>
            <div className="end-stat-label">{t(snap.language, 'creditLimit')}</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{ratePct}%</div>
            <div className="end-stat-label">{t(snap.language, 'interestPerWave')}</div>
          </div>
        </div>

        <p style={{ fontSize: '0.82rem', color: '#2d6a4f', fontWeight: 700, margin: '0 0 14px' }}>
          📊 {t(snap.language, 'elfDiscountNote')}
          {nextInterest > 0 ? ` (−${nextInterest}€ next wave)` : ` (${t(snap.language, 'noDebt')})`}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
          <button
            type="button"
            className="primary-btn"
            style={{ fontSize: '0.94rem', padding: '10px 12px' }}
            disabled={snap.creditDebt >= snap.maxCreditDebt}
            onClick={() => onBorrow(120)}
          >
            {t(snap.language, 'borrowBtn120')}
          </button>
          <button
            type="button"
            className="primary-btn"
            style={{ fontSize: '0.94rem', padding: '10px 12px' }}
            disabled={snap.creditDebt >= snap.maxCreditDebt}
            onClick={() => onBorrow(250)}
          >
            {t(snap.language, 'borrowBtn250')}
          </button>
          <button
            type="button"
            className="upgrade-btn"
            disabled={snap.creditDebt <= 0 || snap.budget <= 0}
            onClick={() => onRepay(50)}
          >
            {t(snap.language, 'repayBtn50')}
          </button>
          <button
            type="button"
            className="upgrade-btn"
            disabled={snap.creditDebt <= 0 || snap.budget <= 0}
            onClick={() => onRepay('all')}
          >
            {t(snap.language, 'repayAllBtn')}
          </button>
        </div>

        <button type="button" className="secondary-btn" onClick={onClose}>
          {t(snap.language, 'closeBtn')}
        </button>
      </div>
    </div>
  );
}
