import ChatBot from "./components/Chatbot";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    /* Navigation */
    <div className="bg-background text-foreground min-h-screen selection:bg-accent-violet selection:text-white">
      
      <Navbar />
      <main>
        <ChatBot></ChatBot>

      </main>


    </div>
  );
}