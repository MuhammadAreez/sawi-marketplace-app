import { CommentThread, ListingComment, NewComment } from '../types/comment';
import { ReportPayload } from '../types/report';
import axiosInstance from '../utils/axiosInstance';

export type CommentService = {
  getThreads: (listingId: string) => Promise<CommentThread[]>;
  add: (comment: NewComment) => Promise<ListingComment>;
  remove: (commentId: string) => Promise<void>;
  setLiked: (commentId: string, liked: boolean) => Promise<void>;
  report: (report: ReportPayload) => Promise<void>;
};

export const commentApiService: CommentService = {
  getThreads: async listingId =>
    (
      await axiosInstance.get<CommentThread[]>(
        `/listings/${listingId}/comments`,
      )
    ).data,
  add: async ({ listingId, body, parentId }) =>
    (
      await axiosInstance.post<ListingComment>(
        `/listings/${listingId}/comments`,
        { body, parentId },
      )
    ).data,
  remove: async commentId => {
    await axiosInstance.delete(`/comments/${commentId}`);
  },
  setLiked: async (commentId, liked) => {
    if (liked) await axiosInstance.put(`/comments/${commentId}/like`);
    else await axiosInstance.delete(`/comments/${commentId}/like`);
  },
  report: async ({ targetId, reasonId }) => {
    await axiosInstance.post(`/comments/${targetId}/reports`, { reasonId });
  },
};
