import { useEffect } from "react";
import { OPTION_URL } from "../utills/constants";
import { useDispatch } from "react-redux";
import { addCardVideo } from "../utills/moviesSlice";
const useMovieVideo = (cardId) => {
  const dispatch = useDispatch();
  const handleMovieVideo = async (cardId) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/" + cardId + "/videos?language=en-US",
      OPTION_URL
    );
    const jsonData = await data.json();
    const video = jsonData?.results?.filter(
      (movie) => movie?.type === "Trailer"
    );
    dispatch(addCardVideo(video[0]));
  };
  useEffect(() => {
    handleMovieVideo(cardId);
  }, []);
};
export default useMovieVideo;
