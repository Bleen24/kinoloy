import { SEINFELD_META_AND_CHARACTERS, SEINFELD_SEASONS_1_TO_5 } from './showsSeinfeldPart1.js';
import { SEINFELD_SEASONS_6_TO_9 } from './showsSeinfeldPart2.js';

const seasons = [...SEINFELD_SEASONS_1_TO_5, ...SEINFELD_SEASONS_6_TO_9];
const totalEps = seasons.reduce((acc, s) => acc + s.episodes.length, 0);

export const SEINFELD_DATA = {
  ...SEINFELD_META_AND_CHARACTERS,
  episodesCount: totalEps,
  seasons
};
