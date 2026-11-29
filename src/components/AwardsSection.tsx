import { Award, BadgeCheck, BookOpenCheck, Trophy } from "lucide-react";

const achievements = [
  {
    type: "Penghargaan · 2026",
    title: "Juara Harapan 1",
    subtitle: "LKS SMK Tingkat Kabupaten · Web Technology",
    detail:
      "Membangun LMS(learning management System) berbasis web dari nol dengan antarmuka dinamis dan manajemen database efisien menggunakan Laravel dan MySQL.",
    icon: Trophy,
  },
  {
    type: "Beasiswa · 2026",
    title: "Beasiswa Vokasi",
    subtitle: "Telkom University",
    detail: "Penerima beasiswa Unggulan vokasi telkom university",
    icon: Award,
  },
  {
    type: "Sertifikasi · Jan 2025",
    title: "Telkom Bootcamp Internet of Things",
    subtitle: "Diselenggarakan dengan pengawasan dan standar IEEE",
    detail: "",
    icon: BadgeCheck,
  },
  {
    type: "Sertifikasi · 2024",
    title: "SMK Coding 2024",
    subtitle: "Web Development Fundamental",
    detail:
      "Computational Thinking dan dasar pemrograman web menggunakan HTML, CSS, JavaScript, dan PHP.",
    icon: BookOpenCheck,
  },
  {
    type: "Sertifikasi",
    title: "Junior Programmer",
    subtitle: "Assessment sertifikasi oleh Kahf",
    detail:
      "Evaluasi dan pengakuan kompetensi dasar programming sebagai landasan di bidang teknologi informasi.",
    icon: BadgeCheck,
  },
];

export default function AwardsSection() {
  return (
    <div>
      <div className="p5-reveal mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-4 font-mono text-xs font-black uppercase tracking-[0.2em] text-red-500">
            05 / Achievements
          </p>
          <h1 className="text-5xl font-black uppercase italic tracking-[-0.06em] sm:text-7xl">
            Awards<span className="text-red-600">.</span>
          </h1>
        </div>
        <span className="bg-red-600 px-3 py-2 font-mono text-[10px] font-black uppercase tracking-wider text-white">
          05 Records
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {achievements.map(({ type, title, subtitle, detail, icon: Icon }, index) => (
          <article
            key={title}
            className={`p5-cut p5-card-motion p5-reveal group relative flex min-h-40 flex-col justify-between overflow-hidden p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_#dc2626] ${
              index === 0
                ? "bg-red-600 text-white sm:col-span-2"
                : "bg-white text-black"
            }`}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p
                  className={`font-mono text-[9px] font-black uppercase tracking-wider ${
                    index === 0 ? "text-white/70" : "text-red-600"
                  }`}
                >
                  {type}
                </p>
                <h2 className="mt-2 text-lg font-black uppercase leading-tight sm:text-xl">
                  {title}
                </h2>
                <p
                  className={`mt-1 text-xs font-semibold ${
                    index === 0 ? "text-white/85" : "text-zinc-700"
                  }`}
                >
                  {subtitle}
                </p>
              </div>
              <Icon
                aria-hidden="true"
                className={`size-6 shrink-0 ${
                  index === 0 ? "text-white" : "text-red-600"
                }`}
              />
            </div>
            {detail ? (
              <p
                className={`relative mt-4 max-w-2xl border-l-2 pl-3 text-xs leading-5 ${
                  index === 0
                    ? "border-white/60 text-white/85"
                    : "border-red-600 text-zinc-700"
                }`}
              >
                {detail}
              </p>
            ) : null}
            <div
              className={`absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                index === 0 ? "bg-white" : "bg-red-600"
              }`}
            />
          </article>
        ))}
      </div>
    </div>
  );
}
