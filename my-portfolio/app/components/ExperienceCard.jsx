export default function ExperienceCard({ experience }) {
  const { role, company, location, period, type, description, highlights, skills } = experience;

  return (
    <div className="relative group rounded-2xl border border-white/10 bg-white/2 p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:border-accent-cyan/40 hover:bg-white/4">
      <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-gradient-to-r from-transparent via-accent-cyan/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="text-xl font-bold text-white tracking-tight">{role}</h3>
            {type && (
              <span className="text-[11px] px-2 py-0.5 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan font-mono uppercase tracking-wide">
                {type}
              </span>
            )}
          </div>
          <p className="text-sm font-medium text-foreground/80 mt-0.5">
            {company} <span className="text-foreground/40">•</span>{" "}
            <span className="text-foreground/60">{location}</span>
          </p>
        </div>

        <span className="text-xs font-mono text-accent-cyan bg-white/5 border border-white/10 px-2.5 py-1 rounded-md self-start">
          {period}
        </span>
      </div>

      {/* Summary */}
      <p className="text-sm text-foreground/75 leading-relaxed mb-4">{description}</p>

      {/* Highlights */}
      {highlights && highlights.length > 0 && (
        <ul className="space-y-1.5 mb-6 text-xs text-foreground/70 list-disc list-inside">
          {highlights.map((point, idx) => (
            <li key={idx} className="leading-relaxed">
              <span className="text-foreground/80">{point}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Skills List */}
      {skills && skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
          {skills.map((skill, idx) => (
            <span key={idx} className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-foreground/80">
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}