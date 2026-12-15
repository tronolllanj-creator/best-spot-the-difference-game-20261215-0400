import { CONFIG, PANEL_LEFT, PANEL_RIGHT, BUTTONS } from './config.js';
import { createRng } from './random.js';
import { createWorld, startLevel, clickPanel, useHint, step } from './world.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js'; // renderer module is render.js, beside main.js
import { stageShot } from './shots.js';
import { createAudio } from './audio.js';

const canvas = document.getElementById('game'); // fixed 1280x480 logical stage
const statusEl = document.getElementById('status');

if (!canvas) {
  throw new Error('Canvas element #game not found');
}

const audio = createAudio();
const input = createInput(canvas);
const renderer = createRenderer(canvas);

const params = new URLSearchParams(window.location.search);
const seedParam = params.get('seed');
const shotParam = params.get('shot');

const initialSeed = seedParam ? parseInt(seedParam, 10) || 1337 : 1337;
const state = createWorld(createRng(initialSeed), initialSeed);

if (shotParam) {
  try {
    stageShot(state, shotParam, createRng(initialSeed));
    renderer.draw(state);
    window.__shotReady = true;
  } catch (err) {
    window.__shotError = err.message || String(err);
  }
} else {
  startLevel(state, 0);
}

let lastTime = 0;

