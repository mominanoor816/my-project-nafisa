import React, { useState, useEffect } from 'react'; // ✅ Sab se upar move kar diya rule ke mutabiq
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

// Core Layout Components
import Navbar from "./assets/components/navbar/Navbar";
import Main from "./assets/components/banner/main"; // Hero Section
import Banner from "./assets/components/banner/Banner"; // CTA Section
import TrialButton from "./assets/components/TrialButton.jsx";
import About from "./assets/components/about/About";
import Program from "./assets/components/program/Program";
import BlogPost from './assets/components/program/BlogPost';
import Blog from './assets/components/Blog';
import QuranicStudies from './assets/components/QuranicStudies.jsx';

// Modals & Overlays
import UserModal from "./assets/components/UserModal";
import FAQs from "./assets/components/FAQs";
import ContactModal from "./assets/components/ContactModal";
import Footer from "./assets/components/Footer";

// Auth & Dashboard Systems
import AdminLogin from './assets/components/AdminLogin';
import AdminDashboard from './assets/components/AdminDashboard';
import StudentLogin from './assets/components/StudentLogin';
import StudentDashboard from './assets/components/StudentDashboard';
import AboutSayyidaNafisa from './assets/components/about/AboutSayyidaNafisa';

// 🌟 Scroll To Top Mechanism: Is se footer ya kisi bhi link par click karne se page hamesha upar se open hoga
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// ✅ Protected Route Wrapper - Safe parsing setup to prevent page rendering lockouts
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) {
    return <Navigate to="/admin-login" replace />;
  }
  return children;
};

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false); // ✅ Purani state handler wapas aa gayi

  return (
    <Router>
      {/* 🚀 Magic component place kar diya jo navigation fix karega bina layout chhere */}
      <ScrollToTop />

      <div className="min-h-screen flex flex-col">
        {/* Navbar - Kept Exactly Untouched */}
        <Navbar onContactClick={() => setIsContactModalOpen(true)} />

        <main className="flex-grow">
          <Routes>
            {/* 1. HOME PAGE - State handlers synchronized flawlessly */}
            <Route path="/" element={
              <>
                {/* Main section handles layout cleanly */}
                <Main onTrialClick={() => setIsTrialModalOpen(true)} />
                
                {/* Banner component is fully static and clean now */}
                <Banner />
                
                {/* Central Registration Trigger Button - Kept Exactly Untouched */}
                <div className="flex justify-center my-16">
                  <button 
                    onClick={() => setIsUserModalOpen(true)} 
                    className="bg-[#3B82A6] text-white px-12 py-4 rounded-full font-bold shadow-2xl hover:bg-[#0A3862] transition-all"
                  >
                    Open Registration
                  </button>
                </div>
<QuranicStudies />
                <BlogPost />
                <FAQs />
              </>
            } />

            {/* 2. PAGES ROUTES */}
            <Route path="/about" element={<About />} />
            <Route path="/quranic-studies" element={<QuranicStudies />} />
            <Route path="/programs" element={<Program />} />
            <Route path="/inspiration" element={<AboutSayyidaNafisa />} />
            
            {/* Blog aur Admin Login Setup */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            
            {/* Safe Fallback Route */}
            <Route path="/admin" element={<Navigate to="/admin-login" replace />} />
            
            {/* Safe Fallback Route ke bilkul niche isko paste kar dein */}
            <Route path="/admin/dashboard" element={<Navigate to="/admin-dashboard" replace />} />

            {/* 🎓 Student Portal System Setup */}
            <Route path="/student-login" element={<StudentLogin />} />
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            
            {/* Secured Dashboard - Cleaned syntax crash here */}
            <Route path="/admin-dashboard" element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </main>

        {/* ✅ Footer with original UI handling contact state */}
        <Footer onContactClick={() => setIsContactModalOpen(true)} />

        {/* Modals Data Pipeline Overlays - Structure Intact */}
        <TrialButton 
          isOpen={isTrialModalOpen} 
          onClose={() => setIsTrialModalOpen(false)} 
        />
        <UserModal 
          isOpen={isUserModalOpen} 
          onClose={() => setIsUserModalOpen(false)} 
        />
        <ContactModal 
          isOpen={isContactModalOpen} 
          onClose={() => setIsContactModalOpen(false)} 
        />
      </div>
    </Router>
  );
}

export default App;