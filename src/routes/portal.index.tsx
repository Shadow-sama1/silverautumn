import { createFileRoute } from "@tanstack/react-router";
import { PortalLanding } from "@/components/Portal";

export const Route = createFileRoute("/portal/")({
  head: () => ({ meta: [{ title: "SACT Portal | Silver-Autumn College" }] }),
  component: PortalLanding,
});
