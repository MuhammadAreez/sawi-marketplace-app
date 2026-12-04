import { images } from '../../assets/images';
import {
  Chat,
  ChatDeal,
  ChatMessage,
  ChatParticipant,
  ChatRole,
  ListingContact,
  MessageStatus,
} from '../types/chat';
import { Listing } from '../types/listing';
import { ApiError } from '../utils/apiError';
import { ChatService } from './chatApiService';
import {
  disputeMockSale,
  isMockUserBlocked,
  mockBuyerOf,
  mockDisputedBy,
  mockListings,
} from './listingMockService';
import { mockDelay, MOCK_USER_ID } from './mockUtils';
import { addMockReview } from './profileMockService';

const MINUTE_MS = 60 * 1000;
const minutesAgo = (minutes: number) =>
  new Date(Date.now() - minutes * MINUTE_MS).toISOString();

const person = (
  id: string,
  name: string,
  avatar: ChatParticipant['avatar'],
  isOnline: boolean,
  isVerified = false,
): ChatParticipant => ({ id, name, avatar, isOnline, isVerified });

const PEOPLE: Record<string, ChatParticipant> = {
  'seller-ahmed': person(
    'seller-ahmed',
    'Ahmed K.',
    images.avatarAhmed,
    true,
    true,
  ),
  'user-sara': person('user-sara', 'Sara M.', images.avatarSara, true),
  'user-omar': person('user-omar', 'Omar H.', images.avatarOmar, false),
  'user-lina': person('user-lina', 'Lina T.', images.avatarLina, false),
};

type StoredChat = {
  id: string;
  listingId: string;
  otherId: string;
  role: ChatRole;
  readAt: string;
  reviewState: 'pending' | 'dismissed' | 'done';
};

const chats: StoredChat[] = [
  {
    id: 'chat-ahmed-clock',
    listingId: 'listing-clock',
    otherId: 'seller-ahmed',
    role: 'buying',
    readAt: minutesAgo(10),
    reviewState: 'pending',
  },
  {
    id: 'chat-sara-telephone',
    listingId: 'listing-telephone',
    otherId: 'user-sara',
    role: 'selling',
    readAt: minutesAgo(25),
    reviewState: 'pending',
  },
  {
    id: 'chat-omar-telephone',
    listingId: 'listing-telephone',
    otherId: 'user-omar',
    role: 'selling',
    readAt: minutesAgo(0),
    reviewState: 'pending',
  },
  {
    id: 'chat-lina-telephone',
    listingId: 'listing-telephone',
    otherId: 'user-lina',
    role: 'selling',
    readAt: minutesAgo(0),
    reviewState: 'pending',
  },
  {
    id: 'chat-ahmed-watch',
    listingId: 'listing-pocket-watch',
    otherId: 'seller-ahmed',
    role: 'buying',
    readAt: minutesAgo(0),
    reviewState: 'pending',
  },
];

/** Seeded messages from the other person; swapped for their id on the way out. */
const OTHER = 'other';
let nextId = 1;
const message = (
  chatId: string,
  fromMe: boolean,
  text: string,
  ageMinutes: number,
  status: MessageStatus = 'read',
): ChatMessage => ({
  id: `msg-${nextId++}`,
  chatId,
  senderId: fromMe ? MOCK_USER_ID : OTHER,
  text,
  createdAt: minutesAgo(ageMinutes),
  status,
});

const DAY = 24 * 60;

const messages: Record<string, ChatMessage[]> = {
  'chat-ahmed-clock': [
    message('chat-ahmed-clock', true, 'Hi! Is this still available?', 12),
    message('chat-ahmed-clock', false, 'Hey, thanks for asking!', 3),
    message(
      'chat-ahmed-clock',
      false,
      'Yes, still available. When can you come?',
      2,
    ),
  ],
  'chat-sara-telephone': [
    message(
      'chat-sara-telephone',
      false,
      'Hi, is the telephone still available?',
      30,
    ),
    message('chat-sara-telephone', true, 'Yes, it is.', 25),
    message(
      'chat-sara-telephone',
      false,
      'Can you do 2,000 if I collect today?',
      18,
    ),
  ],
  'chat-omar-telephone': [
    message(
      'chat-omar-telephone',
      false,
      'Can I see it this evening around 6 pm?',
      90,
    ),
    message('chat-omar-telephone', true, 'Sure. Dubai Mall works for me.', 80),
    message('chat-omar-telephone', true, 'Thanks, see you at 6 pm', 60),
  ],
  'chat-lina-telephone': [
    message('chat-lina-telephone', true, 'It is ready for pickup.', DAY + 30),
    message(
      'chat-lina-telephone',
      false,
      "Great, I'll message when I'm outside",
      DAY,
    ),
  ],
  'chat-ahmed-watch': [
    message(
      'chat-ahmed-watch',
      true,
      'Hi! Is this still available?',
      2 * DAY + 60,
    ),
    message(
      'chat-ahmed-watch',
      false,
      'Yes, still available. When can you come?',
      2 * DAY + 57,
    ),
    message(
      'chat-ahmed-watch',
      true,
      'Can I see it this evening around 6 pm?',
      2 * DAY + 56,
      'delivered',
    ),
    message(
      'chat-ahmed-watch',
      false,
      'Sure. Dubai Mall, near the Fountain entrance works for me.',
      2 * DAY + 54,
    ),
    message(
      'chat-ahmed-watch',
      true,
      'Perfect, see you there 👍',
      2 * DAY + 53,
      'sent',
    ),
  ],
};

