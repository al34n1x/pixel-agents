import { CHARACTER_PROFILE_VERSION, type CharacterProfile } from './characterProfiles.js';

/**
 * The six characters a new office starts with: the original bundled cast, rebuilt
 * from wardrobe parts (part ids and colourways are the wardrobe manifest's), dressed in
 * the Senpai brand palette: azul noche #1A1B3B, índigo #293388, lima #D4E13F,
 * lila #B7A9E3 and gris cálido #EFEEEC (colorize values tuned to each part's art).
 */
const CAST: readonly Omit<CharacterProfile, 'v'>[] = [
  {
    name: 'Suit',
    body: 'flat',
    eyeShape: 'plain',
    under: 'basic',
    hair: 'mop',
    pants: 'shorts',
    shoes: 'boots',
    full: 'business_suit',
    colors: {
      full: { h: 238, s: 39, b: -15, c: 0, colorize: true },
      hair: { h: 29, s: 42, b: -18, c: 6, colorize: true },
      shoes: { h: 0, s: 0, b: 0, c: 0, palette: 'Black' },
      pants: { h: 234, s: 54, b: -18, c: 0, colorize: true },
    },
  },
  {
    name: 'Dress',
    body: 'bust',
    eyeShape: 'lashes',
    utop: 'basic',
    under: 'basic',
    hair: 'long',
    full: 'dress',
    colors: {
      full: { h: 234, s: 54, b: -15, c: 0, colorize: true },
      hair: { h: 28, s: 55, b: 8, c: 15, colorize: true },
    },
  },
  {
    name: 'Spike',
    body: 'flat',
    eyeShape: 'plain',
    under: 'basic',
    hair: 'spiky',
    top: 'long_sleeved_shirt',
    pants: 'shorts',
    shoes: 'boots',
    colors: {
      hair: { h: 24, s: 54, b: -57, c: -57, colorize: true },
      shoes: { h: 0, s: 0, b: 0, c: 0, palette: 'Black' },
      top: { h: 65, s: 73, b: 27, c: 0, colorize: true },
      pants: { h: 238, s: 39, b: -55, c: 0, colorize: true },
    },
  },
  {
    name: 'Aura',
    body: 'bust',
    eyeShape: 'plain',
    utop: 'basic',
    under: 'basic',
    hair: 'parted',
    top: 'long_sleeved_shirt',
    pants: 'shorts',
    colors: {
      pants: { h: 40, s: 9, b: 80, c: 0, colorize: true },
      hair: { h: 12, s: 12, b: 72, c: -25, colorize: true },
      top: { h: 254, s: 51, b: 70, c: 0, colorize: true },
      skin: { h: 0, s: 0, b: 0, c: 0, palette: 'Tan' },
    },
  },
  {
    name: 'Tidy',
    body: 'bust',
    eyeShape: 'lashes',
    utop: 'basic',
    under: 'basic',
    hair: 'bob',
    top: 'long_sleeved_shirt',
    pants: 'shorts',
    colors: {
      top: { h: 234, s: 54, b: -16, c: 0, colorize: true },
      hair: { h: 9, s: 5, b: -72, c: -79, colorize: true },
      pants: { h: 238, s: 39, b: -55, c: 0, colorize: true },
      skin: { h: 0, s: 0, b: 0, c: 0, palette: 'Pale' },
    },
  },
  {
    name: 'Bob',
    body: 'flat',
    eyeShape: 'plain',
    under: 'basic',
    hair: 'parted',
    top: 'tshirt',
    jacket: 'vest',
    pants: 'low_cut_jeans',
    shoes: 'sneakers',
    colors: {
      top: { h: 65, s: 73, b: 27, c: 0, colorize: true },
      jacket: { h: 238, s: 39, b: -62, c: 0, colorize: true },
      hair: { h: 9, s: 5, b: -72, c: -79, colorize: true },
      shoes: { h: 0, s: 0, b: 0, c: 0, palette: 'White' },
      pants: { h: 234, s: 54, b: -20, c: 0, colorize: true },
      skin: { h: 0, s: 0, b: 0, c: 0, palette: 'Dark' },
    },
  },
];

/** The ids are the ones a list saved without ids reads with (parseCharacterProfiles). */
export const DEFAULT_CHARACTER_PROFILES: readonly CharacterProfile[] = CAST.map((p, i) => ({
  id: `char-${i}`,
  ...p,
  v: CHARACTER_PROFILE_VERSION,
}));
