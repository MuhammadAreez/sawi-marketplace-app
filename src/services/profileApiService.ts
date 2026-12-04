import { Listing, ListingStatus, LocalFile } from '../types/listing';
import {
  BlockedUser,
  ProfileUpdate,
  UserProfile,
  UserReviews,
} from '../types/profile';
import axiosInstance from '../utils/axiosInstance';

export type ProfileService = {
  getProfile: (userId: string) => Promise<UserProfile>;
  getListings: (userId: string, status: ListingStatus) => Promise<Listing[]>;
  getReviews: (userId: string) => Promise<UserReviews>;
  getFavorites: () => Promise<Listing[]>;
  updateProfile: (update: ProfileUpdate) => Promise<UserProfile>;
  updateAvatar: (file: LocalFile) => Promise<UserProfile>;
  blockUser: (userId: string) => Promise<void>;
  unblockUser: (userId: string) => Promise<void>;
  getBlockedUsers: () => Promise<BlockedUser[]>;
};

export const profileApiService: ProfileService = {
  getProfile: async userId =>
    (await axiosInstance.get<UserProfile>(`/users/${userId}`)).data,
  getListings: async (userId, status) =>
    (
      await axiosInstance.get<Listing[]>(`/users/${userId}/listings`, {
        params: { status },
      })
    ).data,
  getReviews: async userId =>
    (await axiosInstance.get<UserReviews>(`/users/${userId}/reviews`)).data,
  getFavorites: async () =>
    (await axiosInstance.get<Listing[]>('/me/favorites')).data,
  updateProfile: async update =>
    (await axiosInstance.patch<UserProfile>('/me', update)).data,
  updateAvatar: async file => {
    const form = new FormData();
    form.append('avatar', file);
    return (
      await axiosInstance.put<UserProfile>('/me/avatar', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
    ).data;
  },
  blockUser: async userId => {
    await axiosInstance.post(`/users/${userId}/block`);
  },
  unblockUser: async userId => {
    await axiosInstance.delete(`/users/${userId}/block`);
  },
  getBlockedUsers: async () =>
    (await axiosInstance.get<BlockedUser[]>('/me/blocked-users')).data,
};
