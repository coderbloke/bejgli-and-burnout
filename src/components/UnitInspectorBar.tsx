import { useState } from 'react';
import type { ArtStyleId } from '../data/artStyles';
import { t } from '../i18n/translations';
import type { Language } from '../i18n/types';
import { spriteManager } from '../renderer/SpriteManager';
import type { SelectedUnitSnapshot } from '../types/game';

interface UnitInspectorBarProps {
  language: Language;
  artStyle: ArtStyleId;
  unit: SelectedUnitSnapshot | null;
  onClear: () => void;
}

export function UnitInspectorBar({ language, artStyle, unit, onClear }: UnitInspectorBarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!unit) {
    return (
      <div className="unit-inspector idle">
        <span>🔍 {t(language, 'inspectorIdleHint')}</span>
      </div>
    );
  }

  const isWalker = unit.kind === 'walker';
  const kindLabel = isWalker
    ? t(language, 'unitKindWalker')
    : unit.isBoss
      ? t(language, 'unitKindBoss')
      : t(language, 'unitKindEnemy');
  const pct = Math.max(0, Math.min(100, (unit.currentBar / Math.max(1, unit.maxBar)) * 100));
  const category = isWalker ? 'walkers' : unit.isBoss ? 'bosses' : 'enemies';
  const portraitSrc = spriteManager.getUrl(artStyle, category, unit.unitType);

  return (
    <div className={`unit-inspector active ${isWalker ? 'walker' : unit.isBoss ? 'boss' : 'enemy'}`}>
      <div className="unit-insp-top">
        <div className="unit-insp-title-row">
          {failedSrc === portraitSrc ? (
            <span className="unit-insp-icon">{unit.icon}</span>
          ) : (
            <img
              src={portraitSrc}
              alt={unit.name}
              className="unit-insp-portrait"
              decoding="async"
              onError={() => setFailedSrc(portraitSrc)}
            />
          )}
          <strong className="unit-insp-name">{unit.name}</strong>
          <span className={`unit-kind-badge ${isWalker ? 'walker' : unit.isBoss ? 'boss' : 'enemy'}`}>
            {kindLabel}
          </span>
          {isWalker && unit.greeted && (
            <span className="unit-kind-badge greeted">💚 {t(language, 'walkerGreeted')}</span>
          )}
        </div>

        <div className="unit-insp-metrics">
          <span>
            {isWalker ? `💚 ${t(language, 'unitCheerLabel')}` : `❤️ ${t(language, 'unitHpLabel')}`}:{' '}
            <strong>
              {unit.currentBar}/{unit.maxBar}
            </strong>
          </span>
          <span>
            💨 {t(language, 'unitSpeedLabel')}: <strong>{unit.speed}</strong>
          </span>
          {!isWalker && unit.reward !== undefined && (
            <span>
              💶 <strong>+{unit.reward}€</strong>
            </span>
          )}
          {!isWalker && unit.sanityDamage !== undefined && (
            <span>
              💔 <strong>-{unit.sanityDamage}</strong>
            </span>
          )}
          <button type="button" className="unit-close-btn" onClick={onClear} title="Close">
            ✕
          </button>
        </div>
      </div>

      <div className="unit-bar-track">
        <div
          className={`unit-bar-fill ${isWalker ? 'walker' : unit.isBoss ? 'boss' : 'enemy'}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <p className="unit-insp-desc">{unit.description}</p>

      <div className="unit-insp-perks">
        {unit.perks.map((perk, idx) => (
          <span key={idx} className="unit-perk-pill">
            • {perk}
          </span>
        ))}
        {unit.activeStatuses.map((st, idx) => (
          <span key={`st-${idx}`} className="unit-status-pill">
            ⚡ {st}
          </span>
        ))}
      </div>
    </div>
  );
}
