import React from 'react';
import { View } from 'react-native';
import { AlertIcon } from '../../../assets/icons';
import { Text } from './Text';

/** Red-outlined warning, e.g. a listing taken down or a sale that fell through. */
export function AlertNotice({ message }: { message: string }) {
  return (
    <View
      accessibilityRole="alert"
      className="flex-row items-start gap-2.5 rounded-lg border border-error-600 bg-maroon-20 px-[12.667px] py-[10.667px]"
    >
      <View className="pt-px">
        <AlertIcon width={17} height={17} />
      </View>
      <Text variant="notice" tone="error" className="flex-1">
        {message}
      </Text>
    </View>
  );
}

export default AlertNotice;
