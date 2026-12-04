import { images } from '../../assets/images';
import { CommentAuthor, CommentThread, ListingComment } from '../types/comment';
import { CommentService } from './commentApiService';
import { hoursAgo, mockDelay, MOCK_USER_ID } from './mockUtils';

const author = (id: string, name: string): CommentAuthor => ({
  id,
  name,
  avatar: images.avatarPlaceholder,
});

const sara = author('user-sara', 'Sara M.');
const omar = author('user-omar', 'Omar H.');
const lina = author('user-lina', 'Lina T.');
const noor = author('user-noor', 'Noor S.');
const ahmed: CommentAuthor = {
  id: 'seller-ahmed',
  name: 'Ahmed K.',
  avatar: images.avatarAhmed,
};
const me: CommentAuthor = {
  id: MOCK_USER_ID,
  name: 'You',
  avatar: images.avatarMe,
};

let nextId = 1;

const comment = (
  by: CommentAuthor,
  body: string,
  ageHours: number,
  likeCount = 0,
): ListingComment => ({
  id: `comment-${nextId++}`,
  author: by,
  body,
  createdAt: hoursAgo(ageHours),
  likeCount,
  isLiked: false,
});

const threads: Record<string, CommentThread[]> = {
  'listing-clock': [
    {
      ...comment(sara, 'Does the dial still chime?', 2, 3),
      replies: [
        {
          ...comment(
            ahmed,
            'Yes, it chimes every hour and keeps good time.',
            1,
            3,
          ),
          isLiked: true,
        },
      ],
    },
    {
      ...comment(
        omar,
        'Beautiful piece. Is the price fixed or negotiable?',
        5,
        3,
      ),
      replies: [
        comment(ahmed, 'Open to reasonable offers, message me.', 4, 1),
        comment(omar, 'Sent you a message.', 4),
      ],
    },
    {
      ...comment(lina, 'Where exactly in Downtown can I see it?', 24, 3),
      replies: [],
    },
  ],
  'listing-telephone': [
    {
      ...comment(noor, 'Does the rotary dial still work?', 3, 2),
      replies: [comment(me, 'It does, fully restored.', 2, 1)],
    },
    { ...comment(me, 'Collection only, no delivery.', 1), replies: [] },
  ],
  'listing-coat': [
    {
      ...comment(sara, 'What are the chest measurements?', 20, 1),
      replies: [],
    },
  ],
};

const findComment = (commentId: string) => {
  for (const listingThreads of Object.values(threads)) {
    for (const thread of listingThreads) {
      if (thread.id === commentId) return thread;
      const reply = thread.replies.find(r => r.id === commentId);
      if (reply) return reply;
    }
  }
  return undefined;
};

/** Total comments and replies, so the feed's count stays in step. */
export const mockCommentCount = (listingId: string) =>
  (threads[listingId] ?? []).reduce(
    (total, thread) => total + 1 + thread.replies.length,
    0,
  );

export const commentMockService: CommentService = {
  getThreads: async listingId => {
    await mockDelay();
    return (threads[listingId] ?? []).map(thread => ({
      ...thread,
      replies: thread.replies.map(reply => ({ ...reply })),
    }));
  },
  add: async ({ listingId, body, parentId }) => {
    await mockDelay();
    const created = comment(me, body, 0);
    const listingThreads = (threads[listingId] ??= []);
    const parent = listingThreads.find(thread => thread.id === parentId);
    if (parent) parent.replies.push(created);
    else listingThreads.unshift({ ...created, replies: [] });
    return created;
  },
  remove: async commentId => {
    await mockDelay();
    for (const listingId of Object.keys(threads)) {
      threads[listingId] = threads[listingId]
        .filter(thread => thread.id !== commentId)
        .map(thread => ({
          ...thread,
          replies: thread.replies.filter(reply => reply.id !== commentId),
        }));
    }
  },
  setLiked: async (commentId, liked) => {
    await mockDelay();
    const target = findComment(commentId);
    if (!target || target.isLiked === liked) return;
    target.isLiked = liked;
    target.likeCount += liked ? 1 : -1;
  },
  report: async () => {
    await mockDelay();
  },
};
