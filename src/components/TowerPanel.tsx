import { TOWER_DEFS, TOWER_ORDER } from '../data/towers';
import type { GameSnapshot, TowerType } from '../types/game';

interface TowerPanelProps {
  snap: GameSnapshot;
  onSelectBuild: (type: TowerType) => void;
  onUpgrade: () => void;
  onSell: () => void;
}

export function TowerPanel({ snap, onSelectBuild, onUpgrade, onSell }: TowerPanelProps) {
  const selected = snap.selectedTower;
  const selectedDef = selected ? TOWER_DEFS[selected.type] : null;
  const currentStats = selected && selectedDef ? selectedDef.levels[selected.level - 1] : null;
  const nextStats =
    selected && selectedDef && selected.level < 3
      ? selectedDef.levels[selected.level === 1 ? 1 : 2]
      : null;
  const refund = selected ? Math.round(selected.totalSpent * snap.sellRefundRatio) : 0;

  return (
    <aside className="side-panel">
      <h2 className="panel-heading">
        <span>Holiday Arsenal</span>
        <span style={{ fontSize: '0.74rem', color: '#6c5b4f' }}>{snap.stageDateLabel}</span>
      </h2>

      {TOWER_ORDER.map((type) => {
        const def = TOWER_DEFS[type];
        const base = def.levels[0];
        const isSelected = snap.selectedBuildType === type;
        const canAfford = snap.budget >= base.upgradeCost;

        return (
          <button
            key={type}
            type="button"
            className={`tower-card ${isSelected ? 'selected' : ''} ${!canAfford ? 'unaffordable' : ''}`}
            onClick={() => onSelectBuild(type)}
          >
            <div className="tower-card-top">
              <span className="tower-card-name">
                {def.icon} {def.shortName} [{def.hotkey}]
              </span>
              <span className="tower-cost">{base.upgradeCost}€</span>
            </div>
            <div className="tower-role">{def.role}</div>
            <div className="tower-mini-stats">{base.summary}</div>
          </button>
        );
      })}

      {selected && selectedDef && currentStats ? (
        <div className="inspector-box">
          <h3 className="panel-heading">
            <span>
              {selectedDef.icon} {selectedDef.shortName}
            </span>
            <span style={{ fontSize: '0.8rem', color: '#9b2c3b' }}>
              Lv.{selected.level}/3
            </span>
          </h3>
          <p className="inspector-quip">“{selected.quipText}”</p>
          <div className="inspector-stats">
            {currentStats.damage > 0 ? (
              <span>Damage: {currentStats.damage}</span>
            ) : (
              <span>Speed Buff: +{Math.round((currentStats.buffFireRate ?? 0) * 100)}%</span>
            )}
            <span>
              Range: {Math.round(currentStats.range * selected.buffedRange)}
            </span>
            {currentStats.fireRate > 0 ? (
              <span>
                Rate: {(currentStats.fireRate * selected.buffedFireRate).toFixed(2)}/s
              </span>
            ) : (
              <span>Range Buff: +{Math.round((currentStats.buffRange ?? 0) * 100)}%</span>
            )}
            <span>Soothed: {selected.kills}</span>
          </div>
          {selected.isBuffed && (
            <div style={{ fontSize: '0.73rem', fontWeight: 800, color: '#9b2c3b' }}>
              🍷 Warmed by Forralt Bor Aura!
            </div>
          )}

          {nextStats ? (
            <button
              type="button"
              className="upgrade-btn"
              disabled={snap.budget < nextStats.upgradeCost}
              onClick={onUpgrade}
            >
              Upgrade Lv.{nextStats.level} ({nextStats.upgradeCost}€)
            </button>
          ) : (
            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                textAlign: 'center',
                color: '#2d6a4f',
              }}
            >
              ★ Max Holiday Mastery
            </div>
          )}

          <button type="button" className="sell-btn" onClick={onSell}>
            Sell Tower (+{refund}€)
          </button>
        </div>
      ) : (
        <div className="inspector-box" style={{ textAlign: 'center', fontSize: '0.8rem' }}>
          Click a glowing pad to build, or click any placed tower to upgrade or sell.
        </div>
      )}

      <div className="hotkey-hint">
        Keys: <strong>1–3</strong> towers · <strong>Space</strong> pause · <strong>Esc</strong> cancel
      </div>
    </aside>
  );
}
