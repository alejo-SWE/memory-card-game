import { useState, useEffect } from 'react';
import fetchPokemon from '../../services/pokemonAPI.js';
import Card from '../Card/Card.jsx';

const pokedex = [];

export default function Game() {
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [pokemonIds, setPokemonIds] = useState(() => getRandomPokemonIds(6));
  const [pokemons, setPokemons] = useState([]);
  const [visited, setVisited] = useState([]);

  useEffect(() => {
    async function loadPokemons() {
      const promises = pokemonIds.map((id) => getPokemon(id));
      const rawPokemons = await Promise.all(promises);

      setPokemons(rawPokemons);
    }

    loadPokemons();
  }, [pokemonIds]);

  function handleClick(e) {
    const pokemonId = e.target.closest('.pokemon-card').id || false;
    if (visited.includes(Number(pokemonId))) {
      console.log('LOSER');
      setVisited([]);
      setScore(0);
      setRound(1);
      setPokemonIds(() => getRandomPokemonIds(6));
      return;
    }
    setScore((prev) => prev + 1);
    setVisited((prev) => [...prev, Number(pokemonId)]);
    const shuffledPokemon = shufflePokemon(pokemonIds);
    setPokemonIds(shuffledPokemon);

    if (visited.length + 1 === pokemonIds.length) {
      newRound();
    }
  }

  function newRound() {
    setRound((prev) => prev + 1);
    setVisited([]);

    const newRoundPokemon = getRandomPokemonIds(6);
    const inOrderPokemon = [...pokemonIds, ...newRoundPokemon];
    const shuffledPokemon = shufflePokemon(inOrderPokemon);
    setPokemonIds(shuffledPokemon);
  }

  const cards = pokemons.map((p) => (
    <Card pokemon={p} handleClick={handleClick} key={p.name} />
  ));

  return (
    <>
      <button onClick={newRound}>Next Round</button>
      <h1> SCORE: {score}</h1>
      <h1> ROUND: {round} </h1>
      <div className='cards-container'>{cards}</div>
    </>
  );
}

function getRandomPokemonIds(count) {
  const pokemonIds = [];

  for (let i = 0; i < count; i += 1) {
    let id = Math.floor(Math.random() * 1025) + 1;
    while (pokemonIds.includes(id)) {
      id = Math.floor(Math.random() * 1025) + 1;
    }
    pokemonIds.push(id);
  }

  return pokemonIds;
}
async function getPokemon(id) {
  const savedPokemon = pokedex.find((p) => p.id === id);

  if (savedPokemon) {
    return savedPokemon;
  }

  const pokemon = await fetchPokemon(id);
  pokedex.push(pokemon);
  return pokemon;
}
function shufflePokemon(inOrderPokemon) {
  const shuffledPokemon = [];
  while (shuffledPokemon.length !== inOrderPokemon.length) {
    const candidateIndex = Math.floor(Math.random() * inOrderPokemon.length);
    const candidate = inOrderPokemon[candidateIndex];
    if (shuffledPokemon.includes(candidate)) continue;
    shuffledPokemon.push(candidate);
  }
  return shuffledPokemon;
}
