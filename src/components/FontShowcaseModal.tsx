import { FONT_PRESETS, type FontPresetId } from '../data/fonts';
import { loc, t } from '../i18n/translations';
import type { Language } from '../i18n/types';

interface FontShowcaseModalProps {
  language: Language;
  activePresetId: FontPresetId;
  onSelectPreset: (id: FontPresetId) => void;
  onClose: () => void;
}

export function FontShowcaseModal({
  language,
  activePresetId,
  onSelectPreset,
  onClose,
}: FontShowcaseModalProps) {
  const hu = language === 'hu';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card font-showcase-card" onClick={(e) => e.stopPropagation()}>
        <div className="dilemma-header" style={{ marginBottom: 8 }}>
          <h2 className="modal-title" style={{ fontSize: '1.4rem', margin: 0 }}>
            Aa {t(language, 'fontModalTitle')}
          </h2>
          <button type="button" className="ctrl-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <p style={{ fontSize: '0.82rem', color: '#6c5b4f', margin: '0 0 12px' }}>
          {t(language, 'fontModalSub')}
        </p>

        <div className="font-showcase-grid">
          {FONT_PRESETS.map((preset) => {
            const active = preset.id === activePresetId;
            const displayFont = `'${preset.displayFamily}', ${preset.displayFallback}`;
            const bodyFont = `'${preset.bodyFamily}', ${preset.bodyFallback}`;

            return (
              <button
                key={preset.id}
                type="button"
                className={`font-sample-card ${active ? 'active' : ''}`}
                onClick={() => onSelectPreset(preset.id)}
              >
                <div className="font-sample-top">
                  <div>
                    <div className="font-sample-name" style={{ fontFamily: displayFont }}>
                      {preset.name}
                    </div>
                    <div className="font-sample-vibe" style={{ fontFamily: bodyFont }}>
                      {loc(preset.vibe, language)}
                    </div>
                  </div>
                  <span className={`font-sample-badge ${active ? 'active' : ''}`}>
                    {active ? (hu ? '✓ Aktív' : '✓ Active') : hu ? 'Kipróbál' : 'Try'}
                  </span>
                </div>

                <div className="font-sample-heading" style={{ fontFamily: displayFont }}>
                  Bejgli és Kiégés — Kürtőskalács, Bejglisütő, Főnök!
                </div>

                <div className="font-sample-body" style={{ fontFamily: bodyFont }}>
                  Árvíztűrő tükörfúrógép · Őszinte Űrhajós · Fűszeres Üst · Szilveszteri Tűzijáték
                </div>

                <div className="font-sample-chips" style={{ fontFamily: bodyFont }}>
                  <span>Tűzőgép</span>
                  <span>Szőrgombóc</span>
                  <span>Hőmérő</span>
                  <span>Ünnepi Varázs</span>
                </div>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 14, textAlign: 'center' }}>
          <button
            type="button"
            className="primary-btn"
            style={{ padding: '9px 26px', fontSize: '0.98rem' }}
            onClick={onClose}
          >
            {t(language, 'closeBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}
