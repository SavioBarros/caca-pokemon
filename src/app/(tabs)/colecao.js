
import { useCallback, useState } from 'react';

import {
  Alert,
  FlatList,
  Image,
  Text,
  View
} from 'react-native';

import { useFocusEffect } from 'expo-router';
import Botao from '../../components/Botao';
import { listar, remover } from '../../services/storage';
import { cores, tipos, tiposPt } from '../../theme';

export default function Colecao() {
  const [lista, setLista] = useState([]);

  // Recarrega sempre que a aba ganha foco.
  useFocusEffect(
    useCallback(() => {
      listar().then(setLista);
    }, [])
  );

  // Confirma a remoção do Pokémon.
  function libertar(p) {
    Alert.alert(
      'Libertar Pokémon',
      `Deseja mesmo libertar ${p.apelido}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Libertar',
          style: 'destructive',
          onPress: async () =>
            setLista(await remover(p.captureId))
        }
      ]
    );
  }

  return (
    <FlatList
      style={{
        backgroundColor: cores.fundo
      }}
      contentContainerStyle={{
        padding: 12,
        flexGrow: 1
      }}
      data={lista}
      keyExtractor={(p) => p.captureId}
      ListEmptyComponent={
        <Text
          style={{
            textAlign: 'center',
            marginTop: 80,
            color: cores.cinza
          }}
        >
          Nenhum Pokémon capturado ainda.
          {'\n'}
          Vá em Avistamentos e comece a caçada!
        </Text>
      }
      renderItem={({ item }) => (
        <View
          style={{
            backgroundColor: cores.branco,
            borderRadius: 18,
            padding: 12,
            marginBottom: 10,
            borderLeftWidth: 10,
            borderColor:
              tipos[item.tipos[0]] || cores.cinza
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12
            }}
          >
            <Image
              source={{ uri: item.sprite }}
              style={{
                width: 80,
                height: 80
              }}
            />

            <View>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '900',
                  color: cores.tinta
                }}
              >
                {item.apelido}
              </Text>

              <Text>
                {item.nome}, Nº {item.id}
              </Text>

              {/* Tradução apenas na exibição */}
              <Text style={{ color: cores.cinza }}>
                {item.tipos
                  .map((tipo) => tiposPt[tipo] || tipo)
                  .join(' / ')}
              </Text>

              <Text style={{ color: cores.cinza }}>
                {new Date(
                  item.capturadoEm
                ).toLocaleString('pt-BR')}
              </Text>
            </View>
          </View>

          <Botao
            titulo="Libertar"
            secundario
            onPress={() => libertar(item)}
          />
        </View>
      )}
    />
  );
}
