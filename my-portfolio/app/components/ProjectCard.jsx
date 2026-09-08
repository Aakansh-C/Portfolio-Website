import Link from "next/link";

export default function ProjectCard({ project }) {
  const { id, title, category, description, highlights, tech, github, live, featured } = project;

  return (
    <div className="relative group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/2 p-6 sm:p-7 backdrop-blur-sm transition-all duration-300 hover:border-accent-cyan/40 hover:bg-white/4">
      <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-gradient-to-r from-transparent via-accent-cyan/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <Link href={`/projects/${id}`} className="block group/link cursor-pointer">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono text-accent-cyan tracking-wider uppercase">
            {category}
          </span>
          {featured && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-accent-violet/40 bg-accent-violet/10 text-purple-300">
              Featured
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white tracking-tight group-hover/link:text-accent-cyan transition-colors duration-200">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-foreground/75 leading-relaxed mt-2.5 mb-4">
          {description}
        </p>

        {/* Highlights */}
        {highlights && highlights.length > 0 && (
          <ul className="space-y-1.5 mb-5 text-xs text-foreground/70 list-disc list-inside">
            {highlights.map((point, idx) => (
              <li key={idx} className="leading-relaxed">
                <span className="text-foreground/80">{point}</span>
              </li>
            ))}
          </ul>
        )}
      </Link>

      {/* Footer */}
      <div className="pt-4 border-t border-white/5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {tech.map((item, idx) => (
            <span
              key={idx}
              className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-foreground/80">
              {item}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-1 text-xs font-medium">
          <Link href={`/projects/${id}`} className="text-accent-cyan hover:underline inline-flex items-center gap-1">
            Read More →
          </Link>
          {github && (
            <Link
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/70 hover:text-white transition-colors ml-auto">
              Source Code
            </Link>
          )}
          {live && (
            <Link
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-cyan hover:underline">
              Live Demo ↗
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}