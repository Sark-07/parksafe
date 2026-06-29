import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Plus, MapPin, Star, Car, Bike, ChevronRight } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { Card, Badge, Divider, Button } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

// Demo plots
const demoPlots = [
  {
    id: '1',
    name: 'Park Street Central',
    address: '23/1 Park Street, Kolkata',
    zone: 'POSH',
    totalCarSlots: 20,
    totalBikeSlots: 15,
    occupiedCar: 14,
    occupiedBike: 8,
    rating: 4.5,
    status: 'ACTIVE',
  },
  {
    id: '2',
    name: 'Salt Lake IT Hub',
    address: 'Sector V, Salt Lake City',
    zone: 'COMMERCIAL',
    totalCarSlots: 30,
    totalBikeSlots: 20,
    occupiedCar: 22,
    occupiedBike: 12,
    rating: 4.2,
    status: 'ACTIVE',
  },
];

export default function PlotsScreen() {
  const theme = useThemeColors();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>My Plots</Text>
        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: Colors.accent.primary }]}
          onPress={() => router.push('/(provider)/add-plot')}
        >
          <Plus size={20} color="#FFFFFF" strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={demoPlots}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PlotManagerCard plot={item} theme={theme} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <MapPin size={48} color={theme.textTertiary} strokeWidth={1.2} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No plots listed yet
            </Text>
            <Button title="Add Your First Plot" onPress={() => router.push('/(provider)/add-plot')} />
          </View>
        }
      />
    </SafeAreaView>
  );
}

function PlotManagerCard({ plot, theme }: { plot: any; theme: any }) {
  const carOccupancy = Math.round((plot.occupiedCar / plot.totalCarSlots) * 100);
  const bikeOccupancy = Math.round((plot.occupiedBike / plot.totalBikeSlots) * 100);

  return (
    <Card
      variant="elevated"
      pressable
      onPress={() => router.push(`/(provider)/plot/${plot.id}`)}
      style={styles.plotCard}
    >
      <View style={styles.plotHeader}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.plotName, { color: theme.textPrimary }]}>{plot.name}</Text>
          <View style={styles.addressRow}>
            <MapPin size={14} color={theme.textTertiary} strokeWidth={2} />
            <Text style={[styles.plotAddress, { color: theme.textSecondary }]} numberOfLines={1}>
              {plot.address}
            </Text>
          </View>
        </View>
        <View style={styles.plotRight}>
          <Badge
            label={plot.status === 'ACTIVE' ? 'Active' : 'Inactive'}
            variant={plot.status === 'ACTIVE' ? 'success' : 'default'}
            size="sm"
            dot
          />
          <ChevronRight size={18} color={theme.textTertiary} strokeWidth={2} />
        </View>
      </View>

      <Divider style={{ marginVertical: Spacing.md }} />

      {/* Occupancy bars */}
      <View style={styles.occupancySection}>
        <OccupancyRow
          icon={<Car size={16} color={theme.textSecondary} strokeWidth={2} />}
          label="Car"
          occupied={plot.occupiedCar}
          total={plot.totalCarSlots}
          percentage={carOccupancy}
          theme={theme}
        />
        <OccupancyRow
          icon={<Bike size={16} color={theme.textSecondary} strokeWidth={2} />}
          label="Bike"
          occupied={plot.occupiedBike}
          total={plot.totalBikeSlots}
          percentage={bikeOccupancy}
          theme={theme}
        />
      </View>

      {/* Rating */}
      <View style={styles.ratingRow}>
        <Star size={14} color={Colors.semantic.warning} fill={Colors.semantic.warning} strokeWidth={0} />
        <Text style={[styles.ratingText, { color: theme.textPrimary }]}>
          {plot.rating.toFixed(1)}
        </Text>
        <Text style={[styles.zoneBadgeText, { color: theme.textTertiary }]}>
          · {plot.zone}
        </Text>
      </View>
    </Card>
  );
}

function OccupancyRow({ icon, label, occupied, total, percentage, theme }: any) {
  return (
    <View style={styles.occRow}>
      <View style={styles.occLeft}>
        {icon}
        <Text style={[styles.occLabel, { color: theme.textSecondary }]}>{label}</Text>
      </View>
      <View style={styles.occBarContainer}>
        <View style={[styles.occBarBg, { backgroundColor: theme.bgTertiary }]}>
          <View
            style={[
              styles.occBarFill,
              {
                width: `${percentage}%`,
                backgroundColor: percentage > 80 ? Colors.semantic.danger : Colors.accent.primary,
              },
            ]}
          />
        </View>
      </View>
      <Text style={[styles.occCount, { color: theme.textPrimary }]}>
        {occupied}/{total}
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
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xl,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    paddingHorizontal: Layout.screenPadding,
    gap: Spacing.md,
    paddingBottom: Spacing['2xl'],
  },
  plotCard: {
    padding: Spacing.base,
  },
  plotHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  plotName: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    marginBottom: 4,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  plotAddress: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    flex: 1,
  },
  plotRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  occupancySection: {
    gap: Spacing.md,
  },
  occRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  occLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    width: 56,
  },
  occLabel: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  occBarContainer: {
    flex: 1,
  },
  occBarBg: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  occBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  occCount: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    width: 44,
    textAlign: 'right',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: Spacing.md,
  },
  ratingText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.sm,
  },
  zoneBadgeText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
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
