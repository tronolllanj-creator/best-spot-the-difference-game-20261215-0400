import { LEVELS, levelByIndex } from './scenes.js';

export function createWorld(rng, seed) { // hearts, hints, streak and countdown live here
  return {
    phase: 'title',
    levelIndex: 0,
    found: [],
    foundCount: 0,
    mistakes: 0,
    hearts: 5,
    hints: 3,
    hintIndex: -1,
    hintTime: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    timeLeft: 0,
    message: '',
    log: [],
    floaters: [],
    wrongMarks: [],
    crosshair: { x: 306, y: 174, side: 'right', visible: false },
    banner: '',
    bannerTime: 0,
    stars: [0, 0, 0, 0, 0],
    unlocked: 1,
    shake: 0,
    time: 0,
    rng,
    seed
  };
}

export function startLevel(state, idx) {
  const level = levelByIndex(idx);
  state.levelIndex = idx;
  state.found = new Array(level.diffs.length).fill(false);
  state.foundCount = 0;
  state.mistakes = 0;
  state.hearts = 5;
  state.hints = 3;
  state.hintIndex = -1;
  state.hintTime = 0;
  state.streak = 0;
  state.timeLeft = level.time;
  state.message = 'Spot ' + level.diffs.length + ' lies in ' + level.name;
  state.log = [];
  state.floaters = [];
  state.wrongMarks = [];
  state.banner = '';
  state.bannerTime = 0;
  state.shake = 0;
  state.phase = 'play';
}

export function remaining(state) {
  const level = levelByIndex(state.levelIndex);
  return level.diffs.length - state.foundCount;
}

export function clickPanel(state, side, x, y) {
  if (state.phase !== 'play') return [];
  const level = levelByIndex(state.levelIndex);
  let closestIdx = -1;
  let closestDist = 999999;

  for (let i = 0; i < level.diffs.length; i++) {
    if (state.found[i]) continue;
    const diff = level.diffs[i];
    const dx = diff.x - x;
    const dy = diff.y - y;
    const dist = dx * dx + dy * dy;
    const threshold = diff.r + 10;
    if (dist <= threshold * threshold && dist < closestDist) {
      closestDist = dist;
      closestIdx = i;
    }
  }

  if (closestIdx !== -1) {
    state.found[closestIdx] = true;
    state.foundCount++;
    state.streak++;
    if (state.streak > state.bestStreak) {
      state.bestStreak = state.streak;
    }
    const bonus = 100 + state.streak * 25;
    state.score += bonus;
    const diff = level.diffs[closestIdx];
    const msg = 'Found: ' + diff.label;
    state.message = msg;
    state.log.push(msg);
    state.floaters.push({
      x: diff.x,
      y: diff.y,
      side,
      text: '+' + bonus,
      color: '#4ade80',
      life: 1.0
    });

    if (state.foundCount === level.diffs.length) {
      state.phase = 'complete';
      let starCount = 1;
      const timeRatio = state.timeLeft / level.time;
      if (state.mistakes === 0 && state.hints === 3 && timeRatio > 0.4) {
        starCount = 3;
      } else if (state.mistakes + (3 - state.hints) <= 2) {
        starCount = 2;
      }
      state.stars[state.levelIndex] = Math.max(state.stars[state.levelIndex], starCount);
      const timeBonus = Math.floor(state.timeLeft) * 10;
      state.score += timeBonus;
      state.unlocked = Math.max(state.unlocked, state.levelIndex + 2);
      if (state.unlocked > 5) state.unlocked = 5;
      state.banner = 'PAINTING RESTORED!';
      state.bannerTime = 5.0;
      return ['found', 'complete'];
    }
    return ['found'];
  } else {
    state.mistakes++;
    state.hearts--;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ x, y, life: 1.2 });
    state.shake = 0.35;
    state.message = 'Not a lie - 5 seconds lost';
    if (state.hearts <= 0) {
      state.phase = 'failed';
      state.banner = 'THE FORGER WINS';
      state.bannerTime = 5.0;
      return ['wrong', 'failed'];
    }
    return ['wrong'];
  }
}

export function useHint(state) {
  if (state.hints <= 0 || state.phase !== 'play') return [];
  const level = levelByIndex(state.levelIndex);
  let unfoundList = [];
  for (let i = 0; i < level.diffs.length; i++) {
    if (!state.found[i]) unfoundList.push(i);
  }
  if (unfoundList.length === 0) return [];

  let targetIdx = unfoundList[0];
  if (state.rng && typeof state.rng.pick === 'function') {
    targetIdx = state.rng.pick(unfoundList);
  }

  state.hintIndex = targetIdx;
  state.hintTime = 2.0;
  state.hints--;
  state.score = Math.max(0, state.score - 150);
  state.message = 'Hint: look inside the ring';
  return ['hint'];
}

export function step(state, dt) {
  state.time += dt;
  if (state.shake > 0) {
    state.shake = Math.max(0, state.shake - dt);
  }
  if (state.bannerTime > 0) {
    state.bannerTime = Math.max(0, state.bannerTime - dt);
  }
  if (state.hintTime > 0) {
    state.hintTime -= dt;
    if (state.hintTime <= 0) {
      state.hintIndex = -1;
    }
  }

  for (let i = state.floaters.length - 1; i >= 0; i--) {
    const f = state.floaters[i];
    f.y -= dt * 30;
    f.life -= dt;
    if (f.life <= 0) {
      state.floaters.splice(i, 1);
    }
  }

  for (let i = state.wrongMarks.length - 1; i >= 0; i--) {
    const w = state.wrongMarks[i];
    w.life -= dt;
    if (w.life <= 0) {
      state.wrongMarks.splice(i, 1);
    }
  }

  if (state.phase === 'play') {
    const prevTime = state.timeLeft;
    state.timeLeft -= dt;
    if (Math.floor(prevTime) !== Math.floor(state.timeLeft) && state.timeLeft <= 11 && state.timeLeft > 0) {
      // Tick event can be handled by caller based on tick
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.phase = 'failed';
      state.banner = 'THE FORGER WINS';
      state.bannerTime = 5.0;
    }
  }
}
