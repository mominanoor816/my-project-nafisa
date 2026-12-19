import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalStudents: 0, totalMessages: 0 });
  const [students, setStudents] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("All");

  const handleDelete = async (id, type) => {
    if (window.confirm(`Are you sure ${type === 'student' ? 'student' : 'message'}you want to delete this?`)) {
      try {
        const token = localStorage.getItem('adminToken');
        const res = await fetch(`http://localhost:5000/api/admin/${type}/${id}`, {
          method: 'DELETE',
          headers: { 
            'Authorization': `Bearer ${token}`,
            'x-auth-token': token 
          }
        });

        if (res.ok) {
          if (type === 'student') {
            setStudents(prevStudents => prevStudents.filter(s => s._id !== id));
            setStats(prev => ({ ...prev, totalStudents: Math.max(0, (prev?.totalStudents || 1) - 1) }));
          } else {
            setMessages(prevMessages => prevMessages.filter(m => m._id !== id));
            setStats(prev => ({ ...prev, totalMessages: Math.max(0, (prev?.totalMessages || 1) - 1) }));
          }
        } else {
          alert("A problem occurred during the deletion process.!");
        }
      } catch (err) {
        console.error("Delete Error:", err);
      }
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) { navigate('/admin-login'); return; }

    const fetchData = async () => {
      try {
        const headers = { 
          'Authorization': `Bearer ${token}`,
          'x-auth-token': token 
        };
        
        try {
          const resStats = await fetch('http://localhost:5000/api/admin/stats', { headers });
          if (resStats.status === 401 || resStats.status === 403) { 
            localStorage.removeItem('adminToken');
            navigate('/admin-login'); 
            return; 
          }
          const statsData = await resStats.json();
          setStats(statsData || { totalStudents: 0, totalMessages: 0 });
        } catch (e) { console.log("Stats backend offline"); }

        try {
          const resStudents = await fetch('http://localhost:5000/api/admin/students', { headers });
          const studentsData = await resStudents.json();
          setStudents(Array.isArray(studentsData) ? studentsData : []);
        } catch (e) { console.log("Students backend offline"); }

        try {
          const resMessages = await fetch('http://localhost:5000/api/admin/messages', { headers });
          const messagesData = await resMessages.json();
          setMessages(Array.isArray(messagesData) ? messagesData : []);
        } catch (e) { console.log("Messages backend offline"); }

        setLoading(false);
      } catch (err) {
        console.error("Dashboard Fetch Error: ", err);
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  const filteredStudents = (students || []).filter(s => {
    if (!s) return false;
    const name = s.fullName ? s.fullName.toLowerCase() : "";
    const matchesSearch = name.includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === "All" || 
                         (s.grade && s.grade.toLowerCase().includes(selectedGrade.toLowerCase()));
    return matchesSearch && matchesGrade;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="p-10 text-center font-black text-xl text-[#0A3862] animate-pulse">
          Loading Management Portal...
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-10 bg-gray-50 min-h-screen space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Branding Dashboard Header */}
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-black text-[#0A3862]">Al Sayyida Nafeesa</h1>
            <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Management Portal</p>
          </div>
          <button onClick={() => { localStorage.removeItem('adminToken'); navigate('/admin-login'); }} 
            className="bg-red-50 text-red-600 px-6 py-2 rounded-xl font-bold hover:bg-red-600 hover:text-white transition-all">
            Logout
          </button>
        </div>

        {/* Dynamic Metric Display Counters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-blue-500">
            <h3 className="text-gray-400 text-xs font-bold uppercase">Registered Students</h3>
            <p className="text-4xl font-black text-[#0A3862]">{stats?.totalStudents || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-emerald-500">
            <h3 className="text-gray-400 text-xs font-bold uppercase">Total Messages</h3>
            <p className="text-4xl font-black text-[#0A3862]">{stats?.totalMessages || 0}</p>
          </div>
        </div>

        {/* Directory Table Grid */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-bold text-[#0A3862]">Students Directory</h2>
            <div className="flex gap-2 w-full md:w-auto">
              <input 
                type="text" 
                placeholder="Search by name..." 
                className="border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select 
                className="border rounded-lg px-4 py-2 text-sm focus:outline-none bg-white"
                onChange={(e) => setSelectedGrade(e.target.value)}
              >
                <option value="All">All Grades</option>
                <option value="Primary">Primary</option>
                <option value="Middle">Middle</option>
                <option value="Secondary">Secondary</option>
                <option value="Hifz">Hifz</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase">
                <tr>
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Grade / Level</th>
                  <th className="p-4">Phone Number</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-8 text-center text-gray-400 italic">couldn’t find any student.</td>
                  </tr>
                ) : (
                  filteredStudents.map(s => (
                    <tr key={s._id} className="hover:bg-blue-50 transition-colors">
                      <td className="p-4 font-bold text-gray-700">{s.fullName}</td>
                      <td className="p-4 text-sm">
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-bold">{s.grade}</span>
                      </td>
                      <td className="p-4 text-sm font-medium text-gray-600">{s.phone}</td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => handleDelete(s._id, 'student')}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete Student"
                        >
                          {/* Safe Native SVG Bin Icon */}
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Messages Inbox Container */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 bg-[#0A3862] text-white font-bold">Contact Messages Inbox</div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-100 text-xs font-bold text-gray-500 uppercase border-b">
                <tr>
                  <th className="p-4">Sender Info</th>
                  <th className="p-4">Message Preview</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {messages.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-8 text-center text-gray-400 italic">Inbox is empty.</td>
                  </tr>
                ) : (
                  messages.map(m => (
                    <tr key={m._id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-gray-800">{m.name || m.fullName}</div>
                        <div className="text-xs text-gray-400">{m.email}</div>
                      </td>
                      <td className="p-4 text-sm italic text-gray-600 max-w-xs truncate">"{m.message || m.type || 'No Content'}"</td>
                      <td className="p-4 text-xs text-gray-400">{m.date ? new Date(m.date).toLocaleDateString() : 'N/A'}</td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => handleDelete(m._id, 'message')}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete Message"
                        >
                          {/* Safe Native SVG Bin Icon */}
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;