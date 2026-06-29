 import React, { useContext } from "react";
import { CartContext } from "../../../Homecomp/CartContext";

const Cart = () => {

  const { cart, removeFromCart ,decreaseQuantity,increaseQuantity} = useContext(CartContext);
  // cart={...cart,quantity:1}
cart.forEach(item => {
  if (!item.quantity) {
    item.quantity = 1; 
  }  });

  return (
    <div className="min-h-screen p-6">

      <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <h2 className="text-xl text-gray-500">Cart is empty</h2>
      ) : (
        <div>
        <div className="flex flex-col gap-6 float" >

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-6 border p-4 rounded-lg shadow-md"
            >

              
              <img
                src={item.image}
                alt=""
                className="w-[120px] h-[120px] object-contain"
              />

              
              <div className="flex flex-col justify-between">

                <h2 className="text-lg font-semibold">
                  {item.title}
                </h2>

                <p className="text-green-600 font-bold">
                  ${item.price}
                </p>

                
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="mt-2 px-4 py-1 border border-red-500 text-red-500 rounded hover:bg-red-500 hover:text-white"
                >
                  Remove
                </button>
                <div className="flex items-center gap-4 mt-2">
                <button  onClick={() => decreaseQuantity(item.id)}>-</button>
                <h1>{item.quantity}</h1>
                <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>
                

              </div>
            </div>
          ))}

        </div >
        </div>
      )}

    </div>
  );
};

export default Cart;