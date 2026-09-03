import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen selection:bg-accent-violet selection:text-white">
      {/* Navigation */}
      <Navbar />

    </div>
  );
}