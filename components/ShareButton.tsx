"use client";

import { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function onShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      window.prompt("Copy this link:", window.location.href);
    }
  }

  return (
    <button
      onClick={onShare}
      className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur hover:bg-white/15 active:scale-[0.99]"
      aria-label="Copy link"
    >
      {copied ? "Copied ✓" : "Share (Copy link)"}
    </button>
  );
}