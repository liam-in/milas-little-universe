/**
 * Mila's Little Universe — Mini Games Hub
 * 1. Memory Match Card (photo-ready + symbols)
 * 2. Catch the Falling Stars (responsive canvas arcade)
 * 3. How Well Do You Know Mila? (interactive trivia quiz)
 */

import { GALLERIES } from '../data/galleries.js';
import { QUIZ_QUESTIONS } from '../data/content.js';
import { confettiBurst } from './effects.js';
import { renderMascot } from './mascots.js';

const SCORE_KEY = 'mila_universe_game_scores';

let activeCleanup = null;

function loadScores() {
  try {
    return JSON.parse(localStorage.getItem(SCORE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveScore(key, value, lowerIsBetter = false) {
  const scores = loadScores();
  const prev = scores[key];
  if (
    prev === undefined ||
    (lowerIsBetter ? value < prev : value > prev)
  ) {
    scores[key] = value;
    try {
      localStorage.setItem(SCORE_KEY, JSON.stringify(scores));
    } catch {
      // Ignore storage errors
    }
    return true;
  }
  return false;
}

export function cleanupGames() {
  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }
}

export function mountGamesView(container, notify) {
  cleanupGames();

  let currentTab = 'memory';

  const renderShell = () => {
    container.innerHTML = `
      <section class="view-panel">
        <div class="section-header">
          <div class="section-eyebrow">✦ Cozy Game Night</div>
          <h1 class="section-title">Little <em>Games</em></h1>
          <p class="section-subtitle">
            Quest kecil bernuansa malam mabar — ringan, santai, dan dibuat untuk menemani waktu istirahatmu tanpa tekanan apa pun.
          </p>
          <div class="header-mascot-slot">
            ${renderMascot('gamer', 'Cozy Quest Mode')}
          </div>
        </div>

        <div class="games-tabs" role="tablist" aria-label="Choose a mini game">
          <button type="button" role="tab" class="game-tab ${currentTab === 'memory' ? 'is-active' : ''}" data-game="memory">
            🃏 Cozy Memory Match
          </button>
          <button type="button" role="tab" class="game-tab ${currentTab === 'stars' ? 'is-active' : ''}" data-game="stars">
            🌟 Catch the Starlight
          </button>
          <button type="button" role="tab" class="game-tab ${currentTab === 'quiz' ? 'is-active' : ''}" data-game="quiz">
            💖 Cozy Mila Quiz
          </button>
        </div>

        <div class="glass-card game-arena" id="game-arena"></div>
      </section>
    `;

    container.querySelectorAll('.game-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentTab = btn.dataset.game;
        container.querySelectorAll('.game-tab').forEach((b) =>
          b.classList.toggle('is-active', b === btn)
        );
        mountActiveGame();
      });
    });

    mountActiveGame();
  };

  const mountActiveGame = () => {
    cleanupGames();
    const arena = container.querySelector('#game-arena');
    if (!arena) return;
    if (currentTab === 'memory') mountMemoryGame(arena, notify);
    else if (currentTab === 'stars') mountStarCatcher(arena, notify);
    else mountQuizGame(arena, notify);
  };

  renderShell();
}

/* ==========================================================================
   Game 1: Memory Match
   ========================================================================== */
