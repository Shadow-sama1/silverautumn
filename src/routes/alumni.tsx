import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/Pages";

export const Route = createFileRoute("/alumni")({
  head: () => ({ meta: [{ title: "Alumni Community | SACT" }] }),
  component: () => <ContentPage page="alumni" />,
});
