import React from "react";
import { Heart, ShoppingCart, Trash } from "phosphor-react";
import { Link } from "react-router-dom";

const Wishes = ({ favorites, toggleLike, addToCart }) => {
  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh]">
        <Heart size={80} weight="light" className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-400">Saralanganlar bo'sh</h2>
        <Link to="/" className="mt-4 text-blue-500 underline">Xaridni boshlash</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Heart size={32} weight="fill" className="text-red-500" /> 
        Saralangan mahsulotlar ({favorites.length})
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {favorites.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm border p-4 flex flex-col hover:shadow-md transition-shadow">
            <Link to={`/product/${item.id}`}>
              <img 
                src={item.thumbnail} 
                alt={item.title} 
                className="h-48 w-full object-cover rounded-xl mb-4 hover:scale-105 transition-transform" 
              />
            </Link>
            
            <h3 className="font-bold text-gray-800 truncate">{item.title}</h3>
            <p className="text-blue-600 font-bold text-lg mb-4">${item.price}</p>
            
            <div className="flex gap-2 mt-auto">
              <button 
                onClick={() => addToCart(item)}
                className="flex-grow bg-blue-600 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
              >
                <ShoppingCart size={18} /> Savatga
              </button>
              
              <button 
                onClick={() => toggleLike(item)}
                className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors"
                title="O'chirish"
              >
                <Trash size={22} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishes;