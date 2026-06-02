import React from "react";

export const Footer: React.FC = () => {
  const handleScroll = (id: string) => {
    let section = document.getElementById(id);
    if (!section && id === "mission") {
      section = document.getElementById("about-v2");
    }
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socials = [
    {
      name: "Facebook",
      href: "#",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "#",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.008 3.752.052 2.714.124 4.091 1.503 4.215 4.215.044.968.052 1.322.052 3.752 0 2.43-.008 2.784-.052 3.752-.124 2.714-1.5 4.09-4.215 4.215-.968.044-1.322.052-3.752.052-2.43 0-2.784-.008-3.752-.052-2.714-.124-4.091-1.503-4.215-4.215-.044-.968-.052-1.322-.052-3.752 0-2.43.008-2.784.052-3.752.124-2.714 1.5-4.09 4.215-4.215.968-.044 1.322-.052 3.752-.052zm-.045 1.777c-2.385 0-2.67.009-3.606.052-2.146.098-2.934.88-3.033 3.033-.043.937-.052 1.222-.052 3.606 0 2.385.009 2.67.052 3.606.098 2.146.88 2.934 3.033 3.033.937.043 1.222.052 3.606.052 2.385 0 2.67-.009 3.606-.052 2.146-.098 2.934-.88 3.033-3.033.043-.937.052-1.222.052-3.606 0-2.385-.009-2.67-.052-3.606-.098-2.146-.88-2.934-3.033-3.033-.937-.043-1.222-.052-3.606-.052zm0 3.109a4.805 4.805 0 110 9.61 4.805 4.805 0 010-9.61zm0 1.778a3.027 3.027 0 100 6.055 3.027 3.027 0 000-6.055zm5.89-1.78a1.155 1.155 0 11-2.31 0 1.155 1.155 0 012.31 0z" clipRule="evenodd" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: "#",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2L10.0765 13.0074L3.2 21H4.7538L10.7663 14.0113L15.5685 21H20.8L13.6817 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31398 4.17097H7.70032L12.1742 10.5689L12.8709 11.5654L18.6862 19.8835H16.2999L11.5541 13.0962V13.0956Z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "#",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-stone-900 border-t border-emerald-900/50 text-stone-300 py-16 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          
          {/* Column 1: Brand & Desc */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              {/* Logo icon */}
              <div className="p-2 bg-emerald-900 rounded-lg text-emerald-400">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd"></path>
                </svg>
              </div>
              <span className="font-extrabold text-stone-100 tracking-wider text-lg uppercase">
                The Well
              </span>
            </div>
            <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
              Empowering women, nurturing community, and fostering growth. We stand as a beacon of support and opportunity, cultivating potential into leadership.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-stone-100">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="hover:text-emerald-400 transition-colors duration-200"
                >
                  Back to Top
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll("mission")}
                  className="hover:text-emerald-400 transition-colors duration-200"
                >
                  Our Mission & About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll("contact")}
                  className="hover:text-emerald-400 transition-colors duration-200"
                >
                  Get in Touch / Contact Form
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-stone-100">Contact Info</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@thewellassociation.org
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Atlanta, GA Metro Area
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-12">
          
          {/* TM / Org Info */}
          <div className="text-xs text-stone-500 text-center sm:text-left space-y-1.5">
            <p>
              &copy; {new Date().getFullYear()} The Well Empowerment Association. All rights reserved.
            </p>
            <p>
              The Well Empowerment Association is a registered 501(c)(3) nonprofit organization. Contributions are tax-deductible to the extent permitted by law.
            </p>
          </div>

          {/* Socials */}
          <div className="flex gap-4">
            {socials.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                className="p-2.5 rounded-full bg-stone-800 hover:bg-emerald-800 text-stone-400 hover:text-stone-50 transition-all duration-300 shadow-md hover:-translate-y-0.5"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};
