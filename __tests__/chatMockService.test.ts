import { chatMockService } from '../src/services/chatMockService';
import { listingMockService } from '../src/services/listingMockService';

jest.mock('../src/services/mockUtils', () => ({
  ...jest.requireActual('../src/services/mockUtils'),
  mockDelay: () => Promise.resolve(),
}));

const dealOf = async (chatId: string) =>
  (await chatMockService.getChat(chatId)).deal;

describe('chat deal states', () => {
  it('offers everyone who chatted about a listing as its buyer', async () => {
    const contacts = await chatMockService.getListingContacts(
      'listing-telephone',
    );
    expect(contacts.map(contact => contact.user.name)).toEqual([
      'Sara M.',
      'Omar H.',
      'Lina T.',
    ]);
  });

  it('tells the chosen buyer apart from the other chats', async () => {
    await listingMockService.markSold('listing-telephone', 'user-sara');
    expect(await dealOf('chat-sara-telephone')).toBe('soldToThem');
    expect(await dealOf('chat-omar-telephone')).toBeNull();
  });

  it('asks the buyer for a review until they give one', async () => {
    const before = await chatMockService.getChat('chat-ahmed-watch');
    expect(before.deal).toBe('soldToMe');
    expect(before.canReview).toBe(true);

    await chatMockService.submitReview('chat-ahmed-watch', {
      rating: 5,
      comment: '',
    });
    expect((await chatMockService.getChat('chat-ahmed-watch')).canReview).toBe(
      false,
    );
  });

  it('puts the listing back on sale when the buyer says they did not buy', async () => {
    await chatMockService.declinePurchase('chat-ahmed-watch');
    const chat = await chatMockService.getChat('chat-ahmed-watch');
    expect(chat.deal).toBeNull();
    expect(chat.listing.status).toBe('active');
  });

  it('starts a chat for a listing only once', async () => {
    const first = await chatMockService.openListingChat('listing-hatchback');
    const again = await chatMockService.openListingChat('listing-hatchback');
    expect(again.id).toBe(first.id);
    await expect(
      chatMockService.openListingChat('listing-desk-lamp'),
    ).rejects.toThrow("You can't message yourself.");
  });
});
