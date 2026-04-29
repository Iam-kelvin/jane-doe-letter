"use client";

import { useEffect, useMemo, useRef, useState } from "react";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function BackgroundMusicCrossfade({
  tracks,
  crossfadeSec = 4,
}: {
  tracks: string[];
  crossfadeSec?: number;
}) {
  const aRef = useRef<HTMLAudioElement | null>(null);
  const bRef = useRef<HTMLAudioElement | null>(null);

  const [isOn, setIsOn] = useState(false);
  const [idx, setIdx] = useState(0);
  const [active, setActive] = useState<"a" | "b">("a");

  const currentSrc = useMemo(() => tracks[idx] ?? tracks[0], [tracks, idx]);

  const nextIdx = useMemo(() => (idx + 1 >= tracks.length ? 0 : idx + 1), [idx, tracks.length]);
  const nextSrc = useMemo(() => tracks[nextIdx] ?? tracks[0], [tracks, nextIdx]);

  function getActiveAudio() {
    return active === "a" ? aRef.current : bRef.current;
  }
  function getInactiveAudio() {
    return active === "a" ? bRef.current : aRef.current;
  }

  // Load sources
  useEffect(() => {
    const cur = getActiveAudio();
    const nxt = getInactiveAudio();
    if (!cur || !nxt) return;

    cur.src = currentSrc;
    nxt.src = nextSrc;

    cur.loop = false;
    nxt.loop = false;
  }, [currentSrc, nextSrc, active]);

  // Watch time and crossfade near the end
  useEffect(() => {
    if (!isOn) return;

    let raf = 0;
    let fading = false;

    const tick = () => {
      const cur = getActiveAudio();
      const nxt = getInactiveAudio();
      if (!cur || !nxt) return;

      const dur = cur.duration;
      const t = cur.currentTime;

      // Only if metadata loaded and not already crossfading
      if (!fading && Number.isFinite(dur) && dur > 0) {
        const remaining = dur - t;
        if (remaining <= crossfadeSec + 0.15) {
          fading = true;

          // start next
          nxt.currentTime = 0;
          nxt.volume = 0;
          nxt.play().catch(() => {
            // iPhone might block if user never initiated play; but your toggle click does.
          });

          const start = performance.now();
          const fade = (now: number) => {
            const elapsed = (now - start) / 1000;
            const p = clamp(elapsed / crossfadeSec, 0, 1);

            // fade out current, fade in next
            cur.volume = 0.25 * (1 - p);
            nxt.volume = 0.25 * p;

            if (p < 1) {
              requestAnimationFrame(fade);
            } else {
              cur.pause();
              cur.currentTime = 0;
              cur.volume = 0.25;
              setIdx(nextIdx);
              setActive((v) => (v === "a" ? "b" : "a"));
              fading = false;
            }
          };

          requestAnimationFrame(fade);
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isOn, crossfadeSec, nextIdx]);

  // Toggle playback (must be user click for iPhone)
  async function toggle() {
    const cur = getActiveAudio();
    const nxt = getInactiveAudio();
    if (!cur || !nxt) return;

    if (!isOn) {
      cur.src = currentSrc;
      nxt.src = nextSrc;

      cur.volume = 0.25;
      nxt.volume = 0;

      try {
        await cur.play();
        setIsOn(true);
      } catch {
        // If this fails on iPhone, your audio format is likely incompatible.
      }
    } else {
      cur.pause();
      nxt.pause();
      setIsOn(false);
    }
  }

  // Every click starts a different track (jump)
  function jump() {
    const cur = getActiveAudio();
    const nxt = getInactiveAudio();
    if (!cur || !nxt) return;

    const next = Math.floor(Math.random() * tracks.length);
    setIdx(next);

    if (isOn) {
      // hard switch: pause both, restart on active
      cur.pause();
      nxt.pause();
      cur.currentTime = 0;
      nxt.currentTime = 0;

      // after idx updates, effect will set src; play again shortly
      setTimeout(() => {
        const again = getActiveAudio();
        if (!again) return;
        again.volume = 0.25;
        again.play().catch(() => {});
      }, 30);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggle}
        className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/85 hover:bg-white/15"
      >
        {isOn ? "🔊 Music: On" : "🔈 Music: Off"}
      </button>

      <button
        onClick={jump}
        className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs text-white/80 hover:bg-white/15"
        title="Switch track"
      >
        ⏭️
      </button>

      <audio ref={aRef} playsInline preload="metadata" />
      <audio ref={bRef} playsInline preload="metadata" />
    </div>
  );
}
