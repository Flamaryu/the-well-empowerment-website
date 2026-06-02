"use client";

import React, { useState } from "react";
import Image from "next/image";

export const HeroV2: React.FC = () => {
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [signupStatus, setSignupStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setEmailError("Email address is required.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSignupStatus("submitting");

    setTimeout(() => {
      setSignupStatus("success");
    }, 1500);
  };

  const handleCloseModal = () => {
    setIsNewsletterOpen(false);
    setEmail("");
    setEmailError("");
    setSignupStatus("idle");
  };

  return (
    <section className="relative overflow-hidden bg-cream-base dark:bg-charcoal-bg text-charcoal-base dark:text-cream-base min-h-[92vh] flex items-center pt-24 pb-16">
      {/* Heavy color blocking backgrounds */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 bg-cream-alt dark:bg-charcoal-card/30 z-0"></div>
      
      {/* Soft decorative blur */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-primary/10 rounded-full blur-3xl z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-dark/10 rounded-full blur-3xl z-0"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bold Typography Overlapping Block */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left z-20">
            
            {/* Pill Badge / Button */}
            <button
              onClick={() => setIsNewsletterOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-teal-primary/20 bg-teal-primary/5 text-teal-dark dark:text-teal-accent hover:bg-teal-primary/10 transition-all duration-300 text-xs sm:text-sm font-extrabold tracking-widest uppercase cursor-pointer outline-none focus:ring-2 focus:ring-teal-primary/25"
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-teal-primary animate-pulse"></span>
              Join the Movement
            </button>

            {/* Bolder, Larger Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase">
              Rebuilding <span className="text-teal-primary dark:text-teal-accent">Lives</span>.
              <br />
              Strengthening <span className="text-charcoal-text dark:text-cream-alt">Community</span>.
            </h1>

            <p className="text-charcoal-text dark:text-cream-alt text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              The Well Empowerment Association is a modern sanctuary providing life-changing mentorship, healing support, and resource networks. We stand together as men and women—empowering each other to grow, lead, and thrive.
            </p>

            {/* High Impact Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-teal-primary hover:bg-teal-hover text-cream-base font-bold px-8 py-5 text-base transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 outline-none cursor-pointer"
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
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-cream-border dark:border-charcoal-border bg-cream-base/70 dark:bg-charcoal-card/70 px-8 py-5 text-base font-bold text-charcoal-base dark:text-cream-base hover:bg-cream-alt dark:hover:bg-charcoal-card transition-all duration-300 outline-none cursor-pointer"
              >
                Explore Programs
              </button>
            </div>

            {/* Impact numbers showing inclusive focus */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-cream-border dark:border-charcoal-border max-w-md mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-teal-primary dark:text-teal-accent">1.5k+</div>
                <div className="text-xs font-bold text-charcoal-text/80 dark:text-cream-border/80 uppercase tracking-wider">Lives Lifted</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-teal-dark dark:text-cream-alt">50% / 50%</div>
                <div className="text-xs font-bold text-charcoal-text/80 dark:text-cream-border/80 uppercase tracking-wider">Men / Women</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-charcoal-base dark:text-cream-base">12+</div>
                <div className="text-xs font-bold text-charcoal-text/80 dark:text-cream-border/80 uppercase tracking-wider">Active Cities</div>
              </div>
            </div>

          </div>

          {/* Right Column: High Fidelity Cinematic Photo-Realistic Image */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-square">
              {/* Asymmetrical Block background framing */}
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-primary/20 to-charcoal-base/15 dark:from-teal-dark/25 dark:to-charcoal-bg/40 rounded-2xl rotate-3 scale-102 blur-sm"></div>
              
              {/* Main Photo Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-cream-base dark:border-charcoal-border transition-all duration-500 hover:rotate-0 hover:scale-[1.01]">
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
              <div className="absolute -bottom-6 -left-6 bg-charcoal-base/95 text-cream-base border border-charcoal-border/30 px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs backdrop-blur-md">
                <div className="p-3 bg-charcoal-card rounded-xl text-teal-accent">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold text-cream-border uppercase tracking-widest">Inclusive Support</div>
                  <div className="text-sm font-extrabold tracking-tight">Serving Every Community Member</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Newsletter Signup Modal / Overlay */}
      {isNewsletterOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop */}
          <div 
            onClick={handleCloseModal}
            className="absolute inset-0 bg-charcoal-bg/75 backdrop-blur-md transition-opacity duration-300"
          ></div>
          
          {/* Modal Container */}
          <div className="relative w-full max-w-md bg-cream-base dark:bg-charcoal-bg border-2 border-cream-border dark:border-charcoal-border rounded-3xl p-8 sm:p-10 shadow-2xl z-10 transform scale-100 transition-all duration-300 animate-fade-in-right">
            {/* Close Button */}
            <button 
              onClick={handleCloseModal}
              className="absolute top-5 right-5 text-charcoal-text hover:text-charcoal-base dark:text-cream-alt dark:hover:text-cream-base transition-colors duration-250 cursor-pointer"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            
            {signupStatus === "success" ? (
              /* Success Panel */
              <div className="text-center py-6 space-y-6">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-teal-light dark:bg-teal-primary/10 border-2 border-teal-primary/30 text-teal-dark dark:text-teal-accent">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight text-charcoal-base dark:text-cream-base">Welcome to the Well!</h3>
                  <p className="text-sm text-charcoal-text dark:text-cream-alt leading-relaxed">
                    You've successfully subscribed to our newsletter. Get ready for uplifting updates, resources, and community highlights in your inbox.
                  </p>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="w-full py-4 px-6 rounded-xl bg-teal-primary hover:bg-teal-hover text-cream-base font-bold uppercase tracking-widest text-xs transition-colors duration-200 shadow-md cursor-pointer outline-none"
                >
                  Continue
                </button>
              </div>
            ) : (
              /* Form Panel */
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-primary bg-teal-primary/10 px-3 py-1 rounded-full border border-teal-primary/20">
                    Stay Informed
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-charcoal-base dark:text-cream-base">Join the Movement</h3>
                  <p className="text-sm text-charcoal-text dark:text-cream-alt">
                    Subscribe to our newsletter to receive community resources, mentorship stories, and volunteer updates.
                  </p>
                </div>
                
                <form onSubmit={handleNewsletterSignup} className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="newsletter-email" className="block text-xs font-bold uppercase tracking-widest text-charcoal-text dark:text-cream-alt">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="newsletter-email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={signupStatus === "submitting"}
                      className={`w-full px-4 py-3.5 rounded-xl border-2 bg-cream-light dark:bg-charcoal-card text-charcoal-base dark:text-cream-base focus:outline-none focus:ring-2 font-medium transition-all duration-205 ${
                        emailError 
                          ? "border-red-500 focus:ring-red-500/10" 
                          : "border-cream-border dark:border-charcoal-border focus:border-teal-primary/70 focus:ring-teal-primary/10"
                      }`}
                    />
                    {emailError && (
                      <p className="text-xs text-red-500 font-bold uppercase tracking-wide mt-1">{emailError}</p>
                    )}
                  </div>
                  
                  <button
                    type="submit"
                    disabled={signupStatus === "submitting"}
                    className="w-full group relative inline-flex items-center justify-center gap-2 rounded-xl bg-teal-primary hover:bg-teal-hover text-cream-base disabled:bg-cream-alt dark:disabled:bg-charcoal-card disabled:text-charcoal-text/50 px-6 py-4.5 text-sm font-black uppercase tracking-widest transition-all duration-300 shadow-md cursor-pointer outline-none"
                  >
                    {signupStatus === "submitting" ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Subscribing...
                      </>
                    ) : (
                      <>
                        Subscribe Now
                        <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
