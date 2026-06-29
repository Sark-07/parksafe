import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Calendar, CreditCard, Gift, MessageSquare, ShieldCheck, Info, BellOff } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { useNotificationStore } from '@/stores';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
} from '@/constants';

const demoNotifications = [
  {
    id: '1',
    title: 'Booking Confirmed',
    body: 'Your parking at Park Street Central (Slot A3) is confirmed for 3:00 PM',
    type: 'BOOKING',
    isRead: false,
    createdAt: new Date(Date.now() - 300000).toISOString(),
  },
  {
    id: '2',
    title: 'Booking Expiring Soon',
    body: 'Your parking session at Salt Lake IT Hub expires in 10 minutes',
    type: 'BOOKING',
    isRead: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '3',
    title: 'Payment Successful',
    body: '\u20B9120 paid for Park Street Central parking',
    type: 'PAYMENT',
    isRead: true,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: '4',
    title: 'Welcome to ParkSafe!',
    body: 'Find and book verified parking spots near you in Kolkata',
    type: 'SYSTEM',
    isRead: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const typeIcons: Record<string, { Icon: any; color: string }> = {
  BOOKING: { Icon: Calendar, color: Colors.accent.primary },
  PAYMENT: { Icon: CreditCard, color: Colors.semantic.info },
  PROMO: { Icon: Gift, color: Colors.semantic.warning },
  SUPPORT: { Icon: MessageSquare, color: '#A78BFA' },
  SAFETY: { Icon: ShieldCheck, color: Colors.semantic.danger },
  SYSTEM: { Icon: Info, color: Colors.semantic.info },
};

export default function NotificationsScreen() {
  const theme = useThemeColors();
  const { markAllAsRead } = useNotificationStore();

  const notifications = demoNotifications;
  const hasUnread = notifications.some((n) => !n.isRead);

  function formatTimeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          Notifications
        </Text>
        {hasUnread && (
          <TouchableOpacity onPress={markAllAsRead}>
            <Text style={[styles.markAll, { color: Colors.accent.primary }]}>
              Mark all read
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const iconConfig = typeIcons[item.type] || typeIcons.SYSTEM;
          const { Icon, color } = iconConfig;
          return (
            <TouchableOpacity
              style={[
                styles.notifItem,
                !item.isRead && { backgroundColor: theme.bgSecondary },
              ]}
              activeOpacity={0.7}
            >
              <View style={[styles.iconCircle, { backgroundColor: color + '15' }]}>
                <Icon size={20} color={color} strokeWidth={1.8} />
              </View>
              <View style={styles.notifContent}>
                <View style={styles.notifTop}>
                  <Text
                    style={[
                      styles.notifTitle,
                      { color: theme.textPrimary },
                      !item.isRead && { fontFamily: FontFamily.semiBold },
                    ]}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>
                  {!item.isRead && (
                    <View style={styles.unreadDot} />
                  )}
                </View>
                <Text
                  style={[styles.notifBody, { color: theme.textSecondary }]}
                  numberOfLines={2}
                >
                  {item.body}
                </Text>
                <Text style={[styles.notifTime, { color: theme.textTertiary }]}>
                  {formatTimeAgo(item.createdAt)}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <BellOff size={48} color={theme.textTertiary} strokeWidth={1.2} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No notifications yet
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPadding,
    paddingVertical: Spacing.md,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xl,
  },
  markAll: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
  },
  list: {
    paddingBottom: Spacing['2xl'],
  },
  notifItem: {
    flexDirection: 'row',
    paddingHorizontal: Layout.screenPadding,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifContent: {
    flex: 1,
    gap: 2,
  },
  notifTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  notifTitle: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent.primary,
  },
  notifBody: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
  },
  notifTime: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    marginTop: 2,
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
