import React from 'react';
import { useListingActions } from '../../hooks/listing/useListingActions';
import { Listing } from '../../types/listing';
import { OptionsSheet, SheetOption } from '../common';

type Props = {
  listing: Listing;
  isOwner: boolean;
  onDismiss: () => void;
  onEdit: () => void;
  onShare: () => void;
  onDelete: () => void;
  onReport: () => void;
  onMarkSold: () => void;
  onViewDetails?: () => void;
};

export function ListingOptionsSheet({
  listing,
  isOwner,
  onDismiss,
  onEdit,
  onShare,
  onDelete,
  onReport,
  onMarkSold,
  onViewDetails,
}: Props) {
  const actions = useListingActions(listing);

  const thenClose = (action: () => void) => () => {
    action();
    onDismiss();
  };

  const deleteOption: SheetOption = {
    label: 'Delete listing',
    onPress: onDelete,
    isDestructive: true,
  };

  const ownerOptions = (): SheetOption[] => {
    if (listing.status === 'removed') {
      return [
        ...(onViewDetails
          ? [{ label: 'View Details', onPress: thenClose(onViewDetails) }]
          : []),
        deleteOption,
      ];
    }
    if (listing.status === 'sold') return [deleteOption];
    return [
      { label: 'Edit listing', onPress: onEdit },
      { label: 'Mark as sold', onPress: onMarkSold },
      { label: 'Share', onPress: onShare },
      deleteOption,
    ];
  };

  const options: SheetOption[] = isOwner
    ? ownerOptions()
    : [
        {
          label: listing.isFavorite
            ? 'Remove from Favorites'
            : 'Add to Favorites',
          onPress: thenClose(actions.toggleFavorite),
        },
        { label: 'Report Listing', onPress: onReport, isDestructive: true },
      ];

  return <OptionsSheet options={options} onDismiss={onDismiss} />;
}

export default ListingOptionsSheet;
