import { useEffect, useRef, useState } from 'react';
import { SoundEngine } from './audio/SoundEngine';
import { CreditCardModal } from './components/CreditCardModal';
import { DilemmaModal } from './components/DilemmaModal';
import { EndModal } from './components/EndModal';
import { GameHud } from './components/GameHud';
import { HelpModal } from './components/HelpModal';
import { MiracleBar } from './components/MiracleBar';
import { SettingsModal } from './components/SettingsModal';
import { TitleScreen } from './components/TitleScreen';
import { TowerPanel } from './components/TowerPanel';
import { UnitInspectorBar } from './components/UnitInspectorBar';
import { applyArtStyle, type ArtStyleId } from './data/artStyles';
import { MIRACLE_ORDER } from './data/miracles';
import { TOWER_ORDER } from './data/towers';
import { WALKER_ORDER } from './data/walkers';
import { GameEngine, LOGICAL_HEIGHT, LOGICAL_WIDTH } from './engine/GameEngine';
import type { Language } from './i18n/types';
import { spriteManager } from './renderer/SpriteManager';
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
  const soundRef = useRef<SoundEngine | null>(null);
  const [snap, setSnap] = useState<GameSnapshot>(() => new GameEngine().getSnapshot());
  const [creditOpen, setCreditOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  useEffect(() => {
    const sound = new SoundEngine();
    soundRef.current = sound;
    setMusicEnabled(sound.musicEnabled);
    setSfxEnabled(sound.sfxEnabled);

    const engine = new GameEngine((nextSnap) => setSnap(nextSnap));
    engine.setSoundHandler((ev) => sound.play(ev));
    engineRef.current = engine;
    const renderer = new StorybookRenderer();
    const initialSnap = engine.getSnapshot();
    applyArtStyle(initialSnap.artStyle);
    spriteManager.preloadStyle(initialSnap.artStyle, TOWER_ORDER, WALKER_ORDER);
    setSnap(initialSnap);

    const unlockOnce = () => {
      sound.unlock();
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce);
    window.addEventListener('keydown', unlockOnce);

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
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
  }, []);

  // Auto-pause simulation whenever Help Cheat Sheet, Settings, or Credit Card modal is open!
  useEffect(() => {
    engineRef.current?.setModalPaused(helpOpen || creditOpen || settingsOpen);
  }, [helpOpen, creditOpen, settingsOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const engine = engineRef.current;
      if (!engine) return;
      if (e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.metaKey) {
        if (soundRef.current) setMusicEnabled(soundRef.current.toggleMusic());
        return;
      }
      if (e.key === '?' || (e.key.toLowerCase() === 'h' && !e.ctrlKey && !e.metaKey)) {
        setHelpOpen((prev) => !prev);
        return;
      }
      if (e.code === 'Escape') {
        if (settingsOpen) {
          setSettingsOpen(false);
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
      if (engine.phase !== 'playing' || helpOpen || creditOpen || settingsOpen) return;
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
  }, [creditOpen, helpOpen, settingsOpen]);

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
  const handleSelectArtStyle = (style: ArtStyleId) => {
    applyArtStyle(style);
    spriteManager.preloadStyle(style, TOWER_ORDER, WALKER_ORDER);
    engineRef.current?.setArtStyle(style);
  };
  const handleSelectMode = (mode: ComedyMode) => engineRef.current?.setComedyMode(mode);
  const handleSelectStage = (stageId: string) => engineRef.current?.selectStage(stageId);
  const handleToggleReviewerUnlock = (val: boolean) => engineRef.current?.setReviewerUnlockAll(val);
  const handleToggleMusic = () => {
    if (soundRef.current) setMusicEnabled(soundRef.current.toggleMusic());
  };
  const handleToggleSfx = () => {
    if (soundRef.current) setSfxEnabled(soundRef.current.toggleSfx());
  };
  const handleStart = () => {
    soundRef.current?.unlock();
    setCreditOpen(false);
    setHelpOpen(false);
    setSettingsOpen(false);
    engineRef.current?.startGame();
  };
  const handleStartEndless = () => {
    soundRef.current?.unlock();
    setCreditOpen(false);
    setHelpOpen(false);
    setSettingsOpen(false);
    engineRef.current?.startEndlessGame();
  };
  const handleContinueEndless = () => {
    soundRef.current?.unlock();
    setCreditOpen(false);
    setHelpOpen(false);
    setSettingsOpen(false);
    engineRef.current?.continueIntoEndless();
  };
  const handleNextStage = () => {
    soundRef.current?.unlock();
    setCreditOpen(false);
    setHelpOpen(false);
    setSettingsOpen(false);
    engineRef.current?.startNextStage();
  };
  const handleReturnTitle = () => {
    setCreditOpen(false);
    setHelpOpen(false);
    setSettingsOpen(false);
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
          artStyle={snap.artStyle}
          comedyMode={snap.comedyMode}
          selectedStageId={snap.stageId}
          unlockedStageNumber={snap.unlockedStageNumber}
          clearedStageIds={snap.clearedStageIds}
          reviewerUnlockAll={snap.reviewerUnlockAll}
          bestEndlessWave={snap.bestEndlessWave}
          musicEnabled={musicEnabled}
          sfxEnabled={sfxEnabled}
          onSelectLanguage={handleSelectLanguage}
          onSelectArtStyle={handleSelectArtStyle}
          onSelectMode={handleSelectMode}
          onSelectStage={handleSelectStage}
          onToggleReviewerUnlock={handleToggleReviewerUnlock}
          onToggleMusic={handleToggleMusic}
          onToggleSfx={handleToggleSfx}
          onOpenHelp={() => setHelpOpen(true)}
          onStart={handleStart}
          onStartEndless={handleStartEndless}
        />
        {helpOpen && (
          <HelpModal
            language={snap.language}
            artStyle={snap.artStyle}
            onChangeLanguage={handleSelectLanguage}
            onClose={() => setHelpOpen(false)}
          />
        )}
      </>
    );
  }

  return (
    <div className="app-shell">
      <GameHud
        snap={snap}
        musicEnabled={musicEnabled}
        sfxEnabled={sfxEnabled}
        onChangeLanguage={handleSelectLanguage}
        onChangeArtStyle={handleSelectArtStyle}
        onChangeMode={handleSelectMode}
        onTogglePause={handleTogglePause}
        onSetSpeed={handleSetSpeed}
        onSendWave={handleSendWave}
        onToggleMusic={handleToggleMusic}
        onToggleSfx={handleToggleSfx}
        onOpenCredit={() => setCreditOpen(true)}
        onOpenHelp={() => setHelpOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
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
            artStyle={snap.artStyle}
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
          artStyle={snap.artStyle}
          onChangeLanguage={handleSelectLanguage}
          onClose={() => setHelpOpen(false)}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          language={snap.language}
          artStyle={snap.artStyle}
          comedyMode={snap.comedyMode}
          musicEnabled={musicEnabled}
          sfxEnabled={sfxEnabled}
          onSelectArtStyle={handleSelectArtStyle}
          onSelectLanguage={handleSelectLanguage}
          onSelectComedyMode={handleSelectMode}
          onToggleMusic={handleToggleMusic}
          onToggleSfx={handleToggleSfx}
          onClose={() => setSettingsOpen(false)}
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
          onReplay={snap.endlessMode ? handleStartEndless : handleStart}
          onNextStage={handleNextStage}
          onContinueEndless={handleContinueEndless}
          onTitle={handleReturnTitle}
        />
      )}
    </div>
  );
}

export default App;
