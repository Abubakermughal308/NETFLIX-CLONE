import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";
import { Link } from "react-router-dom";

const NowPlayingMovies = ()=>{
  
   const nowPlayingData = useSelector((store)=>store?.movies?.nowPlayingMovies);
   if(!nowPlayingData || nowPlayingData.length === 0) return null;
    
    return(
      <div className="w-full px-3 md:px-8  md:absolute">
          <div className="md:-mt-48  "> 
  <h1 className="text-2xl md:text-4xl font-bold my-4 md:my-8 text-white">Now Playing</h1> 
  <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-scrollbar:{display:none}]"> 
    <div className="flex space-x-2 md:space-x-4   md:pb-4 " > 
      {nowPlayingData.map((movie) => (
        <div key={movie.id} className="flex-shrink-0 hover:shadow-lg   shadow-gray-700" >
          <Link to={`/movieDetails/${movie.id}`}><MovieCard poster_path={movie?.poster_path} /></Link>
        </div>
      ))}
    </div>
  </div>
</div>
      </div>
    )
}
export default NowPlayingMovies;