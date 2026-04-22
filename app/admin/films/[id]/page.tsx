import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import FilmVideoSection from "./FilmVideoSection";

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

type Props = {
  params: Promise<{ id: string }>;
};

function getFilms(): Film[] {
  const filePath = path.join(process.cwd(), "app", "data", "films.json");

  if (!fs.existsSync(filePath)) return [];

  const data = fs.readFileSync(filePath, "utf-8");

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export default async function EditFilmPage({ params }: Props) {
  const { id } = await params;

  const films = getFilms();
  const film = films.find((f) => f.id === id);

  if (!film) return notFound();

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10 md:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-yellow-500">
            CINENTO ADMIN
          </p>

          <h1 className="text-3xl md:text-5xl font-bold">Edit Film</h1>

          <p className="mt-4 max-w-2xl text-zinc-400">
            Update film information and save changes to CINENTO Watch.
          </p>
        </div>

        <form
          action="/api/films/update"
          method="POST"
          className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 md:p-8 space-y-6"
        >
          <input type="hidden" name="id" defaultValue={film.id} />

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-zinc-300">Title</label>
              <input
                name="title"
                defaultValue={film.title}
                className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">Slug</label>
              <input
                name="slug"
                defaultValue={film.slug}
                className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-zinc-300">
                Description
              </label>
              <textarea
                name="description"
                defaultValue={film.description}
                rows={4}
                className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">
                Poster URL
              </label>
              <input
                name="poster"
                defaultValue={film.poster}
                className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">Year</label>
              <input
                name="year"
                defaultValue={film.year}
                className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">
                Duration
              </label>
              <input
                name="duration"
                defaultValue={film.duration}
                className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">Genre</label>
              <input
                name="genre"
                defaultValue={film.genre}
                className="w-full rounded-xl border border-zinc-700 bg-black px-4 py-3"
              />
            </div>
          </div>

          <FilmVideoSection
            initialVideoUrl={film.videoUrl || ""}
            initialStreamUid={film.streamUid || ""}
            initialStreamStatus={film.streamStatus || ""}
          />

          <div className="flex justify-between items-center pt-4">
            <Link
              href="/admin/films"
              className="text-sm text-zinc-400 hover:text-white"
            >
              ← Back to Dashboard
            </Link>

            <button
              type="submit"
              className="rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-black hover:bg-yellow-400"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}