/**
 * Mila's Little Universe — content.js (HARD REWRITE)
 * ------------------------------------------------------------------
 * Sudut pandang: 100% dari "aku" untuk "kamu / Mila".
 * Fakta nyata: LDR / online (belum pernah bertemu di dunia nyata).
 * Aset foto hanya terdiri dari:
 *   1) Foto solo Mila sehari-hari (mila-XX.jpg)
 *   2) Screenshot momen mabar online (mabar-XX.jpg)
 * Nada: hangat, rendah hati, jujur mengakui salah, tanpa memaksa.
 */

export const SITE_CONFIG = {
  recipientName: 'Mila',
  siteTitle: "Mila's Little Universe",
  tagline: 'Hadiah Kecil dari Aku, Khusus untuk Kamu',
  birthdayLabel: 'Birthday Edition',
  year: '2026',
  madeBy: 'Dibuat dengan tulus oleh aku, untuk Mila'
};

export const NAV_ITEMS = [
  { id: 'welcome', label: 'Welcome', short: 'Home', emoji: '✦' },
  { id: 'memories', label: 'Foto & Mabar', short: 'Galeri', emoji: '🎮' },
  { id: 'letter', label: 'Surat Untukmu', short: 'Surat', emoji: '✉' },
  { id: 'wish', label: 'Make a Wish', short: 'Doa', emoji: '🎂' },
  { id: 'games', label: 'Little Games', short: 'Games', emoji: '🕹️' },
  { id: 'wishes', label: 'Doa & Puisi', short: 'Puisi', emoji: '🏮' },
  { id: 'surprise', label: 'Penutup Kecil', short: 'Kado', emoji: '🌙' },
  { id: 'secret', label: 'Secret', short: 'Secret', emoji: '🔒' }
];

export const INTRO_CONTENT = {
  eyebrow: '✦ Sebuah Hadiah Kecil',
  title: 'Halo, Mila…',
  subtitle:
    'Aku membuat ruang kecil ini khusus untukmu — pelan-pelan saja membukanya, biar musiknya ikut menemani dari awal sampai akhir.',
  buttonLabel: 'Masuk ke Ruang Kecil Ini ✦'
};

export const SECRET_CONTENT = {
  unlockAtISO: '2026-12-26T00:00:00+07:00',
  unlockDateLabel: '26 Desember 2026',
  videoSrc: 'assets/video/secret-birthday.mp4',
  lockedEyebrow: '✦ Menu Rahasia • Terkunci',
  lockedTitle: 'Video Khusus untuk Hari Ulang Tahunmu',
  lockedDesc:
    'Aku menyimpan satu video kecil khusus untukmu di sini. Kunci ini akan terbuka otomatis tepat saat hari ulang tahunmu tiba pada 26 Desember 2026.',
  unlockedEyebrow: '✦ Selamat Ulang Tahun, Mila!',
  unlockedTitle: 'Video Khusus Untukmu',
  unlockedDesc:
    'Akhirnya hari yang ditunggu tiba. Terima kasih sudah sabar menunggu sampai 26 Desember 2026 — putar videonya pelan-pelan ya.',
  missingVideoHint:
    'Slot video siap! Upload file MP4 kamu ke assets/video/secret-birthday.mp4 agar otomatis tampil di sini.'
};

