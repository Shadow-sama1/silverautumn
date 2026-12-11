import { createFileRoute } from "@tanstack/react-router";
import { FacultyDetail } from "@/components/Pages";

export const Route = createFileRoute("/faculties/$slug")({
  head: () => ({ meta: [{ title: "Faculty & Programs | SACT" }] }),
  component: FacultyRoute,
});
function FacultyRoute() {
  const { slug } = Route.useParams();
  return <FacultyDetail slug={slug} />;
}
