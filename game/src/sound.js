let audioCtx = null;
let muted = false;

function ensureAudio() {
  if (audioCtx === null) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx !== null && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, dur, type, vol) {
  if (muted) return;
  const ctx = ensureAudio();
  if (ctx === null) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = ctx.currentTime + start;
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function playChime(final) {
  tone(880, 0, 0.28, 'sine', 0.22);
  tone(1318.5, 0.07, 0.34, 'sine', 0.18);
  if (final) {
    tone(1760, 0.16, 0.5, 'sine', 0.2);
    tone(2217, 0.24, 0.6, 'sine', 0.14);
  }
}

function playWrong() {
  tone(196, 0, 0.16, 'triangle', 0.16);
  tone(155, 0.08, 0.2, 'triangle', 0.14);
}

function playHint() {
  tone(1046.5, 0, 0.2, 'sine', 0.14);
  tone(1568, 0.1, 0.3, 'sine', 0.1);
}

function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  for (let i = 0; i < notes.length; i++) tone(notes[i], i * 0.09, 0.4, 'sine', 0.18);
}

function playClick() {
  tone(660, 0, 0.06, 'square', 0.05);
}

function toggleMute() {
  muted = !muted;
  return muted;
}

function isMuted() {
  return muted;
}
