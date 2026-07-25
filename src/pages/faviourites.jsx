import "../css/Faviourites.css"
import {useMovieContext} from "../context/Movie_context.jsx";
import movie_card from "../components/movie_card.jsx";
import Movie_card from "../components/movie_card.jsx";

function Favourites(){
    const {favorites}= useMovieContext();
    if (favorites){
        return(
            <div className="favorites-head">
                <h2>Favourites</h2>
                <div className="favorites">

                    {favorites.map((movie) => (
                        <Movie_card movie={movie} key={movie.id}/>
                    ))}
                </div>
            </div>


        )
    }
    return (
        <div className="fav-empty">
            <h2>no favourites yet</h2>
            <p>start adding movies to the favourite and then they will appear here </p>
        </div>
    )
}

export  default Favourites;