const PANEL_W = 592;
const PANEL_H = 480;

function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rr(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function skyNight(g, W, H, top, bottom, seed) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  const rnd = mulberry(seed);
  g.fillStyle = '#ffe9a8';
  for (let i = 0; i < 46; i++) {
    const sx = rnd() * W;
    const sy = rnd() * H * 0.45;
    const s = rnd() * 1.8 + 0.6;
    g.globalAlpha = 0.35 + rnd() * 0.6;
    g.fillRect(sx, sy, s, s);
  }
  g.globalAlpha = 1;
}

function cobbles(g, W, H, y0, base, line) {
  g.fillStyle = base;
  g.fillRect(0, y0, W, H - y0);
  g.strokeStyle = line;
  g.lineWidth = 2;
  for (let y = y0 + 14; y < H; y += 22) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(W, y);
    g.stroke();
  }
  for (let x = 20; x < W; x += 46) {
    g.beginPath();
    g.moveTo(x, y0);
    g.lineTo(x - 12, H);
    g.stroke();
  }
}

function moonDisc(g, x, y, r) {
  const glow = g.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  glow.addColorStop(0, 'rgba(255, 236, 170, 0.55)');
  glow.addColorStop(1, 'rgba(255, 236, 170, 0)');
  g.fillStyle = glow;
  g.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  g.fillStyle = '#ffedb0';
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgba(214, 178, 110, 0.7)';
  g.beginPath();
  g.arc(x - r * 0.3, y - r * 0.2, r * 0.18, 0, Math.PI * 2);
  g.arc(x + r * 0.35, y + r * 0.3, r * 0.13, 0, Math.PI * 2);
  g.fill();
}

function lantern(g, x, y, s, body, tassel) {
  g.strokeStyle = '#3a2418';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(x, y - s * 1.15);
  g.lineTo(x, y - s * 0.62);
  g.stroke();
  const glow = g.createRadialGradient(x, y, s * 0.2, x, y, s * 2.1);
  glow.addColorStop(0, 'rgba(255, 190, 90, 0.5)');
  glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
  g.fillStyle = glow;
  g.fillRect(x - s * 2.1, y - s * 2.1, s * 4.2, s * 4.2);
  g.fillStyle = body;
  g.beginPath();
  g.ellipse(x, y, s * 0.62, s * 0.78, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgba(90, 30, 10, 0.55)';
  g.lineWidth = 1.5;
  for (let i = -1; i <= 1; i++) {
    g.beginPath();
    g.ellipse(x, y, s * 0.62 * Math.abs(i) * 0.55 + s * 0.1, s * 0.78, 0, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = '#c98a2e';
  g.fillRect(x - s * 0.3, y - s * 0.92, s * 0.6, s * 0.22);
  g.fillRect(x - s * 0.3, y + s * 0.7, s * 0.6, s * 0.22);
  if (tassel) {
    g.strokeStyle = '#d62e34';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x, y + s * 0.9);
    g.lineTo(x, y + s * 1.5);
    g.stroke();
    g.fillStyle = '#d62e34';
    g.beginPath();
    g.arc(x, y + s * 1.58, s * 0.14, 0, Math.PI * 2);
    g.fill();
  }
}

function awning(g, x, y, w, h, c1, c2) {
  const stripes = 6;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 === 0 ? c1 : c2;
    g.beginPath();
    g.moveTo(x + i * sw, y);
    g.lineTo(x + (i + 1) * sw, y);
    g.lineTo(x + (i + 1) * sw + 6, y + h);
    g.lineTo(x + i * sw + 6, y + h);
    g.closePath();
    g.fill();
  }
  g.fillStyle = 'rgba(0,0,0,0.18)';
  g.fillRect(x, y + h - 4, w + 6, 4);
}

function shopfront(g, x, y, w, h, wall, trim) {
  g.fillStyle = wall;
  g.fillRect(x, y, w, h);
  g.fillStyle = trim;
  g.fillRect(x, y, w, 10);
  g.fillRect(x, y + h - 10, w, 10);
  g.fillRect(x, y, 10, h);
  g.fillRect(x + w - 10, y, w, h);
}

function litWindow(g, x, y, w, h, lit, frame) {
  g.fillStyle = frame;
  g.fillRect(x - 5, y - 5, w + 10, h + 10);
  g.fillStyle = lit ? '#ffd97a' : '#1d2440';
  g.fillRect(x, y, w, h);
  if (lit) {
    const glow = g.createRadialGradient(x + w / 2, y + h / 2, 4, x + w / 2, y + h / 2, w);
    glow.addColorStop(0, 'rgba(255, 210, 110, 0.5)');
    glow.addColorStop(1, 'rgba(255, 210, 110, 0)');
    g.fillStyle = glow;
    g.fillRect(x - w * 0.6, y - h * 0.6, w * 2.2, h * 2.2);
  }
  g.strokeStyle = frame;
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(x + w / 2, y);
  g.lineTo(x + w / 2, y + h);
  g.moveTo(x, y + h / 2);
  g.lineTo(x + w, y + h / 2);
  g.stroke();
}

function signBoard(g, x, y, w, h, bg, fg, text) {
  g.fillStyle = bg;
  rr(g, x, y, w, h, 6);
  g.fill();
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 3;
  rr(g, x, y, w, h, 6);
  g.stroke();
  g.fillStyle = fg;
  g.font = 'bold ' + Math.round(h * 0.62) + 'px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, x + w / 2, y + h / 2 + 1);
}

function cat(g, x, y, s, color) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, s * 1.1, s * 0.62, 0, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.arc(x + s * 0.95, y - s * 0.55, s * 0.5, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.moveTo(x + s * 0.6, y - s * 0.9);
  g.lineTo(x + s * 0.72, y - s * 1.35);
  g.lineTo(x + s * 0.95, y - s * 0.95);
  g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(x + s * 1.05, y - s * 0.95);
  g.lineTo(x + s * 1.2, y - s * 1.38);
  g.lineTo(x + s * 1.35, y - s * 0.92);
  g.closePath();
  g.fill();
  g.strokeStyle = color;
  g.lineWidth = s * 0.22;
  g.beginPath();
  g.moveTo(x - s * 1.05, y - s * 0.1);
  g.quadraticCurveTo(x - s * 1.7, y - s * 0.9, x - s * 1.35, y - s * 1.5);
  g.stroke();
}

function fishShape(g, x, y, s, color, flip) {
  g.save();
  g.translate(x, y);
  if (flip) g.scale(-1, 1);
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(0, 0, s, s * 0.42, 0, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.moveTo(-s * 0.8, 0);
  g.lineTo(-s * 1.5, -s * 0.5);
  g.lineTo(-s * 1.5, s * 0.5);
  g.closePath();
  g.fill();
  g.fillStyle = '#1d2440';
  g.beginPath();
  g.arc(s * 0.55, -s * 0.08, s * 0.09, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function stallCounter(g, x, y, w, h) {
  g.fillStyle = '#6b4423';
  g.fillRect(x, y, w, h);
  g.fillStyle = '#8a5a30';
  g.fillRect(x, y, w, 8);
  g.fillStyle = 'rgba(0,0,0,0.25)';
  for (let i = 0; i < 4; i++) g.fillRect(x + 14 + i * (w - 28) / 4, y + 14, 3, h - 20);
}

function roofTiles(g, x, y, w, h, color) {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x - 8, y + h);
  g.lineTo(x + w / 2, y);
  g.lineTo(x + w + 8, y + h);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.3)';
  g.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    const yy = y + (h / 5) * i;
    const half = (w / 2) * (1 - i / 5);
    g.beginPath();
    g.moveTo(x + w / 2 - half, yy);
    g.lineTo(x + w / 2 + half, yy);
    g.stroke();
  }
}

function willow(g, x, y, s, leaf) {
  g.strokeStyle = '#5a3a22';
  g.lineWidth = s * 0.16;
  g.beginPath();
  g.moveTo(x, y);
  g.quadraticCurveTo(x + s * 0.2, y - s * 1.2, x - s * 0.1, y - s * 2.1);
  g.stroke();
  g.strokeStyle = leaf;
  g.lineWidth = s * 0.1;
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const bx = x - s * 0.1 + Math.sin(t * 5) * s * 0.5;
    const by = y - s * 2.1 + t * s * 1.6;
    g.beginPath();
    g.moveTo(bx, by);
    g.quadraticCurveTo(bx - s * 0.35, by + s * 0.7, bx - s * 0.15, by + s * 1.25);
    g.stroke();
    g.beginPath();
    g.moveTo(bx, by);
    g.quadraticCurveTo(bx + s * 0.4, by + s * 0.7, bx + s * 0.2, by + s * 1.2);
    g.stroke();
  }
}

