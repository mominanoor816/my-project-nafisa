import React from 'react';
import { Mail, Twitter, Instagram, Linkedin } from 'lucide-react'; 

const ContactModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Extracting data from form safely
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Preparing the payload exactly matching your backend validation requirements
    const payload = {
      fullName: `${data.firstName} ${data.lastName}`.trim(),
      email: data.email,
      phone: data.phone,
      grade: data.subject || "General Subjects", // Mapping selected program to 'grade'
      message: data.message
    };

    try {
      // 🚀 Step: Sending structured request payload to backend
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok) {
        // ✅ Status: Process Completed Successfully
        console.log("Status: Understood. Registration successful.");
        alert("Registration Successful.");
        
        // ➡️ Next Step: Closing the modal window safely
        onClose(); 
      } else {
        alert("Validation Error: " + (result.message || "Could not save details."));
      }
    } catch (error) {
      // ❌ Connection Failed logic handler
      console.error("Connection Failed:", error);
      alert("Server is offline! Please check if your backend Node.js app is running on port 5000.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        
        {/* Left Side: Information Panel */}
        <div className="w-full md:w-2/5 bg-[#1a1a1a]/40 p-8 md:p-12 flex flex-col justify-between text-white">
          <div>
            <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Mail size={20} className="text-gray-400" />
                <span className="break-all">info@alsayyidanafeesa.com</span>
              </div>
            </div>
          </div>
          <div className="flex gap-4 mt-8">
            <Twitter size={20} className="cursor-pointer hover:text-blue-400 transition" />
            <span className="text-xs text-gray-500 self-center">Follow Us</span>
            <Instagram size={20} className="cursor-pointer hover:text-pink-500 transition" />
            <Linkedin size={20} className="cursor-pointer hover:text-blue-600 transition" />
          </div>
        </div>

        {/* Right Side: Glassmorphic Interactive Form */}
        <div className="w-full md:w-3/5 p-8 md:p-12 bg-transparent text-white">
          <button 
            onClick={onClose} 
            className="absolute top-4 right-6 text-gray-400 hover:text-white text-xl transition-colors"
          >
            &times;
          </button>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col border-b border-gray-600 focus-within:border-white transition">
                <label className="text-xs text-gray-400 uppercase tracking-tighter">First Name</label>
                <input name="firstName" required type="text" className="bg-transparent border-none outline-none py-2 text-white" />
              </div>
              <div className="flex flex-col border-b border-gray-600 focus-within:border-white transition">
                <label className="text-xs text-gray-400 uppercase tracking-tighter">Last Name</label>
                <input name="lastName" required type="text" className="bg-transparent border-none outline-none py-2 text-white" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col border-b border-gray-600 focus-within:border-white transition">
                <label className="text-xs text-gray-400 uppercase tracking-tighter">Email</label>
                <input name="email" required type="email" className="bg-transparent border-none outline-none py-2 text-white" />
              </div>
              <div className="flex flex-col border-b border-gray-600 focus-within:border-white transition">
                <label className="text-xs text-gray-400 uppercase tracking-tighter">Phone Number</label>
                <input name="phone" required type="text" defaultValue="+92" className="bg-transparent border-none outline-none py-2 text-white" />
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-[#3B82A6]">Select Program</p>
              <div className="grid grid-cols-2 gap-4 text-xs">
                {['Arabic Translation', 'General Subjects'].map((item) => (
                  <label key={item} className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="subject" value={item} defaultChecked={item === 'General Subjects'} className="accent-[#3B82A6]" />
                    <span className="group-hover:text-[#3B82A6] transition-colors">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-col border-b border-gray-600 focus-within:border-white transition">
              <label className="text-xs text-gray-400 uppercase tracking-tighter">Message</label>
              <textarea name="message" required placeholder="Tell us more..." className="bg-transparent border-none outline-none py-2 resize-none h-20 text-white placeholder-gray-500" />
            </div>

            <div className="flex justify-end">
              <button type="submit" className="bg-[#3B82A6] hover:bg-white hover:text-[#0A3862] text-white px-10 py-3 rounded-full shadow-lg transition-all transform active:scale-95 font-bold uppercase text-xs tracking-widest">
                Send Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;