"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import TopNav from "@/components/TopNav";

export default function Home() {
  const router = useRouter();
  const [opened, setOpened] = useState(false);

  const nameLine = useMemo(() => {
    // You can change this later anytime
    return "Jane Doe";
  }, []);

  useEffect(() => {
    if (!opened) return;
    const t = setTimeout(() => router.push("/letter"), 1200);
    return () => clearTimeout(t);
  }, [opened, router]);

  return (
    <main className="min-h-screen">
      <TopNav />

      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 pt-14 text-center">
        <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">
          {nameLine}
        </h1>
        <p className="mt-4 text-base text-white/80 sm:text-lg">
          I made something small... but it might make you smile.
        </p>
        <p className="mt-2 text-sm text-white/65">
          Tap the envelope to open.
        </p>

        <div className="mt-12">
          <button
            onClick={() => setOpened(true)}
            className="group relative h-[220px] w-[320px] rounded-3xl border border-white/15 bg-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur active:scale-[0.995]"
            aria-label="Open envelope"
          >
            {/* Envelope body */}
            <div className="absolute inset-0 rounded-3xl" />

            {/* Bottom pocket */}
            <div className="absolute left-1/2 top-[92px] h-[120px] w-[260px] -translate-x-1/2 rounded-2xl border border-white/15 bg-white/10" />

            {/* Letter (slides up after open) */}
            <div
              className={[
                "absolute left-1/2 top-[78px] h-[140px] w-[230px] -translate-x-1/2 rounded-2xl border border-black/10 bg-[color:var(--paper)] shadow-md",
                opened ? "-translate-y-10 transition-transform duration-700 ease-out" : "transition-transform duration-300",
              ].join(" ")}
            >
              <div className="p-4 text-left">
                <div className="h-2 w-20 rounded bg-black/10" />
                <div className="mt-2 h-2 w-28 rounded bg-black/10" />
                <div className="mt-4 h-2 w-16 rounded bg-black/10" />
              </div>
            </div>

            {/* Flap (rotates open) */}
            <div
              className={[
                "absolute left-1/2 top-[70px] h-[120px] w-[260px] -translate-x-1/2 origin-top rounded-2xl border border-white/15 bg-white/10",
                opened ? "-rotate-180 transition-transform duration-700 ease-out" : "transition-transform duration-300",
              ].join(" ")}
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 65%)",
              }}
            />

            {/* Soft glow */}
            <div className="absolute -inset-6 rounded-[32px] bg-white/5 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </button>

          {opened && (
            <p className="mt-6 text-sm text-white/70">
              Opening...
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
