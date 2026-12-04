import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { useTheme } from '../../theme';
import { FieldLabel } from './FieldLabel';
import { Text } from './Text';

type Props = Omit<TextInputProps, 'multiline' | 'maxLength'> & {
  label: string;
  value: string;
  maxLength: number;
};

/** Multi-line input with a character counter in the bottom corner. */
export function TextArea({ label, value, maxLength, ...inputProps }: Props) {
  const { colors } = useTheme();

  return (
    <View className="w-full gap-2">
      <FieldLabel label={label} />
      <View className="h-48 rounded-lg border border-borderTertiary bg-bgPrimary p-3">
        <TextInput
          accessibilityLabel={label}
          multiline
          value={value}
          maxLength={maxLength}
          placeholderTextColor={colors.TEXT_SECONDARY}
          textAlignVertical="top"
          className="flex-1 font-outfit text-body3 text-textContrast"
          style={styles.input}
          {...inputProps}
        />
        <Text variant="inputData" tone="secondary" className="text-right">
          {`${value.length}/${maxLength}`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { includeFontPadding: false, paddingTop: 0, paddingBottom: 0 },
});

export default TextArea;
