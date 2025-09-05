import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import SeconderyContainer from "./SeconderyContainer";
import MainContainer from "./MainContainer";
import useMovieTrailer from "../hooks/useMovieTrailer";
import usePopularMovies from "../hooks/usePopularMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useUpcomingMovies from "../hooks/useUpcomingMovies";
import useMostPopularMovies from "../hooks/useMostPopularMovies";
import Header from "./Header";
import { useSelector } from "react-redux";
import GptContainer from "./GptContainer";
import useTvShows from "../hooks/useTvShows";
const Browse = () => {
  const toggleGptPage = useSelector((store) => store?.searchGpt?.toggleValue);
  useNowPlayingMovies();
  useMovieTrailer();
  usePopularMovies();
  useTopRatedMovies();
  useUpcomingMovies();
  useMostPopularMovies();
  useTvShows();
  return (
    <div>
      <Header />
      {toggleGptPage ? (
        <GptContainer />
      ) : (
        <>
          <MainContainer />
          <SeconderyContainer />
        </>
      )}
    </div>
  );
};
export default Browse;
