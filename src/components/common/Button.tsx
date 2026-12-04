import React from 'react';
import { ActivityIndicator, Pressable, PressableProps } from 'react-native';
import { useRipple, useTheme } from '../../theme';
import { Text, TextTone } from './Text';

type ButtonVariant = 'primary' | 'outline';
type ButtonSize = 'md' | 'lg';

export type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  isLoading?: boolean;
  /** False sizes the button to its label instead of the container. */
  isFullWidth?: boolean;
  className?: string;
};

const CONTAINER: Record<ButtonVariant, string> = {
  primary: 'bg-buttonBg',
  outline: 'border border-textPrimary',
};

const LABEL_TONE: Record<ButtonVariant, TextTone> = {
  primary: 'buttonText',
  outline: 'primary',
};

const DISABLED_CONTAINER = 'bg-bgDisable opacity-[0.64]';

const HEIGHT: Record<ButtonSize, string> = { md: 'h-11', lg: 'h-12' };

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  icon,
  isLoading = false,
  isFullWidth = true,
  disabled,
  className,
  ...props
}: ButtonProps) {
  const { colors } = useTheme();
  const ripple = useRipple();
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      android_ripple={ripple}
      disabled={isDisabled}
      className={`${HEIGHT[size]} ${
        disabled ? DISABLED_CONTAINER : CONTAINER[variant]
      } ${
        isFullWidth ? 'w-full' : ''
      } flex-row items-center justify-center gap-2.5 rounded-lg px-6 active:opacity-80 ${
        className ?? ''
      }`}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          color={
            variant === 'primary' ? colors.BUTTON_TEXT : colors.TEXT_PRIMARY
          }
        />
      ) : (
        <>
          {icon}
          <Text
            variant="button"
            tone={disabled ? 'primary' : LABEL_TONE[variant]}
          >
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}

export default Button;
