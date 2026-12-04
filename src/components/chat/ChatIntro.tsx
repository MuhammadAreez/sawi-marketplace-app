import React from 'react';
import { Pressable, View } from 'react-native';
import { ChatLargeIcon } from '../../../assets/icons';
import { IllustrationBadge, NoticeBox, Text } from '../common';

export const QUICK_REPLIES = [
  'Can we meet today?',
  'Is this still available?',
  'Where can we meet?',
];

const SAFETY_TIP =
  'Meet in a public place and check the item before paying. Never send money in advance.';

type Props = {
  firstName: string;
  onQuickReply: (text: string) => void;
};

/** What a new, empty chat shows: a greeting, a safety tip and quick replies. */
export function ChatIntro({ firstName, onQuickReply }: Props) {
  return (
    <View className="flex-1">
      <View className="flex-1 items-center justify-center gap-2">
        <IllustrationBadge
          size={62}
          dotSize={47.51}
          dotOffset={{ left: 0, top: 8.81 }}
          icon={<ChatLargeIcon width={60} height={60} />}
        />
        <Text variant="h2" className="text-center">
          {`Say Hi To ${firstName}`}
        </Text>
        <Text variant="body2" className="w-[266px] text-center">
          Ask about the item or pick a quick reply below.
        </Text>
      </View>
      <View className="gap-3 pb-3 pt-3">
        <View className="px-4">
          <NoticeBox message={SAFETY_TIP} />
        </View>
        <View className="flex-row flex-wrap gap-3 px-[13px]">
          {QUICK_REPLIES.map(reply => (
            <Pressable
              key={reply}
              accessibilityRole="button"
              onPress={() => onQuickReply(reply)}
              className="h-[34px] items-center justify-center rounded-full border border-textPrimary px-6 active:opacity-70"
            >
              <Text variant="chip">{reply}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

export default ChatIntro;
