import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Heart, ShoppingCart, Star, ArrowLeft } from "phosphor-react";
import { Link } from "react-router-dom";

const ProductItem = ({ addToCart, toggleLike, favorites }) => {
  const { id } = useParams(); // URL dagi ID ni olish
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div className="h-screen flex justify-center items-center font-bold text-2xl">
        Yuklanmoqda...
      </div>
    );
  if (!product) return <div>Mahsulot topilmadi!</div>;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-10">
      <Link
        to="/"
        className="flex items-center gap-2 text-blue-600 mb-6 hover:underline"
      >
        <ArrowLeft size={20} /> Orqaga qaytish
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Chap tomon: Katta rasm */}
        <div className="space-y-4">
          <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-inner flex justify-center p-4">
            <img
              src={product.images[0]}
              alt={product.title}
              className="max-h-[500px] object-contain hover:scale-105 transition-transform duration-500"
            />
          </div>
          {/* Kichik rasmlar galereyasi */}
          <div className="flex gap-2 overflow-x-auto">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                className="w-24 h-24 object-cover rounded-xl border p-1 cursor-pointer hover:border-blue-500"
              />
            ))}
          </div>
        </div>

        {/* O'ng tomon: Tafsilotlar */}
        <div className="flex flex-col gap-6">
          <div>
            <span className="text-sm text-gray-500 uppercase tracking-widest">
              {product.category}
            </span>
            <h1 className="text-4xl font-extrabold text-gray-900 mt-2">
              {product.title}
            </h1>
            <div className="flex items-center gap-2 mt-3">
              <div className="flex text-yellow-400">
                <Star weight="fill" /> {product.rating}
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-green-600 font-semibold">
                Omborda: {product.stock} ta
              </span>
            </div>
          </div>

          <div className="text-3xl font-bold text-blue-600">
            ${product.price}
          </div>

          <p className="text-gray-600 leading-relaxed border-t border-b py-6 text-lg">
            {product.description}
          </p>

          <div className="flex gap-4 mt-auto">
            <button
              onClick={() => addToCart(product)}
              className="flex-grow bg-black text-white h-14 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-black/80 transition-colors cursor-pointer"
            >
              <ShoppingCart size={24} weight="bold" /> Savatga qo'shish
            </button>
            <button
              onClick={() => toggleLike(product.id)}
              className="w-14 h-14 border-2 rounded-2xl flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <Heart
                size={28}
                weight={favorites.includes(product.id) ? "fill" : "regular"}
                color={favorites.includes(product.id) ? "#ef4444" : "#374151"}
              />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-50 p-3 rounded-lg">
              <strong>Brend:</strong> {product.brand}
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <strong>SKU:</strong> {product.sku}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
