import React from 'react';
import { useCommentActions } from '../../hooks/comments/useCommentActions';
import { ListingComment } from '../../types/comment';
import { OptionsSheet, SheetOption } from '../common';

type Props = {
  listingId: string;
  comment: ListingComment;
  /** Authors and the listing's seller may delete; everyone else may report. */
  canDelete: boolean;
  canReport: boolean;
  onDismiss: () => void;
  onDelete: () => void;
  onReport: () => void;
};

export function CommentOptionsSheet({
  listingId,
  comment,
  canDelete,
  canReport,
  onDismiss,
  onDelete,
  onReport,
}: Props) {
  const { copy } = useCommentActions(listingId);

  const options: SheetOption[] = [
    {
      label: 'Copy',
      onPress: () => {
        copy(comment);
        onDismiss();
      },
    },
  ];
  if (canDelete) {
    options.push({
      label: 'Delete comment',
      onPress: onDelete,
      isDestructive: true,
    });
  }
  if (canReport) {
    options.push({
      label: 'Report comment',
      onPress: onReport,
      isDestructive: true,
    });
  }

  return <OptionsSheet options={options} onDismiss={onDismiss} />;
}

export default CommentOptionsSheet;
