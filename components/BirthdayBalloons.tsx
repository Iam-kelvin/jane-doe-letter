"use client";

import { useState } from "react";

type Balloon = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
};

type Pop = {
  id: number;
  x: number;
  y: number;
  color: string;
};

const BALLOON_COLORS = [
  "#ff5c8a",
  "#ffd166",
  "#7bdff2",
  "#cdb4db",
  "#95d5b2",
  "#facc15",
  "#60a5fa",
  "#f472b6",
  "#a78bfa",
  "#34d399",
];

const INITIAL_BALLOONS: Balloon[] = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  left: (i * 17) % 90,
  delay: (i * 0.37) % 6,
  duration: 10 + ((i * 1.3) % 8),
  size: 48 + ((i * 11) % 30),
  color: BALLOON_COLORS[i % BALLOON_COLORS.length],
}));

export default function BirthdayBalloons() {
  const [balloons, setBalloons] = useState<Balloon[]>(INITIAL_BALLOONS);
  const [pops, setPops] = useState<Pop[]>([]);
  const [nextPopId, setNextPopId] = useState(1);

  function popBalloon(
    id: number,
    color: string,
    e: React.MouseEvent<HTMLButtonElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    const popId = nextPopId;
    setNextPopId((prev) => prev + 1);

    const pop = {
      id: popId,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      color,
    };

    setPops((prev) => [...prev, pop]);
    setBalloons((prev) => prev.filter((b) => b.id !== id));

    setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== pop.id));
    }, 500);
  }

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        {balloons.map((b) => (
          <button
            key={b.id}
            onClick={(e) => popBalloon(b.id, b.color, e)}
            className="pointer-events-auto absolute top-[-120px] rounded-full"
            style={{
              left: `${b.left}%`,
              width: `${b.size}px`,
              height: `${b.size * 1.25}px`,
              background: b.color,
              animation: `balloonFall ${b.duration}s linear ${b.delay}s infinite`,
              boxShadow: "inset -10px -12px 20px rgba(0,0,0,0.15)",
            }}
            aria-label="Pop balloon"
          >
            <span
              style={{
                position: "absolute",
                bottom: "-20px",
                left: "50%",
                width: "2px",
                height: "28px",
                background: "rgba(255,255,255,0.7)",
                transform: "translateX(-50%)",
              }}
            />
          </button>
        ))}
      </div>

      <div className="pointer-events-none fixed inset-0 z-40">
        {pops.map((p) => (
          <div
            key={p.id}
            className="absolute"
            style={{
              left: p.x,
              top: p.y,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className="pop-burst"
              style={{ "--pop-color": p.color } as React.CSSProperties}
            />
          </div>
        ))}
      </div>
    </>
  );
}
