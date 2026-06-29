import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft, Star, Car, Bike, MapPin, Image,
  Video, Umbrella, ShieldCheck, Zap, Accessibility, Key, CheckCircle,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { Button, Badge, Card, Divider, Avatar, CardSkeleton } from '@/components/ui';
import { api } from '@/services';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

const AMENITY_ICONS: Record<string, any> = {
  cctv: Video,
  covered: Umbrella,
  security: ShieldCheck,
  evCharging: Zap,
  wheelchairAccessible: Accessibility,
  valetParking: Key,
};

export default function PlotDetailScreen() {
  const theme = useThemeColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [plot, setPlot] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlot();
  }, [id]);

  const fetchPlot = async () => {
    try {
      const response = await api.get(`/plots/${id}`, { auth: false });
      setPlot(response.data);
    } catch (err) {
      console.error('Failed to fetch plot:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
        <View style={styles.backRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={24} color={theme.textPrimary} strokeWidth={2} />
          </TouchableOpacity>
        </View>
        <CardSkeleton />
        <CardSkeleton />
      </SafeAreaView>
    );
  }

  if (!plot) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
        <Text style={{ color: theme.textSecondary, textAlign: 'center', marginTop: 100 }}>
          Plot not found
        </Text>
      </SafeAreaView>
    );
  }

  const amenities = plot.amenities;
  const amenityList: { Icon: any; label: string }[] = [];
  if (amenities) {
    if (Array.isArray(amenities)) {
      amenities.forEach((a: string) => amenityList.push({ Icon: CheckCircle, label: a }));
    } else {
      if (amenities.cctv) amenityList.push({ Icon: Video, label: 'CCTV' });
      if (amenities.covered) amenityList.push({ Icon: Umbrella, label: 'Covered' });
      if (amenities.security) amenityList.push({ Icon: ShieldCheck, label: 'Security' });
      if (amenities.evCharging) amenityList.push({ Icon: Zap, label: 'EV Charging' });
      if (amenities.wheelchairAccessible) amenityList.push({ Icon: Accessibility, label: 'Accessible' });
      if (amenities.valetParking) amenityList.push({ Icon: Key, label: 'Valet' });
    }
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Header */}
        <View style={[styles.imageHeader, { backgroundColor: theme.bgTertiary }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtnAbsolute}>
            <ArrowLeft size={24} color="#FFFFFF" strokeWidth={2} />
          </TouchableOpacity>
          <Image size={40} color={theme.textTertiary} strokeWidth={1.5} />
          <Badge label={plot.zone} variant={plot.zone === 'POSH' ? 'warning' : 'info'} style={styles.zoneBadgeAbsolute} />
        </View>

        <View style={styles.body}>
          <Text style={[styles.plotName, { color: theme.textPrimary }]}>{plot.name}</Text>
          <View style={styles.addressRow}>
            <MapPin size={16} color={theme.textTertiary} strokeWidth={2} />
            <Text style={[styles.address, { color: theme.textSecondary }]}>{plot.address}</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsGrid}>
            <StatItem
              icon={<Star size={20} color={Colors.semantic.warning} fill={Colors.semantic.warning} strokeWidth={0} />}
              value={plot.rating > 0 ? plot.rating.toFixed(1) : 'New'}
              label={`${plot.reviewCount} reviews`}
              theme={theme}
            />
            <StatItem
              icon={<Car size={20} color={Colors.accent.primary} strokeWidth={1.8} />}
              value={String(plot.totalCarSlots)}
              label="Car slots"
              theme={theme}
            />
            <StatItem
              icon={<Bike size={20} color={Colors.semantic.info} strokeWidth={1.8} />}
              value={String(plot.totalBikeSlots)}
              label="Bike slots"
              theme={theme}
            />
          </View>

          <Divider />

          {/* Pricing */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Pricing</Text>
            <View style={styles.priceRow}>
              <View style={styles.priceItem}>
                <Car size={28} color={Colors.accent.primary} strokeWidth={1.5} />
                <Text style={[styles.priceValue, { color: Colors.accent.primary }]}>{'\u20B9'}{parseInt(plot.basePriceCar)}/hr</Text>
                <Text style={[styles.priceLabel, { color: theme.textTertiary }]}>Car</Text>
              </View>
              <View style={styles.priceItem}>
                <Bike size={28} color={Colors.accent.primary} strokeWidth={1.5} />
                <Text style={[styles.priceValue, { color: Colors.accent.primary }]}>{'\u20B9'}{parseInt(plot.basePriceBike)}/hr</Text>
                <Text style={[styles.priceLabel, { color: theme.textTertiary }]}>Bike</Text>
              </View>
            </View>
            <Text style={[styles.priceNote, { color: theme.textTertiary }]}>
              * Dynamic pricing applies based on demand and time
            </Text>
          </View>

          <Divider />

          {/* Amenities */}
          {amenityList.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Amenities</Text>
              <View style={styles.amenityGrid}>
                {amenityList.map((a, i) => (
                  <View key={i} style={[styles.amenityChip, { backgroundColor: theme.bgSecondary }]}>
                    <a.Icon size={18} color={Colors.accent.primary} strokeWidth={1.8} />
                    <Text style={[styles.amenityText, { color: theme.textPrimary }]}>{a.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          <Divider />

          {/* Reviews */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Reviews</Text>
            {plot.reviews?.length > 0 ? (
              plot.reviews.slice(0, 3).map((review: any) => (
                <View key={review.id} style={styles.reviewItem}>
                  <View style={styles.reviewHeader}>
                    <Avatar name={review.user?.name} size={32} />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.reviewerName, { color: theme.textPrimary }]}>
                        {review.user?.name || 'User'}
                      </Text>
                      <View style={styles.starsRow}>
                        {Array(5).fill(0).map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            color={Colors.semantic.warning}
                            fill={i < review.rating ? Colors.semantic.warning : 'none'}
                            strokeWidth={i < review.rating ? 0 : 1.5}
                          />
                        ))}
                      </View>
                    </View>
                  </View>
                  {review.comment && (
                    <Text style={[styles.reviewText, { color: theme.textSecondary }]}>
                      {review.comment}
                    </Text>
                  )}
                </View>
              ))
            ) : (
              <Text style={[styles.noReviews, { color: theme.textTertiary }]}>
                No reviews yet
              </Text>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.bottomBar, { backgroundColor: theme.bgSecondary, borderTopColor: theme.border }]}>
        <View>
          <Text style={[styles.ctaPrice, { color: theme.textPrimary }]}>
            From {'\u20B9'}{parseInt(plot.basePriceBike)}/hr
          </Text>
          <Text style={[styles.ctaSub, { color: theme.textTertiary }]}>
            Dynamic pricing applies
          </Text>
        </View>
        <Button
          title="Select Slot"
          onPress={() => router.push(`/(client)/parking-map/${id}`)}
        />
      </View>
    </SafeAreaView>
  );
}

function StatItem({ icon, value, label, theme }: any) {
  return (
    <View style={styles.statItem}>
      {icon}
      <Text style={[styles.statValue, { color: theme.textPrimary }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.textTertiary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backRow: { padding: Layout.screenPadding },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  imageHeader: {
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnAbsolute: {
    position: 'absolute',
    top: 12,
    left: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoneBadgeAbsolute: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  body: {
    padding: Layout.screenPadding,
    paddingBottom: 100,
    gap: Spacing.base,
  },
  plotName: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize['2xl'],
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  address: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    flex: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.md,
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.lg,
  },
  statLabel: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
  },
  priceRow: {
    flexDirection: 'row',
    gap: Spacing['2xl'],
  },
  priceItem: {
    alignItems: 'center',
    gap: 6,
  },
  priceValue: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.lg,
  },
  priceLabel: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
  },
  priceNote: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    fontStyle: 'italic',
  },
  amenityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  amenityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
  },
  amenityText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  reviewItem: {
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  reviewerName: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 1,
  },
  reviewText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    paddingLeft: 40,
  },
  noReviews: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    fontStyle: 'italic',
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
  ctaPrice: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.md,
  },
  ctaSub: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
  },
});
