import { useDispatch } from "react-redux";
import { addNowPlayingMovies } from "../utills/moviesSlice";
import { useEffect } from "react";
import { OPTION_URL } from "../utills/constants";

const useNowPlayingMovies = () =>{
        const dispatch = useDispatch();
    const handleNowPlayingMovies = async ()=>{
        const data = await fetch('https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1', OPTION_URL);
        const json = await data?.json();
        // console.log("json",json);
        dispatch(addNowPlayingMovies(json?.results));
    }
    useEffect(()=>{
        handleNowPlayingMovies()
    },[])
}
export default useNowPlayingMovies;