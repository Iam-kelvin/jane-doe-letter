// src/app/letter/page.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import confetti from "canvas-confetti";
import TopNav from "@/components/TopNav";
import BirthdayBalloons from "@/components/BirthdayBalloons";
import genericImages from "@/src/content/generic-images.json";
import { buildLetter } from "@/src/lib/letterGenerator";

type MediaItem = {
  kind?: string;
  url?: string;
};

const images = genericImages as Record<string, string>;
const BIRTHDAY_IMAGE_KEYS = [
  "16.jpg",
  "17.jpg",
  "18.jpg",
  "19.jpg",
  "20.jpg",
  "21.jpg",
  "22.jpg",
  "23.jpg",
  "24.jpg",
  "25.jpg",
  "26.jpg",
  "27.jpg",
  "28.jpg",
  "29.jpg",
  "30.jpg",
  "31.jpg",
  "32.jpg",
  "33.jpg",
];

function useTypewriter(
  text: string,
  baseSpeedMs = 45,
  options?: {
    variance?: number;
    commaPause?: number;
    periodPause?: number;
    newlinePause?: number;
    spacePause?: number;
  }
) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);

  const opts = {
    variance: options?.variance ?? 18,
    commaPause: options?.commaPause ?? 180,
    periodPause: options?.periodPause ?? 320,
    newlinePause: options?.newlinePause ?? 420,
    spacePause: options?.spacePause ?? 10,
  };

  useEffect(() => {
    setOut("");
    setDone(false);

    let i = 0;
    let timeoutId: number | null = null;

    const tick = () => {
      i++;
      setOut(text.slice(0, i));

      if (i >= text.length) {
        setDone(true);
        return;
      }

      const ch = text[i - 1] ?? "";
      let extra = 0;

      if (ch === "," || ch === "-") extra += opts.commaPause;
      if (ch === "." || ch === "!" || ch === "?" || ch === ";") extra += opts.periodPause;
      if (ch === "\n") extra += opts.newlinePause;
      if (ch === " ") extra += opts.spacePause;

      const rand = Math.floor((Math.random() - 0.5) * 2 * opts.variance);
      const delay = Math.max(10, baseSpeedMs + extra + rand);
      timeoutId = window.setTimeout(tick, delay);
    };

    timeoutId = window.setTimeout(tick, baseSpeedMs);

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [
    text,
    baseSpeedMs,
    opts.variance,
    opts.commaPause,
    opts.periodPause,
    opts.newlinePause,
    opts.spacePause,
  ]);

  return { out, done };
}

function getDemoDateFromUrl() {
  if (typeof window === "undefined") return null;

  const occasion = new URLSearchParams(window.location.search).get("occasion");

  if (occasion === "birthday") return new Date("2026-03-22T12:00:00");
  if (occasion === "anniversary") return new Date("2026-03-25T12:00:00");
  if (occasion === "new_month") return new Date("2026-04-01T12:00:00");

  return null;
}

