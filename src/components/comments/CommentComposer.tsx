import React, { ComponentRef, forwardRef } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { images } from '../../../assets/images';
import { SendIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { SheetTextInput } from '../common';

const MAX_LENGTH = 500;

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  onSend: () => void;
  isSending: boolean;
  placeholder: string;
};

export type ComposerInput = ComponentRef<typeof SheetTextInput>;

export const CommentComposer = forwardRef<ComposerInput, Props>(
  ({ value, onChangeText, onSend, isSending, placeholder }, ref) => {
    const { colors } = useTheme();
    const canSend = value.trim().length > 0 && !isSending;

    return (
      <View className="flex-row items-center gap-2.5 border-t-[0.667px] border-borderTertiary2 bg-bgSecondary px-3.5 pb-3 pt-[12.667px]">
        <Image
          source={images.avatarMe}
          className="h-[42px] w-[42px] rounded-full border border-borderTertiary2"
        />
        <SheetTextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.PLACEHOLDER}
          accessibilityLabel="Comment"
          maxLength={MAX_LENGTH}
          returnKeyType="send"
          submitBehavior="submit"
          onSubmitEditing={canSend ? onSend : undefined}
          className="h-[42px] flex-1 rounded-xl border border-borderTertiary2 bg-bgTertiary px-[16.667px] font-outfit text-body2 text-textPrimary"
          style={styles.input}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Post comment"
          accessibilityState={{ disabled: !canSend, busy: isSending }}
          disabled={!canSend}
          onPress={onSend}
          className="h-[42px] w-[42px] items-center justify-center rounded-full bg-bgBrand active:opacity-80"
        >
          {isSending ? (
            <ActivityIndicator color={colors.BUTTON_TEXT} />
          ) : (
            <SendIcon width={18} height={18} color={colors.BUTTON_TEXT} />
          )}
        </Pressable>
      </View>
    );
  },
);

CommentComposer.displayName = 'CommentComposer';

const styles = StyleSheet.create({
  input: { includeFontPadding: false },
});

export default CommentComposer;
