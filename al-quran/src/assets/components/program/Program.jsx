// import React from 'react';
// import { 
//   Book, 
//   Calculator, 
//   FlaskConical, 
//   Languages, 
//   Atom, 
//   PenTool,
//   Dna,
//   Monitor,
//   Map,
//   CheckCircle, 
//   Users, 
//   BookOpen 
// } from 'lucide-react';
// import { motion } from 'framer-motion';

// const Programs = () => {
//   const subjects = [
//     { name: "English", icon: <PenTool size={30} />, desc: "Language & Literature" },
//     { name: "Urdu", icon: <Languages size={30} />, desc: "National Language" },
//     { name: "Math", icon: <Calculator size={30} />, desc: "Logic & Algebra" },
//     { name: "Chemistry", icon: <FlaskConical size={30} />, desc: "Organic & Inorganic" },
//     { name: "Physics", icon: <Atom size={30} />, desc: "Matter & Energy" },
//     { name: "Biology", icon: <Dna size={30} />, desc: "Life Sciences" },
//     { name: "Computer", icon: <Monitor size={30} />, desc: "Digital Literacy" },
//     { name: "Arabic", icon: <Book size={30} />, desc: "Quranic Linguistics" },
//     { name: "Pak Studies", icon: <Map size={30} />, desc: "History & Culture" },
//     { name: "Islamiyat", icon: <Book size={30} />, desc: "Spiritual Studies" },
//   ];

//   const features = [
//     {
//       title: "What You Will Learn",
//       icon: <BookOpen className="text-[#3B82A6]" />,
//       items: [
//         "Mastery of Tajweed rules from basic to advanced level.",
//         "Deep understanding of Quranic Tafseer and context.",
//         "Arabic linguistic skills for better comprehension.",
//         "Character building (Tarbiyah) based on Islamic values."
//       ]
//     },
//     {
//       title: "Who This Is For",
//       icon: <Users className="text-[#3B82A6]" />,
//       items: [
//         "Students seeking spiritual and academic growth.",
//         "Working professionals looking for flexible learning.",
//         "Parents wanting a strong foundation for their children.",
//         "Anyone aiming to perfect their Quranic recitation."
//       ]
//     }
//   ];

//   return (
//     <div className="bg-gray-50">
//       {/* 1. Core Curriculum Section */}
//       <section className="py-24">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <motion.h2 
//               initial={{ opacity: 0, y: -20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               className="text-4xl md:text-5xl font-black text-[#0A3862] mb-4"
//             >
//               Our Core Curriculum
//             </motion.h2>
//             <div className="w-24 h-2 bg-[#3B82A6] mx-auto rounded-full mb-6"></div>
//             <p className="text-gray-500 max-w-xl mx-auto font-medium">
//               We offer a balanced academic journey blending modern sciences with deep spiritual insights.
//             </p>
//           </div>
          
//           <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
//             {subjects.map((subject, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.05 }}
//                 whileHover={{ 
//                   y: -15,
//                   transition: { duration: 0.3 }
//                 }}
//                 className="relative bg-white p-8 rounded-[2.5rem] border border-gray-100 flex flex-col items-center text-center transition-all group overflow-hidden shadow-sm"
//               >
//                 {/* Decorative background element */}
//                 <div className="absolute -right-4 -top-4 w-16 h-16 bg-[#3B82A6]/5 rounded-full group-hover:scale-[4] transition-transform duration-700" />

//                 {/* Icon Container */}
//                 <div className="relative z-10 text-[#3B82A6] mb-6 bg-[#3B82A6]/10 p-6 rounded-[2rem] group-hover:bg-[#3B82A6] group-hover:text-white group-hover:rotate-[360deg] transition-all duration-500 shadow-sm">
//                   {subject.icon}
//                 </div>
                
//                 {/* Text Content */}
//                 <div className="relative z-10">
//                   <h3 className="text-xl font-bold text-[#0A3862] mb-2 leading-tight">
//                     {subject.name}
//                   </h3>
//                   <p className="text-[10px] font-bold text-[#3B82A6] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                     {subject.desc}
//                   </p>
//                 </div>

//                 {/* Bottom Accent Line */}
//                 <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#3B82A6] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 2. Program Details Section */}
//       <section className="py-20 bg-white rounded-t-[60px] shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.1)] relative z-10 border-t border-gray-50">
//         <div className="max-w-7xl mx-auto px-6">
          
