import { MIRACLE_DEFS, MIRACLE_ORDER } from '../data/miracles';
import { loc, t } from '../i18n/translations';
import type { GameSnapshot, MiracleType } from '../types/game';

interface MiracleBarProps {
  snap: GameSnapshot;
  onCast: (type: MiracleType) => void;
}

export function MiracleBar({ snap, onCast }: MiracleBarProps) {
  return (
    <section className="miracle-bar" aria-label={t(snap.language, 'miraclesHeading')}>
      {MIRACLE_ORDER.map((type) => {
        const def = MIRACLE_DEFS[type];
        const state = snap.miracles.find((m) => m.type === type);
        const ready = Boolean(state?.ready);
        const cd = state?.cooldownRemaining ?? 0;

        return (
          <button
            key={type}
            type="button"
            className={`miracle-btn ${ready ? 'ready' : ''}`}
            disabled={!ready}
            onClick={() => onCast(type)}
            title={loc(def.description, snap.language)}
          >
            <div className="miracle-top">
              <span className="miracle-name">
                {def.icon} {loc(def.name, snap.language)} [{def.hotkey}]
              </span>
              <span className="miracle-cost">{cd > 0 ? `${cd}s` : `${def.cost}✨`}</span>
            </div>
            <div className="miracle-desc">{loc(def.description, snap.language)}</div>
          </button>
        );
      })}
    </section>
  );
}
