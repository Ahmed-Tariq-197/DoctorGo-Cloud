import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal-shell";

export const Route = createFileRoute("/patient")({
  head: () => ({ meta: [{ title: "Patient Portal — DoctorGo" }] }),
  component: PatientLayout,
});

function PatientLayout() {
  return (
    <PortalShell
      title="Patient Portal"
      accent="blue"
      nav={[
        { to: "/patient", label: "Dashboard" },
        { to: "/patient/match", label: "Smart Matching" },
        { to: "/patient/doctors", label: "Doctors & Map" },
        { to: "/patient/history", label: "Medical History" },
        { to: "/patient/appointments", label: "Appointments" },
        { to: "/patient/saved", label: "Saved" },
        { to: "/patient/profile", label: "Profile" },
      ]}
    >
      <Outlet />
    </PortalShell>
  );
}
