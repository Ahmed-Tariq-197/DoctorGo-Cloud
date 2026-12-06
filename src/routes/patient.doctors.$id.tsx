import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { DOCTORS } from "@/lib/doctors";
import { generateReport } from "@/lib/matching";
import { update, uid } from "@/lib/store";
import { useAppState } from "@/hooks/use-app-state";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/patient/doctors/$id")({
  loader: ({ params }) => {
    const doctor = DOCTORS.find((d) => d.id === params.id);
    if (!doctor) throw notFound();
    return { doctor };
  },
  component: DoctorDetail,
  notFoundComponent: () => <div className="p-8">Doctor not found.</div>,
  errorComponent: ({ error, reset }) => {
    const r = useRouter();
    return <div className="p-8"><p>{error.message}</p><button onClick={() => { r.invalidate(); reset(); }}>Retry</button></div>;
  },
});

function DoctorDetail() {
  const { doctor } = Route.useLoaderData();
  const s = useAppState();
  const [report, setReport] = useState<any>(null);

  const generate = () => {
    const r = generateReport(s.history || "No history uploaded yet.", doctor.specialty);
    setReport(r);
    update((st) => ({ ...st, reports: [{ id: uid(), specialty: doctor.specialty, payload: r, createdAt: r.generatedAt }, ...st.reports] }));
    toast.success(`Report generated for ${doctor.specialty}`);
  };

  const book = () => {
    update((st) => ({
      ...st,
      appointments: [
        { id: uid(), doctorId: doctor.id, patientId: "me", patientName: st.profile.name || "Patient", status: "pending", createdAt: new Date().toISOString(), reportSummary: report?.summary, note: "From doctor profile" },
        ...st.appointments,
      ],
    }));
    toast.success("Appointment requested");
  };

  return (
    <div className="space-y-6">
      <Link to="/patient/doctors" className="text-sm text-muted-foreground">← All doctors</Link>
      <section className="rounded-3xl bg-gradient-card border border-border shadow-card p-8 grid md:grid-cols-[auto_1fr] gap-6">
        <div className="w-24 h-24 rounded-3xl bg-gradient-brand grid place-items-center text-white text-3xl font-bold shadow-glow">
          {doctor.name.split(" ").slice(-1)[0][0]}
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold">{doctor.nameAr}</h1>
          <p className="text-muted-foreground">{doctor.name} · {doctor.specialty}{doctor.subSpecialty ? ` (${doctor.subSpecialty})` : ""}</p>
          <p className="text-sm mt-1">{doctor.facilityAr} · 📞 {doctor.phone}</p>
          <p className="mt-3 text-foreground/80">{doctor.bio}</p>
          <div className="flex flex-wrap gap-2 mt-4 text-xs">
            <span className="px-3 py-1.5 rounded-full bg-brand-sky text-brand-blue-deep font-semibold">⭐ {doctor.rating} ({doctor.reviews})</span>
            <span className="px-3 py-1.5 rounded-full bg-brand-mint text-brand-green-deep font-semibold">{doctor.price} EGP</span>
            <span className="px-3 py-1.5 rounded-full bg-muted font-semibold">Queue {doctor.queue}</span>
          </div>
          <div className="flex gap-2 mt-5">
            <button onClick={book} className="px-5 py-2.5 rounded-xl bg-gradient-brand text-white font-semibold shadow-soft">Book appointment</button>
            <button onClick={generate} className="px-5 py-2.5 rounded-xl border border-border font-semibold">Generate specialty report</button>
          </div>
        </div>
      </section>

      {report && (
        <section className="rounded-3xl bg-white border border-border shadow-card p-8">
          <h2 className="font-display text-2xl font-bold">Specialty report — {report.specialty}</h2>
          <p className="text-sm text-muted-foreground">Tailored summary of your medical history for this specialty.</p>
          <div className="grid md:grid-cols-2 gap-4 mt-5 text-sm">
            <Block title="Summary">{report.summary}</Block>
            <Block title="Specialty focus">{report.specialtyFocus}</Block>
            <Block title="Symptoms"><ul className="list-disc pl-5">{report.symptoms.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul></Block>
            <Block title="Conditions"><ul className="list-disc pl-5">{report.conditions.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul></Block>
            <Block title="Medications"><ul className="list-disc pl-5">{report.medications.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul></Block>
            <Block title="Red flags">{report.redFlags.length ? <ul className="list-disc pl-5 text-destructive">{report.redFlags.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul> : "None detected."}</Block>
          </div>
        </section>
      )}
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-brand-sky/40 to-brand-mint/30 p-4 border border-border">
      <div className="text-xs font-bold text-brand-blue-deep uppercase tracking-wider">{title}</div>
      <div className="mt-2 text-foreground/85">{children}</div>
    </div>
  );
}
