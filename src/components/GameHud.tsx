import { COMEDY_MODES } from '../data/comedy';
import { loc, t } from '../i18n/translations';
import type { Language } from '../i18n/types';
import type { ComedyMode, GameSnapshot, GameSpeed } from '../types/game';

interface GameHudProps {
  snap: GameSnapshot;
  onChangeLanguage: (lang: Language) => void;
  onChangeMode: (mode: ComedyMode) => void;
  onTogglePause: () => void;
  onSetSpeed: (speed: GameSpeed) => void;
  onSendWave: () => void;
  onOpenCredit: () => void;
  onOpenHelp: () => void;
  onOpenFonts: () => void;
  onReturnTitle: () => void;
}

export function GameHud({
  snap,
  onChangeLanguage,
  onChangeMode,
  onTogglePause,
  onSetSpeed,
  onSendWave,
  onOpenCredit,
  onOpenHelp,
  onOpenFonts,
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
        <div className="stat-chip stage-pill-hud" title={snap.stageName}>
          <span>📅</span>
          <span>#{snap.stageNumber}</span>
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
            {t(snap.language, 'waveLabel')} {snap.wave}/{snap.totalWaves}
          </span>
        </div>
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
          className="ctrl-btn font-trigger"
          onClick={onOpenFonts}
          title={t(snap.language, 'fontModalTitle')}
        >
          Aa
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
