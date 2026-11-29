"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BookOpenCheck,
  ChevronDown,
  Code2,
  Columns3,
  ExternalLink,
  Factory,
  Gamepad2,
  Shirt,
  type LucideIcon,
} from "lucide-react";
import type {
  GitHubPortfolioState,
  GitHubRepository,
} from "@/lib/github";
import { playPortfolioSfx } from "@/lib/sound";

type ProjectsSectionProps = {
  githubState: GitHubPortfolioState;
  onRetry: () => void;
};

type FeaturedProject = {
  title: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
};

const featuredProjects: Record<string, FeaturedProject> = {
  perpustakaan: {
    title: "Aplikasi Perpustakaan",
    description:
      "Aplikasi perpustakaan untuk mengelola buku, anggota, serta proses peminjaman dan pengembalian.",
    highlights: [
      "CRUD data buku dan pengguna.",
      "Login dan registrasi anggota.",
      "Peminjaman, pengembalian, dan ulasan buku.",
    ],
    icon: BookOpenCheck,
  },
  pabrik_chan: {
    title: "Factorynize",
    description:
      "Aplikasi web manajemen pabrik untuk membantu pengelolaan produk, gudang, stok, dan transaksi.",
    highlights: [
      "Mengelola produk dan stok dari beberapa gudang.",
      "Mencatat transaksi penjualan dengan penyesuaian stok otomatis.",
      "Menyediakan laporan transaksi dan akses berbeda untuk admin serta owner.",
      "Kontribusi: Backend Developer.",
    ],
    icon: Factory,
  },
  kanboard: {
    title: "Kanboard",
    description: "Website manajemen proyek berbasis Kanban.",
    highlights: [
      "Repositori mendeskripsikannya sebagai website Kanban project management.",
    ],
    icon: Columns3,
  },
  "project-laundry-kel3": {
    title: "Aplikasi Laundry",
    description:
      "Aplikasi kelompok untuk mendukung pencatatan transaksi dan pengelolaan data laundry.",
    highlights: [
      "Manajemen data pelanggan.",
      "Pencatatan transaksi laundry.",
      "Laporan keuangan sederhana.",
    ],
    icon: Shirt,
  },
  "webinar-game": {
    title: "Knight's Tale: Dragon Rescue",
    description:
      "Game platformer aksi 2D tentang ksatria yang melawan naga melewati tiga stage untuk menyelamatkan sang putri.",
    highlights: [
      "Platformer aksi 2D dengan tiga stage.",
      "Repositori dibuat sebagai hasil webinar pembuatan game menggunakan AI Studio.",
    ],
    icon: Gamepad2,
  },
};

function getProjectTitle(repository: GitHubRepository): string {
  return featuredProjects[repository.name]?.title ?? repository.name;
}

function getProjectDescription(repository: GitHubRepository): string {
  return (
    repository.description ??
    featuredProjects[repository.name]?.description ??
    "Deskripsi belum tersedia di GitHub."
  );
}

