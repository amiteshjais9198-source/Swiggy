import { imageGridCards } from "../utlis/FoodData";
import FoodCard from "./FoodCard";



export default function FoodOption() {
  return (
    <>
    <div className="font-bold text-2xl mt-25 max-w-[80%] mx-auto ">
        <h1>Order our best food options</h1>
       
    </div>
    <div className="max-w-[80%] mx-auto mt-5 overflow-x-auto  ">
      <div className="grid grid-flow-col grid-rows-2 gap-7 w-max no-scrollbar">
        {imageGridCards.map((fooddata) => (
          <FoodCard key={fooddata.id} fooddata={fooddata} />
        ))}
      </div>
    </div>
    </>
  );
}
