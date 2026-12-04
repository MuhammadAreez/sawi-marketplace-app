import React from 'react';
import {
  StyleSheet,
  Text as RNText,
  TextProps as RNTextProps,
} from 'react-native';
import { typography, TypographyVariant } from '../../theme/typography';

const TONES = {
  primary: 'text-textPrimary',
  accent: 'text-textAccent',
  secondary: 'text-textSecondary',
  tertiary: 'text-textTertiary',
  brandSecondary: 'text-brandSecondary',
  disabled: 'text-textDisable',
  muted: 'text-textMuted',
  chip: 'text-chipText',
  contrast: 'text-textContrast',
  white: 'text-white',
  gold: 'text-gold',
  overlayMuted: 'text-neutral-500',
  star: 'text-star',
  navInactive: 'text-navDisabled',
  buttonText: 'text-buttonText',
  error: 'text-error-600',
  errorSoft: 'text-error-500',
  faint: 'text-placeholder',
  soft: 'text-textSoft',
  inverse: 'text-bgSecondary',
  bubbleMeta: 'text-bubbleMeta',
  reading: 'text-textReading',
} as const;

export type TextTone = keyof typeof TONES;

export type TextProps = RNTextProps & {
  variant?: TypographyVariant;
  tone?: TextTone;
  className?: string;
};

/**
 * Color goes through `tone`, never a `text-*` color class: two color classes
 * on one element resolve by stylesheet order, not by the order written.
 * Android's `includeFontPadding` adds phantom space from the font's
 * ascent/descent metrics, so it is disabled for every Text in the app.
 */
export function Text({
  variant = 'body2',
  tone = 'primary',
  className,
  style,
  ...props
}: TextProps) {
  return (
    <RNText
      {...props}
      className={`${TONES[tone]} ${typography[variant]} ${className ?? ''}`}
      style={[styles.noFontPadding, style]}
    />
  );
}

const styles = StyleSheet.create({
  noFontPadding: { includeFontPadding: false },
});

export default Text;
