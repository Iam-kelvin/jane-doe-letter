"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [on, setOn] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("ambient_on") === "1";
  });

  // play/pause when toggled
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;

    if (on) {
      a.volume = 0.35;
      a.loop = true;
      a.play().catch(() => {
        // browser blocked until user interacts; that's fine
        setOn(false);
      });
      localStorage.setItem("ambient_on", "1");
    } else {
      a.pause();
      localStorage.setItem("ambient_on", "0");
    }
  }, [on]);

  return (
    <>
      <button
        onClick={() => setOn((v) => !v)}
        className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/85 hover:bg-white/15"
        aria-label="Toggle ambient music"
        title="Ambient music"
      >
        {on ? "🔊 Music: On" : "🔈 Music: Off"}
      </button>

      <audio ref={audioRef} src="/ambient.mp3" preload="auto" />
    </>
  );
}
