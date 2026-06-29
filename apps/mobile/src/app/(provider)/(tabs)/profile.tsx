import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import {
  MapPin, Wallet, Receipt, HelpCircle, ShieldCheck,
  FileText, Settings, Info, LogOut, Pencil, ChevronRight, BadgeCheck,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeColors } from '@/hooks';
import { useAuthStore } from '@/stores';
import { Avatar, Card, Divider, Badge } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

export default function ProviderProfileScreen() {
  const theme = useThemeColors();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>Profile</Text>
        </View>

        {/* User Info */}
        <View style={[styles.userCard, { backgroundColor: theme.bgSecondary }]}>
          <Avatar name={user?.name} size={60} />
          <View style={styles.userInfo}>
            <View style={styles.nameRow}>
              <Text style={[styles.userName, { color: theme.textPrimary }]}>
                {user?.name || 'Provider'}
              </Text>
              <Badge label="Provider" variant="info" size="sm" />
            </View>
            <Text style={[styles.userPhone, { color: theme.textSecondary }]}>
              {user?.phone}
            </Text>
          </View>
          <TouchableOpacity style={[styles.editBtn, { backgroundColor: theme.bgTertiary }]}>
            <Pencil size={18} color={theme.textSecondary} strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Provider-specific */}
        <Card variant="default" padding={0} style={styles.menuCard}>
          <MenuItem icon={BadgeCheck} label="KYC Verification" subtitle="Verified" theme={theme} onPress={() => {}} />
          <Divider style={{ marginLeft: 52 }} />
          <MenuItem icon={MapPin} label="My Plots" theme={theme} onPress={() => {}} />
          <Divider style={{ marginLeft: 52 }} />
          <MenuItem icon={Wallet} label="Bank & Payouts" theme={theme} onPress={() => {}} />
          <Divider style={{ marginLeft: 52 }} />
          <MenuItem icon={Receipt} label="Transaction History" theme={theme} onPress={() => {}} />
        </Card>

        <Card variant="default" padding={0} style={styles.menuCard}>
          <MenuItem icon={HelpCircle} label="Help & Support" theme={theme} onPress={() => {}} />
          <Divider style={{ marginLeft: 52 }} />
          <MenuItem icon={ShieldCheck} label="Safety Guidelines" theme={theme} onPress={() => {}} />
          <Divider style={{ marginLeft: 52 }} />
          <MenuItem icon={FileText} label="Terms & Privacy" theme={theme} onPress={() => {}} />
        </Card>

        <Card variant="default" padding={0} style={styles.menuCard}>
          <MenuItem icon={Settings} label="Settings" theme={theme} onPress={() => {}} />
          <Divider style={{ marginLeft: 52 }} />
          <MenuItem icon={Info} label="About ParkSafe" subtitle="v0.1.0" theme={theme} onPress={() => {}} />
        </Card>

        {/* Logout */}
        <TouchableOpacity
          style={[styles.logoutBtn, { borderColor: Colors.semantic.danger + '30' }]}
          onPress={handleLogout}
        >
          <LogOut size={20} color={Colors.semantic.danger} strokeWidth={2} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({
  icon: Icon,
  label,
  subtitle,
  theme,
  onPress,
}: {
  icon: any;
  label: string;
  subtitle?: string;
  theme: any;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={onPress}>
      <Icon size={22} color={theme.textSecondary} strokeWidth={1.8} />
      <View style={styles.menuItemContent}>
        <Text style={[styles.menuLabel, { color: theme.textPrimary }]}>{label}</Text>
        {subtitle && (
          <Text style={[styles.menuSub, { color: theme.textTertiary }]}>{subtitle}</Text>
        )}
      </View>
      <ChevronRight size={18} color={theme.textTertiary} strokeWidth={2} />
    </TouchableOpacity>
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
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Layout.screenPadding,
    padding: Spacing.base,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  userName: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
  },
  userPhone: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  editBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuCard: {
    marginHorizontal: Layout.screenPadding,
    marginBottom: Spacing.base,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
    gap: Spacing.md,
  },
  menuItemContent: {
    flex: 1,
  },
  menuLabel: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.base,
  },
  menuSub: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    marginTop: 1,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: Layout.screenPadding,
    marginTop: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  logoutText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.semantic.danger,
  },
});
