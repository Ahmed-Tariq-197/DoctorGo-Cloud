import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { update } from "@/lib/store";
import { generateReport } from "@/lib/matching";
import { SPECIALTIES } from "@/lib/doctors";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/patient/history")({
  head: () => ({ meta: [{ title: "Medical History — DoctorGo" }] }),
  component: HistoryPage,
});

function HistoryPage() {
  const s = useAppState();
  const [text, setText] = useState(s.history);
  const [spec, setSpec] = useState(SPECIALTIES[0]);
  const [report, setReport] = useState<any>(null);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || "");
      setText((t) => t + "\n" + content);
      toast.success(`Imported ${f.name}`);
    };
    reader.readAsText(f);
  };

  const persist = () => {
    update((st) => ({ ...st, history: text }));
    toast.success("History saved");
  };

  const gen = () => {
    persist();
    setReport(generateReport(text, spec));
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="rounded-3xl bg-gradient-card border border-border shadow-card p-6">
        <h1 className="font-display text-2xl font-bold">Your medical history</h1>
        <p className="text-sm text-muted-foreground">Add notes, conditions, medications, prior visits, and prescriptions.</p>
        <label className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-border cursor-pointer text-sm">
          📎 Upload document (.txt, .md, .csv)
          <input type="file" accept=".txt,.md,.csv,.json" onChange={onFile} className="hidden" />
        </label>
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your medical history..." className="w-full min-h-72 mt-4 p-4 rounded-xl border border-border bg-white text-sm" />
        <div className="flex gap-2 mt-4">
          <button onClick={persist} className="px-4 py-2 rounded-xl border border-border font-semibold">Save</button>
          <select value={spec} onChange={(e) => setSpec(e.target.value)} className="px-3 py-2 rounded-xl border border-border bg-white text-sm">
            {SPECIALTIES.map((sp) => <option key={sp}>{sp}</option>)}
          </select>
          <button onClick={gen} className="px-4 py-2 rounded-xl bg-gradient-brand text-white font-semibold shadow-soft">Generate report</button>
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-border shadow-card p-6">
        <h2 className="font-display text-2xl font-bold">Specialty report</h2>
        {!report ? (
          <p className="text-sm text-muted-foreground mt-2">Save your history and generate a specialty-specific report for any doctor.</p>
        ) : (
          <div className="mt-4 space-y-3 text-sm">
            <div><strong>Specialty:</strong> {report.specialty}</div>
            <div><strong>Summary:</strong> {report.summary}</div>
            <div><strong>Focus:</strong> {report.specialtyFocus}</div>
            <div><strong>Symptoms:</strong><ul className="list-disc pl-5">{report.symptoms.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul></div>
            <div><strong>Conditions:</strong><ul className="list-disc pl-5">{report.conditions.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul></div>
            <div><strong>Medications:</strong><ul className="list-disc pl-5">{report.medications.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul></div>
            {report.redFlags.length > 0 && <div className="text-destructive"><strong>Red flags:</strong><ul className="list-disc pl-5">{report.redFlags.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul></div>}
          </div>
        )}
        {s.reports.length > 0 && (
          <div className="mt-6 pt-4 border-t border-border">
            <h3 className="font-bold text-sm">Recent reports</h3>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {s.reports.slice(0, 5).map((r) => (
                <li key={r.id}>• {r.specialty} — {new Date(r.createdAt).toLocaleString()}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
