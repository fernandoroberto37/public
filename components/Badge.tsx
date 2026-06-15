import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius } from '@/theme';

type BadgeVariant = 'filled' | 'outline';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

export function Badge({ label, variant = 'filled' }: BadgeProps) {
  const isFilled = variant === 'filled';

  return (
    <View
      style={[
        styles.container,
        isFilled
          ? { backgroundColor: colors.primary }
          : { borderWidth: 1, borderColor: colors.border },
      ]}
    >
      <Text
        style={[
          typography.label,
          { color: isFilled ? colors.textOnPrimary : colors.textPrimary },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
});
