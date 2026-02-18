import { useState } from "react"
import Restinfo from "./Restinfo"


export default function MenuCard({ Menuitems, isChild ,foodselected}) {

    const [isopen, setisopen] = useState(true);



  

    // CASE 1: Collapsed State
    if (!isopen) {
        return (
            <div className="w-full mt-4">
                <div className="w-full flex justify-between">
                    {/* CHANGED: Dynamic font weight */}
                    <p className={`text-2xl ${isChild ? "font-semibold" : "font-bold"} mt-3 mb-3`}>
                        {Menuitems.title}
                    </p>
                    <button className="text-2xl mr-3" onClick={() => setisopen(!isopen)}>{isopen ? "▲" : "▼"}</button>
                </div>
                
                {/* Border logic */}
                {!isChild && <div className="w-full h-4 bg-gray-100 border-b-2 border-gray-200"></div>}
            </div>
        )
    }

    // CASE 2: Nested Categories (Parent Wrapper)
    if ("categories" in Menuitems) {
        return (
            <div className="w-full mt-4">
                <div className="w-full ">
                    {/* CHANGED: Dynamic font weight */}
                    <p className={`text-2xl ${isChild ? "font-semibold" : "font-bold"} mt-3 mb-3`}>
                        {Menuitems.title}
                    </p>
                </div>
                <div>
                    {/* here hume fooselected as prop bhejma padega due to hume catgories wale me bhi veg non veg filter lagna hai */}
                    {
                        Menuitems?.categories?.map((items) => (
                            <MenuCard key={items?.title} Menuitems={items} isChild={true} foodselected={foodselected} />
                        ))
                    }

                </div>
                
                {/* Border logic */}
                {!isChild && <div className="w-full h-4 bg-gray-100 border-b-2 border-gray-200"></div>}
            </div>
        )
    }

    if(foodselected==='Veg'){
        return(

             <div className="w-full mt-4">
            <div className="w-full flex justify-between">
                {/* CHANGED: Dynamic font weight */}
                <p className={`text-2xl ${isChild ? "font-semibold" : "font-bold"} mt-3 mb-3`}>
                    {Menuitems.title}
                </p>
                <button className="text-2xl mr-3" onClick={() => setisopen(!isopen)}>{isopen ? "▲" : "▼"}</button>
            </div>

            <div>
                {
                    // imp filter for veg
                    Array.isArray(Menuitems?.itemCards) && Menuitems?.itemCards?.filter((food)=> "isVeg" in food?.card?.info).map((items) => (<Restinfo key={items?.card?.info?.id} nope={items?.card?.info}  />))
                }
            </div>
            
            {/* Border logic */}
            {!isChild && <div className="w-full h-4 bg-gray-100 border-b-2 border-gray-200"></div>}
        </div>
        )
    }

    if(foodselected==='Non-Veg'){
        return(
             <div className="w-full mt-4">
            <div className="w-full flex justify-between">
                {/* CHANGED: Dynamic font weight */}
                <p className={`text-2xl ${isChild ? "font-semibold" : "font-bold"} mt-3 mb-3`}>
                    {Menuitems.title}
                </p>
                <button className="text-2xl mr-3" onClick={() => setisopen(!isopen)}>{isopen ? "▲" : "▼"}</button>
            </div>

            <div>
                {
                    // imp filter for non veg veg
                    Array.isArray(Menuitems?.itemCards) && Menuitems?.itemCards?.filter((food)=> !("isVeg" in food?.card?.info)).map((items) => (<Restinfo key={items?.card?.info?.id} nope={items?.card?.info} />))
                }
            </div>
            
            {/* Border logic */}
            {!isChild && <div className="w-full h-4 bg-gray-100 border-b-2 border-gray-200"></div>}
        </div>
        )
    }

    // CASE 3: Open State (Items List)
    return (

        <div className="w-full mt-4">
            <div className="w-full flex justify-between">
                {/* CHANGED: Dynamic font weight */}
                <p className={`text-2xl ${isChild ? "font-semibold" : "font-bold"} mt-3 mb-3`}>
                    {Menuitems.title}
                </p>
                <button className="text-2xl mr-3" onClick={() => setisopen(!isopen)}>{isopen ? "▲" : "▼"}</button>
            </div>

            <div>
                {
                    Array.isArray(Menuitems?.itemCards) && Menuitems?.itemCards?.map((items) => (<Restinfo key={items?.card?.info?.id} nope={items?.card?.info} />))
                }
            </div>
            
            {/* Border logic */}
            {!isChild && <div className="w-full h-4 bg-gray-100 border-b-2 border-gray-200"></div>}
        </div>
        
    )
}