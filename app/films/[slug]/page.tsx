/*
File: app/films/[slug]/page.tsx
Version: v2.1
Updated: 2026-04-22 [Europe/Istanbul]
Status: CINEMATIC WATCH PAGE + NEXT 16 PARAMS FIX
*/

import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import Link from "next/link";
import CinentoVideoPlayer from "@/components/films/CinentoVideoPlayer";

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

  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export default async function FilmPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const films = getFilms();
  const film = films.find((f) => f.slug === slug);

  if (!film) return notFound();

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <div className="absolute inset-0 z-0">
        <div
          className="h-full w-full bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${film.poster})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-[#050505]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/films"
            className="rounded-xl border border-white/10 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
          >
            ← Back to Library
          </Link>

          <Link
            href="/admin/films"
            className="rounded-xl border border-white/10 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
          >
            Admin Films
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <CinentoVideoPlayer
              title={film.title}
              videoUrl={film.videoUrl}
              streamUid={film.streamUid}
              streamStatus={film.streamStatus}
            />
          </div>

          <div className="space-y-6">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#d4a017]">
                CINENTO WATCH
              </p>

              <h1 className="text-4xl font-bold leading-tight">{film.title}</h1>

              <p className="mt-3 text-sm text-white/60">{film.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/50">YEAR</p>
                <p className="text-lg font-semibold">{film.year}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/50">DURATION</p>
                <p className="text-lg font-semibold">{film.duration}</p>
              </div>

              <div className="col-span-2 rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/50">GENRE</p>
                <p className="text-lg font-semibold">{film.genre}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="rounded-xl bg-[#d4a017] px-5 py-3 font-semibold text-black hover:opacity-90">
                ▶ Play
              </button>

              <button className="rounded-xl border border-white/15 px-5 py-3 text-white/80 hover:bg-white/10">
                + Watchlist
              </button>
            </div>

            <div className="rounded-xl border border-[#d4a017]/30 bg-[#d4a017]/10 p-4 text-sm text-white/80">
              <p className="mb-2 font-semibold text-[#e6c35c]">
                PLAYBACK PRIORITY
              </p>
              CINENTO first tries Cloudflare Stream for premium playback. If
              unavailable, it automatically switches to a professional backup
              source.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}