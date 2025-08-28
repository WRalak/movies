import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from './contexts/ThemeContext';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Settings Screen</Text>
      <Pressable
        style={[styles.button, { backgroundColor: colors.card }]}
        onPress={() => router.push('/help')}>
        <Text style={{ color: colors.text }}>Go to Help</Text>
      </Pressable>
      <Pressable
        style={[styles.button, { backgroundColor: colors.card }]}
        onPress={() => router.back()}>
        <Text style={{ color: colors.text }}>Go Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
  },
});