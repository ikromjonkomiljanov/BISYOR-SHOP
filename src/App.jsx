import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Shop from "./pages/shop/Shop";
import Cart from "./pages/cart/Cart";
import ProductItem from "./components/ProductItem";
import Wishes from "./pages/cart/Wishes";
import Footer from "./components/Footer";

function App() {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Funksiyalar
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const toggleLike = (product) => {
    setFavorites((prev) => {
      // Avval bu mahsulot massivda bor-yo'qligini ID orqali tekshiramiz
      const isExist = prev.some((item) => item.id === product.id);

      if (isExist) {
        // Agar bo'lsa, uni olib tashlaymiz (Dislike)
        return prev.filter((item) => item.id !== product.id);
      } else {
        // Agar bo'lmasa, eskirini saqlab qolgan holda yangisini qo'shamiz
        return [...prev, product];
      }
    });
  };

  return (
    <div id="app">
      <Router>
        {/* Navbar-ga sonlarni yuboramiz */}
        <Navbar cartCount={cart.length} favCount={favorites.length} />
        <Routes>
          <Route
            path="/"
            element={
              <Shop
                addToCart={addToCart}
                toggleLike={toggleLike}
                favorites={favorites}
              />
            }
          />
          <Route
            path="/wishes"
            element={
              <Wishes
                favorites={favorites}
                toggleLike={toggleLike}
                addToCart={addToCart}
              />
            }
          />
          <Route
            path="/cart"
            element={<Cart cart={cart} setCart={setCart} />}
          />
          <Route
            path="/product/:id"
            element={
              <ProductItem
                addToCart={addToCart}
                toggleLike={toggleLike}
                favorites={favorites}
              />
            }
          />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
