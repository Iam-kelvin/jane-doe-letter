import Link from "next/link";
import BackgroundMusic from "@/components/BackgroundMusic";

export default function TopNav() {
  return (
    <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 pt-6">
      <div className="flex gap-3 text-sm text-white/80">
        <Link className="hover:text-white" href="/">Home</Link>
        <Link className="hover:text-white" href="/letter">Letter</Link>
        <Link className="hover:text-white" href="/timeline">Timeline</Link>
        <Link className="hover:text-white" href="/open-when">Open When</Link>
        <Link className="hover:text-white" href="/keepsakes">Keepsakes</Link>
        {/* <Link className="hover:text-white" href="/admin">Admin</Link> */}
      </div>
      <div className="flex items-center gap-3">
        <BackgroundMusic
          tracks={[
            "/audio/african-queen.mp3",
            "/audio/sinner.mp3",
            "/audio/love-nwantiti.mp3",
            // "/audio/ambient.mp3",   
            // "/audio/I-Don't-Care.mp3",
            "/audio/Dandelions.mp3",
            // "/audio/Could-this-be-love.mp3",
            "/audio/A-Thousand-Years.mp3",
            // "/audio/All-of-Me.mp3",
            // "/audio/YOU-ARE-MY-SUNSHINE.mp3",
            // "/audio/You-are-my-honey-bunch.mp3",
            // "/audio/Something-In-The-Water.mp3",
            // "/audio/Perfect.mp3",
            // "/audio/Ordinary.mp3",
            // "/audio/Like-You.mp3",
            // "/audio/Intentions.mp3",
            // "/audio/Simi_Happy_Birthday.mp3",
            // "/audio/Sunny_Neji_Happy_Birthday.mp3",
          ]}
          shuffle
          crossfadeSec={4}
        />
      </div>
    </div>
  );
}
