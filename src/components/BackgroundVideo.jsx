         import { useSelector } from "react-redux";

const BackgroundVideo = () => {
    const videoBg = useSelector((store)=>store?.movies?.movieTrailer);
    if(!videoBg || videoBg.length === 0) return null;
    const {key} = videoBg;
    
  return <div className="w-screen md:-mt-22  overflow-x-hidden ">
<iframe
  className="w-full aspect-video overflow-x-hidden"
  src={`https://www.youtube-nocookie.com/embed/${key}?autoplay=1&mute=1&loop=1&controls=0&modestbranding=1&disablekb=1&playlist=${key}&rel=0`}
  title="YouTube video player"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
  referrerPolicy="strict-origin-when-cross-origin"
  frameBorder="0"
></iframe>
  </div>;
};
export default BackgroundVideo;
