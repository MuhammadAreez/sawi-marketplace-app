import Clipboard from '@react-native-clipboard/clipboard';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { commentService } from '../../services/commentService';
import { showToast } from '../../store/toastStore';
import { CommentThread, ListingComment } from '../../types/comment';
import { toApiError } from '../../utils/apiError';
import { queryKeys } from '../../utils/queryKeys';

const showError = (error: unknown) =>
  showToast(toApiError(error).message, 'error');

const updateComment = (
  threads: CommentThread[],
  commentId: string,
  update: (comment: ListingComment) => ListingComment,
) =>
  threads.map(thread =>
    thread.id === commentId
      ? { ...update(thread), replies: thread.replies }
      : {
          ...thread,
          replies: thread.replies.map(reply =>
            reply.id === commentId ? update(reply) : reply,
          ),
        },
  );

/**
 * Writes for one listing's comments. Posting and deleting refetch the thread
 * list and the feed (for the comment count); likes update the cache in place
 * and roll back if the request fails.
 */
export function useCommentActions(listingId: string) {
  const queryClient = useQueryClient();
  const commentsKey = queryKeys.comments(listingId);

  const refresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: commentsKey });
    queryClient.invalidateQueries({ queryKey: queryKeys.feedAll });
  }, [commentsKey, queryClient]);

  const add = useMutation({
    mutationFn: ({
      body,
      parentId,
    }: {
      body: string;
      parentId: string | null;
    }) => commentService.add({ listingId, body, parentId }),
    onSuccess: refresh,
    onError: showError,
  });

  const remove = useMutation({
    mutationFn: commentService.remove,
    onSuccess: () => {
      refresh();
      showToast('Comment deleted');
    },
    onError: showError,
  });

  const report = useMutation({
    mutationFn: commentService.report,
    onSuccess: () => showToast("Thanks for reporting. We'll review it."),
    onError: showError,
  });

  const like = useMutation({
    mutationFn: ({ id, liked }: { id: string; liked: boolean }) =>
      commentService.setLiked(id, liked),
    onMutate: async ({ id, liked }) => {
      await queryClient.cancelQueries({ queryKey: commentsKey });
      const previous = queryClient.getQueryData<CommentThread[]>(commentsKey);
      queryClient.setQueryData<CommentThread[]>(commentsKey, threads =>
        threads
          ? updateComment(threads, id, comment => ({
              ...comment,
              isLiked: liked,
              likeCount: comment.likeCount + (liked ? 1 : -1),
            }))
          : threads,
      );
      return { previous };
    },
    onError: (error, _variables, context) => {
      queryClient.setQueryData(commentsKey, context?.previous);
      showError(error);
    },
  });

  const copy = useCallback((comment: ListingComment) => {
    Clipboard.setString(comment.body);
    showToast('Comment copied');
  }, []);

  return {
    post: (body: string, parentId: string | null, onPosted?: () => void) =>
      add.mutate({ body, parentId }, { onSuccess: onPosted }),
    isPosting: add.isPending,
    remove: (commentId: string, onRemoved?: () => void) =>
      remove.mutate(commentId, { onSuccess: onRemoved }),
    isRemoving: remove.isPending,
    report: (commentId: string, reasonId: string, onReported?: () => void) =>
      report.mutate(
        { targetId: commentId, reasonId },
        { onSuccess: onReported },
      ),
    isReporting: report.isPending,
    toggleLike: (comment: ListingComment) =>
      like.mutate({ id: comment.id, liked: !comment.isLiked }),
    copy,
  };
}
