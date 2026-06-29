/**
 * ParkSafe Color System
 * Neutral & Premium palette with Light + Dark mode support
 */

const accent = {
  primary: '#4ADE80',     // Available slots, success, CTA
  pressed: '#22C55E',     // Pressed state
  light: '#BBF7D0',       // Light accent backgrounds
  dark: '#166534',        // Dark accent for text on light bg
};

const semantic = {
  success: '#4ADE80',       // Positive trends, completed
  successLight: '#BBF7D0',
  warning: '#FBBF24',     // Expiring, surge pricing
  warningLight: '#FEF3C7',
  danger: '#EF4444',      // Occupied, errors, cancel
  dangerLight: '#FEE2E2',
  info: '#60A5FA',        // Selected slot, info badges
  infoLight: '#DBEAFE',
};

export const Colors = {
  accent,
  semantic,

  dark: {
    // Backgrounds
    bgPrimary: '#0F0F0F',
    bgSecondary: '#1A1A1A',
    bgTertiary: '#262626',
    surface: '#2D2D2D',

    // Text
    textPrimary: '#F5F5F5',
    textSecondary: '#A3A3A3',
    textTertiary: '#737373',

    // Borders
    border: '#333333',
    divider: '#1F1F1F',

    // Tab bar
    tabBarBg: '#0F0F0F',
    tabBarBorder: '#1F1F1F',
    tabIconDefault: '#737373',
    tabIconSelected: accent.primary,

    // Slots
    slotAvailable: accent.primary,
    slotOccupied: semantic.danger,
    slotReserved: semantic.warning,
    slotMaintenance: '#525252',
    slotSelected: semantic.info,

    // Misc
    skeleton: '#262626',
    overlay: 'rgba(0, 0, 0, 0.7)',
    cardShadow: 'rgba(0, 0, 0, 0.3)',
  },

  light: {
    // Backgrounds
    bgPrimary: '#FAFAFA',
    bgSecondary: '#FFFFFF',
    bgTertiary: '#F5F5F5',
    surface: '#FFFFFF',

    // Text
    textPrimary: '#171717',
    textSecondary: '#525252',
    textTertiary: '#A3A3A3',

    // Borders
    border: '#E5E5E5',
    divider: '#F0F0F0',

    // Tab bar
    tabBarBg: '#FFFFFF',
    tabBarBorder: '#E5E5E5',
    tabIconDefault: '#A3A3A3',
    tabIconSelected: '#22C55E',

    // Slots
    slotAvailable: accent.primary,
    slotOccupied: semantic.danger,
    slotReserved: semantic.warning,
    slotMaintenance: '#D4D4D4',
    slotSelected: semantic.info,

    // Misc
    skeleton: '#E5E5E5',
    overlay: 'rgba(0, 0, 0, 0.5)',
    cardShadow: 'rgba(0, 0, 0, 0.08)',
  },
} as const;

export type ThemeColors = typeof Colors.dark;
export type ColorScheme = 'light' | 'dark';
