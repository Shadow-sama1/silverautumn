import { createFileRoute } from "@tanstack/react-router";
import { LoginPage } from "@/components/Portal";

export const Route = createFileRoute("/portal/login")({
  head: () => ({ meta: [{ title: "Portal Sign In | SACT" }] }),
  component: LoginPage,
});
