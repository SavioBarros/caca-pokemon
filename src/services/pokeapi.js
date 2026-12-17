const API = 'https://pokeapi.co/api/v2/pokemon';

export const spriteUrl = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function sortearPokemons(qtd = 20) {
  const { results } = await getJson(`${API}?limit=1025`);
  // embaralha (Fisher-Yates) e pega os primeiros
  for (let i = results.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [results[i], results[j]] = [results[j], results[i]];
  }
  return results.slice(0, qtd).map((p) => ({ name: p.name, id: Number(p.url.split('/').filter(Boolean).pop()) }));
}

export const buscarPokemon = (id) => getJson(`${API}/${id}`);
