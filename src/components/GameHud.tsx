import { COMEDY_MODES } from '../data/comedy';
import type { ComedyMode, GameSnapshot, GameSpeed } from '../types/game';

interface GameHudProps {
  snap: GameSnapshot;
  onChangeMode: (mode: ComedyMode) => void;
  onTogglePause: () => void;
  onSetSpeed: (speed: GameSpeed) => void;
  onSendWave: () => void;
  onReturnTitle: () => void;
}

export function GameHud({
  snap,
  onChangeMode,
  onTogglePause,
  onSetSpeed,
  onSendWave,
  onReturnTitle,
}: GameHudProps) {
  return (
    <header className="hud-bar">
      <div className="hud-stats">
        <button
          type="button"
          className="ctrl-btn"
          onClick={onReturnTitle}
          title="Back to Title"
        >
          ← Title
        </button>
        <div className="stat-chip budget" title="Holiday Budget">
          <span>💶</span>
          <span>{snap.budget}€</span>
        </div>
        <div className="stat-chip sanity" title="Remaining Sanity">
          <span>❤️</span>
          <span>
            {snap.sanity}/{snap.maxSanity}
          </span>
        </div>
        <div className="stat-chip wave" title={snap.waveTitle}>
          <span>🎄</span>
          <span>
            Wave {snap.wave}/{snap.totalWaves}
          </span>
        </div>
      </div>

      <div className="hud-controls">
        <select
          className="mode-select-pill"
          aria-label="Comedy Mode"
          value={snap.comedyMode}
          onChange={(e) => onChangeMode(e.target.value as ComedyMode)}
        >
          {COMEDY_MODES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          className={`ctrl-btn ${snap.paused ? 'active' : ''}`}
          onClick={onTogglePause}
        >
          {snap.paused ? '▶ Resume' : '⏸ Pause'}
        </button>

        {([1, 2, 3] as GameSpeed[]).map((spd) => (
          <button
            key={spd}
            type="button"
            className={`ctrl-btn ${snap.speed === spd ? 'active' : ''}`}
            onClick={() => onSetSpeed(spd)}
          >
            {spd}x
          </button>
        ))}

        <button
          type="button"
          className="ctrl-btn wave-btn"
          disabled={!snap.canSendEarly}
          onClick={onSendWave}
        >
          {snap.wave === 0
            ? 'Send Wave 1'
            : snap.canSendEarly
              ? `Send Wave ${snap.wave + 1} (+${snap.earlyWaveBonus}€)`
              : `${snap.enemiesRemaining} Left`}
        </button>
      </div>
    </header>
  );
}
