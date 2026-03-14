import { useState } from "react";
export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Buscar Pokémon..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>
    </div>
  );
}