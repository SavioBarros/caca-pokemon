import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../../theme';

const icone = (nome) => ({ color, size }) => <Ionicons name={nome} color={color} size={size} />;

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerStyle: { backgroundColor: cores.vermelho }, headerTintColor: cores.branco, tabBarActiveTintColor: cores.vermelho }}>
      <Tabs.Screen name="index" options={{ title: 'Avistamentos', tabBarIcon: icone('eye') }} />
      <Tabs.Screen name="colecao" options={{ title: 'Meus Pokémon', tabBarIcon: icone('albums') }} />
    </Tabs>
  );
}
