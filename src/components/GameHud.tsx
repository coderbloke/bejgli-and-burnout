import { ART_STYLES, type ArtStyleId } from '../data/artStyles';
import { COMEDY_MODES } from '../data/comedy';
import { loc, t } from '../i18n/translations';
import type { Language } from '../i18n/types';
import type { ComedyMode, GameSnapshot, GameSpeed } from '../types/game';

interface GameHudProps {
  snap: GameSnapshot;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  onChangeLanguage: (lang: Language) => void;
  onChangeArtStyle: (style: ArtStyleId) => void;
  onChangeMode: (mode: ComedyMode) => void;
  onTogglePause: () => void;
  onSetSpeed: (speed: GameSpeed) => void;
  onSendWave: () => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onOpenCredit: () => void;
  onOpenHelp: () => void;
  onOpenSettings: () => void;
  onReturnTitle: () => void;
}

export function GameHud({
  snap,
  musicEnabled,
  sfxEnabled,
  onChangeLanguage,
  onChangeArtStyle,
  onChangeMode,
  onTogglePause,
  onSetSpeed,
  onSendWave,
  onToggleMusic,
  onToggleSfx,
  onOpenCredit,
  onOpenHelp,
  onOpenSettings,
  onReturnTitle,
}: GameHudProps) {
  return (
    <header className="hud-bar">
      <div className="hud-stats">
        <button
          type="button"
          className="ctrl-btn"
          onClick={onReturnTitle}
          title={t(snap.language, 'backToTitle')}
        >
          {t(snap.language, 'backToTitle')}
        </button>
        <div
          className={`stat-chip ${snap.endlessMode ? 'endless-pill' : 'stage-pill-hud'}`}
          title={snap.stageName}
        >
          <span>{snap.endlessMode ? '♾️' : '📅'}</span>
          <span>
            {snap.endlessMode
              ? `${t(snap.language, 'endlessYearShort')} ${snap.endlessYear}`
              : `#${snap.stageNumber}`}
          </span>
        </div>
        <div className="stat-chip budget" title={t(snap.language, 'budgetTitle')}>
          <span>💶</span>
          <span>{snap.budget}€</span>
        </div>
        <button
          type="button"
          className={`stat-chip credit-chip ${snap.creditDebt > 0 ? 'has-debt' : ''}`}
          onClick={onOpenCredit}
          title={t(snap.language, 'creditModalTitle')}
        >
          <span>💳</span>
          <span>
            {snap.creditDebt > 0 ? `-${snap.creditDebt}€` : t(snap.language, 'creditBtn')}
          </span>
        </button>
        <div className="stat-chip sanity" title={t(snap.language, 'sanityTitle')}>
          <span>❤️</span>
          <span>
            {snap.sanity}/{snap.maxSanity}
          </span>
        </div>
        <div className="stat-chip spirit" title={t(snap.language, 'spiritTitle')}>
          <span>✨</span>
          <span>
            {snap.spirit}/{snap.maxSpirit}
          </span>
        </div>
        <div className="stat-chip wave" title={snap.waveTitle}>
          <span>🎄</span>
          <span>
            {t(snap.language, 'waveLabel')} {snap.wave}/
            {snap.endlessMode ? '∞' : snap.totalWaves}
          </span>
        </div>
        {snap.activeModifier && (
          <div
            className="stat-chip modifier-chip"
            title={`${snap.activeModifier.name}: ${snap.activeModifier.description}`}
          >
            <span>{snap.activeModifier.icon}</span>
            <span>{snap.activeModifier.name}</span>
          </div>
        )}
        {(snap.activeWaveFireRateBoost > 0 || snap.nextWaveFireRateBoost > 0) && (
          <div className="stat-chip boost-chip">
            <span>🔥</span>
            <span>
              +{Math.round((snap.activeWaveFireRateBoost || snap.nextWaveFireRateBoost) * 100)}%
            </span>
          </div>
        )}
      </div>

      <div className="hud-controls">
        <button
          type="button"
          className={`ctrl-btn audio-btn ${musicEnabled ? '' : 'muted'}`}
          onClick={onToggleMusic}
          title={t(snap.language, 'musicToggleTitle')}
        >
          🎵
        </button>
        <button
          type="button"
          className={`ctrl-btn audio-btn ${sfxEnabled ? '' : 'muted'}`}
          onClick={onToggleSfx}
          title={t(snap.language, 'sfxToggleTitle')}
        >
          {sfxEnabled ? '🔊' : '🔇'}
        </button>
        <button
          type="button"
          className="ctrl-btn settings-btn"
          onClick={onOpenSettings}
          title={t(snap.language, 'settingsBtnLabel')}
          aria-label={t(snap.language, 'settingsBtnLabel')}
        >
          ⚙️
        </button>
        <button
          type="button"
          className="ctrl-btn help-trigger"
          onClick={onOpenHelp}
          title={`${t(snap.language, 'helpModalTitle')} (H)`}
        >
          ❓ {t(snap.language, 'helpBtnLabel')}
        </button>

        <div className="lang-toggle compact" role="group" aria-label="Language">
          <button
            type="button"
            className={`lang-btn ${snap.language === 'en' ? 'active' : ''}`}
            onClick={() => onChangeLanguage('en')}
          >
            EN
          </button>
          <button
            type="button"
            className={`lang-btn ${snap.language === 'hu' ? 'active' : ''}`}
            onClick={() => onChangeLanguage('hu')}
          >
            HU
          </button>
        </div>

        <select
          className="mode-select-pill style-select-pill"
          aria-label={t(snap.language, 'artStyleHeading')}
          title={t(snap.language, 'artStyleHeading')}
          value={snap.artStyle}
          onChange={(e) => onChangeArtStyle(e.target.value as ArtStyleId)}
        >
          {ART_STYLES.map((s) => (
            <option key={s.id} value={s.id}>
              🎨 {s.code}: {loc(s.label, snap.language)}
            </option>
          ))}
        </select>

        <select
          className="mode-select-pill"
          aria-label="Comedy Mode"
          value={snap.comedyMode}
          onChange={(e) => onChangeMode(e.target.value as ComedyMode)}
        >
          {COMEDY_MODES.map((m) => (
            <option key={m.id} value={m.id}>
              {loc(m.label, snap.language)}
            </option>
          ))}
        </select>

        <button
          type="button"
          className={`ctrl-btn ${snap.paused ? 'active' : ''}`}
          onClick={onTogglePause}
        >
          {snap.paused ? `▶ ${t(snap.language, 'resume')}` : `⏸ ${t(snap.language, 'pause')}`}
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
            ? t(snap.language, 'sendWave1')
            : snap.canSendEarly
              ? `${t(snap.language, 'sendWaveEarly')} ${snap.wave + 1} (+${snap.earlyWaveBonus}€)`
              : `${snap.enemiesRemaining} ${t(snap.language, 'leftSuffix')}`}
        </button>
      </div>
    </header>
  );
}
