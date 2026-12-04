import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { GalleryIcon, SendIcon } from '../../../assets/icons';
import { useBottomBarPadding } from '../../hooks/common/useBottomBarPadding';
import { useTheme } from '../../theme';

const MAX_LENGTH = 1000;
const BOTTOM_PADDING = 12;

type Props = {
  onSend: (text: string) => void;
  onAddPhoto: () => void;
  isPickingPhoto: boolean;
};

export function ChatComposer({ onSend, onAddPhoto, isPickingPhoto }: Props) {
  const { colors } = useTheme();
  const [text, setText] = useState('');
  const paddingBottom = useBottomBarPadding(BOTTOM_PADDING);
  const canSend = text.trim().length > 0;

  const send = () => {
    if (!canSend) return;
    onSend(text);
    setText('');
  };

  return (
    <View
      style={{ paddingBottom }}
      className="flex-row items-end gap-2.5 border-t-[0.667px] border-borderTertiary2 bg-bgSecondary px-3.5 pt-[12.667px]"
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Send a photo"
        accessibilityState={{ busy: isPickingPhoto }}
        disabled={isPickingPhoto}
        onPress={onAddPhoto}
        className="h-[42px] w-[42px] items-center justify-center rounded-full border border-borderTertiary2 bg-bgTertiary active:opacity-70"
      >
        {isPickingPhoto ? (
          <ActivityIndicator color={colors.TEXT_PRIMARY} />
        ) : (
          <GalleryIcon width={18} height={18} />
        )}
      </Pressable>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Message…"
        placeholderTextColor={colors.PLACEHOLDER}
        accessibilityLabel="Message"
        multiline
        maxLength={MAX_LENGTH}
        className="max-h-[110px] min-h-[42px] flex-1 rounded-xl border border-borderTertiary2 bg-bgTertiary px-[16.667px] font-outfit text-body2 text-textPrimary"
        style={styles.input}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Send"
        accessibilityState={{ disabled: !canSend }}
        disabled={!canSend}
        onPress={send}
        className="h-[42px] w-[42px] items-center justify-center rounded-full bg-bgBrand active:opacity-80"
      >
        <SendIcon width={18} height={18} color={colors.BUTTON_TEXT} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { includeFontPadding: false, paddingTop: 12, paddingBottom: 12 },
});

export default ChatComposer;
