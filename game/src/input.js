function bindInput(canvas, handlers) {
  function pos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
  }
  canvas.addEventListener('pointerdown', function (e) {
    const p = pos(e);
    if (e.button === 2) {
      handlers.onLensStart(p.x, p.y);
    } else if (e.button === 0) {
      handlers.onTap(p.x, p.y);
    }
    e.preventDefault();
  });
  canvas.addEventListener('pointermove', function (e) {
    const p = pos(e);
    handlers.onMove(p.x, p.y);
  });
  canvas.addEventListener('pointerup', function (e) {
    if (e.button === 2) handlers.onLensEnd();
  });
  canvas.addEventListener('pointerleave', function () {
    handlers.onLensEnd();
    handlers.onMove(-1, -1);
  });
  canvas.addEventListener('contextmenu', function (e) {
    e.preventDefault();
  });
  window.addEventListener('keydown', function (e) {
    if (e.repeat) return;
    handlers.onKey(e.code, true);
  });
  window.addEventListener('keyup', function (e) {
    handlers.onKey(e.code, false);
  });
  window.addEventListener('blur', function () {
    handlers.onLensEnd();
  });
}
