import { createSlice } from "@reduxjs/toolkit";
import useMostPopularMovies from "../hooks/useMostPopularMovies";

const movieSlice = createSlice({
  name: "movies",
  initialState: {
    nowPlayingMovies: null,
    movieTrailer :null,
    popularMovies:null,
    topRatedMovies:null,
    upcomingMovies:null,
    mostPopularMovies:null,
    cardDetails:null,
    cardVideo:null,
    tvShows:null,
  },
  reducers: {
    addNowPlayingMovies: (state, action) => {
      state.nowPlayingMovies=action.payload;
    },
    addMovieTrailer: (state, action) => {
      state.movieTrailer=action.payload;
    },
    addPopularMovies :( state ,action)=>{
      state.popularMovies = action.payload;
    },
    addTopRatedMovies:(state,action)=>{
      state.topRatedMovies = action.payload;
    },
    addUpcomingMovies :(state ,action)=>{
      state.upcomingMovies =action.payload;
    },
    addMostPopularMovies:(state ,action)=>{
      state.mostPopularMovies =action.payload;
    },
    addCardDetails:(state , action)=>{
      state.cardDetails = action.payload;
    },
    addCardVideo:(state , action)=>{
      state.cardVideo = action.payload;
    }
    },
    addTvShows:(state , action)=>{
      state.tvShows = action.payload;
    }
  });
export const { addNowPlayingMovies,addMovieTrailer , addPopularMovies ,addTopRatedMovies,  addUpcomingMovies ,addMostPopularMovies,addCardDetails,addCardVideo,addTvShows} = movieSlice.actions;
export default movieSlice.reducer;