function boatHull(g, x, y, w, h, color) {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + w, y);
  g.lineTo(x + w * 0.85, y + h);
  g.lineTo(x + w * 0.15, y + h);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.16)';
  g.fillRect(x + w * 0.1, y + 2, w * 0.8, 4);
}

function gull(g, x, y, s) {
  g.strokeStyle = '#f2ead8';
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(x - s, y);
  g.quadraticCurveTo(x - s * 0.4, y - s * 0.7, x, y);
  g.quadraticCurveTo(x + s * 0.4, y - s * 0.7, x + s, y);
  g.stroke();
}

function scene1(g, W, H, side) {
  skyNight(g, W, H, '#1a2340', '#2c3a5e', 11);
  moonDisc(g, 512, 62, 26);
  cobbles(g, W, H, 330, '#3d3350', '#2c2440');
  g.fillStyle = '#2c2440';
  g.fillRect(0, 300, W, 34);
  shopfront(g, 36, 150, 220, 180, '#7a4a2e', '#c98a2e');
  shopfront(g, 330, 150, 226, 180, '#5e3d55', '#c98a2e');
  awning(g, 30, 148, 232, 34, '#d62e34', '#f2ead8');
  awning(g, 324, 148, 238, 34, side === 1 ? '#2e8f86' : '#d62e34', '#f2ead8');
  litWindow(g, 80, 200, 52, 60, true, '#3a2418');
  litWindow(g, 170, 200, 52, 60, true, '#3a2418');
  litWindow(g, 380, 200, 52, 60, true, '#3a2418');
  litWindow(g, 466, 200, 52, 60, true, '#3a2418');
  signBoard(g, 96, 262, 100, 34, '#183070', '#ffd97a', '燈籠');
  g.fillStyle = '#ffd97a';
  g.beginPath();
  g.arc(150, 250, 4, 0, Math.PI * 2);
  g.arc(166, 250, 4, 0, Math.PI * 2);
  if (side === 0) {
    g.beginPath();
    g.arc(182, 250, 4, 0, Math.PI * 2);
    g.fill();
  } else {
    g.fill();
  }
  stallCounter(g, 40, 330, 212, 66);
  stallCounter(g, 334, 330, 218, 66);
  g.fillStyle = '#e8a13c';
  for (let i = 0; i < 5; i++) {
    g.beginPath();
    g.arc(66 + i * 36, 322, 11, 0, Math.PI * 2);
    g.fill();
  }
  fishShape(g, 120, 402, 16, '#c9d6e8', false);
  if (side === 1) fishShape(g, 168, 402, 14, '#e8a13c', true);
  lantern(g, 60, 130, 24, '#e8542e', true);
  lantern(g, 296, 60, 26, '#e8542e', side === 0);
  lantern(g, 530, 130, 24, '#e8542e', true);
  if (side === 1) cat(g, 470, 148, 15, '#2b2b33');
  g.fillStyle = '#2e8f86';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Lantern Stall Row', 14, 462);
}

