import React, { forwardRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { EyeIcon, EyeOffIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { FieldLabel } from './FieldLabel';
import { FieldMessage } from './FieldMessage';
import { Text } from './Text';

export type TextFieldProps = Omit<TextInputProps, 'secureTextEntry'> & {
  label: string;
  icon?: React.ReactNode;
  /** Fixed text before the value, such as a currency. */
  prefix?: string;
  error?: string;
  isPassword?: boolean;
  isRequired?: boolean;
};

const ICON_SIZE = 18;

/** Masked hint the designs use for password fields. */
export const PASSWORD_PLACEHOLDER = '*******************';

export const TextField = forwardRef<TextInput, TextFieldProps>(
  (
    {
      label,
      icon,
      prefix,
      error,
      isPassword = false,
      isRequired = false,
      ...inputProps
    },
    ref,
  ) => {
    const { colors } = useTheme();
    const [isHidden, setIsHidden] = useState(isPassword);
    const ToggleIcon = isHidden ? EyeOffIcon : EyeIcon;

    return (
      <View className="w-full gap-1.5">
        <FieldLabel label={label} isRequired={isRequired} />
        <View
          className={`h-11 flex-row items-center gap-2 rounded-lg border bg-bgPrimary px-3 ${
            error ? 'border-error-600' : 'border-borderTertiary'
          }`}
        >
          {icon ? <View style={styles.icon}>{icon}</View> : null}
          {prefix ? (
            <Text variant="inputData" tone="contrast" className="-mr-1">
              {prefix}
            </Text>
          ) : null}
          <TextInput
            ref={ref}
            accessibilityLabel={label}
            placeholderTextColor={colors.TEXT_SECONDARY}
            secureTextEntry={isHidden}
            className="flex-1 font-outfit text-body3 text-textContrast"
            style={styles.input}
            {...inputProps}
          />
          {isPassword ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={isHidden ? 'Show password' : 'Hide password'}
              hitSlop={12}
              onPress={() => setIsHidden(hidden => !hidden)}
              style={styles.icon}
            >
              <ToggleIcon width={ICON_SIZE} height={ICON_SIZE} />
            </Pressable>
          ) : null}
        </View>
        {error ? <FieldMessage message={error} /> : null}
      </View>
    );
  },
);

TextField.displayName = 'TextField';

const styles = StyleSheet.create({
  icon: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: { includeFontPadding: false, paddingVertical: 0, height: '100%' },
});

export default TextField;
