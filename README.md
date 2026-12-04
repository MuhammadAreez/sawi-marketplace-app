# SAWI Marketplace App

React Native CLI app for SAWI, a TikTok-style classifieds marketplace for Dubai. iOS and Android, light and dark mode.

## Requirements

- Node 22.11 or newer
- Ruby + Bundler (CocoaPods), Xcode 26
- Android Studio with an SDK and emulator

## Setup

```sh
npm install
cp .env.example .env          # then fill in the values
bundle install
cd ios && bundle exec pod install && cd ..
```

## Run

```sh
npm start            # Metro
npm run ios
npm run android
```

## Checks

```sh
npx tsc --noEmit
npm run lint
npm test
```

## Environment

All configuration comes from `.env` and is read through `src/config/env.ts`. Code never reads `@env` directly.

| Variable | Required | Purpose |
|---|---|---|
| `API_BASE_URL` | yes | Backend base URL |
| `GOOGLE_PLACES_API_KEY` | no | Location search |
| `SHARE_BASE_URL` | yes | Public web origin for shared listing links (`<origin>/listings/<id>`) |
| `SUPPORT_EMAIL` | yes | Address Help & Contact Us opens in the mail app |
| `USE_MOCK_API` | no | `true` serves every service from its `*MockService` (dev builds only; OTP code is `12345`) |

## Project structure

```
assets/
  fonts/        Outfit + Jost (static weights), linked with `npx react-native-asset`
  icons/        SVG icons using currentColor; import from assets/icons
  images/       Raster images; import from assets/images
  licenses/     Font licences (OFL)
src/
  components/   Reusable UI. `common/` holds app-wide building blocks
  config/       Environment and app configuration
  content/      Static copy and screen data (e.g. onboarding slides)
  hooks/        Feature hooks: data fetching and business logic, grouped by feature
  routes/       Navigators and route param types
  screens/      Screen components, grouped by feature; UI only
  services/     API calls, one file per backend resource; `<thing>Service` picks `<thing>ApiService` or `<thing>MockService`
  storage/      MMKV storage
  store/        Zustand stores for client state
  theme/        Color tokens, typography, theme hooks
  types/        Shared domain types (auth payloads, session, user)
  utils/        Pure helpers, axios instance, query client, error mapping
```

## Conventions

- **Styling:** NativeWind `className` with the semantic tokens in `tailwind.config.js` (`bg-bgSecondary`, `text-textPrimary`). Token values per scheme live in `src/theme/colors.ts` and mirror the Figma variables.
- **Text:** always `Text` from `src/components/common` with a `variant` (`h1`–`h4`, `body1`–`body3`, `button`, `tag`, ...) and a `tone` for color (`primary`, `accent`, `tertiary`, `error`, ...). Never pass `text-*` color classes to `Text`. Write titles in Title Case; do not use `capitalize` (iOS lowercases the rest of each word).
- **Units:** NativeWind runs with `inlineRem: 16`, so Tailwind spacing equals Figma pixels (`h-11` = 44, `gap-6` = 24).
- **State:** server data through TanStack Query hooks in `src/hooks`; client and UI state in Zustand stores in `src/store`, persisted with MMKV where it must survive restarts.
- **Errors:** every API failure is normalised to `ApiError` (`src/utils/apiError.ts`) with a user-facing message. Render failures are caught by `ErrorBoundary` at the app root.
- **Theme:** `useThemeStore` holds `system` / `light` / `dark`; `useTheme()` returns the active palette for SVGs and inline values.

## Auth flow

Splash → Onboarding (first launch only) → Login. Login ↔ Sign Up; Forgot Password → OTP → Reset Password → Success → Login. Sign Up → OTP (verifies the email and signs in). Business logic lives in `src/hooks/auth`; screens only render. Google and Apple go through `useSocialSignIn`: `socialAuthService.getIdToken(provider)` gets an identity token and `authService.signInWithProvider` exchanges it at `POST /auth/social`, creating the account on first use with no email code (the provider verified the email). On Sign Up they also require the Terms checkbox. `getIdToken` is the only place the native Google / Apple SDKs plug in; until their client IDs are configured, mock builds use a stand-in token so the buttons sign in, and real builds show that the option isn't available yet.

