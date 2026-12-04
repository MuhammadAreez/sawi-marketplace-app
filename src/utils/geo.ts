import { AREAS } from '../content/areas';
import { Area, Coordinates } from '../types/location';

const EARTH_RADIUS_KM = 6371;
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** Great-circle distance (haversine). */
export const distanceKm = (a: Coordinates, b: Coordinates): number => {
  const dLat = toRadians(b.latitude - a.latitude);
  const dLng = toRadians(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(a.latitude)) *
      Math.cos(toRadians(b.latitude)) *
      Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
};

export const nearestArea = (position: Coordinates, areas = AREAS): Area =>
  areas.reduce((best, area) =>
    distanceKm(position, area) < distanceKm(position, best) ? area : best,
  );

export const findArea = (id: string | null | undefined): Area | undefined =>
  id ? AREAS.find(area => area.id === id) : undefined;

export const searchAreas = (query: string, areas = AREAS): Area[] => {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return areas.filter(
    area =>
      area.name.toLowerCase().includes(needle) ||
      area.city.toLowerCase().includes(needle),
  );
};
