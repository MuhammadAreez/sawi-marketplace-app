import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * Bottom padding for bars pinned to the screen edge. The design lets the iOS
 * home indicator overlap the padding; Android's navigation bar takes touches,
 * so bars clear it there.
 */
export function useBottomBarPadding(padding: number) {
  const insets = useSafeAreaInsets();
  return Platform.OS === 'ios' ? padding : Math.max(insets.bottom, padding);
}
