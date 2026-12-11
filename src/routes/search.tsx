import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/Pages";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => ({ meta: [{ title: "Search SACT | Silver-Autumn College" }] }),
  component: SearchPage,
});
function SearchPage() {
  const { q } = Route.useSearch();
  return <ContentPage page="search" query={q} />;
}
