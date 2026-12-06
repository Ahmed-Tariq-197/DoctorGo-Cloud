import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { DOCTORS } from "@/lib/doctors";
import { update } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/secretariat/")({
  component: Reservations,
});

function Reservations() {
  const s = useAppState();
  const pending = s.appointments.filter(a => a.status === "pending");

  const act = (id: string, status: "accepted" | "rejected" | "in-queue") => {
    update((st) => ({ ...st, appointments: st.appointments.map(a => a.id === id ? { ...a, status } : a) }));
    toast.success(`Reservation ${status}`);
  };

  return (
    <div className="space-y-6">
      <header className="rounded-3xl bg-gradient-to-br from-amber-200/40 to-orange-100 p-6 border border-border">
        <h1 className="font-display text-2xl font-bold">Incoming reservations</h1>
        <p className="text-sm text-muted-foreground">{pending.length} pending · review and route to the right doctor.</p>
      </header>

      <div className="rounded-2xl bg-white border border-border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr><th className="p-3">Patient</th><th className="p-3">Doctor</th><th className="p-3">Note</th><th className="p-3">When</th><th className="p-3">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pending.map((a) => {
              const d = DOCTORS.find(x => x.id === a.doctorId);
              return (
                <tr key={a.id}>
                  <td className="p-3 font-semibold">{a.patientName}</td>
                  <td className="p-3">{d?.nameAr} · <span className="text-muted-foreground">{d?.specialtyAr}</span></td>
                  <td className="p-3 text-foreground/80">{a.note}</td>
                  <td className="p-3 text-muted-foreground">{new Date(a.createdAt).toLocaleString()}</td>
                  <td className="p-3 flex gap-2">
                    <button onClick={() => act(a.id, "accepted")} className="px-3 py-1.5 rounded-lg bg-gradient-brand text-white text-xs font-semibold">Accept</button>
                    <button onClick={() => act(a.id, "in-queue")} className="px-3 py-1.5 rounded-lg border border-border text-xs font-medium">To queue</button>
                    <button onClick={() => act(a.id, "rejected")} className="px-3 py-1.5 rounded-lg border border-destructive/30 text-destructive text-xs font-medium">Reject</button>
                  </td>
                </tr>
              );
            })}
            {pending.length === 0 && <tr><td colSpan={5} className="p-10 text-center text-muted-foreground">No pending reservations.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
