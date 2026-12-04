import React from 'react';
import {
  ListingDialog,
  ListingSheet,
} from '../../hooks/listing/useListingSheets';
import { useAuthStore } from '../../store/authStore';
import { Listing } from '../../types/listing';
import { firstName } from '../../utils/format';
import {
  CommentOptionsSheet,
  CommentsSheet,
  DeleteCommentDialog,
  ReportCommentSheet,
} from '../comments';
import { showToast } from '../../store/toastStore';
import { ConfirmDialog, SuccessBadge } from '../common';
import { ListingDetailsSheet } from '../feed/ListingDetailsSheet';
import { DeleteListingDialog } from './DeleteListingDialog';
import { ListingOptionsSheet } from './ListingOptionsSheet';
import { MarkSoldSheet } from './MarkSoldSheet';
import { ReportListingSheet } from './ReportListingSheet';
import { ShareListingSheet } from './ShareListingSheet';

type Props = {
  sheet: ListingSheet | null;
  dialog: ListingDialog | null;
  onSheetChange: (sheet: ListingSheet | null) => void;
  onDialogChange: (dialog: ListingDialog | null) => void;
  onEditListing: (listing: Listing) => void;
  onMessageSeller: (listing: Listing) => void;
  onOpenChat: (chatId: string) => void;
  /** After the listing is sold or deleted, e.g. to leave a viewer. */
  onListingGone?: (listing: Listing) => void;
  onViewSeller: (sellerId: string) => void;
  onViewRemovedListing?: (listing: Listing) => void;
};

/**
 * Renders the open listing sheet and dialog and wires the hand-offs between
 * them. Comment sheets step back to the comments list rather than closing.
 */
export function ListingSheetHost({
  sheet,
  dialog,
  onSheetChange,
  onDialogChange,
  onEditListing,
  onMessageSeller,
  onOpenChat,
  onListingGone,
  onViewSeller,
  onViewRemovedListing,
}: Props) {
  const userId = useAuthStore(s => s.session?.user.id);
  const close = () => onSheetChange(null);
  const closeDialog = () => onDialogChange(null);

  const renderSheet = () => {
    if (!sheet) return null;
    const { listing } = sheet;
    const isOwner = listing.seller.id === userId;
    const backToComments = () => onSheetChange({ type: 'comments', listing });

    switch (sheet.type) {
      case 'details':
        return (
          <ListingDetailsSheet
            listing={listing}
            onDismiss={close}
            onMessage={() => {
              close();
              onMessageSeller(listing);
            }}
            onViewSeller={() => {
              close();
              onViewSeller(listing.seller.id);
            }}
          />
        );
      case 'comments':
        return (
          <CommentsSheet
            listing={listing}
            onDismiss={close}
            onCommentOptions={comment =>
              onSheetChange({ type: 'commentOptions', listing, comment })
            }
          />
        );
      case 'commentOptions': {
        const isAuthor = sheet.comment.author.id === userId;
        return (
          <CommentOptionsSheet
            listingId={listing.id}
            comment={sheet.comment}
            canDelete={isAuthor || isOwner}
            canReport={!isAuthor}
            onDismiss={backToComments}
            onDelete={() => {
              backToComments();
              onDialogChange({
                type: 'deleteComment',
                listing,
                comment: sheet.comment,
              });
            }}
            onReport={() =>
              onSheetChange({
                type: 'reportComment',
                listing,
                comment: sheet.comment,
              })
            }
          />
        );
      }
      case 'reportComment':
        return (
          <ReportCommentSheet
            listingId={listing.id}
            comment={sheet.comment}
            onDismiss={backToComments}
          />
        );
      case 'listingOptions':
        return (
          <ListingOptionsSheet
            listing={listing}
            isOwner={isOwner}
            onDismiss={close}
            onEdit={() => {
              close();
              onEditListing(listing);
            }}
            onShare={() => onSheetChange({ type: 'share', listing })}
            onDelete={() => {
              close();
              onDialogChange({ type: 'deleteListing', listing });
            }}
            onReport={() => onSheetChange({ type: 'reportListing', listing })}
            onMarkSold={() => onSheetChange({ type: 'markSold', listing })}
            onViewDetails={
              onViewRemovedListing
                ? () => onViewRemovedListing(listing)
                : undefined
            }
          />
        );
      case 'share':
        return <ShareListingSheet listing={listing} onDismiss={close} />;
      case 'reportListing':
        return <ReportListingSheet listing={listing} onDismiss={close} />;
      case 'markSold':
        return (
          <MarkSoldSheet
            listing={listing}
            onDismiss={close}
            onSold={buyer => {
              close();
              if (buyer) {
                onDialogChange({ type: 'markedSold', listing, buyer });
              } else {
                showToast('Marked as sold');
                onListingGone?.(listing);
              }
            }}
          />
        );
    }
  };

  const renderDialog = () => {
    if (!dialog) return null;
    switch (dialog.type) {
      case 'deleteListing':
        return (
          <DeleteListingDialog
            listing={dialog.listing}
            onClose={closeDialog}
            onRemoved={() => onListingGone?.(dialog.listing)}
          />
        );
      case 'deleteComment':
        return (
          <DeleteCommentDialog
            listingId={dialog.listing.id}
            comment={dialog.comment}
            isOwn={dialog.comment.author.id === userId}
            onClose={closeDialog}
          />
        );
      case 'markedSold': {
        const finish = () => {
          closeDialog();
          onListingGone?.(dialog.listing);
        };
        return (
          <ConfirmDialog
            visible
            isCompact
            header={<SuccessBadge />}
            title="Marked As Sold"
            message={`We've asked ${dialog.buyer.user.name} to rate the deal. Their review will show on your profile.`}
            confirmLabel="Done"
            cancelLabel={`Message ${firstName(dialog.buyer.user.name)}`}
            onConfirm={finish}
            onDismiss={finish}
            onCancel={() => {
              finish();
              onOpenChat(dialog.buyer.chatId);
            }}
          />
        );
      }
    }
  };

  return (
    <>
      {/* Keyed by type so each sheet animates in fresh on hand-off. */}
      <React.Fragment key={sheet?.type ?? 'none'}>
        {renderSheet()}
      </React.Fragment>
      {renderDialog()}
    </>
  );
}

export default ListingSheetHost;
