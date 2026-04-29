"use client";

import { useEffect } from "react";

export default function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    // prevent background scroll
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* backdrop */}
      <button
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
      />

      {/* panel */}
      <div className="relative mx-auto mt-16 w-[92%] max-w-xl">
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#2a0b11]/95 shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-4">
            <h3 className="font-serif text-xl text-white">{title}</h3>
            <button
              onClick={onClose}
              className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-white/80 hover:bg-white/15"
            >
              Close
            </button>
          </div>

          <div className="px-6 py-6 text-white/85">{children}</div>
        </div>
      </div>
    </div>
  );
}
