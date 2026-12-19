import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // 1. Navigate import kiya
import blogImage from "../../../blog1.png";
import blogImage2 from "../../../blog3.png";

const BlogPost = () => {
  const navigate = useNavigate(); // 2. Hook initialize kiya

  const blogPosts = [
    {
      id: 1,
      title: "The Importance of Tarbiyah in Modern Education",
      excerpt: "Discover how we integrate character building with academic excellence to shape future leaders.",
      date: "May 10, 2026",
      author: "Admin",
      category: "Education",
      image: blogImage,
      path: "/blog" // Path add kiya
    },
    {
      id: 2,
      title: "Preparation Tips for Grade 10 Board Exams",
      excerpt: "Expert advice and study techniques for our senior students to excel in their upcoming examinations.",
      date: "May 05, 2026",
      author: "Principal",
      category: "Academic",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
      path: "/blog"
    },
    {
      id: 3,
      title: "Highlights from Annual Quran Recitation Day",
      excerpt: "A glimpse into the spiritual journey of our students during our most celebrated annual event.",
      date: "April 28, 2026",
      author: "Staff",
      category: "Events",
      image: blogImage2,
      path: "/blog"
    },
  ];

  return (
    <section className="py-24 bg-gray-50 relative z-10">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#3B82A6] font-bold tracking-[3px] uppercase text-sm"
          >
            Latest Updates
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-[#0A3862] mt-2"
          >
            From Our Journal
          </motion.h2>
          <div className="w-20 h-1.5 bg-[#3B82A6] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              // 3. Card par click karne se bhi blog khulega
              onClick={() => navigate(post.path)}
              className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-gray-200/50 flex flex-col border border-gray-100 cursor-pointer"
            >
              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <span className="absolute top-4 left-4 bg-[#3B82A6] text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
                  {post.category}
                </span>
              </div>

              {/* Content Section */}
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-gray-400 text-sm mb-4 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} className="text-[#3B82A6]" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={14} className="text-[#3B82A6]" /> {post.author}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-[#0A3862] mb-4 hover:text-[#3B82A6] transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-500 leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>

                {/* 4. Button function update */}
                <button 
                  className="flex items-center gap-2 text-[#3B82A6] font-bold group hover:gap-4 transition-all"
                >
                  Read Full Article <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="text-center mt-16">
          <button 
            onClick={() => navigate('/blog')}
            className="border-2 border-[#0A3862] text-[#0A3862] px-10 py-3 rounded-full font-bold hover:bg-[#0A3862] hover:text-white transition-all shadow-lg active:scale-95"
          >
            Browse All Posts
          </button>
        </div>

      </div>
    </section>
  );
};

export default BlogPost;