function mountMemoryGame(arena, notify) {
  const basePairs = (GALLERIES.games || []).slice(0, 8);
  let deck = [];
  let flipped = [];
  let matchedCount = 0;
  let moves = 0;
  let seconds = 0;
  let timerId = null;
  let lockBoard = false;

  const stopTimer = () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  const startNewGame = () => {
    stopTimer();
    const doubled = [...basePairs, ...basePairs].map((item, i) => ({
      ...item,
      uid: `${item.id}-${i}`
    }));
    // Fisher-Yates shuffle
    for (let i = doubled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
    }
    deck = doubled;
    flipped = [];
    matchedCount = 0;
    moves = 0;
    seconds = 0;
    lockBoard = false;
    render();
  };

  const startTimerIfNeeded = () => {
    if (timerId) return;
    timerId = setInterval(() => {
      seconds++;
      const t = arena.querySelector('#mem-time');
      if (t) t.textContent = `${seconds}s`;
    }, 1000);
  };

  const render = () => {
    const scores = loadScores();
    const best = scores.memoryMoves ? `${scores.memoryMoves} moves` : '—';

    arena.innerHTML = `
      <div class="game-hud">
        <div class="hud-pills">
          <span class="hud-pill">Moves: <span id="mem-moves">${moves}</span></span>
          <span class="hud-pill">Time: <span id="mem-time">${seconds}s</span></span>
          <span class="hud-pill">Best: ${best}</span>
        </div>
        <button type="button" class="btn btn-soft btn-sm" id="mem-restart">↻ Restart</button>
      </div>
      <div class="memory-grid" id="mem-grid"></div>
      <p style="text-align:center;font-size:0.82rem;color:var(--section-ink-muted);margin-top:16px;">
        Cocokkan 8 pasangan ikon cozy game night! Opsional: ganti ikon dengan <code>mila-XX.jpg</code> / <code>mabar-XX.jpg</code> di <code>data/galleries.js</code>.
      </p>
    `;

    arena.querySelector('#mem-restart')?.addEventListener('click', startNewGame);

    const grid = arena.querySelector('#mem-grid');
    deck.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mem-card';
      btn.dataset.idx = String(idx);
      btn.setAttribute('aria-label', 'Hidden memory card');

      const frontContent = card.src
        ? `<img src="${card.src}" alt="${card.label}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div style="display:none;flex-direction:column;align-items:center;gap:4px;"><span class="mem-symbol" aria-hidden="true">${card.symbol}</span><span class="mem-label">${card.label}</span></div>`
        : `<span class="mem-symbol" aria-hidden="true">${card.symbol}</span><span class="mem-label">${card.label}</span>`;

      btn.innerHTML = `
        <div class="mem-card-inner">
          <div class="mem-face mem-back" aria-hidden="true">✦</div>
          <div class="mem-face mem-front">${frontContent}</div>
        </div>
      `;

      btn.addEventListener('click', () => handleFlip(btn, idx));
      grid.appendChild(btn);
    });
  };

  const handleFlip = (btn, idx) => {
    if (lockBoard || btn.classList.contains('is-flipped') || btn.classList.contains('is-matched')) {
      return;
    }
    startTimerIfNeeded();
    btn.classList.add('is-flipped');
    flipped.push({ btn, card: deck[idx] });

    if (flipped.length === 2) {
      moves++;
      const movesEl = arena.querySelector('#mem-moves');
      if (movesEl) movesEl.textContent = String(moves);

      const [a, b] = flipped;
      if (a.card.id === b.card.id) {
        a.btn.classList.add('is-matched');
        b.btn.classList.add('is-matched');
        flipped = [];
        matchedCount++;

        if (matchedCount === basePairs.length) {
          stopTimer();
          const isNewBest = saveScore('memoryMoves', moves, true);
          confettiBurst();
          notify(
            isNewBest
              ? `Yay! Rekor baru: ${moves} langkah! ✨`
              : `Berhasil! Selesai dalam ${moves} langkah & ${seconds}s!`
          );
          setTimeout(() => {
            const bestPill = arena.querySelector('.hud-pill:nth-child(3)');
            if (bestPill) {
              const s = loadScores();
              bestPill.textContent = `Best: ${s.memoryMoves} moves`;
            }
          }, 200);
        }
      } else {
        lockBoard = true;
        setTimeout(() => {
          a.btn.classList.remove('is-flipped');
          b.btn.classList.remove('is-flipped');
          flipped = [];
          lockBoard = false;
        }, 680);
      }
    }
  };

  activeCleanup = stopTimer;
  startNewGame();
}

/* ==========================================================================
   Game 2: Catch the Falling Stars (Canvas Arcade)
   ========================================================================== */
