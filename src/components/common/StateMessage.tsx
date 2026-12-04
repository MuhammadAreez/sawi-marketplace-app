import React from 'react';
import { View } from 'react-native';
import { Button } from './Button';
import { Text } from './Text';

type Props = {
  badge: React.ReactNode;
  title: string;
  body: string;
  actionLabel: string;
  onAction: () => void;
  /** Keeps the button to the message width instead of the full screen. */
  isActionInset?: boolean;
};

/** Full-area empty / error message with a single call to action. */
export function StateMessage({
  badge,
  title,
  body,
  actionLabel,
  onAction,
  isActionInset = false,
}: Props) {
  return (
    <View className="w-full items-center gap-11">
      <View className="w-[304px] items-center gap-2">
        {badge}
        <Text variant="h2" className="text-center">
          {title}
        </Text>
        <Text variant="body2" className="w-[290px] text-center">
          {body}
        </Text>
      </View>
      <View className={isActionInset ? 'w-[304px]' : 'w-full'}>
        <Button label={actionLabel} onPress={onAction} />
      </View>
    </View>
  );
}

export default StateMessage;
