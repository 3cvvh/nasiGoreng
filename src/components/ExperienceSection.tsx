import { BriefcaseBusiness, GraduationCap, UsersRound } from "lucide-react";

const experiences = [
  {
    organization: "Inovindo",
    place: "bojongsoang · Kab.Bandung",
    date: "2025",
    role: "Web Developer",
    description:
      "Membuat sebuah website operasional gudang yang menyediakan fitur payment gateway midtrans.",
    icon: BriefcaseBusiness,
  },
  {
    organization: "Organisasi Siswa Intra Sekolah (OSIS)",
    place: "Bandung",
    date: "2024–2025",
    role: "Sekretaris & Divisi Logistik Kepanitiaan",
    description:
      "Mengelola administrasi, persuratan, dan dokumentasi kegiatan pemilihan ketua sekolah, serta mengoordinasikan pengadaan logistik acara internal.",
    icon: UsersRound,
  },
];

const education = [
  {
    school: "Telkom University",
    program: "D3 Rekayasa Perangkat Lunak Aplikasi",
    place: "Bandung, Indonesia",
    date: "Aug 2026 – Present",
  },
  {
    school: "SMK Negeri 7 Baleendah",
    program: "Pengembangan Perangkat Lunak Aplikasi dan Gim",
    place: "Bandung, Indonesia",
    date: "Jul 2023 – Jun 2026",
  },
];

export default function ExperienceSection() {
  return (
    <div>
      <div className="p5-reveal mb-7">
        <p className="mb-4 font-mono text-xs font-black uppercase tracking-[0.2em] text-red-500">
          03 / Journey
        </p>
        <h1 className="text-5xl font-black uppercase italic tracking-[-0.06em] sm:text-7xl">
          Experience<span className="text-red-600">.</span>
        </h1>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-3">
          {experiences.map(({ organization, place, date, role, description, icon: Icon }, index) => (
            <article
              key={organization}
              className="p5-cut p5-card-motion p5-reveal group relative bg-white p-5 text-black transition duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_#dc2626] sm:p-6"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[9px] font-black uppercase tracking-wider text-red-600">
                    {date} / {place}
                  </p>
                  <h2 className="mt-3 text-lg font-black uppercase leading-tight sm:text-xl">
                    {organization}
                  </h2>
                  <p className="mt-1 text-xs font-bold text-zinc-700">{role}</p>
                </div>
                <Icon aria-hidden="true" className="size-6 shrink-0 text-red-600" />
              </div>
              <p className="mt-4 border-l-2 border-red-600 pl-3 text-xs leading-5 text-zinc-700 sm:text-sm sm:leading-6">
                {description}
              </p>
              <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-red-600 transition-transform duration-200 group-hover:scale-x-100" />
            </article>
          ))}
        </div>

        <div className="p5-reveal [animation-delay:120ms]">
          <p className="mb-4 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-red-500">
            Education
          </p>
          <div className="relative ml-2 border-l-2 border-red-600 pl-5">
            {education.map((item, index) => (
              <article
                key={item.school}
                className="p5-reveal relative pb-7 last:pb-0"
                style={{ animationDelay: `${index * 100 + 180}ms` }}
              >
                <span className="absolute -left-[1.72rem] top-1 size-3 rotate-45 border-2 border-red-500 bg-[#09090b]" />
                <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                  {item.date}
                </p>
                <h2 className="mt-1 text-base font-black uppercase text-white sm:text-lg">
                  {item.school}
                </h2>
                <p className="mt-1 text-xs font-semibold text-zinc-300">
                  {item.program}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">
                  {item.place}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-2 border-t border-white/15 pt-4 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            <GraduationCap aria-hidden="true" className="size-4 text-red-500" />
            Education timeline
          </div>
        </div>
      </div>
    </div>
  );
}
