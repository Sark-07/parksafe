import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle } from 'react-native';
import { useThemeColors } from '@/hooks';
import { BorderRadius } from '@/constants';

interface SkeletonProps {
  width: number | string;
  height: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function Skeleton({
  width,
  height,
  borderRadius = BorderRadius.sm,
  style,
}: SkeletonProps) {
  const theme = useThemeColors();
  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [pulseAnim]);

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: theme.skeleton,
          opacity: pulseAnim,
        },
        style,
      ]}
    />
  );
}

/** Pre-built skeleton for a card-like layout */
export function CardSkeleton({ style }: { style?: ViewStyle }) {
  return (
    <View style={[skeletonStyles.card, style]}>
      <Skeleton width="100%" height={120} borderRadius={BorderRadius.lg} />
      <View style={skeletonStyles.cardContent}>
        <Skeleton width="70%" height={16} />
        <Skeleton width="50%" height={14} />
        <Skeleton width="30%" height={14} />
      </View>
    </View>
  );
}

/** Pre-built skeleton for a list item */
export function ListItemSkeleton({ style }: { style?: ViewStyle }) {
  return (
    <View style={[skeletonStyles.listItem, style]}>
      <Skeleton width={48} height={48} borderRadius={24} />
      <View style={skeletonStyles.listItemContent}>
        <Skeleton width="60%" height={16} />
        <Skeleton width="40%" height={14} />
      </View>
    </View>
  );
}

const skeletonStyles = StyleSheet.create({
  card: {
    gap: 12,
    padding: 12,
  },
  cardContent: {
    gap: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
  },
  listItemContent: {
    flex: 1,
    gap: 8,
  },
});
