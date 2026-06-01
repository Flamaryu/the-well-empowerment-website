import React from "react";

export const Hero: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 text-stone-100 py-24 sm:py-32 md:py-40 flex items-center min-h-[85vh]">
      {/* Decorative background grid and shapes */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#022c22_1px,transparent_1px),linear-gradient(to_bottom,#022c22_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>
      
      {/* Glowing accent circles */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 w-[30rem] h-[30rem] bg-amber-500/10 rounded-full blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center sm:text-left z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            {/* Tagline pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-950/50 backdrop-blur-md text-emerald-300 text-xs sm:text-sm font-semibold tracking-wide uppercase animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
              Welcome to The Well
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none text-stone-50">
              Nurturing <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-300">Growth</span>,
              <br />
              Fueling <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400">Empowerment</span>.
            </h1>

            <p className="mt-6 text-base sm:text-lg md:text-xl leading-relaxed text-stone-300 max-w-2xl">
              We are a dedicated community providing the resources, education, and safe spaces necessary for women to rise, thrive, and lead. At The Well, we believe that when a woman is empowered, she uplifts her entire community.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
              {/* Primary CTA */}
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 text-base font-bold text-stone-950 hover:text-stone-950 transition-all duration-300 shadow-[0_4px_20px_rgba(245,158,11,0.4)] hover:shadow-[0_6px_30px_rgba(245,158,11,0.6)] hover:-translate-y-0.5 outline-none"
              >
                Get Involved Now
                <svg
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  ></path>
                </svg>
              </a>

              {/* Secondary CTA */}
              <a
                href="#mission"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("mission")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-stone-500/50 bg-stone-900/30 backdrop-blur-sm px-8 py-4 text-base font-semibold text-stone-200 hover:text-stone-50 hover:bg-stone-800/40 hover:border-emerald-500/50 transition-all duration-300 outline-none"
              >
                Learn Our Story
              </a>
            </div>
          </div>

          {/* Interactive Hero Graphic (Card Showcase representing Growth & Empowerment) */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end animate-fade-in-right">
            <div className="relative w-full max-w-sm">
              {/* Decorative accent behind cards */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-600 to-amber-500 rounded-2xl rotate-3 scale-105 opacity-20 blur-xl"></div>
              
              {/* Main Premium Card */}
              <div className="relative bg-gradient-to-b from-stone-900/80 to-stone-950/90 border border-emerald-500/20 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-emerald-950/80 border border-emerald-500/30 rounded-xl">
                    <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                    </svg>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Active Growth</span>
                </div>
                
                <h3 className="text-xl font-bold text-stone-50 mb-2">Our Community Impact</h3>
                <p className="text-stone-300 text-sm leading-relaxed mb-6">
                  Providing mentorship, counseling, and economic empowerment programs designed to help women lead sustainable lives.
                </p>

                {/* Progress Mini Card inside Hero */}
                <div className="space-y-4 bg-stone-950/60 p-4 border border-stone-800 rounded-xl">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-stone-400 mb-1">
                      <span>Women Mentored</span>
                      <span className="text-emerald-400">1,200+</span>
                    </div>
                    <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-emerald-500 to-amber-400 h-full w-[85%] rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-stone-400 mb-1">
                      <span>Community Programs</span>
                      <span className="text-amber-400">45 Active</span>
                    </div>
                    <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full w-[90%] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorative badge */}
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-amber-500 to-orange-600 border border-amber-400/20 text-stone-950 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-bounce-slow">
                <div className="p-1.5 bg-stone-950 rounded-lg text-amber-500">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path>
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-stone-900/70">Empowered To</div>
                  <div className="text-sm font-extrabold tracking-tight">Thrive & Lead</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
