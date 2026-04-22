import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "app", "data", "films.json");

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return new NextResponse("Missing film id.", { status: 400 });
    }

    if (!fs.existsSync(filePath)) {
      return new NextResponse("Films data file not found.", { status: 404 });
    }

    const raw = fs.readFileSync(filePath, "utf-8");
    const films = JSON.parse(raw);

    const exists = films.some((film: any) => film.id === id);
    if (!exists) {
      return new NextResponse("Film not found.", { status: 404 });
    }

    const updatedFilms = films.filter((film: any) => film.id !== id);
    fs.writeFileSync(filePath, JSON.stringify(updatedFilms, null, 2), "utf-8");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE FILM ERROR:", error);
    return new NextResponse("Failed to delete film.", { status: 500 });
  }
}