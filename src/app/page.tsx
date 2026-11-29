"use client";

import { useEffect, useState } from "react";
import AwardsSection from "@/components/AwardsSection";
import AudioControls from "@/components/AudioControls";
import ExperienceSection from "@/components/ExperienceSection";
import FooterContact from "@/components/FooterContact";
import Hero from "@/components/Hero";
import Navbar, {
  MENU_ITEMS,
  type PortfolioScreen,
} from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import type {
  GitHubPortfolioData,
  GitHubPortfolioState,
} from "@/lib/github";

export default function Home() {
  const [activeScreen, setActiveScreen] =
    useState<PortfolioScreen>("profile");
  const [direction, setDirection] = useState(1);
  const [githubState, setGithubState] = useState<GitHubPortfolioState>({
    status: "loading",
  });
  const [githubRefresh, setGithubRefresh] = useState(0);
  const activeIndex = MENU_ITEMS.findIndex(
    (item) => item.id === activeScreen,
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubData() {
      try {
        const response = await fetch("/api/github", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Data GitHub belum dapat dimuat. Coba lagi.");
        }

        const data = (await response.json()) as GitHubPortfolioData;
        setGithubState({ status: "ready", data });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setGithubState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Data GitHub belum dapat dimuat. Coba lagi.",
        });
      }
    }

    void loadGitHubData();

    return () => controller.abort();
  }, [githubRefresh]);

  function retryGitHubData() {
    setGithubState({ status: "loading" });
    setGithubRefresh((refresh) => refresh + 1);
  }

  function navigateTo(screen: PortfolioScreen) {
    const nextIndex = MENU_ITEMS.findIndex((item) => item.id === screen);
    setDirection(nextIndex >= activeIndex ? 1 : -1);
    setActiveScreen(screen);
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  const activeItem = MENU_ITEMS[activeIndex];
  const screenContent = (() => {
    switch (activeScreen) {
      case "profile":
        return (
          <Hero
            githubState={githubState}
            onNavigate={navigateTo}
            onRetry={retryGitHubData}
          />
        );
      case "projects":
        return (
          <ProjectsSection
            githubState={githubState}
            onRetry={retryGitHubData}
          />
        );
      case "experience":
        return <ExperienceSection />;
      case "skills":
        return <SkillsSection />;
      case "awards":
        return <AwardsSection />;
      case "contact":
        return <FooterContact />;
    }
  })();

  return (
    <div className="min-h-svh bg-[#09090b] text-white lg:grid lg:grid-cols-[minmax(27rem,0.88fr)_minmax(0,1.12fr)]">
      <Navbar activeScreen={activeScreen} onNavigate={navigateTo} />

      <main className="p5-stage relative flex min-h-[calc(100svh-8rem)] min-w-0 flex-col overflow-hidden px-5 pb-5 sm:px-8 lg:min-h-svh lg:px-10 lg:pb-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="p5-halftone absolute -right-20 top-0 size-80 opacity-40 [mask-image:linear-gradient(to_bottom_left,black,transparent_72%)]" />
          <div className="p5-ambient-slash absolute -right-32 top-28 h-[30rem] w-20 bg-red-600/90" />
          <div className="absolute bottom-0 left-0 h-px w-full bg-white/15" />
        </div>

        <header className="relative z-10 flex min-h-14 items-center justify-between gap-2 border-b border-white/15 font-mono text-[10px] font-bold uppercase tracking-[0.17em] text-zinc-500 sm:text-xs">
          <span>AXYL / MENU</span>
          <div className="flex items-center gap-2 sm:gap-4">
            <AudioControls />
            <span className="flex items-center gap-1.5 whitespace-nowrap text-white sm:gap-2">
              <span className="text-red-500">0{activeIndex + 1}</span>
              {activeItem.label}
            </span>
          </div>
        </header>

        <section
          key={activeScreen}
          id="active-screen"
          aria-label={`${activeItem.label} screen`}
          aria-live="polite"
          className={`relative z-10 flex flex-1 items-center py-8 sm:py-12 ${
            direction >= 0 ? "p5-enter-forward" : "p5-enter-backward"
          }`}
        >
          <div className="w-full">{screenContent}</div>
        </section>

        <footer className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-600 sm:text-[10px]">
          <span>Navigate / Select</span>
          <span className="text-red-500">Portfolio Menu</span>
        </footer>
      </main>
    </div>
  );
}
