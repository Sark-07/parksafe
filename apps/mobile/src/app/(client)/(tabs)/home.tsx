import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  FlatList,
} from 'react-native';
import { router } from 'expo-router';
import { Search, Star, Car, Bike, MapPin, Image } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { Card, Badge, CardSkeleton } from '@/components/ui';
import { api } from '@/services';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

interface Plot {
  id: string;
  name: string;
  address: string;
  zone: string;
  rating: number;
  reviewCount: number;
  totalCarSlots: number;
  totalBikeSlots: number;
  basePriceCar: string;
  basePriceBike: string;
  amenities: any;
  distance?: number;
}

export default function HomeScreen() {
  const theme = useThemeColors();
  const [plots, setPlots] = useState<Plot[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPlots = async () => {
    try {
      const response = await api.get<Plot[]>('/plots', { auth: false });
      setPlots(response.data);
    } catch (err) {
      console.error('Failed to fetch plots:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPlots();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPlots();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: theme.textSecondary }]}>
            Find parking in
          </Text>
          <View style={styles.cityRow}>
            <MapPin size={20} color={Colors.accent.primary} strokeWidth={2} />
            <Text style={[styles.city, { color: theme.textPrimary }]}>
              Kolkata
            </Text>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.searchBtn, { backgroundColor: theme.bgTertiary }]}
        >
          <Search size={20} color={theme.textSecondary} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      {/* Map Placeholder */}
      <TouchableOpacity
        style={[styles.mapPreview, { backgroundColor: theme.bgTertiary, borderColor: theme.border }]}
        activeOpacity={0.9}
      >
        <Image size={32} color={theme.textTertiary} strokeWidth={1.5} />
        <Text style={[styles.mapText, { color: theme.textSecondary }]}>
          Tap to open full map view
        </Text>
        <Badge label="MapLibre — Coming Soon" variant="info" size="sm" />
      </TouchableOpacity>

      {/* Quick Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filters}
        contentContainerStyle={styles.filtersContent}
      >
        <FilterChip label="All" active theme={theme} />
        <FilterChip label="Car Parking" icon={<Car size={14} color={Colors.accent.primary} strokeWidth={2} />} theme={theme} />
        <FilterChip label="Bike Parking" icon={<Bike size={14} color={theme.textSecondary} strokeWidth={2} />} theme={theme} />
        <FilterChip label="Top Rated" icon={<Star size={14} color={theme.textSecondary} strokeWidth={2} />} theme={theme} />
        <FilterChip label="Nearest" icon={<MapPin size={14} color={theme.textSecondary} strokeWidth={2} />} theme={theme} />
      </ScrollView>

      {/* Nearby Plots */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
          Nearby Parking
        </Text>
        <Text style={[styles.plotCount, { color: theme.textTertiary }]}>
          {plots.length} spots
        </Text>
      </View>

      {loading ? (
        <View style={{ padding: Spacing.base }}>
          <CardSkeleton />
          <CardSkeleton />
        </View>
      ) : (
        <FlatList
          data={plots}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PlotCard plot={item} theme={theme} />
          )}
          contentContainerStyle={styles.plotList}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.accent.primary}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

function FilterChip({ label, active, icon, theme }: { label: string; active?: boolean; icon?: React.ReactNode; theme: any }) {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        {
          backgroundColor: active ? Colors.accent.primary + '15' : theme.bgSecondary,
          borderColor: active ? Colors.accent.primary : theme.border,
        },
      ]}
    >
      {icon}
      <Text
        style={[
          styles.chipText,
          { color: active ? Colors.accent.primary : theme.textSecondary },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function PlotCard({ plot, theme }: { plot: Plot; theme: any }) {
  const amenities = plot.amenities;
  const amenityTags: string[] = [];

  if (amenities) {
    if (Array.isArray(amenities)) {
      amenityTags.push(...amenities.slice(0, 3));
    } else {
      if (amenities.cctv) amenityTags.push('CCTV');
      if (amenities.covered) amenityTags.push('Covered');
      if (amenities.security) amenityTags.push('Security');
      if (amenities.evCharging) amenityTags.push('EV');
    }
  }

  return (
    <Card
      variant="elevated"
      style={styles.plotCard}
      pressable
      onPress={() => router.push(`/(client)/plot/${plot.id}`)}
    >
      {/* Image placeholder */}
      <View style={[styles.plotImage, { backgroundColor: theme.bgTertiary }]}>
        <Car size={32} color={theme.textTertiary} strokeWidth={1.5} />
        <Badge
          label={plot.zone}
          variant={plot.zone === 'POSH' ? 'warning' : 'info'}
          size="sm"
          style={styles.zoneBadge}
        />
      </View>

      <View style={styles.plotInfo}>
        <Text style={[styles.plotName, { color: theme.textPrimary }]} numberOfLines={1}>
          {plot.name}
        </Text>
        <Text style={[styles.plotAddress, { color: theme.textSecondary }]} numberOfLines={1}>
          {plot.address}
        </Text>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Star size={14} color={Colors.semantic.warning} fill={Colors.semantic.warning} strokeWidth={0} />
            <Text style={[styles.statText, { color: theme.textPrimary }]}>
              {plot.rating > 0 ? plot.rating.toFixed(1) : 'New'}
            </Text>
          </View>
          <View style={styles.stat}>
            <Car size={14} color={theme.textTertiary} strokeWidth={2} />
            <Text style={[styles.statText, { color: theme.textSecondary }]}>
              {plot.totalCarSlots} car
            </Text>
          </View>
          <View style={styles.stat}>
            <Bike size={14} color={theme.textTertiary} strokeWidth={2} />
            <Text style={[styles.statText, { color: theme.textSecondary }]}>
              {plot.totalBikeSlots} bike
            </Text>
          </View>
        </View>

        {/* Price + Amenities */}
        <View style={styles.bottomRow}>
          <Text style={[styles.price, { color: Colors.accent.primary }]}>
            {'\u20B9'}{parseInt(plot.basePriceCar)}/hr
          </Text>
          <View style={styles.amenityRow}>
            {amenityTags.map((a, i) => (
              <Badge key={i} label={a} size="sm" />
            ))}
          </View>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginTop: 2,
  },
  city: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xl,
  },
  searchBtn: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPreview: {
    marginHorizontal: Layout.screenPadding,
    height: 140,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.base,
  },
  mapText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  filters: {
    maxHeight: 44,
    marginBottom: Spacing.base,
  },
  filtersContent: {
    paddingHorizontal: Layout.screenPadding,
    gap: Spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  chipText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPadding,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
  },
  plotCount: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
  },
  plotList: {
    paddingHorizontal: Layout.screenPadding,
    gap: Spacing.md,
    paddingBottom: Spacing['2xl'],
  },
  plotCard: {
    padding: 0,
    overflow: 'hidden',
  },
  plotImage: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoneBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
  },
  plotInfo: {
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  plotName: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
  },
  plotAddress: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
    marginTop: Spacing.xs,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  price: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.md,
  },
  amenityRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
});
