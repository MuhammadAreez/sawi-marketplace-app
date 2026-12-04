import React from 'react';
import { View } from 'react-native';
import { categoryPath } from '../../content/categories';
import { CONDITION_LABEL } from '../../content/listing';
import { ListingForm, ListingStep } from '../../hooks/listing/useListingForm';
import { ListingCondition } from '../../types/listing';
import { formatMediaCount, formatTimeAgo } from '../../utils/format';
import { NoticeBox, Text } from '../common';
import { DetailRow, ListingPreviewCard } from '../listing';
import { StepLayout } from './StepLayout';

const SAFETY_NOTE =
  'Buyers will contact you in chat. Always meet in a public place and never share bank details in advance.';

type Row = { label: string; value: string; step: ListingStep };

/** The listing as buyers will see it, with Post (or, when editing, per-row Edit links). */
type Props = { form: ListingForm; onSubmit: () => void };

export function ReviewStep({ form, onSubmit }: Props) {
  const { values, photos, video, isEditing } = form;
  const areaName = values.areaName.trim();
  const description = values.description.trim();

  const rows: Row[] = [
    {
      label: 'Category',
      value: categoryPath(form.categoryId, form.subcategoryId),
      step: 'category',
    },
    {
      label: isEditing ? 'Photos' : 'Media',
      value: formatMediaCount(photos.length, video ? 1 : 0),
      step: 'photos',
    },
    {
      label: 'Condition',
      value: CONDITION_LABEL[values.condition as ListingCondition] ?? '',
      step: 'details',
    },
    { label: 'Location', value: areaName, step: 'details' },
  ];

  return (
    <StepLayout
      primaryAction={{
        label: isEditing ? 'Post Listing' : 'Post',
        onPress: onSubmit,
        isLoading: form.isSaving,
      }}
      onBack={isEditing ? undefined : form.back}
    >
      {photos[0] ? (
        <View className="px-5">
          <ListingPreviewCard
            cover={photos[0].source}
            photoCount={photos.length}
            title={values.title.trim()}
            price={Number(values.price)}
            meta={
              form.postedAt
                ? `${areaName} · ${formatTimeAgo(form.postedAt)}`
                : undefined
            }
          />
        </View>
      ) : null}
      {description ? (
        <Text variant="body2" className="px-5 pt-3">
          {description}
        </Text>
      ) : null}
      <View className="gap-[5px] px-5 pt-6">
        <View>
          {rows.map((row, index) => (
            <DetailRow
              key={row.label}
              label={row.label}
              value={row.value}
              isLast={index === rows.length - 1}
              onEdit={isEditing ? () => form.goTo(row.step) : undefined}
            />
          ))}
        </View>
        <NoticeBox message={SAFETY_NOTE} />
      </View>
    </StepLayout>
  );
}

export default ReviewStep;
