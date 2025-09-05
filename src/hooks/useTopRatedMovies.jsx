import { useDispatch } from "react-redux";
import { OPTION_URL } from "../utills/constants";
import { useEffect } from "react";
import { addTopRatedMovies } from "../utills/moviesSlice";

const useTopRatedMovies = () => {
  const dispatch = useDispatch();
  const handleTopRatedMovies = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1",
      OPTION_URL
    );
    const json = await data?.json();
    // console.log("json",json);
    dispatch(addTopRatedMovies(json?.results));
  };
  useEffect(() => {
    handleTopRatedMovies();
  }, []);
};
export default useTopRatedMovies;