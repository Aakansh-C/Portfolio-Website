"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const email = "aakansh09.chatterjee@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const quickLinks = [
    {
      label: "LinkedIn",
      value: "Aakansh Chatterjee ↗",
      href: "https://www.linkedin.com/in/aakansh-chatterjee/",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      value: "Github Aakansh-C ↗",
      href: "https://github.com/Aakansh-C",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#0a0d14] text-foreground selection:bg-accent-violet selection:text-white overflow-hidden">
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] w-125 h-125 rounded-full bg-accent-cyan/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-[25%] right-[-5%] w-112.5 h-112.5 rounded-full bg-accent-violet/15 blur-[140px]" />

      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <section className="text-center max-w-2xl mx-auto mb-12">

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Let's Build <span className="text-accent-cyan">Something Great</span>
          </h1>

          <p className="text-base sm:text-lg text-foreground/75 leading-relaxed">
            I am actively seeking internship and full-time opportunities in AI/ML, computer vision,
            and full-stack software engineering. Feel free to reach out directly.
          </p>
        </section>

        {/* Info Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-xl border border-white/10 bg-white/2 text-center">
            <span className="text-xs font-mono text-foreground/50 uppercase block mb-1">Status</span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Open to Opportunities
            </span>
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-white/2 text-center">
            <span className="text-xs font-mono text-foreground/50 uppercase block mb-1">Target Roles</span>
            <span className="text-sm font-semibold text-white">AI / ML • Full-Stack Engineer</span>
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-white/2 text-center">
            <span className="text-xs font-mono text-foreground/50 uppercase block mb-1">Location</span>
            <span className="text-sm font-semibold text-white">Edmonton, AB • Open to Relocation / Remote</span>
          </div>
        </section>

        {/* Contact Card */}
        <section className="relative group mb-8">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-accent-cyan/30 to-accent-violet/30 blur-lg opacity-60 group-hover:opacity-100 transition duration-500" />
          
          <div className="relative rounded-2xl border border-white/10 bg-[#0d131f]/90 backdrop-blur-md p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-mono text-accent-cyan uppercase tracking-wider">Direct Email</span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{email}</h3>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleCopyEmail}
                className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-mono uppercase tracking-wider transition active:scale-95"
              >
                {copied ? "✓ Copied" : "Copy Email"}
              </button>

              <a
                href={`mailto:${email}`}
                className="px-5 py-2.5 rounded-lg bg-accent-violet hover:opacity-90 text-white text-xs font-mono uppercase tracking-wider font-semibold transition"
              >
                Send Message ↗
              </a>
            </div>
          </div>
        </section>

        {/* Platform Links and Resume*/}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickLinks.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl border border-white/10 bg-white/2 hover:border-accent-cyan/40 hover:bg-white/4 transition group"
            >
              <div className="text-foreground/70 group-hover:text-accent-cyan transition-colors">
                {item.icon}
              </div>
              <div className="overflow-hidden">
                <span className="text-xs font-mono text-foreground/50 block">{item.label}</span>
                <span className="text-xs text-white font-medium truncate block group-hover:text-accent-cyan transition-colors">
                  {item.value}
                </span>
              </div>
            </Link>
          ))}

          {/* Resume Download */}
          <a
            href="data/Resume - Aakansh Chatterjee.pdf"
            download="Aakansh_Chatterjee_Resume.pdf"
            className="flex items-center gap-3 p-4 rounded-xl border border-accent-cyan/30 bg-accent-cyan/5 hover:bg-accent-cyan/10 transition group"
            >

            <div className="text-accent-cyan">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <span className="text-xs font-mono text-accent-cyan uppercase block">Download my Resume</span>
              <span className="text-xs text-white font-semibold flex items-center gap-1 group-hover:underline">
                Download PDF ↓
              </span>
            </div>
          </a>
        </section>
      </main>
    </div>
  );
}