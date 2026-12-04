import { vars } from 'nativewind';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import {
  darkPalette,
  lightPalette,
  RIPPLE,
  Scheme,
  SEMANTIC,
  SemanticToken,
} from './colors';

export type { ColorToken, Palette, Scheme } from './colors';
export { darkPalette, lightPalette } from './colors';
export { typography } from './typography';
export type { TypographyVariant } from './typography';

const toVars = (scheme: Scheme) =>
  vars(
    Object.fromEntries(
      (Object.keys(SEMANTIC[scheme]) as SemanticToken[]).map(key => [
        `--${key}`,
        SEMANTIC[scheme][key],
      ]),
    ),
  );

export const themeVars = {
  light: toVars('light'),
  dark: toVars('dark'),
};

export const useScheme = (): Scheme => {
  const mode = useThemeStore(s => s.mode);
  const device = useColorScheme();
  if (mode === 'system') return device === 'dark' ? 'dark' : 'light';
  return mode;
};

export const useTheme = () => {
  const scheme = useScheme();
  return { scheme, colors: scheme === 'dark' ? darkPalette : lightPalette };
};

/**
 * Bounded ripples use `foreground` so they clip to the rounded outline without
 * `overflow: 'hidden'`, which would also clip shadows.
 */
export const useRipple = (opts?: { borderless?: boolean }) => {
  const { scheme } = useTheme();
  const borderless = opts?.borderless ?? false;
  return { color: RIPPLE[scheme], borderless, foreground: !borderless };
};
