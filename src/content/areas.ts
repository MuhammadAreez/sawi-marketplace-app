import { Area } from '../types/location';

const dubai = (
  id: string,
  name: string,
  latitude: number,
  longitude: number,
): Area => ({ id, name, city: 'Dubai', latitude, longitude });

export const AREAS: Area[] = [
  dubai('downtown-dubai', 'Downtown Dubai', 25.1972, 55.2744),
  dubai('dubai-marina', 'Dubai Marina', 25.0805, 55.1403),
  dubai('business-bay', 'Business Bay', 25.185, 55.265),
  dubai('jlt', 'Jumeirah Lakes Towers (JLT)', 25.0693, 55.1413),
  dubai('deira', 'Deira', 25.2697, 55.3095),
  dubai('al-barsha', 'Al Barsha', 25.111, 55.2),
  dubai('bur-dubai', 'Bur Dubai', 25.2532, 55.297),
  dubai('difc', 'DIFC', 25.212, 55.28),
  dubai('jumeirah', 'Jumeirah', 25.22, 55.255),
  dubai('palm-jumeirah', 'Palm Jumeirah', 25.1124, 55.139),
  dubai('dubai-hills', 'Dubai Hills Estate', 25.106, 55.245),
  dubai('jvc', 'Jumeirah Village Circle (JVC)', 25.06, 55.209),
  dubai('al-quoz', 'Al Quoz', 25.143, 55.238),
  dubai('karama', 'Karama', 25.24, 55.303),
  dubai('al-nahda', 'Al Nahda', 25.29, 55.37),
  dubai('mirdif', 'Mirdif', 25.22, 55.42),
  dubai('silicon-oasis', 'Dubai Silicon Oasis', 25.122, 55.378),
  dubai('international-city', 'International City', 25.165, 55.41),
  dubai('arabian-ranches', 'Arabian Ranches', 25.055, 55.27),
  dubai('motor-city', 'Motor City', 25.045, 55.238),
  dubai('sports-city', 'Dubai Sports City', 25.04, 55.22),
  dubai('discovery-gardens', 'Discovery Gardens', 25.04, 55.14),
  dubai('jebel-ali', 'Jebel Ali', 24.985, 55.09),
  {
    id: 'abu-dhabi',
    name: 'Abu Dhabi',
    city: 'Abu Dhabi',
    latitude: 24.4539,
    longitude: 54.3773,
  },
  {
    id: 'sharjah',
    name: 'Sharjah',
    city: 'Sharjah',
    latitude: 25.3463,
    longitude: 55.4209,
  },
  {
    id: 'ajman',
    name: 'Ajman',
    city: 'Ajman',
    latitude: 25.4052,
    longitude: 55.5136,
  },
];

export const POPULAR_AREA_IDS = ['jlt', 'deira', 'al-barsha', 'abu-dhabi'];

export const SUGGESTED_AREA_IDS = [
  'downtown-dubai',
  'dubai-marina',
  'business-bay',
];
