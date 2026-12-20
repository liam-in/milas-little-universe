/**
 * Mila's Little Universe — Personal Text & Interactive Content
 * ------------------------------------------------------------------
 * Ubah nama, tanggal, isi surat, pertanyaan kuis, ucapan awal, dan kupon
 * di file ini agar website terasa 100% personal untuk Mila.
 */

export const SITE_CONFIG = {
  recipientName: 'Mila',
  siteTitle: "Mila's Little Universe",
  tagline: 'A Little World Made Just for You',
  birthdayLabel: 'Birthday Edition',
  year: '2026',
  madeBy: 'With love, from someone who treasures you'
};

export const NAV_ITEMS = [
  { id: 'welcome', label: 'Welcome', short: 'Home', emoji: '✦' },
  { id: 'memories', label: 'Memories', short: 'Photos', emoji: '📷' },
  { id: 'letter', label: 'Letter', short: 'Letter', emoji: '✉' },
  { id: 'wish', label: 'Make a Wish', short: 'Wish', emoji: '🎂' },
  { id: 'games', label: 'Mini Games', short: 'Games', emoji: '🎮' },
  { id: 'wishes', label: 'Wishes', short: 'Wishes', emoji: '💌' },
  { id: 'surprise', label: 'Surprise', short: 'Gift', emoji: '🎁' }
];

export const WELCOME_CONTENT = {
  badge: 'Happy Birthday, Mila ✦',
  titleLine1: "Mila's Little",
  titleLine2: 'Universe',
  description:
    'Sebuah dunia kecil berisi lagu lembut, kenangan polaroid, surat rahasia, kue ulang tahun, permainan kecil, dan kejutan manis — dibuat khusus hanya untuk merayakan dirimu hari ini.',
  stats: [
    { value: '7', label: 'Little Worlds' },
    { value: '3', label: 'Mini Games' },
    { value: '∞', label: 'Warm Wishes' }
  ],
  destinations: [
    {
      id: 'memories',
      icon: '📷',
      title: 'Memory Wall',
      desc: 'Polaroid manis dengan filter kategori, cerita kecil, dan mode slideshow otomatis.',
      glow: 'rgba(233, 168, 188, 0.36)'
    },
    {
      id: 'letter',
      icon: '💌',
      title: 'Secret Letter',
      desc: 'Buka segel lilin emas pada amplop lavender untuk membaca surat personal dariku.',
      glow: 'rgba(215, 204, 248, 0.42)'
    },
    {
      id: 'wish',
      icon: '🎂',
      title: 'Make a Wish',
      desc: 'Tiup lilin di atas kue ulang tahun, simpan harapanmu, dan nyalakan kembang api.',
      glow: 'rgba(232, 196, 120, 0.38)'
    },
    {
      id: 'games',
      icon: '🎮',
      title: 'Mini Games',
      desc: 'Tiga permainan santai: Memory Match, Catch the Falling Stars, dan Mila Quiz.',
      glow: 'rgba(203, 231, 255, 0.5)'
    },
    {
      id: 'wishes',
      icon: '🌷',
      title: 'Wishes Wall',
      desc: 'Kumpulan doa hangat dalam bentuk catatan pastel — kamu juga bisa menambahkan pesan baru.',
      glow: 'rgba(255, 226, 209, 0.52)'
    },
    {
      id: 'surprise',
      icon: '🎁',
      title: 'Surprise Vault',
      desc: 'Buka kotak kado berpita emas untuk menemukan kupon spesial & kartu kenangan PNG.',
      glow: 'rgba(240, 194, 180, 0.42)'
    }
  ]
};

