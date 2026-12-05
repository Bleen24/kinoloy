import { TNG_META_AND_CHARACTERS, TNG_SEASONS_1_TO_4 } from './showsTngPart1.js';
import { TNG_SEASONS_5_TO_7 } from './showsTngPart2.js';

export const STAR_TREK_TNG_DATA = {
  ...TNG_META_AND_CHARACTERS,
  seasons: [...TNG_SEASONS_1_TO_4, ...TNG_SEASONS_5_TO_7]
};
