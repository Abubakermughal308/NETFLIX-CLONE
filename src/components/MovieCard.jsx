import { Card_Image } from "../utills/constants";
const MovieCard = ({poster_path})=>{
    // console.log(poster_path);
    
    return(
        <div >
            <img className=" cursor-pointer w-24 md:w-36 md:h-48 rounded-sm appear" src={Card_Image + poster_path} alt="IMAGE" />
        </div>
    )
}
export default MovieCard;