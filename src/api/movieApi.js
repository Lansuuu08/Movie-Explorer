const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export async function getPopularMovies(page = 1) {
    const res = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
    );
    return res.json();
}

export async function searchMovies(query, page = 1) {
    const res = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`
    );
    return res.json();
}

export async function getMovieDetails(id) {
    const res = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
    );
    return res.json();
}

export async function getMovieTrailer(id) {
    const res = await fetch(
        `${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`
    );
    return res.json();
}

export async function getGenres() {
  const res = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`

  );
  return res.json();
}

export async function getMoviesByGenre(genreId, page = 1) {
  const res = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`

  );
  return res.json();
}
