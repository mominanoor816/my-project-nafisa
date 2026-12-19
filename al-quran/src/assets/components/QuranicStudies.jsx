import React from 'react';

export default function QuranicStudies() {
  const pathways = [
    {
      title: "Foundation of Recitation",
      subtitle: "Tajweed & Fluency",
      description: "Nurturing a correct, graceful, and rhythmic pronunciation of the Divine words from the very beginning steps."
    },
    {
      title: "Hearts of Devotion",
      subtitle: "Memorization & Hifdh",
      description: "A tailored, gentle memorization pathway designed to anchor the verses securely into the hearts of learners."
    },
    {
      title: "Deep Reflections",
      subtitle: "Tafseer & Meaning",
      description: "Journeying beyond recitation to unlock the timeless wisdom, context, and spiritual guidance within the text."
    }
  ];

  return (
    <section id="quran" className="relative bg-gradient-to-b from-[#0a1128] via-[#0f1b3a] to-[#0a1128] text-white py-24 px-6 md:px-12 overflow-hidden">
      
      {/* Background Soft Glows (Ethereal Effect) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-16">
        
        {/* The Illumination (The Philosophy & Verse) */}
        <div className="space-y-6 max-w-3xl mx-auto">
          <span className="text-xs tracking-[0.3em] text-amber-400 font-semibold uppercase block mb-2">
            Divine Illumination
          </span>
          <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-gray-100">
            Qur'aanic Journeys
          </h2>
          
          {/* Elegant Divider Line */}
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto my-4" />
          
          <div className="pt-4 space-y-4">
            <p className="font-serif text-2xl md:text-3xl text-amber-200/90 tracking-wide leading-relaxed direction-rtl">
              يَـٰٓأَيُّهَا ٱلنَّاسُ قَدْ جَآءَتْكُم مَّوْعِظَةٌۭ مِّن رَّبِّكُمْ وَشِفَآءٌۭ لِّمَا فِى ٱلصُّدُورِ
            </p>
            <p className="text-sm md:text-base text-gray-400 italic max-w-2xl mx-auto leading-relaxed">
              “O mankind, there has to come to you instruction from your Lord and healing for what is in the breasts...” <span className="text-xs text-amber-400/70 not-italic block mt-1">— Surah Yunus, 57</span>
            </p>
          </div>
        </div>

        {/* Pathways of Learning (The Cards) */}
        <div className="grid md:grid-cols-3 gap-8 pt-8">
          {pathways.map((path, index) => (
            <div 
              key={index} 
              className="group relative bg-white/[0.02] border border-white/5 rounded-2xl p-8 text-left transition-all duration-500 hover:bg-white/[0.04] hover:border-amber-400/30 hover:-translate-y-1 backdrop-blur-sm"
            >
              {/* Card Subtle Top Line Highlight */}
              <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-amber-400/40 transition-all duration-500" />
              
              <span className="text-xs font-mono text-amber-400/60 block mb-1">
                Stage 0{index + 1}
              </span>
              <h3 className="text-xl font-serif text-gray-100 group-hover:text-amber-200 transition-colors duration-300">
                {path.title}
              </h3>
              <p className="text-xs text-gray-400 font-medium tracking-wider uppercase mt-1 mb-4">
                {path.subtitle}
              </p>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {path.description}
              </p>
            </div>
          ))}
        </div>

        {/* The Atmosphere Note */}
        <div className="pt-6 max-w-xl mx-auto">
          <p className="text-xs text-gray-500 tracking-wide leading-relaxed">
            Every session is balanced with gentle, nurturing mentorship designed for authentic spiritual growth, adapting gracefully to each individual student's developmental pace.
          </p>
        </div>

      </div>
    </section>
  );
}