import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // ✅ useNavigate hook crash se bachne ke liye Link tag lagaya
import bannerImg from "../../../mai.png";

const Main = ({ onProgramClick }) => { // ❌ onTrialClick prop remove kar diya hai
  // Backend Data State (Exact matching structures to maintain UI integrity)
  const [mainData, setMainData] = useState({
    tagline: "Est. 2015 | Admissions Open",
    headingLine1: "Illuminate Your",
    headingLine2: "Future With Faith",
    description: "Combining authorized Grade 1-10 curriculum with authentic Islamic tarbiyah. Where modern excellence meets spiritual wisdom.",
    quoteText: '"Seeking knowledge is an obligation upon every Muslim."',
    quoteAuthor: "Al-Hadith"
  });

  // Backend Integration API Call
  useEffect(() => {
    const fetchMainHeroData = async () => {
      try {
        // Jab aapki api link ready ho jaye toh isko uncomment kar lena:
        // const response = await fetch('http://localhost:5000/api/hero');
        // const data = await response.json();
        // setMainData(data);
      } catch (error) {
        console.error("“There was an error loading the Hero Section data.”:", error);
      }
    };

    fetchMainHeroData();
  }, []);

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Section (Slow-Zoom Zoom Animation Safe) */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          src={bannerImg} 
          className="w-full h-full object-cover"
          alt="Al Sayyida Nafeesa Institute Background"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A3862]/90 via-[#0A3862]/60 to-transparent"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 container mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
        
        {/* Left Column: Text & CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 mb-6 text-xs font-bold tracking-[3px] text-[#3B82A6] uppercase bg-white border-l-4 border-[#3B82A6] shadow-sm">
            {mainData.tagline}
          </span>
          
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            {mainData.headingLine1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82A6] to-[#60EFFF]">
              {mainData.headingLine2}
            </span>
          </h1>
          
          <p className="text-lg text-gray-200 mb-10 max-w-lg leading-relaxed border-l border-white/20 pl-6">
            {mainData.description}
          </p>
          
          <div className="flex flex-wrap gap-5 items-center">
            {/* ❌ "Start Free Trial" button successfully removed from here */}

            {/* 🔗 Connected "Our Programs" Button - Styled perfectly as the primary action */}
            <Link 
              to="/programs"
              className="px-8 py-4 bg-[#3B82A6] text-white rounded-full font-bold shadow-[0_10px_20px_rgba(59,130,166,0.3)] transition-all active:scale-95 text-center inline-block hover:bg-[#0A3862]"
            >
              Our Programs
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Floating Hadith Card (Hidden on Mobile, Perfect Layout on LG) */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="hidden lg:flex justify-end"
        >
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/20 shadow-2xl max-w-sm">
            <div className="text-[#3B82A6] text-4xl mb-4 font-serif">"</div>
            <p className="text-white italic text-lg mb-6 leading-relaxed">
              {mainData.quoteText}
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-[#3B82A6]"></div>
              <span className="text-white font-bold tracking-widest text-xs uppercase">
                {mainData.quoteAuthor}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Bottom Ambient Glow Orb */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#3B82A6]/20 rounded-full blur-[120px]"></div>
    </section>
  );
};

export default Main;