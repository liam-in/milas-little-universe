/**
 * Mila's Little Universe — Main SPA Controller
 * Hash-routing across 7 unique sections without reloading the page
 * so the audio player stays seamlessly alive.
 */

import {
  SITE_CONFIG,
  NAV_ITEMS,
  INTRO_CONTENT,
  WELCOME_CONTENT,
  LETTER_CONTENT,
  WISH_CONTENT,
  WISH_COLORS,
  POEM_CONTENT,
  INITIAL_WISHES,
  SURPRISE_CONTENT,
  SECRET_CONTENT
} from '../data/content.js';
import { GALLERIES, MEMORY_FILTERS } from '../data/galleries.js';
import { AudioPlayerEngine } from './audio-player.js';
import { initLightbox, openLightbox, createPolaroidElement } from './gallery.js';
import { initEffects, setEffectsTheme, setEffectsPaused, confettiBurst, launchFireworks } from './effects.js';
import { mountGamesView, cleanupGames } from './games.js';
import { renderMascot } from './mascots.js';

const STORAGE_WISHES_KEY = 'mila_universe_wall_wishes';
const STORAGE_CAKE_WISH_KEY = 'mila_universe_cake_wishes';
const STORAGE_CLAIMED_KEY = 'mila_universe_claimed_coupons';
const STORAGE_GIFT_KEY = 'mila_universe_gift_opened';

const VALID_VIEWS = NAV_ITEMS.map((item) => item.id);

let audioPlayer;
let activeView = 'welcome';
let letterOpened = false;
let micStream = null;
let micAudioCtx = null;
let secretTimer = null;

/* ==========================================================================
   Helpers
   ========================================================================== */
function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(message) {
  const host = document.getElementById('toast-container');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => {
    el.classList.add('is-hiding');
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

function stopMicListener() {
  if (micStream) {
    micStream.getTracks().forEach((t) => t.stop());
    micStream = null;
  }
  if (micAudioCtx) {
    micAudioCtx.close().catch(() => {});
    micAudioCtx = null;
  }
}

function stopSecretTimer() {
  if (secretTimer) {
    clearInterval(secretTimer);
    secretTimer = null;
  }
}

const STORY_FLOW_LABELS = {
  welcome: 'Lanjut ke Foto & Mabar',
  memories: 'Lanjut ke Surat Untukmu',
  letter: 'Lanjut ke Make a Wish',
  wish: 'Lanjut ke Little Games',
  games: 'Lanjut ke Doa & Puisi',
  wishes: 'Lanjut ke Penutup Kecil',
  surprise: 'Lanjut ke Menu Rahasia'
};

function footerHTML(viewId = activeView) {
  const idx = VALID_VIEWS.indexOf(viewId);
  const nextId = idx >= 0 && idx < VALID_VIEWS.length - 1 ? VALID_VIEWS[idx + 1] : null;
  const nextBtn = nextId
    ? `<div class="story-next-wrap">
         <span class="story-step-pill">Bagian ${idx + 1} / ${VALID_VIEWS.length}</span>
         <a href="#${nextId}" class="btn btn-primary story-next-btn">${STORY_FLOW_LABELS[viewId] || 'Lanjut'} →</a>
       </div>`
    : `<div class="story-next-wrap">
         <span class="story-step-pill">Bagian ${VALID_VIEWS.length} / ${VALID_VIEWS.length} • Selesai</span>
         <a href="#welcome" class="btn btn-soft story-next-btn">↺ Kembali ke Awal</a>
       </div>`;

  return `
    ${nextBtn}
    <footer class="universe-footer">
      <p>${SITE_CONFIG.siteTitle} • ${SITE_CONFIG.tagline}</p>
      <p class="hand-sign">${SITE_CONFIG.madeBy}</p>
    </footer>
  `;
}

/* ==========================================================================
   Navigation Shell
   ========================================================================== */
function buildNavigation() {
  const desktop = document.getElementById('desktop-nav-links');
  if (desktop) {
    desktop.innerHTML = NAV_ITEMS.map(
      (item) =>
        `<a href="#${item.id}" class="nav-link" data-nav="${item.id}"><span class="nav-emoji" aria-hidden="true">${item.emoji}</span>${item.label}</a>`
    ).join('');
  }

  const dock = document.getElementById('mobile-dock');
  if (dock) {
    const primary = ['welcome', 'memories', 'wish', 'surprise'];
    dock.innerHTML =
      primary
        .map((id) => {
          const item = NAV_ITEMS.find((n) => n.id === id);
          return `<a href="#${item.id}" class="dock-item" data-nav="${item.id}"><span class="dock-icon" aria-hidden="true">${item.emoji}</span><span>${item.short}</span></a>`;
        })
        .join('') +
      `<button type="button" class="dock-item" id="open-menu-sheet" aria-label="Open all menus"><span class="dock-icon" aria-hidden="true">☰</span><span>More</span></button>`;
  }

  const sheetGrid = document.getElementById('sheet-nav-grid');
  const sheet = document.getElementById('mobile-menu-sheet');
  if (sheetGrid) {
    sheetGrid.innerHTML = NAV_ITEMS.map(
      (item) =>
        `<a href="#${item.id}" class="sheet-nav-item" data-nav="${item.id}"><span aria-hidden="true">${item.emoji}</span><span>${item.label}</span></a>`
    ).join('');
  }

  document.getElementById('open-menu-sheet')?.addEventListener('click', () => {
    sheet?.classList.add('is-open');
  });
  document.getElementById('close-menu-sheet')?.addEventListener('click', () => {
    sheet?.classList.remove('is-open');
  });
  sheet?.addEventListener('click', (e) => {
    if (e.target === sheet || e.target.closest('a[data-nav]')) {
      sheet.classList.remove('is-open');
    }
  });
}

function updateActiveNav(viewId) {
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.nav === viewId);
    if (el.dataset.nav === viewId) {
      el.setAttribute('aria-current', 'page');
    } else {
      el.removeAttribute('aria-current');
    }
  });
}

/* ==========================================================================
   Router
   ========================================================================== */
function getRouteFromHash() {
  const hashPath = window.location.hash.replace('#', '').split('?')[0].trim().toLowerCase();
  return VALID_VIEWS.includes(hashPath) ? hashPath : 'welcome';
}

function isOwnerPreviewMode() {
  const searchParams = new URLSearchParams(window.location.search);
  const hashQuery = window.location.hash.includes('?')
    ? window.location.hash.split('?')[1]
    : '';
  const hashParams = new URLSearchParams(hashQuery);
  return searchParams.get('preview') === '1' || hashParams.get('preview') === '1';
}

