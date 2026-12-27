import { BURNOUT_COPY, pickLine, VICTORY_COPY, WAVE_START_BANNERS } from '../data/comedy';
import { ENEMY_DEFS } from '../data/enemies';
import { LOGICAL_HEIGHT, LOGICAL_WIDTH, PAD_RADIUS, STAGE_1 } from '../data/stages';
import { TOWER_DEFS } from '../data/towers';
import type {
  ComedyMode,
  EnemyInstance,
  EnemyType,
  FloatingText,
  GamePhase,
  GameSnapshot,
  GameSpeed,
  GameStats,
  LightningArc,
  Particle,
  Point,
  Projectile,
  StageDef,
  TowerInstance,
  TowerType,
} from '../types/game';

interface PendingSpawn {
  time: number;
  enemyType: EnemyType;
  hpScale: number;
}

const SELL_REFUND_RATIO = 0.75;
const AUTO_WAVE_DELAY = 9.0;
const RAINBOW_COLORS = ['#ffe066', '#ff8fa3', '#74c0fc', '#8ce99a', '#e599f7'];

function dist(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function makeArcPoints(from: Point, to: Point, segments = 5): Point[] {
  const pts: Point[] = [from];
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const jitter = (Math.random() - 0.5) * 18;
    pts.push({
      x: from.x + dx * t + nx * jitter,
      y: from.y + dy * t + ny * jitter,
    });
  }
  pts.push(to);
  return pts;
}

export class GameEngine {
  stage: StageDef = STAGE_1;
  phase: GamePhase = 'title';
  comedyMode: ComedyMode = 'sitcom';

  budget = STAGE_1.startingBudget;
  sanity = STAGE_1.startingSanity;
  maxSanity = STAGE_1.startingSanity;

  wave = 0;
  waveActive = false;
  waveTimer = 0;
  waveCountdown = 0;
  pendingSpawns: PendingSpawn[] = [];

  paused = false;
  speed: GameSpeed = 1;
  time = 0;

  towers: TowerInstance[] = [];
  enemies: EnemyInstance[] = [];
  projectiles: Projectile[] = [];
  arcs: LightningArc[] = [];
  floatingTexts: FloatingText[] = [];
  particles: Particle[] = [];
  snowflakes: { x: number; y: number; r: number; speed: number; drift: number }[] = [];

  selectedBuildType: TowerType | null = null;
  selectedTowerId: string | null = null;
  hoveredPadIndex: number | null = null;
  pointerPos: Point = { x: -100, y: -100 };

  activeBanner: { text: string; tone: 'info' | 'boss' | 'warm'; timer: number } | null = null;
  endMessage = '';

  stats: GameStats = this.createInitialStats();

  private idCounter = 1;
  private smokeCooldown = 0;
  private onSnapshot?: (snap: GameSnapshot) => void;
  private snapshotAccum = 0;

  constructor(onSnapshot?: (snap: GameSnapshot) => void) {
    this.onSnapshot = onSnapshot;
    this.seedSnow();
  }

  private createInitialStats(): GameStats {
    return {
      wavesCompleted: 0,
      enemiesSoothed: 0,
      budgetEarned: STAGE_1.startingBudget,
      budgetSpent: 0,
      sanityRemaining: STAGE_1.startingSanity,
      maxSanity: STAGE_1.startingSanity,
      bossDefeated: false,
      elapsedSeconds: 0,
    };
  }

  private nextId(prefix: string): string {
    return `${prefix}_${this.idCounter++}`;
  }

  private seedSnow(): void {
    this.snowflakes = [];
    for (let i = 0; i < 65; i++) {
      this.snowflakes.push({
        x: Math.random() * LOGICAL_WIDTH,
        y: Math.random() * LOGICAL_HEIGHT,
        r: 1.2 + Math.random() * 2.4,
        speed: 18 + Math.random() * 28,
        drift: 8 + Math.random() * 14,
      });
    }
  }

