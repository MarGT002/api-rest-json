/**
 * SpotifyService.js
 * Clase OOP que encapsula todas las llamadas a la API Spotify23 de RapidAPI.
 */
import { Config } from '../modules/config.js';

export class SpotifyService {
  /** @type {Object} Cabeceras HTTP reutilizables */
  #headers;

  constructor() {
    this.#headers = {
      'Content-Type':    'application/json',
      'x-rapidapi-host': Config.API.HOST,
      'x-rapidapi-key':  Config.API.KEY,
    };
  }

  /**
   * Obtiene la letra de una canción por su ID de Spotify.
   * @param {string} trackId  ID único del track en Spotify
   * @returns {Promise<Object>} JSON con el campo `lyrics.lines[]`
   * @throws {Error} si la petición HTTP falla
   */
  async fetchLyrics(trackId) {
    const url = `${Config.API.BASE_URL}/track_lyrics/?id=${encodeURIComponent(trackId)}`;

    const response = await fetch(url, {
      method:  'GET',
      headers: this.#headers,
    });

    if (!response.ok) {
      const msg = await response.text().catch(() => response.statusText);
      throw new Error(`Error ${response.status}: ${msg}`);
    }

    return response.json();
  }

  /**
   * Obtiene metadatos de una canción (portada, duración, popularidad…)
   * @param {string} trackId
   * @returns {Promise<Object|null>} Primer track del array o null si falla
   */
  async fetchTrackInfo(trackId) {
    const url = `${Config.API.BASE_URL}/tracks/?ids=${encodeURIComponent(trackId)}`;

    const response = await fetch(url, {
      method:  'GET',
      headers: this.#headers,
    });

    if (!response.ok) return null;   // Metadatos opcionales — no bloqueante

    const data = await response.json();
    return data?.tracks?.[0] ?? null;
  }
}
