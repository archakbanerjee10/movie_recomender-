import Movie_card from "../components/movie_card.jsx";
import {useState} from "react";
import {search} from "../api/api.js";
import{getFav} from "../api/api.js";
import "../css/Home.css"
import {useEffect} from "react";

function Home() {
    const[searchQeuery, setSearchQeuery] = useState("");

    const [movies, setMovies]=useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const getpopularmovies = async () => {
            try{
                const popularmovies = await getFav()
                setMovies(popularmovies);
            } catch (error) {
                console.log(error)
                setError("Something went wrong!")

            }
            finally {
                setLoading(false);

            }

        }
        getpopularmovies()
    },[])

    const handlesearch =async (e) => {
        e.preventDefault()
        if(!searchQeuery.trim()) return
        if(loading) return

        setLoading(true)
        try {
            const searchResults =  await search(searchQeuery);
            setMovies(searchResults);
            setError(null);
        }catch(error){
                console.log(error)
                setError("Something went wrong!")
            }finally {
                setLoading(false)
            }

    }

    return (
        <div className="home">
            {/* Search form OUTSIDE the grid */}
            <form onSubmit={handlesearch} className="search_form">
                <input
                    type='text'
                    placeholder="Search for Movies"
                    className="search_input"
                    value={searchQeuery}
                    onChange={(e)=> setSearchQeuery(e.target.value)}
                />
                <button type="submit" className="search_button">Search</button>
            </form>


            {error && <div className="error-message">{error}</div>}

            {loading ? (<div className="loading">loading</div>)
            :
                (
                    <div className="movies-grid">
                        {movies.map((movie) => (
                            <Movie_card movie={movie} key={movie.id}/>
                        ))}
                    </div>
                )
            }

            {/* Movies Grid */}

        </div>
    );
}

export default Home;