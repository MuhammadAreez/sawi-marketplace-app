import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '../../theme';
import { Text } from './Text';

/** A hairline that tapers to a point at its outer end. */
const TAPER_PATH = 'M0 0.5L99.5 0A0.5 0.5 0 0 1 99.5 1Z';

function TaperedLine({ isMirrored }: { isMirrored: boolean }) {
  const { colors } = useTheme();
  return (
    <Svg
      width="100%"
      height={1}
      viewBox="0 0 100 1"
      preserveAspectRatio="none"
      style={isMirrored ? styles.mirrored : undefined}
    >
      <Path d={TAPER_PATH} fill={colors.TEXT_PRIMARY} />
    </Svg>
  );
}

type Props = {
  label: string;
  /** Fixed line length; without it the lines fill the row. */
  lineWidth?: number;
};

/** Centered label between two tapered lines, e.g. "Or" or a chat date. */
export function LabeledDivider({ label, lineWidth }: Props) {
  const lineStyle = lineWidth ? { width: lineWidth } : styles.fill;
  return (
    <View className="flex-row items-center gap-3">
      <View style={lineStyle}>
        <TaperedLine isMirrored={false} />
      </View>
      <Text variant="body3" className="text-center leading-[20.76px]">
        {label}
      </Text>
      <View style={lineStyle}>
        <TaperedLine isMirrored />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  mirrored: { transform: [{ scaleX: -1 }] },
});

export default LabeledDivider;
