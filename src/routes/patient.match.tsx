import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { rankDoctors, isEmergency, type IntakeAnswers, type MatchResult } from "@/lib/matching";
import { SPECIALTIES, AIU } from "@/lib/doctors";
import { DoctorCard } from "@/components/doctor-card";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/patient/match")({
  head: () => ({ meta: [{ title: "Smart Matching — DoctorGo" }] }),
  component: SmartMatch,
});

const STEPS = ["Symptoms", "Body area", "Duration", "Severity", "History", "Visited?", "Specialty", "Preference"] as const;

function SmartMatch() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<IntakeAnswers>({
    symptomsText: "",
    bodyArea: "",
    duration: "days",
    severity: 3,
    history: "",
    visitedBefore: false,
    preferredSpecialty: undefined,
    patientLat: AIU.lat,
    patientLng: AIU.lng,
    preference: "nearest",
  });
  const [results, setResults] = useState<MatchResult[] | null>(null);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const finish = () => setResults(rankDoctors(a));

  if (results) {
    const emerg = isEmergency(a);
    return (
      <div className="space-y-6">
        {emerg && (
          <div className="rounded-2xl bg-destructive/10 border border-destructive/30 p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-destructive text-destructive-foreground grid place-items-center text-2xl">🚨</div>
              <div>
                <h2 className="font-bold text-destructive">Emergency guidance</h2>
                <p className="text-sm text-foreground/80">Your symptoms suggest you may need urgent care. Call <strong>123</strong> or go to the nearest emergency room.</p>
              </div>
            </div>
          </div>
        )}
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl font-bold">Your matches</h1>
          <button onClick={() => { setResults(null); setStep(0); }} className="text-sm font-semibold text-brand-blue-deep">Restart →</button>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {results.slice(0, 6).map((r) => (
            <DoctorCard key={r.doctor.id} doctor={r.doctor} reasons={r.reasons} distance={r.distanceKm} />
          ))}
        </div>
      </div>
    );
  }

  const progress = ((step) / STEPS.length) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>Step {step + 1} of {STEPS.length}</span>
          <span>{STEPS[step]}</span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <motion.div className="h-full bg-gradient-brand" animate={{ width: `${progress}%` }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="rounded-3xl bg-gradient-card border border-border shadow-card p-8">
          {step === 0 && (
            <Question title="What symptoms are you experiencing?" hint="Describe what you feel — be specific.">
              <textarea value={a.symptomsText} onChange={(e) => setA({ ...a, symptomsText: e.target.value })} placeholder="e.g. chest pain when climbing stairs..." className="w-full min-h-32 p-4 rounded-xl border border-border bg-white" />
            </Question>
          )}
          {step === 1 && (
            <Question title="Which body area is affected?">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {["Head", "Chest", "Abdomen", "Back", "Limbs", "Skin", "ENT", "Other"].map((b) => (
                  <Pill key={b} active={a.bodyArea === b} onClick={() => setA({ ...a, bodyArea: b })}>{b}</Pill>
                ))}
              </div>
            </Question>
          )}
          {step === 2 && (
            <Question title="How long have you had these symptoms?">
              <div className="grid grid-cols-2 gap-2">
                {[["today", "Today"], ["days", "A few days"], ["weeks", "Weeks"], ["months", "Months or more"]].map(([v, l]) => (
                  <Pill key={v} active={a.duration === v} onClick={() => setA({ ...a, duration: v as IntakeAnswers["duration"] })}>{l}</Pill>
                ))}
              </div>
            </Question>
          )}
          {step === 3 && (
            <Question title="How severe is it?" hint="1 = mild, 5 = severe / emergency">
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} onClick={() => setA({ ...a, severity: n as IntakeAnswers["severity"] })} className={`flex-1 py-4 rounded-xl font-bold text-lg ${a.severity === n ? "bg-gradient-brand text-white shadow-glow" : "bg-white border border-border"}`}>{n}</button>
                ))}
              </div>
            </Question>
          )}
          {step === 4 && (
            <Question title="Any related medical history?" hint="Optional. Conditions, medications, surgeries.">
              <textarea value={a.history} onChange={(e) => setA({ ...a, history: e.target.value })} className="w-full min-h-28 p-4 rounded-xl border border-border bg-white" />
            </Question>
          )}
          {step === 5 && (
            <Question title="Have you visited a doctor for this before?">
              <div className="flex gap-3">
                <Pill active={a.visitedBefore} onClick={() => setA({ ...a, visitedBefore: true })}>Yes</Pill>
                <Pill active={!a.visitedBefore} onClick={() => setA({ ...a, visitedBefore: false })}>No</Pill>
              </div>
            </Question>
          )}
          {step === 6 && (
            <Question title="Which specialty do you think you need?" hint="Optional — we can infer it for you.">
              <div className="grid grid-cols-2 gap-2">
                <Pill active={!a.preferredSpecialty} onClick={() => setA({ ...a, preferredSpecialty: undefined })}>Let DoctorGo decide</Pill>
                {SPECIALTIES.map((s) => (
                  <Pill key={s} active={a.preferredSpecialty === s} onClick={() => setA({ ...a, preferredSpecialty: s })}>{s}</Pill>
                ))}
              </div>
            </Question>
          )}
          {step === 7 && (
            <Question title="What matters most to you?">
              <div className="grid gap-2">
                {[["nearest", "Nearest doctor"], ["rated", "Highest-rated doctor"], ["fastest", "Fastest available"]].map(([v, l]) => (
                  <Pill key={v} active={a.preference === v} onClick={() => setA({ ...a, preference: v as IntakeAnswers["preference"] })}>{l}</Pill>
                ))}
              </div>
            </Question>
          )}

          <div className="flex justify-between mt-8">
            <button onClick={prev} disabled={step === 0} className="px-5 py-2.5 rounded-xl border border-border disabled:opacity-40">← Back</button>
            {step < STEPS.length - 1 ? (
              <button onClick={next} className="px-6 py-2.5 rounded-xl bg-gradient-brand text-white font-semibold shadow-soft">Next →</button>
            ) : (
              <button onClick={finish} className="px-6 py-2.5 rounded-xl bg-gradient-brand text-white font-semibold shadow-glow">Find my doctor →</button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="text-center text-xs text-muted-foreground mt-6">
        Or skip and <Link to="/patient/doctors" className="underline">browse doctors directly</Link>.
      </p>
    </div>
  );
}

function Question({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      {hint && <p className="text-sm text-muted-foreground mt-1">{hint}</p>}
      <div className="mt-5">{children}</div>
    </div>
  );
}

function Pill({ active, onClick, children }: { active?: boolean; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`px-4 py-3 rounded-xl text-sm font-semibold border transition-all ${active ? "bg-gradient-brand text-white border-transparent shadow-soft" : "bg-white border-border hover:border-brand-blue/50"}`}>
      {children}
    </button>
  );
}
