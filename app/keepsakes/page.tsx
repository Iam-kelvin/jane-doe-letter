"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Letter = {
  id: number;
  title: string;
  body: string;
  occasion: string;
  is_favorite: boolean;
  is_published: boolean;
  created_at: string;
};

export default function KeepsakesPage() {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  async function loadLetters(showLoading = true) {
    if (showLoading) setLoading(true);
    const res = await fetch("/api/letters", { cache: "no-store" });
    const data = await res.json();
    setLetters(data.letters || []);
    setLoading(false);
  }

  useEffect(() => {
    let ignore = false;

    async function fetchInitialLetters() {
      const res = await fetch("/api/letters", { cache: "no-store" });
      const data = await res.json();
      if (ignore) return;
      setLetters(data.letters || []);
      setLoading(false);
    }

    void fetchInitialLetters();

    return () => {
      ignore = true;
    };
  }, []);

  async function toggleFavorite(letter: Letter) {
    await fetch("/api/letters", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: letter.id,
        isFavorite: !letter.is_favorite,
      }),
    });

    loadLetters();
  }

  async function togglePublished(letter: Letter) {
    await fetch("/api/letters", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: letter.id,
        isPublished: !letter.is_published,
      }),
    });

    loadLetters();
  }

  async function deleteLetter(id: number) {
    const confirmed = window.confirm("Delete this letter?");
    if (!confirmed) return;

    await fetch(`/api/letters?id=${id}`, {
      method: "DELETE",
    });

    loadLetters();
  }

  const filteredLetters = useMemo(() => {
    if (filter === "all") return letters;
    return letters.filter((letter) => letter.occasion === filter);
  }, [letters, filter]);

  return (
    <main className="min-h-screen px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl">Keepsakes 🤍</h1>
          <p className="mt-3 text-white/75">
            Saved letters worth returning to.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/letter"
            className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-sm text-white/90 hover:bg-white/15"
          >
            ← Back to letter
          </Link>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white"
          >
            <option value="all" className="text-black">All occasions</option>
            <option value="normal" className="text-black">Normal</option>
            <option value="birthday" className="text-black">Birthday</option>
            <option value="anniversary" className="text-black">Anniversary</option>
            <option value="womens_day" className="text-black">Women’s Day</option>
            <option value="mothering_sunday" className="text-black">Mothering Sunday</option>
            <option value="mothers_day_global" className="text-black">Mother’s Day</option>
            <option value="new_month" className="text-black">New Month</option>
          </select>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/75">
            Loading...
          </div>
        ) : filteredLetters.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/75">
            No saved letters yet.
          </div>
        ) : (
          <div className="space-y-6">
            {filteredLetters.map((letter) => (
              <article
                key={letter.id}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-white/60">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
                    {letter.occasion}
                  </span>
                  <span>
                    {new Date(letter.created_at).toLocaleString()}
                  </span>
                  {letter.is_favorite && (
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
                      favorite
                    </span>
                  )}
                  {letter.is_published && (
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
                      published
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-2xl text-white">{letter.title}</h2>

                <div className="mt-4 whitespace-pre-wrap text-[16px] leading-8 text-white/85">
                  {letter.body}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={() => toggleFavorite(letter)}
                    className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-sm hover:bg-white/15"
                  >
                    {letter.is_favorite ? "Unfavorite" : "Favorite"}
                  </button>

                  <button
                    onClick={() => togglePublished(letter)}
                    className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-sm hover:bg-white/15"
                  >
                    {letter.is_published ? "Unpublish" : "Publish"}
                  </button>

                  <button
                    onClick={() => deleteLetter(letter.id)}
                    className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm text-red-200 hover:bg-red-500/20"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
