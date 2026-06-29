import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { SquareParking, Phone } from 'lucide-react-native';
import { useThemeColors } from '@/hooks';
import { Button, Input } from '@/components/ui';
import {
  Colors,
  FontFamily,
  FontSize,
  Spacing,
  Layout,
  BorderRadius,
} from '@/constants';

export default function LoginScreen() {
  const theme = useThemeColors();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async () => {
    const cleaned = phone.replace(/\s/g, '');
    if (cleaned.length < 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setError('');
    setLoading(true);

    try {
      // TODO: Call API to send OTP
      router.push({
        pathname: '/(auth)/otp',
        params: { phone: `+91${cleaned}` },
      });
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.bgPrimary }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <SquareParking size={56} color={Colors.accent.primary} strokeWidth={1.5} />
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            Welcome to ParkSafe
          </Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Find & book verified parking in Kolkata
          </Text>
        </View>

        {/* Phone Input */}
        <View style={styles.form}>
          <Input
            label="Phone Number"
            placeholder="Enter your 10-digit number"
            keyboardType="phone-pad"
            maxLength={10}
            value={phone}
            onChangeText={(text) => {
              setPhone(text.replace(/[^0-9]/g, ''));
              setError('');
            }}
            error={error}
            leftIcon={
              <View style={[styles.countryCode, { backgroundColor: theme.bgSecondary }]}>
                <Text style={[styles.countryCodeText, { color: theme.textPrimary }]}>
                  +91
                </Text>
              </View>
            }
          />

          <Button
            title="Continue"
            onPress={handleSendOtp}
            loading={loading}
            disabled={phone.length < 10}
            fullWidth
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.textTertiary }]}>
            By continuing, you agree to ParkSafe's
          </Text>
          <View style={styles.footerLinks}>
            <TouchableOpacity>
              <Text style={[styles.link, { color: Colors.accent.primary }]}>
                Terms of Service
              </Text>
            </TouchableOpacity>
            <Text style={[styles.footerText, { color: theme.textTertiary }]}>
              {' '}and{' '}
            </Text>
            <TouchableOpacity>
              <Text style={[styles.link, { color: Colors.accent.primary }]}>
                Privacy Policy
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Layout.screenPadding,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing['3xl'],
    gap: Spacing.sm,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize['2xl'],
    marginTop: Spacing.base,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    textAlign: 'center',
  },
  form: {
    gap: Spacing.lg,
    marginBottom: Spacing['3xl'],
  },
  countryCode: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  countryCodeText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  link: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.xs,
  },
});
