function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ':' + (r < 10 ? '0' : '') + r;
}

function drawButton(g, b, active) {
  g.fillStyle = active ? '#ffd24a' : '#2c3355';
  rr(g, b.x, b.y, b.w, b.h, 8);
  g.fill();
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 2;
  rr(g, b.x, b.y, b.w, b.h, 8);
  g.stroke();
  g.fillStyle = active ? '#1d2440' : '#f2ead8';
  g.font = 'bold 17px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);
}

function drawHUD(g, G) {
  const scene = G.scene;
  g.fillStyle = '#141a38';
  g.fillRect(0, 0, 1280, 100);
  g.fillStyle = '#c98a2e';
  g.fillRect(0, 100, 1280, 3);
  g.textBaseline = 'alphabetic';
  g.textAlign = 'left';
  g.fillStyle = '#f2ead8';
  g.font = 'bold 26px Georgia, serif';
  g.fillText(scene.name, 32, 42);
  g.fillStyle = '#8fd0c0';
  g.font = '16px Georgia, serif';
  g.fillText('Chapter ' + scene.chapter + ' · ' + scene.chapterName + ' · Scene ' + scene.id + ' of 12', 32, 68);
  const found = G.found.size;
  const total = scene.diffs.length;
  g.textAlign = 'center';
  g.fillStyle = '#ffd24a';
  g.font = 'bold 46px Georgia, serif';
  g.fillText(found + ' of ' + total + ' found', 640, 56);
  g.fillStyle = '#8a93a8';
  g.font = '13px Georgia, serif';
  g.fillText('DIFFERENCES', 640, 78);
  const low = G.timeLeft < 15;
  g.textAlign = 'right';
  g.fillStyle = low ? '#ff6a5e' : '#f2ead8';
  g.font = 'bold 34px Georgia, serif';
  g.fillText(fmtTime(G.timeLeft), 1000, 44);
  g.fillStyle = '#2c3355';
  g.fillRect(880, 56, 120, 10);
  g.fillStyle = low ? '#ff6a5e' : '#ffd24a';
  const frac = Math.max(0, Math.min(1, G.timeLeft / scene.time));
  g.fillRect(880, 56, 120 * frac, 10);
  g.fillStyle = '#8a93a8';
  g.font = '13px Georgia, serif';
  g.fillText('LANTERN TIME', 1000, 84);
  G.buttons = [];
  const hintBtn = { id: 'hint', x: 1010, y: 18, w: 118, h: 40, label: 'HINT (' + G.hintsLeft + ')' };
  const muteBtn = { id: 'mute', x: 1136, y: 18, w: 64, h: 40, label: isMuted() ? 'MUTE' : 'SOUND' };
  const pauseBtn = { id: 'pause', x: 1208, y: 18, w: 52, h: 40, label: 'II' };
  G.buttons.push(hintBtn, muteBtn, pauseBtn);
  drawButton(g, hintBtn, false);
  drawButton(g, muteBtn, false);
  drawButton(g, pauseBtn, false);
  g.textAlign = 'left';
  g.fillStyle = '#8a93a8';
  g.font = '15px Georgia, serif';
  g.fillText('Score ' + G.score + '   Combo x' + G.combo, 32, 640);
  g.textAlign = 'center';
  g.fillStyle = '#c9b896';
  g.font = '15px Georgia, serif';
  g.fillText('Click a difference to ring it  ·  H hint  ·  hold L or right mouse for the lens  ·  P pause  ·  R restart  ·  M mute', 640, 640);
  g.textAlign = 'right';
  g.fillStyle = '#8fd0c0';
  g.fillText('Best ' + (G.best[scene.id] !== undefined ? fmtTime(G.best[scene.id]) : '--:--'), 1248, 640);
  g.textAlign = 'left';
}

