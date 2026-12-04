import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { ReactNode, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  ListRenderItem,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeftIcon } from '../../../assets/icons';
import { AuthBackground } from '../../components/auth';
import {
  BlockedBar,
  ChatComposer,
  ChatHeader,
  ChatIntro,
  ChatListingCard,
  DealStatus,
  MessageBubble,
} from '../../components/chat';
import {
  CircleButton,
  ConfirmDialog,
  LabeledDivider,
  OptionsSheet,
  RetryMessage,
} from '../../components/common';
import { BlockedUserNotice, BlockUserDialog } from '../../components/profile';
import {
  useChat,
  useChatMessages,
  useListingChat,
  useMarkChatRead,
} from '../../hooks/chat/useChat';
import { useChatActions } from '../../hooks/chat/useChatActions';
import { useSendMessage } from '../../hooks/chat/useSendMessage';
import { useMediaPicker } from '../../hooks/media/useMediaPicker';
import { useAskForNotifications } from '../../hooks/notifications/useAskForNotifications';
import { useCurrentUserId } from '../../hooks/profile/useProfile';
import {
  useBlockUser,
  useUnblockUser,
} from '../../hooks/profile/useProfileActions';
import { RootStackParamList } from '../../routes/types';
import { useTheme } from '../../theme';
import { Chat } from '../../types/chat';
import { ThreadRow, toThreadRows } from '../../utils/chatThread';
import { firstName } from '../../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Chat'>;
type Navigation = Props['navigation'];

const HEADER_TOP_GAP = 4;
/** The chat header's own top padding, so the back button stays put. */
const BACK_TOP_GAP = 6;

type Overlay = 'options' | 'block' | 'delete' | 'didNotBuy';

function ChatThread({
  chat,
  navigation,
}: {
  chat: Chat;
  navigation: Navigation;
}) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const userId = useCurrentUserId();
  useMarkChatRead(chat);
  const { messages, isLoading, isError, retry } = useChatMessages(chat.id);
  const askForNotifications = useAskForNotifications();
  const {
    sendText,
    sendPhoto,
    retry: resend,
  } = useSendMessage(chat.id, askForNotifications);
  const picker = useMediaPicker();
  const actions = useChatActions(chat);
  const { block, isBlocking } = useBlockUser(chat.other.id);
  const { unblock, isUnblocking } = useUnblockUser(chat.other.id);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [isShowingBlockedNotice, setIsShowingBlockedNotice] = useState(false);
  const close = () => setOverlay(null);
  const name = firstName(chat.other.name);

  const rows = useMemo(() => toThreadRows(messages).reverse(), [messages]);

  const viewProfile = () =>
    navigation.navigate('UserProfile', { userId: chat.other.id });

  const renderRow: ListRenderItem<ThreadRow> = ({ item }) => (
    <View style={{ marginTop: item.gapAbove }}>
      {item.type === 'day' ? (
        <LabeledDivider label={item.label} />
      ) : (
        <MessageBubble
          message={item.message}
          isOwn={item.message.senderId === userId}
          onRetry={() => resend(item.message.id)}
        />
      )}
    </View>
  );

  const renderBody = () => {
    if (isLoading) {
      return (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        </View>
      );
    }
    if (isError) {
      return (
        <View className="flex-1 justify-center">
          <RetryMessage message="We couldn't load this chat." onRetry={retry} />
        </View>
      );
    }
    if (messages.length === 0 && !chat.isBlocked) {
      return <ChatIntro firstName={name} onQuickReply={sendText} />;
    }
    return (
      <FlatList
        inverted
        data={rows}
        keyExtractor={row => row.key}
        renderItem={renderRow}
        ListHeaderComponent={
          <View className="pb-3">
            {chat.deal ? (
              <View className="pt-3">
                <DealStatus
                  chat={chat}
                  onDismissReview={actions.dismissReview}
                  onRate={() =>
                    navigation.navigate('RateDeal', { chatId: chat.id })
                  }
                  onDidNotBuy={() => setOverlay('didNotBuy')}
                />
              </View>
            ) : null}
          </View>
        }
        ListFooterComponent={<View className="h-3" />}
        contentContainerStyle={styles.thread}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />
    );
  };

  if (isShowingBlockedNotice) {
    return (
      <ChatStatusLayout onBack={() => setIsShowingBlockedNotice(false)}>
        <BlockedUserNotice name={chat.other.name} />
      </ChatStatusLayout>
    );
  }

  return (
    <AuthBackground>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={{ paddingTop: insets.top + HEADER_TOP_GAP }}>
          <ChatHeader
            other={chat.other}
            onBack={navigation.goBack}
            onViewProfile={viewProfile}
            onMore={() => setOverlay('options')}
          />
        </View>
        <View className="px-4 pt-2.5">
          <ChatListingCard
            listing={chat.listing}
            onPress={() =>
              navigation.navigate('ListingViewer', {
                listings: [chat.listing],
                index: 0,
              })
            }
          />
        </View>
        {renderBody()}
        {chat.isBlocked ? (
          <BlockedBar
            name={chat.other.name}
            isUnblocking={isUnblocking}
            onUnblock={unblock}
          />
        ) : (
          <ChatComposer
            onSend={sendText}
            isPickingPhoto={picker.isPicking}
            onAddPhoto={() =>
              picker.pickPhotos(1, ([photo]) => {
                if (photo.file) sendPhoto(photo.file);
              })
            }
          />
        )}
      </KeyboardAvoidingView>
      {overlay === 'options' ? (
        <OptionsSheet
          isDimmed
          onDismiss={close}
          options={[
            {
              label: 'View Profile',
              onPress: () => {
                close();
                viewProfile();
              },
            },
            chat.isBlocked
              ? {
                  label: 'Unblock User',
                  onPress: () => {
                    close();
                    unblock();
                  },
                }
              : {
                  label: 'Block User',
                  isDestructive: true,
                  onPress: () => setOverlay('block'),
                },
            {
              label: 'Delete Chat',
              isDestructive: true,
              onPress: () => setOverlay('delete'),
            },
          ]}
        />
      ) : null}
      <BlockUserDialog
        visible={overlay === 'block'}
        name={chat.other.name}
        avatar={chat.other.avatar}
        isVerified={chat.other.isVerified}
        isBlocking={isBlocking}
        onConfirm={() =>
          block(() => {
            close();
            setIsShowingBlockedNotice(true);
          })
        }
        onCancel={close}
      />
      <ConfirmDialog
        visible={overlay === 'delete'}
        title="Delete This Chat?"
        message={`Your messages with ${name} will be removed from your inbox.`}
        confirmLabel="Delete"
        isConfirming={actions.isRemoving}
        onConfirm={() =>
          actions.remove(() => {
            close();
            navigation.goBack();
          })
        }
        onCancel={close}
      />
      <ConfirmDialog
        visible={overlay === 'didNotBuy'}
        isCompact
        title="Didn't Buy This Item?"
        message={`We'll let ${name} know this was marked by mistake. No review will be posted.`}
        confirmLabel="Yes, I didn't buy it"
        isConfirming={actions.isDeclining}
        onConfirm={() => actions.declinePurchase(close)}
        onCancel={close}
      />
    </AuthBackground>
  );
}

