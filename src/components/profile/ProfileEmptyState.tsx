import React from 'react';
import { View } from 'react-native';
import { BoxBadge, StarBadge, SuccessBadge, Text } from '../common';

type Badge = 'box' | 'star' | 'check';

const BADGES: Record<Badge, React.ComponentType> = {
  box: BoxBadge,
  star: StarBadge,
  check: SuccessBadge,
};

type Props = {
  badge: Badge;
  title: string;
  message: string;
};

/** Empty or finished state inside a profile section. */
export function ProfileEmptyState({ badge, title, message }: Props) {
  const Badge = BADGES[badge];
  return (
    <View className="items-center gap-[13.5px] px-8 pb-1 pt-10">
      <Badge />
      <View className="items-center gap-0.5">
        <Text variant="h2" className="text-center">
          {title}
        </Text>
        <Text variant="body2" className="max-w-[250px] text-center">
          {message}
        </Text>
      </View>
    </View>
  );
}

export default ProfileEmptyState;
