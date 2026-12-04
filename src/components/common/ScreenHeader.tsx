import React from 'react';
import { View } from 'react-native';
import { ChevronLeftIcon, CloseIcon } from '../../../assets/icons';
import { CircleButton } from './CircleButton';
import { Text } from './Text';

type Props = {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  /** `close` for screens presented over the flow, such as previews. */
  backIcon?: 'back' | 'close';
  /** `center` puts the title in the middle of the bar. */
  align?: 'start' | 'center';
  /** Round button on the right, e.g. settings or more options. */
  trailing?: React.ReactNode;
  /** 20pt side padding instead of 16, as on flow screens like Rate Your Deal. */
  isWide?: boolean;
};

/** Top bar: optional back button, title and a trailing button. */
export function ScreenHeader({
  title,
  subtitle,
  onBack,
  backIcon = 'back',
  align = 'start',
  trailing,
  isWide = false,
}: Props) {
  const isCentered = align === 'center';

  return (
    <View className={`gap-1 ${isWide ? 'px-5' : 'px-4'}`}>
      <View className="min-h-[38px] flex-row items-center gap-[11px]">
        {onBack ? (
          <CircleButton
            accessibilityLabel={backIcon === 'close' ? 'Close' : 'Back'}
            surface="plain"
            onPress={onBack}
          >
            {backIcon === 'close' ? (
              <CloseIcon width={20} height={20} />
            ) : (
              <ChevronLeftIcon width={16} height={16} />
            )}
          </CircleButton>
        ) : null}
        {title ? (
          <View
            pointerEvents="none"
            className={
              isCentered ? 'absolute inset-x-0 items-center' : 'flex-shrink'
            }
          >
            <Text variant="h2" numberOfLines={1}>
              {title}
            </Text>
          </View>
        ) : null}
        {trailing ? <View className="ml-auto">{trailing}</View> : null}
      </View>
      {subtitle ? <Text variant="body1">{subtitle}</Text> : null}
    </View>
  );
}

export default ScreenHeader;
