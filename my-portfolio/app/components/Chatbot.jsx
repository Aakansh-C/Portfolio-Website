"use client";
// Importes necessary for handling user input, effects and current state managment
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";

// ChatBot component that handles user input, displays messages, and interacts with the backend API for chatbot responses.
export default function ChatBot() {

  // Message object structure, role and content
  // Intializes the chat with a welcome message
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi there! I'm Aakansh's AI representative. Feel free to ask me anything about my research, projects, tech stack, or background.",
    },
  ]);

  /* Tracks the input field
     Tracks current state
      - Current loading prevents multiple submissions and shows a loading indicator
      -
  */
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);  

  // Auto-Scroll Logic
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Submissions handling
  // e = browsers even object
const handleSubmit = async (e) => {
    // Prevents default or empty input submission
    e.preventDefault();
    if (!input.trim() || loading) return;

    // Capture the text before clearing state
    const currentInput = input;

    // Reset Input and set loading state to true
    const userMessage = { role: "user", content: currentInput };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    // September 3rd: Works on local machine through local host connects
    // Once the website is deployed using Vercel, a new proxy will be created to connect to the backend API. 
    // Local host is only for the local machines access, and exposing it to the public is a security risk for the machine 
    // Attempt API submission and response handling
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/chat";

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Fixed: Use "query" to match app.py's QueryRequest schema
        body: JSON.stringify({ query: currentInput }),
      });

      // Error Catcher
      if (!response.ok) throw new Error("Failed to fetch response");

      // Parse the response and update the messages state with response
      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        // Fixed: Use data.response to match app.py's return payload
        { role: "assistant", content: data.response },
      ]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Currently I am unable to answer your question. Please try again later. OR you can reach out to me directly through linkedin or email",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    "What projects have you worked on?",
    "What is your experience with AI and LLMs?",
    "Tell me about yourself?",
    "What are some of your key skills?"
  ];

  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm overflow-hidden flex flex-col shadow-2xl">
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/40">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-accent-violet/20 text-accent-cyan border border-accent-violet/30">
            <Bot size={20} />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              Aakansh's AI Representative
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </h2>
            <p className="text-xs text-foreground/60">
              Powered by local RAG & Llama-3.2
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-accent-cyan font-mono bg-accent-cyan/10 px-2.5 py-1 rounded-md border border-accent-cyan/20">
          <Sparkles size={13} />
          <span>Interactive Context</span>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="p-6 space-y-4 max-h-[420px] min-h-[300px] overflow-y-auto font-sans text-sm">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-accent-violet/20 border border-accent-violet/40 flex items-center justify-center text-accent-cyan shrink-0">
                <Bot size={16} />
              </div>
            )}

            <div
              className={`rounded-2xl px-4 py-3 max-w-[85%] sm:max-w-[75%] leading-relaxed ${
                msg.role === "user"
                  ? "bg-accent-violet text-white"
                  : "bg-white/[0.05] border border-white/10 text-foreground"
              }`}
            >
              {msg.content}
            </div>

            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-accent-cyan/20 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shrink-0">
                <User size={16} />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 items-center text-foreground/60 text-xs">
            <div className="w-8 h-8 rounded-full bg-accent-violet/20 border border-accent-violet/40 flex items-center justify-center text-accent-cyan">
              <Loader2 size={16} className="animate-spin" />
            </div>
            <span className="italic">Consulting portfolio knowledge base...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts */}
      <div className="px-6 py-2 border-t border-white/5 flex flex-wrap gap-2">
        {samplePrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => setInput(prompt)}
            className="text-xs px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] hover:border-accent-cyan/40 text-foreground/70 hover:text-foreground transition"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="p-4 border-t border-white/10 bg-black/60 flex gap-2 items-center"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about Aakansh's resume, projects, or background..."
          className="flex-1 bg-white/[0.05] border border-white/10 focus:border-accent-cyan text-foreground placeholder:text-foreground/40 rounded-xl px-4 py-2.5 text-sm outline-none transition"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="bg-accent-violet hover:opacity-90 disabled:opacity-40 text-white p-2.5 rounded-xl transition flex items-center justify-center shrink-0"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}