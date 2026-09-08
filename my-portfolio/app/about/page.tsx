"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function About() {
  const milestones = [
    {
      year: "2026 - Present",
      role: "AI & ML Research Assistant",
      org: "University of Alberta",
      desc: "Engineering and training computer vision models for semantic segmentation",
    },
    {
      year: "2025",
      role: "Full-Stack App Development",
      org: "Independent & Academic Project",
      desc: "Architected and built a full scale app with backend database access along side a team of 4",
    },
    {
      year: "2024",
      role: "Case Competition Runner Up",
      org: "Academic Milestone",
      desc: "Top 4 standing in time restricted case competition against 23 other teams",
    },
  ];

  const focusAreas = [
    {
      icon: "🧠",
      title: "Computer Vision & ML",
      desc: "Tuning vision backbones, building custom data pipelines, and exploring applicaiton of computer vision",
    },
    {
      icon: "⚡",
      title: "Interactive Web Systems",
      desc: "Crafting fluid, high-performance interfaces with Next.js, reactive states, and ergonomic design",
    },
    {
      icon: "🛠️",
      title: "***",
      desc: "***",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#0a0d14] text-foreground selection:bg-accent-violet selection:text-white overflow-hidden">
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] w-125 h-125 rounded-full bg-accent-cyan/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-[20%] right-[-5%] w-112.5 h-112.5 rounded-full bg-accent-violet/15 blur-[140px]" />

      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7 space-y-6">

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Aakansh Chatterjee
            </h1>

            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
              I am a computing science student and software builder passionate about solving
              challenging problems at the intersection of machine learning, computer vision, and
              modern web systems. I enjoy transforming theoretical concepts into intuitive,
              high-impact software experiences
              <br/>
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/projects" className="px-5 py-2.5 rounded-lg bg-accent-violet hover:opacity-90 text-white text-sm font-medium transition">
                View My Projects
              </Link>
              <Link href="/contact" className="px-5 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-medium transition">
                Get In Touch
              </Link>
            </div>
          </div>

          {/* Aesthetic Visual Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-sm">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-accent-cyan/30 to-accent-violet/30 blur-lg opacity-60 group-hover:opacity-100 transition duration-500" />
              <div className="relative rounded-2xl border border-white/10 bg-[#0d131f]/80 backdrop-blur-md p-6 space-y-5">
                <div className="relative w-full h-64 rounded-xl overflow-hidden border border-white/10">
                  <Image
                    src="/Headshot 2.jpg"
                    alt="Aakansh Chatterjee"
                    fill
                    sizes="(max-width: 768px) 100vw, 384px"
                    className="object-cover object-center"
                    priority
                  />
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white">Aakansh Chatterjee</h3>
                  <p className="text-xs font-mono text-accent-cyan">Edmonton, AB • U of A</p>
                </div>

                <div className="pt-2 border-t border-white/5 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-foreground/50 block">Focus</span>
                    <span className="text-foreground/90 font-medium">Computer Vision and Web Architecture</span>
                  </div>
                  <div>
                    <span className="text-foreground/50 block">Status</span>
                    <span className="text-emerald-400 font-medium flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Open to work
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Focus Areas */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Areas of Focus
            </h2>
            <p className="text-sm text-foreground/60 mt-2"> Core disciplines I work on every day </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focusAreas.map((area, idx) => (
              <div key={idx} className="rounded-xl border border-white/10 bg-white/2 p-6 hover:border-accent-cyan/30 transition duration-300 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-3xl">{area.icon}</span>
                  <h3 className="text-lg font-semibold text-white">{area.title}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">{area.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Timeline & Milestones
            </h2>
            <p className="text-sm text-foreground/60 mt-2">
              A quick look at the last couple years
            </p>
          </div>

          <div className="max-w-3xl mx-auto border-l border-white/10 pl-6 sm:pl-8 space-y-10">
            {milestones.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline node dot */}
                <div className="absolute -left-7.75 sm:-left-9.75 top-1.5 w-3.5 h-3.5 rounded-full bg-[#0a0d14] border-2 border-accent-cyan group-hover:bg-accent-cyan transition duration-200" />

                <div className="space-y-1">
                  <span className="text-xs font-mono text-accent-cyan uppercase tracking-wider">
                    {item.year}
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {item.role} <span className="text-foreground/50 text-sm font-normal">• {item.org}</span>
                  </h3>
                  <p className="text-sm text-foreground/75 leading-relaxed pt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}