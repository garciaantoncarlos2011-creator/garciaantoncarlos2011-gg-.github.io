import { createFileRoute } from "@tanstack/react-router";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PARCHÍS ROYALE" },
      { name: "description", content: "Juego clásico de parchís para cuatro jugadores." },
      { property: "og:title", content: "PARCHÍS ROYALE" },
      { property: "og:description", content: "Juego clásico de parchís para cuatro jugadores." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/parchis/index.html"
      title="PARCHÍS ROYALE"
      className="block h-dvh w-screen border-0"
    />
  );
}
