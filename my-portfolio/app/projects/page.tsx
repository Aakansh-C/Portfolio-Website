import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects.json";

export default function ProjectsPage() {
  // Sort featured projects first
  const sortedProjects = [...projects].sort((a, b) => {
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <div className="relative min-h-screen bg-[#0a0d14] text-foreground selection:bg-accent-violet selection:text-white overflow-hidden">
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] w-125 h-125 rounded-full bg-accent-cyan/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-[25%] right-[-5%] w-112.5 h-112.5 rounded-full bg-accent-violet/15 blur-[140px]" />

      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* Header Section */}
        <section className="mb-14">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Technical <span className="text-accent-cyan">Projects</span>
          </h1>

          <p className="text-base sm:text-lg text-foreground/75 max-w-2xl leading-relaxed">
            A selection of projects I have worked on during school and personal time.
            Ranging from computer vision, full-stack web applications, and android apps
          </p>
        </section>

        {/* Dynamic Project Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </section>
      </main>
    </div>
  );
}