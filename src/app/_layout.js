import { Stack } from 'expo-router';
import { cores } from '../theme';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: cores.vermelho }, headerTintColor: cores.branco, headerBackTitle: 'Voltar' }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="pokemon/[id]" options={{ title: 'Captura' }} />
      <Stack.Screen name="apelido" options={{ title: 'Registrar captura' }} />
    </Stack>
  );
}