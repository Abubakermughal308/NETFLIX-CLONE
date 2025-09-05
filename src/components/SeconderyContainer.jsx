import MostPopularMovies from "./MostPopularMovies";
import NowPlayingMovies from "./NowPlayingMovies";
import PopularMovies from "./PopularMovies";
import TopRatedMovies from "./TopRatedMovies";
import UpcomingMovies from "./UpcominMovies";
const SeconderyContainer =()=>{
 
   
   
    return(
        <div>
            <NowPlayingMovies/>
            <PopularMovies/>
            <TopRatedMovies/>
            <UpcomingMovies/>
            <MostPopularMovies/>
        </div>
    )
}
export default SeconderyContainer;