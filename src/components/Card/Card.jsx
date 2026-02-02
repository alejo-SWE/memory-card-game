export default function Card({ pokemon, handleClick }) {
  return (
    <div id={pokemon.id} onClick={handleClick} className='pokemon-card'>
      <img src={pokemon.sprites.front_default} width='200px' height={'200px'} />
      <h2>{pokemon.name}</h2>
    </div>
  );
}
