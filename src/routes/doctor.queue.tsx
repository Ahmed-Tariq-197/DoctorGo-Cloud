import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { DOCTORS } from "@/lib/doctors";
import { update } from "@/lib/store";
import { toast } from "sonner";

const ME = DOCTORS[0];

export const Route = createFileRoute("/doctor/queue")({
  component: Queue,
});

function Queue() {
  const s = useAppState();
  const list = s.appointments.filter(a => a.doctorId === ME.id && a.status === "accepted");

  const complete = (id: string) => {
    update((st) => ({ ...st, appointments: st.appointments.map(a => a.id === id ? { ...a, status: "completed" } : a) }));
    toast.success("Visit completed");
  };

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Today's queue</h1>
      <div className="rounded-2xl bg-gradient-card border border-border shadow-card divide-y divide-border">
        {list.length === 0 && <div className="p-10 text-center text-muted-foreground">Queue is empty.</div>}
        {list.map((a, i) => (
          <div key={a.id} className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-brand-mint text-brand-green-deep grid place-items-center font-bold">{i + 1}</div>
            <div className="flex-1">
              <div className="font-semibold">{a.patientName}</div>
              <div className="text-xs text-muted-foreground">{a.note}</div>
            </div>
            <button onClick={() => complete(a.id)} className="px-3 py-2 rounded-lg bg-gradient-brand text-white text-sm font-semibold">Complete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
