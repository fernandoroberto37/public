import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { colors, typography, spacing } from '@/theme';
import { Button } from '@/components/Button';

export default function Location() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <Text style={[typography.displayMedium, { color: colors.textPrimary }]}>
        Onde você treina?
      </Text>

      <View style={styles.content}>
        <Text style={[typography.bodyMedium, { color: colors.textSecondary }]}>
          [Location selection UI coming]
        </Text>
      </View>

      <Link href="/onboarding/level" asChild>
        <Button label="Próximo" onPress={() => {}} variant="primary" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
});