//           {/* Section Header */}
//           <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
//             <div className="max-w-2xl">
//               <h2 className="text-3xl md:text-4xl font-black text-[#0A3862] mb-4">
//                 More Than Just A Curriculum
//               </h2>
//               <p className="text-gray-600 leading-relaxed">
//                 Our programs are carefully crafted to ensure that every student receives personalized attention 
//                 and a learning path that suits their pace.
//               </p>
//             </div>
            
//             <div className="hidden md:flex gap-8 border-l-4 border-[#3B82A6] pl-6 py-2">
//               <div>
//                 <p className="text-2xl font-black text-[#0A3862]">500+</p>
//                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Students</p>
//               </div>
//               <div>
//                 <p className="text-2xl font-black text-[#0A3862]">15+</p>
//                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Courses</p>
//               </div>
//             </div>
//           </div>

//           {/* Feature Grid */}
//           <div className="grid md:grid-cols-2 gap-10">
//             {features.map((feature, idx) => (
//               <motion.div 
//                 key={idx}
//                 initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
//               >
//                 <div className="flex items-center gap-4 mb-6">
//                   <div className="bg-white p-3 rounded-2xl shadow-sm">
//                     {feature.icon}
//                   </div>
//                   <h3 className="text-xl font-bold text-[#0A3862]">{feature.title}</h3>
//                 </div>
                
//                 <ul className="space-y-4">
//                   {feature.items.map((item, i) => (
//                     <li key={i} className="flex items-start gap-3 text-gray-600">
//                       <CheckCircle size={18} className="text-[#3B82A6] mt-1 shrink-0" />
//                       <span className="font-medium">{item}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </motion.div>
//             ))}
//           </div>

//           {/* Call to Action Banner */}
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             className="mt-16 bg-[#0A3862] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
//           >
//             <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-[#3B82A6] opacity-10 rounded-full"></div>
            
//             <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">
//               Ready to start your journey?
//             </h3>
//             <p className="text-blue-100 mb-8 max-w-xl mx-auto relative z-10">
//               Enroll today and become part of an institute dedicated to excellence in education and spiritual tarbiyah.
//             </p>
            
//             <div className="flex flex-wrap justify-center gap-4 relative z-10">
//               <button className="bg-[#3B82A6] text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-[#0A3862] transition-all shadow-lg active:scale-95">
//                 Enroll Now
//               </button>
//             </div>
//           </motion.div>

//         </div>
//       </section>
//     </div>
//   );
// };

// export default Programs;

import React from 'react';

