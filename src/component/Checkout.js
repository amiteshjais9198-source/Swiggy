import { useSelector, useDispatch } from "react-redux";
import { incrementitems, decrementitems } from "../Stored.js/slicer";

export default function Checkout() {

  const dispatch = useDispatch();
  const data = useSelector(state => state.cartslice.items);

  const getPrice = (item) => {
    return ("defaultPrice" in item
      ? item.defaultPrice / 100
      : item.price / 100);
  };

  const itemTotal = data.reduce((total, item) => {
    return total + getPrice(item) * item.quantity;
  }, 0);

  const deliveryFee = 99;
  const grandTotal = itemTotal + deliveryFee;

  return (
    <div className="w-[40%] mx-auto mt-35">

      {/* 🔹 Heading */}
      <div className="conatiner    mx-auto flex px-8 py-7.5 justify-between text-2xl  bg-gray-50 fixed top-0 left-0 w-full z-50  ">
          <div className=" container  w-32 h-10 bg-[#ff5200] rounded-xl">
            <img className="w-full h-full" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>
            </div>
            <div  >
               
                <p className="text-2xl font-bold tracking-wide">Secure Checkout</p>
               
            </div>
        </div>

      {/* 🔹 Cart Items */}
      {data.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        data.map((item) => (
          <div key={item.id} className="border-b py-6 flex justify-between items-center">

            {/* Left side */}
            <div className="flex gap-6 items-center w-[60%]">

              <img
                className="w-[110px] h-[110px] object-cover rounded-xl"
                src={
                  "https://media-assets.swiggy.com/swiggy/image/upload/" +
                  item.imageId
                }
                alt="food"
              />

              <div>
                <p className="text-lg font-semibold">{item.name}</p>
                <p className="mt-1 text-gray-600">
                  ₹{getPrice(item)}
                </p>
              </div>

            </div>

            {/* Counter */}
            <div className="flex items-center border w-28 h-10 justify-center gap-6 text-green-600 font-bold">
              <button onClick={() => dispatch(decrementitems(item))}>
                -
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => dispatch(incrementitems(item))}>
                +
              </button>
            </div>

            {/* Item total */}
            <div className="font-semibold">
              ₹{getPrice(item) * item.quantity}
            </div>

          </div>
        ))
      )}

      {/* 🔹 Bill Section */}
      {data.length > 0 && (
        <div className="mt-10 border-t pt-6">

          <div className="flex justify-between mb-2">
            <span>Item Total</span>
            <span>₹{itemTotal}</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between text-xl font-bold">
            <span>Grand Total</span>
            <span>₹{grandTotal.toFixed(2)}</span>
          </div>

          {/* 🔹 Place Order Button */}
          <button className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700">
            Place Order
          </button>

        </div>
      )}

    </div>
  );
}
