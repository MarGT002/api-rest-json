/**
 * config.js — Configuración centralizada de la aplicación.
 * Contiene credenciales de API y las 10 pistas preset.
 */

/** Objeto de configuración global */
export const Config = Object.freeze({
  API: {
    BASE_URL: 'https://spotify23.p.rapidapi.com/track_lyrics/?id=4snRyiaLyvTMui0hzp8MF7',
    HOST:     'spotify23.p.rapidapi.com',
    KEY:      '49bd77acd1msh1b6a3456c85ddb5p1b290ejsn9e3645123eab',
  },
});

/**
 * 10 canciones populares con sus IDs de Spotify.
 * @type {Array<{id: string, title: string, artist: string}>}
 */
export const PRESET_TRACKS = [
  {
    id:     '4snRyiaLyvTMui0hzp8MF7',
    title:  'As It Was',
    artist: 'Harry Styles',
  },
  {
    id:     '0VjIjW4GlUZAMYd2vXMi3b',
    title:  'Blinding Lights',
    artist: 'The Weeknd',
  },
  {
    id:     '7qiZfU4dY1lWllzX7mPBI3',
    title:  'Shape of You',
    artist: 'Ed Sheeran',
  },
  {
    id:     '2Fxmhks0live4KSFLjra6T',
    title:  'bad guy',
    artist: 'Billie Eilish',
  },
  {
    id:     '0TK2fIptemKekKFPgMsFaF',
    title:  'Señorita',
    artist: 'Shawn Mendes & Camila Cabello',
  },
  {
    id:     '7qEHsqek33rTcFNT9PFqLf',
    title:  'Someone You Loved',
    artist: 'Lewis Capaldi',
  },
  {
    id:     '5HCyWlXZPP0y6Gqq8TgA20',
    title:  'STAY',
    artist: 'The Kid LAROI & Justin Bieber',
  },
  {
    id:     '0V3wPSX9ygBnCm8psDIegu',
    title:  'Anti-Hero',
    artist: 'Taylor Swift',
  },
  {
    id:     '6UelLqGlWMcVH1E5c4H7lY',
    title:  'Watermelon Sugar',
    artist: 'Harry Styles',
  },
  {
    id:     '3n3Ppam7vgaVa1iaRUIOKE',
    title:  'Mr. Brightside',
    artist: 'The Killers',
  },
];
