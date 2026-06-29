import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { X, Car, Bike } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { useBookingStore } from '@/stores';
import { Button, Badge } from '@/components/ui';
import { api } from '@/services';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

interface Slot {
  id: string;
  slotLabel: string;
  type: 'CAR' | 'BIKE';
  rowIndex: number;
  colIndex: number;
  status: 'AVAILABLE' | 'OCCUPIED' | 'RESERVED' | 'MAINTENANCE';
}

const STATUS_COLORS = {
  AVAILABLE: Colors.accent.primary,
  OCCUPIED: Colors.semantic.danger,
  RESERVED: Colors.semantic.warning,
  MAINTENANCE: '#525252',
  SELECTED: Colors.semantic.info,
};

export default function ParkingMapScreen() {
  const theme = useThemeColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { selectedSlotId, selectSlot, selectPlot } = useBookingStore();

  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'CAR' | 'BIKE'>('ALL');

  useEffect(() => {
    selectPlot(id!);
    fetchSlots();
  }, [id]);

  const fetchSlots = async () => {
    try {
      const response = await api.get<Slot[]>(`/plots/${id}/slots`, { auth: false });
      setSlots(response.data);
    } catch (err) {
      console.error('Failed to fetch slots:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSlots = slots.filter((s) => {
    if (filter === 'ALL') return true;
    return s.type === filter;
  });

  // Group by row
  const rows = filteredSlots.reduce((acc, slot) => {
    if (!acc[slot.rowIndex]) acc[slot.rowIndex] = [];
    acc[slot.rowIndex].push(slot);
    return acc;
  }, {} as Record<number, Slot[]>);

  const handleSlotPress = (slot: Slot) => {
    if (slot.status !== 'AVAILABLE') return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    selectSlot(selectedSlotId === slot.id ? '' : slot.id);
  };

  const selectedSlot = slots.find((s) => s.id === selectedSlotId);

  const availableCar = slots.filter((s) => s.type === 'CAR' && s.status === 'AVAILABLE').length;
  const availableBike = slots.filter((s) => s.type === 'BIKE' && s.status === 'AVAILABLE').length;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <X size={24} color={theme.textPrimary} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Select a Slot</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Availability */}
      <View style={styles.availRow}>
        <Badge label={`${availableCar} car available`} variant="success" dot size="sm" />
        <Badge label={`${availableBike} bike available`} variant="success" dot size="sm" />
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <LegendItem color={STATUS_COLORS.AVAILABLE} label="Available" />
        <LegendItem color={STATUS_COLORS.OCCUPIED} label="Occupied" />
        <LegendItem color={STATUS_COLORS.RESERVED} label="Reserved" />
        <LegendItem color={STATUS_COLORS.SELECTED} label="Selected" />
      </View>

      {/* Filter */}
      <View style={styles.filterRow}>
        {(['ALL', 'CAR', 'BIKE'] as const).map((f) => {
          const isActive = filter === f;
          return (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: isActive ? Colors.accent.primary + '15' : theme.bgSecondary,
                  borderColor: isActive ? Colors.accent.primary : theme.border,
                },
              ]}
            >
              {f === 'CAR' && <Car size={14} color={isActive ? Colors.accent.primary : theme.textSecondary} strokeWidth={2} />}
              {f === 'BIKE' && <Bike size={14} color={isActive ? Colors.accent.primary : theme.textSecondary} strokeWidth={2} />}
              <Text
                style={[
                  styles.filterText,
                  { color: isActive ? Colors.accent.primary : theme.textSecondary },
                ]}
              >
                {f === 'ALL' ? 'All' : f === 'CAR' ? 'Car' : 'Bike'}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Slot Grid */}
      <ScrollView style={styles.gridScroll} contentContainerStyle={styles.gridContent}>
        {Object.entries(rows)
          .sort(([a], [b]) => parseInt(a) - parseInt(b))
          .map(([rowIndex, rowSlots]) => (
            <View key={rowIndex} style={styles.row}>
              <Text style={[styles.rowLabel, { color: theme.textTertiary }]}>
                Row {String.fromCharCode(65 + parseInt(rowIndex))}
              </Text>
              <View style={styles.slotsRow}>
                {rowSlots
                  .sort((a, b) => a.colIndex - b.colIndex)
                  .map((slot) => {
                    const isSelected = slot.id === selectedSlotId;
                    const bgColor = isSelected
                      ? STATUS_COLORS.SELECTED
                      : STATUS_COLORS[slot.status];
                    const isInteractable = slot.status === 'AVAILABLE' || isSelected;
                    const SlotIcon = slot.type === 'CAR' ? Car : Bike;

                    return (
                      <TouchableOpacity
                        key={slot.id}
                        onPress={() => handleSlotPress(slot)}
                        disabled={!isInteractable}
                        activeOpacity={0.7}
                        style={[
                          styles.slot,
                          {
                            backgroundColor: bgColor + (isInteractable ? '' : '40'),
                            borderColor: isSelected ? STATUS_COLORS.SELECTED : 'transparent',
                            borderWidth: isSelected ? 2 : 0,
                          },
                          slot.type === 'BIKE' && styles.slotBike,
                        ]}
                      >
                        <Text
                          style={[
                            styles.slotLabel,
                            { color: isInteractable ? '#000' : theme.textTertiary },
                          ]}
                        >
                          {slot.slotLabel}
                        </Text>
                        <SlotIcon
                          size={12}
                          color={isInteractable ? '#000' : theme.textTertiary}
                          strokeWidth={2}
                        />
                      </TouchableOpacity>
                    );
                  })}
              </View>
            </View>
          ))}

        {filteredSlots.length === 0 && !loading && (
          <View style={styles.empty}>
            <Text style={[styles.emptyText, { color: theme.textTertiary }]}>
              No slots available
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      {selectedSlot && (
        <View style={[styles.bottomBar, { backgroundColor: theme.bgSecondary, borderTopColor: theme.border }]}>
          <View style={styles.selectedRow}>
            {selectedSlot.type === 'CAR'
              ? <Car size={18} color={Colors.accent.primary} strokeWidth={2} />
              : <Bike size={18} color={Colors.accent.primary} strokeWidth={2} />
            }
            <Text style={[styles.selectedInfo, { color: theme.textPrimary }]}>
              Slot {selectedSlot.slotLabel} · {selectedSlot.type === 'CAR' ? 'Car' : 'Bike'}
            </Text>
          </View>
          <Button
            title="Book This Slot"
            onPress={() => router.push(`/(client)/booking/new`)}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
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
  closeBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
  },
  availRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Layout.screenPadding,
    marginBottom: Spacing.md,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.base,
    marginBottom: Spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    color: '#A3A3A3',
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: Layout.screenPadding,
    gap: Spacing.sm,
    marginBottom: Spacing.base,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  filterText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  gridScroll: {
    flex: 1,
  },
  gridContent: {
    paddingHorizontal: Layout.screenPadding,
    paddingBottom: 100,
    gap: Spacing.lg,
  },
  row: {
    gap: Spacing.sm,
  },
  rowLabel: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.xs,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  slotsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  slot: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  slotBike: {
    width: 48,
    height: 48,
  },
  slotLabel: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xs,
  },
  empty: {
    alignItems: 'center',
    paddingTop: Spacing['3xl'],
  },
  emptyText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPadding,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
  },
  selectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  selectedInfo: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
  },
});
