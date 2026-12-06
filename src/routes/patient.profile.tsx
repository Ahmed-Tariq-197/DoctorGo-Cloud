import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { update } from "@/lib/store";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/patient/profile")({
  head: () => ({ meta: [{ title: "Profile — DoctorGo" }] }),
  component: Profile,
});

function Profile() {
  const s = useAppState();
  const [p, setP] = useState(s.profile);

  const save = () => {
    update((st) => ({ ...st, profile: p }));
    toast.success("Profile saved");
  };

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl font-bold">Your profile</h1>
      <p className="text-muted-foreground">Used to personalize matches and pre-fill bookings.</p>
      <div className="mt-6 grid md:grid-cols-2 gap-4 rounded-3xl bg-gradient-card border border-border shadow-card p-6">
        <Field label="Full name"><input value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} className="w-full p-3 rounded-xl border border-border bg-white" /></Field>
        <Field label="Age"><input type="number" value={p.age ?? ""} onChange={(e) => setP({ ...p, age: Number(e.target.value) || undefined })} className="w-full p-3 rounded-xl border border-border bg-white" /></Field>
        <Field label="Gender">
          <select value={p.gender ?? ""} onChange={(e) => setP({ ...p, gender: e.target.value })} className="w-full p-3 rounded-xl border border-border bg-white">
            <option value="">—</option><option>Male</option><option>Female</option>
          </select>
        </Field>
        <Field label="Phone"><input value={p.phone ?? ""} onChange={(e) => setP({ ...p, phone: e.target.value })} className="w-full p-3 rounded-xl border border-border bg-white" /></Field>
        <Field label="City"><input value={p.city ?? ""} onChange={(e) => setP({ ...p, city: e.target.value })} className="w-full p-3 rounded-xl border border-border bg-white" /></Field>
      </div>
      <button onClick={save} className="mt-4 px-5 py-2.5 rounded-xl bg-gradient-brand text-white font-semibold shadow-soft">Save profile</button>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="text-xs font-semibold text-muted-foreground">{label}</span><div className="mt-1">{children}</div></label>;
}
