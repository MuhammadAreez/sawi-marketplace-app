import { ShareContact } from '../types/share';
import axiosInstance from '../utils/axiosInstance';

export type ShareService = {
  getRecentContacts: () => Promise<ShareContact[]>;
  sendListing: (contactId: string, listingId: string) => Promise<void>;
};

export const shareApiService: ShareService = {
  getRecentContacts: async () =>
    (await axiosInstance.get<ShareContact[]>('/contacts/recent')).data,
  sendListing: async (contactId, listingId) => {
    await axiosInstance.post('/chats/share', { contactId, listingId });
  },
};
