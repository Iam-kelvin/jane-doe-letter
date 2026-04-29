"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TopNav from "@/components/TopNav";
import Reveal from "@/components/Reveal";
import Modal from "@/components/Modal";
import genericImages from "@/src/content/generic-images.json";

const images = genericImages as Record<string, string>;

type Card = {
  id: string;
  title: string;
  subtitle: string;
  note: string;
  image?: string;
  tag: string;
};

export default function OpenWhenPage() {
  const cards: Card[] = useMemo(
    () => [
      {
        id: "main-character",
        tag: "Open When 01",
        title: "…you want to feel like the main character",
        subtitle: "Because you are. Don’t forget it.",
        note:
          "Jane… you have a presence.\n" +
          "The kind that changes the room without asking permission.\n\n" +
          "So if today feels small, I need you to remember this:\n" +
          "You’re not “somebody.” You’re HER.\n\n" +
          "And yes… I’m watching you shine from my corner. 😌",
        image: images["01.jpeg"]
      },
      {
        id: "stressed",
        tag: "Open When 02",
        title: "…you’re stressed",
        subtitle: "Breathe. I got you.",
        note:
          "Pause for me.\n" +
          "Unclench your jaw.\n" +
          "Take one slow breath.\n\n" +
          "You don’t have to carry everything at once.\n" +
          "One step. Then the next.\n\n" +
          "I’m praying peace over your mind tonight.\n" +
          "And if you need me… say the word.",
        image: images["02.jpeg"]
      },
      {
        id: "miss-me",
        tag: "Open When 03",
        title: "…you miss me",
        subtitle: "Same. But behave. 😅",
        note:
          "If you’re reading this, it means you miss me.\n" +
          "And I’m pretending I’m strong… but I miss you too.\n\n" +
          "So here’s the deal:\n" +
          "Send me a message that just says “Jane.”\n" +
          "No context.\n\n" +
          "I’ll know what you mean.\n" +
          "And I’ll handle the rest. 😌",
        image: images["03.jpeg"]
      },
      {
        id: "spicy",
        tag: "Open When 04",
        title: "…you want something slightly spicy",
        subtitle: "Respectfully… you’re trouble.",
        note:
          "This is me trying to be a gentleman.\n\n" +
          "Because if I start saying what I’m really thinking,\n" +
          "you’ll close this page and call me.\n\n" +
          "So I’ll keep it simple:\n" +
          "You’re dangerously attractive.\n" +
          "And I like you a little too much.\n\n" +
          "Now… be good.\n" +
          "Or don’t. 😌",
        image: images["04.jpeg"]
      },
      {
        id: "proud-of-you",
        tag: "Open When 05",
        title: "…you need to remember I’m proud of you",
        subtitle: "Not because you’re perfect. Because you’re you.",
        note:
            "Jane…\n" +
            "I see how you show up.\n" +
            "Even when it’s hard. Even when you’re tired.\n\n" +
            "I’m proud of you.\n" +
            "And I don’t say that lightly.\n\n" +
            "Keep going. I’m clapping for you quietly… and loudly too. 😌",
        image: images["05.jpeg"]
        },
        {
        id: "cant-sleep",
        tag: "Open When 06",
        title: "…you can’t sleep",
        subtitle: "Let your mind rest. I’ll guard the vibe.",
        note:
            "Close your eyes for a second.\n" +
            "Breathe in… hold… breathe out.\n\n" +
            "You’re safe.\n" +
            "Tomorrow can wait.\n\n" +
            "If you want: text me one word — “Jane.”\n" +
            "I’ll understand.",
        image: images["06.jpeg"]
        },
        {
        id: "bad-day",
        tag: "Open When 07",
        title: "…you had a bad day",
        subtitle: "Come here. Let me reset you.",
        note:
            "I’m sorry today tried you.\n\n" +
            "But listen:\n" +
            "One bad day doesn’t get to rewrite who you are.\n\n" +
            "You’re still that girl.\n" +
            "Still blessed.\n" +
            "Still glowing.\n\n" +
            "Let me know if you want comfort… or if you want violence (peacefully). 😅",
        image: images["07.jpeg"]
        },
        {
        id: "missing-you-too",
        tag: "Open When 08",
        title: "…you think I forgot you",
        subtitle: "Never. Relax.",
        note:
            "If you’re wondering whether I’m thinking about you…\n" +
            "Yes.\n\n" +
            "If you’re wondering whether I like you…\n" +
            "Please.\n\n" +
            "I’m just trying to act normal.\n" +
            "And you’re not making it easy. 😌",
        image: images["08.jpeg"]
        },
        {
        id: "prayer",
        tag: "Open When 09",
        title: "…you want something spiritual",
        subtitle: "A small prayer for you.",
        note:
            "God, I thank You for her.\n" +
            "Cover her mind with peace.\n" +
            "Protect her steps.\n" +
            "Bless the work of her hands.\n\n" +
            "Let joy find her easily.\n" +
            "Let love feel safe.\n" +
            "And let our connection be guided with wisdom.\n\n" +
            "Amen. 🤍",
        image: images["09.jpeg"]
        },
        {
        id: "very-slightly-spicy",
        tag: "Open When 10",
        title: "…you want something a tiny bit more spicy",
        subtitle: "Okay… but don’t start what you can’t finish.",
        note:
            "I’m behaving.\n\n" +
            "But if you keep looking the way you look,\n" +
            "and sounding the way you sound,\n" +
            "I might stop pretending.\n\n" +
            "That’s all I’ll say here.\n" +
            "Because this is a public page.\n\n" +
            "Now… go be innocent. 😌",
        image: images["10.jpeg"]
        },
        {
        id: "jealousy",
        tag: "Open When 11",
        title: "…you feel a little jealous",
        subtitle: "Come here. Let’s be honest.",
        note:
            "Okay… real talk.\n\n" +
            "If something (or someone) is making you feel some type of way,\n" +
            "don’t suffer in silence.\n\n" +
            "Just tell me.\n" +
            "Not with drama — with honesty.\n\n" +
            "Because I’m not here to play games with you.\n" +
            "I’m here to choose you… on purpose.\n\n" +
            "Now breathe. You’re good. 😌",
        image: images["11.jpeg"]
        },
        {
        id: "reassurance",
        tag: "Open When 12",
        title: "…you need reassurance",
        subtitle: "Read this slowly.",
        note:
            "I like you.\n" +
            "Not “maybe.” Not “sometimes.”\n\n" +
            "I like your mind.\n" +
            "Your vibe.\n" +
            "The way you move.\n\n" +
            "And I’m not here for temporary.\n" +
            "I’m here to build something that feels safe.\n\n" +
            "So if your thoughts are getting loud…\n" +
            "Let this be louder:\n" +
            "You matter to me. 🤍",
        image: images["12.jpeg"]
        },
        {
        id: "overthinking",
        tag: "Open When 13",
        title: "…you’re overthinking",
        subtitle: "Shhh. Come back to peace.",
        note:
            "Jane… your brain is doing that thing again.\n\n" +
            "Let’s simplify:\n" +
            "1) You’re loved.\n" +
            "2) You’re safe.\n" +
            "3) We’re okay.\n\n" +
            "You don’t need to solve everything tonight.\n" +
            "Just come back to the moment.\n\n" +
            "If you want, text me: “I’m overthinking.”\n" +
            "No explanations. I’ll handle it. 😌",
        image: images["13.jpeg"]
        },
        {
        id: "hungry",
        tag: "Open When 14",
        title: "…you’re hungry",
        subtitle: "This is not love — this is hunger. 😭",
        note:
            "First of all… eat.\n\n" +
            "Because you’re too fine to be walking around angry and starving.\n\n" +
            "So here’s your plan:\n" +
            "Drink water.\n" +
            "Find food.\n" +
            "Then come back and open this again.\n\n" +
            "And if you want to be extra dramatic,\n" +
            "send me a picture of what you chose.\n\n" +
            "I’ll rate it like a food critic. 😌",
        image: images["14.jpeg"]
        },
        {
        id: "about-to-give-up",
        tag: "Open When 15",
        title: "…you feel like giving up",
        subtitle: "Not on my watch.",
        note:
            "Hey.\n\n" +
            "I know it’s heavy.\n" +
            "I know you’re tired.\n\n" +
            "But you didn’t come this far to stop here.\n\n" +
            "God didn’t bring you through all that…\n" +
            "just to leave you now.\n\n" +
            "So take the next smallest step.\n" +
            "Not the whole staircase.\n\n" +
            "And if you need strength,\n" +
            "borrow mine for tonight. 🤍",
        image: images["15.jpeg"]
        },
    ],
    []
  );

  const [openId, setOpenId] = useState<string | null>(null);
  const active = cards.find((c) => c.id === openId) ?? null;

  return (
    <main className="min-h-screen">
      <TopNav />

      <div className="mx-auto max-w-3xl px-4 pb-20 pt-10">
        <div className="text-center text-white">
          <h1 className="font-serif text-4xl sm:text-5xl">Open When…</h1>
          <p className="mt-3 text-white/75">
            For every mood. Every moment. Every version of you.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {cards.map((c, idx) => (
            <Reveal key={c.id} className="h-full">
              <button
                onClick={() => setOpenId(c.id)}
                className="group relative h-full overflow-hidden rounded-3xl border border-white/12 bg-white/5 p-6 text-left shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/80">
                    {c.tag}
                  </span>
                  <span className="text-xs text-white/55">{idx + 1}/{cards.length}</span>
                </div>

                <h2 className="mt-4 font-serif text-2xl text-white">
                  {c.title}
                </h2>

                <p className="mt-2 text-sm text-white/75">{c.subtitle}</p>

                {/* small thumb */}
                <div className="mt-5 flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                    <Image
                      src={c.image ?? "/generic/16.jpg"}
                      alt="thumb"
                      fill
                      className="object-cover opacity-90"
                      sizes="48px"
                      priority={idx === 0}
                    />
                    <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.35)]" />
                  </div>
                  <span className="text-sm text-white/85">
                    Tap to open →
                  </span>
                </div>

                {/* glow */}
                <div className="pointer-events-none absolute -inset-10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 bg-white/10" />
              </button>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/timeline"
            className="w-full rounded-2xl bg-white/10 px-5 py-3 text-center text-sm text-white/90 hover:bg-white/15 sm:w-auto"
          >
            ← Back to Memory Lane
          </Link>
          <Link
            href="/letter"
            className="w-full rounded-2xl border border-white/15 bg-transparent px-5 py-3 text-center text-sm text-white/85 hover:bg-white/10 sm:w-auto"
          >
            Back to the letter →
          </Link>
        </div>
      </div>

      <Modal
        open={!!active}
        onClose={() => setOpenId(null)}
        title={active?.title ?? ""}
      >
        {active && (
          <div className="grid gap-5 sm:grid-cols-[1fr_150px] sm:items-start">
            <div>
              <p className="whitespace-pre-wrap text-[15px] leading-7 text-white/85">
                {active.note}
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75">
                <span className="text-white/85">Little rule:</span> if this one
                hits… message me “Jane” 😌
              </div>
            </div>

            <div className="sm:justify-self-end">
              <div className="relative h-[170px] w-full overflow-hidden rounded-2xl border border-white/12 bg-white/5 sm:w-[150px]">
                <Image
                  src={active.image ?? "/generic/16.jpg"}
                  alt="Memory"
                  fill
                  className="object-cover opacity-95"
                  sizes="150px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.35)]" />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
