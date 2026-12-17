import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = '@caca-pokemon:capturados';

export async function listar() {
  const json = await AsyncStorage.getItem(CHAVE);
  return json ? JSON.parse(json) : [];
}

export async function salvar(pokemon) {
  const lista = await listar();
  if (lista.some((p) => p.captureId === pokemon.captureId)) return; // evita duplicar
  await AsyncStorage.setItem(CHAVE, JSON.stringify([pokemon, ...lista]));
}

export async function remover(captureId) {
  const nova = (await listar()).filter((p) => p.captureId !== captureId);
  await AsyncStorage.setItem(CHAVE, JSON.stringify(nova));
  return nova;
}
