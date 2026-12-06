import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { DOCTORS } from "@/lib/doctors";
import { update } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/secretariat/queue")({
  component: LiveQueue,
});

function LiveQueue() {
  const s = useAppState();
  const inQueue = s.appointments.filter(a => a.status === "in-queue" || a.status === "accepted");

  const move = (id: string, dir: -1 | 1) => {
    update((st) => {
      const list = [...st.appointments];
      const idx = list.findIndex(a => a.id === id);
      const swap = idx + dir;
      if (idx < 0 || swap < 0 || swap >= list.length) return st;
      [list[idx], list[swap]] = [list[swap], list[idx]];
      return { ...st, appointments: list };
    });
  };

  const complete = (id: string) => {
    update((st) => ({ ...st, appointments: st.appointments.map(a => a.id === id ? { ...a, status: "completed" } : a) }));
    toast.success("Marked completed");
  };

  // Group by doctor
  const grouped = DOCTORS.map(d => ({ d, items: inQueue.filter(a => a.doctorId === d.id) })).filter(g => g.items.length);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Live queue</h1>
      {grouped.length === 0 && <div className="rounded-2xl bg-gradient-card border border-border p-10 text-center text-muted-foreground">No active queue.</div>}
      {grouped.map(({ d, items }) => (
        <div key={d.id} className="rounded-2xl bg-gradient-card border border-border shadow-card p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="font-bold">{d.nameAr}</div>
              <div className="text-xs text-muted-foreground">{d.specialtyAr} · {items.length} in queue</div>
            </div>
          </div>
          <div className="space-y-2">
            {items.map((a, i) => (
              <div key={a.id} className="flex items-center gap-3 bg-white rounded-xl p-3 border border-border">
                <div className="w-8 h-8 rounded-lg bg-brand-sky text-brand-blue-deep grid place-items-center font-bold text-sm">{i + 1}</div>
                <div className="flex-1">
                  <div className="font-semibold text-sm">{a.patientName}</div>
                  <div className="text-xs text-muted-foreground">{a.note}</div>
                </div>
                <button onClick={() => move(a.id, -1)} className="px-2 py-1 rounded border border-border text-xs">↑</button>
                <button onClick={() => move(a.id, 1)} className="px-2 py-1 rounded border border-border text-xs">↓</button>
                <button onClick={() => complete(a.id)} className="px-3 py-1 rounded bg-gradient-brand text-white text-xs font-semibold">Done</button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
