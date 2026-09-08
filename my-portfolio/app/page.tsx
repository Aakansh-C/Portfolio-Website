"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import ChatBot from "./components/Chatbot";
import Navbar from "./components/Navbar";

export default function Home() {
  const skills = useMemo(
    () => [
      "Machine Learning",
      "Analytical",
      "Computer Vision",
      "Fast Learner",
      "Artificial Intelligence",
      "Full-Stack Dev",
      "Problem Solver",
      "Python",
      "Java",
    ],
    []
  );

  // Chatbot Connection Status
  const[is_Connected, set_Is_Connected] = useState(false);

  // Skills Typewriter
  const [current_Skill_Index, set_Current_Skill_Index] = useState(0);
  const [displayed_Text, set_Displayed_Text] = useState("");
  const [is_Deleting, set_Is_Deleting] = useState(false);


  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/chat";

  // Ping API endpoint to check for Chatbot connection status
  useEffect(() => {
    const checkConnection = async () => {
      try {
        // API URL --> Local for testing
        const res = await fetch(API_URL, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(5000),
        });

        // Mark connected if the server returns an Ok response, otherwise mark disconnected
        set_Is_Connected(res.ok);
      } catch (err) {
        // Failed to reach the server, network drop, or server down
        set_Is_Connected(false);
      }
    };
    checkConnection();

    // Ping every 15 seconds to update live status
    const interval = setInterval(checkConnection, 10000);
    return () => clearInterval(interval);
  }, [API_URL]);



  // Typewriter Effect for Skills
  useEffect(() => {
    const full_Text = skills[current_Skill_Index];

    let typing_Speed = is_Deleting ? 45 : 90;

    if (!is_Deleting && displayed_Text === full_Text) {
      // Pause before starting to backspace
      typing_Speed = 1600;
    } else if (is_Deleting && displayed_Text === "") {
      // Move to next skill after deletion finishes
      typing_Speed = 400;
    }

    const timer = setTimeout(() => {
      if (!is_Deleting && displayed_Text === full_Text) {
        set_Is_Deleting(true);
      } else if (is_Deleting && displayed_Text === "") {
        set_Is_Deleting(false);
        set_Current_Skill_Index((prev) => (prev + 1) % skills.length);
      } else {
        set_Displayed_Text(
          full_Text.substring(0, displayed_Text.length + (is_Deleting ? -1 : 1))
        );
      }
      }, typing_Speed);

    return () => clearTimeout(timer);
  }, [displayed_Text, is_Deleting, current_Skill_Index, skills]);

  return (
    <div className="relative min-h-screen bg-[#0a0d14] text-foreground selection:bg-accent-violet selection:text-white overflow-hidden">
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] w-125 h-125 rounded-full bg-accent-cyan/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-[20%] right-[-5%] w-112.5 h-112.5 rounded-full bg-accent-violet/15 blur-[140px]" />
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-16">
        <section className="flex flex-col md:flex-row items-center gap-8 mb-16">
          {/* Headshot Image */}
          <div className="relative group w-36 h-36 md:w-44 md:h-44 shrink-0">
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-accent-cyan/40 to-accent-violet/40 blur-md opacity-70 group-hover:opacity-100 transition duration-500" />
          <div className="relative w-full h-full overflow-hidden rounded-full border-2 border-accent-cyan/40 shadow-lg">
            <Image
              src="/Headshot 2.jpg"
              alt="Profile Headshot"
              fill
              sizes="(max-width: 768px) 144px, 176px"
              className="object-cover"
              priority
            />
          </div>
        </div>

          {/* Name & Introduction */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center flex-1">
            <div className="md:col-span-2">
              <h1 className="text-3xl sm:text-4xl md:text-4xl font-bold tracking-tight">
                Aakansh <br />
                <span className="inline-block translate-x-3 text-gray-300">Chatterjee</span>
              </h1>

              {/* Cycling Typewriter Skill Badge */}
              <div className="mt-4 flex items-center h-8">
                <span className="inline-flex items-center text-sm px-3 py-1 rounded-md bg-white/5 border border-white/10 text-accent-cyan font-mono font-medium">
                  {displayed_Text}
                  <span className="ml-1 inline-block w-0.5 h-4 bg-accent-cyan animate-pulse" />
                </span>
              </div>
            </div>

            {/* Short Introduction */}
            <div className="flex flex-col gap-3 md:col-span-3">
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Hi,<br /> I am Aakansh, currently a 21 year old student at the University of Alberta.
                Pursuing a degree in computer science majoring in Artificial Intelligence and Machine Learning.
                I have a strong passion for technology and always intrigued by the puzzles and problems around me.
                I enjoy tackling challenges that push me to think critically and creatively. 
                I am looking to apply my skills and knowledge to real-world projects, those that require innovative solutions, attention to detail and are driven to make an impact.
              </p>
            </div>
          </div>
        </section>

        {/* Chatbot Section */}
        <section className="p-4 sm:p-6 md:p-10">
          <div className="text-center mb-6">
            {/* Status Badge */}
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase mb-2 border transition-colors duration-300 ${
                is_Connected
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-400"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${
                    is_Connected ? "bg-emerald-400" : "bg-rose-500"
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    is_Connected ? "bg-emerald-500" : "bg-rose-500"
                  }`}
                />
              </span>
              {is_Connected ? "Interactive Assistant" : "Assistant Offline"}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Have questions? <span className="text-accent-cyan">Chat with my AI twin</span>
            </h2>
            <p className="text-sm text-foreground/60 mt-1 max-w-md mx-auto">
              Ask anything about my background, experience, projects, or technical stack.
            </p>
          </div>

          <ChatBot />
        </section>
      </main>
    </div>
  );
}