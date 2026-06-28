import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { useThemeColors } from '@/hooks';
import { BorderRadius, Spacing } from '@/constants';

interface CardProps extends TouchableOpacityProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: keyof typeof Spacing | number;
  style?: ViewStyle;
  pressable?: boolean;
}

export function Card({
  children,
  variant = 'default',
  padding = 'base',
  style,
  pressable = false,
  onPress,
  ...props
}: CardProps) {
  const theme = useThemeColors();

  const paddingValue = typeof padding === 'number' ? padding : Spacing[padding];

  const cardStyle: ViewStyle[] = [
    styles.base,
    { padding: paddingValue },
    getVariantStyle(variant, theme),
    style,
  ].filter(Boolean) as ViewStyle[];

  if (pressable || onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={cardStyle}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

function getVariantStyle(variant: string, theme: any): ViewStyle {
  switch (variant) {
    case 'elevated':
      return {
        backgroundColor: theme.bgSecondary,
        shadowColor: theme.cardShadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 4,
      };
    case 'outlined':
      return {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.border,
      };
    default:
      return {
        backgroundColor: theme.bgSecondary,
      };
  }
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
});
