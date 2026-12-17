import { parisWalk } from './city-walk-paris';
import { beijingWalk } from './city-walk-beijing';
import { tokyoWalk, pragueWalk } from './city-walk-tokyo-prague';
import { shanghaiWalk } from './city-walk-shanghai';
import { newYorkWalk, buenosAiresWalk } from './city-walk-americas';
import type { WalkStop } from './city-walk-types';

export const CITY_WALKS: readonly WalkStop[] = [
  parisWalk, beijingWalk, tokyoWalk, shanghaiWalk, buenosAiresWalk, newYorkWalk, pragueWalk,
];
export const WALKS_HREF = '/cities/time-walks?skip=1';
export const WALK_ROUTE = 'cities/:cityId/time-walk';
export const walkHref = (cityId:string) => '/cities/' + encodeURIComponent(cityId) + '/time-walk?skip=1';
export const findWalk = (cityId:string) => CITY_WALKS.find(stop => stop.id === cityId);