export const WELCOME_CONTENT = {
  badge: 'Selamat Ulang Tahun, Mila ✦',
  titleLine1: 'Sebuah Ruang Kecil',
  titleLine2: 'untuk Kamu, Mila',
  description:
    'Aku membuat halaman kecil ini khusus untuk merayakan ulang tahunmu. Tanpa tuntutan, tanpa terburu-buru — cukup buka pelan-pelan saat hatimu sedang tenang, putar lagunya, dan baca seperlunya.',
  stats: [
    { value: '2', label: 'Jenis Momen' },
    { value: '3', label: 'Game Santai' },
    { value: '4', label: 'Bait Puisi' }
  ],
  destinations: [
    {
      id: 'memories',
      icon: '🖼️',
      title: 'Foto-Foto Kamu & Malam Mabar',
      desc: 'Dua rak sederhana yang aku simpan: potret keseharianmu dan tangkapan layar saat kita bermain game online.',
      glow: 'rgba(233, 168, 188, 0.36)'
    },
    {
      id: 'letter',
      icon: '💌',
      title: 'Surat Permintaan Maaf',
      desc: 'Ucapan ulang tahun yang jujur dari aku, sekaligus pengakuan salah tanpa alasan apa pun atas kata-kataku kemarin.',
      glow: 'rgba(215, 204, 248, 0.42)'
    },
    {
      id: 'wish',
      icon: '🎂',
      title: 'Make a Wish',
      desc: 'Kue kecil dengan lilin yang bisa kamu tiup pelan-pelan, tempat menyimpan harapan baik untuk tahun barumu.',
      glow: 'rgba(232, 196, 120, 0.38)'
    },
    {
      id: 'games',
      icon: '🕹️',
      title: 'Cozy Game Night',
      desc: 'Tiga mini game ringan yang terinspirasi dari kebiasaan kita mabar online — santai dan tidak bikin stres.',
      glow: 'rgba(203, 231, 255, 0.5)'
    },
    {
      id: 'wishes',
      icon: '🏮',
      title: 'Things I Wish for You',
      desc: 'Doa-doa baik untuk kesehatan dan ketenanganmu, plus satu puisi baru: “Di Balik Layar, Untuk Mila”.',
      glow: 'rgba(255, 226, 209, 0.52)'
    },
    {
      id: 'surprise',
      icon: '🌙',
      title: 'One Last Surprise',
      desc: 'Pesan penutup singkat: bahwa perubahan tidak akan kubuktikan lewat web ini, tapi lewat sikap nyata sehari-hari.',
      glow: 'rgba(240, 194, 180, 0.42)'
    },
    {
      id: 'secret',
      icon: '🔒',
      title: 'Secret Video Vault',
      desc: 'Satu ruang rahasia berisi video khusus yang akan terbuka tepat pada 26 Desember 2026.',
      glow: 'rgba(215, 204, 248, 0.46)'
    }
  ]
};

export const LETTER_CONTENT = {
  dateLabel: 'Dari Aku, di Hari Ulang Tahunmu',
  recipientLabel: 'Untuk',
  recipientName: 'Mila',
  sealMonogram: 'M',
  salutation: 'Selamat ulang tahun, Mila.',
  paragraphs: [
    'Hal pertama yang ingin aku sampaikan hari ini sederhana: selamat ulang tahun, Mila. Terima kasih sudah bertahan melewati hari-hari yang tidak selalu ringan, dan tetap hadir sebagai pribadi yang baik. Aku berharap tahun barumu dibuka dengan rasa tenang.',
    'Di saat yang sama, aku ingin meminta maaf dengan tegas dan jujur. Kemarin aku sudah berkata kasar dan berbicara dengan nada tinggi kepadamu. Tidak ada alasan yang bisa membenarkan sikap itu — bukan karena lelah, bukan karena emosi sesaat, bukan karena apa pun. Nada tinggi dan kata kasar tidak pernah pantas kamu terima.',
    'Aku tahu, walaupun kita masih terhubung lewat layar dan belum pernah berjumpa secara nyata, luka dari sebuah ucapan itu tetap nyata rasanya. Aku benar-benar menyesal karena sudah membuat ruang ngobrol yang seharusnya aman malah terasa menyakitkan buatmu.',
    'Aku tidak menulis surat ini untuk memaksamu langsung memaafkan atau menuntut semuanya kembali seperti biasa. Aku menghormati waktumu, ruangmu, dan semua perasaan yang sedang kamu rasa sekarang. Tugasku adalah berubah dari diriku sendiri: belajar menahan emosi sebelum berbicara, lebih sabar saat berbeda pendapat, dan mendengarkanmu dengan kepala yang tenang.',
    'Semoga di usia barumu ini, kamu selalu dijaga oleh hal-hal yang ramah, kesehatan yang utuh, dan hari-hari yang lebih lapang. Jika suatu saat nanti kamu masih berkenan memberi ruang, aku ingin memperbaikinya pelan-pelan — sampai akhirnya kita benar-benar bisa bertemu untuk pertama kalinya.'
  ],
  closingLine: 'Dengan penuh rasa hormat,',
  signature: 'Aku, yang sedang belajar lebih tenang',
  ps: 'P.S. Kamu tidak harus membalas apa pun hari ini. Cukup istirahat dengan nyaman, dan semoga ulang tahunmu tetap terasa hangat.'
};

