import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/Pages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Silver-Autumn College of Technology | SACT" },
      {
        name: "description",
        content:
          "Where innovation meets heritage. Explore your future at Silver-Autumn College of Technology.",
      },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2200&q=88",
      },
    ],
  }),
  component: HomePage,
});
