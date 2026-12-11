import { createFileRoute } from "@tanstack/react-router";
import { AdminDashboard, adminGuard } from "@/components/Admin";

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: adminGuard(),
  head: () => ({ meta: [{ title: "Administration Dashboard | SACT" }] }),
  component: AdminDashboard,
});
