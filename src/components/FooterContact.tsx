import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { playPortfolioSfx } from "@/lib/sound";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/wal-z1/persona3-portfolio",
  },
];

export default function FooterContact() {
  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_0.82fr] xl:items-center">
      <div className="p5-reveal">
        <p className="mb-5 font-mono text-xs font-black uppercase tracking-[0.2em] text-red-500">
          06 / Contact
        </p>
        <h1 className="text-5xl font-black uppercase italic tracking-[-0.06em] sm:text-7xl">
          Contact<span className="text-red-600">.</span>
        </h1>
        <p className="mt-5 max-w-lg border-l-4 border-red-600 pl-4 text-sm leading-7 text-zinc-300">
          Terbuka untuk berkolaborasi dan mengembangkan solusi berbasis web.
        </p>
        <p className="mt-5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          <MapPin aria-hidden="true" className="size-4 text-red-500" />
          Bandung, Jawa Barat, Indonesia
        </p>
      </div>

      <div className="p5-cut p5-card-motion p5-reveal relative overflow-hidden bg-red-600 p-6 sm:p-8 [animation-delay:100ms]">
        <div className="p5-halftone absolute inset-0 opacity-30" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <Mail aria-hidden="true" className="size-8 text-white" />
            <span className="font-mono text-5xl font-black italic text-black/20">
              06
            </span>
          </div>
          <h2 className="mt-8 text-xl font-black uppercase text-white sm:text-2xl">
            Muhammad Aqil Fatahilah
          </h2>
          <a
            href="mailto:ayane9012@gmail.com"
            onClick={() => playPortfolioSfx("action")}
            className="mt-3 inline-block text-sm font-bold text-white underline decoration-white/50 underline-offset-4 transition-colors hover:text-black hover:decoration-black"
          >
            ayane9012@gmail.com
          </a>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href="mailto:ayane9012@gmail.com"
              onClick={() => playPortfolioSfx("action")}
              className="group inline-flex min-h-11 items-center gap-2 bg-[#09090b] px-4 text-xs font-black uppercase text-white transition duration-150 hover:-translate-y-1 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Email
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => playPortfolioSfx("action")}
                className="group inline-flex min-h-11 items-center gap-2 bg-white px-4 text-xs font-black uppercase text-black transition duration-150 hover:-translate-y-1 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {link.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
