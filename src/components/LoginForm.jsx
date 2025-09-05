import { useState, useRef } from "react";
import { checkValidateData } from "../utills/checkValidateData";
import { Navigate, useNavigate } from "react-router-dom";


const LoginForm = () => {
  const [isLogedIn, setIsLogedIn] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate()
  const handleLogedIn = () => {
    setIsLogedIn(!isLogedIn);
  };
  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);
  const handleValidations = () => {
    const message = checkValidateData(
      !isLogedIn ? name.current.value : undefined,
      email.current.value,
      password.current.value
    );
    setErrorMessage(message);
  
    
    if(message === true) {
      navigate("/browse")
    };
    return;

    
   
  };
  return (
    <div className="absolute top-0 w-full ">
      <header>
        <img
          className=" w-28 h-20 md:w-56 md:h-24 pl-3.5 bg-gradient-to-b from-black"
          src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-07-24/consent/87b6a5c0-0104-4e96-a291-092c11350111/019808e2-d1e7-7c0f-ad43-c485b7d9a221/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png
"
          alt="Netflix-logo"
        />
      </header>
      <form
        className=" w-8/12 md:w-4/12  rounded-sm opacity-85  mx-auto right-0 left-0 my-9  px-6 py-9 bg-black text-white flex justify-center flex-col"
        onSubmit={(e) => e.preventDefault()}
      >
        <h1 className="md:text-4xl text-2xl my-5 font-bold ">
          {isLogedIn ? "Sign In" : "Sign Up"}
        </h1>
        {!isLogedIn && (
          <input
            ref={name}
            className="outline-none p-3 md:p-4 rounded-base bg-gray-700 my-2 md:my-3.5"
            type="text"
            placeholder="Name"
          />
        )}
        <input
          ref={email}
          className="p-3 md:p-4 rounded-base outline-none bg-gray-700 my-2 md:my-3.5"
          type="email"
          placeholder="Enter your Email"
        />
        <input
          ref={password}
          className="p-3 md:p-4 rounded-base outline-none bg-gray-700 my-2 md:my-3.5 "
          type="password"
          placeholder="Password"
        />
        <button
          className=" p-2 md:p-4 rounded-base my-3.5 text-xl font-bold bg-red-600 cursor-pointer"
          onClick={handleValidations}
        >
          {isLogedIn ? "Sign In" : "Sign Up"}
        </button>
        <p className="text-red-800 md:text-xl text-sm font-bold">{errorMessage}</p>
        <div className="flex justify-between my-1 ">
          <span className="text-sm md:text-base">
            <input className="mr-0.5 " type="checkbox" />
            Remember me
          </span>{" "}
          <span className="hover:underline cursor-pointer font-bold text-sm md:text-base">
            Forget passworrd
          </span>
        </div>
        <div className="my-2.5 text-sm md:text-base">
          <span className="text-gray-400">
            {isLogedIn ? "New to Netflix?" : "Already Registered?"}
          </span>
          <span
            className="ml-1.5 hover:underline cursor-pointer font-bold"
            onClick={handleLogedIn}
          >
            {isLogedIn ? "Sign Up Now" : "Sign In"}
          </span>
        </div>
      </form>
    </div>
  );
};
export default LoginForm;
