import { OFFICE_US_META_AND_CHARACTERS, OFFICE_US_SEASONS_1_TO_5 } from './showsOfficePart1.js';
import { OFFICE_US_SEASONS_6_TO_9 } from './showsOfficePart2.js';

const seasons = [...OFFICE_US_SEASONS_1_TO_5, ...OFFICE_US_SEASONS_6_TO_9];
const totalEps = seasons.reduce((acc, s) => acc + s.episodes.length, 0);

export const THE_OFFICE_US_DATA = {
  ...OFFICE_US_META_AND_CHARACTERS,
  episodesCount: totalEps,
  seasons
};
