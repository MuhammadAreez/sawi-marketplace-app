import { ImageSourcePropType } from 'react-native';

export type UserProfile = {
  id: string;
  name: string;
  avatar: ImageSourcePropType | null;
  areaName: string;
  memberSince: string;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  listingCount: number;
  /** 0–1 share of chats the user replied to. */
  responseRate: number;
  /** Typical first reply, in minutes. */
  responseMinutes: number;
};

export type Review = {
  id: string;
  author: { id: string; name: string; avatar: ImageSourcePropType };
  rating: number;
  createdAt: string;
  /** Title of the listing the review is about. */
  listingTitle: string;
  isVerifiedPurchase: boolean;
  body: string;
};

export type ReviewSummary = {
  average: number;
  total: number;
  /** Count of reviews per star, index 0 = 1 star. */
  distribution: [number, number, number, number, number];
};

export type UserReviews = { summary: ReviewSummary; items: Review[] };

export type ProfileUpdate = { name: string; areaName: string };

export type BlockedUser = {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
  blockedAt: string;
};
