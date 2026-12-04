import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { CloseIcon, WarningIcon } from '../../../assets/icons';
import { ReportReason } from '../../types/report';
import { BottomSheet } from './BottomSheet';
import { Button } from './Button';
import { Radio } from './Radio';
import { SheetRow } from './SheetRow';
import { Text } from './Text';

type Props = {
  title: string;
  reasons: ReportReason[];
  isSubmitting: boolean;
  onSubmit: (reasonId: string) => void;
  onDismiss: () => void;
  /** Shows a close button beside the title. */
  isClosable?: boolean;
  /** Cancel shares the row equally with Submit instead of fitting its label. */
  isCancelWide?: boolean;
};

/** Pick one reason and submit; submitting with none selected explains why. */
export function ReportSheet({
  title,
  reasons,
  isSubmitting,
  onSubmit,
  onDismiss,
  isClosable = false,
  isCancelWide = false,
}: Props) {
  const [reasonId, setReasonId] = useState<string | null>(null);
  const [isMissingReason, setIsMissingReason] = useState(false);

  const pick = (id: string) => {
    setReasonId(id);
    setIsMissingReason(false);
  };

  const submit = () => {
    if (reasonId) onSubmit(reasonId);
    else setIsMissingReason(true);
  };

  return (
    <BottomSheet onDismiss={onDismiss}>
      <View className="flex-row items-center justify-between">
        <Text variant="h3">{title}</Text>
        {isClosable ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close"
            hitSlop={13}
            onPress={onDismiss}
            className="px-1.5 py-px"
          >
            <CloseIcon width={18} height={18} />
          </Pressable>
        ) : null}
      </View>
      {isMissingReason ? (
        <View accessibilityRole="alert" className="flex-row items-center gap-2">
          <WarningIcon width={24} height={24} />
          <Text variant="body2" tone="errorSoft">
            Please select a reason to continue
          </Text>
        </View>
      ) : null}
      <View accessibilityRole="radiogroup">
        {reasons.map((reason, index) => {
          const isChecked = reason.id === reasonId;
          return (
            <SheetRow
              key={reason.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: isChecked }}
              isLast={index === reasons.length - 1}
              onPress={() => pick(reason.id)}
            >
              <Text variant="body1">{reason.label}</Text>
              <Radio checked={isChecked} tone="accent" />
            </SheetRow>
          );
        })}
      </View>
      <View className="flex-row gap-3 pt-3.5">
        <View className={isCancelWide ? 'flex-1' : undefined}>
          <Button
            variant="outline"
            label="Cancel"
            isFullWidth={isCancelWide}
            onPress={onDismiss}
          />
        </View>
        <View className="flex-1">
          <Button
            label="Submit"
            isLoading={isSubmitting}
            disabled={isMissingReason}
            onPress={submit}
          />
        </View>
      </View>
    </BottomSheet>
  );
}

export default ReportSheet;
