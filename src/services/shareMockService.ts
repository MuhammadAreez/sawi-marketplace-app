import { images } from '../../assets/images';
import { ShareContact } from '../types/share';
import { mockDelay } from './mockUtils';
import { ShareService } from './shareApiService';

const CONTACTS: ShareContact[] = [
  'Sara M.',
  'Omar H.',
  'Lina T.',
  'Noor S.',
  'Yousef',
].map((name, index) => ({
  id: `contact-${index + 1}`,
  name,
  avatar: images.avatarPlaceholder,
}));

export const shareMockService: ShareService = {
  getRecentContacts: async () => {
    await mockDelay();
    return CONTACTS;
  },
  sendListing: async () => {
    await mockDelay();
  },
};
