/**
 * LyricsRenderer.js
 * Clase OOP responsable de todo el renderizado en el área de resultados.
 * Sigue el principio de responsabilidad única (SRP).
 */

export class LyricsRenderer {
  /** @type {HTMLElement} Contenedor raíz de resultados */
  #container;

  /**
   * @param {string} containerId  ID del elemento HTML donde se renderiza
   */
  constructor(containerId) {
    const el = document.getElementById(containerId);
    if (!el) throw new Error(`LyricsRenderer: no se encontró #${containerId}`);
    this.#container = el;
  }

  // ─────────────────────────── API pública ────────────────────────────

  /** Muestra el spinner de carga */
  showLoader() {
    this.#show();
    this.#container.innerHTML = `
      <div class="loader-wrap" role="status" aria-live="polite">
        <div class="loader-ring"></div>
        <span style="color:var(--clr-muted);font-size:.9rem">
          Obteniendo letra desde Spotify…
        </span>
      </div>`;
  }

  /**
   * Renderiza la letra completa con metadatos del track.
   * @param {{lyrics: Object, trackInfo: Object|null, trackTitle: string, trackArtist: string}} data
   */
  render({ lyrics, trackInfo, trackTitle, trackArtist }) {
    this.#show();

    const lines  = lyrics?.lyrics?.lines ?? [];
    const cover  = trackInfo?.album?.images?.[0]?.url ?? null;
    const extUrl = trackInfo?.external_urls?.spotify ?? null;
    const durationMs = trackInfo?.duration_ms ?? null;

    this.#container.innerHTML = `
      ${this.#buildTrackHeader({ trackTitle, trackArtist, cover, extUrl, durationMs })}
      ${this.#buildLyricsCard(lines, trackTitle, trackArtist)}
      ${this.#buildJsonViewer(lyrics)}
    `;

    // Evento: botón copiar letra
    const copyBtn = this.#container.querySelector('#btn-copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', () =>
        this.#copyLyrics(lines, trackTitle, trackArtist, copyBtn)
      );
    }
  }

  /**
   * Muestra un mensaje de error en el área de resultados.
   * @param {string} message
   */
  showError(message) {
    this.#show();
    this.#container.innerHTML = `
      <div class="error-card" role="alert">
        <i class="bi bi-exclamation-triangle-fill fs-3 mb-2"></i>
        <p class="mb-0 mt-1">${this.#escapeHtml(message)}</p>
      </div>`;
  }

  // ─────────────────────────── Privados ───────────────────────────────

  /** Hace visible el contenedor */
  #show() {
    this.#container.classList.remove('d-none');
  }

  /**
   * Construye la cabecera del track (portada, título, artista, chips).
   */
  #buildTrackHeader({ trackTitle, trackArtist, cover, extUrl, durationMs }) {
    const coverHtml = cover
      ? `<img src="${cover}" alt="Portada de ${this.#escapeHtml(trackTitle)}"
              class="track-cover" loading="lazy" />`
      : `<div class="track-cover-placeholder"><i class="bi bi-music-note-beamed"></i></div>`;

    const durationChip = durationMs
      ? `<span class="track-meta-chip ms-2">
           <i class="bi bi-clock"></i> ${this.#formatDuration(durationMs)}
         </span>`
      : '';

    const spotifyLink = extUrl
      ? `<a href="${extUrl}" target="_blank" rel="noopener"
            class="track-meta-chip ms-2" title="Abrir en Spotify">
           <i class="bi bi-spotify"></i> Abrir en Spotify
         </a>`
      : '';

    return `
      <div class="track-header">
        ${coverHtml}
        <div>
          <div class="track-title">${this.#escapeHtml(trackTitle)}</div>
          <div class="track-artist">
            <i class="bi bi-person-fill me-1"></i>${this.#escapeHtml(trackArtist)}
          </div>
          <div class="d-flex flex-wrap gap-1 mt-2">
            <span class="track-meta-chip">
              <i class="bi bi-spotify"></i> Spotify API
            </span>
            ${durationChip}
            ${spotifyLink}
          </div>
        </div>
      </div>`;
  }

  /**
   * Construye el bloque con la letra, línea por línea.
   * @param {Array<{words: string}>} lines
   */
  #buildLyricsCard(lines, title, artist) {
    if (!lines.length) {
      return `
        <div class="lyrics-card">
          <div class="lyrics-toolbar">
            <h5><i class="bi bi-music-note me-2"></i>Letra</h5>
          </div>
          <div class="lyrics-body text-center" style="color:var(--clr-muted);padding:3rem">
            <i class="bi bi-emoji-frown fs-2 d-block mb-2"></i>
            No hay letra disponible para esta canción.
          </div>
        </div>`;
    }

    const linesHtml = lines.map(({ words }) => {
      const text = (words ?? '').trim();
      return text === ''
        ? `<span class="lyric-line empty-line" aria-hidden="true"></span>`
        : `<span class="lyric-line">${this.#escapeHtml(text)}</span>`;
    }).join('\n');

    return `
      <div class="lyrics-card">
        <div class="lyrics-toolbar">
          <h5><i class="bi bi-music-note me-2"></i>Letra completa</h5>
          <button id="btn-copy" class="btn-copy" type="button"
                  aria-label="Copiar letra al portapapeles">
            <i class="bi bi-clipboard"></i> Copiar
          </button>
        </div>
        <div class="lyrics-body" aria-label="Letra de ${this.#escapeHtml(title)}">
          ${linesHtml}
        </div>
      </div>`;
  }

  /**
   * Construye el visor de JSON raw colapsable.
   * @param {Object} rawData
   */
  #buildJsonViewer(rawData) {
    const json = JSON.stringify(rawData, null, 2);
    const id   = 'json-collapse';

    return `
      <div class="mt-3">
        <button
          class="btn-copy w-100 justify-content-center"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#${id}"
          aria-expanded="false"
          aria-controls="${id}"
          style="border-radius:var(--radius-sm)"
        >
          <i class="bi bi-braces me-1"></i> Ver respuesta JSON cruda
        </button>
        <div class="collapse mt-2" id="${id}">
          <pre class="json-viewer">${this.#escapeHtml(json)}</pre>
        </div>
      </div>`;
  }

  /**
   * Copia la letra al portapapeles y cambia el ícono del botón.
   */
  async #copyLyrics(lines, title, artist, btn) {
    const text = `${title} — ${artist}\n\n` +
      lines.map(l => l.words ?? '').join('\n');

    try {
      await navigator.clipboard.writeText(text);
      btn.innerHTML = '<i class="bi bi-clipboard-check"></i> ¡Copiado!';
      btn.style.color = 'var(--clr-green)';
      btn.style.borderColor = 'var(--clr-green)';
    } catch {
      btn.innerHTML = '<i class="bi bi-clipboard-x"></i> Error';
    } finally {
      setTimeout(() => {
        btn.innerHTML = '<i class="bi bi-clipboard"></i> Copiar';
        btn.style.color = '';
        btn.style.borderColor = '';
      }, 2500);
    }
  }

  /**
   * Convierte ms a formato m:ss
   * @param {number} ms
   * @returns {string}
   */
  #formatDuration(ms) {
    const totalSec = Math.round(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = String(totalSec % 60).padStart(2, '0');
    return `${min}:${sec}`;
  }

  /**
   * Escapa caracteres HTML especiales para prevenir XSS.
   * @param {string} str
   * @returns {string}
   */
  #escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}
