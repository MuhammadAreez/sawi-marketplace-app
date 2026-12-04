import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { RootStackParamList } from '../../routes/types';
import { useNotificationStore } from '../../store/notificationStore';

/**
 * Returns a function that opens the notifications explainer the first time
 * notifications clearly help (a first listing goes live, a first message is
 * sent), and does nothing once it has been answered. Asking in context, not
 * at sign-in, is what the platform guidelines recommend; on iOS the system
 * prompt can only be shown once.
 */
export function useAskForNotifications() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const hasAnswered = useNotificationStore(s => s.hasAnsweredPrompt);

  return useCallback(() => {
    if (!hasAnswered) navigation.navigate('NotificationPrompt');
  }, [hasAnswered, navigation]);
}
