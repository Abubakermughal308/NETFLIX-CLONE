import { configureStore } from "@reduxjs/toolkit";
import moviesSliceReducer from "./moviesSlice";
import gptSliceReducer from "./gptSlice";

const appStore = configureStore({
  reducer: {
    movies: moviesSliceReducer,
    searchGpt: gptSliceReducer,
  },
});

export default appStore;
