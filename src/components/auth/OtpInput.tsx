import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { OTP_LENGTH } from '../../utils/validation';
import { Text } from '../common';

const BOX_WIDTH = 61.83;
const BOX_HEIGHT = 69;
const BOX_RADIUS = 16.13;

type Props = {
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
};

export function OtpInput({ value, onChange, hasError = false }: Props) {
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);
  const activeIndex = Math.min(value.length, OTP_LENGTH - 1);

  const borderFor = (index: number) => {
    if (hasError) return 'border-error-600';
    if (isFocused && index === activeIndex) return 'border-borderBrand';
    return 'border-borderPrimary';
  };

  return (
    <Pressable
      accessibilityLabel="Verification code"
      onPress={() => inputRef.current?.focus()}
      className="w-full flex-row justify-between"
    >
      {Array.from({ length: OTP_LENGTH }, (_, index) => (
        <View
          key={index}
          style={styles.box}
          className={`items-center justify-center border ${borderFor(index)}`}
        >
          <Text variant="h2">{value[index] ?? ''}</Text>
        </View>
      ))}
      <TextInput
        ref={inputRef}
        value={value}
        selection={{ start: value.length, end: value.length }}
        onChangeText={text =>
          onChange(text.replace(/\D/g, '').slice(0, OTP_LENGTH))
        }
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        maxLength={OTP_LENGTH}
        caretHidden
        style={styles.hiddenInput}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { width: BOX_WIDTH, height: BOX_HEIGHT, borderRadius: BOX_RADIUS },
  hiddenInput: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: 0,
  },
});

export default OtpInput;
