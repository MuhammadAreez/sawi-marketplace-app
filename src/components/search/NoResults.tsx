import React from 'react';
import { View } from 'react-native';
import { SearchEmptyIcon } from '../../../assets/icons';
import { IllustrationBadge, Text } from '../common';

/** Dot position measured from the design's no-results illustration. */
const DOT_OFFSET = { left: 4.875, top: 11.245 };

type Props = { title: string; message: string };

/** Empty result state with the crossed-out magnifier. */
export function NoResults({ title, message }: Props) {
  return (
    <View className="items-center gap-2 px-4">
      <IllustrationBadge
        dotOffset={DOT_OFFSET}
        icon={<SearchEmptyIcon width={68.25} height={64.85} />}
      />
      <Text variant="h2" className="text-center">
        {title}
      </Text>
      <Text variant="body2" className="w-[274px] text-center">
        {message}
      </Text>
    </View>
  );
}

export default NoResults;
