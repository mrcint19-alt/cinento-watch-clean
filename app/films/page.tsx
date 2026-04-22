/*
File: app/films/page.tsx
Version: v2.0
Updated: 2026-04-22 [Europe/Istanbul]
Status: CINEMATIC FILMS LIBRARY + HOVER PREVIEW
*/

import fs from "fs";
import path from "path";
import Link from "next/link";
import FilmHoverCard from "@/components/films/FilmHoverCard";

export const dynamic = "force-dynamic";

type Film = {
  id: string;
  title: string;
  slug?: string;
  description: string;
  poster: string;
  videoUrl?: string;
  streamUid?: string;
  streamStatus?: string;
  year: string;
  duration: string;
  genre: string;
};

function getFilms(): Film[] {
  const filePath = path.join(process.cwd(), "app", "data", "films.json");

  if (!fs.existsSync(filePath)) return [];

  try {
    const data = fs.readFileSync(filePath, "utf-8");
    const films = JSON.parse(data);

    if (!Array.isArray(films)) return [];
    return films;
  } catch {
    return [];
  }
}

export default function FilmsPage() {
  const films = getFilms();

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <div className="absolute inset-0 z-0">
        <div className="h-full w-full bg-[radial-gradient(circle_at_top,rgba(212,160,23,0.14),transparent_30%),linear-gradient(180deg,#0a0a0a,#050505)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#d4a017]">
              CINENTO WATCH
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Films Library
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60">
              Explore available films, preview titles on hover, and open each
              project inside the CINENTO Watch cinematic player.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/admin/films"
              className="rounded-xl border border-white/10 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
            >
              Admin Films
            </Link>
          </div>
        </div>

        {films.length === 0 ? (
          <div className="rounded-[24px] border border-white/10 bg-white/5 px-6 py-12 text-center text-white/60">
            No films found yet.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {films.map((film) => (
              <FilmHoverCard key={film.id} film={film} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}