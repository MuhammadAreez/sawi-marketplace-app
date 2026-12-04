import {
  FeedPage,
  FeedQuery,
  Listing,
  ListingInput,
  ListingMedia,
} from '../types/listing';
import { ReportPayload } from '../types/report';
import axiosInstance from '../utils/axiosInstance';

export type ListingService = {
  getFeed: (query: FeedQuery) => Promise<FeedPage>;
  getListing: (listingId: string) => Promise<Listing>;
  create: (input: ListingInput) => Promise<Listing>;
  update: (listingId: string, input: ListingInput) => Promise<Listing>;
  setLiked: (listingId: string, liked: boolean) => Promise<void>;
  setFavorite: (listingId: string, favorite: boolean) => Promise<void>;
  report: (report: ReportPayload) => Promise<void>;
  /** `buyerId` is null when it sold outside SAWI; no review is requested then. */
  markSold: (listingId: string, buyerId: string | null) => Promise<void>;
  remove: (listingId: string) => Promise<void>;
};

const MULTIPART = { headers: { 'Content-Type': 'multipart/form-data' } };

/**
 * New files go up as parts; media that is already uploaded is referenced by
 * id. `mediaOrder` keeps the seller's photo order across both kinds.
 */
const toFormData = ({ photos, video, ...fields }: ListingInput) => {
  const form = new FormData();
  const appendMedia = (field: string, media: ListingMedia) => {
    if (media.file) form.append(field, media.file);
    else form.append(`${field}Ids`, media.id);
  };
  form.append('data', JSON.stringify(fields));
  form.append('mediaOrder', JSON.stringify(photos.map(photo => photo.id)));
  photos.forEach(photo => appendMedia('photos', photo));
  if (video) appendMedia('video', video);
  return form;
};

export const listingApiService: ListingService = {
  getFeed: async ({ categoryId, areaId, cursor }) =>
    (
      await axiosInstance.get<FeedPage>('/feed', {
        params: { categoryId, areaId, cursor },
      })
    ).data,
  getListing: async listingId =>
    (await axiosInstance.get<Listing>(`/listings/${listingId}`)).data,
  create: async input =>
    (
      await axiosInstance.post<Listing>(
        '/listings',
        toFormData(input),
        MULTIPART,
      )
    ).data,
  update: async (listingId, input) =>
    (
      await axiosInstance.put<Listing>(
        `/listings/${listingId}`,
        toFormData(input),
        MULTIPART,
      )
    ).data,
  setLiked: async (listingId, liked) => {
    if (liked) await axiosInstance.put(`/listings/${listingId}/like`);
    else await axiosInstance.delete(`/listings/${listingId}/like`);
  },
  setFavorite: async (listingId, favorite) => {
    if (favorite) await axiosInstance.put(`/listings/${listingId}/favorite`);
    else await axiosInstance.delete(`/listings/${listingId}/favorite`);
  },
  report: async ({ targetId, reasonId }) => {
    await axiosInstance.post(`/listings/${targetId}/reports`, { reasonId });
  },
  markSold: async (listingId, buyerId) => {
    await axiosInstance.post(`/listings/${listingId}/sold`, { buyerId });
  },
  remove: async listingId => {
    await axiosInstance.delete(`/listings/${listingId}`);
  },
};
