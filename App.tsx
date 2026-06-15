import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [screen, setScreen] = useState<'home' | 'onboarding'>('home');

  if (screen === 'onboarding') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Onboarding</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setScreen('home')}
        >
          <Text style={styles.buttonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>neofit</Text>
        <Text style={styles.tagline}>Sua jornada fitness começa aqui</Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.buttonPrimary}
          onPress={() => setScreen('onboarding')}
        >
          <Text style={styles.buttonTextPrimary}>Começar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonSecondary}>
          <Text style={styles.buttonTextSecondary}>Já tenho conta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    padding: 24,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 48,
    fontWeight: '700',
    color: '#B8F53D',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 24,
  },
  buttons: {
    gap: 16,
  },
  button: {
    backgroundColor: '#B8F53D',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#B8F53D',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonTextPrimary: {
    color: '#0D0D0D',
    fontSize: 12,
    fontWeight: '600',
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#2E2E2E',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonTextSecondary: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  buttonText: {
    color: '#0D0D0D',
    fontSize: 12,
    fontWeight: '600',
  },
});
