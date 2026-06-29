import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Car, Building2, HandMetal } from 'lucide-react-native';
import { useThemeColors } from '@/hooks';
import { useAuthStore } from '@/stores';
import { Button, Input } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

type Role = 'CLIENT' | 'PROVIDER';

export default function OnboardingScreen() {
  const theme = useThemeColors();
  const { user, setUser } = useAuthStore();

  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState<Role>('CLIENT');
  const [loading, setLoading] = useState(false);

  const handleComplete = async () => {
    if (!name.trim()) return;

    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      // TODO: Call API to update profile
      setUser({
        ...user!,
        name: name.trim(),
        role: selectedRole,
      });

      if (selectedRole === 'PROVIDER') {
        router.replace('/(provider)/(tabs)/dashboard');
      } else {
        router.replace('/(client)/(tabs)/home');
      }
    } catch (err: any) {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.bgPrimary }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View style={styles.header}>
        <HandMetal size={48} color={Colors.accent.primary} strokeWidth={1.5} />
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          Let's set you up
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Tell us a bit about yourself
        </Text>
      </View>

      {/* Name Input */}
      <Input
        label="Your Name"
        placeholder="Enter your full name"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />

      {/* Role Selection */}
      <View style={styles.roleSection}>
        <Text style={[styles.roleLabel, { color: theme.textSecondary }]}>
          I want to
        </Text>

        <View style={styles.roleCards}>
          <RoleCard
            icon={<Car size={32} color={selectedRole === 'CLIENT' ? Colors.accent.primary : theme.textSecondary} strokeWidth={1.5} />}
            title="Park my vehicle"
            description="Find and book verified parking spots"
            selected={selectedRole === 'CLIENT'}
            onPress={() => setSelectedRole('CLIENT')}
            theme={theme}
          />
          <RoleCard
            icon={<Building2 size={32} color={selectedRole === 'PROVIDER' ? Colors.accent.primary : theme.textSecondary} strokeWidth={1.5} />}
            title="List my parking space"
            description="Earn by sharing your unused parking"
            selected={selectedRole === 'PROVIDER'}
            onPress={() => setSelectedRole('PROVIDER')}
            theme={theme}
          />
        </View>
      </View>

      {/* Continue */}
      <Button
        title="Get Started"
        onPress={handleComplete}
        loading={loading}
        disabled={!name.trim()}
        fullWidth
      />
    </ScrollView>
  );
}

function RoleCard({
  icon,
  title,
  description,
  selected,
  onPress,
  theme,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
  theme: any;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.roleCard,
        {
          backgroundColor: selected
            ? Colors.accent.primary + '10'
            : theme.bgSecondary,
          borderColor: selected ? Colors.accent.primary : theme.border,
          borderWidth: selected ? 2 : 1,
        },
      ]}
    >
      {icon}
      <Text
        style={[
          styles.roleTitle,
          {
            color: selected ? Colors.accent.primary : theme.textPrimary,
          },
        ]}
      >
        {title}
      </Text>
      <Text style={[styles.roleDesc, { color: theme.textSecondary }]}>
        {description}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: Layout.screenPadding,
    paddingTop: Spacing['5xl'],
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
    gap: Spacing.sm,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize['2xl'],
    marginTop: Spacing.sm,
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
  },
  roleSection: {
    marginBottom: Spacing['2xl'],
  },
  roleLabel: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    marginBottom: Spacing.md,
  },
  roleCards: {
    gap: Spacing.md,
  },
  roleCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  roleTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.md,
  },
  roleDesc: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    textAlign: 'center',
  },
});
