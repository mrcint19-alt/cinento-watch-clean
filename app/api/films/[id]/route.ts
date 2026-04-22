/*
File: app/api/films/[id]/route.ts
Version: v1.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 4.1 READY
*/

import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "app", "data", "films.json");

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

function readFilms(): Film[] {
  if (!fs.existsSync(filePath)) {
    return [];
  }

  const data = fs.readFileSync(filePath, "utf-8");

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeFilms(films: Film[]) {
  fs.writeFileSync(filePath, JSON.stringify(films, null, 2), "utf-8");
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const films = readFilms();
  const film = films.find((item) => item.id === id);

  if (!film) {
    return NextResponse.json(
      { success: false, error: "Film not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, film });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const films = readFilms();

  const filtered = films.filter((item) => item.id !== id);

  if (filtered.length === films.length) {
    return NextResponse.json(
      { success: false, error: "Film not found." },
      { status: 404 }
    );
  }

  writeFilms(filtered);

  return NextResponse.json({
    success: true,
    deletedId: id,
  });
}