import { useEffect, useState } from "react";
import { useSelector } from "react-redux"
import { Link, useParams } from "react-router-dom";

const TrailerTittle =()=>{
    const {cardId}=useParams();
    const movie = useSelector((store) => store?.movies?.nowPlayingMovies);
    if (!movie || movie.length === 0) return null;    
    const {original_title,overview,id} = movie[0];


    return(
        <div className="pl-2.5 pt-40 md:pl-16 md:pt-60 w-screen aspect-video absolute  text-white bg-gradient-to-r from-black ">
            <h1 className="text-xl md:text-4xl font-bold my-1.5">{original_title}</h1>
            <p className="w-4/12 text-sm hidden md:block">{overview}</p>
            <div className="mt-2 text-xs">
                <Link to={"/movieDetails/"+cardId}><button className="p-1.5 md:py-3 rounded-lg cursor-pointer md:px-8 text-xl hover:opacity-80 bg-white text-black  mr-1 "> Play</button></Link>
                <button className="p-1.5 md:py-3 rounded-lg cursor-pointer md:px-8 text-xl bg-gray-400 hover:opacity-90 text-white ">Over View</button>
            </div>
        </div>
    )
}
export default TrailerTittle;