export default function LetterPage() {
  const [speed, setSpeed] = useState(100);
  const [saving, setSaving] = useState(false);
  const paperRef = useRef<HTMLDivElement | null>(null);

  const [letterData, setLetterData] = useState(() => buildLetter(new Date()));
  const birthdayAlbum = useMemo(
    () => BIRTHDAY_IMAGE_KEYS.map((key) => images[key]).filter(Boolean),
    []
  );

  const [birthdayImages, setBirthdayImages] = useState<string[]>([]);
  const [birthdaySlide, setBirthdaySlide] = useState(0);

  useEffect(() => {
    const demoDate = getDemoDateFromUrl();
    if (!demoDate) return;

    setLetterData(buildLetter(demoDate));
  }, []);

  useEffect(() => {
    async function loadBirthdayImages() {
      try {
        const res = await fetch("/api/media?tag=birthday", {
          cache: "no-store",
        });
        const data = await res.json();

        const media = Array.isArray(data.media) ? (data.media as MediaItem[]) : [];
        const urls = media
          .filter((item) => item.kind === "image" && typeof item.url === "string")
          .map((item) => item.url as string);

        setBirthdayImages(urls);
      } catch (error) {
        console.error("Failed to load birthday images", error);
      }
    }

    loadBirthdayImages();
  }, []);

  useEffect(() => {
    const slideCount = birthdayImages.length || birthdayAlbum.length;
    if (letterData.occasion !== "birthday" || slideCount <= 1) return;

    const interval = setInterval(() => {
      setBirthdaySlide((prev) => (prev + 1) % slideCount);
    }, 3000);

    return () => clearInterval(interval);
  }, [letterData.occasion, birthdayAlbum.length, birthdayImages.length]);

  const birthdayBg = birthdayAlbum[birthdaySlide] || birthdayAlbum[0] || null;
  const fullLetterText = `${letterData.greeting}\n\n${letterData.body}\n\n${letterData.closing}`;
  const { out, done } = useTypewriter(fullLetterText, speed);

  function getHeadingClass(occasion: string) {
    switch (occasion) {
      case "birthday":
        return "font-birthday";
      case "anniversary":
        return "font-anniversary";
      case "mothering_sunday":
      case "mothers_day_global":
        return "font-mothersday";
      default:
        return "font-default-letter";
    }
  }

  useEffect(() => {
    const occasion = letterData.occasion;

    if (occasion === "birthday") {
      confetti({ particleCount: 180, spread: 120, origin: { y: 0.6 } });
    }

    if (occasion === "anniversary") {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }

    if (occasion === "new_month") {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    }
  }, [letterData.occasion]);

  useEffect(() => {
    const t = setTimeout(() => {
      paperRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
    return () => clearTimeout(t);
  }, []);

  async function saveCurrentLetter() {
    try {
      setSaving(true);

      const res = await fetch("/api/letters", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: letterData.heading,
          body: fullLetterText,
          occasion: letterData.occasion,
          isFavorite: true,
          isPublished: false,
        }),
      });

      const json = await res.json();

      if (json.ok) {
        alert("Letter saved");
      } else {
        alert(json.error || "Failed to save letter");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to save letter");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="relative min-h-screen">
      <TopNav />
      {letterData.occasion === "birthday" && <BirthdayBalloons />}
      {letterData.occasion === "anniversary" && <BirthdayBalloons />}
      {letterData.occasion === "birthday" && birthdayBg && (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <Image
            src={birthdayBg}
            alt="Birthday background"
            fill
            className="object-cover opacity-40 blur-md scale-110"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[rgba(43,0,16,0.30)]" />
        </div>
      )}

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pb-20 pt-10">
        <div className="w-full text-center">
          <h1 className={`${getHeadingClass(letterData.occasion)} text-3xl text-white sm:text-4xl`}>
            {letterData.heading}
          </h1>
          <p className="mt-2 text-sm text-white/70">
            Rules: read slow... and don&apos;t pretend you&apos;re not smiling.
          </p>
        </div>

        <div
          ref={paperRef}
          className="mt-10 w-full rounded-3xl border border-black/10 bg-[color:var(--paper)] shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-black/10 px-6 py-4">
            <div className="text-left">
              <p className="text-xs text-black/55">To:</p>
              <p className="font-serif text-lg text-black/85">{letterData.toLine}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSpeed(50)}
                className={[
                  "rounded-full border px-3 py-1 text-xs",
                  speed === 50
                    ? "border-black/25 bg-black/5 text-black/80"
                    : "border-black/15 bg-white/50 text-black/60 hover:bg-white/70",
                ].join(" ")}
                aria-label="Fast typing"
              >
                Fast
              </button>
              <button
                onClick={() => setSpeed(100)}
                className={[
                  "rounded-full border px-3 py-1 text-xs",
                  speed === 100
                    ? "border-black/25 bg-black/5 text-black/80"
                    : "border-black/15 bg-white/50 text-black/60 hover:bg-white/70",
                ].join(" ")}
                aria-label="Normal typing"
              >
                Normal
              </button>
            </div>
          </div>

          <div className="px-6 py-7 sm:px-10 sm:py-10">
            <pre className="whitespace-pre-wrap font-[ui-serif] text-[17px] leading-8 text-black/85 sm:text-[18px]">
              {out}
              {!done && <span className="animate-pulse">|</span>}
            </pre>

            <div className="mt-10 text-right">
              <p className="font-serif text-black/65">- With care,</p>
              <p className="mt-1 font-[cursive] text-3xl text-black/70">John Doe</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <div className="flex-shrink-0">
                <button
                  onClick={() => {
                    const audio = document.getElementById("note-audio") as HTMLAudioElement;
                    audio?.play();
                  }}
                  className="rounded-2xl border border-black/15 bg-white/70 px-4 py-2 text-sm text-black/85 shadow-sm hover:bg-white/90"
                >
                  Listen to the soundtrack
                </button>
                <audio id="note-audio" src="/audio/ambient.mp3" />
              </div>

              <div className="ml-auto flex flex-wrap items-center justify-end gap-3">
                <button
                  onClick={saveCurrentLetter}
                  disabled={saving}
                  className="rounded-2xl border border-black/15 bg-white/60 px-4 py-2 text-sm text-black/80 shadow-sm hover:bg-white/80"
                >
                  {saving ? "Saving..." : "Save this letter"}
                </button>

                <Link
                  href="/timeline"
                  className={[
                    "rounded-2xl px-4 py-2 text-sm shadow-sm",
                    done
                      ? "bg-black/85 text-[color:var(--paper)] hover:bg-black"
                      : "pointer-events-none bg-black/30 text-[color:var(--paper)]/70",
                  ].join(" ")}
                  aria-disabled={!done}
                >
                  Walk down memory lane
                </Link>

                <Link
                  href="/open-when"
                  className="rounded-2xl border border-black/15 bg-white/60 px-4 py-2 text-sm text-black/80 shadow-sm hover:bg-white/80"
                >
                  Open when...
                </Link>
              </div>
            </div>
          </div>
        </div>

        {letterData.occasion === "birthday" && birthdayAlbum.length > 0 && (
          <section className="relative z-10 mt-10 w-full max-w-5xl">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
              <div className="mb-4 text-center">
                <h2 className="font-serif text-3xl text-white">Birthday Album</h2>
                <p className="mt-2 text-sm text-white/70">
                  A few birthday memories worth keeping close.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {birthdayAlbum.map((img, idx) => (
                  <a
                    href={img}
                    target="_blank"
                    rel="noreferrer"
                    key={`${img}-${idx}`}
                    className="relative block aspect-square overflow-hidden rounded-2xl border border-white/10"
                  >
                    <Image
                      src={img}
                      alt={`Birthday memory ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, 20vw"
                    />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <p className="mt-8 text-center text-sm text-white/70">
          Are you smiling already? Because you should be.
        </p>
      </div>
    </main>
  );
}
