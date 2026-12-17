
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Image,
  ScrollView,
  Text,
  Vibration,
  View
} from 'react-native';

import {
  router,
  useFocusEffect,
  useLocalSearchParams
} from 'expo-router';

import { Accelerometer } from 'expo-sensors';
import Botao from '../../components/Botao';
import Pokebola from '../../components/Pokebola';
import { useShake } from '../../hooks/useShake';
import { buscarPokemon, spriteUrl } from '../../services/pokeapi';
import { cores, tipos, tiposPt } from '../../theme';

export default function Detalhes() {
  const { id } = useLocalSearchParams();

  const [pokemon, setPokemon] = useState(null);
  const [status, setStatus] = useState('parado');
  const [erro, setErro] = useState(false);
  const [temSensor, setTemSensor] = useState(true);

  // Controle da animação e da tentativa de captura.
  const giro = useRef(new Animated.Value(0)).current;
  const tentativa = useRef(null);
  const animacao = useRef(null);

  // Cancela a captura e interrompe a animação.
  const cancelar = useCallback(() => {
    tentativa.current = null;

    const atual = animacao.current;
    animacao.current = null;

    atual?.stop();
    giro.setValue(0);

    setStatus('parado');
  }, [giro]);

  // Busca os dados do Pokémon na API.
  const carregar = useCallback(() => {
    setErro(false);

    buscarPokemon(id)
      .then(setPokemon)
      .catch(() => setErro(true));
  }, [id]);

  useEffect(() => {
    carregar();

    Accelerometer.isAvailableAsync()
      .then(setTemSensor);
  }, [carregar]);

  // Cancela qualquer tentativa ao sair da tela.
  useFocusEffect(
    useCallback(() => cancelar, [cancelar])
  );

  function iniciarCaptura() {
    // Impede duas tentativas simultâneas.
    if (tentativa.current) return;

    tentativa.current = {
      arremessou: false
    };

    setStatus('aguardando');
  }

  function arremessar() {
    const atual = tentativa.current;

    if (!atual || atual.arremessou) return;

    // Bloqueia novos arremessos imediatamente.
    atual.arremessou = true;

    setStatus('animando');

    Vibration.vibrate(200);
  }

  // O sensor só fica ativo enquanto aguarda o arremesso.
  useShake(status === 'aguardando', arremessar);

  // Animação de suspense da captura.
  useEffect(() => {
    if (status !== 'animando') return;

    const atual = tentativa.current;

    if (!atual || !pokemon) return;

    const passo = (v) =>
      Animated.timing(giro, {
        toValue: v,
        duration: 220,
        useNativeDriver: true
      });

    // Cada sequência representa um balanço completo.
    // A sequência é repetida três vezes.
    const anim = Animated.sequence(
      Array.from({ length: 3 }, () =>
        Animated.sequence([
          passo(1),
          passo(-1),
          passo(0)
        ])
      )
    );

    animacao.current = anim;

    anim.start(({ finished }) => {
      // Não conclui a captura se a animação foi cancelada
      // ou se o usuário saiu da tela.
      if (
        !finished ||
        tentativa.current !== atual ||
        animacao.current !== anim
      ) {
        return;
      }

      animacao.current = null;
      tentativa.current = null;

      // Mantém a probabilidade original de 60%.
      if (Math.random() < 0.6) {
        setStatus('parado');

        router.replace({
          pathname: '/apelido',
          params: {
            id,
            nome: pokemon.name,
            tipos: pokemon.types
              .map((t) => t.type.name)
              .join(','),
            captureId: `${id}-${Date.now()}`
          }
        });
      } else {
        setStatus('fugiu');
      }
    });

    return () => {
      if (animacao.current === anim) {
        animacao.current = null;
      }

      anim.stop();
    };
  }, [status, giro, id, pokemon]);

  // Tratamento de erro.
  if (erro) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          padding: 24
        }}
      >
        <Text style={{ textAlign: 'center' }}>
          Não foi possível carregar este Pokémon.
        </Text>

        <Botao
          titulo="Tentar novamente"
          onPress={carregar}
        />
      </View>
    );
  }

  // Indicador de carregamento.
  if (!pokemon) {
    return (
      <ActivityIndicator
        size="large"
        color={cores.vermelho}
        style={{ flex: 1 }}
      />
    );
  }

  // Define a cor temática com base no primeiro tipo.
  const corPrincipal =
    tipos[pokemon.types[0]?.type.name] || cores.cinza;

  return (
    <ScrollView
      style={{
        backgroundColor: cores.branco
      }}
      contentContainerStyle={{
        alignItems: 'center',
        padding: 24,
        backgroundColor: corPrincipal + '22',
        flexGrow: 1
      }}
    >
      {/* Círculo branco atrás da imagem */}
      <View
        style={{
          width: 240,
          height: 240,
          borderRadius: 120,
          backgroundColor: cores.branco,
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Image
          source={{ uri: spriteUrl(id) }}
          style={{
            width: 220,
            height: 220
          }}
        />
      </View>

      {/* Nome do Pokémon */}
      <Text
        style={{
          fontSize: 28,
          fontWeight: '900',
          color: cores.tinta,
          textTransform: 'capitalize'
        }}
      >
        {pokemon.name}
      </Text>

      {/* Etiquetas dos tipos em português */}
      <View
        style={{
          flexDirection: 'row',
          gap: 8,
          marginVertical: 8
        }}
      >
        {pokemon.types.map(({ type }) => (
          <Text
            key={type.name}
            style={{
              backgroundColor:
                tipos[type.name] || cores.cinza,
              color: cores.branco,
              paddingHorizontal: 14,
              paddingVertical: 4,
              borderRadius: 12
            }}
          >
            {tiposPt[type.name] || type.name}
          </Text>
        ))}
      </View>

      {/* Altura e peso */}
      <Text>
        Altura: {pokemon.height / 10} m
        {'    '}
        Peso: {pokemon.weight / 10} kg
      </Text>

      {/* Área de captura */}
      {status === 'aguardando' ||
      status === 'animando' ? (
        <>
          <Animated.View
            style={{
              margin: 20,
              transform: [
                {
                  rotate: giro.interpolate({
                    inputRange: [-1, 1],
                    outputRange: ['-30deg', '30deg']
                  })
                }
              ]
            }}
          >
            <Pokebola />
          </Animated.View>

          <Text>
            {status === 'animando'
              ? 'Será que capturou?'
              : 'Agite o celular para arremessar a Pokébola!'}
          </Text>

          {/* Alternativa para dispositivos sem sensor */}
          {status === 'aguardando' && !temSensor && (
            <Botao
              titulo="Simular arremesso (sem sensor)"
              onPress={arremessar}
            />
          )}

          <Botao
            titulo="Cancelar"
            secundario
            onPress={cancelar}
          />
        </>
      ) : (
        <>
          {status === 'fugiu' && (
            <Text
              style={{
                color: cores.vermelho,
                fontWeight: '800',
                marginTop: 16
              }}
            >
              O Pokémon escapou!
            </Text>
          )}

          <Botao
            titulo={
              status === 'fugiu'
                ? 'Tentar novamente'
                : 'Capturar'
            }
            onPress={iniciarCaptura}
          />

          <Botao
            titulo="Voltar"
            secundario
            onPress={() => router.back()}
          />
        </>
      )}
    </ScrollView>
  );
}