function scene2(g, W, H, side) {
  skyNight(g, W, H, '#14213d', '#27395e', 22);
  cobbles(g, W, H, 340, '#413650', '#2e2540');
  g.fillStyle = '#2e2540';
  g.fillRect(0, 310, W, 34);
  roofTiles(g, 120, 92, 352, 62, '#3d5a4a');
  shopfront(g, 130, 150, 332, 190, '#8a5a30', '#c98a2e');
  g.fillStyle = '#5e3d2e';
  g.fillRect(236, 210, 120, 130);
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 4;
  g.strokeRect(236, 210, 120, 130);
  g.fillStyle = '#c98a2e';
  g.beginPath();
  g.arc(348, 278, 6, 0, Math.PI * 2);
  g.fill();
  if (side === 0) {
    g.strokeStyle = '#c98a2e';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(348, 278, 11, 0, Math.PI * 2);
    g.stroke();
  }
  litWindow(g, 158, 190, 56, 66, side === 0, '#3a2418');
  litWindow(g, 378, 190, 56, 66, true, '#3a2418');
  signBoard(g, 216, 158, 160, 40, side === 1 ? '#183070' : '#7a1f24', '#ffd97a', '茶館');
  lantern(g, 150, 130, 22, '#e8542e', true);
  lantern(g, 442, 130, 22, '#e8542e', side === 0);
  g.fillStyle = '#b8c4d6';
  g.beginPath();
  g.ellipse(180, 372, 26, 10, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#2e8f86';
  g.beginPath();
  g.ellipse(180, 360, 14, 12, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#2e8f86';
  g.beginPath();
  g.moveTo(194, 356);
  g.quadraticCurveTo(214, 352, 210, 366);
  g.lineTo(196, 368);
  g.closePath();
  g.fill();
  if (side === 1) {
    g.fillStyle = '#b8c4d6';
    g.beginPath();
    g.ellipse(420, 372, 22, 9, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#d62e34';
    g.beginPath();
    g.ellipse(420, 361, 12, 10, 0, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#2e8f86';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Teahouse Front', 14, 462);
}

function scene3(g, W, H, side) {
  skyNight(g, W, H, '#16233f', '#2b3c5e', 33);
  cobbles(g, W, H, 330, '#3a3348', '#2a2438');
  shopfront(g, 40, 140, 512, 190, '#4a5a6b', '#c98a2e');
  awning(g, 34, 138, 524, 32, '#2e6b8f', '#f2ead8');
  g.fillStyle = '#8a5a30';
  g.fillRect(40, 300, 512, 30);
  stallCounter(g, 56, 330, 480, 66);
  for (let i = 0; i < 6; i++) {
    const fx = 92 + i * 74;
    g.strokeStyle = '#3a2418';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(fx, 176);
    g.lineTo(fx, 210);
    g.stroke();
    if (side === 1 && i === 3) continue;
    fishShape(g, fx, 226, 15, i % 2 === 0 ? '#c9d6e8' : '#e8a13c', i % 2 === 0);
  }
  signBoard(g, 236, 252, 120, 36, side === 1 ? '#7a1f24' : '#183070', '#ffd97a', '鮮魚');
  g.fillStyle = '#ffd97a';
  g.font = 'bold 20px Georgia, serif';
  g.textAlign = 'center';
  g.fillText(side === 1 ? '6' : '5', 296, 340);
  if (side === 0) {
    g.fillStyle = '#7a7f8c';
    g.beginPath();
    g.ellipse(110, 420, 30, 14, 0, 0, Math.PI);
    g.fill();
    g.fillRect(80, 420, 60, 8);
  }
  if (side === 1) {
    g.fillStyle = '#d62e34';
    g.beginPath();
    g.arc(470, 420, 14, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#d62e34';
    g.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.moveTo(470 + Math.cos(i * 1.6) * 12, 420 + Math.sin(i * 1.6) * 12);
      g.lineTo(470 + Math.cos(i * 1.6) * 20, 420 + Math.sin(i * 1.6) * 20);
      g.stroke();
    }
  }
  lantern(g, 70, 120, 22, '#e8542e', true);
  lantern(g, 522, 120, 22, '#e8542e', true);
  g.fillStyle = '#2e8f86';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText("Fishmonger's Row", 14, 462);
}

function scene4(g, W, H, side) {
  skyNight(g, W, H, '#182242', '#31456b', 44);
  moonDisc(g, 90, 70, 30);
  g.fillStyle = '#22355c';
  g.fillRect(0, 330, W, 150);
  g.strokeStyle = 'rgba(255, 237, 176, 0.35)';
  g.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    g.beginPath();
    g.moveTo(60 + i * 110, 360 + i * 18);
    g.lineTo(200 + i * 70, 360 + i * 18);
    g.stroke();
  }
  if (side === 1) {
    g.fillStyle = '#8a93a8';
    g.beginPath();
    g.ellipse(430, 420, 22, 10, 0, 0, Math.PI * 2);
    g.fill();
  }
  willow(g, 470, 330, 60, '#4a7a4a');
  willow(g, 90, 330, 44, '#4a7a4a');
  g.fillStyle = '#7a4a2e';
  g.beginPath();
  g.moveTo(150, 330);
  g.quadraticCurveTo(296, 250, 442, 330);
  g.lineTo(442, 352);
  g.quadraticCurveTo(296, 272, 150, 352);
  g.closePath();
  g.fill();
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(150, 330);
  g.quadraticCurveTo(296, 250, 442, 330);
  g.stroke();
  for (let i = 0; i < 7; i++) {
    if (side === 1 && i === 3) continue;
    const t = i / 6;
    const bx = 150 + t * 292;
    const by = 330 - Math.sin(t * Math.PI) * 80;
    g.beginPath();
    g.moveTo(bx, by);
    g.lineTo(bx, by + 20);
    g.stroke();
  }
  if (side === 1) {
    g.fillStyle = 'rgba(214, 178, 110, 0.8)';
    g.beginPath();
    g.arc(102, 58, 6, 0, Math.PI * 2);
    g.fill();
  }
  lantern(g, 168, 268, 20, '#e8542e', true);
  lantern(g, 424, 268, 20, '#e8542e', side === 0);
  gull(g, 300, 90, 12);
  if (side === 1) gull(g, 360, 70, 10);
  g.fillStyle = '#2e8f86';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Willow Bridge', 14, 462);
}

function scene5(g, W, H, side) {
  g.fillStyle = '#2c3a34';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#3d4a3a';
  g.fillRect(0, 330, W, 150);
  g.fillStyle = '#6b4423';
  g.fillRect(0, 0, W, 26);
  g.fillStyle = '#8a5a30';
  for (let x = 0; x < W; x += 74) g.fillRect(x, 0, 10, 26);
  g.fillStyle = '#f2ead8';
  g.fillRect(40, 60, 150, 190);
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 5;
  g.strokeRect(40, 60, 150, 190);
  g.fillStyle = '#2e8f86';
  g.beginPath();
  g.moveTo(115, 90);
  g.lineTo(115, 220);
  g.lineWidth = 8;
  g.strokeStyle = '#2e8f86';
  g.stroke();
  if (side === 0) {
    g.fillStyle = '#d62e34';
    g.beginPath();
    g.arc(115, 150, 16, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#7a1f24';
  g.font = 'bold 26px Georgia, serif';
  g.textAlign = 'center';
  g.fillText('茶', 115, 158);
  litWindow(g, 400, 70, 120, 150, side === 0, '#3a2418');
  g.fillStyle = '#5e3d2e';
  g.fillRect(60, 300, 220, 30);
  g.fillStyle = '#7a5230';
  g.fillRect(60, 300, 220, 8);
  g.fillStyle = '#b8c4d6';
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.arc(110 + i * 46, 292, 12, 0, Math.PI * 2);
    g.fill();
  }
  if (side === 1) {
    g.fillStyle = '#b8c4d6';
    g.beginPath();
    g.arc(248, 292, 12, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#2e8f86';
  g.beginPath();
  g.ellipse(360, 316, 18, 14, 0, 0, Math.PI * 2);
  g.fill();
  if (side === 0) {
    g.fillStyle = '#2e8f86';
    g.beginPath();
    g.moveTo(378, 310);
    g.quadraticCurveTo(398, 306, 394, 320);
    g.lineTo(380, 322);
    g.closePath();
    g.fill();
  }
  g.fillStyle = side === 1 ? '#d62e34' : '#2e8f86';
  g.beginPath();
  g.ellipse(470, 380, 46, 20, 0, 0, Math.PI * 2);
  g.fill();
  if (side === 1) cat(g, 500, 210, 14, '#2b2b33');
  lantern(g, 296, 60, 22, '#e8542e', true);
  g.fillStyle = '#8fd0c0';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Jade Teahouse Interior', 14, 462);
}

function scene6(g, W, H, side) {
  skyNight(g, W, H, '#1c2444', '#2e3a5e', 66);
  g.fillStyle = '#4a3a55';
  g.fillRect(0, 120, 250, 230);
  g.fillStyle = '#54405e';
  g.fillRect(342, 120, 250, 230);
  g.fillStyle = '#3a2c44';
  g.fillRect(0, 120, 250, 12);
  g.fillRect(342, 120, 250, 12);
  cobbles(g, W, H, 350, '#3d3350', '#2c2440');
  litWindow(g, 60, 170, 56, 70, side === 1, '#2c1c14');
  litWindow(g, 150, 170, 56, 70, true, '#2c1c14');
  litWindow(g, 400, 170, 56, 70, true, '#2c1c14');
  litWindow(g, 490, 170, 56, 70, false, '#2c1c14');
  g.fillStyle = '#5e3d2e';
  g.fillRect(440, 250, 90, 100);
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 4;
  g.strokeRect(440, 250, 90, 100);
  g.fillStyle = '#c98a2e';
  g.beginPath();
  g.arc(522, 302, 6, 0, Math.PI * 2);
  g.fill();
  if (side === 0) {
    g.strokeStyle = '#c98a2e';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(448, 302, 8, 0, Math.PI * 2);
    g.stroke();
  }
  g.strokeStyle = '#8a7a5a';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(250, 150);
  g.lineTo(342, 150);
  g.stroke();
  g.fillStyle = '#d62e34';
  g.fillRect(268, 148, 26, 34);
  g.fillStyle = '#f2ead8';
  g.fillRect(304, 148, 26, 34);
  if (side === 0) {
    g.fillStyle = '#2e8f86';
    g.fillRect(286, 148, 18, 30);
  }
  lantern(g, 296, 84, 24, '#e8542e', side === 0);
  lantern(g, 120, 110, 20, '#e8542e', true);
  lantern(g, 480, 110, 20, '#e8542e', true);
  if (side === 1) cat(g, 452, 118, 14, '#1d1d24');
  g.fillStyle = '#8a5a30';
  g.fillRect(96, 380, 54, 34);
  g.fillStyle = '#4a7a4a';
  g.beginPath();
  g.arc(123, 372, 16, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = side === 1 ? '#d62e34' : '#e8a13c';
  g.beginPath();
  g.arc(112, 364, 7, 0, Math.PI * 2);
  g.arc(134, 368, 7, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#8fd0c0';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Quiet Alley', 14, 462);
}

function scene7(g, W, H, side) {
  g.fillStyle = '#33304a';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#453e5e';
  g.fillRect(0, 330, W, 150);
  g.fillStyle = '#6b4423';
  g.fillRect(30, 60, 532, 240);
  g.strokeStyle = '#c98a2e';
  g.lineWidth = 5;
  g.strokeRect(30, 60, 532, 240);
  const fanCols = ['#d62e34', '#2e8f86', '#e8a13c', '#7a5a9e', '#2e6b8f'];
  for (let i = 0; i < 5; i++) {
    const fx = 70 + i * 102;
    const fc = side === 1 && i === 2 ? '#7a5a9e' : fanCols[i];
    g.fillStyle = fc;
    g.beginPath();
    g.moveTo(fx, 260);
    g.arc(fx + 32, 260, 32, Math.PI, 0);
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.35)';
    g.lineWidth = 2;
    for (let a = -2; a <= 2; a++) {
      if (side === 1 && i === 4 && a === 0) continue;
      g.beginPath();
      g.moveTo(fx + 32, 260);
      g.lineTo(fx + 32 + Math.sin(a * 0.5) * 30, 260 - Math.cos(a * 0.5) * 30);
      g.stroke();
    }
    g.fillStyle = '#3a2418';
    g.fillRect(fx + 28, 258, 8, 26);
  }
  if (side === 1) {
    g.fillStyle = '#e8a13c';
    g.beginPath();
    g.moveTo(540, 260);
    g.arc(556, 260, 16, Math.PI, 0);
    g.closePath();
    g.fill();
  }
  signBoard(g, 216, 306, 160, 36, side === 1 ? '#7a1f24' : '#183070', '#ffd97a', '紙扇');
  if (side === 0) {
    g.fillStyle = '#8a5a30';
    g.fillRect(90, 380, 60, 40);
    g.fillStyle = '#a86a3c';
    g.fillRect(90, 380, 60, 8);
  }
  lantern(g, 60, 90, 20, '#e8542e', side === 0);
  lantern(g, 540, 90, 20, '#e8542e', true);
  g.fillStyle = '#8fd0c0';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Paper Fan Shop', 14, 462);
}

function scene8(g, W, H, side) {
  skyNight(g, W, H, '#1a2238', '#2e3a55', 88);
  cobbles(g, W, H, 340, '#3d3350', '#2c2440');
  g.fillStyle = '#5e3d2e';
  g.fillRect(150, 200, 292, 140);
  g.fillStyle = '#7a5230';
  g.fillRect(150, 200, 292, 14);
  awning(g, 140, 168, 312, 30, side === 1 ? '#2e6b8f' : '#d62e34', '#f2ead8');
  g.fillStyle = '#f2ead8';
  g.beginPath();
  g.arc(220, 196, 20, 0, Math.PI * 2);
  g.arc(300, 196, 20, 0, Math.PI * 2);
  g.arc(380, 196, 20, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#8a5a30';
  g.fillRect(220, 176, 4, 20);
  g.fillRect(300, 176, 4, 20);
  g.fillRect(380, 176, 4, 20);
  signBoard(g, 226, 226, 140, 34, side === 1 ? '#183070' : '#7a1f24', '#ffd97a', '麵檔');
  g.strokeStyle = 'rgba(242, 234, 216, 0.7)';
  g.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.moveTo(230 + i * 60, 180);
    g.quadraticCurveTo(240 + i * 60, 150, 230 + i * 60, 128);
    g.stroke();
  }
  if (side === 1) {
    g.beginPath();
    g.moveTo(410, 180);
    g.quadraticCurveTo(420, 150, 410, 128);
    g.stroke();
  }
  g.fillStyle = '#3a2418';
  g.beginPath();
  g.arc(180, 360, 26, 0, Math.PI * 2);
  g.arc(412, 360, 26, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#c9c9c9';
  g.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    g.beginPath();
    g.moveTo(180, 360);
    g.lineTo(180 + Math.cos(a) * 24, 360 + Math.sin(a) * 24);
    g.stroke();
  }
  if (side === 1) {
    g.fillStyle = '#c9c9c9';
    g.fillRect(400, 348, 24, 4);
    g.fillRect(410, 338, 4, 24);
  }
  if (side === 0) {
    g.fillStyle = '#8a5a30';
    g.fillRect(120, 380, 40, 30);
  }
  g.fillStyle = '#8a5a30';
  g.fillRect(432, 380, 40, 30);
  lantern(g, 296, 140, 24, '#e8542e', true);
  if (side === 1) cat(g, 500, 330, 13, '#1d1d24');
  g.fillStyle = '#8fd0c0';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Noodle Cart Night', 14, 462);
}

function scene9(g, W, H, side) {
  const dusk = g.createLinearGradient(0, 0, 0, H);
  dusk.addColorStop(0, '#2a2140');
  dusk.addColorStop(0.55, '#5e3a5e');
  dusk.addColorStop(1, '#8a4a3a');
  g.fillStyle = dusk;
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffedb0';
  g.beginPath();
  g.arc(480, 110, 34, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#c96a4a';
  g.beginPath();
  g.arc(480, 110, 34, 0, Math.PI);
  g.fill();
  g.fillStyle = '#2c3a5e';
  g.fillRect(0, 300, W, 180);
  g.strokeStyle = 'rgba(255, 237, 176, 0.3)';
  g.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.moveTo(40 + i * 90, 330 + (i % 3) * 40);
    g.lineTo(160 + i * 70, 330 + (i % 3) * 40);
    g.stroke();
  }
  g.fillStyle = '#3d3a55';
  g.beginPath();
  g.moveTo(60, 300);
  g.lineTo(80, 220);
  g.lineTo(100, 300);
  g.closePath();
  g.fill();
  g.fillStyle = side === 1 ? '#ffd97a' : '#1d2440';
  g.fillRect(74, 236, 12, 14);
  boatHull(g, 150, 290, 150, 34, '#6b4423');
  g.fillStyle = '#8a5a30';
  if (side === 1) g.fillRect(210, 268, 10, 24);
  else g.fillRect(210, 252, 10, 40);
  g.fillStyle = side === 1 ? '#2e8f86' : '#d62e34';
  g.beginPath();
  g.moveTo(220, 252);
  g.lineTo(262, 264);
  g.lineTo(220, 278);
  g.closePath();
  g.fill();
  boatHull(g, 380, 300, 120, 28, '#4a3a55');
  if (side === 1) boatHull(g, 300, 316, 70, 20, '#5e3d2e');
  gull(g, 150, 90, 12);
  gull(g, 220, 70, 10);
  if (side === 1) gull(g, 290, 100, 11);
  g.fillStyle = '#e8a13c';
  g.beginPath();
  g.arc(520, 380, 12, 0, Math.PI * 2);
  g.fill();
  if (side === 1) {
    g.fillStyle = '#2e8f86';
    g.beginPath();
    g.arc(520, 380, 12, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#c9a8d8';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Harbour at Dusk', 14, 462);
}

function scene10(g, W, H, side) {
  const dusk = g.createLinearGradient(0, 0, 0, H);
  dusk.addColorStop(0, '#241d3a');
  dusk.addColorStop(0.6, '#4a3050');
  dusk.addColorStop(1, '#6b3a44');
  g.fillStyle = dusk;
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#24344f';
  g.fillRect(0, 320, W, 160);
  g.strokeStyle = 'rgba(200, 220, 255, 0.3)';
  g.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    g.beginPath();
    g.moveTo(30 + i * 100, 350 + (i % 2) * 50);
    g.lineTo(150 + i * 80, 350 + (i % 2) * 50);
    g.stroke();
  }
  boatHull(g, 60, 280, 220, 40, '#6b4423');
  boatHull(g, 330, 300, 200, 36, '#4a3a55');
  g.fillStyle = '#8a5a30';
  g.fillRect(150, 220, 10, 62);
  g.fillRect(420, 240, 10, 62);
  if (side === 0) {
    g.fillStyle = '#d62e34';
    g.beginPath();
    g.moveTo(160, 220);
    g.lineTo(200, 232);
    g.lineTo(160, 246);
    g.closePath();
    g.fill();
  }
  g.fillStyle = side === 1 ? '#2e8f86' : '#e8a13c';
  g.beginPath();
  g.moveTo(430, 240);
  g.lineTo(470, 252);
  g.lineTo(430, 266);
  g.closePath();
  g.fill();
  g.strokeStyle = '#c9b896';
  g.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    g.moveTo(90 + i * 30, 290);
    g.lineTo(105 + i * 30, 330);
    g.stroke();
    g.beginPath();
    g.moveTo(120 + i * 30, 290);
    g.lineTo(105 + i * 30, 330);
    g.stroke();
  }
  if (side === 1) {
    g.strokeStyle = '#c9b896';
    g.beginPath();
    g.moveTo(150, 300);
    g.lineTo(180, 300);
    g.stroke();
  }
  g.fillStyle = side === 1 ? '#2e6b8f' : '#8a5a30';
  g.fillRect(360, 340, 60, 26);
  g.fillStyle = '#a86a3c';
  g.fillRect(360, 340, 60, 6);
  fishShape(g, 390, 336, 12, '#c9d6e8', false);
  if (side === 1) fishShape(g, 410, 336, 10, '#e8a13c', true);
  lantern(g, 120, 210, 20, '#e8542e', true);
  lantern(g, 480, 230, 20, '#e8542e', side === 0);
  if (side === 1) cat(g, 510, 296, 13, '#1d1d24');
  g.fillStyle = '#c9a8d8';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Fishing Boats', 14, 462);
}

function scene11(g, W, H, side) {
  const dusk = g.createLinearGradient(0, 0, 0, H);
  dusk.addColorStop(0, '#1d1a38');
  dusk.addColorStop(0.55, '#3d2c50');
  dusk.addColorStop(1, '#5e3a4a');
  g.fillStyle = dusk;
  g.fillRect(0, 0, W, H);
  const rnd = mulberry(111);
  g.fillStyle = '#ffe9a8';
  for (let i = 0; i < 30; i++) {
    g.globalAlpha = 0.4 + rnd() * 0.6;
    g.fillRect(rnd() * W, rnd() * H * 0.4, 2, 2);
  }
  g.globalAlpha = 1;
  g.fillStyle = '#22355c';
  g.fillRect(0, 330, W, 150);
  g.strokeStyle = 'rgba(200, 220, 255, 0.3)';
  g.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    g.moveTo(40 + i * 120, 370 + (i % 2) * 50);
    g.lineTo(170 + i * 90, 370 + (i % 2) * 50);
    g.stroke();
  }
  g.fillStyle = '#5e5a6b';
  g.beginPath();
  g.moveTo(180, 330);
  g.lineTo(260, 330);
  g.lineTo(240, 200);
  g.lineTo(200, 200);
  g.closePath();
  g.fill();
  g.fillStyle = '#d62e34';
  g.fillRect(196, 178, 48, 24);
  g.fillStyle = side === 1 ? '#ffd97a' : '#1d2440';
  g.fillRect(212, 186, 16, 12);
  const beam = g.createLinearGradient(240, 190, 480, 120);
  beam.addColorStop(0, 'rgba(255, 237, 176, 0.4)');
  beam.addColorStop(1, 'rgba(255, 237, 176, 0)');
  if (side === 0) {
    g.fillStyle = beam;
    g.beginPath();
    g.moveTo(240, 186);
    g.lineTo(480, 130);
    g.lineTo(480, 210);
    g.lineTo(240, 200);
    g.closePath();
    g.fill();
  }
  g.fillStyle = '#4a4458';
  g.beginPath();
  g.ellipse(side === 1 ? 140 : 120, 360, 60, 26, 0, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.ellipse(420, 380, 70, 30, 0, 0, Math.PI * 2);
  g.fill();
  if (side === 1) {
    g.fillStyle = '#4a4458';
    g.beginPath();
    g.ellipse(520, 350, 34, 16, 0, 0, Math.PI * 2);
    g.fill();
  }
  if (side === 0) {
    g.fillStyle = '#5e3d2e';
    g.fillRect(216, 290, 28, 40);
  }
  gull(g, 380, 90, 12);
  if (side === 1) gull(g, 440, 70, 10);
  if (side === 1) {
    g.fillStyle = '#ffe9a8';
    g.beginPath();
    g.moveTo(480, 96);
    g.lineTo(484, 108);
    g.lineTo(496, 110);
    g.lineTo(484, 114);
    g.lineTo(480, 126);
    g.lineTo(476, 114);
    g.lineTo(464, 110);
    g.lineTo(476, 108);
    g.closePath();
    g.fill();
  }
  g.fillStyle = '#c9a8d8';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Lighthouse Point', 14, 462);
}

function scene12(g, W, H, side) {
  const dusk = g.createLinearGradient(0, 0, 0, H);
  dusk.addColorStop(0, '#241d3a');
  dusk.addColorStop(0.55, '#4a3050');
  dusk.addColorStop(1, '#6b3a44');
  g.fillStyle = dusk;
  g.fillRect(0, 0, W, H);
  moonDisc(g, 520, 60, 24);
  g.fillStyle = '#22355c';
  g.fillRect(0, 360, W, 120);
  g.strokeStyle = 'rgba(255, 237, 176, 0.3)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(60, 390);
  g.lineTo(220, 390);
  g.stroke();
  g.beginPath();
  g.moveTo(360, 420);
  g.lineTo(520, 420);
  g.stroke();
  shopfront(g, 30, 170, 170, 150, '#7a4a2e', '#c98a2e');
  shopfront(g, 392, 170, 170, 150, '#5e3d55', '#c98a2e');
  awning(g, 24, 168, 182, 28, '#d62e34', '#f2ead8');
  awning(g, 386, 168, 182, 28, side === 1 ? '#2e8f86' : '#d62e34', '#f2ead8');
  litWindow(g, 60, 210, 44, 52, true, '#3a2418');
  litWindow(g, 130, 210, 44, 52, side === 0, '#3a2418');
  litWindow(g, 420, 210, 44, 52, true, '#3a2418');
  litWindow(g, 490, 210, 44, 52, true, '#3a2418');
  willow(g, 296, 360, 52, '#4a7a4a');
  boatHull(g, 240, 330, 110, 26, '#6b4423');
  if (side === 1) boatHull(g, 380, 344, 60, 18, '#4a3a55');
  lantern(g, 100, 150, 20, '#e8542e', true);
  lantern(g, 492, 150, 20, '#e8542e', side === 0);
  lantern(g, 296, 120, 22, '#e8542e', true);
  if (side === 1) cat(g, 200, 168, 13, '#1d1d24');
  gull(g, 180, 80, 11);
  if (side === 1) gull(g, 240, 66, 10);
  signBoard(g, 236, 290, 120, 32, side === 1 ? '#7a1f24' : '#183070', '#ffd97a', '雙燈');
  g.fillStyle = '#c9a8d8';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Grand Twin Finale', 14, 462);
}

const SCENES = [
  { id: 1, name: 'Lantern Stall Row', chapter: 1, chapterName: 'Lantern Row', par: 60, time: 90, draw: scene1, diffs: [
    { x: 296, y: 60, r: 20, tag: 'lantern tassel' },
    { x: 470, y: 148, r: 20, tag: 'roof cat' },
    { x: 430, y: 165, r: 26, tag: 'awning colour' },
    { x: 182, y: 250, r: 22, tag: 'sign dots' },
    { x: 168, y: 402, r: 20, tag: 'extra fish' },
  ] },
  { id: 2, name: 'Teahouse Front', chapter: 1, chapterName: 'Lantern Row', par: 60, time: 90, draw: scene2, diffs: [
    { x: 186, y: 223, r: 26, tag: 'dark window' },
    { x: 442, y: 130, r: 20, tag: 'lantern tassel' },
    { x: 420, y: 366, r: 20, tag: 'extra teapot' },
    { x: 296, y: 178, r: 24, tag: 'sign colour' },
    { x: 348, y: 278, r: 18, tag: 'door knocker' },
  ] },
  { id: 3, name: "Fishmonger's Row", chapter: 1, chapterName: 'Lantern Row', par: 60, time: 90, draw: scene3, diffs: [
    { x: 314, y: 226, r: 20, tag: 'missing fish' },
    { x: 470, y: 420, r: 20, tag: 'red crab' },
    { x: 296, y: 340, r: 20, tag: 'price number' },
    { x: 110, y: 420, r: 24, tag: 'bucket' },
    { x: 296, y: 270, r: 22, tag: 'sign colour' },
  ] },
  { id: 4, name: 'Willow Bridge', chapter: 1, chapterName: 'Lantern Row', par: 60, time: 90, draw: scene4, diffs: [
    { x: 424, y: 268, r: 20, tag: 'lantern tassel' },
    { x: 430, y: 420, r: 22, tag: 'stream stone' },
    { x: 360, y: 70, r: 18, tag: 'extra gull' },
    { x: 296, y: 290, r: 24, tag: 'bridge rail post' },
    { x: 102, y: 58, r: 16, tag: 'moon crater' },
  ] },
  { id: 5, name: 'Jade Teahouse Interior', chapter: 2, chapterName: 'Teahouse Quarter', par: 50, time: 75, draw: scene5, diffs: [
    { x: 248, y: 292, r: 18, tag: 'extra cup' },
    { x: 500, y: 210, r: 20, tag: 'windowsill cat' },
    { x: 470, y: 380, r: 26, tag: 'cushion colour' },
    { x: 115, y: 150, r: 20, tag: 'scroll dot' },
    { x: 360, y: 316, r: 22, tag: 'teapot spout' },
    { x: 460, y: 145, r: 24, tag: 'dark window' },
  ] },
  { id: 6, name: 'Quiet Alley', chapter: 2, chapterName: 'Teahouse Quarter', par: 50, time: 75, draw: scene6, diffs: [
    { x: 296, y: 84, r: 20, tag: 'lantern tassel' },
    { x: 452, y: 118, r: 20, tag: 'roof cat' },
    { x: 88, y: 205, r: 24, tag: 'lit window' },
    { x: 295, y: 163, r: 22, tag: 'missing shirt' },
    { x: 448, y: 302, r: 18, tag: 'door knocker' },
    { x: 123, y: 366, r: 20, tag: 'flower colour' },
  ] },
  { id: 7, name: 'Paper Fan Shop', chapter: 2, chapterName: 'Teahouse Quarter', par: 50, time: 75, draw: scene7, diffs: [
    { x: 306, y: 240, r: 24, tag: 'fan colour' },
    { x: 556, y: 248, r: 18, tag: 'extra fan' },
    { x: 296, y: 324, r: 24, tag: 'sign colour' },
    { x: 60, y: 90, r: 20, tag: 'lantern tassel' },
    { x: 120, y: 400, r: 22, tag: 'stool' },
    { x: 510, y: 240, r: 22, tag: 'fan rib' },
  ] },
  { id: 8, name: 'Noodle Cart Night', chapter: 2, chapterName: 'Teahouse Quarter', par: 50, time: 75, draw: scene8, diffs: [
    { x: 410, y: 155, r: 20, tag: 'extra steam' },
    { x: 412, y: 360, r: 22, tag: 'wheel mark' },
    { x: 296, y: 183, r: 26, tag: 'awning colour' },
    { x: 500, y: 330, r: 18, tag: 'cart cat' },
    { x: 296, y: 243, r: 24, tag: 'sign colour' },
    { x: 140, y: 395, r: 20, tag: 'stool' },
  ] },
  { id: 9, name: 'Harbour at Dusk', chapter: 3, chapterName: 'Harbour Dusk', par: 45, time: 60, draw: scene9, diffs: [
    { x: 80, y: 243, r: 18, tag: 'lighthouse lamp' },
    { x: 335, y: 326, r: 22, tag: 'extra boat' },
    { x: 290, y: 100, r: 18, tag: 'extra gull' },
    { x: 520, y: 380, r: 18, tag: 'buoy colour' },
    { x: 240, y: 265, r: 22, tag: 'flag colour' },
    { x: 215, y: 262, r: 22, tag: 'short mast' },
    { x: 480, y: 110, r: 26, tag: 'sun half' },
  ] },
  { id: 10, name: 'Fishing Boats', chapter: 3, chapterName: 'Harbour Dusk', par: 45, time: 60, draw: scene10, diffs: [
    { x: 450, y: 253, r: 22, tag: 'flag colour' },
    { x: 165, y: 300, r: 22, tag: 'net thread' },
    { x: 410, y: 336, r: 18, tag: 'extra fish' },
    { x: 480, y: 230, r: 20, tag: 'lantern tassel' },
    { x: 510, y: 296, r: 18, tag: 'boat cat' },
    { x: 180, y: 233, r: 22, tag: 'missing flag' },
    { x: 390, y: 353, r: 22, tag: 'crate colour' },
  ] },
  { id: 11, name: 'Lighthouse Point', chapter: 3, chapterName: 'Harbour Dusk', par: 45, time: 60, draw: scene11, diffs: [
    { x: 220, y: 192, r: 18, tag: 'lamp window' },
    { x: 520, y: 350, r: 22, tag: 'extra rock' },
    { x: 440, y: 70, r: 18, tag: 'extra gull' },
    { x: 230, y: 310, r: 20, tag: 'lighthouse door' },
    { x: 130, y: 360, r: 26, tag: 'moved rock' },
    { x: 360, y: 170, r: 24, tag: 'light beam' },
    { x: 480, y: 110, r: 22, tag: 'bright star' },
  ] },
  { id: 12, name: 'Grand Twin Finale', chapter: 3, chapterName: 'Harbour Dusk', par: 45, time: 60, draw: scene12, diffs: [
    { x: 492, y: 150, r: 20, tag: 'lantern tassel' },
    { x: 410, y: 353, r: 22, tag: 'extra boat' },
    { x: 200, y: 168, r: 18, tag: 'roof cat' },
    { x: 240, y: 66, r: 18, tag: 'extra gull' },
    { x: 480, y: 183, r: 26, tag: 'awning colour' },
    { x: 152, y: 236, r: 22, tag: 'dark window' },
    { x: 296, y: 306, r: 24, tag: 'sign colour' },
  ] },
];
