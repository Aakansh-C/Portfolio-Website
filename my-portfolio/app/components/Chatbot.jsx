"use client";
// Importes necessary for handling user input, effects and current state managment
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";

// ChatBot component that handles user input, displays messages, and interacts with the backend API for chatbot responses.
export default function ChatBot() {

  // Message object structure, role and content
  // Intializes the chat with a welcome message
  const [messages, set_Messages] = useState([
    {
      role: "assistant",
      content:
        "Hi there! I'm Aakansh 2.0. Feel free to ask me anything about my research work, projects, tech stack, or background. I'm here to help!",
    },
  ]);

  /* Tracks the input field
     Tracks current state
      - Current loading prevents multiple submissions and shows a loading indicator
      -
  */
  const [input, set_Input] = useState("");
  const [loading, set_Loading] = useState(false);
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
    const user_Message = { role: "user", content: currentInput };
    set_Messages((prev) => [...prev, user_Message]);
    set_Input("");
    set_Loading(true);

    // September 3rd: Works on local machine through local host connects
    // Once the website is deployed using Vercel, a new proxy will be created to connect to the backend API. 
    // Local host is only for the local machines access, and exposing it to the public is a security risk for the machine 
    // Attempt API submission and response handling

    /* Possible Solution 1 - Gemini used for initial research
      Using cloudlfare, a tunnel access can be made to the localport:8000 on my local machine.
      It creates a an encrypted tunnel access through an HTTP link (randomly generated)
      This can be then secured more by requiring an API key
      By having the client side use its local api/chat/ route.js access it stops the actual tunnel HTTP and API key from being public on the deployed webpage
      Need to test this locally and see if I can get a temp tunnel access link to work as a backend access to localport:8000
        If this were done to have a permenant HTTP tunnel link, then anytime the app.py script is runnning on my machine, port8000 will be live and the chatbot will be active
        And local machine will be protected.
      Store the API key as a local env variable --> this will be in the git-ignore
        Apparently you can set env variables in vercel which are protect.
        So the secret API key is never see on client side
      
      Reverse Tunnel ("Outbound-Only" Setup):
        Your computer initiates the connection outward to Cloudflare's servers using standard outgoing traffic (port 7844 or 443)—the exact 
        same way your web browser makes an outbound connection when you open a website. Because your machine initiated it, your home router permits 
        it without any special ports being opened.
     */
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
      set_Messages((prev) => [
        ...prev,
        { role: "assistant", content: data.response },
      ]);

    } catch (error) {
      set_Messages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Currently I am unable to answer your question. Please try again later. OR you can reach out to me directly through linkedin or email",
        },
      ]);
    } finally {
      set_Loading(false);
    }
  };

  const samplePrompts = [
    "What projects have you worked on?",
    "What is your experience with AI and LLMs?",
    "Tell me about yourself?",
    "What are some of your key skills?"
  ];

  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl border border-white/10 bg-white/2 backdrop-blur-sm overflow-hidden flex flex-col shadow-2xl">
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/40">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-accent-violet/20 text-accent-cyan border border-accent-violet/30">
            <Bot size={20} />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              Aakansh 2.0
            </h2>
            <p className="text-xs text-foreground/60">
              Powered by local RAG & Llama-3.2
            </p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="p-6 space-y-4 max-h-105 min-h-75 overflow-y-auto font-sans text-sm">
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
                  : "bg-white/5 border border-white/10 text-foreground"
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
            onClick={() => set_Input(prompt)}
            className="text-xs px-3 py-1 rounded-full border border-white/10 bg-white/3 hover:border-accent-cyan/40 text-foreground/70 hover:text-foreground transition"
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
          onChange={(e) => set_Input(e.target.value)}
          placeholder="Ask a question about Aakansh's resume, projects, or background..."
          className="flex-1 bg-white/5 border border-white/10 focus:border-accent-cyan text-foreground placeholder:text-foreground/40 rounded-xl px-4 py-2.5 text-sm outline-none transition"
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