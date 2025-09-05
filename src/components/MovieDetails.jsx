import { Link, useParams } from "react-router-dom";
import useMovieDetails from "../hooks/useMovieDetails";
import { Card_Image } from "../utills/constants";
import { useSelector } from "react-redux";
import Header from "./Header.jsx";
import useMovieVideo from "../hooks/useMovieVideo.jsx";
import MostPopularMovies from "./MostPopularMovies.jsx";
const MovieDetails = () => {
  const { cardId } = useParams();
  useMovieVideo(cardId);
  useMovieDetails(cardId);
  const movieDetails = useSelector((store) => store?.movies?.cardDetails);
  if (!movieDetails || movieDetails.length === 0) return null;
  const {
    poster_path,
    overview,
    release_date,
    genres,
    origin_country,
    original_language,
    popularity,
    status,
    original_title,
    vote_count,
  } = movieDetails;
  return (
    <div>
      <Header />
      <div className="md:flex  text-white md:mx-10 mx-2 my-2.5 w-full ">
        <div className=" w-full md:w-10/12 flex gap-2.5">
          <div className="flex-shrink-0  ">
            <img
              className=" cursor-pointer w-28 md:w-52 md:h-72 rounded-sm"
              src={Card_Image + poster_path}
              alt="IMAGE"
            />
          </div>
          <div className="mx-1">
            <h1 className="md:text-4xl text-2xl font-bold">{original_title}</h1>
            <div className="mt-2.5">
              {original_language} <span className="opacity-60 mx-1">|</span>
              {"  "}
              {release_date}
              <span className="opacity-60 mx-1">|</span>
              {"  "}
              {origin_country}
              <span className="opacity-60 mx-1">|</span>
              {"  "}
              {status}
            </div>
            <p className="hidden md:block mt-2 opacity-80 w-[80%]">{overview}</p>
            <div className="mt-4 my-2 ">
              <Link to={`/movie`}className="cursor-pointer" >
                {" "}
                <button  className=" px-1 md:px-3 py-2.5 bg-green-600 text-md md:text-lg mr-1.5 rounded-lg hover:opacity-85 cursor-pointer">
                  Watch Free
                </button>
              </Link>
              <button className="px-1 md:px-3 py-2.5 bg-gray-700 text-md md:text-lg rounded-lg cursor-pointer hover:opacity-75">
                Share
              </button>
            </div>
          </div>
        </div>
        <div className="h-56 w-0.5 bg-gray-500 hidden md:block"></div>
        <div className="md:flex w-3/12 mx-4 mt-10 hidden ">
          <h1 className="text-3xl mr-1">⭐</h1>
          <h1 className="text-5xl font-bold text-amber-300">
            {Math.round(popularity / 100)}.0
          </h1>
          <span className="text-5xl text-gray-500">/10</span>
        </div>
      </div>
      <MostPopularMovies/>
    </div>
  );
};
export default MovieDetails;
