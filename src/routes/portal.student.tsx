import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage, portalGuard } from "@/components/Portal";

export const Route = createFileRoute("/portal/student")({
  beforeLoad: portalGuard("Student"),
  head: () => ({ meta: [{ title: "Student Portal | SACT" }] }),
  component: () => <DashboardPage role="Student" />,
});
