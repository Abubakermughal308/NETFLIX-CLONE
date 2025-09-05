import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";
import { Link } from "react-router-dom";
const PopularMovies =()=>{
     const popularMoviesData = useSelector((store)=>store?.movies?.popularMovies);
   if(!popularMoviesData || popularMoviesData.length === 0) return null;
    
    return(
          <div className="md:pt-24 px-3 md:px-8"> 
  <h1 className="text-2xl md:text-4xl font-bold my-4 md:my-8 text-white">Popular Movies</h1> 
  <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-scrollbar:{display:none}]"> 
    <div className="flex space-x-2 md:space-x-4  " > 
      {popularMoviesData.map((movie) => (
        <div key={movie.id} className="flex-shrink-0  hover:shadow-lg  shadow-gray-700" >
            <Link to={`/movieDetails/${movie.id}`}><MovieCard poster_path={movie?.poster_path} /></Link>
        </div>
      ))}
    </div>
  </div>
</div>
      
    )
}
export default PopularMovies;