function navigateTo(viewId, updateHash = true) {
  const next = VALID_VIEWS.includes(viewId) ? viewId : 'welcome';
  if (updateHash && window.location.hash !== `#${next}`) {
    window.location.hash = next;
    return;
  }

  cleanupGames();
  stopMicListener();
  stopSecretTimer();
  setEffectsPaused(false);

  activeView = next;
  document.body.dataset.section = next;
  setEffectsTheme(next);
  audioPlayer?.onSectionChange(next);
  updateActiveNav(next);

  const root = document.getElementById('view-root');
  if (!root) return;

  switch (next) {
    case 'welcome':
      renderWelcome(root);
      break;
    case 'memories':
      renderMemories(root);
      break;
    case 'letter':
      renderLetter(root);
      break;
    case 'wish':
      renderWish(root);
      break;
    case 'games':
      mountGamesView(root, showToast);
      root.insertAdjacentHTML('beforeend', footerHTML('games'));
      break;
    case 'wishes':
      renderWishes(root);
      showToast('♪ Memutar: What If I Call (Merry Christmas, i miss you)');
      break;
    case 'surprise':
      renderSurprise(root);
      break;
    case 'secret':
      renderSecret(root);
      break;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================================
   1. WELCOME VIEW
   ========================================================================== */
function renderWelcome(root) {
  const c = WELCOME_CONTENT;
  root.innerHTML = `
    <section class="view-panel">
      <div class="hero-grid">
        <div>
          <div class="hero-badge">${c.badge}</div>
          <h1 class="hero-title">${c.titleLine1}<span>${c.titleLine2}</span></h1>
          <p class="hero-tagline">“${SITE_CONFIG.tagline}”</p>
          <p class="hero-desc">${c.description}</p>
          <div class="hero-actions">
            <a href="#memories" class="btn btn-primary">✦ Buka Pelan-Pelan</a>
            <button type="button" class="btn btn-soft" id="hero-music-btn">
              ${audioPlayer?.isPlaying ? '❚❚ Jeda Musik' : '♪ Putar Musik'}
            </button>
          </div>
          <div class="hero-stats">
            ${c.stats
              .map(
                (s) =>
                  `<div class="hero-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`
              )
              .join('')}
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-orbit-ring" aria-hidden="true"></div>
          <div class="hero-stack" id="hero-polaroid-stack"></div>
          <div class="hero-mascot-corner">
            ${renderMascot('wave', 'Hai, Mila ✦')}
          </div>
        </div>
      </div>

      <div class="destinations-section">
        <div class="destinations-heading">
          <h2>Isi Ruang Kecil untuk Kamu</h2>
          <p>Pilih bagian mana pun yang ingin kamu buka lebih dulu.</p>
        </div>
        <div class="destinations-grid">
          ${c.destinations
            .map(
              (d) => `
                <a href="#${d.id}" class="dest-card" style="--card-glow:${d.glow}">
                  <div class="dest-icon" aria-hidden="true">${d.icon}</div>
                  <h3 class="dest-title">${d.title}</h3>
                  <p class="dest-desc">${d.desc}</p>
                  <span class="dest-cta">Buka →</span>
                </a>
              `
            )
            .join('')}
        </div>
      </div>
      ${footerHTML()}
    </section>
  `;

  const stack = root.querySelector('#hero-polaroid-stack');
  const welcomePhotos = GALLERIES.welcome || [];
  welcomePhotos.slice(0, 3).forEach((item, i) => {
    const card = createPolaroidElement(item, i, (idx) => openLightbox(welcomePhotos, idx));
    stack?.appendChild(card);
  });

  root.querySelector('#hero-music-btn')?.addEventListener('click', (e) => {
    audioPlayer.togglePlay();
    e.currentTarget.textContent = audioPlayer.isPlaying
      ? '❚❚ Jeda Musik'
      : '♪ Putar Musik';
    if (audioPlayer.isPlaying) {
      confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.36, 44);
      showToast('Musik latar dimulai — nikmati pelan-pelan ya, Mila ♪');
    }
  });
}

/* ==========================================================================
   2. MEMORIES VIEW (Polaroid Wall + Filter + Lightbox Slideshow)
   ========================================================================== */
function renderMemories(root) {
  let activeFilter = 'all';
  const allItems = GALLERIES.memories || [];

  root.innerHTML = `
    <section class="view-panel">
      <div class="section-header">
        <div class="section-eyebrow">✦ Foto Solo Mila &amp; Mabar Online</div>
        <h1 class="section-title">Little Pieces of You <em>&amp; Our Game Nights</em></h1>
        <p class="section-subtitle">
          Walau kita belum pernah bertemu di dunia nyata, melihat foto-foto keseharianmu dan bermain game bareng di balik layar selalu jadi bagian paling menenangkan bagiku.
        </p>
        <div class="header-mascot-slot">
          ${renderMascot('gamer', 'Dua layar, satu tawa 🎮')}
        </div>
      </div>

      <div class="memories-toolbar">
        <div class="filter-chips" id="memory-filters" role="tablist" aria-label="Filter galeri">
          ${MEMORY_FILTERS.map(
            (f) =>
              `<button type="button" role="tab" aria-selected="${f.id === activeFilter}" class="filter-chip ${f.id === activeFilter ? 'is-active' : ''}" data-filter="${f.id}">${f.label}</button>`
          ).join('')}
        </div>
        <button type="button" class="btn btn-soft btn-sm" id="mem-slideshow-start">▶ Putar Slideshow</button>
      </div>

      <div id="memories-content"></div>
      ${footerHTML()}
    </section>
  `;

  const host = root.querySelector('#memories-content');

  const getFiltered = () =>
    activeFilter === 'all'
      ? allItems
      : allItems.filter((item) => item.category === activeFilter);

  const renderSubsection = (title, subtitle, items, gridClass) => {
    if (!items.length) return;
    const section = document.createElement('div');
    section.className = 'gallery-group';
    section.innerHTML = `
      <div class="gallery-group-header">
        <h2>${title}</h2>
        <p>${subtitle}</p>
      </div>
      <div class="${gridClass}"></div>
    `;
    const grid = section.querySelector(`.${gridClass}`);
    items.forEach((item, i) => {
      grid.appendChild(createPolaroidElement(item, i, (idx) => openLightbox(items, idx)));
    });
    host.appendChild(section);
  };

  const renderGrid = () => {
    host.innerHTML = '';
    if (activeFilter === 'all') {
      renderSubsection(
        '✦ Her Daily Moments',
        'Potret solo keseharianmu yang selalu bikin tenang saat aku melihatnya dari jauh.',
        allItems.filter((item) => item.category === 'her-moments'),
        'memories-grid memories-grid--solo'
      );
      renderSubsection(
        '🎮 Game Night Screenshots',
        'Tangkapan layar malam mabar online kita — bingkai lebar 16:10 supaya tampilan game tetap utuh.',
        allItems.filter((item) => item.category === 'game-nights'),
        'memories-grid memories-grid--mabar'
      );
    } else if (activeFilter === 'her-moments') {
      renderSubsection(
        '✦ Her Daily Moments',
        'Foto solo Mila sehari-hari (slot assets/photos/memories/mila-XX.jpg).',
        getFiltered(),
        'memories-grid memories-grid--solo'
      );
    } else {
      renderSubsection(
        '🎮 Game Night Screenshots',
        'Screenshot momen mabar online kita (slot assets/photos/memories/mabar-XX.jpg).',
        getFiltered(),
        'memories-grid memories-grid--mabar'
      );
    }
  };

  root.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      root.querySelectorAll('.filter-chip').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      renderGrid();
    });
  });

  root.querySelector('#mem-slideshow-start')?.addEventListener('click', () => {
    const items = getFiltered();
    if (!items.length) return;
    openLightbox(items, 0);
    document.getElementById('lb-slideshow-btn')?.click();
  });

  renderGrid();
}

/* ==========================================================================
   3. LETTER VIEW (Interactive Wax-Seal Envelope)
   ========================================================================== */
function renderLetter(root) {
  const L = LETTER_CONTENT;
  const letterPhotos = GALLERIES.letter || [];

  root.innerHTML = `
    <section class="view-panel">
      <div class="section-header">
        <div class="section-eyebrow">✦ Candlelit Parchment</div>
        <h1 class="section-title">Surat <em>Untukmu</em></h1>
        <p class="section-subtitle">
          Dari aku untuk Mila — ucapan ulang tahun dan permintaan maaf yang tulus, tanpa alasan pembenaran dan tanpa paksaan apa pun.
        </p>
        <div class="header-mascot-slot">
          ${renderMascot('letter', 'Dengan rendah hati ✉')}
        </div>
      </div>

      <div class="letter-stage">
        <div id="letter-slot" style="width:100%;display:flex;flex-direction:column;align-items:center;"></div>

        <div class="letter-polaroids">
          <h3>Foto Solo &amp; Mabar yang Mengingatkanku Padamu</h3>
          <div class="letter-polaroids-grid" id="letter-polaroids-grid"></div>
        </div>
      </div>
      ${footerHTML()}
    </section>
  `;

  const slot = root.querySelector('#letter-slot');

  const drawClosedEnvelope = () => {
    slot.innerHTML = `
      <div class="envelope-wrap">
        <div class="envelope-card" id="envelope-card">
          <div class="envelope-flap"></div>
          <div class="envelope-bottom"></div>
          <div class="envelope-recipient">
            <small>${escapeHtml(L.recipientLabel)}</small>
            <strong>${escapeHtml(L.recipientName)}</strong>
          </div>
          <button type="button" class="wax-seal-btn" id="open-letter-btn" aria-label="Break wax seal and open letter">
            <span>${escapeHtml(L.sealMonogram)}</span>
            <small>Open</small>
          </button>
        </div>
      </div>
      <p class="envelope-hint">Klik segel lilin emas <strong>“${escapeHtml(L.sealMonogram)}”</strong> untuk membuka surat ✨</p>
    `;

    slot.querySelector('#open-letter-btn')?.addEventListener('click', () => {
      const card = slot.querySelector('#envelope-card');
      card?.classList.add('is-opening');
      confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.44, 34);
      setTimeout(() => {
        letterOpened = true;
        drawOpenPaper();
      }, 620);
    });
  };

  const drawOpenPaper = () => {
    slot.innerHTML = `
      <article class="letter-paper">
        <p class="letter-date">${escapeHtml(L.dateLabel)}</p>
        <h2 class="letter-salutation">${escapeHtml(L.salutation)}</h2>
        <div class="letter-body">
          ${L.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>
        <div class="letter-closing">
          <p>${escapeHtml(L.closingLine)}</p>
          <div class="letter-signature">${escapeHtml(L.signature)}</div>
        </div>
        <p class="letter-ps">${escapeHtml(L.ps)}</p>
        <div class="letter-actions">
          <button type="button" class="btn btn-soft btn-sm" id="fold-letter-btn">↺ Lipat Amplop Lagi</button>
          <a href="#wish" class="btn btn-primary btn-sm">Lanjut: Make a Wish →</a>
        </div>
      </article>
    `;

    slot.querySelector('#fold-letter-btn')?.addEventListener('click', () => {
      letterOpened = false;
      drawClosedEnvelope();
    });
  };

  if (letterOpened) drawOpenPaper();
  else drawClosedEnvelope();

  const pGrid = root.querySelector('#letter-polaroids-grid');
  letterPhotos.forEach((item, i) => {
    pGrid?.appendChild(createPolaroidElement(item, i, (idx) => openLightbox(letterPhotos, idx)));
  });
}

/* ==========================================================================
   4. MAKE A WISH VIEW (Interactive Birthday Cake & Candles)
   ========================================================================== */
function renderWish(root) {
  const count = WISH_CONTENT.candleCount || 5;
  const candles = Array.from({ length: count }, () => true); // true = lit

  root.innerHTML = `
    <section class="view-panel">
      <div class="section-header">
        <div class="section-eyebrow">✦ Birthday Ritual</div>
        <h1 class="section-title">Make a <em>Wish</em></h1>
        <p class="section-subtitle">
          Semoga tahun baru usiamu lebih ringan, damai, penuh senyum, dan perlahan menyembuhkan luka dari kata-kata kemarin.
        </p>
      </div>

      <div class="wish-stage">
        <div class="glass-card cake-panel" id="cake-panel">
          <div class="cake-glow" aria-hidden="true"></div>
          <div class="cake-wrap">
            <div class="candles-row" id="candles-row">
              ${candles
                .map(
                  (_, i) => `
                  <button type="button" class="candle-btn" data-candle="${i}" aria-label="Blow out candle ${i + 1}">
                    <span class="smoke-puff" aria-hidden="true"></span>
                    <span class="flame" aria-hidden="true"></span>
                    <span class="candle-wick" aria-hidden="true"></span>
                    <span class="candle-body" aria-hidden="true"></span>
                  </button>
                `
                )
                .join('')}
            </div>

            <!-- Layered Pastel Birthday Cake SVG -->
            <svg class="cake-svg" viewBox="0 0 320 215" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pastel birthday cake">
              <!-- Plate -->
              <ellipse cx="160" cy="188" rx="138" ry="18" fill="#F2E7FA" fill-opacity="0.92"/>
              <ellipse cx="160" cy="185" rx="116" ry="12" fill="#FFFFFF" fill-opacity="0.85"/>
              <!-- Bottom Tier -->
              <rect x="52" y="114" width="216" height="70" rx="20" fill="url(#tierBottom)"/>
              <!-- Bottom Frosting Drips -->
              <path d="M52 128 C66 146 84 146 96 130 C110 152 128 152 142 132 C158 154 178 154 192 132 C208 152 224 148 238 130 C252 145 262 140 268 128 V116 H52 Z" fill="#FFF8F1"/>
              <!-- Bottom Pearls -->
              <g fill="#F6D58E">
                <circle cx="72" cy="176" r="5"/><circle cx="96" cy="178" r="5"/><circle cx="120" cy="179" r="5"/>
                <circle cx="144" cy="180" r="5"/><circle cx="168" cy="180" r="5"/><circle cx="192" cy="179" r="5"/>
                <circle cx="216" cy="178" r="5"/><circle cx="240" cy="176" r="5"/>
              </g>
              <!-- Top Tier -->
              <rect x="86" y="54" width="148" height="64" rx="18" fill="url(#tierTop)"/>
              <!-- Top Frosting Drips -->
              <path d="M86 68 C98 84 114 84 124 70 C136 88 152 88 164 72 C176 88 194 86 206 70 C216 82 226 78 234 68 V56 H86 Z" fill="#FFFDF9"/>
              <!-- Little Sprinkles -->
              <g stroke-linecap="round" stroke-width="3">
                <path d="M114 102 L122 98" stroke="#E8C478"/>
                <path d="M148 106 L156 102" stroke="#D7CCF8"/>
                <path d="M188 100 L196 104" stroke="#CBE7FF"/>
                <path d="M210 96 L216 92" stroke="#F6C1D5"/>
                <path d="M98 160 L108 156" stroke="#E8C478"/>
                <path d="M174 162 L184 158" stroke="#F6C1D5"/>
                <path d="M222 158 L230 162" stroke="#D7CCF8"/>
              </g>
              <text x="160" y="160" text-anchor="middle" fill="#6E4E7F" font-family="Caveat, cursive" font-size="22" font-weight="700">Happy Birthday Mila</text>
              <defs>
                <linearGradient id="tierBottom" x1="52" y1="114" x2="268" y2="184" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#F8C8DC"/>
                  <stop offset="0.55" stop-color="#E7C9F6"/>
                  <stop offset="1" stop-color="#F6B8D1"/>
                </linearGradient>
                <linearGradient id="tierTop" x1="86" y1="54" x2="234" y2="118" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#FFE6D6"/>
                  <stop offset="1" stop-color="#F9CFE1"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          <p class="cake-status" id="cake-status">${WISH_CONTENT.beforeBlow}</p>
          <div class="cake-controls">
            <button type="button" class="btn btn-primary btn-sm" id="blow-all-btn">💨 Tiup Semua Lilin</button>
            <button type="button" class="btn btn-soft btn-sm" id="mic-blow-btn">🎙 Pakai Mic</button>
            <button type="button" class="btn btn-ghost btn-sm" id="relight-btn">↻ Nyalakan Lagi</button>
          </div>
          <div class="header-mascot-slot" style="margin-top:16px;">
            ${renderMascot('wish', 'Berdoa pelan-pelan ✨')}
          </div>
        </div>

        <div class="glass-card wish-form-card">
          <h3>Simpan Harapanmu</h3>
          <p>Tulis harapanmu untuk tahun ini. Catatan ini tersimpan aman secara lokal di browser milikmu sendiri.</p>
          <form id="cake-wish-form">
            <textarea
              class="wish-textarea"
              id="cake-wish-input"
              placeholder="Dear universe, this year I wish for..."
              maxlength="280"
              required
            ></textarea>
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              <button type="submit" class="btn btn-primary btn-sm">✦ Seal My Wish</button>
            </div>
          </form>

          <div id="wish-celebration-slot"></div>

          <div>
            <p style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--section-ink-muted);margin-bottom:8px;">Saved Wishes</p>
            <div class="saved-wishes-list" id="saved-wishes-list"></div>
          </div>
        </div>
      </div>
      ${footerHTML()}
    </section>
  `;

  const panel = root.querySelector('#cake-panel');
  const statusEl = root.querySelector('#cake-status');
  const celebSlot = root.querySelector('#wish-celebration-slot');
  const savedListEl = root.querySelector('#saved-wishes-list');

  const renderSavedWishes = () => {
    const list = readStorage(STORAGE_CAKE_WISH_KEY, []);
    if (!list.length) {
      savedListEl.innerHTML = `<p style="font-size:0.84rem;opacity:0.75;">Belum ada harapan yang disimpan. Tulis harapan pertamamu di atas!</p>`;
      return;
    }
    savedListEl.innerHTML = list
      .slice(0, 4)
      .map(
        (item) => `
          <div class="saved-wish-item">
            <span>✦ ${escapeHtml(item.text)}</span>
            <small style="opacity:0.65;flex-shrink:0;">${escapeHtml(item.date)}</small>
          </div>
        `
      )
      .join('');
  };

  const checkAllOut = () => {
    const litLeft = candles.filter(Boolean).length;
    if (litLeft === 0) {
      panel?.classList.add('all-blown');
      statusEl.innerHTML = `<strong>${WISH_CONTENT.afterBlow}</strong>`;
      const aff =
        WISH_CONTENT.affirmations[
          Math.floor(Math.random() * WISH_CONTENT.affirmations.length)
        ];
      celebSlot.innerHTML = `
        <div class="wish-reveal-box">
          <div class="affirmation">“${aff}”</div>
          <p style="font-size:0.84rem;color:var(--section-ink-muted);">Kamu bisa menyimpan harapanmu di kotak sebelah jika mau.</p>
        </div>
      `;
      confettiBurst(window.innerWidth * 0.42, window.innerHeight * 0.38, 72);
      launchFireworks(4200);
      root.querySelector('#wish-mascot')?.classList.add('is-cheering');
      stopMicListener();
    } else {
      panel?.classList.remove('all-blown');
      root.querySelector('#wish-mascot')?.classList.remove('is-cheering');
      statusEl.innerHTML = `Masih ada <strong>${litLeft}</strong> lilin menyala — klik lilinnya untuk meniup.`;
    }
  };

  const extinguishCandle = (i) => {
    if (!candles[i]) return;
    candles[i] = false;
    const btn = root.querySelector(`.candle-btn[data-candle="${i}"]`);
    btn?.classList.add('is-out');
    checkAllOut();
  };

  const blowAll = () => {
    candles.forEach((_, i) => {
      if (candles[i]) {
        setTimeout(() => extinguishCandle(i), i * 95);
      }
    });
  };

  root.querySelectorAll('.candle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      extinguishCandle(Number(btn.dataset.candle));
    });
  });

  root.querySelector('#blow-all-btn')?.addEventListener('click', blowAll);

  root.querySelector('#relight-btn')?.addEventListener('click', () => {
    candles.fill(true);
    root.querySelectorAll('.candle-btn').forEach((b) => b.classList.remove('is-out'));
    panel?.classList.remove('all-blown');
    root.querySelector('#wish-mascot')?.classList.remove('is-cheering');
    statusEl.textContent = WISH_CONTENT.beforeBlow;
    celebSlot.innerHTML = '';
  });

  root.querySelector('#mic-blow-btn')?.addEventListener('click', async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast('Browser ini belum mendukung mikrofon — gunakan tombol Blow Out Candles ya.');
      return;
    }
    try {
      stopMicListener();
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const Ctx = window.AudioContext || window.webkitAudioContext;
      micAudioCtx = new Ctx();
      const src = micAudioCtx.createMediaStreamSource(micStream);
      const analyser = micAudioCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      showToast('Mikrofon aktif — tiup pelan ke arah mikrofon! 💨');

      const listen = () => {
        if (!micStream || !micAudioCtx) return;
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 44) {
          blowAll();
          stopMicListener();
          return;
        }
        requestAnimationFrame(listen);
      };
      listen();
    } catch {
      showToast('Izin mikrofon tidak diberikan — kamu tetap bisa klik lilin atau tombol tiup.');
    }
  });

  root.querySelector('#cake-wish-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = root.querySelector('#cake-wish-input');
    const text = input?.value.trim();
    if (!text) return;
    const list = readStorage(STORAGE_CAKE_WISH_KEY, []);
    list.unshift({
      text,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
    });
    writeStorage(STORAGE_CAKE_WISH_KEY, list.slice(0, 12));
    input.value = '';
    renderSavedWishes();
    confettiBurst();
    showToast('Harapanmu sudah tersimpan di bintang-bintang! ✨');
  });

  renderSavedWishes();
}

/* ==========================================================================
   5. WISHES WALL VIEW (Pastel Sticky Notes + Add Wish + Likes)
   ========================================================================== */
function renderWishes(root) {
  let selectedColor = WISH_COLORS[0].bg;

  const getWishes = () => {
    const stored = readStorage(STORAGE_WISHES_KEY, null);
    if (Array.isArray(stored) && stored.length) return stored;
    return INITIAL_WISHES.map((w) => ({ ...w }));
  };

  const P = POEM_CONTENT;
  root.innerHTML = `
    <section class="view-panel">
      <div class="section-header">
        <div class="section-eyebrow">✦ Twilight Wish Lanterns</div>
        <h1 class="section-title">Things I <em>Wish for You</em></h1>
        <p class="section-subtitle">
          Doa-doa sederhana untuk ketenangan hatimu, kesehatanmu, dan hal-hal kecil yang membuatmu tersenyum — disertai sebait puisi khusus untukmu.
        </p>
      </div>

      <!-- Original Poetic Book Page Card -->
      <article class="poem-book-card" aria-label="Puisi untuk Mila">
        <div class="poem-book-inner">
          <div class="poem-eyebrow">✦ ${escapeHtml(P.eyebrow)} ✦</div>
          <h2 class="poem-title">${escapeHtml(P.title)}</h2>
          <p class="poem-subtitle">${escapeHtml(P.subtitle)}</p>
          <div class="poem-stanzas">
            ${P.stanzas
              .map(
                (stanza, idx) => `
                  <div class="poem-stanza" style="animation-delay:${idx * 220}ms">
                    ${stanza.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
                  </div>
                `
              )
              .join('')}
          </div>
          <p class="poem-footer">${escapeHtml(P.footer)}</p>
        </div>
      </article>

      <div class="wishes-toolbar">
        <span style="font-size:0.88rem;color:var(--section-ink-muted);" id="wishes-count"></span>
        <button type="button" class="btn btn-primary btn-sm" id="toggle-composer-btn">+ Tambah Doa / Catatan</button>
      </div>

      <form class="glass-card wishes-composer" id="wishes-composer">
        <div class="composer-grid">
          <div>
            <label class="field-label" for="wish-author-input">Judul / Dari</label>
            <input type="text" id="wish-author-input" class="field-input" placeholder="Mis. Doa #07 / Nama" maxlength="40" required />
          </div>
          <div>
            <label class="field-label" for="wish-rel-input">Tema</label>
            <input type="text" id="wish-rel-input" class="field-input" placeholder="Ketenangan, Kesehatan..." maxlength="40" />
          </div>
        </div>
        <div style="margin-bottom:14px;">
          <label class="field-label" for="wish-msg-input">Isi Doa / Catatan</label>
          <textarea id="wish-msg-input" class="field-textarea" rows="3" placeholder="Tulis doa atau catatan hangat untuk Mila..." maxlength="320" required></textarea>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
          <div>
            <span class="field-label">Card Color</span>
            <div class="color-swatches" id="wish-swatches">
              ${WISH_COLORS.map(
                (c, i) =>
                  `<button type="button" class="swatch-btn ${i === 0 ? 'is-active' : ''}" data-bg="${c.bg}" style="background:${c.bg}" aria-label="${c.label}"></button>`
              ).join('')}
            </div>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-ghost btn-sm" id="cancel-composer-btn">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Post Note ✦</button>
          </div>
        </div>
      </form>

      <div class="wishes-wall" id="wishes-wall"></div>
      ${footerHTML()}
    </section>
  `;

  const composer = root.querySelector('#wishes-composer');
  const wall = root.querySelector('#wishes-wall');
  const countEl = root.querySelector('#wishes-count');

  const renderWall = () => {
    const wishes = getWishes();
    if (countEl) countEl.textContent = `${wishes.length} heartfelt notes pinned`;
    wall.innerHTML = wishes
      .map(
        (w, i) => `
          <article class="wish-note" style="--note-bg:${w.color};--note-tilt:${w.tilt || ((i % 2 === 0 ? -1.4 : 1.5))}deg;animation-delay:${Math.min(i * 55, 360)}ms">
            <span class="wish-pin" aria-hidden="true"></span>
            <p class="wish-note-msg">“${escapeHtml(w.message)}”</p>
            <div class="wish-note-footer">
              <div>
                <div class="wish-author">${escapeHtml(w.author)}</div>
                <div class="wish-relation">${escapeHtml(w.relation || 'Sending Love')}</div>
              </div>
              <button type="button" class="like-btn ${w.liked ? 'is-liked' : ''}" data-like-id="${w.id}" aria-label="Like note from ${escapeHtml(w.author)}">
                ${w.liked ? '♥' : '♡'} <span>${w.likes || 0}</span>
              </button>
            </div>
          </article>
        `
      )
      .join('');

    wall.querySelectorAll('.like-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.likeId;
        const list = getWishes();
        const target = list.find((w) => w.id === id);
        if (!target) return;
        target.liked = !target.liked;
        target.likes = Math.max(0, (target.likes || 0) + (target.liked ? 1 : -1));
        writeStorage(STORAGE_WISHES_KEY, list);
        renderWall();
      });
    });
  };

  root.querySelector('#toggle-composer-btn')?.addEventListener('click', () => {
    composer?.classList.toggle('is-open');
  });
  root.querySelector('#cancel-composer-btn')?.addEventListener('click', () => {
    composer?.classList.remove('is-open');
  });

  root.querySelectorAll('.swatch-btn').forEach((sw) => {
    sw.addEventListener('click', () => {
      selectedColor = sw.dataset.bg;
      root.querySelectorAll('.swatch-btn').forEach((s) =>
        s.classList.toggle('is-active', s === sw)
      );
    });
  });

  composer?.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = root.querySelector('#wish-author-input').value.trim();
    const relation = root.querySelector('#wish-rel-input').value.trim() || 'Well-wisher';
    const message = root.querySelector('#wish-msg-input').value.trim();
    if (!author || !message) return;

    const list = getWishes();
    list.unshift({
      id: `w-${Date.now()}`,
      author,
      relation,
      message,
      color: selectedColor,
      likes: 1,
      liked: true,
      tilt: Number(((Math.random() - 0.5) * 4).toFixed(1))
    });
    writeStorage(STORAGE_WISHES_KEY, list);
    composer.reset();
    composer.classList.remove('is-open');
    renderWall();
    confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.3, 36);
    showToast('Ucapan baru berhasil ditempel di Wishes Wall! 💌');
  });

  renderWall();
}

/* ==========================================================================
   6. SURPRISE VAULT VIEW (3-Tap Gift Box, Coupons, Fireworks, Keepsake PNG)
   ========================================================================== */
function renderSurprise(root) {
  const S = SURPRISE_CONTENT;
  let taps = 0;
  let unlocked = readStorage(STORAGE_GIFT_KEY, false);
  const claimed = readStorage(STORAGE_CLAIMED_KEY, []);

  root.innerHTML = `
    <section class="view-panel">
      <div class="section-header">
        <div class="section-eyebrow">✦ Warm Starlight Finale</div>
        <h1 class="section-title">One Last <em>Surprise</em></h1>
        <p class="section-subtitle">
          Penutup kecil yang jujur di bawah langit bintang — tentang tindakan nyata di luar layar dan harapan bertemu langsung suatu saat nanti.
        </p>
      </div>
      <div id="surprise-slot"></div>
      ${footerHTML()}
    </section>
  `;

  const slot = root.querySelector('#surprise-slot');

  const drawLocked = () => {
    slot.innerHTML = `
      <div class="glass-card gift-stage">
        <h2 class="font-display" style="font-size:2.1rem;color:var(--gold);">${S.lockedTitle}</h2>
        <p style="color:var(--section-ink-muted);max-width:44ch;margin-top:6px;">${S.lockedHint}</p>

        <button type="button" class="gift-box-btn" id="gift-box-btn" aria-label="Tap gift box to open">
          <span class="gift-glow" aria-hidden="true"></span>
          <div class="gift-lid">
            <span class="gift-bow" aria-hidden="true">🎀</span>
          </div>
          <div class="gift-body"></div>
        </button>

        <div class="gift-taps" id="gift-taps" aria-hidden="true">
          ${Array.from({ length: S.tapsRequired }, (_, i) => `<span class="tap-dot ${i < taps ? 'is-filled' : ''}"></span>`).join('')}
        </div>
        <p id="gift-tap-label" style="font-size:0.84rem;color:var(--gold);margin-top:12px;">
          ${taps === 0 ? 'Tap the ribbon to begin!' : `${S.tapsRequired - taps} tap(s) left...`}
        </p>
      </div>
    `;

    const box = slot.querySelector('#gift-box-btn');
    box?.addEventListener('click', () => {
      taps++;
      box.classList.remove('is-shake');
      void box.offsetWidth;
      box.classList.add('is-shake');
      confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.45, 22);

      slot.querySelectorAll('.tap-dot').forEach((d, i) => {
        d.classList.toggle('is-filled', i < taps);
      });

      if (taps >= S.tapsRequired) {
        unlocked = true;
        writeStorage(STORAGE_GIFT_KEY, true);
        setTimeout(() => {
          launchFireworks(5200);
          confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.35, 92);
          drawUnlocked();
        }, 320);
      } else {
        const lbl = slot.querySelector('#gift-tap-label');
        if (lbl) lbl.textContent = `${S.tapsRequired - taps} tap(s) left...`;
      }
    });
  };

  const drawUnlocked = () => {
    const claimedList = readStorage(STORAGE_CLAIMED_KEY, claimed);

    slot.innerHTML = `
      <div class="vault-content">
        <div class="glass-card vault-hero-banner">
          ${renderMascot('reunion', 'Dua cahaya yang dihubungkan oleh doa & kesabaran ✦')}
          <h3>${S.unlockedTitle}</h3>
          <p>${S.unlockedSubtitle}</p>
          <div class="vault-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btn-grand-fireworks">🎆 Nyalakan Kembang Api</button>
            <button type="button" class="btn btn-soft btn-sm" id="btn-download-card">↓ Simpan Kartu Kenangan</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-rewrap-gift">↺ Tutup Kado Lagi</button>
          </div>
        </div>

        <div>
          <h3 class="font-display" style="font-size:1.85rem;text-align:center;margin-bottom:18px;color:var(--gold);">
            Kupon Kecil yang Selalu Berlaku
          </h3>
          <div class="coupons-grid">
            ${S.coupons
              .map((cp) => {
                const isClaimed = claimedList.includes(cp.id);
                return `
                  <div class="coupon-card ${isClaimed ? 'is-claimed' : ''}">
                    <div class="coupon-top">
                      <span class="coupon-code">${cp.code}</span>
                      <span style="font-size:1.5rem;" aria-hidden="true">${cp.emoji}</span>
                    </div>
                    <h4 class="coupon-title">${cp.title}</h4>
                    <p class="coupon-desc">${cp.desc}</p>
                    <div>
                      <button type="button" class="btn ${isClaimed ? 'btn-soft' : 'btn-primary'} btn-sm claim-coupon-btn" data-coupon="${cp.id}">
                        ${isClaimed ? '✓ Claimed & Saved' : 'Claim Coupon ✦'}
                      </button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="glass-card capsule-card">
          <div class="section-eyebrow" style="margin-bottom:8px;">✦ ${S.capsuleLabel}</div>
          <p class="capsule-quote">${S.capsuleQuote}</p>
          <p style="font-size:0.8rem;color:var(--gold);letter-spacing:0.08em;text-transform:uppercase;">${S.capsuleFooter}</p>
        </div>
      </div>
    `;

    slot.querySelector('#btn-grand-fireworks')?.addEventListener('click', () => {
      launchFireworks(5400);
      showToast('Kembang api menyala untuk Mila! 🎆');
    });

    slot.querySelector('#btn-download-card')?.addEventListener('click', () => {
      downloadKeepsakeCard();
      showToast('Kartu ulang tahun PNG berhasil diunduh! 🎀');
    });

    slot.querySelector('#btn-rewrap-gift')?.addEventListener('click', () => {
      taps = 0;
      unlocked = false;
      writeStorage(STORAGE_GIFT_KEY, false);
      drawLocked();
    });

    slot.querySelectorAll('.claim-coupon-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.coupon;
        const list = readStorage(STORAGE_CLAIMED_KEY, []);
        if (!list.includes(cid)) {
          list.push(cid);
          writeStorage(STORAGE_CLAIMED_KEY, list);
          confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.5, 42);
          showToast('Kupon berhasil diklaim — screenshot & tukarkan kapan saja! ✦');
          drawUnlocked();
        }
      });
    });
  };

  if (unlocked) drawUnlocked();
  else drawLocked();
}

