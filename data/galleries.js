/**
 * Mila's Little Universe — Galleries Configuration (Foto Asli Mila & Mabar)
 * ------------------------------------------------------------------
 * Terhubung langsung dengan seluruh 10 foto di assets/photos/memories/:
 *   - 7 Foto solo Mila: mila-01.webp, mila-02.jpg .. mila-07.jpg
 *   - 3 Screenshot mabar: mabar-01.jpg, mabar-02.jpg, mabar-03.jpg
 */

export const MEMORY_FILTERS = [
  { id: 'all', label: 'Semua Momen' },
  { id: 'her-moments', label: 'Her Daily Moments (7)' },
  { id: 'game-nights', label: 'Game Night Screenshots (3)' }
];

export const GALLERIES = {
  welcome: [
    {
      id: 'wel-mila-01',
      src: 'assets/photos/memories/mila-01.webp',
      alt: 'Foto solo Mila pilihan untuk halaman pembuka',
      caption: 'Potret kamu yang selalu menenangkan',
      date: 'Solo #01',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-01.webp',
      note: 'Salah satu foto kamu yang paling aku syukuri bisa tersimpan di sini.',
      tapeColor: 'rgba(246, 193, 213, 0.74)',
      fallbackPalette: 'linear-gradient(145deg, #fde2ec, #f7c7db, #f9e6c3)',
      fallbackSymbol: '🌸'
    },
    {
      id: 'wel-mabar-01',
      src: 'assets/photos/memories/mabar-01.jpg',
      alt: 'Screenshot mabar online pilihan',
      caption: 'Salah satu malam mabar yang seru',
      date: 'Mabar #01',
      location: 'Game Online',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/memories/mabar-01.jpg',
      note: 'Malam yang awalnya biasa, jadi terasa hangat karena kita main game bareng.',
      tapeColor: 'rgba(203, 231, 255, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #d7ecff, #e7dffc, #fde4ef)',
      fallbackSymbol: '🎮'
    },
    {
      id: 'wel-mila-02',
      src: 'assets/photos/memories/mila-02.jpg',
      alt: 'Foto solo Mila untuk ucapan ulang tahun',
      caption: 'Selamat ulang tahun, Mila',
      date: 'Solo #02',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-02.jpg',
      note: 'Hari ini sepenuhnya tentang merayakan dirimu dengan tenang dan penuh doa baik.',
      tapeColor: 'rgba(232, 196, 120, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fff1d6, #f8d4e1, #e1d6f8)',
      fallbackSymbol: '✨'
    }
  ],

  memories: [
    // ---------- Tipe A: Her Daily Moments (7 Foto Solo Mila) ----------
    {
      id: 'mila-01',
      src: 'assets/photos/memories/mila-01.webp',
      alt: 'Foto solo Mila pertama',
      caption: 'Walau masih lewat layar, melihat fotomu selalu bikin tenang',
      date: 'Mila #01',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-01.webp',
      note: 'Foto keseharianmu yang sederhana ini selalu berhasil membuat hariku terasa lebih adem.',
      tapeColor: 'rgba(246, 193, 213, 0.76)',
      fallbackPalette: 'linear-gradient(145deg, #fde2ec, #f5c9d8, #f2e2fa)',
      fallbackSymbol: '🌷'
    },
    {
      id: 'mila-02',
      src: 'assets/photos/memories/mila-02.jpg',
      alt: 'Foto solo Mila kedua',
      caption: 'Senyum kecil yang selalu aku syukuri dari jauh',
      date: 'Mila #02',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-02.jpg',
      note: 'Terima kasih sudah selalu tampil apa adanya dan membawa warna hangat di hari-hari biasa.',
      tapeColor: 'rgba(232, 196, 120, 0.74)',
      fallbackPalette: 'linear-gradient(145deg, #fff0cc, #f8d8c8, #e6daf9)',
      fallbackSymbol: '🌸'
    },
    {
      id: 'mila-03',
      src: 'assets/photos/memories/mila-03.jpg',
      alt: 'Foto solo Mila ketiga',
      caption: 'Versi dirimu yang selalu layak diperlakukan dengan lembut',
      date: 'Mila #03',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-03.jpg',
      note: 'Pengingat kecil buat aku sendiri agar selalu menjaga cara bicara dan menghormatimu.',
      tapeColor: 'rgba(212, 243, 234, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #dcf5ee, #e5dcf9, #fff2de)',
      fallbackSymbol: '🌙'
    },
    {
      id: 'mila-04',
      src: 'assets/photos/memories/mila-04.jpg',
      alt: 'Foto solo Mila keempat',
      caption: 'Tenang, hangat, dan selalu berarti buat aku',
      date: 'Mila #04',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-04.jpg',
      note: 'Setiap kali melihat fotomu, rasanya hari yang ramai bisa ikut melambat sebentar.',
      tapeColor: 'rgba(215, 204, 248, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #fcdbe8, #e8ddfb, #ffecc4)',
      fallbackSymbol: '💐'
    },
    {
      id: 'mila-05',
      src: 'assets/photos/memories/mila-05.jpg',
      alt: 'Foto solo Mila kelima',
      caption: 'Hal-hal sederhana darimu yang selalu bikin tersenyum',
      date: 'Mila #05',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-05.jpg',
      note: 'Tidak perlu berlebihan — kesederhanaanmu saja sudah sangat berharga.',
      tapeColor: 'rgba(246, 193, 213, 0.74)',
      fallbackPalette: 'linear-gradient(145deg, #ffe2e8, #ebe0fb, #fff5dc)',
      fallbackSymbol: '🎀'
    },
    {
      id: 'mila-06',
      src: 'assets/photos/memories/mila-06.jpg',
      alt: 'Foto solo Mila keenam',
      caption: 'Semoga hari-harimu selalu selembut cahaya ini',
      date: 'Mila #06',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-06.jpg',
      note: 'Doa kecilku agar kamu selalu merasa aman, dihargai, dan dikelilingi hal baik.',
      tapeColor: 'rgba(255, 226, 209, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #ffe8d9, #f7d5e4, #e3f2ff)',
      fallbackSymbol: '🌷'
    },
    {
      id: 'mila-07',
      src: 'assets/photos/memories/mila-07.jpg',
      alt: 'Foto solo Mila ketujuh',
      caption: 'Suatu hari nanti, semoga bukan cuma lewat layar',
      date: 'Mila #07',
      location: 'Her Daily Moments',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-07.jpg',
      note: 'Semoga suatu hari jarak ini selesai dan aku bisa menyapamu langsung di dunia nyata.',
      tapeColor: 'rgba(232, 196, 120, 0.76)',
      fallbackPalette: 'linear-gradient(145deg, #fff1d0, #f5d0e1, #dfd6f8)',
      fallbackSymbol: '✨'
    },

    // ---------- Tipe B: Game Night Screenshots (3 Momen Mabar Online) ----------
    {
      id: 'mabar-01',
      src: 'assets/photos/memories/mabar-01.jpg',
      alt: 'Screenshot mabar online pertama',
      caption: 'Malam yang awalnya biasa, jadi seru karena mabar sama kamu',
      date: 'Mabar #01',
      location: 'Game Night Screenshots',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/memories/mabar-01.jpg',
      note: 'Di balik layar yang terpisah, obrolan dan tawa pas main bareng selalu terasa hangat.',
      tapeColor: 'rgba(203, 231, 255, 0.84)',
      fallbackPalette: 'linear-gradient(145deg, #d7ecff, #e7dffc, #fde4ef)',
      fallbackSymbol: '🎮'
    },
    {
      id: 'mabar-02',
      src: 'assets/photos/memories/mabar-02.jpg',
      alt: 'Screenshot mabar online kedua',
      caption: 'Panik bareng di lobby, ujungnya malah ketawa di voice',
      date: 'Mabar #02',
      location: 'Game Night Screenshots',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/memories/mabar-02.jpg',
      note: 'Menang atau kalah tidak pernah sepenting rasa senang bisa main bareng kamu dengan santai.',
      tapeColor: 'rgba(215, 204, 248, 0.8)',
      fallbackPalette: 'linear-gradient(145deg, #dcd3f9, #cde3fc, #f6d5e7)',
      fallbackSymbol: '🕹️'
    },
    {
      id: 'mabar-03',
      src: 'assets/photos/memories/mabar-03.jpg',
      alt: 'Screenshot mabar online ketiga',
      caption: 'Dua layar berbeda, tapi serunya tetap sama',
      date: 'Mabar #03',
      location: 'Game Night Screenshots',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/memories/mabar-03.jpg',
      note: 'Semoga nanti kita bisa mabar lagi dengan suasana yang selalu tenang dan penuh tawa.',
      tapeColor: 'rgba(255, 226, 209, 0.84)',
      fallbackPalette: 'linear-gradient(145deg, #ffe2cf, #f7d0df, #d9ecff)',
      fallbackSymbol: '🌟'
    }
  ],

  letter: [
    {
      id: 'let-mila-01',
      src: 'assets/photos/memories/mila-03.jpg',
      alt: 'Foto solo Mila di dekat surat',
      caption: 'Selalu layak dijaga dengan lembut',
      date: 'Solo',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-03.jpg',
      note: 'Pengingat lembut agar aku selalu sabar dan menghargai perasaanmu.',
      tapeColor: 'rgba(215, 204, 248, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #eee5fc, #fce4ec, #fff1d9)',
      fallbackSymbol: '💌'
    },
    {
      id: 'let-mabar-01',
      src: 'assets/photos/memories/mabar-02.jpg',
      alt: 'Screenshot mabar di dekat surat',
      caption: 'Tawa ringan saat mabar online',
      date: 'Mabar',
      location: 'Game Online',
      category: 'game-nights',
      badge: '🎮 Mabar Online',
      slotPath: 'assets/photos/memories/mabar-02.jpg',
      note: 'Salah satu momen sederhana yang ingin selalu aku rawat dengan baik.',
      tapeColor: 'rgba(203, 231, 255, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #d9ecff, #efe3fc, #f9e6d8)',
      fallbackSymbol: '🎮'
    },
    {
      id: 'let-mila-02',
      src: 'assets/photos/memories/mila-06.jpg',
      alt: 'Foto solo Mila harapan bertemu',
      caption: 'Belajar sabar sampai waktu bertemu tiba',
      date: 'Solo',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-06.jpg',
      note: 'Semoga aku bisa terus memperbaiki diri dari hari ke hari.',
      tapeColor: 'rgba(246, 193, 213, 0.76)',
      fallbackPalette: 'linear-gradient(145deg, #fbe0ec, #dce8fc, #f5ecd8)',
      fallbackSymbol: '🕊️'
    }
  ],

  wish: [
    {
      id: 'wish-mila-01',
      src: 'assets/photos/memories/mila-04.jpg',
      alt: 'Foto solo Mila untuk halaman ulang tahun',
      caption: 'Doa baik untuk ulang tahunmu',
      date: 'Solo',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-04.jpg',
      note: 'Semoga setiap doa baikmu hari ini dikabulkan satu per satu.',
      tapeColor: 'rgba(232, 196, 120, 0.75)',
      fallbackPalette: 'linear-gradient(145deg, #f8e4b5, #e6c6dc, #cbbfe8)',
      fallbackSymbol: '🎂'
    }
  ],

  /**
   * Kartu Cozy Memory Match — menggunakan foto & screenshot asli!
   */
  games: [
    { id: 'gm-1', src: 'assets/photos/memories/mila-01.webp', label: 'Mila 1', symbol: '🌸' },
    { id: 'gm-2', src: 'assets/photos/memories/mila-02.jpg', label: 'Mila 2', symbol: '🌷' },
    { id: 'gm-3', src: 'assets/photos/memories/mila-05.jpg', label: 'Mila 3', symbol: '✨' },
    { id: 'gm-4', src: 'assets/photos/memories/mila-07.jpg', label: 'Mila 4', symbol: '🌙' },
    { id: 'gm-5', src: 'assets/photos/memories/mabar-01.jpg', label: 'Mabar 1', symbol: '🎮' },
    { id: 'gm-6', src: 'assets/photos/memories/mabar-02.jpg', label: 'Mabar 2', symbol: '🕹️' },
    { id: 'gm-7', src: 'assets/photos/memories/mabar-03.jpg', label: 'Mabar 3', symbol: '🎧' },
    { id: 'gm-8', src: 'assets/photos/memories/mila-06.jpg', label: 'Mila 5', symbol: '💌' }
  ],

  wishes: [],

  surprise: [
    {
      id: 'sur-mila-01',
      src: 'assets/photos/memories/mila-07.jpg',
      alt: 'Foto solo Mila di halaman penutup',
      caption: 'Semoga suatu hari jarak ini selesai',
      date: 'Solo',
      location: 'Foto Mila',
      category: 'her-moments',
      badge: '✦ Solo Moment',
      slotPath: 'assets/photos/memories/mila-07.jpg',
      note: 'Terima kasih sudah selalu menjadi pribadi yang hangat, Mila.',
      tapeColor: 'rgba(240, 194, 180, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #f5cdc1, #cbb7e8, #f7df9d)',
      fallbackSymbol: '🌙'
    }
  ]
};
