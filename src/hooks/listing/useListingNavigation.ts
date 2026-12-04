import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { RootStackParamList } from '../../routes/types';
import { Chat } from '../../types/chat';
import { Listing } from '../../types/listing';
import { queryKeys } from '../../utils/queryKeys';
import { useOpenTab } from '../common/useOpenTab';
import { useCurrentUserId } from '../profile/useProfile';

type ChatParams = RootStackParamList['Chat'];

const rootOf = (navigation: NavigationProp<ParamListBase>) => {
  let root = navigation;
  for (let parent = root.getParent(); parent; parent = parent.getParent()) {
    root = parent;
  }
  return root;
};

/** Where the listing sheets lead, shared by every screen that shows them. */
export function useListingNavigation() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const queryClient = useQueryClient();
  const userId = useCurrentUserId();
  const openTab = useOpenTab();

  return useMemo(() => {
    const chatOf = (params: ChatParams) =>
      'chatId' in params
        ? queryClient.getQueryData<Chat>(queryKeys.chat(params.chatId))
        : undefined;

    /** The newest chat already open further down the stack that matches. */
    const findOpenChat = (matches: (params: ChatParams) => boolean) =>
      [...(rootOf(navigation).getState()?.routes ?? [])]
        .reverse()
        .find(
          route => route.name === 'Chat' && matches(route.params as ChatParams),
        );

    const popToChat = (route: { params?: object }) =>
      navigation.popTo('Chat', route.params as ChatParams);

    return {
      onEditListing: (listing: Listing) =>
        navigation.navigate('CreateListing', { listingId: listing.id }),
      onMessageSeller: (listing: Listing) => {
        const open = findOpenChat(params =>
          'listingId' in params
            ? params.listingId === listing.id
            : chatOf(params)?.listing.id === listing.id,
        );
        if (open) popToChat(open);
        else navigation.navigate('Chat', { listingId: listing.id });
      },
      /** Back to a chat with this user if one is open, otherwise the inbox. */
      onMessageUser: (otherUserId: string) => {
        const open = findOpenChat(
          params => chatOf(params)?.other.id === otherUserId,
        );
        if (open) popToChat(open);
        else openTab('Messages');
      },
      onOpenChat: (chatId: string) => navigation.navigate('Chat', { chatId }),
      onViewSeller: (sellerId: string) =>
        sellerId === userId
          ? openTab('Profile')
          : navigation.navigate('UserProfile', { userId: sellerId }),
      onViewRemovedListing: (listing: Listing) =>
        navigation.navigate('RemovedListing', { listing }),
    };
  }, [navigation, openTab, queryClient, userId]);
}
