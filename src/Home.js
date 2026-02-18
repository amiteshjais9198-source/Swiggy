import Header from "./component/header";
import FoodOption from "./component/FoodOption";
import GroceryOption from "./component/GroceryOption";
import DineoutOption from "./component/DineoutOption";
import Homeimg from "./component/Homeimg";


export default function Home(){
    return(
        <>
                <Header/>
                <FoodOption/>
                <GroceryOption/>
                <DineoutOption/>
                <Homeimg/>
        </>
    )
}