## Home feed

Signed-in users land on `Main`, a bottom-tab navigator (`src/routes/main`) with a custom `TabBar` that floats over the feed and hides while any `BottomSheet` is open (`sheetStore`). The centre plus button opens `CreateListing` on the root stack. The feed is a vertical pager of full-screen listings (`useFeed`, infinite query keyed by category and area); likes are optimistic through `likeStore`. The selected category lives in `feedStore` so the Categories tab can switch the feed.

Sheets use `BottomSheet` from `components/common`, a wrapper over `@gorhom/bottom-sheet`. It sizes itself from its measured content (gorhom's `enableDynamicSizing` does not resize between steps under Reanimated 4.7), caps at the space below the Home top bar, and, when `onDismiss` is set, closes on drag down or a tap outside. The tab bar hides while a sheet is opening or open and returns as soon as it starts closing. Multi-step sheets pass `onBack` so drag down and outside taps step back instead of closing. `height` fixes the sheet (`'max'` for the location search, a number for comments) and `layout="flush"` drops the content padding for edge-to-edge rows and footers. Keyboard: a tap on empty sheet space, a drag, or a tap outside the sheet puts the keyboard away first (the next outside tap closes the sheet); closing or swapping a sheet always dismisses it; sheet lists use `keyboardShouldPersistTaps="handled"` so a row works on the first tap. Inside a sheet, use gorhom's `BottomSheetScrollView` / `BottomSheetFlatList` for scrolling content and `SheetTextInput` from `components/common` for inputs so keyboard handling works.

## Listing actions

The feed's rail opens Comments, Share and the ⋮ options; each is a sheet rendered by `ListingSheetHost` (`components/listing`), driven by `useListingSheets`. Comment options and Report Comment step back to the comments list; everything else closes to the feed.

- **Comments** (`components/comments`, `hooks/comments`): threads with replies (more than one reply collapses behind "View N replies"), optimistic likes, posting and replying, long-press for Copy / Delete (author or listing owner) / Report (anyone else). Posting and deleting refetch the thread and the feed's comment count.
- **Listing options** (`hooks/listing/useListingActions`): the owner sees Edit (opens `CreateListing` with the listing id), Mark as sold (see Messages), Share and Delete (with a confirmation). Everyone else sees Add/Remove Favorites and Report Listing.
- **Report sheets** share `ReportSheet` (`components/common`); submitting without a reason shows the inline error and disables Submit until one is picked. Reasons live in `content/reportReasons.ts`.
- **Share** (`hooks/share/useShareListing`): send to a recent contact in SAWI, copy the link, or open Twitter / Messenger / WhatsApp (app deep link, then a web fallback).
- **Feedback:** mutations report success and failure through `showToast` (`store/toastStore`), rendered once by `ToastHost` in `App.tsx`. Error messages come from `toApiError`.

## Search and categories

- **Navigation:** the Home and Categories tabs are stacks (`routes/main/HomeStack`, `CategoriesStack`); tapping the active tab returns to its first screen. Grid cards open `ListingViewer` on the root stack, a full-screen pager with the same rail and sheets as the feed.
- **Search** (`screens/search`, `hooks/search`): `useSearchSession` decides what shows: recent and trending searches when empty, suggestions while typing (debounced 250 ms), results after submitting. Recent searches persist in `recentSearchStore` (MMKV, newest first, max 8).
- **Filters:** `FiltersSheet` edits a draft and shows a live result count (`useFilterPreviewCount`); applying shows removable chips. Chip labels, price parsing, validation and the mock's matching and sorting live in `utils/searchFilters.ts`.
- **Categories:** `content/categories.ts` holds the category and subcategory taxonomy and photos; live listing counts come from `searchService.catalogCounts`. Category → subcategories → results, with the open category's chip first in the row.
- Listing mutations (favorite, sold, delete) invalidate the feed, search results and catalog counts.

## Profiles

- **My profile** (Profile tab, `screens/profile/ProfileScreen`): header with Edit Profile, stats, and tabs for Listings (Active / Removed / Sold chips), Reviews and Favorites. Each listing card's ⋮ opens the owner options; removed listings offer View Details (`RemovedListing`, with the admin's reason) and Delete. The gear opens Settings.
- **Other users** (`UserProfile`, opened from "View Profile" in the listing details sheet): Message, Active Listings and Reviews (rating breakdown plus review list), and ⋮ → Block User with a confirmation. Blocking hides their listings from the feed and search.
- **Edit Profile** reuses `TextField` and `useForm`; saving updates the cached profile in place. "Change photo" opens the system photo picker and uploads through `profileService.updateAvatar`.
- Shared pieces: `ProfileHeader`, `ProfileSections` (renders the active tab with the header scrolling above it), `SegmentTabs`, `StarRating`, `PopoverMenu`, `ConfirmDialog` (`header` + `buttonLayout="row"` for blocking), `useListingNavigation` (where listing sheets lead from any screen).
- Data comes from `profileService` (`getProfile`, `getListings` by status, `getReviews`, `getFavorites`, `updateProfile`, `updateAvatar`, `blockUser`). Listing changes invalidate every `profile` query.

