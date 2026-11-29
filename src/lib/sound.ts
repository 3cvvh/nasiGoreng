export type SoundEffect = "navigation" | "action";

export type PortfolioAudioPreferences = {
  bgmEnabled: boolean;
  sfxEnabled: boolean;
};

type AudioAsset = "bgm" | SoundEffect;

const preferenceKey = "axyl-portfolio-audio-v2";
const legacyPreferenceKey = "axyl-portfolio-audio";
const audioAssets: Record<AudioAsset, string> = {
  bgm: "/audio/bgm-loop.mp3",
  navigation: "/sfx/click-nav.mp3",
  action: "/sfx/click-action.mp3",
};
const defaultPreferences: PortfolioAudioPreferences = {
  bgmEnabled: true,
  sfxEnabled: true,
};
const availableAssets: Record<AudioAsset, boolean> = {
  bgm: false,
  navigation: false,
  action: false,
};
const assetNames: readonly AudioAsset[] = ["bgm", "navigation", "action"];
const beatDuration = 0.48;
const chordRoots = [45, 50, 48, 43];
const melody = [
  69,
  null,
  72,
  null,
  76,
  74,
  null,
  72,
  67,
  null,
  69,
  72,
  null,
  76,
  74,
  null,
];

let assetsChecked = false;
let assetCheck: Promise<void> | null = null;
let audioContext: AudioContext | null = null;
let bgmSource: AudioBufferSourceNode | null = null;
let bgmGain: GainNode | null = null;
let bgmTimer: number | null = null;
let bgmStep = 0;
let bgmToken = 0;
let bgmStartPromise: Promise<boolean> | null = null;
let synthBgmPlaying = false;
let lastSfxAt = Number.NEGATIVE_INFINITY;
let cachedPreferences: PortfolioAudioPreferences | null = null;
const preferenceListeners = new Set<() => void>();

function isStorageException(error: unknown) {
  return (
    error instanceof DOMException &&
    (error.name === "SecurityError" || error.name === "QuotaExceededError")
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getStorage() {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage;
  } catch (error) {
    if (isStorageException(error)) return null;
    throw error;
  }
}

function readStoredAudioPreferences(): PortfolioAudioPreferences {
  const storage = getStorage();
  if (!storage) return { ...defaultPreferences };

  let serialized: string | null;
  let migratingPreferences = false;
  try {
    serialized = storage.getItem(preferenceKey);
    if (!serialized) {
      serialized = storage.getItem(legacyPreferenceKey);
      migratingPreferences = serialized !== null;
    }
  } catch (error) {
    if (isStorageException(error)) return { ...defaultPreferences };
    throw error;
  }

  if (!serialized) return { ...defaultPreferences };

  let value: unknown;
  try {
    value = JSON.parse(serialized);
  } catch (error) {
    if (error instanceof SyntaxError) return { ...defaultPreferences };
    throw error;
  }

  if (!isRecord(value)) {
    return { ...defaultPreferences };
  }

  const preferences = {
    bgmEnabled: migratingPreferences
      ? defaultPreferences.bgmEnabled
      : typeof value.bgmEnabled === "boolean"
        ? value.bgmEnabled
        : defaultPreferences.bgmEnabled,
    sfxEnabled:
      typeof value.sfxEnabled === "boolean"
        ? value.sfxEnabled
        : defaultPreferences.sfxEnabled,
  };

  if (migratingPreferences) {
    try {
      storage.setItem(preferenceKey, JSON.stringify(preferences));
    } catch (error) {
      if (!isStorageException(error)) throw error;
    }
  }

  return preferences;
}

export function readAudioPreferences(): PortfolioAudioPreferences {
  if (!cachedPreferences) {
    cachedPreferences = readStoredAudioPreferences();
  }
  return { ...cachedPreferences };
}

export function subscribeAudioPreferences(listener: () => void) {
  preferenceListeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== preferenceKey && event.key !== null) return;
    cachedPreferences = readStoredAudioPreferences();
    preferenceListeners.forEach((notify) => notify());
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    preferenceListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

export function saveAudioPreferences(
  preferences: PortfolioAudioPreferences,
) {
  cachedPreferences = { ...preferences };
  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(preferenceKey, JSON.stringify(preferences));
    } catch (error) {
      if (!isStorageException(error)) throw error;
    }
  }
  preferenceListeners.forEach((listener) => listener());
}

export function checkAudioAssets() {
  if (assetCheck) return assetCheck;

  assetCheck = (async () => {
    try {
      const response = await fetch("/api/audio-assets");
      if (!response.ok) return;

      const value: unknown = await response.json();
      if (isRecord(value)) {
        assetNames.forEach((name) => {
          availableAssets[name] = value[name] === true;
        });
      }
    } catch {
      return;
    } finally {
      assetsChecked = true;
    }
  })();

  return assetCheck;
}

function getAudioContext() {
  if (typeof window === "undefined" || !window.AudioContext) return null;
  if (!audioContext || audioContext.state === "closed") {
    try {
      audioContext = new window.AudioContext();
    } catch {
      return null;
    }
  }
  return audioContext;
}

async function loadAudioAsset(name: AudioAsset, context: AudioContext) {
  try {
    const response = await fetch(audioAssets[name]);
    if (!response.ok) return null;
    return await context.decodeAudioData(await response.arrayBuffer());
  } catch {
    return null;
  }
}

function playTone(
  context: AudioContext,
  destination: AudioNode,
  midiNote: number,
  startAt: number,
  duration: number,
  volume: number,
  wave: OscillatorType,
) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = wave;
  oscillator.frequency.value = 440 * 2 ** ((midiNote - 69) / 12);
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(volume, startAt + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(envelope);
  envelope.connect(destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.03);
}

