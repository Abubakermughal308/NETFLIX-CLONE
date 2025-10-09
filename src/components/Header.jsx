import { useDispatch, useSelector } from "react-redux";
import { toggleSearchPage } from "../utills/gptSlice";
import { Link } from "react-router-dom";

const Header = () => {
  const dispatch = useDispatch();
  const handleToggleFunc = () => {
    dispatch(toggleSearchPage());
  };
    const toggleGptPage = useSelector((store) => store?.searchGpt?.toggleValue);

  return (
    <header className="flex justify-between w-full  md:z-50    bg-gradient-to-b from-black px-1.5 sticky top-0 ">
      <div className="flex gap-x-6">
        <Link to={"/browse"}><img
          className="w-28 md:w-36 h-20 pl-3.5 "
          src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-07-24/consent/87b6a5c0-0104-4e96-a291-092c11350111/019808e2-d1e7-7c0f-ad43-c485b7d9a221/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
          alt="Netflix-logo"
        /></Link>
        {!toggleGptPage &&
  <ul className="text-gray-500 hidden md:flex justify-center items-center text-lg gap-x-4.5 ">
          <Link to={"/browse"}><li className="cursor-pointer hover:text-gray-400 visited:bg-white  ">Home</li></Link>
          <Link to={"/tvShows"}><li className="cursor-pointer hover:text-gray-400 ">Tv Shows</li></Link>
          <li className="cursor-pointer hover:text-gray-400 ">Movies</li>
          <li className="cursor-pointer hover:text-gray-400 ">Games</li>
          <li className="cursor-pointer hover:text-gray-400 ">
            New and Popular
          </li>
          <li
            className="cursor-pointer text-red-800 hover:text-red-600 font-bold"
            onClick={handleToggleFunc}
          >
            GPT Suggestions{" "}
          </li>
        </ul>
        }
      
      </div>
      <div className="flex mr-3 ">
        <img
          className="w-8 h-8 mt-5.5 rounded "
          src="https://i.pinimg.com/736x/92/b4/e7/92b4e7c57de1b5e1e8c5e883fd915450.jpg"
          alt="Lgog-img"
        />
        <button className=" text-base ml-0.5 mb-1.5 text-white cursor-pointer">
          (Sign Out)
        </button>
      </div>
    </header>
  );
};
export default Header;
