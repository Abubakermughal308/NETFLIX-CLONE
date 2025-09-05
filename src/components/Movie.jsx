import { useSelector } from "react-redux";
import Header from "./Header";

const Movie =()=>{
   const video = useSelector((store)=>store?.movies?.cardVideo);
    if(!video || video.length === 0) return null;
    const {key} = video;
    
  return <div className=" ">
    <Header/>
<iframe className="w-full aspect-video" src={"https://www.youtube.com/embed/"+key+"?autoplay=1"} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  </div>;
}
export default Movie;