async function startSynthBgm(token: number) {
  const context = getAudioContext();
  if (!context) return false;

  try {
    if (context.state !== "running") await context.resume();
  } catch {
    return false;
  }

  if (context.state !== "running" || token !== bgmToken) return false;

  let master: GainNode;
  try {
    master = context.createGain();
    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.connect(context.destination);
    master.gain.setTargetAtTime(0.25, context.currentTime, 0.08);
    bgmGain = master;
    synthBgmPlaying = true;
  } catch {
    return false;
  }

  const scheduleBeat = () => {
    if (
      !synthBgmPlaying ||
      token !== bgmToken ||
      context.state !== "running"
    ) {
      return;
    }

    const step = bgmStep % 16;
    const root = chordRoots[Math.floor(step / 4)];
    const at = context.currentTime + 0.035;

    try {
      if (step % 4 === 0) {
        playTone(context, master, root - 12, at, 0.38, 0.22, "triangle");
      }
      if (step % 4 === 2) {
        [root + 12, root + 15, root + 19].forEach((note, index) => {
          playTone(
            context,
            master,
            note,
            at + index * 0.018,
            0.8,
            0.035,
            "sine",
          );
        });
      }

      const melodyNote = melody[step];
      if (melodyNote !== null) {
        playTone(context, master, melodyNote, at, 0.24, 0.055, "triangle");
      }
    } catch {
      stopBackgroundMusic();
      return;
    }

    bgmStep += 1;
    bgmTimer = window.setTimeout(scheduleBeat, beatDuration * 1000);
  };

  scheduleBeat();
  return true;
}

async function startBackgroundMusicNow(token: number) {
  if (typeof window === "undefined") return false;
  if (bgmSource || synthBgmPlaying) return true;

  if (assetsChecked && availableAssets.bgm) {
    const context = getAudioContext();
    if (context) {
      try {
        if (context.state !== "running") await context.resume();
        if (context.state === "running" && token === bgmToken) {
          const buffer = await loadAudioAsset("bgm", context);
          if (buffer && context.state === "running" && token === bgmToken) {
            const source = context.createBufferSource();
            const master = context.createGain();
            source.buffer = buffer;
            source.loop = true;
            master.gain.value = 0.25;
            source.connect(master);
            master.connect(context.destination);
            source.addEventListener(
              "ended",
              () => {
                try {
                  source.disconnect();
                  master.disconnect();
                } catch {
                  return;
                }
                if (bgmSource === source) bgmSource = null;
              },
              { once: true },
            );
            source.start();
            bgmSource = source;
            bgmGain = master;
            return true;
          }
        }
      } catch {
        bgmSource = null;
        bgmGain = null;
      }
    }
  }

  return startSynthBgm(token);
}

export function startBackgroundMusic() {
  if (bgmStartPromise) return bgmStartPromise;

  const token = ++bgmToken;
  const startPromise = startBackgroundMusicNow(token);
  bgmStartPromise = startPromise;
  void startPromise.then(() => {
    if (bgmStartPromise === startPromise) bgmStartPromise = null;
  });
  return startPromise;
}

export function stopBackgroundMusic() {
  bgmToken += 1;
  bgmStartPromise = null;
  if (bgmTimer !== null) {
    window.clearTimeout(bgmTimer);
    bgmTimer = null;
  }

  const context = audioContext;
  const source = bgmSource;
  bgmSource = null;
  if (context && bgmGain && context.state === "running") {
    bgmGain.gain.setTargetAtTime(0.0001, context.currentTime, 0.025);
  }

  if (source) {
    try {
      source.stop(
        context?.state === "running" ? context.currentTime + 0.08 : 0,
      );
    } catch {
      source.onended = null;
    }
  }

  synthBgmPlaying = false;
  bgmGain = null;
}

async function playAssetSfx(effect: SoundEffect) {
  const context = getAudioContext();
  if (!context) return false;

  try {
    if (context.state !== "running") await context.resume();
    if (context.state !== "running") return false;

    const buffer = await loadAudioAsset(effect, context);
    if (!buffer || context.state !== "running") return false;

    const source = context.createBufferSource();
    const master = context.createGain();
    source.buffer = buffer;
    master.gain.value = 0.35;
    source.connect(master);
    master.connect(context.destination);
    source.addEventListener(
      "ended",
      () => {
        source.disconnect();
        master.disconnect();
      },
      { once: true },
    );
    source.start();
    return true;
  } catch {
    return false;
  }
}

function playSynthSfx(effect: SoundEffect) {
  const context = getAudioContext();
  if (!context) return;

  void context
    .resume()
    .then(() => {
      if (context.state !== "running") return;
      const master = context.createGain();
      master.gain.value = 0.35;
      master.connect(context.destination);
      const at = context.currentTime + 0.01;

      if (effect === "navigation") {
        playTone(context, master, 76, at, 0.055, 0.12, "sine");
        playTone(context, master, 83, at + 0.035, 0.07, 0.09, "triangle");
      } else {
        playTone(context, master, 67, at, 0.065, 0.11, "triangle");
        playTone(context, master, 74, at + 0.04, 0.075, 0.09, "sine");
      }
    })
    .catch(() => {});
}

export function playPortfolioSfx(
  effect: SoundEffect,
  force = false,
) {
  if (typeof window === "undefined") return;
  if (!force && !readAudioPreferences().sfxEnabled) return;

  const now = window.performance.now();
  if (now - lastSfxAt < 100) return;
  lastSfxAt = now;

  if (assetsChecked && availableAssets[effect]) {
    void playAssetSfx(effect).then((played) => {
      if (!played) playSynthSfx(effect);
    });
    return;
  }

  playSynthSfx(effect);
}
