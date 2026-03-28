import React, { useState } from "react";
import SearchBar from "../components/Searchbar";
import CategoryTabs from "../components/CategoryTabs";
import Results from "../components/Results";
import Loader from "../components/Loader";
import { fetchResults } from "../services/api";

const Home = () => {
  const [category, setCategory] = useState("all");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);

    const previous = JSON.parse(localStorage.getItem("searchHistory")) || [];
    localStorage.setItem("searchHistory", JSON.stringify([query, ...previous]));

    try {
      const data = await fetchResults(query, category);
      setResults(data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">

      {/* HERO SECTION */}
      <div className="flex flex-col items-center text-center pt-24 px-6">

        <h1 className="text-5xl md:text-6xl font-extrabold tracking-wide">
          Discover Everything <span className="text-pink-500">In One Place</span>
        </h1>

        <p className="mt-4 text-gray-400 text-lg">
          Search Books, Movies, and More Seamlessly 🚀
        </p>

        {/* Search Box Glass UI */}
        <div className="mt-10 bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/10 w-full max-w-3xl">

          <CategoryTabs
            selectedCategory={category}
            setSelectedCategory={setCategory}
          />

          <div className="mt-4">
            <SearchBar onSearch={handleSearch} />
          </div>

        </div>
      </div>

      {/* RESULTS SECTION */}
      <div className="mt-16 px-6">
        {loading ? <Loader /> : <Results results={results} />}
      </div>
    </div>
  );
};

export default Home;