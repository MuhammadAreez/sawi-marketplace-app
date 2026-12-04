import React from 'react';
import { COMMENT_REPORT_REASONS } from '../../content/reportReasons';
import { useCommentActions } from '../../hooks/comments/useCommentActions';
import { ListingComment } from '../../types/comment';
import { ReportSheet } from '../common';

type Props = {
  listingId: string;
  comment: ListingComment;
  onDismiss: () => void;
};

export function ReportCommentSheet({ listingId, comment, onDismiss }: Props) {
  const { report, isReporting } = useCommentActions(listingId);

  return (
    <ReportSheet
      title="Report Comment"
      reasons={COMMENT_REPORT_REASONS}
      isSubmitting={isReporting}
      onSubmit={reasonId => report(comment.id, reasonId, onDismiss)}
      onDismiss={onDismiss}
    />
  );
}

export default ReportCommentSheet;
