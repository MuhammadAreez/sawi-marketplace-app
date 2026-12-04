import { ImageSourcePropType } from 'react-native';

export type CommentAuthor = {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
};

export type ListingComment = {
  id: string;
  author: CommentAuthor;
  body: string;
  createdAt: string;
  likeCount: number;
  isLiked: boolean;
};

/** A top-level comment with its replies, oldest first. */
export type CommentThread = ListingComment & { replies: ListingComment[] };

export type NewComment = {
  listingId: string;
  body: string;
  /** Set when replying; replies attach to the top-level comment. */
  parentId: string | null;
};
