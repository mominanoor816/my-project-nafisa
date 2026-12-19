import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // ✅ Routing ke liye Link import kiya
import bannerImg from "../../../image.png"; // Aapka image path

const Banner = () => {
  const [bannerData, setBannerData] = useState({
    tagline: "Admissions Open 2026",
    mainHeadingFirstLine: "Nurturing Knowledge",
    mainHeadingSecondLine: "with Faith & Excellence",
    description: "Authorized curriculum from Grade 1 to 10 combined with authentic Islamic teachings including Nazra, Tajweed, and Hifz.",
    statsCount: "1,200+",
    features: [
      { icon: "📖", title: "Islamic Education", desc: "Nazra, Tajweed & Hifz" },
      { icon: "👨‍🏫", title: "Expert Teachers", desc: "Qualified Faculty" },
      { icon: "✨", title: "Faith & Character", desc: "Tarbiyah Focus" },
      { icon: "🛡️", title: "Safe Environment", desc: "Secure Campus" }
    ]
  });

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-white to-gray-50 overflow-hidden font-sans">
      
      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#3B82A6]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-[#0A3862]/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6 pt-20 md:pt-32 pb-32 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Side: Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-left"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-[#3B82A6] uppercase bg-[#3B82A6]/10 rounded-full border border-[#3B82A6]/20">
            {bannerData.tagline}
          </span>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#0A3862] leading-[1.1] mb-6">
            {bannerData.mainHeadingFirstLine} <br /> 
            <span className="text-[#3B82A6]">{bannerData.mainHeadingSecondLine}</span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-lg mb-8 leading-relaxed">
            {bannerData.description}
          </p>
          
          <div className="flex flex-wrap gap-4 items-center">
            {/* ❌ "Start free trial" button ko yahan se completely uraa diya hai */}

            {/* 🔗 "Our Programs" Button Link */}
            <Link 
              to="/programs" 
              className="inline-block bg-[#3B82A6] text-white px-8 py-4 rounded-xl font-bold transition-all hover:bg-[#0A3862] active:scale-95 shadow-md text-center"
            >
              Our Programs
            </Link>
          </div>
        </motion.div>

        {/* Right Side: Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 relative w-full max-w-xl"
        >
          <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src={bannerImg} 
              alt="Students" 
              className="w-full h-[400px] md:h-[500px] object-cover"
            />
          </div>
          
          {/* Floating Stats */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="bg-[#3B82A6] p-3 rounded-full text-white text-xl">🎓</div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Enrolled Students</p>
                <p className="text-xl font-bold text-[#0A3862]">{bannerData.statsCount}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Feature Cards */}
      <div className="container mx-auto px-6 mb-20">
        <div className="bg-white rounded-2xl shadow-xl py-10 px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 border border-gray-100">
          {bannerData.features.map((feat, index) => (
            <div key={index} className="flex flex-col items-center md:items-start gap-2 md:border-r last:border-r-0 border-gray-200 px-4">
              <span className="text-3xl mb-2">{feat.icon}</span>
              <h4 className="text-md font-bold text-[#0A3862]">{feat.title}</h4>
              <p className="text-xs text-gray-500">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Banner;