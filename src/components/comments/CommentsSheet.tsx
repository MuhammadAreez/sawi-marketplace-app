import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useCommentActions } from '../../hooks/comments/useCommentActions';
import { useComments } from '../../hooks/comments/useComments';
import { useTheme } from '../../theme';
import { CommentThread, ListingComment } from '../../types/comment';
import { Listing } from '../../types/listing';
import { BottomSheet, RetryMessage, Text } from '../common';
import { CommentComposer, ComposerInput } from './CommentComposer';
import { CommentItem } from './CommentItem';

/** Matches the design's sheet height so the listing stays in view above it. */
const SHEET_HEIGHT = 461;

type ReplyTarget = { threadId: string; authorName: string };

type Props = {
  listing: Listing;
  onDismiss: () => void;
  onCommentOptions: (comment: ListingComment) => void;
};

function CenteredState({ children }: { children: React.ReactNode }) {
  return (
    <View className="flex-1 items-center justify-center gap-1 px-2 pb-1">
      {children}
    </View>
  );
}

export function CommentsSheet({ listing, onDismiss, onCommentOptions }: Props) {
  const { colors } = useTheme();
  const { threads, isLoading, isError, retry } = useComments(listing.id);
  const actions = useCommentActions(listing.id);
  const inputRef = useRef<ComposerInput>(null);
  const [draft, setDraft] = useState('');
  const [replyTarget, setReplyTarget] = useState<ReplyTarget | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const startReply = (thread: CommentThread, comment: ListingComment) => {
    setReplyTarget({ threadId: thread.id, authorName: comment.author.name });
    setDraft(`@${comment.author.name} `);
    inputRef.current?.focus();
  };

  const changeDraft = (value: string) => {
    setDraft(value);
    if (!value) setReplyTarget(null);
  };

  const send = () => {
    actions.post(draft.trim(), replyTarget?.threadId ?? null, () => {
      if (replyTarget) {
        setExpandedIds(ids => new Set(ids).add(replyTarget.threadId));
      }
      setDraft('');
      setReplyTarget(null);
      Keyboard.dismiss();
    });
  };

  const expand = (threadId: string) =>
    setExpandedIds(ids => new Set(ids).add(threadId));

  const renderComment = (
    thread: CommentThread,
    comment: ListingComment,
    isReply: boolean,
  ) => (
    <CommentItem
      key={comment.id}
      comment={comment}
      isReply={isReply}
      isBySeller={comment.author.id === listing.seller.id}
      onReply={() => startReply(thread, comment)}
      onLike={() => actions.toggleLike(comment)}
      onLongPress={() => onCommentOptions(comment)}
    />
  );

  const renderThread = ({ item: thread }: { item: CommentThread }) => {
    const isCollapsed =
      thread.replies.length > 1 && !expandedIds.has(thread.id);
    return (
      <View>
        {renderComment(thread, thread, false)}
        {isCollapsed ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={{ top: 8, bottom: 8 }}
            onPress={() => expand(thread.id)}
            className="ml-[62px] flex-row items-center gap-2 self-start pb-[3px]"
          >
            <View className="h-px w-[22px] bg-placeholder" />
            <Text variant="tag" tone="disabled">
              {`View ${thread.replies.length} replies`}
            </Text>
          </Pressable>
        ) : (
          thread.replies.map(reply => renderComment(thread, reply, true))
        )}
      </View>
    );
  };

  const renderBody = () => {
    if (isLoading) {
      return (
        <CenteredState>
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        </CenteredState>
      );
    }
    if (isError) {
      return (
        <CenteredState>
          <RetryMessage
            message="We couldn't load the comments."
            onRetry={retry}
          />
        </CenteredState>
      );
    }
    if (threads.length === 0) {
      return (
        <CenteredState>
          <Text variant="h2">No Comments Yet</Text>
          <Text variant="body2" className="text-center">
            {
              'Ask a question about this item. For offers or\nmeetups, message the seller.'
            }
          </Text>
        </CenteredState>
      );
    }
    return (
      <BottomSheetFlatList
        data={threads}
        keyExtractor={thread => thread.id}
        renderItem={renderThread}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.list}
      />
    );
  };

  return (
    <BottomSheet onDismiss={onDismiss} height={SHEET_HEIGHT} layout="flush">
      <View className="border-b border-borderTertiary2 px-4 pb-3 pt-1.5">
        <Text variant="h3">Comments</Text>
      </View>
      <View className="flex-1">{renderBody()}</View>
      <CommentComposer
        ref={inputRef}
        value={draft}
        onChangeText={changeDraft}
        onSend={send}
        isSending={actions.isPosting}
        placeholder={
          replyTarget ? `Reply to ${replyTarget.authorName}…` : 'Add a comment…'
        }
      />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  list: { paddingTop: 6, paddingBottom: 6 },
});

export default CommentsSheet;
