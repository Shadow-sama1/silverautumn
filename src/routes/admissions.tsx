import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/Pages";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [{ title: "Admissions | Silver-Autumn College of Technology" }],
  }),
  component: () => <ContentPage page="admissions" />,
});
