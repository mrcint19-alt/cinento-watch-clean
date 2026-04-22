/*
File: app/page.tsx
Version: v2.0
Updated: 2026-04-22 [Europe/Istanbul]
Status: CINENTO WATCH HOME - CINEMATIC UI
*/

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO SECTION */}
      <section className="relative w-full h-[70vh] flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/90 z-0" />

        <div className="z-10 max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold tracking-wide mb-6">
            CINENTO WATCH
          </h1>

          <p className="text-zinc-400 text-lg mb-8">
            From Idea to International Film Market — Now Streaming.
          </p>

          <Link
            href="/films"
            className="bg-yellow-500 text-black px-8 py-3 rounded-xl font-semibold hover:bg-yellow-400 transition"
          >
            Start Watching
          </Link>
        </div>
      </section>

      {/* FEATURED SECTION */}
      <section className="w-full px-6 md:px-12 py-10">
        <h2 className="text-2xl font-semibold mb-6">Featured</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="relative group cursor-pointer"
            >
              <div className="w-full h-[220px] bg-zinc-800 rounded-xl overflow-hidden" />

              {/* HOVER */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <span className="text-sm bg-yellow-500 text-black px-4 py-2 rounded-lg">
                  Preview
                </span>
              </div>

              <p className="mt-3 text-sm text-zinc-300">
                Film Title {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* RECENTLY ADDED */}
      <section className="w-full px-6 md:px-12 py-6">
        <h2 className="text-2xl font-semibold mb-6">Recently Added</h2>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="min-w-[180px] h-[260px] bg-zinc-800 rounded-xl flex-shrink-0"
            />
          ))}
        </div>
      </section>

      {/* TRENDING */}
      <section className="w-full px-6 md:px-12 py-6">
        <h2 className="text-2xl font-semibold mb-6">Trending</h2>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="min-w-[180px] h-[260px] bg-zinc-700 rounded-xl flex-shrink-0"
            />
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="w-full px-6 md:px-12 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Explore CINENTO?
        </h2>

        <p className="text-zinc-400 mb-6">
          Discover films, series, and cinematic stories from around the world.
        </p>

        <Link
          href="/films"
          className="bg-yellow-500 text-black px-8 py-3 rounded-xl font-semibold hover:bg-yellow-400 transition"
        >
          Browse Films
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="w-full border-t border-zinc-800 mt-10 py-6 text-center text-zinc-500 text-sm">
        © 2026 CINENTO. All rights reserved.
      </footer>

    </main>
  );
}