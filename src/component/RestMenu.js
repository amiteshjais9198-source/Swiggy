import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MenuCard from "./MenuCard";
import MenucardShimmer from "./MenucardShimmer";
import { Link } from "react-router-dom";
// food delivery ke andar kisi card ko kholbne ke andar wala data se deal kr rhe 

export default function RestMenu(){


    let {id}=useParams();
    const [Restdata, setRestdata]=useState(null);
      const [selected, setselected]=useState(null);

 useEffect(() => {

    async function fetchdata() {

      const api =`https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
       
      const proxyUrl = "https://cold-sunset-1674.amiteshjais9198.workers.dev/?url=" + encodeURIComponent(api);

      const response = await fetch(proxyUrl);
      const data = await response.json();

      const temp=data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
    //   we are filtering out as we have card in the REGULAR?.cards in the api which are of no use 
      const  filterdata=temp.filter((items)=>'title' in items?.card?.card)
      
      setRestdata(filterdata)
       
    }
  

    fetchdata();


  }, []);

//   console.log(Restdata);

   if (!Restdata) {
        return <MenucardShimmer />
    }

  return(
    <>

    <div className="w-[70%] mx-auto mt-35 mb-15">
      <Link to={`/city/delhi/${id}/search`}>
      <p className="w-full text-xl rounded-xl border-2 text-bold pl-4 text-center bg-gray-300 py-2.5">Search for Dishes</p>
      </Link>
    </div>
          <div className="w-[70%] mx-auto mt-15 mb-15 flex gap-3">
  {/* Veg Button */}
  <button 
    className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors flex items-center gap-2
      ${selected === 'Veg' 
        ? "bg-green-50 border-green-600 text-green-700" 
        : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
      }`} 
    onClick={() => setselected(selected === 'Veg' ? null : 'Veg')}
  >
    {/* Veg Icon (Dot) */}
    <div className={`w-4 h-4 border flex items-center justify-center p-[2px] ${selected === 'Veg' ? "border-green-600" : "border-gray-400"}`}>
      <div className={`w-full h-full rounded-full ${selected === 'Veg' ? "bg-green-600" : "bg-gray-400"}`}></div>
    </div>
    Pure Veg
  </button>

  {/* Non-Veg Button */}
  <button 
    className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors flex items-center gap-2
      ${selected === 'Non-Veg' 
        ? "bg-red-50 border-red-600 text-red-700" 
        : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
      }`} 
    onClick={() => setselected(selected === 'Non-Veg' ? null : 'Non-Veg')}
  >
    {/* Non-Veg Icon (Dot) */}
    <div className={`w-4 h-4 border flex items-center justify-center p-[2px] ${selected === 'Non-Veg' ? "border-red-600" : "border-gray-400"}`}>
      <div className={`w-full h-full rounded-full ${selected === 'Non-Veg' ? "bg-red-600" : "bg-gray-400"}`}></div>
    </div>
    Non-Veg
  </button>
</div>
    <div className="w-[70%] mx-auto">
        {
        Restdata.map((Menuitems)=>(<MenuCard key={Menuitems?.card?.card?.title} Menuitems={Menuitems?.card?.card} foodselected={selected} />))
        }
    </div>
    </>
  )

}