function loop(timestamp) {
  if (!lastTime) lastTime = timestamp;
  let dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;
  if (dt > 0.05) dt = 0.05;

  audio.unlock();

  const hoverPos = input.hover();
  if (hoverPos) {
    const lx = hoverPos.x;
    const ly = hoverPos.y;
    if (
      lx >= PANEL_LEFT.x &&
      lx <= PANEL_LEFT.x + PANEL_LEFT.w &&
      ly >= PANEL_LEFT.y &&
      ly <= PANEL_LEFT.y + PANEL_LEFT.h
    ) {
      state.crosshair = { x: lx - PANEL_LEFT.x, y: ly - PANEL_LEFT.y, side: 'left', visible: true };
    } else if (
      lx >= PANEL_RIGHT.x &&
      lx <= PANEL_RIGHT.x + PANEL_RIGHT.w &&
      ly >= PANEL_RIGHT.y &&
      ly <= PANEL_RIGHT.y + PANEL_RIGHT.h
    ) {
      state.crosshair = { x: lx - PANEL_RIGHT.x, y: ly - PANEL_RIGHT.y, side: 'right', visible: true };
    } else {
      state.crosshair.visible = false;
    }
  }

  const clicks = input.takeClicks();
  for (let i = 0; i < clicks.length; i++) {
    const c = clicks[i];
    if (state.phase === 'title') {
      if (c.y >= 360 && c.y <= 410 && c.x >= 540 && c.x <= 740) {
        audio.click();
        startLevel(state, state.levelIndex);
      }
    } else if (state.phase === 'play') {
      if (
        c.x >= PANEL_LEFT.x &&
        c.x <= PANEL_LEFT.x + PANEL_LEFT.w &&
        c.y >= PANEL_LEFT.y &&
        c.y <= PANEL_LEFT.y + PANEL_LEFT.h
      ) {
        const ev = clickPanel(state, 'left', c.x - PANEL_LEFT.x, c.y - PANEL_LEFT.y);
        handleAudioEvent(ev);
      } else if (
        c.x >= PANEL_RIGHT.x &&
        c.x <= PANEL_RIGHT.x + PANEL_RIGHT.w &&
        c.y >= PANEL_RIGHT.y &&
        c.y <= PANEL_RIGHT.y + PANEL_RIGHT.h
      ) {
        const ev = clickPanel(state, 'right', c.x - PANEL_RIGHT.x, c.y - PANEL_RIGHT.y);
        handleAudioEvent(ev);
      } else if (
        c.x >= BUTTONS.hint.x &&
        c.x <= BUTTONS.hint.x + BUTTONS.hint.w &&
        c.y >= BUTTONS.hint.y &&
        c.y <= BUTTONS.hint.y + BUTTONS.hint.h
      ) {
        const ev = useHint(state);
        handleAudioEvent(ev);
      } else {
        for (let lvl = 0; lvl < 5; lvl++) {
          const dotX = 800 + lvl * 55;
          const dotY = 435;
          const dx = c.x - dotX;
          const dy = c.y - dotY;
          if (dx * dx + dy * dy <= 18 * 18 && lvl < state.unlocked) {
            audio.click();
            startLevel(state, lvl);
          }
        }
      }
    } else if (state.phase === 'complete') {
      if (c.y >= 330 && c.y <= 380 && c.x >= 540 && c.x <= 740) {
        audio.click();
        const nextLvl = (state.levelIndex + 1) % 5;
        startLevel(state, nextLvl);
      }
    } else if (state.phase === 'failed') {
      if (c.y >= 330 && c.y <= 380 && c.x >= 540 && c.x <= 740) {
        audio.click();
        startLevel(state, state.levelIndex);
      }
    }
  }

  if (input.takeAction('confirm')) {
    if (state.phase === 'title') {
      audio.click();
      startLevel(state, state.levelIndex);
    } else if (state.phase === 'play' && state.crosshair.visible) {
      const ev = clickPanel(state, state.crosshair.side, state.crosshair.x, state.crosshair.y);
      handleAudioEvent(ev);
    } else if (state.phase === 'complete') {
      audio.click();
      const nextLvl = (state.levelIndex + 1) % 5;
      startLevel(state, nextLvl);
    } else if (state.phase === 'failed') {
      audio.click();
      startLevel(state, state.levelIndex);
    }
  }

  if (input.takeAction('hint')) {
    const ev = useHint(state);
    handleAudioEvent(ev);
  }

  if (input.takeAction('restart')) {
    audio.click();
    startLevel(state, state.levelIndex);
  }

  if (input.takeAction('mute')) {
    audio.setMuted(!audio.muted);
  }

  if (input.takeAction('next')) {
    if (state.phase === 'complete') {
      audio.click();
      const nextLvl = (state.levelIndex + 1) % 5;
      startLevel(state, nextLvl);
    }
  }

  if (input.takeAction('title')) {
    audio.click();
    state.phase = 'title';
  }

  for (let l = 1; l <= 5; l++) {
    if (input.takeAction('level' + l)) {
      if (l - 1 < state.unlocked) {
        audio.click();
        startLevel(state, l - 1);
      }
    }
  }

  const arrowX = input.takeAction('arrowX');
  const arrowY = input.takeAction('arrowY');
  if (arrowX !== 0 || arrowY !== 0) {
    if (!state.crosshair.visible) {
      state.crosshair.visible = true;
      state.crosshair.side = 'left';
      state.crosshair.x = PANEL_LEFT.w / 2;
      state.crosshair.y = PANEL_LEFT.h / 2;
    } else {
      state.crosshair.x = Math.max(0, Math.min(PANEL_LEFT.w, state.crosshair.x + arrowX * 14));
      state.crosshair.y = Math.max(0, Math.min(PANEL_LEFT.h, state.crosshair.y + arrowY * 14));
    }
  }

  const stepEvs = step(state, dt);
  for (let i = 0; i < stepEvs.length; i++) {
    handleAudioEvent(stepEvs[i]);
  }

  if (statusEl) {
    if (state.phase === 'play') {
      statusEl.textContent = `Phase: play | Found ${state.foundCount} / ${state.found.length} | Time: ${Math.ceil(state.timeLeft)}s`;
    } else {
      statusEl.textContent = `Phase: ${state.phase} | Score: ${state.score}`;
    }
  }

  renderer.draw(state);
  requestAnimationFrame(loop);
}

function handleAudioEvent(ev) {
  if (!ev) return;
  if (ev === 'found') {
    audio.found(state.streak);
  } else if (ev === 'wrong') {
    audio.wrong();
  } else if (ev === 'hint') {
    audio.hint();
  } else if (ev === 'complete') {
    audio.complete();
  } else if (ev === 'failed') {
    audio.failed();
  } else if (ev === 'tick') {
    audio.tick();
  }
}

if (!shotParam) {
  requestAnimationFrame(loop);
}
