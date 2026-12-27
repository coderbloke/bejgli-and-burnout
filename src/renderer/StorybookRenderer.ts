import { ENEMY_DEFS } from '../data/enemies';
import { LOGICAL_HEIGHT, LOGICAL_WIDTH, PAD_RADIUS } from '../data/stages';
import { getTowerStats, TOWER_DEFS } from '../data/towers';
import { WALKER_DEFS } from '../data/walkers';
import { t } from '../i18n/translations';
import type { GameEngine } from '../engine/GameEngine';
import type { EnemyInstance, Point, TowerInstance, WalkerInstance } from '../types/game';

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
    ctx.fillStyle = 'rgba(20, 35, 55, 0.25)';
    ctx.beginPath();
    ctx.ellipse(2, 12, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6c4830';
    ctx.fillRect(-4, 2, 8, 12);
    const tiers = [
      { y: 4, w: 22, h: 20, c: '#235347' },
      { y: -10, w: 18, h: 18, c: '#2c6656' },
      { y: -23, w: 13, h: 16, c: '#357966' },
    ];
    for (const tier of tiers) {
      ctx.fillStyle = tier.c;
      ctx.beginPath();
      ctx.moveTo(0, tier.y - tier.h);
      ctx.lineTo(-tier.w, tier.y);
      ctx.lineTo(tier.w, tier.y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f2f6fb';
      ctx.beginPath();
      ctx.moveTo(0, tier.y - tier.h);
      ctx.lineTo(-tier.w * 0.48, tier.y - tier.h * 0.46);
      ctx.quadraticCurveTo(0, tier.y - tier.h * 0.28, tier.w * 0.48, tier.y - tier.h * 0.46);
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
    ctx.fillStyle = 'rgba(18, 28, 46, 0.28)';
    drawRoundedRect(ctx, x + 5, y + 7, w, h, 8);
    ctx.fill();
    ctx.fillStyle = '#f5ead6';
    drawRoundedRect(ctx, x, y, w, h, 8);
    ctx.fill();
    ctx.strokeStyle = '#5c4033';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = roofColor;
    drawRoundedRect(ctx, x - 4, y - 8, w + 8, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#f8fbff';
    drawRoundedRect(ctx, x - 2, y - 10, w + 4, 8, 4);
    ctx.fill();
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
    ctx.fillStyle = '#fff9f0';
    ctx.font = '700 8.5px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + 6, w - 8);
    ctx.restore();
  }

  private drawSanctuary(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    const x = 858;
    const y = 335;
    ctx.save();
    const halo = ctx.createRadialGradient(x + 42, y + 55, 10, x + 42, y + 55, 92);
    halo.addColorStop(0, 'rgba(255, 209, 102, 0.48)');
    halo.addColorStop(1, 'rgba(255, 209, 102, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x + 42, y + 55, 92, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#8b453a';
    ctx.fillRect(x + 54, y - 16, 16, 30);
    ctx.fillStyle = '#f8fbff';
    ctx.fillRect(x + 51, y - 19, 22, 6);

    ctx.fillStyle = '#fff4de';
    drawRoundedRect(ctx, x, y + 26, 84, 72, 8);
    ctx.fill();
    ctx.strokeStyle = '#5c4033';
    ctx.lineWidth = 2.5;
    ctx.stroke();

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

    ctx.fillStyle = '#3a5a40';
    drawRoundedRect(ctx, x + 31, y + 58, 22, 40, 10);
    ctx.fill();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x + 42, y + 72, 5, 0, Math.PI * 2);
    ctx.stroke();

    const glowAlpha = 0.85 + 0.15 * Math.sin(engine.time * 2.4);
    ctx.fillStyle = `rgba(255, 220, 120, ${glowAlpha})`;
    drawRoundedRect(ctx, x + 9, y + 54, 16, 18, 3);
    ctx.fill();
    drawRoundedRect(ctx, x + 59, y + 54, 16, 18, 3);
    ctx.fill();
    ctx.strokeStyle = '#6c4830';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 9, y + 54, 16, 18);
    ctx.strokeRect(x + 59, y + 54, 16, 18);

    ctx.fillStyle = '#2d4739';
    drawRoundedRect(ctx, x - 12, y + 104, 108, 20, 8);
    ctx.fill();
    ctx.fillStyle = '#fff8e8';
    ctx.font = '700 9.5px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t(engine.language, 'canvasSanctuaryBadge'), x + 42, y + 117.5, 102);
    ctx.restore();
  }

  private drawStartSpeakers(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    const x = 18;
    const y = 62;
    ctx.save();
    ctx.fillStyle = '#4a5568';
    ctx.fillRect(x + 12, y + 14, 6, 36);
    const pulse = 1 + 0.08 * Math.sin(engine.time * 6);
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
    ctx.strokeStyle = 'rgba(255, 224, 102, 0.85)';
    ctx.lineWidth = 2;
    for (let i = 1; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(16, -2, i * 8 + ((engine.time * 18) % 6), -0.6, 0.6);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.fillStyle = '#9b2c3b';
    drawRoundedRect(ctx, 8, 152, 92, 20, 8);
    ctx.fill();
    ctx.fillStyle = '#fff8e8';
    ctx.font = '700 9.5px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t(engine.language, 'canvasStartBadge'), 54, 165.5, 86);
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
    strokePath();
    ctx.strokeStyle = '#c8d6e5';
    ctx.lineWidth = 60;
    ctx.stroke();
    strokePath();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 52;
    ctx.stroke();
    strokePath();
    ctx.strokeStyle = '#576574';
    ctx.lineWidth = 46;
    ctx.stroke();
    ctx.setLineDash([16, 14]);
    strokePath();
    ctx.strokeStyle = 'rgba(255, 226, 150, 0.58)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  private drawBuildPads(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    const occupied = new Set(engine.towers.map((tw) => tw.padIndex));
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
    if (
      engine.phase === 'playing' &&
      engine.hoveredPadIndex !== null &&
      engine.selectedBuildType &&
      !engine.towers.some((tw) => tw.padIndex === engine.hoveredPadIndex)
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
          : engine.selectedBuildType === 'antler_puppy'
            ? 'rgba(255, 209, 102, 0.16)'
            : 'rgba(255, 220, 120, 0.12)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 235, 170, 0.7)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.restore();
    }

    const selected = engine.towers.find((tw) => tw.id === engine.selectedTowerId);
    if (selected) {
      const stats = getTowerStats(selected);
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
    const stats = getTowerStats(tower);
    const selected = engine.selectedTowerId === tower.id;
    const bounce = 1 + tower.recoil * 0.14;

    ctx.save();
    ctx.translate(tower.x, tower.y);

    // Gentle aura rings for support towers
    if (tower.type === 'forralt_bor' || tower.type === 'spreadsheet_elf') {
      const auraR = stats.range;
      const pulseR = auraR * (0.35 + 0.65 * ((Math.sin(tower.auraPulse) + 1) / 2));
      ctx.beginPath();
      ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
      ctx.strokeStyle =
        tower.type === 'forralt_bor'
          ? 'rgba(255, 170, 120, 0.25)'
          : 'rgba(110, 220, 160, 0.25)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Buff indicator ring
    if (tower.isBuffed || tower.isRangeBuffed) {
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.strokeStyle = tower.hearthProtected
        ? 'rgba(255, 224, 102, 0.9)'
        : tower.isBuffed
          ? 'rgba(255, 180, 100, 0.72)'
          : 'rgba(120, 220, 165, 0.72)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Base shadow & pedestal
    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.beginPath();
    ctx.ellipse(2, 16, 22, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = tower.burnedOut ? '#e2d7d2' : selected ? '#fff3bf' : '#ede0d4';
    ctx.beginPath();
    ctx.arc(0, 2, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = selected ? '#f59f00' : tower.level === 3 ? def.accent : '#5c4033';
    ctx.lineWidth = selected || tower.level === 3 ? 3.2 : 2.2;
    ctx.stroke();

    ctx.scale(bounce, bounce);

    if (tower.type === 'bejgli_oven') {
      ctx.fillStyle = tower.specId === 'makos_slow' ? '#4a3f5c' : tower.level === 3 ? '#9d3e24' : '#b85432';
      drawRoundedRect(ctx, -16, -15, 32, 26, 12);
      ctx.fill();
      ctx.strokeStyle = '#4a2511';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#ffba08';
      ctx.beginPath();
      ctx.arc(0, 3, 9, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#6c4830';
      ctx.fillRect(6, -24, 7, 11);
      ctx.fillStyle = '#e6b87c';
      ctx.beginPath();
      ctx.ellipse(-4, -14, 7, 4.5, -0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (tower.type === 'forralt_bor') {
      ctx.fillStyle = '#8b5e34';
      drawRoundedRect(ctx, -17, 1, 34, 14, 4);
      ctx.fill();
      ctx.strokeStyle = '#4a2f1d';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = tower.specId === 'cozy_hearth' ? '#d97706' : '#9b2c3b';
      drawRoundedRect(ctx, -18, -20, 36, 12, 4);
      ctx.fill();
      ctx.fillStyle = '#f8f0e3';
      for (let s = -12; s <= 12; s += 12) ctx.fillRect(s - 3, -20, 6, 12);
      ctx.fillStyle = '#5c1f29';
      ctx.beginPath();
      ctx.arc(0, -1, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    } else if (tower.type === 'antler_puppy') {
      // Wagging tail
      const wag = Math.sin(engine.time * 12) * 0.4;
      ctx.save();
      ctx.translate(11, 2);
      ctx.rotate(wag);
      ctx.fillStyle = '#e9b84a';
      ctx.fillRect(0, -3, 10, 5);
      ctx.restore();
      // Cute golden body
      ctx.fillStyle = '#f0be59';
      ctx.beginPath();
      ctx.ellipse(0, 4, 12, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7c5318';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      // Fluffy head & floppy ears
      ctx.fillStyle = '#f5cb6e';
      ctx.beginPath();
      ctx.arc(0, -7, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d99b26';
      ctx.beginPath();
      ctx.ellipse(-9, -6, 4, 7, 0.2, 0, Math.PI * 2);
      ctx.ellipse(9, -6, 4, 7, -0.2, 0, Math.PI * 2);
      ctx.fill();
      // Antlers!
      ctx.strokeStyle = '#6c4830';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-5, -15);
      ctx.lineTo(-10, -24);
      ctx.moveTo(-8, -20);
      ctx.lineTo(-13, -19);
      ctx.moveTo(5, -15);
      ctx.lineTo(10, -24);
      ctx.moveTo(8, -20);
      ctx.lineTo(13, -19);
      ctx.stroke();
      // Eyes & red nose
      ctx.fillStyle = '#2b211a';
      ctx.beginPath();
      ctx.arc(-3.5, -8, 1.6, 0, Math.PI * 2);
      ctx.arc(3.5, -8, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c1121f';
      ctx.beginPath();
      ctx.arc(0, -4, 2.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (tower.type === 'spreadsheet_elf') {
      // Desk
      ctx.fillStyle = '#6c4830';
      drawRoundedRect(ctx, -16, 2, 32, 12, 3);
      ctx.fill();
      // Glowing Excel monitor
      ctx.fillStyle = '#d3f9d8';
      drawRoundedRect(ctx, -11, -9, 22, 14, 3);
      ctx.fill();
      ctx.strokeStyle = '#2b8a3e';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = '#69db7c';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-10, -2);
      ctx.lineTo(10, -2);
      ctx.moveTo(-2, -8);
      ctx.lineTo(-2, 4);
      ctx.stroke();
      // Pointy green elf hat
      ctx.fillStyle = '#2d6a4f';
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(0, -26);
      ctx.lineTo(10, -10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      ctx.arc(0, -26, 2.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (tower.type === 'fairy_lights') {
      ctx.fillStyle = '#334e68';
      drawRoundedRect(ctx, -10, -14, 20, 26, 6);
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      const bulbColors = ['#ffe066', '#ff8fa3', '#74c0fc', '#8ce99a'];
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + engine.time * (tower.specId === 'strobe_overload' ? 6 : 2.5);
        ctx.fillStyle = bulbColors[i % bulbColors.length];
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * 13, -4 + Math.sin(ang) * 11, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = tower.level === 3 ? '#fff3bf' : '#74c0fc';
      ctx.beginPath();
      ctx.arc(0, -17, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else if (tower.type === 'polite_smile') {
      // Lavender tea-room turret
      ctx.fillStyle = '#6d597a';
      ctx.beginPath();
      ctx.arc(0, -2, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3c2a4d';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Rotating eyebrow sniper barrel
      ctx.save();
      ctx.rotate(tower.angle);
      ctx.fillStyle = '#e5dbff';
      drawRoundedRect(ctx, 4, -4, 18, 8, 3);
      ctx.fill();
      ctx.strokeStyle = '#3c2a4d';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      // Polite passive-aggressive smile face
      ctx.fillStyle = '#fff0db';
      ctx.beginPath();
      ctx.arc(0, -4, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#2b211a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, -3, 5, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.fillStyle = '#2b211a';
      ctx.beginPath();
      ctx.arc(-3.5, -7, 1.5, 0, Math.PI * 2);
      ctx.arc(3.5, -7, 1.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (tower.type === 'kurtos_cannon') {
      // Wooden Advent stand
      ctx.fillStyle = '#8b5e34';
      drawRoundedRect(ctx, -14, -6, 28, 20, 6);
      ctx.fill();
      ctx.strokeStyle = '#4a2f1d';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      // Rotating spit barrel
      ctx.save();
      ctx.translate(0, -3);
      ctx.rotate(tower.angle);
      ctx.fillStyle = '#d49a5a';
      drawRoundedRect(ctx, -4, -8, 24, 16, 5);
      ctx.fill();
      ctx.strokeStyle = '#6c3b16';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.strokeStyle = '#fff3bf';
      ctx.lineWidth = 1.5;
      for (let x = 2; x <= 14; x += 6) {
        ctx.beginPath();
        ctx.moveTo(x, -7);
        ctx.lineTo(x + 3, 7);
        ctx.stroke();
      }
      ctx.restore();
    } else {
      // Lucky Lentil Mortar (brass cannon pot)
      ctx.fillStyle = '#4a3519';
      drawRoundedRect(ctx, -16, -2, 32, 16, 6);
      ctx.fill();
      ctx.fillStyle = '#d4a017';
      ctx.beginPath();
      ctx.arc(0, -4, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5c4000';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#2b211a';
      ctx.beginPath();
      ctx.arc(0, -5, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8ce99a';
      ctx.beginPath();
      ctx.arc(-2, -6, 2, 0, Math.PI * 2);
      ctx.arc(2, -4, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    // Per-tower Social Battery mini-bar when < 95%
    if (def.canBurnOut && tower.battery < 95) {
      const bw = 32;
      const bh = 4;
      const bx = tower.x - bw / 2;
      const by = tower.y - 30;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = tower.burnedOut ? '#ff6b6b' : tower.battery < 40 ? '#fcc419' : '#63e6be';
      ctx.fillRect(bx + 0.5, by + 0.5, Math.max(0, (bw - 1) * (tower.battery / 100)), bh - 1);
    }

    // Cute pulsing WC burnout badge
    if (tower.burnedOut) {
      const pulseY = Math.sin(engine.time * 7) * 2.5;
      ctx.save();
      ctx.fillStyle = '#fff5f5';
      ctx.strokeStyle = '#c92a2a';
      ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, tower.x - 19, tower.y - 49 + pulseY, 38, 16, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#a61e4d';
      ctx.font = '800 9px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🚽 ${t(engine.language, 'canvasBurnoutTag')}`, tower.x, tower.y - 37.5 + pulseY);
      ctx.restore();
    }

    // Level stars below tower
    for (let s = 0; s < tower.level; s++) {
      const sx = tower.x + (s - (tower.level - 1) / 2) * 10;
      const sy = tower.y + 24;
      ctx.fillStyle = tower.level === 3 ? '#ff922b' : '#ffd43b';
      ctx.strokeStyle = '#7c5300';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Comic bark bubble on build / upgrade / burnout / milestones
    if (tower.barkTimer > 0 && tower.barkText && !tower.burnedOut) {
      ctx.save();
      ctx.font = '700 9.5px Nunito, sans-serif';
      const tw = ctx.measureText(tower.barkText).width;
      const bw = Math.min(168, tw + 14);
      const bh = 18;
      const bx = Math.max(bw / 2 + 4, Math.min(LOGICAL_WIDTH - bw / 2 - 4, tower.x));
      const by = tower.y - 46;
      ctx.globalAlpha = Math.min(1, tower.barkTimer * 1.4);
      ctx.fillStyle = '#fff9e6';
      drawRoundedRect(ctx, bx - bw / 2, by, bw, bh, 7);
      ctx.fill();
      ctx.strokeStyle = def.accent;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#2b211a';
      ctx.textAlign = 'center';
      ctx.fillText(tower.barkText, bx, by + 12.2, bw - 10);
      ctx.restore();
    }
  }

  private drawEnemy(ctx: CanvasRenderingContext2D, e: EnemyInstance, engine: GameEngine): void {
    const def = ENEMY_DEFS[e.type];
    const bob = e.stunTimer > 0 || engine.silentNightTimer > 0 ? 0 : Math.sin(e.wobblePhase) * (e.isBoss ? 3.5 : 2.5);

    ctx.save();
    ctx.translate(e.x, e.y + bob);

    // Boss earworm aura ring
    if (e.isBoss && def.speedAuraRadius && e.silenceTimer <= 0 && engine.silentNightTimer <= 0) {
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
    if (e.luckyTimer > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, def.radius + 8, 0, Math.PI * 2);
      ctx.strokeStyle = '#69db7c';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (e.burnTimer > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, def.radius + 6, 0, Math.PI * 2);
      ctx.strokeStyle = '#ff922b';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    if (e.type === 'feral_cart') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#cbd5e1';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, -12, -10, 24, 16, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e63946';
      ctx.fillRect(-14, -14, 7, 6);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(-4, -3, 2, 0, Math.PI * 2);
      ctx.arc(5, -3, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-7, 8, 3.2, 0, Math.PI * 2);
      ctx.arc(7, 8, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (e.type === 'early_shopper') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#d65a31';
      ctx.beginPath();
      ctx.arc(0, 2, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4a2511';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#fde2c4';
      ctx.beginPath();
      ctx.arc(0, -10, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2a9d8f';
      ctx.fillRect(6, -12, 11, 10);
      ctx.fillStyle = '#e9c46a';
      ctx.fillRect(7, -21, 9, 9);
      ctx.fillStyle = '#e63946';
      ctx.fillRect(10, -21, 2.5, 19);
    } else if (e.type === 'coupon_karen') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#7b2cbf';
      drawRoundedRect(ctx, -16, -10, 32, 26, 12);
      ctx.fill();
      ctx.strokeStyle = '#3c096c';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.fillStyle = '#fcd5b5';
      ctx.beginPath();
      ctx.arc(0, -14, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(-6, -17, 5, 4);
      ctx.strokeRect(1, -17, 5, 4);
      ctx.fillStyle = '#fff3b0';
      ctx.fillRect(10, -6, 12, 16);
      ctx.strokeStyle = '#d62828';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(10, -6, 12, 16);
    } else {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : 'rgba(165, 226, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(0, 4, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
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
      ctx.fillStyle = '#f5d0b5';
      ctx.beginPath();
      ctx.arc(0, -19, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.moveTo(-10, -29);
      ctx.lineTo(-5, -39);
      ctx.lineTo(0, -31);
      ctx.lineTo(5, -39);
      ctx.lineTo(10, -29);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffe066';
      ctx.font = '700 14px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      for (let m = 0; m < 3; m++) {
        const ang = engine.time * 2.4 + (m * Math.PI * 2) / 3;
        ctx.fillText('♪', Math.cos(ang) * 34, Math.sin(ang) * 28);
      }
    }

    // Frozen crystal glint
    if (e.stunTimer > 0 || engine.silentNightTimer > 0) {
      ctx.fillStyle = 'rgba(180, 235, 255, 0.5)';
      ctx.beginPath();
      ctx.arc(0, -4, def.radius * 0.78, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    const barW = e.isBoss ? 56 : 30;
    const barH = e.isBoss ? 6 : 4;
    const bx = e.x - barW / 2;
    const by = e.y - def.radius - (e.isBoss ? 18 : 11);
    const ratio = Math.max(0, e.hp / e.maxHp);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.fillRect(bx, by, barW, barH);
    ctx.fillStyle = e.isBoss ? '#ff6b6b' : ratio > 0.5 ? '#51cf66' : ratio > 0.25 ? '#fcc419' : '#ff6b6b';
    ctx.fillRect(bx + 0.5, by + 0.5, Math.max(0, (barW - 1) * ratio), barH - 1);

    if (e.speechTimer > 0 && e.speechText) {
      ctx.save();
      ctx.font = '700 10px Nunito, sans-serif';
      const tw = ctx.measureText(e.speechText).width;
      const bw = Math.min(156, tw + 14);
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

  private drawWalker(ctx: CanvasRenderingContext2D, w: WalkerInstance, engine: GameEngine): void {
    const def = WALKER_DEFS[w.type];
    const bob = Math.sin(w.wobblePhase) * 2.8;

    ctx.save();
    ctx.translate(w.x, w.y + bob);

    // Warm emerald/gold friendly halo
    const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
    halo.addColorStop(0, w.greeted ? 'rgba(140, 233, 154, 0.52)' : 'rgba(255, 224, 102, 0.62)');
    halo.addColorStop(1, 'rgba(255, 224, 102, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.fill();

    // Friendly dashed ring
    ctx.beginPath();
    ctx.arc(0, 0, def.radius + 5, 0, Math.PI * 2);
    ctx.strokeStyle = w.greeted ? '#40c057' : '#ffd43b';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([5, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Custom cute storybook silhouette per Friendly Walker
    if (w.type === 'stray_puppy') {
      ctx.fillStyle = '#fff5e4';
      ctx.strokeStyle = '#6c4830';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 3, 11, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -6, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Cozy red scarf
      ctx.fillStyle = '#e03131';
      ctx.fillRect(-7, -1, 14, 4);
      ctx.fillStyle = '#2b211a';
      ctx.beginPath();
      ctx.arc(-2.5, -7, 1.4, 0, Math.PI * 2);
      ctx.arc(2.5, -7, 1.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (w.type === 'carolers') {
      // Cozy caroler duo with lantern/songbook
      const colors = ['#2d6a4f', '#9b2c3b'];
      for (let i = 0; i < 2; i++) {
        const ox = i === 0 ? -6 : 6;
        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.arc(ox, 4, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde2c4';
        ctx.beginPath();
        ctx.arc(ox, -6, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#fff3bf';
      ctx.fillRect(-5, 0, 10, 8);
    } else if (w.type === 'grandma_bejgli') {
      ctx.fillStyle = '#b56576';
      ctx.beginPath();
      ctx.arc(0, 3, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5c2a3a';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#fde2c4';
      ctx.beginPath();
      ctx.arc(0, -9, 7.5, 0, Math.PI * 2);
      ctx.fill();
      // White bun
      ctx.fillStyle = '#e9ecef';
      ctx.beginPath();
      ctx.arc(0, -16, 4.5, 0, Math.PI * 2);
      ctx.fill();
      // Fresh bejgli tray
      ctx.fillStyle = '#d49a5a';
      drawRoundedRect(ctx, -11, 2, 22, 7, 3);
      ctx.fill();
    } else if (w.type === 'mikulas_helper') {
      ctx.fillStyle = '#c1121f';
      ctx.beginPath();
      ctx.arc(0, 3, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde2c4';
      ctx.beginPath();
      ctx.arc(0, -8, 7, 0, Math.PI * 2);
      ctx.fill();
      // Pointy red cap w/ fluffy trim
      ctx.fillStyle = '#c1121f';
      ctx.beginPath();
      ctx.moveTo(-7, -12);
      ctx.lineTo(0, -23);
      ctx.lineTo(7, -12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillRect(-8, -14, 16, 3.5);
    } else {
      // Lucky Chimney Sweep (black coat, top hat, shiny gold buttons)
      ctx.fillStyle = '#2b2d42';
      ctx.beginPath();
      ctx.arc(0, 3, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      ctx.arc(0, 1, 1.8, 0, Math.PI * 2);
      ctx.arc(0, 6, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde2c4';
      ctx.beginPath();
      ctx.arc(0, -8, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1b1d2e';
      ctx.fillRect(-9, -15, 18, 3);
      ctx.fillRect(-6, -24, 12, 10);
    }

    // Bobbing clickable greet badge or greeted heart
    const tagY = -def.radius - 16 + Math.sin(engine.time * 6) * 2.5;
    ctx.fillStyle = w.greeted ? '#ebfbee' : '#fff9db';
    ctx.strokeStyle = w.greeted ? '#2f9e44' : '#e6a82e';
    ctx.lineWidth = 1.6;
    drawRoundedRect(ctx, -12, tagY - 8, 24, 15, 6);
    ctx.fill();
    ctx.stroke();
    ctx.font = '700 10px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#2b211a';
    ctx.fillText(w.greeted ? '💚' : '👋', 0, tagY + 3);

    ctx.restore();

    // Cheer bar if damaged
    if (w.cheer < w.maxCheer) {
      const bw = 30;
      const bh = 4;
      const bx = w.x - bw / 2;
      const by = w.y + def.radius + 7;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = '#69db7c';
      ctx.fillRect(bx + 0.5, by + 0.5, Math.max(0, (bw - 1) * (w.cheer / w.maxCheer)), bh - 1);
    }

    // Walker speech bubble
    if (w.speechTimer > 0 && w.speechText) {
      ctx.save();
      ctx.font = '700 9.5px Nunito, sans-serif';
      const tw = ctx.measureText(w.speechText).width;
      const bw = Math.min(156, tw + 14);
      const bh = 18;
      const sx = Math.max(bw / 2 + 4, Math.min(LOGICAL_WIDTH - bw / 2 - 4, w.x));
      const sy = w.y - def.radius - 44;
      ctx.globalAlpha = Math.min(1, w.speechTimer * 1.6);
      ctx.fillStyle = '#ebfbee';
      drawRoundedRect(ctx, sx - bw / 2, sy, bw, bh, 7);
      ctx.fill();
      ctx.strokeStyle = '#2f9e44';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#1b4332';
      ctx.textAlign = 'center';
      ctx.fillText(w.speechText, sx, sy + 12.2, bw - 10);
      ctx.restore();
    }
  }

  render(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    bgGrad.addColorStop(0, '#1f3652');
    bgGrad.addColorStop(0.28, '#2d4b6e');
    bgGrad.addColorStop(1, '#dce7f3');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    ctx.fillStyle = '#e6eff8';
    ctx.beginPath();
    ctx.moveTo(0, 88);
    ctx.quadraticCurveTo(260, 58, 520, 92);
    ctx.quadraticCurveTo(780, 120, LOGICAL_WIDTH, 82);
    ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.lineTo(0, LOGICAL_HEIGHT);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#d3e1ef';
    ctx.beginPath();
    ctx.ellipse(220, 260, 140, 56, 0, 0, Math.PI * 2);
    ctx.ellipse(610, 420, 165, 65, 0, 0, Math.PI * 2);
    ctx.fill();

    this.drawPath(ctx, engine.stage.path);

    this.drawMallShop(ctx, 290, 24, 150, 74, t(engine.language, 'shop1'), '#9b2c3b', engine.time);
    this.drawMallShop(ctx, 470, 22, 130, 70, t(engine.language, 'shop2'), '#2d6a4f', engine.time + 1.2);
    this.drawMallShop(ctx, 630, 26, 135, 66, t(engine.language, 'shop3'), '#3b5bdb', engine.time + 2.3);
    this.drawStartSpeakers(ctx, engine);
    this.drawSanctuary(ctx, engine);

    this.drawPineTree(ctx, 56, 265, 0.95);
    this.drawPineTree(ctx, 42, 340, 1.1);
    this.drawPineTree(ctx, 56, 515, 0.9);
    this.drawPineTree(ctx, 845, 118, 1.0);
    this.drawPineTree(ctx, 888, 180, 0.85);
    this.drawPineTree(ctx, 825, 515, 1.05);
    this.drawPineTree(ctx, 905, 535, 0.9);
    this.drawPineTree(ctx, 700, 535, 0.8);

    this.drawRangePreviews(ctx, engine);
    this.drawBuildPads(ctx, engine);

    for (const r of engine.pulseRings) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, r.life / r.maxLife);
      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.kind === 'firework' ? 5 : 3.5;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const sortedTowers = [...engine.towers].sort((a, b) => a.y - b.y);
    for (const tower of sortedTowers) this.drawTower(ctx, tower, engine);

    const sortedWalkers = [...engine.walkers].sort((a, b) => a.y - b.y);
    for (const walker of sortedWalkers) this.drawWalker(ctx, walker, engine);

    const sortedEnemies = [...engine.enemies].sort((a, b) => a.y - b.y);
    for (const enemy of sortedEnemies) this.drawEnemy(ctx, enemy, engine);

    for (const arc of engine.arcs) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, arc.life / arc.maxLife);
      ctx.strokeStyle = arc.color;
      ctx.lineWidth = arc.width ?? 3.5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(arc.points[0].x, arc.points[0].y);
      for (let i = 1; i < arc.points.length; i++) ctx.lineTo(arc.points[i].x, arc.points[i].y);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    for (const p of engine.projectiles) {
      ctx.save();
      if (p.kind === 'kurtos') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.fillStyle = '#d49a5a';
        ctx.strokeStyle = '#6c3b16';
        ctx.lineWidth = 1.8;
        drawRoundedRect(ctx, -11, -7, 22, 14, 5);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#fff3bf';
        ctx.beginPath();
        ctx.moveTo(-6, -6);
        ctx.lineTo(-2, 6);
        ctx.moveTo(2, -6);
        ctx.lineTo(6, 6);
        ctx.stroke();
      } else if (p.kind === 'lentil') {
        const arcLift = Math.sin(Math.min(1, p.progress) * Math.PI) * 78;
        ctx.translate(p.x, p.y - arcLift);
        ctx.fillStyle = '#ffd43b';
        ctx.strokeStyle = '#7c5300';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#8ce99a';
        ctx.beginPath();
        ctx.arc(-2, -2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const arcLift = Math.sin(Math.min(1, p.progress) * Math.PI) * 34;
        ctx.translate(p.x, p.y - arcLift);
        ctx.rotate(p.spin);
        ctx.fillStyle = '#d49a5a';
        ctx.strokeStyle = '#4b3621';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#3b2416';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 1.4);
        ctx.stroke();
      }
      ctx.restore();
    }

    for (const pt of engine.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      if (pt.kind === 'heart') {
        ctx.font = '700 12px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('❤', pt.x, pt.y);
      } else if (pt.kind === 'confetti') {
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - pt.radius / 2, pt.y - pt.radius / 2, pt.radius, pt.radius * 1.6);
      } else {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (engine.silentNightTimer > 0) {
      ctx.save();
      ctx.fillStyle = 'rgba(116, 192, 252, 0.22)';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      ctx.restore();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    for (const s of engine.snowflakes) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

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
