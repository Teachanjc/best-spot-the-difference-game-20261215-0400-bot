function applyShot(G, name) {
  if (name === 'cover') {
    startScene(5);
    G.screen = 'play';
    G.shotMode = true;
    G.found.add(0);
    G.found.add(1);
    G.found.add(2);
    G.foundAt[0] = 0;
    G.foundAt[1] = 0;
    G.foundAt[2] = 0;
    G.timeLeft = 84;
    G.hintsLeft = 2;
    G.score = 300;
    G.combo = 2;
    G.now = 1000;
    return true;
  }
  if (name === 'title') {
    G.screen = 'title';
    G.shotMode = true;
    G.now = 1000;
    return true;
  }
  if (name === 'tools') {
    startScene(1);
    G.screen = 'play';
    G.shotMode = true;
    G.found.add(0);
    G.found.add(1);
    G.foundAt[0] = 0;
    G.foundAt[1] = 0;
    G.timeLeft = 62;
    G.hintsLeft = 1;
    G.score = 200;
    G.combo = 2;
    G.hintGlow = { diff: 3, at: 0 };
    G.crosses.push({ x: 500, y: 300, side: 1, at: 200 });
    G.lens = { x: 330, y: 300 };
    G.now = 1000;
    return true;
  }
  if (name === 'finish') {
    startScene(5);
    G.screen = 'results';
    G.shotMode = true;
    for (let i = 0; i < G.scene.diffs.length; i++) {
      G.found.add(i);
      G.foundAt[i] = 0;
    }
    G.timeLeft = 37;
    G.hintsLeft = 1;
    G.score = 640;
    G.result = {
      won: true,
      stars: 3,
      timeUsed: 38,
      found: G.scene.diffs.length,
      accuracy: 92,
      hintsUsed: 1,
      score: 640,
      confetti: makeConfetti(42),
      confettiT: 2.4,
    };
    G.now = 1000;
    return true;
  }
  return false;
}
