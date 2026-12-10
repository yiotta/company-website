(() => {
  const stage = document.querySelector('#stage');
  const face = document.querySelector('#face');
  const cv = document.querySelector('#voxels');
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const TILT = 64 * Math.PI / 180, SPIN = -16 * Math.PI / 180, PERSP = 1500;
  let D = 0, R = 0, pts = [];

  const el = id => document.getElementById(id);
  const beamShade = el('beamShade'), beamGlow = el('beamGlow'), beamCore = el('beamCore');
  const spotGlow = el('spotGlow'), spotCore = el('spotCore');
  const beamFade = el('beamFade'), shadeFade = el('shadeFade');

  function build() {
    D = cv.clientWidth || 1; R = D / 2;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = cv.height = Math.round(D * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = [];
    for (let ring = 0; ring < 18; ring++) {
      const rr = R * (0.17 + (ring / 17) * 0.77);
      const n = Math.max(8, Math.round(2 * Math.PI * rr / 8.6));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + ring * 0.137;
        pts.push({ x: R + rr * Math.cos(a), y: R + rr * Math.sin(a), e: 0, w: 0 });
      }
    }
  }

  // 盘面局部坐标 -> 相对盘心的屏幕坐标
  function proj(u, v) {
    const x1 = u * Math.cos(SPIN) - v * Math.sin(SPIN);
    const y1 = u * Math.sin(SPIN) + v * Math.cos(SPIN);
    const y2 = y1 * Math.cos(TILT);
    const z2 = y1 * Math.sin(TILT);
    const s = PERSP / (PERSP - z2);
    return [x1 * s, y2 * s];
  }
  // 屏幕坐标 -> 盘面局部坐标
  function unproj(sx, sy) {
    let s = 1, x2 = sx, y1 = 0, z2 = 0;
    for (let i = 0; i < 4; i++) {
      x2 = sx / s;
      y1 = (sy / s) / Math.cos(TILT);
      z2 = y1 * Math.sin(TILT);
      s = PERSP / (PERSP - z2);
    }
    return [x2 * Math.cos(SPIN) + y1 * Math.sin(SPIN), -x2 * Math.sin(SPIN) + y1 * Math.cos(SPIN)];
  }

  const target = { u: 0, v: 0 }, cur = { u: 0, v: 0 };
  let pointerOn = false, t0 = performance.now();

  stage.addEventListener('pointermove', (e) => {
    if (reducedMotion.matches || e.pointerType === 'touch') return;
    const r = stage.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const [u, v] = unproj(e.clientX - cx, e.clientY - cy);
    const d = Math.hypot(u, v);
    const k = d > R * 0.93 ? (R * 0.93) / d : 1;
    target.u = u * k; target.v = v * k;
    pointerOn = true;
  });
  stage.addEventListener('pointerleave', () => { pointerOn = false; });

  function frame(now) {
    const t = (now - t0) / 1000;
    if (!pointerOn && !reducedMotion.matches) {
      // 待机：激光沿一条缓慢的利萨如轨迹巡游
      target.u = R * 0.62 * Math.sin(t * 0.42);
      target.v = R * 0.56 * Math.sin(t * 0.27 + 1.1);
    }
    cur.u += (target.u - cur.u) * 0.16;
    cur.v += (target.v - cur.v) * 0.16;

    // 各向异性高光与色散跟着入射角转
    const ang = Math.atan2(cur.v, cur.u) * 180 / Math.PI + 90;
    face.style.setProperty('--ang', ang + 'deg');
    face.style.setProperty('--ang2', (ang * 0.6 + t * 6) + 'deg');

    // 体素：激光附近的点亮并被"刻写"，远离后余辉衰减
    ctx.clearRect(0, 0, D, D);
    const lx = R + cur.u, ly = R + cur.v;
    for (const p of pts) {
      const d = Math.hypot(p.x - lx, p.y - ly);
      const hit = Math.max(0, 1 - d / (R * 0.2));
      if (hit > 0) { p.e = Math.max(p.e, hit); p.w = Math.min(1, p.w + hit * 0.06); }
      p.e *= 0.93;
      const a = 0.16 + p.w * 0.34 + p.e * 0.5;
      const s = 1.5 + p.e * 2.4 + p.w * 0.8;
      if (p.e > 0.1) {
        ctx.fillStyle = `rgba(255,255,255,${Math.min(1, 0.55 + p.e * 0.45)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, s / 2 + 0.4, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = `rgba(23,23,23,${Math.min(0.7, a)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, s / 2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 激光束：从左上入射到盘面落点
    const [px, py] = proj(cur.u, cur.v);
    const sr = stage.getBoundingClientRect();
    const ox = sr.width * 0.02, oy = sr.height * 0.30;
    const hx = sr.width / 2 + px, hy = sr.height / 2 + py;
    for (const ln of [beamShade, beamGlow, beamCore]) {
      ln.setAttribute('x1', ox); ln.setAttribute('y1', oy);
      ln.setAttribute('x2', hx); ln.setAttribute('y2', hy);
    }
    for (const g of [beamFade, shadeFade]) {
      g.setAttribute('x1', ox); g.setAttribute('y1', oy);
      g.setAttribute('x2', hx); g.setAttribute('y2', hy);
    }
    spotGlow.setAttribute('cx', hx); spotGlow.setAttribute('cy', hy);
    spotCore.setAttribute('cx', hx); spotCore.setAttribute('cy', hy);

  }

  let visible = false;
  let pendingFrame = 0;

  function animate(now) {
    frame(now);
    pendingFrame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    cancelAnimationFrame(pendingFrame);
    pendingFrame = 0;
    if (reducedMotion.matches) {
      cur.u = target.u = R * .4;
      cur.v = target.v = -R * .2;
      frame(t0);
    } else if (visible && !document.hidden) {
      pendingFrame = requestAnimationFrame(animate);
    }
  }

  function resize() {
    build();
    if (reducedMotion.matches) {
      syncMotion();
    } else if (!pendingFrame) {
      frame(performance.now());
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  });
  observer.observe(stage);
  new ResizeObserver(resize).observe(stage);
  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  resize();
})();
