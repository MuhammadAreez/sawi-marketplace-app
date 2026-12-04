export type Area = {
  id: string;
  name: string;
  city: string;
  latitude: number;
  longitude: number;
};

export type Coordinates = { latitude: number; longitude: number };

export type LocationErrorReason = 'denied' | 'unavailable';
