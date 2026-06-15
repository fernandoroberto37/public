import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Welcome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>NEOFIT</Text>
      <Text style={styles.subtitle}>Sua jornada fitness começa aqui</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Começar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.buttonSecondary]}>
        <Text style={styles.buttonTextSecondary}>Já tenho conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#B8F53D',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 48,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#B8F53D',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#0D0D0D',
    fontSize: 12,
    fontWeight: '500',
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#2E2E2E',
  },
  buttonTextSecondary: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
});
