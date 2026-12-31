import { ART_STYLES, type ArtStyleId } from '../data/artStyles';
import { COMEDY_MODES } from '../data/comedy';
import { ENEMY_DEFS } from '../data/enemies';
import { STAGES } from '../data/stages';
import { loc, t } from '../i18n/translations';
import type { Language } from '../i18n/types';
import type { ComedyMode } from '../types/game';

interface TitleScreenProps {
  language: Language;
  artStyle: ArtStyleId;
  comedyMode: ComedyMode;
  selectedStageId: string;
  unlockedStageNumber: number;
  clearedStageIds: string[];
  reviewerUnlockAll: boolean;
  bestEndlessWave: number;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  onSelectLanguage: (lang: Language) => void;
  onSelectArtStyle: (style: ArtStyleId) => void;
  onSelectMode: (mode: ComedyMode) => void;
  onSelectStage: (stageId: string) => void;
  onToggleReviewerUnlock: (val: boolean) => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onOpenHelp: () => void;
  onStart: () => void;
  onStartEndless: () => void;
}

export function TitleScreen({
  language,
  artStyle,
  comedyMode,
  selectedStageId,
  unlockedStageNumber,
  clearedStageIds,
  reviewerUnlockAll,
  bestEndlessWave,
  musicEnabled,
  sfxEnabled,
  onSelectLanguage,
  onSelectArtStyle,
  onSelectMode,
  onSelectStage,
  onToggleReviewerUnlock,
  onToggleMusic,
  onToggleSfx,
  onOpenHelp,
  onStart,
  onStartEndless,
}: TitleScreenProps) {
  const selectedStage = STAGES.find((s) => s.id === selectedStageId) ?? STAGES[0];

  return (
    <div className="title-wrapper">
      <div className="title-card wide">
        <div className="title-top-row">
          <span className="title-kicker">{t(language, 'titleKicker')}</span>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`ctrl-btn audio-btn ${musicEnabled ? '' : 'muted'}`}
              onClick={onToggleMusic}
              title={t(language, 'musicToggleTitle')}
            >
              🎵
            </button>
            <button
              type="button"
              className={`ctrl-btn audio-btn ${sfxEnabled ? '' : 'muted'}`}
              onClick={onToggleSfx}
              title={t(language, 'sfxToggleTitle')}
            >
              {sfxEnabled ? '🔊' : '🔇'}
            </button>
            <button type="button" className="ctrl-btn" onClick={onOpenHelp}>
              ❓ {t(language, 'helpBtnLabel')}
            </button>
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
        </div>

        <h1 className="title-heading">{t(language, 'gameTitle')}</h1>
        <p className="title-sub">
          <strong>{t(language, 'gameSubtitleName')}</strong> — {t(language, 'titleSub')}
        </p>

        <div className="stage-header-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h2 className="mode-section-label" style={{ margin: 0 }}>
              📅 {t(language, 'stageSelectHeading')}
            </h2>
            {bestEndlessWave > 0 && (
              <span className="best-endless-pill">
                🏆 {t(language, 'bestEndlessLabel')}: {bestEndlessWave}
              </span>
            )}
          </div>
          <label className="reviewer-toggle">
            <input
              type="checkbox"
              checked={reviewerUnlockAll}
              onChange={(e) => onToggleReviewerUnlock(e.target.checked)}
            />
            <span>{t(language, 'reviewerUnlockLabel')}</span>
          </label>
        </div>

        <div className="stage-grid">
          {STAGES.map((stage) => {
            const locked = !reviewerUnlockAll && stage.stageNumber > unlockedStageNumber;
            const cleared = clearedStageIds.includes(stage.id);
            const active = stage.id === selectedStageId;
            const boss = ENEMY_DEFS[stage.bossType];
            return (
              <button
                key={stage.id}
                type="button"
                disabled={locked}
                className={`stage-card ${active ? 'active' : ''} ${locked ? 'locked' : ''}`}
                onClick={() => onSelectStage(stage.id)}
              >
                <div className="stage-card-top">
                  <span className="stage-num">#{stage.stageNumber} · {loc(stage.dateLabel, language)}</span>
                  {cleared ? (
                    <span className="stage-pill cleared">{t(language, 'stageClearedBadge')}</span>
                  ) : locked ? (
                    <span className="stage-pill locked">{t(language, 'stageLockedBadge')}</span>
                  ) : (
                    <span className="stage-boss-ico" title={loc(boss.name, language)}>
                      {boss.icon}
                    </span>
                  )}
                </div>
                <div className="stage-card-title">{loc(stage.name, language)}</div>
                <div className="stage-card-boss">
                  {boss.icon} {loc(boss.name, language)}
                </div>
              </button>
            );
          })}
        </div>

        <h2 className="mode-section-label">🎨 {t(language, 'artStyleHeading')}</h2>
        <div className="art-style-grid">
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
              </button>
            );
          })}
        </div>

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

        <div className="title-actions">
          <button type="button" className="primary-btn" onClick={onStart}>
            {t(language, 'startSelectedStage')} #{selectedStage.stageNumber}: {loc(selectedStage.name, language)} →
          </button>
          <button type="button" className="endless-cta-btn" onClick={onStartEndless}>
            ♾️ {t(language, 'startEndlessBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}
