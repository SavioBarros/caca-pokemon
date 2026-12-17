import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { sortearPokemons, spriteUrl } from '../../services/pokeapi';
import Botao from '../../components/Botao';
import { cores } from '../../theme';

export default function Avistamentos() {
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setLoading(true);
    setErro(false);
    try { setLista(await sortearPokemons()); }
    catch { setErro(true); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { carregar(); }, [carregar]);

  if (loading) return <ActivityIndicator size="large" color={cores.vermelho} style={{ flex: 1 }} />;
  if (erro) return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <Text style={{ textAlign: 'center' }}>Não foi possível buscar os Pokémon. Verifique sua conexão.</Text>
      <Botao titulo="Tentar novamente" onPress={carregar} />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: cores.fundo, padding: 8 }}>
      <FlatList
        data={lista}
        numColumns={2}
        keyExtractor={(p) => String(p.id)}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/pokemon/${item.id}`)}
            style={{ flex: 0.5, margin: 6, padding: 10, borderRadius: 20, backgroundColor: cores.branco, alignItems: 'center' }}>
            <Image source={{ uri: spriteUrl(item.id) }} style={{ width: 110, height: 110 }} />
            <Text style={{ fontWeight: '800', color: cores.tinta, textTransform: 'capitalize' }}>{item.name}</Text>
            <Text style={{ color: cores.cinza }}>Nº {item.id}</Text>
          </Pressable>
        )}
      />
      <Botao titulo="Sortear novos Pokémon" onPress={carregar} />
    </View>
  );
}
