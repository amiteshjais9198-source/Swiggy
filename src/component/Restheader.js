import { useSelector } from "react-redux"
import { Link } from "react-router-dom";

export default function Restheader(){

    const counter=useSelector(state=>state.cartslice.count);

    return(
        <div className="conatiner    mx-auto flex px-8 py-7.5 justify-between text-2xl  bg-gray-50 fixed top-0 left-0 w-full z-50  ">
          <div className=" container  w-32 h-10 bg-[#ff5200] rounded-xl">
            <img className="w-full h-full" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>
            </div>
            <div  >
                <Link to="/Checkout">
                <p>Cart {`(${counter})`}</p>
                </Link>
            </div>
        </div>
    )
}