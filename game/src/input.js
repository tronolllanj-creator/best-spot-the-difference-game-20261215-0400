export function createInput(canvas) { // arrows move the mirrored crosshair, Enter clicks
  let clicks = [];
  let actions = {};
  let mouse = { x: 640, y: 240 };
  let hasHover = false;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = 1280 / (rect.width || 1);
    const scaleY = 480 / (rect.height || 1);
    return {
      x: Math.max(0, Math.min(1280, (e.clientX - rect.left) * scaleX)),
      y: Math.max(0, Math.min(480, (e.clientY - rect.top) * scaleY))
    };
  };

  window.addEventListener('keydown', (e) => {
    const key = e.key;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Spacebar'].includes(key)) {
      e.preventDefault();
    }
    if (key === 'ArrowUp' || key === 'w' || key === 'W') actions['up'] = true;
    if (key === 'ArrowDown' || key === 's' || key === 'S') actions['down'] = true;
    if (key === 'ArrowLeft' || key === 'a' || key === 'A') actions['left'] = true;
    if (key === 'ArrowRight' || key === 'd' || key === 'D') actions['right'] = true;
    if (key === 'Enter' || key === ' ') actions['confirm'] = true;
    if (key === 'h' || key === 'H') actions['hint'] = true;
    if (key === 'r' || key === 'R') actions['restart'] = true;
    if (key === 'm' || key === 'M') actions['mute'] = true;
    if (key === 'n' || key === 'N') actions['next'] = true;
    if (key === 'Escape') actions['title'] = true;
    if (key >= '1' && key <= '5') actions['level' + key] = true;
  });

  canvas.addEventListener('mousemove', (e) => {
    mouse = getPos(e);
    hasHover = true;
  });

  canvas.addEventListener('mousedown', (e) => {
    const p = getPos(e);
    mouse = p;
    hasHover = true;
    clicks.push({ x: p.x, y: p.y });
  });

  canvas.addEventListener('mouseleave', () => {
    hasHover = false;
  });

  return {
    takeClicks() {
      const out = clicks;
      clicks = [];
      return out;
    },
    takeAction(name) {
      const v = !!actions[name];
      actions[name] = false;
      return v;
    },
    hover() {
      return hasHover ? { x: mouse.x, y: mouse.y } : null;
    }
  };
}
