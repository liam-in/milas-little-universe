/**
 * Mila's Little Universe — Personal Text & Interactive Content
 * ------------------------------------------------------------------
 * Edisi Lebih Hangat, Jujur & Hidup.
 * Semua teks disesuaikan dengan cerita nyata: terpisah jarak & layar,
 * kenangan mabar, serta niat tulus untuk memperbaiki diri dengan tenang.
 */

export const SITE_CONFIG = {
  recipientName: 'Mila',
  siteTitle: "Mila's Little Universe",
  tagline: 'A Little World Made Just for You',
  birthdayLabel: 'Birthday Edition',
  year: '2026',
  madeBy: 'Dibuat dengan tulus, belajar mencintai dengan lebih tenang'
};

export const NAV_ITEMS = [
  { id: 'welcome', label: 'Welcome', short: 'Home', emoji: '✦' },
  { id: 'memories', label: 'Our Memories', short: 'Memories', emoji: '🎮' },
  { id: 'letter', label: 'A Letter for You', short: 'Letter', emoji: '✉' },
  { id: 'wish', label: 'Make a Wish', short: 'Wish', emoji: '🎂' },
  { id: 'games', label: 'Little Games', short: 'Games', emoji: '🕹️' },
  { id: 'wishes', label: 'Things I Wish', short: 'Wishes', emoji: '🏮' },
  { id: 'surprise', label: 'One Last Surprise', short: 'Surprise', emoji: '🌙' }
];

export const WELCOME_CONTENT = {
  badge: 'Selamat Ulang Tahun, Mila ✦',
  titleLine1: 'Welcome to',
  titleLine2: "Mila's World",
  description:
    'Ruang kecil ini dibuat khusus untuk merayakan ulang tahunmu — dengan tenang, tanpa tuntutan apa pun. Kamu bisa membukanya pelan-pelan, memutar musiknya, dan menikmati setiap sudutnya sesuai kenyamananmu.',
  stats: [
    { value: '7', label: 'Ruang Kecil' },
    { value: '3', label: 'Cozy Games' },
    { value: '1', label: 'Puisi & Doa' }
  ],
  destinations: [
    {
      id: 'memories',
      icon: '🎮',
      title: 'Our Memories',
      desc: 'Jarak, layar, foto-fotomu yang menenangkan, dan momen mabar yang selalu bikin malam terasa hangat.',
      glow: 'rgba(233, 168, 188, 0.36)'
    },
    {
      id: 'letter',
      icon: '💌',
      title: 'A Letter for You',
      desc: 'Sepucuk surat tulus berisi ucapan selamat ulang tahun, penyesalan, dan komitmen untuk belajar lebih tenang.',
      glow: 'rgba(215, 204, 248, 0.42)'
    },
    {
      id: 'wish',
      icon: '🎂',
      title: 'Make a Wish',
      desc: 'Tiup lilin ulang tahunmu pelan-pelan dan simpan harapan baik untuk hari-hari yang lebih damai.',
      glow: 'rgba(232, 196, 120, 0.38)'
    },
    {
      id: 'games',
      icon: '🕹️',
      title: 'Little Games',
      desc: 'Quest kecil bernuansa cozy game night — ringan, santai, dan dibuat untuk menemani waktu istirahatmu.',
      glow: 'rgba(203, 231, 255, 0.5)'
    },
    {
      id: 'wishes',
      icon: '🏮',
      title: 'Things I Wish for You',
      desc: 'Kumpulan doa untuk ketenangan hatimu, ditambah satu puisi orisinal: “Sebait untuk Mila”.',
      glow: 'rgba(255, 226, 209, 0.52)'
    },
    {
      id: 'surprise',
      icon: '🌙',
      title: 'One Last Surprise',
      desc: 'Penutup kecil yang jujur: tentang tindakan nyata di luar layar, dan harapan bertemu suatu hari nanti.',
      glow: 'rgba(240, 194, 180, 0.42)'
    }
  ]
};

