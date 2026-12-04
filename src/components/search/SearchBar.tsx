import React, { forwardRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { FilterIcon, SearchSmallIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  onSubmit?: () => void;
  /** Shows the filter button when given. */
  onFilters?: () => void;
  hasActiveFilters?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
};

export const SearchBar = forwardRef<TextInput, Props>(
  (
    {
      value,
      onChangeText,
      onSubmit,
      onFilters,
      hasActiveFilters = false,
      autoFocus,
      placeholder = 'Search for anything...',
    },
    ref,
  ) => {
    const { colors } = useTheme();

    return (
      <View className="mx-4 flex-row items-center gap-3 rounded-lg border border-borderTertiary bg-bgTertiary4 p-3">
        <SearchSmallIcon width={17} height={17} />
        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          autoFocus={autoFocus}
          placeholder={placeholder}
          placeholderTextColor={colors.TEXT_SECONDARY}
          accessibilityLabel="Search"
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          clearButtonMode="while-editing"
          className="flex-1 px-0.5 font-outfit text-body2 text-textPrimary"
          style={styles.input}
        />
        {onFilters ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Filters"
            accessibilityState={{ selected: hasActiveFilters }}
            hitSlop={10}
            onPress={onFilters}
          >
            <FilterIcon width={24} height={24} color={colors.TEXT_TERTIARY} />
            {hasActiveFilters ? (
              <View className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-textTertiary" />
            ) : null}
          </Pressable>
        ) : null}
      </View>
    );
  },
);

SearchBar.displayName = 'SearchBar';

const styles = StyleSheet.create({
  input: { includeFontPadding: false, paddingVertical: 1 },
});

export default SearchBar;
