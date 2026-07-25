import {createContext,useContext,useState,useEffect} from "react";


const MovieContext= createContext()

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider=({children})=>{
    const[favorites,setFavorites]=useState([])

    useEffect(() => {
        const storedFavs= localStorage.getItem("favorites");
        if (storedFavs) setFavorites(JSON.parse(storedFavs));
    }, []);

    useEffect(() => {
        localStorage.setItem("favorites",JSON.stringify(favorites));
    }, [favorites]);

    const addToFavorite = (movie)=>{
        setFavorites([...favorites,movie])
    }

    const removeFromFavorite = (movieID)=>{
        setFavorites(...favorites=>favorites.filter(movie=>movie.id != movieID))
    }

    const isFavorite=(movieID)=>{
        return favorites.some(movie=>movie.id === movieID)
    }


    const value ={
        favorites,
        addToFavorite,
        removeFromFavorite,
        isFavorite

    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}