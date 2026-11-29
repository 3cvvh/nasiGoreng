import {
  ArrowDownRight,
  ArrowUpRight,
  GitBranch,
  MapPin,
} from "lucide-react";
import type { PortfolioScreen } from "@/components/Navbar";
import type { GitHubPortfolioState } from "@/lib/github";
import { playPortfolioSfx } from "@/lib/sound";

type HeroProps = {
  githubState: GitHubPortfolioState;
  onNavigate: (screen: PortfolioScreen) => void;
  onRetry: () => void;
};

export default function Hero({
  githubState,
  onNavigate,
  onRetry,
}: HeroProps) {
  const githubStats = [
    {
      label: "Public Repos",
      value:
        githubState.status === "ready"
          ? githubState.data.profile.publicRepos
          : "--",
    },
    {
      label: "Stars",
      value:
        githubState.status === "ready" ? githubState.data.stats.stars : "--",
    },
    {
      label: "Followers",
      value:
        githubState.status === "ready"
          ? githubState.data.profile.followers
          : "--",
    },
    {
      label: "Following",
      value:
        githubState.status === "ready"
          ? githubState.data.profile.following
          : "--",
    },
  ];

  return (
    <div className="grid items-center gap-8 xl:grid-cols-[1fr_0.82fr]">
      <div className="p5-reveal">
        <p className="mb-5 inline-flex -skew-x-6 bg-red-600 px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-white">
          <span className="skew-x-6">01 / Profile</span>
        </p>
        <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-zinc-400">
          Muhammad Aqil Fatahilah
        </p>
        <h1 className="text-[clamp(3.2rem,8vw,7.5rem)] font-black uppercase italic leading-[0.78] tracking-[-0.09em]">
          Axyl<span className="text-red-600">.</span>
        </h1>
        <div className="mt-7 inline-block -skew-x-6 bg-white px-4 py-2 text-black sm:px-6 sm:py-3">
          <p className="skew-x-6 text-lg font-black uppercase tracking-tight sm:text-2xl">
            Web &amp; Software Developer
          </p>
        </div>
        <p className="mt-6 max-w-lg border-l-4 border-red-600 pl-4 text-sm leading-7 text-zinc-300 sm:text-base sm:leading-8">
          Mahasiswa Telkom University dengan minat mendalam di bidang teknologi,
          khususnya web dan software development. Berpengalaman membangun sistem
          informasi berbasis web secara end-to-end menggunakan Laravel sejak
          SMK, serta aktif berkolaborasi dalam tim IT.
        </p>
        <p className="mt-4 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
          <MapPin aria-hidden="true" className="size-3.5 text-red-500" />
          Bandung, Jawa Barat, Indonesia
        </p>

        <div className="p5-reveal mt-8 flex flex-wrap gap-3 [animation-delay:90ms]">
          <button
            type="button"
            onClick={() => {
              playPortfolioSfx("action");
              onNavigate("projects");
            }}
            className="p5-cut p5-hover group inline-flex min-h-11 cursor-pointer items-center gap-3 bg-red-600 px-5 text-xs font-black uppercase tracking-wider text-white transition duration-150 hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Projects
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-150 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
          <button
            type="button"
            onClick={() => {
              playPortfolioSfx("action");
              onNavigate("contact");
            }}
            className="p5-cut inline-flex min-h-11 cursor-pointer items-center gap-3 border border-white/40 px-5 text-xs font-black uppercase tracking-wider text-white transition duration-150 hover:border-white hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
          >
            Contact
            <ArrowDownRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="p5-reveal relative mx-auto aspect-[0.93] w-full max-w-[25rem] xl:ml-auto [animation-delay:120ms]"
      >
        <div className="p5-slice absolute inset-4 rotate-[-6deg] bg-red-600 [clip-path:polygon(13%_0,100%_7%,88%_100%,0_89%)]" />
        <div className="p5-halftone absolute inset-0 opacity-50 [clip-path:polygon(13%_0,100%_7%,88%_100%,0_89%)]" />
        <div className="absolute inset-9 rotate-[5deg] border-[10px] border-white [clip-path:polygon(0_0,100%_8%,88%_100%,8%_90%)]" />
        <div className="p5-profile-emblem absolute inset-[18%] flex rotate-[-4deg] items-center justify-center bg-[#09090b] [clip-path:polygon(12%_0,100%_0,88%_100%,0_88%)]">
          <span className="select-none text-[clamp(7rem,20vw,12rem)] font-black italic leading-none tracking-[-0.16em] text-white">
            A<span className="text-red-600">!</span>
          </span>
        </div>
        <span className="absolute bottom-7 right-0 rotate-[-6deg] bg-white px-3 py-2 font-mono text-[10px] font-black tracking-[0.16em] text-black">
          WEB / SOFTWARE
        </span>
        <span className="absolute left-0 top-10 rotate-[-8deg] bg-[#09090b] px-3 py-2 font-mono text-xs font-black text-red-500">
          PROFILE
        </span>
      </div>

      <section
        aria-label="Statistik GitHub"
        className="p5-cut p5-reveal col-span-full mt-1 overflow-hidden border border-white/15 bg-[#111113] [animation-delay:180ms]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-red-600 px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-white sm:text-xs">
            <GitBranch aria-hidden="true" className="size-4" />
            <span>GitHub / Phantom Profile</span>
          </div>
          {githubState.status === "ready" ? (
            <a
              href={githubState.data.profile.htmlUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => playPortfolioSfx("action")}
              className="inline-flex items-center gap-1 font-mono text-[9px] font-black uppercase tracking-wider text-white transition hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[10px]"
            >
              @{githubState.data.profile.username}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          ) : (
            <span className="font-mono text-[9px] font-black uppercase tracking-wider text-white/75">
              {githubState.status === "loading" ? "Syncing..." : "Offline"}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-4 sm:divide-y-0">
          {githubStats.map(({ label, value }) => (
            <div key={label} className="min-w-0 px-4 py-3 sm:py-4">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-500">
                {label}
              </p>
              <p className="mt-1 text-3xl font-black italic leading-none tracking-tight text-white sm:text-4xl">
                {value}
              </p>
            </div>
          ))}
        </div>

        {githubState.status === "error" && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
            <p className="text-xs text-zinc-400">{githubState.message}</p>
            <button
              type="button"
              onClick={() => {
                playPortfolioSfx("action");
                onRetry();
              }}
              className="font-mono text-[10px] font-black uppercase tracking-wider text-red-400 underline decoration-red-600 underline-offset-4 hover:text-white"
            >
              Retry
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
