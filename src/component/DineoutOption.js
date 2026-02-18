import { dineoutRestaurants } from "../utlis/DineData";
import DineCard from "./DineCard";


export default function DineoutOption(){
return(
    <>
   <div className="font-bold text-2xl mt-25 max-w-[80%] mx-auto ">
    <h1>Discover best restaurants on Dineout</h1>
   </div>
               <div className="max-w-[80%] mx-auto mt-8 overflow-x-auto  ">
                   <div className="grid grid-flow-col  gap-5 w-max no-scrollbar">
                 
                   {dineoutRestaurants.map((Restdata) => ( <DineCard key={Restdata?.info?.id} Restdata={Restdata} /> ))}
   </div>
               </div>
    </>
)
}