/** Swatch colours for the character colour pickers (art data, exempt from the colour lint rules). */

/** Swatches for colours with no category palette (eyes, lashes, underwear). */
export const SWATCHES = {
  eyes: [
    '#3b2a20',
    '#6b4a2e',
    '#8a6a3a',
    '#2f6fd0',
    '#5fa8e0',
    '#3fa37a',
    '#7a8f3a',
    '#8c8c9e',
    '#a0386e',
    '#d14249',
  ],
  lashes: ['#000000', '#2a1a14', '#4a2c1d', '#6b4a2e', '#35406b', '#a0386e', '#3fa37a'],
  /** Senpai brand palette first (noche, índigo, lima, lila, gris cálido, carbón), then extras. */
  default: [
    '#1a1b3b',
    '#293388',
    '#d4e13f',
    '#b7a9e3',
    '#efeeec',
    '#18191c',
    '#2f6fd0',
    '#3fa37a',
    '#e0b45c',
    '#ff8d14',
    '#d14249',
    '#6b5a4a',
  ],
} as const;

/** What gray art nobody has coloured is worn in (underwear stays gray). */
export const DEFAULT_COLORS = {
  /** Clothes with a palette: its square of this name. */
  clothesSquare: 'White',
  /** Hair: the palette square of this colour (the dark brown). */
  hairHex: '#342218',
} as const;
