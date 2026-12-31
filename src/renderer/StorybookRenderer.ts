import { type ArtStyleDef, getArtStyleDef } from '../data/artStyles';
import { ENEMY_DEFS } from '../data/enemies';
import { LOGICAL_HEIGHT, LOGICAL_WIDTH, PAD_RADIUS } from '../data/stages';
import { STAGE_SCENERY, type StageArch, type StageProp, type StageScenery } from '../data/stageScenery';
import { getTowerStats, TOWER_DEFS } from '../data/towers';
import { WALKER_DEFS } from '../data/walkers';
import { loc, t } from '../i18n/translations';
import type { GameEngine } from '../engine/GameEngine';
import type { EnemyInstance, TowerInstance, WalkerInstance } from '../types/game';
import { spriteManager } from './SpriteManager';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

interface DrawableItem {
  footY: number;
  draw: () => void;
}

export class StorybookRenderer {
  private displayFont(weight: number, size: number): string {
    return `${weight} ${size}px 'Baloo 2', 'Nunito', sans-serif`;
  }

  private bodyFont(weight: number, size: number): string {
    return `${weight} ${size}px 'Nunito', sans-serif`;
  }

  /* ===== LAYER 0: SCENE-AUTHENTIC GROUND PLANE & STYLE FINISH ===== */
  private drawGroundPlane(
    ctx: CanvasRenderingContext2D,
    engine: GameEngine,
    scenery: StageScenery,
    style: ArtStyleDef,
  ): void {
    const [c0, c1, c2] = scenery.groundColors;
    const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    bgGrad.addColorStop(0, c0);
    bgGrad.addColorStop(0.28, c1);
    bgGrad.addColorStop(1, c2);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Subtle scene-authentic floor / ground pattern
    ctx.save();
    const pat = scenery.groundPattern;
    if (pat === 'mall_terrazzo') {
      ctx.fillStyle = '#ebe3d6';
      ctx.fillRect(0, 82, LOGICAL_WIDTH, LOGICAL_HEIGHT - 82);
      ctx.strokeStyle = 'rgba(180, 152, 92, 0.2)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < LOGICAL_WIDTH; gx += 64) {
        ctx.beginPath(); ctx.moveTo(gx, 82); ctx.lineTo(gx, LOGICAL_HEIGHT); ctx.stroke();
      }
      for (let gy = 82; gy < LOGICAL_HEIGHT; gy += 64) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(LOGICAL_WIDTH, gy); ctx.stroke();
      }
      // Subtle terrazzo speckles
      for (let i = 0; i < 120; i++) {
        ctx.fillStyle = i % 3 === 0 ? 'rgba(201,166,83,0.2)' : i % 2 === 0 ? 'rgba(155,44,59,0.09)' : 'rgba(45,106,79,0.09)';
        ctx.beginPath();
        ctx.arc((i * 113 + 17) % LOGICAL_WIDTH, 88 + ((i * 79) % (LOGICAL_HEIGHT - 92)), 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pat === 'kitchen_tile') {
      for (let gx = 0; gx < LOGICAL_WIDTH; gx += 48) {
        for (let gy = 82; gy < LOGICAL_HEIGHT; gy += 48) {
          const alt = ((gx / 48) + Math.floor(gy / 48)) % 2 === 0;
          ctx.fillStyle = alt ? 'rgba(255, 250, 240, 0.45)' : 'rgba(158, 118, 82, 0.14)';
          ctx.fillRect(gx, gy, 48, 48);
        }
      }
    } else if (pat === 'office_carpet') {
      ctx.strokeStyle = 'rgba(70, 88, 108, 0.14)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < LOGICAL_WIDTH; gx += 48) {
        for (let gy = 82; gy < LOGICAL_HEIGHT; gy += 48) {
          if (((gx / 48) + Math.floor(gy / 48)) % 2 === 0) {
            ctx.fillStyle = 'rgba(92, 116, 138, 0.08)';
            ctx.fillRect(gx, gy, 48, 48);
          }
          ctx.strokeRect(gx, gy, 48, 48);
        }
      }
    } else if (pat === 'parquet_wood' || pat === 'feast_wood') {
      ctx.fillStyle = pat === 'feast_wood' ? 'rgba(120, 62, 34, 0.08)' : 'rgba(140, 96, 54, 0.09)';
      for (let gy = 82; gy < LOGICAL_HEIGHT; gy += 28) {
        ctx.fillRect(0, gy, LOGICAL_WIDTH, 1);
        const offset = (Math.floor(gy / 28) % 2) * 44;
        for (let gx = offset; gx < LOGICAL_WIDTH; gx += 88) {
          ctx.fillRect(gx, gy, 1, 28);
        }
      }
    } else if (pat === 'advent_cobble' || pat === 'szilveszter_plaza') {
      if (pat === 'szilveszter_plaza') {
        // Twinkling starry night sky above plaza facades
        for (let i = 0; i < 48; i++) {
          const sx = (i * 97 + 23) % LOGICAL_WIDTH;
          const sy = (i * 53 + 12) % 88;
          ctx.fillStyle = i % 3 === 0 ? '#ffd43b' : '#ffffff';
          ctx.globalAlpha = 0.4 + 0.55 * Math.sin(engine.time * 3.5 + i);
          ctx.beginPath(); ctx.arc(sx, sy, i % 4 === 0 ? 2.2 : 1.3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#243055';
        ctx.fillRect(0, 84, LOGICAL_WIDTH, LOGICAL_HEIGHT - 84);
      } else {
        ctx.fillStyle = '#cfc1b0';
        ctx.fillRect(0, 82, LOGICAL_WIDTH, LOGICAL_HEIGHT - 82);
      }
      ctx.strokeStyle = pat === 'szilveszter_plaza' ? 'rgba(255, 212, 59, 0.08)' : 'rgba(90, 72, 58, 0.14)';
      ctx.lineWidth = 1;
      for (let gy = 92; gy < LOGICAL_HEIGHT; gy += 24) {
        const off = (Math.floor(gy / 24) % 2) * 18;
        for (let gx = off; gx < LOGICAL_WIDTH; gx += 36) {
          drawRoundedRect(ctx, gx + 1, gy + 1, 34, 22, 5);
          ctx.stroke();
        }
      }
    } else if (pat === 'forest_snow') {
      ctx.fillStyle = '#e5eef7';
      ctx.beginPath();
      ctx.moveTo(0, 86);
      ctx.quadraticCurveTo(320, 56, 620, 88);
      ctx.quadraticCurveTo(820, 108, LOGICAL_WIDTH, 78);
      ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT);
      ctx.lineTo(0, LOGICAL_HEIGHT);
      ctx.closePath();
      ctx.fill();
      // Soft rolling snowdrift shadows
      ctx.fillStyle = 'rgba(130, 158, 190, 0.18)';
      ctx.beginPath(); ctx.ellipse(210, 260, 140, 42, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(720, 490, 180, 46, 0.08, 0, Math.PI * 2); ctx.fill();
    } else if (pat === 'parcel_concrete') {
      ctx.strokeStyle = 'rgba(92, 82, 70, 0.14)';
      ctx.lineWidth = 1.4;
      for (let gx = 0; gx < LOGICAL_WIDTH; gx += 120) {
        ctx.beginPath(); ctx.moveTo(gx, 82); ctx.lineTo(gx, LOGICAL_HEIGHT); ctx.stroke();
      }
      for (let gy = 82; gy < LOGICAL_HEIGHT; gy += 120) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(LOGICAL_WIDTH, gy); ctx.stroke();
      }
    } else if (pat === 'twixmas_plush') {
      ctx.fillStyle = 'rgba(112, 72, 232, 0.06)';
      for (let i = 0; i < 60; i++) {
        ctx.beginPath();
        ctx.arc((i * 127 + 40) % LOGICAL_WIDTH, 96 + ((i * 89) % (LOGICAL_HEIGHT - 106)), 20 + (i % 14), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Back wall header strip for indoor scenes (makes indoor vs outdoor unmistakable!)
    if (!scenery.isOutdoor) {
      ctx.fillStyle =
        pat === 'office_carpet' ? '#495b6e' :
        pat === 'parcel_concrete' ? '#57534e' :
        pat === 'kitchen_tile' ? '#7c5539' :
        pat === 'twixmas_plush' ? '#3b2d5c' :
        '#5d4338';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, 82);
      ctx.fillStyle = style.id === 'stained_glass' ? '#e6b43a' : 'rgba(255, 240, 210, 0.45)';
      ctx.fillRect(0, 80, LOGICAL_WIDTH, 4);
    }

    // Top buildings / storefronts / indoor snowy windows
    for (let i = 0; i < scenery.buildings.length; i++) {
      const b = scenery.buildings[i];
      if (b.isWindow) {
        this.drawSnowyWindow(ctx, b.x, b.y, b.w, b.h, b.label, engine.time);
      } else {
        this.drawBuilding(ctx, b.x, b.y, b.w, b.h, b.label, b.roofColor, engine.time + i * 1.1, style);
      }
    }

    // Art-style global finish overlay
    if (style.id === 'diorama') {
      // Soft tabletop tilt-shift vignette
      const vig = ctx.createRadialGradient(
        LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2, LOGICAL_HEIGHT * 0.36,
        LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2, LOGICAL_WIDTH * 0.62,
      );
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(30,20,12,0.22)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    } else if (style.id === 'folk') {
      // Subtle vintage paper dots & folk vermilion frame trim
      ctx.strokeStyle = '#c83e2b';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, LOGICAL_WIDTH - 4, LOGICAL_HEIGHT - 4);
      ctx.strokeStyle = '#e6b43a';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(8, 8, LOGICAL_WIDTH - 16, LOGICAL_HEIGHT - 16);
      this.drawFolkCorner(ctx, 22, 22);
      this.drawFolkCorner(ctx, LOGICAL_WIDTH - 22, 22);
      this.drawFolkCorner(ctx, 22, LOGICAL_HEIGHT - 22);
      this.drawFolkCorner(ctx, LOGICAL_WIDTH - 22, LOGICAL_HEIGHT - 22);
    } else if (style.id === 'stained_glass') {
      // Gleaming Art Nouveau metallic gold & lead border frame
      ctx.strokeStyle = '#1b1d2b';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, LOGICAL_WIDTH - 10, LOGICAL_HEIGHT - 10);
      ctx.strokeStyle = '#e6b43a';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(5, 5, LOGICAL_WIDTH - 10, LOGICAL_HEIGHT - 10);
    }

    ctx.restore();
  }

