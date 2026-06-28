import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useThemeColors } from '@/hooks';
import { Colors, FontFamily, FontSize, BorderRadius, Spacing } from '@/constants';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  style?: ViewStyle;
}

const variantColors: Record<BadgeVariant, { bg: string; text: string; dot: string }> = {
  default: { bg: '#333333', text: '#A3A3A3', dot: '#737373' },
  success: { bg: 'rgba(74, 222, 128, 0.15)', text: Colors.accent.primary, dot: Colors.accent.primary },
  warning: { bg: 'rgba(251, 191, 36, 0.15)', text: Colors.semantic.warning, dot: Colors.semantic.warning },
  danger: { bg: 'rgba(239, 68, 68, 0.15)', text: Colors.semantic.danger, dot: Colors.semantic.danger },
  info: { bg: 'rgba(96, 165, 250, 0.15)', text: Colors.semantic.info, dot: Colors.semantic.info },
};

export function Badge({ label, variant = 'default', size = 'sm', dot = false, style }: BadgeProps) {
  const colors = variantColors[variant];

  return (
    <View
      style={[
        styles.container,
        size === 'md' ? styles.containerMd : styles.containerSm,
        { backgroundColor: colors.bg },
        style,
      ]}
    >
      {dot && (
        <View
          style={[
            styles.dot,
            { backgroundColor: colors.dot },
          ]}
        />
      )}
      <Text
        style={[
          styles.text,
          size === 'md' ? styles.textMd : styles.textSm,
          { color: colors.text },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

/**
 * Notification count badge (circular)
 */
export function CountBadge({ count, style }: { count: number; style?: ViewStyle }) {
  if (count <= 0) return null;

  return (
    <View style={[styles.countBadge, style]}>
      <Text style={styles.countText}>
        {count > 99 ? '99+' : count}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
  },
  containerSm: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  containerMd: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontFamily: FontFamily.medium,
  },
  textSm: {
    fontSize: FontSize.xs,
  },
  textMd: {
    fontSize: FontSize.sm,
  },
  countBadge: {
    backgroundColor: Colors.semantic.danger,
    borderRadius: BorderRadius.full,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  countText: {
    color: '#FFFFFF',
    fontFamily: FontFamily.bold,
    fontSize: 10,
  },
});
