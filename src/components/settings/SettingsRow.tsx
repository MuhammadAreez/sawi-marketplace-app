import React from 'react';
import { Pressable, View } from 'react-native';
import { SvgProps } from 'react-native-svg';
import { ChevronRightIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { Text } from '../common';

type Props = {
  label: string;
  Icon: React.ComponentType<SvgProps>;
  /** Shown in gold before the chevron, e.g. the account email or a count. */
  value?: string;
  onPress: () => void;
  /** Red, for actions that can't be undone. */
  isDestructive?: boolean;
  hasChevron?: boolean;
};

export function SettingsRow({
  label,
  Icon,
  value,
  onPress,
  isDestructive = false,
  hasChevron = true,
}: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={value ? `${label}, ${value}` : label}
      onPress={onPress}
      className="flex-row items-center gap-3.5 border-b border-borderTertiary2 py-3 active:opacity-70"
    >
      <View
        className={`h-9 w-9 items-center justify-center border ${
          isDestructive
            ? 'rounded-[11px] border-error-600 bg-errorTint'
            : 'rounded-lg border-borderTertiary2 bg-bgTertiary3'
        }`}
      >
        <Icon
          width={18}
          height={18}
          color={isDestructive ? colors.ERROR_600 : colors.TEXT_PRIMARY}
        />
      </View>
      <Text
        variant="h4"
        tone={isDestructive ? 'error' : 'primary'}
        className="flex-1"
      >
        {label}
      </Text>
      {value ? (
        <Text
          variant="body2"
          tone="tertiary"
          numberOfLines={1}
          className="max-w-[55%] pr-0.5"
        >
          {value}
        </Text>
      ) : null}
      {hasChevron ? (
        <ChevronRightIcon width={16} height={16} color={colors.TEXT_PRIMARY} />
      ) : null}
    </Pressable>
  );
}

export default SettingsRow;
