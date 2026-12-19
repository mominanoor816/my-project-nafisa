import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const UserModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // --- Complete Production Backend Submit Logic ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Form se automated data extraction
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
      // Connecting accurately with your standard port 5000 server route
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({
          fullName: data.name, 
          email: data.email,
          grade: data.grade, // Linked dynamically with the new field selection
          phone: data.phone  // Linked dynamically with the new input field
        })
      });

      const result = await response.json();

      if (response.ok) {
        alert(`Successfully registered, ${data.name}! 🎉`);
        onClose(); // Kaam ho gaya, modal safely closed!
      } else {
        alert("Server Error: " + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Backend server se rabta nahi ho pa raha. Pehle terminal mein server start karein!");
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        
        {/* Overlay - Background Blur (Untouched styling) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0A3862]/40 backdrop-blur-md"
        />

        {/* Modal Card Box */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden p-10 border border-gray-100"
        >
          {/* Top Decorative Gradient Bar */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#0A3862] to-[#3B82A6]"></div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-[#0A3862]">Join Our Community</h2>
            <p className="text-gray-500 text-sm mt-3">
              Enter your details to stay updated with <br />
              <span className="text-[#3B82A6] font-semibold italic">Al Sayyida Nafeesa Institute</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input 1: Full Name */}
            <div>
              <label className="block text-sm font-bold text-[#0A3862] mb-1.5 ml-1">Full Name</label>
              <input 
                name="name"
                type="text" 
                required
                placeholder="Enter your name"
                className="w-full px-5 py-3.5 border border-gray-100 bg-gray-50 rounded-2xl focus:ring-2 focus:ring-[#3B82A6] focus:bg-white outline-none transition-all text-gray-700 placeholder:text-gray-300"
              />
            </div>

            {/* Input 2: Email */}
            <div>
              <label className="block text-sm font-bold text-[#0A3862] mb-1.5 ml-1">Email Address</label>
              <input 
                name="email"
                type="email" 
                required
                placeholder="email@example.com"
                className="w-full px-5 py-3.5 border border-gray-100 bg-gray-50 rounded-2xl focus:ring-2 focus:ring-[#3B82A6] focus:bg-white outline-none transition-all text-gray-700 placeholder:text-gray-300"
              />
            </div>

            {/* Input 3: Phone Number (Connected securely) */}
            <div>
              <label className="block text-sm font-bold text-[#0A3862] mb-1.5 ml-1">Phone Number</label>
              <input 
                name="phone"
                type="tel" 
                required
                placeholder="+92 300 1234567"
                className="w-full px-5 py-3.5 border border-gray-100 bg-gray-50 rounded-2xl focus:ring-2 focus:ring-[#3B82A6] focus:bg-white outline-none transition-all text-gray-700 placeholder:text-gray-300"
              />
            </div>

            {/* Input 4: Select Grade Level (Connected dynamically) */}
            <div>
              <label className="block text-sm font-bold text-[#0A3862] mb-1.5 ml-1">Select Level / Grade</label>
              <select 
                name="grade"
                required
                className="w-full px-5 py-3.5 border border-gray-100 bg-gray-50 rounded-2xl focus:ring-2 focus:ring-[#3B82A6] focus:bg-white outline-none transition-all text-gray-700"
              >
                <option value="Primary (Grade 1-5)">Primary (Grade 1-5)</option>
                <option value="Middle (Grade 6-8)">Middle (Grade 6-8)</option>
                <option value="Secondary (Grade 9-10)">Secondary (Grade 9-10)</option>
                <option value="Islamic Courses / Hifz">Islamic Courses / Hifz</option>
              </select>
            </div>

            {/* Form Actions Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-4 text-[#0A3862] font-bold rounded-2xl hover:bg-gray-100 transition-all active:scale-95"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="flex-1 px-4 py-4 bg-[#3B82A6] text-white rounded-2xl font-bold hover:bg-[#0A3862] shadow-xl shadow-[#3B82A6]/20 transition-all active:scale-95"
              >
                Register Now
              </button>
            </div>
          </form>

          <p className="text-center text-[10px] text-gray-400 mt-6">
            By registering, you agree to our terms of educational excellence.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default UserModal;