/*
File: app/admin/films/page.tsx
Version: v4.0
Updated: 2026-04-22 [Europe/Istanbul]
Status: FILMS DASHBOARD PRO - SEARCH + STATUS + PREVIEW + DELETE
*/

import fs from "fs";
import path from "path";
import Link from "next/link";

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
    return Array.isArray(films) ? films : [];
  } catch {
    return [];
  }
}

function getFilmStatus(film: Film): {
  label: string;
  badgeClass: string;
} {
  const hasStream = Boolean((film.streamUid || "").trim());
  const hasFallback = Boolean((film.videoUrl || "").trim());
  const streamStatus = (film.streamStatus || "").trim().toLowerCase();

  if (hasStream && streamStatus === "ready") {
    return {
      label: "Stream Ready",
      badgeClass:
        "border border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
    };
  }

  if (hasStream && streamStatus && streamStatus !== "ready") {
    return {
      label: `Stream ${streamStatus}`,
      badgeClass:
        "border border-yellow-500/35 bg-yellow-500/10 text-yellow-300",
    };
  }

  if (!hasStream && hasFallback) {
    return {
      label: "Fallback Only",
      badgeClass:
        "border border-[#d4a017]/35 bg-[#d4a017]/10 text-[#e6c35c]",
    };
  }

  return {
    label: "Missing Source",
    badgeClass: "border border-red-500/35 bg-red-500/10 text-red-300",
  };
}

function getPublishedCount(films: Film[]) {
  return films.filter((film) => {
    const hasStream = Boolean((film.streamUid || "").trim());
    const hasFallback = Boolean((film.videoUrl || "").trim());
    return hasStream || hasFallback;
  }).length;
}

function getDraftCount(films: Film[]) {
  return films.filter((film) => {
    const hasStream = Boolean((film.streamUid || "").trim());
    const hasFallback = Boolean((film.videoUrl || "").trim());
    return !hasStream && !hasFallback;
  }).length;
}

export default async function AdminFilmsPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string }>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const query = (resolvedSearchParams?.q || "").trim().toLowerCase();

  const films = getFilms();

  const filteredFilms = films.filter((film) => {
    if (!query) return true;

    return (
      (film.title || "").toLowerCase().includes(query) ||
      (film.slug || "").toLowerCase().includes(query) ||
      (film.genre || "").toLowerCase().includes(query) ||
      (film.year || "").toLowerCase().includes(query)
    );
  });

  const totalFilms = films.length;
  const publishedCount = getPublishedCount(films);
  const draftCount = getDraftCount(films);

  return (
    <div className="min-h-screen bg-[#050505] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#d4a017]">
              CINENTO ADMIN
            </p>
            <h1 className="text-4xl font-bold leading-tight">Films Dashboard</h1>
            <p className="mt-2 text-sm text-white/60">
              Manage your streaming library and review all available titles in
              CINENTO Watch.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/films"
              className="rounded-xl border border-white/10 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
            >
              View Public Library
            </Link>

            <Link
              href="/admin/films/new"
              className="rounded-xl bg-[#d4a017] px-4 py-2 text-sm font-semibold text-black hover:opacity-90"
            >
              + Add Film
            </Link>
          </div>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs text-white/50">Total Films</p>
            <p className="mt-2 text-3xl font-bold">{totalFilms}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs text-white/50">Published</p>
            <p className="mt-2 text-3xl font-bold">{publishedCount}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs text-white/50">Drafts</p>
            <p className="mt-2 text-3xl font-bold">{draftCount}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs text-white/50">Platform</p>
            <p className="mt-2 text-3xl font-bold">Watch</p>
          </div>
        </div>

        <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <form method="GET" className="flex flex-col gap-3 md:flex-row">
            <input
              type="text"
              name="q"
              defaultValue={resolvedSearchParams?.q || ""}
              placeholder="Search by title, slug, genre, year..."
              className="w-full rounded-xl border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#d4a017]/40"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#d4a017] px-5 py-3 text-sm font-semibold text-black hover:opacity-90"
            >
              Search
            </button>

            <Link
              href="/admin/films"
              className="rounded-xl border border-white/10 px-5 py-3 text-center text-sm text-white/80 hover:bg-white/10"
            >
              Reset
            </Link>
          </form>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-white/5 text-white/70">
                <tr>
                  <th className="px-4 py-4 font-medium">Poster</th>
                  <th className="px-4 py-4 font-medium">Title</th>
                  <th className="px-4 py-4 font-medium">Year</th>
                  <th className="px-4 py-4 font-medium">Duration</th>
                  <th className="px-4 py-4 font-medium">Genre</th>
                  <th className="px-4 py-4 font-medium">Status</th>
                  <th className="px-4 py-4 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredFilms.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center text-white/50"
                    >
                      No films matched your search.
                    </td>
                  </tr>
                ) : (
                  filteredFilms.map((film) => {
                    const status = getFilmStatus(film);

                    return (
                      <tr
                        key={film.id}
                        className="border-t border-white/10 hover:bg-white/[0.03]"
                      >
                        <td className="px-4 py-4">
                          <div className="h-14 w-10 overflow-hidden rounded-md border border-white/10 bg-black">
                            <img
                              src={film.poster || "https://picsum.photos/200/300"}
                              alt={film.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="font-semibold text-white">
                            {film.title}
                          </div>
                          <div className="mt-1 text-xs text-white/45">
                            {film.slug || "-"}
                          </div>
                        </td>

                        <td className="px-4 py-4 text-white/80">{film.year}</td>
                        <td className="px-4 py-4 text-white/80">
                          {film.duration}
                        </td>
                        <td className="px-4 py-4 text-white/80">{film.genre}</td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] ${status.badgeClass}`}
                          >
                            {status.label}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex flex-wrap gap-2">
                            <Link
                              href={`/admin/films/${film.id}`}
                              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10"
                            >
                              Edit
                            </Link>

                            <Link
                              href={`/films/${film.slug}`}
                              className="rounded-lg border border-[#d4a017]/30 bg-[#d4a017]/10 px-3 py-1.5 text-xs text-[#e6c35c] hover:bg-[#d4a017]/20"
                            >
                              Preview
                            </Link>

                            <Link
                              href={`/films/${film.slug}`}
                              className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10"
                            >
                              Watch
                            </Link>

                            <form
                              action="/api/films/delete"
                              method="POST"
                              onSubmit={undefined}
                            >
                              <input type="hidden" name="id" value={film.id} />
                              <button
                                type="submit"
                                formAction="/api/films/delete"
                                className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs text-red-300 hover:bg-red-500/20"
                              >
                                Delete
                              </button>
                            </form>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}