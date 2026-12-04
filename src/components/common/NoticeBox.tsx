import React from 'react';
import { View } from 'react-native';
import { ShieldCheckIcon } from '../../../assets/icons';
import { Text } from './Text';

type Props = {
  message: string;
  /** Defaults to the shield used for safety tips. */
  icon?: React.ReactNode;
  /** A denser fill for updates about the deal rather than general tips. */
  isEmphasized?: boolean;
};

/** Gold-outlined note with an icon, e.g. photo advice or deal updates. */
export function NoticeBox({ message, icon, isEmphasized = false }: Props) {
  return (
    <View
      className={`flex-row items-start gap-2.5 rounded-xl border border-noticeBorder p-3 ${
        isEmphasized ? 'bg-noticeBgStrong' : 'bg-noticeBg'
      }`}
    >
      <View className="h-[19px] justify-center">
        {icon ?? <ShieldCheckIcon width={18} height={18} />}
      </View>
      <Text variant="body2" tone="tertiary" className="flex-1">
        {message}
      </Text>
    </View>
  );
}

export default NoticeBox;
