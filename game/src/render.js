import { CONFIG, PANEL_LEFT, PANEL_RIGHT, PALETTE, BUTTONS } from './config.js';
import { LEVELS } from './scenes.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_COMPLETE = 'complete';
export const SCREEN_FAILED = 'failed';

const OBJECT_DRAWERS = {
  sun: (ctx, o) => {
    ctx.fillStyle = o.c || '#f9c74f';
    ctx.beginPath(); ctx.arc(o.x, o.y, 22 * o.s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2; ctx.stroke();
  },
  moon: (ctx, o) => {
    ctx.fillStyle = o.c || '#edf2f4';
    ctx.beginPath(); ctx.arc(o.x, o.y, 18 * o.s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8d99ae';
    ctx.beginPath(); ctx.arc(o.x + 5 * o.s, o.y - 3 * o.s, 14 * o.s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2; ctx.stroke();
  },
  cloud: (ctx, o) => {
    ctx.fillStyle = o.c || '#ffffff';
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    const r = 12 * o.s;
    ctx.beginPath();
    ctx.arc(o.x - r, o.y, r, 0, Math.PI * 2);
    ctx.arc(o.x, o.y - r * 0.6, r * 1.2, 0, Math.PI * 2);
    ctx.arc(o.x + r, o.y, r, 0, Math.PI * 2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  },
  mountain: (ctx, o) => {
    ctx.fillStyle = o.c || '#6c757d';
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(o.x - 45 * o.s, o.y + 40 * o.s);
    ctx.lineTo(o.x, o.y - 45 * o.s);
    ctx.lineTo(o.x + 50 * o.s, o.y + 40 * o.s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(o.x, o.y - 45 * o.s);
    ctx.lineTo(o.x - 14 * o.s, o.y - 15 * o.s);
    ctx.lineTo(o.x + 14 * o.s, o.y - 15 * o.s);
    ctx.closePath(); ctx.fill();
  },
  hill: (ctx, o) => {
    ctx.fillStyle = o.c || '#588157';
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(o.x, o.y + 30 * o.s, 50 * o.s, Math.PI, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  },
  house: (ctx, o) => {
    ctx.fillStyle = o.c || '#dda15e';
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.fillRect(o.x - 20 * o.s, o.y - 10 * o.s, 40 * o.s, 35 * o.s);
    ctx.strokeRect(o.x - 20 * o.s, o.y - 10 * o.s, 40 * o.s, 35 * o.s);
    ctx.fillStyle = o.c2 || '#bc6c25';
    ctx.beginPath();
    ctx.moveTo(o.x - 25 * o.s, o.y - 10 * o.s);
    ctx.lineTo(o.x, o.y - 32 * o.s);
    ctx.lineTo(o.x + 25 * o.s, o.y - 10 * o.s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fefae0';
    ctx.fillRect(o.x - 12 * o.s, o.y, 10 * o.s, 12 * o.s);
    ctx.strokeRect(o.x - 12 * o.s, o.y, 10 * o.s, 12 * o.s);
    ctx.fillRect(o.x + 2 * o.s, o.y, 10 * o.s, 12 * o.s);
    ctx.strokeRect(o.x + 2 * o.s, o.y, 10 * o.s, 12 * o.s);
  },
  lighthouse: (ctx, o) => {
    ctx.fillStyle = o.c || '#e76f51';
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(o.x - 12 * o.s, o.y + 40 * o.s);
    ctx.lineTo(o.x - 7 * o.s, o.y - 35 * o.s);
    ctx.lineTo(o.x + 7 * o.s, o.y - 35 * o.s);
    ctx.lineTo(o.x + 12 * o.s, o.y + 40 * o.s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(o.x - 9.5 * o.s, o.y - 10 * o.s, 19 * o.s, 10 * o.s);
    ctx.strokeRect(o.x - 9.5 * o.s, o.y - 10 * o.s, 19 * o.s, 10 * o.s);
    ctx.fillStyle = '#f4a261';
    ctx.beginPath(); ctx.arc(o.x, o.y - 42 * o.s, 8 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  },
  boat: (ctx, o, flip) => {
    ctx.save();
    if (flip) { ctx.translate(o.x, o.y); ctx.scale(-1, 1); ctx.translate(-o.x, -o.y); }
    ctx.fillStyle = o.c || '#9a7b55';
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(o.x - 25 * o.s, o.y + 5 * o.s);
    ctx.lineTo(o.x + 25 * o.s, o.y + 5 * o.s);
    ctx.lineTo(o.x + 18 * o.s, o.y + 20 * o.s);
    ctx.lineTo(o.x - 18 * o.s, o.y + 20 * o.s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = o.c2 || '#ffffff';
    ctx.beginPath();
    ctx.moveTo(o.x, o.y + 5 * o.s);
    ctx.lineTo(o.x, o.y - 25 * o.s);
    ctx.lineTo(o.x + 18 * o.s, o.y - 5 * o.s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  },
  wave: (ctx, o) => {
    ctx.strokeStyle = o.c || '#457b9d'; ctx.lineWidth = 3 * o.s;
    ctx.beginPath();
    ctx.arc(o.x, o.y, 15 * o.s, Math.PI, 0, false);
    ctx.stroke();
  },
  tree: (ctx, o) => {
    ctx.fillStyle = '#8d6e63'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.fillRect(o.x - 3 * o.s, o.y, 6 * o.s, 25 * o.s);
    ctx.strokeRect(o.x - 3 * o.s, o.y, 6 * o.s, 25 * o.s);
    ctx.fillStyle = o.c || '#2a9d8f';
    ctx.beginPath(); ctx.arc(o.x, o.y - 5 * o.s, 16 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  },
  pine: (ctx, o) => {
    ctx.fillStyle = '#6f4e37'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.fillRect(o.x - 3 * o.s, o.y + 10 * o.s, 6 * o.s, 15 * o.s);
    ctx.fillStyle = o.c || '#264653';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(o.x - (20 - i * 4) * o.s, o.y + (15 - i * 12) * o.s);
      ctx.lineTo(o.x, o.y + ( -5 - i * 12) * o.s);
      ctx.lineTo(o.x + (20 - i * 4) * o.s, o.y + (15 - i * 12) * o.s);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  },
  stall: (ctx, o) => {
    ctx.fillStyle = '#e9c46a'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.fillRect(o.x - 20 * o.s, o.y, 40 * o.s, 25 * o.s);
    ctx.strokeRect(o.x - 20 * o.s, o.y, 40 * o.s, 25 * o.s);
    ctx.fillStyle = o.c || '#e76f51';
    ctx.beginPath();
    ctx.moveTo(o.x - 24 * o.s, o.y);
    ctx.lineTo(o.x, o.y - 18 * o.s);
    ctx.lineTo(o.x + 24 * o.s, o.y);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  },
  lantern: (ctx, o) => {
    ctx.fillStyle = '#331a00';
    ctx.fillRect(o.x - 2 * o.s, o.y - 15 * o.s, 4 * o.s, 30 * o.s);
    ctx.fillStyle = o.c || '#f4a261';
    ctx.beginPath(); ctx.arc(o.x, o.y - 5 * o.s, 8 * o.s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2; ctx.stroke();
  },
  barrel: (ctx, o) => {
    ctx.fillStyle = o.c || '#8c6239'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.fillRect(o.x - 10 * o.s, o.y - 12 * o.s, 20 * o.s, 24 * o.s);
    ctx.strokeRect(o.x - 10 * o.s, o.y - 12 * o.s, 20 * o.s, 24 * o.s);
    ctx.strokeStyle = '#2b1b0c'; ctx.lineWidth = 3 * o.s;
    ctx.beginPath(); ctx.moveTo(o.x - 10 * o.s, o.y - 5 * o.s); ctx.lineTo(o.x + 10 * o.s, o.y - 5 * o.s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(o.x - 10 * o.s, o.y + 5 * o.s); ctx.lineTo(o.x + 10 * o.s, o.y + 5 * o.s); ctx.stroke();
  },
  crate: (ctx, o) => {
    ctx.fillStyle = o.c || '#b08968'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.fillRect(o.x - 12 * o.s, o.y - 12 * o.s, 24 * o.s, 24 * o.s);
    ctx.strokeRect(o.x - 12 * o.s, o.y - 12 * o.s, 24 * o.s, 24 * o.s);
    ctx.beginPath(); ctx.moveTo(o.x - 12 * o.s, o.y - 12 * o.s); ctx.lineTo(o.x + 12 * o.s, o.y + 12 * o.s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(o.x + 12 * o.s, o.y - 12 * o.s); ctx.lineTo(o.x - 12 * o.s, o.y + 12 * o.s); ctx.stroke();
  },
  cat: (ctx, o) => {
    ctx.fillStyle = o.c || '#333333'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(o.x, o.y + 5 * o.s, 10 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(o.x, o.y - 6 * o.s, 7 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(o.x - 7 * o.s, o.y - 10 * o.s); ctx.lineTo(o.x - 10 * o.s, o.y - 18 * o.s); ctx.lineTo(o.x - 3 * o.s, o.y - 12 * o.s);
    ctx.moveTo(o.x + 7 * o.s, o.y - 10 * o.s); ctx.lineTo(o.x + 10 * o.s, o.y - 18 * o.s); ctx.lineTo(o.x + 3 * o.s, o.y - 12 * o.s);
    ctx.fill(); ctx.stroke();
  },
  bird: (ctx, o) => {
    ctx.strokeStyle = o.c || '#331a00'; ctx.lineWidth = 2 * o.s;
    ctx.beginPath();
    ctx.moveTo(o.x - 10 * o.s, o.y + 5 * o.s);
    ctx.quadraticCurveTo(o.x - 3 * o.s, o.y - 8 * o.s, o.x, o.y);
    ctx.quadraticCurveTo(o.x + 3 * o.s, o.y - 8 * o.s, o.x + 10 * o.s, o.y + 5 * o.s);
    ctx.stroke();
  },
  fish: (ctx, o) => {
    ctx.fillStyle = o.c || '#e76f51'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(o.x, o.y, 12 * o.s, 7 * o.s, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(o.x + 10 * o.s, o.y); ctx.lineTo(o.x + 18 * o.s, o.y - 6 * o.s); ctx.lineTo(o.x + 18 * o.s, o.y + 6 * o.s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  },
  palm: (ctx, o) => {
    ctx.fillStyle = '#8d6e63'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.fillRect(o.x - 3 * o.s, o.y, 6 * o.s, 35 * o.s);
    ctx.fillStyle = o.c || '#2a9d8f';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(o.x + i * 12 * o.s, o.y - 5 * o.s, 15 * o.s, 5 * o.s, i * 0.3, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }
  },
  cactus: (ctx, o) => {
    ctx.fillStyle = o.c || '#2a9d8f'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.fillRect(o.x - 6 * o.s, o.y - 20 * o.s, 12 * o.s, 45 * o.s);
    ctx.strokeRect(o.x - 6 * o.s, o.y - 20 * o.s, 12 * o.s, 45 * o.s);
    ctx.fillRect(o.x - 16 * o.s, o.y - 8 * o.s, 10 * o.s, 6 * o.s);
    ctx.fillRect(o.x - 16 * o.s, o.y - 16 * o.s, 6 * o.s, 10 * o.s);
    ctx.fillRect(o.x + 6 * o.s, o.y + 2 * o.s, 10 * o.s, 6 * o.s);
    ctx.fillRect(o.x + 10 * o.s, o.y - 6 * o.s, 6 * o.s, 10 * o.s);
  },
  snowman: (ctx, o) => {
    ctx.fillStyle = o.c || '#ffffff'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(o.x, o.y + 15 * o.s, 14 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(o.x, o.y - 5 * o.s, 10 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(o.x, o.y - 18 * o.s, 7 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  },
  fence: (ctx, o) => {
    ctx.fillStyle = o.c || '#b08968'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 1.5;
    ctx.fillRect(o.x - 15 * o.s, o.y - 10 * o.s, 6 * o.s, 25 * o.s); ctx.strokeRect(o.x - 15 * o.s, o.y - 10 * o.s, 6 * o.s, 25 * o.s);
    ctx.fillRect(o.x + 9 * o.s, o.y - 10 * o.s, 6 * o.s, 25 * o.s); ctx.strokeRect(o.x + 9 * o.s, o.y - 10 * o.s, 6 * o.s, 25 * o.s);
    ctx.fillRect(o.x - 18 * o.s, o.y - 5 * o.s, 36 * o.s, 4 * o.s); ctx.strokeRect(o.x - 18 * o.s, o.y - 5 * o.s, 36 * o.s, 4 * o.s);
  },
  flower: (ctx, o) => {
    ctx.fillStyle = '#588157'; ctx.fillRect(o.x - 1 * o.s, o.y, 2 * o.s, 15 * o.s);
    ctx.fillStyle = o.c || '#e76f51'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      ctx.beginPath(); ctx.arc(o.x + Math.cos(a) * 6 * o.s, o.y + Math.sin(a) * 6 * o.s, 5 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#f9c74f';
    ctx.beginPath(); ctx.arc(o.x, o.y, 4 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  },
  rock: (ctx, o) => {
    ctx.fillStyle = o.c || '#adb5bd'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(o.x - 15 * o.s, o.y + 12 * o.s);
    ctx.lineTo(o.x - 8 * o.s, o.y - 10 * o.s);
    ctx.lineTo(o.x + 10 * o.s, o.y - 12 * o.s);
    ctx.lineTo(o.x + 16 * o.s, o.y + 12 * o.s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  },
  tent: (ctx, o) => {
    ctx.fillStyle = o.c || '#e07a5f'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(o.x - 25 * o.s, o.y + 20 * o.s);
    ctx.lineTo(o.x, o.y - 20 * o.s);
    ctx.lineTo(o.x + 25 * o.s, o.y + 20 * o.s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  },
  bridge: (ctx, o) => {
    ctx.strokeStyle = o.c || '#8c6239'; ctx.lineWidth = 6 * o.s;
    ctx.beginPath();
    ctx.arc(o.x, o.y + 20 * o.s, 35 * o.s, Math.PI, 0);
    ctx.stroke();
  },
  star: (ctx, o) => {
    ctx.fillStyle = o.c || '#f9c74f'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const x = o.x + Math.cos(a) * 10 * o.s;
      const y = o.y + Math.sin(a) * 10 * o.s;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      const a2 = a + Math.PI / 5;
      ctx.lineTo(o.x + Math.cos(a2) * 4 * o.s, o.y + Math.sin(a2) * 4 * o.s);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  },
  kite: (ctx, o) => {
    ctx.fillStyle = o.c || '#f72585'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(o.x, o.y - 15 * o.s);
    ctx.lineTo(o.x + 12 * o.s, o.y);
    ctx.lineTo(o.x, o.y + 15 * o.s);
    ctx.lineTo(o.x - 12 * o.s, o.y);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(o.x, o.y + 15 * o.s); ctx.quadraticCurveTo(o.x + 10 * o.s, o.y + 30 * o.s, o.x, o.y + 45 * o.s); ctx.stroke();
  },
  balloon: (ctx, o) => {
    ctx.fillStyle = o.c || '#4361ee'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(o.x, o.y - 10 * o.s, 14 * o.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(o.x - 3 * o.s, o.y + 4 * o.s); ctx.lineTo(o.x, o.y + 25 * o.s); ctx.lineTo(o.x + 3 * o.s, o.y + 4 * o.s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  },
  umbrella: (ctx, o) => {
    ctx.fillStyle = o.c || '#f77f00'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(o.x, o.y - 5 * o.s, 16 * o.s, Math.PI, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(o.x, o.y - 5 * o.s); ctx.lineTo(o.x, o.y + 20 * o.s); ctx.stroke();
  },
  signpost: (ctx, o) => {
    ctx.fillStyle = '#8d6e63'; ctx.strokeStyle = '#331a00'; ctx.lineWidth = 2;
    ctx.fillRect(o.x - 2 * o.s, o.y - 10 * o.s, 4 * o.s, 30 * o.s); ctx.strokeRect(o.x - 2 * o.s, o.y - 10 * o.s, 4 * o.s, 30 * o.s);
    ctx.fillStyle = o.c || '#fefae0';
    ctx.fillRect(o.x - 15 * o.s, o.y - 8 * o.s, 30 * o.s, 12 * o.s); ctx.strokeRect(o.x - 15 * o.s, o.y - 8 * o.s, 30 * o.s, 12 * o.s);
  }
};

function drawObject(ctx, obj, isRight, diffs) {
  let o = { ...obj };
  if (!isRight && diffs && diffs.some(d => d.o === obj._idx && d.mode === 'extra')) return; // extra lies exist only in the forgery
  if (isRight && diffs) {
    for (let d of diffs) {
      if (d.o === obj._idx) {
        if (d.mode === 'missing') return;
        if (d.mode === 'color') o.c = d.value;
        if (d.mode === 'shift') { o.x += d.value[0]; o.y += d.value[1]; }
        if (d.mode === 'flip') o.flip = !o.flip;
        if (d.mode === 'grow') o.s *= d.value;
      }
    }
  }
  const drawer = OBJECT_DRAWERS[o.k] || OBJECT_DRAWERS.rock;
  drawer(ctx, o, o.flip);
}

function drawPanelScene(ctx, panel, level, isRight, state) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(panel.x, panel.y, panel.w, panel.h);
  ctx.clip();

  const grad = ctx.createLinearGradient(panel.x, panel.y, panel.x, panel.y + panel.h);
  grad.addColorStop(0, level.sky[0]);
  grad.addColorStop(1, level.sky[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(panel.x, panel.y, panel.w, panel.h);

  ctx.save();
  ctx.translate(panel.x, panel.y);
  ctx.fillStyle = level.ground; // ground first, so boats, stalls and cats stand on it
  ctx.fillRect(0, level.groundY, panel.w, panel.h - level.groundY);
  level.objects.forEach((obj, idx) => {
    obj._idx = idx;
    drawObject(ctx, obj, isRight, level.diffs);
  });
  ctx.restore();

  state.found.forEach((found, i) => {
    if (found) {
      const d = level.diffs[i];
      const rx = panel.x + d.x;
      const ry = panel.y + d.y;
      const pulse = 1 + Math.sin(state.time * 8) * 0.1;
      
      ctx.strokeStyle = '#f9c74f';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(rx, ry, (d.r || 30) * pulse, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(rx, ry, (d.r || 30) * pulse - 3, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = '#2a9d8f';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(rx + (d.r || 30) * 0.7, ry - (d.r || 30) * 0.7, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('✓', rx + (d.r || 30) * 0.7, ry - (d.r || 30) * 0.7);
    }
  });

  if (state.hintIndex >= 0 && state.hintTime > 0) {
    const d = level.diffs[state.hintIndex];
    if (d) {
      const rx = panel.x + d.x;
      const ry = panel.y + d.y;
      const progress = state.hintTime / 2.0;
      const r = (d.r || 30) + progress * 40;
      ctx.strokeStyle = '#e76f51';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.arc(rx, ry, r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  state.wrongMarks.forEach(m => {
    const rx = panel.x + m.x;
    const ry = panel.y + m.y;
    const alpha = Math.min(1, m.life / 0.4);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#e63946';
    ctx.lineWidth = 4;
    const sz = 12;
    ctx.beginPath();
    ctx.moveTo(rx - sz, ry - sz); ctx.lineTo(rx + sz, ry + sz);
    ctx.moveTo(rx + sz, ry - sz); ctx.lineTo(rx - sz, ry + sz);
    ctx.stroke();
    ctx.restore();
  });

  if (state.crosshair && state.crosshair.visible) {
    const ch = state.crosshair;
    const rx = panel.x + ch.x;
    const ry = panel.y + ch.y;
    ctx.strokeStyle = '#f9c74f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(rx, ry, 18, 0, Math.PI * 2);
    ctx.moveTo(rx - 24, ry); ctx.lineTo(rx - 8, ry);
    ctx.moveTo(rx + 8, ry); ctx.lineTo(rx + 24, ry);
    ctx.moveTo(rx, ry - 24); ctx.lineTo(rx, ry - 8);
    ctx.moveTo(rx, ry + 8); ctx.lineTo(rx, ry + 24);
    ctx.stroke();
  }

  ctx.strokeStyle = '#331a00';
  ctx.lineWidth = 4;
  ctx.strokeRect(panel.x, panel.y, panel.w, panel.h);

  ctx.restore();
}

export function createRenderer(canvas) { // every object kind drawn as flat vector shapes
  const ctx = canvas.getContext('2d');

  function drawFrame(panel, labelText) {
    ctx.strokeStyle = '#b08d57'; // brass frame as a border only, never a fill over the scene
    ctx.lineWidth = 6;
    ctx.strokeRect(panel.x - 3, panel.y - 3, panel.w + 6, panel.h + 6);
    ctx.strokeStyle = '#4a2f13';
    ctx.lineWidth = 3;
    ctx.strokeRect(panel.x - 6, panel.y - 6, panel.w + 12, panel.h + 12);

    ctx.fillStyle = '#2b1b0c';
    [
      [panel.x - 3, panel.y - 3],
      [panel.x + panel.w + 3, panel.y - 3],
      [panel.x - 3, panel.y + panel.h + 3],
      [panel.x + panel.w + 3, panel.y + panel.h + 3]
    ].forEach(([px, py]) => {
      ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
    });

    const pw = 110, ph = 24;
    const px = panel.x + (panel.w - pw) / 2;
    const py = panel.y - 12;
    ctx.fillStyle = '#f4e3b1';
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = '#4a2f13';
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, pw, ph);

    ctx.fillStyle = '#2b1b0c';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(labelText, px + pw / 2, py + ph / 2);
  }

  return {
    draw(state) {
      ctx.fillStyle = '#1e1208';
      ctx.fillRect(0, 0, CONFIG.W, CONFIG.H);

      const level = LEVELS[state.levelIndex] || LEVELS[0];

      ctx.fillStyle = '#2b1b0c';
      ctx.fillRect(0, 0, CONFIG.W, 54);
      ctx.strokeStyle = '#4a2f13';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 54); ctx.lineTo(CONFIG.W, 54); ctx.stroke();

      ctx.fillStyle = '#f4e3b1';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('TWINLIGHT', 16, 27);

      ctx.fillStyle = '#d4a373';
      ctx.font = '14px sans-serif';
      ctx.fillText(level.name, 150, 27);

      const remain = level.diffs.length - state.foundCount;
      ctx.fillStyle = '#f9c74f';
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`FOUND ${state.foundCount}/${level.diffs.length} - ${remain} REMAIN`, CONFIG.W / 2, 27); // remaining counter: how many lies still hide, at a glance

      const mins = Math.floor(Math.max(0, state.timeLeft) / 60);
      const secs = Math.floor(Math.max(0, state.timeLeft) % 60);
      const timeStr = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
      ctx.fillStyle = state.timeLeft < 30 ? '#e63946' : '#f4e3b1';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(timeStr, CONFIG.W - 250, 27);

      ctx.fillStyle = '#f4e3b1';
      ctx.font = '14px sans-serif';
      ctx.fillText(`SCORE: ${state.score}`, CONFIG.W - 140, 27);

      if (state.streak > 1) {
        ctx.fillStyle = '#e76f51';
        ctx.fillText(`🔥x${state.streak}`, CONFIG.W - 50, 27);
      }

      for (let i = 0; i < 5; i++) {
        const hx = CONFIG.W - 350 + i * 18;
        ctx.fillStyle = i < state.hearts ? '#e63946' : '#4a2f13';
        ctx.beginPath();
        ctx.arc(hx, 27, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      drawPanelScene(ctx, PANEL_LEFT, level, false, state);
      drawPanelScene(ctx, PANEL_RIGHT, level, true, state);

      drawFrame(PANEL_LEFT, 'ORIGINAL');
      drawFrame(PANEL_RIGHT, 'FORGERY');

      ctx.fillStyle = '#2b1b0c';
      ctx.fillRect(624, 64, 32, 348);
      ctx.fillStyle = '#4a2f13';
      ctx.fillRect(638, 64, 4, 348);
      
      ctx.fillStyle = '#f4e3b1';
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🪞', CONFIG.W / 2, 80);

      level.diffs.forEach((_, idx) => {
        const py = 120 + idx * 35;
        const found = state.found[idx];
        ctx.fillStyle = found ? '#2a9d8f' : '#4a2f13';
        ctx.beginPath(); ctx.arc(CONFIG.W / 2, py, 8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#f4e3b1'; ctx.lineWidth = 1.5; ctx.stroke();
      });

      ctx.fillStyle = '#2b1b0c';
      ctx.fillRect(0, 420, CONFIG.W, 60);
      ctx.strokeStyle = '#4a2f13'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 420); ctx.lineTo(CONFIG.W, 420); ctx.stroke();

      ctx.fillStyle = BUTTONS.hint.fill || '#b08d57';
      ctx.fillRect(BUTTONS.hint.x, BUTTONS.hint.y, BUTTONS.hint.w, BUTTONS.hint.h);
      ctx.strokeStyle = '#4a2f13'; ctx.lineWidth = 2;
      ctx.strokeRect(BUTTONS.hint.x, BUTTONS.hint.y, BUTTONS.hint.w, BUTTONS.hint.h);
      ctx.fillStyle = '#f4e3b1';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(`💡 HINT (${state.hints})`, BUTTONS.hint.x + BUTTONS.hint.w / 2, BUTTONS.hint.y + BUTTONS.hint.h / 2);

      const logText = state.message || (state.log.length > 0 ? state.log[state.log.length - 1] : 'Spot the differences in the forgery!');
      ctx.fillStyle = '#f9c74f';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(logText, 180, 445);

      ctx.fillStyle = '#d4a373';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('Arrows/Hover: Crosshair | Enter/Click: Select | H: Hint | R: Retry | Esc: Title', CONFIG.W - 16, 445);

      for (let i = 0; i < 5; i++) {
        const dx = 1000 + i * 45;
        const dy = 445;
        ctx.fillStyle = state.levelIndex === i ? '#f9c74f' : '#b08d57';
        ctx.beginPath(); ctx.arc(dx, dy - 6, 10, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4a2f13'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#2b1b0c';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`${i + 1}`, dx, dy - 6);

        const st = state.stars[i] || 0;
        ctx.fillStyle = st > 0 ? '#f9c74f' : '#4a2f13';
        ctx.font = '10px sans-serif';
        ctx.fillText('★'.repeat(st), dx, dy + 10);
      }

      state.floaters.forEach(f => {
        ctx.fillStyle = f.color || '#f9c74f';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(f.text, f.x, f.y);
      });

      if (state.bannerTime > 0 && state.banner) {
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(0, 180, CONFIG.W, 100);
        ctx.fillStyle = '#f9c74f';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(state.banner, CONFIG.W / 2, 230);
      }

      if (state.phase === SCREEN_TITLE) {
        ctx.fillStyle = 'rgba(20, 10, 5, 0.85)';
        ctx.fillRect(0, 0, CONFIG.W, CONFIG.H);

        ctx.fillStyle = '#f9c74f';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('TWINLIGHT ATELIER', CONFIG.W / 2, 120);

        ctx.fillStyle = '#d4a373';
        ctx.font = '20px sans-serif';
        ctx.fillText('A Forger altered five masterpieces. Find every lie before time runs out.', CONFIG.W / 2, 175);

        for (let i = 0; i < 5; i++) {
          const bx = CONFIG.W / 2 - 240 + i * 100;
          const by = 230;
          ctx.fillStyle = '#b08d57';
          ctx.fillRect(bx, by, 85, 110);
          ctx.strokeStyle = '#4a2f13'; ctx.lineWidth = 3;
          ctx.strokeRect(bx, by, 85, 110);

          ctx.fillStyle = '#2b1b0c';
          ctx.font = 'bold 14px sans-serif';
          ctx.fillText(`Painting ${i + 1}`, bx + 42.5, by + 20);

          ctx.fillStyle = '#f9c74f';
          ctx.font = '14px sans-serif';
          ctx.fillText('★'.repeat(state.stars[i] || 0), bx + 42.5, by + 50);

          ctx.fillStyle = '#f4e3b1';
          ctx.font = '12px sans-serif';
          ctx.fillText(i <= state.unlocked ? LEVELS[i].name.split(' ')[0] : '🔒', bx + 42.5, by + 85);
        }

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('Click or Press Enter / Keys 1-5 to Begin', CONFIG.W / 2, 390);
      }

      if (state.phase === SCREEN_COMPLETE) {
        ctx.fillStyle = 'rgba(20, 10, 5, 0.85)';
        ctx.fillRect(0, 0, CONFIG.W, CONFIG.H);

        ctx.fillStyle = '#f9c74f';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('PAINTING RESTORED!', CONFIG.W / 2, 90);

        const st = state.stars[state.levelIndex] || 1;
        ctx.font = '36px sans-serif';
        ctx.fillText('★'.repeat(st), CONFIG.W / 2, 140);

        ctx.fillStyle = '#f4e3b1';
        ctx.font = '18px sans-serif';
        ctx.fillText(`Score: ${state.score}   |   Mistakes: ${state.mistakes}`, CONFIG.W / 2, 185);

        for (let i = 0; i < 5; i++) {
          const bx = CONFIG.W / 2 - 240 + i * 100;
          const by = 220;
          ctx.fillStyle = '#b08d57';
          ctx.fillRect(bx, by, 85, 100);
          ctx.strokeStyle = '#4a2f13'; ctx.lineWidth = 2;
          ctx.strokeRect(bx, by, 85, 100);

          ctx.fillStyle = '#2b1b0c';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText(LEVELS[i].name.split(' ')[0], bx + 42.5, by + 20);

          ctx.fillStyle = '#f9c74f';
          ctx.font = '12px sans-serif';
          ctx.fillText('★'.repeat(state.stars[i] || 0), bx + 42.5, by + 50);

          ctx.fillStyle = i <= state.unlocked ? '#2a9d8f' : '#e63946';
          ctx.font = '11px sans-serif';
          ctx.fillText(i <= state.unlocked ? 'UNLOCKED' : 'LOCKED', bx + 42.5, by + 80);
        }

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('Press [N] for Next Painting or [R] to Replay', CONFIG.W / 2, 370);
      }

      if (state.phase === SCREEN_FAILED) {
        ctx.fillStyle = 'rgba(40, 10, 5, 0.9)';
        ctx.fillRect(0, 0, CONFIG.W, CONFIG.H);

        ctx.fillStyle = '#e63946';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('RESTORATION FAILED', CONFIG.W / 2, 160);

        ctx.fillStyle = '#f4e3b1';
        ctx.font = '20px sans-serif';
        ctx.fillText('The forgeries remain undetected and time has run out.', CONFIG.W / 2, 230);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('Press [R] to Try Again or [Esc] for Title', CONFIG.W / 2, 310);
      }
    }
  };
}