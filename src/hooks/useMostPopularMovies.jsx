import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { OPTION_URL } from "../utills/constants";
import { addMostPopularMovies } from "../utills/moviesSlice";

const useMostPopularMovies=()=>{
       const dispatch = useDispatch();
    const handleMostPopularMovies = async ()=>{
        const data = await fetch('https://api.themoviedb.org/3/person/popular?language=en-US&page=2', OPTION_URL);
        const json = await data?.json();
        // console.log("json",json);
        dispatch(addMostPopularMovies(json?.results));
    }
    useEffect(()=>{
        handleMostPopularMovies();
    },[])
}
export default useMostPopularMovies;