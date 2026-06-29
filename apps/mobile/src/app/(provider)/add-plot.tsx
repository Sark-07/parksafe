import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { X, MapPin } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { Button, Input } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
} from '@/constants';

export default function AddPlotScreen() {
  const theme = useThemeColors();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [carSlots, setCarSlots] = useState('');
  const [bikeSlots, setBikeSlots] = useState('');
  const [carPrice, setCarPrice] = useState('');
  const [bikePrice, setBikePrice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // TODO: Call API to create plot
      router.back();
    } catch (err) {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  const isValid = name.trim() && address.trim() && carSlots && bikeSlots && carPrice && bikePrice;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
      <View style={styles.header}>
        <X
          size={24}
          color={theme.textPrimary}
          strokeWidth={2}
          onPress={() => router.back()}
        />
        <Text style={[styles.title, { color: theme.textPrimary }]}>Add New Plot</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.iconHeader}>
          <MapPin size={40} color={Colors.accent.primary} strokeWidth={1.5} />
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            List your parking space and start earning
          </Text>
        </View>

        <Input
          label="Plot Name"
          placeholder="e.g. Park Street Central"
          value={name}
          onChangeText={setName}
        />

        <Input
          label="Address"
          placeholder="Full address with landmark"
          value={address}
          onChangeText={setAddress}
          multiline
        />

        <View style={styles.row}>
          <View style={styles.halfInput}>
            <Input
              label="Car Slots"
              placeholder="e.g. 20"
              value={carSlots}
              onChangeText={(t) => setCarSlots(t.replace(/[^0-9]/g, ''))}
              keyboardType="number-pad"
            />
          </View>
          <View style={styles.halfInput}>
            <Input
              label="Bike Slots"
              placeholder="e.g. 15"
              value={bikeSlots}
              onChangeText={(t) => setBikeSlots(t.replace(/[^0-9]/g, ''))}
              keyboardType="number-pad"
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.halfInput}>
            <Input
              label="Car Price/hr (\u20B9)"
              placeholder="e.g. 60"
              value={carPrice}
              onChangeText={(t) => setCarPrice(t.replace(/[^0-9]/g, ''))}
              keyboardType="number-pad"
            />
          </View>
          <View style={styles.halfInput}>
            <Input
              label="Bike Price/hr (\u20B9)"
              placeholder="e.g. 20"
              value={bikePrice}
              onChangeText={(t) => setBikePrice(t.replace(/[^0-9]/g, ''))}
              keyboardType="number-pad"
            />
          </View>
        </View>

        <Button
          title="Submit for Review"
          onPress={handleSubmit}
          loading={loading}
          disabled={!isValid}
          fullWidth
        />
      </ScrollView>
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
  form: {
    padding: Layout.screenPadding,
    gap: Spacing.lg,
    paddingBottom: Spacing['3xl'],
  },
  iconHeader: {
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfInput: {
    flex: 1,
  },
});
