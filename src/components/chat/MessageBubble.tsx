import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { AlertIcon } from '../../../assets/icons';
import { ChatMessage } from '../../types/chat';
import { formatClockTime } from '../../utils/format';
import { Text } from '../common';
import { MessageTick } from './MessageTick';

type Props = {
  message: ChatMessage;
  isOwn: boolean;
  onRetry: () => void;
};

const SHAPE = {
  own: 'rounded-[18px] rounded-br-[6px]',
  other: 'rounded-[18px] rounded-bl-[6px]',
};

function Content({ message }: { message: ChatMessage }) {
  return (
    <>
      {message.photo ? (
        <Image
          source={message.photo}
          resizeMode="cover"
          className="mb-1 h-[200px] w-[200px] rounded-xl"
        />
      ) : null}
      {message.text ? <Text variant="body2">{message.text}</Text> : null}
    </>
  );
}

/** One chat message; a failed one is outlined in red with a retry link. */
export function MessageBubble({ message, isOwn, onRetry }: Props) {
  if (message.status === 'failed') {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${message.text}. Not delivered. Tap to retry`}
        onPress={onRetry}
        className="items-end gap-1.5"
      >
        <View
          className={`max-w-[76%] border border-error-600 bg-maroon-30 px-[13.667px] py-[10.3px] ${SHAPE.own}`}
        >
          <Content message={message} />
        </View>
        <View className="flex-row items-center gap-[5px]">
          <AlertIcon width={13} height={13} />
          <Text variant="author" tone="error">
            Not delivered ·
          </Text>
          <Text variant="authorStrong" tone="tertiary">
            Tap to retry
          </Text>
        </View>
      </Pressable>
    );
  }

  return (
    <View className={isOwn ? 'items-end' : 'items-start'}>
      <View
        className={`max-w-[76%] gap-[2.79px] px-[13px] py-2.5 ${
          isOwn ? `bg-bgBrand ${SHAPE.own}` : `bg-bgTertiary3 ${SHAPE.other}`
        } ${message.status === 'sending' ? 'opacity-60' : ''}`}
      >
        <Content message={message} />
        <View className="flex-row items-center justify-end gap-1 self-end">
          <Text variant="messageTime" tone={isOwn ? 'primary' : 'bubbleMeta'}>
            {formatClockTime(message.createdAt)}
          </Text>
          {isOwn ? <MessageTick status={message.status} /> : null}
        </View>
      </View>
    </View>
  );
}

export default MessageBubble;
