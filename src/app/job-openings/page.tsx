"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadEnquiryModal, { openEnrollModal } from "@/components/LeadEnquiryModal";
import {
  Briefcase,
  IndianRupee,
  Search,
  Sparkles,
  Building2,
  RotateCcw,
  Users,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

interface JobOpening {
  id: string;
  title: string;
  company: string;
  salary: string;
}

// Manage job openings here — add, edit, or remove listings as new roles open up.
const jobOpenings: JobOpening[] = [
  {
    id: "job-1",
    title: "Data Engineer (PySpark & Azure)",
    company: "Enterprise IT Partner",
    salary: "₹6 – ₹12 LPA",
  },
  {
    id: "job-2",
    title: "Data Engineer with Agentic AI",
    company: "Cloud Data Consulting Firm",
    salary: "₹7 – ₹14 LPA",
  },
  {
    id: "job-3",
    title: "AI Engineer (LLMs & RAG)",
    company: "AI Product Startup",
    salary: "₹8 – ₹16 LPA",
  },
  {
    id: "job-4",
    title: "Junior Python & ML Engineer",
    company: "Analytics Solutions MNC",
    salary: "₹4.5 – ₹8 LPA",
  },
  {
    id: "job-5",
    title: "Agentic AI Developer",
    company: "Enterprise Automation Company",
    salary: "₹7 – ₹15 LPA",
  },
  {
    id: "job-6",
    title: "Gen AI Developer (LangChain & RAG)",
    company: "Digital Innovation Lab",
    salary: "₹6.5 – ₹13 LPA",
  },
  {
    id: "job-7",
    title: "Databricks Data Engineer",
    company: "Global Consulting Partner",
    salary: "₹8 – ₹15 LPA",
  },
  {
    id: "job-8",
    title: "Machine Learning Engineer",
    company: "FinTech Analytics Firm",
    salary: "₹7 – ₹14 LPA",
  },
];

export default function JobOpeningsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return jobOpenings;
    return jobOpenings.filter(
      (job) =>
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.salary.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] dark:bg-[#0B0F19] transition-colors duration-300 overflow-x-hidden">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F5F3FF] via-[#FAFAFC] to-white dark:from-[#0B0F19] dark:via-[#111827] dark:to-[#0B0F19] border-b border-purple-100/80 dark:border-slate-800/80">
          <div className="absolute -top-24 -left-20 w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] bg-purple-600/15 dark:bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-20 w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] bg-pink-500/10 dark:bg-pink-600/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto space-y-4 sm:space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/90 dark:bg-purple-950/90 border border-purple-200 dark:border-purple-800 text-[#7C248C] dark:text-purple-300 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shadow-xs"
              >
                <Briefcase className="w-3.5 h-3.5 text-[#E01E6A] dark:text-pink-400" />
                <span>Career Desk • Active Job Openings</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight leading-tight"
              >
                Latest Tech{" "}
                <span className="jvm-gradient-text">Job Openings</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 font-medium leading-relaxed"
              >
                Curated opportunities in Data Engineering, AI Engineering,
                Agentic AI, Gen AI, and Machine Learning for JVM Institute
                learners and tech professionals.
              </motion.p>

              {/* Search Bar */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="max-w-2xl mx-auto pt-2"
              >
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by opening, company name, or salary..."
                    className="w-full pl-11 sm:pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-medium shadow-md focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>
              </motion.div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 max-w-4xl mx-auto mt-8 sm:mt-12">
              <div className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-purple-100 dark:border-slate-800 shadow-xs text-center">
                <Briefcase className="w-5 h-5 text-purple-600 dark:text-purple-400 mx-auto mb-1.5" />
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {jobOpenings.length}
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Open Roles
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-indigo-100 dark:border-slate-800 shadow-xs text-center">
                <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mx-auto mb-1.5" />
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  250+
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Hiring Partners
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-pink-100 dark:border-slate-800 shadow-xs text-center">
                <TrendingUp className="w-5 h-5 text-pink-600 dark:text-pink-400 mx-auto mb-1.5" />
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  120%
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Avg Salary Hike
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-emerald-100 dark:border-slate-800 shadow-xs text-center">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mx-auto mb-1.5" />
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  100%
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Placement Support
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Job Cards Grid: 4 Cards Per Row */}
        <section className="py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300">
                Showing{" "}
                <span className="text-[#1E2B88] dark:text-purple-400">
                  {filteredJobs.length}
                </span>{" "}
                {filteredJobs.length === 1 ? "opening" : "openings"}
              </p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Clear Search
                </button>
              )}
            </div>

            {filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredJobs.map((job) => (
                  <motion.article
                    key={job.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                        {job.title}
                      </h2>

                      <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
                        <Building2 className="w-4 h-4 text-indigo-500 shrink-0" />
                        <span>{job.company}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                      <IndianRupee className="w-4 h-4 shrink-0" />
                      <span>{job.salary}</span>
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 px-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <Briefcase className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  No matching job openings found
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Try searching with a different opening or company name.
                </p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl jvm-gradient-bg text-white text-sm font-bold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Clear Search
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Bottom Placement CTA */}
        <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-r from-[#1E2B88] via-[#7C248C] to-[#E01E6A] p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-purple-100">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Hiring Partner or Job Seeker?</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  Get Direct Interview Referrals From Our Placement Desk
                </h2>
                <p className="text-sm sm:text-base text-purple-100">
                  Submit your profile for upcoming Data Engineering, AI
                  Engineering, and Agentic AI drives or reach out to share an
                  open role with our graduates.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  onClick={() =>
                    openEnrollModal(
                      "Data Engineering Course",
                      "Placement Support Inquiry"
                    )
                  }
                  className="px-6 py-3 rounded-xl bg-white text-[#1E2B88] font-extrabold text-sm shadow-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Submit Profile / Get Alerts
                </button>
                <Link
                  href="/contact-us"
                  className="px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm transition-colors text-center"
                >
                  Contact Placement Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LeadEnquiryModal />
      <Footer />
    </div>
  );
}
