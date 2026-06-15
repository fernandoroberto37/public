import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '@/theme';
import { LucideIcon } from 'lucide-react-native';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
}

export function EmptyState({ icon: Icon, title, subtitle }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      {Icon && <Icon size={48} color={colors.textSecondary} style={styles.icon} />}
      <Text style={[typography.headingMedium, { color: colors.textPrimary }]}>
        {title}
      </Text>
      {subtitle && (
        <Text style={[typography.bodyMedium, { color: colors.textSecondary }]}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  icon: {
    marginBottom: spacing.md,
  },
});
