import { useDispatch } from "react-redux";
import { OPTION_URL } from "../utills/constants";
import { addTvShows } from "../utills/moviesSlice";
import { useEffect } from "react";

const useTvShows=()=>{
      const dispatch = useDispatch();
    const handleTvShows = async ()=>{
        const data = await fetch('https://api.themoviedb.org/3/trending/tv/day?language=en-US', OPTION_URL);
        const json = await data?.json();
        // console.log("json",json);
        dispatch(addTvShows(json?.results));
    }
    useEffect(()=>{
        handleTvShows()
    },[])
}
export default useTvShows;