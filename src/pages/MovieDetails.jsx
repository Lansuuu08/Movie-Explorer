import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails, getMovieTrailer } from "../api/movieApi";
import TrailerModal from "../components/TrailerModal";

function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [trailer, setTrailer] = useState(null);
    const [isTrailerOpen, setIsTrailerOpen] = useState(false);

    useEffect(() => {
        getMovieDetails(id).then(setMovie);

        async function fetchTrailer() {
            const data = await getMovieTrailer(id);
            const vid = data.results?.find(v => v.type === "Trailer" && v.site === "YouTube");
            if (vid) {
                setTrailer(vid.key || null);
            }
        }
        fetchTrailer();
    }, [id]);

    if (!movie) {
        return <p className="p-10 text-center">Loading...</p>;
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row gap-10">
            <img className="w-full md:w-80 rounded-xl shadow-2xl" 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title} 
            />

            <div>
                <h1 className="text-4xl font-extrabold mb-4">
                    {movie.title}
                </h1>

                <p className="text-gray-300 leading-relaxed mb-6">
                    {movie.overview}
                </p>

                <button
                    onClick={() => setIsTrailerOpen(true)}
                    className="px-6 py-3 rounded-full bg-red-500 hover:bg-red-800 transition mb-4 hover:cursor-pointer">
                        
                       ▶ Watch Trailer
                        
                        </button>
                        
                <div className="flex gap-6 text-sm">
                    <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">
                        Rating: {movie.vote_average?.toFixed(1)}
                    </span> 

                    <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">
                        Release Date: {movie.release_date}
                    </span>

                    <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">
                        Runtime: {movie.runtime} mins
                    </span>
                    </div>
                </div>

                {isTrailerOpen && <TrailerModal videoKey={trailer} onClose={() => setIsTrailerOpen(false)} />}
            </div>
        </div>
    );
}

export default MovieDetails;