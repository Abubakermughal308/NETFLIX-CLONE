import { createBrowserRouter , RouterProvider } from "react-router-dom"
import Body from "./components/Body"
import Browse from "./components/Browse"
import { Provider } from "react-redux"
import appStore from "./utills/appStore"
import useOnlinestatus from "./hooks/useOnlineStatus"
import MovieDetails from "./components/MovieDetails"
import Movie from "./components/Movie";
import TvShows from "./components/TvShows"
const appRouter = createBrowserRouter([
  {
    path:"/",
    element:<Browse/>
  },
  {
    path:"/browse",
    element:<Browse/>
   
  },
   {
    path:"/movieDetails/:cardId",
    element : <MovieDetails/>
  },
  {
    path:"/movie",
  element:<Movie/>
  },
  {
    path:"/tvShows",
    element:<TvShows/>
  }
])
function App() {
  const status = useOnlinestatus()
  
  return status === false ?  <h1 className="text-white text-center text-3xl mt-5">Seems like Your internet is OFF <br />Go check and try again</h1> : (
    
     <>
      <Provider store={appStore}>
   <RouterProvider router={appRouter}/>
      </Provider>
      </>
    
    
  )
}

export default App
