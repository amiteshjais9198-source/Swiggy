import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";

export default function Restaurant() {

  const [Restdata, setRestdata] = useState([]);

  useEffect(() => {

    async function fetchdata() {

      const swiggyapi =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";

      const proxyUrl =
        "https://cold-sunset-1674.amiteshjais9198.workers.dev/?url=" +
        encodeURIComponent(swiggyapi);

      const response = await fetch(proxyUrl);
      const data = await response.json();

      setRestdata(
        data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || []
      );
    }

    fetchdata();

  }, []);

//   shimmer effect

if(Restdata.length==0){
    return <Shimmer/>
}

  return (
    <>
        <div className="font-bold text-2xl mt-35 max-w-[80%] mx-auto ">
        <h1>Restaurants with online food delivery in Delhi</h1>
       
          </div>
    <div className="flex flex-wrap w-[85%] container mx-auto justify-center mt-15 gap-5">
      {
        Restdata.map((restinfo) => ( <RestCard key={restinfo.info.id}  restinfo={restinfo} />))
      }
    </div>
    </>
  );
}
