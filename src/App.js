import React from "react";
import ReactDOM from "react-dom/client"
import Home from "./Home";
import Restaurant from "./component/Restaurant";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RestMenu from "./component/RestMenu";
import Searchfood from "./component/Searchfood";
import SecondaryHome from "./SecondaryHome";
import { store } from "./Stored.js/store";
import { Provider } from "react-redux";
import Checkout from "./component/Checkout";


function App(){

    return(
        <>
        <Provider store={store}>
        <BrowserRouter>
        <Routes>  
            <Route path="/" element={<Home/>}></Route>
             {/* this is nested whenever we will go to the all the three child then it will also handle the this paren it auto show up */}
             <Route path="/" element={<SecondaryHome/>}>
            <Route path="restaurant" element={<Restaurant/>}></Route>
            <Route path="city/delhi/:id" element={<RestMenu/>}></Route>
            <Route path="city/delhi/:id/search" element={<Searchfood/>}></Route>
            </Route>
            <Route path="/Checkout" element={<Checkout/>} ></Route>
        </Routes>
        </BrowserRouter>
        </Provider>
        </>
    )
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>)