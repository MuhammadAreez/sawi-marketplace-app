import React from 'react';
import { useListingActions } from '../../hooks/listing/useListingActions';
import { Listing } from '../../types/listing';
import { ConfirmDialog } from '../common';

type Props = {
  listing: Listing;
  onClose: () => void;
  onRemoved?: () => void;
};

export function DeleteListingDialog({ listing, onClose, onRemoved }: Props) {
  const { remove, isRemoving } = useListingActions(listing);

  return (
    <ConfirmDialog
      visible
      title="Delete This Listing?"
      message={`"${listing.title}" will be removed from the feed. Chats about it will show it as unavailable.`}
      confirmLabel="Delete"
      isConfirming={isRemoving}
      onConfirm={() =>
        remove(() => {
          onClose();
          onRemoved?.();
        })
      }
      onCancel={onClose}
    />
  );
}

export default DeleteListingDialog;
