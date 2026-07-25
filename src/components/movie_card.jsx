import "../css/MovieCard.css"
import {useMovieContext} from "../context/Movie_context.jsx";

function Movie_card({movie}) {
    const {isFavourites, addToFavorite,removeFromFavorite}=useMovieContext()

    const favorites = isFavourites(movie.id)

    function onfavbtnclick(e) {
        e.preventDefault();
        if(favorites) removeFromFavorite(movie.id)
        else addToFavorite(movie.id)


    }
    return (
        <div className="movie_card">
            <div className="movie_poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="fav-btn" onClick={onfavbtnclick}>♡</button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("")[0]}</p>
            </div>
        </div>
    )
    
}

export default Movie_card