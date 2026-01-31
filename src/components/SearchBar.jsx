import { useState, useEffect } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(query);
    }, 1000); // wait 1000ms after typing stops

    return () => clearTimeout(handler); // cancel previous timeout
  }, [query, onSearch]);

  return (
    <div className="relative max-w-xl mx-auto">
      <input
        type="text"
        placeholder="Search for movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full px-5 py-4 rounded-full
             bg-gray-800/80 text-white
             placeholder-gray-400 outline-none ring-1
             ring-white/10 focus:ring-2
             focus:ring-white transition"
      />
    </div>
  );
}

export default SearchBar;
