/**
 * @format
 */

import 'react-native-gesture-handler';
import { AppRegistry, LogBox } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// @gorhom/bottom-sheet passes dependency arrays to Reanimated hooks, which
// Reanimated 4 ignores on native and warns about on every render.
LogBox.ignoreLogs(['[Reanimated] Dependencies should only be used on the web']);

AppRegistry.registerComponent(appName, () => App);
