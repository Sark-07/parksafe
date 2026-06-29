import { Stack } from 'expo-router';
import { useThemeColors } from '@/hooks';

export default function ClientLayout() {
  const theme = useThemeColors();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.bgPrimary },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="plot/[id]"
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="parking-map/[id]"
        options={{ animation: 'slide_from_bottom', presentation: 'modal' }}
      />
      <Stack.Screen
        name="booking/[id]"
        options={{ animation: 'slide_from_right' }}
      />
    </Stack>
  );
}
