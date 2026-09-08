import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import projects from "../../data/projects.json";

// Pre-render all project pages at build time
export async function generateStaticParams() {
  return projects.map((p) => ({
    id: p.id,
  }));
}

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  // If ID doesn't exist in projects.json, show 404
  if (!project) {
    notFound();
  }

  return (
    <div className="relative min-h-screen bg-[#0a0d14] text-foreground selection:bg-accent-violet selection:text-white overflow-hidden">
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] w-125 h-125 rounded-full bg-accent-cyan/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-[25%] right-[-5%] w-112.5 h-112.5 rounded-full bg-accent-violet/15 blur-[140px]" />

      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Back navigation */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-accent-cyan transition-colors mb-8 group">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Projects
        </Link>

        {/* Header */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-accent-cyan uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20">
              {project.category}
            </span>
            {project.featured && (
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-accent-violet/40 bg-accent-violet/10 text-purple-300">
                Featured Project
              </span>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg text-foreground/80 leading-relaxed pt-2">
            {project.description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 py-6 border-y border-white/10 mb-10">
          {project.tech.map((item, idx) => (
            <span
              key={idx}
              className="text-xs font-mono px-3 py-1 rounded-md bg-white/5 border border-white/10 text-foreground/90">
              {item}
            </span>
          ))}
        </div>

        {/* Highlights */}
        <div className="space-y-6 mb-12">
          <h2 className="text-2xl font-bold text-white tracking-tight">Key Highlights & Architecture</h2>
          <ul className="space-y-3 text-base text-foreground/75 list-disc list-inside">
            {project.highlights.map((point, idx) => (
              <li key={idx} className="leading-relaxed">
                <span className="text-foreground/90">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Github Link */}
        <div className="flex items-center gap-4 pt-6 border-t border-white/10">
          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-medium transition">
              View Repository ↗
            </Link>
          )}
          {project.live && (
            <Link
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-accent-cyan/15 border border-accent-cyan/30 hover:bg-accent-cyan/25 text-accent-cyan text-sm font-medium transition">
              Live Demo ↗
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}