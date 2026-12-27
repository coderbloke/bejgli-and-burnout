import { useEffect, useRef, useState } from 'react';
import { EndModal } from './components/EndModal';
import { GameHud } from './components/GameHud';
import { TitleScreen } from './components/TitleScreen';
import { TowerPanel } from './components/TowerPanel';
import { TOWER_ORDER } from './data/towers';
import { GameEngine, LOGICAL_HEIGHT, LOGICAL_WIDTH } from './engine/GameEngine';
import { StorybookRenderer } from './renderer/StorybookRenderer';
import type { ComedyMode, GameSnapshot, GameSpeed, TowerType } from './types/game';

export function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [snap, setSnap] = useState<GameSnapshot>(() => new GameEngine().getSnapshot());

  useEffect(() => {
    const engine = new GameEngine((nextSnap) => setSnap(nextSnap));
    engineRef.current = engine;
    const renderer = new StorybookRenderer();
    setSnap(engine.getSnapshot());

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      engine.tick(dt);

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = LOGICAL_WIDTH * dpr;
        const targetH = LOGICAL_HEIGHT * dpr;
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          renderer.render(ctx, engine);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const engine = engineRef.current;
      if (!engine || engine.phase !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        engine.togglePause();
      } else if (e.code === 'Escape') {
        engine.clearSelection();
      } else if (e.key === '1' || e.key === '2' || e.key === '3') {
        const idx = Number(e.key) - 1;
        engine.selectBuildType(TOWER_ORDER[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toLogicalCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: -100, y: -100 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * LOGICAL_WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * LOGICAL_HEIGHT,
    };
  };

  const handleSelectMode = (mode: ComedyMode) => engineRef.current?.setComedyMode(mode);
  const handleStart = () => engineRef.current?.startGame();
  const handleReturnTitle = () => engineRef.current?.returnToTitle();
  const handleTogglePause = () => engineRef.current?.togglePause();
  const handleSetSpeed = (speed: GameSpeed) => engineRef.current?.setSpeed(speed);
  const handleSendWave = () => engineRef.current?.sendNextWave();
  const handleSelectBuild = (type: TowerType) => engineRef.current?.selectBuildType(type);
  const handleUpgrade = () => engineRef.current?.upgradeSelectedTower();
  const handleSell = () => engineRef.current?.sellSelectedTower();

  if (snap.phase === 'title') {
    return (
      <TitleScreen
        comedyMode={snap.comedyMode}
        onSelectMode={handleSelectMode}
        onStart={handleStart}
      />
    );
  }

  return (
    <div className="app-shell">
      <GameHud
        snap={snap}
        onChangeMode={handleSelectMode}
        onTogglePause={handleTogglePause}
        onSetSpeed={handleSetSpeed}
        onSendWave={handleSendWave}
        onReturnTitle={handleReturnTitle}
      />

      <main className="game-main">
        <div className="canvas-frame">
          <canvas
            ref={canvasRef}
            className="game-canvas"
            onMouseMove={(e) => {
              const pt = toLogicalCoords(e);
              engineRef.current?.handlePointerMove(pt.x, pt.y);
            }}
            onClick={(e) => {
              const pt = toLogicalCoords(e);
              engineRef.current?.handleCanvasClick(pt.x, pt.y);
            }}
          />

          {snap.activeBanner && (
            <div className={`canvas-banner ${snap.activeBanner.tone}`}>
              {snap.activeBanner.text}
            </div>
          )}

          {snap.bossState && (
            <div className="boss-bar-wrap">
              <div className="boss-bar-label">
                <span>🎤 {snap.bossState.name}</span>
                <span>
                  {snap.bossState.hp} / {snap.bossState.maxHp}
                </span>
              </div>
              <div className="boss-bar-track">
                <div
                  className="boss-bar-fill"
                  style={{
                    width: `${Math.max(0, (snap.bossState.hp / snap.bossState.maxHp) * 100)}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <TowerPanel
          snap={snap}
          onSelectBuild={handleSelectBuild}
          onUpgrade={handleUpgrade}
          onSell={handleSell}
        />
      </main>

      {(snap.phase === 'victory' || snap.phase === 'burnout') && (
        <EndModal
          snap={snap}
          message={engineRef.current?.endMessage ?? ''}
          onReplay={handleStart}
          onTitle={handleReturnTitle}
        />
      )}
    </div>
  );
}

export default App;
