import { TextStyle } from 'react-native';

export const typography: Record<string, TextStyle> = {
  displayLarge: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
  },
  displayMedium: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 32,
  },
  headingLarge: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  headingMedium: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  bodyMedium: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 18,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 18,
  },
} as const;
