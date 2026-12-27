import type { GameSnapshot } from '../types/game';

interface EndModalProps {
  snap: GameSnapshot;
  message: string;
  onReplay: () => void;
  onTitle: () => void;
}

export function EndModal({ snap, message, onReplay, onTitle }: EndModalProps) {
  const victory = snap.phase === 'victory';

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h2 className={`modal-title ${victory ? 'victory' : ''}`}>
          {victory ? '🎉 Stage 1 Survived!' : '😵 Holiday Burnout!'}
        </h2>
        <p className="modal-copy">{message}</p>

        <div className="end-stats-grid">
          <div className="end-stat">
            <div className="end-stat-val">
              {snap.stats.wavesCompleted}/{snap.totalWaves}
            </div>
            <div className="end-stat-label">Waves Cleared</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{snap.stats.enemiesSoothed}</div>
            <div className="end-stat-label">Stressors Soothed</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">{snap.stats.budgetSpent}€</div>
            <div className="end-stat-label">Holiday Spend</div>
          </div>
          <div className="end-stat">
            <div className="end-stat-val">
              {snap.stats.sanityRemaining}/{snap.stats.maxSanity}
            </div>
            <div className="end-stat-label">Sanity Left</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="primary-btn" onClick={onReplay}>
            {victory ? 'Play Stage 1 Again' : 'Try Again'}
          </button>
          <button type="button" className="secondary-btn" onClick={onTitle}>
            Back to Title
          </button>
        </div>
      </div>
    </div>
  );
}
