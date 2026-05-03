import React from "react";
import { Link } from "react-router-dom";
import {
  FacebookLogo,
  InstagramLogo,
  TelegramLogo,
  GithubLogo,
  EnvelopeSimple,
  MapPin,
} from "phosphor-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-black tracking-tighter italic">
            BISYOR SHOP
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Siz uchun eng sifatli va hamyonbop mahsulotlar jamlangan manzil. Biz
            bilan oson va xavfsiz xarid qiling!
          </p>
          <div className="flex gap-4 mt-2">
            <a
              href="https://t.me/ikromjonkomiljanov"
              target="_blank"
              className="hover:text-blue-500 transition-colors"
            >
              <TelegramLogo size={24} />
            </a>
            <a
              href="https://instagram.com/ikromjon_komiljanov"
              target="_blank"
              className="hover:text-pink-500 transition-colors"
            >
              <InstagramLogo size={24} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61583648579509"
              target="_blank"
              className="hover:text-blue-600 transition-colors"
            >
              <FacebookLogo size={24} />
            </a>
            <a
              href="https://github.com/ikromjonkomiljanov"
              target="_blank"
              className="hover:text-gray-400 transition-colors"
            >
              <GithubLogo size={24} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-6">Tezkor havolalar</h3>
          <ul className="flex flex-col gap-3 text-gray-400">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Asosiy sahifa
              </Link>
            </li>
            <li>
              <Link to="/wishes" className="hover:text-white transition-colors">
                Saralanganlar
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white transition-colors">
                Savat
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Biz haqimizda
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-bold mb-6">Bo'limlar</h3>
          <ul className="flex flex-col gap-3 text-gray-400">
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Elektronika
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Kiyim-kechak
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Go'zallik
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-white transition-colors">
                Uy anjomlari
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="text-lg font-bold mb-6">Aloqa</h3>
          <ul className="flex flex-col gap-4 text-gray-400 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={20} className="text-blue-500" />
              <span>O'zbekiston, Namangan sh.</span>
            </li>
            <li className="flex items-center gap-3">
              <EnvelopeSimple size={20} className="text-blue-500" />
              <span>ikromboykomiljanov761@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Credit */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-sm italic">
          © {new Date().getFullYear()} Bisyor Shop. Barcha huquqlar
          himoyalangan.
        </p>

        {/* Creator Credit Link */}
        <div className="text-gray-400 text-sm">
          Coded with by{" "}
          <a
            href="https://github.com/ikromjonkomiljanov" // O'zingizning havolangizni qo'ying
            target="_blank"
            rel="noopener noreferrer"
            className="text-white font-semibold hover:text-blue-500 transition-all border-b border-transparent hover:border-blue-500 pb-0.5"
          >
            Ikromjon K.
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
