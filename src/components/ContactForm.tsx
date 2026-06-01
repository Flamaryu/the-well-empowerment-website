"use client";

import React from "react";
import { useContactViewModel } from "../viewmodels/useContactViewModel";

export const ContactForm: React.FC = () => {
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
    { value: "Volunteer Inquiry", label: "Become a Volunteer" },
    { value: "Mentorship Request", label: "Request Mentorship & Support" },
    { value: "Sponsorship & Partnership", label: "Partner or Sponsor Us" },
    { value: "General Inquiry", label: "General Question" },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-stone-50 to-stone-100 dark:from-stone-950 dark:to-stone-900 text-stone-900 dark:text-stone-100 transition-colors duration-300 relative overflow-hidden">
      {/* Background soft glowing shapes */}
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Connect With Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
            Start Your Journey At The Well
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base sm:text-lg max-w-2xl mx-auto">
            Have questions, want to partner, or need assistance? Fill out the form below. We read every message and will be in touch shortly.
          </p>
          <div className="h-1.5 w-20 bg-gradient-to-r from-amber-500 to-emerald-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Main Card */}
          <div className="bg-white dark:bg-stone-900/80 border border-stone-200 dark:border-stone-850 p-8 sm:p-10 rounded-2xl shadow-xl backdrop-blur-md">
            
            {status === "success" ? (
              // Success Screen
              <div className="text-center py-8 space-y-6 animate-fade-in">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-50">Message Sent!</h3>
                  <p className="text-stone-600 dark:text-stone-300 max-w-md mx-auto text-base">
                    {successMessage}
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="inline-flex items-center justify-center rounded-full bg-emerald-600 hover:bg-emerald-700 text-stone-50 font-semibold px-6 py-3 transition-colors duration-200 shadow-md outline-none"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              // Form screen
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {status === "error" && errorMessage && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 dark:bg-red-950/30 dark:border-red-900/50 dark:text-red-300 flex items-start gap-3 animate-shake">
                    <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm font-medium">{errorMessage}</p>
                  </div>
                )}

                {/* Grid Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-semibold text-stone-700 dark:text-stone-300">
                      Full Name <span className="text-amber-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={status === "submitting"}
                      placeholder="Jane Doe"
                      className={`w-full px-4 py-3 rounded-xl border bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-50 focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.name
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-stone-300 dark:border-stone-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 font-medium mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-stone-700 dark:text-stone-300">
                      Email Address <span className="text-amber-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={status === "submitting"}
                      placeholder="jane@example.com"
                      className={`w-full px-4 py-3 rounded-xl border bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-50 focus:outline-none focus:ring-2 transition-all duration-200 ${
                        errors.email
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-stone-300 dark:border-stone-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 font-medium mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Intent select dropdown */}
                <div className="space-y-2">
                  <label htmlFor="intent" className="block text-sm font-semibold text-stone-700 dark:text-stone-300">
                    How can we help you? <span className="text-amber-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="intent"
                      name="intent"
                      value={formData.intent}
                      onChange={handleInputChange}
                      disabled={status === "submitting"}
                      className={`w-full px-4 py-3 rounded-xl border bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-50 focus:outline-none focus:ring-2 transition-all duration-200 appearance-none ${
                        errors.intent
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-stone-300 dark:border-stone-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                      }`}
                    >
                      {intentOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="dark:bg-stone-900">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {/* Chevron icon */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-stone-500">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                  {errors.intent && (
                    <p className="text-xs text-red-500 font-medium mt-1">{errors.intent}</p>
                  )}
                </div>

                {/* Optional Message Field */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label htmlFor="message" className="block text-sm font-semibold text-stone-700 dark:text-stone-300">
                      Your Message
                    </label>
                    <span className="text-xs text-stone-400 dark:text-stone-500 font-medium">Optional</span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    disabled={status === "submitting"}
                    placeholder="Tell us a little more about how you'd like to connect..."
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-50 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200 resize-y"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full group relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 px-6 py-4 text-base font-bold text-stone-50 hover:from-emerald-700 hover:to-emerald-800 disabled:from-stone-300 disabled:to-stone-400 dark:disabled:from-stone-800 dark:disabled:to-stone-900 disabled:text-stone-500 transition-all duration-300 shadow-md cursor-pointer outline-none disabled:cursor-not-allowed"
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
                        Submit Message
                        <svg className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9-2 9 2m-9-2v-8a4 4 0 10-8 0v8"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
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
