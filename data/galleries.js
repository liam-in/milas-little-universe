/**
 * Mila's Little Universe — galleries.js (HARD REWRITE)
 * ------------------------------------------------------------------
 * Hanya ada 2 kategori nyata (LDR / online, belum pernah bertemu langsung):
 *   1. 'her-moments' -> Foto solo Mila sehari-hari  (assets/photos/memories/mila-XX.jpg)
 *   2. 'game-nights' -> Screenshot mabar online     (assets/photos/memories/mabar-XX.jpg)
 *
 * Cara mengganti slot placeholder dengan file asli:
 *   1. Taruh file foto/screenshot di folder assets/photos/memories/ (atau welcome/letter/wish/surprise)
 *   2. Isi properti `src` sesuai path yang tertera di `slotLabel` / komentar.
 */

export const MEMORY_FILTERS = [
  { id: 'all', label: 'Semua Momen' },
  { id: 'her-moments', label: 'Her Daily Moments' },
  { id: 'game-nights', label: 'Game Night Screenshots' }
];

export const GALLERIES = {
  welcome: [
    {
      id: 'wel-mila-01',
      src: '',
      alt: 'Foto solo Mila pilihan untuk halaman pembuka',
      caption: 'Potret kamu yang selalu menenangkan',
      date: 'Solo #01',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/welcome/mila-01.jpg',
      note: 'Slot Foto Mila #01 — simpan foto solo Mila favoritmu di assets/photos/welcome/mila-01.jpg lalu isi properti src.',
      tapeColor: 'rgba(246, 193, 213, 0.74)',
      fallbackPalette: 'linear-gradient(145deg, #fde2ec, #f7c7db, #f9e6c3)',
      fallbackSymbol: '🌸'
    },
    {
      id: 'wel-mabar-01',
      src: '',
      alt: 'Screenshot mabar online pilihan',
      caption: 'Salah satu malam mabar yang seru',
      date: 'Mabar #01',
      location: 'Game Online',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/welcome/mabar-01.jpg',
      note: 'Slot Screenshot Mabar #01 — simpan screenshot game di assets/photos/welcome/mabar-01.jpg lalu isi properti src.',
      tapeColor: 'rgba(203, 231, 255, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #d7ecff, #e7dffc, #fde4ef)',
      fallbackSymbol: '🎮'
    },
    {
      id: 'wel-mila-02',
      src: '',
      alt: 'Foto solo Mila untuk ucapan ulang tahun',
      caption: 'Selamat ulang tahun, Mila',
      date: 'Solo #02',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/welcome/mila-02.jpg',
      note: 'Slot Foto Mila #02 — simpan foto solo Mila di assets/photos/welcome/mila-02.jpg lalu isi properti src.',
      tapeColor: 'rgba(232, 196, 120, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fff1d6, #f8d4e1, #e1d6f8)',
      fallbackSymbol: '✨'
    }
  ],

  memories: [
    // ---------- Tipe A: Her Daily Moments (Foto Solo Mila) ----------
    {
      id: 'mila-01',
      src: '',
      alt: 'Slot foto solo Mila pertama',
      caption: 'Walau masih lewat layar, melihat fotomu selalu bikin tenang',
      date: 'Mila #01',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-01.jpg',
      note: '[Slot Foto Mila #01 — assets/photos/memories/mila-01.jpg] Foto keseharianmu yang sederhana ini selalu berhasil membuat hariku terasa lebih adem.',
      tapeColor: 'rgba(246, 193, 213, 0.76)',
      fallbackPalette: 'linear-gradient(145deg, #fde2ec, #f5c9d8, #f2e2fa)',
      fallbackSymbol: '🌷'
    },
    {
      id: 'mila-02',
      src: '',
      alt: 'Slot foto solo Mila kedua',
      caption: 'Senyum kecil yang selalu aku syukuri dari jauh',
      date: 'Mila #02',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-02.jpg',
      note: '[Slot Foto Mila #02 — assets/photos/memories/mila-02.jpg] Terima kasih sudah selalu tampil apa adanya dan membawa warna hangat di hari-hari biasa.',
      tapeColor: 'rgba(232, 196, 120, 0.74)',
      fallbackPalette: 'linear-gradient(145deg, #fff0cc, #f8d8c8, #e6daf9)',
      fallbackSymbol: '🌸'
    },
    {
      id: 'mila-03',
      src: '',
      alt: 'Slot foto solo Mila ketiga',
      caption: 'Versi dirimu yang selalu layak diperlakukan dengan lembut',
      date: 'Mila #03',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-03.jpg',
      note: '[Slot Foto Mila #03 — assets/photos/memories/mila-03.jpg] Pengingat kecil buat aku sendiri agar selalu menjaga cara bicara dan menghormatimu.',
      tapeColor: 'rgba(212, 243, 234, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #dcf5ee, #e5dcf9, #fff2de)',
      fallbackSymbol: '🌙'
    },
    {
      id: 'mila-04',
      src: '',
      alt: 'Slot foto solo Mila keempat',
      caption: 'Suatu hari nanti, semoga bukan cuma lewat layar',
      date: 'Mila #04',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-04.jpg',
      note: '[Slot Foto Mila #04 — assets/photos/memories/mila-04.jpg] Semoga suatu hari jarak ini berakhir dan aku bisa mengucapkan selamat ulang tahun secara langsung.',
      tapeColor: 'rgba(215, 204, 248, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #fcdbe8, #e8ddfb, #ffecc4)',
      fallbackSymbol: '💐'
    },

    // ---------- Tipe B: Game Night Screenshots (Mabar Online) ----------
    {
      id: 'mabar-01',
      src: '',
      alt: 'Slot screenshot mabar online pertama',
      caption: 'Malam yang awalnya biasa, jadi seru karena mabar sama kamu',
      date: 'Mabar #01',
      location: 'Game Night Screenshots',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/memories/mabar-01.jpg',
      note: '[Slot Screenshot Mabar #01 — assets/photos/memories/mabar-01.jpg] Di balik layar yang terpisah, obrolan dan tawa pas main bareng selalu terasa hangat.',
      tapeColor: 'rgba(203, 231, 255, 0.84)',
      fallbackPalette: 'linear-gradient(145deg, #d7ecff, #e7dffc, #fde4ef)',
      fallbackSymbol: '🎮'
    },
    {
      id: 'mabar-02',
      src: '',
      alt: 'Slot screenshot mabar online kedua',
      caption: 'Panik bareng di lobby, ujungnya malah ketawa di voice',
      date: 'Mabar #02',
      location: 'Game Night Screenshots',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/memories/mabar-02.jpg',
      note: '[Slot Screenshot Mabar #02 — assets/photos/memories/mabar-02.jpg] Menang atau kalah tidak pernah sepenting rasa senang bisa main bareng kamu dengan santai.',
      tapeColor: 'rgba(215, 204, 248, 0.8)',
      fallbackPalette: 'linear-gradient(145deg, #dcd3f9, #cde3fc, #f6d5e7)',
      fallbackSymbol: '🕹️'
    },
    {
      id: 'mabar-03',
      src: '',
      alt: 'Slot screenshot mabar online ketiga',
      caption: 'Dua layar berbeda, tapi serunya tetap sama',
      date: 'Mabar #03',
      location: 'Game Night Screenshots',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/memories/mabar-03.jpg',
      note: '[Slot Screenshot Mabar #03 — assets/photos/memories/mabar-03.jpg] Momen game online sederhana yang selalu aku simpan baik-baik.',
      tapeColor: 'rgba(255, 226, 209, 0.84)',
      fallbackPalette: 'linear-gradient(145deg, #ffe2cf, #f7d0df, #d9ecff)',
      fallbackSymbol: '✨'
    },
    {
      id: 'mabar-04',
      src: '',
      alt: 'Slot screenshot mabar online keempat',
      caption: '“Satu match lagi ya” yang selalu berakhir hangat',
      date: 'Mabar #04',
      location: 'Game Night Screenshots',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/memories/mabar-04.jpg',
      note: '[Slot Screenshot Mabar #04 — assets/photos/memories/mabar-04.jpg] Semoga nanti kita bisa mabar lagi dengan suasana yang selalu tenang dan penuh tawa.',
      tapeColor: 'rgba(203, 231, 255, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #d7e8fb, #ece1fb, #fde4ec)',
      fallbackSymbol: '🌟'
    }
  ],

  letter: [
    {
      id: 'let-mila-01',
      src: '',
      alt: 'Slot foto solo Mila di dekat surat',
      caption: 'Selalu layak dijaga dengan lembut',
      date: 'Solo #01',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/letter/mila-01.jpg',
      note: 'Simpan foto solo Mila di assets/photos/letter/mila-01.jpg lalu isi properti src.',
      tapeColor: 'rgba(215, 204, 248, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #eee5fc, #fce4ec, #fff1d9)',
      fallbackSymbol: '💌'
    },
    {
      id: 'let-mabar-01',
      src: '',
      alt: 'Slot screenshot mabar di dekat surat',
      caption: 'Tawa ringan saat mabar online',
      date: 'Mabar #01',
      location: 'Game Online',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/letter/mabar-01.jpg',
      note: 'Simpan screenshot mabar di assets/photos/letter/mabar-01.jpg lalu isi properti src.',
      tapeColor: 'rgba(203, 231, 255, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #d9ecff, #efe3fc, #f9e6d8)',
      fallbackSymbol: '🎮'
    },
    {
      id: 'let-mila-02',
      src: '',
      alt: 'Slot foto solo Mila harapan bertemu',
      caption: 'Belajar sabar sampai waktu bertemu tiba',
      date: 'Solo #02',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/letter/mila-02.jpg',
      note: 'Simpan foto solo Mila di assets/photos/letter/mila-02.jpg lalu isi properti src.',
      tapeColor: 'rgba(246, 193, 213, 0.76)',
      fallbackPalette: 'linear-gradient(145deg, #fbe0ec, #dce8fc, #f5ecd8)',
      fallbackSymbol: '🕊️'
    }
  ],

  wish: [
    {
      id: 'wish-mila-01',
      src: '',
      alt: 'Slot foto solo Mila untuk halaman ulang tahun',
      caption: 'Doa baik untuk ulang tahunmu',
      date: 'Solo #01',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/wish/mila-01.jpg',
      note: 'Simpan foto solo Mila di assets/photos/wish/mila-01.jpg lalu isi properti src.',
      tapeColor: 'rgba(232, 196, 120, 0.75)',
      fallbackPalette: 'linear-gradient(145deg, #f8e4b5, #e6c6dc, #cbbfe8)',
      fallbackSymbol: '🎂'
    }
  ],

  /**
   * Kartu Cozy Memory Match — opsional isi src dengan mila-XX.jpg / mabar-XX.jpg di assets/photos/games/.
   */
  games: [
    { id: 'gm-1', src: '', label: 'Mabar', symbol: '🎮' },
    { id: 'gm-2', src: '', label: 'Voice', symbol: '🎧' },
    { id: 'gm-3', src: '', label: 'Star', symbol: '🌟' },
    { id: 'gm-4', src: '', label: 'Solo', symbol: '🌸' },
    { id: 'gm-5', src: '', label: 'Moon', symbol: '🌙' },
    { id: 'gm-6', src: '', label: 'Surat', symbol: '💌' },
    { id: 'gm-7', src: '', label: 'Kue', symbol: '🎂' },
    { id: 'gm-8', src: '', label: 'Tenang', symbol: '🕊️' }
  ],

  wishes: [],

  surprise: [
    {
      id: 'sur-mila-01',
      src: '',
      alt: 'Slot foto solo Mila di halaman penutup',
      caption: 'Semoga suatu hari jarak ini selesai',
      date: 'Solo #01',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/surprise/mila-01.jpg',
      note: 'Simpan foto solo Mila di assets/photos/surprise/mila-01.jpg lalu isi properti src.',
      tapeColor: 'rgba(240, 194, 180, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #f5cdc1, #cbb7e8, #f7df9d)',
      fallbackSymbol: '🌙'
    }
  ]
};