function ProjectCard({
  repository,
  index,
  isOpen,
  onToggle,
}: {
  repository: GitHubRepository;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const project = featuredProjects[repository.name];
  const title = getProjectTitle(repository);
  const description = getProjectDescription(repository);
  const Icon = project?.icon ?? Code2;
  const detailsId = `project-details-${repository.id}`;
  const technologies = [
    ...new Set([repository.language, ...repository.topics].filter(Boolean)),
  ].slice(0, 5);

  return (
    <article
      className={`p5-cut p5-card-motion p5-reveal group relative flex min-h-64 flex-col justify-between overflow-hidden bg-white p-5 text-black transition duration-200 hover:-translate-y-1 hover:shadow-[7px_7px_0_#dc2626] sm:min-h-72 sm:p-6 ${
        isOpen ? "shadow-[7px_7px_0_#dc2626]" : ""
      }`}
      style={{ animationDelay: `${index * 24}ms` }}
    >
      <div className="p5-halftone pointer-events-none absolute inset-y-0 right-0 w-2/5 opacity-30 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <div className="relative flex items-start justify-between gap-4">
        <span className="max-w-[80%] bg-red-600 px-2 py-1 font-mono text-[9px] font-black uppercase text-white">
          {repository.archived
            ? "Archived"
            : repository.language ?? "GitHub Repository"}
        </span>
        <span className="font-mono text-4xl font-black italic text-red-600/25">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={detailsId}
        aria-label={`${isOpen ? "Tutup" : "Buka"} detail ${title}`}
        onClick={() => {
          playPortfolioSfx("action");
          onToggle();
        }}
        className="relative mt-8 flex w-full cursor-pointer items-start gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
      >
        <Icon
          aria-hidden="true"
          className="mt-0.5 size-6 shrink-0 text-red-600"
        />
        <span className="min-w-0 flex-1">
          <span className="block max-w-sm text-xl font-black uppercase leading-tight sm:text-2xl">
            {title}
          </span>
          <span className="mt-2 block max-w-md text-xs leading-5 text-zinc-700 sm:text-sm sm:leading-6">
            {description}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`mt-1 size-5 shrink-0 text-red-600 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={detailsId}
        hidden={!isOpen}
        className={`relative mt-5 border-t border-black/15 pt-4 ${
          isOpen ? "p5-project-drop" : ""
        }`}
      >
        <p className="font-mono text-[9px] font-black uppercase tracking-[0.18em] text-red-700">
          GitHub / Repository data
        </p>
        {project && project.highlights.length > 0 && (
          <ul className="mt-2 space-y-1.5 text-xs leading-5 text-zinc-800 sm:text-sm">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-red-600"
                />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-600">
          <span>{repository.stars} Stars</span>
          <span>{repository.forks} Forks</span>
          <span>Updated {repository.updatedAt.slice(0, 10)}</span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <ul
            aria-label={`Teknologi ${title}`}
            className="flex flex-wrap gap-2"
          >
            {technologies.map((technology) => (
              <li
                key={technology}
                className="border border-black/20 px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-red-700"
              >
                {technology}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {repository.homepage && (
              <a
                href={repository.homepage}
                target="_blank"
                rel="noreferrer"
                onClick={() => playPortfolioSfx("action")}
                className="inline-flex min-h-10 items-center gap-2 border border-black/20 px-3 text-[10px] font-black uppercase tracking-wider text-black transition duration-150 hover:-translate-y-0.5 hover:border-red-600 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                Demo
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            )}
            <a
              href={repository.htmlUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => playPortfolioSfx("action")}
              className="group/link inline-flex min-h-10 items-center gap-2 bg-[#09090b] px-3 text-[10px] font-black uppercase tracking-wider text-white transition duration-150 hover:-translate-y-0.5 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              GitHub Repository
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-red-600 transition-transform duration-200 group-hover:scale-x-100" />
    </article>
  );
}

function GitHubError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="p5-cut border border-red-600/60 bg-[#111113] p-5 sm:p-7">
      <p className="font-mono text-xs font-black uppercase tracking-[0.18em] text-red-500">
        GitHub / Connection Error
      </p>
      <p className="mt-3 text-sm text-zinc-300">{message}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            playPortfolioSfx("action");
            onRetry();
          }}
          className="p5-cut min-h-10 bg-red-600 px-4 font-mono text-[10px] font-black uppercase tracking-wider text-white hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Retry
        </button>
        <a
          href="https://github.com/3cvvh?tab=repositories"
          target="_blank"
          rel="noreferrer"
          onClick={() => playPortfolioSfx("action")}
          className="inline-flex min-h-10 items-center gap-2 border border-white/30 px-4 font-mono text-[10px] font-black uppercase tracking-wider text-white hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        >
          Open GitHub
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </div>
  );
}

export default function ProjectsSection({
  githubState,
  onRetry,
}: ProjectsSectionProps) {
  const [openProject, setOpenProject] = useState<number | null>(null);
  const repositories =
    githubState.status === "ready"
      ? githubState.data.repositories
      : [];

  return (
    <div>
      <div className="p5-reveal mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-4 font-mono text-xs font-black uppercase tracking-[0.2em] text-red-500">
            02 / Showcase
          </p>
          <h1 className="text-5xl font-black uppercase italic tracking-[-0.06em] sm:text-7xl">
            Projects<span className="text-red-600">.</span>
          </h1>
        </div>
        <span className="bg-white px-3 py-2 font-mono text-[10px] font-black uppercase tracking-wider text-black">
          {githubState.status === "ready"
            ? `${repositories.length} Entries`
            : githubState.status === "loading"
              ? "Syncing..."
              : "GitHub Offline"}
        </span>
      </div>

      {githubState.status === "error" ? (
        <GitHubError message={githubState.message} onRetry={onRetry} />
      ) : githubState.status === "loading" ? (
        <div
          aria-live="polite"
          className="p5-cut border border-white/15 bg-[#111113] px-5 py-8 font-mono text-xs font-bold uppercase tracking-wider text-zinc-400"
        >
          Fetching public repositories from GitHub...
        </div>
      ) : repositories.length === 0 ? (
        <div className="p5-cut border border-white/15 bg-[#111113] px-5 py-8 text-sm text-zinc-300">
          Tidak ada repositori publik yang ditemukan.
        </div>
      ) : (
        <div className="grid gap-3 xl:grid-cols-2">
          {repositories.map((repository, index) => (
            <ProjectCard
              key={repository.id}
              repository={repository}
              index={index}
              isOpen={openProject === repository.id}
              onToggle={() =>
                setOpenProject((open) =>
                  open === repository.id ? null : repository.id,
                )
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
