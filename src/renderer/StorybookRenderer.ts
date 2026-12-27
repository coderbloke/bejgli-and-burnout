import { ENEMY_DEFS } from '../data/enemies';
import { getActiveFontPreset } from '../data/fonts';
import { LOGICAL_HEIGHT, LOGICAL_WIDTH, PAD_RADIUS } from '../data/stages';
import { getTowerStats, TOWER_DEFS } from '../data/towers';
import { WALKER_DEFS } from '../data/walkers';
import { loc, t } from '../i18n/translations';
import type { GameEngine } from '../engine/GameEngine';
import type { EnemyInstance, Point, TowerInstance, WalkerInstance } from '../types/game';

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

export class StorybookRenderer {
  private displayFont(weight: number, size: number): string {
    const p = getActiveFontPreset();
    return `${weight} ${size}px '${p.displayFamily}', ${p.displayFallback}`;
  }

  private bodyFont(weight: number, size: number): string {
    const p = getActiveFontPreset();
    return `${weight} ${size}px '${p.bodyFamily}', ${p.bodyFallback}`;
  }

  private drawPineTree(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1, lights = false, time = 0): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20, 35, 55, 0.25)';
    ctx.beginPath(); ctx.ellipse(2, 12, 18, 7, 0, 0, Math.PI * 2); ctx.fill();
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
      ctx.moveTo(0, tier.y - tier.h); ctx.lineTo(-tier.w, tier.y); ctx.lineTo(tier.w, tier.y);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f2f6fb';
      ctx.beginPath();
      ctx.moveTo(0, tier.y - tier.h);
      ctx.lineTo(-tier.w * 0.48, tier.y - tier.h * 0.46);
      ctx.quadraticCurveTo(0, tier.y - tier.h * 0.28, tier.w * 0.48, tier.y - tier.h * 0.46);
      ctx.closePath(); ctx.fill();
    }
    if (lights) {
      const colors = ['#ffd166', '#ef476f', '#74c0fc', '#8ce99a'];
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = 0.65 + 0.35 * Math.sin(time * 5 + i);
        ctx.beginPath();
        ctx.arc((i % 2 === 0 ? -1 : 1) * (4 + (i % 3) * 4), -28 + i * 4.2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath(); ctx.arc(0, -41, 5.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  private drawBuilding(
    ctx: CanvasRenderingContext2D,
    x: number, y: number, w: number, h: number,
    label: string, roofColor: string, time: number,
  ): void {
    ctx.save();
    ctx.fillStyle = 'rgba(18, 28, 46, 0.28)';
    drawRoundedRect(ctx, x + 5, y + 7, w, h, 8); ctx.fill();
    ctx.fillStyle = '#f5ead6';
    drawRoundedRect(ctx, x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = roofColor;
    drawRoundedRect(ctx, x - 4, y - 8, w + 8, 22, 6); ctx.fill();
    ctx.fillStyle = '#f8fbff';
    drawRoundedRect(ctx, x - 2, y - 10, w + 4, 8, 4); ctx.fill();
    const winCount = Math.max(2, Math.floor((w - 24) / 40));
    const winW = (w - 20 - (winCount - 1) * 8) / winCount;
    for (let i = 0; i < winCount; i++) {
      const wx = x + 10 + i * (winW + 8);
      const grad = ctx.createLinearGradient(wx, y + 22, wx, y + h - 8);
      grad.addColorStop(0, '#ffe89e'); grad.addColorStop(1, '#f4b350');
      ctx.fillStyle = grad;
      drawRoundedRect(ctx, wx, y + 22, winW, h - 30, 4); ctx.fill();
      ctx.strokeStyle = '#7c5339'; ctx.lineWidth = 1.5; ctx.stroke();
    }
    const colors = ['#ffd166', '#ef476f', '#06d6a0', '#4cc9f0'];
    const dots = Math.floor(w / 18);
    for (let i = 0; i < dots; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(time * 4 + i * 1.1);
      ctx.beginPath(); ctx.arc(x + 9 + i * 18, y + 15 + (i % 2 === 0 ? 1 : -1), 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#fff9f0';
    ctx.font = this.bodyFont(700, 8.5);
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + 6, w - 8);
    ctx.restore();
  }

  private drawBadge(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, text: string, bg: string): void {
    ctx.save();
    ctx.fillStyle = bg;
    drawRoundedRect(ctx, x - w / 2, y, w, 20, 8); ctx.fill();
    ctx.fillStyle = '#fff8e8';
    ctx.font = this.displayFont(700, 9.5);
    ctx.textAlign = 'center';
    ctx.fillText(text, x, y + 13.5, w - 8);
    ctx.restore();
  }

  private drawSanctuary(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    const x = 858;
    const y = 335;
    const goalText = loc(engine.stage.goalBadge, engine.language);
    ctx.save();
    const halo = ctx.createRadialGradient(x + 42, y + 55, 10, x + 42, y + 55, 92);
    halo.addColorStop(0, 'rgba(255, 209, 102, 0.48)');
    halo.addColorStop(1, 'rgba(255, 209, 102, 0)');
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x + 42, y + 55, 92, 0, Math.PI * 2); ctx.fill();

    if (engine.stage.theme === 'office_party') {
      // Glowing green EXIT Sanctuary doorway
      ctx.fillStyle = '#2d6a4f';
      drawRoundedRect(ctx, x + 12, y + 16, 60, 84, 8); ctx.fill();
      ctx.strokeStyle = '#d8f3dc'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#74c69d';
      drawRoundedRect(ctx, x + 18, y + 2, 48, 16, 4); ctx.fill();
      ctx.fillStyle = '#081c15'; ctx.font = this.displayFont(800, 10); ctx.textAlign = 'center';
      ctx.fillText('EXIT', x + 42, y + 14);
    } else if (engine.stage.theme === 'parcel_hub' || engine.stage.theme === 'living_room_tree') {
      // Wrapped Gift Tree Sanctuary
      this.drawPineTree(ctx, x + 42, y + 66, 1.55, true, engine.time);
      ctx.fillStyle = '#e63946'; ctx.fillRect(x + 12, y + 78, 22, 18);
      ctx.fillStyle = '#ffd166'; ctx.fillRect(x + 46, y + 76, 24, 20);
    } else if (engine.stage.theme === 'kitchen_bakery') {
      // Warm Bejgli Baking Oven Sanctuary
      ctx.fillStyle = '#f5e6d3'; drawRoundedRect(ctx, x + 6, y + 20, 72, 76, 10); ctx.fill();
      ctx.strokeStyle = '#6c4229'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#2b211a'; drawRoundedRect(ctx, x + 16, y + 36, 52, 42, 6); ctx.fill();
      const glow = 0.72 + 0.25 * Math.sin(engine.time * 4);
      ctx.fillStyle = `rgba(255, 169, 77, ${glow})`; drawRoundedRect(ctx, x + 22, y + 42, 40, 30, 5); ctx.fill();
      ctx.fillStyle = '#c85a32'; ctx.beginPath(); ctx.ellipse(x + 42, y + 60, 14, 7, 0, 0, Math.PI * 2); ctx.fill();
    } else if (engine.stage.theme === 'twixmas_limbo') {
      // Cozy Pajama Couch / Dec 31st Gate
      ctx.fillStyle = '#5f3dc4'; drawRoundedRect(ctx, x + 4, y + 36, 76, 52, 12); ctx.fill();
      ctx.strokeStyle = '#d0bfff'; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = '#7950f2'; drawRoundedRect(ctx, x + 12, y + 52, 60, 26, 8); ctx.fill();
      ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.arc(x + 26, y + 50, 9, 0, Math.PI * 2); ctx.fill();
    } else if (engine.stage.theme === 'szilveszter_square') {
      // Midnight Clock Stage Sanctuary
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
      // Cozy Cottage / Pavilion
      ctx.fillStyle = '#8b453a'; ctx.fillRect(x + 54, y - 16, 16, 30);
      ctx.fillStyle = '#f8fbff'; ctx.fillRect(x + 51, y - 19, 22, 6);
      ctx.fillStyle = '#fff4de'; drawRoundedRect(ctx, x, y + 26, 84, 72, 8); ctx.fill();
      ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = engine.stage.theme === 'advent_market' ? '#2d6a4f' : '#9b2c3b';
      ctx.beginPath(); ctx.moveTo(x - 10, y + 32); ctx.lineTo(x + 42, y - 10); ctx.lineTo(x + 94, y + 32); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#402025'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#f8fbff';
      ctx.beginPath(); ctx.moveTo(x - 10, y + 32); ctx.lineTo(x + 42, y - 10); ctx.lineTo(x + 94, y + 32);
      ctx.lineTo(x + 84, y + 32); ctx.lineTo(x + 42, y + 2); ctx.lineTo(x, y + 32); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3a5a40'; drawRoundedRect(ctx, x + 31, y + 58, 22, 40, 10); ctx.fill();
      const glowAlpha = 0.85 + 0.15 * Math.sin(engine.time * 2.4);
      ctx.fillStyle = `rgba(255, 220, 120, ${glowAlpha})`;
      drawRoundedRect(ctx, x + 9, y + 54, 16, 18, 3); ctx.fill();
      drawRoundedRect(ctx, x + 59, y + 54, 16, 18, 3); ctx.fill();
    }
    ctx.restore();
    this.drawBadge(ctx, x + 42, y + 106, 112, goalText, '#2d4739');
  }

  private drawBackdrop(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    const theme = engine.stage.theme;
    const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    if (theme === 'advent_market') {
      bgGrad.addColorStop(0, '#2a223d'); bgGrad.addColorStop(0.32, '#47304d'); bgGrad.addColorStop(1, '#c9b8a8');
    } else if (theme === 'krampus_village') {
      bgGrad.addColorStop(0, '#121c2d'); bgGrad.addColorStop(0.32, '#1f3352'); bgGrad.addColorStop(1, '#cfdceb');
    } else if (theme === 'office_party') {
      bgGrad.addColorStop(0, '#364958'); bgGrad.addColorStop(1, '#dde5ed');
    } else if (theme === 'parcel_hub') {
      bgGrad.addColorStop(0, '#25394a'); bgGrad.addColorStop(1, '#e6dcc8');
    } else if (theme === 'kitchen_bakery') {
      bgGrad.addColorStop(0, '#5a3921'); bgGrad.addColorStop(0.28, '#8d5b34'); bgGrad.addColorStop(1, '#f3e5d0');
    } else if (theme === 'living_room_tree') {
      bgGrad.addColorStop(0, '#1e352f'); bgGrad.addColorStop(0.3, '#2d4f43'); bgGrad.addColorStop(1, '#e9dfd1');
    } else if (theme === 'xmas_eve_feast') {
      bgGrad.addColorStop(0, '#3a1c28'); bgGrad.addColorStop(0.3, '#5c2c38'); bgGrad.addColorStop(1, '#efe1cf');
    } else if (theme === 'twixmas_limbo') {
      bgGrad.addColorStop(0, '#2b2442'); bgGrad.addColorStop(0.32, '#4a3d6e'); bgGrad.addColorStop(1, '#d8d2e6');
    } else if (theme === 'szilveszter_square') {
      bgGrad.addColorStop(0, '#0a0f24'); bgGrad.addColorStop(0.35, '#192347'); bgGrad.addColorStop(1, '#2f3d66');
    } else {
      bgGrad.addColorStop(0, '#1f3652'); bgGrad.addColorStop(0.28, '#2d4b6e'); bgGrad.addColorStop(1, '#dce7f3');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    if (theme === 'office_party') {
      // Subtle indoor office tile grid & festive party banner
      ctx.strokeStyle = 'rgba(80, 100, 120, 0.14)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < LOGICAL_WIDTH; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, LOGICAL_HEIGHT); ctx.stroke(); }
      for (let gy = 0; gy < LOGICAL_HEIGHT; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(LOGICAL_WIDTH, gy); ctx.stroke(); }
      this.drawBuilding(ctx, 290, 20, 210, 62, '“WE ARE A FAMILY” PIZZA', '#9b2c3b', engine.time);
      this.drawBuilding(ctx, 560, 22, 160, 60, 'HR KARAOKE STAGE', '#5c3d99', engine.time + 1);
      this.drawPineTree(ctx, 64, 150, 0.9, true, engine.time);
      this.drawPineTree(ctx, 880, 140, 0.85, true, engine.time + 1);
    } else if (theme === 'advent_market') {
      // Warm cobblestone ground & wooden market huts
      ctx.fillStyle = '#c8baa9'; ctx.fillRect(0, 82, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      this.drawBuilding(ctx, 110, 20, 150, 66, 'FORRALT BOR', '#9b2c3b', engine.time);
      this.drawBuilding(ctx, 355, 18, 165, 68, 'KÜRTŐSKALÁCS', '#8b5e34', engine.time + 1);
      this.drawBuilding(ctx, 610, 20, 155, 66, 'MÉZESKALÁCS', '#2d6a4f', engine.time + 2);
      this.drawPineTree(ctx, 430, 395, 1.35, true, engine.time);
      this.drawPineTree(ctx, 860, 145, 0.95, true, engine.time + 1.5);
    } else if (theme === 'krampus_village') {
      ctx.fillStyle = '#dbe6f2'; ctx.beginPath();
      ctx.moveTo(0, 86); ctx.quadraticCurveTo(320, 56, 620, 88); ctx.quadraticCurveTo(820, 108, LOGICAL_WIDTH, 76);
      ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT); ctx.lineTo(0, LOGICAL_HEIGHT); ctx.closePath(); ctx.fill();
      this.drawBuilding(ctx, 320, 22, 130, 68, 'MIKULÁS HÁZ', '#9b2c3b', engine.time);
      this.drawBuilding(ctx, 520, 20, 135, 66, 'CSIZMAMŰHELY', '#4a3f5c', engine.time + 1.2);
      this.drawPineTree(ctx, 62, 260, 1.15);
      this.drawPineTree(ctx, 56, 360, 1.0);
      this.drawPineTree(ctx, 74, 495, 1.1);
      this.drawPineTree(ctx, 870, 130, 1.15);
      this.drawPineTree(ctx, 895, 220, 0.95);
    } else if (theme === 'parcel_hub') {
      ctx.fillStyle = '#e5dbc9'; ctx.fillRect(0, 82, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      this.drawBuilding(ctx, 110, 18, 175, 66, 'PARCEL LOCKERS', '#d97706', engine.time);
      this.drawBuilding(ctx, 345, 18, 170, 66, 'TAPE & RIBBONS', '#2b6cb0', engine.time + 1);
      this.drawBuilding(ctx, 575, 18, 175, 66, 'EXPRESS DEPOT', '#2d6a4f', engine.time + 2);
      this.drawPineTree(ctx, 870, 145, 1.0, true, engine.time);
      this.drawPineTree(ctx, 60, 250, 0.9);
      this.drawPineTree(ctx, 60, 520, 0.9);
    } else if (theme === 'kitchen_bakery') {
      ctx.fillStyle = '#f2e4cf'; ctx.fillRect(0, 82, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      ctx.fillStyle = 'rgba(139, 94, 52, 0.1)';
      for (let gx = 0; gx < LOGICAL_WIDTH; gx += 48) {
        for (let gy = 84; gy < LOGICAL_HEIGHT; gy += 48) {
          if (((gx / 48) + (gy / 48)) % 2 === 0) ctx.fillRect(gx, gy, 48, 48);
        }
      }
      this.drawBuilding(ctx, 125, 18, 180, 66, 'MÁKOS & DIÓS', '#9b2c3b', engine.time);
      this.drawBuilding(ctx, 375, 18, 175, 66, 'BEJGLI BAR', '#bc6c25', engine.time + 1);
      this.drawBuilding(ctx, 610, 18, 165, 66, 'PORCUKOR KFT.', '#2d6a4f', engine.time + 2);
    } else if (theme === 'living_room_tree') {
      ctx.fillStyle = '#e7dccb'; ctx.fillRect(0, 82, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      this.drawBuilding(ctx, 150, 18, 170, 64, 'FÉNYFÜZÉR BOX', '#2b6cb0', engine.time);
      this.drawBuilding(ctx, 395, 18, 180, 64, 'DÍSZDOBOZOK', '#9b2c3b', engine.time + 1.2);
      this.drawBuilding(ctx, 635, 18, 160, 64, 'FENYŐTALP BT.', '#2d6a4f', engine.time + 2);
      this.drawPineTree(ctx, 68, 160, 1.0, true, engine.time);
      this.drawPineTree(ctx, 880, 145, 0.95, true, engine.time + 1);
    } else if (theme === 'xmas_eve_feast') {
      ctx.fillStyle = '#ebd9c5'; ctx.fillRect(0, 82, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      this.drawBuilding(ctx, 125, 18, 175, 66, 'HALÁSZLÉ PULT', '#9b2c3b', engine.time);
      this.drawBuilding(ctx, 365, 18, 185, 66, 'SZENTESTE ASZTAL', '#8b5e34', engine.time + 1);
      this.drawBuilding(ctx, 610, 18, 170, 66, 'GYERTYAFÉNY', '#6d597a', engine.time + 2);
      this.drawPineTree(ctx, 885, 155, 1.0, true, engine.time);
      this.drawPineTree(ctx, 56, 520, 0.9, true, engine.time + 0.8);
    } else if (theme === 'twixmas_limbo') {
      ctx.fillStyle = '#d3cce3'; ctx.fillRect(0, 82, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      this.drawBuilding(ctx, 130, 18, 180, 66, 'DEC 27? DEC 29?', '#5f3dc4', engine.time);
      this.drawBuilding(ctx, 375, 18, 185, 66, 'MARADÉK HŰTŐ', '#3b5bdb', engine.time + 1);
      this.drawBuilding(ctx, 625, 18, 170, 66, 'PIZSAMA ZÓNA', '#7048e8', engine.time + 2);
      this.drawPineTree(ctx, 875, 140, 0.9, true, engine.time);
    } else if (theme === 'szilveszter_square') {
      // Twinkling festive night sky stars
      for (let i = 0; i < 42; i++) {
        const sx = (i * 97 + 23) % LOGICAL_WIDTH;
        const sy = (i * 53 + 12) % 90;
        ctx.fillStyle = i % 3 === 0 ? '#ffd43b' : '#ffffff';
        ctx.globalAlpha = 0.4 + 0.55 * Math.sin(engine.time * 3.5 + i);
        ctx.beginPath(); ctx.arc(sx, sy, i % 4 === 0 ? 2.2 : 1.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#243055'; ctx.fillRect(0, 86, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      this.drawBuilding(ctx, 120, 20, 175, 64, 'BUÉK 2027 TÉR', '#9b2c3b', engine.time);
      this.drawBuilding(ctx, 365, 18, 195, 66, 'LENCSE & PEZSGŐ', '#b58318', engine.time + 1);
      this.drawBuilding(ctx, 620, 20, 175, 64, 'TŰZIJÁTÉK BÁZIS', '#364fc7', engine.time + 2);
      this.drawPineTree(ctx, 880, 150, 0.95, true, engine.time);
    } else {
      ctx.fillStyle = '#e6eff8'; ctx.beginPath();
      ctx.moveTo(0, 88); ctx.quadraticCurveTo(260, 58, 520, 92); ctx.quadraticCurveTo(780, 120, LOGICAL_WIDTH, 82);
      ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT); ctx.lineTo(0, LOGICAL_HEIGHT); ctx.closePath(); ctx.fill();
      this.drawBuilding(ctx, 290, 24, 150, 74, t(engine.language, 'shop1'), '#9b2c3b', engine.time);
      this.drawBuilding(ctx, 470, 22, 130, 70, t(engine.language, 'shop2'), '#2d6a4f', engine.time + 1.2);
      this.drawBuilding(ctx, 630, 26, 135, 66, t(engine.language, 'shop3'), '#3b5bdb', engine.time + 2.3);
      this.drawPineTree(ctx, 56, 265, 0.95); this.drawPineTree(ctx, 42, 340, 1.1);
      this.drawPineTree(ctx, 56, 515, 0.9); this.drawPineTree(ctx, 845, 118, 1.0);
      this.drawPineTree(ctx, 888, 180, 0.85); this.drawPineTree(ctx, 825, 515, 1.05);
      this.drawPineTree(ctx, 905, 535, 0.9); this.drawPineTree(ctx, 700, 535, 0.8);
    }

    const p0 = engine.stage.path[0];
    this.drawBadge(ctx, 56, Math.min(560, Math.max(80, p0.y + 34)), 100, loc(engine.stage.startBadge, engine.language), '#9b2c3b');
  }

  private drawPath(ctx: CanvasRenderingContext2D, path: Point[], theme: string): void {
    const strokePath = () => {
      ctx.beginPath(); ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) ctx.lineTo(path[i].x, path[i].y);
    };
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    strokePath(); ctx.strokeStyle = theme === 'office_party' ? '#94a3b8' : '#c8d6e5'; ctx.lineWidth = 60; ctx.stroke();
    strokePath(); ctx.strokeStyle = theme === 'advent_market' ? '#5c4b3f' : '#475569'; ctx.lineWidth = 52; ctx.stroke();
    strokePath();
    ctx.strokeStyle =
      theme === 'advent_market' ? '#7a6354' :
      theme === 'office_party' ? '#64748b' :
      theme === 'parcel_hub' ? '#6c5a49' :
      theme === 'kitchen_bakery' ? '#8c6a4a' :
      theme === 'living_room_tree' ? '#6b705c' :
      theme === 'xmas_eve_feast' ? '#7b4b54' :
      theme === 'twixmas_limbo' ? '#5c5470' :
      theme === 'szilveszter_square' ? '#3d4f7c' : '#576574';
    ctx.lineWidth = 46; ctx.stroke();
    ctx.setLineDash([16, 14]); strokePath();
    ctx.strokeStyle = 'rgba(255, 226, 150, 0.58)'; ctx.lineWidth = 2.5; ctx.stroke();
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
      ctx.beginPath(); ctx.arc(p.x, p.y, PAD_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = hovered ? (canPlace ? 'rgba(255, 224, 102, 0.45)' : 'rgba(255, 255, 255, 0.25)') : (canPlace ? 'rgba(255, 243, 205, 0.26)' : 'rgba(255, 243, 205, 0.14)');
      ctx.fill();
      ctx.lineWidth = hovered ? 3 : 2;
      ctx.strokeStyle = hovered ? '#ffd166' : canPlace ? 'rgba(255, 224, 130, 0.85)' : 'rgba(226, 232, 240, 0.5)';
      ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = hovered ? '#fff9db' : 'rgba(255, 248, 220, 0.78)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(p.x - 6, p.y); ctx.lineTo(p.x + 6, p.y); ctx.moveTo(p.x, p.y - 6); ctx.lineTo(p.x, p.y + 6); ctx.stroke();
      ctx.restore();
    }
  }

  private drawRangePreviews(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    if (engine.phase === 'playing' && engine.hoveredPadIndex !== null && engine.selectedBuildType && !engine.towers.some((tw) => tw.padIndex === engine.hoveredPadIndex)) {
      const pad = engine.stage.buildPads[engine.hoveredPadIndex];
      const def = TOWER_DEFS[engine.selectedBuildType];
      ctx.save();
      ctx.beginPath(); ctx.arc(pad.x, pad.y, def.levels[0].range, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 220, 120, 0.13)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255, 235, 170, 0.72)'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.stroke();
      ctx.restore();
    }
    const selected = engine.towers.find((tw) => tw.id === engine.selectedTowerId);
    if (selected) {
      const stats = getTowerStats(selected);
      ctx.save();
      ctx.beginPath(); ctx.arc(selected.x, selected.y, stats.range * selected.buffedRange, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 220, 120, 0.11)'; ctx.fill();
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.2; ctx.setLineDash([7, 5]); ctx.stroke();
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
    if (tower.type === 'forralt_bor' || tower.type === 'spreadsheet_elf') {
      const pulseR = stats.range * (0.35 + 0.65 * ((Math.sin(tower.auraPulse) + 1) / 2));
      ctx.beginPath(); ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
      ctx.strokeStyle = tower.type === 'forralt_bor' ? 'rgba(255, 170, 120, 0.25)' : 'rgba(110, 220, 160, 0.25)';
      ctx.lineWidth = 2; ctx.stroke();
    }
    if (tower.isBuffed || tower.isRangeBuffed) {
      ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.strokeStyle = tower.hearthProtected ? 'rgba(255, 224, 102, 0.9)' : tower.isBuffed ? 'rgba(255, 180, 100, 0.72)' : 'rgba(120, 220, 165, 0.72)';
      ctx.lineWidth = 2.5; ctx.stroke();
    }
    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)'; ctx.beginPath(); ctx.ellipse(2, 16, 22, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = tower.burnedOut ? '#e2d7d2' : selected ? '#fff3bf' : '#ede0d4';
    ctx.beginPath(); ctx.arc(0, 2, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = selected ? '#f59f00' : tower.level === 3 ? def.accent : '#5c4033';
    ctx.lineWidth = selected || tower.level === 3 ? 3.2 : 2.2; ctx.stroke();

    ctx.scale(bounce, bounce);
    if (tower.type === 'bejgli_oven') {
      ctx.fillStyle = tower.specId === 'makos_slow' ? '#4a3f5c' : tower.level === 3 ? '#9d3e24' : '#b85432';
      drawRoundedRect(ctx, -16, -15, 32, 26, 12); ctx.fill();
      ctx.strokeStyle = '#4a2511'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#ffba08'; ctx.beginPath(); ctx.arc(0, 3, 9, Math.PI, 0, false); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6c4830'; ctx.fillRect(6, -24, 7, 11);
      ctx.fillStyle = '#e6b87c'; ctx.beginPath(); ctx.ellipse(-4, -14, 7, 4.5, -0.2, 0, Math.PI * 2); ctx.fill();
    } else if (tower.type === 'forralt_bor') {
      ctx.fillStyle = '#8b5e34'; drawRoundedRect(ctx, -17, 1, 34, 14, 4); ctx.fill();
      ctx.fillStyle = tower.specId === 'cozy_hearth' ? '#d97706' : '#9b2c3b';
      drawRoundedRect(ctx, -18, -20, 36, 12, 4); ctx.fill();
      ctx.fillStyle = '#f8f0e3'; for (let s = -12; s <= 12; s += 12) ctx.fillRect(s - 3, -20, 6, 12);
      ctx.fillStyle = '#5c1f29'; ctx.beginPath(); ctx.arc(0, -1, 8, 0, Math.PI * 2); ctx.fill();
    } else if (tower.type === 'antler_puppy') {
      const wag = Math.sin(engine.time * 12) * 0.4;
      ctx.save(); ctx.translate(11, 2); ctx.rotate(wag); ctx.fillStyle = '#e9b84a'; ctx.fillRect(0, -3, 10, 5); ctx.restore();
      ctx.fillStyle = '#f0be59'; ctx.beginPath(); ctx.ellipse(0, 4, 12, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#7c5318'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = '#f5cb6e'; ctx.beginPath(); ctx.arc(0, -7, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#6c4830'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-5, -15); ctx.lineTo(-10, -24); ctx.moveTo(5, -15); ctx.lineTo(10, -24); ctx.stroke();
      ctx.fillStyle = '#c1121f'; ctx.beginPath(); ctx.arc(0, -4, 2.5, 0, Math.PI * 2); ctx.fill();
    } else if (tower.type === 'spreadsheet_elf') {
      ctx.fillStyle = '#6c4830'; drawRoundedRect(ctx, -16, 2, 32, 12, 3); ctx.fill();
      ctx.fillStyle = '#d3f9d8'; drawRoundedRect(ctx, -11, -9, 22, 14, 3); ctx.fill();
      ctx.strokeStyle = '#2b8a3e'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#2d6a4f'; ctx.beginPath(); ctx.moveTo(-10, -10); ctx.lineTo(0, -26); ctx.lineTo(10, -10); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd43b'; ctx.beginPath(); ctx.arc(0, -26, 2.6, 0, Math.PI * 2); ctx.fill();
    } else if (tower.type === 'fairy_lights') {
      ctx.fillStyle = '#334e68'; drawRoundedRect(ctx, -10, -14, 20, 26, 6); ctx.fill();
      const bulbColors = ['#ffe066', '#ff8fa3', '#74c0fc', '#8ce99a'];
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + engine.time * 3;
        ctx.fillStyle = bulbColors[i % bulbColors.length];
        ctx.beginPath(); ctx.arc(Math.cos(ang) * 13, -4 + Math.sin(ang) * 11, 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#fff3bf'; ctx.beginPath(); ctx.arc(0, -17, 6.2, 0, Math.PI * 2); ctx.fill();
    } else if (tower.type === 'polite_smile') {
      ctx.fillStyle = '#6d597a'; ctx.beginPath(); ctx.arc(0, -2, 15, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.rotate(tower.angle); ctx.fillStyle = '#e5dbff'; drawRoundedRect(ctx, 4, -4, 18, 8, 3); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#fff0db'; ctx.beginPath(); ctx.arc(0, -4, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2b211a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, -3, 5, 0.2, Math.PI - 0.2); ctx.stroke();
    } else if (tower.type === 'kurtos_cannon') {
      ctx.fillStyle = '#8b5e34'; drawRoundedRect(ctx, -14, -6, 28, 20, 6); ctx.fill();
      ctx.save(); ctx.translate(0, -3); ctx.rotate(tower.angle);
      ctx.fillStyle = '#d49a5a'; drawRoundedRect(ctx, -4, -8, 24, 16, 5); ctx.fill();
      ctx.strokeStyle = '#6c3b16'; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
    } else {
      ctx.fillStyle = '#4a3519'; drawRoundedRect(ctx, -16, -2, 32, 16, 6); ctx.fill();
      ctx.fillStyle = '#d4a017'; ctx.beginPath(); ctx.arc(0, -4, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2b211a'; ctx.beginPath(); ctx.arc(0, -5, 6.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    if (def.canBurnOut && tower.battery < 95) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)'; ctx.fillRect(tower.x - 16, tower.y - 30, 32, 4);
      ctx.fillStyle = tower.burnedOut ? '#ff6b6b' : tower.battery < 40 ? '#fcc419' : '#63e6be';
      ctx.fillRect(tower.x - 15.5, tower.y - 29.5, Math.max(0, 31 * (tower.battery / 100)), 3);
    }

    if (tower.burnedOut) {
      const pulseY = Math.sin(engine.time * 7) * 2.5;
      ctx.save(); ctx.fillStyle = '#fff5f5'; ctx.strokeStyle = '#c92a2a'; ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, tower.x - 19, tower.y - 49 + pulseY, 38, 16, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#a61e4d'; ctx.font = this.bodyFont(800, 9); ctx.textAlign = 'center';
      ctx.fillText(`🚽 ${t(engine.language, 'canvasBurnoutTag')}`, tower.x, tower.y - 37.5 + pulseY);
      ctx.restore();
    }

    for (let s = 0; s < tower.level; s++) {
      ctx.fillStyle = tower.level === 3 ? '#ff922b' : '#ffd43b';
      ctx.strokeStyle = '#7c5300'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(tower.x + (s - (tower.level - 1) / 2) * 10, tower.y + 24, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    if (tower.barkTimer > 0 && tower.barkText && !tower.burnedOut) {
      ctx.save();
      ctx.font = this.bodyFont(700, 9.5);
      const bw = Math.min(180, ctx.measureText(tower.barkText).width + 14);
      const bx = Math.max(bw / 2 + 4, Math.min(LOGICAL_WIDTH - bw / 2 - 4, tower.x));
      const by = tower.y - 48;
      ctx.globalAlpha = Math.min(1, tower.barkTimer / 0.7);
      ctx.fillStyle = '#fff9e6'; drawRoundedRect(ctx, bx - bw / 2, by, bw, 19, 7); ctx.fill();
      ctx.strokeStyle = def.accent; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#2b211a'; ctx.textAlign = 'center';
      ctx.fillText(tower.barkText, bx, by + 13, bw - 10);
      ctx.restore();
    }
  }

  private drawEnemy(ctx: CanvasRenderingContext2D, e: EnemyInstance, engine: GameEngine): void {
    const def = ENEMY_DEFS[e.type];
    const isSelected = engine.selectedUnit?.kind === 'enemy' && engine.selectedUnit.id === e.id;
    const bob = e.stunTimer > 0 || engine.silentNightTimer > 0 ? 0 : Math.sin(e.wobblePhase) * (e.isBoss ? 3.5 : 2.5);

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

    ctx.fillStyle = 'rgba(10, 20, 35, 0.32)'; ctx.beginPath(); ctx.ellipse(0, def.radius * 0.85, def.radius * 0.9, 6, 0, 0, Math.PI * 2); ctx.fill();

    if (e.slowTimer > 0) { ctx.beginPath(); ctx.arc(0, 0, def.radius + 4, 0, Math.PI * 2); ctx.strokeStyle = '#d99b52'; ctx.lineWidth = 2.5; ctx.stroke(); }
    if (e.luckyTimer > 0) { ctx.beginPath(); ctx.arc(0, 0, def.radius + 7, 0, Math.PI * 2); ctx.strokeStyle = '#69db7c'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]); }
    if (e.burnTimer > 0) { ctx.beginPath(); ctx.arc(0, 0, def.radius + 6, 0, Math.PI * 2); ctx.strokeStyle = '#ff922b'; ctx.lineWidth = 2; ctx.stroke(); }

    // Sprite visuals for all 15 types
    if (e.type === 'feral_cart') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#cbd5e1'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
      drawRoundedRect(ctx, -12, -10, 24, 16, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e63946'; ctx.fillRect(-14, -14, 7, 6);
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(-7, 8, 3.2, 0, Math.PI * 2); ctx.arc(7, 8, 3.2, 0, Math.PI * 2); ctx.fill();
    } else if (e.type === 'coal_imp') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#2f2f38';
      ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff6b35'; ctx.beginPath(); ctx.arc(-4, -2, 2.2, 0, Math.PI * 2); ctx.arc(4, -2, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e63946'; ctx.beginPath(); ctx.moveTo(-7, -8); ctx.lineTo(-9, -15); ctx.lineTo(-3, -10); ctx.moveTo(7, -8); ctx.lineTo(9, -15); ctx.lineTo(3, -10); ctx.fill();
    } else if (e.type === 'missing_screw') {
      ctx.save(); ctx.rotate(engine.time * 8);
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#adb5bd'; ctx.fillRect(-8, -3, 16, 6);
      ctx.fillStyle = '#495057'; ctx.fillRect(-10, -6, 5, 12);
      ctx.restore();
    } else if (e.type === 'tangled_parcel') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#c69c6d'; ctx.strokeStyle = '#5c3d2e'; ctx.lineWidth = 2;
      drawRoundedRect(ctx, -16, -14, 32, 28, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f5e1a4'; ctx.fillRect(-16, -3, 32, 6); ctx.fillRect(-3, -14, 6, 28);
    } else if (e.type === 'overpriced_gluhwein') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#9b2c3b';
      ctx.beginPath(); ctx.moveTo(-11, -10); ctx.lineTo(11, -10); ctx.lineTo(8, 12); ctx.lineTo(-8, 12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff3bf'; ctx.fillRect(-13, -14, 26, 6);
      ctx.fillStyle = '#fff'; ctx.font = this.bodyFont(800, 8); ctx.textAlign = 'center'; ctx.fillText('9€', 0, 5);
    } else if (e.type === 'secret_santa_mug') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#e9ecef'; ctx.strokeStyle = '#495057'; ctx.lineWidth = 2.2;
      drawRoundedRect(ctx, -14, -14, 28, 28, 6); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(15, 0, 6, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      ctx.fillStyle = '#c1121f'; ctx.font = this.displayFont(800, 9); ctx.textAlign = 'center'; ctx.fillText('#1', 0, 4);
    } else if (e.type === 'selfie_tourist') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#2a9d8f'; ctx.beginPath(); ctx.arc(0, 2, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde2c4'; ctx.beginPath(); ctx.arc(0, -10, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff9db'; ctx.fillRect(10, -16, 6, 10);
    } else if (e.type === 'smalltalk_coworker') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#457b9d'; ctx.beginPath(); ctx.arc(0, 2, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde2c4'; ctx.beginPath(); ctx.arc(0, -10, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(9, -4, 8, 9);
    } else if (e.type === 'early_shopper') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#d65a31'; ctx.beginPath(); ctx.arc(0, 2, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde2c4'; ctx.beginPath(); ctx.arc(0, -10, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2a9d8f'; ctx.fillRect(6, -12, 11, 10); ctx.fillStyle = '#e9c46a'; ctx.fillRect(7, -21, 9, 9);
    } else if (e.type === 'coupon_karen') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#7b2cbf'; drawRoundedRect(ctx, -16, -10, 32, 26, 12); ctx.fill();
      ctx.fillStyle = '#fcd5b5'; ctx.beginPath(); ctx.arc(0, -14, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff3b0'; ctx.fillRect(10, -6, 12, 16);
    } else if (e.type === 'cracked_bejgli') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#b56e35'; ctx.strokeStyle = '#5c3317'; ctx.lineWidth = 2;
      drawRoundedRect(ctx, -14, -9, 28, 18, 9); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#3b2110'; ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(0, 0); ctx.lineTo(5, 8); ctx.stroke();
    } else if (e.type === 'burnt_cookie') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#3a2e2a';
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff922b'; ctx.beginPath(); ctx.arc(-3, -2, 2, 0, Math.PI * 2); ctx.arc(3, -2, 2, 0, Math.PI * 2); ctx.fill();
    } else if (e.type === 'tangled_garland') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#2f9e44'; ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ff6b6b'; ctx.beginPath(); ctx.moveTo(-9, -6); ctx.lineTo(9, 6); ctx.moveTo(-8, 7); ctx.lineTo(8, -7); ctx.stroke();
    } else if (e.type === 'nosy_relative') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#7c4d69'; ctx.beginPath(); ctx.arc(0, 2, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde2c4'; ctx.beginPath(); ctx.arc(0, -10, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(-3.5, -10, 2.8, 0, Math.PI * 2); ctx.arc(3.5, -10, 2.8, 0, Math.PI * 2); ctx.stroke();
    } else if (e.type === 'cold_halaszle') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#868e96'; ctx.strokeStyle = '#343a40'; ctx.lineWidth = 2.2;
      drawRoundedRect(ctx, -16, -9, 32, 22, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c92a2a'; drawRoundedRect(ctx, -13, -12, 26, 7, 3); ctx.fill();
    } else if (e.type === 'calendar_fog') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : 'rgba(177, 151, 252, 0.85)';
      ctx.beginPath(); ctx.arc(-6, 2, 10, 0, Math.PI * 2); ctx.arc(6, 2, 10, 0, Math.PI * 2); ctx.arc(0, -5, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2b2442'; ctx.font = this.displayFont(700, 9); ctx.textAlign = 'center'; ctx.fillText('??', 0, 3);
    } else if (e.type === 'couch_leftover') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#f76707'; ctx.strokeStyle = '#a61e4d'; ctx.lineWidth = 2.2;
      drawRoundedRect(ctx, -17, -12, 34, 24, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffe8cc'; drawRoundedRect(ctx, -19, -15, 38, 7, 3); ctx.fill();
    } else if (e.type === 'champagne_cork') {
      ctx.fillStyle = e.hitFlash > 0.2 ? '#fff' : '#d4a373'; ctx.strokeStyle = '#6c4830'; ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, -7, -10, 14, 18, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd43b'; ctx.fillRect(-5, -4, 10, 4);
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
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.8; ctx.stroke();
      ctx.font = this.displayFont(700, 24); ctx.textAlign = 'center';
      ctx.fillText(def.icon, 0, 8);
    }

    if (e.stunTimer > 0 || engine.silentNightTimer > 0) {
      ctx.fillStyle = 'rgba(180, 235, 255, 0.45)';
      ctx.beginPath(); ctx.arc(0, -4, def.radius * 0.78, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    const barW = e.isBoss ? 58 : 30;
    const barH = e.isBoss ? 6 : 4;
    const bx = e.x - barW / 2;
    const by = e.y - def.radius - (e.isBoss ? 18 : 11);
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
      ctx.strokeStyle = e.isBoss ? '#c9184a' : '#5c4033'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = e.isBoss ? '#800f2f' : '#2d241e'; ctx.textAlign = 'center';
      ctx.fillText(e.speechText, sx, sy + 13, bw - 10);
      ctx.restore();
    }
  }

  private drawWalker(ctx: CanvasRenderingContext2D, w: WalkerInstance, engine: GameEngine): void {
    const def = WALKER_DEFS[w.type];
    const isSelected = engine.selectedUnit?.kind === 'walker' && engine.selectedUnit.id === w.id;
    const bob = Math.sin(w.wobblePhase) * 2.8;

    ctx.save();
    ctx.translate(w.x, w.y + bob);

    if (isSelected) {
      ctx.beginPath(); ctx.arc(0, 0, def.radius + 10 + Math.sin(engine.time * 8) * 2, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 3.2; ctx.stroke();
    }

    const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
    halo.addColorStop(0, w.greeted ? 'rgba(140, 233, 154, 0.52)' : 'rgba(255, 224, 102, 0.62)');
    halo.addColorStop(1, 'rgba(255, 224, 102, 0)');
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, def.radius + 5, 0, Math.PI * 2);
    ctx.strokeStyle = w.greeted ? '#40c057' : '#ffd43b'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);

    ctx.fillStyle = w.greeted ? '#d3f9d8' : '#fff9db';
    ctx.beginPath(); ctx.arc(0, 0, def.radius, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2f9e44'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.font = this.displayFont(700, 16); ctx.textAlign = 'center';
    ctx.fillText(def.icon, 0, 6);

    const tagY = -def.radius - 16 + Math.sin(engine.time * 6) * 2.5;
    ctx.fillStyle = w.greeted ? '#ebfbee' : '#fff9db';
    ctx.strokeStyle = w.greeted ? '#2f9e44' : '#e6a82e'; ctx.lineWidth = 1.6;
    drawRoundedRect(ctx, -12, tagY - 8, 24, 15, 6); ctx.fill(); ctx.stroke();
    ctx.font = this.displayFont(700, 10); ctx.fillStyle = '#2b211a';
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
      const sy = w.y - def.radius - 45;
      ctx.globalAlpha = Math.min(1, w.speechTimer / 0.7);
      ctx.fillStyle = '#ebfbee'; drawRoundedRect(ctx, sx - bw / 2, sy, bw, 19, 7); ctx.fill();
      ctx.strokeStyle = '#2f9e44'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = '#1b4332'; ctx.textAlign = 'center';
      ctx.fillText(w.speechText, sx, sy + 13, bw - 10);
      ctx.restore();
    }
  }

  render(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
    ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    this.drawBackdrop(ctx, engine);
    this.drawPath(ctx, engine.stage.path, engine.stage.theme);
    this.drawSanctuary(ctx, engine);
    this.drawRangePreviews(ctx, engine);
    this.drawBuildPads(ctx, engine);

    for (const r of engine.pulseRings) {
      ctx.save(); ctx.globalAlpha = Math.max(0, r.life / r.maxLife);
      ctx.strokeStyle = r.color; ctx.lineWidth = r.kind === 'firework' ? 5 : 3.5;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    for (const tower of [...engine.towers].sort((a, b) => a.y - b.y)) this.drawTower(ctx, tower, engine);
    for (const walker of [...engine.walkers].sort((a, b) => a.y - b.y)) this.drawWalker(ctx, walker, engine);
    for (const enemy of [...engine.enemies].sort((a, b) => a.y - b.y)) this.drawEnemy(ctx, enemy, engine);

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

    if (engine.stage.theme !== 'office_party') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      for (const s of engine.snowflakes) { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); }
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
