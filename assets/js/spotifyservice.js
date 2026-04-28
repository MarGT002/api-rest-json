/**
 * SpotifyService.js
 * Servicio OOP para interactuar con la API Spotify23 de RapidAPI.
 */
import { Config } from '../modules/config.js';

export class SpotifyService {
  #headers;

  constructor() {
    this.#headers = {
      'Content-Type':   'application/json',
      'x-rapidapi-host': Config.API.HOST,
      'x-rapidapi-key':  Config.API.KEY,
    };
  }

  /**
   * Obtiene la letra de una canción por su ID de Spotify.
   * @param {string} trackId
   * @returns {Promise<Object>} Datos JSON de la API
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
   * Obtiene metadatos de una canción por su ID.
   * @param {string} trackId
   * @returns {Promise<Object>}
   */
  async fetchTrackInfo(trackId) {
    const url = `${Config.API.BASE_URL}/tracks/?ids=${encodeURIComponent(trackId)}`;
    const response = await fetch(url, {
      method:  'GET',
      headers: this.#headers,
    });

    if (!response.ok) return null;      // no bloqueante — los metadatos son opcionales
    const data = await response.json();
    return data?.tracks?.[0] ?? null;
  }
}