import { COMEDY_MODES } from '../data/comedy';
import { loc, t } from '../i18n/translations';
import type { Language } from '../i18n/types';
import type { ComedyMode } from '../types/game';

interface TitleScreenProps {
  language: Language;
  comedyMode: ComedyMode;
  onSelectLanguage: (lang: Language) => void;
  onSelectMode: (mode: ComedyMode) => void;
  onStart: () => void;
}

export function TitleScreen({
  language,
  comedyMode,
  onSelectLanguage,
  onSelectMode,
  onStart,
}: TitleScreenProps) {
  return (
    <div className="title-wrapper">
      <div className="title-card">
        <div className="title-top-row">
          <span className="title-kicker">{t(language, 'titleKicker')}</span>
          <div className="lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={`lang-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => onSelectLanguage('en')}
            >
              🇬🇧 EN
            </button>
            <button
              type="button"
              className={`lang-btn ${language === 'hu' ? 'active' : ''}`}
              onClick={() => onSelectLanguage('hu')}
            >
              🇭🇺 HU
            </button>
          </div>
        </div>

        <h1 className="title-heading">{t(language, 'gameTitle')}</h1>
        <p className="title-sub">
          <strong>{t(language, 'gameSubtitleName')}</strong> — {t(language, 'titleSub')}
        </p>

        <h2 className="mode-section-label">{t(language, 'pickComedyMode')}</h2>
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
                  {loc(m.badge, language)}
                </span>
                <div className="mode-title">{loc(m.label, language)}</div>
                <p className="mode-desc">{loc(m.tagline, language)}</p>
                <div className="mode-sample">{loc(m.sample, language)}</div>
              </button>
            );
          })}
        </div>

        <div className="title-howto">
          <span className="howto-pill">🥖 {t(language, 'howtoTowers')}</span>
          <span className="howto-pill">🚽 {t(language, 'howtoBattery')}</span>
          <span className="howto-pill">💳 {t(language, 'howtoCredit')}</span>
          <span className="howto-pill">🎆 {t(language, 'howtoMiracles')}</span>
        </div>

        <div className="title-actions">
          <button type="button" className="primary-btn" onClick={onStart}>
            {t(language, 'startStageBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}
