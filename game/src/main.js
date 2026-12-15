const G = {
  canvas: null,
  ctx: null,
  screen: 'title',
  scene: SCENES[0],
  sceneIdx: 0,
  panels: null,
  found: new Set(),
  foundAt: {},
  crosses: [],
  popups: [],
  hintGlow: null,
  lens: null,
  lensKey: false,
  mouse: { x: -1, y: -1 },
  timeLeft: 90,
  hintsLeft: 3,
  score: 0,
  totalScore: 0,
  combo: 0,
  wrongStreak: 0,
  wrongClicks: 0,
  clicks: 0,
  paused: false,
  shakeUntil: 0,
  now: 0,
  lastTick: 0,
  result: null,
  buttons: [],
  unlocked: 1,
  stars: {},
  best: {},
  selectedIdx: 0,
  shotMode: false,
};

function loadProgress() {
  try {
    const raw = localStorage.getItem('twin-lanterns-progress-v1');
    if (raw === null) return;
    const p = JSON.parse(raw);
    if (typeof p.unlocked === 'number') G.unlocked = Math.max(1, Math.min(12, p.unlocked));
    if (p.stars && typeof p.stars === 'object') G.stars = p.stars;
    if (p.best && typeof p.best === 'object') G.best = p.best;
  } catch (e) {
    G.unlocked = 1;
    G.stars = {};
    G.best = {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem('twin-lanterns-progress-v1', JSON.stringify({ unlocked: G.unlocked, stars: G.stars, best: G.best }));
  } catch (e) {
  }
}

function startScene(idx) {
  G.sceneIdx = idx;
  G.scene = SCENES[idx];
  G.panels = paintPanels(G.scene);
  G.found = new Set();
  G.foundAt = {};
  G.crosses = [];
  G.popups = [];
  G.hintGlow = null;
  G.lens = null;
  G.timeLeft = G.scene.time;
  G.hintsLeft = G.scene.chapter === 1 ? 3 : 2;
  G.score = 0;
  G.combo = 0;
  G.wrongStreak = 0;
  G.wrongClicks = 0;
  G.clicks = 0;
  G.paused = false;
  G.shakeUntil = 0;
  G.result = null;
  G.screen = 'play';
}

function finishScene(won) {
  const scene = G.scene;
  const timeUsed = Math.round(scene.time - G.timeLeft);
  const totalClicks = G.clicks;
  const accuracy = totalClicks === 0 ? 100 : Math.round((G.found.size / totalClicks) * 100);
  const hintsUsed = (scene.chapter === 1 ? 3 : 2) - G.hintsLeft;
  let stars = 0;
  if (won) {
    stars = 1;
    if (timeUsed <= scene.par) stars += 1;
    if (accuracy >= 90 && hintsUsed === 0) stars += 1;
    if (stars > 3) stars = 3;
    if (G.best[scene.id] === undefined || timeUsed < G.best[scene.id]) G.best[scene.id] = timeUsed;
    if ((G.stars[scene.id] || 0) < stars) G.stars[scene.id] = stars;
    if (scene.id < 12 && G.unlocked < scene.id + 1) G.unlocked = scene.id + 1;
    G.totalScore += G.score;
    saveProgress();
  }
  G.result = {
    won: won,
    stars: stars,
    timeUsed: timeUsed,
    found: G.found.size,
    accuracy: accuracy,
    hintsUsed: hintsUsed,
    score: G.score,
    confetti: won ? makeConfetti(scene.id * 31 + 7) : null,
    confettiT: 0,
  };
  G.screen = 'results';
  if (won) playWin();
}

function useHint() {
  if (G.screen !== 'play' || G.paused) return;
  if (G.hintsLeft <= 0) return;
  const remaining = [];
  for (let i = 0; i < G.scene.diffs.length; i++) {
    if (!G.found.has(i)) remaining.push(i);
  }
  if (remaining.length === 0) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  G.hintGlow = { diff: pick, at: G.now };
  G.hintsLeft -= 1;
  G.score = Math.max(0, G.score - 50);
  playHint();
}

function hitButton(x, y) {
  for (let i = 0; i < G.buttons.length; i++) {
    const b = G.buttons[i];
    if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) return b.id;
  }
  return null;
}

function onTap(x, y) {
  ensureAudio();
  const btn = hitButton(x, y);
  if (btn !== null) {
    handleButton(btn);
    return;
  }
  if (G.screen === 'title') return;
  if (G.screen === 'results') return;
  if (G.screen !== 'play' || G.paused) return;
  const hit = panelOfPoint(x, y);
  if (hit === null) return;
  G.clicks += 1;
  let foundIdx = -1;
  for (let i = 0; i < G.scene.diffs.length; i++) {
    if (G.found.has(i)) continue;
    const d = G.scene.diffs[i];
    const dx = hit.px - d.x;
    const dy = hit.py - d.y;
    if (dx * dx + dy * dy <= (d.r + 10) * (d.r + 10)) {
      foundIdx = i;
      break;
    }
  }
  if (foundIdx >= 0) {
    const d = G.scene.diffs[foundIdx];
    G.found.add(foundIdx);
    G.foundAt[foundIdx] = G.now;
    G.combo += 1;
    G.wrongStreak = 0;
    const gain = 100 + (G.combo - 1) * 10;
    G.score += gain;
    G.popups.push({ x: x, y: y, text: '+' + gain, at: G.now });
    const last = G.found.size === G.scene.diffs.length;
    playChime(last);
    if (last) finishScene(true);
  } else {
    G.wrongClicks += 1;
    G.combo = 0;
    G.wrongStreak += 1;
    G.timeLeft = Math.max(0, G.timeLeft - 3);
    G.crosses.push({ x: hit.px, y: hit.py, side: hit.side, at: G.now });
    playWrong();
    if (G.wrongStreak >= 3) {
      G.shakeUntil = G.now + 400;
      G.wrongStreak = 0;
    }
    if (G.timeLeft <= 0) finishScene(false);
  }
}

