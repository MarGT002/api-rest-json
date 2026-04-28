/**
 * app.js — Controlador principal (OOP)
 * Orquesta servicios y componentes.
 */
import { PRESET_TRACKS }   from './modules/config.js';
import { SpotifyService }  from './services/SpotifyService.js';
import { IpService }       from './services/IpService.js';
import { LyricsRenderer }  from './components/LyricsRenderer.js';

class App {
  #spotify;
  #renderer;
  #trackSelect;
  #searchBtn;
  #ipSpan;

  constructor() {
    this.#spotify    = new SpotifyService();
    this.#renderer   = new LyricsRenderer('results');
    this.#trackSelect = document.getElementById('track-select');
    this.#searchBtn   = document.getElementById('btn-search');
    this.#ipSpan      = document.getElementById('client-ip');
  }

  /** Inicializa la aplicación */
  async init() {
    this._populateSelect();
    this._bindEvents();
    await this._loadIp();
  }

  /* ── Privados ── */

  _populateSelect() {
    PRESET_TRACKS.forEach(track => {
      const opt = document.createElement('option');
      opt.value       = track.id;
      opt.textContent = `${track.title} — ${track.artist}`;
      opt.dataset.title  = track.title;
      opt.dataset.artist = track.artist;
      this.#trackSelect.appendChild(opt);
    });
  }

  _bindEvents() {
    this.#searchBtn.addEventListener('click', () => this._onSearch());
  }

  async _onSearch() {
    const selectedOpt = this.#trackSelect.selectedOptions[0];
    const trackId     = selectedOpt?.value ?? '';

    if (!trackId) {
      this.#renderer.showError('Selecciona una canción primero.');
      return;
    }

    const trackTitle  = selectedOpt.dataset.title  ?? 'Desconocido';
    const trackArtist = selectedOpt.dataset.artist ?? 'Desconocido';

    this.#searchBtn.disabled = true;
    this.#renderer.showLoader();

    try {
      const [lyrics, trackInfo] = await Promise.all([
        this.#spotify.fetchLyrics(trackId),
        this.#spotify.fetchTrackInfo(trackId).catch(() => null),
      ]);

      this.#renderer.render({ lyrics, trackInfo, trackTitle, trackArtist });
    } catch (err) {
      this.#renderer.showError(err.message ?? 'Error desconocido.');
    } finally {
      this.#searchBtn.disabled = false;
    }
  }

  async _loadIp() {
    try {
      const ip = await IpService.getPublicIp();
      this.#ipSpan.textContent = ip;
    } catch {
      this.#ipSpan.textContent = 'No disponible';
    }
  }
}

// Bootstrap
document.addEventListener('DOMContentLoaded', () => new App().init());