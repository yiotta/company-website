(() => {
  const root = document.documentElement;
  const language = document.getElementById('language');
  const menu = document.getElementById('menu');
  const navigation = document.getElementById('site-nav');
  const description = document.querySelector('meta[name="description"]');
  const originalTitle = document.title;
  const originalDescription = description.content;
  const localizedLinks = [...document.querySelectorAll('[data-localized-link], .catalog-entry')];
  const originalLinks = new Map(localizedLinks.map(link => [link, link.getAttribute('href')]));

  function showLanguage(english) {
    root.lang = english ? 'en' : 'zh-CN';
    document.title = english ? root.dataset.englishTitle : originalTitle;
    description.content = english ? description.dataset.english : originalDescription;
    language.setAttribute('aria-label', english ? '切换为中文' : 'Switch to English');
    if (navigation) navigation.setAttribute('aria-label', english ? 'Main navigation' : '主导航');
    for (const [link, href] of originalLinks) {
      const url = new URL(href, location.href);
      if (english) url.searchParams.set('lang', 'en');
      const path = href.split(/[?#]/)[0];
      link.setAttribute('href', path + url.search + url.hash);
    }
  }

  root.classList.add('js');
  showLanguage(new URLSearchParams(location.search).get('lang') === 'en');
  language.hidden = false;
  language.addEventListener('click', () => {
    const english = root.lang !== 'en';
    const url = new URL(location.href);
    if (english) url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    if (/^https?:$/.test(location.protocol)) {try { history.replaceState(null, '', url) } catch {}}
    showLanguage(english);
  });

  if (menu && navigation) {
    function setMenu(open) {
      navigation.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
    }

    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'false';
      setMenu(open);
      if (open) navigation.querySelector('a').focus();
    });
    navigation.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || menu.getAttribute('aria-expanded') === 'false') return;
      setMenu(false);
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') === 'false') return;
      setMenu(false);
      menu.focus();
    });
  }

})();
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

  function aim(e) {
    if (paused) return;
    const r = stage.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const [u, v] = unproj(e.clientX - cx, e.clientY - cy);
    const d = Math.hypot(u, v);
    const k = d > R * 0.93 ? (R * 0.93) / d : 1;
    target.u = u * k; target.v = v * k;
    pointerOn = true;
  }
  stage.addEventListener('pointermove',aim);stage.addEventListener('pointerdown',aim);stage.addEventListener('pointercancel',()=>{ pointerOn=false });
  stage.addEventListener('pointerleave', () => { pointerOn = false; });

  function frame(now) {
    const t = (now - t0) / 1000;
    if (!pointerOn && !paused) {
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

  const pause=document.querySelector('#pause');
  let paused = reducedMotion.matches;
  function buttonState() {
    pause.setAttribute('aria-pressed',String(paused));
    pause.querySelector('[data-zh]').textContent=paused?'播放刻写演示':'暂停刻写演示';
    pause.querySelector('[data-en]').textContent=paused?'Play writing demonstration':'Pause writing demonstration';
  }
  buttonState();
  pause.addEventListener('click',()=>{paused=!paused;buttonState();syncMotion()});
  let visible = false;
  let pendingFrame = 0;

  function animate(now) {
    frame(now);
    pendingFrame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    cancelAnimationFrame(pendingFrame);
    pendingFrame = 0;
    if (paused) {
      return;
    
    } else if (visible && !document.hidden) {
      pendingFrame = requestAnimationFrame(animate);
    }
  }

  function resize() {
    build();
    if (paused) {
      cur.u=target.u=R*.43; cur.v=target.v=-R*.21; frame(t0);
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
  reducedMotion.addEventListener('change', () => {paused=reducedMotion.matches;buttonState();syncMotion()});
  document.addEventListener('visibilitychange', syncMotion);
  resize();
})();

(() => {
  const header = document.querySelector('.head'), menu = document.getElementById('menu');
  const mark = () => header.classList.toggle('scrolled', scrollY > 45);
  window.addEventListener('scroll',mark,{passive:true});
  mark();
  document.addEventListener('click',e=>{
    if (menu.getAttribute('aria-expanded')==='true' && (!header.contains(e.target) || e.target.closest('.brand, .head-action a'))) menu.click();
  });
  const steps = [...document.querySelectorAll('[data-step]')];
  const scenes = [...document.querySelectorAll('[data-view]')];
  function choose(key) {
    for (const button of steps) {
      const on = button.dataset.step===key;
      button.setAttribute('aria-expanded', String(on));
      button.setAttribute('aria-disabled', String(on));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !on;
    }
    for (const scene of scenes) scene.hidden = scene.dataset.view!==key;
  }
  steps.forEach((button,index) => {
    button.addEventListener('click',()=>choose(button.dataset.step));
    button.addEventListener('keydown',e=>{
      if (!['ArrowUp','ArrowDown','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const i=e.key==='Home'?0:e.key==='End'?steps.length-1:(index+(e.key==='ArrowDown'?1:-1)+steps.length)%steps.length;
      steps[i].focus();
    });
  });
  choose('write');
  document.getElementById('show-demo').addEventListener('click',()=> {
    choose('write');
    const pause = document.getElementById('pause');
    if(pause.getAttribute('aria-pressed')==='true') pause.click();
  });
})();