function drawTitle(g, G) {
  const grad = g.createLinearGradient(0, 0, 0, 720);
  grad.addColorStop(0, '#141a38');
  grad.addColorStop(1, '#2c2140');
  g.fillStyle = grad;
  g.fillRect(0, 0, 1280, 720);
  const rnd = mulberry(7);
  g.fillStyle = '#ffe9a8';
  for (let i = 0; i < 60; i++) {
    g.globalAlpha = 0.3 + rnd() * 0.6;
    g.fillRect(rnd() * 1280, rnd() * 300, 2, 2);
  }
  g.globalAlpha = 1;
  lantern(g, 120, 150, 34, '#e8542e', true);
  lantern(g, 1160, 150, 34, '#e8542e', true);
  lantern(g, 640, 58, 24, '#e8542e', true);
  g.textAlign = 'center';
  g.fillStyle = '#ffd24a';
  g.font = 'bold 58px Georgia, serif';
  g.fillText('Twin Lanterns of Willow Market', 640, 150);
  g.fillStyle = '#f2ead8';
  g.font = '22px Georgia, serif';
  g.fillText('Find every difference before the lanterns burn down.', 640, 192);
  g.fillStyle = '#8fd0c0';
  g.font = '17px Georgia, serif';
  g.fillText('Click a difference to ring it in gold  ·  H hint  ·  hold L for the lens  ·  P pause  ·  M mute', 640, 224);
  g.fillStyle = '#c9b896';
  g.font = 'bold 18px Georgia, serif';
  g.fillText('Press Enter to play, or pick a scene', 640, 258);
  G.buttons = [];
  for (let i = 0; i < SCENES.length; i++) {
    const s = SCENES[i];
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 40 + col * 300;
    const y = 288 + row * 128;
    const unlocked = s.id <= G.unlocked;
    const stars = G.stars[s.id] || 0;
    g.fillStyle = unlocked ? '#232a4d' : '#1a1d2e';
    rr(g, x, y, 280, 108, 10);
    g.fill();
    g.strokeStyle = unlocked ? '#c98a2e' : '#3a3f55';
    g.lineWidth = 2;
    rr(g, x, y, 280, 108, 10);
    g.stroke();
    g.textAlign = 'left';
    g.fillStyle = unlocked ? '#f2ead8' : '#5a5f75';
    g.font = 'bold 19px Georgia, serif';
    g.fillText(s.id + '. ' + s.name, x + 14, y + 32);
    g.fillStyle = unlocked ? '#8fd0c0' : '#4a4f65';
    g.font = '14px Georgia, serif';
    g.fillText('Ch ' + s.chapter + ' · ' + s.diffs.length + ' differences · ' + fmtTime(s.time), x + 14, y + 58);
    g.font = '22px Georgia, serif';
    let starText = '';
    for (let k = 0; k < 3; k++) starText += k < stars ? '★' : '☆';
    g.fillStyle = unlocked ? '#ffd24a' : '#4a4f65';
    g.fillText(unlocked ? starText : 'locked', x + 14, y + 88);
    if (unlocked) G.buttons.push({ id: 'scene-' + s.id, x: x, y: y, w: 280, h: 108, label: '' });
  }
  g.textAlign = 'center';
  g.fillStyle = '#8a93a8';
  g.font = '14px Georgia, serif';
  g.fillText('A night-market spot-the-difference hunt · twelve scenes in three chapters · all art drawn in code', 640, 700);
}

