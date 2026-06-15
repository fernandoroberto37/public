import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, typography, spacing, radius } from '@/theme';
import { LucideIcon } from 'lucide-react-native';

interface ListItemProps {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onPress?: () => void;
}

export function ListItem({ icon: Icon, title, subtitle, right, onPress }: ListItemProps) {
  const content = (
    <View style={styles.container}>
      {Icon && <Icon size={24} color={colors.textPrimary} style={styles.icon} />}
      <View style={styles.content}>
        <Text style={[typography.bodyLarge, { color: colors.textPrimary }]}>{title}</Text>
        {subtitle && (
          <Text style={[typography.bodySmall, { color: colors.textSecondary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {right}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  icon: {
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
});
