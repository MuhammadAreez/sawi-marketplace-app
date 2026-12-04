import React from 'react';
import { View } from 'react-native';
import { ChatEmptyIcon } from '../../../assets/icons';
import { IllustrationBadge, Text } from '../common';

type Props = { title: string; message: string };

export function ChatEmptyState({ title, message }: Props) {
  return (
    <View className="items-center gap-2 px-[26px]">
      <IllustrationBadge
        size={60}
        dotSize={46.29}
        dotOffset={{ left: 0, top: 13.71 }}
        icon={<ChatEmptyIcon width={60} height={60} />}
      />
      <Text variant="h2" className="text-center">
        {title}
      </Text>
      <Text variant="body2" className="text-center">
        {message}
      </Text>
    </View>
  );
}

export default ChatEmptyState;