export default function Program() {
  // Pure 10 Class-Wise Cards with General Academic Subjects + Arabic Touch
  const gradeProgramsList = [
    {
      id: 1,
      grade: "Grade 1",
      title: "Primary Foundation Stage",
      category: "Primary Education",
      duration: "Full Academic Year",
      description: "Focuses on foundational general education including English Alphabets, Basic Mathematics (Counting & Shapes), General Knowledge, and Creative Arts.",
      arabicTouch: "Introduction to basic Arabic phonics and recognition of letters.",
      subjects: ["Mathematics", "English & Urdu", "General Knowledge"]
    },
    {
      id: 2,
      grade: "Grade 2",
      title: "Early Development Core",
      category: "Primary Education",
      duration: "Full Academic Year",
      description: "Building intermediate skills in reading and writing. Introduces basic General Science concepts, elementary mathematics operations, and ethical studies.",
      arabicTouch: "Joining basic Arabic letters to spell simple common words.",
      subjects: ["General Science", "Basic Arithmetic", "Social Manners"]
    },
    {
      id: 3,
      grade: "Grade 3",
      title: "Elementary Intermediate",
      category: "Primary Education",
      duration: "Full Academic Year",
      description: "Enhancing cognitive abilities through advanced reading comprehension, conceptual mathematics (multiplication/division), and environmental science basics.",
      arabicTouch: "Learning daily use Arabic vocabulary and greetings.",
      subjects: ["English Literature", "Environmental Science", "Mathematics"]
    },
    {
      id: 4,
      grade: "Grade 4",
      title: "Junior Academic Growth",
      category: "Primary Education",
      duration: "Full Academic Year",
      description: "Introduces structured Social Studies, foundational Computer Skills, formal English Grammar, and logical mathematical problem-solving matrices.",
      arabicTouch: "Understanding simple nouns and naming objects in Arabic.",
      subjects: ["Computer Studies", "Social Studies", "Grammar & Logic"]
    },
    {
      id: 5,
      grade: "Grade 5",
      title: "Primary Capstone Level",
      category: "Primary Graduation",
      duration: "Full Academic Year",
      description: "Preparation for middle school with advanced fractions, comprehensive General Science units (Plants & Human Systems), and formal essay writing modules.",
      arabicTouch: "Constructing small, basic conversational sentences in Arabic.",
      subjects: ["Advanced Science", "Mathematics Focus", "Creative Writing"]
    },
    {
      id: 6,
      grade: "Grade 6",
      title: "Middle School Orientation",
      category: "Middle School",
      duration: "Full Academic Year",
      description: "Transitioning to specialized disciplines. Covers foundational Algebra, basic Physics and Chemistry concepts in Science, and World Geography streams.",
      arabicTouch: "Introduction to core Arabic verbs and simple action words.",
      subjects: ["Intro to Algebra", "General Geography", "Integrated Science"]
    },
    {
      id: 7,
      grade: "Grade 7",
      title: "Intermediate Middle Stream",
      category: "Middle School",
      duration: "Full Academic Year",
      description: "Deals with critical academic branches including advanced Computer Applications, South Asian History, formal Geometry, and structural language modules.",
      arabicTouch: "Understanding basic past and present tense rules in Arabic.",
      subjects: ["History & Civics", "Geometry & Math", "Computer Hardware"]
    },
    {
      id: 8,
      grade: "Grade 8",
      title: "Middle School Capstone",
      category: "Middle Graduation",
      duration: "Full Academic Year",
      description: "Comprehensive preparation for secondary board exams. High focus on advanced logical theorems, secondary level science frameworks, and analytical reading.",
      arabicTouch: "Building sentence structure and small essay writing in Arabic.",
      subjects: ["Pre-Board Mathematics", "Advanced Sciences", "English Analytical"]
    },
    {
      id: 9,
      grade: "Grade 9",
      title: "Secondary Matric / O-Level Part 1",
      category: "Secondary Board",
      duration: "Full Academic Year",
      description: "Pure science or arts elective streaming. Specialized individual study of Physics, Chemistry, Biology, Advanced Mathematics, and deep Computer Science.",
      arabicTouch: "Elementary understanding of Quranic Arabic grammar (Nahw).",
      subjects: ["Physics & Chemistry", "Biology / Computer Science", "Algebra & Calculus"]
    },
    {
      id: 10,
      grade: "Grade 10",
      title: "Secondary Board Finalization",
      category: "Secondary Graduation",
      duration: "Full Academic Year",
      description: "Final core board curriculum execution. Extensive past-paper tracing, exam methodology optimization, and practical labs handling for scientific subjects.",
      arabicTouch: "Advanced word morphology (Sarf) and classical literature overview.",
      subjects: ["Board Exam Preparation", "Practical Scientific Labs", "English Composition"]
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8 font-sans">
      {/* Section Header */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="text-[#3B82A6] text-xs font-bold uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-full">
          Grade 1 to 10 General Education
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-[#0A3862] mt-3 tracking-tight">
          Class-Wise General Academic Syllabus
        </h2>
        <p className="text-sm md:text-base text-gray-500 mt-3 max-w-2xl mx-auto leading-relaxed">
          Overview of general school subjects integrated seamlessly with grade-appropriate Arabic language modules for holistic student progress.
        </p>
      </div>

      {/* Dynamic 10 Cards Matrix Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {gradeProgramsList.map((item) => (
          <div 
            key={item.id} 
            className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 overflow-hidden flex flex-col justify-between group"
          >
            {/* Main Content Block */}
            <div className="p-6 space-y-4">
              {/* Grade Badge & Category Header */}
              <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                <span className="text-sm font-black text-[#0A3862] bg-blue-50/80 px-3 py-1 rounded-xl">
                  {item.grade}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  {item.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-black text-gray-800 tracking-wide group-hover:text-[#3B82A6] transition-colors leading-snug">
                {item.title}
              </h3>

              {/* General Description */}
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                {item.description}
              </p>

              {/* Beautiful Integrated Arabic Module Touch */}
              <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100/50 space-y-0.5">
                <span className="block text-[9px] font-bold text-emerald-700 uppercase tracking-wider">✨ Arabic Subject Integration</span>
                <p className="text-xs font-semibold text-gray-700 leading-tight">{item.arabicTouch}</p>
              </div>

              {/* Core General Subjects Bullet List */}
              <div className="space-y-1.5 pt-1">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Core General Subjects</h4>
                <ul className="space-y-1">
                  {item.subjects.map((sub, idx) => (
                    <li key={idx} className="flex items-center text-xs text-gray-600 font-medium">
                      <span className="text-[#3B82A6] mr-2 font-bold text-xs">•</span>
                      {sub}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Clean Footer Section (No Links / No Actions) */}
            <div className="p-4 bg-gray-50/50 border-t border-gray-50 text-center">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.duration}</span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}