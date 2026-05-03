import React, { useState, useEffect } from "react";
import { Heart, ShoppingCart } from "phosphor-react";
import { Link } from "react-router-dom";

const Shop = ({ addToCart, toggleLike, favorites }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-black"></div>
      </div>
    );

  return (
    <div className="bg-gray-50 min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            <div className="relative h-56">
              <Link to={`/product/${item.id}`}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </Link>
              {/* To'g'ri variant: */}
              <button
                onClick={() => toggleLike(item)} // Faqat item.id emas, butun item ni yuboring
                className="absolute top-3 right-3 p-2 bg-white/90 rounded-full cursor-pointer"
              >
                <Heart
                  size={22}
                  weight={
                    favorites.some((f) => f.id === item.id) ? "fill" : "regular"
                  }
                  color={
                    favorites.some((f) => f.id === item.id)
                      ? "#ef4444"
                      : "#374151"
                  }
                />
              </button>
            </div>

            <div className="p-5 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-800 line-clamp-1">
                  {item.title}
                </h3>
                <span className="text-green-600 font-bold">${item.price}</span>
              </div>
              <p className="text-gray-500 text-xs mb-4 line-clamp-2">
                {item.description}
              </p>
              <button
                onClick={() => addToCart(item)}
                className="mt-auto w-full bg-black hover:bg-black/80 text-white py-2 rounded-xl flex items-center justify-center gap-2 transition-colors active:scale-95 cursor-pointer"
              >
                <ShoppingCart size={18} /> Savatga qo'shish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
