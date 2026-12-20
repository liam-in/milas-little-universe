/**
 * Mila's Little Universe — Playlists Configuration
 * ------------------------------------------------------------------
 * Cara menambah lagu MP3 sendiri:
 * 1. Letakkan file .mp3 di assets/audio/<nama-menu>/ (mis. assets/audio/memories/lagu.mp3)
 * 2. (Opsional) Letakkan cover album di assets/covers/
 * 3. Isi properti `src` dengan path relatif file MP3 tersebut.
 *
 * Catatan: Selama `src` masih kosong (''), pemutar musik otomatis berjalan
 * dalam "Demo Music-Box Mode" menggunakan Web Audio API yang lembut tanpa error.
 * Jika `src` sudah diisi namun file tidak ditemukan, player juga otomatis fallback.
 */

export const PLAYLIST_ORDER = [
  'welcome',
  'memories',
  'letter',
  'wish',
  'games',
  'wishes',
  'surprise'
];

/**
 * @typedef {Object} Track
 * @property {string} id
 * @property {string} title
 * @property {string} artist
 * @property {string} src - Isi dengan path MP3, mis. 'assets/audio/welcome/lagu.mp3'
 * @property {string} [cover] - Isi dengan path cover, mis. 'assets/covers/welcome.jpg'
 * @property {string} [note]
 * @property {number} [durationSec]
 */

export const PLAYLISTS = {
  welcome: {
    id: 'welcome',
    name: "Mila's Overture",
    mood: 'Soft & Dreamy',
    accent: '#f6c1d5',
    cover: '',
    symbol: '✦',
    gradient: 'linear-gradient(135deg, #f8c8dc, #e1d5f8, #f8e3b0)',
    tracks: [
      {
        id: 'wel-1',
        title: 'Starlight Prologue',
        artist: 'Little Universe Music Box',
        src: '',
        note: 'Putar pelan sambil membuka halaman demi halaman.',
        durationSec: 176
      },
      {
        id: 'wel-2',
        title: 'Morning Pink Horizon',
        artist: 'Dreamy Pastel Session',
        src: '',
        note: 'Nuansa hangat seperti awal hari ulang tahunmu.',
        durationSec: 192
      }
    ]
  },
  memories: {
    id: 'memories',
    name: 'Polaroid Echoes',
    mood: 'Warm & Nostalgic',
    accent: '#e9a8bc',
    cover: '',
    symbol: '♡',
    gradient: 'linear-gradient(135deg, #f7d9d4, #e9a8bc, #e6d7f5)',
    tracks: [
      {
        id: 'mem-1',
        title: 'Afternoon Tea & Laughter',
        artist: 'Warm Tape Archive',
        src: '',
        note: 'Untuk semua tawa kecil yang masih tersimpan rapi.',
        durationSec: 188
      },
      {
        id: 'mem-2',
        title: 'Golden Hour Photographs',
        artist: 'Acoustic Reverie',
        src: '',
        note: 'Teman melihat satu per satu kenangan favorit.',
        durationSec: 204
      }
    ]
  },
  letter: {
    id: 'letter',
    name: 'Whispered Words',
    mood: 'Intimate Piano',
    accent: '#c4b1f0',
    cover: '',
    symbol: '✉',
    gradient: 'linear-gradient(135deg, #efe4fc, #d7ccf8, #f5e2c8)',
    tracks: [
      {
        id: 'let-1',
        title: 'Lavender Wax Seal',
        artist: 'Soft Keys Ensemble',
        src: '',
        note: 'Lagu tenang untuk membaca surat dari hati.',
        durationSec: 210
      },
      {
        id: 'let-2',
        title: 'Written in Soft Gold',
        artist: 'Midnight Piano',
        src: '',
        note: 'Semoga setiap kalimatnya sampai dengan lembut.',
        durationSec: 198
      }
    ]
  },
  wish: {
    id: 'wish',
    name: 'Candlelight Reverie',
    mood: 'Twilight Magic',
    accent: '#f3ce83',
    cover: '',
    symbol: '🕯',
    gradient: 'linear-gradient(135deg, #5d457e, #8c6ba3, #f3ce83)',
    tracks: [
      {
        id: 'wish-1',
        title: 'Make a Gentle Wish',
        artist: 'Music Box Lullaby',
        src: '',
        note: 'Tarik napas pelan, ucapkan harapan terbaikmu.',
        durationSec: 165
      },
      {
        id: 'wish-2',
        title: 'Floating Ember Skies',
        artist: 'Twilight Strings',
        src: '',
        note: 'Saat semua lilin padam dan semesta ikut mengamini.',
        durationSec: 185
      }
    ]
  },
  games: {
    id: 'games',
    name: 'Cotton Candy Arcade',
    mood: 'Light & Playful',
    accent: '#7ab4e6',
    cover: '',
    symbol: '🎮',
    gradient: 'linear-gradient(135deg, #cbe7ff, #d4f3ea, #f9d4e5)',
    tracks: [
      {
        id: 'game-1',
        title: 'Cloud Hopping Melody',
        artist: 'Chiptune Pastel',
        src: '',
        note: 'Backsound ringan untuk bermain dan tersenyum.',
        durationSec: 154
      },
      {
        id: 'game-2',
        title: 'Catching Sugar Stars',
        artist: 'Playful Bells',
        src: '',
        note: 'Coba kalahkan skor tertinggimu!',
        durationSec: 162
      }
    ]
  },
  wishes: {
    id: 'wishes',
    name: 'Garden of Kind Words',
    mood: 'Bright & Heartwarming',
    accent: '#f2b8a2',
    cover: '',
    symbol: '💌',
    gradient: 'linear-gradient(135deg, #cbe7ff, #ffe2d1, #e8d8fb)',
    tracks: [
      {
        id: 'wsh-1',
        title: 'Paper Planes & Prayers',
        artist: 'Sunbeam Acoustic',
        src: '',
        note: 'Kumpulan doa baik dari orang-orang yang menyayangimu.',
        durationSec: 190
      },
      {
        id: 'wsh-2',
        title: 'Warm Breeze Sunday',
        artist: 'Pastel Quartet',
        src: '',
        note: 'Semoga hatimu selalu hangat sepanjang tahun.',
        durationSec: 178
      }
    ]
  },
  surprise: {
    id: 'surprise',
    name: 'Midnight Fireworks',
    mood: 'Celebratory Finale',
    accent: '#f0c2b4',
    cover: '',
    symbol: '🎆',
    gradient: 'linear-gradient(135deg, #3c2957, #8b5c8a, #f0c2b4)',
    tracks: [
      {
        id: 'sur-1',
        title: 'Rose Gold Finale',
        artist: 'Starlight Orchestra',
        src: '',
        note: 'Untuk penutup manis di dunia kecil milik Mila.',
        durationSec: 215
      },
      {
        id: 'sur-2',
        title: 'A Year Full of Light',
        artist: 'Encore Music Box',
        src: '',
        note: 'Selamat ulang tahun, Mila!',
        durationSec: 184
      }
    ]
  }
};
