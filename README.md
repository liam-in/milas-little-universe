# Mila's Little Universe

> *"A Little World Made Just for You"*

Website ulang tahun interaktif bernuansa **Dreamy Pastel Universe** yang dibangun dengan HTML5, CSS3, dan Vanilla JavaScript (ES Modules) tanpa build tool atau backend. Siap dibuka melalui Live Server dan di-deploy gratis ke **GitHub Pages** (juga tetap kompatibel dengan Netlify).

## 7 Menu Interaktif
1. **Welcome (`#welcome`)** — Halaman pembuka editorial, tumpukan polaroid melayang, dan akses cepat ke seluruh dunia kecil.
2. **Memories (`#memories`)** — Galeri polaroid berfilter dengan Lightbox, navigasi keyboard, dan slideshow otomatis.
3. **Letter (`#letter`)** — Amplop bersegel lilin (*wax seal*) interaktif yang membuka surat personal.
4. **Make a Wish (`#wish`)** — Kue ulang tahun interaktif dengan lilin menyala (klik satu per satu, tiup semua, atau opsional tiup via mikrofon), asap, confetti, fireworks, dan simpan harapan di `localStorage`.
5. **Mini Games (`#games`)** — 3 game nyata: *Memory Match*, *Catch the Falling Stars*, dan *Mila Quiz*.
6. **Wishes Wall (`#wishes`)** — Dinding sticky notes ucapan dengan form tambah ucapan baru & tombol hati yang tersimpan di `localStorage`.
7. **Surprise (`#surprise`)** — Kotak kado berpita (klik 3× untuk membuka), kupon spesial yang bisa diklaim, *time capsule*, pertunjukan kembang api, dan download **Birthday Keepsake Card (PNG)**.

## Cara Menambahkan Foto Sendiri
1. Simpan foto (`.jpg`, `.png`, atau `.webp`, disarankan lebar maks `1200px`) ke subfolder di `assets/photos/<menu>/`.
2. Buka [data/galleries.js](./data/galleries.js) dan sesuaikan `src`, `caption`, `date`, `location`, `category`, dan `note`.
3. Jika foto lokal belum ada, website otomatis menampilkan kartu pastel artistik tanpa broken image.

## Cara Menambahkan Lagu MP3 Sendiri
1. Simpan file `.mp3` ke `assets/audio/<menu>/` (dan cover opsional ke `assets/covers/`).
2. Buka [data/playlists.js](./data/playlists.js) lalu ubah `title`, `artist`, `src`, `cover`, dan `note`.
3. Jika file MP3 belum ada, pemutar musik otomatis memakai **Demo Music-Box Mode** (melodi lembut dari Web Audio API) agar suasana tetap hidup tanpa error.

## Cara Mengubah Teks Personal
Edit nama, tanggal, surat, pertanyaan kuis, ucapan awal, dan kupon di [data/content.js](./data/content.js).

## Menjalankan Lokal (Live Server)
Karena memakai ES Modules (`type="module"`), jalankan via server lokal:
- **VS Code Live Server:** Klik kanan `index.html` → **Open with Live Server**.
- **Node:** `npx serve .`
- **Python:** `python -m http.server 8000`

## Deploy ke GitHub Pages (Gratis & Direkomendasikan)
Proyek ini sudah memakai **path relatif** (`./css/...`, `./js/...`, `assets/...`), **hash routing** (`#welcome`..`#surprise`), file `.nojekyll`, dan `.gitignore` sehingga langsung berjalan mulus di subpath `https://<username>.github.io/<nama-repo>/`.

### Opsi A — Via Git CLI
1. Buat repository baru di GitHub (misalnya `milas-little-universe`).
2. Buka terminal di dalam folder proyek, lalu jalankan:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Mila's Little Universe"
   git branch -M main
   git remote add origin https://github.com/<username>/<nama-repo>.git
   git push -u origin main
   ```
3. Buka **Settings → Pages** di repository GitHub Anda.
4. Pada **Build and deployment → Source**, pilih **Deploy from a branch**, lalu pilih branch **`main`** dan folder **`/ (root)`**, kemudian klik **Save**.
5. Tunggu 1–2 menit, website siap dibuka di `https://<username>.github.io/<nama-repo>/`.

### Opsi B — Tanpa Git (Upload Langsung)
1. Buat repository baru di GitHub → klik **uploading an existing file**.
2. Tarik seluruh isi folder proyek (`index.html`, `.nojekyll`, `.gitignore`, `css/`, `js/`, `data/`, `assets/`, dll.).
3. Klik **Commit changes**, lalu aktifkan **Settings → Pages** seperti langkah 3–5 di atas.

> *Catatan ukuran aset:* Usahakan ukuran foto/MP3 tetap ringan (disarankan masing-masing file di bawah ~10 MB) agar loading cepat dan nyaman di-push ke GitHub.

### Opsi Tambahan — Deploy ke Netlify
Jika suatu saat ingin menggunakan Netlify, file `_redirects` dan `netlify.toml` tetap tersedia di root dan tidak mengganggu GitHub Pages.
