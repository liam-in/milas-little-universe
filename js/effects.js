/**
 * Mila's Little Universe — Lightweight Canvas Effects Engine
 * Ambient twinkling stars, pastel petals, shooting stars, confetti, & fireworks.
 * Respects prefers-reduced-motion automatically.
 */

const prefersReduced = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let ambientCanvas;
let ambientCtx;
let fxCanvas;
let fxCtx;
let width = 0;
let height = 0;
let currentSection = 'welcome';

let ambientParticles = [];
let shootingStars = [];
let fxParticles = [];
let fireworkRockets = [];
let fireworksActiveUntil = 0;
let ambientRaf = null;
let fxRaf = null;
let lastShootingSpawn = 0;
let effectsPaused = false;
let lastFrameTime = 0;
let sfxAudioCtx = null;

function ensureSfxCtx() {
  if (!sfxAudioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    sfxAudioCtx = new Ctx();
  }
  if (sfxAudioCtx.state === 'suspended') {
    sfxAudioCtx.resume().catch(() => {});
  }
  return sfxAudioCtx;
}

function playRocketWhoosh() {
  const ctx = ensureSfxCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const duration = 0.48;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(1600, now + duration);
    filter.Q.value = 2.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration);
  } catch {
    // Ignore audio context restriction errors
  }
}

function playFireworkPop() {
  const ctx = ensureSfxCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    // Soft warm low thump
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140 + Math.random() * 40, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.28);
    oscGain.gain.setValueAtTime(0.14, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);

    // Gentle crackle sparkle burst
    const duration = 0.55;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, 2.2);
      const crackle = Math.random() > 0.88 ? 1 : 0.32;
      data[i] = (Math.random() * 2 - 1) * env * crackle;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100 + Math.random() * 700, now);
    filter.Q.value = 0.9;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.095, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration);
  } catch {
    // Ignore audio context restriction errors
  }
}

const SECTION_PARTICLE_COLORS = {
  welcome: ['#f6c1d5', '#e8c478', '#d7ccf8', '#ffffff'],
  memories: ['#e9a8bc', '#f6d5be', '#e8c478', '#ffffff'],
  letter: ['#d7ccf8', '#e8c478', '#f6c1d5', '#fff8eb'],
  wish: ['#ffe6a8', '#fff8e8', '#e6d8ff', '#f8c8dc'],
  games: ['#8fc4f0', '#f6b8d3', '#a6e3d3', '#f5d487'],
  wishes: ['#9ecaf0', '#ffc9ab', '#d7ccf8', '#fff5dc'],
  surprise: ['#f7d996', '#f2b8ad', '#d7ccf8', '#ffffff'],
  secret: ['#f8e0a2', '#e0d0ff', '#f6c1d5', '#ffffff']
};

const CONFETTI_COLORS = [
  '#f6c1d5',
  '#d7ccf8',
  '#cbe7ff',
  '#e8c478',
  '#ffe2d1',
  '#d4f3ea',
  '#f2a6c2',
  '#ffffff'
];

function resizeCanvases() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  width = window.innerWidth;
  height = window.innerHeight;

  [ambientCanvas, fxCanvas].forEach((canvas) => {
    if (!canvas) return;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  });

  seedAmbientParticles();
}

function seedAmbientParticles() {
  const isDark = currentSection === 'wish' || currentSection === 'surprise' || currentSection === 'secret';
  const count = Math.min(Math.floor((width * height) / 26000), isDark ? 64 : 38);
  const colors = SECTION_PARTICLE_COLORS[currentSection] || SECTION_PARTICLE_COLORS.welcome;

  ambientParticles = Array.from({ length: Math.max(count, 20) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: isDark ? Math.random() * 2.0 + 0.7 : Math.random() * 2.4 + 1.0,
    vx: (Math.random() - 0.5) * (currentSection === 'games' ? 0.3 : 0.14),
    vy: (Math.random() - 0.5) * (currentSection === 'games' ? 0.3 : 0.15) - 0.04,
    alpha: Math.random() * 0.58 + 0.25,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.028 + 0.012,
    color: colors[Math.floor(Math.random() * colors.length)],
    shape: Math.random() > 0.72 ? 'star' : 'dot'
  }));
}