export const LETTER_CONTENT = {
  dateLabel: 'Untukmu, di Hari Ulang Tahunmu',
  recipientLabel: 'Untuk',
  recipientName: 'Mila',
  sealMonogram: 'M',
  salutation: 'Selamat ulang tahun, Mila.',
  paragraphs: [
    'Pertama-tama, aku ingin mengucapkan selamat ulang tahun dengan setulus-tulusnya. Terima kasih sudah bertahan, tumbuh, dan tetap menjadi pribadi yang lembut sampai hari ini. Kamu layak dirayakan dengan cara yang paling hangat dan paling tenang.',
    'Di ruang kecil ini, aku juga ingin menyampaikan permintaan maaf yang jujur dan tanpa alasan apa pun. Aku sadar, sikap dan ucapanku sebelumnya yang sempat kasar dan bernada tinggi telah melukai perasaanmu. Tidak ada pembenaran untuk itu — suara tinggi dan kata yang kasar tidak pernah pantas diterima oleh siapa pun, apalagi oleh seseorang yang sangat aku sayangi.',
    'Meski kita belum pernah bertemu langsung dan baru terhubung lewat layar, perasaanmu tetap nyata dan berharga. Aku menyesal karena sempat membuat ruang komunikasi kita terasa tidak aman, padahal seharusnya aku menjadi tempat yang tenang untukmu pulang bercerita.',
    'Aku tidak menulis ini untuk memaksamu langsung melupakan semuanya atau menuntut keadaan kembali seperti semula dalam semalam. Aku menghargai waktu, ruang, dan perasaanmu sepenuhnya. Dari diriku sendiri, aku berkomitmen untuk belajar lebih sabar, menahan emosi saat keadaan memanas, mendengarkan dengan lebih tenang, dan menjaga cara bicaraku agar tidak lagi menyakitimu.',
    'Semoga di usia yang baru ini, hatimu selalu diberi rasa aman, langkahmu dimudahkan, dan hal-hal baik datang menghampirimu satu per satu. Kalau kamu berkenan memberi kesempatan, aku ingin kita memperbaikinya pelan-pelan — sampai suatu hari nanti kita benar-benar bisa bertemu langsung.'
  ],
  closingLine: 'Dengan segala rasa hormat dan tulus,',
  signature: 'Seseorang yang sedang belajar lebih baik untukmu',
  ps: 'P.S. Tidak perlu terburu-buru. Ambil waktumu, dan tetap jaga dirimu baik-baik ya, Mila.'
};

export const WISH_CONTENT = {
  candleCount: 5,
  beforeBlow: 'Klik setiap lilin pelan-pelan untuk meniupnya, atau gunakan tombol di bawah.',
  afterBlow: 'Semua lilin sudah padam — semoga tahun ini hatimu lebih ringan, damai, dan luka kemarin perlahan pulih. ✨',
  affirmations: [
    'Semoga tahun barumu dipenuhi hari-hari yang tenang, aman, dan penuh senyum tulus.',
    'Semoga setiap luka yang sempat singgah perlahan sembuh dan diganti ketenangan.',
    'Kamu berharga, layak didengar dengan lembut, dan pantas bahagia setiap hari.',
    'Semoga hal-hal kecil yang kamu sukai selalu menemukan jalannya kepadamu.',
    'Untuk hari ini dan seterusnya: semoga hatimu selalu dijaga oleh kedamaian.'
  ]
};

