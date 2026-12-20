/**
 * Mila's Little Universe — Polaroid Gallery Renderer, Lightbox & Slideshow
 */

let lbEl;
let lbItems = [];
let lbIndex = 0;
let slideshowTimer = null;
let touchStartX = 0;

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildPlaceholderHTML(item, large = false) {
  const palette = item.fallbackPalette || 'linear-gradient(145deg, #fde2ec, #dfd5f8, #fff1d6)';
  const symbol = item.fallbackSymbol || '✦';
  const label = escapeHtml(item.caption || 'Memory');
  const hint = large ? 'Add photo in data/galleries.js' : 'Photo Slot';
  return `
    <div class="polaroid-placeholder" style="background: ${palette};">
      <span class="ph-symbol" aria-hidden="true">${symbol}</span>
      <span class="ph-label">${label}</span>
      <span class="ph-hint">${hint}</span>
    </div>
  `;
}

export function createPolaroidElement(item, index, onOpen, tiltDeg = null) {
  const tilts = [-3.2, 2.4, -1.6, 3.1, -2.5, 1.9, -2.8, 2.2, -1.4];
  const tilt = tiltDeg !== null ? tiltDeg : tilts[index % tilts.length];
  const tapeTilt = index % 2 === 0 ? -2.5 : 2.8;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'polaroid';
  btn.style.setProperty('--tilt', `${tilt}deg`);
  btn.style.setProperty('--tape-tilt', `${tapeTilt}deg`);
  btn.style.setProperty('--tape-color', item.tapeColor || 'rgba(246, 193, 213, 0.72)');
  btn.style.animationDelay = `${Math.min(index * 65, 420)}ms`;
  btn.setAttribute('aria-label', `Open photo: ${item.caption || item.alt || 'Memory'}`);

  btn.innerHTML = `
    <span class="polaroid-tape" aria-hidden="true"></span>
    <div class="polaroid-frame"></div>
    <div class="polaroid-caption">
      <span class="polaroid-text">${escapeHtml(item.caption || '')}</span>
      <span class="polaroid-date">${escapeHtml(item.date || '')}</span>
    </div>
  `;

  const frame = btn.querySelector('.polaroid-frame');
  if (item.src) {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt || item.caption || 'Memory photo';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = () => {
      frame.innerHTML = buildPlaceholderHTML(item, false);
    };
    frame.appendChild(img);
  } else {
    frame.innerHTML = buildPlaceholderHTML(item, false);
  }

  btn.addEventListener('click', () => onOpen(index));
  return btn;
}

export function initLightbox() {
  lbEl = document.getElementById('lightbox');
  if (!lbEl) return;

  const closeBtn = document.getElementById('lb-close');
  const prevBtn = document.getElementById('lb-prev');
  const nextBtn = document.getElementById('lb-next');
  const slideBtn = document.getElementById('lb-slideshow-btn');

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => stepLightbox(-1));
  nextBtn?.addEventListener('click', () => stepLightbox(1));
  slideBtn?.addEventListener('click', toggleSlideshow);

  lbEl.addEventListener('click', (e) => {
    if (e.target === lbEl) closeLightbox();
  });

  // Touch swipe inside lightbox
  lbEl.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX || 0;
    },
    { passive: true }
  );
  lbEl.addEventListener(
    'touchend',
    (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) > 48) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lbEl.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') stepLightbox(1);
    if (e.key === 'ArrowLeft') stepLightbox(-1);
  });
}

export function openLightbox(items, startIndex = 0) {
  if (!lbEl || !items || !items.length) return;
  lbItems = items;
  lbIndex = Math.max(0, Math.min(startIndex, items.length - 1));
  renderLightbox();
  lbEl.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

export function closeLightbox() {
  if (!lbEl) return;
  stopSlideshow();
  lbEl.classList.remove('is-open');
  document.body.style.overflow = '';
}

function stepLightbox(delta) {
  if (!lbItems.length) return;
  lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
  renderLightbox();
}

function renderLightbox() {
  const item = lbItems[lbIndex];
  if (!item) return;

  const media = document.getElementById('lb-media-content');
  const meta = document.getElementById('lb-meta');
  const caption = document.getElementById('lb-caption');
  const note = document.getElementById('lb-note');
  const counter = document.getElementById('lb-counter');

  if (media) {
    media.innerHTML = '';
    if (item.src) {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt || item.caption || 'Memory';
      img.onerror = () => {
        media.innerHTML = buildPlaceholderHTML(item, true);
      };
      media.appendChild(img);
    } else {
      media.innerHTML = buildPlaceholderHTML(item, true);
    }
  }

  const tags = [item.date, item.location, item.category].filter(Boolean);
  if (meta) {
    meta.innerHTML = tags.map((t) => `<span>✦ ${escapeHtml(t)}</span>`).join('');
  }
  if (caption) caption.textContent = item.caption || 'Sweet Memory';
  if (note) note.textContent = item.note || 'A cherished moment saved inside Mila\'s Little Universe.';
  if (counter) counter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
}

function toggleSlideshow() {
  const btn = document.getElementById('lb-slideshow-btn');
  if (slideshowTimer) {
    stopSlideshow();
  } else {
    slideshowTimer = setInterval(() => stepLightbox(1), 3200);
    if (btn) btn.textContent = '❚❚ Pause Show';
  }
}

function stopSlideshow() {
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }
  const btn = document.getElementById('lb-slideshow-btn');
  if (btn) btn.textContent = '▶ Slideshow';
}
