const BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';

export default async function fetchPokemon(pokemonId) {
  const fetchUrl = `${BASE_URL}${pokemonId}`;
  const response = await fetch(fetchUrl, { mode: 'cors' });
  if (!response.ok) {
    throw new Error(
      `Something went wrong while fetching pokemon #${pokemonId}... ${response.status}`
    );
  }

  const rawData = await response.json();
  return rawData;
}
