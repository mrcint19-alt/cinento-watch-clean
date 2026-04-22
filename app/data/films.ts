/*
File: app/data/films.ts
Version: v1.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 3A READY
*/

export type Film = {
  id: string;
  title: string;
  slug: string;
  description: string;
  poster: string;
  videoUrl: string;
  year: string;
  duration: string;
  genre: string;
};

export const films: Film[] = [
  {
    id: "1",
    slug: "silent-borders",
    title: "Silent Borders",
    description:
      "A cinematic drama about borders, migration, silence, and the hidden cost of survival.",
    poster: "https://picsum.photos/600/900?random=11",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    year: "2026",
    duration: "102 min",
    genre: "Drama",
  },
  {
    id: "2",
    slug: "lost-identity",
    title: "Lost Identity",
    description:
      "A dark character-driven story about memory, displacement, and the search for truth.",
    poster: "https://picsum.photos/600/900?random=12",
    videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    year: "2026",
    duration: "96 min",
    genre: "Psychological Drama",
  },
];