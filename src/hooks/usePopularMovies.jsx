import { useDispatch } from "react-redux";
import { OPTION_URL } from "../utills/constants";
import { useEffect } from "react";
import { addPopularMovies } from "../utills/moviesSlice";

const usePopularMovies =()=>{
          const dispatch = useDispatch();
    const handlePopularMovies = async ()=>{
        const data = await fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', OPTION_URL);
        const json = await data?.json();
        // console.log("json",json);
        dispatch(addPopularMovies(json?.results));
    }
    useEffect(()=>{
        handlePopularMovies()
    },[])
}
export default usePopularMovies;