function drawFourPointStar(ctx, x, y, size) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? size * 2.1 : size * 0.52;
    const angle = (i * Math.PI) / 4;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function renderAmbient(now) {
  if (!ambientCtx || effectsPaused || document.hidden) {
    ambientRaf = null;
    return;
  }

  const reduced = prefersReduced();
  // Smooth ~30fps cap for calm ambient stars — noticeably lighter on CPU/GPU
  if (!reduced && now - lastFrameTime < 32) {
    ambientRaf = requestAnimationFrame(renderAmbient);
    return;
  }
  lastFrameTime = now;

  ambientCtx.clearRect(0, 0, width, height);
  const isDark = currentSection === 'wish' || currentSection === 'surprise' || currentSection === 'secret';

  for (const p of ambientParticles) {
    if (!reduced) {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += p.speed;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;
    }

    const twinkle = reduced ? 0.65 : 0.45 + 0.55 * Math.sin(p.phase);
    ambientCtx.globalAlpha = Math.max(0.08, p.alpha * twinkle);
    ambientCtx.fillStyle = p.color;
    if (p.shape === 'star') {
      drawFourPointStar(ambientCtx, p.x, p.y, p.r);
    } else {
      ambientCtx.beginPath();
      ambientCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ambientCtx.fill();
    }
  }
  ambientCtx.globalAlpha = 1;

  // Occasional shooting stars on twilight views
  if (isDark && !reduced) {
    if (now - lastShootingSpawn > 3800 + Math.random() * 2600) {
      lastShootingSpawn = now;
      shootingStars.push({
        x: Math.random() * width * 0.75,
        y: Math.random() * height * 0.35,
        vx: 9.2 + Math.random() * 3.8,
        vy: 3.8 + Math.random() * 1.8,
        life: 1,
        len: 75 + Math.random() * 45
      });
    }

    shootingStars = shootingStars.filter((s) => s.life > 0.02);
    for (const s of shootingStars) {
      s.x += s.vx;
      s.y += s.vy;
      s.life *= 0.945;

      const grad = ambientCtx.createLinearGradient(
        s.x,
        s.y,
        s.x - s.len,
        s.y - s.len * (s.vy / s.vx)
      );
      grad.addColorStop(0, `rgba(255, 244, 210, ${s.life})`);
      grad.addColorStop(1, 'rgba(255, 244, 210, 0)');
      ambientCtx.strokeStyle = grad;
      ambientCtx.lineWidth = 2;
      ambientCtx.beginPath();
      ambientCtx.moveTo(s.x, s.y);
      ambientCtx.lineTo(s.x - s.len, s.y - s.len * (s.vy / s.vx));
      ambientCtx.stroke();
    }
  }

  if (!reduced) {
    ambientRaf = requestAnimationFrame(renderAmbient);
  }
}

function startFxLoop() {
  if (fxRaf) return;
  const tick = (now) => {
    if (!fxCtx) return;
    fxCtx.clearRect(0, 0, width, height);

    // Spawn firework rockets while active
    if (now < fireworksActiveUntil && Math.random() < 0.085) {
      spawnRocket();
    }

    // Update rockets
    fireworkRockets = fireworkRockets.filter((r) => {
      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.08;

      fxCtx.fillStyle = r.color;
      fxCtx.beginPath();
      fxCtx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
      fxCtx.fill();

      if (r.vy >= -0.8 || r.y <= r.targetY) {
        explodeFirework(r.x, r.y, r.color);
        return false;
      }
      return true;
    });

    // Update particles (confetti + firework sparks)
    fxParticles = fxParticles.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.rot += p.vRot;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > height + 40) return false;

      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, Math.min(1, p.life));
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;

      if (p.type === 'confetti') {
        fxCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      } else {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
      return true;
    });

    if (fxParticles.length > 0 || fireworkRockets.length > 0 || now < fireworksActiveUntil) {
      fxRaf = requestAnimationFrame(tick);
    } else {
      fxCtx.clearRect(0, 0, width, height);
      fxRaf = null;
    }
  };
  fxRaf = requestAnimationFrame(tick);
}

function spawnRocket() {
  playRocketWhoosh();
  fireworkRockets.push({
    x: width * (0.16 + Math.random() * 0.68),
    y: height + 10,
    vx: (Math.random() - 0.5) * 1.4,
    vy: -(Math.random() * 3.5 + 8.5),
    targetY: height * (0.14 + Math.random() * 0.3),
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]
  });
}

function explodeFirework(x, y, baseColor) {
  playFireworkPop();
  const count = 42;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
    const speed = Math.random() * 3.6 + 1.4;
    fxParticles.push({
      type: 'spark',
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.055,
      drag: 0.975,
      size: Math.random() * 2.6 + 1.4,
      color: Math.random() > 0.35 ? baseColor : '#fff4cf',
      life: 1,
      decay: 0.015 + Math.random() * 0.012,
      rot: 0,
      vRot: 0
    });
  }
}

export function initEffects() {
  ambientCanvas = document.getElementById('ambient-canvas');
  fxCanvas = document.getElementById('effects-canvas');
  if (!ambientCanvas || !fxCanvas) return;

  ambientCtx = ambientCanvas.getContext('2d');
  fxCtx = fxCanvas.getContext('2d');

  resizeCanvases();
  window.addEventListener('resize', resizeCanvases, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !effectsPaused && !prefersReduced() && !ambientRaf) {
      ambientRaf = requestAnimationFrame(renderAmbient);
    }
  });
  ambientRaf = requestAnimationFrame(renderAmbient);
}

export function setEffectsPaused(paused) {
  effectsPaused = Boolean(paused);
  if (effectsPaused && ambientRaf) {
    cancelAnimationFrame(ambientRaf);
    ambientRaf = null;
  } else if (!effectsPaused && !prefersReduced() && !ambientRaf && ambientCtx) {
    ambientRaf = requestAnimationFrame(renderAmbient);
  }
}

export function setEffectsTheme(sectionId) {
  currentSection = sectionId;
  seedAmbientParticles();
  if (prefersReduced()) {
    renderAmbient(performance.now());
  }
}

export function confettiBurst(originX = width / 2, originY = height * 0.42, count = 68) {
  if (prefersReduced() || !fxCtx) return;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 7 + 2.5;
    fxParticles.push({
      type: 'confetti',
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3.6,
      gravity: 0.16,
      drag: 0.985,
      size: Math.random() * 7 + 5,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      life: 1,
      decay: 0.009 + Math.random() * 0.006,
      rot: Math.random() * Math.PI,
      vRot: (Math.random() - 0.5) * 0.22
    });
  }
  startFxLoop();
}

export function launchFireworks(durationMs = 4600) {
  if (prefersReduced() || !fxCtx) return;
  fireworksActiveUntil = Math.max(fireworksActiveUntil, performance.now() + durationMs);
  spawnRocket();
  spawnRocket();
  startFxLoop();
}
