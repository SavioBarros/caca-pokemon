import { useState } from 'react';
import { Alert, Image, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { salvar } from '../services/storage';
import { spriteUrl } from '../services/pokeapi';
import Botao from '../components/Botao';
import { cores } from '../theme';

export default function Apelido() {
  const { id, nome, tipos, captureId } = useLocalSearchParams();
  const [apelido, setApelido] = useState('');

  async function confirmar() {
    try {
      await salvar({
        captureId, id: Number(id), nome, tipos: tipos.split(','),
        apelido: apelido.trim() || nome, sprite: spriteUrl(id), capturadoEm: new Date().toISOString(),
      });
      router.dismissTo('/colecao');
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar. Tente de novo.');
    }
  }

  return (
    <View style={{ flex: 1, alignItems: 'center', padding: 24, backgroundColor: cores.fundo }}>
      <Image source={{ uri: spriteUrl(id) }} style={{ width: 200, height: 200 }} />
      <Text style={{ fontSize: 22, fontWeight: '900', color: cores.tinta }}>Você capturou {nome}!</Text>
      <TextInput value={apelido} onChangeText={setApelido} placeholder={`Apelido (padrão: ${nome})`} maxLength={20}
        style={{ alignSelf: 'stretch', backgroundColor: cores.branco, borderRadius: 14, padding: 14, marginTop: 16 }} />
      <Botao titulo="Salvar na coleção" onPress={confirmar} />
    </View>
  );
}
