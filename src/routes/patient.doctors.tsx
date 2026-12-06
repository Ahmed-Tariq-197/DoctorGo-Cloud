import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DOCTORS, SPECIALTIES, AIU } from "@/lib/doctors";
import { DoctorCard } from "@/components/doctor-card";
import { DoctorsMap } from "@/components/doctors-map";
import { distanceKm } from "@/lib/matching";

export const Route = createFileRoute("/patient/doctors")({
  head: () => ({ meta: [{ title: "Doctors & Map — DoctorGo" }] }),
  component: DoctorsPage,
});

function DoctorsPage() {
  const [spec, setSpec] = useState<string>("All");
  const [highlight, setHighlight] = useState<string | undefined>();
  const filtered = DOCTORS.filter((d) => spec === "All" || d.specialty === spec);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Doctors near you</h1>
        <p className="text-muted-foreground">Browse verified doctors and clinics around El Alamein.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", ...SPECIALTIES].map((s) => (
          <button key={s} onClick={() => setSpec(s)} className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${spec === s ? "bg-gradient-brand text-white border-transparent" : "bg-white border-border hover:border-brand-blue/50"}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_1.1fr] gap-6 items-start">
        <div className="grid md:grid-cols-1 gap-4 max-h-[800px] overflow-y-auto pr-1">
          {filtered.map((d) => (
            <div key={d.id} onMouseEnter={() => setHighlight(d.id)}>
              <DoctorCard doctor={d} distance={distanceKm(AIU, d)} />
            </div>
          ))}
        </div>
        <div className="lg:sticky lg:top-32">
          <DoctorsMap highlightId={highlight} onSelect={setHighlight} />
          <p className="text-xs text-muted-foreground mt-2">Map anchored at AIU — El Alamein International University.</p>
        </div>
      </div>
    </div>
  );
}