## Post and edit listings

`CreateListing` (the tab bar's plus button, or Edit Listing in the owner options) runs one screen through four steps plus a review: category → subcategory → photos → item details → review. Editing loads the listing (`useListing`) and opens on the review step, where each row's Edit link jumps back to its step.

- **State and rules** live in `hooks/listing/useListingForm`: the current step, per-step validation (at least one photo; title, condition, price and location; make, model, year and mileage for `CAR_CATEGORY_ID`), the media list, and whether anything changed. Limits and labels are in `content/listing.ts`.
- **Media:** `services/mediaService` wraps `react-native-image-picker` (system photo picker, no library permission prompt on iOS 14+ / Android 13+); `hooks/media/useMediaPicker` turns failures into toasts and ignores cancels. Up to 15 photos and one video of 60 s. Long-press a photo and drag to reorder (`SortablePhotoGrid`, Gesture Handler + Reanimated); the first photo is the cover.
- **Saving:** `useSaveListing` calls `listingService.create` / `update` (multipart: new files as parts, existing media by id, plus `mediaOrder`), caches the result and refreshes every listing list (`useRefreshListings`). Posting shows "Your Listing Is Live!"; editing closes with a toast.
- Closing with unsaved changes asks for confirmation (`ConfirmDialog` with `BoxBadge`). The iOS swipe-down gesture is off for this screen; Android back steps backwards through the flow.
- UI pieces: `components/listingForm` (steps, `StepLayout`, `StepProgress`, media tiles), `ListingPreviewCard` and `DetailRow` (shared with `RemovedListing`), and common `ChoiceChip`, `NoticeBox`, `TextArea`, `FieldLabel` and `TextField`'s `prefix`.
- Native setup: `NSPhotoLibraryUsageDescription` and `NSCameraUsageDescription` in `Info.plist`; Android needs no extra permission for the system picker.

## Messages

- **Inbox** (Messages tab, `screens/messages/MessagesScreen`): one row per chat (who, Buying / Selling, the listing, last message with read ticks, time, unread count), All / Buying / Selling filters and a name-or-listing search. `useChats` filters client-side; pull to refresh.
- **Chat** (`Chat` route, opened by `chatId` from the inbox or by `listingId` from "Message Seller", which finds or starts the buyer's chat): listing card, day dividers (`LabeledDivider`), bubbles with sending / sent / delivered / read states, photo messages, and a composer. A new chat shows a greeting, a safety tip and quick replies. Messages appear immediately and are marked `failed` with "Tap to retry" if sending fails (`useSendMessage`). Opening a chat marks it read.
- **Chat options:** View Profile, Block User (the profile's `BlockUserDialog`; the composer becomes "You blocked … / Unblock") and Delete Chat.
- **Selling:** Mark as sold opens "Who Did You Sell To?" (`MarkSoldSheet`, `useMarkSold`) listing everyone who chatted about the listing, plus "Sold outside Sawi". Picking a buyer shows "Marked As Sold" with Message <name>; their chat shows a notice that a review was requested.
- **Buying:** when a seller marks a listing sold to you, the chat shows a notice and "How Was Your Deal?" (Not now / Rate now / I didn't buy this item). Rate now opens `RateDeal` (stars, optional comment, then thanks). "I didn't buy" puts the listing back on sale and the seller sees why. Sold-to-someone-else and disputed deals show a red notice (`AlertNotice`).
- Data: `chatService` (`getChats`, `getChat`, `openListingChat`, `getMessages`, `sendMessage`, `markRead`, `deleteChat`, `getListingContacts`, `dismissReview`, `declinePurchase`, `submitReview`), `listingService.markSold(listingId, buyerId)` and `profileService.unblockUser`. The mock derives each chat's deal state from who the listing was sold to.

## Settings

Settings live in the Profile tab's stack (`routes/main/ProfileStack`), so the tab bar stays visible as in the design. Pages share `SettingsLayout` (centred title, content, a footer pinned above the tab bar) and `SettingsRow` / `SettingsSection`.

- **Email & Phone** (`useContactForm`): saving sends a code to the new email; `VerifyContact` checks it (`useContactVerification`) and updates the signed-in user. Code entry, validation and the resend cooldown come from `hooks/common/useCodeVerification`, which sign-up and password reset use too.
- **Change Password** (`useChangePasswordForm`): current, new and confirm fields with a live checklist (`passwordRules`).
- **Blocked Users** (`useBlockedUsers`): unblock in place; an empty state when there is no one.
- **Help & Contact Us** opens a mail to `SUPPORT_EMAIL`; **Terms Of Service** and **Privacy Policy** render `content/legal.ts`.
- **Sign Out** and **Delete Account** (password, consequences, then a final confirmation) end the session with `useAccountActions`, which clears the query cache. The session ends only after the confirmation dialog has closed: swapping the navigator under an open iOS modal leaves an invisible modal that blocks every touch.
- Signing out lands on Login; the Onboarding screen is only registered until onboarding is finished.
- Data: `authService` (`changePassword`, `requestContactChange`, `verifyContactChange`, `signOut`, `deleteAccount`) and `profileService.getBlockedUsers`.

## Notifications

`NotificationPrompt` explains what notifications are for, then Allow asks the system (`notificationService`, via `react-native-permissions`: `setup_permissions(['Notifications'])` in the Podfile and `POST_NOTIFICATIONS` on Android). It is not shown at sign-in: following the platform guidelines, `useAskForNotifications` opens it as a modal the first time notifications clearly help, after a first listing goes live or a first chat message is delivered. Either answer is stored in `notificationStore` and the screen is never shown again. Delivering pushes needs the backend and a push provider.

## Navigation rules

- Screens slide in from the right; New Post and Removed Listing slide up from the bottom.
- Root screens that show one thing (`UserProfile`, `Chat`, `RateDeal`, `ListingViewer`, `RemovedListing`, `CreateListing`) have a `getId`, so opening one that is already in the stack brings it forward instead of stacking a copy. "Message Seller" from a listing opened inside its own chat, and "Message" on a profile opened from a chat with that user, pop back to that chat (`useListingNavigation`).
- Jumps to a tab from a pushed screen go through `useOpenTab` (`{ pop: true }`), so back never returns to the screen you left. Another user's profile shows the tab bar with no tab active, as designed (`TabBarView`).
- Terms of Service and Privacy Policy open from sign-up as well as Settings; `SettingsLayout` only reserves tab-bar space inside the tabs.
- Android back closes an open bottom sheet (or steps back inside a multi-step sheet) before leaving the screen, and steps back through the New Post flow.
- Bars pinned to the bottom (tab bar, chat composer) clear Android's gesture bar via `useBottomBarPadding`; on iOS the home indicator overlaps their padding, as designed.

## Android development

The debug app loads the bundle from `localhost:8081`. With Metro on another port, forward it: `adb reverse tcp:8081 tcp:<port>`.

## Identity

| | Value |
|---|---|
| Display name | SAWI |
| iOS bundle id | `com.sawiMarketplaceApp` |
| Android application id | `com.sawiMarketplaceApp` |
# sawi-marketplace-app
