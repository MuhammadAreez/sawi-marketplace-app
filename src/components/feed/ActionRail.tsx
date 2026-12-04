import React from 'react';
import { Pressable, View } from 'react-native';
import {
  CommentIcon,
  HeartIcon,
  MoreVerticalIcon,
  ShareIcon,
} from '../../../assets/icons';
import { useTheme } from '../../theme';
import { Text } from '../common';

const ICON_SIZE = 20;

type ActionProps = {
  label?: string;
  accessibilityLabel: string;
  onPress?: () => void;
  children: React.ReactNode;
};

function RailAction({
  label,
  accessibilityLabel,
  onPress,
  children,
}: ActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={!onPress}
      onPress={onPress}
      className="items-center gap-1"
    >
      <View className="h-[46px] w-[46px] items-center justify-center rounded-full border border-white/[0.14] bg-white/10">
        {children}
      </View>
      {label ? (
        <Text variant="tag" tone="white">
          {label}
        </Text>
      ) : null}
    </Pressable>
  );
}

type Props = {
  likeCount: number;
  isLiked: boolean;
  commentCount: number;
  onLike: () => void;
  onComments?: () => void;
  onShare?: () => void;
  onMore?: () => void;
};

export function ActionRail({
  likeCount,
  isLiked,
  commentCount,
  onLike,
  onComments,
  onShare,
  onMore,
}: Props) {
  const { colors } = useTheme();

  return (
    <View className="items-center gap-[18px]">
      <RailAction
        label={String(likeCount)}
        accessibilityLabel={isLiked ? 'Unlike' : 'Like'}
        onPress={onLike}
      >
        <HeartIcon
          width={ICON_SIZE}
          height={ICON_SIZE}
          color={isLiked ? colors.GOLD : colors.WHITE}
          fill={isLiked ? colors.GOLD : 'none'}
        />
      </RailAction>
      <RailAction
        label={String(commentCount)}
        accessibilityLabel="Comments"
        onPress={onComments}
      >
        <CommentIcon width={ICON_SIZE} height={ICON_SIZE} />
      </RailAction>
      <RailAction label="Share" accessibilityLabel="Share" onPress={onShare}>
        <ShareIcon width={ICON_SIZE} height={ICON_SIZE} />
      </RailAction>
      <RailAction accessibilityLabel="More options" onPress={onMore}>
        <MoreVerticalIcon width={ICON_SIZE} height={ICON_SIZE} />
      </RailAction>
    </View>
  );
}

export default ActionRail;
