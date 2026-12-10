(() => {
  const stage = document.getElementById('stage');
  const canvas = document.getElementById('voxels');
  const context = canvas.getContext('2d');
  const beam = document.getElementById('beamCore');
  const spot = document.getElementById('spotCore');
  const cosTilt = Math.cos(64 * Math.PI / 180);
  const sinTilt = Math.sin(64 * Math.PI / 180);
  const spin = -16 * Math.PI / 180;
  const perspective = 1500;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let diameter = 0;
  let points = [];

  function draw(x, y) {
    const bounds = stage.getBoundingClientRect();
    const radius = diameter / 2;
    const projectedY = x * Math.sin(spin) + y * Math.cos(spin);
    const scale = perspective / (perspective - projectedY * sinTilt);
    const targetX = bounds.width / 2 + (x * Math.cos(spin) - y * Math.sin(spin)) * scale;
    const targetY = bounds.height / 2 + projectedY * cosTilt * scale;
    beam.setAttribute('x1', bounds.width * .035);
    beam.setAttribute('y1', bounds.height * .18);
    beam.setAttribute('x2', targetX);
    beam.setAttribute('y2', targetY);
    spot.setAttribute('cx', targetX);
    spot.setAttribute('cy', targetY);

    if (!context) return;
    context.clearRect(0, 0, diameter, diameter);
    for (const point of points) {
      const highlighted = Math.hypot(point.x - x, point.y - y) < radius * .13;
      context.fillStyle = highlighted ? '#276e6daa' : '#43555244';
      const size = highlighted ? 1.65 : 1.15;
      context.fillRect(radius + point.x, radius + point.y, size, size);
    }
  }

  function drawResting() {
    draw(diameter * .235, -diameter * .065);
  }

  function resize() {
    diameter = canvas.clientWidth;
    const density = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = canvas.height = Math.round(diameter * density);
    if (context) context.setTransform(density, 0, 0, density, 0, 0);
    points = [];
    for (let ring = 0; ring < 17; ring++) {
      const radius = diameter * (.175 + ring * .018);
      const count = Math.max(8, Math.round(2 * Math.PI * radius / 10));
      for (let index = 0; index < count; index++) {
        const angle = index * 2 * Math.PI / count + ring * .137;
        points.push({ x: radius * Math.cos(angle), y: radius * Math.sin(angle) });
      }
    }
    drawResting();
  }

  stage.addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = stage.getBoundingClientRect();
    const screenX = event.clientX - bounds.left - bounds.width / 2;
    const screenY = event.clientY - bounds.top - bounds.height / 2;
    const y = screenY / (cosTilt + screenY * sinTilt / perspective);
    const x = screenX * (1 - y * sinTilt / perspective);
    const angle = Math.atan2(y, x) - spin;
    const radius = Math.max(diameter * .175, Math.min(Math.hypot(x, y), diameter * .45));
    draw(radius * Math.cos(angle), radius * Math.sin(angle));
  });
  stage.addEventListener('pointerleave', drawResting);
  new ResizeObserver(resize).observe(stage);
  resize();
})();
