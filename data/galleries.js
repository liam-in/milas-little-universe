/**
 * Mila's Little Universe — Galleries Configuration
 * ------------------------------------------------------------------
 * Disesuaikan dengan cerita nyata:
 * 1. "Her Little Moments"  -> foto-foto Mila (category: 'her-moments')
 * 2. "Game Nights Together" -> screenshot momen mabar bersama (category: 'game-nights')
 *
 * Cara mengganti placeholder dengan foto/screenshot asli:
 * 1. Simpan file gambar (.jpg / .png / .webp) ke assets/photos/<nama-menu>/
 * 2. Isi properti `src` dengan path relatifnya, misal: 'assets/photos/memories/mila-01.jpg'
 */

export const MEMORY_FILTERS = [
  { id: 'all', label: 'Semua Momen' },
  { id: 'her-moments', label: 'Her Little Moments' },
  { id: 'game-nights', label: 'Game Nights Together' }
];

export const GALLERIES = {
  welcome: [
    {
      id: 'wel-p1',
      src: '',
      alt: 'Foto Mila yang selalu menenangkan',
      caption: 'Senyum yang menenangkan',
      date: 'Her Moment',
      location: 'Lewat Layar',
      category: 'her-moments',
      note: 'Slot foto Mila #1 — ganti src dengan foto favorit Mila di assets/photos/welcome/.',
      tapeColor: 'rgba(246, 193, 213, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fde2ec, #f7c7db, #f9e6c3)',
      fallbackSymbol: '🌸'
    },
    {
      id: 'wel-p2',
      src: '',
      alt: 'Screenshot malam mabar bersama',
      caption: 'Mabar malam yang seru',
      date: 'Game Night',
      location: 'Voice & Screen',
      category: 'game-nights',
      note: 'Slot screenshot mabar #1 — ganti src dengan screenshot saat main bareng di assets/photos/welcome/.',
      tapeColor: 'rgba(215, 204, 248, 0.76)',
      fallbackPalette: 'linear-gradient(145deg, #e7e0fb, #d6ecff, #fbe2ef)',
      fallbackSymbol: '🎮'
    },
    {
      id: 'wel-p3',
      src: '',
      alt: 'Harapan ulang tahun yang hangat untuk Mila',
      caption: 'Selamat ulang tahun, Mila',
      date: 'Hari Ini',
      location: "Mila's World",
      category: 'her-moments',
      note: 'Hari ini tentang merayakan kehadiranmu dengan penuh rasa syukur dan ketenangan.',
      tapeColor: 'rgba(232, 196, 120, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fff1d6, #f8d4e1, #e1d6f8)',
      fallbackSymbol: '✨'
    }
  ],

  memories: [
    {
      id: 'mem-01',
      src: '',
      alt: 'Foto Mila tersenyum lembut',
      caption: 'Walau masih lewat layar, kehadiranmu selalu terasa dekat',
      date: 'Her Moment 01',
      location: 'Galeri Mila',
      category: 'her-moments',
      note: 'Setiap kali melihat fotomu, rasanya hari yang tadinya ramai dan penat langsung ikut melambat dan tenang. (Ganti src di assets/photos/memories/)',
      tapeColor: 'rgba(246, 193, 213, 0.74)',
      fallbackPalette: 'linear-gradient(145deg, #fde2ec, #f5c9d8, #f2e2fa)',
      fallbackSymbol: '🌷'
    },
    {
      id: 'mem-02',
      src: '',
      alt: 'Screenshot momen mabar bersama di malam hari',
      caption: 'Malam yang awalnya biasa, jadi seru karena main bareng kamu',
      date: 'Game Night 01',
      location: 'In-Game Lobby',
      category: 'game-nights',
      note: 'Bukan soal menang atau kalahnya, tapi tawa di voice dan obrolan kecil di sela-sela permainan yang bikin malam selalu ingin diulang.',
      tapeColor: 'rgba(203, 231, 255, 0.8)',
      fallbackPalette: 'linear-gradient(145deg, #d7ecff, #e7dffc, #fde4ef)',
      fallbackSymbol: '🎮'
    },
    {
      id: 'mem-03',
      src: '',
      alt: 'Potret keseharian Mila yang hangat',
      caption: 'Hal-hal kecil darimu yang selalu bikin tersenyum',
      date: 'Her Moment 02',
      location: 'Galeri Mila',
      category: 'her-moments',
      note: 'Foto sederhana milikmu selalu punya cara sendiri untuk mencerahkan suasana.',
      tapeColor: 'rgba(232, 196, 120, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fff0cc, #f8d8c8, #e6daf9)',
      fallbackSymbol: '🌸'
    },
    {
      id: 'mem-04',
      src: '',
      alt: 'Screenshot kemenangan atau momen lucu saat mabar',
      caption: 'Tawa di voice chat saat kita hampir kalah',
      date: 'Game Night 02',
      location: 'Match Together',
      category: 'game-nights',
      note: 'Salah satu momen mabar paling lucu — panik bareng, tapi ujungnya malah ketawa paling kencang.',
      tapeColor: 'rgba(215, 204, 248, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #dcd3f9, #cde3fc, #f6d5e7)',
      fallbackSymbol: '🕹️'
    },
    {
      id: 'mem-05',
      src: '',
      alt: 'Foto Mila dengan suasana lembut',
      caption: 'Tetap bersinar dengan caramu yang lembut',
      date: 'Her Moment 03',
      location: 'Galeri Mila',
      category: 'her-moments',
      note: 'Terima kasih sudah selalu menjadi dirimu yang hangat, apa adanya.',
      tapeColor: 'rgba(212, 243, 234, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #dcf5ee, #e5dcf9, #fff2de)',
      fallbackSymbol: '🌙'
    },
    {
      id: 'mem-06',
      src: '',
      alt: 'Screenshot momen santai main game bareng',
      caption: 'Dua layar berbeda, tapi serunya selalu sama',
      date: 'Game Night 03',
      location: 'Cozy Party',
      category: 'game-nights',
      note: 'Jarak ribuan langkah tetap bisa terasa dekat saat kita berbagi tawa di game yang sama.',
      tapeColor: 'rgba(255, 226, 209, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #ffe2cf, #f7d0df, #d9ecff)',
      fallbackSymbol: '✨'
    },
    {
      id: 'mem-07',
      src: '',
      alt: 'Foto Mila untuk hari spesial ulang tahunnya',
      caption: 'Satu harapan: suatu hari bisa bertemu langsung',
      date: 'Her Moment 04',
      location: 'Birthday Wish',
      category: 'her-moments',
      note: 'Suatu hari nanti, semoga bukan cuma lihat fotomu dari jauh, tapi benar-benar bisa menyapamu secara langsung.',
      tapeColor: 'rgba(246, 193, 213, 0.74)',
      fallbackPalette: 'linear-gradient(145deg, #fcdbe8, #e8ddfb, #ffecc4)',
      fallbackSymbol: '💐'
    },
    {
      id: 'mem-08',
      src: '',
      alt: 'Screenshot mabar larut malam',
      caption: 'One more round sebelum tidur',
      date: 'Game Night 04',
      location: 'Late Night Mabar',
      category: 'game-nights',
      note: 'Kalimat klasik “satu match lagi ya” yang sering berakhir jadi obrolan hangat sampai malam.',
      tapeColor: 'rgba(203, 231, 255, 0.76)',
      fallbackPalette: 'linear-gradient(145deg, #d7e8fb, #ece1fb, #fde4ec)',
      fallbackSymbol: '🌟'
    }
  ],

  letter: [
    {
      id: 'let-01',
      src: '',
      alt: 'Foto Mila yang penuh ketenangan',
      caption: 'Selalu layak dijaga dengan lembut',
      date: 'Untuk Mila',
      location: 'Her Moment',
      category: 'her-moments',
      note: 'Taruh foto Mila di assets/photos/letter/ untuk mendampingi surat ini.',
      tapeColor: 'rgba(215, 204, 248, 0.75)',
      fallbackPalette: 'linear-gradient(145deg, #eee5fc, #fce4ec, #fff1d9)',
      fallbackSymbol: '💌'
    },
    {
      id: 'let-02',
      src: '',
      alt: 'Screenshot kenangan mabar hangat',
      caption: 'Malam mabar & tawa kecil kita',
      date: 'Game Night',
      location: 'Voice & Chat',
      category: 'game-nights',
      note: 'Momen-momen sederhana yang mengingatkan betapa berharganya ketenangan bersama kamu.',
      tapeColor: 'rgba(232, 196, 120, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fcf0da, #f2ddef, #f7d5e2)',
      fallbackSymbol: '🎮'
    },
    {
      id: 'let-03',
      src: '',
      alt: 'Harapan baru untuk bertemu langsung',
      caption: 'Semoga suatu hari jarak selesai',
      date: 'Harapan',
      location: 'Someday',
      category: 'her-moments',
      note: 'Pelan-pelan memperbaiki diri, dan berharap suatu hari bisa bertemu dengan versi diriku yang lebih baik.',
      tapeColor: 'rgba(246, 193, 213, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fbe0ec, #dce8fc, #f5ecd8)',
      fallbackSymbol: '🕊️'
    }
  ],

  wish: [
    {
      id: 'wsh-01',
      src: '',
      alt: 'Momen ulang tahun Mila',
      caption: 'Doa terbaik untukmu',
      date: 'Birthday',
      category: 'her-moments',
      note: 'Simpan foto ulang tahun Mila di assets/photos/wish/.',
      tapeColor: 'rgba(232, 196, 120, 0.75)',
      fallbackPalette: 'linear-gradient(145deg, #f8e4b5, #e6c6dc, #cbbfe8)',
      fallbackSymbol: '🎂'
    }
  ],

  /**
   * Kartu Memory Match — bernuansa cozy game night & jarak jauh.
   * Opsional: isi `src` dengan foto Mila / screenshot mabar di assets/photos/games/.
   */
  games: [
    { id: 'gm-1', src: '', label: 'Mabar', symbol: '🎮' },
    { id: 'gm-2', src: '', label: 'Voice', symbol: '🎧' },
    { id: 'gm-3', src: '', label: 'Star', symbol: '🌟' },
    { id: 'gm-4', src: '', label: 'Bloom', symbol: '🌸' },
    { id: 'gm-5', src: '', label: 'Moon', symbol: '🌙' },
    { id: 'gm-6', src: '', label: 'Letter', symbol: '💌' },
    { id: 'gm-7', src: '', label: 'Cake', symbol: '🎂' },
    { id: 'gm-8', src: '', label: 'Peace', symbol: '🕊️' }
  ],

  wishes: [],

  surprise: [
    {
      id: 'sur-01',
      src: '',
      alt: 'Foto spesial Mila di Surprise Vault',
      caption: 'Sampai bertemu suatu hari nanti',
      date: 'Warm Finale',
      category: 'her-moments',
      note: 'Kamu bisa menyelipkan foto favoritmu di assets/photos/surprise/.',
      tapeColor: 'rgba(240, 194, 180, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #f5cdc1, #cbb7e8, #f7df9d)',
      fallbackSymbol: '🌙'
    }
  ]
};
