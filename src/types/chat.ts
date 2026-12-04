import { ImageSourcePropType } from 'react-native';
import { Listing, LocalFile } from './listing';

/** The signed-in user's side of the deal. */
export type ChatRole = 'buying' | 'selling';

export type ChatFilter = 'all' | ChatRole;

export type ChatParticipant = {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
  isVerified: boolean;
  isOnline: boolean;
};

/** `sending` and `failed` only ever exist on this device. */
export type MessageStatus =
  | 'sending'
  | 'failed'
  | 'sent'
  | 'delivered'
  | 'read';

export type ChatMessage = {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  photo?: ImageSourcePropType;
  createdAt: string;
  status: MessageStatus;
};

export type OutgoingMessage = { text: string; photo?: LocalFile };

/**
 * Where the deal stands once the listing is sold:
 * - `soldToMe`: the seller picked me as the buyer.
 * - `soldToThem`: I sold it to the other person.
 * - `soldElsewhere`: the seller sold it to someone else.
 * - `disputed`: the buyer said they didn't buy it; the listing is live again.
 */
export type ChatDeal = 'soldToMe' | 'soldToThem' | 'soldElsewhere' | 'disputed';

export type Chat = {
  id: string;
  listing: Listing;
  other: ChatParticipant;
  role: ChatRole;
  lastMessage: ChatMessage | null;
  unreadCount: number;
  isBlocked: boolean;
  deal: ChatDeal | null;
  /** The buyer still owes a review for this deal. */
  canReview: boolean;
};

/** Someone who chatted about a listing, offered as the buyer when marking it sold. */
export type ListingContact = {
  chatId: string;
  user: ChatParticipant;
  lastMessageAt: string;
};

export type DealReview = { rating: number; comment: string };
