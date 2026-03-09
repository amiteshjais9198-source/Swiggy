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




function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>

          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Layout wrapper */}
          <Route element={<SecondaryHome />}>
            <Route path="/restaurant" element={<Restaurant />} />
            <Route path="/city/delhi/:id" element={<RestMenu />} />
            <Route path="/city/delhi/:id/search" element={<Searchfood />} />
          </Route>

          {/* Checkout */}
          <Route path="/checkout" element={<Checkout />} />

        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>)