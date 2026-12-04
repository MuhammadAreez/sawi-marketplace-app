import React from 'react';
import { View } from 'react-native';
import { InfoIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { Text } from './Text';

type Props = { message: string; className?: string };

export function FieldMessage({ message, className }: Props) {
  const { colors } = useTheme();
  return (
    <View
      accessibilityRole="alert"
      className={`flex-row items-center gap-1 ${className ?? ''}`}
    >
      <InfoIcon width={14} height={14} color={colors.ERROR_600} />
      <Text variant="inputData" tone="error" className="flex-shrink">
        {message}
      </Text>
    </View>
  );
}

export default FieldMessage;
