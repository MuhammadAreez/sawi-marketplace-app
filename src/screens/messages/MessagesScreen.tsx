import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CloseIcon, SearchIcon } from '../../../assets/icons';
import { AuthBackground } from '../../components/auth';
import { ChatEmptyState, ChatRow } from '../../components/chat';
import {
  ChoiceChip,
  CircleButton,
  RetryMessage,
  Text,
} from '../../components/common';
import { useTabBarHeight } from '../../components/navigation';
import { SearchBar } from '../../components/search';
import { useChats } from '../../hooks/chat/useChats';
import { useCurrentUserId } from '../../hooks/profile/useProfile';
import { MainTabParamList, RootStackParamList } from '../../routes/types';
import { useTheme } from '../../theme';
import { ChatFilter } from '../../types/chat';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Messages'>,
  NativeStackScreenProps<RootStackParamList>
>;

const HEADER_TOP_GAP = 4;

/** Chip widths as drawn in the design. */
const FILTERS: { key: ChatFilter; label: string; width: number }[] = [
  { key: 'all', label: 'All', width: 56 },
  { key: 'buying', label: 'Buying', width: 67 },
  { key: 'selling', label: 'Selling', width: 67 },
];

const FILTERED_EMPTY: Record<ChatFilter, string> = {
  all: 'No chats match your search.',
  buying: "Chats about things you're buying show up here.",
  selling: "Chats about things you're selling show up here.",
};

export function MessagesScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const tabBarHeight = useTabBarHeight();
  const userId = useCurrentUserId();
  const [filter, setFilter] = useState<ChatFilter>('all');
  const [isSearching, setIsSearching] = useState(false);
  const [search, setSearch] = useState('');
  const {
    chats,
    hasAnyChats,
    isLoading,
    isError,
    retry,
    isPulling,
    pullToRefresh,
  } = useChats(isSearching ? 'all' : filter, isSearching ? search : '');

  const toggleSearch = () => {
    setIsSearching(current => !current);
    setSearch('');
  };

  const renderEmpty = () => {
    if (isLoading) {
      return <ActivityIndicator color={colors.TEXT_TERTIARY} />;
    }
    if (isError) {
      return (
        <RetryMessage message="We couldn't load your chats." onRetry={retry} />
      );
    }
    return hasAnyChats ? (
      <ChatEmptyState
        title="No Chats Here"
        message={search.trim() ? FILTERED_EMPTY.all : FILTERED_EMPTY[filter]}
      />
    ) : (
      <ChatEmptyState
        title="No Messages Yet"
        message="When you message a seller or a buyer contacts you, chats will show up here."
      />
    );
  };

  return (
    <AuthBackground>
      <View
        className="pb-3"
        style={{ paddingTop: insets.top + HEADER_TOP_GAP }}
      >
        <View className="flex-row items-center justify-between px-5 pb-1">
          <Text variant="h2">Messages</Text>
          <CircleButton
            accessibilityLabel={isSearching ? 'Close search' : 'Search chats'}
            surface="plain"
            onPress={toggleSearch}
          >
            {isSearching ? (
              <CloseIcon width={18} height={18} />
            ) : (
              <SearchIcon width={18} height={18} color={colors.TEXT_PRIMARY} />
            )}
          </CircleButton>
        </View>
        {isSearching ? (
          <>
            <View className="pt-2.5">
              <SearchBar value={search} onChangeText={setSearch} autoFocus />
            </View>
            {search.trim() ? null : (
              <Text
                variant="eyebrow"
                tone="disabled"
                accessibilityRole="header"
                className="px-5 pb-1.5 pt-2.5"
              >
                Recent
              </Text>
            )}
          </>
        ) : (
          <View
            accessibilityRole="tablist"
            className="flex-row gap-2.5 px-5 pb-1.5 pt-2.5"
          >
            {FILTERS.map(item => (
              <ChoiceChip
                key={item.key}
                label={item.label}
                width={item.width}
                isSelected={filter === item.key}
                onPress={() => setFilter(item.key)}
              />
            ))}
          </View>
        )}
      </View>
      <FlatList
        data={chats}
        keyExtractor={chat => chat.id}
        renderItem={({ item }) => (
          <ChatRow
            chat={item}
            isOwnLastMessage={item.lastMessage?.senderId === userId}
            onPress={() => navigation.navigate('Chat', { chatId: item.id })}
          />
        )}
        ListEmptyComponent={
          <View className="flex-1 justify-center pb-10">{renderEmpty()}</View>
        }
        refreshControl={
          <RefreshControl
            refreshing={isPulling}
            onRefresh={pullToRefresh}
            tintColor={colors.TEXT_TERTIARY}
          />
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[styles.list, { paddingBottom: tabBarHeight }]}
        showsVerticalScrollIndicator={false}
      />
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1 },
});

export default MessagesScreen;
