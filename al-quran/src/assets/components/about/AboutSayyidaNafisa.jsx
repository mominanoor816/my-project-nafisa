import React, { useState, useEffect } from 'react';
import { BookOpen, MapPin, Quote, Sparkles } from 'lucide-react'; 

import syedaNafisaPic from '../../../Alsayyda.png'; 

const AboutSayyidaNafisa = () => {
  // UI States
  const [loading, setLoading] = useState(true);

  // Backend Data State (Matching your component structure perfectly)
  const [inspirationData, setInspirationData] = useState({
    titleTag: "Our Inspiration",
    mainHeading: "Sayyida Nafīsa al-Ṭāhira",
    subHeading: '"Syeda Nafisa the Pure"',
    introText: "Born in Makkah al-Mukarramah and resting today in Cairo, Egypt, Sayyida Nafīsa al-Ṭāhira remains one of the most revered figures in Islamic history. She was the daughter of Sayyid al-Ḥasan al-Anwar, the great-grandson of the Prophet Muhammad ﷺ, uniting the noble lineage of both Imam Hasan and Imam Husayn.",
    knowledgeSection: {
      title: "Early Life & Knowledge",
      detail: "A woman of extraordinary intellect, she memorized the Qur’an by age five. Her home in Madinah became a sanctuary for seekers of wisdom. Later, after arriving in Egypt in 193 AH, she became a teacher to the giants of Islamic jurisprudence, including Imam al-Shāfiʿī and Imam Aḥmad ibn Ḥanbal."
    },
    devotionSection: {
      title: "Legendary Devotion",
      detail: "Her spiritual discipline was unparalleled: she performed 30 pilgrimages on foot and completed the Qur’an 1,900 times. Most famously, she dug her own grave with her hands, frequently entering it to pray and reflect on the Divine."
    },
    quoteSection: {
      text: "“For them will be the Home of Peace with their Lord, and He will be their Protector because of what they used to do.”",
      reference: "— Sūrat al-Anʿām, 6:127",
      note: "(The final words she recited before her passing)"
    },
    virtues: [
      'Memorized Qur’an at age five.',
      'Teacher to Imam al-Shāfiʿī.',
      '30 Pilgrimages performed on foot.',
      'Over 150 recorded miracles (karāmāt).'
    ],
    legacy: {
      title: "The Cairo Legacy",
      detail: "Her shrine in Cairo remains a global center of devotion. Even the great Imam al-Shāfiʿī requested to be buried near her out of deep reverence."
    }
  });

  // Backend API connection
  useEffect(() => {
    const fetchInspirationData = async () => {
      try {
        // Jb aapka endpoint live ho to isko uncomment krlein:
        // const response = await fetch('http://localhost:5000/api/inspiration');
        // const data = await response.json();
        // setInspirationData(data);
        
        // Dummy loader timing simulation
        setTimeout(() => setLoading(false), 500);
      } catch (error) {
        console.error("There was an error loading the inspiration data.:", error);
        setLoading(false); 
      }
    };

    fetchInspirationData();
  }, []);

  // Elegant Spinner loader taake UI jump na kare data aane tak
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 py-16 px-6 md:px-12 lg:px-24 text-slate-800 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <header className="text-center mb-16 space-y-2">
          <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase">
            {inspirationData.titleTag}
          </h2>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-tight">
            {inspirationData.mainHeading}
          </h1>
          <div className="relative inline-block mt-2">
              <span className="absolute -left-10 top-1/2 -translate-y-1/2 w-8 h-[2px] bg-slate-300"></span>
              <p className="text-xl italic text-slate-600 px-2">{inspirationData.subHeading}</p>
              <span className="absolute -right-10 top-1/2 -translate-y-1/2 w-8 h-[2px] bg-slate-300"></span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          
          {/* Main Content Column */}
          <div className="md:col-span-2 space-y-8 leading-relaxed text-lg">
            <section className="bg-white p-8 rounded-3xl shadow-sm">
              <p dangerouslySetInnerHTML={{ __html: inspirationData.introText }} />
            </section>

            <section className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-blue-500">
              <h3 className="text-2xl font-bold mb-4 flex items-center text-slate-900">
                <BookOpen className="mr-3 text-blue-500" /> {inspirationData.knowledgeSection.title}
              </h3>
              <p dangerouslySetInnerHTML={{ __html: inspirationData.knowledgeSection.detail }} />
            </section>

            <section className="bg-white p-8 rounded-3xl shadow-sm">
              <h3 className="text-2xl font-bold mb-4 text-slate-900 flex items-center">
                  <Sparkles className="mr-3 text-yellow-500" /> {inspirationData.devotionSection.title}
              </h3>
              <p dangerouslySetInnerHTML={{ __html: inspirationData.devotionSection.detail }} />
            </section>

            {/* Quranic Verse Highlight */}
            <div className="bg-[#0A3862] text-white p-12 rounded-3xl text-center my-12 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-center"></div>
              <Quote className="mx-auto mb-6 opacity-30 text-white" size={50} />
              <p className="text-2xl md:text-3xl font-serif mb-6 italic leading-relaxed relative z-10">
                {inspirationData.quoteSection.text}
              </p>
              <div className="relative z-10">
                  <p className="text-blue-300 font-bold text-lg">{inspirationData.quoteSection.reference}</p>
                  <p className="text-sm mt-2 opacity-70">{inspirationData.quoteSection.note}</p>
              </div>
            </div>
          </div>

          {/* Sidebar Picture & Stats Column */}
          <div className="space-y-8 sticky top-10">
            
            {/* Picture Card */}
            <div className="bg-white p-3 rounded-3xl shadow-lg border border-slate-100 overflow-hidden group">
                <img 
                    src={syedaNafisaPic} 
                    alt={inspirationData.mainHeading}
                    className="w-full h-80 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <p className="text-xs text-slate-400 mt-3 text-center px-2 italic">
                    Historical depiction or Maqam in Cairo
                </p>
            </div>

            <div className="bg-blue-600 text-white p-8 rounded-3xl">
              <h4 className="text-xl font-bold mb-6 border-b border-blue-400 pb-2">Virtue Summary</h4>
              <ul className="space-y-4 text-sm font-medium">
                {inspirationData.virtues.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="bg-white text-blue-600 rounded-full size-5 flex items-center justify-center font-bold mr-3 mt-0.5 text-xs">
                          {index + 1}
                      </span>
                      {item}
                    </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-100 p-8 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-2 flex items-center">
                <MapPin size={18} className="mr-2 text-blue-600" /> {inspirationData.legacy.title}
              </h4>
              <p className="text-sm text-slate-600">
                {inspirationData.legacy.detail}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutSayyidaNafisa;