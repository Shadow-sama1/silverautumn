import { createFileRoute } from "@tanstack/react-router";
import { SignupPage } from "@/components/Portal";

export const Route = createFileRoute("/portal/signup")({
  head: () => ({ meta: [{ title: "Create a Portal Account | SACT" }] }),
  component: SignupPage,
});