const notFound = () =>
  new ApiError('This chat is no longer available.', 'client', 404);

const findStored = (chatId: string) => {
  const chat = chats.find(item => item.id === chatId);
  if (!chat) throw notFound();
  return chat;
};

const listingOf = (listingId: string) => {
  const listing = mockListings().find(item => item.id === listingId);
  if (!listing) throw notFound();
  return listing;
};

const participantFor = (otherId: string, listing: Listing) =>
  PEOPLE[otherId] ??
  person(listing.seller.id, listing.seller.name, listing.seller.avatar, false);

const dealOf = (stored: StoredChat, listing: Listing): ChatDeal | null => {
  const buyerId = mockBuyerOf(listing.id);
  if (stored.role === 'selling') {
    if (listing.status === 'sold' && buyerId === stored.otherId) {
      return 'soldToThem';
    }
    return mockDisputedBy(listing.id) === stored.otherId ? 'disputed' : null;
  }
  if (listing.status !== 'sold') return null;
  return buyerId === MOCK_USER_ID ? 'soldToMe' : 'soldElsewhere';
};

const withSender = (stored: StoredChat, item: ChatMessage): ChatMessage =>
  item.senderId === MOCK_USER_ID ? item : { ...item, senderId: stored.otherId };

const toChat = (stored: StoredChat): Chat => {
  const listing = listingOf(stored.listingId);
  const thread = messages[stored.id] ?? [];
  const last = thread[thread.length - 1];
  const deal = dealOf(stored, listing);
  return {
    id: stored.id,
    listing,
    other: participantFor(stored.otherId, listing),
    role: stored.role,
    lastMessage: last ? withSender(stored, last) : null,
    unreadCount: thread.filter(
      item => item.senderId !== MOCK_USER_ID && item.createdAt > stored.readAt,
    ).length,
    isBlocked: isMockUserBlocked(stored.otherId),
    deal,
    canReview: deal === 'soldToMe' && stored.reviewState === 'pending',
  };
};

const lastActivity = (chat: Chat) => chat.lastMessage?.createdAt ?? '';

export const chatMockService: ChatService = {
  getChats: async () => {
    await mockDelay();
    return chats
      .filter(chat => mockListings().some(l => l.id === chat.listingId))
      .map(toChat)
      .sort((a, b) => lastActivity(b).localeCompare(lastActivity(a)));
  },
  getChat: async chatId => {
    await mockDelay(250);
    return toChat(findStored(chatId));
  },
  openListingChat: async listingId => {
    await mockDelay(250);
    const listing = listingOf(listingId);
    if (listing.seller.id === MOCK_USER_ID) {
      throw new ApiError("You can't message yourself.", 'client', 400);
    }
    const existing = chats.find(
      chat => chat.listingId === listingId && chat.role === 'buying',
    );
    if (existing) return toChat(existing);
    const created: StoredChat = {
      id: `chat-${listingId}`,
      listingId,
      otherId: listing.seller.id,
      role: 'buying',
      readAt: new Date().toISOString(),
      reviewState: 'pending',
    };
    chats.push(created);
    messages[created.id] = [];
    return toChat(created);
  },
  getMessages: async chatId => {
    await mockDelay(300);
    const stored = findStored(chatId);
    return (messages[chatId] ?? []).map(item => withSender(stored, item));
  },
  sendMessage: async (chatId, { text, photo }) => {
    await mockDelay(400);
    const stored = findStored(chatId);
    if (isMockUserBlocked(stored.otherId)) {
      throw new ApiError("You can't message a blocked user.", 'client', 403);
    }
    const sent: ChatMessage = {
      id: `msg-${nextId++}`,
      chatId,
      senderId: MOCK_USER_ID,
      text,
      photo: photo ? { uri: photo.uri } : undefined,
      createdAt: new Date().toISOString(),
      status: 'sent',
    };
    messages[chatId] = [...(messages[chatId] ?? []), sent];
    return sent;
  },
  markRead: async chatId => {
    await mockDelay(150);
    findStored(chatId).readAt = new Date().toISOString();
  },
  deleteChat: async chatId => {
    await mockDelay();
    const index = chats.findIndex(chat => chat.id === chatId);
    if (index === -1) throw notFound();
    chats.splice(index, 1);
    delete messages[chatId];
  },
  getListingContacts: async listingId => {
    await mockDelay();
    return chats
      .filter(
        chat =>
          chat.listingId === listingId &&
          chat.role === 'selling' &&
          (messages[chat.id]?.length ?? 0) > 0,
      )
      .map((chat): ListingContact => {
        const thread = messages[chat.id];
        return {
          chatId: chat.id,
          user: participantFor(chat.otherId, listingOf(listingId)),
          lastMessageAt: thread[thread.length - 1].createdAt,
        };
      })
      .sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt));
  },
  dismissReview: async chatId => {
    await mockDelay(200);
    findStored(chatId).reviewState = 'dismissed';
  },
  declinePurchase: async chatId => {
    await mockDelay();
    const stored = findStored(chatId);
    disputeMockSale(stored.listingId, MOCK_USER_ID);
    stored.reviewState = 'done';
  },
  submitReview: async (chatId, { rating, comment }) => {
    await mockDelay(700);
    const stored = findStored(chatId);
    const listing = listingOf(stored.listingId);
    addMockReview(stored.otherId, {
      rating,
      listingTitle: listing.title,
      body: comment,
    });
    stored.reviewState = 'done';
  },
};
