import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/Pages";

export const Route = createFileRoute("/campus-life")({
  head: () => ({ meta: [{ title: "Campus Life | SACT" }] }),
  component: () => <ContentPage page="campus-life" />,
});
