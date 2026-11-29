import { playPortfolioSfx } from "@/lib/sound";

export const MENU_ITEMS = [
  { id: "profile", label: "Profile", shortLabel: "Home" },
  { id: "projects", label: "Projects", shortLabel: "Projects" },
  { id: "experience", label: "Experience", shortLabel: "Exp." },
  { id: "skills", label: "Skills", shortLabel: "Skills" },
  { id: "awards", label: "Awards", shortLabel: "Awards" },
  { id: "contact", label: "Contact", shortLabel: "Contact" },
] as const;

export type PortfolioScreen = (typeof MENU_ITEMS)[number]["id"];

type NavbarProps = {
  activeScreen: PortfolioScreen;
  onNavigate: (screen: PortfolioScreen) => void;
};

function MenuCharacter({ activeIndex }: { activeIndex: number }) {
  return (
    <div
      aria-hidden="true"
      className="p5-character-step pointer-events-none absolute right-[-0.5rem] top-[20%] z-10 hidden h-[76%] w-[72%] items-end justify-center transition-transform duration-500 ease-out lg:flex"
      style={{
        transform: `translateY(${activeIndex * 0.65}rem) rotate(${activeIndex % 2 ? 1 : -1}deg)`,
      }}
    >
      <svg
        viewBox="0 0 280 520"
        key={activeIndex}
        className="p5-character-snap h-full w-full overflow-visible"
        role="img"
        aria-label="Ilustrasi karakter orisinal"
      >
        <path
          d="M136 22c-35 0-58 24-61 66l8 48 32 17 61-19 18-41-15-46c-8-17-21-25-43-25Z"
          fill="#09090b"
          stroke="#fff"
          strokeWidth="5"
        />
        <path
          d="m81 92-22-28-9 44 24 31 22-13-7-28Zm91-59 35 14 21 37-20 33-28-20 8-29-24-19Z"
          fill="#09090b"
        />
        <path
          d="M106 100c14-18 46-24 67-8l3 34-17 33-39-5-17-26z"
          fill="#f4f4f5"
        />
        <path d="m112 126 22-7-7 11-17 4zm43-7 21 4-5 10-19-3z" fill="#dc2626" />
        <path
          d="m111 150-37 18-20 47 29 26 38-23 23 19 34-26-4-46-27-18-15 17-17-1z"
          fill="#09090b"
          stroke="#f4f4f5"
          strokeWidth="5"
        />
        <path
          d="m93 170-26 8-12 17-22-8-18-1-8-7 24-2-12-8 4-7 24 11 18 2 13-16z"
          fill="#fff"
          stroke="#09090b"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
        <path d="m65 178 16-8 9 10-8 18-17-4z" fill="#dc2626" />
        <path
          d="m105 210-13 57 16 21 13-46 12 55h20l-5-67 16-33-29-13z"
          fill="#f4f4f5"
          stroke="#09090b"
          strokeWidth="5"
        />
        <path d="m120 286-12 67 22 5 10-61-4-11zm38-2 12 65 21-4-10-68z" fill="#09090b" />
        <path d="m108 350 22 2 4 12-36 1zm50 1 22-4 9 12-34 7z" fill="#dc2626" />
        <path
          d="m115 153 20 24 18-27 13 14-9 31-23 18-26-20 5-24z"
          fill="#dc2626"
        />
        <path d="m136 176 9 17-10 42-9-39z" fill="#fff" />
      </svg>
    </div>
  );
}

