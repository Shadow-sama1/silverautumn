import { createFileRoute } from "@tanstack/react-router";
import { AdminLoginPage } from "@/components/Admin";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Administrator Sign In | SACT" }] }),
  component: AdminLoginPage,
});
