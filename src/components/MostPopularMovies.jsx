import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";
import { Link } from "react-router-dom";
const MostPopularMovies=()=>{
   const mostpopularMoviesData = useSelector((store)=>store?.movies?.popularMovies);
   if(!mostpopularMoviesData || mostpopularMoviesData.length === 0) return null;
    
    return(
      
          <div className="pt-4 px-3 md:px-8"> 
  <h1 className="text-3xl md:text-4xl sm:text-center font-bold my-4 md:my-8 text-white">Most Popular Movies</h1> 
  <div className="w-full flex "> 
    <div className="flex md:space-x-4 flex-wrap justify-center " > 
      {mostpopularMoviesData.map((movie) => (
        <div key={movie.id} className="md:w-36 mx-2 my-3 hover:shadow-lg  shadow-gray-700 " >
           <Link to={`/movieDetails/${movie.id}`}><MovieCard poster_path={movie?.poster_path} /></Link>
        </div>
      ))}
    </div>
  </div>
</div>
      
    )
}
export default MostPopularMovies;