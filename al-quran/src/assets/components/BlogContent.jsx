import React, { useState, useEffect } from 'react';

// --- Detailed Blog Content Component (Text-only) ---
const BlogContent = ({ blog, onBack }) => {
  // Fallback text agar kisi backend blog ka content empty ho to yeh show hoga
  const fallbackTajweedText = (
    <div className="prose prose-lg text-gray-700 leading-relaxed space-y-6">
      <p>
        The word <strong>"Tajweed"</strong> literally means proficiency or doing something well. When applied to the Quran, it means giving every letter of the Quran its rights and dues of characteristics when we recite the Quran, and observing the rules that apply to those letters in different situations.
      </p>
      <h2 className="text-2xl font-bold text-[#0A3862] mt-8">Why is Tajweed Important?</h2>
      <p>
        The Quran is the word of Allah, and its every syllable is from a divine source. Its recitation must be taken very seriously. The purpose of the Science of Tajweed, in essence, is to make the reciter proficient in reciting the Quran, observing the correct pronunciation of every letter with the rulings and characteristics which apply to it, without any exaggeration or deficiency.
      </p>
      <h2 className="text-2xl font-bold text-[#0A3862] mt-8">Preserving the Meaning</h2>
      <p>
        In Arabic, a slight change in the pronunciation of a letter can completely change the meaning of a word. For example, the word 'Qalb' means heart, but if the 'Q' is pronounced incorrectly as 'K', it becomes 'Kalb', which means dog. Learning Tajweed ensures we do not make such mistakes while reciting the Holy Book.
      </p>
      <blockquote className="border-l-4 border-[#3B82A6] pl-4 italic my-8 text-gray-600 bg-gray-50 p-4">
        "And recite the Quran with measured recitation." — Surah Al-Muzzammil [73:4]
      </blockquote>
      <p>
        By practicing Tajweed, we protect the Quranic text from being distorted and preserve the authentic way of recitation passed down from the Prophet Muhammad (PBUH).
      </p>
    </div>
  );

  const displayDate = blog?.date 
    ? new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) 
    : "5 Min Read";

  return (
    <div className="pt-32 pb-20 px-6 max-w-3xl mx-auto min-h-screen">
      <button 
        onClick={onBack} 
        className="text-[#3B82A6] mb-6 font-semibold hover:text-[#0A3862] transition-colors flex items-center gap-2"
      >
        ← Back to Blogs
      </button>
      
      <h1 className="text-4xl font-bold text-[#0A3862] mb-6 leading-tight">
        {blog?.title || "Importance of Tajweed"}
      </h1>
      
      <div className="text-sm text-gray-500 mb-8 border-b pb-4">
        Published by {blog?.author || "Quran Academy"} | {displayDate}
      </div>

      {/* Database ka content safely render karne ke liye, fallback option ke sath */}
      {blog?.content ? (
        <div 
          className="prose prose-lg text-gray-700 leading-relaxed space-y-6"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      ) : (
        fallbackTajweedText
      )}
    </div>
  );
};

// --- Main Blog Page ---
const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // Backend se list fetch karne ke liye hook
  useEffect(() => {
    const fetchAllBlogs = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/blogs');
        const data = await response.json();
        if (response.ok) {
          setBlogs(data);
        }
      } catch (error) {
        console.error("Error connecting to server:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAllBlogs();
  }, []);

  // View-switching toggle
  if (selectedPost) {
    return <BlogContent blog={selectedPost} onBack={() => setSelectedPost(null)} />;
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-4xl font-bold text-[#0A3862] mb-8 text-center">Our Latest Blogs</h1>
      
      {loading ? (
        <div className="text-center font-bold text-[#0A3862] py-20">Loading Blogs...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Static Falling-back Card (Aapki original UI layout design) */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all">
            <div className="h-48 bg-[#3B82A6]/20 flex items-center justify-center">
               <span className="text-5xl">📖</span>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl mb-2 text-[#0A3862]">Importance of Tajweed</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                Discover why correctly pronouncing Quranic letters is a vital responsibility for every Muslim...
              </p>
              <button 
                onClick={() => setSelectedPost({ title: "Importance of Tajweed" })}
                className="text-[#3B82A6] font-bold hover:underline"
              >
                Read More →
              </button>
            </div>
          </div>

          {/* Dynamic Backend Loaded Cards */}
          {blogs.map((item) => (
            <div key={item._id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all">
              <div className="h-48 bg-[#3B82A6]/20 flex items-center justify-center overflow-hidden">
                 {item.image ? (
                   <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                 ) : (
                   <span className="text-5xl">📝</span>
                 )}
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2 text-[#0A3862] line-clamp-1">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {item.content ? item.content.replace(/<[^>]*>/g, '') : "Click read more to check full updates..."}
                </p>
                <button 
                  onClick={() => setSelectedPost(item)}
                  className="text-[#3B82A6] font-bold hover:underline"
                >
                  Read More →
                </button>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

// Fixed Export Statement: Taake routing file layout crash na kare
export default Blog;