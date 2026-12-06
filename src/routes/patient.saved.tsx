import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { DOCTORS, AIU } from "@/lib/doctors";
import { DoctorCard } from "@/components/doctor-card";
import { distanceKm } from "@/lib/matching";

export const Route = createFileRoute("/patient/saved")({
  head: () => ({ meta: [{ title: "Saved Doctors — DoctorGo" }] }),
  component: Saved,
});

function Saved() {
  const s = useAppState();
  const list = DOCTORS.filter(d => s.saved.includes(d.id));
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Saved doctors</h1>
      {list.length === 0 ? (
        <div className="rounded-2xl bg-gradient-card border border-border p-10 text-center text-muted-foreground">
          You haven't saved any doctors yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {list.map((d) => <DoctorCard key={d.id} doctor={d} distance={distanceKm(AIU, d)} />)}
        </div>
      )}
    </div>
  );
}
