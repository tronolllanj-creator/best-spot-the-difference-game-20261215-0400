import { startLevel } from './world.js';
import { LEVELS } from './scenes.js';

export function stageShot(state, shot, rng) {
  if (shot === 'screen') {
    return { screen: shot };
  }
  
  if (shot === 'play') {
    startLevel(state, 0);
    state.phase = 'play';
    state.found[0] = true;
    state.found[1] = true;
    state.found[2] = true;
    state.foundCount = 3;
    state.score = 425;
    state.streak = 3;
    state.bestStreak = 3;
    state.hearts = 5;
    state.hints = 3;
    state.timeLeft = 161;
    state.crosshair = { x: 300, y: 150, side: 'left', visible: true };
    state.message = 'Found: the missing harbor lantern';
    state.log = ['Found: the missing harbor lantern'];
    return state;
  }
  
  if (shot === 'market') {
    startLevel(state, 1);
    state.phase = 'play';
    state.found[0] = true;
    state.found[1] = true;
    state.foundCount = 2;
    state.hints = 2;
    state.hintIndex = 2;
    state.hintTime = 1.6;
    state.score = 310;
    state.streak = 1;
    state.timeLeft = 132;
    state.message = 'Hint: look inside the ring';
    state.crosshair = { x: 306, y: 174, side: 'left', visible: true };
    return state;
  }
  
  if (shot === 'oasis') {
    startLevel(state, 3);
    state.phase = 'play';
    state.found[0] = true;
    state.found[1] = true;
    state.found[2] = true;
    state.found[3] = true;
    state.found[4] = true;
    state.foundCount = 5;
    state.hearts = 4;
    state.mistakes = 1;
    state.streak = 4;
    state.score = 890;
    state.timeLeft = 98;
    state.wrongMarks = [{ x: 200, y: 200, life: 1.2 }];
    state.message = 'Not a lie - 5 seconds lost';
    state.log = ['Found: the brass sun ray'];
    return state;
  }
  
  if (shot === 'complete') {
    startLevel(state, 4);
    state.phase = 'complete';
    const diffsLength = LEVELS[4].diffs.length;
    for (let i = 0; i < diffsLength; i++) {
      state.found[i] = true;
    }
    state.foundCount = diffsLength;
    state.stars = [3, 2, 3, 2, 3];
    state.unlocked = 5;
    state.score = 2140;
    state.banner = 'PAINTING RESTORED!';
    state.bannerTime = 5;
    state.message = 'Painting restored';
    return state;
  }
  
  return state;
}
