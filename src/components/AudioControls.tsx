"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Disc3, Volume2, VolumeX } from "lucide-react";
import {
  checkAudioAssets,
  playPortfolioSfx,
  readAudioPreferences,
  saveAudioPreferences,
  startBackgroundMusic,
  subscribeAudioPreferences,
  stopBackgroundMusic,
} from "@/lib/sound";

const getBgmPreference = () => readAudioPreferences().bgmEnabled;
const getSfxPreference = () => readAudioPreferences().sfxEnabled;

export default function AudioControls() {
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const bgmPreference = useSyncExternalStore(
    subscribeAudioPreferences,
    getBgmPreference,
    () => false,
  );
  const sfxEnabled = useSyncExternalStore(
    subscribeAudioPreferences,
    getSfxPreference,
    () => true,
  );

  useEffect(() => {
    let disposed = false;
    let waitingForGesture = false;

    function removeGestureListeners() {
      window.removeEventListener("pointerdown", handleUserGesture);
      window.removeEventListener("keydown", handleUserGesture);
      waitingForGesture = false;
    }

    function listenForGesture() {
      if (waitingForGesture || disposed || !readAudioPreferences().bgmEnabled) {
        return;
      }

      waitingForGesture = true;
      window.addEventListener("pointerdown", handleUserGesture, { once: true });
      window.addEventListener("keydown", handleUserGesture, { once: true });
    }

    async function startFromUserGesture() {
      const started = await startBackgroundMusic();
      if (disposed) return;

      if (started) {
        setBgmPlaying(true);
        setAutoplayBlocked(false);
        removeGestureListeners();
        return;
      }

      setAutoplayBlocked(true);
      listenForGesture();
    }

    function handleUserGesture() {
      removeGestureListeners();
      if (!disposed && readAudioPreferences().bgmEnabled) {
        void startFromUserGesture();
      }
    }

    async function startAutomatically() {
      await checkAudioAssets();
      if (disposed || !readAudioPreferences().bgmEnabled) return;

      const started = await startBackgroundMusic();
      if (disposed) return;

      if (started) {
        setBgmPlaying(true);
        setAutoplayBlocked(false);
        removeGestureListeners();
        return;
      }

      setAutoplayBlocked(true);
      listenForGesture();
    }

    void startAutomatically();

    return () => {
      disposed = true;
      removeGestureListeners();
      stopBackgroundMusic();
    };
  }, []);

  async function toggleBgm() {
    playPortfolioSfx("action");

    if (bgmPlaying) {
      stopBackgroundMusic();
      setBgmPlaying(false);
      setAutoplayBlocked(false);
      saveAudioPreferences({ ...readAudioPreferences(), bgmEnabled: false });
      return;
    }

    const started = await startBackgroundMusic();
    if (!started) {
      setAutoplayBlocked(true);
      return;
    }

    setBgmPlaying(true);
    setAutoplayBlocked(false);
    saveAudioPreferences({ ...readAudioPreferences(), bgmEnabled: true });
  }

  function toggleSfx() {
    const nextEnabled = !sfxEnabled;
    playPortfolioSfx("action", true);
    saveAudioPreferences({
      ...readAudioPreferences(),
      sfxEnabled: nextEnabled,
    });
  }

  const bgmStatus = bgmPlaying
    ? "On"
    : bgmPreference
      ? autoplayBlocked
        ? "Tap to Start"
        : "Auto"
      : "Off";

  return (
    <div
      aria-label="Kontrol audio"
      className="flex shrink-0 items-center gap-1 sm:gap-2"
    >
      <button
        type="button"
        aria-label={
          bgmPlaying
            ? "Matikan musik latar"
            : autoplayBlocked
              ? "Aktifkan musik latar"
              : "Putar musik latar"
        }
        aria-pressed={bgmPlaying}
        title={`${bgmPlaying ? "Matikan" : "Putar"} BGM · ${bgmStatus}`}
        onClick={() => void toggleBgm()}
        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-white/25 px-2 text-[9px] font-black uppercase tracking-wider text-white transition duration-150 hover:border-red-500 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-2.5"
      >
        <Disc3
          aria-hidden="true"
          className={`size-4 text-red-500 ${bgmPlaying ? "p5-record-playing" : ""}`}
        />
        <span className="hidden sm:inline">BGM {bgmStatus}</span>
        <span className="sr-only sm:hidden">BGM {bgmStatus}</span>
      </button>
      <button
        type="button"
        aria-label={sfxEnabled ? "Matikan efek suara" : "Nyalakan efek suara"}
        aria-pressed={sfxEnabled}
        title={`SFX ${sfxEnabled ? "On" : "Off"}`}
        onClick={toggleSfx}
        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-white/25 px-2 text-[9px] font-black uppercase tracking-wider text-white transition duration-150 hover:border-red-500 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-2.5"
      >
        {sfxEnabled ? (
          <Volume2 aria-hidden="true" className="size-4 text-red-500" />
        ) : (
          <VolumeX aria-hidden="true" className="size-4 text-zinc-500" />
        )}
        <span className="hidden sm:inline">SFX {sfxEnabled ? "On" : "Off"}</span>
        <span className="sr-only sm:hidden">
          SFX {sfxEnabled ? "On" : "Off"}
        </span>
      </button>
    </div>
  );
}
