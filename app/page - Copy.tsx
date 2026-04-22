/*
File: app/page.tsx
Version: v1.0
Updated: 2026-04-21
Status: CINENTO WATCH HOME
*/

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-6 tracking-wide">
        CINENTO WATCH
      </h1>

      <p className="text-zinc-400 mb-10 text-center max-w-xl">
        From Idea to International Film Market — Now Streaming.
      </p>

      <Link
        href="/films"
        className="bg-yellow-500 text-black px-8 py-3 rounded-xl font-semibold hover:bg-yellow-400 transition"
      >
        Start Watching
      </Link>
    </main>
  );
}