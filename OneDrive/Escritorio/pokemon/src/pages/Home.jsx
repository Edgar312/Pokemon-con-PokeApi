import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPokemons, searchPokemon, clearSelected, setSelectedPokemon } from "../store/PokemonSlice";

import PokemonList from "../components/PokemonList";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import PokemonModal from "../components/PokemonModal";

export default function Home() {
  const dispatch = useDispatch();
  const { list, selectedPokemon } = useSelector((state) => state.pokemon);
  const [page, setPage] = useState(0);

  useEffect(() => {
    dispatch(fetchPokemons(page * 6));
  }, [page, dispatch]);

  const handleSearch = (name) => {
    if (name.trim() === "") {
      dispatch(fetchPokemons(page * 6));
    } else {
      dispatch(searchPokemon(name));
    }
  };

  const handleOpenStats = async (pokemon) => {
    if (pokemon.stats) {
      dispatch(setSelectedPokemon(pokemon));
    } else {
      const res = await fetch(pokemon.url);
      const data = await res.json();
      dispatch(setSelectedPokemon(data));
    }
  };

  return (
    <div className="container">
      <h1>Pokemones</h1>
      
      <SearchBar onSearch={handleSearch} />

      <div className="pokemon-grid">
        {list.map((p) => (
          <div key={p.name} className="pokemon-card" onClick={() => handleOpenStats(p)}>
             <img 
              src={p.sprites ? p.sprites.other["official-artwork"].front_default : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.url.split('/')[6]}.png`} 
              alt={p.name}
            />
            <p>{p.name}</p>
          </div>
        ))}
      </div>

      <Pagination page={page} setPage={setPage} />

      {selectedPokemon && (
        <PokemonModal 
          pokemon={selectedPokemon} 
          onClose={() => dispatch(clearSelected())} 
        />
      )}
    </div>
  );
}