import { Stack } from 'expo-router';

export default function PreAuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding/goals" />
      <Stack.Screen name="onboarding/location" />
      <Stack.Screen name="onboarding/level" />
      <Stack.Screen name="onboarding/personalize" />
      <Stack.Screen name="paywall" />
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
    </Stack>
  );
}