export const QUIZ_QUESTIONS = [
  {
    q: 'Saat malam terasa biasa saja, hal apa yang paling sering bikin suasana langsung jadi seru?',
    options: [
      'Mabar bareng sambil ngobrol & ketawa lewat voice/chat',
      'Menatap layar loading yang macet di 99%',
      'Notifikasi update sistem pas lagi seru-serunya main',
      'Koneksi putus tepat di detik terakhir'
    ],
    answer: 0,
    funFact: 'Walau hanya lewat layar dan suara, malam mabar bareng kamu selalu terasa hangat.'
  },
  {
    q: 'Hal apa yang paling penting dijaga dalam komunikasi jarak jauh?',
    options: [
      'Kesabaran, nada yang lembut, dan mau saling mendengar dengan tenang',
      'Membalas dengan nada tinggi saat sama-sama capek',
      'Memendam semuanya tanpa bicara',
      'Menyalahkan sinyal atau keadaan'
    ],
    answer: 0,
    funFact: 'Jarak sudah cukup jauh — cara bicara kita seharusnya selalu jadi jembatan yang lembut.'
  },
  {
    q: 'Dari semua momen lewat layar, apa yang paling bikin hati terasa tenang?',
    options: [
      'Melihat foto-fotomu dan mendengar ceritamu dengan nyaman',
      'Battery HP tinggal 2% tanpa charger',
      'Alarm pagi bunyi lima kali berturut-turut',
      'Lupa save progress game'
    ],
    answer: 0,
    funFact: 'Setiap foto kecil dan suaramu selalu berhasil menenangkan hari yang penat.'
  },
  {
    q: 'Apa arti ulang tahunmu hari ini di Mila\'s Little Universe?',
    options: [
      'Merayakan dirimu, mendoakan ketenanganmu, tanpa paksaan apa pun',
      'Mengharuskan semua selesai dalam satu malam',
      'Sekadar angka bertambah tanpa makna',
      'Tugas tambahan yang bikin lelah'
    ],
    answer: 0,
    funFact: 'Hari ini sepenuhnya tentang kamu merasa dihargai, aman, dan dirayakan.'
  },
  {
    q: 'Harapan paling manis untuk suatu hari nanti saat jarak tidak lagi memisahkan?',
    options: [
      'Akhirnya bisa bertemu langsung, menyapa dengan senyum, dan ngobrol tanpa layar',
      'Tetap diam-diaman di dua kota berbeda',
      'Kehabisan topik obrolan',
      'Salah jadwal terus'
    ],
    answer: 0,
    funFact: 'Semoga suatu hari nanti dua cahaya kecil ini benar-benar bertemu di dunia nyata. ✨'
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

export const POEM_CONTENT = {
  eyebrow: 'Puisi Orisinal',
  title: 'Sebait untuk Mila',
  subtitle: 'Tentang dua cahaya di balik layar, sesal yang jujur, dan janji untuk mencintai dengan lebih tenang.',
  stanzas: [
    [
      'Kita belum pernah berdiri di bawah langit yang sama secara nyata,',
      'hanya dua cahaya kecil yang saling menyapa lewat kaca dan suara.',
      'Namun di antara malam-malam bermain dan tawa yang sederhana,',
      'hadirmu diam-diam menjadi tempat paling teduh yang pernah ada.'
    ],
    [
      'Maaf, jika kemarin ada kata yang jatuh terlalu keras di hatimu,',
      'nada tinggi yang tak seharusnya pernah singgah di harimu.',
      'Tak ada alasan yang layak membela emosi yang sempat melukai,',
      'selain jujur mengakui salah, dan belajar menundukkan ego diri.'
    ],
    [
      'Di hari ulang tahunmu, aku tak meminta apa-apa selain melihatmu tenang,',
      'dikelilingi doa baik, tawa ringan, dan pagi-pagi yang lapang.',
      'Biarlah aku belajar mencintai dengan suara yang lebih pelan,',
      'menjagamu dengan sabar — sampai suatu hari jarak tak lagi jadi halangan.'
    ]
  ],
  footer: '— Ditulis pelan-pelan, khusus untuk Mila'
};

export const INITIAL_WISHES = [
  {
    id: 'w-init-1',
    author: 'Untuk Ketenanganmu',
    relation: 'Doa Pertama',
    message: 'Semoga tahun ini hatimu lebih sering merasa aman, damai, dan tidak lagi dibebani hal-hal yang membuatmu lelah.',
    color: '#ffe8f1',
    likes: 14,
    liked: false,
    tilt: -1.8
  },
  {
    id: 'w-init-2',
    author: 'Untuk Kesehatanmu',
    relation: 'Doa Kedua',
    message: 'Jangan lupa istirahat cukup, makan teratur, dan jaga dirimu baik-baik. Semoga tubuh dan pikiranmu selalu sehat.',
    color: '#fff5dc',
    likes: 18,
    liked: false,
    tilt: 1.4
  },
  {
    id: 'w-init-3',
    author: 'Untuk Senyummu',
    relation: 'Doa Ketiga',
    message: 'Semoga hal-hal kecil yang kamu sukai — lagu lembut, game seru, atau kabar baik — selalu datang menghampirimu.',
    color: '#efe8ff',
    likes: 16,
    liked: false,
    tilt: -1.2
  },
  {
    id: 'w-init-4',
    author: 'Untuk Langkahmu',
    relation: 'Doa Keempat',
    message: 'Semoga apa pun yang sedang kamu perjuangkan diam-diam hari ini dimudahkan jalannya dan berbuah manis pada waktunya.',
    color: '#e3f2ff',
    likes: 12,
    liked: false,
    tilt: 1.9
  },
  {
    id: 'w-init-5',
    author: 'Untuk Kesembuhan',
    relation: 'Doa Kelima',
    message: 'Semoga luka dari kata-kata kemarin perlahan pulih. Kamu pantas selalu diperlakukan dengan lembut dan penuh hormat.',
    color: '#ffede1',
    likes: 21,
    liked: false,
    tilt: -1.5
  },
  {
    id: 'w-init-6',
    author: 'Untuk Hari Esok',
    relation: 'Doa Keenam',
    message: 'Selamat ulang tahun, Mila. Semoga setiap babak baru di hidupmu terasa lebih ramah dan penuh cahaya.',
    color: '#e4f8f1',
    likes: 15,
    liked: false,
    tilt: 1.1
  }
];

export const SURPRISE_CONTENT = {
  tapsRequired: 3,
  lockedTitle: 'Satu Kejutan Terakhir',
  lockedHint: 'Ketuk pita kotak kado sebanyak 3 kali untuk membuka pesan penutup & kupon kecil untukmu.',
  unlockedTitle: 'Selamat Ulang Tahun, Mila',
  unlockedSubtitle:
    'Website ini hanyalah pengingat kecil. Perubahan yang sebenarnya tidak akan aku buktikan lewat kata-kata di layar, melainkan lewat sikap yang lebih tenang, sabar, dan konsisten setiap hari.',
  coupons: [
    {
      id: 'cp-mabar',
      code: 'COUPON • 01',
      emoji: '🎮',
      title: 'Cozy Mabar Night',
      desc: 'Kamu bebas pilih game dan jam mainnya. Janji main santai, penuh tawa, tanpa emosi.'
    },
    {
      id: 'cp-listen',
      code: 'COUPON • 02',
      emoji: '🎧',
      title: 'Calm Listening Ear',
      desc: 'Kapan pun kamu ingin bercerita atau didengarkan dengan tenang, aku siap mendengar tanpa memotong atau bernada tinggi.'
    },
    {
      id: 'cp-watch',
      code: 'COUPON • 03',
      emoji: '🍿',
      title: 'Online Watch Party',
      desc: 'Nonton film atau serial pilihanmu bareng lewat layar, lengkap dengan waktu santai tanpa gangguan.'
    },
    {
      id: 'cp-meet',
      code: 'COUPON • 04',
      emoji: '☕',
      title: 'First Real-Life Meet (Someday)',
      desc: 'Untuk suatu hari nanti ketika jarak akhirnya selesai — bertemu langsung, tersenyum, dan memulai kenangan nyata.'
    }
  ],
  capsuleLabel: 'Janji Pelan-Pelan',
  capsuleQuote:
    '“Perubahan bukan tentang kata-kata yang paling indah hari ini, tapi tentang bagaimana aku menjagamu agar selalu merasa aman dan dihargai di hari-hari berikutnya.”',
  capsuleFooter: 'Terima kasih sudah membuka dunia kecil ini, Mila ✦'
};
