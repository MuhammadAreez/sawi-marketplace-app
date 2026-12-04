import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { Chat } from '../../types/chat';
import { formatChatTime } from '../../utils/format';
import { OutlineTag, Text } from '../common';
import { MessageTick } from './MessageTick';

const ROLE_LABEL = { buying: 'Buying', selling: 'Selling' } as const;

type Props = {
  chat: Chat;
  isOwnLastMessage: boolean;
  onPress: () => void;
};

/** An inbox row: who, which listing, the last message and unread count. */
export function ChatRow({ chat, isOwnLastMessage, onPress }: Props) {
  const { other, listing, lastMessage, unreadCount } = chat;
  const preview =
    lastMessage?.photo && !lastMessage.text
      ? 'Photo'
      : lastMessage?.text ?? 'Say hi';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${other.name}, ${ROLE_LABEL[chat.role]}, ${
        listing.title
      }${unreadCount ? `, ${unreadCount} unread` : ''}`}
      onPress={onPress}
      className="flex-row items-center gap-3 border-b-[0.667px] border-borderTertiary2 px-4 py-3 active:opacity-70"
    >
      <Image source={other.avatar} className="h-[50px] w-[50px] rounded-full" />
      <View className="flex-1 gap-px">
        <View className="flex-row items-center gap-2">
          <Text variant="h3" numberOfLines={1} className="flex-shrink">
            {other.name}
          </Text>
          <OutlineTag
            label={ROLE_LABEL[chat.role]}
            tone={chat.role === 'selling' ? 'accent' : 'neutral'}
          />
        </View>
        <Text variant="count" tone="faint" numberOfLines={1}>
          {listing.title}
        </Text>
        <View className="flex-row items-center gap-[5px] pt-px">
          {isOwnLastMessage && lastMessage ? (
            <>
              <Text variant="body2">You:</Text>
              <MessageTick status={lastMessage.status} />
            </>
          ) : null}
          <Text variant="body2" numberOfLines={1} className="flex-shrink">
            {preview}
          </Text>
        </View>
      </View>
      <View className="items-end gap-1.5">
        {lastMessage ? (
          <Text variant="tag" tone="disabled">
            {formatChatTime(lastMessage.createdAt)}
          </Text>
        ) : null}
        {unreadCount ? (
          <View className="h-5 min-w-[20px] items-center justify-center rounded-[10px] bg-bgBrand px-[6.67px]">
            <Text variant="inputData" tone="buttonText">
              {unreadCount}
            </Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

export default ChatRow;
