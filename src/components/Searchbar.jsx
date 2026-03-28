import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setQuery("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center bg-white/10 backdrop-blur-xl border border-white/10 rounded-full px-4 py-2 shadow-xl w-full"
    >
      <input
        type="text"
        placeholder="Search books, movies, anything..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="bg-transparent text-white placeholder-gray-400 outline-none w-full px-2"
      />

      <button
        type="submit"
        className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2 rounded-full font-semibold hover:scale-105 transition transform shadow-lg"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;