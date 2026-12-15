const LAYOUT = {
  width: 1280,
  height: 720,
  panelLeft: { x: 32, y: 108, w: 592, h: 480 },
  panelRight: { x: 656, y: 108, w: 592, h: 480 },
  hudTop: 8,
  hudHeight: 92,
  bottomBar: 600,
};

function makePanelCanvas() {
  const c = document.createElement('canvas');
  c.width = PANEL_W;
  c.height = PANEL_H;
  return c;
}

function paintPanels(scene) {
  const left = makePanelCanvas();
  const right = makePanelCanvas();
  const gl = left.getContext('2d');
  const gr = right.getContext('2d');
  scene.draw(gl, PANEL_W, PANEL_H, 0);
  scene.draw(gr, PANEL_W, PANEL_H, 1);
  return { left: left, right: right };
}

function panelOfPoint(x, y) {
  const l = LAYOUT.panelLeft;
  const r = LAYOUT.panelRight;
  if (x >= l.x && x < l.x + l.w && y >= l.y && y < l.y + l.h) return { side: 0, px: x - l.x, py: y - l.y };
  if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return { side: 1, px: x - r.x, py: y - r.y };
  return null;
}

function drawGoldRing(g, cx, cy, r, bloom) {
  const glow = g.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.9);
  glow.addColorStop(0, 'rgba(255, 200, 80, 0.35)');
  glow.addColorStop(1, 'rgba(255, 200, 80, 0)');
  g.fillStyle = glow;
  g.fillRect(cx - r * 1.9, cy - r * 1.9, r * 3.8, r * 3.8);
  const rr2 = r * (1 + bloom * 0.35);
  g.strokeStyle = '#ffd24a';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(cx, cy, rr2, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = '#fff3c4';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(cx, cy, rr2 - 4, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = '#ffd24a';
  g.beginPath();
  g.arc(cx - rr2 * 0.7, cy - rr2 * 0.7, 4, 0, Math.PI * 2);
  g.arc(cx + rr2 * 0.7, cy - rr2 * 0.7, 4, 0, Math.PI * 2);
  g.fill();
}

function drawGreyCross(g, cx, cy, alpha) {
  g.save();
  g.globalAlpha = alpha;
  g.strokeStyle = '#9aa0b0';
  g.lineWidth = 4;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(cx - 10, cy - 10);
  g.lineTo(cx + 10, cy + 10);
  g.moveTo(cx + 10, cy - 10);
  g.lineTo(cx - 10, cy + 10);
  g.stroke();
  g.restore();
}

function drawHintGlow(g, cx, cy, r, pulse) {
  const rad = r * (1.5 + pulse * 0.35);
  const glow = g.createRadialGradient(cx, cy, r * 0.4, cx, cy, rad * 1.6);
  glow.addColorStop(0, 'rgba(140, 220, 255, 0.5)');
  glow.addColorStop(1, 'rgba(140, 220, 255, 0)');
  g.fillStyle = glow;
  g.fillRect(cx - rad * 1.6, cy - rad * 1.6, rad * 3.2, rad * 3.2);
  g.strokeStyle = 'rgba(180, 230, 255, 0.95)';
  g.lineWidth = 3;
  g.setLineDash([8, 6]);
  g.beginPath();
  g.arc(cx, cy, rad, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
}

function drawPanels(g, G) {
  const l = LAYOUT.panelLeft;
  const r = LAYOUT.panelRight;
  const shake = G.shakeUntil > G.now ? 1 : 0;
  const sx = shake ? Math.sin(G.now * 0.09) * 6 : 0;
  g.save();
  g.shadowColor = 'rgba(0, 0, 0, 0.55)';
  g.shadowBlur = 18;
  g.shadowOffsetY = 6;
  g.fillStyle = '#10142a';
  g.fillRect(l.x - 6 + sx, l.y - 6, l.w + 12, l.h + 12);
  g.fillRect(r.x - 6 - sx, r.y - 6, r.w + 12, r.h + 12);
  g.restore();
  g.drawImage(G.panels.left, l.x + sx, l.y, l.w, l.h);
  g.drawImage(G.panels.right, r.x - sx, r.y, r.w, r.h);
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 3;
  g.strokeRect(l.x + sx, l.y, l.w, l.h);
  g.strokeRect(r.x - sx, r.y, r.w, l.h);
  const scene = G.scene;
  for (let i = 0; i < scene.diffs.length; i++) {
    if (!G.found.has(i)) continue;
    const d = scene.diffs[i];
    const bloom = Math.max(0, 1 - (G.now - (G.foundAt[i] || 0)) / 500);
    drawGoldRing(g, l.x + sx + d.x, l.y + d.y, d.r + 6, bloom);
    drawGoldRing(g, r.x - sx + d.x, r.y + d.y, d.r + 6, bloom);
  }
  for (let i = 0; i < G.crosses.length; i++) {
    const c = G.crosses[i];
    const age = (G.now - c.at) / 1400;
    if (age >= 1) continue;
    const px = c.side === 0 ? l.x + sx + c.x : r.x - sx + c.x;
    const py = LAYOUT.panelLeft.y + c.y;
    drawGreyCross(g, px, py, 0.75 * (1 - age));
  }
  if (G.hintGlow !== null) {
    const d = scene.diffs[G.hintGlow.diff];
    const age = (G.now - G.hintGlow.at) / 2600;
    if (age < 1) {
      const pulse = 0.5 + 0.5 * Math.sin(G.now * 0.012);
      const fade = age > 0.7 ? 1 - (age - 0.7) / 0.3 : 1;
      g.save();
      g.globalAlpha = fade;
      drawHintGlow(g, l.x + sx + d.x, l.y + d.y, d.r + 8, pulse);
      drawHintGlow(g, r.x - sx + d.x, r.y + d.y, d.r + 8, pulse);
      g.restore();
    }
  }
  const foundCount = G.found.size;
  const total = scene.diffs.length;
  if (foundCount > 0) {
    const warm = g.createRadialGradient(640, 360, 60, 640, 360, 620);
    warm.addColorStop(0, 'rgba(255, 180, 80, ' + (0.05 + 0.16 * (foundCount / total)).toFixed(3) + ')');
    warm.addColorStop(1, 'rgba(255, 180, 80, 0)');
    g.fillStyle = warm;
    g.fillRect(0, LAYOUT.panelLeft.y, 1280, 480);
  }
  if (G.timeLeft < 15 && G.screen === 'play') {
    const dim = Math.min(0.42, (15 - G.timeLeft) / 15 * 0.42);
    g.fillStyle = 'rgba(10, 12, 34, ' + dim.toFixed(3) + ')';
    g.fillRect(l.x, l.y, l.w, l.h);
    g.fillRect(r.x, r.y, r.w, r.h);
  }
  for (let i = 0; i < G.popups.length; i++) {
    const p = G.popups[i];
    const age = (G.now - p.at) / 900;
    if (age >= 1) continue;
    g.save();
    g.globalAlpha = 1 - age;
    g.font = 'bold 24px Georgia, serif';
    g.textAlign = 'center';
    g.fillStyle = '#ffd24a';
    g.strokeStyle = 'rgba(20, 12, 4, 0.8)';
    g.lineWidth = 4;
    const py = p.y - age * 34;
    g.strokeText(p.text, p.x, py);
    g.fillText(p.text, p.x, py);
    g.restore();
  }
}

function drawLens(g, G) {
  if (G.lens === null) return;
  const hit = panelOfPoint(G.lens.x, G.lens.y);
  if (hit === null) return;
  const src = hit.side === 0 ? G.panels.left : G.panels.right;
  const zoom = 2;
  const rad = 92;
  const sx = hit.px - rad / zoom;
  const sy = hit.py - rad / zoom;
  const sw = (rad * 2) / zoom;
  g.save();
  g.beginPath();
  g.arc(G.lens.x, G.lens.y, rad, 0, Math.PI * 2);
  g.clip();
  g.drawImage(src, sx, sy, sw, sw, G.lens.x - rad, G.lens.y - rad, rad * 2, rad * 2);
  g.restore();
  g.strokeStyle = '#ffd24a';
  g.lineWidth = 4;
  g.beginPath();
  g.arc(G.lens.x, G.lens.y, rad, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = 'rgba(255, 210, 74, 0.5)';
  g.lineWidth = 10;
  g.beginPath();
  g.arc(G.lens.x, G.lens.y, rad + 5, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = 'rgba(20, 12, 4, 0.7)';
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(G.lens.x - rad, G.lens.y);
  g.lineTo(G.lens.x + rad, G.lens.y);
  g.moveTo(G.lens.x, G.lens.y - rad);
  g.lineTo(G.lens.x, G.lens.y + rad);
  g.stroke();
}

function drawConfetti(g, pieces, t) {
  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i];
    const y = (p.y + t * p.speed) % 720;
    const x = p.x + Math.sin((t + p.phase) * 2) * 14;
    g.save();
    g.translate(x, y);
    g.rotate(p.rot + t * p.spin);
    g.fillStyle = p.color;
    g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    g.restore();
  }
}

function makeConfetti(seed) {
  const rnd = mulberry(seed);
  const colors = ['#ffd24a', '#d62e34', '#2e8f86', '#e8a13c', '#7a5a9e', '#f2ead8'];
  const out = [];
  for (let i = 0; i < 130; i++) {
    out.push({
      x: rnd() * 1280,
      y: rnd() * 720 - 360,
      w: 6 + rnd() * 8,
      h: 4 + rnd() * 6,
      color: colors[Math.floor(rnd() * colors.length)],
      speed: 40 + rnd() * 70,
      rot: rnd() * Math.PI,
      spin: (rnd() - 0.5) * 3,
      phase: rnd() * Math.PI * 2,
    });
  }
  return out;
}
