/**
 * Mila's Little Universe — Persistent Multi-Playlist Audio Engine
 * Single <audio> instance + graceful Web Audio API Music-Box fallback
 * when MP3 files are not yet added to assets/audio/.
 */

import {
  PLAYLISTS,
  PLAYLIST_ORDER,
  DEFAULT_PLAYLIST_ID,
  DEFAULT_TRACK_INDEX,
  SECTION_FORCED_TRACK
} from '../data/playlists.js';

const STORAGE_KEY = 'mila_universe_audio_prefs';

// Soft pentatonic melodies (Hz) for Demo Music-Box Mode per section
const DEMO_MELODIES = {
  welcome: [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 783.99],
  memories: [440.0, 523.25, 659.25, 587.33, 523.25, 392.0, 440.0, 523.25],
  letter: [349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 392.0, 523.25],
  wish: [392.0, 392.0, 440.0, 392.0, 523.25, 493.88, 392.0, 440.0],
  games: [523.25, 587.33, 659.25, 783.99, 659.25, 783.99, 880.0, 783.99],
  wishes: [493.88, 587.33, 659.25, 739.99, 659.25, 587.33, 493.88, 587.33],
  surprise: [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 880.0, 1046.5]
};

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export class AudioPlayerEngine {
  constructor() {
    this.audio = new Audio();
    this.audio.preload = 'metadata';

    this.prefs = this.loadPrefs();
    this.activePlaylistId = DEFAULT_PLAYLIST_ID || PLAYLIST_ORDER[0];
    this.activeTrackIndex = DEFAULT_TRACK_INDEX || 0;
    this.isPlaying = false;
    this.isDemoMode = false;
    this.demoElapsed = 0;
    this.demoDuration = 176;
    this.demoInterval = null;
    this.synthTimer = null;
    this.synthStep = 0;
    this.audioCtx = null;
    this.masterGain = null;

    this.el = {};
    this.bindDOM();
    this.applyVolume(this.prefs.volume);
    this.loadTrack(this.activePlaylistId, this.activeTrackIndex, false);
    this.renderTabs();
    this.renderTrackList();
    this.syncToggleButtons();
    this.bindAudioEvents();
  }

  loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        volume: typeof saved.volume === 'number' ? saved.volume : 0.65,
        shuffle: Boolean(saved.shuffle),
        autoSwitch: Boolean(saved.autoSwitch)
      };
    } catch {
      return { volume: 0.65, shuffle: false, autoSwitch: false };
    }
  }

  savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.prefs));
    } catch {
      // Ignore storage quota errors
    }
  }

  bindDOM() {
    this.el.miniPlayer = document.getElementById('mini-player');
    this.el.cover = document.getElementById('player-cover');
    this.el.coverSymbol = document.getElementById('player-cover-symbol');
    this.el.title = document.getElementById('player-title');
    this.el.modeTag = document.getElementById('player-mode-tag');
    this.el.artist = document.getElementById('player-artist');
    this.el.playBtn = document.getElementById('player-play-btn');
    this.el.prevBtn = document.getElementById('player-prev-btn');
    this.el.nextBtn = document.getElementById('player-next-btn');
    this.el.listBtn = document.getElementById('player-list-btn');
    this.el.navBtn = document.getElementById('nav-playlist-btn');
    this.el.drawer = document.getElementById('playlist-drawer');
    this.el.drawerClose = document.getElementById('drawer-close-btn');
    this.el.drawerName = document.getElementById('drawer-playlist-name');
    this.el.drawerMood = document.getElementById('drawer-playlist-mood');
    this.el.tabs = document.getElementById('playlist-tabs');
    this.el.trackList = document.getElementById('track-list');
    this.el.seek = document.getElementById('player-seek');
    this.el.curTime = document.getElementById('player-current-time');
    this.el.durTime = document.getElementById('player-duration');
    this.el.volume = document.getElementById('player-volume');
    this.el.shuffleBtn = document.getElementById('toggle-shuffle');
    this.el.autoSwitchBtn = document.getElementById('toggle-autoswitch');

    this.el.playBtn?.addEventListener('click', () => this.togglePlay());
    this.el.prevBtn?.addEventListener('click', () => this.prev());
    this.el.nextBtn?.addEventListener('click', () => this.next());
    this.el.listBtn?.addEventListener('click', () => this.toggleDrawer());
    this.el.navBtn?.addEventListener('click', () => this.toggleDrawer());
    this.el.drawerClose?.addEventListener('click', () => this.toggleDrawer(false));

    this.el.volume?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      this.applyVolume(v);
      this.prefs.volume = v;
      this.savePrefs();
    });

    this.el.seek?.addEventListener('input', (e) => {
      const pct = Number(e.target.value) / 100;
      if (this.isDemoMode) {
        this.demoElapsed = pct * this.demoDuration;
        this.updateProgressUI(this.demoElapsed, this.demoDuration);
      } else if (Number.isFinite(this.audio.duration)) {
        this.audio.currentTime = pct * this.audio.duration;
      }
    });

    this.el.shuffleBtn?.addEventListener('click', () => {
      this.prefs.shuffle = !this.prefs.shuffle;
      this.savePrefs();
      this.syncToggleButtons();
    });

    this.el.autoSwitchBtn?.addEventListener('click', () => {
      this.prefs.autoSwitch = !this.prefs.autoSwitch;
      this.savePrefs();
      this.syncToggleButtons();
    });
  }

  bindAudioEvents() {
    this.audio.addEventListener('timeupdate', () => {
      if (!this.isDemoMode) {
        this.updateProgressUI(this.audio.currentTime, this.audio.duration || 0);
      }
    });

    this.audio.addEventListener('ended', () => {
      this.next();
    });

    this.audio.addEventListener('error', () => {
      // Gracefully fall back to soft Music-Box Demo Mode if MP3 path is missing
      if (!this.isDemoMode) {
        this.isDemoMode = true;
        this.el.modeTag.textContent = 'Demo';
        if (this.isPlaying) {
          this.startDemoPlayback();
        }
      }
    });
  }

  syncToggleButtons() {
    if (this.el.shuffleBtn) {
      this.el.shuffleBtn.classList.toggle('is-on', this.prefs.shuffle);
      this.el.shuffleBtn.setAttribute('aria-pressed', String(this.prefs.shuffle));
    }
    if (this.el.autoSwitchBtn) {
      this.el.autoSwitchBtn.classList.toggle('is-on', this.prefs.autoSwitch);
      this.el.autoSwitchBtn.setAttribute('aria-pressed', String(this.prefs.autoSwitch));
    }
    if (this.el.volume) {
      this.el.volume.value = String(this.prefs.volume);
    }
  }

  applyVolume(v) {
    const safe = Math.max(0, Math.min(1, v));
    this.audio.volume = safe;
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setTargetAtTime(safe * 0.14, this.audioCtx.currentTime, 0.05);
    }
  }

  ensureAudioCtx() {
    if (!this.audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      this.audioCtx = new Ctx();
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.value = this.prefs.volume * 0.14;
      this.masterGain.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  playMusicBoxNote(freq) {
    const ctx = this.ensureAudioCtx();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const hGain = ctx.createGain();
    hGain.gain.value = 0.18;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.85, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    osc.connect(env);
    harmonic.connect(hGain);
    hGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.5);
    harmonic.stop(now + 1.5);
  }

  startDemoPlayback() {
    this.stopDemoTimers();
    this.demoInterval = setInterval(() => {
      if (!this.isPlaying || !this.isDemoMode) return;
      this.demoElapsed += 0.25;
      if (this.demoElapsed >= this.demoDuration) {
        this.next();
        return;
      }
      this.updateProgressUI(this.demoElapsed, this.demoDuration);
    }, 250);

    const melody = DEMO_MELODIES[this.activePlaylistId] || DEMO_MELODIES.welcome;
    const playStep = () => {
      if (!this.isPlaying || !this.isDemoMode) return;
      const freq = melody[this.synthStep % melody.length];
      this.playMusicBoxNote(freq);
      this.synthStep++;
    };
    playStep();
    this.synthTimer = setInterval(playStep, 780);
  }

  stopDemoTimers() {
    if (this.demoInterval) {
      clearInterval(this.demoInterval);
      this.demoInterval = null;
    }
    if (this.synthTimer) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
  }

  loadTrack(playlistId, index = 0, autoPlay = false) {
    const playlist = PLAYLISTS[playlistId] || PLAYLISTS[DEFAULT_PLAYLIST_ID] || PLAYLISTS[PLAYLIST_ORDER[0]];
    const tracks = playlist.tracks || [];
    if (!tracks.length) return;

    this.activePlaylistId = playlist.id;
    this.activeTrackIndex = ((index % tracks.length) + tracks.length) % tracks.length;
    const track = tracks[this.activeTrackIndex];

    this.stopDemoTimers();
    this.audio.pause();

    this.el.title.textContent = track.title;
    this.el.artist.textContent = track.artist;
    this.el.drawerName.textContent = playlist.name;
    this.el.drawerMood.textContent = playlist.mood;
    this.el.cover.style.background = playlist.gradient;
    this.el.coverSymbol.textContent = playlist.symbol || '✦';

    const coverSrc = track.cover || playlist.cover;
    const oldImg = this.el.cover.querySelector('img');
    if (oldImg) oldImg.remove();
    if (coverSrc) {
      const img = document.createElement('img');
      img.src = coverSrc;
      img.alt = playlist.name;
      img.onerror = () => img.remove();
      this.el.cover.prepend(img);
    }

    if (track.src) {
      this.isDemoMode = false;
      this.el.modeTag.textContent = 'MP3';
      this.audio.src = track.src;
      this.audio.load();
      this.updateProgressUI(0, track.durationSec || 0);
    } else {
      this.isDemoMode = true;
      this.el.modeTag.textContent = 'Demo';
      this.demoElapsed = 0;
      this.demoDuration = track.durationSec || 180;
      this.synthStep = 0;
      this.updateProgressUI(0, this.demoDuration);
    }

    this.renderTabs();
    this.renderTrackList();

    if (autoPlay) {
      this.play();
    } else {
      this.syncPlayStateUI();
    }
  }

  play() {
    this.isPlaying = true;
    this.syncPlayStateUI();
    if (this.isDemoMode) {
      this.ensureAudioCtx();
      this.startDemoPlayback();
    } else {
      this.audio.play().catch(() => {
        this.isDemoMode = true;
        this.el.modeTag.textContent = 'Demo';
        this.ensureAudioCtx();
        this.startDemoPlayback();
      });
    }
  }

  pause() {
    this.isPlaying = false;
    this.audio.pause();
    this.stopDemoTimers();
    this.syncPlayStateUI();
  }

  togglePlay() {
    if (this.isPlaying) this.pause();
    else this.play();
  }

  next() {
    const playlist = PLAYLISTS[this.activePlaylistId];
    if (!playlist) return;
    if (this.prefs.shuffle && playlist.tracks.length > 1) {
      let rand = Math.floor(Math.random() * playlist.tracks.length);
      if (rand === this.activeTrackIndex) rand = (rand + 1) % playlist.tracks.length;
      this.loadTrack(this.activePlaylistId, rand, this.isPlaying);
    } else {
      this.loadTrack(this.activePlaylistId, this.activeTrackIndex + 1, this.isPlaying);
    }
  }

  prev() {
    this.loadTrack(this.activePlaylistId, this.activeTrackIndex - 1, this.isPlaying);
  }

  onSectionChange(sectionId) {
    const forced = SECTION_FORCED_TRACK?.[sectionId];
    if (forced) {
      if (
        this.activePlaylistId !== forced.playlistId ||
        this.activeTrackIndex !== forced.trackIndex
      ) {
        this.loadTrack(forced.playlistId, forced.trackIndex, this.isPlaying);
      }
      return;
    }
    if (PLAYLISTS[sectionId] && this.prefs.autoSwitch && sectionId !== this.activePlaylistId) {
      this.loadTrack(sectionId, 0, this.isPlaying);
    }
  }

  toggleDrawer(forceState) {
    if (!this.el.drawer) return;
    const shouldOpen =
      typeof forceState === 'boolean'
        ? forceState
        : !this.el.drawer.classList.contains('is-open');
    this.el.drawer.classList.toggle('is-open', shouldOpen);
  }

  syncPlayStateUI() {
    this.el.miniPlayer?.classList.toggle('is-playing', this.isPlaying);
    this.el.navBtn?.classList.toggle('is-playing', this.isPlaying);
    if (this.el.playBtn) {
      this.el.playBtn.textContent = this.isPlaying ? '❚❚' : '▶';
      this.el.playBtn.setAttribute('aria-label', this.isPlaying ? 'Pause music' : 'Play music');
    }
  }

  updateProgressUI(current, duration) {
    if (this.el.curTime) this.el.curTime.textContent = formatTime(current);
    if (this.el.durTime) this.el.durTime.textContent = formatTime(duration);
    if (this.el.seek) {
      const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
      this.el.seek.value = String(pct);
    }
  }

  renderTabs() {
    if (!this.el.tabs) return;
    if (PLAYLIST_ORDER.length <= 1) {
      this.el.tabs.style.display = 'none';
      return;
    }
    this.el.tabs.style.display = 'flex';
    this.el.tabs.innerHTML = PLAYLIST_ORDER.map((id) => {
      const pl = PLAYLISTS[id];
      const active = id === this.activePlaylistId ? 'is-active' : '';
      return `<button type="button" role="tab" aria-selected="${id === this.activePlaylistId}" class="playlist-tab ${active}" data-playlist="${id}">${pl.symbol} ${id.charAt(0).toUpperCase() + id.slice(1)}</button>`;
    }).join('');

    this.el.tabs.querySelectorAll('.playlist-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.playlist;
        this.loadTrack(pid, 0, this.isPlaying);
      });
    });
  }

  renderTrackList() {
    if (!this.el.trackList) return;
    const playlist = PLAYLISTS[this.activePlaylistId];
    this.el.trackList.innerHTML = playlist.tracks
      .map((t, idx) => {
        const active = idx === this.activeTrackIndex ? 'is-active' : '';
        return `
          <button type="button" class="track-item ${active}" data-track-idx="${idx}">
            <span class="track-num">${String(idx + 1).padStart(2, '0')}</span>
            <span class="track-info">
              <span class="track-name" style="display:block">${t.title}</span>
              <span class="track-artist" style="display:block">${t.artist}</span>
            </span>
            <span class="track-dur">${formatTime(t.durationSec || 0)}</span>
          </button>
        `;
      })
      .join('');

    this.el.trackList.querySelectorAll('.track-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.loadTrack(this.activePlaylistId, Number(btn.dataset.trackIdx), true);
      });
    });
  }
}
