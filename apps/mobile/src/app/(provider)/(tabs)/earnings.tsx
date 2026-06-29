import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  TrendingUp, IndianRupee, Calendar, ArrowUpRight, ArrowDownRight,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { Card, Divider } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

type Period = 'today' | 'week' | 'month';

const earningsData: Record<Period, { total: number; bookings: number; avg: number; change: number }> = {
  today: { total: 1240, bookings: 8, avg: 155, change: 18 },
  week: { total: 8760, bookings: 54, avg: 162, change: 12 },
  month: { total: 34200, bookings: 218, avg: 157, change: -3 },
};

const transactions = [
  { id: '1', desc: 'Booking #A2-Aarav', amount: 120, type: 'credit', time: '2:30 PM' },
  { id: '2', desc: 'Booking #B5-Sneha', amount: 40, type: 'credit', time: '1:45 PM' },
  { id: '3', desc: 'Platform Fee', amount: -24, type: 'debit', time: '12:00 PM' },
  { id: '4', desc: 'Booking #A1-Rahul', amount: 180, type: 'credit', time: '11:30 AM' },
  { id: '5', desc: 'Withdrawal to Bank', amount: -5000, type: 'debit', time: 'Yesterday' },
];

export default function EarningsScreen() {
  const theme = useThemeColors();
  const [period, setPeriod] = useState<Period>('today');
  const data = earningsData[period];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>Earnings</Text>
        </View>

        {/* Period Selector */}
        <View style={[styles.periodRow, { backgroundColor: theme.bgSecondary, borderColor: theme.border }]}>
          {(['today', 'week', 'month'] as Period[]).map((p) => (
            <TouchableOpacity
              key={p}
              onPress={() => setPeriod(p)}
              style={[
                styles.periodTab,
                period === p && { backgroundColor: Colors.accent.primary + '15', borderColor: Colors.accent.primary },
              ]}
            >
              <Text
                style={[
                  styles.periodText,
                  { color: period === p ? Colors.accent.primary : theme.textSecondary },
                ]}
              >
                {p === 'today' ? 'Today' : p === 'week' ? 'This Week' : 'This Month'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Main Earnings Card */}
        <Card variant="elevated" style={styles.mainCard}>
          <View style={styles.mainCardInner}>
            <Text style={[styles.earningsLabel, { color: theme.textSecondary }]}>
              Total Earnings
            </Text>
            <Text style={[styles.earningsValue, { color: theme.textPrimary }]}>
              {'\u20B9'}{data.total.toLocaleString()}
            </Text>
            <View style={styles.changeRow}>
              {data.change >= 0 ? (
                <ArrowUpRight size={16} color={Colors.semantic.success} strokeWidth={2.5} />
              ) : (
                <ArrowDownRight size={16} color={Colors.semantic.danger} strokeWidth={2.5} />
              )}
              <Text
                style={[
                  styles.changeText,
                  { color: data.change >= 0 ? Colors.semantic.success : Colors.semantic.danger },
                ]}
              >
                {Math.abs(data.change)}% vs last {period === 'today' ? 'day' : period}
              </Text>
            </View>
          </View>
        </Card>

        {/* Mini Stats */}
        <View style={styles.miniStats}>
          <Card variant="outlined" style={styles.miniCard}>
            <Calendar size={18} color={Colors.semantic.info} strokeWidth={2} />
            <Text style={[styles.miniValue, { color: theme.textPrimary }]}>{data.bookings}</Text>
            <Text style={[styles.miniLabel, { color: theme.textTertiary }]}>Bookings</Text>
          </Card>
          <Card variant="outlined" style={styles.miniCard}>
            <IndianRupee size={18} color={Colors.accent.primary} strokeWidth={2} />
            <Text style={[styles.miniValue, { color: theme.textPrimary }]}>{'\u20B9'}{data.avg}</Text>
            <Text style={[styles.miniLabel, { color: theme.textTertiary }]}>Avg/Booking</Text>
          </Card>
        </View>

        {/* Transaction History */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Transactions</Text>
        </View>

        <Card variant="default" padding={0}>
          {transactions.map((tx, index) => (
            <View key={tx.id}>
              {index > 0 && <Divider />}
              <View style={styles.txRow}>
                <View style={[
                  styles.txIcon,
                  { backgroundColor: (tx.amount >= 0 ? Colors.semantic.success : Colors.semantic.danger) + '12' },
                ]}>
                  {tx.amount >= 0 ? (
                    <ArrowUpRight size={16} color={Colors.semantic.success} strokeWidth={2} />
                  ) : (
                    <ArrowDownRight size={16} color={Colors.semantic.danger} strokeWidth={2} />
                  )}
                </View>
                <View style={styles.txInfo}>
                  <Text style={[styles.txDesc, { color: theme.textPrimary }]}>{tx.desc}</Text>
                  <Text style={[styles.txTime, { color: theme.textTertiary }]}>{tx.time}</Text>
                </View>
                <Text
                  style={[
                    styles.txAmount,
                    { color: tx.amount >= 0 ? Colors.semantic.success : Colors.semantic.danger },
                  ]}
                >
                  {tx.amount >= 0 ? '+' : ''}{'\u20B9'}{Math.abs(tx.amount)}
                </Text>
              </View>
            </View>
          ))}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    paddingBottom: Spacing['3xl'],
  },
  header: {
    paddingHorizontal: Layout.screenPadding,
    paddingVertical: Spacing.md,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xl,
  },
  periodRow: {
    flexDirection: 'row',
    marginHorizontal: Layout.screenPadding,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    padding: 3,
    marginBottom: Spacing.lg,
  },
  periodTab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  periodText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  mainCard: {
    marginHorizontal: Layout.screenPadding,
    marginBottom: Spacing.lg,
  },
  mainCardInner: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.xs,
  },
  earningsLabel: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
  },
  earningsValue: {
    fontFamily: FontFamily.bold,
    fontSize: 36,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  changeText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  miniStats: {
    flexDirection: 'row',
    paddingHorizontal: Layout.screenPadding,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  miniCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  miniValue: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.lg,
  },
  miniLabel: {
    fontFamily: FontFamily.regular,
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
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
    gap: Spacing.md,
  },
  txIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txInfo: {
    flex: 1,
  },
  txDesc: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
  },
  txTime: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    marginTop: 1,
  },
  txAmount: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.base,
  },
});
