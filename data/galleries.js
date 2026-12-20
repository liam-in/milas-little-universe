/**
 * Mila's Little Universe — Galleries Configuration
 * ------------------------------------------------------------------
 * Cara menambah foto sendiri:
 * 1. Simpan foto (.jpg / .png / .webp) ke assets/photos/<nama-menu>/
 *    Contoh: assets/photos/memories/senja-bersama.jpg
 * 2. Isi properti `src` pada item yang diinginkan, atau tambahkan objek baru.
 *
 * Catatan: Selama `src` masih kosong (''), kartu menampilkan ilustrasi pastel
 * artistik berbasis CSS/SVG tanpa broken image icon atau error 404.
 */

export const MEMORY_FILTERS = [
  { id: 'all', label: 'All Memories' },
  { id: 'moments', label: 'Sweet Moments' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'favorites', label: 'Favorites' },
  { id: 'soft', label: 'Soft Days' }
];

export const GALLERIES = {
  welcome: [
    {
      id: 'wel-p1',
      src: '',
      alt: 'Momen senyum hangat Mila di hari cerah',
      caption: 'Your softest smile',
      date: 'Chapter I',
      location: 'Little Universe',
      category: 'favorites',
      note: 'Tambahkan foto favorit pertamamu di assets/photos/welcome/ untuk tampil di sampul utama ini.',
      tapeColor: 'rgba(246, 193, 213, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fde2ec, #f7c7db, #f9e6c3)',
      fallbackSymbol: '🌸'
    },
    {
      id: 'wel-p2',
      src: '',
      alt: 'Langit pastel penuh bintang untuk Mila',
      caption: 'A sky made for you',
      date: 'Always',
      location: 'Starlight Lane',
      category: 'soft',
      note: 'Setiap momen kecil bersama Mila selalu terasa seperti sore yang tenang dan penuh cahaya.',
      tapeColor: 'rgba(215, 204, 248, 0.76)',
      fallbackPalette: 'linear-gradient(145deg, #e7e0fb, #d6ecff, #fbe2ef)',
      fallbackSymbol: '🌙'
    },
    {
      id: 'wel-p3',
      src: '',
      alt: 'Kue ulang tahun dan cahaya lilin hangat',
      caption: 'Happy Birthday, Mila',
      date: 'Today',
      location: 'Special Day',
      category: 'milestones',
      note: 'Hari ini seluruh galaksi kecil ini merayakan satu hal paling indah: kehadiranmu.',
      tapeColor: 'rgba(232, 196, 120, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fff1d6, #f8d4e1, #e1d6f8)',
      fallbackSymbol: '✨'
    }
  ],

  memories: [
    {
      id: 'mem-01',
      src: '',
      alt: 'Kenangan kopi sore dan obrolan panjang',
      caption: 'Coffee & endless stories',
      date: 'Jan 2025',
      location: 'Favorite Corner',
      category: 'moments',
      note: 'Ada obrolan yang terasa singkat padahal sudah berjam-jam berlalu. Isi dengan foto momen sore favorit di assets/photos/memories/.',
      tapeColor: 'rgba(246, 193, 213, 0.7)',
      fallbackPalette: 'linear-gradient(145deg, #f9e4d4, #f5c9d8, #f2e2fa)',
      fallbackSymbol: '☕'
    },
    {
      id: 'mem-02',
      src: '',
      alt: 'Foto langit senja yang cantik',
      caption: 'Chasing pastel sunsets',
      date: 'Mar 2025',
      location: 'Golden Sky',
      category: 'soft',
      note: 'Langit merah muda dan lavender yang selalu membuatmu berhenti sebentar hanya untuk memotretnya.',
      tapeColor: 'rgba(215, 204, 248, 0.74)',
      fallbackPalette: 'linear-gradient(145deg, #f9d1dc, #dcd0f8, #ffdcb8)',
      fallbackSymbol: '🌅'
    },
    {
      id: 'mem-03',
      src: '',
      alt: 'Pencapaian istimewa Mila',
      caption: 'So proud of you',
      date: 'May 2025',
      location: 'Big Milestone',
      category: 'milestones',
      note: 'Di balik setiap langkah kecilmu yang tenang, ada ketangguhan yang luar biasa. Selamat untuk semua yang sudah kamu lewati.',
      tapeColor: 'rgba(232, 196, 120, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fff0cc, #f8d8c8, #e6daf9)',
      fallbackSymbol: '🏆'
    },
    {
      id: 'mem-04',
      src: '',
      alt: 'Tawa lepas tanpa rencana',
      caption: 'Unplanned giggles',
      date: 'Jul 2025',
      location: 'Anywhere With You',
      category: 'favorites',
      note: 'Tawa yang paling tulus selalu datang dari hal-hal sederhana yang tidak pernah direncanakan sebelumnya.',
      tapeColor: 'rgba(203, 231, 255, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #d7ecff, #fbe2ef, #fff5dc)',
      fallbackSymbol: '🌷'
    },
    {
      id: 'mem-05',
      src: '',
      alt: 'Hari santai dengan buku dan playlist lembut',
      caption: 'Slow Sunday magic',
      date: 'Sep 2025',
      location: 'Cozy Home',
      category: 'soft',
      note: 'Menikmati ketenangan, secangkir minuman hangat, dan alunan lagu yang membuat waktu berjalan pelan.',
      tapeColor: 'rgba(212, 243, 234, 0.8)',
      fallbackPalette: 'linear-gradient(145deg, #dcf5ee, #e5dcf9, #fff2de)',
      fallbackSymbol: '📖'
    },
    {
      id: 'mem-06',
      src: '',
      alt: 'Perjalanan kecil yang berkesan',
      caption: 'Little weekend escape',
      date: 'Nov 2025',
      location: 'Road Trip',
      category: 'moments',
      note: 'Angin sepoi-sepoi, daftar lagu kesukaan, dan pemandangan baru yang ingin diulang lagi nanti.',
      tapeColor: 'rgba(255, 226, 209, 0.82)',
      fallbackPalette: 'linear-gradient(145deg, #ffe2cf, #f7d0df, #d9ecff)',
      fallbackSymbol: '🧳'
    },
    {
      id: 'mem-07',
      src: '',
      alt: 'Momen ulang tahun penuh bunga',
      caption: 'Blooming every year',
      date: 'Dec 2025',
      location: 'Your Day',
      category: 'milestones',
      note: 'Seperti bunga yang mekar pada waktunya, kamu selalu tumbuh menjadi versi terbaik dari dirimu sendiri.',
      tapeColor: 'rgba(246, 193, 213, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fcdbe8, #e8ddfb, #ffecc4)',
      fallbackSymbol: '💐'
    },
    {
      id: 'mem-08',
      src: '',
      alt: 'Langit malam penuh bintang kecil',
      caption: 'Under the same stars',
      date: 'Always',
      location: "Mila's Universe",
      category: 'favorites',
      note: 'Sejauh apa pun hari membawa kita, selalu ada ruang hangat yang menyimpan kenangan tentangmu.',
      tapeColor: 'rgba(215, 204, 248, 0.76)',
      fallbackPalette: 'linear-gradient(145deg, #dcd3f9, #cde3fc, #f6d5e7)',
      fallbackSymbol: '🌟'
    },
    {
      id: 'mem-09',
      src: '',
      alt: 'Kebahagiaan kecil sehari-hari',
      caption: 'Sweet little details',
      date: 'Every Day',
      location: 'My Heart',
      category: 'moments',
      note: 'Dari cara kamu bercerita sampai hal-hal kecil yang kamu sukai — semuanya layak dirayakan.',
      tapeColor: 'rgba(232, 196, 120, 0.68)',
      fallbackPalette: 'linear-gradient(145deg, #fff2d6, #f9d8e5, #ddf1ff)',
      fallbackSymbol: '🎀'
    }
  ],

  letter: [
    {
      id: 'let-01',
      src: '',
      alt: 'Foto kenangan manis pendamping surat',
      caption: 'Gentle beginnings',
      date: 'Note I',
      location: 'Letter',
      category: 'soft',
      note: 'Taruh foto pendamping surat di assets/photos/letter/.',
      tapeColor: 'rgba(215, 204, 248, 0.75)',
      fallbackPalette: 'linear-gradient(145deg, #eee5fc, #fce4ec, #fff1d9)',
      fallbackSymbol: '💌'
    },
    {
      id: 'let-02',
      src: '',
      alt: 'Catatan bunga kering dan kertas surat',
      caption: 'Kept with care',
      date: 'Note II',
      location: 'Letter',
      category: 'favorites',
      note: 'Kata-kata yang ditulis dengan hati akan selalu punya rumah hangat.',
      tapeColor: 'rgba(232, 196, 120, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fcf0da, #f2ddef, #f7d5e2)',
      fallbackSymbol: '🌼'
    },
    {
      id: 'let-03',
      src: '',
      alt: 'Cahaya lembut di halaman baru',
      caption: 'For your new chapter',
      date: 'Note III',
      location: 'Letter',
      category: 'milestones',
      note: 'Babak baru menunggumu dengan banyak hal indah.',
      tapeColor: 'rgba(246, 193, 213, 0.72)',
      fallbackPalette: 'linear-gradient(145deg, #fbe0ec, #dce8fc, #f5ecd8)',
      fallbackSymbol: '🕊️'
    }
  ],

  wish: [
    {
      id: 'wsh-01',
      src: '',
      alt: 'Momen tiup lilin ulang tahun',
      caption: 'Candlelight wish',
      date: 'Birthday',
      category: 'milestones',
      note: 'Simpan foto ulang tahun di assets/photos/wish/.',
      tapeColor: 'rgba(232, 196, 120, 0.75)',
      fallbackPalette: 'linear-gradient(145deg, #f8e4b5, #e6c6dc, #cbbfe8)',
      fallbackSymbol: '🎂'
    }
  ],

  /**
   * Opsional: Isi `src` dengan foto di assets/photos/games/ agar kartu Memory Match
   * menampilkan foto asli! Bila kosong, game otomatis memakai simbol pastel lucu.
   */
  games: [
    { id: 'gm-1', src: '', label: 'Star', symbol: '🌟' },
    { id: 'gm-2', src: '', label: 'Bloom', symbol: '🌸' },
    { id: 'gm-3', src: '', label: 'Cake', symbol: '🎂' },
    { id: 'gm-4', src: '', label: 'Moon', symbol: '🌙' },
    { id: 'gm-5', src: '', label: 'Letter', symbol: '💌' },
    { id: 'gm-6', src: '', label: 'Ribbon', symbol: '🎀' },
    { id: 'gm-7', src: '', label: 'Cloud', symbol: '☁️' },
    { id: 'gm-8', src: '', label: 'Coffee', symbol: '☕' }
  ],

  wishes: [],

  surprise: [
    {
      id: 'sur-01',
      src: '',
      alt: 'Kejutan foto spesial untuk Mila',
      caption: 'Our brightest wish for you',
      date: 'Grand Finale',
      category: 'favorites',
      note: 'Kamu bisa menyelipkan foto rahasia terbaikmu di assets/photos/surprise/.',
      tapeColor: 'rgba(240, 194, 180, 0.78)',
      fallbackPalette: 'linear-gradient(145deg, #f5cdc1, #cbb7e8, #f7df9d)',
      fallbackSymbol: '🎆'
    }
  ]
};
