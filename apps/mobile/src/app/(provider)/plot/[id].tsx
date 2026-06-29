import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { ArrowLeft, Car, Bike, Star, MapPin } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { Card, Badge } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
} from '@/constants';

export default function ProviderPlotDetailScreen() {
  const theme = useThemeColors();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
      <View style={styles.header}>
        <ArrowLeft
          size={24}
          color={theme.textPrimary}
          strokeWidth={2}
          onPress={() => router.back()}
        />
        <Text style={[styles.title, { color: theme.textPrimary }]}>Plot Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.body}>
        <Card variant="elevated">
          <View style={styles.plotInfo}>
            <View style={styles.plotHeader}>
              <MapPin size={20} color={Colors.accent.primary} strokeWidth={2} />
              <Text style={[styles.plotName, { color: theme.textPrimary }]}>
                Managed Plot #{id}
              </Text>
            </View>
            <Badge label="Active" variant="success" dot />
          </View>
          <Text style={[styles.plotSub, { color: theme.textSecondary }]}>
            Full plot management (slot editing, pricing, analytics) coming soon
          </Text>
        </Card>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPadding,
    paddingVertical: Spacing.md,
  },
  title: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
  },
  body: {
    padding: Layout.screenPadding,
  },
  plotInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  plotHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  plotName: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
  },
  plotSub: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
  },
});