function downloadKeepsakeCard() {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');

  // Dreamy gradient sky
  const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, '#fff4f0');
  bg.addColorStop(0.45, '#f9dce8');
  bg.addColorStop(0.8, '#e3daf9');
  bg.addColorStop(1, '#f8e6bd');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  // Inner soft gold frame
  ctx.strokeStyle = 'rgba(201, 150, 69, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, 968, 1238);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(74, 74, 932, 1202);

  // Decorative stars
  ctx.fillStyle = 'rgba(218, 173, 88, 0.72)';
  const stars = [
    [160, 180, 26], [920, 220, 22], [200, 1140, 20], [880, 1110, 28], [540, 190, 32]
  ];
  stars.forEach(([x, y, s]) => {
    ctx.font = `${s}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.fillText('✦', x, y);
  });

  // Main Typography
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8b6a9a';
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText("MILA'S LITTLE UNIVERSE", 540, 310);

  ctx.fillStyle = '#3a2748';
  ctx.font = 'italic 600 108px Georgia, serif';
  ctx.fillText('Happy Birthday,', 540, 470);
  ctx.fillStyle = '#c86c93';
  ctx.font = '700 132px Georgia, serif';
  ctx.fillText(`${SITE_CONFIG.recipientName}!`, 540, 608);

  ctx.fillStyle = '#6c537d';
  ctx.font = 'italic 36px Georgia, serif';
  ctx.fillText(`“${SITE_CONFIG.tagline}”`, 540, 710);

  ctx.fillStyle = '#533d63';
  ctx.font = '400 30px "Plus Jakarta Sans", sans-serif';
  const lines = [
    'Selamat ulang tahun, Mila.',
    'Maaf atas kata kasar kemarin.',
    'Aku akan membuktikan perubahan',
    'lewat sikap yang tenang & sabar.'
  ];
  lines.forEach((line, idx) => ctx.fillText(line, 540, 845 + idx * 52));

  ctx.fillStyle = '#b9883a';
  ctx.font = 'italic 600 44px Georgia, serif';
  ctx.fillText(SITE_CONFIG.madeBy, 540, 1138);

  ctx.fillStyle = '#7e668e';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${SITE_CONFIG.birthdayLabel} • ${SITE_CONFIG.year}`, 540, 1205);

  const link = document.createElement('a');
  link.download = `happy-birthday-${SITE_CONFIG.recipientName.toLowerCase()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

/* ==========================================================================
   8. SECRET VIDEO VAULT (Countdown to 26 Desember 2026)
   ========================================================================== */
function renderSecret(root) {
  const S = SECRET_CONTENT;
  const targetMs = new Date(S.unlockAtISO).getTime();
  let previewUnlocked = isOwnerPreviewMode();
  let lockTaps = 0;

  const isUnlocked = () => previewUnlocked || Date.now() >= targetMs;

  const formatVideoTime = (sec) => {
    if (!Number.isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const draw = () => {
    stopSecretTimer();
    setEffectsPaused(false);

    if (isUnlocked()) {
      const isPreviewOnly = previewUnlocked && Date.now() < targetMs;
      root.innerHTML = `
        <section class="view-panel">
          <div class="section-header">
            <div class="section-eyebrow">${isPreviewOnly ? '✦ Mode Pratinjau Pemilik' : S.unlockedEyebrow}</div>
            <h1 class="section-title">${S.unlockedTitle}</h1>
            <p class="section-subtitle">${isPreviewOnly ? 'Mila tetap akan melihat halaman countdown sampai 26 Desember 2026 (00:00 WIB). Cek pemutaran video di bawah ini — musik otomatis berhenti saat video diputar.' : S.unlockedDesc}</p>
            <div class="header-mascot-slot">
              ${renderMascot('reunion', 'Selamat ulang tahun, Mila ✦')}
            </div>
          </div>

          <div class="glass-card secret-vault-card">
            ${
              isPreviewOnly
                ? `<div class="preview-banner">
                     <span>🔧 <strong>Mode Cek Video Aktif</strong> — hanya tampil lewat pratinjau pemilik.</span>
                     <button type="button" class="btn btn-ghost btn-sm" id="exit-preview-btn">Kembali ke Countdown</button>
                   </div>`
                : ''
            }
            <div class="secret-video-frame" id="secret-video-frame">
              <video id="secret-video" controls playsinline preload="metadata" src="${S.videoSrc}"></video>
              <div class="secret-video-fallback" id="secret-video-fallback" style="display:none;">
                <span style="font-size:2.6rem;" aria-hidden="true">🎬</span>
                <h3 class="font-display" style="font-size:1.75rem;">Video Belum Bisa Dimuat</h3>
                <p id="secret-video-error-text">${S.missingVideoHint}</p>
              </div>
            </div>
            <p class="secret-video-status" id="secret-video-status">Memeriksa file video…</p>
          </div>
          ${footerHTML('secret')}
        </section>
      `;

      const video = root.querySelector('#secret-video');
      const fallback = root.querySelector('#secret-video-fallback');
      const statusEl = root.querySelector('#secret-video-status');
      const errorText = root.querySelector('#secret-video-error-text');

      root.querySelector('#exit-preview-btn')?.addEventListener('click', () => {
        previewUnlocked = false;
        if (video) {
          video.pause();
        }
        setEffectsPaused(false);
        draw();
      });

      video?.addEventListener('loadedmetadata', () => {
        if (statusEl) {
          statusEl.textContent = `✓ Video terbaca (${video.videoWidth}×${video.videoHeight} • ${formatVideoTime(video.duration)}) — musik akan berhenti otomatis saat diputar.`;
        }
      });

      video?.addEventListener('canplay', () => {
        if (statusEl && statusEl.textContent.includes('Memeriksa')) {
          statusEl.textContent = '✓ Video siap diputar.';
        }
      });

      video?.addEventListener('play', () => {
        if (audioPlayer?.isPlaying) {
          audioPlayer.pause();
          showToast('♪ Musik latar dijeda selama video diputar.');
        }
        // Pause ambient canvas animation while watching video for smoother playback
        setEffectsPaused(true);
      });

      video?.addEventListener('pause', () => {
        setEffectsPaused(false);
      });

      video?.addEventListener('ended', () => {
        setEffectsPaused(false);
      });

      video?.addEventListener('error', () => {
        setEffectsPaused(false);
        if (video) video.style.display = 'none';
        if (fallback) fallback.style.display = 'flex';
        if (statusEl) statusEl.textContent = '⚠ Gagal memuat video — pastikan file MP4 H.264/AAC sudah ada & ter-push.';
        if (errorText) {
          errorText.textContent = `${S.missingVideoHint} Jika file sudah ada tetapi tidak berputar di browser, pastikan formatnya MP4 (codec H.264 + AAC).`;
        }
      });
      return;
    }

    root.innerHTML = `
      <section class="view-panel">
        <div class="section-header">
          <div class="section-eyebrow">${S.lockedEyebrow}</div>
          <h1 class="section-title">Secret <em>Video</em></h1>
          <p class="section-subtitle">${S.lockedDesc}</p>
        </div>

        <div class="glass-card secret-vault-card secret-locked">
          <button type="button" class="secret-lock-badge" id="secret-lock-btn" aria-label="Kunci video rahasia">🔒</button>
          <h2 class="font-display" style="font-size:clamp(1.65rem,3vw,2.2rem);margin-bottom:8px;">
            ${S.lockedTitle}
          </h2>
          <p style="font-size:0.9rem;color:var(--section-ink-muted);margin-bottom:22px;">
            Terbuka otomatis pada <strong>${S.unlockDateLabel}</strong> (00:00 WIB)
          </p>

          <div class="countdown-grid" id="secret-countdown" role="timer" aria-live="polite">
            <div class="countdown-box"><strong id="cd-days">00</strong><span>Hari</span></div>
            <div class="countdown-box"><strong id="cd-hours">00</strong><span>Jam</span></div>
            <div class="countdown-box"><strong id="cd-mins">00</strong><span>Menit</span></div>
            <div class="countdown-box"><strong id="cd-secs">00</strong><span>Detik</span></div>
          </div>

          <div class="header-mascot-slot" style="margin-top:26px;">
            ${renderMascot('wish', 'Ditunggu sampai 26 Des 2026 ya ✦')}
          </div>
          <p style="font-size:0.78rem;color:var(--section-ink-muted);margin-top:14px;">
            *Video disimpan aman di sini dan hanya terbuka otomatis tepat saat hari ulang tahunmu.
          </p>
        </div>
        ${footerHTML('secret')}
      </section>
    `;

    // Discreet owner preview trigger: tap the lock icon 5x
    root.querySelector('#secret-lock-btn')?.addEventListener('click', () => {
      lockTaps++;
      if (lockTaps >= 5) {
        previewUnlocked = true;
        showToast('Mode Pratinjau Pemilik aktif untuk mengecek video.');
        draw();
      }
    });

    const tick = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        draw();
        confettiBurst();
        launchFireworks(4800);
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const elD = root.querySelector('#cd-days');
      const elH = root.querySelector('#cd-hours');
      const elM = root.querySelector('#cd-mins');
      const elS = root.querySelector('#cd-secs');
      if (elD) elD.textContent = String(d).padStart(2, '0');
      if (elH) elH.textContent = String(h).padStart(2, '0');
      if (elM) elM.textContent = String(m).padStart(2, '0');
      if (elS) elS.textContent = String(s).padStart(2, '0');
    };

    tick();
    secretTimer = setInterval(tick, 1000);
  };

  draw();
}

/* ==========================================================================
   Bootstrap & Animated Intro Curtain
   ========================================================================== */
function initIntroCurtain() {
  const curtain = document.getElementById('intro-curtain');
  const enterBtn = document.getElementById('intro-enter-btn');
  const mascotSlot = document.getElementById('intro-mascot-slot');
  if (!curtain || !enterBtn) return;

  if (mascotSlot) {
    mascotSlot.innerHTML = renderMascot('wave', '');
  }
  const ey = document.getElementById('intro-eyebrow');
  const tt = document.getElementById('intro-title');
  const sb = document.getElementById('intro-subtitle');
  if (ey) ey.textContent = INTRO_CONTENT.eyebrow;
  if (tt) tt.textContent = INTRO_CONTENT.title;
  if (sb) sb.textContent = INTRO_CONTENT.subtitle;
  enterBtn.textContent = INTRO_CONTENT.buttonLabel;

  document.body.style.overflow = 'hidden';

  enterBtn.addEventListener('click', () => {
    curtain.classList.add('is-leaving');
    document.body.style.overflow = '';
    if (audioPlayer) {
      audioPlayer.play();
    }
    confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.42, 48);
    setTimeout(() => {
      curtain.remove();
    }, 520);
  });
}

function init() {
  buildNavigation();
  initEffects();
  initLightbox();
  audioPlayer = new AudioPlayerEngine();
  initIntroCurtain();

  window.addEventListener('hashchange', () => {
    navigateTo(getRouteFromHash(), false);
  });

  navigateTo(getRouteFromHash(), false);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
