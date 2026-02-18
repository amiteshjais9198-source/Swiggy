import { useState } from "react";
import { additems,incrementitems,decrementitems } from "../Stored.js/slicer";
import { useDispatch, useSelector } from "react-redux";

export default function Restinfo({nope}){
    const [isExpanded, setIsExpanded] = useState(false);
 
   const dispatch=useDispatch();
    // const [count, setcount]= useState(0); we cant use this as same name item like tandoori panner are at 2 places then 
    // adding 1 will not show up on the other so we fetch the count data from the items in the slicer 
    const items=useSelector(state=>state.cartslice.items);
    const element=items.find(item=>item.id==nope.id);
    const count=element?element.quantity:0;

   function handleadditems(){
    // setcount(1);
    // additem ke andar pura object nope data ka as a paulaod
    dispatch(additems(nope));
   }

   function handleincrementitems(){
    // setcount(count+1);
    dispatch(incrementitems(nope));
   }

   function handledecrementitems(){
    // setcount(count-1);
    dispatch(decrementitems(nope));
   }


    

    return(
        <>
        <div className="flex  w-full justify-between mb-2 pb-2">
            <div className="w-[70%] ">
                <p className="text-xl">{nope?.name}</p>
                <p className="">{"₹"+("defaultPrice" in nope ? nope?.defaultPrice/100:nope?.price/100)}</p>
                <span>{nope?.ratings?.aggregatedRating?.rating}</span>
                 <span>{"("+nope?.ratings?.aggregatedRating?.ratingCountV2+")" }</span>
                 
                 {/* // If isExpanded is true, we remove the line-clamp class. If false, we add it. */}
                <p className={`cursor-pointer ${isExpanded ? "" : "line-clamp-2"}`}  onClick={() => setIsExpanded(!isExpanded)} >
                  {nope?.description}
                  </p>
            </div>
            <div className="w-fit relative">
                <img className="w-[170px] h-[158px] object-cover rounded-xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+ nope?.imageId} ></img>
                {
                    count===0?(<button className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white text-green-600  w-32 h-10 font-bold text-xl  rounded-lg shadow-lg border border-gray-200 uppercase hover:bg-gray-50 " onClick={()=>handleadditems()}>ADD</button>):(
                        <div className="absolute flex items-center justify-center gap-6 -bottom-2 left-1/2 -translate-x-1/2   bg-white text-green-600 text-xl font-bold w-32 h-10 rounded-lg shadow-lg border border-gray-200 uppercase hover:bg-gray-50 ">
                            <button     className="text-lg font-bold" onClick={()=>handledecrementitems()}>-</button>
                            <span className="mx-3">{count}</span>
                            <button    className="text-lg font-bold"  onClick={()=>handleincrementitems()}>+</button>
                        </div>
                    )
                }
               
            </div>
        </div>
        <hr className="mb-6 mt-4 "></hr>
        </>
    )

}