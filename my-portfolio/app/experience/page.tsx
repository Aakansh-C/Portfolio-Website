import Navbar from "../components/Navbar";
import ExperienceCard from "../components/ExperienceCard";
import experiences from "../data/experiences.json";

export default function ExperiencePage() {
  return (
    <div className="relative min-h-screen bg-[#0a0d14] text-foreground selection:bg-accent-violet selection:text-white overflow-hidden">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] w-125 h-125 rounded-full bg-accent-cyan/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-[25%] right-[-5%] w-112.5 h-112.5 rounded-full bg-accent-violet/15 blur-[140px]" />

      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-16">
        {/* Page Header */}
        <section className="mb-14">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Professional <span className="text-accent-cyan">Experience</span>
          </h1>

          {/*Applied Machine Learning Engineer with hands-on experience designing, training, and deploying computer vision and Large Language Model (LLM) pipelines in Python. 
          Proven track record of cross-functional team collaboration, bridging academic research with production-grade solutions to solve complex technical bottlenecks. */}
          
          {/*I develop applied AI solutions across computer vision and Large Language Models, with a focus on building robust Python-based pipelines. 
          My background spans collaborative academic research and production-oriented software development, where I solve complex technical challenges from data curation to model deployment. */}
          
          {/*Over the course of my research and industry work, I have specialized in building practical machine learning systems—from semantic segmentation architectures to LLM-driven applications.
           I thrive in team environments where experimental research meets real-world software engineering, turning ambiguous technical problems into performant production tools. */}
          <p className="text-base sm:text-lg text-foreground/75 max-w-2xl leading-relaxed">
           Over the course of my research and industry work, I have specialized in building practical machine learning systems from semantic segmentation architectures to LLM-driven applications.
           I thrive in team environments where experimental research meets real-world software engineering, turning ambiguous technical problems into performant production tools.
          </p>
        </section>

        {/* Dynamic Cards */}
        <section className="space-y-6">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </section>
      </main>
    </div>
  );
}