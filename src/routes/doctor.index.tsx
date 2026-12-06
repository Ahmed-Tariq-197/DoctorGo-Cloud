import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { DOCTORS } from "@/lib/doctors";
import { update } from "@/lib/store";
import { generateReport } from "@/lib/matching";
import { useState } from "react";
import { toast } from "sonner";

const ME = DOCTORS[0]; // Acting doctor: Dr. Ahmed Hassan (Cardiology)

export const Route = createFileRoute("/doctor/")({
  component: Incoming,
});

function Incoming() {
  const s = useAppState();
  const [openId, setOpenId] = useState<string | null>(null);
  const list = s.appointments.filter(a => a.doctorId === ME.id && (a.status === "pending" || a.status === "in-queue"));

  const setStatus = (id: string, status: "accepted" | "rejected" | "completed") => {
    update((st) => ({ ...st, appointments: st.appointments.map(a => a.id === id ? { ...a, status } : a) }));
    toast.success(`Marked ${status}`);
  };

  return (
    <div className="space-y-6">
      <header className="rounded-3xl bg-gradient-to-br from-brand-green/15 to-brand-mint p-6 border border-border">
        <div className="text-sm text-brand-green-deep font-semibold">Signed in as</div>
        <h1 className="font-display text-2xl font-bold">{ME.nameAr} — {ME.specialtyAr}</h1>
        <p className="text-sm text-muted-foreground">{list.length} patient{list.length === 1 ? "" : "s"} waiting</p>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {list.map((a) => {
          const r = generateReport(a.note || "", ME.specialty);
          return (
            <div key={a.id} className="rounded-2xl bg-gradient-card border border-border shadow-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold">{a.patientName}</div>
                  <div className="text-xs text-muted-foreground">{new Date(a.createdAt).toLocaleString()}</div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${a.status === "in-queue" ? "bg-brand-sky text-brand-blue-deep" : "bg-amber-100 text-amber-800"}`}>{a.status}</span>
              </div>
              <p className="mt-3 text-sm text-foreground/80">{a.note}</p>
              {openId === a.id && (
                <div className="mt-3 rounded-xl bg-white p-3 text-sm space-y-1 border border-border">
                  <div><strong>Specialty focus:</strong> {r.specialtyFocus}</div>
                  <div><strong>Symptoms:</strong> {r.symptoms.join(", ")}</div>
                  <div><strong>Conditions:</strong> {r.conditions.join(", ")}</div>
                </div>
              )}
              <div className="flex gap-2 mt-4">
                <button onClick={() => setStatus(a.id, "accepted")} className="flex-1 px-3 py-2 rounded-lg bg-gradient-brand text-white text-sm font-semibold">Accept</button>
                <button onClick={() => setOpenId(openId === a.id ? null : a.id)} className="px-3 py-2 rounded-lg border border-border text-sm font-medium">Review</button>
                <button onClick={() => setStatus(a.id, "rejected")} className="px-3 py-2 rounded-lg border border-destructive/30 text-destructive text-sm font-medium">Defer</button>
              </div>
            </div>
          );
        })}
        {list.length === 0 && <div className="md:col-span-2 rounded-2xl bg-gradient-card border border-border p-10 text-center text-muted-foreground">No incoming patients right now.</div>}
      </div>
    </div>
  );
}
