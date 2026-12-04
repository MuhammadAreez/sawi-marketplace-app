import React from 'react';
import { LISTING_REPORT_REASONS } from '../../content/reportReasons';
import { useListingActions } from '../../hooks/listing/useListingActions';
import { Listing } from '../../types/listing';
import { ReportSheet } from '../common';

type Props = { listing: Listing; onDismiss: () => void };

export function ReportListingSheet({ listing, onDismiss }: Props) {
  const { report, isReporting } = useListingActions(listing);

  return (
    <ReportSheet
      title="Report This Listing"
      reasons={LISTING_REPORT_REASONS}
      isSubmitting={isReporting}
      onSubmit={reasonId => report(reasonId, onDismiss)}
      onDismiss={onDismiss}
      isClosable
      isCancelWide
    />
  );
}

export default ReportListingSheet;
