"use client";

import React from "react";
import { useContactViewModel } from "../../viewmodels/useContactViewModel";

export const ContactFormV2: React.FC = () => {
  const {
    formData,
    errors,
    status,
    successMessage,
    errorMessage,
    handleInputChange,
    handleSubmit,
    resetForm,
  } = useContactViewModel();

  const intentOptions = [
    { value: "", label: "Select your primary reason for reaching out" },
    { value: "Volunteer Inquiry", label: "Volunteer / Join Us" },
    { value: "Mentorship Request", label: "Get Support & Mentorship (Men & Women)" },
    { value: "Sponsorship & Partnership", label: "Sponsor Events & Partner" },
    { value: "General Inquiry", label: "General Question" },
  ];

  return (
    <section id="contact" className="py-24 bg-cream-alt dark:bg-charcoal-card text-charcoal-base dark:text-cream-base transition-colors duration-300 relative overflow-hidden">
      {/* Soothing background glowing circles */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-teal-primary/5 rounded-full blur-3xl -translate-y-1/2"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-charcoal-base/5 rounded-full blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-primary bg-teal-primary/10 px-4 py-1.5 rounded-full border-2 border-teal-primary/20">
            Let's Collaborate
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
            Take the First Step
          </h2>
          <p className="text-charcoal-text dark:text-cream-alt text-sm sm:text-base font-semibold max-w-xl mx-auto uppercase tracking-wide">
            Seek Support, Join as a Volunteer, or Sponsor our Event.
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-teal-primary to-teal-dark mx-auto rounded-full mt-3"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Main Bolder Card */}
          <div className="bg-cream-base dark:bg-charcoal-bg border-2 border-cream-border dark:border-charcoal-border p-8 sm:p-12 rounded-2xl shadow-xl">
            
            {status === "success" ? (
              // Success Screen
              <div className="text-center py-8 space-y-6 animate-fade-in">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-teal-light dark:bg-teal-primary/10 border-2 border-teal-primary/30 text-teal-dark dark:text-teal-accent">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight">Submission Received!</h3>
                  <p className="text-charcoal-text dark:text-cream-alt max-w-md mx-auto text-sm sm:text-base font-medium">
                    {successMessage}
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="inline-flex items-center justify-center rounded-xl bg-teal-primary hover:bg-teal-hover text-cream-base font-bold uppercase tracking-wider px-8 py-4 transition-colors duration-200 shadow-md outline-none cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              // Form screen
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {status === "error" && errorMessage && (
                  <div className="p-4 rounded-xl bg-charcoal-base/5 border-2 border-charcoal-border text-charcoal-base dark:bg-charcoal-card dark:border-teal-primary/30 dark:text-cream-base flex items-start gap-3 animate-shake">
                    <svg className="w-5 h-5 text-teal-primary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm font-bold uppercase tracking-wide">{errorMessage}</p>
                  </div>
                )}

                {/* Grid Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest text-charcoal-text dark:text-cream-alt">
                      Full Name <span className="text-teal-primary">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={status === "submitting"}
                      placeholder="Jane or John Doe"
                      className={`w-full px-4 py-3.5 rounded-xl border-2 bg-cream-light dark:bg-charcoal-card text-charcoal-base dark:text-cream-base focus:outline-none focus:ring-2 font-medium transition-all duration-205 ${
                        errors.name
                          ? "border-red-500 focus:ring-red-500/10"
                          : "border-cream-border dark:border-charcoal-border focus:border-teal-primary/70 focus:ring-teal-primary/10"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 font-bold uppercase tracking-wide mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-charcoal-text dark:text-cream-alt">
                      Email Address <span className="text-teal-primary">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={status === "submitting"}
                      placeholder="name@example.com"
                      className={`w-full px-4 py-3.5 rounded-xl border-2 bg-cream-light dark:bg-charcoal-card text-charcoal-base dark:text-cream-base focus:outline-none focus:ring-2 font-medium transition-all duration-205 ${
                        errors.email
                          ? "border-red-500 focus:ring-red-500/10"
                          : "border-cream-border dark:border-charcoal-border focus:border-teal-primary/70 focus:ring-teal-primary/10"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 font-bold uppercase tracking-wide mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Intent select dropdown */}
                <div className="space-y-2">
                  <label htmlFor="intent" className="block text-xs font-bold uppercase tracking-widest text-charcoal-text dark:text-cream-alt">
                    How would you like to connect? <span className="text-teal-primary">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="intent"
                      name="intent"
                      value={formData.intent}
                      onChange={handleInputChange}
                      disabled={status === "submitting"}
                      className={`w-full px-4 py-3.5 rounded-xl border-2 bg-cream-light dark:bg-charcoal-card text-charcoal-base dark:text-cream-base focus:outline-none focus:ring-2 font-bold transition-all duration-205 appearance-none ${
                        errors.intent
                          ? "border-red-500 focus:ring-red-500/10"
                          : "border-cream-border dark:border-charcoal-border focus:border-teal-primary/70 focus:ring-teal-primary/10"
                      }`}
                    >
                      {intentOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="dark:bg-charcoal-card text-charcoal-base dark:text-cream-base">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {/* Chevron icon */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-charcoal-text">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                  {errors.intent && (
                    <p className="text-xs text-red-500 font-bold uppercase tracking-wide mt-1">{errors.intent}</p>
                  )}
                </div>

                {/* Optional Message Field */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label htmlFor="message" className="block text-xs font-bold uppercase tracking-widest text-charcoal-text dark:text-cream-alt">
                      Tell us more
                    </label>
                    <span className="text-xs text-charcoal-text/60 dark:text-cream-alt/60 font-bold uppercase tracking-wide">Optional</span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    disabled={status === "submitting"}
                    placeholder="Tell us a little more about how you want to be involved..."
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-cream-border dark:border-charcoal-border bg-cream-light dark:bg-charcoal-card text-charcoal-base dark:text-cream-base focus:outline-none focus:border-teal-primary/70 focus:ring-2 focus:ring-teal-primary/10 transition-all duration-205 font-medium resize-y"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full group relative inline-flex items-center justify-center gap-2 rounded-xl bg-teal-primary hover:bg-teal-hover text-cream-base disabled:bg-cream-alt dark:disabled:bg-charcoal-card disabled:text-charcoal-text/50 px-6 py-4.5 text-base font-black uppercase tracking-widest transition-all duration-300 shadow-md cursor-pointer outline-none"
                  >
                    {status === "submitting" ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};
