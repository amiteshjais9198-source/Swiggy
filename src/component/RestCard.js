// thsi link for routing purposes that is given in the restmenu
// thsi is for the restaurant cards in the food dleivery option
import { Link } from "react-router-dom";
export default function RestCard({restinfo}){
    return(

        <>
        <Link to={"/city/delhi/"+restinfo?.info?.id}>
        <div className="w-[273px] trasform transition duration-200 hover:scale-95 ">
            <div className="relative">
        <img className="w-full h-[181.4px] object-cover rounded-xl mt-3.1 " src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restinfo.info.cloudinaryImageId}></img>
        <div className="absolute bottom-2 left-3 text-[20px]  max-w-[77%] truncate text-[20px] font-bold text-white z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] ">{restinfo?.info?.aggregatedDiscountInfoV3?.subHeader}</div>
          <div className="absolute bottom-0 left-0 w-full h-[50px] bg-gradient-to-t from-black/85 via-black/40 to-transparent rounded-b-lg pointer-events-none"></div>
        </div>
        <div className="w-[95%] mx-auto mt-2">
        <div className="font-bold  truncate text-[18px] ">{restinfo?.info?.name}</div>
        <div className="flex items-center gap-2 text-sm mt-1 text-[16px] font-semibold">
         <div className="flex items-center gap-1 bg-green-600 text-white px-1.5 py-[2px] rounded-sm text-xs font-semibold">
    
          <svg  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  fill="white" className="w-3 h-3" >
             <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.77 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z"/>
          </svg>

             {restinfo?.info?.avgRating}
         </div>

                <span > {restinfo?.info?.sla?.slaString}</span>
        </div>

        <div className=" truncate text text-gray-700">{restinfo?.info?.cuisines?.join(", ")}</div>
        <div className="text-[16px] text-gray-700 ">{restinfo?.info?.locality}</div>
        </div>
        </div>
        </Link>
        </>

    )
}
