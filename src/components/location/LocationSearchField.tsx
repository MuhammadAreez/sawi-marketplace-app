import React from 'react';
import { StyleSheet, View } from 'react-native';
import { FilterIcon, SearchSmallIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { SheetTextInput } from '../common';

type Props = { value: string; onChangeText: (value: string) => void };

export function LocationSearchField({ value, onChangeText }: Props) {
  const { colors } = useTheme();

  return (
    <View className="w-full flex-row items-center gap-3 rounded-lg border border-borderTertiary bg-bgTertiary4 p-3">
      <SearchSmallIcon width={17} height={17} />
      <SheetTextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search location"
        placeholderTextColor={colors.TEXT_SECONDARY}
        accessibilityLabel="Search location"
        autoCorrect={false}
        returnKeyType="search"
        className="flex-1 px-0.5 font-outfit text-body2 text-textPrimary"
        style={styles.input}
      />
      <FilterIcon width={24} height={24} color={colors.TEXT_TERTIARY} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: { includeFontPadding: false, paddingVertical: 1 },
});

export default LocationSearchField;
