import Geolocation, {
  GeolocationError,
} from '@react-native-community/geolocation';
import { Linking, PermissionsAndroid, Platform } from 'react-native';
import { Coordinates, LocationErrorReason } from '../types/location';

// Long enough for someone to read and answer the iOS permission prompt, which
// is shown while this timer is already running.
const POSITION_TIMEOUT_MS = 30000;
const POSITION_MAX_AGE_MS = 5 * 60 * 1000;

export class LocationError extends Error {
  readonly reason: LocationErrorReason;

  constructor(reason: LocationErrorReason) {
    super(reason);
    this.name = 'LocationError';
    this.reason = reason;
  }
}

/**
 * iOS needs no explicit request: getCurrentPosition prompts when undetermined
 * and reports a denial. Geolocation.requestAuthorization only calls back on a
 * status change, so it never settles once the user has already answered.
 */
const requestPermission = async (): Promise<boolean> => {
  if (Platform.OS !== 'android') return true;
  const result = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
  );
  return result === PermissionsAndroid.RESULTS.GRANTED;
};

const readPosition = () =>
  new Promise<Coordinates>((resolve, reject) =>
    Geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      (error: GeolocationError) =>
        reject(
          new LocationError(
            error.code === error.PERMISSION_DENIED ? 'denied' : 'unavailable',
          ),
        ),
      {
        enableHighAccuracy: false,
        timeout: POSITION_TIMEOUT_MS,
        maximumAge: POSITION_MAX_AGE_MS,
      },
    ),
  );

export const locationService = {
  /** Asks for permission if needed, then reads an approximate position. */
  getCurrentPosition: async (): Promise<Coordinates> => {
    if (!(await requestPermission())) throw new LocationError('denied');
    return readPosition();
  },
  openSettings: () => Linking.openSettings(),
};
