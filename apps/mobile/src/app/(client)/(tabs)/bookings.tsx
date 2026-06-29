import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Calendar, Clock, Car, Bike } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { Card, Badge, Divider } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

type TabFilter = 'active' | 'upcoming' | 'past';

const demoBookings = [
  {
    id: '1',
    plotName: 'Park Street Central',
    slotLabel: 'A3',
    startTime: new Date(Date.now() + 1800000).toISOString(),
    endTime: new Date(Date.now() + 5400000).toISOString(),
    status: 'ACTIVE',
    totalAmount: 120,
    vehicleType: 'FOUR_WHEELER',
  },
  {
    id: '2',
    plotName: 'Salt Lake IT Hub',
    slotLabel: 'B7',
    startTime: new Date(Date.now() - 86400000).toISOString(),
    endTime: new Date(Date.now() - 82800000).toISOString(),
    status: 'COMPLETED',
    totalAmount: 80,
    vehicleType: 'TWO_WHEELER',
  },
];

export default function BookingsScreen() {
  const theme = useThemeColors();
  const [activeTab, setActiveTab] = useState<TabFilter>('active');

  const filteredBookings = demoBookings.filter((b) => {
    if (activeTab === 'active') return b.status === 'ACTIVE';
    if (activeTab === 'past') return b.status === 'COMPLETED' || b.status === 'CANCELLED';
    return b.status === 'PENDING';
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          My Bookings
        </Text>
      </View>

      <View style={[styles.tabs, { backgroundColor: theme.bgSecondary, borderColor: theme.border }]}>
        {(['active', 'upcoming', 'past'] as TabFilter[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tab,
              activeTab === tab && {
                backgroundColor: Colors.accent.primary + '15',
                borderColor: Colors.accent.primary,
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color: activeTab === tab ? Colors.accent.primary : theme.textSecondary,
                },
              ]}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredBookings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookingCard booking={item} theme={theme} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Calendar size={48} color={theme.textTertiary} strokeWidth={1.2} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No {activeTab} bookings
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function BookingCard({ booking, theme }: { booking: any; theme: any }) {
  const statusConfig = {
    ACTIVE: { label: 'Active', variant: 'success' as const },
    PENDING: { label: 'Pending', variant: 'warning' as const },
    COMPLETED: { label: 'Completed', variant: 'info' as const },
    CANCELLED: { label: 'Cancelled', variant: 'danger' as const },
    EXPIRED: { label: 'Expired', variant: 'default' as const },
  };

  const status = statusConfig[booking.status as keyof typeof statusConfig] || statusConfig.ACTIVE;
  const VehicleIcon = booking.vehicleType === 'FOUR_WHEELER' ? Car : Bike;

  const startDate = new Date(booking.startTime);
  const timeStr = startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateStr = startDate.toLocaleDateString([], { day: 'numeric', month: 'short' });

  return (
    <Card
      variant="elevated"
      pressable
      onPress={() => router.push(`/(client)/booking/${booking.id}`)}
      style={styles.bookingCard}
    >
      <View style={styles.cardTop}>
        <View style={styles.cardLeft}>
          <Text style={[styles.plotName, { color: theme.textPrimary }]}>
            {booking.plotName}
          </Text>
          <View style={styles.slotRow}>
            <VehicleIcon size={14} color={theme.textTertiary} strokeWidth={2} />
            <Text style={[styles.slotInfo, { color: theme.textSecondary }]}>
              Slot {booking.slotLabel}
            </Text>
          </View>
        </View>
        <Badge label={status.label} variant={status.variant} dot size="sm" />
      </View>

      <Divider style={{ marginVertical: Spacing.md }} />

      <View style={styles.cardBottom}>
        <View style={styles.timeInfo}>
          <Clock size={16} color={theme.textTertiary} strokeWidth={2} />
          <Text style={[styles.timeText, { color: theme.textSecondary }]}>
            {dateStr} · {timeStr}
          </Text>
        </View>
        <Text style={[styles.amount, { color: Colors.accent.primary }]}>
          {'\u20B9'}{booking.totalAmount}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: Layout.screenPadding,
    paddingVertical: Spacing.md,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xl,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: Layout.screenPadding,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    padding: 3,
    marginBottom: Spacing.base,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tabText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  list: {
    paddingHorizontal: Layout.screenPadding,
    gap: Spacing.md,
    paddingBottom: Spacing['2xl'],
  },
  bookingCard: {
    padding: Spacing.base,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardLeft: { flex: 1, marginRight: Spacing.sm },
  plotName: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    marginBottom: 4,
  },
  slotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  slotInfo: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  timeText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
  },
  amount: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.md,
  },
  empty: {
    alignItems: 'center',
    paddingTop: Spacing['5xl'],
    gap: Spacing.md,
  },
  emptyText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
  },
});
