import { useColorScheme as _useColorScheme } from 'react-native';
import { Colors, type ColorScheme } from '@/constants';

type ThemeColorValues = typeof Colors.dark | typeof Colors.light;

/**
 * Returns the current theme colors based on the device's color scheme.
 * Falls back to dark mode if system preference is unavailable.
 */
export function useThemeColors(): ThemeColorValues {
  const scheme = _useColorScheme();
  return scheme === 'light' ? Colors.light : Colors.dark;
}

/**
 * Returns the current color scheme ('light' or 'dark').
 */
export function useColorScheme(): ColorScheme {
  const scheme = _useColorScheme();
  return scheme === 'light' ? 'light' : 'dark';
}
