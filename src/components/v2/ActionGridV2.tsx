import React from "react";

export const ActionGridV2: React.FC = () => {
  const handleAction = (intentValue: string) => {
    // Find the select element in the contact form
    const selectElement = document.getElementById("intent") as HTMLSelectElement;
    if (selectElement) {
      selectElement.value = intentValue;
      // Dispatch a change event so React detects the change in our ViewModel state
      selectElement.dispatchEvent(new Event("change", { bubbles: true }));
    }

    // Scroll to the contact section
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const actionCards = [
    {
      title: "Get Support & Help",
      description: "Access counseling, job-skills development, and personal mentorship. Open to all community men and women.",
      cta: "Request Support",
      intentValue: "Mentorship Request",
      theme: "border-emerald-600/30 hover:border-emerald-600/70 hover:shadow-[0_10px_30px_rgba(4,120,87,0.15)]",
      iconColor: "text-emerald-700 dark:text-emerald-400 bg-emerald-500/10",
      buttonColor: "bg-emerald-700 hover:bg-emerald-800 text-stone-50",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
        </svg>
      ),
    },
    {
      title: "Volunteer & Serve",
      description: "Join us in packing supplies, leading workshops, or mentoring others. Help us build a stronger neighborhood.",
      cta: "Become a Volunteer",
      intentValue: "Volunteer Inquiry",
      theme: "border-rose-400/30 hover:border-rose-400/70 hover:shadow-[0_10px_30px_rgba(244,63,94,0.15)]",
      iconColor: "text-rose-600 dark:text-rose-400 bg-rose-500/10",
      buttonColor: "bg-rose-500 hover:bg-rose-600 text-stone-50",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318z"></path>
        </svg>
      ),
    },
    {
      title: "Sponsor & Partner",
      description: "Fund educational events, sponsor community resources, or partner with us to expand outreach capabilities.",
      cta: "Sponsor Events",
      intentValue: "Sponsorship & Partnership",
      theme: "border-amber-600/30 hover:border-amber-600/70 hover:shadow-[0_10px_30px_rgba(217,119,6,0.15)]",
      iconColor: "text-amber-700 dark:text-amber-400 bg-amber-500/10",
      buttonColor: "bg-stone-800 hover:bg-stone-900 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-50",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M12 16v1M10 11h4"></path>
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 bg-stone-100 dark:bg-stone-900 border-y border-stone-200 dark:border-stone-800 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {actionCards.map((card, idx) => (
            <div
              key={idx}
              className={`bg-white dark:bg-stone-950 border-2 rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 ${card.theme}`}
            >
              <div className="space-y-5">
                {/* Icon wrapper */}
                <div className={`inline-flex p-3 rounded-xl ${card.iconColor}`}>
                  {card.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-black uppercase tracking-tight text-stone-900 dark:text-stone-50">
                  {card.title}
                </h3>
                
                {/* Desc */}
                <p className="text-sm text-stone-605 dark:text-stone-400 leading-relaxed font-medium">
                  {card.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="mt-8">
                <button
                  onClick={() => handleAction(card.intentValue)}
                  className={`w-full py-3.5 px-6 rounded-xl font-extrabold uppercase tracking-widest text-xs transition-all duration-200 shadow-sm cursor-pointer outline-none ${card.buttonColor}`}
                >
                  {card.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
