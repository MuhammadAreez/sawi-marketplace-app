import React from 'react';
import { View } from 'react-native';
import { useBottomBarPadding } from '../../hooks/common/useBottomBarPadding';
import { Button, Text } from '../common';

const BOTTOM_PADDING = 16;

type Props = {
  name: string;
  isUnblocking: boolean;
  onUnblock: () => void;
};

/** Replaces the composer while the other person is blocked. */
export function BlockedBar({ name, isUnblocking, onUnblock }: Props) {
  const paddingBottom = useBottomBarPadding(BOTTOM_PADDING);
  return (
    <View
      style={{ paddingBottom }}
      className="flex-row items-center justify-between border-t-[0.667px] border-borderTertiary2 bg-bgSecondary px-4 pt-[16.667px]"
    >
      <Text variant="body2" className="flex-shrink">{`You blocked ${name}${
        name.endsWith('.') ? '' : '.'
      }`}</Text>
      <Button
        variant="outline"
        label="Unblock"
        isFullWidth={false}
        isLoading={isUnblocking}
        onPress={onUnblock}
        className="w-[118px] px-0"
      />
    </View>
  );
}

export default BlockedBar;
