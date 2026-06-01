import React from "react";

export const AboutMission: React.FC = () => {
  const coreValues = [
    {
      title: "Community",
      description: "Fostering deep connections, supportive networks, and a safe sanctuary where every woman feels heard, valued, and integrated.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
      ),
      color: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/50",
    },
    {
      title: "Empowerment",
      description: "Equipping women with technical skills, mental health support, and the leadership mindset needed to take command of their futures.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
        </svg>
      ),
      color: "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50",
    },
    {
      title: "Growth",
      description: "Encouraging lifelong learning, personal development, and career advancement to break cycles and build generational resilience.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path>
        </svg>
      ),
      color: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800/50",
    },
  ];

  return (
    <section id="mission" className="py-24 bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            About Us & Mission
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
            A Safe Space to Overflow with Potential
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-emerald-600 to-amber-500 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Two-Column About and Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-20">
          
          {/* Column 1: Our Mission */}
          <div className="lg:col-span-6 flex flex-col justify-between p-8 sm:p-10 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="space-y-6">
              <div className="inline-flex p-3 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl text-emerald-600 dark:text-emerald-400">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-50">Our Mission</h3>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed text-base sm:text-lg">
                To create a supportive, inclusive, and empowering sanctuary where women are equipped with the educational resources, emotional support, and leadership development needed to establish self-sufficiency, overcome systemic barriers, and lead fulfilling lives.
              </p>
            </div>
            <div className="mt-8 border-t border-stone-100 dark:border-stone-800 pt-6">
              <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 italic">
                “Filling the cup of every woman, so they can overflow into their communities.”
              </p>
            </div>
          </div>

          {/* Column 2: Our Vision & Story */}
          <div className="lg:col-span-6 flex flex-col justify-between p-8 sm:p-10 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="space-y-6">
              <div className="inline-flex p-3 bg-amber-50 dark:bg-amber-950/50 rounded-xl text-amber-600 dark:text-amber-400">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-50">Our Vision</h3>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed text-base sm:text-lg">
                We envision a society where every woman has equal access to opportunity, education, and healing. By building "The Well"—a source of endless empowerment—we aim to seed a global movement of self-reliant female leaders who transform families and communities.
              </p>
            </div>
            <div className="mt-8 border-t border-stone-100 dark:border-stone-800 pt-6">
              <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 italic">
                “A world where gender is never a barrier to potential or growth.”
              </p>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-50">Our Core Pillars</h3>
            <p className="text-sm sm:text-base text-stone-500 dark:text-stone-400 mt-2">
              The values that drive our daily actions, programs, and community initiatives.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value, idx) => (
              <div 
                key={idx}
                className="group relative bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-6 sm:p-8 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-lg transition-all duration-300 flex flex-col items-start"
              >
                {/* Decorative border effect */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-emerald-600 to-amber-500 rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className={`p-3 rounded-lg border ${value.color} mb-6 transition-all duration-300 group-hover:scale-110`}>
                  {value.icon}
                </div>
                
                <h4 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-50 mb-3">
                  {value.title}
                </h4>
                
                <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
