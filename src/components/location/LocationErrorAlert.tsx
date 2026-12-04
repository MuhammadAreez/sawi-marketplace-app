import React from 'react';
import { Pressable, View } from 'react-native';
import { AlertIcon } from '../../../assets/icons';
import { LocationErrorReason } from '../../types/location';
import { Text } from '../common';

const COPY: Record<
  LocationErrorReason,
  { title: string; body: string; action: string }
> = {
  denied: {
    title: 'Location Access Is Off',
    body: 'Turn it on in Settings to detect where you are, or pick an area yourself.',
    action: 'Open Settings',
  },
  unavailable: {
    title: 'Couldn’t Find Your Location',
    body: 'Check your connection and try again, or pick an area yourself.',
    action: 'Try Again',
  },
};

type Props = { reason: LocationErrorReason; onAction: () => void };

export function LocationErrorAlert({ reason, onAction }: Props) {
  const copy = COPY[reason];

  return (
    <View
      accessibilityRole="alert"
      className="w-full flex-row items-start gap-2.5 rounded-lg border border-error-600 bg-maroon-20 px-[11.667px] py-[9.667px]"
    >
      <View className="pt-px">
        <AlertIcon width={17} height={17} />
      </View>
      <View className="flex-1 gap-[1.1px]">
        <Text variant="h4">{copy.title}</Text>
        <Text
          variant="body3"
          tone="error"
          className="text-[13px] leading-[18.85px]"
        >
          {copy.body}
        </Text>
        <Pressable
          accessibilityRole="button"
          hitSlop={{ top: 10, bottom: 10 }}
          onPress={onAction}
          className="self-start pt-[4.89px]"
        >
          <Text variant="button">{copy.action}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default LocationErrorAlert;
