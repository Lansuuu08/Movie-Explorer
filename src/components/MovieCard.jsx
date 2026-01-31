import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";

function MovieCard({ movie }) {
    return (
        <div className="relative group">
            <FavoriteButton movie={movie} />
        
        <Link to={`/movie/${movie.id}`}> 
        < div className="rounded-xl overflow-hidden bg-gray-900 shadow-lg">
            <img 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                alt={movie.title}
                className="w-full h-[320px] object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end"></div>
            <div className="p-4">
                <h3 className="font-bold text-lg leading-tight">{movie.title}</h3>
                <p className="text-sm text-gray-300">
                    Rating: {movie.vote_average?.toFixed(1)}
                </p>
                <p className="text-sm text-gray-300">
                    Release Date: {movie.release_date?.slice(0, 4)}
                </p>
            </div>
        </div>
        
        </Link>
        </div>
    );
}

export default MovieCard;