import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { MainTabParamList, RootStackParamList } from '../../routes/types';

/**
 * Leaves the screens stacked above the tabs and opens a tab at its first
 * screen, as the tab bar does on another user's profile.
 */
export function useOpenTab() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return useCallback(
    (tab: keyof MainTabParamList) => {
      const options = { pop: true };
      switch (tab) {
        case 'Home':
          return navigation.navigate(
            'Main',
            { screen: 'Home', params: { screen: 'Feed' } },
            options,
          );
        case 'Categories':
          return navigation.navigate(
            'Main',
            { screen: 'Categories', params: { screen: 'CategoryList' } },
            options,
          );
        case 'Messages':
          return navigation.navigate('Main', { screen: 'Messages' }, options);
        case 'Profile':
          return navigation.navigate(
            'Main',
            { screen: 'Profile', params: { screen: 'ProfileHome' } },
            options,
          );
      }
    },
    [navigation],
  );
}
