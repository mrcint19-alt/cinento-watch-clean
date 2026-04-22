/*
File: app/admin/films/DeleteFilmButton.tsx
Version: v1.1
Updated: 2026-04-21 [Europe/Istanbul]
Status: DELETE STABILIZED
*/

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type DeleteFilmButtonProps = {
  filmId: string;
  filmTitle: string;
};

export default function DeleteFilmButton({
  filmId,
  filmTitle,
}: DeleteFilmButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${filmTitle}"?`
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      const response = await fetch(`/api/films/${filmId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Delete failed.");
      }

      router.refresh();
    } catch (error) {
      console.error("DELETE FILM ERROR:", error);
      alert("Deleting film failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="rounded-lg border border-red-800 px-3 py-2 text-xs font-medium text-red-300 transition hover:bg-red-900/30 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
}