function mountStarCatcher(arena, notify) {
  const scores = loadScores();
  let highScore = scores.starCatcher || 0;
  let score = 0;
  let lives = 3;
  let combo = 0;
  let running = false;
  let rafId = null;
  let items = [];
  let lastSpawn = 0;
  let keys = { left: false, right: false };

  arena.innerHTML = `
    <div class="game-hud">
      <div class="hud-pills">
        <span class="hud-pill">Score: <span id="sc-score">0</span></span>
        <span class="hud-pill">Lives: <span id="sc-lives">❤️❤️❤️</span></span>
        <span class="hud-pill">Best: <span id="sc-best">${highScore}</span></span>
      </div>
      <button type="button" class="btn btn-soft btn-sm" id="sc-reset">↻ Restart</button>
    </div>
    <div class="star-game-wrap">
      <canvas id="star-catcher-canvas" width="560" height="360"></canvas>
      <div class="star-game-overlay" id="sc-overlay">
        <h4>Catch the Falling Stars</h4>
        <p>Tangkap bintang emas (+10) &amp; kue (+25), hindari awan hujan! Geser mouse, sentuh layar, atau tekan tombol panah.</p>
        <button type="button" class="btn btn-primary" id="sc-start">✦ Start Game</button>
      </div>
    </div>
    <p class="star-controls-hint">Kontrol: Geser cursor / jari di area langit, atau tombol ← →</p>
  `;

  const canvas = arena.querySelector('#star-catcher-canvas');
  const ctx = canvas.getContext('2d');
  const overlay = arena.querySelector('#sc-overlay');
  const scoreEl = arena.querySelector('#sc-score');
  const livesEl = arena.querySelector('#sc-lives');
  const bestEl = arena.querySelector('#sc-best');

  const W = canvas.width;
  const H = canvas.height;
  const player = { x: W / 2, y: H - 42, w: 74, h: 24 };

  const syncHUD = () => {
    if (scoreEl) scoreEl.textContent = String(score);
    if (livesEl) livesEl.textContent = lives > 0 ? '❤️'.repeat(lives) : '💔';
    if (bestEl) bestEl.textContent = String(highScore);
  };

  const drawBackdrop = () => {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#2d234a');
    g.addColorStop(0.62, '#584480');
    g.addColorStop(1, '#e8bfd4');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Subtle static stars
    ctx.fillStyle = 'rgba(255,248,224,0.55)';
    for (let i = 0; i < 24; i++) {
      const sx = (i * 97) % W;
      const sy = (i * 53) % (H * 0.72);
      ctx.beginPath();
      ctx.arc(sx, sy, i % 3 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawPlayer = () => {
    ctx.save();
    ctx.translate(player.x, player.y);
    // Cute pastel basket
    ctx.fillStyle = '#fff5ea';
    ctx.strokeStyle = '#e8c478';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-player.w / 2, -player.h / 2, player.w, player.h, [6, 6, 16, 16]);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#d97ca3';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦ MILA ✦', 0, 1);
    ctx.restore();
  };

  const spawnItem = () => {
    const roll = Math.random();
    let type = 'star';
    let emoji = '🌟';
    let points = 10;
    if (roll > 0.78) {
      type = 'cloud';
      emoji = '🌧️';
      points = 0;
    } else if (roll > 0.64) {
      type = 'cake';
      emoji = '🧁';
      points = 25;
    }
    items.push({
      x: 28 + Math.random() * (W - 56),
      y: -24,
      vy: 2.2 + Math.random() * 1.9 + Math.min(score / 320, 2.2),
      type,
      emoji,
      points
    });
  };

  const endGame = () => {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;

    const isBest = saveScore('starCatcher', score, false);
    if (isBest) {
      highScore = score;
      syncHUD();
      confettiBurst();
      notify(`Rekor baru Catch the Stars: ${score}! 🌟`);
    }

    overlay.style.display = 'flex';
    overlay.innerHTML = `
      <h4>${isBest ? 'New High Score!' : 'Sweet Run!'}</h4>
      <p>Kamu menangkap <strong>${score}</strong> poin cahaya bintang.</p>
      <button type="button" class="btn btn-primary" id="sc-start-again">↻ Play Again</button>
    `;
    overlay.querySelector('#sc-start-again')?.addEventListener('click', startGame);
  };

  const loop = (now) => {
    if (!running) return;

    if (keys.left) player.x -= 6.2;
    if (keys.right) player.x += 6.2;
    player.x = Math.max(player.w / 2 + 8, Math.min(W - player.w / 2 - 8, player.x));

    const spawnEvery = Math.max(460, 920 - score * 2);
    if (now - lastSpawn > spawnEvery) {
      lastSpawn = now;
      spawnItem();
    }

    drawBackdrop();

    items = items.filter((it) => {
      it.y += it.vy;

      // Draw item
      ctx.font = '28px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(it.emoji, it.x, it.y);

      // Collision check
      const hitX = Math.abs(it.x - player.x) < player.w / 2 + 12;
      const hitY = Math.abs(it.y - player.y) < player.h / 2 + 14;
      if (hitX && hitY) {
        if (it.type === 'cloud') {
          lives--;
          combo = 0;
          syncHUD();
          if (lives <= 0) {
            setTimeout(endGame, 60);
          }
        } else {
          combo++;
          score += it.points + (combo >= 4 ? 5 : 0);
          syncHUD();
        }
        return false;
      }
      return it.y < H + 30;
    });

    drawPlayer();

    if (combo >= 3) {
      ctx.fillStyle = '#ffe59c';
      ctx.font = 'bold 14px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`Combo ×${combo} ✨`, W - 16, 26);
    }

    if (running) rafId = requestAnimationFrame(loop);
  };

  const startGame = () => {
    score = 0;
    lives = 3;
    combo = 0;
    items = [];
    lastSpawn = performance.now();
    running = true;
    overlay.style.display = 'none';
    syncHUD();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
  };

  const updatePointerX = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    const ratio = W / rect.width;
    player.x = Math.max(
      player.w / 2 + 8,
      Math.min(W - player.w / 2 - 8, (clientX - rect.left) * ratio)
    );
  };

  const onMouseMove = (e) => {
    if (running) updatePointerX(e.clientX);
  };
  const onTouchMove = (e) => {
    if (running && e.touches[0]) {
      e.preventDefault();
      updatePointerX(e.touches[0].clientX);
    }
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') keys.left = true;
    if (e.key === 'ArrowRight') keys.right = true;
  };
  const onKeyUp = (e) => {
    if (e.key === 'ArrowLeft') keys.left = false;
    if (e.key === 'ArrowRight') keys.right = false;
  };

  canvas.addEventListener('mousemove', onMouseMove);
  canvas.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  arena.querySelector('#sc-start')?.addEventListener('click', startGame);
  arena.querySelector('#sc-reset')?.addEventListener('click', startGame);

  drawBackdrop();
  drawPlayer();

  activeCleanup = () => {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    canvas.removeEventListener('mousemove', onMouseMove);
    canvas.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}

/* ==========================================================================
   Game 3: How Well Do You Know Mila? (Trivia Quiz)
   ========================================================================== */
function mountQuizGame(arena, notify) {
  let idx = 0;
  let score = 0;
  let answered = false;
  const total = QUIZ_QUESTIONS.length;

  const render = () => {
    const scores = loadScores();
    const best = scores.quizScore !== undefined ? `${scores.quizScore}/${total}` : '—';

    if (idx >= total) {
      const isBest = saveScore('quizScore', score, false);
      if (score >= Math.ceil(total * 0.6)) confettiBurst();
      const message =
        score === total
          ? 'Sempurna! Kamu mengenal dunia kecil Mila luar dalam! 💖'
          : score >= Math.ceil(total * 0.6)
            ? 'Manis sekali! Hampir semuanya benar — penuh perhatian banget! ✨'
            : 'Lucu banget! Yuk coba lagi sambil senyum-senyum. 🌸';

      arena.innerHTML = `
        <div class="quiz-result">
          <div class="score-ring">${score}/${total}</div>
          <h3 class="font-display" style="font-size:2rem;margin-bottom:8px;">
            ${isBest ? 'New Best Score!' : 'Quiz Complete'}
          </h3>
          <p style="color:var(--section-ink-muted);max-width:42ch;margin:0 auto 22px;">${message}</p>
          <button type="button" class="btn btn-primary" id="quiz-retry">↻ Play Again</button>
        </div>
      `;
      arena.querySelector('#quiz-retry')?.addEventListener('click', () => {
        idx = 0;
        score = 0;
        answered = false;
        render();
      });
      if (isBest) notify(`Rekor kuis baru: ${score}/${total}! 💖`);
      return;
    }

    const q = QUIZ_QUESTIONS[idx];
    const pct = Math.round(((idx) / total) * 100);

    arena.innerHTML = `
      <div class="game-hud">
        <div class="hud-pills">
          <span class="hud-pill">Question ${idx + 1} / ${total}</span>
          <span class="hud-pill">Score: ${score}</span>
          <span class="hud-pill">Best: ${best}</span>
        </div>
      </div>
      <div class="quiz-box">
        <div class="quiz-progress">
          <div class="quiz-progress-bar" style="width:${pct}%"></div>
        </div>
        <h3 class="quiz-question">${q.q}</h3>
        <div class="quiz-options" id="quiz-options">
          ${q.options
            .map(
              (opt, i) =>
                `<button type="button" class="quiz-option" data-opt="${i}">${opt}</button>`
            )
            .join('')}
        </div>
        <div id="quiz-feedback-slot"></div>
      </div>
    `;

    arena.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.opt);
        const isCorrect = chosen === q.answer;
        if (isCorrect) score++;

        arena.querySelectorAll('.quiz-option').forEach((b, i) => {
          b.disabled = true;
          if (i === q.answer) b.classList.add('is-correct');
          else if (i === chosen && !isCorrect) b.classList.add('is-wrong');
        });

        const slot = arena.querySelector('#quiz-feedback-slot');
        if (slot) {
          slot.innerHTML = `
            <div class="quiz-feedback">
              <strong>${isCorrect ? '✨ Benar sekali!' : '🌷 Hampir tepat!'}</strong>
              ${q.funFact}
            </div>
            <div style="text-align:right;">
              <button type="button" class="btn btn-primary btn-sm" id="quiz-next">
                ${idx + 1 === total ? 'See Result ✦' : 'Next Question →'}
              </button>
            </div>
          `;
          slot.querySelector('#quiz-next')?.addEventListener('click', () => {
            idx++;
            answered = false;
            render();
          });
        }
      });
    });
  };

  render();
}
