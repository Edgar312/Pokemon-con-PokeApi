import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchPokemons = createAsyncThunk(
  "pokemon/fetchPokemons",
  async (offset) => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=6&offset=${offset}`);
    const data = await res.json();
    return data.results;
  }
);


export const searchPokemon = createAsyncThunk(
  "pokemon/searchPokemon",
  async (name) => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
    if (!res.ok) throw new Error("No encontrado");
    const data = await res.json();

    return [data]; 
  }
);

const pokemonSlice = createSlice({
  name: "pokemon",
  initialState: {
    list: [],
    selectedPokemon: null, 
  },
  reducers: {
    setSelectedPokemon: (state, action) => {
      state.selectedPokemon = action.payload;
    },
    clearSelected: (state) => {
      state.selectedPokemon = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemons.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(searchPokemon.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(searchPokemon.rejected, () => {
        alert("¡Ese Pokémon no existe!");
      });
  },
});

export const { setSelectedPokemon, clearSelected } = pokemonSlice.actions;
export default pokemonSlice.reducer;