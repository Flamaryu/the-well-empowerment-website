"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { HeroV2 } from "@/components/v2/HeroV2";
import { ActionGridV2 } from "@/components/v2/ActionGridV2";
import { AboutMissionV2 } from "@/components/v2/AboutMissionV2";
import { ContactFormV2 } from "@/components/v2/ContactFormV2";
import { Footer } from "@/components/Footer";

export default function HomeV2() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-cream-base text-charcoal-base dark:bg-charcoal-bg dark:text-cream-base transition-colors duration-300">
      
      {/* Sticky Header/Navbar V2 */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-cream-base/80 dark:bg-charcoal-bg/80 backdrop-blur-md py-4 shadow-sm border-b border-cream-border/50 dark:border-charcoal-border/50"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 group focus:outline-none cursor-pointer"
          >
            <div className="p-1.5 bg-teal-primary/80 rounded-lg text-cream-base transition-transform group-hover:scale-105">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd"></path>
              </svg>
            </div>
            <span className="font-extrabold tracking-wider text-base uppercase text-charcoal-base dark:text-cream-base">
              The Well
            </span>
          </button>

          {/* Navigation Links */}
          <nav className="hidden sm:flex items-center gap-8">
            <button
              onClick={() => handleScrollTo("about-v2")}
              className="text-sm font-semibold text-charcoal-text dark:text-cream-alt hover:text-teal-primary dark:hover:text-teal-accent transition-colors duration-200 cursor-pointer"
            >
              Our Mission
            </button>
            <button
              onClick={() => handleScrollTo("contact")}
              className="text-sm font-semibold text-charcoal-text dark:text-cream-alt hover:text-teal-primary dark:hover:text-teal-accent transition-colors duration-200 cursor-pointer"
            >
              Contact Us
            </button>
            <Link
              href="/"
              className="text-sm font-semibold text-teal-primary hover:text-teal-hover dark:text-teal-accent dark:hover:text-teal-primary transition-colors duration-200"
            >
              ← View Version 1
            </Link>
          </nav>

          {/* Header CTA */}
          <button
            onClick={() => handleScrollTo("contact")}
            className="text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full bg-teal-primary hover:bg-teal-hover text-cream-base transition-all duration-300 shadow-sm cursor-pointer"
          >
            Get Involved
          </button>
        </div>
      </header>
      {/* Page Sections */}
      <main className="flex-grow">
        <HeroV2 />
        <ActionGridV2 />
        <AboutMissionV2 />
        <ContactFormV2 />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
