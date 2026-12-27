import { useEffect, useRef, useState } from 'react';
import { CreditCardModal } from './components/CreditCardModal';
import { DilemmaModal } from './components/DilemmaModal';
import { EndModal } from './components/EndModal';
import { FontShowcaseModal } from './components/FontShowcaseModal';
import { GameHud } from './components/GameHud';
import { HelpModal } from './components/HelpModal';
import { MiracleBar } from './components/MiracleBar';
import { TitleScreen } from './components/TitleScreen';
import { TowerPanel } from './components/TowerPanel';
import { UnitInspectorBar } from './components/UnitInspectorBar';
import { applyFontPreset, type FontPresetId, loadInitialFontPreset } from './data/fonts';
import { MIRACLE_ORDER } from './data/miracles';
import { TOWER_ORDER } from './data/towers';
import { GameEngine, LOGICAL_HEIGHT, LOGICAL_WIDTH } from './engine/GameEngine';
import type { Language } from './i18n/types';
import { StorybookRenderer } from './renderer/StorybookRenderer';
import type {
  ComedyMode,
  GameSnapshot,
  GameSpeed,
  MiracleType,
  TowerSpecId,
  TowerType,
} from './types/game';

export function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [snap, setSnap] = useState<GameSnapshot>(() => new GameEngine().getSnapshot());
  const [creditOpen, setCreditOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [fontOpen, setFontOpen] = useState(false);
  const [fontPresetId, setFontPresetId] = useState<FontPresetId>(() => loadInitialFontPreset());

  useEffect(() => {
    applyFontPreset(fontPresetId);
  }, [fontPresetId]);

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

  // Auto-pause simulation whenever Help, Credit Card, or Font Showcase modal is open!
  useEffect(() => {
    engineRef.current?.setModalPaused(helpOpen || creditOpen || fontOpen);
  }, [helpOpen, creditOpen, fontOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const engine = engineRef.current;
      if (!engine) return;
      if (e.key === '?' || (e.key.toLowerCase() === 'h' && !e.ctrlKey && !e.metaKey)) {
        setHelpOpen((prev) => !prev);
        return;
      }
      if (e.code === 'Escape') {
        if (fontOpen) {
          setFontOpen(false);
          return;
        }
        if (helpOpen) {
          setHelpOpen(false);
          return;
        }
        if (creditOpen) {
          setCreditOpen(false);
          return;
        }
        engine.clearSelection();
        return;
      }
      if (engine.phase !== 'playing' || helpOpen || creditOpen || fontOpen) return;
      if (engine.activeDilemma) {
        const lower = e.key.toLowerCase();
        const idx = lower === 'a' ? 0 : lower === 'b' ? 1 : lower === 'c' ? 2 : -1;
        if (idx >= 0 && engine.activeDilemma.choices[idx]) {
          engine.resolveDilemma(engine.activeDilemma.choices[idx].id);
        }
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        engine.togglePause();
      } else if (e.key >= '1' && e.key <= '8') {
        const idx = Number(e.key) - 1;
        if (TOWER_ORDER[idx]) engine.selectBuildType(TOWER_ORDER[idx]);
      } else {
        const lower = e.key.toLowerCase();
        const miracleMap: Record<string, MiracleType> = {
          q: MIRACLE_ORDER[0],
          w: MIRACLE_ORDER[1],
          e: MIRACLE_ORDER[2],
          r: MIRACLE_ORDER[3],
        };
        if (miracleMap[lower]) engine.castMiracle(miracleMap[lower]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [creditOpen, helpOpen, fontOpen]);

  const toLogicalCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: -100, y: -100 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * LOGICAL_WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * LOGICAL_HEIGHT,
    };
  };

  const handleSelectLanguage = (lang: Language) => engineRef.current?.setLanguage(lang);
  const handleSelectMode = (mode: ComedyMode) => engineRef.current?.setComedyMode(mode);
  const handleSelectStage = (stageId: string) => engineRef.current?.selectStage(stageId);
  const handleToggleReviewerUnlock = (val: boolean) => engineRef.current?.setReviewerUnlockAll(val);
  const handleSelectFontPreset = (id: FontPresetId) => {
    applyFontPreset(id);
    setFontPresetId(id);
  };
  const handleStart = () => {
    setCreditOpen(false);
    setHelpOpen(false);
    setFontOpen(false);
    engineRef.current?.startGame();
  };
  const handleNextStage = () => {
    setCreditOpen(false);
    setHelpOpen(false);
    setFontOpen(false);
    engineRef.current?.startNextStage();
  };
  const handleReturnTitle = () => {
    setCreditOpen(false);
    setHelpOpen(false);
    setFontOpen(false);
    engineRef.current?.returnToTitle();
  };
  const handleTogglePause = () => engineRef.current?.togglePause();
  const handleSetSpeed = (speed: GameSpeed) => engineRef.current?.setSpeed(speed);
  const handleSendWave = () => engineRef.current?.sendNextWave();
  const handleSelectBuild = (type: TowerType) => engineRef.current?.selectBuildType(type);
  const handleUpgrade = (specId?: TowerSpecId) => engineRef.current?.upgradeSelectedTower(specId);
  const handlePepTalk = () => engineRef.current?.pepTalkSelectedTower();
  const handleSell = () => engineRef.current?.sellSelectedTower();
  const handleCastMiracle = (type: MiracleType) => engineRef.current?.castMiracle(type);
  const handleBorrow = (amount: 120 | 250) => engineRef.current?.borrowCredit(amount);
  const handleRepay = (amount: number | 'all') => engineRef.current?.repayCredit(amount);

  if (snap.phase === 'title') {
    return (
      <>
        <TitleScreen
          language={snap.language}
          comedyMode={snap.comedyMode}
          selectedStageId={snap.stageId}
          unlockedStageNumber={snap.unlockedStageNumber}
          clearedStageIds={snap.clearedStageIds}
          reviewerUnlockAll={snap.reviewerUnlockAll}
          onSelectLanguage={handleSelectLanguage}
          onSelectMode={handleSelectMode}
          onSelectStage={handleSelectStage}
          onToggleReviewerUnlock={handleToggleReviewerUnlock}
          onOpenHelp={() => setHelpOpen(true)}
          onOpenFonts={() => setFontOpen(true)}
          onStart={handleStart}
        />
        {helpOpen && (
          <HelpModal
            language={snap.language}
            onChangeLanguage={handleSelectLanguage}
            onOpenFonts={() => {
              setHelpOpen(false);
              setFontOpen(true);
            }}
            onClose={() => setHelpOpen(false)}
          />
        )}
        {fontOpen && (
          <FontShowcaseModal
            language={snap.language}
            activePresetId={fontPresetId}
            onSelectPreset={handleSelectFontPreset}
            onClose={() => setFontOpen(false)}
          />
        )}
      </>
    );
  }

  return (
    <div className="app-shell">
      <GameHud
        snap={snap}
        onChangeLanguage={handleSelectLanguage}
        onChangeMode={handleSelectMode}
        onTogglePause={handleTogglePause}
        onSetSpeed={handleSetSpeed}
        onSendWave={handleSendWave}
        onOpenCredit={() => setCreditOpen(true)}
        onOpenHelp={() => setHelpOpen(true)}
        onOpenFonts={() => setFontOpen(true)}
        onReturnTitle={handleReturnTitle}
      />

      <main className="game-main">
        <div className="canvas-column">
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
                  <span>{snap.bossState.name}</span>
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

          <UnitInspectorBar
            language={snap.language}
            unit={snap.selectedUnit}
            onClear={() => engineRef.current?.clearSelectedUnit()}
          />

          <MiracleBar snap={snap} onCast={handleCastMiracle} />
        </div>

        <TowerPanel
          snap={snap}
          onSelectBuild={handleSelectBuild}
          onUpgrade={handleUpgrade}
          onPepTalk={handlePepTalk}
          onSell={handleSell}
        />
      </main>

      {creditOpen && (
        <CreditCardModal
          snap={snap}
          onBorrow={handleBorrow}
          onRepay={handleRepay}
          onClose={() => setCreditOpen(false)}
        />
      )}

      {helpOpen && (
        <HelpModal
          language={snap.language}
          onChangeLanguage={handleSelectLanguage}
          onOpenFonts={() => {
            setHelpOpen(false);
            setFontOpen(true);
          }}
          onClose={() => setHelpOpen(false)}
        />
      )}

      {fontOpen && (
        <FontShowcaseModal
          language={snap.language}
          activePresetId={fontPresetId}
          onSelectPreset={handleSelectFontPreset}
          onClose={() => setFontOpen(false)}
        />
      )}

      {snap.activeDilemma && (
        <DilemmaModal
          card={snap.activeDilemma}
          language={snap.language}
          comedyMode={snap.comedyMode}
          onChoose={(choiceId) => engineRef.current?.resolveDilemma(choiceId)}
          onChangeLanguage={handleSelectLanguage}
          onChangeMode={handleSelectMode}
        />
      )}

      {(snap.phase === 'victory' || snap.phase === 'burnout') && (
        <EndModal
          snap={snap}
          message={engineRef.current?.endMessage ?? ''}
          onReplay={handleStart}
          onNextStage={handleNextStage}
          onTitle={handleReturnTitle}
        />
      )}
    </div>
  );
}

export default App;