function handleButton(id) {
  playClick();
  if (id === 'hint') {
    useHint();
    return;
  }
  if (id === 'mute') {
    toggleMute();
    return;
  }
  if (id === 'pause') {
    G.paused = true;
    return;
  }
  if (id === 'resume') {
    G.paused = false;
    return;
  }
  if (id === 'restart' || id === 'retry') {
    startScene(G.sceneIdx);
    return;
  }
  if (id === 'quit') {
    G.screen = 'title';
    G.paused = false;
    return;
  }
  if (id === 'next') {
    startScene(Math.min(11, G.sceneIdx + 1));
    return;
  }
  if (id.indexOf('scene-') === 0) {
    const n = parseInt(id.slice(6), 10);
    if (!isNaN(n) && n >= 1 && n <= 12 && n <= G.unlocked) startScene(n - 1);
    return;
  }
}

function onKey(code, down) {
  if (code === 'KeyL') {
    G.lensKey = down;
    if (down && G.mouse.x >= 0) G.lens = { x: G.mouse.x, y: G.mouse.y };
    if (!down && !G.lensMouse) G.lens = null;
    return;
  }
  if (!down) return;
  if (code === 'KeyM') {
    toggleMute();
    return;
  }
  if (code === 'KeyH') {
    useHint();
    return;
  }
  if (code === 'KeyR') {
    if (G.screen === 'play') startScene(G.sceneIdx);
    return;
  }
  if (code === 'KeyP' || code === 'Escape') {
    if (G.screen === 'play') G.paused = !G.paused;
    return;
  }
  if (code === 'Enter') {
    ensureAudio();
    if (G.screen === 'title') {
      const idx = Math.min(G.selectedIdx, G.unlocked - 1);
      startScene(idx);
    } else if (G.screen === 'results') {
      if (G.result.won && G.scene.id < 12) startScene(G.sceneIdx + 1);
      else startScene(G.sceneIdx);
    }
    return;
  }
  if (G.screen === 'title') {
    if (code === 'ArrowRight' || code === 'ArrowDown') {
      G.selectedIdx = Math.min(G.unlocked - 1, G.selectedIdx + 1);
    }
    if (code === 'ArrowLeft' || code === 'ArrowUp') {
      G.selectedIdx = Math.max(0, G.selectedIdx - 1);
    }
  }
}

function render() {
  const g = G.ctx;
  g.clearRect(0, 0, 1280, 720);
  if (G.screen === 'title') {
    drawTitle(g, G);
    return;
  }
  if (G.screen === 'results' && G.result !== null) {
    drawResults(g, G);
    return;
  }
  drawHUD(g, G);
  drawPanels(g, G);
  drawLens(g, G);
  if (G.paused) drawPause(g, G);
}

function tick(t) {
  const dt = G.lastTick === 0 ? 0.016 : Math.min(0.1, (t - G.lastTick) / 1000);
  G.lastTick = t;
  if (!G.shotMode) G.now = t;
  if (G.screen === 'play' && !G.paused && !G.shotMode) {
    G.timeLeft -= dt;
    if (G.timeLeft <= 0) {
      G.timeLeft = 0;
      finishScene(false);
    }
  }
  if (G.screen === 'results' && G.result !== null && G.result.confetti !== null && !G.shotMode) {
    G.result.confettiT += dt;
  }
  G.crosses = G.crosses.filter(function (c) { return (G.now - c.at) / 1400 < 1; });
  G.popups = G.popups.filter(function (p) { return (G.now - p.at) / 900 < 1; });
  render();
  requestAnimationFrame(tick);
}

function boot() {
  G.canvas = document.getElementById('game');
  G.ctx = G.canvas.getContext('2d');
  loadProgress();
  G.panels = paintPanels(G.scene);
  G.lensMouse = false;
  bindInput(G.canvas, {
    onTap: onTap,
    onMove: function (x, y) {
      G.mouse.x = x;
      G.mouse.y = y;
      if (G.lensKey || G.lensMouse) G.lens = { x: x, y: y };
    },
    onLensStart: function (x, y) {
      G.lensMouse = true;
      G.lens = { x: x, y: y };
    },
    onLensEnd: function () {
      G.lensMouse = false;
      if (!G.lensKey) G.lens = null;
    },
    onKey: onKey,
  });
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot !== null) applyShot(G, shot);
  window.__game = G;
  requestAnimationFrame(tick);
}

document.addEventListener('DOMContentLoaded', boot);
