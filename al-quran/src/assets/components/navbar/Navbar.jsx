import React from 'react'; // state ki zaroorat nahi thi isliye useState hata diya
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import logo from "../../../logo.png";

export default function Navbar({ onContactClick }) {
  const navigate = useNavigate();

  // Backend Integration Support: Ab yeh seedha App.jsx wale state pipeline ko trigger karega
  const handleContactClick = () => {
    if (typeof onContactClick === 'function') {
      onContactClick();
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

          {/* Logo Section - Kept Exactly Untouched */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => navigate('/')}
          >
            <img
              src={logo}
              alt="Al Sayyida Nafeesa Logo"
              className="h-12 md:h-14 w-auto object-contain mix-blend-multiply transition-transform group-hover:scale-105"
            />

            <div className="flex flex-col">
              <h1 className="text-lg md:text-xl font-black text-[#0A3862] leading-none tracking-tight">
                AL SAYYIDA NAFEESA
              </h1>
              <span className="text-[9px] md:text-[10px] font-bold text-[#3B82A6] tracking-[2px] uppercase mt-1">
                Institute of Excellence
              </span>
            </div>
          </div>

          {/* Menu Items - Kept Exactly Untouched */}
          <ul className="hidden md:flex gap-10 text-sm font-bold text-gray-600">
            <li
              onClick={() => navigate('/')}
              className="hover:text-[#3B82A6] cursor-pointer transition-colors"
            >
              Home
            </li>
            <li
              onClick={() => navigate('/about')}
              className="hover:text-[#3B82A6] cursor-pointer transition-colors"
            >
              About Us
            </li>
            <li
              onClick={() => navigate('/inspiration')}
              className="hover:text-[#3B82A6] cursor-pointer transition-colors"
            >
              Inspiration
            </li>
            <li
              onClick={() => navigate('/programs')}
              className="cursor-pointer hover:text-[#3B82A6] transition-colors"
            >
              Programs
            </li>
            <li
              onClick={() => navigate('/blog')}
              className="cursor-pointer text-gray-700 hover:text-[#3B82A6] font-bold transition-colors"
            >
              Blog
            </li>
            <li
              onClick={() => navigate('/quranic-studies')}
              className="cursor-pointer text-gray-700 hover:text-[#3B82A6] font-bold transition-colors"
            >
              Quranic Studies
            </li>
          </ul>

          {/* Contact Button - Kept Exactly Untouched */}
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#0A3862" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleContactClick}
            className="bg-[#3B82A6] text-white px-7 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all"
          >
            Contact Us
          </motion.button>

        </div>
      </motion.nav>

      {/* 💸 Yahan se extra duplicate ContactModal component hata diya hai taake overlap na ho */}
    </>
  );
}