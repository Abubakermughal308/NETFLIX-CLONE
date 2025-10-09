import { useDispatch, useSelector } from "react-redux";
import { OPTION_URL } from "../utills/constants";
import { addMovieTrailer } from "../utills/moviesSlice";
import { useEffect } from "react";

const useMovieTrailer = (movieId) =>{
      const dispatch = useDispatch();
      
      
  const movieTrailer = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/1311031/videos?language=en-US",
      OPTION_URL
    );
    
    const jsonData = await data?.json();
    // console.log(jsonData);
    const trailerVideo =   jsonData?.results?.filter((movie) => movie?.type === "Trailer") 
    dispatch(addMovieTrailer(trailerVideo[0]));
  };
  useEffect(() => {
    movieTrailer();
  }, []);
}
export default useMovieTrailer;