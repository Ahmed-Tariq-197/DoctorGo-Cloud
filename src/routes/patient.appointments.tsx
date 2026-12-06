import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { DOCTORS } from "@/lib/doctors";
import { update } from "@/lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/patient/appointments")({
  head: () => ({ meta: [{ title: "Appointments — DoctorGo" }] }),
  component: AppointmentsPage,
});

function AppointmentsPage() {
  const s = useAppState();
  const mine = s.appointments.filter(a => a.patientId === "me" || a.patientName === s.profile.name);

  const cancel = (id: string) => {
    update((st) => ({ ...st, appointments: st.appointments.filter(a => a.id !== id) }));
    toast.success("Appointment cancelled");
  };

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">My appointments</h1>
      {mine.length === 0 && (
        <div className="rounded-2xl bg-gradient-card border border-border p-10 text-center">
          <p className="text-muted-foreground">No appointments yet. Try the Smart Matching flow.</p>
        </div>
      )}
      {mine.map((a) => {
        const d = DOCTORS.find(x => x.id === a.doctorId);
        return (
          <div key={a.id} className="rounded-2xl bg-gradient-card border border-border shadow-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-brand grid place-items-center text-white font-bold">{d?.name.split(" ").slice(-1)[0][0] ?? "?"}</div>
            <div className="flex-1">
              <div className="font-bold">{d?.nameAr}</div>
              <div className="text-xs text-muted-foreground">{d?.specialtyAr} · {new Date(a.createdAt).toLocaleString()}</div>
              {a.note && <div className="text-sm mt-1 text-foreground/80">{a.note}</div>}
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              a.status === "accepted" ? "bg-brand-green/20 text-brand-green-deep" :
              a.status === "pending" ? "bg-amber-100 text-amber-800" :
              a.status === "in-queue" ? "bg-brand-sky text-brand-blue-deep" :
              "bg-muted text-muted-foreground"
            }`}>{a.status}</span>
            <button onClick={() => cancel(a.id)} className="px-3 py-1.5 rounded-lg border border-border text-xs hover:bg-destructive/10">Cancel</button>
          </div>
        );
      })}
    </div>
  );
}
