/*
File: components/films/FilmHoverCard.tsx
Version: v1.0
Updated: 2026-04-22 [Europe/Istanbul]
Status: CINEMATIC HOVER PREVIEW CARD
*/

"use client";

import Link from "next/link";
import { useRef, useState } from "react";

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

type Props = {
  film: Film;
};

export default function FilmHoverCard({ film }: Props) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const previewUrl = (film.videoUrl || "").trim();
  const canPreview = previewUrl.length > 0;

  const handleEnter = async () => {
    setIsHovered(true);

    if (videoRef.current && canPreview) {
      try {
        videoRef.current.currentTime = 0;
        await videoRef.current.play();
      } catch {
        // silent fail
      }
    }
  };

  const handleLeave = () => {
    setIsHovered(false);

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <Link
      href={`/films/${film.slug}`}
      className="group block"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0a0a0a] shadow-[0_12px_50px_rgba(0,0,0,0.35)] transition duration-300 group-hover:-translate-y-1 group-hover:border-[#d4a017]/40 group-hover:shadow-[0_20px_80px_rgba(0,0,0,0.55)]">
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-black">
          {!isHovered && (
            <>
              <img
                src={film.poster}
                alt={film.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80" />
            </>
          )}

          {isHovered && canPreview ? (
            <>
              <video
                ref={videoRef}
                src={previewUrl}
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/85" />
            </>
          ) : null}

          <div className="absolute left-3 top-3 rounded-full border border-[#d4a017]/35 bg-[#d4a017]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e6c35c]">
            CINENTO WATCH
          </div>

          {film.streamUid ? (
            <div className="absolute right-3 top-3 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
              Stream Ready
            </div>
          ) : (
            <div className="absolute right-3 top-3 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
              Preview
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 p-4">
            <div className="mb-2 line-clamp-1 text-lg font-bold text-white">
              {film.title}
            </div>

            <div className="mb-3 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.16em] text-white/70">
              <span>{film.year}</span>
              <span>•</span>
              <span>{film.duration}</span>
            </div>

            <div className="line-clamp-2 text-sm leading-6 text-white/70">
              {film.description}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-[linear-gradient(180deg,#0c0c0c,#070707)] px-4 py-3">
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            {film.genre}
          </div>

          <div className="rounded-full border border-[#d4a017]/30 bg-[#d4a017]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#e6c35c]">
            {isHovered && canPreview ? "Live Preview" : "Open"}
          </div>
        </div>
      </div>
    </Link>
  );
}