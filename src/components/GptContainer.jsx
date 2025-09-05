import { NETFLIX_BG } from "../utills/constants";
import GptContent from "./GptContent";
import GptSearch from "./GptSearch";

const GptContainer = ()=>{
    return (
        <div>
            <img className="fixed" src={NETFLIX_BG} alt="" />
        <div className="absolute">
             <GptSearch/>
         <GptContent/>
        </div>
        </div>
    )
}
export default GptContainer;