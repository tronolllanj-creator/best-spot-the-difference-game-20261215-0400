export function createAudio() { // found-chime pitch climbs with the streak
  let ctx = null;
  let master = null;
  let muted = false;

  function init() {
    if (ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(ctx.destination);
  }

  function unlock() {
    init();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
  }

  function setMuted(m) {
    muted = m;
    if (master && ctx) {
      master.gain.value = muted ? 0 : 0.22;
    }
  }

  function playTone(freq, type, start, duration, gainVal = 0.1, endFreq = null) {
    if (muted || !ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + start + duration);
      }
      gain.gain.setValueAtTime(gainVal, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + duration);
      osc.connect(gain);
      gain.connect(master);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + duration);
    } catch (e) {}
  }

  function found(streak) {
    init();
    const base = 440 * Math.pow(2, (streak - 1) / 12);
    playTone(base, 'triangle', 0, 0.12, 0.15);
    playTone(base * 1.25, 'triangle', 0.08, 0.18, 0.15);
    playTone(base * 1.5, 'sine', 0.15, 0.25, 0.2);
  }

  function wrong() {
    init();
    playTone(130, 'sawtooth', 0, 0.25, 0.2, 90);
    playTone(95, 'sawtooth', 0.05, 0.3, 0.15, 60);
  }

  function hint() {
    init.call(this);
    [523, 659, 784, 1046].forEach((f, i) => {
      playTone(f, 'sine', i * 0.06, 0.15, 0.08);
    });
  }

  function complete() {
    init();
    const notes = [261, 329, 392, 523, 392, 523, 659];
    const times = [0, 0.15, 0.3, 0.45, 0.65, 0.8, 0.95];
    const durs =  [0.15, 0.15, 0.15, 0.2, 0.15, 0.15, 0.5];
    notes.forEach((n, i) => {
      playTone(n, 'triangle', times[i], durs[i], 0.18);
    });
  }

  function failed() {
    init();
    playTone(220, 'sawtooth', 0, 0.3, 0.2, 160);
    playTone(185, 'sawtooth', 0.2, 0.4, 0.2, 110);
    playTone(146, 'sawtooth', 0.4, 0.6, 0.2, 80);
  }

  function tick() {
    init();
    playTone(800, 'sine', 0, 0.03, 0.05, 400);
  }

  function click() {
    init();
    playTone(600, 'sine', 0, 0.04, 0.06, 200);
  }

  return {unlock,found,wrong,hint,complete,failed,tick,click,setMuted,muted};
}
