import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Blog = () => {
  // 1. URL se id nikalne ke liye useParams (Route setup me /blog/:id hona zaroori hai)
  const { id } = useParams(); 
  const navigate = useNavigate();
  
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSingleBlog = async () => {
      try {
        // Agar aapke paas dynamic id hai toh endpoint pr hit karega, warna public list se fetch ka fallback
        const targetUrl = id 
          ? `http://localhost:5000/api/blogs/${id}` 
          : 'http://localhost:5000/api/blogs'; // Fallback link

        const response = await fetch(targetUrl);
        const data = await response.json();

        if (response.ok) {
          // Agar array mile toh pehla element set krdein (fallback scenario)
          setBlog(Array.isArray(data) ? data[0] : data);
        } else {
          console.error("There was an error fetching the blog data.");
        }
        setLoading(false);
      } catch (error) {
        console.error("There was an error fetching the blog data.:", error);
        setLoading(false);
      }
    };

    fetchSingleBlog();
  }, [id]);

  // Loading State - UI spacing barkarar rakhi hai
  if (loading) {
    return <div className="pt-32 pb-20 px-6 text-center font-bold text-[#0A3862] min-h-screen">Loading Article...</div>;
  }

  // Agar database me koi blog na mile toh fallback static content dikhega taake UI empty ya kharab na ho
  const displayTitle = blog?.title || "Nurturing Excellence: Our Academic Vision & Upcoming Events";
  const displayContent = blog?.content || "Education at Al Sayyida Nafeesa Institute goes beyond traditional rote learning. We believe in a holistic approach where spiritual growth meets intellectual curiosity. Our curriculum is designed to bridge the gap between classical wisdom and contemporary challenges, ensuring our students are well-equipped for both worlds.";
  const displayCategory = blog?.category || "Education";
  const displayAuthor = blog?.author || "Academic Department";
  const displayDate = blog?.date ? new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : "May 12, 2026";

  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      {/* Header Section */}
      <header className="mb-12 border-b border-gray-100 pb-8">
        <div className="flex gap-3 mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3B82A6] bg-[#3B82A6]/10 px-3 py-1 rounded">
            {displayCategory}
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-[#0A3862] bg-gray-100 px-3 py-1 rounded">
            Academic Update
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-[#0A3862] mb-4 leading-tight">
          {displayTitle}
        </h1>
        <p className="text-gray-500 text-sm">Published on {displayDate} • By {displayAuthor}</p>
      </header>

      {/* Main Content */}
      <article className="text-gray-700 leading-relaxed space-y-8">
        
        {/* Main/Dynamic Content Section */}
        <section>
          <h2 className="text-2xl font-bold text-[#0A3862] mb-4">The Foundation of Modern Islamic Education</h2>
          {/* dangerouslySetInnerHTML taake agar admin rich text/HTML bhejta hai toh format kharab na ho */}
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: displayContent }} />
        </section>

        {/* Academics Section */}
        <section className="bg-gray-50 p-8 rounded-2xl border-l-4 border-[#3B82A6]">
          <h2 className="text-2xl font-bold text-[#0A3862] mb-4">Academic Excellence & Standards</h2>
          <p className="mb-4">
            Our academic framework is built on rigorous standards. This semester, we have introduced advanced modules in Quranic Sciences and Linguistics. 
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Personalized Mentorship:</strong> Every student is assigned a mentor for academic guidance.</li>
            <li><strong>Interactive Assessment:</strong> Moving away from stressful exams to continuous evaluation.</li>
            <li><strong>Resource Access:</strong> Digital libraries and research papers are now available to all senior students.</li>
          </ul>
        </section>

        {/* Events Section */}
        <section>
          <h2 className="text-2xl font-bold text-[#0A3862] mb-4">Upcoming Events: Connecting the Community</h2>
          <p className="mb-6">
            Events play a vital role in our institute's life, providing students with platforms to showcase their skills and engage with experts.
          </p>
          
          <div className="space-y-6">
            <div className="border-b pb-4">
              <h3 className="font-bold text-[#3B82A6]">Annual Quranic Symposium (June 2026)</h3>
              <p className="text-sm">A gathering of scholars and students to discuss the impact of Quranic ethics on modern society.</p>
            </div>
            
            <div className="border-b pb-4">
              <h3 className="font-bold text-[#3B82A6]">Academic Excellence Awards</h3>
              <p className="text-sm">Recognizing the hard work and dedication of our top-performing students across all departments.</p>
            </div>

            <div className="pb-4">
              <h3 className="font-bold text-[#3B82A6]">Community Outreach Workshop</h3>
              <p className="text-sm">A student-led initiative to provide educational support to local communities.</p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <p className="italic text-gray-500">
            "Education is the most powerful weapon which you can use to change the world." We invite you to be part of our journey towards academic and spiritual brilliance.
          </p>
        </section>
      </article>

      {/* Back Button */}
      <footer className="mt-16 pt-8 border-t border-gray-100">
        <button 
          onClick={() => navigate(-1)} // React Router style safe go back
          className="text-[#3B82A6] font-bold hover:underline flex items-center gap-2"
        >
          &larr; Back to All Blogs
        </button>
      </footer>
    </div>
  );
};

export default Blog;