import { Heart, ShoppingCart, User } from "phosphor-react";
import { Link } from "react-router-dom";

const Navbar = ({ cartCount, favCount }) => {
  return (
    <nav className="flex justify-between items-center p-4 bg-black text-white sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold tracking-widest">
        BISYOR SHOP
      </Link>
      <ul className="flex gap-6">
        <li className="relative">
          <Link
            to="/wishes"
            className="flex gap-2 items-center hover:text-gray-300"
          >
            <Heart size={24} weight={favCount > 0 ? "fill" : "regular"} />
            {favCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {favCount}
              </span>
            )}
          </Link>
        </li>
        <li className="relative">
          <Link
            to="/cart"
            className="flex gap-2 items-center hover:text-gray-300"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
