import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { HeartIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { ListingComment } from '../../types/comment';
import { formatAge } from '../../utils/format';
import { OutlineTag, Text } from '../common';

type Props = {
  comment: ListingComment;
  isReply?: boolean;
  isBySeller: boolean;
  onReply: () => void;
  onLike: () => void;
  onLongPress: () => void;
};

export function CommentItem({
  comment,
  isReply = false,
  isBySeller,
  onReply,
  onLike,
  onLongPress,
}: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      onLongPress={onLongPress}
      accessibilityHint="Long press for options"
      className={`flex-row gap-2.5 pr-4 ${
        isReply ? 'ml-[62px] pb-2.5 pt-0.5' : 'ml-4 py-2.5'
      }`}
    >
      <Image
        source={comment.author.avatar}
        className={`rounded-full border border-borderTertiary2 ${
          isReply ? 'h-7 w-7' : 'h-9 w-9'
        }`}
      />
      <View className="flex-1 gap-px">
        <View className="flex-row items-center gap-1.5">
          <Text
            variant={isReply ? 'authorStrong' : 'author'}
            tone={isReply ? 'muted' : 'disabled'}
          >
            {comment.author.name}
          </Text>
          {isBySeller ? <OutlineTag label="Seller" /> : null}
          <Text variant="inputTag" tone="disabled">
            {formatAge(comment.createdAt)}
          </Text>
        </View>
        <Text variant="inputTag">{comment.body}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Reply to ${comment.author.name}`}
          hitSlop={{ top: 10, bottom: 10, right: 20 }}
          onPress={onReply}
          className="self-start pt-[3px]"
        >
          <Text variant="tag" tone="disabled">
            Reply
          </Text>
        </Pressable>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={comment.isLiked ? 'Unlike comment' : 'Like comment'}
        accessibilityState={{ selected: comment.isLiked }}
        hitSlop={8}
        onPress={onLike}
        className="w-[30px] items-center gap-0.5 pt-1"
      >
        <HeartIcon
          width={20}
          height={20}
          color={comment.isLiked ? colors.GOLD : colors.TEXT_PRIMARY}
          fill={comment.isLiked ? colors.GOLD : 'none'}
        />
        <Text variant="body2">{comment.likeCount}</Text>
      </Pressable>
    </Pressable>
  );
}

export default CommentItem;
