import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import aboutAnimation from "../../../animation.png"; 

const About = () => {
  // UI States
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  // Backend Data State (Initial structural setup matching your static data)
  const [aboutData, setAboutData] = useState({
    mainHeading: "About Al Sayyida Nafeesa Institute",
    subHeading: "Nurturing Minds, Building Character, and Strengthening Faith.",
    description: "Al Sayyida Nafeesa Institute is a premier educational center dedicated to providing high-quality academic and Islamic education. We believe that true success comes from a balance of modern knowledge and spiritual wisdom.",
    points: [
      { title: "Academic Excellence", detail: "Authorized curriculum for Grade 1 to Grade 10." },
      { title: "Quranic Sciences", detail: "Expert Hifz, Tajweed, and Nazra programs for all ages." },
      { title: "Islamic Values", detail: "Focus on Tarbiyah and character building according to Sunnah." },
      { title: "Modern Facilities", detail: "Equipped labs for Physics, Chemistry, and Biology." }
    ],
    stats: {
      experience: "10+ Years",
      students: "500+",
      teachers: "25+"
    }
  });
useEffect(() => {
  const fetchAboutData = async () => {
    try {
      // Agar backend local chal raha hai to localhost use karein, otherwise apni deployed live URL dalein
      const response = await fetch('http://localhost:5000/api/about'); 
      const data = await response.json();
      
      setAboutData(data); // Backend ka data state mein set ho jayega
      setLoading(false);  // Loading spinner khatam ho jayega
    } catch (error) {
      console.error("There was an error fetching data from the backend.:", error);
      setLoading(false); // Error ki surat mein bhi static data chalta rahega, UI crash nahi hogi
    }
  };

  fetchAboutData();
}, []);

  // Smooth Elegant Loader jab tak backend data load ho raha ho
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#3B82A6] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <section className="py-20 bg-gray-50 min-h-screen font-sans">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Main Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A3862] mb-4">
              {aboutData.mainHeading}
            </h2>
            
            <p className="text-[#3B82A6] font-semibold text-lg italic mb-6">
              {aboutData.subHeading}
            </p>
            <p className="text-gray-700 leading-relaxed text-lg mb-8">
              {aboutData.description}
            </p>
            
            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-white p-4 rounded-xl shadow-md border-b-4 border-[#3B82A6]">
                <h4 className="text-xl font-bold text-[#0A3862]">{aboutData.stats.experience}</h4>
                <p className="text-[10px] text-gray-500 uppercase">Experience</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-md border-b-4 border-[#3B82A6]">
                <h4 className="text-xl font-bold text-[#0A3862]">{aboutData.stats.students}</h4>
                <p className="text-[10px] text-gray-500 uppercase">Students</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-md border-b-4 border-[#3B82A6]">
                <h4 className="text-xl font-bold text-[#0A3862]">{aboutData.stats.teachers}</h4>
                <p className="text-[10px] text-gray-500 uppercase">Teachers</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Animation Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src={aboutAnimation} 
                alt="Institute Animation" 
                className="w-full h-auto object-cover"
              />
            </div>
           
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#3B82A6]/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#0A3862]/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 mb-20">
          <h3 className="text-3xl font-bold text-[#0A3862] text-center mb-10">Why Choose Us?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.points.map((item, index) => (
              <div key={index} className="p-6 rounded-2xl bg-gray-50 hover:bg-[#3B82A6]/10 transition-colors border border-transparent hover:border-[#3B82A6]">
                <div className="w-10 h-10 bg-[#3B82A6] text-white rounded-full flex items-center justify-center font-bold mb-4">
                  {index + 1}
                </div>
                <h4 className="font-bold text-[#0A3862] mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy & Mission Section */}
        <div className="max-w-4xl mx-auto text-center border-t border-gray-200 pt-16">
          <h2 className="text-4xl font-extrabold text-[#0A3862] mb-6">
            Our Institute's Philosophy
          </h2>
          <button 
            onClick={() => setIsVisible(!isVisible)}
            className="bg-[#3B82A6] hover:bg-[#0A3862] text-white px-12 py-4 rounded-full font-bold shadow-lg transition-all mb-10 active:scale-95"
          >
            {isVisible ? "Hide Details" : "Learn About Our Mission"}
          </button>

          <AnimatePresence>
            {isVisible && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white p-10 rounded-2xl shadow-xl text-left border-l-8 border-[#0A3862] overflow-hidden"
              >
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  Al Sayyida Nafeesa Institute was founded to bridge the gap between 
                  modern science and spiritual wisdom.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 bg-gray-50 rounded-xl">
                    <span className="block font-bold text-[#3B82A6] text-lg mb-2">Mission</span>
                    <p className="text-sm text-gray-700">Excellence in education and character.</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-xl">
                    <span className="block font-bold text-[#3B82A6] text-lg mb-2">Vision</span>
                    <p className="text-sm text-gray-700">Creating leaders for the Ummah.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default About;