export const WISH_CONTENT = {
  candleCount: 5,
  beforeBlow: 'Klik lilinnya satu per satu untuk meniup, atau tekan tombol tiup di bawah.',
  afterBlow: 'Semua lilin sudah padam — semoga tahun ini hatimu lebih tenang, sehat, dan selalu dijaga hal-hal baik. ✨',
  affirmations: [
    'Semoga hari-hari ke depan terasa lebih ringan dan tidak lagi menyakitkan.',
    'Semoga setiap langkahmu dimudahkan dan selalu menemukan alasan untuk tersenyum.',
    'Kamu layak didengar dengan suara yang lembut dan diperlakukan dengan hormat.',
    'Semoga hal baik yang sedang kamu perjuangkan diam-diam segera terwujud.',
    'Untuk tahun ini: semoga hatimu selalu punya ruang yang aman dan damai.'
  ]
};

export const QUIZ_QUESTIONS = [
  {
    q: 'Dalam kebiasaan mabar online, apa hal yang paling sering bikin suasana jadi seru?',
    options: [
      'Bisa ketawa bareng lewat voice atau chat walau dari layar berbeda',
      'Ping mendadak melonjak ke 999ms',
      'Layar freeze tepat di ronde penentuan',
      'Server maintenance pas baru mulai login'
    ],
    answer: 0,
    funFact: 'Bukan soal menang terusnya, tapi obrolan dan tawa ringan selama main bareng.'
  },
  {
    q: 'Saat sedang berbeda pendapat lewat chat atau telepon, hal apa yang seharusnya aku jaga?',
    options: [
      'Menahan emosi, menurunkan nada suara, dan mendengarkan dengan tenang',
      'Membalas dengan suara tinggi dan kata-kata kasar',
      'Menyalahkan keadaan atau emosi sesaat',
      'Membuatmu merasa bersalah'
    ],
    answer: 0,
    funFact: 'Aku sedang belajar sungguh-sungguh agar ruang komunikasi kita selalu terasa aman.'
  },
  {
    q: 'Dari hal-hal sederhana yang ada sekarang, mana yang paling sering bikin aku merasa tenang?',
    options: [
      'Melihat foto-foto keseharianmu dan momen mabar yang tersimpan',
      'Baterai ponsel tinggal 1% saat lagi main',
      'Lupa menyimpan progress sebelum keluar game',
      'Notifikasi error yang muncul tiba-tiba'
    ],
    answer: 0,
    funFact: 'Walau masih lewat layar, kehadiranmu selalu berarti besar buat aku.'
  },
  {
    q: 'Apa tujuan utama aku membuat halaman kecil ini untuk ulang tahunmu?',
    options: [
      'Merayakan dirimu dan meminta maaf dengan tulus tanpa menuntut apa pun',
      'Memaksa semuanya selesai malam ini juga',
      'Membela diri atas kesalahan kemarin',
      'Menjadikannya sekadar pajangan kata'
    ],
    answer: 0,
    funFact: 'Kamu berhak mengambil waktumu sendiri — tidak ada paksaan sama sekali.'
  },
  {
    q: 'Harapan paling jujur aku untuk suatu hari nanti adalah...',
    options: [
      'Bisa memperbaiki diri pelan-pelan sampai akhirnya benar-benar bertemu untuk pertama kalinya',
      'Terus mengulang kesalahan yang sama',
      'Menganggap jarak membuat perasaan tidak penting',
      'Berhenti belajar menjadi lebih sabar'
    ],
    answer: 0,
    funFact: 'Semoga waktu berpihak pada niat baik dan proses yang tenang.'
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
  title: 'Di Balik Layar, Untuk Mila',
  subtitle: 'Empat bait sederhana tentang jarak yang belum selesai, sesal yang jujur, dan janji untuk lebih tenang.',
  stanzas: [
    [
      'Di antara kota yang belum saling menyapa,',
      'kita mengenal hangat lewat layar dan suara.',
      'Tak ada potret berdua di bawah langit yang sama,',
      'hanya fotomu yang tenang dan malam game yang sederhana.'
    ],
    [
      'Lalu kemarin aku kalah oleh emosiku sendiri,',
      'membiarkan nada tinggi jatuh menjadi luka di hati.',
      'Tak ada alasan yang pantas kujadikan pembelaan,',
      'sebab kata yang kasar tak pernah pantas jadi jawaban.'
    ],
    [
      'Di hari ulang tahunmu, aku datang membawa sesal yang pelan,',
      'bukan untuk memaksa, bukan untuk menuntut jawaban.',
      'Hanya ingin mendoakanmu sehat, lega, dan selalu aman,',
      'serta berjanji belajar mencintai dengan suara yang lebih tenang.'
    ],
    [
      'Jika waktu nanti memberi kesempatan kedua,',
      'biarlah tindakanku yang menjawab semua doa.',
      'Merawat jarak dengan sabar, tanpa lagi melukai,',
      'sampai suatu hari kita benar-benar bisa berjumpa nanti.'
    ]
  ],
  footer: '— Ditulis dengan tulus oleh aku, untuk Mila'
};

export const INITIAL_WISHES = [
  {
    id: 'w-init-1',
    author: 'Doa #01',
    relation: 'Ketenangan Hati',
    message: 'Semoga tahun barumu dipenuhi hari-hari yang tenang, aman, dan jauh dari kata-kata yang membuatmu sedih.',
    color: '#ffe8f1',
    likes: 12,
    liked: false,
    tilt: -1.6
  },
  {
    id: 'w-init-2',
    author: 'Doa #02',
    relation: 'Kesehatan',
    message: 'Semoga kamu selalu sehat, tidur cukup, dan punya energi untuk menjalani hal-hal yang kamu sukai setiap hari.',
    color: '#fff5dc',
    likes: 15,
    liked: false,
    tilt: 1.4
  },
  {
    id: 'w-init-3',
    author: 'Doa #03',
    relation: 'Hal-Hal Kecil',
    message: 'Semoga lagu yang kamu putar, game yang kamu mainkan, dan hari-hari biasamu selalu terasa ringan dan menyenangkan.',
    color: '#efe8ff',
    likes: 11,
    liked: false,
    tilt: -1.1
  },
  {
    id: 'w-init-4',
    author: 'Doa #04',
    relation: 'Langkah & Mimpi',
    message: 'Apa pun yang sedang kamu kerjakan dan doakan diam-diam hari ini, semoga dimudahkan jalannya satu per satu.',
    color: '#e3f2ff',
    likes: 13,
    liked: false,
    tilt: 1.8
  },
  {
    id: 'w-init-5',
    author: 'Doa #05',
    relation: 'Pemulihan',
    message: 'Semoga rasa kecewa dan luka kemarin perlahan reda. Kamu selalu pantas diperlakukan dengan lembut dan dihormati.',
    color: '#ffede1',
    likes: 19,
    liked: false,
    tilt: -1.5
  },
  {
    id: 'w-init-6',
    author: 'Doa #06',
    relation: 'Waktu yang Baik',
    message: 'Selamat ulang tahun, Mila. Semoga dunia selalu berlaku lebih ramah padamu di usia yang baru ini.',
    color: '#e4f8f1',
    likes: 14,
    liked: false,
    tilt: 1.2
  }
];

export const SURPRISE_CONTENT = {
  tapsRequired: 3,
  lockedTitle: 'Satu Pesan Terakhir',
  lockedHint: 'Ketuk pita kotak kado sebanyak 3 kali untuk membuka pesan penutup dan kupon kecil ini.',
  unlockedTitle: 'Selamat Ulang Tahun, Mila',
  unlockedSubtitle:
    'Niat baik yang aku tulis di seluruh halaman ini tidak akan aku berhenti hanya sebagai teks. Aku ingin membuktikannya lewat sikap yang lebih tenang, sabar, dan konsisten dari waktu ke waktu.',
  coupons: [
    {
      id: 'cp-mabar',
      code: 'KUPON • 01',
      emoji: '🎮',
      title: 'Mabar Santai Pilihanmu',
      desc: 'Kamu yang pilih game dan waktunya. Aku janji main dengan santai, ramah, dan tanpa emosi sedikit pun.'
    },
    {
      id: 'cp-listen',
      code: 'KUPON • 02',
      emoji: '🎧',
      title: 'Pendengar yang Tenang',
      desc: 'Kapan pun kamu ingin bercerita atau didengarkan lewat chat atau voice, aku akan menyimak dengan sabar.'
    },
    {
      id: 'cp-watch',
      code: 'KUPON • 03',
      emoji: '🍿',
      title: 'Nonton Bareng Online',
      desc: 'Menonton film atau serial favoritmu bareng lewat layar, kapan pun kamu sedang ingin suasana santai.'
    },
    {
      id: 'cp-meet',
      code: 'KUPON • 04',
      emoji: '✨',
      title: 'Harapan Pertemuan Pertama',
      desc: 'Untuk suatu hari nanti ketika jarak benar-benar selesai — sebuah awal yang baik di dunia nyata.'
    }
  ],
  capsuleLabel: 'Komitmen Kecilku',
  capsuleQuote:
    '“Aku mungkin belum bisa menghapus salah kemarin dengan kata-kata di layar ini, tapi aku bisa membuktikan perubahan lewat cara aku memperlakukanmu mulai hari ini.”',
  capsuleFooter: 'Terima kasih sudah mampir, Mila ✦'
};
