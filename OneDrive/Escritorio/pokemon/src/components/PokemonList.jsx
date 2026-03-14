import { useDispatch } from "react-redux";
import { setSelectedPokemon } from "../store/PokemonSlice";

export default function PokemonList({ pokemons = [] }) {
  const dispatch = useDispatch();

  const handleDetails = async (name) => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = await res.json();
    dispatch(setSelectedPokemon(data));
  };

  return (
    <>
      {pokemons.map((pokemon) => (
        <div 
          key={pokemon.name} 
          className="pokemon-card" 
          onClick={() => handleDetails(pokemon.name)}
        >
          <p>{pokemon.name}</p>
          <small>Click para ver stats</small>
        </div>
      ))}
    </>
  );
}