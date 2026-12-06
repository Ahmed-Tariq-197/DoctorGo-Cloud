import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { DOCTORS } from "@/lib/doctors";

const ME = DOCTORS[0];

export const Route = createFileRoute("/doctor/completed")({
  component: Completed,
});

function Completed() {
  const s = useAppState();
  const list = s.appointments.filter(a => a.doctorId === ME.id && (a.status === "completed" || a.status === "rejected"));
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Completed & deferred</h1>
      <div className="rounded-2xl bg-gradient-card border border-border shadow-card divide-y divide-border">
        {list.length === 0 && <div className="p-10 text-center text-muted-foreground">Nothing here yet.</div>}
        {list.map((a) => (
          <div key={a.id} className="p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">{a.patientName}</div>
              <div className="text-xs text-muted-foreground">{a.note}</div>
            </div>
            <span className={`text-xs px-3 py-1 rounded-full font-semibold ${a.status === "completed" ? "bg-brand-green/20 text-brand-green-deep" : "bg-destructive/10 text-destructive"}`}>{a.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
