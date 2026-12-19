import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- Backend Integration Hook ---
  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        // Aapke Node.js backend server ka target URL
        const response = await fetch('http://localhost:5000/api/faqs');
        const data = await response.json();
        
        if (response.ok) {
          setFaqs(data);
        }
      } catch (error) {
        console.error("Failed to connect with database/server:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Fallback data taake agar backend load hone mein time le ya empty ho, toh aapki UI khali na dikhe
  const fallbackFAQData = [
    {
      question: "How do you balance modern academics with spiritual growth?",
      answer: "We don't see them as separate paths. Our integrated approach ensures that while your child masters Science and Mathematics, they are simultaneously grounding their character in the timeless wisdom of the Quran and Sunnah."
    },
    {
      question: "What makes the atmosphere at Al Sayyida Nafeesa unique for a child?",
      answer: "Beyond our authorized curriculum, we cultivate a 'Culture of Kindness.' Our environment is designed to be a safe haven where students feel respected as individuals and inspired as learners."
    }
  ];

  // Agar backend empty hai toh default static questions array active hoga
  const finalDisplayData = faqs.length > 0 ? faqs : fallbackFAQData;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        
        {/* Top Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-[#0A3862] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500">"General questions people ask about us."</p>
          <div className="w-20 h-1 bg-[#3B82A6] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Accordion Wrapper */}
        {loading && faqs.length === 0 ? (
          <div className="text-center text-sm font-semibold text-gray-400 py-6">
            Loading answers from server...
          </div>
        ) : (
          <div className="space-y-4">
            {finalDisplayData.map((item, index) => (
              <div 
                key={item._id || index} 
                className={`border rounded-2xl transition-all duration-300 ${
                  activeIndex === index ? 'border-[#3B82A6] shadow-lg' : 'border-gray-100 bg-gray-50'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className={`text-lg font-bold transition-colors ${
                    activeIndex === index ? 'text-[#3B82A6]' : 'text-[#0A3862]'
                  }`}>
                    {item.question}
                  </span>
                  <motion.div
                    animate={{ rotate: activeIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className={activeIndex === index ? 'text-[#3B82A6]' : 'text-gray-400'} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Contact Guidance Box */}
        <div className="mt-12 text-center bg-[#0A3862]/5 p-6 rounded-2xl border border-dashed border-[#0A3862]/20">
          <p className="text-gray-600">
            "Still have questions? Our team is here to guide you. Connect with us through our [Contact Page]."
          </p>
        </div>

      </div>
    </section>
  );
};

export default FAQ;