export const LETTER_CONTENT = {
  dateLabel: 'Written Especially for Your Birthday',
  recipientLabel: 'For Dearest',
  recipientName: 'Mila',
  sealMonogram: 'M',
  salutation: 'Dear Mila,',
  paragraphs: [
    'Selamat ulang tahun untuk salah satu manusia paling lembut, hangat, dan bersinar yang pernah hadir di sekitar kita. Semoga hari ini memelukmu dengan perasaan yang paling tenang dan menyenangkan.',
    'Kalau saja waktu bisa disimpan dalam sebuah kotak kaca kecil, aku ingin menyimpan semua tawa spontan, cerita sederhana di sore hari, dan caramu membuat suasana terasa lebih ringan hanya dengan berada di sana.',
    'Terima kasih karena sudah tetap menjadi dirimu sendiri — dengan segala kebaikan hati, rasa penasaran, dan ketulusan yang mungkin tidak selalu kamu sadari betapa berartinya bagi orang-orang di sekitarmu.',
    'Di usia yang baru ini, aku berharap kamu selalu diberi ruang untuk bermimpi lebih luas, hari-hari yang ramah, kesehatan yang utuh, serta banyak alasan baru untuk tersenyum tanpa beban. Semoga semua hal baik yang diam-diam kamu doakan menemukan jalannya pulang kepadamu.'
  ],
  closingLine: 'Always cheering for you,',
  signature: 'Your Little Universe',
  ps: 'P.S. Jangan lupa putar playlist, tiup semua lilin di menu Make a Wish, dan buka kotak kado di menu Surprise ya!'
};

export const WISH_CONTENT = {
  candleCount: 5,
  beforeBlow: 'Klik setiap lilin untuk meniupnya satu per satu, atau gunakan tombol di bawah.',
  afterBlow: 'Yeay! Semua lilin sudah padam — semoga seluruh harapan indahmu dikabulkan semesta. ✨',
  affirmations: [
    'May your days stay soft, bright, and full of gentle laughter.',
    'Every dream you carry quietly deserves to bloom beautifully.',
    'You are deeply loved, appreciated, and celebrated today.',
    'Here is to a new chapter filled with peace, courage, and magic.',
    'May good things keep finding you in the most unexpected ways.'
  ]
};

export const QUIZ_QUESTIONS = [
  {
    q: 'Suasana sore paling ideal buat Mila biasanya seperti apa?',
    options: [
      'Langit pastel senja, playlist lembut & minuman hangat',
      'Lari maraton 20 km di bawah terik matahari',
      'Rapat mendadak tanpa kopi',
      'Menatap layar kosong selama 4 jam'
    ],
    answer: 0,
    funFact: 'Jelas dong! Sore yang tenang, cahaya lembut, dan minuman favorit selalu menang.'
  },
  {
    q: 'Apa hadiah kecil yang paling selalu berhasil bikin mood membaik?',
    options: [
      'Kata-kata tulus & perhatian yang hangat',
      'Notifikasi tagihan mendadak',
      'Hujan deras saat lupa bawa payung',
      'Antrean panjang tanpa kursi'
    ],
    answer: 0,
    funFact: 'Hal sederhana yang datang dari hati selalu terasa paling istimewa.'
  },
  {
    q: 'Kalau masuk ke dunia "Mila\'s Little Universe", warna apa yang paling menggambarkan energinya?',
    options: [
      'Soft pink, lavender, cream & sedikit kilau emas',
      'Abu-abu beton tanpa cahaya',
      'Hijau neon menyilaukan',
      'Hitam pekat tanpa bintang'
    ],
    answer: 0,
    funFact: 'Lembut, dreamy, elegan, tapi tetap penuh cahaya!'
  },
  {
    q: 'Hal apa yang paling pantas dirayakan hari ini?',
    options: [
      'Kehadiran Mila, tawa kecilnya, dan semua langkah yang sudah dilewati',
      'Deadline minggu depan',
      'Alarm jam 5 pagi',
      'Cuaca yang tidak menentu'
    ],
    answer: 0,
    funFact: 'Hari ini 100% tentang merayakan dirimu, Mila!'
  },
  {
    q: 'Pilih doa terbaik untuk babak baru Mila tahun ini:',
    options: [
      'Hati yang tenang, kesehatan, mimpi yang mekar & orang-orang baik di sekitar',
      'Kopi dingin setiap pagi',
      'Baterai HP selalu 3%',
      'Lupa di mana menaruh kunci'
    ],
    answer: 0,
    funFact: 'Aamiin paling kencang untuk semua doa baik itu. ✨'
  }
];

export const WISH_COLORS = [
  { id: 'pink', label: 'Soft Pink', bg: '#ffe8f1' },
  { id: 'lavender', label: 'Lavender', bg: '#efe8ff' },
  { id: 'blue', label: 'Baby Blue', bg: '#e3f2ff' },
  { id: 'peach', label: 'Warm Peach', bg: '#ffede1' },
  { id: 'mint', label: 'Pastel Mint', bg: '#e4f8f1' },
  { id: 'cream', label: 'Gold Cream', bg: '#fff5dc' }
];

