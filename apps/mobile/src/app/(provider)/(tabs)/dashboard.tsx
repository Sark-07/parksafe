import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {
  TrendingUp, Car, Bike, Calendar, Clock, IndianRupee,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { useAuthStore } from '@/stores';
import { Card, Badge, Divider } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

// Demo data
const stats = {
  todayEarnings: 1240,
  todayBookings: 8,
  activeBookings: 3,
  occupancy: 67,
};

const recentBookings = [
  { id: '1', user: 'Aarav M.', slot: 'A2', type: 'CAR', time: '2:30 PM', amount: 120, status: 'ACTIVE' },
  { id: '2', user: 'Sneha R.', slot: 'B5', type: 'BIKE', time: '1:45 PM', amount: 40, status: 'ACTIVE' },
  { id: '3', user: 'Rahul K.', slot: 'A1', type: 'CAR', time: '12:00 PM', amount: 180, status: 'COMPLETED' },
];

export default function DashboardScreen() {
  const theme = useThemeColors();
  const { user } = useAuthStore();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.textSecondary }]}>
              Good afternoon
            </Text>
            <Text style={[styles.name, { color: theme.textPrimary }]}>
              {user?.name || 'Provider'}
            </Text>
          </View>
          <Badge label="Active" variant="success" dot />
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatCard
            icon={<IndianRupee size={20} color={Colors.accent.primary} strokeWidth={2} />}
            label="Today's Earnings"
            value={`\u20B9${stats.todayEarnings}`}
            trend="+18%"
            theme={theme}
          />
          <StatCard
            icon={<Calendar size={20} color={Colors.semantic.info} strokeWidth={2} />}
            label="Bookings Today"
            value={String(stats.todayBookings)}
            trend="+3"
            theme={theme}
          />
          <StatCard
            icon={<Clock size={20} color={Colors.semantic.warning} strokeWidth={2} />}
            label="Active Now"
            value={String(stats.activeBookings)}
            theme={theme}
          />
          <StatCard
            icon={<TrendingUp size={20} color={Colors.semantic.success} strokeWidth={2} />}
            label="Occupancy"
            value={`${stats.occupancy}%`}
            theme={theme}
          />
        </View>

        {/* Recent Bookings */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
            Recent Activity
          </Text>
        </View>

        <Card variant="default" padding={0}>
          {recentBookings.map((booking, index) => {
            const VehicleIcon = booking.type === 'CAR' ? Car : Bike;
            return (
              <View key={booking.id}>
                {index > 0 && <Divider />}
                <View style={styles.bookingRow}>
                  <View style={[styles.iconBg, { backgroundColor: Colors.accent.primary + '12' }]}>
                    <VehicleIcon size={18} color={Colors.accent.primary} strokeWidth={2} />
                  </View>
                  <View style={styles.bookingInfo}>
                    <Text style={[styles.bookingUser, { color: theme.textPrimary }]}>
                      {booking.user}
                    </Text>
                    <Text style={[styles.bookingSub, { color: theme.textTertiary }]}>
                      Slot {booking.slot} · {booking.time}
                    </Text>
                  </View>
                  <View style={styles.bookingRight}>
                    <Text style={[styles.bookingAmount, { color: theme.textPrimary }]}>
                      {'\u20B9'}{booking.amount}
                    </Text>
                    <Badge
                      label={booking.status === 'ACTIVE' ? 'Active' : 'Done'}
                      variant={booking.status === 'ACTIVE' ? 'success' : 'default'}
                      size="sm"
                    />
                  </View>
                </View>
              </View>
            );
          })}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ icon, label, value, trend, theme }: any) {
  return (
    <Card variant="outlined" style={styles.statCard}>
      <View style={styles.statHeader}>
        {icon}
        {trend && (
          <Text style={[styles.trend, { color: Colors.semantic.success }]}>{trend}</Text>
        )}
      </View>
      <Text style={[styles.statValue, { color: theme.textPrimary }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.textTertiary }]}>{label}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    paddingBottom: Spacing['3xl'],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPadding,
    paddingVertical: Spacing.md,
  },
  greeting: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
  },
  name: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xl,
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Layout.screenPadding,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statCard: {
    width: '47%',
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  statValue: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xl,
  },
  statLabel: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
  },
  trend: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.xs,
  },
  sectionHeader: {
    paddingHorizontal: Layout.screenPadding,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
  },
  bookingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
    gap: Spacing.md,
  },
  iconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingInfo: {
    flex: 1,
  },
  bookingUser: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
  },
  bookingSub: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    marginTop: 1,
  },
  bookingRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  bookingAmount: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
  },
});
