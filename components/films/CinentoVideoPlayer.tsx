/*
File: components/films/CinentoVideoPlayer.tsx
Version: v5.0
Updated: 2026-04-22 [Europe/Istanbul]
Status: CINEMATIC PLAYER - SMART CLOUDFLARE + FALLBACK + POSTER OVERLAY
*/

"use client";

import { useEffect, useMemo, useState } from "react";

type Props = {
  title: string;
  videoUrl?: string;
  streamUid?: string;
  streamStatus?: string;
};

type PlayerMode = "loading" | "cloudflare" | "fallback" | "empty";

export default function CinentoVideoPlayer({
  title,
  videoUrl,
  streamUid,
  streamStatus,
}: Props) {
  const cleanTitle = (title || "CINENTO Player").trim();
  const cleanVideoUrl = (videoUrl || "").trim();
  const cleanStreamUid = (streamUid || "").trim();
  const status = (streamStatus || "").trim().toLowerCase();

  const hasCloudflare = cleanStreamUid.length > 0;
  const hasFallback = cleanVideoUrl.length > 0;

  const cloudflareUrl = useMemo(() => {
    if (!hasCloudflare) return "";
    return `https://iframe.videodelivery.net/${cleanStreamUid}`;
  }, [hasCloudflare, cleanStreamUid]);

  const [mode, setMode] = useState<PlayerMode>("loading");
  const [iframeFailed, setIframeFailed] = useState(false);
  const [isPlayingFallback, setIsPlayingFallback] = useState(false);

  useEffect(() => {
    setIframeFailed(false);
    setIsPlayingFallback(false);

    if (hasCloudflare) {
      setMode("cloudflare");
      return;
    }

    if (hasFallback) {
      setMode("fallback");
      return;
    }

    setMode("empty");
  }, [hasCloudflare, hasFallback, cleanStreamUid, cleanVideoUrl]);

  useEffect(() => {
    if (!hasCloudflare) return;

    if (iframeFailed) {
      if (hasFallback) {
        setMode("fallback");
      } else {
        setMode("empty");
      }
    }
  }, [iframeFailed, hasCloudflare, hasFallback]);

  useEffect(() => {
    if (!hasCloudflare) return;

    const timer = window.setTimeout(() => {
      setIframeFailed(true);
    }, 7000);

    return () => window.clearTimeout(timer);
  }, [hasCloudflare, cloudflareUrl]);

  const sourceBadge =
    mode === "cloudflare"
      ? "Cloudflare Stream"
      : mode === "fallback"
      ? "Professional Fallback"
      : "No Source";

  const statusBadge =
    mode === "cloudflare"
      ? status || "ready"
      : mode === "fallback"
      ? "fallback active"
      : status || "unavailable";

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#070707] shadow-[0_20px_80px_rgba(0,0,0,0.55)]">
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/10 via-transparent to-black/60" />
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/30 via-transparent to-black/20" />

          {mode === "cloudflare" && (
            <>
              <iframe
                src={cloudflareUrl}
                title={cleanTitle}
                className="relative z-0 h-full w-full border-0 bg-black"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
              />

              <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2">
                <span className="rounded-full border border-[#d4a017]/35 bg-[#d4a017]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c35c]">
                  CINENTO WATCH
                </span>
              </div>
            </>
          )}

          {mode === "fallback" && (
            <>
              <video
                className="relative z-0 h-full w-full bg-black object-cover"
                controls
                preload="metadata"
                playsInline
                src={cleanVideoUrl}
                poster=""
                onPlay={() => setIsPlayingFallback(true)}
                onPause={() => setIsPlayingFallback(false)}
              >
                Your browser does not support the video tag.
              </video>

              {!isPlayingFallback && (
                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-black/45 shadow-2xl backdrop-blur-md">
                      <div className="ml-1 h-0 w-0 border-b-[14px] border-l-[22px] border-t-[14px] border-b-transparent border-l-white border-t-transparent" />
                    </div>

                    <div className="rounded-full border border-white/10 bg-black/35 px-4 py-2 text-xs font-medium tracking-[0.18em] text-white/80 backdrop-blur">
                      READY TO WATCH
                    </div>
                  </div>
                </div>
              )}

              <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2">
                <span className="rounded-full border border-[#d4a017]/35 bg-[#d4a017]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e6c35c]">
                  CINENTO WATCH
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between gap-4">
                <div className="max-w-[70%]">
                  <div className="mb-1 text-xs uppercase tracking-[0.32em] text-white/45">
                    Fallback Playback
                  </div>
                  <div className="line-clamp-1 text-xl font-bold text-white">
                    {cleanTitle}
                  </div>
                </div>

                <div className="hidden rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-white/70 backdrop-blur md:block">
                  Backup source active
                </div>
              </div>
            </>
          )}

          {mode === "empty" && (
            <div className="relative z-0 flex h-full w-full flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_center,rgba(212,160,23,0.12),transparent_42%),#050505] px-6 text-center">
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6c35c]">
                CINENTO WATCH
              </div>

              <div className="text-xl font-semibold text-white">
                Video is not available at the moment.
              </div>

              <div className="max-w-md text-sm leading-6 text-white/55">
                Cloud source is not reachable and no backup source is currently available for this title.
              </div>
            </div>
          )}

          {mode === "loading" && (
            <div className="relative z-0 flex h-full w-full flex-col items-center justify-center gap-5 bg-[linear-gradient(135deg,#0b0b0b,#111,#080808)]">
              <div className="h-14 w-14 animate-pulse rounded-full border border-[#d4a017]/30 bg-[#d4a017]/10" />
              <div className="text-sm uppercase tracking-[0.28em] text-white/45">
                Loading Cinematic Player
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-white/10 bg-[linear-gradient(180deg,#090909,#050505)] px-4 py-4 md:px-5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                mode === "cloudflare"
                  ? "border border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                  : mode === "fallback"
                  ? "border border-[#d4a017]/35 bg-[#d4a017]/10 text-[#e6c35c]"
                  : "border border-white/10 bg-white/5 text-white/70"
              }`}
            >
              {sourceBadge}
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-white/70">
              Status: {statusBadge}
            </span>

            {mode === "fallback" && hasCloudflare && (
              <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-red-300">
                Cloudflare unreachable
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}