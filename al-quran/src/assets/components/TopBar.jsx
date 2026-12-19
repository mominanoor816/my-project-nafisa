// import { Phone, Mail } from "lucide-react";

// const TopBar = () => {
//   return (
//     <>
//     <div className="bg-green-900 text-white px-6 py-2 flex justify-between items-center text-sm">
      
//       <div className="flex gap-6">
//         <div className="flex items-center gap-2">
//           <Phone size={16} />
//           <span>+923080433625</span>
//         </div>

//         <div className="flex items-center gap-2">
//           <Mail size={16} />
//           <span>alqiswaacademy@gmail.com</span>
//         </div>
//       </div>

//       <div className="flex gap-3">
//         <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">f</div>
//         <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">i</div>
//         <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">w</div>
//       </div>
//     </div>
//     </>
//   );
// };

// export default TopBar;



import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // window.location.reload ki jagah React Router navigation

const TopBar = () => {
  const navigate = useNavigate();
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- Backend Fetch Integration ---
  useEffect(() => {
    const fetchAboutContent = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/about');
        if (response.ok) {
          const data = await response.json();
          setAboutData(data);
        }
      } catch (error) {
        console.error("About section sync failed, using built-in fallbacks.", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAboutContent();
  }, []);

  // Safe Fallback Content - Agar database khali ho to aapka current text hi dikhega
  const content = {
   mainHeading: aboutData?.mainHeading || "About Al Sayyida Nafeesa Institute",
  subHeading: aboutData?.subHeading || "Our goal is to provide children with strong Islamic foundations along with modern education.",
  description: aboutData?.description || "We teach the curriculum from Grade 1 to Grade 10, with strong focus on Science, Mathematics, and English, along with Hifz-e-Quran, Tajweed, and Islamic Studies",

  // points agar database se aayein to thik, nahi to default Mission block chalega
  missionTitle: aboutData?.points?.[0]?.title || "Our Mission",
  missionDetail: aboutData?.points?.[0]?.detail || "To create an environment where children can prepare for success in both this world and the hereafter. We believe in character building and academic excellence."
};

  return (
    <section className="py-20 bg-white min-h-screen font-sans">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Decorative Indicator - Untouched */}
        <div className="w-16 h-1.5 bg-[#3B82A6] mx-auto mb-8 rounded-full"></div>

        {/* Dynamic Main Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A3862] mb-10 text-center tracking-tight">
          {content.mainHeading}
        </h2>

        <div className="space-y-8 text-gray-700 text-lg leading-relaxed">
          {/* Dynamic Sub-Heading Box */}
          <p className="border-l-4 border-[#3B82A6] pl-6 italic text-gray-600">
            Welcome to <strong className="text-[#0A3862]">Al Sayyida Nafeesa Institute</strong>. <br />
            {content.subHeading}
          </p>
          
          {/* Dynamic Description Content */}
          <p>
            {content.description}
          </p>

          {/* Dynamic Mission Card Container */}
          <div className="bg-[#3B82A6]/5 p-8 rounded-3xl border border-[#3B82A6]/20 relative overflow-hidden">
            
            {/* Background Light Circle - Untouched */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#3B82A6]/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            
            <h3 className="font-extrabold text-[#0A3862] text-2xl mb-3 flex items-center gap-2">
              <span className="w-8 h-8 bg-[#3B82A6] text-white rounded-full flex items-center justify-center text-sm italic">M</span>
              {content.missionTitle}
            </h3>
            <p className="text-gray-700">
              {content.missionDetail}
            </p>
          </div>
        </div>

        {/* Footer Back Button Connection */}
        <div className="mt-16 text-center">
          <button 
            onClick={() => navigate('/')} // Hard reload ki jagah smooth SPA route routing
            className="group flex items-center justify-center gap-2 mx-auto text-[#0A3862] font-bold hover:text-[#3B82A6] transition-colors"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            Go Back to Home
          </button>
        </div>
      </div>
    </section>
  );
};

export default TopBar;