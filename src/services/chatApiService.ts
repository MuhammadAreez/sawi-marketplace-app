import {
  Chat,
  ChatMessage,
  DealReview,
  ListingContact,
  OutgoingMessage,
} from '../types/chat';
import axiosInstance from '../utils/axiosInstance';

export type ChatService = {
  getChats: () => Promise<Chat[]>;
  getChat: (chatId: string) => Promise<Chat>;
  /** The signed-in buyer's chat with the listing's seller, created if new. */
  openListingChat: (listingId: string) => Promise<Chat>;
  getMessages: (chatId: string) => Promise<ChatMessage[]>;
  sendMessage: (
    chatId: string,
    message: OutgoingMessage,
  ) => Promise<ChatMessage>;
  markRead: (chatId: string) => Promise<void>;
  deleteChat: (chatId: string) => Promise<void>;
  /** Everyone who chatted with the seller about a listing. */
  getListingContacts: (listingId: string) => Promise<ListingContact[]>;
  dismissReview: (chatId: string) => Promise<void>;
  /** The buyer says the sale didn't happen; the listing goes live again. */
  declinePurchase: (chatId: string) => Promise<void>;
  submitReview: (chatId: string, review: DealReview) => Promise<void>;
};

export const chatApiService: ChatService = {
  getChats: async () => (await axiosInstance.get<Chat[]>('/chats')).data,
  getChat: async chatId =>
    (await axiosInstance.get<Chat>(`/chats/${chatId}`)).data,
  openListingChat: async listingId =>
    (await axiosInstance.post<Chat>('/chats', { listingId })).data,
  getMessages: async chatId =>
    (await axiosInstance.get<ChatMessage[]>(`/chats/${chatId}/messages`)).data,
  sendMessage: async (chatId, { text, photo }) => {
    const url = `/chats/${chatId}/messages`;
    if (!photo) {
      return (await axiosInstance.post<ChatMessage>(url, { text })).data;
    }
    const form = new FormData();
    form.append('text', text);
    form.append('photo', photo);
    return (
      await axiosInstance.post<ChatMessage>(url, form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
    ).data;
  },
  markRead: async chatId => {
    await axiosInstance.post(`/chats/${chatId}/read`);
  },
  deleteChat: async chatId => {
    await axiosInstance.delete(`/chats/${chatId}`);
  },
  getListingContacts: async listingId =>
    (
      await axiosInstance.get<ListingContact[]>(
        `/listings/${listingId}/contacts`,
      )
    ).data,
  dismissReview: async chatId => {
    await axiosInstance.post(`/chats/${chatId}/review/dismiss`);
  },
  declinePurchase: async chatId => {
    await axiosInstance.post(`/chats/${chatId}/decline-purchase`);
  },
  submitReview: async (chatId, review) => {
    await axiosInstance.post(`/chats/${chatId}/review`, review);
  },
};