function drawPause(g, G) {
  g.fillStyle = 'rgba(10, 12, 30, 0.72)';
  g.fillRect(0, 0, 1280, 720);
  g.fillStyle = '#232a4d';
  rr(g, 410, 150, 460, 380, 14);
  g.fill();
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 3;
  rr(g, 410, 150, 460, 380, 14);
  g.stroke();
  g.textAlign = 'center';
  g.fillStyle = '#ffd24a';
  g.font = 'bold 40px Georgia, serif';
  g.fillText('Paused', 640, 220);
  g.fillStyle = '#f2ead8';
  g.font = '19px Georgia, serif';
  g.fillText('Click a difference to ring it in gold', 640, 272);
  g.fillText('H hint  ·  hold L or right mouse for the lens', 640, 304);
  g.fillText('R restart scene  ·  M mute  ·  P resume', 640, 336);
  g.fillText('Wrong clicks cost 3 seconds and break the combo', 640, 368);
  G.buttons = [];
  const resumeBtn = { id: 'resume', x: 450, y: 410, w: 130, h: 46, label: 'Resume' };
  const restartBtn = { id: 'restart', x: 590, y: 410, w: 130, h: 46, label: 'Restart' };
  const quitBtn = { id: 'quit', x: 730, y: 410, w: 130, h: 46, label: 'Scenes' };
  G.buttons.push(resumeBtn, restartBtn, quitBtn);
  drawButton(g, resumeBtn, true);
  drawButton(g, restartBtn, false);
  drawButton(g, quitBtn, false);
}

function drawResults(g, G) {
  drawPanels(g, G);
  drawLens(g, G);
  g.fillStyle = 'rgba(10, 12, 30, 0.66)';
  g.fillRect(0, 0, 1280, 720);
  if (G.result.confetti) drawConfetti(g, G.result.confetti, G.result.confettiT);
  g.fillStyle = '#232a4d';
  rr(g, 360, 110, 560, 470, 14);
  g.fill();
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 3;
  rr(g, 360, 110, 560, 470, 14);
  g.stroke();
  g.textAlign = 'center';
  const won = G.result.won;
  g.fillStyle = won ? '#ffd24a' : '#ff6a5e';
  g.font = 'bold 38px Georgia, serif';
  g.fillText(won ? 'Scene Complete' : "Time's Up", 640, 172);
  g.fillStyle = '#f2ead8';
  g.font = '20px Georgia, serif';
  g.fillText(G.scene.name, 640, 206);
  g.font = '34px Georgia, serif';
  let starText = '';
  for (let k = 0; k < 3; k++) starText += k < G.result.stars ? '★' : '☆';
  g.fillStyle = '#ffd24a';
  g.fillText(starText, 640, 258);
  g.fillStyle = '#f2ead8';
  g.font = '20px Georgia, serif';
  g.fillText('Time  ' + fmtTime(G.result.timeUsed) + '   ·   Found ' + G.result.found + ' of ' + G.scene.diffs.length, 640, 308);
  g.fillText('Accuracy  ' + G.result.accuracy + '%   ·   Hints used ' + G.result.hintsUsed, 640, 342);
  g.fillText('Score  ' + G.result.score, 640, 376);
  if (!won) {
    g.fillStyle = '#ff9a8e';
    g.font = '17px Georgia, serif';
    g.fillText('The lanterns burned down — try again.', 640, 408);
  }
  G.buttons = [];
  if (won && G.scene.id < 12) {
    const nextBtn = { id: 'next', x: 430, y: 470, w: 150, h: 48, label: 'Next Scene' };
    const retryBtn = { id: 'retry', x: 595, y: 470, w: 120, h: 48, label: 'Replay' };
    const selBtn = { id: 'quit', x: 730, y: 470, w: 130, h: 48, label: 'Scenes' };
    G.buttons.push(nextBtn, retryBtn, selBtn);
    drawButton(g, nextBtn, true);
    drawButton(g, retryBtn, false);
    drawButton(g, selBtn, false);
  } else {
    const retryBtn = { id: 'retry', x: 470, y: 470, w: 130, h: 48, label: won ? 'Replay' : 'Retry' };
    const selBtn = { id: 'quit', x: 615, y: 470, w: 150, h: 48, label: 'Scenes' };
    G.buttons.push(retryBtn, selBtn);
    drawButton(g, retryBtn, true);
    drawButton(g, selBtn, false);
  }
}