  private drawFolkCorner(ctx: CanvasRenderingContext2D, x: number, y: number): void {
    ctx.fillStyle = '#c83e2b';
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e6b43a';
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }

  private drawSnowyWindow(
    ctx: CanvasRenderingContext2D,
    x: number, y: number, w: number, h: number, label: string, time: number,
  ): void {
    ctx.save();
    ctx.fillStyle = '#3d2b22';
    drawRoundedRect(ctx, x - 4, y - 4, w + 8, h + 8, 8); ctx.fill();
    const sky = ctx.createLinearGradient(x, y, x, y + h);
    sky.addColorStop(0, '#142642'); sky.addColorStop(1, '#315480');
    ctx.fillStyle = sky;
    drawRoundedRect(ctx, x, y, w, h, 5); ctx.fill();
    // Little indoor view of falling snow outside!
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 14; i++) {
      const sx = x + ((i * 23 + time * 8) % (w - 8)) + 4;
      const sy = y + ((i * 19 + time * 18) % (h - 8)) + 4;
      ctx.beginPath(); ctx.arc(sx, sy, 1.5, 0, Math.PI * 2); ctx.fill();
    }
    // Window muntins
    ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,244,214,0.9)'; ctx.font = this.bodyFont(700, 8.5); ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + h + 13);
    ctx.restore();
  }

  private drawBuilding(
    ctx: CanvasRenderingContext2D,
    x: number, y: number, w: number, h: number,
    label: string, roofColor: string, time: number, style: ArtStyleDef,
  ): void {
    ctx.save();
    ctx.fillStyle = style.shadowTint;
    drawRoundedRect(ctx, x + 5, y + 6, w, h, 8); ctx.fill();
    ctx.fillStyle = style.id === 'stained_glass' ? '#1f2b4d' : '#f5ead6';
    drawRoundedRect(ctx, x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = style.id === 'stained_glass' ? '#e6b43a' : style.inkColor;
    ctx.lineWidth = style.outlineWidth; ctx.stroke();

    ctx.fillStyle = roofColor;
    drawRoundedRect(ctx, x - 4, y - 6, w + 8, 22, 6); ctx.fill();
    if (style.id === 'stained_glass') {
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 1.6; ctx.stroke();
    }
    const winCount = Math.max(2, Math.floor((w - 24) / 40));
    const winW = (w - 20 - (winCount - 1) * 8) / winCount;
    for (let i = 0; i < winCount; i++) {
      const wx = x + 10 + i * (winW + 8);
      const grad = ctx.createLinearGradient(wx, y + 22, wx, y + h - 8);
      grad.addColorStop(0, '#ffe89e'); grad.addColorStop(1, '#f4b350');
      ctx.fillStyle = grad;
      drawRoundedRect(ctx, wx, y + 22, winW, h - 28, 4); ctx.fill();
      ctx.strokeStyle = style.id === 'stained_glass' ? '#e6b43a' : '#7c5339';
      ctx.lineWidth = 1.4; ctx.stroke();
    }
    const colors = ['#ffd166', '#ef476f', '#06d6a0', '#4cc9f0'];
    const dots = Math.floor(w / 18);
    for (let i = 0; i < dots; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(time * 4 + i * 1.1);
      ctx.beginPath(); ctx.arc(x + 9 + i * 18, y + 17 + (i % 2 === 0 ? 1 : -1), 2.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#fff9f0';
    ctx.font = this.bodyFont(800, 8.5);
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + 9, w - 8);
    ctx.restore();
  }

  private drawBadge(
    ctx: CanvasRenderingContext2D, x: number, y: number, w: number, text: string, bg: string, style: ArtStyleDef,
  ): void {
    ctx.save();
    ctx.fillStyle = bg;
    drawRoundedRect(ctx, x - w / 2, y, w, 20, 9); ctx.fill();
    if (style.id === 'stained_glass' || style.id === 'folk') {
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 1.5; ctx.stroke();
    }
    ctx.fillStyle = '#fff8e8';
    ctx.font = this.displayFont(700, 9.5);
    ctx.textAlign = 'center';
    ctx.fillText(text, x, y + 13.5, w - 8);
    ctx.restore();
  }

  /* ===== LAYER 1: 5-LAYER SMOOTH ROUNDED SPLINE ROAD & STYLE PADS ===== */
  private drawSmoothRoad(
    ctx: CanvasRenderingContext2D,
    engine: GameEngine,
    scenery: StageScenery,
    style: ArtStyleDef,
  ): void {
    const pts = engine.smoothPath.points;
    const tans = engine.smoothPath.tangents;
    if (pts.length < 2) return;

    const strokeCurve = () => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    };

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // ① Soft outer feathered drop shadow / snowbank drift
    strokeCurve();
    ctx.strokeStyle = style.shadowTint;
    ctx.lineWidth = 68;
    ctx.stroke();

    // ② Rounded curb / rim trim matching biome + art style
    strokeCurve();
    ctx.strokeStyle =
      style.id === 'stained_glass' ? '#e6b43a' :
      style.id === 'folk' ? '#c83e2b' :
      scenery.roadRim;
    ctx.lineWidth = 58;
    ctx.stroke();

    // Subtle dark-lead inner outline for Stained Glass or Storybook ink edge
    if (style.id === 'stained_glass' || style.id === 'storybook' || style.id === 'folk') {
      strokeCurve();
      ctx.strokeStyle = style.inkColor;
      ctx.lineWidth = 52;
      ctx.stroke();
    }

    // ③ Core biome road surface
    strokeCurve();
    ctx.strokeStyle = scenery.roadBase;
    ctx.lineWidth = 48;
    ctx.stroke();

    // ④ Tangent-aligned curved stamps (cobbles, brass strips, carpet stitches, planks!)
    const stampStep = scenery.roadStamp === 'cobble' || scenery.roadStamp === 'boulevard_stone' ? 2 : 3;
    for (let i = 1; i < pts.length - 1; i += stampStep) {
      const p = pts[i];
      const tn = tans[i];
      const ang = Math.atan2(tn.y, tn.x);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(ang);

      if (scenery.roadStamp === 'cobble' || scenery.roadStamp === 'boulevard_stone') {
        const alt = (i % 4 === 0) ? -9 : 9;
        ctx.fillStyle = style.id === 'stained_glass'
          ? (i % 2 === 0 ? 'rgba(255, 224, 130, 0.28)' : 'rgba(255, 248, 220, 0.2)')
          : 'rgba(255, 244, 224, 0.16)';
        drawRoundedRect(ctx, -6, alt - 5, 12, 10, 3); ctx.fill();
        ctx.fillStyle = 'rgba(20, 14, 10, 0.14)';
        drawRoundedRect(ctx, -5, -alt - 4, 10, 8, 2.5); ctx.fill();
      } else if (scenery.roadStamp === 'brass_strip') {
        ctx.strokeStyle = 'rgba(230, 180, 58, 0.42)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(0, 19); ctx.stroke();
      } else if (scenery.roadStamp === 'depot_stripe') {
        ctx.fillStyle = 'rgba(255, 209, 102, 0.65)';
        ctx.fillRect(-7, -2.5, 14, 5);
      } else if (scenery.roadStamp === 'woven_rug' || scenery.roadStamp === 'embroidered_runner') {
        ctx.strokeStyle = 'rgba(255, 214, 102, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-4, -17); ctx.lineTo(4, -17); ctx.moveTo(-4, 17); ctx.lineTo(4, 17); ctx.stroke();
        ctx.fillStyle = 'rgba(255, 232, 170, 0.26)';
        ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(0, -5); ctx.lineTo(5, 0); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill();
      } else if (scenery.roadStamp === 'dirt_plank') {
        ctx.fillStyle = 'rgba(240, 224, 200, 0.16)';
        ctx.fillRect(-2, -16, 4, 32);
      } else if (scenery.roadStamp === 'flour_runner') {
        ctx.fillStyle = 'rgba(255, 250, 240, 0.22)';
        ctx.beginPath(); ctx.arc(0, (i % 2 === 0 ? -8 : 8), 5, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.fillRect(-6, -1.5, 12, 3);
      }

      ctx.restore();
    }

    // ⑤ Subtle glowing center highlight
    strokeCurve();
    ctx.strokeStyle = style.roadRimHighlight;
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 18]);
    ctx.lineDashOffset = -(engine.time * 18);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();

    // Entry sign badge cleanly positioned near start of path
    const p0 = engine.smoothPath.points[0];
    this.drawBadge(
      ctx, 56, Math.min(560, Math.max(88, p0.y + 36)), 102,
      loc(engine.stage.startBadge, engine.language), '#9b2c3b', style,
    );
  }

  private drawRangePreviews(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    const selectedTower = engine.towers.find((tw) => tw.id === engine.selectedTowerId);
    if (selectedTower) {
      const stats = getTowerStats(selectedTower);
      const r = stats.range * selectedTower.buffedRange;
      ctx.save();
      ctx.fillStyle = 'rgba(255, 220, 120, 0.12)';
      ctx.strokeStyle = 'rgba(255, 214, 90, 0.75)';
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 6]);
      ctx.beginPath(); ctx.arc(selectedTower.x, selectedTower.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
    if (engine.selectedBuildType && engine.hoveredPadIndex !== null) {
      const pad = engine.stage.buildPads[engine.hoveredPadIndex];
      const occupied = engine.towers.some((tw) => tw.padIndex === engine.hoveredPadIndex);
      if (pad && !occupied) {
        const def = TOWER_DEFS[engine.selectedBuildType];
        ctx.save();
        ctx.fillStyle = engine.budget >= def.levels[0].upgradeCost
          ? 'rgba(140, 233, 154, 0.18)'
          : 'rgba(255, 107, 107, 0.18)';
        ctx.strokeStyle = engine.budget >= def.levels[0].upgradeCost ? '#69db7c' : '#ff6b6b';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.arc(pad.x, pad.y, def.levels[0].range, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }
  }

  private drawBuildPads(ctx: CanvasRenderingContext2D, engine: GameEngine, style: ArtStyleDef): void {
    for (let i = 0; i < engine.stage.buildPads.length; i++) {
      const pad = engine.stage.buildPads[i];
      const occupied = engine.towers.some((tw) => tw.padIndex === i);
      if (occupied) continue;
      const hovered = engine.hoveredPadIndex === i;
      const canBuild = Boolean(engine.selectedBuildType);

      ctx.save();
      ctx.translate(pad.x, pad.y);

      // Base shadow
      ctx.fillStyle = style.shadowTint;
      ctx.beginPath(); ctx.ellipse(0, 5, PAD_RADIUS, PAD_RADIUS * 0.68, 0, 0, Math.PI * 2); ctx.fill();

      // Style-themed pad medallion!
      if (style.padKind === 'wood_slice') {
        ctx.fillStyle = '#7f5539';
        ctx.beginPath(); ctx.ellipse(0, 3, PAD_RADIUS, PAD_RADIUS * 0.68, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = hovered ? '#f6e1b5' : '#e6ccb2';
        ctx.beginPath(); ctx.ellipse(0, 0, PAD_RADIUS - 2, PAD_RADIUS * 0.64, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#b08968'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(0, 0, PAD_RADIUS - 8, PAD_RADIUS * 0.44, 0, 0, Math.PI * 2); ctx.stroke();
      } else if (style.padKind === 'folk_disc') {
        ctx.fillStyle = hovered ? '#fff0c4' : '#fbf3e1';
        ctx.beginPath(); ctx.ellipse(0, 0, PAD_RADIUS, PAD_RADIUS * 0.72, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#c83e2b'; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.strokeStyle = '#1b5e63'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.ellipse(0, 0, PAD_RADIUS - 5, PAD_RADIUS * 0.54, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      } else if (style.padKind === 'gold_medallion') {
        ctx.fillStyle = hovered ? '#2c4170' : '#1b2b4f';
        ctx.beginPath(); ctx.ellipse(0, 0, PAD_RADIUS, PAD_RADIUS * 0.72, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#e6b43a'; ctx.lineWidth = 3; ctx.stroke();
        ctx.strokeStyle = '#fff3bf'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(0, 0, PAD_RADIUS - 5, PAD_RADIUS * 0.54, 0, 0, Math.PI * 2); ctx.stroke();
      } else {
        // Storybook painted stone ring
        ctx.fillStyle = hovered ? 'rgba(255, 240, 178, 0.96)' : 'rgba(245, 236, 220, 0.9)';
        ctx.beginPath(); ctx.ellipse(0, 0, PAD_RADIUS, PAD_RADIUS * 0.72, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = hovered ? '#e6a82e' : canBuild ? '#2d6a4f' : '#8c725a';
        ctx.lineWidth = hovered ? 3 : 2.1;
        ctx.stroke();
      }

      if (canBuild) {
        const pulse = 0.6 + 0.4 * Math.sin(engine.time * 5 + i);
        ctx.fillStyle = style.padKind === 'gold_medallion'
          ? `rgba(255, 224, 102, ${pulse})`
          : `rgba(45, 106, 79, ${pulse})`;
        ctx.font = this.displayFont(800, 18);
        ctx.textAlign = 'center';
        ctx.fillText('+', 0, 6);
      }

      ctx.restore();
    }
  }

  /* ===== LAYER 2: 2.5D PROPS (WITH FOREGROUND OPACITY FADE!) ===== */
  private isPropOccludingUnit(prop: StageProp, engine: GameEngine): boolean {
    const check = (ux: number, uy: number) =>
      uy < prop.footY && Math.abs(ux - prop.x) < 50 && prop.footY - uy < 76;
    if (engine.enemies.some((e) => check(e.x, e.y))) return true;
    if (engine.walkers.some((w) => check(w.x, w.y))) return true;
    if (engine.hoveredPadIndex !== null) {
      const pad = engine.stage.buildPads[engine.hoveredPadIndex];
      if (pad && check(pad.x, pad.y)) return true;
    }
    return false;
  }

  private drawProp(
    ctx: CanvasRenderingContext2D,
    prop: StageProp,
    engine: GameEngine,
    style: ArtStyleDef,
  ): void {
    const s = prop.scale ?? 1;
    const occluding = this.isPropOccludingUnit(prop, engine);

    ctx.save();
    ctx.translate(prop.x, prop.footY);
    if (prop.flip) ctx.scale(-s, s);
    else ctx.scale(s, s);
    if (occluding) ctx.globalAlpha = 0.68;

    // Grounded contact shadow
    ctx.fillStyle = style.shadowTint;
    ctx.beginPath(); ctx.ellipse(0, 2, 22, 8, 0, 0, Math.PI * 2); ctx.fill();

    const outline = style.id === 'stained_glass' ? '#e6b43a' : style.inkColor;
    const k = prop.kind;

    if (k === 'pine_tree' || k === 'atrium_tree') {
      const indoor = k === 'atrium_tree';
      if (indoor) {
        ctx.fillStyle = '#9b2c3b';
        drawRoundedRect(ctx, -12, -10, 24, 14, 4); ctx.fill();
      } else {
        ctx.fillStyle = '#6c4830'; ctx.fillRect(-5, -10, 10, 13);
      }
      const tiers = [
        { y: -8, w: 24, h: 24, c: '#235347' },
        { y: -24, w: 19, h: 21, c: '#2d6a4f' },
        { y: -38, w: 14, h: 19, c: '#387d5f' },
      ];
      for (const tier of tiers) {
        ctx.fillStyle = tier.c;
        ctx.beginPath();
        ctx.moveTo(0, tier.y - tier.h); ctx.lineTo(-tier.w, tier.y); ctx.lineTo(tier.w, tier.y);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = outline; ctx.lineWidth = 1.4; ctx.stroke();
        if (!indoor) {
          ctx.fillStyle = '#f2f6fb';
          ctx.beginPath();
          ctx.moveTo(0, tier.y - tier.h);
          ctx.lineTo(-tier.w * 0.48, tier.y - tier.h * 0.48);
          ctx.quadraticCurveTo(0, tier.y - tier.h * 0.28, tier.w * 0.48, tier.y - tier.h * 0.48);
          ctx.closePath(); ctx.fill();
        }
      }
      const cols = ['#ffd166', '#ef476f', '#74c0fc', '#8ce99a'];
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = cols[i % cols.length];
        ctx.globalAlpha = (occluding ? 0.68 : 1) * (0.65 + 0.35 * Math.sin(engine.time * 5 + i));
        ctx.beginPath(); ctx.arc((i % 2 === 0 ? -1 : 1) * (4 + (i % 3) * 4), -44 + i * 6, 2.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = occluding ? 0.68 : 1;
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath(); ctx.arc(0, -58, 5, 0, Math.PI * 2); ctx.fill();
    } else if (k === 'mall_planter' || k === 'office_ficus') {
      ctx.fillStyle = k === 'mall_planter' ? '#e5dccb' : '#c68b59';
      drawRoundedRect(ctx, -16, -16, 32, 18, 5); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = '#2d6a4f';
      ctx.beginPath(); ctx.arc(-6, -24, 12, 0, Math.PI * 2); ctx.arc(7, -22, 10, 0, Math.PI * 2); ctx.arc(0, -34, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 1.2; ctx.stroke();
      if (k === 'office_ficus') {
        ctx.fillStyle = '#ffd43b';
        ctx.beginPath(); ctx.arc(-3, -30, 2.4, 0, Math.PI * 2); ctx.arc(5, -24, 2.4, 0, Math.PI * 2); ctx.fill();
      }
    } else if (k === 'mall_bench' || k === 'indoor_sofa') {
      const col = k === 'indoor_sofa' ? '#6c4f77' : '#a47148';
      ctx.fillStyle = col;
      drawRoundedRect(ctx, -26, -26, 52, 22, 7); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = k === 'indoor_sofa' ? '#9c7ca8' : '#c4936a';
      drawRoundedRect(ctx, -28, -14, 56, 12, 5); ctx.fill(); ctx.stroke();
    } else if (k === 'cubicle') {
      ctx.fillStyle = '#70879e';
      drawRoundedRect(ctx, -30, -40, 60, 40, 4); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-26, -34, 52, 24);
      ctx.fillStyle = '#ffd43b'; ctx.fillRect(-18, -28, 14, 10);
      ctx.fillStyle = '#ff6b6b'; ctx.fillRect(6, -26, 12, 8);
    } else if (k === 'lamp_post') {
      ctx.fillStyle = '#2f3640'; ctx.fillRect(-2.5, -52, 5, 52);
      ctx.fillStyle = '#ffd43b'; ctx.beginPath(); ctx.arc(0, -54, 7, 0, Math.PI * 2); ctx.fill();
      const glow = ctx.createRadialGradient(0, -54, 2, 0, -54, 26);
      glow.addColorStop(0, 'rgba(255, 224, 102, 0.52)');
      glow.addColorStop(1, 'rgba(255, 224, 102, 0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, -54, 26, 0, Math.PI * 2); ctx.fill();
    } else if (k === 'box_stack' || k === 'ornament_box' || k === 'gift_pile') {
      const c1 = k === 'box_stack' ? '#c69c6d' : '#c92a2a';
      const c2 = k === 'box_stack' ? '#d9b38c' : '#2d6a4f';
      ctx.fillStyle = c1; drawRoundedRect(ctx, -18, -20, 24, 20, 3); ctx.fill(); ctx.strokeStyle = outline; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = c2; drawRoundedRect(ctx, -2, -16, 22, 16, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd43b'; ctx.fillRect(-8, -20, 4, 20); ctx.fillRect(7, -16, 4, 16);
      ctx.fillStyle = k === 'box_stack' ? '#e5cfa3' : '#3b5bdb';
      drawRoundedRect(ctx, -11, -34, 20, 16, 3); ctx.fill(); ctx.stroke();
    } else if (k === 'locker_bank') {
      ctx.fillStyle = '#f59f00'; drawRoundedRect(ctx, -24, -46, 48, 46, 5); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#ffe066';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) ctx.fillRect(-19 + c * 14, -40 + r * 12, 10, 9);
    } else if (k === 'open_fridge') {
      ctx.fillStyle = '#edf2f7'; drawRoundedRect(ctx, -18, -50, 36, 50, 5); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#fff3bf'; ctx.fillRect(-12, -44, 24, 34);
      ctx.fillStyle = '#f76707'; ctx.fillRect(-8, -32, 16, 8);
    } else if (k === 'tupperware_stack') {
      ctx.fillStyle = '#fd7e14'; drawRoundedRect(ctx, -16, -16, 32, 16, 4); ctx.fill(); ctx.strokeStyle = outline; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = '#ffe8cc'; ctx.fillRect(-18, -19, 36, 5);
      ctx.fillStyle = '#f76707'; drawRoundedRect(ctx, -12, -30, 24, 12, 4); ctx.fill(); ctx.stroke();
    } else if (k === 'fireplace') {
      ctx.fillStyle = '#a44a3f'; drawRoundedRect(ctx, -26, -38, 52, 38, 5); ctx.fill(); ctx.strokeStyle = outline; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#2b211a'; drawRoundedRect(ctx, -14, -22, 28, 22, 8); ctx.fill();
      ctx.fillStyle = '#ffa94d'; ctx.beginPath(); ctx.arc(0, -8, 9, 0, Math.PI * 2); ctx.fill();
    } else if (k === 'baking_island' || k === 'wrap_table' || k === 'dinner_table' || k === 'pizza_table' || k === 'coffee_station') {
      ctx.fillStyle = k === 'coffee_station' ? '#6c584c' : '#b08968';
      drawRoundedRect(ctx, -26, -24, 52, 24, 6); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = k === 'dinner_table' ? '#c92a2a' : k === 'pizza_table' ? '#ffd43b' : '#ede0d4';
      drawRoundedRect(ctx, -22, -26, 44, 10, 4); ctx.fill();
    } else if (k === 'flour_sack') {
      ctx.fillStyle = '#f4ebd9'; drawRoundedRect(ctx, -13, -24, 26, 24, 10); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = '#c85a32'; ctx.fillRect(-8, -14, 16, 4);
    } else if (k === 'armchair' || k === 'floor_cushion') {
      ctx.fillStyle = k === 'armchair' ? '#2d6a4f' : '#7048e8';
      drawRoundedRect(ctx, -18, -22, 36, 22, 9); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 1.8; ctx.stroke();
    } else if (k === 'cooling_rack' || k === 'wood_fence') {
      ctx.strokeStyle = '#7c5339'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-24, -18); ctx.lineTo(24, -18); ctx.moveTo(-24, -8); ctx.lineTo(24, -8);
      ctx.moveTo(-18, -22); ctx.lineTo(-18, 0); ctx.moveTo(18, -22); ctx.lineTo(18, 0); ctx.stroke();
    } else if (k === 'market_chalet' || k === 'village_cottage' || k === 'champagne_booth' || k === 'mall_kiosk') {
      ctx.fillStyle = '#f5ead6'; drawRoundedRect(ctx, -26, -34, 52, 34, 6); ctx.fill();
      ctx.strokeStyle = outline; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = k === 'champagne_booth' ? '#b58318' : k === 'mall_kiosk' ? '#3b5bdb' : '#9b2c3b';
      ctx.beginPath(); ctx.moveTo(-30, -30); ctx.lineTo(0, -52); ctx.lineTo(30, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffe066'; ctx.fillRect(-10, -22, 20, 14);
    }

    ctx.restore();
  }

  private drawSanctuary(ctx: CanvasRenderingContext2D, engine: GameEngine, style: ArtStyleDef): void {
    const x = 858;
    const y = 335;
    const goalText = loc(engine.stage.goalBadge, engine.language);
    ctx.save();
    const halo = ctx.createRadialGradient(x + 42, y + 55, 10, x + 42, y + 55, 92);
    halo.addColorStop(0, 'rgba(255, 209, 102, 0.45)');
    halo.addColorStop(1, 'rgba(255, 209, 102, 0)');
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x + 42, y + 55, 92, 0, Math.PI * 2); ctx.fill();

    if (engine.stage.theme === 'office_party') {
      ctx.fillStyle = '#2d6a4f'; drawRoundedRect(ctx, x + 12, y + 16, 60, 84, 8); ctx.fill();
      ctx.strokeStyle = '#d8f3dc'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#74c69d'; drawRoundedRect(ctx, x + 18, y + 2, 48, 16, 4); ctx.fill();
      ctx.fillStyle = '#081c15'; ctx.font = this.displayFont(800, 10); ctx.textAlign = 'center';
      ctx.fillText('EXIT', x + 42, y + 14);
    } else if (engine.stage.theme === 'parcel_hub' || engine.stage.theme === 'living_room_tree') {
      this.drawProp(ctx, { kind: 'atrium_tree', x: x + 42, footY: y + 92, scale: 1.4 }, engine, style);
    } else if (engine.stage.theme === 'kitchen_bakery') {
      ctx.fillStyle = '#f5e6d3'; drawRoundedRect(ctx, x + 6, y + 20, 72, 76, 10); ctx.fill();
      ctx.strokeStyle = style.inkColor; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#2b211a'; drawRoundedRect(ctx, x + 16, y + 36, 52, 42, 6); ctx.fill();
      ctx.fillStyle = 'rgba(255, 169, 77, 0.88)'; drawRoundedRect(ctx, x + 22, y + 42, 40, 30, 5); ctx.fill();
      ctx.fillStyle = '#c85a32'; ctx.beginPath(); ctx.ellipse(x + 42, y + 60, 14, 7, 0, 0, Math.PI * 2); ctx.fill();
    } else if (engine.stage.theme === 'twixmas_limbo') {
      ctx.fillStyle = '#5f3dc4'; drawRoundedRect(ctx, x + 4, y + 36, 76, 52, 12); ctx.fill();
      ctx.strokeStyle = '#d0bfff'; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = '#7950f2'; drawRoundedRect(ctx, x + 12, y + 52, 60, 26, 8); ctx.fill();
      ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.arc(x + 26, y + 50, 9, 0, Math.PI * 2); ctx.fill();
    } else if (engine.stage.theme === 'szilveszter_square') {
      ctx.fillStyle = '#1b263b'; drawRoundedRect(ctx, x + 4, y + 10, 76, 86, 12); ctx.fill();
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#fff9db'; ctx.beginPath(); ctx.arc(x + 42, y + 48, 25, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e6a82e'; ctx.lineWidth = 2.5; ctx.stroke();
      const handAng = engine.midnightCountdown === 0 ? -Math.PI / 2 : -Math.PI / 2 - (engine.midnightCountdown ?? 10) * 0.08;
      ctx.strokeStyle = '#1b263b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x + 42, y + 48); ctx.lineTo(x + 42, y + 28); ctx.stroke();
      ctx.strokeStyle = '#c92a2a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 42, y + 48); ctx.lineTo(x + 42 + Math.cos(handAng) * 19, y + 48 + Math.sin(handAng) * 19); ctx.stroke();
    } else {
      ctx.fillStyle = '#8b453a'; ctx.fillRect(x + 54, y - 16, 16, 30);
      ctx.fillStyle = '#fff4de'; drawRoundedRect(ctx, x, y + 26, 84, 72, 8); ctx.fill();
      ctx.strokeStyle = style.inkColor; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = engine.stage.theme === 'advent_market' ? '#2d6a4f' : '#9b2c3b';
      ctx.beginPath(); ctx.moveTo(x - 10, y + 32); ctx.lineTo(x + 42, y - 10); ctx.lineTo(x + 94, y + 32); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = style.id === 'stained_glass' ? '#e6b43a' : '#402025'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#3a5a40'; drawRoundedRect(ctx, x + 31, y + 58, 22, 40, 10); ctx.fill();
      ctx.fillStyle = 'rgba(255, 220, 120, 0.92)';
      drawRoundedRect(ctx, x + 9, y + 54, 16, 18, 3); ctx.fill();
      drawRoundedRect(ctx, x + 59, y + 54, 16, 18, 3); ctx.fill();
    }
    ctx.restore();
    this.drawBadge(ctx, x + 42, y + 106, 114, goalText, '#2d4739', style);
  }

  /* ===== LAYER 2: TOWERS (REAL AI SPRITE CUTOUTS!) ===== */
  private drawTower(ctx: CanvasRenderingContext2D, tower: TowerInstance, engine: GameEngine, style: ArtStyleDef): void {
    const def = TOWER_DEFS[tower.type];
    const isSelected = engine.selectedTowerId === tower.id;

    // Aura rings on ground
    if (tower.type === 'forralt_bor' || tower.type === 'spreadsheet_elf') {
      const auraR = getTowerStats(tower).range;
      ctx.save();
      ctx.beginPath(); ctx.arc(tower.x, tower.y, auraR * (0.94 + 0.06 * Math.sin(tower.auraPulse)), 0, Math.PI * 2);
      ctx.fillStyle = tower.type === 'forralt_bor' ? 'rgba(255, 196, 112, 0.08)' : 'rgba(82, 183, 136, 0.08)';
      ctx.fill();
      ctx.strokeStyle = tower.type === 'forralt_bor' ? 'rgba(230, 150, 70, 0.35)' : 'rgba(45, 106, 79, 0.32)';
      ctx.lineWidth = 1.6; ctx.setLineDash([7, 7]); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
    }

    ctx.save();
    ctx.translate(tower.x, tower.y);
    const bounce = 1 + tower.recoil * 0.14;
    ctx.scale(bounce, 1 / bounce);

    if (isSelected) {
      ctx.beginPath(); ctx.ellipse(0, 2, 31, 21, 0, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 3.2; ctx.stroke();
    }
    if (tower.isBuffed || tower.isRangeBuffed) {
      ctx.beginPath(); ctx.ellipse(0, 2, 27, 18, 0, 0, Math.PI * 2);
      ctx.strokeStyle = tower.hearthProtected ? 'rgba(255, 224, 102, 0.92)' : tower.isBuffed ? 'rgba(255, 180, 100, 0.78)' : 'rgba(120, 220, 165, 0.78)';
      ctx.lineWidth = 2.2; ctx.stroke();
    }

    ctx.fillStyle = style.shadowTint;
    ctx.beginPath(); ctx.ellipse(0, 10, 24, 9, 0, 0, Math.PI * 2); ctx.fill();

    // Real transparent AI cutout sprite (falls back smoothly to styled badge while loading)
    const sprite = spriteManager.getSprite(style.id, 'towers', tower.type);
    if (sprite) {
      const drawSize = 68 * style.spriteScale;
      ctx.drawImage(sprite, -drawSize / 2, -drawSize + 20, drawSize, drawSize);
    } else {
      ctx.fillStyle = def.accent;
      ctx.beginPath(); ctx.arc(0, -6, 20, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = style.inkColor; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.font = this.displayFont(700, 20); ctx.textAlign = 'center';
      ctx.fillText(def.icon, 0, 1);
    }
    ctx.restore();

    if (def.canBurnOut && tower.battery < 95) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.74)'; ctx.fillRect(tower.x - 16, tower.y - 44, 32, 4.5);
      ctx.fillStyle = tower.burnedOut ? '#ff6b6b' : tower.battery < 40 ? '#fcc419' : '#63e6be';
      ctx.fillRect(tower.x - 15.5, tower.y - 43.5, Math.max(0, 31 * (tower.battery / 100)), 3.5);
    }

    if (tower.burnedOut) {
      const pulseY = Math.sin(engine.time * 7) * 2.5;
      ctx.save(); ctx.fillStyle = '#fff5f5'; ctx.strokeStyle = '#c92a2a'; ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, tower.x - 19, tower.y - 63 + pulseY, 38, 16, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#a61e4d'; ctx.font = this.bodyFont(800, 9); ctx.textAlign = 'center';
      ctx.fillText(`🚽 ${t(engine.language, 'canvasBurnoutTag')}`, tower.x, tower.y - 51.5 + pulseY);
      ctx.restore();
    }

    for (let s = 0; s < tower.level; s++) {
      ctx.fillStyle = tower.level === 3 ? '#ff922b' : '#ffd43b';
      ctx.strokeStyle = '#5c3a00'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(tower.x + (s - (tower.level - 1) / 2) * 10, tower.y + 20, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    if (tower.barkTimer > 0 && tower.barkText && !tower.burnedOut) {
      ctx.save();
      ctx.font = this.bodyFont(700, 9.5);
      const bw = Math.min(180, ctx.measureText(tower.barkText).width + 14);
      const bx = Math.max(bw / 2 + 4, Math.min(LOGICAL_WIDTH - bw / 2 - 4, tower.x));
      const by = tower.y - 64;
      ctx.globalAlpha = Math.min(1, tower.barkTimer / 0.7);
      ctx.fillStyle = '#fff9e6'; drawRoundedRect(ctx, bx - bw / 2, by, bw, 19, 7); ctx.fill();
      ctx.strokeStyle = def.accent; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#2b211a'; ctx.textAlign = 'center';
      ctx.fillText(tower.barkText, bx, by + 13, bw - 10);
      ctx.restore();
    }
  }

  /* ===== LAYER 2: ENEMIES & BOSSES (STYLE-ADAPTIVE + FUTURE WAVE-2 AI HOOK) ===== */
  private drawEnemy(ctx: CanvasRenderingContext2D, e: EnemyInstance, engine: GameEngine, style: ArtStyleDef): void {
    const def = ENEMY_DEFS[e.type];
    const isSelected = engine.selectedUnit?.kind === 'enemy' && engine.selectedUnit.id === e.id;
    const bob = Math.sin(e.wobblePhase) * (e.isBoss ? 2.5 : 3.2);
    const strokeCol = style.id === 'stained_glass' ? '#ffd43b' : style.inkColor;

    ctx.save();
    ctx.translate(e.x, e.y + bob);

    if (isSelected) {
      ctx.beginPath(); ctx.arc(0, 0, def.radius + 9 + Math.sin(engine.time * 8) * 2, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 3; ctx.stroke();
    }

    const auraR = def.speedAuraRadius || def.batteryDrainRadius || 0;
    if (auraR > 0 && e.silenceTimer <= 0 && engine.silentNightTimer <= 0) {
      ctx.beginPath(); ctx.arc(0, 0, auraR, 0, Math.PI * 2);
      ctx.fillStyle = def.batteryDrainRadius ? 'rgba(255, 135, 135, 0.08)' : 'rgba(130, 200, 255, 0.11)';
      ctx.fill();
      ctx.strokeStyle = def.batteryDrainRadius ? 'rgba(255, 135, 135, 0.45)' : 'rgba(180, 230, 255, 0.55)';
      ctx.lineWidth = 1.8; ctx.setLineDash([8, 6]); ctx.stroke(); ctx.setLineDash([]);
    }

    ctx.fillStyle = style.shadowTint;
    ctx.beginPath(); ctx.ellipse(0, def.radius * 0.85, def.radius * 0.9, 6, 0, 0, Math.PI * 2); ctx.fill();

    if (e.slowTimer > 0) { ctx.beginPath(); ctx.arc(0, 0, def.radius + 4, 0, Math.PI * 2); ctx.strokeStyle = '#d99b52'; ctx.lineWidth = 2.5; ctx.stroke(); }
    if (e.luckyTimer > 0) { ctx.beginPath(); ctx.arc(0, 0, def.radius + 7, 0, Math.PI * 2); ctx.strokeStyle = '#69db7c'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]); }
    if (e.burnTimer > 0) { ctx.beginPath(); ctx.arc(0, 0, def.radius + 6, 0, Math.PI * 2); ctx.strokeStyle = '#ff922b'; ctx.lineWidth = 2; ctx.stroke(); }

    // Transparent AI cutout sprite (auto-uses Wave 2 bosses & Wave 3 enemies when present!)
    const aiSprite = spriteManager.getSprite(style.id, e.isBoss ? 'bosses' : 'enemies', e.type);
    if (aiSprite) {
      const sz = (e.isBoss ? 86 : 52) * style.spriteScale;
      if (e.hitFlash > 0.2) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
        ctx.beginPath(); ctx.arc(0, -sz * 0.34, sz * 0.38, 0, Math.PI * 2); ctx.fill();
      }
      ctx.drawImage(aiSprite, -sz / 2, -sz + def.radius * 0.9, sz, sz);
      if (e.hitFlash > 0.2) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.beginPath(); ctx.arc(0, -sz * 0.34, sz * 0.34, 0, Math.PI * 2); ctx.fill();
      }
    } else if (e.isBoss) {
      const bossColor =
        e.type === 'pop_diva_boss' ? '#d00000' :
        e.type === 'wooden_spoon_boss' ? '#8b5e34' :
        e.type === 'krampus_boss' ? '#3d0c11' :
        e.type === 'hr_karaoke_boss' ? '#5c3d99' :
        e.type === 'kitchen_critic_boss' ? '#8c3b1c' :
        e.type === 'tilting_tree_boss' ? '#1b4332' :
        e.type === 'family_debate_boss' ? '#7b2cbf' :
        e.type === 'twixmas_void_boss' ? '#3b2868' :
        e.type === 'midnight_clock_boss' ? '#0b193d' : '#1d4ed8';
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : 'rgba(255, 224, 130, 0.35)';
      ctx.beginPath(); ctx.arc(0, 2, 31, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : bossColor;
      drawRoundedRect(ctx, -22, -20, 44, 42, 14); ctx.fill();
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = style.id === 'stained_glass' ? 3.5 : 2.8; ctx.stroke();
      ctx.font = this.displayFont(700, 24); ctx.textAlign = 'center';
      ctx.fillText(def.icon, 0, 8);
    } else {
      const colMap: Record<string, string> = {
        feral_cart: '#cbd5e1',
        early_shopper: '#d65a31',
        coupon_karen: '#7b2cbf',
        selfie_tourist: '#2a9d8f',
        overpriced_gluhwein: '#9b2c3b',
        coal_imp: '#343a40',
        smalltalk_coworker: '#457b9d',
        secret_santa_mug: '#e9ecef',
        tangled_parcel: '#c69c6d',
        missing_screw: '#adb5bd',
        cracked_bejgli: '#b56e35',
        burnt_cookie: '#3a2e2a',
        tangled_garland: '#2f9e44',
        nosy_relative: '#7c4d69',
        cold_halaszle: '#868e96',
        calendar_fog: '#9775fa',
        couch_leftover: '#f76707',
        champagne_cork: '#d4a373',
      };
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : (colMap[e.type] ?? '#9b2c3b');
      ctx.beginPath(); ctx.arc(0, 0, def.radius, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = strokeCol; ctx.lineWidth = style.outlineWidth; ctx.stroke();
      ctx.font = this.displayFont(700, Math.max(12, Math.round(def.radius * 1.15)));
      ctx.textAlign = 'center';
      ctx.fillText(def.icon, 0, Math.round(def.radius * 0.36));
    }

    if (e.stunTimer > 0 || engine.silentNightTimer > 0) {
      ctx.fillStyle = 'rgba(180, 235, 255, 0.45)';
      ctx.beginPath(); ctx.arc(0, -4, def.radius * 0.78, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    const barW = e.isBoss ? 58 : 30;
    const barH = e.isBoss ? 6 : 4;
    const bx = e.x - barW / 2;
    const by = e.y - (aiSprite ? (e.isBoss ? 68 : 40) : def.radius + (e.isBoss ? 18 : 11));
    const ratio = Math.max(0, e.hp / e.maxHp);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)'; ctx.fillRect(bx, by, barW, barH);
    ctx.fillStyle = e.isBoss ? '#ff6b6b' : ratio > 0.5 ? '#51cf66' : ratio > 0.25 ? '#fcc419' : '#ff6b6b';
    ctx.fillRect(bx + 0.5, by + 0.5, Math.max(0, (barW - 1) * ratio), barH - 1);

    if (e.speechTimer > 0 && e.speechText) {
      ctx.save();
      ctx.font = this.bodyFont(700, 10);
      const bw = Math.min(168, ctx.measureText(e.speechText).width + 14);
      const sx = Math.max(bw / 2 + 4, Math.min(LOGICAL_WIDTH - bw / 2 - 4, e.x));
      const sy = by - 23;
      ctx.globalAlpha = Math.min(1, e.speechTimer / 0.7);
      ctx.fillStyle = e.isBoss ? '#fff0f3' : '#fffdf7';
      drawRoundedRect(ctx, sx - bw / 2, sy, bw, 19, 7); ctx.fill();
      ctx.strokeStyle = e.isBoss ? '#c9184a' : style.inkColor; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = e.isBoss ? '#800f2f' : '#2d241e'; ctx.textAlign = 'center';
      ctx.fillText(e.speechText, sx, sy + 13, bw - 10);
      ctx.restore();
    }
  }

  /* ===== LAYER 2: FRIENDLY WALKERS (REAL AI SPRITE CUTOUTS!) ===== */
  private drawWalker(ctx: CanvasRenderingContext2D, w: WalkerInstance, engine: GameEngine, style: ArtStyleDef): void {
    const def = WALKER_DEFS[w.type];
    const isSelected = engine.selectedUnit?.kind === 'walker' && engine.selectedUnit.id === w.id;
    const bob = Math.sin(w.wobblePhase) * 2.8;

    ctx.save();
    ctx.translate(w.x, w.y + bob);

    if (isSelected) {
      ctx.beginPath(); ctx.arc(0, 0, def.radius + 10 + Math.sin(engine.time * 8) * 2, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 3.2; ctx.stroke();
    }

    const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, 30);
    halo.addColorStop(0, w.greeted ? 'rgba(140, 233, 154, 0.5)' : 'rgba(255, 224, 102, 0.6)');
    halo.addColorStop(1, 'rgba(255, 224, 102, 0)');
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 8, def.radius + 5, def.radius * 0.55, 0, 0, Math.PI * 2);
    ctx.strokeStyle = w.greeted ? '#40c057' : '#ffd43b'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);

    const sprite = spriteManager.getSprite(style.id, 'walkers', w.type);
    if (sprite) {
      const sz = 54 * style.spriteScale;
      ctx.drawImage(sprite, -sz / 2, -sz + 14, sz, sz);
    } else {
      ctx.fillStyle = w.greeted ? '#d3f9d8' : '#fff9db';
      ctx.beginPath(); ctx.arc(0, 0, def.radius, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2f9e44'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.font = this.displayFont(700, 16); ctx.textAlign = 'center';
      ctx.fillText(def.icon, 0, 6);
    }

    const tagY = -36 + Math.sin(engine.time * 6) * 2.5;
    ctx.fillStyle = w.greeted ? '#ebfbee' : '#fff9db';
    ctx.strokeStyle = w.greeted ? '#2f9e44' : '#e6a82e'; ctx.lineWidth = 1.6;
    drawRoundedRect(ctx, -12, tagY - 8, 24, 15, 6); ctx.fill(); ctx.stroke();
    ctx.font = this.displayFont(700, 10); ctx.fillStyle = '#2b211a'; ctx.textAlign = 'center';
    ctx.fillText(w.greeted ? '💚' : '👋', 0, tagY + 3);
    ctx.restore();

    if (w.cheer < w.maxCheer) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)'; ctx.fillRect(w.x - 15, w.y + def.radius + 7, 30, 4);
      ctx.fillStyle = '#69db7c'; ctx.fillRect(w.x - 14.5, w.y + def.radius + 7.5, Math.max(0, 29 * (w.cheer / w.maxCheer)), 3);
    }

    if (w.speechTimer > 0 && w.speechText) {
      ctx.save();
      ctx.font = this.bodyFont(700, 9.5);
      const bw = Math.min(168, ctx.measureText(w.speechText).width + 14);
      const sx = Math.max(bw / 2 + 4, Math.min(LOGICAL_WIDTH - bw / 2 - 4, w.x));
      const sy = w.y - 62;
      ctx.globalAlpha = Math.min(1, w.speechTimer / 0.7);
      ctx.fillStyle = '#ebfbee'; drawRoundedRect(ctx, sx - bw / 2, sy, bw, 19, 7); ctx.fill();
      ctx.strokeStyle = '#2f9e44'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = '#1b4332'; ctx.textAlign = 'center';
      ctx.fillText(w.speechText, sx, sy + 13, bw - 10);
      ctx.restore();
    }
  }

  /* ===== LAYER 3: OVERHEAD ARCHES & GARLANDS ===== */
  private drawArch(ctx: CanvasRenderingContext2D, arch: StageArch, time: number, style: ArtStyleDef): void {
    ctx.save();
    ctx.translate(arch.x, arch.y);
    const hw = arch.width / 2;

    if (arch.kind === 'sale_banner' || arch.kind === 'tape_banner' || arch.kind === 'party_pennants' || arch.kind === 'szilveszter_arch') {
      const bg =
        arch.kind === 'sale_banner' ? '#c92a2a' :
        arch.kind === 'tape_banner' ? '#f59f00' :
        arch.kind === 'party_pennants' ? '#5c3d99' : '#1b263b';
      ctx.globalAlpha = 0.88;
      ctx.strokeStyle = style.id === 'stained_glass' ? '#e6b43a' : '#5c4033';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-hw, 14); ctx.lineTo(-hw, -26); ctx.moveTo(hw, 14); ctx.lineTo(hw, -26); ctx.stroke();
      ctx.fillStyle = bg;
      drawRoundedRect(ctx, -hw - 4, -36, arch.width + 8, 18, 6); ctx.fill();
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 1.6; ctx.stroke();
      if (arch.label) {
        ctx.fillStyle = '#fff9db'; ctx.font = this.displayFont(800, 9.5); ctx.textAlign = 'center';
        ctx.fillText(arch.label, 0, -24, arch.width);
      }
    } else {
      // Cozy sagging fairy-light garland spanning the road bend!
      ctx.strokeStyle = '#2d4739'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-hw, -20); ctx.quadraticCurveTo(0, -4, hw, -20); ctx.stroke();
      const cols = ['#ffd166', '#ff6b6b', '#74c0fc', '#8ce99a'];
      for (let i = 0; i <= 6; i++) {
        const tVal = i / 6;
        const lx = -hw + arch.width * tVal;
        const ly = -20 + 16 * Math.sin(Math.PI * tVal) * 0.55;
        ctx.fillStyle = cols[i % cols.length];
        ctx.globalAlpha = 0.65 + 0.35 * Math.sin(time * 5 + i);
        ctx.beginPath(); ctx.arc(lx, ly, 3, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  render(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    const scenery = STAGE_SCENERY[engine.stage.theme];
    const style = getArtStyleDef(engine.artStyle);

    ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Layer 0: Ground Plane & Style Surface Finish
    this.drawGroundPlane(ctx, engine, scenery, style);

    // Layer 1: 5-Layer Smooth Rounded Spline Road + Range Previews + Style Medallion Pads
    this.drawSmoothRoad(ctx, engine, scenery, style);
    this.drawRangePreviews(ctx, engine);
    this.drawBuildPads(ctx, engine, style);

    for (const r of engine.pulseRings) {
      ctx.save(); ctx.globalAlpha = Math.max(0, r.life / r.maxLife);
      ctx.strokeStyle = r.color; ctx.lineWidth = r.kind === 'firework' ? 5 : 3.5;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // Layer 2: Unified footY Y-Sorted 2.5D Render Queue (True Foreground/Background Depth!)
    const queue: DrawableItem[] = [];
    for (const prop of scenery.props) {
      queue.push({ footY: prop.footY, draw: () => this.drawProp(ctx, prop, engine, style) });
    }
    queue.push({ footY: 425, draw: () => this.drawSanctuary(ctx, engine, style) });
    for (const tower of engine.towers) {
      queue.push({ footY: tower.y + 8, draw: () => this.drawTower(ctx, tower, engine, style) });
    }
    for (const walker of engine.walkers) {
      queue.push({ footY: walker.y + 6, draw: () => this.drawWalker(ctx, walker, engine, style) });
    }
    for (const enemy of engine.enemies) {
      queue.push({ footY: enemy.y + ENEMY_DEFS[enemy.type].radius * 0.45, draw: () => this.drawEnemy(ctx, enemy, engine, style) });
    }
    queue.sort((a, b) => a.footY - b.footY);
    for (const item of queue) item.draw();

    // Layer 3: Overhead Canopy (Arcs, Projectiles, Particles, Arches, Outdoor Snow, Clock, Float Text)
    for (const arc of engine.arcs) {
      ctx.save(); ctx.globalAlpha = Math.max(0, arc.life / arc.maxLife);
      ctx.strokeStyle = arc.color; ctx.lineWidth = arc.width ?? 3.5; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(arc.points[0].x, arc.points[0].y);
      for (let i = 1; i < arc.points.length; i++) ctx.lineTo(arc.points[i].x, arc.points[i].y);
      ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
    }

    for (const p of engine.projectiles) {
      ctx.save();
      if (p.kind === 'kurtos') {
        ctx.translate(p.x, p.y); ctx.rotate(p.spin);
        ctx.fillStyle = '#d49a5a'; ctx.strokeStyle = '#6c3b16'; ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, -11, -7, 22, 14, 5); ctx.fill(); ctx.stroke();
      } else if (p.kind === 'lentil') {
        ctx.translate(p.x, p.y - Math.sin(Math.min(1, p.progress) * Math.PI) * 78);
        ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = '#7c5300'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        ctx.translate(p.x, p.y - Math.sin(Math.min(1, p.progress) * Math.PI) * 34); ctx.rotate(p.spin);
        ctx.fillStyle = '#d49a5a'; ctx.strokeStyle = '#4b3621'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(0, 0, 9, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    for (const arch of scenery.arches) {
      this.drawArch(ctx, arch, engine.time, style);
    }

    for (const pt of engine.particles) {
      ctx.save(); ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      if (pt.kind === 'heart') {
        ctx.font = this.displayFont(700, 12); ctx.textAlign = 'center'; ctx.fillText('❤', pt.x, pt.y);
      } else if (pt.kind === 'confetti') {
        ctx.fillStyle = pt.color; ctx.fillRect(pt.x - pt.radius / 2, pt.y - pt.radius / 2, pt.radius, pt.radius * 1.6);
      } else {
        ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    if (engine.silentNightTimer > 0) {
      ctx.save(); ctx.fillStyle = 'rgba(116, 192, 252, 0.22)'; ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT); ctx.restore();
    }

    // Strictly outdoor-only snowfall! (Zero indoor snow in Mall, Office, Kitchen, Living Rooms!)
    if (scenery.isOutdoor) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      for (const s of engine.snowflakes) {
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
    }

    if (engine.midnightCountdown !== null) {
      const label = engine.midnightCountdown === 0
        ? (engine.language === 'hu' ? '🎆 00:00 BOLDOG ÚJ ÉVET!' : '🎆 00:00 HAPPY NEW YEAR!')
        : `🕰️ 23:59:${String(60 - engine.midnightCountdown).padStart(2, '0')}  ·  ${engine.midnightCountdown}`;
      ctx.save();
      const pulse = 1 + Math.sin(engine.time * 8) * 0.04;
      ctx.translate(LOGICAL_WIDTH / 2, 46);
      ctx.scale(pulse, pulse);
      ctx.fillStyle = engine.midnightCountdown === 0 ? '#9b2c3b' : 'rgba(11, 25, 61, 0.92)';
      drawRoundedRect(ctx, -140, -20, 280, 38, 18); ctx.fill();
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.fillStyle = '#fff3bf';
      ctx.font = this.displayFont(700, 17);
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, 5.5, 260);
      ctx.restore();
    }

    for (const ft of engine.floatingTexts) {
      ctx.save(); ctx.globalAlpha = Math.min(1, ft.life / 0.5);
      ctx.font = this.displayFont(700, Math.round(14 * ft.scale)); ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(25, 20, 16, 0.8)'; ctx.lineWidth = 3.5; ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }
}
