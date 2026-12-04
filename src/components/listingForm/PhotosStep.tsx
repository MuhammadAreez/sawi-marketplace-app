import React from 'react';
import { View } from 'react-native';
import { AddIcon, GalleryIcon } from '../../../assets/icons';
import { MAX_PHOTOS, MAX_VIDEOS } from '../../content/listing';
import { ListingForm } from '../../hooks/listing/useListingForm';
import { useTheme } from '../../theme';
import {
  Button,
  FieldMessage,
  IllustrationBadge,
  NoticeBox,
  Text,
} from '../common';
import { AddMediaTile, VideoTile } from './MediaTile';
import { SortablePhotoGrid } from './SortablePhotoGrid';
import { StepLayout } from './StepLayout';
import { useTileSize } from './useTileSize';

const PHOTO_TIP =
  'Listings with 8+ clear photos get noticed more. Avoid photos with personal info like plates or documents.';

function EmptyPhotos({ form }: { form: ListingForm }) {
  const { colors } = useTheme();

  return (
    <View className="gap-3.5 px-5 pt-3">
      <View className="items-center rounded-[20px] border border-dashed border-borderPrimary px-[34px] py-7">
        <View className="w-full items-center gap-[18px]">
          <View className="w-full items-center gap-3">
            <IllustrationBadge
              size={50}
              dotSize={38.576}
              dotOffset={{ left: 1.16, top: 9.88 }}
              icon={
                <GalleryIcon
                  width={50}
                  height={50}
                  color={colors.TEXT_ACCENT}
                />
              }
            />
            <View className="items-center gap-0.5">
              <Text variant="h3" className="text-center">
                Add Your First Photo
              </Text>
              <Text variant="body2" className="text-center">
                The first photo becomes your cover in the feed.
              </Text>
            </View>
          </View>
          <Button
            label="Upload"
            icon={<AddIcon width={20} height={20} color={colors.BUTTON_TEXT} />}
            isLoading={form.isPicking}
            onPress={form.addPhotos}
          />
        </View>
      </View>
      <NoticeBox message={PHOTO_TIP} />
      {form.photoError ? <FieldMessage message={form.photoError} /> : null}
    </View>
  );
}

function PhotoGrid({ form }: { form: ListingForm }) {
  const size = useTileSize();
  const { photos, video } = form;

  const trailing = [
    video
      ? {
          key: 'video',
          tile: (
            <VideoTile
              durationSeconds={video.durationSeconds}
              onRemove={form.removeVideo}
            />
          ),
        }
      : null,
    photos.length < MAX_PHOTOS
      ? {
          key: 'add-photo',
          tile: (
            <AddMediaTile
              kind="photo"
              isDisabled={form.isPicking}
              onPress={form.addPhotos}
            />
          ),
        }
      : null,
    video
      ? null
      : {
          key: 'add-video',
          tile: (
            <AddMediaTile
              kind="video"
              isDisabled={form.isPicking}
              onPress={form.addVideo}
            />
          ),
        },
  ].filter(item => item !== null);

  return (
    <View className="gap-3 px-5 pt-3">
      <View className="flex-row items-center justify-between">
        <Text variant="body2">
          {photos.length}
          <Text variant="body2" tone="disabled">
            {` of ${MAX_PHOTOS} photos`}
          </Text>
        </Text>
        <Text variant="body2" tone="disabled">
          {`${video ? 1 : 0} of ${MAX_VIDEOS} video`}
        </Text>
      </View>
      <SortablePhotoGrid
        photos={photos}
        size={size}
        trailing={trailing}
        onReorder={form.reorderPhotos}
        onRemove={form.removePhoto}
      />
    </View>
  );
}

export function PhotosStep({ form }: { form: ListingForm }) {
  const hasPhotos = form.photos.length > 0;

  return (
    <StepLayout
      title="Add Photos"
      subtitle={
        hasPhotos
          ? 'Drag to reorder. The first photo is your cover.'
          : `Portrait photos work best — they fill the full screen in the feed. Add up to ${MAX_PHOTOS} photos and ${MAX_VIDEOS} video.`
      }
      primaryAction={{ label: 'Next', onPress: form.next }}
      onBack={form.back}
    >
      {hasPhotos ? <PhotoGrid form={form} /> : <EmptyPhotos form={form} />}
    </StepLayout>
  );
}

export default PhotosStep;
