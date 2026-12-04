import React from 'react';
import { useCommentActions } from '../../hooks/comments/useCommentActions';
import { ListingComment } from '../../types/comment';
import { ConfirmDialog } from '../common';

type Props = {
  listingId: string;
  comment: ListingComment;
  /** False when the listing's seller removes someone else's comment. */
  isOwn: boolean;
  onClose: () => void;
};

export function DeleteCommentDialog({
  listingId,
  comment,
  isOwn,
  onClose,
}: Props) {
  const { remove, isRemoving } = useCommentActions(listingId);

  return (
    <ConfirmDialog
      visible
      title="Delete Comment?"
      message={`This will permanently remove ${
        isOwn ? 'your' : 'this'
      } comment.`}
      confirmLabel="Delete"
      isConfirming={isRemoving}
      onConfirm={() => remove(comment.id, onClose)}
      onCancel={onClose}
    />
  );
}

export default DeleteCommentDialog;
