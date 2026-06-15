import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius, shadow } from '@/theme';
import { LucideIcon } from 'lucide-react-native';

interface StatCardProps {
  icon?: LucideIcon;
  value: string;
  label: string;
}

export function StatCard({ icon: Icon, value, label }: StatCardProps) {
  return (
    <View style={[styles.container, shadow.card]}>
      {Icon && <Icon size={32} color={colors.primary} style={styles.icon} />}
      <Text style={[typography.displayLarge, { color: colors.textPrimary }]}>
        {value}
      </Text>
      <Text style={[typography.bodySmall, { color: colors.textSecondary }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginBottom: spacing.sm,
  },
});
