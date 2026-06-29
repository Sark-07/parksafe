import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { SquareParking } from 'lucide-react-native';
import { useAuthStore } from '@/stores';
import { Colors, FontFamily, FontSize } from '@/constants';
import { useThemeColors } from '@/hooks';

/**
 * Entry/splash redirect screen.
 * Checks auth state and redirects to appropriate flow.
 */
export default function IndexScreen() {
  const { isAuthenticated, isLoading, user, setLoading } = useAuthStore();
  const theme = useThemeColors();

  // On mount, check for a persisted session.
  // Since we don't have SecureStore token persistence yet,
  // immediately mark loading as done so we redirect to login.
  useEffect(() => {
    const bootstrap = async () => {
      // TODO: In the future, check SecureStore for a saved token
      // and restore the session here. For now, just finish loading.
      setLoading(false);
    };
    bootstrap();
  }, []);

  // Still loading — show minimal splash
  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
        <SquareParking size={64} color={Colors.accent.primary} strokeWidth={1.5} />
        <Text style={[styles.title, { color: theme.textPrimary }]}>ParkSafe</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Smart Parking, Safe Parking
        </Text>
      </View>
    );
  }

  // Not authenticated — go to login
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  // Authenticated — route based on role
  if (user?.role === 'PROVIDER') {
    return <Redirect href="/(provider)/(tabs)/dashboard" />;
  }

  return <Redirect href="/(client)/(tabs)/home" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize['3xl'],
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
  },
});
