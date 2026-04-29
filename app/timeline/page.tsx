import Image from "next/image";
import Link from "next/link";
import TopNav from "@/components/TopNav";
import Reveal from "@/components/Reveal";
import genericImages from "@/src/content/generic-images.json";

const images = genericImages as Record<string, string>;

type Moment = {
  title: string;
  body: string;
  image?: string;
  tag?: string;
};

const moments: Moment[] = [
  {
    title: "First impression",
    tag: "Scene 01",
    body:
      "You walked in like you already owned the room.\n" +
      "Playful. Dramatic. Dangerous.\n" +
      "And somehow… I liked it immediately.",
        image: images["01.jpeg"]
      },
  {
    title: "The first time you had me smiling",
    tag: "Scene 02",
    body:
      "It wasn’t even a big thing.\n" +
      "Just your energy… your timing… your vibe.\n" +
      "I caught myself grinning like an idiot.",
    image: images["02.jpeg"],
  },
  {
    title: "The moment I knew you were different",
    tag: "Scene 03",
    body:
      "You have this soft side that shows up at the right time.\n" +
      "Like you know how to be sweet without trying.\n" +
      "That’s rare.",
    image: images["03.jpeg"] ,
  },
  {
    title: "What I am excited to learn about you",
    tag: "Scene 04",
    body:
      "Your favorite things.\n" +
      "What makes you feel safe.\n" +
      "What makes you feel seen.\n" +
      "I want the real you — not the highlight reel.",
    image: images["04.jpeg"],
  },
  {
    title: "What I am hoping for",
    tag: "Scene 05",
    body:
      "Peace.\n" +
      "Joy.\n" +
      "Protection.\n" +
      "And the kind of connection that keeps getting better with time.",
    image: images["05.jpeg"],
  },
];

export default function TimelinePage() {
  return (
    <main className="min-h-screen">
      <TopNav />

      <div className="mx-auto max-w-3xl px-4 pb-20 pt-10">
        <div className="text-center text-white">
          <h1 className="font-serif text-4xl sm:text-5xl">Memory Lane</h1>
          <p className="mt-3 text-white/75">
            A few scenes worth keeping... on repeat.
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-12 space-y-10">
          {moments.map((m, idx) => (
            <Reveal key={idx}>
              <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur">
                <div className="grid gap-6 p-6 sm:grid-cols-[1fr_180px] sm:items-center sm:p-8">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/80">
                        {m.tag ?? `Scene ${String(idx + 1).padStart(2, "0")}`}
                      </span>
                    </div>

                    <h2 className="mt-4 font-serif text-2xl text-white sm:text-3xl">
                      {m.title}
                    </h2>

                    <p className="mt-3 whitespace-pre-wrap text-[15px] leading-7 text-white/78 sm:text-[16px]">
                      {m.body}
                    </p>
                  </div>

                  {/* Photo slot */}
                  <div className="sm:justify-self-end">
                    <div className="relative h-[190px] w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:h-[190px] sm:w-[170px]">
                      {/* If you don't have images yet, leave the Image but the src should exist or it will error.
                          If you haven't added images, comment the Image block below for now. */}
                      <Image
                        src={m.image ?? "/placeholder.png"}
                        alt="Memory photo"
                        fill
                        className="object-cover opacity-90"
                        sizes="(max-width: 640px) 100vw, 170px"
                        priority={idx === 0}
                      />

                      {/* Soft overlay */}
                      <div className="absolute inset-0 bg-black/10" />
                    </div>
                  </div>
                </div>

                {/* subtle divider */}
                <div className="h-px w-full bg-white/10" />
                <div className="flex items-center justify-between px-6 py-4 text-xs text-white/55 sm:px-8">
                  <span>Jane Doe energy detected</span>
                  <span>{idx + 1}/{moments.length}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom buttons */}
        <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/open-when"
            className="w-full rounded-2xl bg-white/10 px-5 py-3 text-center text-sm text-white/90 hover:bg-white/15 sm:w-auto"
          >
            Open when... →
          </Link>
          <Link
            href="/letter"
            className="w-full rounded-2xl border border-white/15 bg-transparent px-5 py-3 text-center text-sm text-white/85 hover:bg-white/10 sm:w-auto"
          >
            ← Back to the letter
          </Link>
        </div>
      </div>
    </main>
  );
}
