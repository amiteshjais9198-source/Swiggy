
import { GrocerGridCard } from "../utlis/Grocery";
import GroceryCard from "./GroceryCard";

export default function GroceryOption(){


    return(
        <>
          
            <div className="font-bold text-2xl mt-25 max-w-[80%] mx-auto ">
                <h1>Shop groceries on Instamart</h1>
               
            </div>
            <div className="max-w-[80%] mx-auto mt-8 overflow-x-auto  ">
                <div className="grid grid-flow-col  gap-14 w-max no-scrollbar">
              
                {GrocerGridCard.map((grocery) => (
                  <GroceryCard key={grocery.id} grocery={grocery} />
                ))}
</div>
            </div>
            
        </>
    )
}