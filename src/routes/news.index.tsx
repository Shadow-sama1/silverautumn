import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/Pages";

export const Route = createFileRoute("/news/")({
  head: () => ({ meta: [{ title: "News & Events | SACT" }] }),
  component: () => <ContentPage page="news" />,
});
