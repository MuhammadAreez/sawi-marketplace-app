import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, View } from 'react-native';
import { SvgProps } from 'react-native-svg';
import {
  CategoryIcon,
  HomeIcon,
  MessageIcon,
  ProfileIcon,
} from '../../../assets/icons';
import { useBottomBarPadding } from '../../hooks/common/useBottomBarPadding';
import { MainTabParamList, RootStackParamList } from '../../routes/types';
import { useSheetStore } from '../../store/sheetStore';
import { useTheme } from '../../theme';
import { Text } from '../common';
import { PlusButton } from './PlusButton';

const PADDING_Y = 12;
const CONTENT_HEIGHT = 71.5;
const BORDER_WIDTH = 1;
const TAB_HIT_SLOP = { left: 16, right: 16 };

export type TabRoute = keyof MainTabParamList;

const TAB_ORDER: TabRoute[] = ['Home', 'Categories', 'Messages', 'Profile'];

const TABS: Record<
  TabRoute,
  { label: string; Icon: React.ComponentType<SvgProps> }
> = {
  Home: { label: 'Home', Icon: HomeIcon },
  Categories: { label: 'Categories', Icon: CategoryIcon },
  Messages: { label: 'Messages', Icon: MessageIcon },
  Profile: { label: 'Profile', Icon: ProfileIcon },
};

/** Index in the row where the post button sits, between the tab halves. */
const PLUS_SLOT = 2;

/** Height the tab bar covers at the bottom of every screen that shows it. */
export function useTabBarHeight() {
  return (
    BORDER_WIDTH + PADDING_Y + CONTENT_HEIGHT + useBottomBarPadding(PADDING_Y)
  );
}

type ViewProps = {
  /** null on screens above the tabs, such as another user's profile. */
  activeTab: TabRoute | null;
  onTabPress: (tab: TabRoute) => void;
};

/** The bottom bar itself; hidden while a bottom sheet is open. */
export function TabBarView({ activeTab, onTabPress }: ViewProps) {
  const rootNavigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const paddingBottom = useBottomBarPadding(PADDING_Y);
  const { colors } = useTheme();
  const isSheetOpen = useSheetStore(s => s.openCount > 0);

  if (isSheetOpen) return null;

  const tabs = TAB_ORDER.map(tab => {
    const { label, Icon } = TABS[tab];
    const isFocused = tab === activeTab;
    return (
      <Pressable
        key={tab}
        accessibilityRole="tab"
        accessibilityState={{ selected: isFocused }}
        hitSlop={TAB_HIT_SLOP}
        onPress={() => onTabPress(tab)}
        className="h-[60px] w-10 items-center justify-center gap-1.5"
      >
        <Icon
          width={24}
          height={24}
          color={isFocused ? colors.TEXT_PRIMARY : colors.NAV_DISABLED}
        />
        <Text
          variant="navLabel"
          tone={isFocused ? 'primary' : 'navInactive'}
          numberOfLines={1}
          className="w-20 text-center"
        >
          {label}
        </Text>
      </Pressable>
    );
  });

  tabs.splice(
    PLUS_SLOT,
    0,
    <PlusButton
      key="post"
      onPress={() => rootNavigation.navigate('CreateListing')}
    />,
  );

  return (
    <View
      style={{ paddingTop: PADDING_Y, paddingBottom }}
      className="absolute bottom-0 left-0 right-0 flex-row items-center justify-around border-t border-borderTertiary bg-bgSecondary px-4"
    >
      {tabs}
    </View>
  );
}

/** The tab navigator's bar. */
export function TabBar({ state, navigation }: BottomTabBarProps) {
  const activeTab = state.routes[state.index].name as TabRoute;

  const onTabPress = (tab: TabRoute) => {
    const route = state.routes.find(item => item.name === tab);
    if (!route) return;
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });
    if (tab !== activeTab && !event.defaultPrevented) {
      navigation.navigate(route.name, route.params);
    }
  };

  return <TabBarView activeTab={activeTab} onTabPress={onTabPress} />;
}

export default TabBar;
