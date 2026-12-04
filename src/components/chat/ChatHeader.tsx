import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { ChevronLeftIcon, MoreHorizontalIcon } from '../../../assets/icons';
import { ChatParticipant } from '../../types/chat';
import { CircleButton, Text } from '../common';

type Props = {
  other: ChatParticipant;
  onBack: () => void;
  onViewProfile: () => void;
  onMore: () => void;
};

export function ChatHeader({ other, onBack, onViewProfile, onMore }: Props) {
  return (
    <View className="flex-row items-center justify-between border-b-[0.667px] border-borderTertiary2 px-5 pb-[10.667px] pt-1.5">
      <View className="flex-shrink flex-row items-center gap-2.5">
        <CircleButton
          accessibilityLabel="Back"
          surface="plain"
          onPress={onBack}
        >
          <ChevronLeftIcon width={18} height={18} />
        </CircleButton>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`View ${other.name}'s profile`}
          onPress={onViewProfile}
          className="flex-shrink flex-row items-center gap-3"
        >
          <Image
            source={other.avatar}
            className="h-[38px] w-[38px] rounded-full"
          />
          <View className="flex-shrink">
            <Text variant="h3" numberOfLines={1}>
              {other.name}
            </Text>
            {other.isOnline ? (
              <Text variant="count" tone="disabled">
                Active now
              </Text>
            ) : null}
          </View>
        </Pressable>
      </View>
      <CircleButton
        accessibilityLabel="Chat options"
        surface="plain"
        onPress={onMore}
      >
        <MoreHorizontalIcon width={18} height={18} />
      </CircleButton>
    </View>
  );
}

export default ChatHeader;
