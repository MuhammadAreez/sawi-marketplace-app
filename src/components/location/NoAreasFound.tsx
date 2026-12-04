import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useTheme } from '../../theme';
import { Text } from '../common';

const STROKE = 2.77585;

function NoResultsIllustration() {
  const { colors } = useTheme();
  const accent = colors.BRAND_SECONDARY;

  return (
    <Svg width={65} height={62} viewBox="0 0 65 62" fill="none">
      <Circle cx={27.8409} cy={33.5469} r={27.8409} fill={colors.BRAND} />
      <Path
        d="M36.9904 29.6002L26.9282 19.5854"
        stroke={accent}
        strokeWidth={STROKE}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M36.8952 19.728L26.833 29.7427"
        stroke={accent}
        strokeWidth={STROKE}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M31.8454 47.8061C44.6635 47.8061 55.0546 37.415 55.0546 24.5969C55.0546 11.7788 44.6635 1.3877 31.8454 1.3877C19.0273 1.3877 8.63623 11.7788 8.63623 24.5969C8.63623 37.415 19.0273 47.8061 31.8454 47.8061Z"
        stroke={accent}
        strokeWidth={STROKE}
      />
      <Path
        d="M63.1499 55.9023L48.7271 41.4795"
        stroke={accent}
        strokeWidth={STROKE}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function NoAreasFound() {
  return (
    <View className="w-full items-center py-[26px]">
      <View className="w-[304px] items-center gap-2">
        <NoResultsIllustration />
        <View className="items-center gap-1">
          <Text variant="h2">No Areas Found</Text>
          <Text variant="body2" className="w-[232px] text-center">
            Check the spelling or try a nearby area or emirate.
          </Text>
        </View>
      </View>
    </View>
  );
}

export default NoAreasFound;
