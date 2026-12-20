/**
 * Mila's Little Universe — Playlists Configuration (3 Lagu Pilihan)
 * ------------------------------------------------------------------
 * Daftar lagu hanya terdiri dari 3 file yang dipilih:
 *   1. Happy Birthday Piano Instrumental (default lagu pembuka)
 *   2. Snowdrop
 *   3. What If I Call (Merry Christmas, i miss you) — wajib diputar di menu Doa & Puisi (#wishes)
 */

export const PLAYLIST_ORDER = ['main'];

export const DEFAULT_PLAYLIST_ID = 'main';
export const DEFAULT_TRACK_INDEX = 0; // Happy Birthday Piano Instrumental

// Menu tertentu yang wajib otomatis berpindah ke lagu spesifik
export const SECTION_FORCED_TRACK = {
  wishes: { playlistId: 'main', trackIndex: 2 } // What If I Call (Merry Christmas, i miss you)
};

export const PLAYLISTS = {
  main: {
    id: 'main',
    name: "Mila's Soundtrack",
    mood: '3 Lagu Pilihan untuk Mila',
    accent: '#f6c1d5',
    cover: '',
    symbol: '♪',
    gradient: 'linear-gradient(135deg, #f8c8dc, #e1d5f8, #f8e3b0)',
    tracks: [
      {
        id: 'trk-hbd',
        title: 'Happy Birthday Piano Instrumental',
        artist: 'Instrumental',
        src: 'assets/audio/happy-birthday-piano.mp3',
        note: 'Lagu pembuka lembut untuk memulai ruang kecil ini.',
        durationSec: 170
      },
      {
        id: 'trk-snowdrop',
        title: 'Snowdrop',
        artist: 'Soundtrack Pilihan',
        src: 'assets/audio/snowdrop.mp3',
        note: 'Suasana tenang untuk menemani membuka foto & surat.',
        durationSec: 185
      },
      {
        id: 'trk-what-if-i-call',
        title: 'What If I Call (Merry Christmas, i miss you)',
        artist: 'Wajib di Menu Doa & Puisi',
        src: 'assets/audio/what-if-i-call.mp3',
        note: 'Diputar otomatis saat membuka menu Doa & Puisi.',
        durationSec: 210
      }
    ]
  }
};