export default function Navbar({ activeScreen, onNavigate }: NavbarProps) {
  const activeIndex = MENU_ITEMS.findIndex((item) => item.id === activeScreen);

  return (
    <aside className="sticky top-0 z-20 isolate border-b border-white/15 bg-[#09090b] px-4 pb-3 pt-4 sm:px-7 lg:h-svh lg:overflow-hidden lg:border-b-0 lg:px-9 lg:pb-8 lg:pt-7">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-[#c90019] lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-[#09090b] lg:block [clip-path:polygon(64%_0,100%_0,100%_100%,31%_100%)]"
      />
      <div
        aria-hidden="true"
        className="p5-halftone pointer-events-none absolute inset-0 -z-10 hidden opacity-40 lg:block"
      />

      <a
        href="#active-screen"
        onClick={(event) => {
          event.preventDefault();
          playPortfolioSfx("navigation");
          onNavigate("profile");
        }}
        className="group relative z-20 flex w-fit cursor-pointer items-center gap-3"
      >
        <span className="flex size-11 items-center justify-center bg-white text-xl font-black italic text-black transition-transform duration-150 group-hover:-rotate-6">
          A
        </span>
        <span className="text-xl font-black uppercase italic tracking-[0.12em] text-white">
          AXYL<span className="text-black">.</span>
        </span>
      </a>

      <div className="relative z-20 mt-4 flex items-center justify-between font-mono text-[9px] font-black uppercase tracking-[0.18em] text-zinc-500 lg:mt-12 lg:max-w-[18rem] lg:text-[10px] lg:text-white/70">
        <span>Pause Menu</span>
        <span className="text-red-500 lg:text-white">Select</span>
      </div>

      <MenuCharacter activeIndex={activeIndex} />

      <nav
        aria-label="Menu portofolio"
        className="relative z-20 mt-10 lg:mt-5 lg:max-w-[22rem]"
      >
        <div className="relative grid grid-cols-6 lg:block">
          <div
            aria-hidden="true"
            className="p5-nav-marker-track pointer-events-none absolute left-0 top-[-2.8rem] z-10 flex w-1/6 justify-center transition-transform duration-450 ease-out lg:hidden"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          >
            <svg
              key={activeIndex}
              viewBox="0 0 64 96"
              className="p5-mobile-marker h-10 w-7 drop-shadow-[2px_2px_0_#dc2626]"
            >
              <path
                d="M22 8 34 3l14 7 6 13-7 12 6 11 8 9-4 18-11-7-2 26H20l-3-26L6 74 2 58l10-12 8-11-8-12z"
                fill="#fff"
              />
              <path d="m22 8 12-5-3 15-12 7-5-7zm12-5 14 7 6 13-11 5-12-10z" fill="#09090b" />
              <path d="m17 26 10 3-5 5-10-3zm27-7 10 4-6 7-8-4z" fill="#dc2626" />
            </svg>
          </div>

          {MENU_ITEMS.map((item, index) => {
            const isActive = item.id === activeScreen;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  playPortfolioSfx("navigation");
                  onNavigate(item.id);
                }}
                className={`p5-smooth p5-desktop-menu-item group relative flex h-12 cursor-pointer flex-col items-center justify-center gap-0.5 border-t border-white/10 px-1 text-[9px] font-black uppercase tracking-[0.04em] transition duration-200 focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-white lg:h-[4.25rem] lg:flex-row lg:justify-between lg:gap-2 lg:border-t-0 lg:px-4 lg:text-lg lg:italic lg:tracking-[0.08em] ${
                  isActive
                    ? "p5-menu-selected bg-red-600 text-white shadow-[5px_5px_0_#fff] lg:translate-x-2 lg:bg-white lg:text-black lg:shadow-[8px_0_0_#09090b]"
                    : "text-zinc-400 hover:bg-white hover:text-black lg:text-white/80"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`hidden font-mono text-xs lg:inline ${
                      isActive ? "text-red-600" : "text-white/60"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className="sm:hidden lg:inline">{item.shortLabel}</span>
                  <span className="hidden sm:inline lg:hidden">
                    {item.label === "Experience" ? "Exp." : item.shortLabel}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`hidden text-2xl transition-transform duration-150 lg:inline ${
                    isActive
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  ›
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="relative z-20 mt-8 hidden border-t border-white/20 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/60 lg:block lg:max-w-[18rem]">
        <p>Click a menu item</p>
        <p className="mt-1 text-white">to change screen</p>
      </div>
    </aside>
  );
}