  setComedyMode(mode: ComedyMode): void {
    this.comedyMode = mode;
    for (const tower of this.towers) {
      tower.quipText = pickLine(mode, TOWER_DEFS[tower.type].quips);
    }
    for (const enemy of this.enemies) {
      enemy.speechText = pickLine(mode, ENEMY_DEFS[enemy.type].quips);
      enemy.speechMode = mode;
    }
    if (this.phase === 'victory') {
      this.endMessage = pickLine(mode, VICTORY_COPY);
    } else if (this.phase === 'burnout') {
      this.endMessage = pickLine(mode, BURNOUT_COPY);
    }
    this.emitSnapshot(true);
  }

  startGame(mode?: ComedyMode): void {
    if (mode) this.comedyMode = mode;
    this.phase = 'playing';
    this.budget = this.stage.startingBudget;
    this.sanity = this.stage.startingSanity;
    this.maxSanity = this.stage.startingSanity;
    this.wave = 0;
    this.waveActive = false;
    this.waveTimer = 0;
    this.waveCountdown = 0;
    this.pendingSpawns = [];
    this.paused = false;
    this.speed = 1;
    this.towers = [];
    this.enemies = [];
    this.projectiles = [];
    this.arcs = [];
    this.floatingTexts = [];
    this.particles = [];
    this.selectedBuildType = 'bejgli_oven';
    this.selectedTowerId = null;
    this.stats = this.createInitialStats();
    this.endMessage = '';
    this.showBanner(
      'Place a tower on any glowing pad, then press Send Wave!',
      'warm',
      5.5,
    );
    this.emitSnapshot(true);
  }

  returnToTitle(): void {
    this.phase = 'title';
    this.selectedBuildType = null;
    this.selectedTowerId = null;
    this.emitSnapshot(true);
  }

  togglePause(): void {
    if (this.phase !== 'playing') return;
    this.paused = !this.paused;
    this.emitSnapshot(true);
  }

  setSpeed(speed: GameSpeed): void {
    this.speed = speed;
    this.emitSnapshot(true);
  }

  selectBuildType(type: TowerType | null): void {
    this.selectedBuildType = this.selectedBuildType === type ? null : type;
    if (this.selectedBuildType) {
      this.selectedTowerId = null;
    }
    this.emitSnapshot(true);
  }

  clearSelection(): void {
    this.selectedBuildType = null;
    this.selectedTowerId = null;
    this.emitSnapshot(true);
  }

  showBanner(text: string, tone: 'info' | 'boss' | 'warm', duration = 3.8): void {
    this.activeBanner = { text, tone, timer: duration };
  }

  getEarlyWaveBonus(): number {
    if (this.phase !== 'playing') return 0;
    if (this.wave === 0) return 0;
    if (this.waveActive || this.wave >= this.stage.waves.length) return 0;
    return Math.max(5, Math.round(this.waveCountdown * 3));
  }

