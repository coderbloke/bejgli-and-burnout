import { COMEDY_MODES } from '../data/comedy';
import { STAGE_1 } from '../data/stages';
import type { ComedyMode } from '../types/game';

interface TitleScreenProps {
  comedyMode: ComedyMode;
  onSelectMode: (mode: ComedyMode) => void;
  onStart: () => void;
}

export function TitleScreen({ comedyMode, onSelectMode, onStart }: TitleScreenProps) {
  return (
    <div className="title-wrapper">
      <div className="title-card">
        <span className="title-kicker">Stage 1 · {STAGE_1.dateLabel}</span>
        <h1 className="title-heading">Bejgli &amp; Burnout</h1>
        <p className="title-sub">
          <strong>Holiday Defense</strong> — Guard your Cozy Home Sanctuary from feral Black Friday
          carts, coupon drama, and the defrosting Christmas Pop Diva. Choose your humor flavor below:
        </p>

        <h2 className="mode-section-label">Pick Your Comedy Mode (switchable anytime)</h2>
        <div className="mode-grid">
          {COMEDY_MODES.map((m) => {
            const active = comedyMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                className={`mode-card ${active ? 'active' : ''}`}
                onClick={() => onSelectMode(m.id)}
              >
                <span className="mode-badge" style={{ background: m.accent }}>
                  {m.badge}
                </span>
                <div className="mode-title">{m.label}</div>
                <p className="mode-desc">{m.tagline}</p>
                <div className="mode-sample">{m.sample}</div>
              </button>
            );
          })}
        </div>

        <div className="title-howto">
          <span className="howto-pill">🥖 Build &amp; Upgrade 3 Starter Towers</span>
          <span className="howto-pill">🍷 Forralt Bor Boosts Nearby Towers</span>
          <span className="howto-pill">🎤 15 Waves + Defrosting Diva Boss</span>
          <span className="howto-pill">⏩ 1x / 2x / 3x Speed &amp; Hotkeys 1–3</span>
        </div>

        <div className="title-actions">
          <button type="button" className="primary-btn" onClick={onStart}>
            Start Stage 1: Premature Mall →
          </button>
        </div>
      </div>
    </div>
  );
}
