# PLAN.md — Mila's Little Universe

> **Tagline:** *"A Little World Made Just for You"*  
> **Target Platform:** Static Web App (HTML5, CSS3, Vanilla JS ES Modules) — Siap deploy ke **GitHub Pages** tanpa build tool (juga kompatibel dengan Netlify).

---

## 1. Arsitektur Aplikasi

**Mila's Little Universe** dibangun sebagai **Single-Page Application (SPA) ringan** menggunakan **hash-based routing** (`#welcome`, `#memories`, `#letter`, `#wish`, `#games`, `#wishes`, `#surprise`) dengan state terpusat tanpa reload halaman.

### Prinsip Utama
1. **Persistent Single `<audio>` Engine:** Satu instance `Audio` di `js/audio-player.js` di luar `<main id="view-root">` sehingga lagu tidak pernah terputus saat berpindah menu.
2. **Data-Driven UI:** Seluruh playlist, galeri foto, surat, wishes, kuis, dan kupon berada di `data/playlists.js`, `data/galleries.js`, dan `data/content.js`.
3. **Graceful Asset Fallback:** Foto yang belum diisi menampilkan kartu gradient + SVG pastel yang estetik; audio yang belum diisi otomatis masuk ke **Demo Music-Box Mode** (Web Audio API lembut) tanpa error console.
4. **Aksesibilitas & Performa:** `loading="lazy"` untuk foto galeri, navigasi keyboard, `aria-label`, kontras terbaca, dan dukungan penuh `prefers-reduced-motion`.

## 2. Struktur Folder (Siap Deploy GitHub Pages)

```text
milas-little-universe/
├── index.html
├── .nojekyll
├── .gitignore
├── PLAN.md
├── README.md
├── _redirects          # Opsional jika nanti memakai Netlify
├── netlify.toml        # Opsional jika nanti memakai Netlify
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   └── sections.css
├── js/
│   ├── app.js
│   ├── audio-player.js
│   ├── gallery.js
│   ├── effects.js
│   └── games.js
├── data/
│   ├── playlists.js
│   ├── galleries.js
│   └── content.js
└── assets/
    ├── audio/   (welcome, memories, letter, wish, games, wishes, surprise)
    ├── covers/
    └── photos/  (welcome, memories, letter, wish, games, wishes, surprise)
```

## 3. Rancangan 7 Menu (Dreamy Pastel Universe)

1. **Welcome (`#welcome`)** — Soft Pink & Soft Gold | Editorial split hero + tumpukan polaroid melayang + kartu 6 destinasi dunia kecil + stardust canvas.
2. **Memories (`#memories`)** — Vintage Cream & Dusty Rose | Grid polaroid organik + washi tape + filter kategori + Lightbox penuh dengan slideshow otomatis.
3. **Letter (`#letter`)** — Parchment Cream & Lavender | Amplop interaktif bersegel lilin (*wax seal*) + transisi buka lipatan + tipografi serif drop-cap + tanda tangan handwriting + polaroid pendamping.
4. **Make a Wish (`#wish`)** — Twilight Lavender & Candle Gold | Kue ulang tahun SVG berlapis + lilin menyala (klik / tiup via mikrofon fallback) + asap + confetti/fireworks + input harapan tersimpan di `localStorage`.
5. **Mini Games (`#games`)** — Baby Blue & Cotton Candy | 3 game nyata: *Memory Match*, *Catch the Falling Stars* (canvas), dan *How Well Do You Know Mila?* + high score tersimpan.
6. **Wishes Wall (`#wishes`)** — Baby Blue & Soft Peach | Grid sticky notes pastel + form tambah ucapan baru + pilih warna kartu + tombol suka (heart) tersimpan di `localStorage`.
7. **Surprise (`#surprise`)** — Soft Plum Twilight & Rose Gold | Kotak kado berpita (klik 3× untuk membuka) → kupon spesial interaktif (flip & claim), *time capsule*, *Grand Fireworks*, dan ekspor **Birthday Keepsake Card PNG** via Canvas.

## 4. Skema Data
- `data/playlists.js`: Objek `PLAYLISTS` keyed by menu ID (`welcome`..`surprise`), masing-masing berisi `name`, `mood`, `accent`, `cover`, dan array `tracks`.
- `data/galleries.js`: Objek `GALLERIES` keyed by menu ID, masing-masing berisi array item foto dengan `id`, `src`, `alt`, `caption`, `date`, `location`, `category`, `note`, `tapeColor`, `fallbackPalette`, dan `fallbackSymbol`.
- `data/content.js`: Seluruh teks personal (`SITE_CONFIG`, `WELCOME_CONTENT`, `LETTER_CONTENT`, `WISH_CONTENT`, `QUIZ_QUESTIONS`, `INITIAL_WISHES`, `SURPRISE_CONTENT`).

## 5. Acceptance Criteria (Fase 3)
1. Navigasi 7 menu tanpa reload & musik tetap berjalan tanpa terputus.
2. Responsif penuh di `360px`, `768px`, dan `1280px+` tanpa horizontal overflow.
3. Zero uncaught console errors & graceful fallback saat aset MP3/foto belum diisi.
4. Seluruh interaksi nyata (amplop, lilin, lightbox/slideshow, 3 mini game, wishes wall, gift box, kupon, keepsake card) berfungsi dengan baik dan tersimpan di `localStorage`.
5. Mendukung aksesibilitas keyboard & `prefers-reduced-motion`.
6. Siap deploy gratis ke GitHub Pages (`.nojekyll`, `.gitignore`, path relatif, & hash routing) serta tetap kompatibel dengan Netlify.
