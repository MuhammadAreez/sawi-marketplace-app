import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { findCategory, findSubcategory } from '../../content/categories';
import {
  CONDITIONS,
  DESCRIPTION_MAX_LENGTH,
  PRICE_MAX_DIGITS,
  TITLE_MAX_LENGTH,
} from '../../content/listing';
import { ListingForm } from '../../hooks/listing/useListingForm';
import { ListingCondition } from '../../types/listing';
import { formatCount } from '../../utils/format';
import {
  ChoiceChip,
  FieldLabel,
  FieldMessage,
  Text,
  TextArea,
  TextField,
} from '../common';
import { StepLayout } from './StepLayout';

type SummaryProps = {
  categoryId: string | null;
  subcategoryId: string | null;
  onChange: () => void;
};

function CategorySummary({
  categoryId,
  subcategoryId,
  onChange,
}: SummaryProps) {
  const category = findCategory(categoryId);
  const subcategory = findSubcategory(subcategoryId);
  const image = subcategory?.image ?? category?.image;

  return (
    <View className="flex-row items-center gap-2.5 rounded-lg border border-borderTertiary bg-bgTertiary4 p-3">
      <View className="h-[34px] w-[34px] overflow-hidden rounded-[10px] border border-borderChip">
        {image ? <Image source={image} className="h-full w-full" /> : null}
      </View>
      <View className="flex-1">
        <Text variant="h4" numberOfLines={1}>
          {category?.name}
        </Text>
        {subcategory ? (
          <Text variant="count" tone="disabled" numberOfLines={1}>
            {subcategory.name}
          </Text>
        ) : null}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Change category"
        hitSlop={14}
        onPress={onChange}
      >
        <Text variant="inputData" tone="tertiary">
          Change
        </Text>
      </Pressable>
    </View>
  );
}

/** Chip widths as drawn in the design. */
const CONDITION_CHIP_WIDTH: Record<ListingCondition, number> = {
  used: 62,
  new: 67,
};

function FieldRow({ children }: { children: React.ReactNode }) {
  return <View className="flex-row items-start gap-3">{children}</View>;
}

function Half({ children }: { children: React.ReactNode }) {
  return <View className="flex-1">{children}</View>;
}

export function DetailsStep({ form }: { form: ListingForm }) {
  const { values, errors, bind, bindDigits } = form;
  const price = bindDigits('price');

  return (
    <StepLayout
      title="Item Details"
      subtitle="Add important details regarding the product."
      primaryAction={{ label: 'Next', onPress: form.next }}
      onBack={form.back}
    >
      <View className="px-5 pt-1.5">
        <CategorySummary
          categoryId={form.categoryId}
          subcategoryId={form.subcategoryId}
          onChange={() => form.goTo('category')}
        />
      </View>
      <View className="gap-3 px-5 pt-3">
        <TextField
          label="Title"
          isRequired
          placeholder={
            form.isCar ? 'e.g. Toyota Corolla 2020' : 'e.g. iPhone 15 Pro 256GB'
          }
          maxLength={TITLE_MAX_LENGTH}
          autoCapitalize="words"
          returnKeyType="next"
          {...bind('title')}
        />
        {form.isCar ? (
          <>
            <FieldRow>
              <Half>
                <TextField
                  label="Make"
                  isRequired
                  placeholder="Toyota"
                  autoCapitalize="words"
                  {...bind('make')}
                />
              </Half>
              <Half>
                <TextField
                  label="Model"
                  isRequired
                  placeholder="Corolla"
                  autoCapitalize="words"
                  {...bind('model')}
                />
              </Half>
            </FieldRow>
            <FieldRow>
              <Half>
                <TextField
                  label="Year"
                  isRequired
                  placeholder="2020"
                  keyboardType="number-pad"
                  maxLength={4}
                  {...bindDigits('year')}
                />
              </Half>
              <Half>
                <TextField
                  label="Mileage (km)"
                  isRequired
                  placeholder="45,000"
                  keyboardType="number-pad"
                  maxLength={PRICE_MAX_DIGITS + 2}
                  {...bindDigits('mileage')}
                  value={
                    values.mileage ? formatCount(Number(values.mileage)) : ''
                  }
                />
              </Half>
            </FieldRow>
          </>
        ) : null}
        <View className="gap-1.5">
          <FieldLabel label="Condition" isRequired />
          <View accessibilityRole="radiogroup" className="flex-row gap-2.5">
            {CONDITIONS.map(({ id, label }) => (
              <ChoiceChip
                key={id}
                label={label}
                width={CONDITION_CHIP_WIDTH[id]}
                isSelected={values.condition === id}
                onPress={() => form.setCondition(id)}
              />
            ))}
          </View>
          {errors.condition ? (
            <FieldMessage message={errors.condition} />
          ) : null}
        </View>
        <FieldRow>
          <Half>
            <TextField
              label="Price"
              isRequired
              prefix="AED"
              placeholder="180"
              keyboardType="number-pad"
              maxLength={PRICE_MAX_DIGITS + 2}
              {...price}
              value={price.value ? formatCount(Number(price.value)) : ''}
            />
          </Half>
          <Half>
            <TextField
              label="Location"
              isRequired
              placeholder="Downtown Dubai"
              autoCapitalize="words"
              {...bind('areaName')}
            />
          </Half>
        </FieldRow>
        <TextArea
          label="Description"
          placeholder="Condition, what's included and why you're selling."
          maxLength={DESCRIPTION_MAX_LENGTH}
          value={values.description}
          onChangeText={bind('description').onChangeText}
        />
      </View>
    </StepLayout>
  );
}

export default DetailsStep;
