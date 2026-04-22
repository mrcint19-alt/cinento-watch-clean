/*
File: app/api/films/update/route.ts
Version: v1.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 4.3 READY - UPDATE API
*/

import fs from "fs";
import path from "path";

type Film = {
  id: string;
  title: string;
  slug?: string;
  description: string;
  poster: string;
  videoUrl: string;
  year: string;
  duration: string;
  genre: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function POST(req: Request) {
  const formData = await req.formData();

  const id = String(formData.get("id") || "").trim();
  const title = String(formData.get("title") || "").trim();
  const slugInput = String(formData.get("slug") || "").trim();
  const year = String(formData.get("year") || "").trim();
  const duration = String(formData.get("duration") || "").trim();
  const genre = String(formData.get("genre") || "").trim();
  const poster = String(formData.get("poster") || "").trim();
  const videoUrl = String(formData.get("videoUrl") || "").trim();
  const description = String(formData.get("description") || "").trim();

  if (!id || !title || !year || !duration || !genre || !poster || !videoUrl || !description) {
    return new Response("Missing required fields.", { status: 400 });
  }

  const filePath = path.join(process.cwd(), "app", "data", "films.json");

  if (!fs.existsSync(filePath)) {
    return new Response("films.json not found.", { status: 500 });
  }

  let films: Film[] = [];

  try {
    films = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return new Response("Invalid JSON data.", { status: 500 });
  }

  let found = false;

  const updatedFilms = films.map((film) => {
    if (film.id !== id) return film;

    found = true;

    return {
      ...film,
      title,
      slug: slugInput || slugify(title),
      year,
      duration,
      genre,
      poster,
      videoUrl,
      description,
    };
  });

  if (!found) {
    return new Response("Film not found.", { status: 404 });
  }

  fs.writeFileSync(filePath, JSON.stringify(updatedFilms, null, 2), "utf-8");

  return Response.redirect("http://localhost:3000/admin/films", 303);
}