  sendNextWave(): void {
    if (this.phase !== 'playing') return;
    if (this.waveActive || this.wave >= this.stage.waves.length) return;

    const bonus = this.getEarlyWaveBonus();
    if (bonus > 0) {
      this.budget += bonus;
      this.stats.budgetEarned += bonus;
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: LOGICAL_WIDTH / 2,
        y: 84,
        vy: -28,
        text: `Early Call +${bonus}€`,
        color: '#ffd166',
        life: 1.5,
        maxLife: 1.5,
        scale: 1.15,
      });
    }

    this.wave += 1;
    const waveDef = this.stage.waves[this.wave - 1];
    this.waveActive = true;
    this.waveTimer = 0;
    this.waveCountdown = 0;
    this.pendingSpawns = [];

    for (const group of waveDef.groups) {
      for (let i = 0; i < group.count; i++) {
        this.pendingSpawns.push({
          time: group.delay + i * group.interval,
          enemyType: group.enemyType,
          hpScale: group.hpScale ?? 1,
        });
      }
    }
    this.pendingSpawns.sort((a, b) => a.time - b.time);

    if (waveDef.bossIntro) {
      this.showBanner(pickLine(this.comedyMode, waveDef.bossIntro), 'boss', 6.0);
    } else {
      const quip = pickLine(this.comedyMode, WAVE_START_BANNERS);
      this.showBanner(`Wave ${this.wave}: ${waveDef.title} — ${quip}`, 'info', 3.8);
    }
    this.emitSnapshot(true);
  }

  findPadAt(x: number, y: number): number | null {
    for (let i = 0; i < this.stage.buildPads.length; i++) {
      if (dist({ x, y }, this.stage.buildPads[i]) <= PAD_RADIUS + 8) {
        return i;
      }
    }
    return null;
  }

  handlePointerMove(x: number, y: number): void {
    this.pointerPos = { x, y };
    const pad = this.findPadAt(x, y);
    if (pad !== this.hoveredPadIndex) {
      this.hoveredPadIndex = pad;
      this.emitSnapshot(true);
    }
  }

  handleCanvasClick(x: number, y: number): void {
    if (this.phase !== 'playing') return;
    const padIndex = this.findPadAt(x, y);
    if (padIndex === null) {
      this.selectedTowerId = null;
      this.emitSnapshot(true);
      return;
    }

    const existing = this.towers.find((t) => t.padIndex === padIndex);
    if (existing) {
      this.selectedTowerId = existing.id;
      this.selectedBuildType = null;
      this.emitSnapshot(true);
      return;
    }

    if (this.selectedBuildType) {
      this.buildTower(padIndex, this.selectedBuildType);
    }
  }

  buildTower(padIndex: number, type: TowerType): boolean {
    if (this.towers.some((t) => t.padIndex === padIndex)) return false;
    const def = TOWER_DEFS[type];
    const cost = def.levels[0].upgradeCost;
    if (this.budget < cost) {
      const pad = this.stage.buildPads[padIndex];
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: pad.x,
        y: pad.y - 20,
        vy: -32,
        text: `Need ${cost}€`,
        color: '#ff8787',
        life: 1.0,
        maxLife: 1.0,
        scale: 1,
      });
      return false;
    }

    const pad = this.stage.buildPads[padIndex];
    this.budget -= cost;
    this.stats.budgetSpent += cost;

    const tower: TowerInstance = {
      id: this.nextId('twr'),
      padIndex,
      type,
      x: pad.x,
      y: pad.y,
      level: 1,
      totalSpent: cost,
      cooldown: 0.15,
      angle: 0,
      recoil: 0.35,
      buffedFireRate: 1,
      buffedRange: 1,
      isBuffed: false,
      kills: 0,
      damageDealt: 0,
      auraPulse: Math.random() * Math.PI * 2,
      quipText: pickLine(this.comedyMode, def.quips),
    };
    this.towers.push(tower);
    this.selectedTowerId = tower.id;
    this.recomputeAuras();

    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12;
      this.particles.push({
        x: pad.x,
        y: pad.y,
        vx: Math.cos(ang) * (35 + Math.random() * 45),
        vy: Math.sin(ang) * (35 + Math.random() * 45),
        radius: 3 + Math.random() * 2,
        color: i % 2 === 0 ? '#ffd166' : def.accent,
        life: 0.45,
        maxLife: 0.45,
        kind: 'spark',
      });
    }

    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: pad.x,
      y: pad.y - 26,
      vy: -30,
      text: `-${cost}€`,
      color: '#ffe0b2',
      life: 0.9,
      maxLife: 0.9,
      scale: 0.95,
    });
    this.emitSnapshot(true);
    return true;
  }

  upgradeSelectedTower(): boolean {
    const tower = this.towers.find((t) => t.id === this.selectedTowerId);
    if (!tower || tower.level >= 3) return false;
    const def = TOWER_DEFS[tower.type];
    const nextStats = def.levels[tower.level === 1 ? 1 : 2]; // index 1 for L2, 2 for L3
    if (this.budget < nextStats.upgradeCost) return false;

    this.budget -= nextStats.upgradeCost;
    this.stats.budgetSpent += nextStats.upgradeCost;
    tower.level = nextStats.level;
    tower.totalSpent += nextStats.upgradeCost;
    tower.recoil = 0.6;
    tower.quipText = pickLine(this.comedyMode, def.quips);
    this.recomputeAuras();

    for (let i = 0; i < 16; i++) {
      const ang = (Math.PI * 2 * i) / 16;
      this.particles.push({
        x: tower.x,
        y: tower.y,
        vx: Math.cos(ang) * (40 + Math.random() * 55),
        vy: Math.sin(ang) * (40 + Math.random() * 55),
        radius: 3.2,
        color: i % 2 === 0 ? '#fff3bf' : '#ffd43b',
        life: 0.55,
        maxLife: 0.55,
        kind: 'spark',
      });
    }
    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: tower.x,
      y: tower.y - 30,
      vy: -34,
      text: `Lv.${tower.level}!`,
      color: '#ffd166',
      life: 1.0,
      maxLife: 1.0,
      scale: 1.15,
    });
    this.emitSnapshot(true);
    return true;
  }

  sellSelectedTower(): boolean {
    const idx = this.towers.findIndex((t) => t.id === this.selectedTowerId);
    if (idx === -1) return false;
    const tower = this.towers[idx];
    const refund = Math.round(tower.totalSpent * SELL_REFUND_RATIO);
    this.budget += refund;
    this.stats.budgetEarned += refund;
    this.towers.splice(idx, 1);
    this.selectedTowerId = null;
    this.recomputeAuras();

    this.floatingTexts.push({
      id: this.nextId('txt'),
      x: tower.x,
      y: tower.y - 24,
      vy: -30,
      text: `+${refund}€`,
      color: '#8ce99a',
      life: 1.0,
      maxLife: 1.0,
      scale: 1.05,
    });
    this.emitSnapshot(true);
    return true;
  }

  private recomputeAuras(): void {
    for (const t of this.towers) {
      t.buffedFireRate = 1;
      t.buffedRange = 1;
      t.isBuffed = false;
    }

    for (const sup of this.towers) {
      if (sup.type !== 'forralt_bor') continue;
      const sStats = TOWER_DEFS.forralt_bor.levels[sup.level - 1];
      const auraRange = sStats.range;
      for (const target of this.towers) {
        if (target.id === sup.id || target.type === 'forralt_bor') continue;
        if (dist(sup, target) <= auraRange) {
          // Take strongest aura rather than exponentially stacking
          target.buffedFireRate = Math.max(
            target.buffedFireRate,
            1 + (sStats.buffFireRate ?? 0),
          );
          target.buffedRange = Math.max(
            target.buffedRange,
            1 + (sStats.buffRange ?? 0),
          );
          target.isBuffed = true;
        }
      }
    }
  }

  tick(rawDt: number): void {
    const dt = Math.min(rawDt, 0.05);
    this.time += dt;
    this.updateAmbientParticles(dt);

    if (this.activeBanner) {
      this.activeBanner.timer -= dt;
      if (this.activeBanner.timer <= 0) {
        this.activeBanner = null;
      }
    }

    if (this.phase !== 'playing' || this.paused) {
      this.snapshotAccum += dt;
      if (this.snapshotAccum >= 0.25) {
        this.snapshotAccum = 0;
        this.emitSnapshot(false);
      }
      return;
    }

    const simDt = dt * this.speed;
    this.stats.elapsedSeconds += simDt;

    // Auto countdown between waves (after wave 1 has started)
    if (!this.waveActive && this.wave > 0 && this.wave < this.stage.waves.length) {
      this.waveCountdown -= simDt;
      if (this.waveCountdown <= 0) {
        this.sendNextWave();
      }
    }

    // Spawning
    if (this.waveActive) {
      this.waveTimer += simDt;
      while (
        this.pendingSpawns.length > 0 &&
        this.pendingSpawns[0].time <= this.waveTimer
      ) {
        const next = this.pendingSpawns.shift()!;
        this.spawnEnemy(next.enemyType, next.hpScale);
      }
    }

    this.updateEnemies(simDt);
    this.updateTowers(simDt);
    this.updateProjectiles(simDt);
    this.updateArcs(simDt);
    this.updateFloatingTexts(simDt);
    this.updateEffectParticles(simDt);

    // Check wave completion
    if (this.waveActive && this.pendingSpawns.length === 0 && this.enemies.length === 0) {
      const waveDef = this.stage.waves[this.wave - 1];
      this.waveActive = false;
      this.stats.wavesCompleted = this.wave;
      this.budget += waveDef.rewardBonus;
      this.stats.budgetEarned += waveDef.rewardBonus;
      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: LOGICAL_WIDTH / 2,
        y: 112,
        vy: -24,
        text: `Wave Clear! +${waveDef.rewardBonus}€`,
        color: '#ffd166',
        life: 1.9,
        maxLife: 1.9,
        scale: 1.25,
      });

      if (this.wave >= this.stage.waves.length) {
        this.phase = 'victory';
        this.stats.sanityRemaining = this.sanity;
        this.endMessage = pickLine(this.comedyMode, VICTORY_COPY);
        this.spawnCelebrationConfetti();
        this.emitSnapshot(true);
        return;
      } else {
        this.waveCountdown = AUTO_WAVE_DELAY;
        this.emitSnapshot(true);
      }
    }

    this.snapshotAccum += dt;
    if (this.snapshotAccum >= 0.08) {
      this.snapshotAccum = 0;
      this.emitSnapshot(false);
    }
  }

  private spawnEnemy(type: EnemyType, hpScale: number): void {
    const def = ENEMY_DEFS[type];
    const maxHp = Math.round(def.maxHp * hpScale);
    const start = this.stage.path[0];
    const showBubble = def.isBoss || Math.random() < 0.34;
    const enemy: EnemyInstance = {
      id: this.nextId('enm'),
      type,
      x: start.x,
      y: start.y,
      segmentIndex: 0,
      distanceAlongPath: 0,
      hp: maxHp,
      maxHp,
      baseSpeed: def.speed,
      slowTimer: 0,
      slowFactor: 0,
      earwormBoostTimer: 0,
      earwormBoostFactor: 0,
      wobblePhase: Math.random() * Math.PI * 2,
      hitFlash: 0,
      speechText: showBubble ? pickLine(this.comedyMode, def.quips) : '',
      speechTimer: showBubble ? (def.isBoss ? 5.0 : 2.6) : 0,
      speechMode: this.comedyMode,
      isBoss: Boolean(def.isBoss),
    };
    this.enemies.push(enemy);
  }

  private updateEnemies(dt: number): void {
    // Boss earworm speed aura
    for (const boss of this.enemies) {
      if (!boss.isBoss) continue;
      const def = ENEMY_DEFS[boss.type];
      const auraR = def.speedAuraRadius ?? 0;
      if (auraR <= 0) continue;
      for (const other of this.enemies) {
        if (other.id === boss.id) continue;
        if (dist(boss, other) <= auraR) {
          other.earwormBoostTimer = 0.25;
          other.earwormBoostFactor = def.speedAuraBonus ?? 0.35;
        }
      }
    }

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.wobblePhase += dt * (e.isBoss ? 5 : 9);
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 5);
      if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);
      if (e.earwormBoostTimer > 0) e.earwormBoostTimer = Math.max(0, e.earwormBoostTimer - dt);
      if (e.speechTimer > 0) {
        e.speechTimer -= dt;
      } else if (e.isBoss && Math.random() < dt * 0.22) {
        e.speechText = pickLine(this.comedyMode, ENEMY_DEFS[e.type].quips);
        e.speechTimer = 3.0;
      }

      let speedMult = 1;
      if (e.slowTimer > 0) speedMult *= 1 - e.slowFactor;
      if (e.earwormBoostTimer > 0) speedMult *= 1 + e.earwormBoostFactor;

      let remainingMove = e.baseSpeed * speedMult * dt;
      while (remainingMove > 0 && e.segmentIndex < this.stage.path.length - 1) {
        const nextPt = this.stage.path[e.segmentIndex + 1];
        const dx = nextPt.x - e.x;
        const dy = nextPt.y - e.y;
        const segDist = Math.hypot(dx, dy);
        if (segDist <= remainingMove) {
          e.x = nextPt.x;
          e.y = nextPt.y;
          e.distanceAlongPath += segDist;
          remainingMove -= segDist;
          e.segmentIndex += 1;
        } else {
          e.x += (dx / segDist) * remainingMove;
          e.y += (dy / segDist) * remainingMove;
          e.distanceAlongPath += remainingMove;
          remainingMove = 0;
        }
      }

      if (e.segmentIndex >= this.stage.path.length - 1) {
        const dmg = ENEMY_DEFS[e.type].sanityDamage;
        this.sanity = Math.max(0, this.sanity - dmg);
        this.stats.sanityRemaining = this.sanity;
        this.floatingTexts.push({
          id: this.nextId('txt'),
          x: 895,
          y: 360,
          vy: -32,
          text: `-${dmg} Sanity!`,
          color: '#ff6b6b',
          life: 1.4,
          maxLife: 1.4,
          scale: 1.2,
        });
        this.enemies.splice(i, 1);

        if (this.sanity <= 0) {
          this.phase = 'burnout';
          this.endMessage = pickLine(this.comedyMode, BURNOUT_COPY);
          this.emitSnapshot(true);
          return;
        }
      }
    }
  }

  private updateTowers(dt: number): void {
    for (const tower of this.towers) {
      const def = TOWER_DEFS[tower.type];
      const stats = def.levels[tower.level - 1];
      tower.recoil = Math.max(0, tower.recoil - dt * 3.5);
      tower.auraPulse += dt * 2.2;

      if (tower.type === 'forralt_bor') {
        if (Math.random() < dt * 3.5) {
          this.particles.push({
            x: tower.x + (Math.random() - 0.5) * 14,
            y: tower.y - 14,
            vx: (Math.random() - 0.5) * 10,
            vy: -16 - Math.random() * 14,
            radius: 3 + Math.random() * 2.5,
            color: 'rgba(255, 240, 220, 0.72)',
            life: 0.9,
            maxLife: 0.9,
            kind: 'steam',
          });
        }
        continue;
      }

      if (tower.cooldown > 0) {
        tower.cooldown -= dt;
      }

      const range = stats.range * tower.buffedRange;
      const target = this.pickTarget(tower, range);
      if (!target) continue;

      tower.angle = Math.atan2(target.y - tower.y, target.x - tower.x);
      if (tower.cooldown > 0) continue;

      const effectiveRate = stats.fireRate * tower.buffedFireRate;
      tower.cooldown = 1 / effectiveRate;
      tower.recoil = 1;

      if (tower.type === 'bejgli_oven') {
        this.projectiles.push({
          id: this.nextId('prj'),
          kind: 'bejgli',
          x: tower.x,
          y: tower.y - 10,
          startX: tower.x,
          startY: tower.y - 10,
          targetX: target.x,
          targetY: target.y,
          targetId: target.id,
          progress: 0,
          duration: Math.max(0.28, dist(tower, target) / 330),
          damage: stats.damage,
          splashRadius: stats.splashRadius ?? 56,
          slowFactor: stats.slowFactor ?? 0.3,
          slowDuration: stats.slowDuration ?? 2.1,
          sourceTowerId: tower.id,
          spin: 0,
        });
      } else if (tower.type === 'fairy_lights') {
        this.fireChainLightning(tower, target, stats.damage, stats.chainCount ?? 2, stats.chainRange ?? 105);
      }
    }
  }

  private pickTarget(tower: Point, range: number): EnemyInstance | null {
    let best: EnemyInstance | null = null;
    for (const e of this.enemies) {
      if (dist(tower, e) <= range) {
        if (!best || e.distanceAlongPath > best.distanceAlongPath) {
          best = e;
        }
      }
    }
    return best;
  }

  private fireChainLightning(
    tower: TowerInstance,
    first: EnemyInstance,
    damage: number,
    maxTargets: number,
    chainRange: number,
  ): void {
    const hitIds = new Set<string>();
    let currentPos: Point = { x: tower.x, y: tower.y - 14 };
    let currentTarget: EnemyInstance | null = first;
    let dmg = damage;

    for (let hop = 0; hop < maxTargets && currentTarget; hop++) {
      hitIds.add(currentTarget.id);
      const color = RAINBOW_COLORS[(hop + Math.floor(this.time * 4)) % RAINBOW_COLORS.length];
      this.arcs.push({
        id: this.nextId('arc'),
        points: makeArcPoints(currentPos, { x: currentTarget.x, y: currentTarget.y }, 5),
        life: 0.17,
        maxLife: 0.17,
        color,
      });
      this.applyDamage(currentTarget, dmg, tower);
      currentPos = { x: currentTarget.x, y: currentTarget.y };
      dmg = Math.max(6, Math.round(dmg * 0.8));

      // Find next nearest unhit enemy
      let next: EnemyInstance | null = null;
      let bestDist = chainRange;
      for (const candidate of this.enemies) {
        if (hitIds.has(candidate.id) || candidate.hp <= 0) continue;
        const d = dist(currentPos, candidate);
        if (d <= bestDist) {
          bestDist = d;
          next = candidate;
        }
      }
      currentTarget = next;
    }
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      const liveTarget = this.enemies.find((e) => e.id === p.targetId);
      if (liveTarget) {
        p.targetX = liveTarget.x;
        p.targetY = liveTarget.y;
      }
      p.progress += dt / p.duration;
      p.spin += dt * 11;
      const t = Math.min(1, p.progress);
      p.x = p.startX + (p.targetX - p.startX) * t;
      p.y = p.startY + (p.targetY - p.startY) * t;

      if (p.progress >= 1) {
        const sourceTower = this.towers.find((tw) => tw.id === p.sourceTowerId) ?? null;
        for (const enemy of [...this.enemies]) {
          if (dist(p, enemy) <= p.splashRadius) {
            this.applyDamage(enemy, p.damage, sourceTower);
            if (enemy.hp > 0) {
              enemy.slowFactor = Math.max(enemy.slowFactor, p.slowFactor);
              enemy.slowTimer = Math.max(enemy.slowTimer, p.slowDuration);
            }
          }
        }
        // Pastry crumb splash
        for (let k = 0; k < 12; k++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 25 + Math.random() * 68;
          this.particles.push({
            x: p.targetX,
            y: p.targetY,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            radius: 2.5 + Math.random() * 2.5,
            color: k % 3 === 0 ? '#4b3621' : k % 2 === 0 ? '#d99b52' : '#f5deb3',
            life: 0.42 + Math.random() * 0.2,
            maxLife: 0.62,
            kind: 'crumb',
          });
        }
        this.projectiles.splice(i, 1);
      }
    }
  }

  private applyDamage(enemy: EnemyInstance, amount: number, source: TowerInstance | null): void {
    if (enemy.hp <= 0) return;
    enemy.hp -= amount;
    enemy.hitFlash = 1;
    if (source) {
      source.damageDealt += amount;
    }
    if (enemy.hp <= 0) {
      const def = ENEMY_DEFS[enemy.type];
      this.budget += def.reward;
      this.stats.budgetEarned += def.reward;
      this.stats.enemiesSoothed += 1;
      if (source) source.kills += 1;
      if (def.isBoss) {
        this.stats.bossDefeated = true;
      }

      this.floatingTexts.push({
        id: this.nextId('txt'),
        x: enemy.x,
        y: enemy.y - 16,
        vy: -32,
        text: `+${def.reward}€`,
        color: '#ffe066',
        life: 0.95,
        maxLife: 0.95,
        scale: def.isBoss ? 1.4 : 0.95,
      });

      const burstCount = def.isBoss ? 32 : 9;
      for (let i = 0; i < burstCount; i++) {
        const ang = (Math.PI * 2 * i) / burstCount + Math.random() * 0.3;
        const spd = 30 + Math.random() * (def.isBoss ? 120 : 55);
        this.particles.push({
          x: enemy.x,
          y: enemy.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          radius: def.isBoss ? 4.5 : 3,
          color: def.isBoss ? RAINBOW_COLORS[i % RAINBOW_COLORS.length] : '#fff3bf',
          life: def.isBoss ? 1.0 : 0.45,
          maxLife: def.isBoss ? 1.0 : 0.45,
          kind: def.isBoss ? 'confetti' : 'spark',
        });
      }

      const idx = this.enemies.findIndex((e) => e.id === enemy.id);
      if (idx !== -1) this.enemies.splice(idx, 1);
    }
  }

  private updateArcs(dt: number): void {
    for (let i = this.arcs.length - 1; i >= 0; i--) {
      this.arcs[i].life -= dt;
      if (this.arcs[i].life <= 0) this.arcs.splice(i, 1);
    }
  }

  private updateFloatingTexts(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const f = this.floatingTexts[i];
      f.y += f.vy * dt;
      f.life -= dt;
      if (f.life <= 0) this.floatingTexts.splice(i, 1);
    }
  }

  private updateEffectParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'crumb') p.vy += 90 * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  private updateAmbientParticles(dt: number): void {
    for (const s of this.snowflakes) {
      s.y += s.speed * dt;
      s.x += Math.sin(this.time * 0.9 + s.drift) * s.drift * dt;
      if (s.y > LOGICAL_HEIGHT + 8) {
        s.y = -8;
        s.x = Math.random() * LOGICAL_WIDTH;
      }
      if (s.x < -8) s.x = LOGICAL_WIDTH + 8;
      if (s.x > LOGICAL_WIDTH + 8) s.x = -8;
    }

    // Sanctuary chimney smoke
    this.smokeCooldown -= dt;
    if (this.smokeCooldown <= 0) {
      this.smokeCooldown = 0.42;
      this.particles.push({
        x: 918,
        y: 318,
        vx: -8 + Math.random() * 6,
        vy: -20 - Math.random() * 8,
        radius: 4 + Math.random() * 3,
        color: 'rgba(245, 240, 232, 0.55)',
        life: 2.2,
        maxLife: 2.2,
        kind: 'smoke',
      });
    }
  }

  private spawnCelebrationConfetti(): void {
    for (let i = 0; i < 60; i++) {
      this.particles.push({
        x: LOGICAL_WIDTH * 0.2 + Math.random() * LOGICAL_WIDTH * 0.6,
        y: 120 + Math.random() * 160,
        vx: (Math.random() - 0.5) * 160,
        vy: -120 - Math.random() * 100,
        radius: 4 + Math.random() * 3,
        color: RAINBOW_COLORS[i % RAINBOW_COLORS.length],
        life: 2.8,
        maxLife: 2.8,
        kind: 'confetti',
      });
    }
  }

  getSnapshot(): GameSnapshot {
    const selectedTower = this.towers.find((t) => t.id === this.selectedTowerId) ?? null;
    const boss = this.enemies.find((e) => e.isBoss);
    const waveDef =
      this.wave > 0 && this.wave <= this.stage.waves.length
        ? this.stage.waves[this.wave - 1]
        : null;

    return {
      phase: this.phase,
      comedyMode: this.comedyMode,
      stageId: this.stage.id,
      stageName: this.stage.name,
      stageDateLabel: this.stage.dateLabel,
      budget: this.budget,
      sanity: this.sanity,
      maxSanity: this.maxSanity,
      wave: this.wave,
      totalWaves: this.stage.waves.length,
      waveActive: this.waveActive,
      waveTitle: waveDef ? waveDef.title : 'Ready in the Parking Lot',
      waveCountdown: Math.max(0, this.waveCountdown),
      enemiesRemaining: this.enemies.length + this.pendingSpawns.length,
      paused: this.paused,
      speed: this.speed,
      selectedBuildType: this.selectedBuildType,
      selectedTower: selectedTower ? { ...selectedTower } : null,
      hoveredPadIndex: this.hoveredPadIndex,
      activeBanner: this.activeBanner
        ? { text: this.activeBanner.text, tone: this.activeBanner.tone }
        : null,
      bossState: boss
        ? {
            name: ENEMY_DEFS[boss.type].name,
            hp: Math.max(0, Math.ceil(boss.hp)),
            maxHp: boss.maxHp,
          }
        : null,
      stats: { ...this.stats, sanityRemaining: this.sanity },
      sellRefundRatio: SELL_REFUND_RATIO,
      canSendEarly:
        this.phase === 'playing' &&
        !this.waveActive &&
        this.wave < this.stage.waves.length,
      earlyWaveBonus: this.getEarlyWaveBonus(),
    };
  }

  private emitSnapshot(force: boolean): void {
    if (!this.onSnapshot) return;
    if (force || this.phase === 'playing') {
      this.onSnapshot(this.getSnapshot());
    }
  }
}

export { LOGICAL_WIDTH, LOGICAL_HEIGHT, PAD_RADIUS };
