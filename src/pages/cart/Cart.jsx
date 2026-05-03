import React from "react";
import { Trash, ShoppingBag } from "phosphor-react";

const Cart = ({ cart, setCart }) => {
  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <ShoppingBag size={80} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-500">Savat bo'sh</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Sizning Savatingiz</h1>
      <div className="space-y-4">
        {cart.map((item, index) => (
          <div key={index} className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border">
            <div className="flex items-center gap-4">
              <img src={item.thumbnail} className="w-20 h-20 object-cover rounded-lg" alt="" />
              <div>
                <h3 className="font-bold">{item.title}</h3>
                <p className="text-blue-600 font-semibold">${item.price}</p>
              </div>
            </div>
            <button onClick={() => removeItem(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors">
              <Trash size={24} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 p-6 bg-gray-900 text-white rounded-3xl flex justify-between items-center">
        <div>
          <p className="text-gray-400">Umumiy hisob:</p>
          <h2 className="text-3xl font-bold">${totalPrice.toFixed(2)}</h2>
        </div>
        <button className="bg-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
          To'lov qilish
        </button>
      </div>
    </div>
  );
};

export default Cart;