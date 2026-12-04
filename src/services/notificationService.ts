import { requestNotifications, RESULTS } from 'react-native-permissions';

export type NotificationPermission = 'granted' | 'denied' | 'blocked';

export const notificationService = {
  /** Shows the system prompt; once refused, later calls resolve without one. */
  requestPermission: async (): Promise<NotificationPermission> => {
    const { status } = await requestNotifications(['alert', 'sound', 'badge']);
    if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      return 'granted';
    }
    return status === RESULTS.BLOCKED ? 'blocked' : 'denied';
  },
};
