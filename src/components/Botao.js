import { Pressable, Text } from 'react-native';
import { cores } from '../theme';

export default function Botao({ titulo, onPress, secundario }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({
      backgroundColor: secundario ? cores.tinta : cores.vermelho, opacity: pressed ? 0.7 : 1,
      padding: 14, borderRadius: 28, alignItems: 'center', alignSelf: 'stretch', marginTop: 10 })}>
      <Text style={{ color: cores.branco, fontWeight: '800', fontSize: 16 }}>{titulo}</Text>
    </Pressable>
  );
}