/** Back button over centred content, for states that replace the thread. */
function ChatStatusLayout({
  onBack,
  children,
}: {
  onBack: () => void;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <AuthBackground>
      <View
        className="px-5"
        style={{ paddingTop: insets.top + HEADER_TOP_GAP + BACK_TOP_GAP }}
      >
        <CircleButton
          accessibilityLabel="Back"
          surface="plain"
          onPress={onBack}
        >
          <ChevronLeftIcon width={18} height={18} />
        </CircleButton>
      </View>
      <View className="flex-1 justify-center">{children}</View>
    </AuthBackground>
  );
}

function ChatLoadState({
  isLoading,
  errorMessage,
  onRetry,
  onBack,
}: {
  isLoading: boolean;
  errorMessage: string;
  onRetry: () => void;
  onBack: () => void;
}) {
  const { colors } = useTheme();
  return (
    <ChatStatusLayout onBack={onBack}>
      {isLoading ? (
        <ActivityIndicator color={colors.TEXT_TERTIARY} />
      ) : (
        <RetryMessage message={errorMessage} onRetry={onRetry} />
      )}
    </ChatStatusLayout>
  );
}

function ChatById({
  chatId,
  navigation,
}: {
  chatId: string;
  navigation: Navigation;
}) {
  const { chat, isLoading, retry } = useChat(chatId);
  if (chat) return <ChatThread chat={chat} navigation={navigation} />;
  return (
    <ChatLoadState
      isLoading={isLoading}
      errorMessage="We couldn't load this chat."
      onRetry={retry}
      onBack={navigation.goBack}
    />
  );
}

/** A conversation about one listing, opened from the inbox or "Message Seller". */
export function ChatScreen({ navigation, route }: Props) {
  const { params } = route;
  const listingChat = useListingChat(
    'listingId' in params ? params.listingId : null,
  );
  const chatId = 'chatId' in params ? params.chatId : listingChat.chatId;

  if (chatId) {
    return <ChatById key={chatId} chatId={chatId} navigation={navigation} />;
  }
  return (
    <ChatLoadState
      isLoading={listingChat.isLoading}
      errorMessage="We couldn't open this chat."
      onRetry={listingChat.retry}
      onBack={navigation.goBack}
    />
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  // Inverted, so flex-end keeps a short thread at the top, under the listing.
  thread: { flexGrow: 1, justifyContent: 'flex-end', paddingHorizontal: 16 },
});

export default ChatScreen;
