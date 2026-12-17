import { View } from 'react-native';
import { cores } from '../theme';

export default function Pokebola() {
  return (
    <View style={{ width: 90, height: 90, borderRadius: 45, borderWidth: 4, borderColor: cores.tinta, backgroundColor: cores.branco, overflow: 'hidden' }}>
      <View style={{ height: 41, backgroundColor: cores.vermelho, borderBottomWidth: 6, borderColor: cores.tinta }} />
      <View style={{ position: 'absolute', top: 29, left: 29, width: 24, height: 24, borderRadius: 12, borderWidth: 5, borderColor: cores.tinta, backgroundColor: cores.branco }} />
    </View>
  );
}
