import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/Pages";

export const Route = createFileRoute("/research")({
  head: () => ({ meta: [{ title: "Research & Innovation | SACT" }] }),
  component: () => <ContentPage page="research" />,
});
