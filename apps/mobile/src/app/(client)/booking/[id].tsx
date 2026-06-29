import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { ArrowLeft, CheckCircle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { Button, Card, Badge, Divider } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
} from '@/constants';

export default function BookingScreen() {
  const theme = useThemeColors();
  const { id } = useLocalSearchParams<{ id: string }>();

  const isNew = id === 'new';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
      <View style={styles.header}>
        <ArrowLeft
          size={24}
          color={theme.textPrimary}
          strokeWidth={2}
          onPress={() => router.back()}
        />
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          {isNew ? 'Confirm Booking' : 'Booking Details'}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.body}>
        {isNew ? (
          <>
            <Card variant="elevated">
              <View style={styles.confirmSection}>
                <CheckCircle size={48} color={Colors.accent.primary} strokeWidth={1.5} />
                <Text style={[styles.confirmTitle, { color: theme.textPrimary }]}>
                  Ready to book
                </Text>
                <Text style={[styles.confirmSub, { color: theme.textSecondary }]}>
                  Review your booking details before payment
                </Text>
              </View>
            </Card>

            <Card variant="outlined" style={styles.detailCard}>
              <DetailRow label="Plot" value="Park Street Central" theme={theme} />
              <Divider />
              <DetailRow label="Slot" value="A3 (Car)" theme={theme} />
              <Divider />
              <DetailRow label="Duration" value="1 hour" theme={theme} />
              <Divider />
              <DetailRow label="Base Price" value={`${'\u20B9'}60/hr`} theme={theme} />
              <Divider />
              <DetailRow label="Surge" value="1.2x" theme={theme} />
              <Divider />
              <DetailRow label="Total" value={`${'\u20B9'}72`} theme={theme} bold />
            </Card>

            <Button
              title={`Pay ${'\u20B9'}72`}
              onPress={() => {
                // TODO: Razorpay integration
                router.replace('/(client)/(tabs)/bookings');
              }}
              fullWidth
            />
          </>
        ) : (
          <Card variant="elevated" style={styles.detailCard}>
            <View style={styles.bookingInfo}>
              <Badge label="Active" variant="success" dot />
              <Text style={[styles.bookingId, { color: theme.textTertiary }]}>
                #{id?.slice(0, 8)}
              </Text>
            </View>
            <Text style={[styles.plotTitle, { color: theme.textPrimary }]}>
              Booking Details
            </Text>
            <Text style={[styles.plotSub, { color: theme.textSecondary }]}>
              Full booking details will be shown here
            </Text>
          </Card>
        )}
      </View>
    </SafeAreaView>
  );
}

function DetailRow({ label, value, theme, bold }: any) {
  return (
    <View style={styles.detailRow}>
      <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>{label}</Text>
      <Text style={[styles.detailValue, { color: theme.textPrimary }, bold && styles.detailBold]}>
        {value}
      </Text>
    </View>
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
    flex: 1,
    padding: Layout.screenPadding,
    gap: Spacing.lg,
  },
  confirmSection: {
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
  },
  confirmTitle: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xl,
  },
  confirmSub: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    textAlign: 'center',
  },
  detailCard: {
    padding: 0,
    overflow: 'hidden',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
  },
  detailLabel: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
  },
  detailValue: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
  },
  detailBold: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.md,
    color: Colors.accent.primary,
  },
  bookingInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.base,
  },
  bookingId: {
    fontFamily: FontFamily.mono,
    fontSize: FontSize.sm,
  },
  plotTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
    paddingHorizontal: Spacing.base,
  },
  plotSub: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.base,
  },
});
