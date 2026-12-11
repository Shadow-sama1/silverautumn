import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage, portalGuard } from "@/components/Portal";

export const Route = createFileRoute("/portal/staff")({
  beforeLoad: portalGuard("Staff"),
  head: () => ({ meta: [{ title: "Staff Portal | SACT" }] }),
  component: () => <DashboardPage role="Staff" />,
});
