import { useState } from 'react';
import type { ArtStyleId } from '../data/artStyles';
import { getTowerStats, TOWER_DEFS, TOWER_ORDER } from '../data/towers';
import { loc, t } from '../i18n/translations';
import { spriteManager } from '../renderer/SpriteManager';
import type { GameSnapshot, TowerSpecId, TowerType } from '../types/game';

interface TowerPanelProps {
  snap: GameSnapshot;
  onSelectBuild: (type: TowerType) => void;
  onUpgrade: (specId?: TowerSpecId) => void;
  onPepTalk: () => void;
  onSell: () => void;
}

function TowerPortrait({
  styleId,
  type,
  icon,
  alt,
  className,
}: {
  styleId: ArtStyleId;
  type: TowerType;
  icon: string;
  alt: string;
  className: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const src = spriteManager.getTowerPortraitUrl(styleId, type);

  if (failedSrc === src) {
    return (
      <span className={`${className} portrait-fallback`} aria-hidden="true">
        {icon}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  );
}

export function TowerPanel({
  snap,
  onSelectBuild,
  onUpgrade,
  onPepTalk,
  onSell,
}: TowerPanelProps) {
  const lang = snap.language;
  const selected = snap.selectedTower;
  const selectedDef = selected ? TOWER_DEFS[selected.type] : null;
  const currentStats = selected ? getTowerStats(selected) : null;
  const refund = selected ? Math.round(selected.totalSpent * snap.sellRefundRatio) : 0;

  const previewDef =
    !selected && snap.selectedBuildType ? TOWER_DEFS[snap.selectedBuildType] : null;
  const previewStats = previewDef ? previewDef.levels[0] : null;

  return (
    <aside className="side-panel">
      <h2 className="panel-heading">
        <span>{t(lang, 'arsenalHeading')}</span>
        <span style={{ fontSize: '0.72rem', opacity: 0.78 }}>{snap.stageDateLabel}</span>
      </h2>

      <div className="tower-grid">
        {TOWER_ORDER.map((type) => {
          const def = TOWER_DEFS[type];
          const base = def.levels[0];
          const isSelected = snap.selectedBuildType === type;
          const canAfford = snap.budget >= base.upgradeCost;

          return (
            <button
              key={type}
              type="button"
              className={`tower-card compact ${isSelected ? 'selected' : ''} ${!canAfford ? 'unaffordable' : ''}`}
              onClick={() => onSelectBuild(type)}
              title={`${loc(def.name, lang)} — ${loc(base.summary, lang)}`}
            >
              <div className="tower-card-top">
                <span className="tower-card-portrait-row">
                  <TowerPortrait
                    styleId={snap.artStyle}
                    type={type}
                    icon={def.icon}
                    alt={loc(def.shortName, lang)}
                    className="tower-portrait-img"
                  />
                  <span className="tower-hotkey-pill">{def.hotkey}</span>
                </span>
                <span className="tower-cost">{base.upgradeCost}€</span>
              </div>
              <div className="tower-mini-title">{loc(def.shortName, lang)}</div>
              <div className="tower-role">{loc(def.role, lang)}</div>
            </button>
          );
        })}
      </div>

      {selected && selectedDef && currentStats ? (
        <div className="inspector-box">
          <h3 className="panel-heading">
            <span className="inspector-title-with-img">
              <TowerPortrait
                styleId={snap.artStyle}
                type={selected.type}
                icon={selectedDef.icon}
                alt={loc(selectedDef.shortName, lang)}
                className="tower-preview-portrait"
              />
              <span>{loc(selectedDef.shortName, lang)}</span>
            </span>
            <span className="inspector-level-tag">
              Lv.{selected.level}/3
            </span>
          </h3>
          {currentStats.specName && (
            <div className="spec-badge">★ {loc(currentStats.specName, lang)}</div>
          )}
          <p className="inspector-quip">“{selected.quipText}”</p>
          <p className="inspector-summary">{loc(currentStats.summary, lang)}</p>

          <div className="inspector-stats">
            {currentStats.damage > 0 && (
              <span>
                {t(lang, 'statDamage')}: {currentStats.damage}
              </span>
            )}
            <span>
              {t(lang, 'statRange')}: {Math.round(currentStats.range * selected.buffedRange)}
            </span>
            {currentStats.fireRate > 0 && (
              <span>
                {t(lang, 'statRate')}:{' '}
                {(
                  currentStats.fireRate *
                  selected.buffedFireRate *
                  (selected.burnedOut ? 0.5 : 1)
                ).toFixed(2)}
                /s
              </span>
            )}
            {currentStats.buffFireRate && (
              <span>
                {t(lang, 'statSpeedBuff')}: +{Math.round(currentStats.buffFireRate * 100)}%
              </span>
            )}
            {currentStats.buffRange && (
              <span>
                {t(lang, 'statRangeBuff')}: +{Math.round(currentStats.buffRange * 100)}%
              </span>
            )}
            {currentStats.pulseBatteryHeal && (
              <span>
                {t(lang, 'statHealBattery')}: +{currentStats.pulseBatteryHeal}%
              </span>
            )}
            {currentStats.luckyBonusRatio && (
              <span>
                {t(lang, 'statLuckyLoot')}: +{Math.round(currentStats.luckyBonusRatio * 100)}%€
              </span>
            )}
            {currentStats.waveIncome && (
              <span>
                {t(lang, 'statWaveIncome')}: +{currentStats.waveIncome}€
              </span>
            )}
            {currentStats.interestReduction && (
              <span>
                {t(lang, 'statInterestCut')}: -{Math.round(currentStats.interestReduction * 100)}%
              </span>
            )}
            <span>
              {t(lang, 'statSoothed')}: {selected.kills}
            </span>
          </div>

          {selectedDef.canBurnOut ? (
            <div className="battery-wrap">
              <div className="battery-label">
                <span>⚡ {t(lang, 'statBattery')}</span>
                <span>{Math.round(selected.battery)}%</span>
              </div>
              <div className="battery-track">
                <div
                  className={`battery-fill ${selected.burnedOut ? 'danger' : selected.battery < 40 ? 'warn' : ''}`}
                  style={{ width: `${Math.max(0, Math.min(100, selected.battery))}%` }}
                />
              </div>
              {selected.burnedOut && (
                <div className="burnout-note">🚽 {t(lang, 'burnedOutBadge')}</div>
              )}
              {selected.hearthProtected && (
                <div className="aura-note">☕ {t(lang, 'hearthProtected')}</div>
              )}
              <button
                type="button"
                className="pep-btn"
                disabled={snap.budget < snap.pepTalkCost || selected.pepTalkCooldown > 0}
                onClick={onPepTalk}
              >
                {t(lang, 'pepTalkBtn')} ({snap.pepTalkCost}€)
                {selected.pepTalkCooldown > 0 ? ` · ${Math.ceil(selected.pepTalkCooldown)}s` : ''}
              </button>
            </div>
          ) : (
            <div className="aura-note">💚 {t(lang, 'neverBurnsOut')}</div>
          )}

          {selected.isBuffed && (
            <div className="aura-note">🍷 {t(lang, 'auraWarmed')}</div>
          )}
          {selected.isRangeBuffed && (
            <div className="aura-note">📊 {t(lang, 'auraRangeBoost')}</div>
          )}

          {selected.level === 1 && (
            <button
              type="button"
              className="upgrade-btn"
              disabled={snap.budget < selectedDef.levels[1].upgradeCost}
              onClick={() => onUpgrade()}
            >
              <span>
                {t(lang, 'upgradeLv2')} ({selectedDef.levels[1].upgradeCost}€)
              </span>
              <span className="upgrade-btn-sub">{loc(selectedDef.levels[1].summary, lang)}</span>
            </button>
          )}

          {selected.level === 2 && (
            <div className="spec-chooser">
              <div className="spec-chooser-title">{t(lang, 'chooseSpec')}</div>
              {selectedDef.specs.map((spec) => (
                <button
                  key={spec.specId}
                  type="button"
                  className="spec-btn"
                  disabled={snap.budget < spec.upgradeCost}
                  onClick={() => onUpgrade(spec.specId)}
                >
                  <div className="spec-btn-top">
                    <span>{spec.specName ? loc(spec.specName, lang) : 'Lv.3'}</span>
                    <span>{spec.upgradeCost}€</span>
                  </div>
                  <div className="spec-btn-desc">{loc(spec.summary, lang)}</div>
                </button>
              ))}
            </div>
          )}

          {selected.level === 3 && (
            <div className="mastery-note">{t(lang, 'maxMastery')}</div>
          )}

          <button type="button" className="sell-btn" onClick={onSell}>
            {t(lang, 'sellTower')} (+{refund}€)
          </button>
        </div>
      ) : previewDef && previewStats ? (
        <div className="inspector-box tower-preview-box">
          <h3 className="panel-heading">
            <span className="inspector-title-with-img">
              <TowerPortrait
                styleId={snap.artStyle}
                type={previewDef.type}
                icon={previewDef.icon}
                alt={loc(previewDef.name, lang)}
                className="tower-preview-portrait"
              />
              <span>{loc(previewDef.name, lang)}</span>
            </span>
            <span className="inspector-level-tag">
              {previewStats.upgradeCost}€
            </span>
          </h3>
          <div className="spec-badge" style={{ background: '#e6a82e', color: '#2b211a' }}>
            {t(lang, 'towerPreviewBadge')} · {loc(previewDef.role, lang)}
          </div>
          <p className="tower-preview-desc">{loc(previewStats.summary, lang)}</p>
          <div className="inspector-stats">
            {previewStats.damage > 0 && (
              <span>
                {t(lang, 'statDamage')}: {previewStats.damage}
              </span>
            )}
            <span>
              {t(lang, 'statRange')}: {previewStats.range}
            </span>
            {previewStats.fireRate > 0 && (
              <span>
                {t(lang, 'statRate')}: {previewStats.fireRate.toFixed(2)}/s
              </span>
            )}
            {previewStats.buffFireRate && (
              <span>
                {t(lang, 'statSpeedBuff')}: +{Math.round(previewStats.buffFireRate * 100)}%
              </span>
            )}
            {previewStats.buffRange && (
              <span>
                {t(lang, 'statRangeBuff')}: +{Math.round(previewStats.buffRange * 100)}%
              </span>
            )}
            {previewStats.pulseBatteryHeal && (
              <span>
                {t(lang, 'statHealBattery')}: +{previewStats.pulseBatteryHeal}%
              </span>
            )}
            {previewStats.luckyBonusRatio && (
              <span>
                {t(lang, 'statLuckyLoot')}: +{Math.round(previewStats.luckyBonusRatio * 100)}%€
              </span>
            )}
            {previewStats.waveIncome && (
              <span>
                {t(lang, 'statWaveIncome')}: +{previewStats.waveIncome}€
              </span>
            )}
            {previewStats.interestReduction && (
              <span>
                {t(lang, 'statInterestCut')}: -{Math.round(previewStats.interestReduction * 100)}%
              </span>
            )}
          </div>
          <div className="aura-note" style={{ marginTop: 6 }}>
            {previewDef.canBurnOut
              ? `⚡ ${t(lang, 'towerPreviewTapHint')}`
              : `💚 ${t(lang, 'neverBurnsOut')} · ${t(lang, 'towerPreviewTapHint')}`}
          </div>
        </div>
      ) : (
        <div className="inspector-box" style={{ textAlign: 'center', fontSize: '0.78rem' }}>
          {t(lang, 'inspectorHint')}
        </div>
      )}

      <div className="hotkey-hint">{t(lang, 'hotkeysHint')}</div>
    </aside>
  );
}
