import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CloseIcon } from '../../../assets/icons';
import { CONDITIONS } from '../../content/listing';
import { DEFAULT_FILTERS, SORT_OPTIONS } from '../../content/search';
import { useFilterPreviewCount } from '../../hooks/search/useSearchFilters';
import { useTheme } from '../../theme';
import { ListingCondition } from '../../types/listing';
import { SearchCriteria, SearchFilters } from '../../types/search';
import { isPriceRangeValid, parsePrice } from '../../utils/searchFilters';
import {
  BottomSheet,
  Button,
  ChoiceChip,
  CircleButton,
  Radio,
  SheetTextInput,
  Text,
} from '../common';

type Props = {
  /** Text and category the results are narrowed to, for the live count. */
  baseCriteria: Omit<SearchCriteria, 'filters'>;
  filters: SearchFilters;
  onApply: (filters: SearchFilters) => void;
  onDismiss: () => void;
};

const priceText = (value: number | null) =>
  value === null ? '' : String(value);

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View className="gap-2.5">
      <Text variant="eyebrow" tone="disabled">
        {title}
      </Text>
      {children}
    </View>
  );
}

function PriceInput({
  placeholder,
  value,
  onChangeText,
}: {
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
}) {
  const { colors } = useTheme();
  return (
    <SheetTextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.TEXT_SECONDARY}
      accessibilityLabel={`${placeholder} price`}
      keyboardType="number-pad"
      returnKeyType="done"
      maxLength={9}
      className="h-11 flex-1 rounded-lg border border-borderTertiary bg-fieldBg px-3 font-outfit text-body3 text-textContrast"
      style={styles.input}
    />
  );
}

export function FiltersSheet({
  baseCriteria,
  filters,
  onApply,
  onDismiss,
}: Props) {
  const [draft, setDraft] = useState(filters);
  const [minText, setMinText] = useState(priceText(filters.minPrice));
  const [maxText, setMaxText] = useState(priceText(filters.maxPrice));

  const isValid = isPriceRangeValid(draft);
  const preview = useFilterPreviewCount(
    { ...baseCriteria, filters: draft },
    isValid,
  );

  const changeMin = (value: string) => {
    setMinText(value);
    setDraft(current => ({ ...current, minPrice: parsePrice(value) }));
  };
  const changeMax = (value: string) => {
    setMaxText(value);
    setDraft(current => ({ ...current, maxPrice: parsePrice(value) }));
  };
  const toggleCondition = (condition: ListingCondition) =>
    setDraft(current => ({
      ...current,
      condition: current.condition === condition ? null : condition,
    }));
  const reset = () => {
    setDraft(DEFAULT_FILTERS);
    setMinText('');
    setMaxText('');
  };

  const showLabel =
    preview.count === undefined
      ? 'Show Results'
      : `Show ${preview.count} ${preview.count === 1 ? 'Result' : 'Results'}`;

  return (
    <BottomSheet onDismiss={onDismiss}>
      <View className="flex-row items-center justify-between">
        <Text variant="h3">Filters</Text>
        <CircleButton
          accessibilityLabel="Close"
          surface="plain"
          onPress={onDismiss}
        >
          <CloseIcon width={20} height={20} />
        </CircleButton>
      </View>
      <Section title="Price Range (AED)">
        <View className="flex-row items-center gap-1.5">
          <PriceInput
            placeholder="Min"
            value={minText}
            onChangeText={changeMin}
          />
          <Text variant="body1" tone="muted">
            —
          </Text>
          <PriceInput
            placeholder="Max"
            value={maxText}
            onChangeText={changeMax}
          />
        </View>
        {isValid ? null : (
          <Text variant="inputData" tone="errorSoft" accessibilityRole="alert">
            Max price must be more than min price.
          </Text>
        )}
      </Section>
      <Section title="Condition">
        <View className="flex-row gap-2.5">
          {CONDITIONS.map(({ id, label }) => (
            <ChoiceChip
              key={id}
              label={label}
              role="checkbox"
              isSelected={draft.condition === id}
              onPress={() => toggleCondition(id)}
            />
          ))}
        </View>
      </Section>
      <View>
        <Text variant="eyebrow" tone="disabled">
          Sort By
        </Text>
        <View accessibilityRole="radiogroup" className="pt-2.5">
          {SORT_OPTIONS.map(option => {
            const isChecked = draft.sort === option.id;
            return (
              <Pressable
                key={option.id}
                accessibilityRole="radio"
                accessibilityState={{ checked: isChecked }}
                onPress={() =>
                  setDraft(current => ({ ...current, sort: option.id }))
                }
                className="flex-row items-center gap-2.5 py-2.5"
              >
                <Radio checked={isChecked} tone="accent" />
                <Text variant="inputTag">{option.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      <View className="flex-row gap-3 pt-3.5">
        <View className="w-[121px]">
          <Button variant="outline" label="Reset" onPress={reset} />
        </View>
        <View className="flex-1">
          <Button
            label={showLabel}
            disabled={!isValid}
            isLoading={isValid && preview.isCounting}
            onPress={() => onApply(draft)}
          />
        </View>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  input: { includeFontPadding: false },
});

export default FiltersSheet;
