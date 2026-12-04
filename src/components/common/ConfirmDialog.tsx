import React from 'react';
import { Pressable, View } from 'react-native';
import { Button } from './Button';
import { Text } from './Text';
import { ThemedModal } from './ThemedModal';

type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  isConfirming?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  /** Backdrop tap and the back button; defaults to `onCancel`. */
  onDismiss?: () => void;
  /** After the dialog has fully closed, e.g. to leave the screen safely. */
  onHidden?: () => void;
  /** Shown above the title, e.g. the avatar of the user being blocked. */
  header?: React.ReactNode;
  /** `row` puts Cancel and the action side by side. */
  buttonLayout?: 'stacked' | 'row';
  /** Tighter padding and button gap, as drawn for flow-exit prompts. */
  isCompact?: boolean;
};

/** Centred confirmation for destructive actions such as deleting. */
export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel = 'Cancel',
  isConfirming = false,
  onConfirm,
  onCancel,
  onDismiss = onCancel,
  onHidden,
  header,
  buttonLayout = 'stacked',
  isCompact = false,
}: Props) {
  const confirmButton = (
    <Button label={confirmLabel} isLoading={isConfirming} onPress={onConfirm} />
  );
  const cancelButton = (
    <Button
      variant="outline"
      label={cancelLabel}
      disabled={isConfirming}
      onPress={onCancel}
    />
  );

  return (
    <ThemedModal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onDismiss}
      onDismiss={onHidden}
    >
      <View className="flex-1 items-center justify-center bg-black/60 px-[31px]">
        <Pressable
          accessibilityLabel="Dismiss"
          onPress={isConfirming ? undefined : onDismiss}
          className="absolute inset-0"
        />
        <View
          accessibilityRole="alert"
          className={`w-full gap-5 rounded-[18px] border border-borderTertiary2 bg-bgSecondary ${
            isCompact ? 'py-5' : 'py-8'
          }`}
        >
          {header ? <View className="items-center">{header}</View> : null}
          <View className="items-center gap-1">
            <Text variant="h2" className="text-center">
              {title}
            </Text>
            <Text variant="body2" className="w-[286px] text-center">
              {message}
            </Text>
          </View>
          {buttonLayout === 'row' ? (
            <View className="flex-row gap-5 px-6">
              <View className="flex-1">{cancelButton}</View>
              <View className="flex-1">{confirmButton}</View>
            </View>
          ) : (
            <View className={`px-6 ${isCompact ? 'gap-3' : 'gap-5'}`}>
              {confirmButton}
              {cancelButton}
            </View>
          )}
        </View>
      </View>
    </ThemedModal>
  );
}

export default ConfirmDialog;
