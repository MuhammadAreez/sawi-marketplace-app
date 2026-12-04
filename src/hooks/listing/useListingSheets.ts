import { useState } from 'react';
import { ListingContact } from '../../types/chat';
import { ListingComment } from '../../types/comment';
import { Listing } from '../../types/listing';

export type ListingSheet =
  | { type: 'details'; listing: Listing }
  | { type: 'comments'; listing: Listing }
  | { type: 'commentOptions'; listing: Listing; comment: ListingComment }
  | { type: 'reportComment'; listing: Listing; comment: ListingComment }
  | { type: 'listingOptions'; listing: Listing }
  | { type: 'share'; listing: Listing }
  | { type: 'reportListing'; listing: Listing }
  | { type: 'markSold'; listing: Listing };

export type ListingDialog =
  | { type: 'deleteListing'; listing: Listing }
  | { type: 'deleteComment'; listing: Listing; comment: ListingComment }
  | { type: 'markedSold'; listing: Listing; buyer: ListingContact };

/** Which listing sheet and confirmation dialog are open; at most one each. */
export function useListingSheets() {
  const [sheet, setSheet] = useState<ListingSheet | null>(null);
  const [dialog, setDialog] = useState<ListingDialog | null>(null);
  return { sheet, setSheet, dialog, setDialog };
}
