import React from "react";
import Image from "next/image";

export const AboutMissionV2: React.FC = () => {
  const images = [
    {
      src: "/counseling_v2.png",
      alt: "Diverse community members sitting in a warm group therapy circle, talking and laughing supportively.",
      label: "Support Circles & Healing",
      desc: "Men & women sharing experiences",
    },
    {
      src: "/volunteer_v2.png",
      alt: "Friendly male and female volunteers packing grocery care boxes in a local food bank.",
      label: "Volunteer Outreach",
      desc: "Distributing food & dry supplies",
    },
    {
      src: "/workshop_v2.png",
      alt: "A diverse group of adults collaborating on laptops and notebooks during a professional skills workshop.",
      label: "Practical Workshops",
      desc: "Career development & tech literacy",
    },
  ];

  return (
    <section id="about-v2" className="py-24 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors duration-300 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-rose-400/5 rounded-full blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 dark:text-emerald-450 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Our Purpose & Vision
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-stone-900 dark:text-stone-50">
            Rooted in Growth, Open to All
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm sm:text-base font-semibold max-w-xl mx-auto uppercase tracking-wide">
            Empowering community men and women to stand tall together.
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-emerald-700 to-rose-455 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Bolder, High-Contrast Layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Bold Displays of Who We Are & Mission */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Identity display with color block */}
            <div className="bg-emerald-500/5 border-2 border-emerald-700/20 p-8 rounded-2xl space-y-4">
              <h3 className="text-2xl font-black uppercase tracking-tight text-emerald-700 dark:text-emerald-400">
                Who We Are
              </h3>
              <p className="text-stone-700 dark:text-stone-300 text-base sm:text-lg leading-relaxed font-semibold">
                The Well Empowerment Association is a registered 501(c)(3) nonprofit built to uplift our neighbors. We provide holistic support, educational resources, and emotional sanctuaries where both men and women find strength and build self-reliance.
              </p>
            </div>

            {/* Mission statement display with color block */}
            <div className="bg-rose-500/5 border-2 border-rose-400/20 p-8 rounded-2xl space-y-4">
              <h3 className="text-2xl font-black uppercase tracking-tight text-rose-500 dark:text-rose-450">
                Our Mission
              </h3>
              <p className="text-stone-700 dark:text-stone-300 text-base sm:text-lg leading-relaxed font-semibold">
                To cultivate an inclusive environment where men and women are equipped with life skills, constructive mentorship, and emotional safety. By supporting each person, we foster resilient households and seed collective leadership across our entire community.
              </p>
            </div>

            {/* Quick statement */}
            <div className="border-l-4 border-emerald-700 dark:border-emerald-400 pl-4 py-1">
              <p className="text-stone-500 dark:text-stone-400 italic text-sm font-bold uppercase tracking-wider">
                "We fill the well of potential so that every resident can overflow with strength."
              </p>
            </div>

          </div>

          {/* Right Column: Bolder, Photo-Realistic Image Masonry Collage */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-2xl font-black uppercase tracking-tight border-b-2 border-stone-200 dark:border-stone-850 pb-3">
              Our Services In Action
            </h3>

            {/* Masonry-style Grid of Photos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className={`group relative overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-850 shadow-md ${
                    idx === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-square"
                  }`}
                >
                  {/* Photo-realistic image */}
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-w-1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-103"
                  />
                  
                  {/* High contrast dark gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-rose-400 font-extrabold uppercase tracking-widest text-xs mb-1">
                      {img.label}
                    </span>
                    <h4 className="text-stone-50 font-black text-lg sm:text-xl uppercase tracking-tight leading-tight">
                      {img.desc}
                    </h4>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
