import { Braces, Database, Lightbulb, UsersRound } from "lucide-react";

const categories = [
  {
    title: "Web Development",
    icon: Braces,
    skills: ["HTML", "CSS", "JavaScript","apalah"],
  },
  {
    title: "Backend & Database",
    icon: Database,
    skills: ["PHP", "Laravel", "MySQL"],
  },
  {
    title: "Foundations",
    icon: Lightbulb,
    skills: ["Computational Thinking", "Web Development Fundamental"],
  },
  {
    title: "Other",
    icon: UsersRound,
    skills: ["Internet of Things", "Kolaborasi Tim"],
  },
];

export default function SkillsSection() {
  return (
    <div>
      <div className="p5-reveal mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-4 font-mono text-xs font-black uppercase tracking-[0.2em] text-red-500">
            04 / Loadout
          </p>
          <h1 className="text-5xl font-black uppercase italic tracking-[-0.06em] sm:text-7xl">
            Skills<span className="text-red-600">.</span>
          </h1>
        </div>
        <p className="max-w-xs border-l-4 border-red-600 pl-4 text-xs leading-6 text-zinc-400">
          Keahlian dari pengalaman web development, Laravel, dan bootcamp IoT.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {categories.map(({ title, icon: Icon, skills }, index) => (
          <article
            key={title}
            className="p5-cut p5-card-motion p5-reveal group relative min-h-40 border border-white/20 bg-[#111113] p-5 transition duration-200 hover:-translate-y-1 hover:border-red-600 hover:bg-white hover:text-black sm:p-6"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="flex items-center justify-between">
              <Icon
                aria-hidden="true"
                className="size-6 text-red-500 transition-colors duration-150 group-hover:text-black"
              />
              <span className="font-mono text-xs font-black text-zinc-600 group-hover:text-red-600">
                0{index + 1}
              </span>
            </div>
            <h2 className="mt-5 text-sm font-black uppercase">{title}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="border border-white/20 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-300 transition-colors duration-150 group-hover:border-black/20 group-hover:text-zinc-800"
                >
                  {skill}
                </li>
              ))}
            </ul>
            <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-red-600 transition-transform duration-200 group-hover:scale-x-100" />
          </article>
        ))}
      </div>
    </div>
  );
}
