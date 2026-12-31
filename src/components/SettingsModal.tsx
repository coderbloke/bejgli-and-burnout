import { ART_STYLES, type ArtStyleId } from '../data/artStyles';
import { COMEDY_MODES } from '../data/comedy';
import { loc, t } from '../i18n/translations';
import type { Language } from '../i18n/types';
import type { ComedyMode } from '../types/game';

interface SettingsModalProps {
  language: Language;
  artStyle: ArtStyleId;
  comedyMode: ComedyMode;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  onSelectArtStyle: (style: ArtStyleId) => void;
  onSelectLanguage: (lang: Language) => void;
  onSelectComedyMode: (mode: ComedyMode) => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onClose: () => void;
}

export function SettingsModal({
  language,
  artStyle,
  comedyMode,
  musicEnabled,
  sfxEnabled,
  onSelectArtStyle,
  onSelectLanguage,
  onSelectComedyMode,
  onToggleMusic,
  onToggleSfx,
  onClose,
}: SettingsModalProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card settings-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="dilemma-header" style={{ marginBottom: 6 }}>
          <h2 className="modal-title" style={{ fontSize: '1.45rem', margin: 0 }}>
            ⚙️ {t(language, 'settingsModalTitle')}
          </h2>
          <button type="button" className="ctrl-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <p className="settings-note">{t(language, 'settingsPausedNote')}</p>

        <div className="settings-section">
          <div className="settings-section-title">🎨 {t(language, 'artStyleHeading')}</div>
          <div className="art-style-grid compact">
            {ART_STYLES.map((style) => {
              const active = style.id === artStyle;
              return (
                <button
                  key={style.id}
                  type="button"
                  className={`art-style-card ${active ? 'active' : ''}`}
                  onClick={() => onSelectArtStyle(style.id)}
                >
                  <div className="style-card-top">
                    <span className="style-code-badge">{style.code}</span>
                    <span className="style-swatches" aria-hidden="true">
                      {style.swatches.map((hex, idx) => (
                        <span
                          key={`${style.id}-${idx}`}
                          className="style-swatch"
                          style={{ background: hex }}
                        />
                      ))}
                    </span>
                  </div>
                  <div className="style-card-name">{loc(style.label, language)}</div>
                  <div className="style-card-desc">{loc(style.tagline, language)}</div>
                  {active && (
                    <span className="style-active-pill">{t(language, 'styleActiveBadge')}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="settings-row-split">
          <div className="settings-section">
            <div className="settings-section-title">🔊 {t(language, 'audioHeading')}</div>
            <div className="settings-toggle-row">
              <button
                type="button"
                className={`settings-toggle-btn ${musicEnabled ? 'active' : ''}`}
                onClick={onToggleMusic}
              >
                🎵 {t(language, 'musicLabel')}: {musicEnabled ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`settings-toggle-btn ${sfxEnabled ? 'active' : ''}`}
                onClick={onToggleSfx}
              >
                {sfxEnabled ? '🔊' : '🔇'} {t(language, 'sfxLabel')}: {sfxEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section-title">🌐 {t(language, 'languageHeading')}</div>
            <div className="settings-toggle-row">
              <button
                type="button"
                className={`settings-toggle-btn ${language === 'en' ? 'active' : ''}`}
                onClick={() => onSelectLanguage('en')}
              >
                🇬🇧 English
              </button>
              <button
                type="button"
                className={`settings-toggle-btn ${language === 'hu' ? 'active' : ''}`}
                onClick={() => onSelectLanguage('hu')}
              >
                🇭🇺 Magyar
              </button>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-title">😂 {t(language, 'comedyHeading')}</div>
          <div className="settings-comedy-row">
            {COMEDY_MODES.map((m) => {
              const active = m.id === comedyMode;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`settings-toggle-btn ${active ? 'active' : ''}`}
                  onClick={() => onSelectComedyMode(m.id)}
                >
                  {loc(m.label, language)}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}>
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
