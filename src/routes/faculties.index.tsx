import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/Pages";

export const Route = createFileRoute("/faculties/")({
  head: () => ({ meta: [{ title: "Faculties & Programs | SACT" }] }),
  component: () => <ContentPage page="faculties" />,
});
