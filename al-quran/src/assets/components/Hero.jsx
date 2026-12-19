// const Hero = () => {
//   return (
//    <>
      
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/50"></div>

//       {/* Content */}
//       <div className="relative text-white max-w-2xl">
        
//         <p className="text-yellow-400 mb-2">
//           بسم الله الرحمن الرحيم
//         </p>

//         <h1 className="text-5xl font-bold leading-tight">
//           Al-Qiswa Academy <br />
//           Learn Quran Online With Experts
//         </h1>

//         <p className="mt-4 text-gray-200">
//           Join the best Al-Qiswa Academy to learn the Quran online with expert tutors.
//         </p>

//         <div className="mt-6 flex gap-4">
//           <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold">
//             Book Free Trial
//           </button>

//           <button className="bg-green-700 px-6 py-3 rounded-lg font-semibold">
//             Fees & Plans
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;

import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";

export default function Hero({ openModal }) {
  // Content State setup for dynamic fetching
  const [banner, setBanner] = useState(null);

  // --- Backend Fetch Integration ---
  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/banner');
        if (response.ok) {
          const data = await response.json();
          setBanner(data);
        }
      } catch (error) {
        console.error("Banner content sync failed, using static fallbacks.", error);
      }
    };
    fetchHeroData();
  }, []);

  // Safe Fallback Content - Agar database khali ho to design bilkul aesa hi rahega
  const content = {
    tagline: banner?.tagline || "Authorized Curriculum",
    headingLine1: banner?.mainHeadingFirstLine || "Nurturing Knowledge",
    headingLine2: banner?.mainHeadingSecondLine || "with Faith & Excellence",
    description: banner?.description || "Quality education from Grade 1 to 10 combined with authentic Islamic teachings including Nazra, Tajweed, and Hifz."
  };

  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Interactive Panel */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Dynamic Tagline Label */}
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-[#3B82A6] uppercase bg-[#3B82A6]/10 rounded-full border border-[#3B82A6]/20">
            {content.tagline}
          </span>

          {/* Dynamic Main Headings */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-[#0A3862] leading-[1.15]">
            {content.headingLine1} <br />
            <span className="text-[#3B82A6]">{content.headingLine2}</span>
          </h1>

          {/* Dynamic Description Paragraph */}
          <p className="mt-6 text-gray-600 text-lg leading-relaxed max-w-lg">
            {content.description}
          </p>

          {/* Connected Action Button System */}
          <div className="mt-10 flex flex-wrap gap-5">
            <motion.button 
              onClick={openModal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#3B82A6] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-[#3B82A6]/30 transition-all"
            >
              Enroll Now
            </motion.button>

            <motion.button 
              onClick={openModal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-[#0A3862]/20 text-[#0A3862] px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-all"
            >
              Book Free Trial
            </motion.button>
          </div>
        </motion.div>

        {/* Right Animated Card Design - Untouched */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="w-full h-[500px] bg-gradient-to-br from-[#0A3862]/10 to-[#3B82A6]/10 rounded-[3rem] relative flex items-center justify-center border-2 border-dashed border-[#3B82A6]/20">
             <div className="text-center p-10">
                <span className="text-6xl block mb-4">🌙</span>
                <p className="text-[#0A3862] font-semibold italic text-xl">"Success begins with true knowledge."</p>
             </div>
          </div>
          
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#3B82A6]/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#0A3862]/10 rounded-full blur-2xl"></div>
        </motion.div>

      </div>
    </section>
  );
}