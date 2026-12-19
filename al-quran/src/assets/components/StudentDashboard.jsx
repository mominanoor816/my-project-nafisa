import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('studentToken');
    const storedData = localStorage.getItem('studentData');
    
    if (!token || !storedData) {
      navigate('/student-login');
    } else {
      try {
        setStudent(JSON.parse(storedData));
      } catch (e) {
        console.error("JSON Parsing Error in Student Dashboard:", e);
        navigate('/student-login');
      }
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('studentToken');
    localStorage.removeItem('studentData');
    navigate('/student-login');
  };

  // Safe Empty Guard Rendering to avoid white-screen crashes
  if (!student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="p-10 text-center font-black text-xl text-[#0A3862] animate-pulse">
          Loading Student Portal...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Student Header */}
      <header className="bg-[#0A3862] text-white px-6 py-4 flex justify-between items-center shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-[#3B82A6] rounded-full flex items-center justify-center font-black text-white text-lg">
            {student?.fullName ? student.fullName[0] : 'S'}
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wide leading-none">{student?.fullName || "Student"}</h1>
            <span className="text-xs text-blue-200 font-medium">Class: {student?.grade || 'Not Assigned'}</span>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-600 hover:text-white transition-all"
        >
          Logout Portal
        </button>
      </header>

      {/* Main Content Dashboard Layout */}
      <main className="flex-grow p-4 md:p-8 max-w-5xl mx-auto w-full space-y-6">
        
        {/* Welcome Banner */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-xl font-black text-gray-800">Assalam-o-Alaikum, Welcome Back!</h2>
            <p className="text-sm text-gray-500 mt-1">Aapka educational terminal portal active hai. Apni details aur progress niche check karein.</p>
          </div>
          <span className="bg-emerald-50 text-emerald-700 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider">
            Active Student
          </span>
        </div>

        {/* Dashboard Dynamic Matrix Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="w-10 h-10 bg-blue-50 text-xl flex items-center justify-center rounded-xl font-bold">📚</div>
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Registered Batch</h4>
              <p className="text-lg font-black text-[#0A3862] mt-0.5">{student?.grade || "N/A"} Program</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="w-10 h-10 bg-emerald-50 text-xl flex items-center justify-center rounded-xl font-bold">📱</div>
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Verified Contact</h4>
              <p className="text-lg font-black text-gray-700 mt-0.5">{student?.phone || "N/A"}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="w-10 h-10 bg-purple-50 text-xl flex items-center justify-center rounded-xl font-bold">📝</div>
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Portal Access Status</h4>
              <p className="text-lg font-black text-gray-700 mt-0.5">Granted</p>
            </div>
          </div>
        </div>

        {/* Informative Grid Blocks */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b bg-gray-50 font-bold text-sm text-gray-700 uppercase tracking-wider">
            🔔 Student Notice Board & Schedule
          </div>
          <div className="p-6 space-y-4">
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <h5 className="font-bold text-[#0A3862] text-sm">Welcome to Al Sayyida Nafeesa Virtual Portal</h5>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                Aapka admission validation successfully verify ho gaya hai. Aapki online class schedule aur material updates furan hi is notice board par active kar di jayengi.
              </p>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex justify-between items-center text-sm">
              <div className="font-medium text-gray-700">Daily Attendance Tracker</div>
              <span className="text-xs font-bold text-gray-400 italic">Syncing with system...</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}