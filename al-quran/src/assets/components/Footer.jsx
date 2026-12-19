import React from 'react';
import { Link } from 'react-router-dom';


export default function Footer({ onContactClick }) {
  return (
    <footer className="bg-[#0A3862] text-white pt-16 pb-8 border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Column 1: Institute Identity */}
        <div className="space-y-4">
          <h3 className="text-xl font-black tracking-wider text-white">
            AL SAYYIDA NAFEESA
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
            Nurturing knowledge with faith and excellence. Authorized curriculum combined with authentic Islamic teachings.
          </p>
          <div className="text-xs text-gray-400 font-medium">Est. 2015 | Registered Institute</div>
        </div>

        {/* Column 2: Quick Navigation */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[2px] text-[#3B82A6] mb-5">
            Quick Navigation
          </h3>
          <ul className="space-y-3 text-sm font-semibold">
            <li>
              <Link to="/" className="text-gray-300 hover:text-white hover:underline decoration-[#3B82A6] underline-offset-4 transition-all">
                Home
              </Link>
            </li>
            <li>
              <Link to="/programs" className="text-gray-300 hover:text-white hover:underline decoration-[#3B82A6] underline-offset-4 transition-all">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/programs" className="text-gray-300 hover:text-white hover:underline decoration-[#3B82A6] underline-offset-4 transition-all">
                Our Programs
              </Link>
            </li>
            <li>
              <button 
                onClick={onContactClick}
                className="text-gray-300 hover:text-white hover:underline decoration-[#3B82A6] underline-offset-4 transition-all text-left font-semibold block"
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: 🌟 Portal Access (New Added Section) */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[2px] text-[#3B82A6] mb-5">
            Portal Access
          </h3>
          <ul className="space-y-3 text-sm font-semibold">
            <li>
              <Link to="/admin-login" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82A6] group-hover:bg-[#60EFFF] transition-colors"></span>
                Admin Dashboard
              </Link>
            </li>
            <li>
              {/* ✅ Rasta `/login` se badal kar `/student-login` kar diya hai jo App.jsx se match karta hai */}
              <Link to="/student-login" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82A6] group-hover:bg-[#60EFFF] transition-colors"></span>
                Student Portal
              </Link>
            </li>
            <li>
              <Link to="/blog" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82A6] group-hover:bg-[#60EFFF] transition-colors"></span>
                Latest Blogs
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Meta Info */}
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[2px] text-gray-400 mb-4">
              Support & Inquiries
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              Have questions? Click 'Contact Us' above or visit our administration desk during working hours.
            </p>
          </div>
        </div>

      </div>

      {/* Bottom Thin Copyright Strip */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Al Sayyida Nafeesa Institute. All Rights Reserved.
        </p>
        <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
          Education Meets Spiritual Wisdom
        </div>
         
      </div>
    </footer>
  );
}