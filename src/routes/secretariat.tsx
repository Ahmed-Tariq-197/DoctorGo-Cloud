import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";

export const Route = createFileRoute("/secretariat")({
  head: () => ({ meta: [{ title: "Secretariat Portal — DoctorGo" }] }),
  component: () => (
    <PortalShell title="Secretariat Console" accent="amber" nav={[
      { to: "/secretariat", label: "Reservations" },
      { to: "/secretariat/queue", label: "Live queue" },
    ]}>
      <Outlet />
    </PortalShell>
  ),
});
