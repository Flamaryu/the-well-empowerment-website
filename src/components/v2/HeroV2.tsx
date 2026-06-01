import React from "react";
import Image from "next/image";

export const HeroV2: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 min-h-[92vh] flex items-center pt-24 pb-16">
      {/* Heavy color blocking backgrounds */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 bg-stone-100 dark:bg-stone-900/50 z-0"></div>
      
      {/* Soft decorative blur */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-400/10 rounded-full blur-3xl z-0"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bold Typography Overlapping Block */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left z-20">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-emerald-700/20 bg-emerald-500/5 text-emerald-800 dark:text-emerald-350 text-xs sm:text-sm font-extrabold tracking-widest uppercase">
              <span className="flex h-2.5 w-2.5 rounded-full bg-rose-450 animate-pulse"></span>
              Join the Movement
            </div>

            {/* Bolder, Larger Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase">
              Rebuilding <span className="text-emerald-700 dark:text-emerald-400">Lives</span>.
              <br />
              Strengthening <span className="text-rose-500 dark:text-rose-400">Community</span>.
            </h1>

            <p className="text-stone-700 dark:text-stone-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              The Well Empowerment Association is a modern sanctuary providing life-changing mentorship, healing support, and resource networks. We stand together as men and women—empowering each other to grow, lead, and thrive.
            </p>

            {/* High Impact Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-stone-50 font-bold px-8 py-5 text-base transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 outline-none cursor-pointer"
              >
                Become Part of The Well
                <svg
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </a>

              <button
                onClick={() => {
                  document.getElementById("about-v2")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-stone-300 dark:border-stone-800 bg-white/70 dark:bg-stone-900/70 px-8 py-5 text-base font-bold text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 transition-all duration-300 outline-none cursor-pointer"
              >
                Explore Programs
              </button>
            </div>

            {/* Impact numbers showing inclusive focus */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-stone-200 dark:border-stone-850 max-w-md mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-700 dark:text-emerald-400">1.5k+</div>
                <div className="text-xs font-bold text-stone-550 dark:text-stone-400 uppercase tracking-wider">Lives Lifted</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-rose-500 dark:text-rose-400">50% / 50%</div>
                <div className="text-xs font-bold text-stone-555 dark:text-stone-400 uppercase tracking-wider">Men / Women</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-stone-50">12+</div>
                <div className="text-xs font-bold text-stone-555 dark:text-stone-400 uppercase tracking-wider">Active Cities</div>
              </div>
            </div>

          </div>

          {/* Right Column: High Fidelity Cinematic Photo-Realistic Image */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-square">
              {/* Asymmetrical Block background framing */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-700/20 to-rose-400/20 dark:from-emerald-950/20 dark:to-rose-950/20 rounded-2xl rotate-3 scale-102 blur-sm"></div>
              
              {/* Main Photo Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-stone-800 transition-all duration-500 hover:rotate-0 hover:scale-[1.01]">
                <Image
                  src="/hero_v2.png"
                  alt="A diverse group of happy community men and women standing together in front of a modern community building."
                  fill
                  priority
                  sizes="(max-w-1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Soothing High Impact Floating Overlay */}
              <div className="absolute -bottom-6 -left-6 bg-emerald-900/95 text-stone-50 border border-emerald-700/30 px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs backdrop-blur-md">
                <div className="p-3 bg-stone-900/50 rounded-xl text-amber-400">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold text-stone-300 uppercase tracking-widest">Inclusive Support</div>
                  <div className="text-sm font-extrabold tracking-tight">Serving Every Community Member</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
