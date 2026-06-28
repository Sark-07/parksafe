import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useThemeColors } from '@/hooks';
import { FontFamily, FontSize, BorderRadius } from '@/constants';

interface AvatarProps {
  name?: string | null;
  uri?: string | null;
  size?: number;
  style?: ViewStyle;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// Consistent color from name string
function getAvatarColor(name: string): string {
  const colors = [
    '#4ADE80', '#60A5FA', '#FBBF24', '#F472B6',
    '#A78BFA', '#34D399', '#FB923C', '#38BDF8',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function Avatar({ name, uri, size = 40, style }: AvatarProps) {
  const theme = useThemeColors();
  const displayName = name || '?';
  const bgColor = getAvatarColor(displayName);

  const fontSize = size * 0.4;

  // TODO: Add Image support when expo-image is set up
  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bgColor + '20',
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            fontSize,
            color: bgColor,
          },
        ]}
      >
        {getInitials(displayName)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: FontFamily.bold,
  },
});
