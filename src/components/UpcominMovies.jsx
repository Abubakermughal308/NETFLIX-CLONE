import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";
import { Link } from "react-router-dom";
const UpcomingMovies = ()=>{
         const upcomingMoviesData = useSelector((store)=>store?.movies?.upcomingMovies);
   if(!upcomingMoviesData || upcomingMoviesData.length === 0) return null;
    
    return(
      
          <div className=" px-3 md:px-8"> 
  <h1 className="md:text-4xl text-2xl font-bold my-4 md:my-8 text-white">Upcoming Movies</h1> 
  <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-scrollbar:{display:none}] "> 
    <div className="flex space-x-2 md:space-x-4   " > 
      {upcomingMoviesData.map((movie) => (
        <div key={movie.id} className="flex-shrink-0 hover:shadow-lg  shadow-gray-700" >
             <Link to={`/movieDetails/${movie.id}`}><MovieCard poster_path={movie?.poster_path} /></Link>
        </div>
      ))}
    </div>
  </div>
</div>
      
    )
}
export default UpcomingMovies;