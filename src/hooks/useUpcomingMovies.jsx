import { useDispatch } from "react-redux";
import { OPTION_URL } from "../utills/constants";
import { addUpcomingMovies } from "../utills/moviesSlice";
import { useEffect } from "react";

const useUpcomingMovies=()=>{
         const dispatch = useDispatch();
      const handleUpcomingMovies = async ()=>{
          const data = await fetch('https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1', OPTION_URL);
          const json = await data?.json();
        //   console.log("json",json);
          dispatch(addUpcomingMovies(json?.results));
      }
      useEffect(()=>{
          handleUpcomingMovies()
      },[])
}
export default useUpcomingMovies;