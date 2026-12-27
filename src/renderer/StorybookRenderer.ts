import { ENEMY_DEFS } from '../data/enemies';
import { LOGICAL_HEIGHT, LOGICAL_WIDTH, PAD_RADIUS } from '../data/stages';
import { TOWER_DEFS } from '../data/towers';
import type { GameEngine } from '../engine/GameEngine';
import type { EnemyInstance, Point, TowerInstance } from '../types/game';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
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

export class StorybookRenderer {
  private drawPineTree(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // shadow
    ctx.fillStyle = 'rgba(20, 35, 55, 0.25)';
    ctx.beginPath();
    ctx.ellipse(2, 12, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    // trunk
    ctx.fillStyle = '#6c4830';
    ctx.fillRect(-4, 2, 8, 12);
    // tiers
    const tiers = [
      { y: 4, w: 22, h: 20, c: '#235347' },
      { y: -10, w: 18, h: 18, c: '#2c6656' },
      { y: -23, w: 13, h: 16, c: '#357966' },
    ];
    for (const t of tiers) {
      ctx.fillStyle = t.c;
      ctx.beginPath();
      ctx.moveTo(0, t.y - t.h);
      ctx.lineTo(-t.w, t.y);
      ctx.lineTo(t.w, t.y);
      ctx.closePath();
      ctx.fill();
      // snow cap
      ctx.fillStyle = '#f2f6fb';
      ctx.beginPath();
      ctx.moveTo(0, t.y - t.h);
      ctx.lineTo(-t.w * 0.48, t.y - t.h * 0.46);
      ctx.quadraticCurveTo(0, t.y - t.h * 0.28, t.w * 0.48, t.y - t.h * 0.46);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  private drawMallShop(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    label: string,
    roofColor: string,
    time: number,
  ): void {
    ctx.save();
    // Shadow
    ctx.fillStyle = 'rgba(18, 28, 46, 0.28)';
    drawRoundedRect(ctx, x + 5, y + 7, w, h, 8);
    ctx.fill();
    // Body
    ctx.fillStyle = '#f5ead6';
    drawRoundedRect(ctx, x, y, w, h, 8);
    ctx.fill();
    ctx.strokeStyle = '#5c4033';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Awning / roof
    ctx.fillStyle = roofColor;
    drawRoundedRect(ctx, x - 4, y - 8, w + 8, 22, 6);
    ctx.fill();
    // Snow on roof
    ctx.fillStyle = '#f8fbff';
    drawRoundedRect(ctx, x - 2, y - 10, w + 4, 8, 4);
    ctx.fill();
    // Glowing shop windows
    const winCount = Math.max(2, Math.floor((w - 24) / 40));
    const winW = (w - 20 - (winCount - 1) * 8) / winCount;
    for (let i = 0; i < winCount; i++) {
      const wx = x + 10 + i * (winW + 8);
      const grad = ctx.createLinearGradient(wx, y + 22, wx, y + h - 8);
      grad.addColorStop(0, '#ffe89e');
      grad.addColorStop(1, '#f4b350');
      ctx.fillStyle = grad;
      drawRoundedRect(ctx, wx, y + 22, winW, h - 30, 4);
      ctx.fill();
      ctx.strokeStyle = '#7c5339';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    // Premature wreath
    const cx = x + w / 2;
    ctx.strokeStyle = '#2d6a4f';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, y + 12, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#c1121f';
    ctx.beginPath();
    ctx.arc(cx, y + 5, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // Blinking string lights along awning
    const colors = ['#ffd166', '#ef476f', '#06d6a0', '#4cc9f0'];
    const dots = Math.floor(w / 18);
    for (let i = 0; i < dots; i++) {
      const lx = x + 9 + i * 18;
      const ly = y + 15 + (i % 2 === 0 ? 1 : -1);
      const pulse = 0.55 + 0.45 * Math.sin(time * 4 + i * 1.1);
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(lx, ly, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Label
    ctx.fillStyle = '#fff9f0';
    ctx.font = '700 9px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + 6);
    ctx.restore();
  }

  private drawSanctuary(ctx: CanvasRenderingContext2D, time: number): void {
    const x = 858;
    const y = 335;
    ctx.save();
    // Warm glow halo around home
    const halo = ctx.createRadialGradient(x + 42, y + 55, 10, x + 42, y + 55, 92);
    halo.addColorStop(0, 'rgba(255, 209, 102, 0.48)');
    halo.addColorStop(1, 'rgba(255, 209, 102, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x + 42, y + 55, 92, 0, Math.PI * 2);
    ctx.fill();

    // Chimney
    ctx.fillStyle = '#8b453a';
    ctx.fillRect(x + 54, y - 16, 16, 30);
    ctx.fillStyle = '#f8fbff';
    ctx.fillRect(x + 51, y - 19, 22, 6);

    // Cottage walls
    ctx.fillStyle = '#fff4de';
    drawRoundedRect(ctx, x, y + 26, 84, 72, 8);
    ctx.fill();
    ctx.strokeStyle = '#5c4033';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Cozy roof
    ctx.fillStyle = '#9b2c3b';
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 32);
    ctx.lineTo(x + 42, y - 10);
    ctx.lineTo(x + 94, y + 32);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5c1f29';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Roof snow edge
    ctx.fillStyle = '#f8fbff';
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 32);
    ctx.lineTo(x + 42, y - 10);
    ctx.lineTo(x + 94, y + 32);
    ctx.lineTo(x + 84, y + 32);
    ctx.lineTo(x + 42, y + 2);
    ctx.lineTo(x, y + 32);
    ctx.closePath();
    ctx.fill();

    // Door
    ctx.fillStyle = '#3a5a40';
    drawRoundedRect(ctx, x + 31, y + 58, 22, 40, 10);
    ctx.fill();
    // Little wreath on door
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x + 42, y + 72, 5, 0, Math.PI * 2);
    ctx.stroke();

    // Warm windows
    const glowAlpha = 0.85 + 0.15 * Math.sin(time * 2.4);
    ctx.fillStyle = `rgba(255, 220, 120, ${glowAlpha})`;
    drawRoundedRect(ctx, x + 9, y + 54, 16, 18, 3);
    ctx.fill();
    drawRoundedRect(ctx, x + 59, y + 54, 16, 18, 3);
    ctx.fill();
    ctx.strokeStyle = '#6c4830';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 9, y + 54, 16, 18);
    ctx.strokeRect(x + 59, y + 54, 16, 18);

    // Label badge
    ctx.fillStyle = '#2d4739';
    drawRoundedRect(ctx, x - 4, y + 104, 92, 20, 8);
    ctx.fill();
    ctx.fillStyle = '#fff8e8';
    ctx.font = '700 10px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SANCTUARY', x + 42, y + 118);
    ctx.restore();
  }

  private drawStartSpeakers(ctx: CanvasRenderingContext2D, time: number): void {
    const x = 18;
    const y = 62;
    ctx.save();
    // Speaker post
    ctx.fillStyle = '#4a5568';
    ctx.fillRect(x + 12, y + 14, 6, 36);
    // Megaphone horn
    const pulse = 1 + 0.08 * Math.sin(time * 6);
    ctx.translate(x + 16, y + 14);
    ctx.scale(pulse, pulse);
    ctx.fillStyle = '#d64045';
    ctx.beginPath();
    ctx.moveTo(-6, -8);
    ctx.lineTo(14, -14);
    ctx.lineTo(14, 10);
    ctx.lineTo(-6, 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5c1f29';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Sound waves
    ctx.strokeStyle = 'rgba(255, 224, 102, 0.85)';
    ctx.lineWidth = 2;
    for (let i = 1; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(16, -2, i * 8 + ((time * 18) % 6), -0.6, 0.6);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.fillStyle = '#9b2c3b';
    drawRoundedRect(ctx, 8, 152, 86, 20, 8);
    ctx.fill();
    ctx.fillStyle = '#fff8e8';
    ctx.font = '700 9.5px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NOV 2ND LOT', 51, 165);
    ctx.restore();
  }

  private drawPath(ctx: CanvasRenderingContext2D, path: Point[]): void {
    const strokePath = () => {
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x, path[i].y);
      }
    };

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Snowy curb outer border
    strokePath();
    ctx.strokeStyle = '#c8d6e5';
    ctx.lineWidth = 60;
    ctx.stroke();

    // Subtle dark curb shadow
    strokePath();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 52;
    ctx.stroke();

    // Cozy twilight asphalt lane
    strokePath();
    ctx.strokeStyle = '#576574';
    ctx.lineWidth = 46;
    ctx.stroke();

    // Dashed parking lot lane divider
    ctx.setLineDash([16, 14]);
    strokePath();
    ctx.strokeStyle = 'rgba(255, 226, 150, 0.58)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  private drawBuildPads(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    const occupied = new Set(engine.towers.map((t) => t.padIndex));
    for (let i = 0; i < engine.stage.buildPads.length; i++) {
      if (occupied.has(i)) continue;
      const p = engine.stage.buildPads[i];
      const hovered = engine.hoveredPadIndex === i;
      const canPlace = Boolean(engine.selectedBuildType);

      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, PAD_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = hovered
        ? canPlace
          ? 'rgba(255, 224, 102, 0.45)'
          : 'rgba(255, 255, 255, 0.25)'
        : canPlace
          ? 'rgba(255, 243, 205, 0.26)'
          : 'rgba(255, 243, 205, 0.14)';
      ctx.fill();
      ctx.lineWidth = hovered ? 3 : 2;
      ctx.strokeStyle = hovered
        ? '#ffd166'
        : canPlace
          ? 'rgba(255, 224, 130, 0.85)'
          : 'rgba(226, 232, 240, 0.5)';
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Tiny plus mark
      ctx.strokeStyle = hovered ? '#fff9db' : 'rgba(255, 248, 220, 0.78)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(p.x - 6, p.y);
      ctx.lineTo(p.x + 6, p.y);
      ctx.moveTo(p.x, p.y - 6);
      ctx.lineTo(p.x, p.y + 6);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawRangePreviews(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    // Hovered empty pad placement preview
    if (
      engine.phase === 'playing' &&
      engine.hoveredPadIndex !== null &&
      engine.selectedBuildType &&
      !engine.towers.some((t) => t.padIndex === engine.hoveredPadIndex)
    ) {
      const pad = engine.stage.buildPads[engine.hoveredPadIndex];
      const def = TOWER_DEFS[engine.selectedBuildType];
      const range = def.levels[0].range;
      ctx.save();
      ctx.beginPath();
      ctx.arc(pad.x, pad.y, range, 0, Math.PI * 2);
      ctx.fillStyle =
        engine.selectedBuildType === 'forralt_bor'
          ? 'rgba(200, 70, 90, 0.14)'
          : 'rgba(255, 220, 120, 0.12)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 235, 170, 0.7)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.restore();
    }

    // Selected placed tower range
    const selected = engine.towers.find((t) => t.id === engine.selectedTowerId);
    if (selected) {
      const def = TOWER_DEFS[selected.type];
      const stats = def.levels[selected.level - 1];
      const range = stats.range * selected.buffedRange;
      ctx.save();
      ctx.beginPath();
      ctx.arc(selected.x, selected.y, range, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 220, 120, 0.11)';
      ctx.fill();
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 5]);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawTower(ctx: CanvasRenderingContext2D, tower: TowerInstance, engine: GameEngine): void {
    const def = TOWER_DEFS[tower.type];
    const selected = engine.selectedTowerId === tower.id;
    const bounce = 1 + tower.recoil * 0.14;

    ctx.save();
    ctx.translate(tower.x, tower.y);

    // Forralt Bor gentle warm aura ring
    if (tower.type === 'forralt_bor') {
      const auraR = def.levels[tower.level - 1].range;
      const pulseR = auraR * (0.35 + 0.65 * ((Math.sin(tower.auraPulse) + 1) / 2));
      ctx.beginPath();
      ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 170, 120, 0.25)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Buffed sparkle ring under tower
    if (tower.isBuffed) {
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 180, 100, 0.72)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Pedestal shadow & base
    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.beginPath();
    ctx.ellipse(2, 16, 22, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = selected ? '#fff3bf' : '#ede0d4';
    ctx.beginPath();
    ctx.arc(0, 2, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = selected ? '#f59f00' : '#5c4033';
    ctx.lineWidth = selected ? 3.5 : 2.2;
    ctx.stroke();

    ctx.scale(bounce, bounce);

    if (tower.type === 'bejgli_oven') {
      // Cozy brick oven dome
      ctx.fillStyle = tower.level === 3 ? '#9d3e24' : '#b85432';
      drawRoundedRect(ctx, -16, -15, 32, 26, 12);
      ctx.fill();
      ctx.strokeStyle = '#4a2511';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Glowing oven door
      ctx.fillStyle = '#ffba08';
      ctx.beginPath();
      ctx.arc(0, 3, 9, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();
      // Tiny chimney
      ctx.fillStyle = '#6c4830';
      ctx.fillRect(6, -24, 7, 11);
      // Rolled bejgli emblem on top
      ctx.fillStyle = '#e6b87c';
      ctx.beginPath();
      ctx.ellipse(-4, -14, 7, 4.5, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4b3621';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else if (tower.type === 'forralt_bor') {
      // Wooden market stall counter
      ctx.fillStyle = '#8b5e34';
      drawRoundedRect(ctx, -17, 1, 34, 14, 4);
      ctx.fill();
      ctx.strokeStyle = '#4a2f1d';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      // Striped Advent awning
      ctx.fillStyle = '#9b2c3b';
      drawRoundedRect(ctx, -18, -20, 36, 12, 4);
      ctx.fill();
      ctx.fillStyle = '#f8f0e3';
      for (let s = -12; s <= 12; s += 12) {
        ctx.fillRect(s - 3, -20, 6, 12);
      }
      // Cauldron/mug
      ctx.fillStyle = '#5c1f29';
      ctx.beginPath();
      ctx.arc(0, -1, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    } else {
      // Tangled Fairy-Light Tesla coil
      ctx.fillStyle = '#334e68';
      drawRoundedRect(ctx, -10, -14, 20, 26, 6);
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      // Tangled glowing bulb loops
      const bulbColors = ['#ffe066', '#ff8fa3', '#74c0fc', '#8ce99a'];
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + engine.time * 2.5;
        const bx = Math.cos(ang) * 13;
        const by = -4 + Math.sin(ang) * 11;
        ctx.fillStyle = bulbColors[i % bulbColors.length];
        ctx.beginPath();
        ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      // Top glowing ornament orb
      ctx.fillStyle = tower.level === 3 ? '#fff3bf' : '#74c0fc';
      ctx.beginPath();
      ctx.arc(0, -17, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.restore();

    // Level stars below tower
    for (let s = 0; s < tower.level; s++) {
      const sx = tower.x + (s - (tower.level - 1) / 2) * 10;
      const sy = tower.y + 24;
      ctx.fillStyle = '#ffd43b';
      ctx.strokeStyle = '#7c5300';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  private drawEnemy(ctx: CanvasRenderingContext2D, e: EnemyInstance, time: number): void {
    const def = ENEMY_DEFS[e.type];
    const bob = Math.sin(e.wobblePhase) * (e.isBoss ? 3.5 : 2.5);

    ctx.save();
    ctx.translate(e.x, e.y + bob);

    // Boss earworm aura ring
    if (e.isBoss && def.speedAuraRadius) {
      ctx.beginPath();
      ctx.arc(0, 0, def.speedAuraRadius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(130, 200, 255, 0.11)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(180, 230, 255, 0.55)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Shadow
    ctx.fillStyle = 'rgba(10, 20, 35, 0.32)';
    ctx.beginPath();
    ctx.ellipse(0, def.radius * 0.85, def.radius * 0.9, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Status tint rings
    if (e.slowTimer > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, def.radius + 4, 0, Math.PI * 2);
      ctx.strokeStyle = '#d99b52';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    if (e.earwormBoostTimer > 0 && !e.isBoss) {
      ctx.beginPath();
      ctx.arc(0, 0, def.radius + 7, 0, Math.PI * 2);
      ctx.strokeStyle = '#74c0fc';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    if (e.type === 'feral_cart') {
      // Metal wire cart silhouette
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#cbd5e1';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, -12, -10, 24, 16, 4);
      ctx.fill();
      ctx.stroke();
      // Red handle
      ctx.fillStyle = '#e63946';
      ctx.fillRect(-14, -14, 7, 6);
      // Angry googly eyes
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(-4, -3, 2, 0, Math.PI * 2);
      ctx.arc(5, -3, 2, 0, Math.PI * 2);
      ctx.fill();
      // Wheels
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-7, 8, 3.2, 0, Math.PI * 2);
      ctx.arc(7, 8, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (e.type === 'early_shopper') {
      // Cozy coat body
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#d65a31';
      ctx.beginPath();
      ctx.arc(0, 2, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4a2511';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Head
      ctx.fillStyle = '#fde2c4';
      ctx.beginPath();
      ctx.arc(0, -10, 8, 0, Math.PI * 2);
      ctx.fill();
      // Teetering gift box stack
      ctx.fillStyle = '#2a9d8f';
      ctx.fillRect(6, -12, 11, 10);
      ctx.fillStyle = '#e9c46a';
      ctx.fillRect(7, -21, 9, 9);
      ctx.fillStyle = '#e63946';
      ctx.fillRect(10, -21, 2.5, 19);
    } else if (e.type === 'coupon_karen') {
      // Big purple puffer coat
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#7b2cbf';
      drawRoundedRect(ctx, -16, -10, 32, 26, 12);
      ctx.fill();
      ctx.strokeStyle = '#3c096c';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      // Head + dramatic glasses
      ctx.fillStyle = '#fcd5b5';
      ctx.beginPath();
      ctx.arc(0, -14, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(-6, -17, 5, 4);
      ctx.strokeRect(1, -17, 5, 4);
      // Giant coupon flyer
      ctx.fillStyle = '#fff3b0';
      ctx.fillRect(10, -6, 12, 16);
      ctx.strokeStyle = '#d62828';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(10, -6, 12, 16);
    } else {
      // BOSS: The Defrosting Christmas Pop Diva
      // Crystalline ice block skirt fading into sparkles
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : 'rgba(165, 226, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(0, 4, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      // Red velvet diva gown
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#d00000';
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(-18, 20);
      ctx.lineTo(18, 20);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ffccd5';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Head + radiant smile
      ctx.fillStyle = '#f5d0b5';
      ctx.beginPath();
      ctx.arc(0, -19, 12, 0, Math.PI * 2);
      ctx.fill();
      // Sparkly crown / star
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.moveTo(-10, -29);
      ctx.lineTo(-5, -39);
      ctx.lineTo(0, -31);
      ctx.lineTo(5, -39);
      ctx.lineTo(10, -29);
      ctx.closePath();
      ctx.fill();
      // Orbiting musical notes
      ctx.fillStyle = '#ffe066';
      ctx.font = '700 14px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      for (let m = 0; m < 3; m++) {
        const ang = time * 2.4 + (m * Math.PI * 2) / 3;
        ctx.fillText('♪', Math.cos(ang) * 34, Math.sin(ang) * 28);
      }
    }

    ctx.restore();

    // HP bar
    const barW = e.isBoss ? 56 : 30;
    const barH = e.isBoss ? 6 : 4;
    const bx = e.x - barW / 2;
    const by = e.y - def.radius - (e.isBoss ? 18 : 11);
    const ratio = Math.max(0, e.hp / e.maxHp);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.fillRect(bx, by, barW, barH);
    ctx.fillStyle = e.isBoss ? '#ff6b6b' : ratio > 0.5 ? '#51cf66' : ratio > 0.25 ? '#fcc419' : '#ff6b6b';
    ctx.fillRect(bx + 0.5, by + 0.5, Math.max(0, (barW - 1) * ratio), barH - 1);

    // Comic speech bubble
    if (e.speechTimer > 0 && e.speechText) {
      ctx.save();
      ctx.font = '700 10px Nunito, sans-serif';
      const tw = ctx.measureText(e.speechText).width;
      const bw = Math.min(148, tw + 14);
      const bh = 18;
      const sx = Math.max(bw / 2 + 4, Math.min(LOGICAL_WIDTH - bw / 2 - 4, e.x));
      const sy = by - 22;
      ctx.globalAlpha = Math.min(1, e.speechTimer * 1.6);
      ctx.fillStyle = e.isBoss ? '#fff0f3' : '#fffdf7';
      drawRoundedRect(ctx, sx - bw / 2, sy, bw, bh, 7);
      ctx.fill();
      ctx.strokeStyle = e.isBoss ? '#c9184a' : '#5c4033';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = e.isBoss ? '#800f2f' : '#2d241e';
      ctx.textAlign = 'center';
      ctx.fillText(e.speechText, sx, sy + 12.5, bw - 10);
      ctx.restore();
    }
  }

  render(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // 1. Cozy snowy twilight background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    bgGrad.addColorStop(0, '#1f3652');
    bgGrad.addColorStop(0.28, '#2d4b6e');
    bgGrad.addColorStop(1, '#dce7f3');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Snowdrifts across the mall grounds
    ctx.fillStyle = '#e6eff8';
    ctx.beginPath();
    ctx.moveTo(0, 88);
    ctx.quadraticCurveTo(260, 58, 520, 92);
    ctx.quadraticCurveTo(780, 120, LOGICAL_WIDTH, 82);
    ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.lineTo(0, LOGICAL_HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Subtle soft snow mounds
    ctx.fillStyle = '#d3e1ef';
    ctx.beginPath();
    ctx.ellipse(220, 260, 140, 56, 0, 0, Math.PI * 2);
    ctx.ellipse(610, 420, 165, 65, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Winding Mall Parking Lot path
    this.drawPath(ctx, engine.stage.path);

    // 3. Premature Mall storefronts & festive trees
    this.drawMallShop(ctx, 290, 24, 150, 74, 'TINSEL EMPORIUM', '#9b2c3b', engine.time);
    this.drawMallShop(ctx, 470, 22, 130, 70, 'SCENTED CANDLES', '#2d6a4f', engine.time + 1.2);
    this.drawMallShop(ctx, 630, 26, 135, 66, 'GIFT WRAP INC.', '#3b5bdb', engine.time + 2.3);
    this.drawStartSpeakers(ctx, engine.time);
    this.drawSanctuary(ctx, engine.time);

    // Snow-dusted pine trees framing the scene
    this.drawPineTree(ctx, 56, 265, 0.95);
    this.drawPineTree(ctx, 42, 340, 1.1);
    this.drawPineTree(ctx, 56, 515, 0.9);
    this.drawPineTree(ctx, 845, 118, 1.0);
    this.drawPineTree(ctx, 888, 180, 0.85);
    this.drawPineTree(ctx, 825, 515, 1.05);
    this.drawPineTree(ctx, 905, 535, 0.9);
    this.drawPineTree(ctx, 700, 535, 0.8);

    // 4. Range previews & build pads
    this.drawRangePreviews(ctx, engine);
    this.drawBuildPads(ctx, engine);

    // 5. Towers (sorted by Y for storybook depth)
    const sortedTowers = [...engine.towers].sort((a, b) => a.y - b.y);
    for (const tower of sortedTowers) {
      this.drawTower(ctx, tower, engine);
    }

    // 6. Enemies (sorted by Y)
    const sortedEnemies = [...engine.enemies].sort((a, b) => a.y - b.y);
    for (const enemy of sortedEnemies) {
      this.drawEnemy(ctx, enemy, engine.time);
    }

    // 7. Chain lightning arcs
    for (const arc of engine.arcs) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, arc.life / arc.maxLife);
      ctx.strokeStyle = arc.color;
      ctx.lineWidth = 3.5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(arc.points[0].x, arc.points[0].y);
      for (let i = 1; i < arc.points.length; i++) {
        ctx.lineTo(arc.points[i].x, arc.points[i].y);
      }
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }

    // 8. Lobbed Bejgli projectiles with arc height
    for (const p of engine.projectiles) {
      const arcLift = Math.sin(Math.min(1, p.progress) * Math.PI) * 34;
      ctx.save();
      ctx.translate(p.x, p.y - arcLift);
      ctx.rotate(p.spin);
      ctx.fillStyle = '#d49a5a';
      ctx.strokeStyle = '#4b3621';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, 9, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // poppy swirl inside roll
      ctx.strokeStyle = '#3b2416';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 1.4);
      ctx.stroke();
      ctx.restore();
    }

    // 9. Particles (crumbs, sparks, steam, smoke, confetti)
    for (const pt of engine.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      if (pt.kind === 'confetti') {
        ctx.fillRect(pt.x - pt.radius / 2, pt.y - pt.radius / 2, pt.radius, pt.radius * 1.6);
      } else {
        ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 10. Gentle falling snow foreground
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    for (const s of engine.snowflakes) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 11. Floating € / status texts
    for (const ft of engine.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.font = `700 ${Math.round(14 * ft.scale)}px Fredoka, sans-serif`;
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(25, 20, 16, 0.8)';
      ctx.lineWidth = 3.5;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }
}
