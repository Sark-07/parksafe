import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  TouchableOpacityProps,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useThemeColors } from '@/hooks';
import { Colors, FontFamily, FontSize, BorderRadius, Layout, Spacing } from '@/constants';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  haptic?: boolean;
}

export function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  haptic = true,
  disabled,
  onPress,
  style,
  ...props
}: ButtonProps) {
  const theme = useThemeColors();

  const handlePress = (e: any) => {
    if (haptic) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress?.(e);
  };

  const containerStyles: ViewStyle[] = [
    styles.base,
    sizeStyles[size],
    getVariantStyle(variant, theme),
    fullWidth && styles.fullWidth,
    (disabled || loading) && styles.disabled,
    style as ViewStyle,
  ].filter(Boolean) as ViewStyle[];

  const textStyles: TextStyle[] = [
    styles.text,
    textSizeStyles[size],
    getTextVariantStyle(variant, theme),
    (disabled || loading) && styles.disabledText,
  ].filter(Boolean) as TextStyle[];

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      onPress={handlePress}
      style={containerStyles}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#000000' : Colors.accent.primary}
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && icon}
          <Text style={textStyles}>{title}</Text>
          {icon && iconPosition === 'right' && icon}
        </>
      )}
    </TouchableOpacity>
  );
}

function getVariantStyle(variant: ButtonVariant, theme: any): ViewStyle {
  switch (variant) {
    case 'primary':
      return { backgroundColor: Colors.accent.primary };
    case 'secondary':
      return { backgroundColor: theme.bgTertiary };
    case 'outline':
      return { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: theme.border };
    case 'ghost':
      return { backgroundColor: 'transparent' };
    case 'danger':
      return { backgroundColor: Colors.semantic.danger };
    default:
      return { backgroundColor: Colors.accent.primary };
  }
}

function getTextVariantStyle(variant: ButtonVariant, theme: any): TextStyle {
  switch (variant) {
    case 'primary':
      return { color: '#000000' };
    case 'secondary':
      return { color: theme.textPrimary };
    case 'outline':
      return { color: theme.textPrimary };
    case 'ghost':
      return { color: Colors.accent.primary };
    case 'danger':
      return { color: '#FFFFFF' };
    default:
      return { color: '#000000' };
  }
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontFamily: FontFamily.semiBold,
  },
  disabledText: {
    opacity: 0.7,
  },
});

const sizeStyles: Record<ButtonSize, ViewStyle> = {
  sm: { height: 36, paddingHorizontal: Spacing.md },
  md: { height: Layout.buttonHeight, paddingHorizontal: Spacing.xl },
  lg: { height: 56, paddingHorizontal: Spacing['2xl'] },
};

const textSizeStyles: Record<ButtonSize, TextStyle> = {
  sm: { fontSize: FontSize.sm },
  md: { fontSize: FontSize.base },
  lg: { fontSize: FontSize.md },
};
