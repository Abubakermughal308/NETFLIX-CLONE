import { useEffect } from "react"
import { OPTION_URL } from "../utills/constants";
import { useDispatch } from "react-redux";
import { addCardDetails } from "../utills/moviesSlice";

const useMovieDetails =(cardId)=>{
    const dispatch = useDispatch();
    const handleMovieDetails = async(cardId)=>{        
        const data =await fetch("https://api.themoviedb.org/3/movie/"+cardId+"?language=en-US" , OPTION_URL)
        const jsonData= await data.json();
        dispatch(addCardDetails(jsonData));
        console.log(jsonData);
        
        
    }
    useEffect(()=>{
        handleMovieDetails(cardId);
    },[])
}
export default useMovieDetails;