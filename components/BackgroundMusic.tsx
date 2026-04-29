"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Props = {
  tracks: string[];
  shuffle?: boolean;
  crossfadeSec?: number;
  volume?: number; // 0..1
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function pickDifferentIndex(len: number, current: number) {
  if (len <= 1) return 0;
  let next = current;
  while (next === current) next = Math.floor(Math.random() * len);
  return next;
}

export default function BackgroundMusic({
  tracks,
  shuffle = true,
  crossfadeSec = 4,
  volume = 0.25,
}: Props) {
  const aRef = useRef<HTMLAudioElement | null>(null);
  const bRef = useRef<HTMLAudioElement | null>(null);

  // Which audio element is currently playing
  const activeRef = useRef<"a" | "b">("a");

  // Current track index (what is actually playing)
  const [currentIndex, setCurrentIndex] = useState(0);

  // On/off state
  const [isOn, setIsOn] = useState(false);
  // Used to ensure "turning on" always picks a different track than last time you turned it on
  const lastStartedIndexRef = useRef<number>(-1);

  const getActive = () => (activeRef.current === "a" ? aRef.current : bRef.current);
  const getInactive = () => (activeRef.current === "a" ? bRef.current : aRef.current);

  const nextIndex = useMemo(() => {
    const len = tracks.length;
    if (len === 0) return 0;

    if (!shuffle) {
      return currentIndex + 1 >= len ? 0 : currentIndex + 1;
    }
    return pickDifferentIndex(len, currentIndex);
  }, [tracks.length, shuffle, currentIndex]);

  // Load current track into active element (only when turning ON or first load)
  async function playIndex(index: number) {
    const cur = getActive();
    const nxt = getInactive();
    if (!cur || !nxt || tracks.length === 0) return;

    // Stop/reset inactive
    nxt.pause();
    nxt.currentTime = 0;

    // Load and play on active
    cur.src = tracks[index];
    cur.loop = false;
    cur.volume = volume;
    cur.currentTime = 0;

    try {
      await cur.play();
      setCurrentIndex(index);
      setIsOn(true);
    } catch {
      // iPhone: if format unsupported or not a user gesture, it will fail silently
    }
  }

  // Hard stop (OFF)
  function stopAll() {
    const cur = getActive();
    const nxt = getInactive();
    cur?.pause();
    nxt?.pause();
    if (cur) cur.currentTime = 0;
    if (nxt) nxt.currentTime = 0;
    setIsOn(false);
  }

  // Crossfade into next track (keeps looping forever)
  async function crossfadeTo(index: number) {
    const cur = getActive();
    const nxt = getInactive();
    if (!cur || !nxt || tracks.length === 0) return;

    // Prepare next track on inactive
    nxt.src = tracks[index];
    nxt.loop = false;
    nxt.currentTime = 0;
    nxt.volume = 0;

    try {
      await nxt.play();
    } catch {
      // If can't play next, fallback: just switch without fading
      cur.pause();
      activeRef.current = activeRef.current === "a" ? "b" : "a";
      setCurrentIndex(index);
      return;
    }

    const start = performance.now();
    const fade = (now: number) => {
      const elapsed = (now - start) / 1000;
      const p = clamp(elapsed / crossfadeSec, 0, 1);

      cur.volume = volume * (1 - p);
      nxt.volume = volume * p;

      if (p < 1 && isOn) {
        requestAnimationFrame(fade);
      } else {
        // End fade: stop old, swap active, keep the already-playing audio intact
        cur.pause();
        cur.currentTime = 0;
        cur.volume = volume;

        activeRef.current = activeRef.current === "a" ? "b" : "a";
        setCurrentIndex(index);
      }
    };

    requestAnimationFrame(fade);
  }

  // Monitor current track and trigger crossfade near end
  useEffect(() => {
    if (!isOn) return;

    let raf = 0;
    let isFading = false;

    const tick = () => {
      const cur = getActive();
      if (!cur) return;

      const dur = cur.duration;
      const t = cur.currentTime;

      // If we can read duration, fade near the end
      if (!isFading && Number.isFinite(dur) && dur > 0) {
        const remaining = dur - t;

        if (remaining <= crossfadeSec + 0.15) {
          isFading = true;
          crossfadeTo(nextIndex).finally(() => {
            // allow next fade later
            isFading = false;
          });
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isOn, crossfadeSec, nextIndex, volume]);

  // Fallback: if a track ends (no duration available), still continue to next
  useEffect(() => {
    const cur = getActive();
    if (!cur) return;

    const onEnded = () => {
      if (!isOn) return;
      crossfadeTo(nextIndex);
    };

    cur.addEventListener("ended", onEnded);
    return () => cur.removeEventListener("ended", onEnded);
  }, [isOn, nextIndex]);

  // ✅ SINGLE BUTTON behavior:
  // - If OFF: turn ON and choose a DIFFERENT song than last time you turned it on
  // - If ON: turn OFF
  async function toggle() {
    if (tracks.length === 0) return;

    if (isOn) {
      stopAll();
      return;
    }

    const len = tracks.length;
    let startIdx = 0;

    if (!shuffle) {
      // sequential start: just move forward from currentIndex
      startIdx = currentIndex + 1 >= len ? 0 : currentIndex + 1;
    } else {
      // shuffle start: different from last "ON" start
      const last = lastStartedIndexRef.current;
      startIdx = last === -1 ? Math.floor(Math.random() * len) : pickDifferentIndex(len, last);
    }

    lastStartedIndexRef.current = startIdx;

    // Always start from beginning of chosen track
    await playIndex(startIdx);
  }

  return (
    <button
      onClick={toggle}
      className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/85 hover:bg-white/15"
      title={isOn ? "Tap to turn off" : "Tap to turn on (new track each time)"}
    >
      {isOn ? "🔊 Music: On" : "🔈 Music: Off"}
      <audio ref={aRef} playsInline preload="metadata" />
      <audio ref={bRef} playsInline preload="metadata" />
    </button>
  );
}
