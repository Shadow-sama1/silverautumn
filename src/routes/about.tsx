import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/Pages";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "About SACT | Silver-Autumn College of Technology" }],
  }),
  component: () => <ContentPage page="about" />,
});
