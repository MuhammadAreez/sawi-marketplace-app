import Clipboard from '@react-native-clipboard/clipboard';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Linking } from 'react-native';
import { shareService } from '../../services/shareService';
import { showToast } from '../../store/toastStore';
import { Listing } from '../../types/listing';
import { ShareContact } from '../../types/share';
import { toApiError } from '../../utils/apiError';
import { queryKeys } from '../../utils/queryKeys';
import {
  listingUrl,
  ShareApp,
  shareAppUrls,
  shareMessage,
} from '../../utils/share';

const openFirstAvailable = async (urls: string[]) => {
  for (const url of urls) {
    try {
      await Linking.openURL(url);
      return true;
    } catch {
      // Not installed or not allowed; try the next URL.
    }
  }
  return false;
};

export function useShareListing(listing: Listing) {
  const url = listingUrl(listing.id);

  const contactsQuery = useQuery({
    queryKey: queryKeys.shareContacts,
    queryFn: shareService.getRecentContacts,
  });

  const send = useMutation({
    mutationFn: (contact: ShareContact) =>
      shareService.sendListing(contact.id, listing.id),
    onSuccess: (_data, contact) => showToast(`Sent to ${contact.name}`),
    onError: error => showToast(toApiError(error).message, 'error'),
  });

  const copyLink = () => {
    Clipboard.setString(url);
    showToast('Link copied');
  };

  const shareTo = async (app: ShareApp) => {
    const opened = await openFirstAvailable(
      shareAppUrls(app, shareMessage(listing), url),
    );
    if (!opened) showToast("Couldn't open that app", 'error');
  };

  return {
    contacts: contactsQuery.data ?? [],
    isLoadingContacts: contactsQuery.isPending,
    sendTo: send.mutate,
    copyLink,
    shareTo,
  };
}
