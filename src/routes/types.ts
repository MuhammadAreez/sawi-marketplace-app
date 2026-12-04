import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OtpPurpose } from '../types/auth';
import { Listing } from '../types/listing';

export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  OtpVerification: { email: string; purpose: OtpPurpose };
  ResetPassword: { resetToken: string };
  PasswordResetSuccess: undefined;
  Legal: { document: LegalDocument };
};

export type HomeStackParamList = {
  Feed: undefined;
  Search: undefined;
};

export type CategoriesStackParamList = {
  CategoryList: undefined;
  Subcategories: { categoryId: string };
  CategoryListings: { categoryId: string; subcategoryId?: string };
};

export type LegalDocument = 'terms' | 'privacy';

export type ProfileStackParamList = {
  ProfileHome: undefined;
  Settings: undefined;
  EmailPhone: undefined;
  VerifyContact: { email: string; phone: string };
  ChangePassword: undefined;
  BlockedUsers: undefined;
  DeleteAccount: undefined;
  Legal: { document: LegalDocument };
};

export type MainTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Categories: NavigatorScreenParams<CategoriesStackParamList>;
  Messages: undefined;
  Profile: NavigatorScreenParams<ProfileStackParamList>;
};

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList>;
  /** Shown once after the first sign-in, before the tabs. */
  NotificationPrompt: undefined;
  Main: NavigatorScreenParams<MainTabParamList>;
  /** With a listing id the screen edits that listing. */
  CreateListing: { listingId?: string } | undefined;
  /** Full-screen pager over a list of listings, opened from a grid. */
  ListingViewer: { listings: Listing[]; index: number };
  UserProfile: { userId: string };
  EditProfile: undefined;
  /** Read-only view of an owner's listing that an admin took down. */
  RemovedListing: { listing: Listing };
  /** Opened from the inbox by id, or from a listing to message its seller. */
  Chat: { chatId: string } | { listingId: string };
  RateDeal: { chatId: string };
};

type TabProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<HomeStackParamList, T>,
    TabProps<'Home'>
  >;

export type CategoriesStackScreenProps<
  T extends keyof CategoriesStackParamList,
> = CompositeScreenProps<
  NativeStackScreenProps<CategoriesStackParamList, T>,
  TabProps<'Categories'>
>;

export type ProfileStackScreenProps<T extends keyof ProfileStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<ProfileStackParamList, T>,
    TabProps<'Profile'>
  >;