export const INITIAL_WISHES = [
  {
    id: 'w-init-1',
    author: 'Bestie',
    relation: 'Partner in Laughter',
    message: 'Selamat ulang tahun, Mila! Terima kasih selalu jadi tempat pulang paling nyaman untuk cerita random dan tawa tanpa akhir.',
    color: '#ffe8f1',
    likes: 12,
    liked: false,
    tilt: -2
  },
  {
    id: 'w-init-2',
    author: 'Family',
    relation: 'Always Proud',
    message: 'Sehat selalu, panjang umur, dan semoga langkahmu di tahun yang baru selalu dimudahkan serta dipenuhi berkah yang lembut.',
    color: '#fff5dc',
    likes: 19,
    liked: false,
    tilt: 1.5
  },
  {
    id: 'w-init-3',
    author: 'Secret Admirer',
    relation: 'Starlight Fan',
    message: 'Tetap bersinar dengan caramu sendiri ya. Dunia terasa jauh lebih hangat setiap kali kamu tersenyum.',
    color: '#efe8ff',
    likes: 15,
    liked: false,
    tilt: -1.2
  },
  {
    id: 'w-init-4',
    author: 'Coffee Buddy',
    relation: 'Afternoon Crew',
    message: 'Wishing you endless iced lattes, soft sunsets, good playlists, and zero stressful Mondays this year!',
    color: '#e3f2ff',
    likes: 9,
    liked: false,
    tilt: 2.1
  },
  {
    id: 'w-init-5',
    author: 'Your Universe',
    relation: 'Made With Love',
    message: 'Semoga setiap hal kecil yang membuatmu bahagia semakin sering datang berkunjung tanpa perlu kamu tunggu lama.',
    color: '#ffede1',
    likes: 24,
    liked: false,
    tilt: -1.6
  },
  {
    id: 'w-init-6',
    author: 'Close Friend',
    relation: 'Day One',
    message: 'Happy birthday, Mila! Jangan lupa bangga sama semua pencapaian kecil maupun besar yang sudah kamu lalui sampai hari ini.',
    color: '#e4f8f1',
    likes: 14,
    liked: false,
    tilt: 1.2
  }
];

export const SURPRISE_CONTENT = {
  tapsRequired: 3,
  lockedTitle: 'One Last Secret Awaits',
  lockedHint: 'Ketuk pita kotak kado sebanyak 3 kali untuk membuka kejutan terakhir.',
  unlockedTitle: 'Happy Birthday, Mila!',
  unlockedSubtitle:
    'Kejutan kecil ini bukan hanya untuk hari ini — tapi pengingat bahwa kamu selalu pantas mendapat hal-hal lembut dan membahagiakan.',
  coupons: [
    {
      id: 'cp-coffee',
      code: 'COUPON • 01',
      emoji: '☕',
      title: 'Coffee & Pastry Date',
      desc: 'Bebas pilih kafe paling estetik dan menu favoritmu. Ditanggung penuh tanpa batas waktu!'
    },
    {
      id: 'cp-movie',
      code: 'COUPON • 02',
      emoji: '🎬',
      title: 'Cozy Movie Night',
      desc: 'Kamu pegang kendali penuh remote & daftar film — lengkap dengan camilan pilihanmu.'
    },
    {
      id: 'cp-listen',
      code: 'COUPON • 03',
      emoji: '🎧',
      title: 'Late-Night Listening Ear',
      desc: 'Kapan pun ingin bercerita panjang atau sekadar diam ditemani, kupon ini selalu berlaku.'
    },
    {
      id: 'cp-escape',
      code: 'COUPON • 04',
      emoji: '🌅',
      title: 'Golden Hour Escape',
      desc: 'Jalan santai sore mencari langit paling cantik, playlist kesukaan, dan foto polaroid baru.'
    }
  ],
  capsuleLabel: 'Time Capsule Message',
  capsuleQuote:
    '"If you ever have a quiet day and forget how special you are, come back to this little universe and remember how brightly you are celebrated."',
  capsuleFooter: 'Sealed with stardust • Open anytime you need a smile'
};
