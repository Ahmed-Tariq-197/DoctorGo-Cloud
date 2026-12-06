import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";

export const Route = createFileRoute("/doctor")({
  head: () => ({ meta: [{ title: "Doctor Portal — DoctorGo" }] }),
  component: () => (
    <PortalShell title="Doctor Portal" accent="green" nav={[
      { to: "/doctor", label: "Incoming patients" },
      { to: "/doctor/queue", label: "Queue" },
      { to: "/doctor/completed", label: "Completed" },
    ]}>
      <Outlet />
    </PortalShell>
  ),
});
