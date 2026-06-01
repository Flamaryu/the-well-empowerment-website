"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { AboutMission } from "@/components/AboutMission";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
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
    <div className="min-h-screen flex flex-col font-sans bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 transition-colors duration-300">
      
      {/* Sticky Header/Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 dark:bg-stone-950/80 backdrop-blur-md py-4 shadow-sm border-b border-stone-200/50 dark:border-stone-850/50"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 group focus:outline-none cursor-pointer"
          >
            <div className="p-1.5 bg-emerald-700 rounded-lg text-emerald-100 transition-transform group-hover:scale-105">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd"></path>
              </svg>
            </div>
            <span className={`font-extrabold tracking-wider text-base uppercase transition-colors duration-350 ${
              isScrolled 
                ? "text-stone-900 dark:text-stone-100" 
                : "text-stone-100 dark:text-stone-100"
            }`}>
              The Well
            </span>
          </button>

          {/* Navigation Links */}
          <nav className="hidden sm:flex items-center gap-8">
            <button
              onClick={() => handleScrollTo("mission")}
              className={`text-sm font-semibold hover:text-emerald-500 transition-colors duration-200 cursor-pointer ${
                isScrolled ? "text-stone-600 dark:text-stone-300" : "text-stone-300 dark:text-stone-300"
              }`}
            >
              Our Mission
            </button>
            <button
              onClick={() => handleScrollTo("contact")}
              className={`text-sm font-semibold hover:text-emerald-500 transition-colors duration-200 cursor-pointer ${
                isScrolled ? "text-stone-600 dark:text-stone-300" : "text-stone-300 dark:text-stone-300"
              }`}
            >
              Contact Us
            </button>
            <Link
              href="/v2"
              className={`text-sm font-bold transition-colors duration-200 ${
                isScrolled ? "text-amber-600 hover:text-amber-700" : "text-amber-450 hover:text-amber-350"
              }`}
            >
              Try Version 2 →
            </Link>
          </nav>

          {/* Header CTA */}
          <button
            onClick={() => handleScrollTo("contact")}
            className={`text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              isScrolled
                ? "bg-emerald-700 hover:bg-emerald-800 text-stone-50 shadow-sm"
                : "bg-white/10 hover:bg-white/20 text-stone-100 border border-white/20 backdrop-blur-sm"
            }`}
          >
            Get Involved
          </button>
        </div>
      </header>

      {/* Page Sections */}
      <main className="flex-grow">
        <Hero />
        <AboutMission />
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
