import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies, getGenres, getMoviesByGenre } from "../api/movieApi";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import SkeletonCard from "../components/SkeletonCard";

function Home() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [genres, setGenres] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchQuery, setSearchQuery] = useState("");

        // Fetch genres once
  useEffect(() => {
    async function loadGenres() {
      try {
        const data = await getGenres();
        setGenres(data.genres || []);
      } catch { /* empty */ }
    }
    loadGenres();
  }, []);

  // Fetch movies whenever search, genre, or page changes
  useEffect(() => {
    async function loadMovies() {
      setLoading(true);
      setError("");

      try {
        let data;

        if (searchQuery) {
          // Search takes priority
          data = await searchMovies(searchQuery, currentPage);
        } else if (selectedGenre) {
          // Filter by genre
          data = await getMoviesByGenre(selectedGenre, currentPage);
        } else {
          // Default popular movies
          data = await getPopularMovies(currentPage);
        }

        if (data?.results) {
          setMovies(data.results);
          setTotalPages(data.total_pages || 1);
        } else {
          setMovies([]);
          setTotalPages(1);
          setError("No results found.");
        }
      } catch {
        setMovies([]);
        setTotalPages(1);
        setError("Failed to load movies.");
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, [searchQuery, selectedGenre, currentPage]);

    const handleSearch = async (query, page = 1) => {
        if (!query) return;
        setLoading(true);
        setError("");

        const data = await searchMovies(query, currentPage);
        if (data?.results) {
            setMovies(data.results);
            setTotalPages(data.total_pages || 1);
            setCurrentPage(page);
        } else {
            setError("No Results Found.");
        }
        setLoading(false);
    };

    const handleGenreSelect = async (genreId) => {
        if (selectedGenre === genreId) {
            // Deselect genre
            setSelectedGenre(null);
            setCurrentPage(1);
            setLoading(true);
            const data = await getPopularMovies(1);
            setMovies(data.results || []);
            setTotalPages(data.total_pages || 1);
            setLoading(false);
            return;
        }
        setSelectedGenre(genreId);
        setCurrentPage(1);
        setLoading(true);
        const data = await getMoviesByGenre(genreId, 1);
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
        setLoading(false);
    };

    const getPageNumbers = () => {
    const maxPagesToShow = 5;
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxPagesToShow - 1);

    // adjust start if we are near the end
    start = Math.max(1, end - maxPagesToShow + 1);

    const pages = [];
    for (let i = start; i <= end; i++) {
        pages.push(i);
    }
    return pages;
    };

    if (loading) return <p className="p-10 text-center">Loading movies...</p>;
    if (error) return <p className="p-10 text-center text-red-400">{error}</p>;

    return (
        <main className="max-w-7xl mx-auto px-6 py-10">
            <SearchBar onSearch={handleSearch} />

            <div className="flex flex-wrap gap-3 mt-4">
                {genres.map(genre => (
                    <button
                        key={genre.id}
                        onClick={() => handleGenreSelect(genre.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                            selectedGenre === genre.id ? "bg-red-500 text-white" : "bg-gray-800 text-gray-200"
                        }`}
                    >
                        {genre.name}
                    </button>
                ))}
            </div>


            <h2 className="mt-10 mb-6 text-2xl font-bold tracking-wide">
                {selectedGenre ? `Genre: ${genres.find(g => g.id === selectedGenre)?.name}` : "Popular Movies"}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {loading
                    ? Array.from({ length: 10 }).map((_, i) => 
                        <SkeletonCard key={i} />)
                 : movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8 gap-2 flex-wrap items-center">
                <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-gray-800 rounded-full disabled:opacity-50"
                >
                    Previous
                </button>

                {getPageNumbers().map((page) => (
                    <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-4 py-2 rounded-full ${
                            page === currentPage
                                ? "bg-red-500 text-white"
                                : "bg-gray-800 text-gray-200 hover:bg-gray-700"
                        }`}
                    >
                        {page}
                    </button>
                ))}

                <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 bg-gray-800 rounded-full disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </main>
    );
}

export default Home;