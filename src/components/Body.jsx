import { NETFLIX_BG } from "../utills/constants";
import LoginForm from "./LoginForm";
const Body =()=>{
    return(
<div className="">
<div>
    <img className="w-screen h-screen object-cover" src={NETFLIX_BG} alt="logo" />
</div>
<LoginForm/>
</div>
    )
}
export default Body;