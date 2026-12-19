

import React from 'react';
import { motion } from 'framer-motion';

// Agar aapke pas Home page par Modal state hai, toh aap 'openModal' function as a prop pass kar sakte hain
export default function CTASection({ openModal }) {
  
  const handleBooking = () => {
    if (openModal) {
      // Frontend modal ko open karega jahan se data direct backend (/api/register) me jayega
      openModal();
    } else {
      // Fallback: Agar prop na bhi mile toh direct portal ya default register path par navigate karwaya ja sake
      console.log("Trigger: Modal handler or registration pathway initiated.");
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#0A3862] via-[#0A3862] to-[#3B82A6] text-center text-white relative overflow-hidden">
      
      {/* Background Decorative Elements - Untouched */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#3B82A6]/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">
            Begin Your Child’s Journey <br /> 
            Towards <span className="text-[#3B82A6]">Knowledge & Faith</span>
          </h2>
          
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Join Al Sayyida Nafeesa Institute and give your child the best of both worlds: 
            Authorized academic excellence and authentic Islamic tarbiyah.
          </p>

          {/* Button Connected securely with handleBooking click trigger */}
          <motion.button 
            onClick={handleBooking}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#3B82A6] hover:bg-white hover:text-[#0A3862] px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl flex items-center gap-3 mx-auto"
          >
            Book Free Trial Class
            <span className="text-xl">✨</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}