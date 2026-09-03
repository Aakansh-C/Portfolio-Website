import Navbar from "../components/Navbar";
import ChatBot from "../components/Chatbot";

export default function UnderConstruction() {
  return (
    <div className="bg-background text-foreground min-h-screen selection:bg-accent-violet selection:text-white">
      {/* Navigation */}
      <Navbar />
      <h2 className="text-3xl font-bold text-center mt-8">Page Under Construction -- Please Check Back Later</h2>

    </div>
  );
}