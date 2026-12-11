(() => {
  const canvas = document.getElementById('hub-surface');
  const context = canvas?.getContext('2d');
  if (!context) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const rows = 27;
  const columns = 30;
  let width, height, lastFrame, start, frame;

  function render(seconds) {
    context.clearRect(0, 0, width, height);
    const grid = Array.from({ length: rows + 1 }, (_, row) => {
      const depth = row / rows;
      return Array.from({ length: columns + 1 }, (_, column) => {
        const across = (column - columns / 2) / (columns / 2);
        const ripple = Math.sin(across * 7 + depth * 10 + seconds * .65)
          * Math.cos(depth * 9 - seconds * .35) * height * (.02 + depth * .04);
        return [
          width / 2 + across * width * (.28 + depth ** 1.9 * .9),
          height * (.32 + depth ** 2.15 * .75) + ripple
        ];
      });
    });

    const glow = context.createLinearGradient(0, height * .25, 0, height);
    glow.addColorStop(0, '#0f577200');
    glow.addColorStop(.45, '#00b8e175');
    glow.addColorStop(1, '#00bad248');
    context.strokeStyle = glow;
    context.lineWidth = 1;
    context.beginPath();
    for (const line of grid) {
      context.moveTo(...line[0]);
      for (const point of line.slice(1)) context.lineTo(...point);
    }
    for (let column = 0; column <= columns; column++) {
      context.moveTo(...grid[0][column]);
      for (let row = 1; row <= rows; row++) context.lineTo(...grid[row][column]);
    }
    context.stroke();
  }

  function size() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    render(start ? Math.min((performance.now() - start) / 1000, 6) : 0);
  }

  function animate(time) {
    if (motion.matches || document.hidden) return;
    start ??= time;
    const seconds = (time - start) / 1000;
    if (!lastFrame || time - lastFrame >= 42 || seconds >= 6) {
      render(Math.min(seconds, 6));
      lastFrame = time;
    }
    if (seconds < 6) frame = requestAnimationFrame(animate);
  }

  function stop() {
    cancelAnimationFrame(frame);
    if (motion.matches) render(0);
  }

  size();
  if (!motion.matches) frame = requestAnimationFrame(animate);
  addEventListener('resize', size, { passive: true });
  motion.addEventListener('change', stop);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
})();
