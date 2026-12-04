import { useEffect, useState } from 'react';
import { Keyboard, Platform } from 'react-native';

// iOS fires the "will" events in step with the keyboard animation; Android
// only has the "did" events.
const SHOW = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
const HIDE = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

export function useKeyboardVisible() {
  const [isVisible, setIsVisible] = useState(Keyboard.isVisible());

  useEffect(() => {
    const show = Keyboard.addListener(SHOW, () => setIsVisible(true));
    const hide = Keyboard.addListener(HIDE, () => setIsVisible(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return isVisible;
}
